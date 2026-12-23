import { createWorkBuddyCloud } from '@tencent-ai/workbuddy-cloud-sdk';
import { publicConfig } from '../config/cloud.js';
import { normalizeImageFile } from './PhotoStore.js';

// 圆形画廊一次最多展示的车主头像数，防止显存与排布拥挤
export const MAX_CLOUD_AVATARS = 60;

const VISITOR_KEY = 'car_tree_visitor_id';
const AVATAR_DONE_KEY = 'car_tree_avatar_done';
const HEARTBEAT_MS = 25_000;
const ONLINE_WINDOW_MS = 90_000;
const MAX_AVATAR_BYTES = 120 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const cloud = createWorkBuddyCloud({
  endpoint: publicConfig.endpoint,
  oauthRelayBaseUrl: publicConfig.oauthRelayBaseUrl,
  publishableKey: publicConfig.publishableKey,
});

function randomUuid() {
  if (typeof globalThis.crypto?.randomUUID === 'function') return globalThis.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function getVisitorId() {
  try {
    const saved = localStorage.getItem(VISITOR_KEY);
    if (UUID.test(saved || '')) return saved;
    const id = randomUuid();
    localStorage.setItem(VISITOR_KEY, id);
    return id;
  } catch {
    return randomUuid();
  }
}

function dbError(error, action) {
  if (error?.code === '23505') return new Error('你已经点亮过自己的头像啦，感谢加入！');
  if (error?.code === '42P01') return new Error('云端数据表尚未创建，请联系站点管理员');
  if (error?.code === '42501') return new Error('云端权限未开放，请联系站点管理员');
  return new Error(`${action}失败，请检查网络后重试`);
}

/**
 * 车主社区数据层：
 *  - site_visits     每位访客一行，去重累计人数 + last_seen 心跳判定在线
 *  - car_owner_avatars 每位车主一行，头像以压缩后的 JPEG DataURL 直接存储，
 *                      因此可以直接喂给现有 PhotoWall.addPhoto({ id, dataUrl })
 */
export class CommunityStore {
  constructor() {
    this.visitorId = getVisitorId();
    this.ownedAvatarId = null;
    this._timer = null;
    this._visibilityHandler = null;
  }

  hasUploaded() {
    return Boolean(this.ownedAvatarId);
  }

  // 只授予了 UPDATE(last_seen) 列级权限，因此不能用需要表级 UPDATE 的 upsert：
  // 先按 visitor_id 精确更新，没有命中再插入一次。
  async _touch() {
    const now = new Date().toISOString();
    const { data, error } = await cloud.database
      .from('site_visits')
      .update({ last_seen: now })
      .eq('visitor_id', this.visitorId)
      .select('visitor_id');
    if (error) throw dbError(error, '更新在线状态');
    if (Array.isArray(data) && data.length) return;

    const inserted = await cloud.database
      .from('site_visits')
      .insert({ visitor_id: this.visitorId, last_seen: now });
    // 两个标签页同时首次访问时，其中一个会撞唯一约束，视为已登记
    if (inserted.error && inserted.error.code !== '23505') throw dbError(inserted.error, '登记访问');
  }

  async enter() {
    await this._touch();
    return this.stats();
  }

  async heartbeat() {
    await this._touch();
  }

  async stats() {
    const { count: total, error: totalError } = await cloud.database
      .from('site_visits')
      .select('*', { count: 'exact', head: true });
    if (totalError) throw dbError(totalError, '读取车主总数');

    const cutoff = new Date(Date.now() - ONLINE_WINDOW_MS).toISOString();
    const { count: online, error: onlineError } = await cloud.database
      .from('site_visits')
      .select('*', { count: 'exact', head: true })
      .gte('last_seen', cutoff);
    if (onlineError) throw dbError(onlineError, '读取在线人数');

    return { total: total || 0, online: online || 0 };
  }

  async listAvatars() {
    const { data, error } = await cloud.database
      .from('car_owner_avatars')
      .select('id, visitor_id, nickname, avatar_data, width, height, created_at')
      .order('created_at', { ascending: false })
      .limit(MAX_CLOUD_AVATARS);
    if (error) throw dbError(error, '读取车主头像');

    const rows = Array.isArray(data) ? data : [];
    const own = rows.find((row) => row.visitor_id === this.visitorId);
    this.ownedAvatarId = own ? `avatar-${own.id}` : null;

    // 数据库按最新在前取，反转后让先来的车主稳定挂在树的前段
    return rows.reverse().map((row) => ({
      id: `avatar-${row.id}`,
      dataUrl: row.avatar_data,
      width: row.width,
      height: row.height,
      nickname: row.nickname || '',
      createdAt: row.created_at,
    }));
  }

  async addAvatar(file, nickname = '') {
    if (!file || !/^image\//.test(file.type)) throw new Error('请选择图片文件');
    if (file.size > 10 * 1024 * 1024) throw new Error('图片太大啦，请选择 10MB 以内的照片');

    const { dataUrl, width, height } = await normalizeImageFile(file, {
      maxSide: 320, quality: 0.8, maxBytes: MAX_AVATAR_BYTES,
    });
    if (dataUrl.length > 180000) throw new Error('头像压缩失败，请换一张照片试试');

    const { data, error } = await cloud.database
      .from('car_owner_avatars')
      .insert({
        visitor_id: this.visitorId,
        nickname: String(nickname).trim().slice(0, 24),
        avatar_data: dataUrl,
        width,
        height,
      })
      .select('id, avatar_data, width, height, nickname');
    if (error) throw dbError(error, '上传头像');

    const row = Array.isArray(data) ? data[0] : null;
    if (!row) throw new Error('上传未成功，请稍后重试');
    this.ownedAvatarId = `avatar-${row.id}`;
    try { localStorage.setItem(AVATAR_DONE_KEY, '1'); } catch { /* 无痕模式忽略 */ }

    return {
      id: this.ownedAvatarId,
      dataUrl: row.avatar_data,
      width: row.width,
      height: row.height,
      nickname: row.nickname || '',
    };
  }

  startPresence(onStats, onError = () => {}) {
    const tick = async () => {
      try {
        await this.heartbeat();
        onStats(await this.stats());
      } catch (error) {
        onError(error);
      }
    };
    this._timer = setInterval(tick, HEARTBEAT_MS);
    this._visibilityHandler = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', this._visibilityHandler);
    return () => this.stopPresence();
  }

  stopPresence() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    if (this._visibilityHandler) {
      document.removeEventListener('visibilitychange', this._visibilityHandler);
      this._visibilityHandler = null;
    }
  }
}

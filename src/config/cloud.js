// 由云服务开通时返回的 publicConfig 原样填入，是 endpoint / publishableKey 的唯一来源。
// 这些值只标识应用，本身不携带权限，服务端会校验来源 Origin。
export const publicConfig = {
  endpoint: 'https://car-owners-tree.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_isZ4a0cSmUm0wniSPm3DxY_2izx9ofepz49QQzSHWHtC6pweD4rlfed',
};

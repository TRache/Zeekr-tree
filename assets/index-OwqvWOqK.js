var uv=Object.defineProperty;var dv=(n,t,e)=>t in n?uv(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var $=(n,t,e)=>dv(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fd="170",fv=0,hp=1,pv=2,wg=1,mv=2,Gi=3,Ms=0,Tn=1,Zn=2,ys=0,Or=1,ji=2,up=3,dp=4,gv=5,Ns=100,_v=101,vv=102,yv=103,xv=104,Sv=200,Mv=201,bv=202,Ev=203,su=204,ru=205,wv=206,Tv=207,Av=208,Pv=209,Cv=210,Rv=211,Lv=212,Iv=213,Dv=214,ou=0,au=1,cu=2,bo=3,lu=4,hu=5,uu=6,du=7,Tg=0,Uv=1,Fv=2,Yi=0,kv=1,Nv=2,Bv=3,Ov=4,zv=5,Gv=6,Vv=7,Ag=300,Eo=301,wo=302,fu=303,pu=304,ul=306,mu=1e3,Hi=1001,gu=1002,kn=1003,Hv=1004,Qa=1005,wn=1006,Vl=1007,Wi=1008,wi=1009,Pg=1010,Cg=1011,Ra=1012,kd=1013,Js=1014,Mi=1015,Vo=1016,Nd=1017,Bd=1018,To=1020,Rg=35902,Lg=1021,Ig=1022,Jn=1023,Dg=1024,Ug=1025,zr=1026,Ao=1027,Fg=1028,Od=1029,kg=1030,zd=1031,Gd=1033,Bc=33776,Oc=33777,zc=33778,Gc=33779,_u=35840,vu=35841,yu=35842,xu=35843,Su=36196,Mu=37492,bu=37496,Eu=37808,wu=37809,Tu=37810,Au=37811,Pu=37812,Cu=37813,Ru=37814,Lu=37815,Iu=37816,Du=37817,Uu=37818,Fu=37819,ku=37820,Nu=37821,Vc=36492,Bu=36494,Ou=36495,Ng=36283,zu=36284,Gu=36285,Vu=36286,Wv=3200,Xv=3201,qv=0,$v=1,_s="",vn="srgb",Ho="srgb-linear",dl="linear",ce="srgb",lr=7680,fp=519,jv=512,Yv=513,Kv=514,Bg=515,Zv=516,Jv=517,Qv=518,ty=519,pp=35044,ey=35048,Xi="300 es",qi=2e3,Jc=2001;class Wo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mp=1234567;const ba=Math.PI/180,La=180/Math.PI;function Xo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function yn(n,t,e){return Math.max(t,Math.min(e,n))}function Vd(n,t){return(n%t+t)%t}function ny(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function iy(n,t,e){return n!==t?(e-n)/(t-n):0}function Ea(n,t,e){return(1-e)*n+e*t}function sy(n,t,e,i){return Ea(n,t,1-Math.exp(-e*i))}function ry(n,t=1){return t-Math.abs(Vd(n,t*2)-t)}function oy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ay(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ly(n,t){return n+Math.random()*(t-n)}function hy(n){return n*(.5-Math.random())}function uy(n){n!==void 0&&(mp=n);let t=mp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dy(n){return n*ba}function fy(n){return n*La}function py(n){return(n&n-1)===0&&n!==0}function my(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _y(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hs={DEG2RAD:ba,RAD2DEG:La,generateUUID:Xo,clamp:yn,euclideanModulo:Vd,mapLinear:ny,inverseLerp:iy,lerp:Ea,damp:sy,pingpong:ry,smoothstep:oy,smootherstep:ay,randInt:cy,randFloat:ly,randFloatSpread:hy,seededRandom:uy,degToRad:dy,radToDeg:fy,isPowerOfTwo:py,ceilPowerOfTwo:my,floorPowerOfTwo:gy,setQuaternionFromProperEuler:_y,normalize:dn,denormalize:Lr};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,s,r,o,a,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],w=s[1],y=s[4],v=s[7],C=s[2],x=s[5],b=s[8];return r[0]=o*_+a*w+c*C,r[3]=o*m+a*y+c*x,r[6]=o*p+a*v+c*b,r[1]=l*_+h*w+u*C,r[4]=l*m+h*y+u*x,r[7]=l*p+h*v+u*b,r[2]=d*_+f*w+g*C,r[5]=d*m+f*y+g*x,r[8]=d*p+f*v+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hl=new Ot;function Og(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vy(){const n=Qc("canvas");return n.style.display="block",n}const gp={};function ga(n){n in gp||(gp[n]=!0,console.warn(n))}function yy(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xy(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sy(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=Gr(n.r),n.g=Gr(n.g),n.b=Gr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_s?dl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const _p=[.64,.33,.3,.6,.15,.06],vp=[.2126,.7152,.0722],yp=[.3127,.329],xp=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ho]:{primaries:_p,whitePoint:yp,transfer:dl,toXYZ:xp,fromXYZ:Sp,luminanceCoefficients:vp,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:_p,whitePoint:yp,transfer:ce,toXYZ:xp,fromXYZ:Sp,luminanceCoefficients:vp,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});let hr;class My{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=Qc("canvas")),hr.width=t.width,hr.height=t.height;const i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let by=0;class zg{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Xo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?My.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ey=0;class Qe extends Wo{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=Hi,s=Hi,r=wn,o=Wi,a=Jn,c=wi,l=Qe.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Xo(),this.name="",this.source=new zg(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ag)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mu:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case gu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mu:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case gu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ag;Qe.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,C=(p+1)/2,x=(h+d)/4,b=(u+_)/4,T=(g+m)/4;return y>v&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=x/i,r=b/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=x/s,r=T/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=b/r,s=T/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wy extends Wo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zg(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends wy{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Gg extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ty extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ba{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*_,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),x=Math.atan2(C,p*w);m=Math.sin(m*x)/C,a=Math.sin(a*x)/C}const v=a*w;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xl=new D,Mp=new Ba;class Oa{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(aa),ec.subVectors(this.max,aa),ur.subVectors(t.a,aa),dr.subVectors(t.b,aa),fr.subVectors(t.c,aa),ss.subVectors(dr,ur),rs.subVectors(fr,dr),Ps.subVectors(ur,fr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ps.z,Ps.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ps.z,0,-Ps.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ps.y,Ps.x,0];return!ql(e,ur,dr,fr,ec)||(e=[1,0,0,0,1,0,0,0,1],!ql(e,ur,dr,fr,ec))?!1:(nc.crossVectors(ss,rs),e=[nc.x,nc.y,nc.z],ql(e,ur,dr,fr,ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,tc=new Oa,ur=new D,dr=new D,fr=new D,ss=new D,rs=new D,Ps=new D,aa=new D,ec=new D,nc=new D,Cs=new D;function ql(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);const a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ay=new Oa,ca=new D,$l=new D;class fl{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ay.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);const e=ca.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add($l)),this.expandByPoint(ca.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new D,jl=new D,ic=new D,os=new D,Yl=new D,sc=new D,Kl=new D;class pl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jl.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),os.copy(this.origin).sub(jl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ic),a=os.dot(this.direction),c=-os.dot(ic),l=os.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jl).addScaledVector(ic,d),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);const i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,r){Yl.subVectors(e,t),sc.subVectors(i,t),Kl.crossVectors(Yl,sc);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);const c=a*this.direction.dot(sc.crossVectors(os,sc));if(c<0)return null;const l=a*this.direction.dot(Yl.cross(os));if(l<0||c+l>o)return null;const h=-a*os.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){Te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Py,t,Cy)}lookAt(t,e,i){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),as.crossVectors(i,Cn),as.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),as.crossVectors(i,Cn)),as.normalize(),rc.crossVectors(Cn,as),s[0]=as.x,s[4]=rc.x,s[8]=Cn.x,s[1]=as.y,s[5]=rc.y,s[9]=Cn.y,s[2]=as.z,s[6]=rc.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],y=i[7],v=i[11],C=i[15],x=s[0],b=s[4],T=s[8],M=s[12],S=s[1],P=s[5],L=s[9],I=s[13],B=s[2],q=s[6],W=s[10],J=s[14],H=s[3],rt=s[7],ut=s[11],vt=s[15];return r[0]=o*x+a*S+c*B+l*H,r[4]=o*b+a*P+c*q+l*rt,r[8]=o*T+a*L+c*W+l*ut,r[12]=o*M+a*I+c*J+l*vt,r[1]=h*x+u*S+d*B+f*H,r[5]=h*b+u*P+d*q+f*rt,r[9]=h*T+u*L+d*W+f*ut,r[13]=h*M+u*I+d*J+f*vt,r[2]=g*x+_*S+m*B+p*H,r[6]=g*b+_*P+m*q+p*rt,r[10]=g*T+_*L+m*W+p*ut,r[14]=g*M+_*I+m*J+p*vt,r[3]=w*x+y*S+v*B+C*H,r[7]=w*b+y*P+v*q+C*rt,r[11]=w*T+y*L+v*W+C*ut,r[15]=w*M+y*I+v*J+C*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,C=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,x=e*w+i*y+s*v+r*C;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/x;return t[0]=w*b,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*b,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*b,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*b,t[4]=y*b,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*b,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*b,t[8]=v*b,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*b,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*b,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*b,t[12]=C*b,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*b,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*b,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*b,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=c*l,y=c*h,v=c*u,C=i.x,x=i.y,b=i.z;return s[0]=(1-(_+p))*C,s[1]=(f+v)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-v)*x,s[5]=(1-(d+p))*x,s[6]=(m+w)*x,s[7]=0,s[8]=(g+y)*b,s[9]=(m-w)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=pr.set(s[0],s[1],s[2]).length();const o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);const l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qi){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===qi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Jc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h;let g,_;if(a===qi)g=(o+r)*u,_=-2*u;else if(a===Jc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const pr=new D,ri=new Te,Py=new D(0,0,0),Cy=new D(1,1,1),as=new D,rc=new D,Cn=new D,bp=new Te,Ep=new Ba;class Zi{constructor(t=0,e=0,i=0,s=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Hd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ry=0;const wp=new D,mr=new Ba,ki=new Te,oc=new D,la=new D,Ly=new D,Iy=new Ba,Tp=new D(1,0,0),Ap=new D(0,1,0),Pp=new D(0,0,1),Cp={type:"added"},Dy={type:"removed"},gr={type:"childadded",child:null},Zl={type:"childremoved",child:null};class Sn extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new D,e=new Zi,i=new Ba,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Ot}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Pp,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oc.copy(t):oc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(la,oc,this.up):ki.lookAt(oc,la,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(ki),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cp),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dy),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cp),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,Ly),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Iy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Sn.DEFAULT_UP=new D(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new D,Ni=new D,Jl=new D,Bi=new D,_r=new D,vr=new D,Rp=new D,Ql=new D,th=new D,eh=new D,nh=new De,ih=new De,sh=new De;class li{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),Ni.subVectors(i,e),Jl.subVectors(t,e);const o=oi.dot(oi),a=oi.dot(Ni),c=oi.dot(Jl),l=Ni.dot(Ni),h=Ni.dot(Jl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,i),sh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),Ni.subVectors(t,e),oi.cross(Ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return li.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;_r.subVectors(s,i),vr.subVectors(r,i),Ql.subVectors(t,i);const c=_r.dot(Ql),l=vr.dot(Ql);if(c<=0&&l<=0)return e.copy(i);th.subVectors(t,s);const h=_r.dot(th),u=vr.dot(th);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(_r,o);eh.subVectors(t,r);const f=_r.dot(eh),g=vr.dot(eh);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(vr,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Rp.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Rp,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(_r,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ac={h:0,s:0,l:0};function rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=Vd(t,1),e=yn(e,0,1),i=yn(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=rh(o,r,t+1/3),this.g=rh(o,r,t),this.b=rh(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=Vg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Jt.fromWorkingColorSpace(sn.copy(this),t),Math.round(yn(sn.r*255,0,255))*65536+Math.round(yn(sn.g*255,0,255))*256+Math.round(yn(sn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(sn.copy(this),e);const i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=vn){Jt.fromWorkingColorSpace(sn.copy(this),t);const e=sn.r,i=sn.g,s=sn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(ac);const i=Ea(cs.h,ac.h,e),s=Ea(cs.s,ac.s,e),r=Ea(cs.l,ac.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Qt;Qt.NAMES=Vg;let Uy=0;class za extends Wo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Xo(),this.name="",this.blending=Or,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==su&&(i.blendSrc=this.blendSrc),this.blendDst!==ru&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wa extends za{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Tg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new D,cc=new Ht;class _e{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cc.fromBufferAttribute(this,e),cc.applyMatrix3(t),this.setXY(e,cc.x,cc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pp&&(t.usage=this.usage),t}}class Hg extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Wg extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Fy=0;const qn=new Te,oh=new Sn,yr=new D,Rn=new Oa,ha=new Oa,je=new D;class Ve extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Og(t)?Wg:Hg)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Rn.min,ha.min),Rn.expandByPoint(je),je.addVectors(Rn.max,ha.max),Rn.expandByPoint(je)):(Rn.expandByPoint(ha.min),Rn.expandByPoint(ha.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),je.add(yr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new D,c[T]=new D;const l=new D,h=new D,u=new D,d=new Ht,f=new Ht,g=new Ht,_=new D,m=new D;function p(T,M,S){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[T].add(_),a[M].add(_),a[S].add(_),c[T].add(m),c[M].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,M=w.length;T<M;++T){const S=w[T],P=S.start,L=S.count;for(let I=P,B=P+L;I<B;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new D,v=new D,C=new D,x=new D;function b(T){C.fromBufferAttribute(s,T),x.copy(C);const M=a[T];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(x,M);const P=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,M=w.length;T<M;++T){const S=w[T],P=S.start,L=S.count;for(let I=P,B=P+L;I<B;I+=3)b(t.getX(I+0)),b(t.getX(I+1)),b(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lp=new Te,Rs=new pl,lc=new fl,Ip=new D,hc=new D,uc=new D,dc=new D,ah=new D,fc=new D,Dp=new D,pc=new D;class Je extends Sn{constructor(t=new Ve,e=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ah.fromBufferAttribute(u,t),o?fc.addScaledVector(ah,h):fc.addScaledVector(ah.sub(e),h))}e.add(fc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(lc.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(lc,Ip)===null||Rs.origin.distanceToSquared(Ip)>(t.far-t.near)**2))&&(Lp.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Lp),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,C=y;v<C;v+=3){const x=a.getX(v),b=a.getX(v+1),T=a.getX(v+2);s=mc(this,p,t,i,l,h,u,x,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=mc(this,o,t,i,l,h,u,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,C=y;v<C;v+=3){const x=v,b=v+1,T=v+2;s=mc(this,p,t,i,l,h,u,x,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=m,y=m+1,v=m+2;s=mc(this,o,t,i,l,h,u,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ky(n,t,e,i,s,r,o,a){let c;if(t.side===Tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ms,a),c===null)return null;pc.copy(a),pc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(pc);return l<e.near||l>e.far?null:{distance:l,point:pc.clone(),object:n}}function mc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,hc),n.getVertexPosition(c,uc),n.getVertexPosition(l,dc);const h=ky(n,t,e,i,hc,uc,dc,Dp);if(h){const u=new D;li.getBarycoord(Dp,hc,uc,dc,u),s&&(h.uv=li.getInterpolatedAttribute(s,a,c,l,u,new Ht)),r&&(h.uv1=li.getInterpolatedAttribute(r,a,c,l,u,new Ht)),o&&(h.normal=li.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};li.getNormal(hc,uc,dc,d.normal),h.face=d,h.barycoord=u}return h}class Ga extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(_,m,p,w,y,v,C,x,b,T,M){const S=v/b,P=C/T,L=v/2,I=C/2,B=x/2,q=b+1,W=T+1;let J=0,H=0;const rt=new D;for(let ut=0;ut<W;ut++){const vt=ut*P-I;for(let zt=0;zt<q;zt++){const ie=zt*S-L;rt[_]=ie*w,rt[m]=vt*y,rt[p]=B,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[p]=x>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(zt/b),u.push(1-ut/T),J+=1}}for(let ut=0;ut<T;ut++)for(let vt=0;vt<b;vt++){const zt=d+vt+q*ut,ie=d+vt+q*(ut+1),j=d+(vt+1)+q*(ut+1),tt=d+(vt+1)+q*ut;c.push(zt,ie,tt),c.push(ie,j,tt),H+=6}a.addGroup(f,H,M),f+=H,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Po(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){const t={};for(let e=0;e<n.length;e++){const i=Po(n[e]);for(const s in i)t[s]=i[s]}return t}function Ny(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xg(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const By={clone:Po,merge:mn};var Oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends za{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oy,this.fragmentShader=zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Po(t.uniforms),this.uniformsGroups=Ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class qg extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new D,Up=new Ht,Fp=new Ht;class Fn extends qg{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Up,Fp),e.subVectors(Fp,Up)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ba*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xr=-90,Sr=1;class Gy extends Sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(xr,Sr,t,e);s.layers=this.layers,this.add(s);const r=new Fn(xr,Sr,t,e);r.layers=this.layers,this.add(r);const o=new Fn(xr,Sr,t,e);o.layers=this.layers,this.add(o);const a=new Fn(xr,Sr,t,e);a.layers=this.layers,this.add(a);const c=new Fn(xr,Sr,t,e);c.layers=this.layers,this.add(c);const l=new Fn(xr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class $g extends Qe{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Eo,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vy extends bs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $g(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ga(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ys});r.uniforms.tEquirect.value=e;const o=new Je(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=wn),new Gy(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const ch=new D,Hy=new D,Wy=new Ot;class ms{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ch.subVectors(i,e).cross(Hy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Wy.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new fl,gc=new D;class jg{constructor(t=new ms,e=new ms,i=new ms,s=new ms,r=new ms,o=new ms){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],w=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,m-f,v-p).normalize(),i[1].setComponents(c+r,d+l,m+f,v+p).normalize(),i[2].setComponents(c+o,d+h,m+g,v+w).normalize(),i[3].setComponents(c-o,d-h,m-g,v-w).normalize(),i[4].setComponents(c-a,d-u,m-_,v-y).normalize(),e===qi)i[5].setComponents(c+a,d+u,m+_,v+y).normalize();else if(e===Jc)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xy(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Qs extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*d-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const y=w+l*p,v=w+l*(p+1),C=w+1+l*(p+1),x=w+1+l*p;f.push(y,v,x),f.push(v,C,x)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.width,t.height,t.widthSegments,t.heightSegments)}}var qy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ox=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_x=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,c3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,F3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,J3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_S=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ES=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:qy,alphahash_pars_fragment:$y,alphamap_fragment:jy,alphamap_pars_fragment:Yy,alphatest_fragment:Ky,alphatest_pars_fragment:Zy,aomap_fragment:Jy,aomap_pars_fragment:Qy,batching_pars_vertex:tx,batching_vertex:ex,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:lx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:fx,color_vertex:px,common:mx,cube_uv_reflection_fragment:gx,defaultnormal_vertex:_x,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:xx,emissivemap_pars_fragment:Sx,colorspace_fragment:Mx,colorspace_pars_fragment:bx,envmap_fragment:Ex,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Px,fog_vertex:Cx,fog_pars_vertex:Rx,fog_fragment:Lx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:kx,lights_pars_begin:Nx,lights_toon_fragment:Ox,lights_toon_pars_fragment:zx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:$x,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Zx,map_fragment:Jx,map_pars_fragment:Qx,map_particle_fragment:t3,map_particle_pars_fragment:e3,metalnessmap_fragment:n3,metalnessmap_pars_fragment:i3,morphinstance_vertex:s3,morphcolor_vertex:r3,morphnormal_vertex:o3,morphtarget_pars_vertex:a3,morphtarget_vertex:c3,normal_fragment_begin:l3,normal_fragment_maps:h3,normal_pars_fragment:u3,normal_pars_vertex:d3,normal_vertex:f3,normalmap_pars_fragment:p3,clearcoat_normal_fragment_begin:m3,clearcoat_normal_fragment_maps:g3,clearcoat_pars_fragment:_3,iridescence_pars_fragment:v3,opaque_fragment:y3,packing:x3,premultiplied_alpha_fragment:S3,project_vertex:M3,dithering_fragment:b3,dithering_pars_fragment:E3,roughnessmap_fragment:w3,roughnessmap_pars_fragment:T3,shadowmap_pars_fragment:A3,shadowmap_pars_vertex:P3,shadowmap_vertex:C3,shadowmask_pars_fragment:R3,skinbase_vertex:L3,skinning_pars_vertex:I3,skinning_vertex:D3,skinnormal_vertex:U3,specularmap_fragment:F3,specularmap_pars_fragment:k3,tonemapping_fragment:N3,tonemapping_pars_fragment:B3,transmission_fragment:O3,transmission_pars_fragment:z3,uv_pars_fragment:G3,uv_pars_vertex:V3,uv_vertex:H3,worldpos_vertex:W3,background_vert:X3,background_frag:q3,backgroundCube_vert:$3,backgroundCube_frag:j3,cube_vert:Y3,cube_frag:K3,depth_vert:Z3,depth_frag:J3,distanceRGBA_vert:Q3,distanceRGBA_frag:tS,equirect_vert:eS,equirect_frag:nS,linedashed_vert:iS,linedashed_frag:sS,meshbasic_vert:rS,meshbasic_frag:oS,meshlambert_vert:aS,meshlambert_frag:cS,meshmatcap_vert:lS,meshmatcap_frag:hS,meshnormal_vert:uS,meshnormal_frag:dS,meshphong_vert:fS,meshphong_frag:pS,meshphysical_vert:mS,meshphysical_frag:gS,meshtoon_vert:_S,meshtoon_frag:vS,points_vert:yS,points_frag:xS,shadow_vert:SS,shadow_frag:MS,sprite_vert:bS,sprite_frag:ES},st={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Si={basic:{uniforms:mn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:mn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:mn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:mn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:mn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:mn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:mn([st.points,st.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:mn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:mn([st.common,st.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:mn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:mn([st.sprite,st.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:mn([st.common,st.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:mn([st.lights,st.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Si.physical={uniforms:mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const _c={r:0,b:0,g:0},Is=new Zi,wS=new Te;function TS(n,t,e,i,s,r,o){const a=new Qt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function _(w){let y=!1;const v=g(w);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===ul)?(h===void 0&&(h=new Je(new Ga(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Po(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(y.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(Is)),h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ce,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Je(new Qs(2,2),new Ue({name:"BackgroundMaterial",uniforms:Po(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(_c,Xg(n)),i.buffers.color.setClear(_c.r,_c.g,_c.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:_,addToRenderList:m}}function AS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,P,L,I,B){let q=!1;const W=u(I,L,P);r!==W&&(r=W,l(r.object)),q=f(S,I,L,B),q&&g(S,I,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(S,P,L,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,P,L){const I=L.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let q=B[P.id];q===void 0&&(q={},B[P.id]=q);let W=q[I];return W===void 0&&(W=d(c()),q[I]=W),W}function d(S){const P=[],L=[],I=[];for(let B=0;B<e;B++)P[B]=0,L[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,P,L,I){const B=r.attributes,q=P.attributes;let W=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){const ut=B[H];let vt=q[H];if(vt===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),ut===void 0||ut.attribute!==vt||vt&&ut.data!==vt.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function g(S,P,L,I){const B={},q=P.attributes;let W=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){let ut=q[H];ut===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));const vt={};vt.attribute=ut,ut&&ut.data&&(vt.data=ut.data),B[H]=vt,W++}r.attributes=B,r.attributesNum=W,r.index=I}function _(){const S=r.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const L=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;L[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),B[S]!==P&&(n.vertexAttribDivisor(S,P),B[S]=P)}function w(){const S=r.newAttributes,P=r.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==S[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function y(S,P,L,I,B,q,W){W===!0?n.vertexAttribIPointer(S,P,L,B,q):n.vertexAttribPointer(S,P,L,I,B,q)}function v(S,P,L,I){_();const B=I.attributes,q=L.getAttributes(),W=P.defaultAttributeValues;for(const J in q){const H=q[J];if(H.location>=0){let rt=B[J];if(rt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ut=rt.normalized,vt=rt.itemSize,zt=t.get(rt);if(zt===void 0)continue;const ie=zt.buffer,j=zt.type,tt=zt.bytesPerElement,_t=j===n.INT||j===n.UNSIGNED_INT||rt.gpuType===kd;if(rt.isInterleavedBufferAttribute){const it=rt.data,Et=it.stride,Lt=rt.offset;if(it.isInstancedInterleavedBuffer){for(let kt=0;kt<H.locationSize;kt++)p(H.location+kt,it.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let kt=0;kt<H.locationSize;kt++)m(H.location+kt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let kt=0;kt<H.locationSize;kt++)y(H.location+kt,vt/H.locationSize,j,ut,Et*tt,(Lt+vt/H.locationSize*kt)*tt,_t)}else{if(rt.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)p(H.location+it,rt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let it=0;it<H.locationSize;it++)m(H.location+it);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let it=0;it<H.locationSize;it++)y(H.location+it,vt/H.locationSize,j,ut,vt*tt,vt/H.locationSize*it*tt,_t)}}else if(W!==void 0){const ut=W[J];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(H.location,ut);break;case 3:n.vertexAttrib3fv(H.location,ut);break;case 4:n.vertexAttrib4fv(H.location,ut);break;default:n.vertexAttrib1fv(H.location,ut)}}}}w()}function C(){T();for(const S in i){const P=i[S];for(const L in P){const I=P[L];for(const B in I)h(I[B].object),delete I[B];delete P[L]}delete i[S]}}function x(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const L in P){const I=P[L];for(const B in I)h(I[B].object),delete I[B];delete P[L]}delete i[S.id]}function b(S){for(const P in i){const L=i[P];if(L[S.id]===void 0)continue;const I=L[S.id];for(const B in I)h(I[B].object),delete I[B];delete L[S.id]}}function T(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function PS(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function CS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Jn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==wi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Mi&&!T)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:x}}function RS(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ms,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const w=r?0:i,y=w*4;let v=p.clippingState||null;c.value=v,v=h(g,d,y,f);for(let C=0;C!==y;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function LS(n){let t=new WeakMap;function e(o,a){return a===fu?o.mapping=Eo:a===pu&&(o.mapping=wo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fu||a===pu)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Vy(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Kg extends qg{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Nr=4,kp=[.125,.215,.35,.446,.526,.582],Bs=20,lh=new Kg,Np=new Qt;let hh=null,uh=0,dh=0,fh=!1;const Fs=(1+Math.sqrt(5))/2,Mr=1/Fs,Bp=[new D(-Fs,Mr,0),new D(Fs,Mr,0),new D(-Mr,0,Fs),new D(Mr,0,Fs),new D(0,Fs,-Mr),new D(0,Fs,Mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Op{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,dh),this._renderer.xr.enabled=fh,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Eo||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Vo,format:Jn,colorSpace:Ho,depthBuffer:!1},s=zp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zp(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=IS(r)),this._blurMaterial=DS(r,t,e)}return s}_compileMaterial(t){const e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,lh)}_sceneToCubeUV(t,e,i,s){const a=new Fn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Np),h.toneMapping=Yi,h.autoClear=!1;const f=new wa({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Je(new Ga,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Np),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;vc(s,w*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Eo||t.mapping===wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;vc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,lh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bp[(s-r-1)%Bp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);const p=[];let w=0;for(let b=0;b<Bs;++b){const T=b/_,M=Math.exp(-T*T/2);p.push(M),b===0?w+=M:b<m&&(w+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const v=this._sizeLods[s],C=3*v*(s>y-Nr?s-y+Nr:0),x=4*(this._cubeSize-v);vc(e,C,x,3*v,2*v),c.setRenderTarget(e),c.render(u,lh)}}function IS(n){const t=[],e=[],i=[];let s=n;const r=n-Nr+1+kp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Nr?c=kp[o-n+Nr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let x=0;x<f;x++){const b=x%3*2/3-1,T=x>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];w.set(M,_*g*x),y.set(d,m*g*x);const S=[x,x,x,x,x,x];v.set(S,p*g*x)}const C=new Ve;C.setAttribute("position",new _e(w,_)),C.setAttribute("uv",new _e(y,m)),C.setAttribute("faceIndex",new _e(v,p)),t.push(C),s>Nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zp(n,t,e){const i=new bs(n,t,e);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function DS(n,t,e){const i=new Float32Array(Bs),s=new D(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Gp(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Vp(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Wd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function US(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===fu||c===pu,h=c===Eo||c===wo;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Op(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Op(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function FS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ga("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kS(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let y=0,v=w.length;y<v;y+=3){const C=w[y+0],x=w[y+1],b=w[y+2];d.push(C,x,x,b,b,C)}}else if(g!==void 0){const w=g.array;_=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){const C=y+0,x=y+1,b=y+2;d.push(C,x,x,b,b,C)}}else return;const m=new(Og(d)?Wg:Hg)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function NS(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function BS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function OS(n,t,e){const i=new WeakMap,s=new De;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let C=a.attributes.position.count*v,x=1;C>t.maxTextureSize&&(x=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const b=new Float32Array(C*x*4*u),T=new Gg(b,C,x,u);T.type=Mi,T.needsUpdate=!0;const M=v*4;for(let P=0;P<u;P++){const L=p[P],I=w[P],B=y[P],q=C*x*4*P;for(let W=0;W<L.count;W++){const J=W*M;g===!0&&(s.fromBufferAttribute(L,W),b[q+J+0]=s.x,b[q+J+1]=s.y,b[q+J+2]=s.z,b[q+J+3]=0),_===!0&&(s.fromBufferAttribute(I,W),b[q+J+4]=s.x,b[q+J+5]=s.y,b[q+J+6]=s.z,b[q+J+7]=0),m===!0&&(s.fromBufferAttribute(B,W),b[q+J+8]=s.x,b[q+J+9]=s.y,b[q+J+10]=s.z,b[q+J+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ht(C,x)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function zS(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Zg extends Qe{constructor(t,e,i,s,r,o,a,c,l,h=zr){if(h!==zr&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zr&&(i=Js),i===void 0&&h===Ao&&(i=To),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jg=new Qe,Hp=new Zg(1,1),Qg=new Gg,t_=new Ty,e_=new $g,Wp=[],Xp=[],qp=new Float32Array(16),$p=new Float32Array(9),jp=new Float32Array(4);function qo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ml(n,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function GS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function VS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function HS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function WS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function XS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;jp.set(i),n.uniformMatrix2fv(this.addr,!1,jp),qe(e,i)}}function qS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),qe(e,i)}}function $S(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),qe(e,i)}}function jS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function YS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function KS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function ZS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function JS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function QS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function tM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function eM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function nM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hp.compareFunction=Bg,r=Hp):r=Jg,e.setTexture2D(t||r,s)}function iM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||t_,s)}function sM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||e_,s)}function rM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qg,s)}function oM(n){switch(n){case 5126:return GS;case 35664:return VS;case 35665:return HS;case 35666:return WS;case 35674:return XS;case 35675:return qS;case 35676:return $S;case 5124:case 35670:return jS;case 35667:case 35671:return YS;case 35668:case 35672:return KS;case 35669:case 35673:return ZS;case 5125:return JS;case 36294:return QS;case 36295:return tM;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function aM(n,t){n.uniform1fv(this.addr,t)}function cM(n,t){const e=qo(t,this.size,2);n.uniform2fv(this.addr,e)}function lM(n,t){const e=qo(t,this.size,3);n.uniform3fv(this.addr,e)}function hM(n,t){const e=qo(t,this.size,4);n.uniform4fv(this.addr,e)}function uM(n,t){const e=qo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dM(n,t){const e=qo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fM(n,t){const e=qo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function pM(n,t){n.uniform1iv(this.addr,t)}function mM(n,t){n.uniform2iv(this.addr,t)}function gM(n,t){n.uniform3iv(this.addr,t)}function _M(n,t){n.uniform4iv(this.addr,t)}function vM(n,t){n.uniform1uiv(this.addr,t)}function yM(n,t){n.uniform2uiv(this.addr,t)}function xM(n,t){n.uniform3uiv(this.addr,t)}function SM(n,t){n.uniform4uiv(this.addr,t)}function MM(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jg,r[o])}function bM(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||t_,r[o])}function EM(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||e_,r[o])}function wM(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qg,r[o])}function TM(n){switch(n){case 5126:return aM;case 35664:return cM;case 35665:return lM;case 35666:return hM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return _M;case 5125:return vM;case 36294:return yM;case 36295:return xM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}}class AM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=oM(e.type)}}class PM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=TM(e.type)}}class CM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ph=/(\w+)(\])?(\[|\.)?/g;function Yp(n,t){n.seq.push(t),n.map[t.id]=t}function RM(n,t,e){const i=n.name,s=i.length;for(ph.lastIndex=0;;){const r=ph.exec(i),o=ph.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yp(e,l===void 0?new AM(a,n,t):new PM(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new CM(a),Yp(e,u)),e=u}}}class Hc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);RM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Kp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const LM=37297;let IM=0;function DM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Zp=new Ot;function UM(n){Jt._getMatrix(Zp,Jt.workingColorSpace,n);const t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case dl:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+DM(n.getShaderSource(t),o)}else return s}function FM(n,t){const e=UM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kM(n,t){let e;switch(t){case kv:e="Linear";break;case Nv:e="Reinhard";break;case Bv:e="Cineon";break;case Ov:e="ACESFilmic";break;case Gv:e="AgX";break;case Vv:e="Neutral";break;case zv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yc=new D;function NM(){Jt.getLuminanceCoefficients(yc);const n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function OM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _a(n){return n!==""}function Qp(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(n){return n.replace(GM,HM)}const VM=new Map;function HM(n,t){let e=Vt[t];if(e===void 0){const i=VM.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hu(e)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(n){return n.replace(WM,XM)}function XM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===mv?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function $M(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Eo:case wo:t="ENVMAP_TYPE_CUBE";break;case ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wo:t="ENVMAP_MODE_REFRACTION";break}return t}function YM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tg:t="ENVMAP_BLENDING_MULTIPLY";break;case Uv:t="ENVMAP_BLENDING_MIX";break;case Fv:t="ENVMAP_BLENDING_ADD";break}return t}function KM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ZM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=qM(e),l=$M(e),h=jM(e),u=YM(e),d=KM(e),f=BM(e),g=OM(r),_=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(m=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?kM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,FM("linearToOutputTexel",e.outputColorSpace),NM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=Hu(o),o=Qp(o,e),o=tm(o,e),a=Hu(a),a=Qp(a,e),a=tm(a,e),o=em(o),a=em(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=w+m+o,v=w+p+a,C=Kp(s,s.VERTEX_SHADER,y),x=Kp(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(x).trim();let q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,x);else{const J=Jp(s,C,"vertex"),H=Jp(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+J+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||B==="")&&(W=!1);W&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(C),s.deleteShader(x),T=new Hc(s,_),M=zM(s,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,LM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=x,this}let JM=0;class QM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new tb(t),e.set(t,i)),i}}class tb{constructor(t){this.id=JM++,this.code=t,this.usedTimes=0}}function eb(n,t,e,i,s,r,o){const a=new Hd,c=new QM,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,P,L,I){const B=L.fog,q=I.geometry,W=M.isMeshStandardMaterial?L.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),H=J&&J.mapping===ul?J.image.height:null,rt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=ut!==void 0?ut.length:0;let zt=0;q.morphAttributes.position!==void 0&&(zt=1),q.morphAttributes.normal!==void 0&&(zt=2),q.morphAttributes.color!==void 0&&(zt=3);let ie,j,tt,_t;if(rt){const ae=Si[rt];ie=ae.vertexShader,j=ae.fragmentShader}else ie=M.vertexShader,j=M.fragmentShader,c.update(M),tt=c.getVertexShaderID(M),_t=c.getFragmentShaderID(M);const it=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Me=!!M.map,jt=!!M.matcap,Le=!!J,N=!!M.aoMap,Wn=!!M.lightMap,Wt=!!M.bumpMap,Xt=!!M.normalMap,It=!!M.displacementMap,pe=!!M.emissiveMap,Rt=!!M.metalnessMap,R=!!M.roughnessMap,E=M.anisotropy>0,O=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,Tt=M.transmission>0,at=E&&!!M.anisotropyMap,dt=O&&!!M.clearcoatMap,Yt=O&&!!M.clearcoatNormalMap,et=O&&!!M.clearcoatRoughnessMap,pt=Q&&!!M.iridescenceMap,Dt=Q&&!!M.iridescenceThicknessMap,Ut=Y&&!!M.sheenColorMap,mt=Y&&!!M.sheenRoughnessMap,qt=!!M.specularMap,Gt=!!M.specularColorMap,ue=!!M.specularIntensityMap,U=Tt&&!!M.transmissionMap,ot=Tt&&!!M.thicknessMap,X=!!M.gradientMap,Z=!!M.alphaMap,ht=M.alphaTest>0,ct=!!M.alphaHash,Nt=!!M.extensions;let Pe=Yi;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Pe=n.toneMapping);const en={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:j,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ho,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:jt,envMap:Le,envMapMode:Le&&J.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Wn,bumpMap:Wt,normalMap:Xt,displacementMap:d&&It,emissiveMap:pe,normalMapObjectSpace:Xt&&M.normalMapType===$v,normalMapTangentSpace:Xt&&M.normalMapType===qv,metalnessMap:Rt,roughnessMap:R,anisotropy:E,anisotropyMap:at,clearcoat:O,clearcoatMap:dt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:et,dispersion:K,iridescence:Q,iridescenceMap:pt,iridescenceThicknessMap:Dt,sheen:Y,sheenColorMap:Ut,sheenRoughnessMap:mt,specularMap:qt,specularColorMap:Gt,specularIntensityMap:ue,transmission:Tt,transmissionMap:U,thicknessMap:ot,gradientMap:X,opaque:M.transparent===!1&&M.blending===Or&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ht,alphaHash:ct,combine:M.combine,mapUv:Me&&_(M.map.channel),aoMapUv:N&&_(M.aoMap.channel),lightMapUv:Wn&&_(M.lightMap.channel),bumpMapUv:Wt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:It&&_(M.displacementMap.channel),emissiveMapUv:pe&&_(M.emissiveMap.channel),metalnessMapUv:Rt&&_(M.metalnessMap.channel),roughnessMapUv:R&&_(M.roughnessMap.channel),anisotropyMapUv:at&&_(M.anisotropyMap.channel),clearcoatMapUv:dt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(M.sheenRoughnessMap.channel),specularMapUv:qt&&_(M.specularMap.channel),specularColorMapUv:Gt&&_(M.specularColorMap.channel),specularIntensityMapUv:ue&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:Z&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xt||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(Me||Z),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&Jt.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zn,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=g[M.type];let P;if(S){const L=Si[S];P=By.clone(L.uniforms)}else P=M.uniforms;return P}function C(M,S){let P;for(let L=0,I=h.length;L<I;L++){const B=h[L];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new ZM(n,S,M,r),h.push(P)),P}function x(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function b(M){c.remove(M)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:x,releaseShaderCache:b,programs:h,dispose:T}}function nb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ib(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sm(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||ib),i.length>1&&i.sort(d||im),s.length>1&&s.sort(d||im)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sb(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new sm,n.set(i,[o])):s>=r.length?(o=new sm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Qt};break;case"SpotLight":e={position:new D,direction:new D,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ob(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ab=0;function cb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lb(n){const t=new rb,e=ob(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new Te,o=new Te;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,y=0,v=0,C=0,x=0,b=0;l.sort(cb);for(let M=0,S=l.length;M<S;M++){const P=l[M],L=P.color,I=P.intensity,B=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],I);b++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(I),W.distance=B,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[_]=W;const J=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,J.updateMatrices(P),P.castShadow&&x++),i.spotLightMatrix[_]=J.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=q,v++}_++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(L).multiplyScalar(I),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(I),W.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==C||T.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+C-x,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=C,T.numLightProbes=b,i.version=ab++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const y=l[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function rm(n){const t=new lb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hb(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new rm(n),t.set(s,[a])):r>=o.length?(a=new rm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class ub extends za{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class db extends za{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mb(n,t,e){let i=new jg;const s=new Ht,r=new Ht,o=new De,a=new ub({depthPacking:Xv}),c=new db,l={},h=e.maxTextureSize,u={[Ms]:Tn,[Tn]:Ms,[Zn]:Zn},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:fb,fragmentShader:pb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ve;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wg;let p=this.type;this.render=function(x,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ys),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Gi&&this.type===Gi,B=p===Gi&&this.type!==Gi;for(let q=0,W=x.length;q<W;q++){const J=x[q],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const rt=H.getFrameExtents();if(s.multiply(rt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y)),H.map===null||I===!0||B===!0){const vt=this.type!==Gi?{minFilter:kn,magFilter:kn}:{};H.map!==null&&H.map.dispose(),H.map=new bs(s.x,s.y,vt),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ut=H.getViewportCount();for(let vt=0;vt<ut;vt++){const zt=H.getViewport(vt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),L.viewport(o),H.updateMatrices(J,vt),i=H.getFrustum(),v(b,T,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Gi&&w(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,P)};function w(x,b){const T=t.update(_);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new bs(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(b,null,T,d,_,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(b,null,T,f,_,null)}function y(x,b,T,M){let S=null;const P=T.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)S=P;else if(S=T.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const L=S.uuid,I=b.uuid;let B=l[L];B===void 0&&(B={},l[L]=B);let q=B[I];q===void 0&&(q=S.clone(),B[I]=q,b.addEventListener("dispose",C)),S=q}if(S.visible=b.visible,S.wireframe=b.wireframe,M===Gi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:u[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=T}return S}function v(x,b,T,M,S){if(x.visible===!1)return;if(x.layers.test(b.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&S===Gi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,x.matrixWorld);const I=t.update(x),B=x.material;if(Array.isArray(B)){const q=I.groups;for(let W=0,J=q.length;W<J;W++){const H=q[W],rt=B[H.materialIndex];if(rt&&rt.visible){const ut=y(x,rt,M,S);x.onBeforeShadow(n,x,b,T,I,ut,H),n.renderBufferDirect(T,null,I,ut,x,H),x.onAfterShadow(n,x,b,T,I,ut,H)}}}else if(B.visible){const q=y(x,B,M,S);x.onBeforeShadow(n,x,b,T,I,q,null),n.renderBufferDirect(T,null,I,q,x,null),x.onAfterShadow(n,x,b,T,I,q,null)}}const L=x.children;for(let I=0,B=L.length;I<B;I++)v(L[I],b,T,M,S)}function C(x){x.target.removeEventListener("dispose",C);for(const T in l){const M=l[T],S=x.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const gb={[ou]:au,[cu]:uu,[lu]:du,[bo]:hu,[au]:ou,[uu]:cu,[du]:lu,[hu]:bo};function _b(n,t){function e(){let U=!1;const ot=new De;let X=null;const Z=new De(0,0,0,0);return{setMask:function(ht){X!==ht&&!U&&(n.colorMask(ht,ht,ht,ht),X=ht)},setLocked:function(ht){U=ht},setClear:function(ht,ct,Nt,Pe,en){en===!0&&(ht*=Pe,ct*=Pe,Nt*=Pe),ot.set(ht,ct,Nt,Pe),Z.equals(ot)===!1&&(n.clearColor(ht,ct,Nt,Pe),Z.copy(ot))},reset:function(){U=!1,X=null,Z.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,X=null,Z=null,ht=null;return{setReversed:function(ct){if(ot!==ct){const Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const Pe=ht;ht=null,this.setClear(Pe)}ot=ct},getReversed:function(){return ot},setTest:function(ct){ct?it(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(ct){X!==ct&&!U&&(n.depthMask(ct),X=ct)},setFunc:function(ct){if(ot&&(ct=gb[ct]),Z!==ct){switch(ct){case ou:n.depthFunc(n.NEVER);break;case au:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case hu:n.depthFunc(n.GEQUAL);break;case uu:n.depthFunc(n.GREATER);break;case du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ct}},setLocked:function(ct){U=ct},setClear:function(ct){ht!==ct&&(ot&&(ct=1-ct),n.clearDepth(ct),ht=ct)},reset:function(){U=!1,X=null,Z=null,ht=null,ot=!1}}}function s(){let U=!1,ot=null,X=null,Z=null,ht=null,ct=null,Nt=null,Pe=null,en=null;return{setTest:function(ae){U||(ae?it(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(ae){ot!==ae&&!U&&(n.stencilMask(ae),ot=ae)},setFunc:function(ae,ni,Ii){(X!==ae||Z!==ni||ht!==Ii)&&(n.stencilFunc(ae,ni,Ii),X=ae,Z=ni,ht=Ii)},setOp:function(ae,ni,Ii){(ct!==ae||Nt!==ni||Pe!==Ii)&&(n.stencilOp(ae,ni,Ii),ct=ae,Nt=ni,Pe=Ii)},setLocked:function(ae){U=ae},setClear:function(ae){en!==ae&&(n.clearStencil(ae),en=ae)},reset:function(){U=!1,ot=null,X=null,Z=null,ht=null,ct=null,Nt=null,Pe=null,en=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,y=null,v=null,C=null,x=null,b=new Qt(0,0,0),T=0,M=!1,S=null,P=null,L=null,I=null,B=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=J>=2);let rt=null,ut={};const vt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),ie=new De().fromArray(vt),j=new De().fromArray(zt);function tt(U,ot,X,Z){const ht=new Uint8Array(4),ct=n.createTexture();n.bindTexture(U,ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<X;Nt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(ot+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ct}const _t={};_t[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(bo),Wt(!1),Xt(hp),it(n.CULL_FACE),N(ys);function it(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Et(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Lt(U,ot){return u[U]!==ot?(n.bindFramebuffer(U,ot),u[U]=ot,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function kt(U,ot){let X=f,Z=!1;if(U){X=d.get(ot),X===void 0&&(X=[],d.set(ot,X));const ht=U.textures;if(X.length!==ht.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Nt=ht.length;ct<Nt;ct++)X[ct]=n.COLOR_ATTACHMENT0+ct;X.length=ht.length,Z=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,Z=!0);Z&&n.drawBuffers(X)}function Me(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const jt={[Ns]:n.FUNC_ADD,[_v]:n.FUNC_SUBTRACT,[vv]:n.FUNC_REVERSE_SUBTRACT};jt[yv]=n.MIN,jt[xv]=n.MAX;const Le={[Sv]:n.ZERO,[Mv]:n.ONE,[bv]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[Cv]:n.SRC_ALPHA_SATURATE,[Av]:n.DST_COLOR,[wv]:n.DST_ALPHA,[Ev]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[Pv]:n.ONE_MINUS_DST_COLOR,[Tv]:n.ONE_MINUS_DST_ALPHA,[Rv]:n.CONSTANT_COLOR,[Lv]:n.ONE_MINUS_CONSTANT_COLOR,[Iv]:n.CONSTANT_ALPHA,[Dv]:n.ONE_MINUS_CONSTANT_ALPHA};function N(U,ot,X,Z,ht,ct,Nt,Pe,en,ae){if(U===ys){_===!0&&(Et(n.BLEND),_=!1);return}if(_===!1&&(it(n.BLEND),_=!0),U!==gv){if(U!==m||ae!==M){if((p!==Ns||v!==Ns)&&(n.blendEquation(n.FUNC_ADD),p=Ns,v=Ns),ae)switch(U){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFunc(n.ONE,n.ONE);break;case up:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case up:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,y=null,C=null,x=null,b.set(0,0,0),T=0,m=U,M=ae}return}ht=ht||ot,ct=ct||X,Nt=Nt||Z,(ot!==p||ht!==v)&&(n.blendEquationSeparate(jt[ot],jt[ht]),p=ot,v=ht),(X!==w||Z!==y||ct!==C||Nt!==x)&&(n.blendFuncSeparate(Le[X],Le[Z],Le[ct],Le[Nt]),w=X,y=Z,C=ct,x=Nt),(Pe.equals(b)===!1||en!==T)&&(n.blendColor(Pe.r,Pe.g,Pe.b,en),b.copy(Pe),T=en),m=U,M=!1}function Wn(U,ot){U.side===Zn?Et(n.CULL_FACE):it(n.CULL_FACE);let X=U.side===Tn;ot&&(X=!X),Wt(X),U.blending===Or&&U.transparent===!1?N(ys):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Z=U.stencilWrite;a.setTest(Z),Z&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function Xt(U){U!==fv?(it(n.CULL_FACE),U!==P&&(U===hp?n.cullFace(n.BACK):U===pv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),P=U}function It(U){U!==L&&(W&&n.lineWidth(U),L=U)}function pe(U,ot,X){U?(it(n.POLYGON_OFFSET_FILL),(I!==ot||B!==X)&&(n.polygonOffset(ot,X),I=ot,B=X)):Et(n.POLYGON_OFFSET_FILL)}function Rt(U){U?it(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function R(U){U===void 0&&(U=n.TEXTURE0+q-1),rt!==U&&(n.activeTexture(U),rt=U)}function E(U,ot,X){X===void 0&&(rt===null?X=n.TEXTURE0+q-1:X=rt);let Z=ut[X];Z===void 0&&(Z={type:void 0,texture:void 0},ut[X]=Z),(Z.type!==U||Z.texture!==ot)&&(rt!==X&&(n.activeTexture(X),rt=X),n.bindTexture(U,ot||_t[U]),Z.type=U,Z.texture=ot)}function O(){const U=ut[rt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){ie.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function mt(U){j.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function qt(U,ot){let X=l.get(ot);X===void 0&&(X=new WeakMap,l.set(ot,X));let Z=X.get(U);Z===void 0&&(Z=n.getUniformBlockIndex(ot,U.name),X.set(U,Z))}function Gt(U,ot){const Z=l.get(ot).get(U);c.get(ot)!==Z&&(n.uniformBlockBinding(ot,Z,U.__bindingPointIndex),c.set(ot,Z))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ut={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,y=null,v=null,C=null,x=null,b=new Qt(0,0,0),T=0,M=!1,S=null,P=null,L=null,I=null,B=null,ie.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Et,bindFramebuffer:Lt,drawBuffers:kt,useProgram:Me,setBlending:N,setMaterial:Wn,setFlipSided:Wt,setCullFace:Xt,setLineWidth:It,setPolygonOffset:pe,setScissorTest:Rt,activeTexture:R,bindTexture:E,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:pt,texImage3D:Dt,updateUBOMapping:qt,uniformBlockBinding:Gt,texStorage2D:Yt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:Tt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Ut,viewport:mt,reset:ue}}function om(n,t,e,i){const s=vb(i);switch(e){case Lg:return n*t;case Dg:return n*t;case Ug:return n*t*2;case Fg:return n*t/s.components*s.byteLength;case Od:return n*t/s.components*s.byteLength;case kg:return n*t*2/s.components*s.byteLength;case zd:return n*t*2/s.components*s.byteLength;case Ig:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Gd:return n*t*4/s.components*s.byteLength;case Bc:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vu:case xu:return Math.max(n,16)*Math.max(t,8)/4;case _u:case yu:return Math.max(n,8)*Math.max(t,8)/2;case Su:case Mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Au:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Du:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ku:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Bu:case Ou:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ng:case zu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gu:case Vu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vb(n){switch(n){case wi:case Pg:return{byteLength:1,components:1};case Ra:case Cg:case Vo:return{byteLength:2,components:1};case Nd:case Bd:return{byteLength:2,components:4};case Js:case kd:case Mi:return{byteLength:4,components:1};case Rg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yb(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return f?new OffscreenCanvas(R,E):Qc("canvas")}function _(R,E,O){let K=1;const Q=Rt(R);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(K*Q.width),Tt=Math.floor(K*Q.height);u===void 0&&(u=g(Y,Tt));const at=E?g(Y,Tt):u;return at.width=Y,at.height=Tt,at.getContext("2d").drawImage(R,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Tt+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,E,O,K,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=E;if(E===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),E===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),E===n.RGBA){const Tt=Q?dl:Jt.getTransfer(K);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Tt===ce?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,E){let O;return R?E===null||E===Js||E===To?O=n.DEPTH24_STENCIL8:E===Mi?O=n.DEPTH32F_STENCIL8:E===Ra&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Js||E===To?O=n.DEPTH_COMPONENT24:E===Mi?O=n.DEPTH_COMPONENT32F:E===Ra&&(O=n.DEPTH_COMPONENT16),O}function C(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==kn&&R.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function x(R){const E=R.target;E.removeEventListener("dispose",x),T(E),E.isVideoTexture&&h.delete(E)}function b(R){const E=R.target;E.removeEventListener("dispose",b),S(E)}function T(R){const E=i.get(R);if(E.__webglInit===void 0)return;const O=R.source,K=d.get(O);if(K){const Q=K[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(K).length===0&&d.delete(O)}i.remove(R)}function M(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const O=R.source,K=d.get(O);delete K[E.__cacheKey],o.memory.textures--}function S(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let Q=0;Q<E.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=R.textures;for(let K=0,Q=O.length;K<Q;K++){const Y=i.get(O[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[K])}i.remove(R)}let P=0;function L(){P=0}function I(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function B(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function q(R,E){const O=i.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,R,E);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+E)}function W(R,E){const O=i.get(R);if(R.version>0&&O.__version!==R.version){j(O,R,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+E)}function J(R,E){const O=i.get(R);if(R.version>0&&O.__version!==R.version){j(O,R,E);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+E)}function H(R,E){const O=i.get(R);if(R.version>0&&O.__version!==R.version){tt(O,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+E)}const rt={[mu]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[gu]:n.MIRRORED_REPEAT},ut={[kn]:n.NEAREST,[Hv]:n.NEAREST_MIPMAP_NEAREST,[Qa]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Vl]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},vt={[jv]:n.NEVER,[ty]:n.ALWAYS,[Yv]:n.LESS,[Bg]:n.LEQUAL,[Kv]:n.EQUAL,[Qv]:n.GEQUAL,[Zv]:n.GREATER,[Jv]:n.NOTEQUAL};function zt(R,E){if(E.type===Mi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===Vl||E.magFilter===Qa||E.magFilter===Wi||E.minFilter===wn||E.minFilter===Vl||E.minFilter===Qa||E.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,rt[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ut[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kn||E.minFilter!==Qa&&E.minFilter!==Wi||E.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ie(R,E){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",x));const K=E.source;let Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));const Y=B(E);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[Y].usedTimes++;const Tt=Q[R.__cacheKey];Tt!==void 0&&(Q[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(E)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return O}function j(R,E,O){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);const Q=ie(R,E),Y=E.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+O);const Tt=i.get(Y);if(Y.version!==Tt.__version||Q===!0){e.activeTexture(n.TEXTURE0+O);const at=Jt.getPrimaries(Jt.workingColorSpace),dt=E.colorSpace===_s?null:Jt.getPrimaries(E.colorSpace),Yt=E.colorSpace===_s||at===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let et=_(E.image,!1,s.maxTextureSize);et=pe(E,et);const pt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type);let Ut=y(E.internalFormat,pt,Dt,E.colorSpace,E.isVideoTexture);zt(K,E);let mt;const qt=E.mipmaps,Gt=E.isVideoTexture!==!0,ue=Tt.__version===void 0||Q===!0,U=Y.dataReady,ot=C(E,et);if(E.isDepthTexture)Ut=v(E.format===Ao,E.type),ue&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Ut,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Ut,et.width,et.height,0,pt,Dt,null));else if(E.isDataTexture)if(qt.length>0){Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ot,Ut,qt[0].width,qt[0].height);for(let X=0,Z=qt.length;X<Z;X++)mt=qt[X],Gt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,Dt,mt.data):e.texImage2D(n.TEXTURE_2D,X,Ut,mt.width,mt.height,0,pt,Dt,mt.data);E.generateMipmaps=!1}else Gt?(ue&&e.texStorage2D(n.TEXTURE_2D,ot,Ut,et.width,et.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,pt,Dt,et.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,et.width,et.height,0,pt,Dt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Ut,qt[0].width,qt[0].height,et.depth);for(let X=0,Z=qt.length;X<Z;X++)if(mt=qt[X],E.format!==Jn)if(pt!==null)if(Gt){if(U)if(E.layerUpdates.size>0){const ht=om(mt.width,mt.height,E.format,E.type);for(const ct of E.layerUpdates){const Nt=mt.data.subarray(ct*ht/mt.data.BYTES_PER_ELEMENT,(ct+1)*ht/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ct,mt.width,mt.height,1,pt,Nt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,et.depth,pt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ut,mt.width,mt.height,et.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,et.depth,pt,Dt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Ut,mt.width,mt.height,et.depth,0,pt,Dt,mt.data)}else{Gt&&ue&&e.texStorage2D(n.TEXTURE_2D,ot,Ut,qt[0].width,qt[0].height);for(let X=0,Z=qt.length;X<Z;X++)mt=qt[X],E.format!==Jn?pt!==null?Gt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Ut,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,Dt,mt.data):e.texImage2D(n.TEXTURE_2D,X,Ut,mt.width,mt.height,0,pt,Dt,mt.data)}else if(E.isDataArrayTexture)if(Gt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Ut,et.width,et.height,et.depth),U)if(E.layerUpdates.size>0){const X=om(et.width,et.height,E.format,E.type);for(const Z of E.layerUpdates){const ht=et.data.subarray(Z*X/et.data.BYTES_PER_ELEMENT,(Z+1)*X/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,pt,Dt,ht)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,Dt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,et.width,et.height,et.depth,0,pt,Dt,et.data);else if(E.isData3DTexture)Gt?(ue&&e.texStorage3D(n.TEXTURE_3D,ot,Ut,et.width,et.height,et.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,Dt,et.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,et.width,et.height,et.depth,0,pt,Dt,et.data);else if(E.isFramebufferTexture){if(ue)if(Gt)e.texStorage2D(n.TEXTURE_2D,ot,Ut,et.width,et.height);else{let X=et.width,Z=et.height;for(let ht=0;ht<ot;ht++)e.texImage2D(n.TEXTURE_2D,ht,Ut,X,Z,0,pt,Dt,null),X>>=1,Z>>=1}}else if(qt.length>0){if(Gt&&ue){const X=Rt(qt[0]);e.texStorage2D(n.TEXTURE_2D,ot,Ut,X.width,X.height)}for(let X=0,Z=qt.length;X<Z;X++)mt=qt[X],Gt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,pt,Dt,mt):e.texImage2D(n.TEXTURE_2D,X,Ut,pt,Dt,mt);E.generateMipmaps=!1}else if(Gt){if(ue){const X=Rt(et);e.texStorage2D(n.TEXTURE_2D,ot,Ut,X.width,X.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Dt,et)}else e.texImage2D(n.TEXTURE_2D,0,Ut,pt,Dt,et);m(E)&&p(K),Tt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function tt(R,E,O){if(E.image.length!==6)return;const K=ie(R,E),Q=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const Y=i.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(n.TEXTURE0+O);const Tt=Jt.getPrimaries(Jt.workingColorSpace),at=E.colorSpace===_s?null:Jt.getPrimaries(E.colorSpace),dt=E.colorSpace===_s||Tt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let Z=0;Z<6;Z++)!Yt&&!et?pt[Z]=_(E.image[Z],!0,s.maxCubemapSize):pt[Z]=et?E.image[Z].image:E.image[Z],pt[Z]=pe(E,pt[Z]);const Dt=pt[0],Ut=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),qt=y(E.internalFormat,Ut,mt,E.colorSpace),Gt=E.isVideoTexture!==!0,ue=Y.__version===void 0||K===!0,U=Q.dataReady;let ot=C(E,Dt);zt(n.TEXTURE_CUBE_MAP,E);let X;if(Yt){Gt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,qt,Dt.width,Dt.height);for(let Z=0;Z<6;Z++){X=pt[Z].mipmaps;for(let ht=0;ht<X.length;ht++){const ct=X[ht];E.format!==Jn?Ut!==null?Gt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,ct.width,ct.height,Ut,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,qt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,ct.width,ct.height,Ut,mt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,qt,ct.width,ct.height,0,Ut,mt,ct.data)}}}else{if(X=E.mipmaps,Gt&&ue){X.length>0&&ot++;const Z=Rt(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pt[Z].width,pt[Z].height,Ut,mt,pt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,pt[Z].width,pt[Z].height,0,Ut,mt,pt[Z].data);for(let ht=0;ht<X.length;ht++){const Nt=X[ht].image[Z].image;Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,Nt.width,Nt.height,Ut,mt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,qt,Nt.width,Nt.height,0,Ut,mt,Nt.data)}}else{Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ut,mt,pt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,Ut,mt,pt[Z]);for(let ht=0;ht<X.length;ht++){const ct=X[ht];Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,Ut,mt,ct.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,qt,Ut,mt,ct.image[Z])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function _t(R,E,O,K,Q,Y){const Tt=r.convert(O.format,O.colorSpace),at=r.convert(O.type),dt=y(O.internalFormat,Tt,at,O.colorSpace),Yt=i.get(E),et=i.get(O);if(et.__renderTarget=E,!Yt.__hasExternalTextures){const pt=Math.max(1,E.width>>Y),Dt=Math.max(1,E.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,dt,pt,Dt,E.depth,0,Tt,at,null):e.texImage2D(Q,Y,dt,pt,Dt,0,Tt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,et.__webglTexture,0,Wt(E)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,et.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(R,E,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const K=E.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=v(E.stencilBuffer,Q),Tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Wt(E);Xt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Y,E.width,E.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,R)}else{const K=E.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],Tt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),dt=y(Y.internalFormat,Tt,at,Y.colorSpace),Yt=Wt(E);O&&Xt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,dt,E.width,E.height):Xt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,dt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const Q=K.__webglTexture,Y=Wt(E);if(E.depthTexture.format===zr)Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Ao)Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const E=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=K}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Et(E.__webglFramebuffer,R)}else if(O){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),it(E.__webglDepthbuffer[K],R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),it(E.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(R,E,O){const K=i.get(R);E!==void 0&&_t(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Lt(R)}function Me(R){const E=R.texture,O=i.get(R),K=i.get(E);R.addEventListener("dispose",b);const Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let dt=0;dt<E.mipmaps.length;dt++)O.__webglFramebuffer[at][dt]=n.createFramebuffer()}else O.__webglFramebuffer[at]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)O.__webglFramebuffer[at]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let at=0,dt=Q.length;at<dt;at++){const Yt=i.get(Q[at]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Xt(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){const dt=Q[at];O.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const Yt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),pt=y(dt.internalFormat,Yt,et,dt.colorSpace,R.isXRRenderTarget===!0),Dt=Wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,O.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),it(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)_t(O.__webglFramebuffer[at][dt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else _t(O.__webglFramebuffer[at],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let at=0,dt=Q.length;at<dt;at++){const Yt=Q[at],et=i.get(Yt);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),zt(n.TEXTURE_2D,Yt),_t(O.__webglFramebuffer,R,Yt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(Yt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),zt(at,E),E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)_t(O.__webglFramebuffer[dt],R,E,n.COLOR_ATTACHMENT0,at,dt);else _t(O.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,at,0);m(E)&&p(at),e.unbindTexture()}R.depthBuffer&&Lt(R)}function jt(R){const E=R.textures;for(let O=0,K=E.length;O<K;O++){const Q=E[O];if(m(Q)){const Y=w(R),Tt=i.get(Q).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}const Le=[],N=[];function Wn(R){if(R.samples>0){if(Xt(R)===!1){const E=R.textures,O=R.width,K=R.height;let Q=n.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(R),at=E.length>1;if(at)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);const Yt=i.get(E[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,O,K,0,0,O,K,Q,n.NEAREST),c===!0&&(Le.length=0,N.length=0,Le.push(n.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(Y),N.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);const Yt=i.get(E[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Wt(R){return Math.min(s.maxSamples,R.samples)}function Xt(R){const E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(R){const E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function pe(R,E){const O=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Ho&&O!==_s&&(Jt.getTransfer(O)===ce?(K!==Jn||Q!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=kt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Wn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Xt}function xb(n,t){function e(i,s=_s){let r;const o=Jt.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pg)return n.BYTE;if(i===Cg)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===kd)return n.INT;if(i===Js)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Vo)return n.HALF_FLOAT;if(i===Lg)return n.ALPHA;if(i===Ig)return n.RGB;if(i===Jn)return n.RGBA;if(i===Dg)return n.LUMINANCE;if(i===Ug)return n.LUMINANCE_ALPHA;if(i===zr)return n.DEPTH_COMPONENT;if(i===Ao)return n.DEPTH_STENCIL;if(i===Fg)return n.RED;if(i===Od)return n.RED_INTEGER;if(i===kg)return n.RG;if(i===zd)return n.RG_INTEGER;if(i===Gd)return n.RGBA_INTEGER;if(i===Bc||i===Oc||i===zc||i===Gc)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===vu||i===yu||i===xu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Su||i===Mu||i===bu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Su||i===Mu)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eu||i===wu||i===Tu||i===Au||i===Pu||i===Cu||i===Ru||i===Lu||i===Iu||i===Du||i===Uu||i===Fu||i===ku||i===Nu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Au)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ru)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Iu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Du)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ku)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nu)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Bu||i===Ou)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ng||i===zu||i===Gu||i===Vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Sb extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $i extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mb={type:"move"};class mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:bb,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tb extends Wo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new wb,m=e.getContextAttributes();let p=null,w=null;const y=[],v=[],C=new Ht;let x=null;const b=new Fn;b.viewport=new De;const T=new Fn;T.viewport=new De;const M=[b,T],S=new Sb;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=y[j];return tt===void 0&&(tt=new mh,y[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=y[j];return tt===void 0&&(tt=new mh,y[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=y[j];return tt===void 0&&(tt=new mh,y[j]=tt),tt.getHandSpace()};function I(j){const tt=v.indexOf(j.inputSource);if(tt===-1)return;const _t=y[tt];_t!==void 0&&(_t.update(j.inputSource,j.frame,l||o),_t.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let j=0;j<y.length;j++){const tt=v[j];tt!==null&&(v[j]=null,y[j].disconnect(tt))}P=null,L=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new bs(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,_t=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ao:zr,_t=m.stencil?To:Js);const Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new bs(d.textureWidth,d.textureHeight,{format:Jn,type:wi,depthTexture:new Zg(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(j){for(let tt=0;tt<j.removed.length;tt++){const _t=j.removed[tt],it=v.indexOf(_t);it>=0&&(v[it]=null,y[it].disconnect(_t))}for(let tt=0;tt<j.added.length;tt++){const _t=j.added[tt];let it=v.indexOf(_t);if(it===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=v.length){v.push(_t),it=Lt;break}else if(v[Lt]===null){v[Lt]=_t,it=Lt;break}if(it===-1)break}const Et=y[it];Et&&Et.connect(_t)}}const W=new D,J=new D;function H(j,tt,_t){W.setFromMatrixPosition(tt.matrixWorld),J.setFromMatrixPosition(_t.matrixWorld);const it=W.distanceTo(J),Et=tt.projectionMatrix.elements,Lt=_t.projectionMatrix.elements,kt=Et[14]/(Et[10]-1),Me=Et[14]/(Et[10]+1),jt=(Et[9]+1)/Et[5],Le=(Et[9]-1)/Et[5],N=(Et[8]-1)/Et[0],Wn=(Lt[8]+1)/Lt[0],Wt=kt*N,Xt=kt*Wn,It=it/(-N+Wn),pe=It*-N;if(tt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(pe),j.translateZ(It),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Rt=kt+It,R=Me+It,E=Wt-pe,O=Xt+(it-pe),K=jt*Me/R*Rt,Q=Le*Me/R*Rt;j.projectionMatrix.makePerspective(E,O,K,Q,Rt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function rt(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let tt=j.near,_t=j.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),S.near=T.near=b.near=tt,S.far=T.far=b.far=_t,(P!==S.near||L!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,L=S.far),b.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,S.layers.mask=b.layers.mask|T.layers.mask;const it=j.parent,Et=S.cameras;rt(S,it);for(let Lt=0;Lt<Et.length;Lt++)rt(Et[Lt],it);Et.length===2?H(S,b,T):S.projectionMatrix.copy(b.projectionMatrix),ut(j,S,it)};function ut(j,tt,_t){_t===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(_t.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=La*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let vt=null;function zt(j,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let it=!1;_t.length!==S.cameras.length&&(S.cameras.length=0,it=!0);for(let Lt=0;Lt<_t.length;Lt++){const kt=_t[Lt];let Me=null;if(f!==null)Me=f.getViewport(kt);else{const Le=u.getViewSubImage(d,kt);Me=Le.viewport,Lt===0&&(t.setRenderTargetTextures(w,Le.colorTexture,d.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(w))}let jt=M[Lt];jt===void 0&&(jt=new Fn,jt.layers.enable(Lt),jt.viewport=new De,M[Lt]=jt),jt.matrix.fromArray(kt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(kt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Me.x,Me.y,Me.width,Me.height),Lt===0&&(S.matrix.copy(jt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),it===!0&&S.cameras.push(jt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Lt=u.getDepthInformation(_t[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let _t=0;_t<y.length;_t++){const it=v[_t],Et=y[_t];it!==null&&Et!==void 0&&Et.update(it,tt,l||o)}vt&&vt(j,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const ie=new Yg;ie.setAnimationLoop(zt),this.setAnimationLoop=function(j){vt=j},this.dispose=function(){}}}const Ds=new Zi,Ab=new Te;function Pb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(Ds)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cb(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){const v=y.program;i.uniformBlockBinding(w,v)}function l(w,y){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));const C=y.program;i.updateUBOMapping(w,C);const x=t.render.frame;r[w.id]!==x&&(d(w),r[w.id]=x)}function h(w){const y=u();w.__bindingPointIndex=y;const v=n.createBuffer(),C=w.__size,x=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],v=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let x=0,b=v.length;x<b;x++){const T=Array.isArray(v[x])?v[x]:[v[x]];for(let M=0,S=T.length;M<S;M++){const P=T[M];if(f(P,x,M,C)===!0){const L=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let q=0;q<I.length;q++){const W=I[q],J=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+B,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,y,v,C){const x=w.value,b=y+"_"+v;if(C[b]===void 0)return typeof x=="number"||typeof x=="boolean"?C[b]=x:C[b]=x.clone(),!0;{const T=C[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return C[b]=x,!0}else if(T.equals(x)===!1)return T.copy(x),!0}return!1}function g(w){const y=w.uniforms;let v=0;const C=16;for(let b=0,T=y.length;b<T;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,P=M.length;S<P;S++){const L=M[S],I=Array.isArray(L.value)?L.value:[L.value];for(let B=0,q=I.length;B<q;B++){const W=I[B],J=_(W),H=v%C,rt=H%J.boundary,ut=H+rt;v+=rt,ut!==0&&C-ut<J.storage&&(v+=C-ut),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=J.storage}}}const x=v%C;return x>0&&(v+=C-x),w.__size=v,w.__cache={},this}function _(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Rb{constructor(t={}){const{canvas:e=vy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Yi,this.toneMappingExposure=1;const v=this;let C=!1,x=0,b=0,T=null,M=-1,S=null;const P=new De,L=new De;let I=null;const B=new Qt(0);let q=0,W=e.width,J=e.height,H=1,rt=null,ut=null;const vt=new De(0,0,W,J),zt=new De(0,0,W,J);let ie=!1;const j=new jg;let tt=!1,_t=!1;const it=new Te,Et=new Te,Lt=new D,kt=new De,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Le(){return T===null?H:1}let N=i;function Wn(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fd}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const F="webgl2";if(N=Wn(F,A),N===null)throw Wn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Wt,Xt,It,pe,Rt,R,E,O,K,Q,Y,Tt,at,dt,Yt,et,pt,Dt,Ut,mt,qt,Gt,ue,U;function ot(){Wt=new FS(N),Wt.init(),Gt=new xb(N,Wt),Xt=new CS(N,Wt,t,Gt),It=new _b(N,Wt),Xt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),pe=new BS(N),Rt=new nb,R=new yb(N,Wt,It,Rt,Xt,Gt,pe),E=new LS(v),O=new US(v),K=new Xy(N),ue=new AS(N,K),Q=new kS(N,K,pe,ue),Y=new zS(N,Q,K,pe),Ut=new OS(N,Xt,R),et=new RS(Rt),Tt=new eb(v,E,O,Wt,Xt,ue,et),at=new Pb(v,Rt),dt=new sb,Yt=new hb(Wt),Dt=new TS(v,E,O,It,Y,f,c),pt=new mb(v,Y,Xt),U=new Cb(N,pe,Xt,It),mt=new PS(N,Wt,pe),qt=new NS(N,Wt,pe),pe.programs=Tt.programs,v.capabilities=Xt,v.extensions=Wt,v.properties=Rt,v.renderLists=dt,v.shadowMap=pt,v.state=It,v.info=pe}ot();const X=new Tb(v,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(W,J,!1))},this.getSize=function(A){return A.set(W,J)},this.setSize=function(A,F,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,J=F,e.width=Math.floor(A*H),e.height=Math.floor(F*H),z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(W*H,J*H).floor()},this.setDrawingBufferSize=function(A,F,z){W=A,J=F,H=z,e.width=Math.floor(A*z),e.height=Math.floor(F*z),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,F,z,G){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,F,z,G),It.viewport(P.copy(vt).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(zt)},this.setScissor=function(A,F,z,G){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,F,z,G),It.scissor(L.copy(zt).multiplyScalar(H).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){It.setScissorTest(ie=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ut=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(A=!0,F=!0,z=!0){let G=0;if(A){let k=!1;if(T!==null){const nt=T.texture.format;k=nt===Gd||nt===zd||nt===Od}if(k){const nt=T.texture.type,lt=nt===wi||nt===Js||nt===Ra||nt===To||nt===Nd||nt===Bd,yt=Dt.getClearColor(),xt=Dt.getClearAlpha(),Ft=yt.r,Bt=yt.g,St=yt.b;lt?(g[0]=Ft,g[1]=Bt,g[2]=St,g[3]=xt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ft,_[1]=Bt,_[2]=St,_[3]=xt,N.clearBufferiv(N.COLOR,0,_))}else G|=N.COLOR_BUFFER_BIT}F&&(G|=N.DEPTH_BUFFER_BIT),z&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),dt.dispose(),Yt.dispose(),Rt.dispose(),E.dispose(),O.dispose(),Y.dispose(),ue.dispose(),U.dispose(),Tt.dispose(),X.dispose(),X.removeEventListener("sessionstart",np),X.removeEventListener("sessionend",ip),As.stop()};function Z(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=pe.autoReset,F=pt.enabled,z=pt.autoUpdate,G=pt.needsUpdate,k=pt.type;ot(),pe.autoReset=A,pt.enabled=F,pt.autoUpdate=z,pt.needsUpdate=G,pt.type=k}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){const F=A.target;F.removeEventListener("dispose",Nt),Pe(F)}function Pe(A){en(A),Rt.remove(A)}function en(A){const F=Rt.get(A).programs;F!==void 0&&(F.forEach(function(z){Tt.releaseProgram(z)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,z,G,k,nt){F===null&&(F=Me);const lt=k.isMesh&&k.matrixWorld.determinant()<0,yt=cv(A,F,z,G,k);It.setMaterial(G,lt);let xt=z.index,Ft=1;if(G.wireframe===!0){if(xt=Q.getWireframeAttribute(z),xt===void 0)return;Ft=2}const Bt=z.drawRange,St=z.attributes.position;let ee=Bt.start*Ft,de=(Bt.start+Bt.count)*Ft;nt!==null&&(ee=Math.max(ee,nt.start*Ft),de=Math.min(de,(nt.start+nt.count)*Ft)),xt!==null?(ee=Math.max(ee,0),de=Math.min(de,xt.count)):St!=null&&(ee=Math.max(ee,0),de=Math.min(de,St.count));const me=de-ee;if(me<0||me===1/0)return;ue.setup(k,G,yt,z,xt);let Mn,re=mt;if(xt!==null&&(Mn=K.get(xt),re=qt,re.setIndex(Mn)),k.isMesh)G.wireframe===!0?(It.setLineWidth(G.wireframeLinewidth*Le()),re.setMode(N.LINES)):re.setMode(N.TRIANGLES);else if(k.isLine){let At=G.linewidth;At===void 0&&(At=1),It.setLineWidth(At*Le()),k.isLineSegments?re.setMode(N.LINES):k.isLineLoop?re.setMode(N.LINE_LOOP):re.setMode(N.LINE_STRIP)}else k.isPoints?re.setMode(N.POINTS):k.isSprite&&re.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)re.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))re.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const At=k._multiDrawStarts,Di=k._multiDrawCounts,oe=k._multiDrawCount,ii=xt?K.get(xt).bytesPerElement:1,cr=Rt.get(G).currentProgram.getUniforms();for(let Pn=0;Pn<oe;Pn++)cr.setValue(N,"_gl_DrawID",Pn),re.render(At[Pn]/ii,Di[Pn])}else if(k.isInstancedMesh)re.renderInstances(ee,me,k.count);else if(z.isInstancedBufferGeometry){const At=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Di=Math.min(z.instanceCount,At);re.renderInstances(ee,me,Di)}else re.render(ee,me)};function ae(A,F,z){A.transparent===!0&&A.side===Zn&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,Ja(A,F,z),A.side=Ms,A.needsUpdate=!0,Ja(A,F,z),A.side=Zn):Ja(A,F,z)}this.compile=function(A,F,z=null){z===null&&(z=A),p=Yt.get(z),p.init(F),y.push(p),z.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==z&&A.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const nt=k.material;if(nt)if(Array.isArray(nt))for(let lt=0;lt<nt.length;lt++){const yt=nt[lt];ae(yt,z,k),G.add(yt)}else ae(nt,z,k),G.add(nt)}),y.pop(),p=null,G},this.compileAsync=function(A,F,z=null){const G=this.compile(A,F,z);return new Promise(k=>{function nt(){if(G.forEach(function(lt){Rt.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){k(A);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ni=null;function Ii(A){ni&&ni(A)}function np(){As.stop()}function ip(){As.start()}const As=new Yg;As.setAnimationLoop(Ii),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(A){ni=A,X.setAnimationLoop(A),A===null?As.stop():As.start()},X.addEventListener("sessionstart",np),X.addEventListener("sessionend",ip),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,T),p=Yt.get(A,y.length),p.init(F),y.push(p),Et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Et),_t=this.localClippingEnabled,tt=et.init(this.clippingPlanes,_t),m=dt.get(A,w.length),m.init(),w.push(m),X.enabled===!0&&X.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&Gl(nt,F,-1/0,v.sortObjects)}Gl(A,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,ut),jt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,jt&&Dt.addToRenderList(m,A),this.info.render.frame++,tt===!0&&et.beginShadows();const z=p.state.shadowsArray;pt.render(z,A,F),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const nt=F.cameras;if(k.length>0)for(let lt=0,yt=nt.length;lt<yt;lt++){const xt=nt[lt];rp(G,k,A,xt)}jt&&Dt.render(A);for(let lt=0,yt=nt.length;lt<yt;lt++){const xt=nt[lt];sp(m,A,xt,xt.viewport)}}else k.length>0&&rp(G,k,A,F),jt&&Dt.render(A),sp(m,A,F);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(v,A,F),ue.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],tt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Gl(A,F,z,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){G&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);const lt=Y.update(A),yt=A.material;yt.visible&&m.push(A,lt,yt,z,kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const lt=Y.update(A),yt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),kt.copy(lt.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(yt)){const xt=lt.groups;for(let Ft=0,Bt=xt.length;Ft<Bt;Ft++){const St=xt[Ft],ee=yt[St.materialIndex];ee&&ee.visible&&m.push(A,lt,ee,z,kt.z,St)}}else yt.visible&&m.push(A,lt,yt,z,kt.z,null)}}const nt=A.children;for(let lt=0,yt=nt.length;lt<yt;lt++)Gl(nt[lt],F,z,G)}function sp(A,F,z,G){const k=A.opaque,nt=A.transmissive,lt=A.transparent;p.setupLightsView(z),tt===!0&&et.setGlobalState(v.clippingPlanes,z),G&&It.viewport(P.copy(G)),k.length>0&&Za(k,F,z),nt.length>0&&Za(nt,F,z),lt.length>0&&Za(lt,F,z),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function rp(A,F,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new bs(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Vo:wi,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[G.id],lt=G.viewport||P;nt.setSize(lt.z,lt.w);const yt=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Dt.render(z);const xt=v.toneMapping;v.toneMapping=Yi;const Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),tt===!0&&et.setGlobalState(v.clippingPlanes,G),Za(A,z,G),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let St=0,ee=F.length;St<ee;St++){const de=F[St],me=de.object,Mn=de.geometry,re=de.material,At=de.group;if(re.side===Zn&&me.layers.test(G.layers)){const Di=re.side;re.side=Tn,re.needsUpdate=!0,op(me,z,G,Mn,re,At),re.side=Di,re.needsUpdate=!0,Bt=!0}}Bt===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}v.setRenderTarget(yt),v.setClearColor(B,q),Ft!==void 0&&(G.viewport=Ft),v.toneMapping=xt}function Za(A,F,z){const G=F.isScene===!0?F.overrideMaterial:null;for(let k=0,nt=A.length;k<nt;k++){const lt=A[k],yt=lt.object,xt=lt.geometry,Ft=G===null?lt.material:G,Bt=lt.group;yt.layers.test(z.layers)&&op(yt,F,z,xt,Ft,Bt)}}function op(A,F,z,G,k,nt){A.onBeforeRender(v,F,z,G,k,nt),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,F,z,G,A,nt),k.transparent===!0&&k.side===Zn&&k.forceSinglePass===!1?(k.side=Tn,k.needsUpdate=!0,v.renderBufferDirect(z,F,G,k,A,nt),k.side=Ms,k.needsUpdate=!0,v.renderBufferDirect(z,F,G,k,A,nt),k.side=Zn):v.renderBufferDirect(z,F,G,k,A,nt),A.onAfterRender(v,F,z,G,k,nt)}function Ja(A,F,z){F.isScene!==!0&&(F=Me);const G=Rt.get(A),k=p.state.lights,nt=p.state.shadowsArray,lt=k.state.version,yt=Tt.getParameters(A,k.state,nt,F,z),xt=Tt.getProgramCacheKey(yt);let Ft=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?O:E).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",Nt),Ft=new Map,G.programs=Ft);let Bt=Ft.get(xt);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===lt)return cp(A,yt),Bt}else yt.uniforms=Tt.getUniforms(A),A.onBeforeCompile(yt,v),Bt=Tt.acquireProgram(yt,xt),Ft.set(xt,Bt),G.uniforms=yt.uniforms;const St=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(St.clippingPlanes=et.uniform),cp(A,yt),G.needsLights=hv(A),G.lightsStateVersion=lt,G.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.lightProbe.value=k.state.probe,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.directionalShadowMap.value=k.state.directionalShadowMap,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotShadowMap.value=k.state.spotShadowMap,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMap.value=k.state.pointShadowMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function ap(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Hc.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function cp(A,F){const z=Rt.get(A);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function cv(A,F,z,G,k){F.isScene!==!0&&(F=Me),R.resetTextureUnits();const nt=F.fog,lt=G.isMeshStandardMaterial?F.environment:null,yt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ho,xt=(G.isMeshStandardMaterial?O:E).get(G.envMap||lt),Ft=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Bt=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),St=!!z.morphAttributes.position,ee=!!z.morphAttributes.normal,de=!!z.morphAttributes.color;let me=Yi;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(me=v.toneMapping);const Mn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,re=Mn!==void 0?Mn.length:0,At=Rt.get(G),Di=p.state.lights;if(tt===!0&&(_t===!0||A!==S)){const Xn=A===S&&G.id===M;et.setState(G,A,Xn)}let oe=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Di.state.version||At.outputColorSpace!==yt||k.isBatchedMesh&&At.batching===!1||!k.isBatchedMesh&&At.batching===!0||k.isBatchedMesh&&At.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&At.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&At.instancing===!1||!k.isInstancedMesh&&At.instancing===!0||k.isSkinnedMesh&&At.skinning===!1||!k.isSkinnedMesh&&At.skinning===!0||k.isInstancedMesh&&At.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&At.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&At.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&At.instancingMorph===!1&&k.morphTexture!==null||At.envMap!==xt||G.fog===!0&&At.fog!==nt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==et.numPlanes||At.numIntersection!==et.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==Bt||At.morphTargets!==St||At.morphNormals!==ee||At.morphColors!==de||At.toneMapping!==me||At.morphTargetsCount!==re)&&(oe=!0):(oe=!0,At.__version=G.version);let ii=At.currentProgram;oe===!0&&(ii=Ja(G,F,k));let cr=!1,Pn=!1,ra=!1;const ge=ii.getUniforms(),pi=At.uniforms;if(It.useProgram(ii.program)&&(cr=!0,Pn=!0,ra=!0),G.id!==M&&(M=G.id,Pn=!0),cr||S!==A){It.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),xy(it),Sy(it),ge.setValue(N,"projectionMatrix",it)):ge.setValue(N,"projectionMatrix",A.projectionMatrix),ge.setValue(N,"viewMatrix",A.matrixWorldInverse);const ns=ge.map.cameraPosition;ns!==void 0&&ns.setValue(N,Lt.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Pn=!0,ra=!0)}if(k.isSkinnedMesh){ge.setOptional(N,k,"bindMatrix"),ge.setOptional(N,k,"bindMatrixInverse");const Xn=k.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),ge.setValue(N,"boneTexture",Xn.boneTexture,R))}k.isBatchedMesh&&(ge.setOptional(N,k,"batchingTexture"),ge.setValue(N,"batchingTexture",k._matricesTexture,R),ge.setOptional(N,k,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",k._indirectTexture,R),ge.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",k._colorsTexture,R));const oa=z.morphAttributes;if((oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0)&&Ut.update(k,z,ii),(Pn||At.receiveShadow!==k.receiveShadow)&&(At.receiveShadow=k.receiveShadow,ge.setValue(N,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(pi.envMap.value=xt,pi.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(pi.envMapIntensity.value=F.environmentIntensity),Pn&&(ge.setValue(N,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&lv(pi,ra),nt&&G.fog===!0&&at.refreshFogUniforms(pi,nt),at.refreshMaterialUniforms(pi,G,H,J,p.state.transmissionRenderTarget[A.id]),Hc.upload(N,ap(At),pi,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Hc.upload(N,ap(At),pi,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(N,"center",k.center),ge.setValue(N,"modelViewMatrix",k.modelViewMatrix),ge.setValue(N,"normalMatrix",k.normalMatrix),ge.setValue(N,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Xn=G.uniformsGroups;for(let ns=0,is=Xn.length;ns<is;ns++){const lp=Xn[ns];U.update(lp,ii),U.bind(lp,ii)}}return ii}function lv(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function hv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,F,z){Rt.get(A.texture).__webglTexture=F,Rt.get(A.depthTexture).__webglTexture=z;const G=Rt.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const z=Rt.get(A);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,z=0){T=A,x=F,b=z;let G=!0,k=null,nt=!1,lt=!1;if(A){const xt=Rt.get(A);if(xt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(N.FRAMEBUFFER,null),G=!1;else if(xt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(xt.__hasExternalTextures)R.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const St=A.depthTexture;if(xt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(A.width!==St.image.width||A.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(lt=!0);const Bt=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?k=Bt[F][z]:k=Bt[F],nt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?k=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[z]:k=Bt,P.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else P.copy(vt).multiplyScalar(H).floor(),L.copy(zt).multiplyScalar(H).floor(),I=ie;if(It.bindFramebuffer(N.FRAMEBUFFER,k)&&G&&It.drawBuffers(A,k),It.viewport(P),It.scissor(L),It.setScissorTest(I),nt){const xt=Rt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,z)}else if(lt){const xt=Rt.get(A.texture),Ft=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,z||0,Ft)}M=-1},this.readRenderTargetPixels=function(A,F,z,G,k,nt,lt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(yt=yt[lt]),yt){It.bindFramebuffer(N.FRAMEBUFFER,yt);try{const xt=A.texture,Ft=xt.format,Bt=xt.type;if(!Xt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&z>=0&&z<=A.height-k&&N.readPixels(F,z,G,k,Gt.convert(Ft),Gt.convert(Bt),nt)}finally{const xt=T!==null?Rt.get(T).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(A,F,z,G,k,nt,lt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(yt=yt[lt]),yt){const xt=A.texture,Ft=xt.format,Bt=xt.type;if(!Xt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-G&&z>=0&&z<=A.height-k){It.bindFramebuffer(N.FRAMEBUFFER,yt);const St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(F,z,G,k,Gt.convert(Ft),Gt.convert(Bt),0);const ee=T!==null?Rt.get(T).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,ee);const de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yy(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(St),N.deleteSync(de),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,z=0){A.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const G=Math.pow(2,-z),k=Math.floor(A.image.width*G),nt=Math.floor(A.image.height*G),lt=F!==null?F.x:0,yt=F!==null?F.y:0;R.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,lt,yt,k,nt),It.unbindTexture()},this.copyTextureToTexture=function(A,F,z=null,G=null,k=0){A.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],F=arguments[2],k=arguments[3]||0,z=null);let nt,lt,yt,xt,Ft,Bt,St,ee,de;const me=A.isCompressedTexture?A.mipmaps[k]:A.image;z!==null?(nt=z.max.x-z.min.x,lt=z.max.y-z.min.y,yt=z.isBox3?z.max.z-z.min.z:1,xt=z.min.x,Ft=z.min.y,Bt=z.isBox3?z.min.z:0):(nt=me.width,lt=me.height,yt=me.depth||1,xt=0,Ft=0,Bt=0),G!==null?(St=G.x,ee=G.y,de=G.z):(St=0,ee=0,de=0);const Mn=Gt.convert(F.format),re=Gt.convert(F.type);let At;F.isData3DTexture?(R.setTexture3D(F,0),At=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),At=N.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),At=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const Di=N.getParameter(N.UNPACK_ROW_LENGTH),oe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ii=N.getParameter(N.UNPACK_SKIP_PIXELS),cr=N.getParameter(N.UNPACK_SKIP_ROWS),Pn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);const ra=A.isDataArrayTexture||A.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const pi=Rt.get(A),oa=Rt.get(F),Xn=Rt.get(pi.__renderTarget),ns=Rt.get(oa.__renderTarget);It.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),It.bindFramebuffer(N.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let is=0;is<yt;is++)ra&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,k,Bt+is),A.isDepthTexture?(ge&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,k,de+is),N.blitFramebuffer(xt,Ft,nt,lt,St,ee,nt,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ge?N.copyTexSubImage3D(At,k,St,ee,de+is,xt,Ft,nt,lt):N.copyTexSubImage2D(At,k,St,ee,de+is,xt,Ft,nt,lt);It.bindFramebuffer(N.READ_FRAMEBUFFER,null),It.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ge?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(At,k,St,ee,de,nt,lt,yt,Mn,re,me.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(At,k,St,ee,de,nt,lt,yt,Mn,me.data):N.texSubImage3D(At,k,St,ee,de,nt,lt,yt,Mn,re,me):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,St,ee,nt,lt,Mn,re,me.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,St,ee,me.width,me.height,Mn,me.data):N.texSubImage2D(N.TEXTURE_2D,k,St,ee,nt,lt,Mn,re,me);N.pixelStorei(N.UNPACK_ROW_LENGTH,Di),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ii),N.pixelStorei(N.UNPACK_SKIP_ROWS,cr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pn),k===0&&F.generateMipmaps&&N.generateMipmap(At),It.unbindTexture()},this.copyTextureToTexture3D=function(A,F,z=null,G=null,k=0){return A.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,A=arguments[2],F=arguments[3],k=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,z,G,k)},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),It.unbindTexture()},this.resetState=function(){x=0,b=0,T=null,It.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Wc extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lb extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=kn,h=kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ib extends za{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const am=new Te,Wu=new pl,xc=new fl,Sc=new D;class Os extends Sn{constructor(t=new Ve,e=new Ib){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;am.copy(s).invert(),Wu.copy(t.ray).applyMatrix4(am);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Sc.fromBufferAttribute(u,m),cm(Sc,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Sc.fromBufferAttribute(u,g),cm(Sc,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cm(n,t,e,i,s,r,o){const a=Wu.distanceSqToPoint(n);if(a<e){const c=new D;Wu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Db extends Qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tl extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xd extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function w(){const v=new D,C=new D;let x=0;const b=(e-t)/i;for(let T=0;T<=r;T++){const M=[],S=T/r,P=S*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,B=I*c+a,q=Math.sin(B),W=Math.cos(B);C.x=P*q,C.y=-S*i+m,C.z=P*W,u.push(C.x,C.y,C.z),v.set(q,b,W).normalize(),d.push(v.x,v.y,v.z),f.push(I,1-S),M.push(g++)}_.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){const S=_[M][T],P=_[M+1][T],L=_[M+1][T+1],I=_[M][T+1];(t>0||M!==0)&&(h.push(S,P,I),x+=3),(e>0||M!==r-1)&&(h.push(P,L,I),x+=3)}l.addGroup(p,x,0),p+=x}function y(v){const C=g,x=new Ht,b=new D;let T=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let L=0;L<=s;L++){const B=L/s*c+a,q=Math.cos(B),W=Math.sin(B);b.x=M*W,b.y=m*S,b.z=M*q,u.push(b.x,b.y,b.z),d.push(0,S,0),x.x=q*.5+.5,x.y=W*.5*S+.5,f.push(x.x,x.y),g++}for(let L=0;L<s;L++){const I=C+L,B=P+L;v===!0?h.push(B,B+1,I):h.push(B+1,B,I),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const lm=new Te;class n_{constructor(t,e,i=0,s=1/0){this.ray=new pl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Hd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(t,e=!0,i=[]){return Xu(t,this,i,e),i.sort(hm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xu(t[s],this,i,e);return i.sort(hm),i}}function hm(n,t){return n.distance-t.distance}function Xu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Xu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fd);const Ws={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},Ub=["classicEmerald","pinkGold","auroraIce","violetNebula"],Mc={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},_n=Math.PI*2,Ia=9.5,Xs=.88,Fb=4.85,qd=3.72,Ir=512,gh=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],el=(n,t,e)=>Math.max(t,Math.min(e,n)),Ln=n=>{const t=el(n,0,1);return t*t*(3-2*t)};function kb(){const n=new Float32Array(Ir*gh.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");gh.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<Ir;o++){const a=t.getPointAtLength(r*o/(Ir-1)),c=(s*Ir+o)*4;n[c]=a.x*.01,n[c+1]=-a.y*.01}});const e=new Lb(n,Ir,gh.length,Jn,Mi);return e.needsUpdate=!0,e}class _h{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(_n*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}}function ai(n,t=0){const e=Math.max(0,1-n),i=qd*Math.pow(e,.9),s=_n*Fb*n+.35+t,r=Xs+(Ia-Xs)*n;return[i,s,r]}function Xc(n){const t=Math.max(0,1-n),e=.32+.095*Math.pow(Math.sin(n*_n*2.4+.6),2);return Math.min(e*Math.sqrt(t),.72*(Ia-Xs)/.9*t)}const zs=1600,br=(()=>{const n=new Float64Array(zs+1),[t,e,i]=ai(0);let s=[t*Math.cos(e),i,t*Math.sin(e)],r=0;for(let o=1;o<=zs;o++){const[a,c,l]=ai(o/zs),h=[a*Math.cos(c),l,a*Math.sin(c)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),n[o]=r,s=h}return n})();function bc(n,t=0,e=1){let i=Math.max(0,Math.floor(t*zs)),s=Math.min(zs,Math.ceil(e*zs));const r=n.between(br[i],br[s]);for(;i+1<s;){const a=i+s>>1;br[a]<r?i=a:s=a}const o=Math.max(1e-9,br[s]-br[i]);return el((i+(r-br[i])/o)/zs,t,e)}const Nb=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${Ir}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,Bb=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,va=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],i_=5.1,nl=2.15,qu=.83,s_=224,um=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${i_}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${nl} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${s_}.0);
}
`,dm=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${va.map(([n,t])=>`vec2(${n.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${qu};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${qu} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${nl};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,Ob=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Xs}, ${Ia});
  float radius = ${qd} * (1.0 - (treeY - ${Xs}) / (${Ia} - ${Xs}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,zb=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class Gb{constructor(t){this.particleCount=0,this.group=new $i,this.geometry=new Ve,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new D(u[0],u[1],u[2]))},u_skyAtmo:{value:new D(...t.skyGlow)},u_starCore:{value:new D(...t.starCore)},u_pulseOrigin:{value:new D(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Ue({glslVersion:Xi,uniforms:this.uniforms,vertexShader:Nb,fragmentShader:Bb,transparent:!0,depthWrite:!1,depthTest:!1,blending:ji}),this.points=new Os(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Ve,this.starGeometry.setAttribute("position",new xe([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new D(...t.starBody)},u_starCore:{value:new D(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Ue({glslVersion:Xi,uniforms:this.starUniforms,vertexShader:um,fragmentShader:dm,transparent:!0,depthWrite:!1,depthTest:!1,blending:ji}),this.starPoints=new Os(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new D,this.starDepthPoints=new Os(this.starGeometry,new Ue({glslVersion:Xi,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:um,fragmentShader:dm,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const e=new _h(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),c=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=e.between(-13.5,13.5),s[u*3+1]=e.between(-2,21.5),s[u*3+2]=e.between(-7,10.5),r[u]=e.between(.76,1.4),o[u]=e.between(0,_n),a[u]=e.between(.52,.98),c[u]=(e.rand()<.5?-1:1)*e.between(.16,.4);this.bigSnowGeometry=new Ve,this.bigSnowGeometry.setAttribute("position",new _e(s,3)),this.bigSnowGeometry.setAttribute("aSize",new _e(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new _e(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new _e(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new _e(c,1));const l=t.palette[2],h=Math.max(1,l[0],l[1],l[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new D(l[0]/h,l[1]/h,l[2]/h)}},this.bigSnowMaterial=new Ue({glslVersion:Xi,uniforms:this.bigSnowUniforms,vertexShader:Ob,fragmentShader:zb,transparent:!0,depthWrite:!1,depthTest:!1,blending:ji}),this.bigSnowPoints=new Os(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,e=1.14){const i=new _h(2026),s=new _h(8202026),r=[],o=[],a=[],c=[],l=[],h=[],u=[],d=y=>Math.max(1,Math.round(y*t)),f=(y,v,C,x,b)=>{if(x===4||x===5||x===12)return[y,v,C];const T=Math.atan2(C,y)+b.normal(0,.65)+v*.22,M=x===0||x===13||x===14?b.between(6.5,19.5):b.between(3.2,13.8),S=b.between(-.68,.78),P=4.6+Math.sin(S)*M*.68+b.normal(0,.45),L=Math.cos(S)*M;return[L*Math.cos(T),P,L*Math.sin(T)]},g=(y,v,C,x,b,T,M,S,P=0,L=i)=>{r.push(y,v,C);const[I,B,q]=f(y,v,C,S,L);o.push(I,B,q),a.push(x,b,T),c.push(M),l.push(L.between(0,_n)),h.push(S),u.push(P)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],m=_.map(y=>Math.pow(y,.8)),p=m.reduce((y,v)=>y+v,0),w=()=>{let y=i.rand()*p;for(let v=0;v<_.length;v++)if(y-=m[v],y<=0)return v;return _.length-1};for(let y=0;y<d(65e3);y++){const v=_[w()],C=i.between(0,_n);let x=v+.075*Math.sin(3*C+v*.8)+.04*Math.sin(7*C-v)+i.normal(0,.1+v*.016);const b=Ln((x-10.5)/6.5);x+=.1*Math.pow(Math.max(0,x-10),2);const T=i.pick([0,1,2],[.46,.34,.2]),M=i.between(.45,.95)*(1-b);g(x*Math.cos(C),i.normal(.02,.04),x*Math.sin(C),T,M,.25,i.between(.045,.095),0)}for(let y=0;y<d(48e3);y++){let v=Math.sqrt(i.between(4,275.56000000000006));const C=i.between(0,_n),x=Ln((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const b=i.pick([0,1,3],[.44,.32,.24]),T=i.between(.25,.72)*(1-x);g(v*Math.cos(C),i.normal(.01,.05),v*Math.sin(C),b,T,.18,i.between(.044,.096),0)}for(let y=0;y<d(24e3);y++){const v=i.int(4);let C=i.between(2.5,16);const x=v*Math.PI/2+C*.33+i.normal(0,.1),b=i.between(.28,.8)*(1-Ln((C-10.5)/6.5));C+=.1*Math.pow(Math.max(0,C-10),2);const T=v===1?1:0;g(C*Math.cos(x),i.normal(.04,.035),C*Math.sin(x),T,b,.2,i.between(.05,.102),0)}for(let y=0;y<d(4200);y++){let v=Math.sqrt(i.between(6.25,256));const C=i.between(0,_n),x=1-Ln((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const b=i.pick([4,0,1],[.45,.29,.26]);g(v*Math.cos(C),i.between(.03,.12),v*Math.sin(C),b,1.15*x,.2,i.between(.094,.21),7)}for(let y=0;y<d(800);y++){const v=Math.abs(i.normal(.2,.11)),C=i.between(0,_n);g(v*Math.cos(C),i.normal(.4,.18),v*Math.sin(C),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}g(0,.35,0,0,.55,0,1.45,6),g(0,.39,0,0,1.05,.2,.52,6);for(let y=0;y<d(5e4);y++){const v=bc(i),[C,x,b]=ai(v),T=Xc(v),S=i.between(-1,1)*T,P=-.9*qd/(Ia-Xs)*Math.pow(Math.max(.001,1-v),-.1),L=C+S*-.38+i.normal(0,.032*Math.sqrt(1-v)+.002),I=x+i.normal(0,.024),B=b+S*(1-P*.04)+i.normal(0,.025*Math.sqrt(1-v)+.002),q=i.pick([1,0,2],[.56,.28,.16]),W=i.between(.48,.96)*(.45+.55*Ln(v/.14));g(L*Math.cos(I),B,L*Math.sin(I),q,W,.25,i.between(.045,.095),1)}for(let y=0;y<d(18e3);y++){const v=bc(i),[C,x,b]=ai(v),T=Xc(v),M=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),S=C-M*T*.38+i.normal(0,.022*Math.sqrt(1-v)+.001),P=b+M*T+i.normal(0,.017*Math.sqrt(1-v)+.001),L=i.between(.85,1.15)*(.4+.6*Ln(v/.12));g(S*Math.cos(x),P,S*Math.sin(x),2,L,.3,i.between(.048,.092),2)}for(let y=0;y<d(2e4);y++){const v=bc(i,0,.94),[C,x,b]=ai(v),T=Math.pow(i.rand(),.6),M=(.28+.42*(1-v))*T,S=C+M*.2+i.normal(0,.12*Math.sqrt(1-v)),P=x+i.normal(0,.023),L=b-M+i.normal(0,.1*Math.sqrt(1-v)),I=i.pick([1,3,0],[.45,.4,.15]);g(S*Math.cos(P),L,S*Math.sin(P),I,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let y=0;y<d(2e3);y++){const v=bc(i,.81,1),[C,x,b]=ai(v,Math.PI),T=Xc(v),M=b+i.between(-.5,.5)*T,S=C+i.normal(0,.014*Math.sqrt(1-v)),P=.85*Ln((v-.81)/.075);g(S*Math.cos(x),M,S*Math.sin(x),0,P,.25,i.between(.048,.087),2)}for(let y=0;y<d(25e3);y++){const v=Math.pow(i.rand(),1.25)*.96,[C,,x]=ai(v),b=i.between(0,_n),T=C*Math.sqrt(i.between(.035,1)),M=i.pick([1,3,0],[.46,.38,.16]);g(T*Math.cos(b),x,T*Math.sin(b),M,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let y=0;y<d(650);y++){const v=Math.pow(i.rand(),1.45)*.93,[C,,x]=ai(v),b=i.between(0,_n),T=C*Math.sqrt(i.between(.04,.96)),M=i.pick([2,4,1,0],[.33,.31,.28,.08]),S=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);g(T*Math.cos(b),x,T*Math.sin(b),M,1.15,.2,S,11,i.between(.15,.8))}for(let y=0;y<d(160);y++){const v=Math.pow(i.rand(),1.25)*.92,[C,,x]=ai(v),b=C*i.between(.45,1.03),T=i.between(0,_n),M=i.pick([2,4,0]);g(b*Math.cos(T),x,b*Math.sin(T),M,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let y=0;y<d(140);y++){const v=i.between(3.5,15),C=i.between(0,_n),x=i.pick([4,0,1],[.45,.3,.25]);g(v*Math.cos(C),i.between(.05,.18),v*Math.sin(C),x,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let y=0;y<d(14e3);y++){const v=i.pick([0,2,1],[.43,.32,.25]);g(i.between(-45,45),i.between(-7,33),i.between(-45,45),v,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let y=0;y<d(3200);y++){const v=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-18,18),i.between(-4,27),i.between(-18,18),v,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let y=0;y<d(65);y++){const v=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-16,16),i.between(-3,20),i.between(-10,12),v,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let y=0;y<d(1e4);y++){let v=Math.sqrt(s.between(14.44,272.25));const C=s.between(0,_n),x=s.between(.65,1.15)*(1-Ln((v-10.5)/6.5));v+=.1*Math.pow(Math.max(0,v-10),2);const b=s.pick([4,2,1],[.44,.3,.26]);g(v*Math.cos(C),s.between(.025,.1),v*Math.sin(C),b,x,.2,s.between(.105,.22),13,0,s)}for(let y=0;y<d(4800);y++){const v=Math.sqrt(s.between(49,484)),C=s.between(0,_n),x=-Math.log(Math.max(1e-7,s.rand()))+.08,b=(1-Ln((v-10)/13))*Math.exp(-x*.13),T=s.pick([0,2,1],[.45,.3,.25]);g(v*Math.cos(C),x,v*Math.sin(C),T,b*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=el(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new xe(r,3)),this.geometry.setAttribute("aScatterPos",new xe(o,3)),this.geometry.setAttribute("aColorSpec",new xe(a,3)),this.geometry.setAttribute("aSize",new xe(c,1)),this.geometry.setAttribute("aPhase",new xe(l,1)),this.geometry.setAttribute("aKind",new xe(h,1)),this.geometry.setAttribute("aSpeed",new xe(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=kb())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,e,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-Ln(o/.58)*(1-Ln(s))*(1-a),this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,e,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,e,i,s,r,o){const a=this.starUniforms,c=Ln((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(c<=.001)return 1/0;const l=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);l.y=Hs.lerp(l.y,i_,Ln(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(l).applyMatrix4(t.matrixWorldInverse);const h=-l.z;if(h<t.near||h>t.far)return 1/0;l.applyMatrix4(t.projectionMatrix);const u=c*(1+.34*Math.sin(Math.PI*c)),d=el(1.62*nl*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(s_,o)),f=nl/(d*qu),g=(e-l.x)*s*f,_=(i-l.y)*r*f;if(Math.abs(g)>1||Math.abs(_)>1)return 1/0;let m=!1;for(let p=0;p<va.length;p++){const[w,y]=va[p],[v,C]=va[(p+1)%va.length];y>_!=C>_&&g<w+(v-w)*(_-y)/(C-y)&&(m=!m)}return m?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const Vb=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,Hb=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class Wb{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new D(...t.ribbonColor)}},this.material=new Ue({glslVersion:Xi,uniforms:this.uniforms,vertexShader:Vb,fragmentShader:Hb,transparent:!0,depthWrite:!1,depthTest:!1,side:Zn,blending:ji}),this.mesh=new Je(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const e=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const c=e.length/3,l=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,f,g]=ai(u,l),_=Xc(u)*(a===0?1.05:.72),m=Math.cos(f),p=Math.sin(f);for(const w of[-1,1]){const y=d-w*_*.36,v=g+w*_;e.push(y*m,v,y*p),i.push(w),s.push(u)}}for(let h=0;h<899;h++){const u=c+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Ve;return o.setAttribute("position",new xe(e,3)),o.setAttribute("aEdge",new xe(i,1)),o.setAttribute("aProgress",new xe(s,1)),o.setIndex(r),o}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Oi=600,Xb=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,qb=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class $b{constructor(){this.positions=new Float32Array(Oi*3),this.velocities=new Float32Array(Oi*3),this.colors=new Float32Array(Oi*3),this.sizes=new Float32Array(Oi),this.ages=new Float32Array(Oi),this.maxAges=new Float32Array(Oi),this.lives=new Float32Array(Oi),this.cursor=0,this.geometry=new Ve,this.geometry.setAttribute("position",new _e(this.positions,3)),this.geometry.setAttribute("aColor",new _e(this.colors,3)),this.geometry.setAttribute("aSize",new _e(this.sizes,1)),this.geometry.setAttribute("aLife",new _e(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Ue({glslVersion:Xi,uniforms:this.uniforms,vertexShader:Xb,fragmentShader:qb,transparent:!0,depthWrite:!1,depthTest:!1,blending:ji}),this.points=new Os(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Oi;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1),l=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(c)*Math.cos(a)*l,this.velocities[o+1]=Math.cos(c)*l*.85+.85,this.velocities[o+2]=Math.sin(c)*Math.sin(a)*l;const h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<Oi;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const jb=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Yb=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class Kb{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Ve,this.posAttr=new _e(this.positions,3),this.posAttr.setUsage(ey),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new _e(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new D(1,.9,.7)},u_opacity:{value:0}},this.material=new Ue({glslVersion:Xi,uniforms:this.uniforms,vertexShader:jb,fragmentShader:Yb,transparent:!0,depthWrite:!1,depthTest:!1,side:Zn,blending:ji}),this.mesh=new Je(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new D,this.dir=new D,this._head=new D,this._tail=new D,this._forwardXZ=new D,this._rightXZ=new D,this._viewDir=new D,this._side=new D}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),c=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,c).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),c=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=c*.95;const l=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,l);const h=Math.min(this.trailLength,l*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const ks=(n,t,e)=>Math.max(t,Math.min(e,n)),Ec=(n,t,e)=>{const i=ks((e-n)/(t-n),0,1);return i*i*(3-2*i)},Zb=2.399963229728653,ua=Math.PI*2,Er=1.2;class Jb{constructor(t){this.renderer=t,this.group=new $i,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Qt("#f9dda0"),this._camDir=new D,this._targetPos=new D,this._lookDummy=new Sn,this._projVec=new D,this._worldPos=new D,this._camRight=new D,this._camUp=new D,this._raycaster=new n_,this._pointer=new Ht,this._localRay=new pl,this._inverse=new Te,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new tl(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const e=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<e.count;i++)e.setX(i,1-e.getX(i));this.sharedFrameGeom=new tl(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Xd(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const e=new Qt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){var f,g,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),c=a.createRadialGradient(256,256,r-1,256,256,246);c.addColorStop(0,"rgba(255, 220, 151, 0.18)"),c.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),c.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=c,a.beginPath(),a.arc(256,256,246,0,ua),a.arc(256,256,r-1,0,ua),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const l=a.createLinearGradient(256-r,256-r,256+r,256+r);l.addColorStop(0,"#f8dfaf"),l.addColorStop(.24,"#d9a85b"),l.addColorStop(.5,"#8f642f"),l.addColorStop(.76,"#ebc587"),l.addColorStop(1,"#a27035"),a.fillStyle=l,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new Db(o);return d.colorSpace=vn,d.generateMipmaps=!0,d.minFilter=Wi,d.magFilter=wn,d.anisotropy=Math.min(8,((_=(g=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:g.getMaxAnisotropy)==null?void 0:_.call(g))||4),d}addPhoto({id:t,dataUrl:e}){var m,p,w;if(this.items.some(y=>y.id===t))return;const i=new $i;i.scale.setScalar(.001),i.visible=!1;const s=new Qe;s.colorSpace=vn,s.generateMipmaps=!0,s.minFilter=Wi,s.magFilter=wn,s.anisotropy=Math.min(8,((w=(p=(m=this.renderer)==null?void 0:m.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:w.call(p))||4);const r=new Image;/^https?:\/\//i.test(e)&&(r.crossOrigin="anonymous"),r.onload=()=>{const y=Math.min(r.width,r.height),v=(r.width-y)*.5,C=(r.height-y)*.5,x=Math.min(768,Math.max(256,y)),b=document.createElement("canvas");b.width=x,b.height=x;const T=b.getContext("2d",{colorSpace:"srgb"})||b.getContext("2d");T?(T.drawImage(r,v,C,y,y,0,0,x,x),s.image=b):s.image=r,s.needsUpdate=!0},r.src=e;const o=new wa({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new Je(this.sharedPhotoGeom,o);a.position.z=.02;const c=new $i,l=new wa({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Je(this.sharedRimGeom,l),u=new Je(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new Qt("#ffffff").lerp(this.themeAccent,.15),f=new wa({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Zn}),g=new Je(this.sharedFrameGeom,f);c.add(h,g,u,a),i.add(c),this.group.add(i);const _=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,cardW:1.1,cardH:1.1,cardGroup:i,coin:c,rim:h,back:u,metal:l,frameMesh:g,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new D,scatterBase:new D,targetPos:new D,screenPos:new Ht,baseScreenPos:new Ht,screenRadius:0,depth:0,phase:_*Math.PI*2,isFocused:!1,flipTime:Er,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const e=this.items.findIndex(s=>s.id===t);if(e===-1)return;const[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let e=0;e<t;e++){const i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=ai(s),a=r*1.15+.18,c=e*Zb+.5;i.treeBase.set(a*Math.cos(c),o,a*Math.sin(c));const l=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,u=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(l),u,h*Math.sin(l))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const c of this.items){if(this.items.length>1&&c.id===s||Number.isFinite(r)&&!c.cardGroup.visible||(c.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const l=Math.hypot(this._projVec.x-e,this._projVec.y-i);l<=r&&l<a&&(a=l,o=c.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const e=this.items.find(i=>i.id===t);return e?e.isFocused?Er-e.flipTime:Er:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let c=null,l=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,g=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(g<=t.near||g>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const m=-_.origin.z/_.direction.z;if(m<=0)continue;_.at(m,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const w=d.cardGroup.scale.x,y=m*w;p<=this.photoRadius&&y<l?(c=d.id,l=y):r&&p>this.photoRadius&&p<=this.photoRadius+r*g/(a*w)&&(u||(u=h!==null),h=d.id)}return c||(u?null:h)}_spaceCards(t,e,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let c=1,l=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;c=Math.min(c,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),l=Math.min(l,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,c),h.screenPos.y*=l;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const g=r[f],_=g.screenPos.x-d.screenPos.x,m=g.screenPos.y-d.screenPos.y,p=d.screenRadius+g.screenRadius+.026,w=Math.hypot(_,m);if(w>=p)continue;const y=(p-w)*.5,v=w>1e-6?_/w*y:y,C=w>1e-6?m/w*y:0;d.screenPos.x=ks(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=ks(d.screenPos.y-C,-1+d.screenRadius,1-d.screenRadius),g.screenPos.x=ks(g.screenPos.x+v,-o+g.screenRadius,o-g.screenRadius),g.screenPos.y=ks(g.screenPos.y+C,-1+g.screenRadius,1-g.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,e,i,s,r,o,a,c=null){if(!this.hasVisiblePhotos())return;const l=Ec(.68,.96,a);if(l<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Ec(0,1,o),u=Ec(.18,.72,o),d=e*.065,f=Math.cos(d),g=Math.sin(d),_=e*.025,m=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const w=i.fov*Math.PI/180,y=Math.tan(w*.5);let v=0;this._sortList.length=0;const C=(.05+1.15*u)*l*Math.min(1,.8+i.aspect*.2)*ks(Math.sqrt(14/this.items.length),.76,1);for(const x of this.items){const b=x.treeBase.x*f-x.treeBase.z*g,T=x.treeBase.x*g+x.treeBase.z*f,M=e*.65+x.phase,S=x.scatterBase.x*m-x.scatterBase.z*p+Math.cos(M*.73)*.18,P=x.scatterBase.x*p+x.scatterBase.z*m,L=x.scatterBase.y+Math.sin(M)*.2;x.targetPos.set(b+(S-b)*h,x.treeBase.y+(L-x.treeBase.y)*h,T+(P-T)*h)}u>.01&&this._spaceCards(i,h,C,y);for(const x of this.items){const b=s==="FOCUS"&&x.id===r,T=s==="SCATTER"&&x.id===c,M=b?1:C,S=b?1:(s==="FOCUS"?.16:1)*u*l,P=this._targetPos.copy(x.targetPos);if(b){const W=x.cardW*.5/(.59*y*Math.max(.55,i.aspect)),J=x.cardH*.5/(.51*y),H=ks(Math.max(W,J),1.65,5.8);P.copy(i.position).addScaledVector(this._camDir,H),x.isFocused||(x.flipTime=0,x.flipStart=x.coin.rotation.y%ua)}if(x.isFocused=b,x.flipTime<Er){x.flipTime=Math.min(Er,x.flipTime+t);const W=x.flipTime/Er,J=(2+Math.ceil(x.flipStart/ua))*ua;x.coin.rotation.y=Hs.lerp(x.flipStart,J,Ec(0,1,W)),x.coin.rotation.z=.12*Math.sin(Math.PI*W)}this._lookDummy.position.copy(P),this._lookDummy.lookAt(i.position),b||this._lookDummy.rotateZ(.037*Math.sin(e*.65+x.phase));const L=1-Math.exp(-t*(b?6.2:5.5));x.cardGroup.position.lerp(P,L),x.cardGroup.quaternion.slerp(this._lookDummy.quaternion,L);const I=x.cardGroup.scale.x,B=I+(M-I)*L;x.cardGroup.scale.setScalar(B),x.currentOpacity+=(S-x.currentOpacity)*(1-Math.exp(-t*8)),S===0&&x.currentOpacity<.004&&(x.currentOpacity=0);const q=x.currentOpacity>.004;x.cardGroup.visible=q,q&&(x.photoMat.opacity=x.currentOpacity,x.metal.opacity=x.currentOpacity,x.frameMat.opacity+=(x.currentOpacity*(T?1:.88)-x.frameMat.opacity)*(1-Math.exp(-t*12)),x.sortDepth=b?-1:-this._projVec.copy(x.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(x),v=Math.max(v,x.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((x,b)=>b.sortDepth-x.sortDepth);for(let x=0;x<this._sortList.length;x++){const b=this._sortList[x],T=x*4;b.rim.renderOrder=T,b.frameMesh.renderOrder=T+1,b.back.renderOrder=T+2,b.photoMesh.renderOrder=T+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const $d=8,r_=36,Qb=2*$d*Math.tan(Hs.degToRad(r_/2)),$u=4.55,Vr=.64,tE=1,o_=1.2,ju=228,wc=6,eE=[.5,.5,.9,.82],nE={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},iE={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},sE=[.5,.5,.92,.9],rE={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},oE={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},aE=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function cE(n,t,e,i,s=1,r=!1){const l=n/t<o_?r?rE:nE:r?oE:iE,h=r?sE:eE,[u,d,f,g]=s===1?h:l[s][i],_=Math.min(n*f,t*g*e);return{x:n*u,y:t*d,width:_,height:_/e}}function lE(n,t,e){const i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){const c=(o*t+a)*4,l=n[c+3]/255;if(l<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/e,d=Math.sin((c+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(n[c]/255,n[c+1]/255,n[c+2]/255),r.push(l)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function hE(n){const t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();const e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),c=lE(a,r.width,r.height);return c.aspect=e/i,c.source=t,c}const uE=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Vr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${$u}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${$d}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Vr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,dE=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Vr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Vr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Vr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${ju}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,fE=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,fm=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,pE=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class mE{constructor(){this.shot=null,this.stage=new $i,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Ht},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Ht},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Qt}};const t=i=>new Ue({uniforms:this.uniforms,vertexShader:i,fragmentShader:fE,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new Os(new Ve,t(uE)),this.sparks=new Os(new Ve,t(dE)),this.sparks.material.blending=ji;const e=new Float32Array(ju*wc*3);for(let i=0;i<ju;i++)for(let s=0;s<wc;s++){const r=(i*wc+s)*3;e[r]=i,e[r+1]=s/wc}this.sparks.geometry.setAttribute("position",new _e(e,3)),this.backdrop=new Je(new Qs(1,1),new Ue({uniforms:{u_age:this.uniforms.u_age},vertexShader:fm,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${$u}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Je(new Qs(1,1),new Ue({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:fm,fragmentShader:pE,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Ve;const t=this.detail.material.uniforms.u_image;(e=t.value)==null||e.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new _e(t.positions,3)),this.photo.geometry.setAttribute("aColor",new _e(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new _e(t.opacity,1)),t.source){const i=new Qe(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,c){const l=this.shot;if(!l)return!1;if(l.age+=t,l.age>=$u)return this.clear(),!1;const h=cE(e,i,l.aspect,r,o,a),u=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;l.launched||(l.launched=!0,c==null||c("launch",{pan:u,big:o===1})),l.age>=Vr&&!l.bursted&&(l.bursted=!0,c==null||c("burst",{pan:u,big:o===1}));const d=Qb/i,f=e/i<o_,g=f?e/2:e/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,g)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Hs.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=l.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/l.cols,h.height/l.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Hs.smoothstep(l.age,1.52,2.02)*(1-Hs.smoothstep(l.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class gE{constructor(t=()=>{},e=hE,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Wc,this.scene.visible=!1,this.camera=new Fn(r_,1,.1,30),this.camera.position.z=$d}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,e=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...aE[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new mE;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const c=((u=o.group)==null?void 0:u.size)??o.slots.length,l=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),l!=null&&l.length&&o.launchDelay===0){const f=o.slots.find(g=>!g.shot);f&&(f.start(l.shift(),o.reducedMotion),o.launchDelay=c>1?tE:0,o.shown++)}let h=!1;for(const[f,g]of o.slots.entries())g.update(t,i,s,r,f,c,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||c>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Yu="landscape-rotated";function Co(){const n=globalThis.document;return(n==null?void 0:n.fullscreenElement)||(n==null?void 0:n.webkitFullscreenElement)||null}function a_(){const n=globalThis.document,t=n==null?void 0:n.documentElement;return!t||n.fullscreenEnabled===!1&&n.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function c_(){if(Co())return!0;if(!a_())return!1;const n=globalThis.document.documentElement;try{return await(typeof n.requestFullscreen=="function"?n.requestFullscreen():n.webkitRequestFullscreen()),!0}catch{return!1}}async function l_(){if(!Co())return!0;const n=globalThis.document;try{const t=n.exitFullscreen||n.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(n),!0)}catch{return!1}}function _E(n,t,e,i=()=>{}){if(!e)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,c=!1,l=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,w=o==="intro",y=u.contains(Yu)!==p;u.toggle(Yu,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",c),n.hidden=!a||c&&!w||!r&&(!o||!s.matches),n.classList.toggle("landscape-toggle-intro",w),t.hidden=!r&&!s.matches,n.textContent=t.textContent=r?"退出横屏":"横屏",y&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,c=a,a||(window.clearTimeout(h),o=null),d(),i())},g=()=>{a&&(c=!c,d(),c&&i())},_=()=>{var p,w,y;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)c_().then(v=>{var C,x,b,T,M;if(!(!v||!r)){l=!0;try{(M=(T=(b=(x=(C=globalThis.screen)==null?void 0:C.orientation)==null?void 0:x.lock)==null?void 0:b.call(x,"landscape"))==null?void 0:T.catch)==null||M.call(T,()=>{})}catch{}}});else{try{(y=(w=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:w.unlock)==null||y.call(w)}catch{}(l||Co())&&(l=!1,l_())}},m=()=>{Co()||(l=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",m),document.addEventListener("webkitfullscreenchange",m)),n.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:g}}function Ku(){return document.body.classList.contains(Yu)}function pm(n,t,e){const i=n.getBoundingClientRect();return Ku()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}const un=(n,t,e)=>Math.max(t,Math.min(e,n)),mm=3.46,vh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,vE=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,yE=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,xE=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class SE{constructor(t,e={}){this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=Ws[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new D(...s)),starBody:new D(...this.targetTheme.starBody),starCore:new D(...this.targetTheme.starCore),skyBase:new D(...this.targetTheme.skyBase),skyGlow:new D(...this.targetTheme.skyGlow),floorHaze:new D(...this.targetTheme.floorHaze),ribbonColor:new D(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Ht,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new D,this._crownVec=new D(0,9.93,0),this._raycaster=new n_,this._ndc=new Ht,this._hitPlane=new ms,this._hitPoint=new D,this._camDir=new D,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new Rb({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Yi,this.renderer.outputColorSpace=vn,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Wc,this.photoScene=new Wc,this.camera=new Fn(47,1,.1,180),this.treeParticles=new Gb(this.targetTheme),this.ribbonMesh=new Wb(this.targetTheme),this.sparkBurst=new $b,this.shootingStars=[1.5,4,6.5].map(t=>new Kb(t)),this.photoWall=new Jb(this.renderer),this.photoFireworks=new gE((t,e,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,e)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Wc,this.postCamera=new Kg(-1,1,1,-1,0,1),this.extractMat=new Ue({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:vh,fragmentShader:vE,depthTest:!1,depthWrite:!1}),this.blurMat=new Ue({uniforms:{u_tex:{value:null},u_step:{value:new Ht(.002,0)}},vertexShader:vh,fragmentShader:yE,depthTest:!1,depthWrite:!1}),this.compositeMat=new Ue({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new D(...this.targetTheme.skyBase)},u_skyGlow:{value:new D(...this.targetTheme.skyGlow)},u_floorHaze:{value:new D(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:vh,fragmentShader:xE,depthTest:!1,depthWrite:!1}),this.quadMesh=new Je(new Qs(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i){return new bs(t,e,{type:i?Vo:wi,minFilter:wn,magFilter:wn,wrapS:Hi,wrapT:Hi,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,e){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const e=Mc[t]||Mc.medium;this.quality=e.id;const i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){Ws[t]&&(this.themeId=t,this.targetTheme=Ws[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:mm;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,e){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Hs.smoothstep(i,3,mm):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,un(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,e,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,10)}focusPhoto(t,e=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,e){const[i,s]=pm(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(un(t,-.95,.95),un(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=un(this._hitPoint.x,-8,8),this._hitPoint.y=un(this._hitPoint.y,.3,10.6),this._hitPoint.z=un(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,c=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(c>2.5){const l=14+8*un((c-8)/48,0,1),h=(1-Math.exp(-e*l))*(1-2.5/c);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const c=1-Math.exp(-e*18),l=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(l)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(l)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=un(l*c,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=un(h*c,-.25,.25);this._handSmoothY+=u,this.targetPitch=un(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-e*4.5);this.targetDistance=un(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,c=this.photoWall.group.visible,l=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,l,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=c,this._updateTree(0,l),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&e){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),c=e.rect,l=Ku(),[h,u]=pm(this.canvas,l?c.right:c.left,c.top),d=l?c.width:c.height,f=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${f}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const g=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,g,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),c=document.createElement("a");c.href=a,c.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?un((this.camera.aspect-1.1)/.45,0,1):0,c=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(c*e*s,o+c*i,c*e*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const e=!!t;this.gesturePerformanceMode!==e&&(this.gesturePerformanceMode=e,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=Mc[this.quality]||Mc.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(e*s));const c=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*c)),a=Math.max(1,Math.round(a*c));const l=this._isPortraitPhone();l!==this.lastPortrait&&(this.lastPortrait=l,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!e&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Ku();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=un(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=un(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=un(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=e=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const h=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*h}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const c=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,c),this.sparkBurst.update(i,c);for(const h of this.shootingStars)h.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const l=e-this.fpsWindowStart;l>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/l),this.fpsFrames=0,this.fpsWindowStart=e,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,e,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(e=this.bloomA)==null||e.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Ro=typeof self<"u"?self:{};function h_(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Ro,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Us(){throw Error("Invalid UTF8")}function gm(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Tc,yh;const ME=typeof TextDecoder<"u";let bE;const EE=typeof TextEncoder<"u";function u_(n){if(EE)n=(bE||(bE=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function d_(n){Ro.setTimeout((()=>{throw n}),0)}var Zu,wE=h_(610401301,!1),_m=h_(748402147,!0);function vm(){var n=Ro.navigator;return n&&(n=n.userAgent)?n:""}const ym=Ro.navigator;function gl(n){return gl[" "](n),n}Zu=ym&&ym.userAgentData||null,gl[" "]=function(){};const f_={};let ya=null;function TE(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(l){for(;c<r.length;){const h=r.charAt(c++),u=ya[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}p_();let c=0;for(;;){const l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function p_(){if(!ya){ya={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));f_[e]=i;for(let s=0;s<i.length;s++){const r=i[s];ya[r]===void 0&&(ya[r]=s)}}}}var AE=typeof Uint8Array<"u",m_=!(!(wE&&Zu&&Zu.brands.length>0)&&(vm().indexOf("Trident")!=-1||vm().indexOf("MSIE")!=-1))&&typeof btoa=="function";const xm=/[-_.]/g,PE={"-":"+",_:"/",".":"="};function CE(n){return PE[n]||""}function g_(n){if(!m_)return TE(n);n=xm.test(n)?n.replace(xm,CE):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function jd(n){return AE&&n!=null&&n instanceof Uint8Array}var Lo={};function tr(){return RE||(RE=new Ei(null,Lo))}function Yd(n){__(Lo);var t=n.g;return(t=t==null||jd(t)?t:typeof t=="string"?g_(t):null)==null?t:n.g=t}var Ei=class{h(){return new Uint8Array(Yd(this)||0)}constructor(n,t){if(__(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let RE,LE;function __(n){if(n!==Lo)throw Error("illegal external caller")}function v_(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function Ju(n){return v_(n=Error(n),"warning"),n}function Io(n,t){if(n!=null){var e=LE??(LE={}),i=e[n]||0;i>=t||(e[n]=i+1,v_(n=Error(),"incident"),d_(n))}}function $o(){return typeof BigInt=="function"}var jo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Ai(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var IE=Ai("jas",void 0,!0),Sm=Ai(void 0,"0di"),da=Ai(void 0,"1oa"),Nn=Ai(void 0,Symbol()),DE=Ai(void 0,"0ub"),UE=Ai(void 0,"0ubs"),Qu=Ai(void 0,"0ubsb"),FE=Ai(void 0,"0actk"),Do=Ai("m_m","Pa",!0),Mm=Ai();const y_={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},x_=Object.defineProperties,Mt=jo?IE:"Ga";var ir;const bm=[];function Va(n,t){jo||Mt in n||x_(n,y_),n[Mt]|=t}function $e(n,t){jo||Mt in n||x_(n,y_),n[Mt]=t}function Ha(n){return Va(n,34),n}function Da(n){return Va(n,8192),n}$e(bm,7),ir=Object.freeze(bm);var Uo={};function On(n,t){return t===void 0?n.h!==er&&!!(2&(0|n.v[Mt])):!!(2&t)&&n.h!==er}const er={};function Kd(n,t){if(n!=null){if(typeof n=="string")n=n?new Ei(n,Lo):tr();else if(n.constructor!==Ei)if(jd(n))n=n.length?new Ei(new Uint8Array(n),Lo):tr();else{if(!t)throw Error();n=void 0}}return n}class Em{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var kE=Object.freeze({});function S_(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var M_={};function Yo(n){return 128&n?M_:void 0}function _l(n){return n.Na=!0,n}var NE=_l((n=>typeof n=="number")),wm=_l((n=>typeof n=="string")),BE=_l((n=>typeof n=="boolean")),vl=typeof Ro.BigInt=="function"&&typeof Ro.BigInt(0)=="bigint";function Bn(n){var t=n;if(wm(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(NE(t)&&!Number.isSafeInteger(t))throw Error(String(t));return vl?BigInt(n):n=BE(n)?n?"1":"0":wm(n)?n.trim()||"0":String(n)}var td=_l((n=>vl?n>=zE&&n<=VE:n[0]==="-"?Tm(n,OE):Tm(n,GE)));const OE=Number.MIN_SAFE_INTEGER.toString(),zE=vl?BigInt(Number.MIN_SAFE_INTEGER):void 0,GE=Number.MAX_SAFE_INTEGER.toString(),VE=vl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Tm(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const HE=typeof Uint8Array.prototype.slice=="function";let WE,be=0,ke=0;function Am(n){const t=n>>>0;be=t,ke=(n-t)/4294967296>>>0}function Fo(n){if(n<0){Am(-n);const[t,e]=Qd(be,ke);be=t>>>0,ke=e>>>0}else Am(n)}function Zd(n){const t=WE||(WE=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),ke=0,be=t.getUint32(0,!0)}function b_(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Ua(n,t)}function XE(n,t){return Bn($o()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Ua(n,t))}function E_(n,t){return $o()?Bn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Bn(Jd(n,t))}function Ua(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else $o()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+Pm(e)+Pm(n));return e}function Pm(n){return n=String(n),"0000000".slice(n.length)+n}function Jd(n,t){if(2147483648&t)if($o())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Qd(n,t);n="-"+Ua(e,i)}else n=Ua(n,t);return n}function yl(n){if(n.length<16)Fo(Number(n));else if($o())n=BigInt(n),be=Number(n&BigInt(4294967295))>>>0,ke=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");ke=be=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));ke*=1e6,be=1e6*be+r,be>=4294967296&&(ke+=Math.trunc(be/4294967296),ke>>>=0,be>>>=0)}if(t){const[i,s]=Qd(be,ke);be=i,ke=s}}}function Qd(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function hi(n){return Array.prototype.slice.call(n)}const Wa=typeof BigInt=="function"?BigInt.asIntN:void 0,qE=typeof BigInt=="function"?BigInt.asUintN:void 0,nr=Number.isSafeInteger,xl=Number.isFinite,ko=Math.trunc,$E=Bn(0);function xa(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function bi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Fa(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function w_(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const jE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Xa(n){switch(typeof n){case"bigint":return!0;case"number":return xl(n);case"string":return jE.test(n);default:return!1}}function Ko(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return xl(n)?0|n:void 0}function T_(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return xl(n)?n>>>0:void 0}function A_(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(yl(n),Jd(be,ke))}function tf(n){if(n=ko(n),!nr(n)){Fo(n);var t=be,e=ke;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=b_(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function P_(n){var t=ko(Number(n));return nr(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),A_(n))}function C_(n){var t=ko(Number(n));return nr(t)?Bn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),$o()?Bn(Wa(64,BigInt(n))):Bn(A_(n)))}function R_(n){return nr(n)?n=Bn(tf(n)):(n=ko(n),nr(n)?n=String(n):(Fo(n),n=Jd(be,ke)),n=Bn(n)),n}function il(n){const t=typeof n;return n==null?n:t==="bigint"?Bn(Wa(64,n)):Xa(n)?t==="string"?C_(n):R_(n):void 0}function L_(n){if(typeof n!="string")throw Error();return n}function qa(n){if(n!=null&&typeof n!="string")throw Error();return n}function tn(n){return n==null||typeof n=="string"?n:void 0}function ef(n,t,e,i){return n!=null&&n[Do]===Uo?n:Array.isArray(n)?((i=(e=0|n[Mt])|32&i|2&i)!==e&&$e(n,i),new t(n)):(e?2&i?((n=t[Sm])||(Ha((n=new t).v),n=t[Sm]=n),t=n):t=new t:t=void 0,t)}function YE(n,t,e){if(t)t:{if(!Xa(t=n))throw Ju("int64");switch(typeof t){case"string":t=C_(t);break t;case"bigint":t=Bn(Wa(64,t));break t;default:t=R_(t)}}else t=il(n);return(n=t)==null?e?$E:void 0:n}const KE={};let ZE=(function(){try{return gl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class xh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const JE=ZE?(Object.setPrototypeOf(xh.prototype,Map.prototype),Object.defineProperties(xh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),xh):class extends Map{constructor(){super()}};function Cm(n){return n}function Sh(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Ji=class extends JE{constructor(n,t,e=Cm,i=Cm){super(),this.J=0|n[Mt],this.K=t,this.S=e,this.fa=this.K?QE:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Da(Array.from(super.entries(),n))}clear(){Sh(this),super.clear()}delete(n){return Sh(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Em(n,tw,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Em(n,Ji.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return Sh(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function QE(n,t,e,i,s,r){return n=ef(n,i,e,r),s&&(n=sf(n)),n}function tw(n){return[n,this.get(n)]}let ew;function Rm(){return ew||(ew=new Ji(Ha([]),void 0,void 0,void 0,KE))}function Sl(n){return Nn?n[Nn]:void 0}function sl(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Ji.prototype.toJSON=void 0;var ed=class{};const nw={Ka:!0};function iw(n,t){t<100||Io(UE,1)}function Ml(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=Nn;!s&&jo&&o&&(r=n[o])&&sl(r,iw),o=[];var a=n.length;let c;r=4294967295;let l=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(c=a&&n[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=f}else o[d]=f}if(c)for(let f in c){if((a=c[f])==null||(a=e(a,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[f]=a}return t&&(l?o.push(t):o[r]=t),s&&Nn&&(n=Sl(n))&&n instanceof ed&&(o[Nn]=(function(f){const g=new ed;return sl(f,((_,m,p)=>{g[m]=hi(p)})),g.da=f.da,g})(n)),o}function sw(n){return n[0]=ka(n[0]),n[1]=ka(n[1]),n}function ka(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return td(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Mt];return n.length===0&&1&t?void 0:Ml(n,t,ka)}if(n!=null&&n[Do]===Uo)return I_(n);if(n instanceof Ei){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(m_){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),p_(),e=f_[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=e[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=e[t>>2]+e[(3&t)<<4|c>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Ji?n=n.size!==0?n.V(sw):void 0:void 0}return n}let rw,ow;function I_(n){return Ml(n=n.v,0|n[Mt],ka)}function qs(n,t){return D_(n,t[0],t[1])}function D_(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Mt],_m&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(_m)throw Error("carr");Io(FE,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&$e(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const c=e[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(e[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return $e(n,64|s|i),n}function aw(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Mt];return n.length===0&&1&e?void 0:Lm(n,e,t)}if(n!=null&&n[Do]===Uo)return Im(n);if(n instanceof Ji){if(2&(t=n.J))return n;if(!n.size)return;if(e=Ha(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Do]===Uo?Im(s):Array.isArray(s)?Lm(s,0|s[Mt],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Ei?n:void 0}function Lm(n,t,e){return 2&t||(!e||4096&t||16&t?n=Zo(n,t,!1,e&&!(16&t)):(Va(n,34),4&t&&Object.freeze(n))),n}function nf(n,t,e){return n=new n.constructor(t),e&&(n.h=er),n.m=er,n}function Im(n){const t=n.v,e=0|t[Mt];return On(n,e)?n:rf(n,t,e)?nf(n,t):Zo(t,e)}function Zo(n,t,e,i){return i??(i=!!(34&t)),n=Ml(n,t,aw,i),i=32,e&&(i|=2),$e(n,t=16769217&t|i),n}function sf(n){const t=n.v,e=0|t[Mt];return On(n,e)?rf(n,t,e)?nf(n,t,!0):new n.constructor(Zo(t,e,!1)):n}function Jo(n){if(n.h!==er)return!1;var t=n.v;return Va(t=Zo(t,0|t[Mt]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Qo(n){if(!Jo(n)&&On(n,0|n.v[Mt]))throw Error()}function sr(n,t){t===void 0&&(t=0|n[Mt]),32&t&&!(4096&t)&&$e(n,4096|t)}function rf(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&($e(t,2|e),n.h=er,!0)}const U_=Bn(0),hs={};function Ee(n,t,e,i,s){if((t=Qi(n.v,t,e,s))!==null||i&&n.m!==er)return t}function Qi(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function le(n,t,e,i){Qo(n),He(n=n.v,0|n[Mt],t,e,i)}function He(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[Mt]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Gs(){return kE===void 0?2:4}function Vs(n,t,e,i,s){let r=n.v,o=0|r[Mt];i=On(n,o)?1:i,s=!!s||i===3,i===2&&Jo(n)&&(r=n.v,o=0|r[Mt]);let a=(n=of(r,t))===ir?7:0|n[Mt],c=af(a,o);var l=!(4&c);if(l){4&c&&(n=hi(n),a=0,c=js(c,o),o=He(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==a&&($e(n,c),2&c&&Object.freeze(n)),F_(n,c,r,o,t,i,l,s)}function F_(n,t,e,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?$s(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&$e(n,t),Object.freeze(n)):(r===2&&$s(t)&&(n=hi(n),c=0,t=js(t,i),i=He(e,i,s,n)),$s(t)||(a||(t|=16),t!==c&&$e(n,t))),2&t||!(4096&t||16&t)||sr(e,i),n}function of(n,t,e){return n=Qi(n,t,e),Array.isArray(n)?n:ir}function af(n,t){return 2&t&&(n|=2),1|n}function $s(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function k_(n){return Kd(n,!0)}function N_(n){n=hi(n);for(let t=0;t<n.length;t++){const e=n[t]=hi(n[t]);Array.isArray(e[1])&&(e[1]=Ha(e[1]))}return Da(n)}function gs(n,t,e,i){Qo(n),He(n=n.v,0|n[Mt],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function ta(n,t,e){if(2&t)throw Error();const i=Yo(t);let s=of(n,e,i),r=s===ir?7:0|s[Mt],o=af(r,t);return(2&o||$s(o)||16&o)&&(o===r||$s(o)||$e(s,o),s=hi(s),r=0,o=js(o,t),He(n,t,e,s,i)),o&=-13,o!==r&&$e(s,o),s}function Mh(n,t){var e=P1;return lf(cf(n=n.v),n,void 0,e)===t?t:-1}function cf(n){if(jo)return n[da]??(n[da]=new Map);if(da in n)return n[da];const t=new Map;return Object.defineProperty(n,da,{value:t}),t}function B_(n,t,e,i,s){const r=cf(n),o=lf(r,n,t,e,s);return o!==i&&(o&&(t=He(n,t,o,void 0,s)),r.set(e,i)),t}function lf(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Qi(t,a,s)!=null&&(r!==0&&(e=He(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function hf(n,t,e){let i=0|n[Mt];const s=Yo(i),r=Qi(n,e,s);let o;if(r!=null&&r[Do]===Uo){if(!On(r))return Jo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Mt];2&a&&(o=Zo(o,a))}return o=qs(o,t),o!==r&&He(n,i,e,o,s),o}function O_(n,t,e,i,s){let r=!1;if((i=Qi(n,i,s,(o=>{const a=ef(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!On(i)&&sr(n,t),i}function ne(n,t,e,i){let s=n.v,r=0|s[Mt];if((t=O_(s,r,t,e,i))==null)return t;if(r=0|s[Mt],!On(n,r)){const o=sf(t);o!==t&&(Jo(n)&&(s=n.v,r=0|s[Mt]),r=He(s,r,e,t=o,i),sr(s,r))}return t}function z_(n,t,e,i,s,r,o,a){var c=On(n,e);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&Jo(n)&&(e=0|(t=n.v)[Mt]);var l=(n=of(t,s))===ir?7:0|n[Mt],h=af(l,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let g=!f,_=!0,m=0,p=0;for(;m<u.length;m++){const w=ef(u[m],i,!1,d);if(w instanceof i){if(!f){const y=On(w);g&&(g=!y),_&&(_=y)}u[p++]=w}}p<m&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==l&&($e(n,h),2&h&&Object.freeze(n)),c&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for($s(h)&&(n=hi(n),h=js(h,e),e=He(t,e,s,n)),i=n,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=sf(u))&&(i[l]=h);c|=8,$e(n,h=c=i.length?4096|c:-4097&c)}return F_(n,h,t,e,s,r,a,o)}function ts(n,t,e){const i=n.v;return z_(n,i,0|i[Mt],t,e,Gs(),!1,!0)}function G_(n){return n==null&&(n=void 0),n}function Ct(n,t,e,i,s){return le(n,e,i=G_(i),s),i&&!On(i)&&sr(n.v),n}function Ta(n,t,e,i){t:{var s=i=G_(i);Qo(n);const r=n.v;let o=0|r[Mt];if(s==null){const a=cf(r);if(lf(a,r,o,e)!==t)break t;a.set(e,0)}else o=B_(r,o,e,t);He(r,o,t,s)}i&&!On(i)&&sr(n.v)}function js(n,t){return-273&(2&t?2|n:-3&n)}function uf(n,t,e,i){var s=i;Qo(n),n=z_(n,i=n.v,0|i[Mt],e,t,2,!0),s=s??new e,n.push(s),t=e=n===ir?7:0|n[Mt],(s=On(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&$e(n,e),s||sr(i)}function Qn(n,t,e){return Ko(Ee(n,t,void 0,e))}function Ie(n,t){return Ee(n,t,void 0,void 0,bi)??0}function es(n,t,e){if(e!=null){if(typeof e!="number"||!xl(e))throw Ju("int32");e|=0}le(n,t,e)}function Pt(n,t,e){le(n,t,xa(e))}function zn(n,t,e){gs(n,t,qa(e),"")}function rl(n,t,e){{Qo(n);const o=n.v;let a=0|o[Mt];if(e==null)He(o,a,t);else{var i=n=e===ir?7:0|e[Mt],s=$s(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=hi(e),i=0,n=js(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const c=e[s],l=L_(c);Object.is(c,l)||(r&&(e=hi(e),i=0,n=js(n,a),r=!1),e[s]=l)}n!==i&&(r&&(e=hi(e),n=js(n,a)),$e(e,n)),He(o,a,t,e)}}}function bl(n,t,e){Qo(n),Vs(n,t,tn,2,!0).push(L_(e))}var wr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function df(n,t){if(typeof n=="string")return new wr(g_(n),t);if(Array.isArray(n))return new wr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new wr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new wr(n,!1);if(n.constructor===Ei)return t=Yd(n)||new Uint8Array(0),new wr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new wr(n,!1);throw Error()}function ff(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Ys(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function pf(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Ys(n,e),!!(127&t)}throw Error()}function Es(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Ys(n,e),s}function Ti(n){return Es(n)>>>0}function ol(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Ys(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function cw(n){return Es(n)}function Ys(n,t){if(n.g=t,t>n.l)throw Error()}function V_(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function H_(n,t){if(t==0)return tr();var e=V_(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):HE?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?tr():new Ei(e,Lo)}var Dm=[];function W_(n,t,e,i){if(al.length){const s=al.pop();return s.o(i),s.g.init(n,t,e,i),s}return new lw(n,t,e,i)}function X_(n){n.g.clear(),n.l=-1,n.h=-1,al.length<100&&al.push(n)}function q_(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ti(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function qc(n){switch(n.h){case 0:n.h!=0?qc(n):pf(n.g);break;case 1:Ys(n=n.g,n.g+8);break;case 2:if(n.h!=2)qc(n);else{var t=Ti(n.g);Ys(n=n.g,n.g+t)}break;case 5:Ys(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!q_(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}qc(n)}break;default:throw Error()}}function $a(n,t,e){const i=n.g.l;var s=Ti(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function mf(n){var t=Ti(n.g),e=V_(n=n.g,t);if(n=n.h,ME){var i,s=n;(i=yh)||(i=yh=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Tc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Tc=!0}catch{Tc=!1}}throw!Tc&&(yh=void 0),a}}else{t=(r=e)+t,e=[];let a,c=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Us():(a=n[r++],o<194||(192&a)!=128?(r--,Us()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Us():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Us()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Us():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Us()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Us(),e.length>=8192&&(c=gm(c,e),e.length=0)}r=gm(c,e)}return r}function $_(n){const t=Ti(n.g);return H_(n.g,t)}function El(n,t,e){var i=Ti(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var lw=class{constructor(n,t,e,i){if(Dm.length){const s=Dm.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=df(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},al=[];function Um(n){return n?/^\d+$/.test(n)?(yl(n),new nd(be,ke)):null:hw||(hw=new nd(0,0))}var nd=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let hw;function Fm(n){return n?/^-?\d+$/.test(n)?(yl(n),new id(be,ke)):null:uw||(uw=new id(0,0))}var id=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let uw;function Hr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function ea(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function wl(n,t){if(t>=0)ea(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function gf(n){var t=be;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function No(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function ti(n,t,e){ea(n.g,8*t+e)}function _f(n,t){return ti(n,t,2),t=n.g.end(),No(n,t),t.push(n.h),t}function vf(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function Tl(n,t,e){ti(n,t,2),ea(n.g,e.length),No(n,n.g.end()),No(n,e)}function cl(n,t,e,i){e!=null&&(t=_f(n,t),i(e,n),vf(n,t))}function Pi(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var yf=Pi(),j_=Pi(),xf=Pi(),Sf=Pi(),Mf=Pi(),Y_=Pi(),dw=Pi(),Al=Pi(),K_=Pi(),Z_=Pi();function Ci(n,t,e){var i=n.v;Nn&&Nn in i&&(i=i[Nn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var bt=class{constructor(n,t){this.v=D_(n,t,void 0,2048)}toJSON(){return I_(this)}j(){var s;var n=$w,t=this.v,e=n.g,i=Nn;if(jo&&i&&((s=t[i])==null?void 0:s[e])!=null&&Io(DE,3),t=n.g,Mm&&Nn&&Mm===void 0&&(i=(e=this.v)[Nn])&&(i=i.da))try{i(e,t,nw)}catch(r){d_(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Mt];return rf(this,n,t)?nf(this,n,!0):new this.constructor(Zo(n,t,!1))}};bt.prototype[Do]=Uo,bt.prototype.toString=function(){return this.v.toString()};var na=class{constructor(n,t,e){this.g=n,this.h=t,n=yf,this.l=!!n&&e===n||!1}};function Pl(n,t){return new na(n,t,yf)}function J_(n,t,e,i,s){cl(n,e,n1(t,i),s)}const fw=Pl((function(n,t,e,i,s){return n.h===2&&($a(n,hf(t,i,e),s),!0)}),J_),pw=Pl((function(n,t,e,i,s){return n.h===2&&($a(n,hf(t,i,e),s),!0)}),J_);var Cl=Symbol(),Rl=Symbol(),sd=Symbol(),km=Symbol(),Nm=Symbol();let Q_,t1;function rr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return rw||(rw=[0,void 0,!0]);case"number":return u>0?void 0:u===0?ow||(ow=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,Q_??(Q_=r),t1??(t1=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof na?u=r:(u=fw,o--),u==null?void 0:u.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){const d=a[c];l?e(s,c,u,l,d):t(s,c,u,d)}}return i[n]=s}function e1(n){return Array.isArray(n)?n[0]instanceof na?n:[pw,n]:[n,void 0]}function n1(n,t){return n instanceof bt?n.v:Array.isArray(n)?qs(n,t):void 0}function bf(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function Ef(n,t,e,i,s){const r=e.g;let o,a;n[t]=(c,l,h)=>r(c,l,h,a||(a=rr(Rl,bf,Ef,i).T),o||(o=wf(i)),s)}function wf(n){let t=n[sd];if(t!=null)return t;const e=rr(Rl,bf,Ef,n);return t=e.ma?(i,s)=>Q_(i,s,e):(i,s)=>{for(;q_(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=gw(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,qc(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=H_(a.g,c);o=void 0,a=i,c&&((o=a[Nn]??(a[Nn]=new ed))[r]??(o[r]=[])).push(c)}}return(i=Sl(i))&&(i.da=e.qa[Nm]),!0},n[sd]=t,n[Nm]=mw.bind(n),t}function mw(n,t,e,i){var s=this[Rl];const r=this[sd],o=qs(void 0,s.T),a=Sl(n);if(a){var c=!1,l=s.ba;if(l){if(s=(h,u,d)=>{if(d.length!==0)if(l[u])for(const f of d){h=W_(f);try{c=!0,r(o,h)}finally{X_(h)}}else i==null||i(n,u,d)},t==null)sl(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(c){let h=0|n[Mt];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const u=Yo(h),d=(f,g)=>{if(Qi(n,f,u)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}g!=null&&(h=He(n,h,f,g,u)),delete a[f]};t==null?S_(o,0|o[Mt],((f,g)=>{d(f,g)})):d(t,Qi(o,t,u))}}}}function gw(n){const t=(n=e1(n))[0].g;if(n=n[1]){const e=wf(n),i=rr(Rl,bf,Ef,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function Ll(n,t,e){n[t]=e.h}function Il(n,t,e,i){let s,r;const o=e.h;n[t]=(a,c,l)=>o(a,c,l,r||(r=rr(Cl,Ll,Il,i).T),s||(s=i1(i)))}function i1(n){let t=n[km];if(!t){const e=rr(Cl,Ll,Il,n);t=(i,s)=>s1(i,s,e),n[km]=t}return t}function s1(n,t,e){S_(n,0|n[Mt],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=e1(c))[0].h;if(c=c[1]){const h=i1(c),u=rr(Cl,Ll,Il,c).T;c=o.ma?t1(u,h):(d,f,g)=>l(d,f,g,u,h)}else c=l;return o[a]=c}})(e,i);r?r(t,s,i):i<500||Io(Qu,3)}})),(n=Sl(n))&&sl(n,((i,s,r)=>{for(No(t,t.g.end()),i=0;i<r.length;i++)No(t,Yd(r[i])||new Uint8Array(0))}))}const _w=Bn(0);function ia(n,t){if(Array.isArray(t)){var e=0|t[Mt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&$e(t,n),2&n&&Object.freeze(t),t}}function ln(n,t,e){return new na(n,t,e)}function sa(n,t,e){return new na(n,t,e)}function hn(n,t,e){He(n,0|n[Mt],t,e,Yo(0|n[Mt]))}var vw=Pl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=hi(n=$a(n,qs([void 0,void 0],i),s)),s=Yo(i=0|t[Mt]),2&i)throw Error();let r=Qi(t,e,s);if(r instanceof Ji)(2&r.J)!=0?(r=r.V(),r.push(n),He(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Mt];8192&o||$e(r,o|=8192),2&o&&(r=N_(r),He(t,i,e,r,s)),r.push(n)}else He(t,i,e,Da([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Ji)t.forEach(((r,o)=>{cl(n,e,qs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&cl(n,e,qs(o,i),s)}Da(t)}}));function r1(n,t,e){(t=bi(t))!=null&&(ti(n,e,5),n=n.g,Zd(t),gf(n))}function o1(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Wa(64,i));if(Xa(i)){if(s==="string")return P_(i);if(s==="number")return tf(i)}})(t),t!=null&&(typeof t=="string"&&Fm(t),t!=null))switch(ti(n,e,0),typeof t){case"number":n=n.g,Fo(t),Hr(n,be,ke);break;case"bigint":e=BigInt.asUintN(64,t),e=new id(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Hr(n.g,e.h,e.g);break;default:e=Fm(t),Hr(n.g,e.h,e.g)}}function a1(n,t,e){(t=Ko(t))!=null&&t!=null&&(ti(n,e,0),wl(n.g,t))}function c1(n,t,e){(t=w_(t))!=null&&(ti(n,e,0),n.g.g.push(t?1:0))}function l1(n,t,e){(t=tn(t))!=null&&Tl(n,e,u_(t))}function h1(n,t,e,i,s){cl(n,e,n1(t,i),s)}function u1(n,t,e){(t=t==null||typeof t=="string"||t instanceof Ei?t:void 0)!=null&&Tl(n,e,df(t,!0).buffer)}function d1(n,t,e){(t=T_(t))!=null&&t!=null&&(ti(n,e,0),ea(n.g,t))}function f1(n,t,e){return(n.h===5||n.h===2)&&(t=ta(t,0|t[Mt],e),n.h==2?El(n,ol,t):t.push(ol(n.g)),!0)}var Ne=ln((function(n,t,e){return n.h===5&&(hn(t,e,ol(n.g)),!0)}),r1,Al),yw=sa(f1,(function(n,t,e){if((t=ia(bi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ti(i,s,5),i=i.g,Zd(r),gf(i))}}),Al),Tf=sa(f1,(function(n,t,e){if((t=ia(bi,t))!=null&&t.length){ti(n,e,2),ea(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Zd(t[i]),gf(e)}}),Al),xw=ln((function(n,t,e){return n.h===5&&(hn(t,e,(n=ol(n.g))===0?void 0:n),!0)}),r1,Al),ws=ln((function(n,t,e){return n.h!==0?n=!1:(hn(t,e,ff(n.g,E_)),n=!0),n}),o1,Y_),bh=ln((function(n,t,e){return n.h!==0?t=!1:(hn(t,e,(n=ff(n.g,E_))===_w?void 0:n),t=!0),t}),o1,Y_),Sw=ln((function(n,t,e){return n.h!==0?n=!1:(hn(t,e,ff(n.g,XE)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(qE(64,i));if(Xa(i)){if(s==="string")return s=ko(Number(i)),nr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(yl(i),i=Ua(be,ke))),i;if(s==="number")return(i=ko(i))>=0&&nr(i)||(Fo(i),i=b_(be,ke)),i}})(t),t!=null&&(typeof t=="string"&&Um(t),t!=null))switch(ti(n,e,0),typeof t){case"number":n=n.g,Fo(t),Hr(n,be,ke);break;case"bigint":e=BigInt.asUintN(64,t),e=new nd(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Hr(n.g,e.h,e.g);break;default:e=Um(t),Hr(n.g,e.h,e.g)}}),dw),Ge=ln((function(n,t,e){return n.h===0&&(hn(t,e,Es(n.g)),!0)}),a1,Sf),ja=sa((function(n,t,e){return(n.h===0||n.h===2)&&(t=ta(t,0|t[Mt],e),n.h==2?El(n,Es,t):t.push(Es(n.g)),!0)}),(function(n,t,e){if((t=ia(Ko,t))!=null&&t.length){e=_f(n,e);for(let i=0;i<t.length;i++)wl(n.g,t[i]);vf(n,e)}}),Sf),Br=ln((function(n,t,e){return n.h===0&&(hn(t,e,(n=Es(n.g))===0?void 0:n),!0)}),a1,Sf),we=ln((function(n,t,e){return n.h===0&&(hn(t,e,pf(n.g)),!0)}),c1,j_),Ks=ln((function(n,t,e){return n.h===0&&(hn(t,e,(n=pf(n.g))===!1?void 0:n),!0)}),c1,j_),an=sa((function(n,t,e){return n.h===2&&(n=mf(n),ta(t,0|t[Mt],e).push(n),!0)}),(function(n,t,e){if((t=ia(tn,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&Tl(i,s,u_(r))}}),xf),vs=ln((function(n,t,e){return n.h===2&&(hn(t,e,(n=mf(n))===""?void 0:n),!0)}),l1,xf),he=ln((function(n,t,e){return n.h===2&&(hn(t,e,mf(n)),!0)}),l1,xf),Ze=(function(n,t,e=yf){return new na(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=qs(void 0,i),ta(t,0|t[Mt],e).push(i),$a(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)h1(n,t[r],e,i,s);1&(n=0|t[Mt])||$e(t,1|n)}})),ye=Pl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Mt];return B_(t,o,r,e,Yo(o)),$a(n,t=hf(t,i,e),s),!0}),h1),p1=ln((function(n,t,e){return n.h===2&&(hn(t,e,$_(n)),!0)}),u1,K_),Mw=sa((function(n,t,e){return(n.h===0||n.h===2)&&(t=ta(t,0|t[Mt],e),n.h==2?El(n,Ti,t):t.push(Ti(n.g)),!0)}),(function(n,t,e){if((t=ia(T_,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ti(i,s,0),ea(i.g,r))}}),Mf),bw=ln((function(n,t,e){return n.h===0&&(hn(t,e,(n=Ti(n.g))===0?void 0:n),!0)}),d1,Mf),cn=ln((function(n,t,e){return n.h===0&&(hn(t,e,Es(n.g)),!0)}),(function(n,t,e){(t=Ko(t))!=null&&(t=parseInt(t,10),ti(n,e,0),wl(n.g,t))}),Z_);class Ew{constructor(t,e){var i=Vn;this.g=t,this.h=e,this.m=ne,this.j=Ct,this.defaultValue=void 0,this.l=i.Oa!=null?M_:void 0}register(){gl(this)}}function Ri(n,t){return new Ew(n,t)}function Ts(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=W_(e,void 0,void 0,r);try{const o=new n,a=o.v;wf(t)(a,e);var s=o}finally{X_(e)}}return s}}function Dl(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};s1(this.v,t,rr(Cl,Ll,Il,n)),No(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var Bm=class extends bt{constructor(n){super(n)}},Om=[0,vs,ln((function(n,t,e){return n.h===2&&(hn(t,e,(n=$_(n))===tr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof bt){const i=t.Ra;return void(i?(t=i(t),t!=null&&Tl(n,e,df(t,!0).buffer)):Io(Qu,3))}if(Array.isArray(t))return void Io(Qu,3)}u1(n,t,e)}),K_)];let Eh,zm=globalThis.trustedTypes;function Gm(n){var t;return Eh===void 0&&(Eh=(function(){let e=null;if(!zm)return e;try{const i=s=>s;e=zm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=Eh)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Ac(n,...t){if(t.length===0)return Gm(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Gm(e)}var m1=[0,Ge,cn,we,-1,ja,cn,-1,we],ww=class extends bt{constructor(n){super(n)}},g1=[0,we,he,we,cn,-1,sa((function(n,t,e){return(n.h===0||n.h===2)&&(t=ta(t,0|t[Mt],e),n.h==2?El(n,cw,t):t.push(Es(n.g)),!0)}),(function(n,t,e){if((t=ia(Ko,t))!=null&&t.length){e=_f(n,e);for(let i=0;i<t.length;i++)wl(n.g,t[i]);vf(n,e)}}),Z_),he,-1,[0,we,-1],cn,we,-1],_1=[0,3,we,-1,2,[0,[2],Ge,ye,[0,ln((function(n,t,e){return n.h===0&&(hn(t,e,Ti(n.g)),!0)}),d1,Mf)]],[0,cn,we,cn,we,cn,we,he,-1],[0,[3,4],he,-1,ye,[0,Ge],ye,[0,cn]],[0]],v1=[0,he,-2],Vm=class extends bt{constructor(n){super(n)}},y1=[0],x1=[0,Ge,we,1,we,-4],Vn=class extends bt{constructor(n){super(n,2)}},We={};We[336783863]=[0,he,we,-1,Ge,[0,[1,2,3,4,5,6,7,8,9],ye,y1,ye,g1,ye,v1,ye,x1,ye,m1,ye,[0,he,-2],ye,[0,he,cn],ye,_1,ye,[0,cn,-1,we]],[0,he],we,[0,[1,3],[2,4],ye,[0,ja],-1,ye,[0,an],-1,Ze,[0,he,-1]],he];var Hm=[0,bh,-1,Ks,-3,bh,ja,vs,Br,bh,-1,Ks,Br,Ks,-2,vs];function Se(n,t){bl(n,3,t)}function $t(n,t){bl(n,4,t)}var An=class extends bt{constructor(n){super(n,500)}o(n){return Ct(this,0,7,n)}},Aa=[-1,{}],Wm=[0,he,1,Aa],Xm=[0,he,an,Aa];function ei(n,t){uf(n,1,An,t)}function Ae(n,t){bl(n,10,t)}function se(n,t){bl(n,15,t)}var Hn=class extends bt{constructor(n){super(n,500)}o(n){return Ct(this,0,1001,n)}},S1=[-500,Ze,[-500,vs,-1,an,-3,[-2,We,we],Ze,Om,Br,-1,Wm,Xm,Ze,[0,vs,Ks],vs,Hm,Br,an,987,an],4,Ze,[-500,he,-1,[-1,{}],998,he],Ze,[-500,he,an,-1,[-2,{},we],997,an,-1],Br,Ze,[-500,he,an,Aa,998,an],an,Br,Wm,Xm,Ze,[0,vs,-1,Aa],an,-2,Hm,vs,-1,Ks,[0,Ks,bw],978,Aa,Ze,Om];Hn.prototype.g=Dl(S1);var Tw=Ts(Hn,S1),Aw=class extends bt{constructor(n){super(n)}},M1=class extends bt{constructor(n){super(n)}g(){return ts(this,Aw,1)}},b1=[0,Ze,[0,Ge,Ne,he,-1]],Ul=Ts(M1,b1),Pw=class extends bt{constructor(n){super(n)}},Cw=class extends bt{constructor(n){super(n)}},wh=class extends bt{constructor(n){super(n)}l(){return ne(this,Pw,2)}g(){return ts(this,Cw,5)}},E1=Ts(class extends bt{constructor(n){super(n)}},[0,an,ja,Tf,[0,cn,[0,Ge,-3],[0,Ne,-3],[0,Ge,-1,[0,Ze,[0,Ge,-2]]],Ze,[0,Ne,-1,he,Ne]],he,-1,ws,Ze,[0,Ge,Ne],an,ws]),w1=class extends bt{constructor(n){super(n)}},Wr=Ts(class extends bt{constructor(n){super(n)}},[0,Ze,[0,Ne,-4]]),T1=class extends bt{constructor(n){super(n)}},Ya=Ts(class extends bt{constructor(n){super(n)}},[0,Ze,[0,Ne,-4]]),Rw=class extends bt{constructor(n){super(n)}},Lw=[0,Ge,-1,Tf,cn],A1=class extends bt{constructor(n){super(n)}};A1.prototype.g=Dl([0,Ne,-4,ws]);var Iw=class extends bt{constructor(n){super(n)}},Dw=Ts(class extends bt{constructor(n){super(n)}},[0,Ze,[0,1,Ge,he,b1],ws]),qm=class extends bt{constructor(n){super(n)}},Uw=class extends bt{constructor(n){super(n)}na(){const n=Ee(this,1,void 0,void 0,k_);return n??tr()}},Fw=class extends bt{constructor(n){super(n)}},P1=[1,2],kw=Ts(class extends bt{constructor(n){super(n)}},[0,Ze,[0,P1,ye,[0,Tf],ye,[0,p1],Ge,he],ws]),Af=class extends bt{constructor(n){super(n)}},C1=[0,he,Ge,Ne,an,-1],$m=class extends bt{constructor(n){super(n)}},Nw=[0,we,-1],jm=class extends bt{constructor(n){super(n)}},$c=[1,2,3,4,5,6],ll=class extends bt{constructor(n){super(n)}g(){return Ee(this,1,void 0,void 0,k_)!=null}l(){return tn(Ee(this,2))!=null}},Re=class extends bt{constructor(n){super(n)}g(){return w_(Ee(this,2))??!1}},R1=[0,p1,he,[0,Ge,ws,-1],[0,Sw,ws]],Be=[0,R1,we,[0,$c,ye,x1,ye,g1,ye,m1,ye,y1,ye,v1,ye,_1],cn],Fl=class extends bt{constructor(n){super(n)}},Pf=[0,Be,Ne,-1,Ge],Bw=Ri(502141897,Fl);We[502141897]=Pf;var Ow=Ts(class extends bt{constructor(n){super(n)}},[0,[0,cn,-1,yw,Mw],Lw]),L1=class extends bt{constructor(n){super(n)}},I1=class extends bt{constructor(n){super(n)}},rd=[0,Be,Ne,[0,Be],we],zw=Ri(508968150,I1);We[508968150]=[0,Be,Pf,rd,Ne,[0,[0,R1]]],We[508968149]=rd;var Tr=class extends bt{constructor(n){super(n)}l(){return ne(this,Af,2)}g(){le(this,2)}},D1=[0,Be,C1];We[478825465]=D1;var Gw=class extends bt{constructor(n){super(n)}},U1=class extends bt{constructor(n){super(n)}},Cf=class extends bt{constructor(n){super(n)}},Rf=class extends bt{constructor(n){super(n)}},F1=class extends bt{constructor(n){super(n)}},Ym=[0,Be,[0,Be],D1,-1],k1=[0,Be,Ne,Ge],Lf=[0,Be,Ne],N1=[0,Be,k1,Lf,Ne],Vw=Ri(479097054,F1);We[479097054]=[0,Be,N1,Ym],We[463370452]=Ym,We[464864288]=k1;var Hw=Ri(462713202,Rf);We[462713202]=N1,We[474472470]=Lf;var Ww=class extends bt{constructor(n){super(n)}},B1=class extends bt{constructor(n){super(n)}},O1=class extends bt{constructor(n){super(n)}},z1=class extends bt{constructor(n){super(n)}},If=[0,Be,Ne,-1,Ge],od=[0,Be,Ne,we];z1.prototype.g=Dl([0,Be,Lf,[0,Be],Pf,rd,If,od]);var G1=class extends bt{constructor(n){super(n)}},Xw=Ri(456383383,G1);We[456383383]=[0,Be,C1];var V1=class extends bt{constructor(n){super(n)}},qw=Ri(476348187,V1);We[476348187]=[0,Be,Nw];var H1=class extends bt{constructor(n){super(n)}},Km=class extends bt{constructor(n){super(n)}},W1=[0,cn,-1],$w=Ri(458105876,class extends bt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Mt];return n=On(this,e),t=(function(i,s,r,o){var a=Km;!o&&Jo(i)&&(r=0|(s=i.v)[Mt]);var c=Qi(s,2);if(i=!1,c==null){if(o)return Rm();c=[]}else if(c.constructor===Ji){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Mt])):c=[];if(o){if(!c.length)return Rm();i||(i=!0,Ha(c))}else i&&(i=!1,Da(c),c=N_(c));return!i&&32&r&&Va(c,32),r=He(s,r,2,o=new Ji(c,a,YE,void 0)),i||sr(s,r),o})(this,t,e,n),!n&&Km&&(t.ra=!0),t}});We[458105876]=[0,W1,vw,[!0,ws,[0,he,-1,an]],[0,ja,we,cn]];var Df=class extends bt{constructor(n){super(n)}},X1=Ri(458105758,Df);We[458105758]=[0,Be,he,W1];var Th=class extends bt{constructor(n){super(n)}},Zm=[0,xw,-1,Ks],jw=class extends bt{constructor(n){super(n)}},q1=class extends bt{constructor(n){super(n)}},ad=[1,2];q1.prototype.g=Dl([0,ad,ye,Zm,ye,[0,Ze,Zm]]);var $1=class extends bt{constructor(n){super(n)}},Yw=Ri(443442058,$1);We[443442058]=[0,Be,he,Ge,Ne,an,-1,we,Ne],We[514774813]=If;var j1=class extends bt{constructor(n){super(n)}},Kw=Ri(516587230,j1);function cd(n,t){return t=t?t.clone():new Af,n.displayNamesLocale!==void 0?le(t,1,qa(n.displayNamesLocale)):n.displayNamesLocale===void 0&&le(t,1),n.maxResults!==void 0?es(t,2,n.maxResults):"maxResults"in n&&le(t,2),n.scoreThreshold!==void 0?Pt(t,3,n.scoreThreshold):"scoreThreshold"in n&&le(t,3),n.categoryAllowlist!==void 0?rl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&le(t,4),n.categoryDenylist!==void 0?rl(t,5,n.categoryDenylist):"categoryDenylist"in n&&le(t,5),t}function Y1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function Uf(n,t=-1,e=""){return{categories:n.map((i=>({index:Qn(i,1)??0??-1,score:Ie(i,2)??0,categoryName:tn(Ee(i,3))??""??"",displayName:tn(Ee(i,4))??""??""}))),headIndex:t,headName:e}}function Zw(n){const t={classifications:ts(n,Iw,1).map((e=>{var i;return Uf(((i=ne(e,M1,4))==null?void 0:i.g())??[],Qn(e,2)??0,tn(Ee(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(td(e)?e=Number(e):(e=Wa(64,e),e=td(e)?Number(e):String(e)),e):Xa(e)?typeof e=="number"?tf(e):P_(e):void 0})(Ee(n,2,void 0,void 0,il))!=null&&(t.timestampMs=Y1(Ee(n,2,void 0,void 0,il)??U_)),t}function K1(n){var o,a;var t=Vs(n,3,bi,Gs()),e=Vs(n,2,Ko,Gs()),i=Vs(n,1,tn,Gs()),s=Vs(n,9,tn,Gs());const r={categories:[],keypoints:[]};for(let c=0;c<t.length;c++)r.categories.push({score:t[c],index:e[c]??-1,categoryName:i[c]??"",displayName:s[c]??""});if((t=(o=ne(n,wh,4))==null?void 0:o.l())&&(r.boundingBox={originX:Qn(t,1,hs)??0,originY:Qn(t,2,hs)??0,width:Qn(t,3,hs)??0,height:Qn(t,4,hs)??0,angle:0}),(a=ne(n,wh,4))==null?void 0:a.g().length)for(const c of ne(n,wh,4).g())r.keypoints.push({x:Ee(c,1,void 0,hs,bi)??0,y:Ee(c,2,void 0,hs,bi)??0,score:Ee(c,4,void 0,hs,bi)??0,label:tn(Ee(c,3,void 0,hs))??""});return r}function kl(n){const t=[];for(const e of ts(n,T1,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Pa(n){const t=[];for(const e of ts(n,w1,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Jm(n){return Array.from(n,(t=>t>127?t-256:t))}function Qm(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let Pc;We[516587230]=[0,Be,If,od,Ne],We[518928384]=od;const Jw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Z1(n){if(n)return!0;if(Pc===void 0)try{await WebAssembly.instantiate(Jw),Pc=!0}catch{Pc=!1}return Pc}async function Cc(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await Z1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Dr=class{};function J1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function t0(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function Q1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function wt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function e0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=Q1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function n0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function mi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function us(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}Dr.forVisionTasks=function(n,t=!1){return Cc("vision",n??Ac``,t)},Dr.forTextTasks=function(n,t=!1){return Cc("text",n??Ac``,t)},Dr.forGenAiTasks=function(n,t=!1){return Cc("genai",n??Ac``,t)},Dr.forAudioTasks=function(n,t=!1){return Cc("audio",n??Ac``,t)},Dr.isSimdSupported=function(n=!1){return Z1(n)};async function Qw(n,t,e,i){return n=await(async(s,r,o,a,c)=>{if(r&&await t0(r),!self.ModuleFactory||o&&(await t0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function Ah(n,t){const e=ne(n.baseOptions,ll,1)||new ll;typeof t=="string"?(le(e,2,qa(t)),le(e,1)):t instanceof Uint8Array&&(le(e,1,Kd(t,!1)),le(e,2)),Ct(n.baseOptions,0,1,e)}function i0(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function ft(n,t){n.C=Math.max(n.C,t)}function Nl(n,t){n.B=new An,zn(n.B,2,"PassThroughCalculator"),Se(n.B,"free_memory"),$t(n.B,"free_memory_unused_out"),Ae(t,"free_memory"),ei(t,n.B)}function Bo(n,t){Se(n.B,t),$t(n.B,t+"_unused_out")}function Bl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var ld=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const c=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=ne(this.baseOptions,ll,1))!=null&&s.g()||(r=ne(this.baseOptions,ll,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(l,h){let u=ne(l.baseOptions,jm,3);if(!u){var d=u=new jm,f=new Vm;Ta(d,4,$c,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new ww,Ta(h,2,$c,d)):(h=u,d=new Vm,Ta(h,4,$c,d))),Ct(l.baseOptions,0,3,u)})(this,c),c.modelAssetPath)return fetch(c.modelAssetPath.toString()).then((l=>{if(l.ok)return l.arrayBuffer();throw Error(`Failed to fetch model: ${c.modelAssetPath} (${l.status})`)})).then((l=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(l),!0,!1,!1),Ah(this,"/model.dat"),this.m(),this.L()}));if(c.modelAssetBuffer instanceof Uint8Array)Ah(this,c.modelAssetBuffer);else if(c.modelAssetBuffer)return(async function(l){const h=[];for(var u=0;;){const{done:d,value:f}=await l.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];l=new Uint8Array(u),u=0;for(const d of h)l.set(d,u),u+=d.length;return l})(c.modelAssetBuffer).then((l=>{Ah(this,l),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=Tw(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,i0(this)}finishProcessing(){this.g.finishProcessing(),i0(this)}close(){this.B=void 0,this.g.closeGraph()}};function xs(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}ld.prototype.close=ld.prototype.close;class tT{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function s0(n,t,e){const i=n.g;if(e=xs(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function r0(n,t){const e=n.g,i=xs(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=xs(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=xs(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new tT(e,i,s,r)}function Ff(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function eT(n,t,e,i){return Ff(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=r0(n,!0)),e=n.u):(n.A||(n.A=r0(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function t2(n,t,e){return Ff(n,t),n=xs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function e2(n,t,e){Ff(n,t),n.B||(n.B=xs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function nT(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var n2=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=xs(n.createProgram(),"Failed to create WebGL program"),this.X=s0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=s0(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Vi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function hd(n){var t=Vi(n,1);if(!t){if(t=Vi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=Oo(n);var e=kf(n);if(e2(e,i,i2(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function i2(n){let t=Vi(n,2);if(!t){const e=Oo(n);t=r2(n);const i=hd(n),s=s2(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),ud(n)}return t}function Oo(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=xs(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function s2(n){if(n=Oo(n),!Rc)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Rc=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Rc=n.R16F}return Rc}function kf(n){return n.l||(n.l=new n2),n.l}function r2(n){const t=Oo(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Vi(n,2);return e||(e=t2(kf(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function ud(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Rc,Ke=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--o0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Vi(this,0)}ka(){return!!Vi(this,1)}R(){return!!Vi(this,2)}ja(){return(t=Vi(n=this,0))||(t=hd(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return hd(this)}N(){return i2(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Oo(this),s=kf(this);i.activeTexture(i.TEXTURE1),e=t2(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=s2(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),e2(s,i,e),eT(s,i,!1,(()=>{r2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ud(this)})),nT(s),ud(this)}}n.push(e)}return new Ke(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Oo(this).deleteTexture(Vi(this,2)),o0=-1}};Ke.prototype.close=Ke.prototype.close,Ke.prototype.clone=Ke.prototype.clone,Ke.prototype.getAsWebGLTexture=Ke.prototype.N,Ke.prototype.getAsFloat32Array=Ke.prototype.ia,Ke.prototype.getAsUint8Array=Ke.prototype.ja,Ke.prototype.hasWebGLTexture=Ke.prototype.R,Ke.prototype.hasFloat32Array=Ke.prototype.ka,Ke.prototype.hasUint8Array=Ke.prototype.Fa;var o0=250;function ui(...n){return n.map((([t,e])=>({start:t,end:e})))}const iT=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((a0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:J1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),wt(this,i||"input_audio",(r=>{wt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){mi(this,"__graph_config__",(t=>{n(t)})),wt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),wt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){wt(this,t,(i=>{const[s,r]=e0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){wt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){wt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){wt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){wt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){wt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){wt(this,t,(i=>{wt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){wt(this,t,(i=>{n0(this,Object.keys(n),(s=>{n0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){wt(this,e,(s=>{wt(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){wt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){wt(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)wt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){wt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){wt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){wt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){wt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){wt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){wt(this,t,(e=>{wt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){wt(this,e,(i=>{wt(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){wt(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)wt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){mi(this,n,t),wt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){us(this,n,t),wt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){mi(this,n,t),wt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){us(this,n,t),wt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),mi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),wt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends a0{get ga(){return this.i}pa(n,t,e){wt(this,t,(i=>{const[s,r]=e0(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){mi(this,n,t),wt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){us(this,n,t),wt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var a0,di=class extends iT{};async function te(n,t,e){return(async function(i,s,r,o){return Qw(i,s,r,o)})(n,e.canvas??(J1()?void 0:document.createElement("canvas")),t,e)}function o2(n,t,e,i){if(n.U){const r=new A1;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Pt(r,1,(s.left+s.right)/2),Pt(r,2,(s.top+s.bottom)/2),Pt(r,4,s.right-s.left),Pt(r,3,s.bottom-s.top)}else Pt(r,1,.5),Pt(r,2,.5),Pt(r,4,1),Pt(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Pt(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=Q1(t);e=Ie(r,3)*a/o,s=Ie(r,4)*o/a,Pt(r,4,e),Pt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function fi(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");o2(n,t,e,n.C+1)}function Li(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");o2(n,t,e,i)}function zo(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Ke([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Gn=class extends ld{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new n2}l(n,t=!0){if("runningMode"in n&&le(this.baseOptions,2,Fa(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Gn.prototype.close=Gn.prototype.close;var $n=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ct(n=this.h=new Fl,0,1,t=new Re),Pt(this.h,2,.5),Pt(this.h,3,.3)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Pt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Pt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},fi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Li(this,n,e,t),this.j}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect_in"),se(n,"detections");const t=new Vn;Ci(t,Bw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect_in"),$t(e,"DETECTIONS:detections"),e.o(t),ei(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=E1(r),this.j.detections.push(K1(i));ft(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};$n.prototype.detectForVideo=$n.prototype.G,$n.prototype.detect=$n.prototype.F,$n.prototype.setOptions=$n.prototype.o,$n.createFromModelPath=async function(n,t){return te($n,n,{baseOptions:{modelAssetPath:t}})},$n.createFromModelBuffer=function(n,t){return te($n,n,{baseOptions:{modelAssetBuffer:t}})},$n.createFromOptions=function(n,t){return te($n,n,t)};var Nf=ui([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Bf=ui([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Of=ui([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),a2=ui([474,475],[475,476],[476,477],[477,474]),zf=ui([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Gf=ui([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),c2=ui([469,470],[470,471],[471,472],[472,469]),Vf=ui([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),l2=[...Nf,...Bf,...Of,...zf,...Gf,...Vf],h2=ui([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function c0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ce=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ct(n=this.h=new I1,0,1,t=new Re),this.A=new L1,Ct(this.h,0,3,this.A),this.u=new Fl,Ct(this.h,0,2,this.u),es(this.u,4,1),Pt(this.u,2,.5),Pt(this.A,2,.5),Pt(this.h,4,.5)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return"numFaces"in n&&es(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Pt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Pt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Pt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return c0(this),fi(this,n,t),this.j}G(n,t,e){return c0(this),Li(this,n,e,t),this.j}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect"),se(n,"face_landmarks");const t=new Vn;Ci(t,zw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),$t(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),ei(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Ya(r),this.j.faceLandmarks.push(kl(i));ft(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{ft(this,i)})),this.outputFaceBlendshapes&&(se(n,"blendshapes"),$t(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Ul(r),this.j.faceBlendshapes.push(Uf(i.g()??[]));ft(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{ft(this,i)}))),this.outputFacialTransformationMatrixes&&(se(n,"face_geometry"),$t(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=ne(i=Ow(r),Rw,2))&&this.j.facialTransformationMatrixes.push({rows:Qn(i,1)??0??0,columns:Qn(i,2)??0??0,data:Vs(i,3,bi,Gs()).slice()??[]});ft(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{ft(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ce.prototype.detectForVideo=Ce.prototype.G,Ce.prototype.detect=Ce.prototype.F,Ce.prototype.setOptions=Ce.prototype.o,Ce.createFromModelPath=function(n,t){return te(Ce,n,{baseOptions:{modelAssetPath:t}})},Ce.createFromModelBuffer=function(n,t){return te(Ce,n,{baseOptions:{modelAssetBuffer:t}})},Ce.createFromOptions=function(n,t){return te(Ce,n,t)},Ce.FACE_LANDMARKS_LIPS=Nf,Ce.FACE_LANDMARKS_LEFT_EYE=Bf,Ce.FACE_LANDMARKS_LEFT_EYEBROW=Of,Ce.FACE_LANDMARKS_LEFT_IRIS=a2,Ce.FACE_LANDMARKS_RIGHT_EYE=zf,Ce.FACE_LANDMARKS_RIGHT_EYEBROW=Gf,Ce.FACE_LANDMARKS_RIGHT_IRIS=c2,Ce.FACE_LANDMARKS_FACE_OVAL=Vf,Ce.FACE_LANDMARKS_CONTOURS=l2,Ce.FACE_LANDMARKS_TESSELATION=h2;var Hf=ui([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function l0(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function h0(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function u0(n,t=!0){const e=[];for(const s of n){var i=Ul(s);n=[];for(const r of i.g())i=t&&Qn(r,1)!=null?Qn(r,1)??0:-1,n.push({score:Ie(r,2)??0,index:i,categoryName:tn(Ee(r,3))??""??"",displayName:tn(Ee(r,4))??""??""});e.push(n)}return e}var In=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ct(n=this.j=new F1,0,1,t=new Re),this.u=new Rf,Ct(this.j,0,2,this.u),this.D=new Cf,Ct(this.u,0,3,this.D),this.A=new U1,Ct(this.u,0,2,this.A),this.h=new Gw,Ct(this.j,0,3,this.h),Pt(this.A,2,.5),Pt(this.u,4,.5),Pt(this.D,2,.5)}get baseOptions(){return ne(this.j,Re,1)}set baseOptions(n){Ct(this.j,0,1,n)}o(n){var s,r,o,a;if(es(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Pt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Pt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Pt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Tr,e=t,i=cd(n.cannedGesturesClassifierOptions,(s=ne(this.h,Tr,3))==null?void 0:s.l());Ct(e,0,2,i),Ct(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=ne(this.h,Tr,3))==null||r.g());return n.customGesturesClassifierOptions?(Ct(e=t=new Tr,0,2,i=cd(n.customGesturesClassifierOptions,(o=ne(this.h,Tr,4))==null?void 0:o.l())),Ct(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=ne(this.h,Tr,4))==null||a.g()),this.l(n)}Ha(n,t){return l0(this),fi(this,n,t),h0(this)}Ia(n,t,e){return l0(this),Li(this,n,e,t),h0(this)}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect"),se(n,"hand_gestures"),se(n,"hand_landmarks"),se(n,"world_hand_landmarks"),se(n,"handedness");const t=new Vn;Ci(t,Vw,this.j);const e=new An;zn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),$t(e,"HAND_GESTURES:hand_gestures"),$t(e,"LANDMARKS:hand_landmarks"),$t(e,"WORLD_LANDMARKS:world_hand_landmarks"),$t(e,"HANDEDNESS:handedness"),e.o(t),ei(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Ya(r);const o=[];for(const a of ts(i,T1,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.landmarks.push(o)}ft(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ft(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Wr(r);const o=[];for(const a of ts(i,w1,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.worldLandmarks.push(o)}ft(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ft(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...u0(i,!1)),ft(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{ft(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...u0(i)),ft(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function d0(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}In.prototype.recognizeForVideo=In.prototype.Ia,In.prototype.recognize=In.prototype.Ha,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(n,t){return te(In,n,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(n,t){return te(In,n,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(n,t){return te(In,n,t)},In.HAND_CONNECTIONS=Hf;var gn=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ct(n=this.h=new Rf,0,1,t=new Re),this.u=new Cf,Ct(this.h,0,3,this.u),this.j=new U1,Ct(this.h,0,2,this.j),es(this.j,3,1),Pt(this.j,2,.5),Pt(this.u,2,.5),Pt(this.h,4,.5)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return"numHands"in n&&es(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Pt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Pt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Pt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],fi(this,n,t),d0(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Li(this,n,e,t),d0(this)}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect"),se(n,"hand_landmarks"),se(n,"world_hand_landmarks"),se(n,"handedness");const t=new Vn;Ci(t,Hw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),$t(e,"LANDMARKS:hand_landmarks"),$t(e,"WORLD_LANDMARKS:world_hand_landmarks"),$t(e,"HANDEDNESS:handedness"),e.o(t),ei(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Ya(r),this.landmarks.push(kl(i));ft(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ft(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Wr(r),this.worldLandmarks.push(Pa(i));ft(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ft(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const c of i){i=Ul(c);const l=[];for(const h of i.g())l.push({score:Ie(h,2)??0,index:Qn(h,1)??0??-1,categoryName:tn(Ee(h,3))??""??"",displayName:tn(Ee(h,4))??""??""});a.push(l)}o.call(r,...a),ft(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gn.prototype.detectForVideo=gn.prototype.G,gn.prototype.detect=gn.prototype.F,gn.prototype.setOptions=gn.prototype.o,gn.createFromModelPath=function(n,t){return te(gn,n,{baseOptions:{modelAssetPath:t}})},gn.createFromModelBuffer=function(n,t){return te(gn,n,{baseOptions:{modelAssetBuffer:t}})},gn.createFromOptions=function(n,t){return te(gn,n,t)},gn.HAND_CONNECTIONS=Hf;var u2=ui([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function f0(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function p0(n){try{if(!n.D)return n.h;n.D(n.h)}finally{Bl(n)}}function Lc(n,t){n=Ya(n),t.push(kl(n))}var ve=class extends Gn{constructor(n,t){super(new di(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ct(n=this.j=new z1,0,1,t=new Re),this.I=new Cf,Ct(this.j,0,2,this.I),this.W=new Ww,Ct(this.j,0,3,this.W),this.u=new Fl,Ct(this.j,0,4,this.u),this.O=new L1,Ct(this.j,0,5,this.O),this.A=new B1,Ct(this.j,0,6,this.A),this.M=new O1,Ct(this.j,0,7,this.M),Pt(this.u,2,.5),Pt(this.u,3,.3),Pt(this.O,2,.5),Pt(this.A,2,.5),Pt(this.A,3,.3),Pt(this.M,2,.5),Pt(this.I,2,.5)}get baseOptions(){return ne(this.j,Re,1)}set baseOptions(n){Ct(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Pt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Pt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Pt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Pt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Pt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Pt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Pt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,f0(this),fi(this,n,i),p0(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,f0(this),Li(this,n,s,t),p0(this)}m(){var n=new Hn;Ae(n,"input_frames_image"),se(n,"pose_landmarks"),se(n,"pose_world_landmarks"),se(n,"face_landmarks"),se(n,"left_hand_landmarks"),se(n,"left_hand_world_landmarks"),se(n,"right_hand_landmarks"),se(n,"right_hand_world_landmarks");const t=new Vn,e=new Bm;zn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))le(s,2,Ml(r,0,ka));else{if(!(typeof r=="string"||r instanceof Ei||jd(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");gs(s,2,Kd(r,!1),tr())}})(e,this.j.g());const i=new An;zn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),uf(i,8,Bm,e),Se(i,"IMAGE:input_frames_image"),$t(i,"POSE_LANDMARKS:pose_landmarks"),$t(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),$t(i,"FACE_LANDMARKS:face_landmarks"),$t(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),$t(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),$t(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),$t(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ei(n,i),Nl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Lc(s,this.h.poseLandmarks),ft(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{ft(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Wr(s),o.push(Pa(s)),ft(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{ft(this,s)})),this.outputPoseSegmentationMasks&&($t(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Bo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[zo(this,s,!0,!this.D)],ft(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],ft(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Lc(s,this.h.faceLandmarks),ft(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{ft(this,s)})),this.outputFaceBlendshapes&&(se(n,"extra_blendshapes"),$t(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ul(s),o.push(Uf(s.g()??[]))),ft(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{ft(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Lc(s,this.h.leftHandLandmarks),ft(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{ft(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Wr(s),o.push(Pa(s)),ft(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{ft(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Lc(s,this.h.rightHandLandmarks),ft(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{ft(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Wr(s),o.push(Pa(s)),ft(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{ft(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ve.prototype.detectForVideo=ve.prototype.G,ve.prototype.detect=ve.prototype.F,ve.prototype.setOptions=ve.prototype.o,ve.createFromModelPath=function(n,t){return te(ve,n,{baseOptions:{modelAssetPath:t}})},ve.createFromModelBuffer=function(n,t){return te(ve,n,{baseOptions:{modelAssetBuffer:t}})},ve.createFromOptions=function(n,t){return te(ve,n,t)},ve.HAND_CONNECTIONS=Hf,ve.POSE_CONNECTIONS=u2,ve.FACE_LANDMARKS_LIPS=Nf,ve.FACE_LANDMARKS_LEFT_EYE=Bf,ve.FACE_LANDMARKS_LEFT_EYEBROW=Of,ve.FACE_LANDMARKS_LEFT_IRIS=a2,ve.FACE_LANDMARKS_RIGHT_EYE=zf,ve.FACE_LANDMARKS_RIGHT_EYEBROW=Gf,ve.FACE_LANDMARKS_RIGHT_IRIS=c2,ve.FACE_LANDMARKS_FACE_OVAL=Vf,ve.FACE_LANDMARKS_CONTOURS=l2,ve.FACE_LANDMARKS_TESSELATION=h2;var jn=class extends Gn{constructor(n,t){super(new di(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ct(n=this.h=new G1,0,1,t=new Re)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return Ct(this.h,0,2,cd(n,ne(this.h,Af,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},fi(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Li(this,n,e,t),this.j}m(){var n=new Hn;Ae(n,"input_image"),Ae(n,"norm_rect"),se(n,"classifications");const t=new Vn;Ci(t,Xw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Se(e,"IMAGE:input_image"),Se(e,"NORM_RECT:norm_rect"),$t(e,"CLASSIFICATIONS:classifications"),e.o(t),ei(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Zw(Dw(i)),ft(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};jn.prototype.classifyForVideo=jn.prototype.ta,jn.prototype.classify=jn.prototype.sa,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(n,t){return te(jn,n,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(n,t){return te(jn,n,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(n,t){return te(jn,n,t)};var Dn=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!0),this.h=new V1,this.embeddings={embeddings:[]},Ct(n=this.h,0,1,t=new Re)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){var t=this.h,e=ne(this.h,$m,2);return e=e?e.clone():new $m,n.l2Normalize!==void 0?le(e,1,Fa(n.l2Normalize)):"l2Normalize"in n&&le(e,1),n.quantize!==void 0?le(e,2,Fa(n.quantize)):"quantize"in n&&le(e,2),Ct(t,0,2,e),this.l(n)}za(n,t){return fi(this,n,t),this.embeddings}Aa(n,t,e){return Li(this,n,e,t),this.embeddings}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect"),se(n,"embeddings_out");const t=new Vn;Ci(t,qw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),$t(e,"EMBEDDINGS:embeddings_out"),e.o(t),ei(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=kw(i),this.embeddings=(function(r){return{embeddings:ts(r,Fw,1).map((o=>{var l,h;const a={headIndex:Qn(o,3)??0??-1,headName:tn(Ee(o,4))??""??""};var c=o.v;return O_(c,0|c[Mt],qm,Mh(o,1))!==void 0?(o=Vs(o=ne(o,qm,Mh(o,1),void 0),1,bi,Gs()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=((h=(l=ne(o,Uw,Mh(o,2),void 0))==null?void 0:l.na())==null?void 0:h.h())??c),a})),timestampMs:Y1(Ee(r,2,void 0,void 0,il)??U_)}})(i),ft(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Dn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Qm(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Qm(Jm(n.quantizedEmbedding),Jm(t.quantizedEmbedding))}return n},Dn.prototype.embedForVideo=Dn.prototype.Aa,Dn.prototype.embed=Dn.prototype.za,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(n,t){return te(Dn,n,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(n,t){return te(Dn,n,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(n,t){return te(Dn,n,t)};var dd=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function sT(n){var e,i;const t=(function(s){return ts(s,An,1)})(n.ca()).filter((s=>(tn(Ee(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=ne(t[0],Vn,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=tn(Ee(s,1))??""}))}function m0(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function g0(n){try{const t=new dd(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Bl(n)}}dd.prototype.close=dd.prototype.close;var bn=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Df,this.A=new H1,Ct(this.h,0,3,this.A),Ct(n=this.h,0,1,t=new Re)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,qa(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){sT(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,m0(this),fi(this,n,i),g0(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,m0(this),Li(this,n,s,t),g0(this)}Da(){return this.u}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect");const t=new Vn;Ci(t,X1,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),e.o(t),ei(n,e),Nl(this,n),this.outputConfidenceMasks&&(se(n,"confidence_masks"),$t(e,"CONFIDENCE_MASKS:confidence_masks"),Bo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>zo(this,r,!0,!this.j))),ft(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ft(this,i)}))),this.outputCategoryMask&&(se(n,"category_mask"),$t(e,"CATEGORY_MASK:category_mask"),Bo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=zo(this,i,!1,!this.j),ft(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ft(this,i)}))),se(n,"quality_scores"),$t(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ft(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};bn.prototype.getLabels=bn.prototype.Da,bn.prototype.segmentForVideo=bn.prototype.La,bn.prototype.segment=bn.prototype.segment,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(n,t){return te(bn,n,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(n,t){return te(bn,n,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(n,t){return te(bn,n,t)};var fd=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};fd.prototype.close=fd.prototype.close;var gi=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Df,this.u=new H1,Ct(this.h,0,3,this.u),Ct(n=this.h,0,1,t=new Re)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new q1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Th;gs(r,3,Fa(!0),!1),gs(r,1,xa(t.keypoint.x),0),gs(r,2,xa(t.keypoint.y),0),Ta(i,1,ad,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new jw;for(r of t.scribble)gs(t=new Th,3,Fa(!0),!1),gs(t,1,xa(r.x),0),gs(t,2,xa(r.y),0),uf(a,1,Th,t);Ta(i,2,ad,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),fi(this,n,s);t:{try{const a=new fd(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Bl(this)}o=void 0}return o}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"roi_in"),Ae(n,"norm_rect_in");const t=new Vn;Ci(t,X1,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Se(e,"IMAGE:image_in"),Se(e,"ROI:roi_in"),Se(e,"NORM_RECT:norm_rect_in"),e.o(t),ei(n,e),Nl(this,n),this.outputConfidenceMasks&&(se(n,"confidence_masks"),$t(e,"CONFIDENCE_MASKS:confidence_masks"),Bo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>zo(this,r,!0,!this.j))),ft(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ft(this,i)}))),this.outputCategoryMask&&(se(n,"category_mask"),$t(e,"CATEGORY_MASK:category_mask"),Bo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=zo(this,i,!1,!this.j),ft(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ft(this,i)}))),se(n,"quality_scores"),$t(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ft(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gi.prototype.segment=gi.prototype.segment,gi.prototype.setOptions=gi.prototype.o,gi.createFromModelPath=function(n,t){return te(gi,n,{baseOptions:{modelAssetPath:t}})},gi.createFromModelBuffer=function(n,t){return te(gi,n,{baseOptions:{modelAssetBuffer:t}})},gi.createFromOptions=function(n,t){return te(gi,n,t)};var Yn=class extends Gn{constructor(n,t){super(new di(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ct(n=this.h=new $1,0,1,t=new Re)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,qa(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),n.maxResults!==void 0?es(this.h,3,n.maxResults):"maxResults"in n&&le(this.h,3),n.scoreThreshold!==void 0?Pt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&le(this.h,4),n.categoryAllowlist!==void 0?rl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&le(this.h,5),n.categoryDenylist!==void 0?rl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&le(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},fi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Li(this,n,e,t),this.j}m(){var n=new Hn;Ae(n,"input_frame_gpu"),Ae(n,"norm_rect"),se(n,"detections");const t=new Vn;Ci(t,Yw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Se(e,"IMAGE:input_frame_gpu"),Se(e,"NORM_RECT:norm_rect"),$t(e,"DETECTIONS:detections"),e.o(t),ei(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=E1(r),this.j.detections.push(K1(i));ft(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ft(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Yn.prototype.detectForVideo=Yn.prototype.G,Yn.prototype.detect=Yn.prototype.F,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=async function(n,t){return te(Yn,n,{baseOptions:{modelAssetPath:t}})},Yn.createFromModelBuffer=function(n,t){return te(Yn,n,{baseOptions:{modelAssetBuffer:t}})},Yn.createFromOptions=function(n,t){return te(Yn,n,t)};var pd=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function _0(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function v0(n){try{const t=new pd(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{Bl(n)}}pd.prototype.close=pd.prototype.close;var Un=class extends Gn{constructor(n,t){super(new di(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ct(n=this.h=new j1,0,1,t=new Re),this.A=new O1,Ct(this.h,0,3,this.A),this.j=new B1,Ct(this.h,0,2,this.j),es(this.j,4,1),Pt(this.j,2,.5),Pt(this.A,2,.5),Pt(this.h,4,.5)}get baseOptions(){return ne(this.h,Re,1)}set baseOptions(n){Ct(this.h,0,1,n)}o(n){return"numPoses"in n&&es(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Pt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Pt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Pt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,_0(this),fi(this,n,i),v0(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,_0(this),Li(this,n,s,t),v0(this)}m(){var n=new Hn;Ae(n,"image_in"),Ae(n,"norm_rect"),se(n,"normalized_landmarks"),se(n,"world_landmarks"),se(n,"segmentation_masks");const t=new Vn;Ci(t,Kw,this.h);const e=new An;zn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Se(e,"IMAGE:image_in"),Se(e,"NORM_RECT:norm_rect"),$t(e,"NORM_LANDMARKS:normalized_landmarks"),$t(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),ei(n,e),Nl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Ya(r),this.landmarks.push(kl(i));ft(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],ft(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Wr(r),this.worldLandmarks.push(Pa(i));ft(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],ft(this,i)})),this.outputSegmentationMasks&&($t(e,"SEGMENTATION_MASK:segmentation_masks"),Bo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>zo(this,r,!0,!this.u))),ft(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],ft(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Un.prototype.detectForVideo=Un.prototype.G,Un.prototype.detect=Un.prototype.F,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=function(n,t){return te(Un,n,{baseOptions:{modelAssetPath:t}})},Un.createFromModelBuffer=function(n,t){return te(Un,n,{baseOptions:{modelAssetBuffer:t}})},Un.createFromOptions=function(n,t){return te(Un,n,t)},Un.POSE_CONNECTIONS=u2;const rT="galaxy-tree-mediapipe-",d2="galaxy-tree-mediapipe-v0.10.35",Ic="./mediapipe/wasm",y0="./mediapipe/hand_landmarker.task",x0=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],oT=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],Ph={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Ch={loader:5e4,wasm:1e6,model:1e6};async function aT(n){if(!(!(n!=null&&n.keys)||!(n!=null&&n.delete)))try{const t=await n.keys();await Promise.all(t.filter(e=>e.startsWith(rT)&&e!==d2).map(e=>n.delete(e)))}catch{}}async function cT(n,t){if(!(n!=null&&n.open))return null;t.cleaned||(t.cleaned=!0,await aT(n));try{return await n.open(d2)}catch{return null}}async function lT(n,{expectedBytes:t=0,onChunk:e,onActivity:i}={}){var u,d,f;const s=Number((d=(u=n==null?void 0:n.headers)==null?void 0:u.get)==null?void 0:d.call(u,"content-length"))||0,r=Math.max(s,t||0);if(!((f=n==null?void 0:n.body)!=null&&f.getReader)){const g=new Uint8Array(await n.arrayBuffer());i==null||i();const _=Math.max(r,g.byteLength);return e==null||e(g.byteLength,_),g}const o=n.body.getReader(),a=[];let c=0;for(;;){const{done:g,value:_}=await o.read();if(g)break;if(_!=null&&_.byteLength){i==null||i(),a.push(_),c+=_.byteLength;const m=Math.max(r,c);e==null||e(Math.min(c,m),m)}}const l=new Uint8Array(c);let h=0;for(const g of a)l.set(g,h),h+=g.byteLength;return l}async function hT(n,{fetchFn:t,timeoutMs:e=2e4,maxTimeoutMs:i,expectedBytes:s=0,minBytes:r=1,onChunk:o}){var f,g,_,m,p,w;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const a=new AbortController,c=i??(e>=1e3?Math.max(e*6,12e4):Math.max(e*4,200));let l=0;const h=()=>a.abort(new Error("Request timeout")),u=()=>{clearTimeout(l),l=setTimeout(h,e)};u();const d=setTimeout(h,c);try{const y=await t(n,{signal:a.signal});u();const v=(((g=(f=y==null?void 0:y.headers)==null?void 0:f.get)==null?void 0:g.call(f,"content-type"))||"").toLowerCase();if(!(y!=null&&y.ok)||v.includes("text/html"))throw(w=(m=(_=y==null?void 0:y.body)==null?void 0:_.cancel)==null?void 0:(p=m.call(_)).catch)==null||w.call(p,()=>{}),new Error(`无效资源响应 (${(y==null?void 0:y.status)||0}): ${n}`);const C=await lT(y,{expectedBytes:s,onChunk:o,onActivity:u});if(C.byteLength<r)throw new Error(`模型文件大小异常 (${C.byteLength})`);return C}catch(y){throw a.signal.aborted?a.signal.reason instanceof Error?a.signal.reason:new Error("Request timeout"):y}finally{clearTimeout(l),clearTimeout(d)}}function uT({fetchFn:n=(s=>(s=globalThis.fetch)==null?void 0:s.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:e=2e4,maxTimeoutMs:i}={}){const r=new Map,o=new Map,a={cleaned:!1};async function c({cacheKey:h,url:u,urls:d,expectedBytes:f=0,minBytes:g=1,contentType:_="application/octet-stream",onProgress:m}){if(r.has(h)){const y=r.get(h);return m==null||m(y.byteLength,y.byteLength),y}if(o.has(h)){const y=o.get(h);return m&&(y.listeners.add(m),y.loaded>0&&m(y.loaded,y.total)),y.promise}const p={loaded:0,total:f||g,listeners:new Set(m?[m]:[]),promise:null},w=(y,v)=>{p.loaded=y,p.total=v;for(const C of p.listeners)C(y,v)};p.promise=(async()=>{const y=`./mediapipe-cache/${h}`,v=await cT(t,a);if(v)try{const T=await v.match(y);if(T){const M=new Uint8Array(await T.arrayBuffer());if(M.byteLength>=g)return r.set(h,M),w(M.byteLength,M.byteLength),M}}catch{}const C=Array.isArray(d)&&d.length?d:[u];let x=null,b=null;for(const T of C)try{x=await hT(T,{fetchFn:n,timeoutMs:e,maxTimeoutMs:i,expectedBytes:f,minBytes:g,onChunk:w});break}catch(M){b=M}if(!x)throw b;if(r.set(h,x),v&&typeof Response<"u")try{await v.put(y,new Response(x,{headers:{"Content-Type":_,"Content-Length":String(x.byteLength)}}))}catch{}return w(x.byteLength,x.byteLength),x})(),o.set(h,p);try{return await p.promise}finally{o.delete(h),p.listeners.clear()}}async function l({loaderFile:h="vision_wasm_internal.js",wasmFile:u="vision_wasm_internal.wasm",onProgress:d}={}){const f=[{loaded:0,total:Ph[h]||322044},{loaded:0,total:Ph[u]||11153617},{loaded:0,total:Ph["hand_landmarker.task"]}];let g=0,_=-1;const m=()=>{if(!d)return;const x=f.reduce((M,S)=>M+S.loaded,0),b=Math.max(1,f.reduce((M,S)=>M+S.total,0));let T=Math.floor(x/b*100);T=g<f.length?Math.min(99,Math.max(0,T)):100,T>_&&(_=T,d(T))},p=(x,b)=>b.then(T=>(f[x].loaded=T.byteLength,f[x].total=T.byteLength,g++,m(),T)),w=x=>(b,T)=>{f[x].loaded=b,f[x].total=Math.max(f[x].total,T),m()},[y,v,C]=await Promise.all([p(0,c({cacheKey:h,url:`${Ic}/${h}`,urls:[`${Ic}/${h}`,...x0.map(x=>`${x}/${h}`)],expectedBytes:f[0].total,minBytes:Ch.loader,contentType:"application/javascript",onProgress:w(0)})),p(1,c({cacheKey:u,url:`${Ic}/${u}`,urls:[`${Ic}/${u}`,...x0.map(x=>`${x}/${u}`)],expectedBytes:f[1].total,minBytes:Ch.wasm,contentType:"application/wasm",onProgress:w(1)})),p(2,c({cacheKey:"hand_landmarker.task",url:y0,urls:[y0,...oT],expectedBytes:f[2].total,minBytes:Ch.model,contentType:"application/octet-stream",onProgress:w(2)}))]);return{loaderBytes:y,wasmBytes:v,modelBytes:C}}return{loadAsset:c,loadBundle:l}}const S0=uT(),Dc=[3,2,1],dT=140,fT=2200,pT=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class mT{constructor(t={}){var e;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((e=this.previewCanvas)==null?void 0:e.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(e=>{this.onStateChange({active:!1,loading:!0,progress:e,message:e>=100?"初始化手势引擎…":`加载模型 ${e}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(e){this.stop(),this.loading=!1;const i=this._friendlyError(e);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await Dr.forVisionTasks(""),e=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:e,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await S0.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:e,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await S0.loadBundle({loaderFile:e,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),c=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),l={wasmLoaderPath:a,wasmBinaryPath:c},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await gn.createFromOptions(l,h("GPU"))}catch{return await gn.createFromOptions(l,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(c)}}_friendlyError(t){const e=(t==null?void 0:t.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":e==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":e==="AbortError"||/timeout/i.test((t==null?void 0:t.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":e==="TypeError"||/failed to fetch|networkerror/i.test((t==null?void 0:t.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,e){t===this.lastLabelText&&e===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=e,this.onGestureLabel(t,e))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),e=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,c=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(c,a*2.2));const l=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(l,t),this.previewVisible&&this._drawSkeleton(l)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||e)&&this.onFrame(this.handState,i)}_processLandmarks(t,e){var T,M;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),c=[8,12,16,20];let l=0,h=0;for(const[S,P]of c.entries()){const L=Math.hypot(t[P].x-o.x,t[P].y-o.y);l+=L;const I=t[P-2],B=Math.hypot(I.x-o.x,I.y-o.y);L-B>a*.2&&(h|=1<<S)}const u=l/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,g=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,e),_=(t[4].x+t[8].x)*.5,m=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-_-.1)/.8)),w=Math.max(0,Math.min(1,(m-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=w),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const y=(T=this.video)!=null&&T.videoWidth&&((M=this.video)!=null&&M.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,v=Math.hypot((t[9].x-o.x)*y,t[9].y-o.y),C=Math.hypot((t[5].x-t[17].x)*y,t[5].y-t[17].y),x=Math.max(v,C*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=x:Math.abs(x-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(x-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let b="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const S=!this.isPinching;this.isPinching=!0;const P=this.handState.ndcX,L=this.handState.ndcY;this.hasPhotos()?(b="捏合 · 聚焦照片",S&&this.onPinchGrab(P,L)):(b="捏合 · 撒落星光",e-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=e,this.onPinchSpark(P,L))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?e-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=e:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:g||f===3?(b=g||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(b="张掌 · 星云散开",this._debounceMode("SCATTER",e)):u<1.18?(b="握拳 · 聚合成树",this._debounceMode("TREE",e)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(b,!0)}_trackFireworksGesture(t,e){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(e>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=e;else if(t!==i.pose&&e-i.since>=dT&&(i.pose=t,t===Dc[i.step]?i.step++:i.step=t===Dc[0]?1:0,i.deadline=e+fT,i.step===Dc.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${Dc[i.step]}`:""}_debounceMode(t,e){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=e;return}e-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=e+900)}_drawSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}i.clearRect(0,0,e.width,e.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of pT){const o=(1-t[s].x)*e.width,a=t[s].y*e.height,c=(1-t[r].x)*e.width,l=t[r].y*e.height;i.moveTo(o,a),i.lineTo(c,l)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*e.width,o=t[s].y*e.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,e;this.stop(),(e=(t=this.handLandmarker)==null?void 0:t.close)==null||e.call(t),this.handLandmarker=null}}const gT="GalaxyTreePhotosDB",_i="photos",_T=1;function Wf(n,{maxSide:t=1024,quality:e=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const c=Math.min(1,t/Math.max(a.width,a.height,1));let l=Math.max(1,Math.round(a.width*c)),h=Math.max(1,Math.round(a.height*c));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=l,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,l,h),d.drawImage(a,0,0,l,h);const f=u.toDataURL("image/jpeg",e),g=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-g;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:l,height:h});return}if(Math.max(l,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}l=Math.max(1,Math.floor(l*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(n)})}class vT{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,e)=>{const i=indexedDB.open(gT,_T);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(_i)||r.createObjectStore(_i,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(_i,"readonly").objectStore(_i).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(_i,"readwrite");i.objectStore(_i).put(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async remove(t){if(this.memory=this.memory.filter(e=>e.id!==t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(_i,"readwrite");i.objectStore(_i).delete(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const e=this.db.transaction(_i,"readwrite");e.objectStore(_i).clear(),e.oncomplete=()=>t(),e.onerror=()=>t()}catch{t()}})}}const yT="https://zpqbbawremufcxxszgde.supabase.co",xT="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",En=25,f2="galaxy_tree_share_identity",Xf=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,p2=/^[a-f0-9]{64}$/,qf=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),ST=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],vi=(n,t)=>t>>>n|t<<32-n;function m2(n){var e;const t=new Uint8Array(n);if(typeof((e=globalThis.crypto)==null?void 0:e.getRandomValues)=="function")return globalThis.crypto.getRandomValues(t);for(let i=0;i<n;i++)t[i]=Math.floor(Math.random()*256);return t}const M0=()=>qf(m2(32));function b0(){var e;if(typeof((e=globalThis.crypto)==null?void 0:e.randomUUID)=="function")return globalThis.crypto.randomUUID();const n=m2(16);n[6]=n[6]&15|64,n[8]=n[8]&63|128;const t=qf(n);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function MT(n){const t=n.length,e=Math.ceil((t+9)/64)*64,i=new Uint8Array(e);i.set(n),i[t]=128;const s=new DataView(i.buffer),r=t*8;s.setUint32(e-8,Math.floor(r/4294967296),!1),s.setUint32(e-4,r>>>0,!1);let o=1779033703,a=3144134277,c=1013904242,l=2773480762,h=1359893119,u=2600822924,d=528734635,f=1541459225;const g=new Uint32Array(64);for(let _=0;_<e;_+=64){for(let T=0;T<16;T++)g[T]=s.getUint32(_+T*4,!1);for(let T=16;T<64;T++){const M=vi(7,g[T-15])^vi(18,g[T-15])^g[T-15]>>>3,S=vi(17,g[T-2])^vi(19,g[T-2])^g[T-2]>>>10;g[T]=g[T-16]+M+g[T-7]+S>>>0}let m=o,p=a,w=c,y=l,v=h,C=u,x=d,b=f;for(let T=0;T<64;T++){const M=vi(6,v)^vi(11,v)^vi(25,v),S=v&C^~v&x,P=b+M+S+ST[T]+g[T]>>>0,L=vi(2,m)^vi(13,m)^vi(22,m),I=m&p^m&w^p&w,B=L+I>>>0;b=x,x=C,C=v,v=y+P>>>0,y=w,w=p,p=m,m=P+B>>>0}o=o+m>>>0,a=a+p>>>0,c=c+w>>>0,l=l+y>>>0,h=h+v>>>0,u=u+C>>>0,d=d+x>>>0,f=f+b>>>0}return[o,a,c,l,h,u,d,f].map(_=>_.toString(16).padStart(8,"0")).join("")}const E0=async n=>{var t,e;return typeof((e=(t=globalThis.crypto)==null?void 0:t.subtle)==null?void 0:e.digest)=="function"?qf(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",n))):MT(n)};function g2(n,t){try{return JSON.parse(n.getItem(t))}catch{return null}}function w0(n,t,e){try{n.setItem(t,JSON.stringify(e))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function _2(n=localStorage){const t=g2(n,f2);return Xf.test(t==null?void 0:t.browserId)&&p2.test(t==null?void 0:t.browserKey)?t:null}async function hl(n){const t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(yT+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:xT},body:JSON.stringify({protocolVersion:1,...n}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(e)}}function $f(n,t=location.href){const e=new URL(t);return e.search="",e.hash="",n&&e.searchParams.set("s",n),e.href}async function bT(n,{request:t=hl}={}){if(!Xf.test(n))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:e}=await t({action:"read",shareId:n});if(!Array.isArray(e==null?void 0:e.photos)||e.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return e}async function ET(n){const t=await(await fetch(n)).blob(),{dataUrl:e}=await Wf(t,{maxSide:900,quality:.7,maxBytes:300*1024});return e}async function wT({greeting:n,blessing:t,themeId:e,photos:i=[]},{storage:s=localStorage,compress:r=ET,request:o=hl,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>En)throw new Error(`最多选择 ${En} 张照片`);const c={greeting:n,blessing:t,themeId:e,photos:[],files:[]},l=new Map;for(const[_,m]of i.entries()){a("正在整理照片 "+(_+1)+" / "+i.length+"…");const p=await r(m),w=Uint8Array.from(atob(p.split(",")[1]),C=>C.charCodeAt(0)),y=await E0(w);let v=l.get(y);if(!v){const C={fileId:"photo-"+(l.size+1),bytes:w.length,sha256:y};v={file:C,dataUrl:p},l.set(y,v),c.files.push(C)}c.photos.push({fileId:v.file.fileId})}let h=_2(s);h||(h={browserId:b0(),browserKey:M0()},w0(s,f2,h));const u=await E0(new TextEncoder().encode(JSON.stringify(c))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=g2(s,d);(!Xf.test(f==null?void 0:f.shareId)||!p2.test(f==null?void 0:f.managementKey))&&(f={shareId:b0(),managementKey:M0()},w0(s,d,f));const g={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:_}=await o({action:"begin",...g,manifest:c}),m=new Set(_);for(const{file:w,dataUrl:y}of l.values())m.has(w.fileId)||(a("正在上传照片 "+(m.size+1)+" / "+l.size+"…"),await o({action:"upload",...g,fileId:w.fileId,dataUrl:y}),m.add(w.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...g});return s.removeItem(d),p}catch(_){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(_.message)&&s.removeItem(d),_}}function TT(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Ar={},Rh,T0;function AT(){return T0||(T0=1,Rh=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Rh}var Lh={},ds={},A0;function or(){if(A0)return ds;A0=1;let n;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return ds.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},ds.getSymbolTotalCodewords=function(i){return t[i]},ds.getBCHDigit=function(e){let i=0;for(;e!==0;)i++,e>>>=1;return i},ds.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');n=i},ds.isKanjiModeEnabled=function(){return typeof n<"u"},ds.toSJIS=function(i){return n(i)},ds}var Ih={},P0;function jf(){return P0||(P0=1,(function(n){n.L={bit:1},n.M={bit:0},n.Q={bit:3},n.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return n.L;case"m":case"medium":return n.M;case"q":case"quartile":return n.Q;case"h":case"high":return n.H;default:throw new Error("Unknown EC Level: "+e)}}n.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},n.from=function(i,s){if(n.isValid(i))return i;try{return t(i)}catch{return s}}})(Ih)),Ih}var Dh,C0;function PT(){if(C0)return Dh;C0=1;function n(){this.buffer=[],this.length=0}return n.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let i=0;i<e;i++)this.putBit((t>>>e-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},Dh=n,Dh}var Uh,R0;function CT(){if(R0)return Uh;R0=1;function n(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return n.prototype.set=function(t,e,i,s){const r=t*this.size+e;this.data[r]=i,s&&(this.reservedBit[r]=!0)},n.prototype.get=function(t,e){return this.data[t*this.size+e]},n.prototype.xor=function(t,e,i){this.data[t*this.size+e]^=i},n.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},Uh=n,Uh}var Fh={},L0;function RT(){return L0||(L0=1,(function(n){const t=or().getSymbolSize;n.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let c=1;c<s-1;c++)a[c]=a[c-1]-o;return a.push(6),a.reverse()},n.getPositions=function(i){const s=[],r=n.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let c=0;c<o;c++)a===0&&c===0||a===0&&c===o-1||a===o-1&&c===0||s.push([r[a],r[c]]);return s}})(Fh)),Fh}var kh={},I0;function LT(){if(I0)return kh;I0=1;const n=or().getSymbolSize,t=7;return kh.getPositions=function(i){const s=n(i);return[[0,0],[s-t,0],[0,s-t]]},kh}var Nh={},D0;function IT(){return D0||(D0=1,(function(n){n.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};n.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},n.from=function(s){return n.isValid(s)?parseInt(s,10):void 0},n.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,c=0,l=null,h=null;for(let u=0;u<r;u++){a=c=0,l=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===l?a++:(a>=5&&(o+=t.N1+(a-5)),l=f,a=1),f=s.get(d,u),f===h?c++:(c>=5&&(o+=t.N1+(c-5)),h=f,c=1)}a>=5&&(o+=t.N1+(a-5)),c>=5&&(o+=t.N1+(c-5))}return o},n.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let c=0;c<r-1;c++){const l=s.get(a,c)+s.get(a,c+1)+s.get(a+1,c)+s.get(a+1,c+1);(l===4||l===0)&&o++}return o*t.N2},n.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,c=0;for(let l=0;l<r;l++){a=c=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(l,h),h>=10&&(a===1488||a===93)&&o++,c=c<<1&2047|s.get(h,l),h>=10&&(c===1488||c===93)&&o++}return o*t.N3},n.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let c=0;c<o;c++)r+=s.data[c];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(i,s,r){switch(i){case n.Patterns.PATTERN000:return(s+r)%2===0;case n.Patterns.PATTERN001:return s%2===0;case n.Patterns.PATTERN010:return r%3===0;case n.Patterns.PATTERN011:return(s+r)%3===0;case n.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case n.Patterns.PATTERN101:return s*r%2+s*r%3===0;case n.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case n.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}n.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let c=0;c<o;c++)r.isReserved(c,a)||r.xor(c,a,e(s,c,a))},n.getBestMask=function(s,r){const o=Object.keys(n.Patterns).length;let a=0,c=1/0;for(let l=0;l<o;l++){r(l),n.applyMask(l,s);const h=n.getPenaltyN1(s)+n.getPenaltyN2(s)+n.getPenaltyN3(s)+n.getPenaltyN4(s);n.applyMask(l,s),h<c&&(c=h,a=l)}return a}})(Nh)),Nh}var Uc={},U0;function v2(){if(U0)return Uc;U0=1;const n=jf(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Uc.getBlocksCount=function(s,r){switch(r){case n.L:return t[(s-1)*4+0];case n.M:return t[(s-1)*4+1];case n.Q:return t[(s-1)*4+2];case n.H:return t[(s-1)*4+3];default:return}},Uc.getTotalCodewordsCount=function(s,r){switch(r){case n.L:return e[(s-1)*4+0];case n.M:return e[(s-1)*4+1];case n.Q:return e[(s-1)*4+2];case n.H:return e[(s-1)*4+3];default:return}},Uc}var Bh={},fa={},F0;function DT(){if(F0)return fa;F0=1;const n=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)n[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)n[s]=n[s-255]})(),fa.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},fa.exp=function(i){return n[i]},fa.mul=function(i,s){return i===0||s===0?0:n[t[i]+t[s]]},fa}var k0;function UT(){return k0||(k0=1,(function(n){const t=DT();n.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},n.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let c=0;c<s.length;c++)r[c]^=t.mul(s[c],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},n.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=n.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Bh)),Bh}var Oh,N0;function FT(){if(N0)return Oh;N0=1;const n=UT();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=n.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=n.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Oh=t,Oh}var zh={},Gh={},Vh={},B0;function y2(){return B0||(B0=1,Vh.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Vh}var yi={},O0;function x2(){if(O0)return yi;O0=1;const n="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;yi.KANJI=new RegExp(e,"g"),yi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),yi.BYTE=new RegExp(i,"g"),yi.NUMERIC=new RegExp(n,"g"),yi.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+n+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return yi.testKanji=function(c){return s.test(c)},yi.testNumeric=function(c){return r.test(c)},yi.testAlphanumeric=function(c){return o.test(c)},yi}var z0;function ar(){return z0||(z0=1,(function(n){const t=y2(),e=x2();n.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},n.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},n.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},n.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},n.MIXED={bit:-1},n.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},n.getBestModeForData=function(r){return e.testNumeric(r)?n.NUMERIC:e.testAlphanumeric(r)?n.ALPHANUMERIC:e.testKanji(r)?n.KANJI:n.BYTE},n.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},n.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return n.NUMERIC;case"alphanumeric":return n.ALPHANUMERIC;case"kanji":return n.KANJI;case"byte":return n.BYTE;default:throw new Error("Unknown mode: "+s)}}n.from=function(r,o){if(n.isValid(r))return r;try{return i(r)}catch{return o}}})(Gh)),Gh}var G0;function kT(){return G0||(G0=1,(function(n){const t=or(),e=v2(),i=jf(),s=ar(),r=y2(),o=7973,a=t.getBCHDigit(o);function c(d,f,g){for(let _=1;_<=40;_++)if(f<=n.getCapacity(_,g,d))return _}function l(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let g=0;return d.forEach(function(_){const m=l(_.mode,f);g+=m+_.getBitsLength()}),g}function u(d,f){for(let g=1;g<=40;g++)if(h(d,g)<=n.getCapacity(g,f,s.MIXED))return g}n.from=function(f,g){return r.isValid(f)?parseInt(f,10):g},n.getCapacity=function(f,g,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const m=t.getSymbolTotalCodewords(f),p=e.getTotalCodewordsCount(f,g),w=(m-p)*8;if(_===s.MIXED)return w;const y=w-l(_,f);switch(_){case s.NUMERIC:return Math.floor(y/10*3);case s.ALPHANUMERIC:return Math.floor(y/11*2);case s.KANJI:return Math.floor(y/13);case s.BYTE:default:return Math.floor(y/8)}},n.getBestVersionForData=function(f,g){let _;const m=i.from(g,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,m);if(f.length===0)return 1;_=f[0]}else _=f;return c(_.mode,_.getLength(),m)},n.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let g=f<<12;for(;t.getBCHDigit(g)-a>=0;)g^=o<<t.getBCHDigit(g)-a;return f<<12|g}})(zh)),zh}var Hh={},V0;function NT(){if(V0)return Hh;V0=1;const n=or(),t=1335,e=21522,i=n.getBCHDigit(t);return Hh.getEncodedBits=function(r,o){const a=r.bit<<3|o;let c=a<<10;for(;n.getBCHDigit(c)-i>=0;)c^=t<<n.getBCHDigit(c)-i;return(a<<10|c)^e},Hh}var Wh={},Xh,H0;function BT(){if(H0)return Xh;H0=1;const n=ar();function t(e){this.mode=n.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},Xh=t,Xh}var qh,W0;function OT(){if(W0)return qh;W0=1;const n=ar(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(i){this.mode=n.ALPHANUMERIC,this.data=i}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},qh=e,qh}var $h,X0;function zT(){if(X0)return $h;X0=1;const n=ar();function t(e){this.mode=n.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let i=0,s=this.data.length;i<s;i++)e.put(this.data[i],8)},$h=t,$h}var jh,q0;function GT(){if(q0)return jh;q0=1;const n=ar(),t=or();function e(i){this.mode=n.KANJI,this.data=i}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},jh=e,jh}var Yh={exports:{}},$0;function VT(){return $0||($0=1,(function(n){var t={single_source_shortest_paths:function(e,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var c,l,h,u,d,f,g,_,m;!a.empty();){c=a.pop(),l=c.value,u=c.cost,d=e[l]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],g=u+f,_=o[h],m=typeof o[h]>"u",(m||_>g)&&(o[h]=g,a.push(h,g),r[h]=l))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,i){for(var s=[],r=i;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,i,s){var r=t.single_source_shortest_paths(e,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var i=t.PriorityQueue,s={},r;e=e||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=e.sorter||i.default_sorter,s},default_sorter:function(e,i){return e.cost-i.cost},push:function(e,i){var s={value:e,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};n.exports=t})(Yh)),Yh.exports}var j0;function HT(){return j0||(j0=1,(function(n){const t=ar(),e=BT(),i=OT(),s=zT(),r=GT(),o=x2(),a=or(),c=VT();function l(p){return unescape(encodeURIComponent(p)).length}function h(p,w,y){const v=[];let C;for(;(C=p.exec(y))!==null;)v.push({data:C[0],index:C.index,mode:w,length:C[0].length});return v}function u(p){const w=h(o.NUMERIC,t.NUMERIC,p),y=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,C;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),C=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),C=[]),w.concat(y,v,C).sort(function(b,T){return b.index-T.index}).map(function(b){return{data:b.data,mode:b.mode,length:b.length}})}function d(p,w){switch(w){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(w,y){const v=w.length-1>=0?w[w.length-1]:null;return v&&v.mode===y.mode?(w[w.length-1].data+=y.data,w):(w.push(y),w)},[])}function g(p){const w=[];for(let y=0;y<p.length;y++){const v=p[y];switch(v.mode){case t.NUMERIC:w.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:w.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:w.push([v,{data:v.data,mode:t.BYTE,length:l(v.data)}]);break;case t.BYTE:w.push([{data:v.data,mode:t.BYTE,length:l(v.data)}])}}return w}function _(p,w){const y={},v={start:{}};let C=["start"];for(let x=0;x<p.length;x++){const b=p[x],T=[];for(let M=0;M<b.length;M++){const S=b[M],P=""+x+M;T.push(P),y[P]={node:S,lastCount:0},v[P]={};for(let L=0;L<C.length;L++){const I=C[L];y[I]&&y[I].node.mode===S.mode?(v[I][P]=d(y[I].lastCount+S.length,S.mode)-d(y[I].lastCount,S.mode),y[I].lastCount+=S.length):(y[I]&&(y[I].lastCount=S.length),v[I][P]=d(S.length,S.mode)+4+t.getCharCountIndicator(S.mode,w))}}C=T}for(let x=0;x<C.length;x++)v[C[x]].end=0;return{map:v,table:y}}function m(p,w){let y;const v=t.getBestModeForData(p);if(y=t.from(w,v),y!==t.BYTE&&y.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(y)+`.
 Suggested mode is: `+t.toString(v));switch(y===t.KANJI&&!a.isKanjiModeEnabled()&&(y=t.BYTE),y){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}n.fromArray=function(w){return w.reduce(function(y,v){return typeof v=="string"?y.push(m(v,null)):v.data&&y.push(m(v.data,v.mode)),y},[])},n.fromString=function(w,y){const v=u(w,a.isKanjiModeEnabled()),C=g(v),x=_(C,y),b=c.find_path(x.map,"start","end"),T=[];for(let M=1;M<b.length-1;M++)T.push(x.table[b[M]].node);return n.fromArray(f(T))},n.rawSplit=function(w){return n.fromArray(u(w,a.isKanjiModeEnabled()))}})(Wh)),Wh}var Y0;function WT(){if(Y0)return Lh;Y0=1;const n=or(),t=jf(),e=PT(),i=CT(),s=RT(),r=LT(),o=IT(),a=v2(),c=FT(),l=kT(),h=NT(),u=ar(),d=HT();function f(x,b){const T=x.size,M=r.getPositions(b);for(let S=0;S<M.length;S++){const P=M[S][0],L=M[S][1];for(let I=-1;I<=7;I++)if(!(P+I<=-1||T<=P+I))for(let B=-1;B<=7;B++)L+B<=-1||T<=L+B||(I>=0&&I<=6&&(B===0||B===6)||B>=0&&B<=6&&(I===0||I===6)||I>=2&&I<=4&&B>=2&&B<=4?x.set(P+I,L+B,!0,!0):x.set(P+I,L+B,!1,!0))}}function g(x){const b=x.size;for(let T=8;T<b-8;T++){const M=T%2===0;x.set(T,6,M,!0),x.set(6,T,M,!0)}}function _(x,b){const T=s.getPositions(b);for(let M=0;M<T.length;M++){const S=T[M][0],P=T[M][1];for(let L=-2;L<=2;L++)for(let I=-2;I<=2;I++)L===-2||L===2||I===-2||I===2||L===0&&I===0?x.set(S+L,P+I,!0,!0):x.set(S+L,P+I,!1,!0)}}function m(x,b){const T=x.size,M=l.getEncodedBits(b);let S,P,L;for(let I=0;I<18;I++)S=Math.floor(I/3),P=I%3+T-8-3,L=(M>>I&1)===1,x.set(S,P,L,!0),x.set(P,S,L,!0)}function p(x,b,T){const M=x.size,S=h.getEncodedBits(b,T);let P,L;for(P=0;P<15;P++)L=(S>>P&1)===1,P<6?x.set(P,8,L,!0):P<8?x.set(P+1,8,L,!0):x.set(M-15+P,8,L,!0),P<8?x.set(8,M-P-1,L,!0):P<9?x.set(8,15-P-1+1,L,!0):x.set(8,15-P-1,L,!0);x.set(M-8,8,1,!0)}function w(x,b){const T=x.size;let M=-1,S=T-1,P=7,L=0;for(let I=T-1;I>0;I-=2)for(I===6&&I--;;){for(let B=0;B<2;B++)if(!x.isReserved(S,I-B)){let q=!1;L<b.length&&(q=(b[L]>>>P&1)===1),x.set(S,I-B,q),P--,P===-1&&(L++,P=7)}if(S+=M,S<0||T<=S){S-=M,M=-M;break}}}function y(x,b,T){const M=new e;T.forEach(function(B){M.put(B.mode.bit,4),M.put(B.getLength(),u.getCharCountIndicator(B.mode,x)),B.write(M)});const S=n.getSymbolTotalCodewords(x),P=a.getTotalCodewordsCount(x,b),L=(S-P)*8;for(M.getLengthInBits()+4<=L&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const I=(L-M.getLengthInBits())/8;for(let B=0;B<I;B++)M.put(B%2?17:236,8);return v(M,x,b)}function v(x,b,T){const M=n.getSymbolTotalCodewords(b),S=a.getTotalCodewordsCount(b,T),P=M-S,L=a.getBlocksCount(b,T),I=M%L,B=L-I,q=Math.floor(M/L),W=Math.floor(P/L),J=W+1,H=q-W,rt=new c(H);let ut=0;const vt=new Array(L),zt=new Array(L);let ie=0;const j=new Uint8Array(x.buffer);for(let Lt=0;Lt<L;Lt++){const kt=Lt<B?W:J;vt[Lt]=j.slice(ut,ut+kt),zt[Lt]=rt.encode(vt[Lt]),ut+=kt,ie=Math.max(ie,kt)}const tt=new Uint8Array(M);let _t=0,it,Et;for(it=0;it<ie;it++)for(Et=0;Et<L;Et++)it<vt[Et].length&&(tt[_t++]=vt[Et][it]);for(it=0;it<H;it++)for(Et=0;Et<L;Et++)tt[_t++]=zt[Et][it];return tt}function C(x,b,T,M){let S;if(Array.isArray(x))S=d.fromArray(x);else if(typeof x=="string"){let q=b;if(!q){const W=d.rawSplit(x);q=l.getBestVersionForData(W,T)}S=d.fromString(x,q||40)}else throw new Error("Invalid data");const P=l.getBestVersionForData(S,T);if(!P)throw new Error("The amount of data is too big to be stored in a QR Code");if(!b)b=P;else if(b<P)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+P+`.
`);const L=y(b,T,S),I=n.getSymbolSize(b),B=new i(I);return f(B,b),g(B),_(B,b),p(B,T,0),b>=7&&m(B,b),w(B,L),isNaN(M)&&(M=o.getBestMask(B,p.bind(null,B,T))),o.applyMask(M,B),p(B,T,M),{modules:B,version:b,errorCorrectionLevel:T,maskPattern:M,segments:S}}return Lh.create=function(b,T){if(typeof b>"u"||b==="")throw new Error("No input text");let M=t.M,S,P;return typeof T<"u"&&(M=t.from(T.errorCorrectionLevel,t.M),S=l.from(T.version),P=o.from(T.maskPattern),T.toSJISFunc&&n.setToSJISFunction(T.toSJISFunc)),C(b,S,M,P)},Lh}var Kh={},Zh={},K0;function S2(){return K0||(K0=1,(function(n){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let i=e.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+e);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}n.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},n.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},n.getImageWidth=function(i,s){const r=n.getScale(i,s);return Math.floor((i+s.margin*2)*r)},n.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,c=n.getScale(o,r),l=Math.floor((o+r.margin*2)*c),h=r.margin*c,u=[r.color.light,r.color.dark];for(let d=0;d<l;d++)for(let f=0;f<l;f++){let g=(d*l+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<l-h&&f<l-h){const m=Math.floor((d-h)/c),p=Math.floor((f-h)/c);_=u[a[m*o+p]?1:0]}i[g++]=_.r,i[g++]=_.g,i[g++]=_.b,i[g]=_.a}}})(Zh)),Zh}var Z0;function XT(){return Z0||(Z0=1,(function(n){const t=S2();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}n.render=function(r,o,a){let c=a,l=o;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),o||(l=i()),c=t.getOptions(c);const h=t.getImageWidth(r.modules.size,c),u=l.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,c),e(u,l,h),u.putImageData(d,0,0),l},n.renderToDataURL=function(r,o,a){let c=a;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),c||(c={});const l=n.render(r,o,c),h=c.type||"image/png",u=c.rendererOpts||{};return l.toDataURL(h,u.quality)}})(Kh)),Kh}var Jh={},J0;function qT(){if(J0)return Jh;J0=1;const n=S2();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",c=0,l=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!l&&(l=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=l?e("M",d+o,.5+f+o):e("m",c,0),c=0,l=!1),d+1<r&&s[u+1]||(a+=e("h",h),h=0)):c++}return a}return Jh.render=function(r,o,a){const c=n.getOptions(o),l=r.modules.size,h=r.modules.data,u=l+c.margin*2,d=c.color.light.a?"<path "+t(c.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(c.color.dark,"stroke")+' d="'+i(h,l,c.margin)+'"/>',g='viewBox="0 0 '+u+" "+u+'"',m='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+g+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,m),m},Jh}var Q0;function $T(){if(Q0)return Ar;Q0=1;const n=AT(),t=WT(),e=XT(),i=qT();function s(r,o,a,c,l){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!n())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(l=a,a=o,o=c=void 0):u===3&&(o.getContext&&typeof l>"u"?(l=c,c=void 0):(l=c,c=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=c=void 0):u===2&&!o.getContext&&(c=a,a=o,o=void 0),new Promise(function(f,g){try{const _=t.create(a,c);f(r(_,o,c))}catch(_){g(_)}})}try{const f=t.create(a,c);l(null,r(f,o,c))}catch(f){l(f)}}return Ar.create=t.create,Ar.toCanvas=s.bind(null,e.render),Ar.toDataURL=s.bind(null,e.renderToDataURL),Ar.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),Ar}var jT=$T();const YT=TT(jT);function pa(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function KT(n,t=1,e=1){const i=Math.min(255,Math.round(((n==null?void 0:n[0])??.03)*255*t)),s=Math.min(255,Math.round(((n==null?void 0:n[1])??.02)*255*t)),r=Math.min(255,Math.round(((n==null?void 0:n[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${e})`}async function ZT({treeCanvas:n,greeting:t="Merry Christmas",blessing:e={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var M;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(M=document.fonts)!=null&&M.ready&&await Promise.race([document.fonts.ready,new Promise(S=>setTimeout(S,2e3))]).catch(()=>{});const a=Ws[s]||Ws.classicEmerald,c=a.accent||"#f9dda0",l=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Merry Christmas",d=1080,f=1440,g=document.createElement("canvas");g.width=d,g.height=f;const _=g.getContext("2d",{colorSpace:"srgb"})||g.getContext("2d");if(!_)throw new Error("无法创建海报画布");const m=_.createLinearGradient(0,0,0,f);m.addColorStop(0,"#080510"),m.addColorStop(.5,KT(a.skyGlow,2.2,1)),m.addColorStop(1,"#05030a"),_.fillStyle=m,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let S=0;S<64;S++){const P=(Math.sin((S+1)*91.37)*43758.5453%1+1)%1,L=(Math.sin((S+1)*37.19)*29183.123%1+1)%1;_.fillStyle=S%3===0?c:"#fff6ee",_.globalAlpha=.16+S%5*.09,_.beginPath(),_.arc(P*d,L*f,1+S%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=c,_.globalAlpha=.42,_.lineWidth=2,pa(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,pa(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const w=68,y=68,v=d-136,C=960;if(_.save(),pa(_,w,y,v,C,28),_.clip(),_.fillStyle="#07050c",_.fillRect(w,y,v,C),n&&n.width&&n.height){const S=Math.max(v/n.width,C/n.height),P=n.width*S,L=n.height*S;_.drawImage(n,w+(v-P)/2,y+(C-L)/2,P,L)}const x=_.createLinearGradient(0,y,0,y+250);x.addColorStop(0,"rgba(6, 4, 12, 0.78)"),x.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=x,_.fillRect(w,y,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,pa(_,w,y,v,C,28),_.stroke(),_.textAlign="center",_.fillStyle=c,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY CHRISTMAS TREE  ✦",d/2,y+44),_.save(),_.shadowColor=c,_.shadowBlur=22,_.fillStyle=l,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,y+112,v-96),_.restore();const b=String((e==null?void 0:e.to)||"").trim();b&&(_.save(),_.shadowColor=c,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(b,d/2,y+172,v-120),_.restore());const T=document.createElement("canvas");return await YT.toCanvas(T,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",pa(_,68,1072,284,284,20),_.fill(),_.drawImage(T,88,1092,244,244),_.textAlign="left",_.fillStyle=c,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,d-456),g}const md="galaxy_tree_sharer_name";function Zt(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function JT(){const n=Zt("div","","tree-share-uploading-card"),t=Zt("div","","tree-share-uploading-head"),e=Zt("span","","tree-share-spinner");e.setAttribute("aria-hidden","true");const i=Zt("span","正在准备上传…","tree-share-uploading-progress");t.append(e,i);const s=Zt("section","","tree-share-notice");s.append(Zt("strong","开源说明与版权声明","tree-share-notice-title"),Zt("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const r=Zt("p");r.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Zt("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const o=Zt("p");return o.append(Zt("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),s.append(r,o),n.append(t,s),{card:n,progress:i}}function Pr(n,t,e="tool-btn"){const i=Zt("button",n,e);return i.type="button",i.addEventListener("click",t),i}function tg(){try{return localStorage.getItem(md)||""}catch{return""}}function QT(n){try{n?localStorage.setItem(md,n):localStorage.removeItem(md)}catch{}}function M2(n=globalThis.window,t=globalThis.navigator){var i,s;const e=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(e)?!0:!!((s=(i=n==null?void 0:n.matchMedia)==null?void 0:i.call(n,"(pointer: coarse)"))!=null&&s.matches)}function t4(n,t,e){return n!=null&&n.toBlob?new Promise(i=>{n.toBlob(s=>i(s||null),t,e)}):Promise.resolve(null)}function b2(n,t=globalThis.navigator){if(!n||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[n]})}catch{return!1}}function e4({blob:n,file:t,filename:e,mobile:i=M2(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(b2(t,s)){const l=s.share({files:[t]});return Promise.resolve(l).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!n)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(n),c=r.createElement("a");return c.href=a,c.download=e,r.body.append(c),c.click(),c.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class n4{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",e=>{this.closeButton.disabled&&e.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享圣诞树");const t=this.getTree(),e=Zt("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Zt("label","","blessing-field");i.append(Zt("span","分享者署名（选填，将印在海报上）"));const s=Zt("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=tg(),i.append(s);const r=Zt("div","","photo-grid tree-share-selection"),o=t.photos.map((u,d)=>{const f=Zt("label","","photo-thumb-card"),g=Zt("input");g.type="checkbox",g.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),g.checked=d<En;const _=Zt("img");return _.src=u,_.alt="",_.loading="lazy",f.append(_,g),r.append(f),g}),a=Zt("div","","tree-share-form"),c=Zt("div","","photo-modal-actions"),l=Pr("上传并生成分享海报",async()=>{var _;const u=t.photos.filter((m,p)=>o[p].checked),d=s.value.trim();QT(d),l.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(m=>{m.disabled=!0});const{card:f,progress:g}=JT();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const m=(_=t.captureTree)==null?void 0:_.call(t),p=await wT({...t,photos:u},{onProgress:w=>{g.textContent=w}});await this.showLink(p,{greeting:t.greeting,blessing:t.blessing,sharerName:d,themeId:t.themeId,photoCount:u.length,treeCanvas:m})}catch(m){f.remove(),a.classList.remove("hidden"),this.status.textContent=m.message}finally{this.closeButton.disabled=s.disabled=!1,o.forEach(m=>{m.disabled=!1}),l.disabled=!1}},"tool-btn active"),h=()=>{const u=o.filter(d=>d.checked).length;t.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+En+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",l.textContent=u>0?"上传并生成分享海报":"生成分享海报",l.disabled=u>En};r.addEventListener("change",h),c.append(l),t.photos.length?a.append(e,i,r,c):a.append(e,i,c),this.content.append(a),h()}async showLink(t,e={}){var c;this.open("圣诞树分享海报");const i=$f(t),s=Zt("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=Zt("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Zt("div","","photo-modal-actions"),a=Zt("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(Pr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const l=this.getTree(),h=await ZT({treeCanvas:e.treeCanvas??((c=l.captureTree)==null?void 0:c.call(l)),greeting:e.greeting??l.greeting,blessing:e.blessing??l.blessing,sharerName:e.sharerName??tg(),themeId:e.themeId??l.themeId,photoCount:e.photoCount??l.photos.length,shareUrl:i}),u=M2(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,g=u?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",_=Zt("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河圣诞树分享海报";const m=await t4(h,d,f),p=m&&typeof File<"u"?new File([m],g,{type:d}):null,w=u&&b2(p),v=Pr(u?w?"保存到相册":"长按海报存相册":"保存海报",async()=>{var x;const C=await e4({blob:m,file:p,filename:g,mobile:u});this.status.textContent=C.message,C.outcome==="long-press"&&((x=_.scrollIntoView)==null||x.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=w?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=w?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=_2();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const e=await hl({action:"list",...t}),i=Zt("div","","tree-share-history"),s=Zt("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!0}),this.closeButton.disabled=!0;try{await hl({action:o,...t,shareId:a}),await this.manage()}catch(c){this.status.textContent=c.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of e.shares){const a=Zt("section","","tree-share-history-row"),c=Zt("div","","photo-modal-actions"),l=o.kind==="published";a.append(Zt("strong",o.greeting),Zt("p",(l?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),l&&c.append(Pr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),c.append(Pr(l?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(c),i.append(a)}e.cleanupPending&&s.append(Pr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=e.shares.length?"":"此浏览器没有可管理的分享。"}catch(e){this.status.textContent=e.message}finally{this.closeButton.disabled=!1}}}const Yf=1.7,gd=4,i4=2.36,eg="#ffd082",s4="#fff7e2",Go=n=>Math.max(0,Math.min(1,n)),r4=n=>1-(1-Go(n))**3,ng=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function ma(n){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,s4),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function Ca(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}const _d=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function o4(n,t,e,i){if(i(n)<=t*1.18)return[n];const s=Array.from(n);let r=[n],o=1/0;for(let a=1;a<s.length;a++){const c=s.slice(0,a).join("").trim(),l=s.slice(a).join("").trim();if(!c||!l)continue;const h=/^[，、。！？；：,.!?;:]/.test(l)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(c),i(l))+(h?e*1.35:0);u<o&&(o=u,r=[c,l])}return r}function a4(n,t,e,i,s){const r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=_d(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,u)=>{const d=n.height/2+(u-(e.length-1)/2)*r;t.fillText(h,n.width/2,d),t.strokeText(h,n.width/2,d)});const a=t.getImageData(0,0,n.width,n.height).data,c=[],l=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=l)for(let u=0;u<n.width;u+=l)a[(Math.floor(h)*n.width+Math.floor(u))*4+3]>120&&c.push([u-n.width/2+(Math.random()-.5)*l,h-n.height/2+(Math.random()-.5)*l,Math.random()]);return{points:c,height:o}}function c4(n,t,e,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=y=>r.measureText(y).width,a=Math.min(e*(e>=820?.076:.125),i*.132,118),c=e*.86;r.font=_d(a);const l=[n,t].filter(Boolean).map(y=>o4(y,c,a,o)),h=Math.max(...l.flat().map(o)),u=l.reduce((y,v)=>y+v.length,0),d=Math.min(a,a*c/h,i*.65/(1.18*u+.3));r.font=_d(d);const f=l.map(y=>Math.max(...y.map(o))),g=l.map((y,v)=>a4(s,r,y,d,f[v])),_=g.length>1?d*.3:0,m=u*d*1.18+_;let w=i*.49-m/2;for(const y of g)y.y=w+y.height/2,w+=y.height+_;return g}function ps(n,t,e,i,s,r,o=104){const a=Math.round(o*.52),c=Array.from({length:o+a},(l,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),g=Math.random(),_=u?.27+g*.44:.75+g*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Yf-.8),size:u?2.5+g*2.5:4+g*3.5,seed:g,core:u}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:c}}function l4(n,t){const e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,c=i==="left"?a:1-a,l=.19+.37*o,h=.48+.5*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.72:.86)+.31*o;return ps(c,l,h,u,d,f,t?42:62)})}const h4=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,ig=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function u4(n,t,e,i,s,r,o){const a=r4(1+t/.56),c=Math.min(s*.38,285),l=i+(1-a)*c;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),l),n.lineTo(e-14*(1-a),l+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,Ca(n,o,e-11*(1-a),l+h*5,7-h*.8)}function sg(n,t,e,i,s,r=h4(t,i,s)){const o=e-t.start;if(o<-.56||o>=Yf)return;const a=t.x*i,c=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){u4(n,o,a,c,s,t.color,t.sprite);return}const l=ig(r,o),h=ig(r,o-.11),u=o*o*44,d=1-Go(o/.21);d>0&&(n.globalAlpha=d*.9,Ca(n,t.sprite,a,c,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const g=a+f.vx*l,_=c+f.vy*l+u,m=Go((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));n.globalAlpha=m*.53,n.beginPath(),n.moveTo(a+f.vx*h,c+f.vy*h+u-o*9),n.lineTo(g,_),n.stroke(),n.globalAlpha=m,Ca(n,t.sprite,g,_,f.size),f.core&&f.seed>.65&&o>.27&&(n.globalAlpha=m*.7,Ca(n,t.sprite,g+f.vx*8,_+9+o*10,2.8))}}function d4(n,t,e,i,s,r,o,a){const c=r?0:Go((i-gd+1.05)/1.05),l=r?0:Math.exp(-i*5),h=1-.16*l,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;n.fillStyle=o.textColor;for(const d of t)for(const[f,g,_]of d.points){const m=_*Math.PI*2,p=e/2+f*h+Math.cos(m)*c*38,w=u+(d.y+g-u)*h+(16+Math.sin(m)*31)*c,y=.9+_*.8,v=r?.94:.72+.27*Math.cos(i*5+_*31);n.globalAlpha=Math.min(1,s*v*(1+.26*l)),n.fillRect(p-y*.5,w-y*.5,y,y),_>.93&&Ca(n,a,p,w,3.8+l*2)}}function rg(n,t,e,i){const s=t-n.start;if(s<-.56||s>=Yf)return;const r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}class f4{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){e();return}const r=ng(t.sender,16),o=ng(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=ma("#ffb54b"),l=ma("#ff826f"),h=ma("#a2bbff"),u=ma("#e9a9ff"),d=a?[]:i?l4([["#ffc877",c],["#ffad92",l],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ps(.17,.25,.54,"#ffc877",c,1.03),ps(.8,.21,.72,"#b9caff",h,.94),ps(.31,.4,.94,"#ffad92",l,.85),ps(.71,.43,1.14,eg,c,1.06),ps(.105,.51,1.47,"#b9caff",h,.69),ps(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:ps(.5,.49,i?d.at(-1).start+.95:i4,eg,c,1,304),g=f?f.start+.3:0;let _=0,m=0,p,w,y,v,C=0,x=!1;const b=T=>{if(w!==void 0&&(C+=Math.min(.12,(T-w)/1e3)),w=T,C>=g+gd){this.cancel(),e();return}const M=this.canvas.clientWidth||window.innerWidth,S=this.canvas.clientHeight||window.innerHeight;if(M!==_||S!==m){_=M,m=S;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(M*I),this.canvas.height=Math.round(S*I),s.setTransform(I,0,0,I,0,0),p=c4(r,o,M,S)}const P=this.getTheme();P!==y&&(y=P,v=ma(y.accent),f&&(f.color=y.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,_,m);const L=C-g;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const B of d)rg(B,C,!1,this.onSound),sg(s,B,C,_,m);const I=Math.min(_*.47,m*.59,460);rg(f,C,!0,this.onSound),sg(s,f,C,_,m,I)}if(L>=0){x||(x=!0,this.onSound("chime"));const B=(a?1:.48+.52*Go(L/.22))*Go((gd-L)/1.05);d4(s,p,_,L,B,a,y,v)}this.frame=requestAnimationFrame(b)};this.frame=requestAnimationFrame(b)}}const og="galaxy_tree_greeting",ag="galaxy_tree_blessing",Fc="Merry Christmas",zi={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"]};class p4{constructor({experience:t,handController:e,photoStore:i,community:s=null,sharedTree:r,sound:o=null,onOpeningPlaybackChange:a}){var c,l;if(this.experience=t,this.handController=e,this.photoStore=i,this.community=s,this.sound=o,this.shared=!!r,this.openingPlaying=!1,this.onOpeningPlaybackChange=a,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.inputOwnerNickname=document.getElementById("input-owner-nickname"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new f4(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(h,u)=>{var d;return(d=this.sound)==null?void 0:d.playFireworkEvent(h,u)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=r?r.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(r?r.greeting:localStorage.getItem(og))||Fc,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(c=this.sound)==null?void 0:c.setOnChange)==null||l.call(c,()=>this.syncSoundUI()),r){document.body.classList.add("shared-mode"),this.experience.setTheme(r.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const h=document.getElementById("make-own-tree");h.href=$f(),h.classList.remove("hidden");for(const u of r.photos)this.experience.photoWall.addPhoto({id:u.id,dataUrl:u.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),this.community||new n4(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(h=>h.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(ag);if(t){const e=JSON.parse(t),i=typeof(e==null?void 0:e.to)=="string"?e.to:zi.to,s=Array.isArray(e==null?void 0:e.lines)?e.lines.filter(r=>typeof r=="string"):zi.lines;if(i||s.length)return{to:i,lines:s,sender:typeof e.sender=="string"?e.sender:"",fireworkText:typeof e.fireworkText=="string"?e.fireworkText:""}}}catch{}return{to:zi.to,lines:[...zi.lines]}}_hasCustomBlessing(){var c;const t=(c=this.savedGreeting)==null?void 0:c.trim(),{to:e,lines:i,sender:s,fireworkText:r}=this.blessing,o=e.trim(),a=i.map(l=>l.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Fc||o&&o!==zi.to||a&&a!==zi.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const e=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(e))}_preloadBlessingFonts(t=this.blessing){var r;const e=this._getBlessingChars(t),i=e.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(e.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const l of o)for(const h of l||[])a.add(h);const c=a.size>0&&Array.from(a).every(l=>l.status==="loaded");return!c&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),c}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,e=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},e);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var e;!!this.openingPlaying!==t&&(this.openingPlaying=t,(e=this.onOpeningPlaybackChange)==null||e.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,e=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||e.then(l=>{l&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(l,h)=>{const u=setTimeout(l,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const c=Array.from(this.blessing.to||"");c.length&&(c.forEach((l,h)=>{s(()=>{this.poetryToEl.textContent=c.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(l=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(l);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const l=this.poetryRunId;if(await this.storedPhotosReady,l!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of Ub){const e=Ws[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=e.swatch,i.title=e.name,i.setAttribute("aria-label",`切换${e.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · G 抓照片 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(t,e=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},e))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",e=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(e,4500)}applyThemeUI(t){const e=Ws[t];if(!e)return;const i=document.documentElement.style;i.setProperty("--accent",e.accent),i.setProperty("--accent-soft",e.accentSoft),i.setProperty("--greeting-color",e.textColor),i.setProperty("--greeting-shadow",e.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",e=this.experience.mode==="FOCUS",i=t||e;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:e,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",c=e!==void 0?` · ${e} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${c}`}syncPhotoFireworksUI(t,e){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),e&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(this.community){try{const e=await this.community.listAvatars();for(const i of e)this.experience.photoWall.addPhoto(i)}catch(e){console.warn("Cloud avatars unavailable:",e==null?void 0:e.message),this._setPhotoModalStatus("云端车主头像暂时无法读取，请稍后刷新重试。")}this.refreshPhotoUI();return}if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const e of t)this.experience.photoWall.addPhoto(e);this.refreshPhotoUI()}async _uploadCloudAvatar(t){var e;this._setPhotoModalStatus("正在把头像送上星河…"),this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=!0);try{const i=((e=this.inputOwnerNickname)==null?void 0:e.value)||"",s=await this.community.addAvatar(t,i);this.experience.photoWall.addPhoto(s),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this._setPhotoModalStatus("点亮成功！你的头像已永久保存在云端。")}catch(i){console.warn("Cloud avatar upload failed:",i==null?void 0:i.message),this._setPhotoModalStatus((i==null?void 0:i.message)||"上传失败，请稍后重试")}finally{this.refreshPhotoUI()}}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var s,r,o,a;const t=this.experience.photoWall.items,e=t.length,i=!!this.community;if(this.photoBadge.textContent=String(e),this.photoBadge.classList.toggle("hidden",e===0),this.photoModalTitle&&(this.photoModalTitle.textContent=i?`车主头像墙（${e} 位）`:this.shared?"星河照片挂件":`星河照片挂件（${e} / ${En}）`),i){const c=this.community.hasUploaded();this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=c,this.btnPhotoUpload.textContent=c?"头像已点亮":"上传我的头像"),this.inputOwnerNickname&&(this.inputOwnerNickname.disabled=c),c&&!((s=this.photoModalStatus)!=null&&s.textContent)&&this._setPhotoModalStatus("你的头像已永久保存在云端，所有车主都能在星河里看到它。")}else this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=e>=En),e>=En&&!((r=this.photoModalStatus)!=null&&r.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${En} 张照片，如需更换请先删除已有照片。`):e<En&&((a=(o=this.photoModalStatus)==null?void 0:o.textContent)!=null&&a.includes("如需更换请先删除"))&&this._setPhotoModalStatus(""));if(this.photoGrid.innerHTML="",!e){const c=document.createElement("div");c.className="photo-empty",c.textContent=i?"还没有车主上传头像，来点亮第一颗星吧。":"暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(c);return}for(const c of t){const l=document.createElement("div");l.className="photo-thumb-card",l.title="点击在 3D 场景中聚焦观赏";const h=document.createElement("img");h.src=c.dataUrl,h.alt="照片挂件";const u=document.createElement("button");u.type="button",u.className="photo-thumb-del",u.textContent="×",u.title="删除照片",u.addEventListener("click",async d=>{var f;d.stopPropagation(),await((f=this.photoStore)==null?void 0:f.remove(c.id)),this.experience.photoWall.removePhoto(c.id),this.experience.focusedPhotoId===c.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),l.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(c.id),this.syncModeUI()}),l.appendChild(h),!this.shared&&!i&&l.appendChild(u),this.photoGrid.appendChild(l)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var e,i;this.camCollapsed=!!t,(e=this.camHud)==null||e.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:e,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||e||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(e&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,e){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!e),e||this.updateReticle({visible:!1})}updateReticle({visible:t,x:e=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const c=!!r;c!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",c),o.pinching=c);const l=(e*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||l!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${l}px - 50%) calc(${h}px - 50%)`,o.px=l,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Fc,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),e=document.createRange();e.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(e)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const e=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=e||Fc,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(og,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Co();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,c,l,h;const t=!!((r=this.sound)!=null&&r.isPlaying),e=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||e,s=((c=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:c.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",e),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":e?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=e?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((l=this.hintEl)!=null&&l.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var e;const t=await((e=this.sound)==null?void 0:e.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Co()){l_();return}if(!a_()){this._showFullscreenFallbackTip();return}c_().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const e=this.btnToolbarHide.closest(".toolbar"),i=t?e.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,e.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m,p,w,y;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var C;const v=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(v),this.syncModeUI(),(C=this.sound)==null||C.playSfx(v==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",v=>{this.experience.setQuality(v.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(e=this.btnCamCollapse)==null||e.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(c=this.blessingModal)==null||c.addEventListener("click",v=>{v.target===this.blessingModal&&this.closeBlessingModal()}),(l=this.btnBlessingReset)==null||l.addEventListener("click",()=>{this.inputBlessingTo.value=zi.to,this.inputBlessingBody.value=zi.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const v=this.inputBlessingTo.value.trim(),C=this.inputBlessingBody.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);this.blessing={...v||C.length?{to:v,lines:C}:zi,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(ag,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",v=>{v.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(g=this.photoInput)==null||g.addEventListener("change",async v=>{var S;const C=Array.from(v.target.files||[]);if(v.target.value="",!C.length)return;if(this.community){await this._uploadCloudAvatar(C[0]);return}const x=Math.max(0,En-this.experience.photoWall.items.length);if(x<=0){this._setPhotoModalStatus(`每位用户最多上传 ${En} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const b=C.slice(0,x),T=C.length-b.length;let M=0;for(const P of b){if(this.experience.photoWall.items.length>=En)break;try{const L=await Wf(P),I={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...L};await((S=this.photoStore)==null?void 0:S.add(I)),this.experience.photoWall.addPhoto(I),M++}catch(L){console.warn("Upload photo skipped:",L)}}T>0?this._setPhotoModalStatus(`每位用户最多上传 ${En} 张照片，已添加前 ${M} 张（超出 ${T} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(_=this.btnPhotoClear)==null||_.addEventListener("click",async()=>{var v;this.community||(await((v=this.photoStore)==null?void 0:v.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI())}),this.btnReset.addEventListener("click",()=>{var C;const v=this.experience.mode;this.experience.resetView(),this.syncModeUI(),v!=="TREE"&&((C=this.sound)==null||C.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(m=this.btnToolbarHide)==null||m.addEventListener("click",()=>this.setToolbarHidden(!0)),(p=this.btnToolbarShow)==null||p.addEventListener("click",()=>this.setToolbarHidden(!1)),(w=this.btnSound)==null||w.addEventListener("click",()=>{var v;return(v=this.sound)==null?void 0:v.toggle()}),(y=this.btnMusicNext)==null||y.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",v=>{v.key==="Enter"?(v.preventDefault(),this._finishEditGreeting(!0)):v.key==="Escape"&&(v.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",v=>{var b,T,M,S,P;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(v.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const C=(b=document.activeElement)==null?void 0:b.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(C))return;const x=v.key.toLowerCase();if(v.code==="Space"){if(C==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;v.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(x==="x"||x==="2"){const L=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(L),this.syncModeUI(),(T=this.sound)==null||T.playSfx(L==="SCATTER"?"explode":"gather")}else if(x==="t"||x==="1"){const L=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),L!=="TREE"&&((M=this.sound)==null||M.playSfx("gather"))}else if(x==="r"){const L=this.experience.mode;this.experience.resetView(),this.syncModeUI(),L!=="TREE"&&((S=this.sound)==null||S.playSfx("gather"))}else x==="i"?(this.experience.replayIntro(),this.syncModeUI()):x==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():x==="f"?this._toggleFullscreen():x==="h"?this.setToolbarHidden(!this.toolbarHidden):x==="m"?(P=this.sound)==null||P.toggle():x==="n"&&this._switchTrack()})}}const Qh=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],m4="./audio/fireworks/",g4={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},tu=(n,t,e)=>Math.max(t,Math.min(e,n)),_4="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function v4(n,t){return new Promise((e,i)=>{const s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}class y4{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Qh[this.currentTrackIdx]||Qh[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const e=(t=globalThis.navigator)==null?void 0:t.audioSession;e&&e.type!=="playback"&&(e.type="playback")}catch{}}_primeIOSAudio(t){var e,i,s,r,o;if(!((e=globalThis.navigator)!=null&&e.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const c=new globalThis.Audio(_4);c.playsInline=!0,(i=c.setAttribute)==null||i.call(c,"playsinline",""),(s=c.setAttribute)==null||s.call(c,"webkit-playsinline",""),this._iosHtmlAudio=c}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),c=t.createBufferSource();c.buffer=a,c.connect(t.destination),c.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const e=this._getAudioContextCtor();if(!e)return null;this._configureAudioSession();const i=new e;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const l=i.createDynamicsCompressor();return l.threshold.value=-10,l.knee.value=16,l.ratio.value=4,l.attack.value=.003,l.release.value=.18,l.connect(this.masterGain),l})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const e=[];for(const[i,s]of Object.entries(g4))for(const r of s)e.push(globalThis.fetch(m4+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?v4(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,c=this.samples[t];if(!a||!this.sfxGain||!(c!=null&&c.length))return!1;const l=c[Math.floor(Math.random()*c.length)],h=a.createBufferSource();h.buffer=l,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),e&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=tu(e,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.48,e+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.9,e+.8)},t*1e3)}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const c=a.currentTime+s,l=a.createGain();if(l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+e),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=tu(o,-.85,.85),l.connect(f),f.connect(r)}else l.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,c),h.connect(l),h.start(c),h.stop(c+e+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,c);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(l),u.start(c),u.stop(c+e+.02),[h,u]}playWarmPad(t,e=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(const c of t){const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(c,r),l.connect(o),l.start(r),l.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:e=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){const o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",c={pan:tu(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,c)||this._playSample(a,c)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const e=this._isIOS();if(e&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(e&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%Qh.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var e,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((e=this.ctx)==null?void 0:e.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}var x4=Object.defineProperty,V=(n,t)=>x4(n,"name",{value:t,configurable:!0}),Xr,Ss=(Xr=class extends Error{constructor(t){super(t),this.name="WorkBuddyCloudConfigError"}},V(Xr,"WorkBuddyCloudConfigError"),Xr),S4="x-wb-webapp-access-key";function vd(n,t){return async(e,i)=>{const s=new Headers(i==null?void 0:i.headers);if(s.set(S4,n.publishableKey),!s.has("Authorization")){const r=await t();r&&s.set("Authorization",`Bearer ${r}`)}return n.fetch(e,{...i,headers:s})}}V(vd,"createCloudFetch");var M4=V(()=>Promise.resolve(void 0),"anonymousTokenProvider"),kc="/.cloud",Ol=Object.freeze({auth:`${kc}/auth`,database:`${kc}/database/rest`,storage:`${kc}/storage`,llm:`${kc}/llm`}),b4="workbuddy-cloud.session.";function E2(){const n=new Map;return{getItem:V(t=>n.get(t)??null,"getItem"),setItem:V((t,e)=>void n.set(t,e),"setItem"),removeItem:V(t=>void n.delete(t),"removeItem")}}V(E2,"createMemoryStorage");function w2(n){if(n)return n;try{const t="__workbuddy_probe__";return globalThis.localStorage.setItem(t,"1"),globalThis.localStorage.removeItem(t),globalThis.localStorage}catch{return E2()}}V(w2,"resolveStorage");var qr,E4=(qr=class{constructor(t,e){$(this,"storage");$(this,"key");this.storage=t,this.key=b4+e}read(){let t;try{t=this.storage.getItem(this.key)}catch{return null}if(!t)return null;try{const e=JSON.parse(t);return T2(e)?e:this.discard()}catch{return this.discard()}}write(t){try{this.storage.setItem(this.key,JSON.stringify(t))}catch{}}clear(){try{this.storage.removeItem(this.key)}catch{}}discard(){return this.clear(),null}},V(qr,"SessionStore"),qr);function T2(n){if(!n||typeof n!="object")return!1;const t=n;return typeof t.accessToken=="string"&&t.accessToken!==""&&typeof t.refreshToken=="string"&&typeof t.expiresAt=="number"&&!!t.user&&typeof t.user=="object"}V(T2,"isStoredSession");var w4="workbuddy-cloud.pkce.workbuddy.",T4="workbuddy-cloud.pkce-done.workbuddy.";function Kf(n){let t="";for(const e of n)t+=String.fromCharCode(e);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}V(Kf,"base64UrlEncode");function A2(){var t;const n=globalThis.crypto;return typeof(n==null?void 0:n.getRandomValues)=="function"&&typeof((t=n==null?void 0:n.subtle)==null?void 0:t.digest)=="function"&&typeof globalThis.btoa=="function"}V(A2,"hasWebCrypto");function P2(){const n=new Uint8Array(32);return globalThis.crypto.getRandomValues(n),Kf(n)}V(P2,"createCodeVerifier");async function C2(n){const t=new TextEncoder().encode(n),e=await globalThis.crypto.subtle.digest("SHA-256",t);return Kf(new Uint8Array(e))}V(C2,"computeS256Challenge");var $r,A4=($r=class{constructor(t){$(this,"verifierKey");$(this,"consumedKey");this.verifierKey=w4+t,this.consumedKey=T4+t}usable(){const t=this.storage();if(!t)return!1;try{const e=`${this.verifierKey}.probe`;return t.setItem(e,"1"),t.removeItem(e),!0}catch{return!1}}saveVerifier(t){try{const e=this.storage();return e?(e.setItem(this.verifierKey,t),e.removeItem(this.consumedKey),!0):!1}catch{return!1}}readVerifier(){var t;try{return((t=this.storage())==null?void 0:t.getItem(this.verifierKey))??null}catch{return null}}clearVerifier(){var t;try{(t=this.storage())==null||t.removeItem(this.verifierKey)}catch{}}markConsumed(t){var e;try{(e=this.storage())==null||e.setItem(this.consumedKey,t)}catch{}}isConsumed(t){var e;try{return!!t&&((e=this.storage())==null?void 0:e.getItem(this.consumedKey))===t}catch{return!1}}storage(){try{return globalThis.sessionStorage??null}catch{return null}}},V($r,"WorkBuddyPkceStore"),$r),Ye={signUp:"/v1/signup",signIn:"/v1/signin",signInWithProvider:"/v1/signin/with/provider",token:"/v1/token",loginWechat:"/v1/login-wechat",loginWechatWeb:"/v1/login-wechat-web",loginWorkBuddy:"/v1/login-workbuddy",loginWorkBuddyMiniProgram:"/v1/login-workbuddy-miniprogram",signOut:"/v1/user/signout",userMe:"/v1/user/me",verification:"/v1/verification",verificationVerify:"/v1/verification/verify",resetPassword:"/v1/reset",sudo:"/v1/user/sudo",userPassword:"/v1/user/password"};function yd(n,t){const e=n??{},i=typeof e.access_token=="string"?e.access_token:"";if(!i)throw U2("response has no access_token");const s=typeof e.refresh_token=="string"?e.refresh_token:"",r=typeof e.expires_in=="number"?e.expires_in:0;return{accessToken:i,refreshToken:s,expiresAt:t+r*1e3,user:R2(e)}}V(yd,"parseSession");function R2(n){const t=n.is_anonymous===!0;return{id:typeof n.sub=="string"?n.sub:"",name:Kn(n.name),avatarUrl:Kn(n.avatar_url),isAnonymous:t,raw:n}}V(R2,"userFromSessionPayload");function L2(n){const t=n??{},e=typeof t.sub=="string"?t.sub:typeof t.uid=="string"?t.uid:"",i=t.user_metadata??{};return{id:e,email:Kn(t.email)??Kn(i.email),phone:Kn(t.phone_number)??Kn(t.phone),name:Kn(t.name),avatarUrl:Kn(t.avatar_url),isAnonymous:t.is_anonymous===!0||t.scope==="anonymous",raw:t}}V(L2,"parseUser");function Kn(n){return typeof n=="string"&&n!==""?n:void 0}V(Kn,"pickString");function I2(n,t){const e=t??{},i=typeof e.error=="string"?e.error:void 0,s=Kn(e.error_description)??Kn(e.message)??Kn(e.msg)??`HTTP ${n}`;return{kind:D2(n,i),message:s,status:n,code:i,cause:t}}V(I2,"normalizeHttpError");function D2(n,t){if(t==="invalid_grant")return"unauthenticated";switch(n){case 400:return"invalid-request";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 429:return"rate-limited";case 501:return"unimplemented";case 503:return"backend-unavailable";default:return n>=500?"backend-unavailable":"unknown"}}V(D2,"errorKind");function Sa(n){return{kind:"network",message:`request failed before a response was received: ${n instanceof Error?n.message:String(n)}`,status:0,cause:n}}V(Sa,"normalizeNetworkError");function U2(n){const t=new Error(`workbuddy-cloud auth: ${n}`);return t.kind="unknown",t.status=0,t}V(U2,"sessionShapeError");var P4=9e4,C4=6e4,jr,R4=(jr=class{constructor(t){$(this,"store");$(this,"refresh");$(this,"emit");$(this,"isCredentialsRejected");$(this,"now");$(this,"inflight",null);$(this,"signOutEpoch",0);$(this,"lastFailure",null);this.store=t.store,this.refresh=t.refresh,this.emit=t.emit,this.isCredentialsRejected=t.isCredentialsRejected,this.now=t.now??Date.now}peek(){return this.store.read()}async ensure(){const t=this.store.read();return t?this.isExpiring(t)?t.refreshToken?this.refreshOnce(t):this.abandon():t:null}async forceRefresh(){const t=this.store.read();return t!=null&&t.refreshToken?this.refreshOnce(t,{ignoreCooldown:!0}):null}commitSignIn(t){return this.lastFailure=null,this.store.write(t),this.emit("SIGNED_IN",t),t}commitUserUpdate(t){return this.store.write(t),this.emit("USER_UPDATED",t),t}clear(){this.signOutEpoch+=1,this.lastFailure=null,this.inflight=null,this.store.clear(),this.emit("SIGNED_OUT",null)}isExpiring(t){return typeof t.expiresAt!="number"?!0:t.expiresAt-this.now()<P4}refreshOnce(t,e={}){if(this.inflight)return this.inflight;if(!e.ignoreCooldown&&this.inCooldown(t.refreshToken))return Promise.resolve(null);const i=this.doRefresh(t).finally(()=>{this.inflight=null});return this.inflight=i,i}inCooldown(t){const e=this.lastFailure;return e!==null&&e.token===t&&this.now()-e.at<C4}async doRefresh(t){const e=this.signOutEpoch,i=t.refreshToken;let s;try{s=await this.refresh(i)}catch(o){return this.onRefreshFailed(i,o)}if(this.signOutEpoch!==e)return this.store.clear(),null;const r=this.store.read();return r&&r.refreshToken!==i?r:(this.lastFailure=null,this.store.write(s),this.emit("TOKEN_REFRESHED",s),s)}onRefreshFailed(t,e){return this.isCredentialsRejected(e)?this.abandon():(this.lastFailure={token:t,at:this.now()},null)}abandon(){return this.store.clear(),this.lastFailure=null,this.emit("SIGNED_OUT",null),null}},V(jr,"SessionManager"),jr);function Ur(n,t){const e=n.email??"",i=n.phone??"";return!!e==!!i?{data:null,error:{kind:"invalid-request",message:`${t} requires exactly one of email or phone`,status:0}}:{data:e?{kind:"email",value:e,username:e}:{kind:"phone",value:i,username:F2(i)},error:null}}V(Ur,"resolveAuthIdentifier");function F2(n){let e=n.replace(/\D/g,"");return e.startsWith("0086")?e=e.slice(4):e.startsWith("86")&&e.length===13&&(e=e.slice(2)),/^1\d{10}$/.test(e)?`+86 ${e}`:n}V(F2,"normalizePhone");var cg="wx907c65e5e107ddcf",L4="subpackages/secondary/oauth-authorize/index",I4=600*1e3,Yr,D4=(Yr=class{constructor(t,e,i,s){$(this,"storage");$(this,"platform");$(this,"exchange");$(this,"key");$(this,"starting");$(this,"exchanges",new Map);this.storage=e,this.platform=i,this.exchange=s,this.key=`workbuddy-cloud.miniprogram-workbuddy.${t}`}async signIn(t){if(this.starting)return this.starting;const e=this.start(t);this.starting=e;try{return await e}finally{this.starting=void 0}}async start(t){var i,s;if(typeof(t==null?void 0:t.redirectPath)!="string"||!t.redirectPath.trim())return fn("invalid_request","WorkBuddy login requires redirectPath");const e=this.platform.applicationId;if(typeof e!="string"||!e.trim())return fn("invalid_request","WorkBuddy login requires publicConfig.workBuddyOAuthClientId");try{const r=(s=(i=this.platform).getEnvVersion)==null?void 0:s.call(i),o=await this.platform.createState(),a={state:o,appId:cg,expiresAt:Date.now()+I4},c=JSON.stringify(a);if(this.storage.setItem(this.key,c),this.storage.getItem(this.key)!==c)return fn("storage_unavailable","Could not persist WorkBuddy login; sign in again");const l=await this.platform.navigate({appId:cg,path:`${L4}?client_id=${encodeURIComponent(e)}&redirect_uri=${encodeURIComponent(t.redirectPath)}&state=${encodeURIComponent(o)}`+(r?`&envVersion=${r}`:""),envVersion:"release"});return l.error&&this.storage.removeItem(this.key),l}catch(r){return fn("miniprogram_login_failed",jc(r))}}async handleCallback(t){const e=t==null?void 0:t.referrerInfo,i=xd(e==null?void 0:e.extraData);if(!i||!i.code&&!i.error)return{data:null,error:null};const s=typeof i.state=="string"?this.exchanges.get(i.state):void 0;if(s)return(e==null?void 0:e.appId)===s.appId?s.task:fn("invalid_request","WorkBuddy callback does not match the login source");let r;try{r=this.readPending()}catch(a){return fn("storage_unavailable",jc(a))}if(!r)return{data:null,error:null};if(typeof i.state!="string"||!i.state)return fn("invalid_request","WorkBuddy callback requires state");if((e==null?void 0:e.appId)!==r.appId||i.state!==r.state)return fn("invalid_request","WorkBuddy callback does not match the login source or state");if(!(typeof i.code=="string"&&i.code)&&!(typeof i.error=="string"&&i.error))return fn("invalid_request","WorkBuddy callback has no authorization code");if(!i.error&&(typeof i.redirect_uri!="string"||!i.redirect_uri.trim()))return fn("invalid_request","WorkBuddy callback requires redirect_uri");try{if(this.storage.removeItem(this.key),this.storage.getItem(this.key)!==null)return fn("storage_unavailable","Could not consume WorkBuddy login; sign in again")}catch(a){return fn("storage_unavailable",jc(a))}if(r.expiresAt<=Date.now())return fn("invalid_grant","WorkBuddy login expired; sign in again","unauthenticated");if(i.error)return fn(String(i.error),typeof i.error_description=="string"?i.error_description:"WorkBuddy authorization was not completed","permission-denied");const o=this.exchange({code:i.code,state:r.state,shortlink:i.redirect_uri});this.exchanges.set(r.state,{appId:r.appId,task:o});try{return await o}finally{this.exchanges.delete(r.state)}}readPending(){const t=this.storage.getItem(this.key);if(!t)return null;const e=xd(JSON.parse(t));if(!e||typeof e.state!="string"||typeof e.appId!="string"||typeof e.expiresAt!="number")throw new Error("Invalid saved WorkBuddy login; sign in again");return e}},V(Yr,"WorkBuddyMiniProgramAuth"),Yr);function xd(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:null}V(xd,"record");function fn(n,t,e="invalid-request"){return{data:null,error:{kind:e,code:n,message:t,status:0}}}V(fn,"failure");function jc(n){return n instanceof Error?n.message:String(n)}V(jc,"describe");var k2=200;function Zf(n,t){const e=Array.from(n);return e.length<=t?n:`${e.slice(0,t).join("")}…`}V(Zf,"truncateMessage");function Yc(n){const t=n.get("error");if(!t)return null;const e=n.get("error_description"),i=e?`oauth provider rejected the request: ${t}: ${e}`:`oauth provider rejected the request: ${t}`;return Zf(i,k2)}V(Yc,"oauthProviderRejectMessage");var Kr,U4=(Kr=class{constructor(t,e,i={}){$(this,"fetch");$(this,"baseUrl");$(this,"sessions");$(this,"storage");$(this,"oauthRelayBaseUrl");$(this,"workBuddyPkce");$(this,"workBuddyMiniProgram");$(this,"workBuddyExchanges",new Map);$(this,"listeners",new Map);$(this,"nextListenerId",1);this.fetch=e,this.baseUrl=`${t.endpoint}${Ol.auth}`,this.oauthRelayBaseUrl=t.oauthRelayBaseUrl,this.storage=w2(i.storage),this.workBuddyPkce=new A4(t.publishableKey),this.sessions=new R4({store:new E4(this.storage,t.publishableKey),refresh:V(s=>this.exchangeRefreshHandle(s),"refresh"),emit:V((s,r)=>this.notify(s,r),"emit"),isCredentialsRejected:V(s=>Ma(s)&&Sd(s),"isCredentialsRejected")}),i.workBuddyMiniProgram&&(this.workBuddyMiniProgram=new D4(t.publishableKey,this.storage,i.workBuddyMiniProgram,s=>this.postForSession(Ye.loginWorkBuddyMiniProgram,s)))}async getAccessToken(){const t=await this.sessions.ensure();return t==null?void 0:t.accessToken}async signInWithWorkBuddyMiniProgram(t){return this.workBuddyMiniProgram?this.workBuddyMiniProgram.signIn(t):gt({kind:"unimplemented",status:0,message:"Use createMiniProgramWorkBuddyCloud for WorkBuddy mini program login"})}async handleWorkBuddyMiniProgramCallback(t){return this.workBuddyMiniProgram?this.workBuddyMiniProgram.handleCallback(t):gt({kind:"unimplemented",status:0,message:"Use createMiniProgramWorkBuddyCloud for WorkBuddy mini program login"})}async signInWithPassword(t){if(!t.password)return gt(Kt("signInWithPassword requires a password"));const e=Ur(t,"signInWithPassword");return e.error?gt(e.error):this.postForSession(Ye.signIn,{username:e.data.username,password:t.password})}async signInWithWechat(t,e){return t?e?this.postForSession(Ye.loginWechat,{code:t,appid:e}):gt(Kt("signInWithWechat requires appid")):gt(Kt("signInWithWechat requires code"))}async signUp(t){const e=Ur(t,"signUp");if(e.error)return gt(e.error);if(!t.verificationToken)return gt(Kt("signUp requires a verificationToken; run sendOtp + verifyOtp first (the provider rejects username+password-only signup)"));const i={verification_token:t.verificationToken};return e.data.kind==="phone"?i.phone_number=e.data.username:i.email=e.data.username,t.password&&(i.password=t.password),this.postForSession(Ye.signUp,i)}async sendOtp(t){const e=Ur(t,"sendOtp");if(e.error)return gt(e.error);const i={};e.data.kind==="phone"?(i.phone_number=e.data.username,i.target="ANY"):(i.email=e.data.username,i.usage="email",t.emailRedirectTo&&(i.email_redirect_to=t.emailRedirectTo));const s=await this.request(Ye.verification,{method:"POST",body:i});if(s.error)return gt(s.error);const r=s.data??{},o=typeof r.verification_id=="string"?r.verification_id:"";return o?Oe({verificationId:o,isExistingUser:r.is_user===!0}):gt(Kt("provider returned no verification_id"))}async signInWithOtp(t){const e=Ur(t,"signInWithOtp");if(e.error)return gt(e.error);const i=await this.sendOtp(t);if(i.error)return gt(i.error);const{verificationId:s,isExistingUser:r}=i.data,o=e.data.kind==="phone"?{phone:e.data.username}:{email:e.data.username};return Oe({verificationId:s,isExistingUser:r,isUser:r,verify:V(({token:a,password:c})=>this.verifyOtp({verificationId:s,token:a,...o,isExistingUser:r,password:c}),"verify")})}async verifyOtp(t){const e=Ur(t,"verifyOtp");if(e.error)return gt(e.error);if(!t.verificationId||!t.token)return gt(Kt("verifyOtp requires verificationId and token"));const i=await this.request(Ye.verificationVerify,{method:"POST",body:{verification_id:t.verificationId,verification_code:t.token}});if(i.error)return gt(i.error);const s=i.data??{},r=typeof s.verification_token=="string"?s.verification_token:"";if(!r)return gt(Kt("provider returned no verification_token"));if(t.isExistingUser)return this.postForSession(Ye.signIn,{username:e.data.username,verification_token:r});const o=e.data.kind==="phone"?{phone:e.data.value,password:t.password}:{email:e.data.value,password:t.password};return this.signUp({...o,verificationToken:r})}async signInWithOAuth(t){if(!this.oauthRelayBaseUrl)return gt(Kt("signInWithOAuth requires oauthRelayBaseUrl"));if(t.provider!=="google"&&t.provider!=="wechat"&&t.provider!=="workbuddy")return gt(Kt("当前 SDK 不支持该登录方式，请检查 SDK 版本与登录配置。"));const e=t.redirectTo??O2();return e?this.startRelayOAuth(t,e):gt(Kt("signInWithOAuth requires redirectTo outside a browser environment"))}parseCallbackQuery(t){try{const e=/^https?:\/\//i.test(t)?new URL(t).search:t;return Oe(new URLSearchParams(e))}catch{return gt(Kt("oauth callback URL is invalid"))}}async handleOAuthCallback(t){const e=this.parseCallbackQuery(t??Kc());if(e.error||!e.data)return gt(e.error??Kt("oauth callback URL is invalid"));const i=e.data,s=Yc(i);if(s)return gt({kind:"unauthenticated",message:s,status:0});const r=i.get("code");if(!r)return Oe(null);const o=i.get("state")??"";if(!o)return gt(Kt("oauth callback requires state"));const a=i.get("provider_id");if(a!=="custom-oauth")return gt(Kt("oauth callback requires provider_id=custom-oauth"));const c={provider_id:a,provider_code:r,state:o,provider_params:{state:o}};return this.postForSession(Ye.signInWithProvider,c)}async handleWechatWebCallback(t){const e=this.parseCallbackQuery(t??Kc());if(e.error||!e.data)return gt(e.error??Kt("oauth callback URL is invalid"));const i=e.data,s=Yc(i);if(s)return gt({kind:"unauthenticated",message:s,status:0});const r=i.get("code");if(!r)return Oe(null);const o=i.get("state")??"";if(!o)return gt(Kt("oauth callback requires state"));const a=i.get("provider");return a&&a!=="wechat"?gt(Kt("wechat callback requires provider=wechat")):i.get("provider_id")==="custom-oauth"?gt(Kt("wechat callback must not use provider_id=custom-oauth")):this.postForSession(Ye.loginWechatWeb,{code:r,state:o})}async handleWorkBuddyCallback(t){const e=this.parseCallbackQuery(t??Kc());if(e.error||!e.data)return gt(e.error??Kt("oauth callback URL is invalid"));const i=e.data,s=i.get("provider");if(s&&s!=="workbuddy")return Oe(null);const r=Yc(i);if(r)return this.workBuddyPkce.clearVerifier(),gt({kind:"unauthenticated",message:r,status:0});const o=i.get("code");if(!o)return Oe(null);const a=i.get("state")??"";if(!a)return gt(Kt("workbuddy callback requires state"));if(i.get("provider_id")==="custom-oauth")return gt(Kt("workbuddy callback must not use provider_id=custom-oauth"));if(this.workBuddyPkce.isConsumed(a))return Oe(null);const c=this.workBuddyExchanges.get(a);if(c)return c;const l=this.workBuddyPkce.readVerifier();if(!l)return gt(Kt("workbuddy callback has no local PKCE verifier; sign in again in this tab"));this.workBuddyPkce.clearVerifier();const h=this.exchangeWorkBuddyCode(o,a,l);this.workBuddyExchanges.set(a,h);try{return await h}finally{this.workBuddyExchanges.delete(a)}}async exchangeWorkBuddyCode(t,e,i){const s=await this.postForSession(Ye.loginWorkBuddy,{code:t,state:e,code_verifier:i});return s.data&&this.workBuddyPkce.markConsumed(e),s}async resetPasswordForEmail(t){if(!t)return gt(Kt("resetPasswordForEmail requires email"));const e=await this.request(Ye.verification,{method:"POST",body:{email:t,usage:"PASSWORD_RESET",target:"USER"}});if(e.error)return gt(e.error);const i=e.data??{},s=typeof i.verification_id=="string"?i.verification_id:"";return s?Oe({updateUser:V(async({nonce:r,password:o})=>{const a=await this.request(Ye.verificationVerify,{method:"POST",body:{verification_id:s,verification_code:r}});if(a.error)return gt(a.error);const c=a.data??{},l=typeof c.verification_token=="string"?c.verification_token:"";if(!l)return gt(Kt("provider returned no verification_token"));const h=await this.request(Ye.resetPassword,{method:"POST",body:{email:t,new_password:o,verification_token:l}});if(h.error)return gt(h.error);const u=await this.signInWithPassword({email:t,password:o});return u.error||this.notify("PASSWORD_RECOVERY",u.data),u},"updateUser")}):gt(Kt("provider returned no verification_id"))}async resetPasswordForOld(t){const e=await this.getAccessToken();if(!e)return gt({kind:"unauthenticated",message:"no active session",status:0});const i=await this.request(Ye.sudo,{method:"POST",token:e,body:{password:t.oldPassword}});if(i.error)return gt(i.error);const s=i.data??{},r=typeof s.sudo_token=="string"?s.sudo_token:"";if(!r)return gt(Kt("provider returned no sudo_token"));const o=await this.request(Ye.userPassword,{method:"PATCH",token:e,body:{sudo_token:r,new_password:t.newPassword}});if(o.error)return gt(o.error);const a=await this.getSession();return a.data?(this.notify("USER_UPDATED",a.data),Oe(a.data)):gt(a.error??{kind:"unauthenticated",message:"no active session",status:0})}async getSession(){try{return Oe(await this.sessions.ensure())}catch(t){return gt(Ma(t)?t:Sa(t))}}async refreshSession(){try{return Oe(await this.sessions.forceRefresh())}catch(t){return gt(Ma(t)?t:Sa(t))}}async getUser(){const t=await this.getAccessToken();if(!t)return gt({kind:"unauthenticated",message:"no active session",status:0});const e=await this.request(Ye.userMe,{method:"GET",token:t});return e.error?(Sd(e.error)&&this.sessions.clear(),gt(e.error)):Oe(L2(e.data))}async signOut(){const t=this.sessions.peek();return t!=null&&t.accessToken&&await this.request(Ye.signOut,{method:"POST",body:{},token:t.accessToken}),this.sessions.clear(),Oe(null)}onAuthStateChange(t){const e=this.nextListenerId++;return this.listeners.set(e,t),Md(t,"INITIAL_SESSION",this.sessions.peek()),()=>void this.listeners.delete(e)}async startRelayOAuth(t,e){let i;try{i=new URL(e)}catch{return gt(Kt("signInWithOAuth requires an absolute redirectTo URL"))}const s=new URL(`${this.oauthRelayBaseUrl}/authorize`);if(s.searchParams.set("provider",t.provider),s.searchParams.set("callback_url",i.toString()),t.provider==="workbuddy"){const r=await this.createWorkBuddyProof();if(r.error||!r.data)return gt(r.error??Kt("signInWithOAuth could not create PKCE"));s.searchParams.set("code_challenge",r.data),s.searchParams.set("code_challenge_method","S256")}return Oe({url:s.toString()})}async createWorkBuddyProof(){if(!A2())return gt(Kt("workbuddy sign-in requires WebCrypto; it is unavailable in this runtime (an insecure http:// origin disables it — serve the app over https)"));if(!this.workBuddyPkce.usable())return gt(Kt("workbuddy sign-in requires sessionStorage to keep the PKCE verifier across the redirect; it is unavailable in this runtime"));let t,e;try{t=P2(),e=await C2(t)}catch(i){return gt(Kt(`workbuddy sign-in could not create a PKCE proof: ${N2(i)}`))}return this.workBuddyPkce.saveVerifier(t)?Oe(e):gt(Kt("workbuddy sign-in could not persist the PKCE verifier"))}async exchangeRefreshHandle(t){const e=await this.request(Ye.token,{method:"POST",body:{grant_type:"refresh_token",refresh_token:t}});if(e.error)throw e.error;return yd(e.data,Date.now())}async postForSession(t,e,i={}){const s=await this.request(t,{method:"POST",body:e,headers:i.headers});if(s.error)return gt(s.error);try{return Oe(this.sessions.commitSignIn(yd(s.data,Date.now())))}catch(r){return gt(Ma(r)?r:Sa(r))}}async request(t,e){const i={...e.headers};e.body!==void 0&&(i["Content-Type"]="application/json"),e.token&&(i.Authorization=`Bearer ${e.token}`);let s;try{s=await this.fetch(this.baseUrl+t,{method:e.method,headers:i,body:e.body===void 0?void 0:JSON.stringify(e.body)})}catch(o){return gt(Sa(o))}const r=await B2(s);return s.ok?Oe(r):gt(I2(s.status,r))}notify(t,e){for(const i of this.listeners.values())Md(i,t,e)}},V(Kr,"AuthModule"),Kr);function Oe(n){return{data:n,error:null}}V(Oe,"ok");function gt(n){return{data:null,error:n}}V(gt,"fail");function Kt(n){return{kind:"invalid-request",message:n,status:0}}V(Kt,"badRequest");function N2(n){return Zf(n instanceof Error?n.message:String(n),k2)}V(N2,"describeError");function Ma(n){return!!n&&typeof n=="object"&&typeof n.kind=="string"}V(Ma,"isCloudError");function Sd(n){return n.kind==="unauthenticated"||n.code==="invalid_grant"}V(Sd,"rejectedCredentials");async function B2(n){const t=await n.text();if(!t)return null;try{return JSON.parse(t)}catch{return{message:t}}}V(B2,"readBody");function Md(n,t,e){try{n(t,e)}catch{}}V(Md,"safeInvoke");function O2(){const n=globalThis.location;return n?n.origin+n.pathname:""}V(O2,"currentPageUrl");function Kc(){var n;return((n=globalThis.location)==null?void 0:n.search)??""}V(Kc,"currentPageSearch");var z2=3,lg=V(n=>Math.min(1e3*2**n,3e4),"getRetryDelay"),F4=[520,503],G2=["GET","HEAD","OPTIONS"],Zr,eu=(Zr=class extends Error{constructor(e){super(e.message);$(this,"details");$(this,"hint");$(this,"code");this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}},V(Zr,"PostgrestError"),Zr);function bd(n,t){return new Promise(e=>{if(t!=null&&t.aborted){e();return}const i=setTimeout(()=>{t==null||t.removeEventListener("abort",s),e()},n);function s(){clearTimeout(i),e()}V(s,"onAbort"),t==null||t.addEventListener("abort",s)})}V(bd,"sleep");function V2(n,t,e,i){return!(!i||e>=z2||!G2.includes(n)||!F4.includes(t))}V(V2,"shouldRetry");var Jr,k4=(Jr=class{constructor(t){$(this,"method");$(this,"url");$(this,"headers");$(this,"schema");$(this,"body");$(this,"shouldThrowOnError",!1);$(this,"signal");$(this,"fetch");$(this,"isMaybeSingle");$(this,"shouldStripNulls");$(this,"urlLengthLimit");$(this,"retryEnabled",!0);this.method=t.method,this.url=t.url,this.headers=new Headers(t.headers),this.schema=t.schema,this.body=t.body,this.shouldThrowOnError=t.shouldThrowOnError??!1,this.signal=t.signal,this.isMaybeSingle=t.isMaybeSingle??!1,this.shouldStripNulls=t.shouldStripNulls??!1,this.urlLengthLimit=t.urlLengthLimit??8e3,this.retryEnabled=t.retry??!0,t.fetch?this.fetch=t.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(t,e){return this.headers=new Headers(this.headers),this.headers.set(t,e),this}retry(t){return this.retryEnabled=t,this}then(t,e){if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const o=this.headers.get("Accept");o==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!o||o==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const i=this.fetch;let r=V(async()=>{var a;let o=0;for(;;){const c={};this.headers.forEach((h,u)=>{c[u]=h}),o>0&&(c["X-Retry-Count"]=String(o));let l;try{l=await i(this.url.toString(),{method:this.method,headers:c,body:JSON.stringify(this.body,(h,u)=>typeof u=="bigint"?u.toString():u),signal:this.signal})}catch(h){if((h==null?void 0:h.name)==="AbortError"||(h==null?void 0:h.code)==="ABORT_ERR"||!G2.includes(this.method))throw h;if(this.retryEnabled&&o<z2){const u=lg(o);o++,await bd(u,this.signal);continue}throw h}if(V2(this.method,l.status,o,this.retryEnabled)){const h=((a=l.headers)==null?void 0:a.get("Retry-After"))??null,u=h!==null?Math.max(0,parseInt(h,10)||0)*1e3:lg(o);await l.text(),o++,await bd(u,this.signal);continue}return await this.processResponse(l)}},"executeWithRetry")();return this.shouldThrowOnError||(r=r.catch(o=>{let a="",c="",l="";const h=o==null?void 0:o.cause;if(h){const d=(h==null?void 0:h.message)??"",f=(h==null?void 0:h.code)??"";a=`${(o==null?void 0:o.name)??"FetchError"}: ${o==null?void 0:o.message}`,a+=`

Caused by: ${(h==null?void 0:h.name)??"Error"}: ${d}`,f&&(a+=` (${f})`),h!=null&&h.stack&&(a+=`
${h.stack}`)}else a=(o==null?void 0:o.stack)??"";const u=this.url.toString().length;return(o==null?void 0:o.name)==="AbortError"||(o==null?void 0:o.code)==="ABORT_ERR"?(l="",c="Request was aborted (timeout or manual cancellation)",u>this.urlLengthLimit&&(c+=`. Note: Your request URL is ${u} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):((h==null?void 0:h.name)==="HeadersOverflowError"||(h==null?void 0:h.code)==="UND_ERR_HEADERS_OVERFLOW")&&(l="",c="HTTP headers exceeded server limits (typically 16KB)",u>this.urlLengthLimit&&(c+=`. Your request URL is ${u} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o==null?void 0:o.name)??"FetchError"}: ${o==null?void 0:o.message}`,details:a,hint:c,code:l},data:null,count:null,status:0,statusText:""}})),r.then(t,e)}async processResponse(t){var a,c,l;let e=null,i=null,s=null,r=t.status,o=t.statusText;if(t.ok){if(this.method!=="HEAD"){const d=await t.text();if(d!=="")if(this.headers.get("Accept")==="text/csv")i=d;else if(this.headers.get("Accept")&&((a=this.headers.get("Accept"))!=null&&a.includes("application/vnd.pgrst.plan+text")))i=d;else try{i=JSON.parse(d)}catch{if(e={message:d},i=null,this.shouldThrowOnError)throw new eu({message:d,details:"",hint:"",code:""})}}const h=(c=this.headers.get("Prefer"))==null?void 0:c.match(/count=(exact|planned|estimated)/),u=(l=t.headers.get("content-range"))==null?void 0:l.split("/");if(h&&u&&u.length>1&&(s=parseInt(u[1])),this.isMaybeSingle&&Array.isArray(i))if(i.length>1){if(e={code:"PGRST116",details:`Results contain ${i.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},i=null,s=null,r=406,o="Not Acceptable",this.shouldThrowOnError)throw new eu({...e,hint:e.hint??""})}else i.length===1?i=i[0]:i=null}else{const h=await t.text();try{e=JSON.parse(h),Array.isArray(e)&&t.status===404&&(i=[],e=null,r=200,o="OK")}catch{t.status===404&&h===""?(r=204,o="No Content"):e={message:h}}if(e&&this.shouldThrowOnError)throw new eu(e)}return{success:e===null,error:e,data:i,count:s,status:r,statusText:o}}returns(){return this}overrideTypes(){return this}},V(Jr,"PostgrestBuilder"),Jr),Qr,N4=(Qr=class extends k4{throwOnError(){return super.throwOnError()}select(t){let e=!1;const i=(t??"*").split("").map(s=>/\s/.test(s)&&!e?"":(s==='"'&&(e=!e),s)).join("");return this.url.searchParams.set("select",i),this.headers.append("Prefer","return=representation"),this}order(t,{ascending:e=!0,nullsFirst:i,foreignTable:s,referencedTable:r=s}={}){const o=r?`${r}.order`:"order",a=this.url.searchParams.get(o);return this.url.searchParams.set(o,`${a?`${a},`:""}${t}.${e?"asc":"desc"}${i===void 0?"":i?".nullsfirst":".nullslast"}`),this}limit(t,{foreignTable:e,referencedTable:i=e}={}){const s=typeof i>"u"?"limit":`${i}.limit`;return this.url.searchParams.set(s,`${t}`),this}range(t,e,{foreignTable:i,referencedTable:s=i}={}){const r=typeof s>"u"?"offset":`${s}.offset`,o=typeof s>"u"?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${t}`),this.url.searchParams.set(o,`${e-t+1}`),this}abortSignal(t){return this.signal=t,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:t=!1,verbose:e=!1,settings:i=!1,buffers:s=!1,wal:r=!1,format:o="text"}={}){const a=[t?"analyze":null,e?"verbose":null,i?"settings":null,s?"buffers":null,r?"wal":null].filter(Boolean).join("|"),c=this.headers.get("Accept")??"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${o}; for="${c}"; options=${a};`),o==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(t){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${t}`),this}},V(Qr,"PostgrestTransformBuilder"),Qr),hg=new RegExp("[,()]"),to,Fr=(to=class extends N4{throwOnError(){return super.throwOnError()}eq(t,e){return this.url.searchParams.append(t,`eq.${e}`),this}neq(t,e){return this.url.searchParams.append(t,`neq.${e}`),this}gt(t,e){return this.url.searchParams.append(t,`gt.${e}`),this}gte(t,e){return this.url.searchParams.append(t,`gte.${e}`),this}lt(t,e){return this.url.searchParams.append(t,`lt.${e}`),this}lte(t,e){return this.url.searchParams.append(t,`lte.${e}`),this}like(t,e){return this.url.searchParams.append(t,`like.${e}`),this}likeAllOf(t,e){return this.url.searchParams.append(t,`like(all).{${e.join(",")}}`),this}likeAnyOf(t,e){return this.url.searchParams.append(t,`like(any).{${e.join(",")}}`),this}ilike(t,e){return this.url.searchParams.append(t,`ilike.${e}`),this}ilikeAllOf(t,e){return this.url.searchParams.append(t,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(t,e){return this.url.searchParams.append(t,`ilike(any).{${e.join(",")}}`),this}regexMatch(t,e){return this.url.searchParams.append(t,`match.${e}`),this}regexIMatch(t,e){return this.url.searchParams.append(t,`imatch.${e}`),this}is(t,e){return this.url.searchParams.append(t,`is.${e}`),this}isDistinct(t,e){return this.url.searchParams.append(t,`isdistinct.${e}`),this}in(t,e){const i=Array.from(new Set(e)).map(s=>typeof s=="string"&&hg.test(s)?`"${s}"`:`${s}`).join(",");return this.url.searchParams.append(t,`in.(${i})`),this}notIn(t,e){const i=Array.from(new Set(e)).map(s=>typeof s=="string"&&hg.test(s)?`"${s}"`:`${s}`).join(",");return this.url.searchParams.append(t,`not.in.(${i})`),this}contains(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cs.{${e.join(",")}}`):this.url.searchParams.append(t,`cs.${JSON.stringify(e)}`),this}containedBy(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cd.{${e.join(",")}}`):this.url.searchParams.append(t,`cd.${JSON.stringify(e)}`),this}rangeGt(t,e){return this.url.searchParams.append(t,`sr.${e}`),this}rangeGte(t,e){return this.url.searchParams.append(t,`nxl.${e}`),this}rangeLt(t,e){return this.url.searchParams.append(t,`sl.${e}`),this}rangeLte(t,e){return this.url.searchParams.append(t,`nxr.${e}`),this}rangeAdjacent(t,e){return this.url.searchParams.append(t,`adj.${e}`),this}overlaps(t,e){return typeof e=="string"?this.url.searchParams.append(t,`ov.${e}`):this.url.searchParams.append(t,`ov.{${e.join(",")}}`),this}textSearch(t,e,{config:i,type:s}={}){let r="";s==="plain"?r="pl":s==="phrase"?r="ph":s==="websearch"&&(r="w");const o=i===void 0?"":`(${i})`;return this.url.searchParams.append(t,`${r}fts${o}.${e}`),this}match(t){return Object.entries(t).filter(([e,i])=>i!==void 0).forEach(([e,i])=>{this.url.searchParams.append(e,`eq.${i}`)}),this}not(t,e,i){return this.url.searchParams.append(t,`not.${e}.${i}`),this}or(t,{foreignTable:e,referencedTable:i=e}={}){const s=i?`${i}.or`:"or";return this.url.searchParams.append(s,`(${t})`),this}filter(t,e,i){return this.url.searchParams.append(t,`${e}.${i}`),this}},V(to,"PostgrestFilterBuilder"),to),eo,B4=(eo=class{constructor(t,{headers:e={},schema:i,fetch:s,urlLengthLimit:r=8e3,retry:o}){$(this,"url");$(this,"headers");$(this,"schema");$(this,"signal");$(this,"fetch");$(this,"urlLengthLimit");$(this,"retry");this.url=t,this.headers=new Headers(e),this.schema=i,this.fetch=s,this.urlLengthLimit=r,this.retry=o}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(t,e){const{head:i=!1,count:s}=e??{},r=i?"HEAD":"GET";let o=!1;const a=(t??"*").split("").map(h=>/\s/.test(h)&&!o?"":(h==='"'&&(o=!o),h)).join(""),{url:c,headers:l}=this.cloneRequestState();return c.searchParams.set("select",a),s&&l.append("Prefer",`count=${s}`),new Fr({method:r,url:c,headers:l,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(t,{count:e,defaultToNull:i=!0}={}){const s="POST",{url:r,headers:o}=this.cloneRequestState();if(e&&o.append("Prefer",`count=${e}`),i||o.append("Prefer","missing=default"),Array.isArray(t)){const a=t.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(a.length>0){const c=[...new Set(a)].map(l=>`"${l}"`);r.searchParams.set("columns",c.join(","))}}return new Fr({method:s,url:r,headers:o,schema:this.schema,body:t,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(t,{onConflict:e,ignoreDuplicates:i=!1,count:s,defaultToNull:r=!0}={}){const o="POST",{url:a,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${i?"ignore":"merge"}-duplicates`),e!==void 0&&a.searchParams.set("on_conflict",e),s&&c.append("Prefer",`count=${s}`),r||c.append("Prefer","missing=default"),Array.isArray(t)){const l=t.reduce((h,u)=>h.concat(Object.keys(u)),[]);if(l.length>0){const h=[...new Set(l)].map(u=>`"${u}"`);a.searchParams.set("columns",h.join(","))}}return new Fr({method:o,url:a,headers:c,schema:this.schema,body:t,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(t,{count:e}={}){const i="PATCH",{url:s,headers:r}=this.cloneRequestState();return e&&r.append("Prefer",`count=${e}`),new Fr({method:i,url:s,headers:r,schema:this.schema,body:t,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:t}={}){const e="DELETE",{url:i,headers:s}=this.cloneRequestState();return t&&s.append("Prefer",`count=${t}`),new Fr({method:e,url:i,headers:s,schema:this.schema,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}},V(eo,"PostgrestQueryBuilder"),eo),Zs,O4=(Zs=class{constructor(t,{headers:e={},schema:i,fetch:s,timeout:r,urlLengthLimit:o=8e3,retry:a}={}){$(this,"url");$(this,"headers");$(this,"schemaName");$(this,"fetch");$(this,"urlLengthLimit");$(this,"retry");this.url=t,this.headers=new Headers(e),this.schemaName=i,this.urlLengthLimit=o;const c=s??globalThis.fetch;r!==void 0&&r>0?this.fetch=(l,h)=>{const u=new AbortController,d=setTimeout(()=>u.abort(),r),f=h==null?void 0:h.signal;if(f){if(f.aborted)return clearTimeout(d),c(l,h);const g=V(()=>{clearTimeout(d),u.abort()},"abortHandler");return f.addEventListener("abort",g,{once:!0}),c(l,{...h,signal:u.signal}).finally(()=>{clearTimeout(d),f.removeEventListener("abort",g)})}return c(l,{...h,signal:u.signal}).finally(()=>clearTimeout(d))}:this.fetch=c,this.retry=a}from(t){if(!t||typeof t!="string"||t.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");const e=new URL(`${this.url}/${t}`);return new B4(e,{headers:new Headers(this.headers),schema:this.schemaName,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}schema(t){return new Zs(this.url,{headers:this.headers,schema:t,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}rpc(t,e={},{head:i=!1,get:s=!1,count:r}={}){let o;const a=new URL(`${this.url}/rpc/${t}`);let c;const l=V(d=>d!==null&&typeof d=="object"&&(!Array.isArray(d)||d.some(l)),"_isObject"),h=i&&Object.values(e).some(l);h?(o="POST",c=e):i||s?(o=i?"HEAD":"GET",Object.entries(e).filter(([d,f])=>f!==void 0).map(([d,f])=>[d,Array.isArray(f)?`{${f.join(",")}}`:`${f}`]).forEach(([d,f])=>{a.searchParams.append(d,f)})):(o="POST",c=e);const u=new Headers(this.headers);return h?u.set("Prefer",r?`count=${r},return=minimal`:"return=minimal"):r&&u.set("Prefer",`count=${r}`),new Fr({method:o,url:a,headers:u,schema:this.schemaName,body:c,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}},V(Zs,"PostgrestClient"),Zs),no,z4=(no=class{constructor(t,e){$(this,"client");$(this,"from");$(this,"rpc");this.client=new O4(`${t.endpoint}${Ol.database}`,{fetch:e}),this.from=this.client.from.bind(this.client),this.rpc=this.client.rpc.bind(this.client)}get url(){return this.client.url}},V(no,"WorkBuddyDatabaseModule"),no);function H2(n,t){return new z4(n,t)}V(H2,"createDatabaseModule");var io,ci=(io=class extends Error{constructor(e,i={}){const s=typeof e=="string"?{message:e,type:"server_error",param:null,code:null}:e;super(s.message);$(this,"error");$(this,"status");$(this,"requestId");$(this,"retryAfterMs");this.name="CloudOpenAIError",this.error=s,this.status=i.status,this.requestId=i.requestId,this.retryAfterMs=i.retryAfterMs,i.cause!==void 0&&("cause"in this||Object.defineProperty(this,"cause",{value:i.cause,writable:!1,enumerable:!1,configurable:!1}))}},V(io,"CloudOpenAIError"),io);function W2(n){if(!n)return;const t=n.trim(),e=Number(t);if(!isNaN(e)&&e>=0&&Number.isInteger(e))return e*1e3;const i=Date.parse(t);if(!isNaN(i)){const s=i-Date.now();return s>0?s:0}}V(W2,"parseRetryAfter");function fe(...n){return n.find(t=>typeof t=="string"&&t.length>0)}V(fe,"stringField");function ze(...n){return n.find(t=>typeof t=="number"&&Number.isFinite(t))}V(ze,"numberField");function rn(...n){return n.find(t=>typeof t=="boolean")}V(rn,"booleanField");function Ed(...n){for(const t of n){if(typeof t=="number"&&Number.isFinite(t))return t;if(t!==null&&typeof t=="object"&&!Array.isArray(t))return X2(t)}}V(Ed,"contextWindowField");function X2(n){const t={};for(const[e,i]of Object.entries(n)){if(e==="supportedLengths"){Array.isArray(i)&&(t.supportedLengths=i.filter(s=>typeof s=="number"&&Number.isFinite(s)));continue}if(e==="defaultLength"){typeof i=="number"&&Number.isFinite(i)&&(t.defaultLength=i);continue}Object.defineProperty(t,e,{value:i,writable:!0,enumerable:!0,configurable:!0})}return t}V(X2,"normalizeContextWindowObject");function wd(n){if(!n||typeof n!="object")return;const t=n,e=Array.isArray(t.input)?t.input.filter(s=>typeof s=="string"):void 0,i=Array.isArray(t.output)?t.output.filter(s=>typeof s=="string"):void 0;return e!=null&&e.length||i!=null&&i.length?{...e!=null&&e.length?{input:e}:{},...i!=null&&i.length?{output:i}:{}}:void 0}V(wd,"modalitiesField");function Td(n){if(!n||typeof n!="object")return;const e=Object.entries(n).filter(([,i])=>typeof i=="boolean");return e.length?Object.fromEntries(e):void 0}V(Td,"capabilitiesField");function Ad(n){if(!n||typeof n!="object")return;const t=n,e={...fe(t.currency)?{currency:t.currency}:{},...ze(t.inputPerMillionTokens)!==void 0?{inputPerMillionTokens:t.inputPerMillionTokens}:{},...ze(t.outputPerMillionTokens)!==void 0?{outputPerMillionTokens:t.outputPerMillionTokens}:{},...fe(t.displayText)?{displayText:t.displayText}:{}};return Object.keys(e).length?e:void 0}V(Ad,"pricingField");function Pd(n){if(!n||typeof n!="object")return;const t=n,e={},i=fe(t.effort);i!==void 0&&(e.effort=i);const s=fe(t.defaultEffort);s!==void 0&&(e.defaultEffort=s),Array.isArray(t.supportedEfforts)&&(e.supportedEfforts=t.supportedEfforts.filter(a=>typeof a=="string"));const r=fe(t.summary);r!==void 0&&(r==="auto"||r==="concise"||r==="detailed")&&(e.summary=r);const o=rn(t.canDisableThinking);return o!==void 0&&(e.canDisableThinking=o),Object.keys(e).length>0?e:void 0}V(Pd,"reasoningField");function q2(n){const t=fe(n.id,n.ID);if(!t)return null;const e=rn(n.enabled,n.Enabled),i=rn(n.disabled,n.Disabled);let s,r;return e!==void 0?(s=e,i!==void 0&&(r=i)):i!==void 0?(r=i,s=!i):s=!0,{id:t,name:fe(n.name,n.Name)??t,...fe(n.provider,n.Provider)?{provider:fe(n.provider,n.Provider)}:{},...fe(n.vendor,n.Vendor)?{vendor:fe(n.vendor,n.Vendor)}:{},...fe(n.family,n.Family)?{family:fe(n.family,n.Family)}:{},...fe(n.version,n.Version)?{version:fe(n.version,n.Version)}:{},...fe(n.description,n.Description)?{description:fe(n.description,n.Description)}:{},...fe(n.descriptionZh,n.DescriptionZh)?{descriptionZh:fe(n.descriptionZh,n.DescriptionZh)}:{},...fe(n.descriptionEn,n.DescriptionEn)?{descriptionEn:fe(n.descriptionEn,n.DescriptionEn)}:{},...fe(n.iconUrl,n.IconURL)?{iconUrl:fe(n.iconUrl,n.IconURL)}:{},...Ed(n.contextWindow,n.ContextWindow)!==void 0?{contextWindow:Ed(n.contextWindow,n.ContextWindow)}:{},...ze(n.maxInputTokens,n.MaxInputTokens)!==void 0?{maxInputTokens:ze(n.maxInputTokens,n.MaxInputTokens)}:{},...ze(n.maxOutputTokens,n.MaxOutputTokens)!==void 0?{maxOutputTokens:ze(n.maxOutputTokens,n.MaxOutputTokens)}:{},...wd(n.modalities??n.Modalities)?{modalities:wd(n.modalities??n.Modalities)}:{},...Td(n.capabilities??n.Capabilities)?{capabilities:Td(n.capabilities??n.Capabilities)}:{},enabled:s,...r!==void 0?{disabled:r}:{},...rn(n.isDefault,n.IsDefault)!==void 0?{isDefault:rn(n.isDefault,n.IsDefault)}:{},...ze(n.sortOrder,n.SortOrder)!==void 0?{sortOrder:ze(n.sortOrder,n.SortOrder)}:{},...Ad(n.pricing??n.Pricing)?{pricing:Ad(n.pricing??n.Pricing)}:{},...fe(n.credits,n.Credits)?{credits:fe(n.credits,n.Credits)}:{},...ze(n.maxAllowedSize,n.MaxAllowedSize)!==void 0?{maxAllowedSize:ze(n.maxAllowedSize,n.MaxAllowedSize)}:{},...rn(n.disabledMultimodal,n.DisabledMultimodal)!==void 0?{disabledMultimodal:rn(n.disabledMultimodal,n.DisabledMultimodal)}:{},...rn(n.supportsImages,n.SupportsImages)!==void 0?{supportsImages:rn(n.supportsImages,n.SupportsImages)}:{},...rn(n.supportsToolCall,n.SupportsToolCall)!==void 0?{supportsToolCall:rn(n.supportsToolCall,n.SupportsToolCall)}:{},...rn(n.supportsReasoning,n.SupportsReasoning)!==void 0?{supportsReasoning:rn(n.supportsReasoning,n.SupportsReasoning)}:{},...rn(n.onlyReasoning,n.OnlyReasoning)!==void 0?{onlyReasoning:rn(n.onlyReasoning,n.OnlyReasoning)}:{},...Pd(n.reasoning??n.Reasoning)?{reasoning:Pd(n.reasoning??n.Reasoning)}:{},...ze(n.temperature,n.Temperature)!==void 0?{temperature:ze(n.temperature,n.Temperature)}:{},...ze(n.top_k,n.Top_K)!==void 0?{top_k:ze(n.top_k,n.Top_K)}:{},...ze(n.top_p,n.Top_P)!==void 0?{top_p:ze(n.top_p,n.Top_P)}:{},...ze(n.repetition_penalty,n.Repetition_Penalty)!==void 0?{repetition_penalty:ze(n.repetition_penalty,n.Repetition_Penalty)}:{}}}V(q2,"normalizeModel");function G4(n){return n.name||n.id}V(G4,"getModelDisplayName");function V4(n,t){var e;return(e=n.capabilities)==null?void 0:e[t]}V(V4,"getModelCapability");var so,H4=(so=class{constructor(t,e){$(this,"baseUrl");$(this,"fetch");this.baseUrl=t,this.fetch=e}async list(t){let e;try{e=await this.fetch(`${this.baseUrl}/models`,{method:"GET",headers:{Accept:"application/json"},signal:t})}catch(a){throw a instanceof Error&&a.name==="AbortError"?a:new ci({message:`Network error: ${(a==null?void 0:a.message)??"unknown"}`,type:"server_error",param:null,code:"gateway_network_error"},{cause:a})}if(!e.ok)throw await Jf(e);const i=await e.text();let s;try{s=JSON.parse(i)}catch{throw new ci({message:"Failed to parse models response: invalid JSON",type:"server_error",param:null,code:"gateway_invalid_response"})}const r=Array.isArray(s)?s:Array.isArray(s==null?void 0:s.data)?s.data:[],o=[];for(const a of r){const c=q2(a);c&&o.push(c)}return o}},V(so,"ModelsAPI"),so);async function Jf(n){const t=await n.text().catch(()=>"");let e;try{const r=JSON.parse(t);if(r&&typeof r=="object"&&r.error){const o=r.error;e={message:typeof o.message=="string"?o.message:`HTTP ${n.status}`,type:typeof o.type=="string"?o.type:"server_error",param:o.param===void 0?null:o.param,code:o.code===void 0?null:o.code}}else e={message:typeof r=="string"?r:`HTTP ${n.status}`,type:"server_error",param:null,code:null}}catch{e={message:t||`HTTP ${n.status}`,type:"server_error",param:null,code:null}}const i=n.headers.get("x-request-id")??void 0,s=W2(n.headers.get("retry-after"));return new ci(e,{status:n.status,requestId:i,retryAfterMs:s})}V(Jf,"httpError");var ro,W4=(ro=class{constructor(){$(this,"codePoint",0);$(this,"bytesNeeded",0);$(this,"bytesSeen",0);$(this,"lowerBoundary",128);$(this,"upperBoundary",191);$(this,"bomSeen",!1);$(this,"streaming",!1)}resetSequence(){this.codePoint=0,this.bytesNeeded=0,this.bytesSeen=0,this.lowerBoundary=128,this.upperBoundary=191}decode(t=new Uint8Array,e={}){this.streaming||(this.resetSequence(),this.bomSeen=!1),this.streaming=e.stream===!0;let i="";const s=V(r=>{!this.bomSeen&&(this.bomSeen=!0,r===65279)||(i+=String.fromCodePoint(r))},"emit");for(let r=0;r<t.length;r++){const o=t[r];if(this.bytesNeeded===0){o<=127?s(o):o>=194&&o<=223?(this.bytesNeeded=1,this.codePoint=o&31):o>=224&&o<=239?(this.bytesNeeded=2,this.codePoint=o&15,o===224&&(this.lowerBoundary=160),o===237&&(this.upperBoundary=159)):o>=240&&o<=244?(this.bytesNeeded=3,this.codePoint=o&7,o===240&&(this.lowerBoundary=144),o===244&&(this.upperBoundary=143)):s(65533);continue}if(o<this.lowerBoundary||o>this.upperBoundary){this.resetSequence(),s(65533),r--;continue}this.lowerBoundary=128,this.upperBoundary=191,this.codePoint=this.codePoint<<6|o&63,this.bytesSeen++,this.bytesSeen===this.bytesNeeded&&(s(this.codePoint),this.resetSequence())}return!this.streaming&&this.bytesNeeded>0&&(s(65533),this.resetSequence()),i}},V(ro,"Utf8Decoder"),ro),oo,X4=(oo=class{constructor(){$(this,"event",null);$(this,"dataParts",[])}decode(t){let e=t;if(e.endsWith("\r")&&(e=e.slice(0,-1)),e===""){if(this.event===null&&this.dataParts.length===0)return null;const o={event:this.event,data:this.dataParts.join(`
`)};return this.event=null,this.dataParts=[],o}if(e.startsWith(":"))return null;const i=e.indexOf(":");let s,r;if(i===-1)s=e,r="";else{s=e.slice(0,i);let o=e.slice(i+1);o.startsWith(" ")&&(o=o.slice(1)),r=o}return s==="event"?this.event=r:s==="data"&&this.dataParts.push(r),null}flush(){if(this.event===null&&this.dataParts.length===0)return null;const t={event:this.event,data:this.dataParts.join(`
`)};return this.event=null,this.dataParts=[],t}},V(oo,"SSEDecoder"),oo),ao,q4=(ao=class{constructor(){$(this,"buffer",new Uint8Array);$(this,"decoder");this.decoder=typeof TextDecoder>"u"?new W4:new TextDecoder("utf-8")}decode(t){const e=new Uint8Array(this.buffer.length+t.length);e.set(this.buffer),e.set(t,this.buffer.length),this.buffer=e;const i=[];let s=0;for(let r=0;r<this.buffer.length;r++)if(this.buffer[r]===10||this.buffer[r]===13){const o=this.buffer.subarray(s,r),a=this.decoder.decode(o,{stream:!0});i.push(a),this.buffer[r]===13&&r+1<this.buffer.length&&this.buffer[r+1]===10&&r++,s=r+1}return s>0&&(this.buffer=this.buffer.slice(s)),i}flush(){if(this.buffer.length===0){const e=this.decoder.decode();return e?[e]:[]}const t=this.decoder.decode(this.buffer,{stream:!1});return this.buffer=new Uint8Array,t?[t]:[]}},V(ao,"LineDecoder"),ao),$4="[DONE]";async function*$2(n,t){const e=new X4,i=new q4,s=n.getReader();let r=!1;const o=V(()=>{r=!0,s.cancel().catch(()=>{})},"onAbort");if(t){if(t.aborted)return;t.addEventListener("abort",o,{once:!0})}try{for(;;){if(r)return;let c;try{c=await s.read()}catch(u){if(r||u instanceof Error&&u.name==="AbortError")return;throw u}const{done:l,value:h}=c;if(l)break;for(const u of i.decode(h)){const d=e.decode(u);d&&(yield d)}}for(const c of i.flush()){const l=e.decode(c);l&&(yield l)}const a=e.flush();a&&(yield a)}finally{t&&t.removeEventListener("abort",o);try{s.releaseLock()}catch{}}}V($2,"iterSSEEvents");function j2(n,t){const e=t?{requestId:t}:{};try{const i=JSON.parse(n);if(i&&typeof i=="object"){const s=i.error??i;if(s&&typeof s=="object")return new ci({message:typeof s.message=="string"?s.message:"Stream error",type:typeof s.type=="string"?s.type:"server_error",param:s.param===void 0?null:s.param,code:s.code===void 0?null:s.code},e)}}catch{}return new ci({message:n||"Stream error",type:"server_error",param:null,code:null},e)}V(j2,"extractSSEError");var co,j4=(co=class{constructor(t,e){$(this,"baseUrl");$(this,"fetch");this.baseUrl=t,this.fetch=e}create(t){if(t.stream!==!0)throw new ci({message:"stream must be true; non-streaming chat completions are not supported",type:"invalid_request_error",param:"stream",code:"request_stream_required"});return this.createStreaming(t)}async*createStreaming(t){const{signal:e,conversationId:i,...s}=t;s.stream=!0;let r;try{r=await this.fetch(`${this.baseUrl}/chat/completions`,{method:"POST",headers:{Accept:"text/event-stream","Content-Type":"application/json",...i!==void 0?{"X-Conversation-ID":i}:{}},body:JSON.stringify(s),signal:e})}catch(l){if(l instanceof Error&&l.name==="AbortError")return;throw new ci({message:`Network error: ${(l==null?void 0:l.message)??"unknown"}`,type:"server_error",param:null,code:"gateway_network_error"},{cause:l})}if(!r.ok)throw await Jf(r);if(!r.body)throw new ci({message:"Response body is empty — streaming not supported",type:"server_error",param:null,code:"gateway_invalid_response"},{requestId:r.headers.get("x-request-id")??void 0});const o=r.headers.get("x-request-id")??void 0;let a=!1,c=!1;try{for await(const l of $2(r.body,e)){if(l.event==="error")throw c=!0,j2(l.data,o);if(l.event===null||l.event===""){if(l.data===$4){a=!0;return}if(!l.data)continue;let h;try{h=JSON.parse(l.data)}catch{throw c=!0,new ci({message:`Failed to parse SSE data: ${l.data}`,type:"server_error",param:null,code:"gateway_invalid_response"},{requestId:o})}if(h&&typeof h=="object"&&"error"in h){c=!0;const u=h.error;throw new ci({message:typeof(u==null?void 0:u.message)=="string"?u.message:"Stream error",type:typeof(u==null?void 0:u.type)=="string"?u.type:"server_error",param:(u==null?void 0:u.param)===void 0?null:u.param,code:(u==null?void 0:u.code)===void 0?null:u.code},{requestId:o})}yield h}}}catch(l){if(l instanceof Error&&l.name==="AbortError")return;throw c=!0,l}if(!a&&!c&&!(e!=null&&e.aborted))throw new ci({message:"流式响应中断。",type:"server_error",param:null,code:"gateway_stream_interrupted"},{requestId:o})}},V(co,"ChatCompletionsAPI"),co),lo,Y4=(lo=class{constructor(t,e){$(this,"fetch");$(this,"baseUrl");$(this,"models");$(this,"chat");this.fetch=e,this.baseUrl=`${t.endpoint}${Ol.llm}`,this.models=new H4(this.baseUrl,this.fetch),this.chat={completions:new j4(this.baseUrl,this.fetch)}}},V(lo,"LlmModule"),lo),ho,Qf=(ho=class extends Error{constructor(e,i="storage",s,r){super(e);$(this,"__isStorageError",!0);$(this,"namespace");$(this,"status");$(this,"statusCode");this.namespace=i,this.name=i==="vectors"?"StorageVectorsError":"StorageError",this.status=s,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}},V(ho,"StorageError"),ho);function Ka(n){return typeof n=="object"&&n!==null&&"__isStorageError"in n}V(Ka,"isStorageError");var uo,Cd=(uo=class extends Qf{constructor(e,i,s,r="storage",o){super(e,r,i,s);$(this,"status");$(this,"statusCode");$(this,"code");this.name=r==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=i,this.statusCode=s,this.code=o}toJSON(){return{...super.toJSON(),code:this.code}}},V(uo,"StorageApiError"),uo),fo,Y2=(fo=class extends Qf{constructor(e,i,s="storage"){super(e,s);$(this,"originalError");this.name=s==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=i}},V(fo,"StorageUnknownError"),fo);function Na(n,t,e){const i={...n},s=t.toLowerCase();for(const r of Object.keys(i))r.toLowerCase()===s&&delete i[r];return i[s]=e,i}V(Na,"setHeader");function K2(n){const t={};for(const[e,i]of Object.entries(n))t[e.toLowerCase()]=i;return t}V(K2,"normalizeHeaders");var K4=V(n=>n?(...t)=>n(...t):(...t)=>fetch(...t),"resolveFetch"),Z4=V(n=>{if(typeof n!="object"||n===null)return!1;const t=Object.getPrototypeOf(n);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in n)&&!(Symbol.iterator in n)},"isPlainObject"),Rd=V(n=>{if(Array.isArray(n))return n.map(e=>Rd(e));if(typeof n=="function"||n!==Object(n))return n;const t={};return Object.entries(n).forEach(([e,i])=>{const s=e.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));t[s]=Rd(i)}),t},"recursiveToCamel"),J4=V(n=>n.split("/").map(encodeURIComponent).join("/"),"encodeStoragePath"),ug=V(n=>{if(typeof n=="object"&&n!==null){const t=n;if(typeof t.msg=="string")return t.msg;if(typeof t.message=="string")return t.message;if(typeof t.error_description=="string")return t.error_description;if(typeof t.error=="string")return t.error;if(typeof t.error=="object"&&t.error!==null){const e=t.error;if(typeof e.message=="string")return e.message}}return JSON.stringify(n)},"_getErrorMessage"),Q4=V(async(n,t,e,i)=>{if(n!==null&&typeof n=="object"&&"json"in n&&typeof n.json=="function"){const r=n;let o=parseInt(String(r.status),10);Number.isFinite(o)||(o=500),r.json().then(a=>{const c=(a==null?void 0:a.statusCode)||(a==null?void 0:a.code)||o+"";t(new Cd(ug(a),o,c,i,a==null?void 0:a.code))}).catch(()=>{const a=o+"",c=r.statusText||`HTTP ${o} error`;t(new Cd(c,o,a,i))})}else t(new Y2(ug(n),n,i))},"handleError"),tA=V((n,t,e,i)=>{const s={method:n,headers:(t==null?void 0:t.headers)||{}};if(n==="GET"||n==="HEAD"||!i)return{...s,...e};if(Z4(i)){const r=(t==null?void 0:t.headers)||{};let o;for(const[a,c]of Object.entries(r))a.toLowerCase()==="content-type"&&(o=c);s.headers=Na(r,"Content-Type",o??"application/json"),s.body=JSON.stringify(i)}else s.body=i;return t!=null&&t.duplex&&(s.duplex=t.duplex),{...s,...e}},"_getRequestParams");async function kr(n,t,e,i,s,r,o){return new Promise((a,c)=>{n(e,tA(t,i,s,r)).then(l=>{if(!l.ok)throw l;if(i!=null&&i.noResolveJson)return l;if(o==="vectors"){const h=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!h||!h.includes("application/json"))return{}}return l.json()}).then(l=>a(l)).catch(l=>Q4(l,c,i,o))})}V(kr,"_handleRequest");function Z2(n="storage"){return{get:V(async(t,e,i,s)=>kr(t,"GET",e,i,s,void 0,n),"get"),post:V(async(t,e,i,s,r)=>kr(t,"POST",e,s,r,i,n),"post"),put:V(async(t,e,i,s,r)=>kr(t,"PUT",e,s,r,i,n),"put"),head:V(async(t,e,i,s)=>kr(t,"HEAD",e,{...i,noResolveJson:!0},s,void 0,n),"head"),remove:V(async(t,e,i,s,r)=>kr(t,"DELETE",e,s,r,i,n),"remove")}}V(Z2,"createFetchApi");var eA=Z2("storage"),{get:dg,post:fs,put:fg,head:nA,remove:pg}=eA,po,iA=(po=class{constructor(t,e={},i,s="storage"){$(this,"url");$(this,"headers");$(this,"fetch");$(this,"shouldThrowOnError",!1);$(this,"namespace");this.url=t,this.headers=K2(e),this.fetch=K4(i),this.namespace=s}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(t,e){return this.headers=Na(this.headers,t,e),this}async handleOperation(t){try{return{data:await t(),error:null}}catch(e){if(this.shouldThrowOnError)throw e;if(Ka(e))return{data:null,error:e};throw e}}},V(po,"BaseApiClient"),po),Mg,mo,sA=(Mg=Symbol.toStringTag,mo=class{constructor(t,e){$(this,"downloadFn");$(this,"shouldThrowOnError");$(this,Mg,"StreamDownloadBuilder");$(this,"promise",null);this.downloadFn=t,this.shouldThrowOnError=e}then(t,e){return this.getPromise().then(t,e)}catch(t){return this.getPromise().catch(t)}finally(t){return this.getPromise().finally(t)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){try{return{data:(await this.downloadFn()).body,error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(Ka(t))return{data:null,error:t};throw t}}},V(mo,"StreamDownloadBuilder"),mo),bg,go,rA=(bg=Symbol.toStringTag,go=class{constructor(t,e){$(this,"downloadFn");$(this,"shouldThrowOnError");$(this,bg,"BlobDownloadBuilder");$(this,"promise",null);this.downloadFn=t,this.shouldThrowOnError=e}asStream(){return new sA(this.downloadFn,this.shouldThrowOnError)}then(t,e){return this.getPromise().then(t,e)}catch(t){return this.getPromise().catch(t)}finally(t){return this.getPromise().finally(t)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){try{return{data:await(await this.downloadFn()).blob(),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(Ka(t))return{data:null,error:t};throw t}}},V(go,"BlobDownloadBuilder"),go),nu={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},mg={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1},_o,oA=(_o=class extends iA{constructor(e,i={},s,r){super(e,i,r,"storage");$(this,"bucketId");this.bucketId=s}async uploadOrUpdate(e,i,s,r){return this.handleOperation(async()=>{let o;const a={...mg,...r};let c={...this.headers,...e==="POST"&&{"x-upsert":String(a.upsert)}};const l=a.metadata;if(typeof Blob<"u"&&s instanceof Blob?(o=new FormData,o.append("cacheControl",a.cacheControl),l&&o.append("metadata",this.encodeMetadata(l)),o.append("",s)):typeof FormData<"u"&&s instanceof FormData?(o=s,o.has("cacheControl")||o.append("cacheControl",a.cacheControl),l&&!o.has("metadata")&&o.append("metadata",this.encodeMetadata(l))):(o=s,c["cache-control"]=`max-age=${a.cacheControl}`,c["content-type"]=a.contentType,l&&(c["x-metadata"]=this.toBase64(this.encodeMetadata(l))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!a.duplex&&(a.duplex="half")),r!=null&&r.headers)for(const[f,g]of Object.entries(r.headers))c=Na(c,f,g);const h=this._removeEmptyFolders(i),u=this._getFinalPath(h),d=await(e=="PUT"?fg:fs)(this.fetch,`${this.url}/object/${u}`,o,{headers:c,...a!=null&&a.duplex?{duplex:a.duplex}:{}});return{path:h,id:d.Id,fullPath:d.Key}})}async upload(e,i,s){return this.uploadOrUpdate("POST",e,i,s)}async uploadToSignedUrl(e,i,s,r){const o=this._removeEmptyFolders(e),a=this._getFinalPath(o),c=new URL(this.url+`/object/upload/sign/${a}`);return c.searchParams.set("token",i),this.handleOperation(async()=>{let l;const h={...mg,...r};let u={...this.headers,"x-upsert":String(h.upsert)};const d=h.metadata;if(typeof Blob<"u"&&s instanceof Blob?(l=new FormData,l.append("cacheControl",h.cacheControl),d&&l.append("metadata",this.encodeMetadata(d)),l.append("",s)):typeof FormData<"u"&&s instanceof FormData?(l=s,l.has("cacheControl")||l.append("cacheControl",h.cacheControl),d&&!l.has("metadata")&&l.append("metadata",this.encodeMetadata(d))):(l=s,u["cache-control"]=`max-age=${h.cacheControl}`,u["content-type"]=h.contentType,d&&(u["x-metadata"]=this.toBase64(this.encodeMetadata(d))),(typeof ReadableStream<"u"&&l instanceof ReadableStream||l&&typeof l=="object"&&"pipe"in l&&typeof l.pipe=="function")&&!h.duplex&&(h.duplex="half")),r!=null&&r.headers)for(const[g,_]of Object.entries(r.headers))u=Na(u,g,_);const f=await fg(this.fetch,c.toString(),l,{headers:u,...h!=null&&h.duplex?{duplex:h.duplex}:{}});return{path:o,fullPath:f.Key}})}async createSignedUploadUrl(e,i){return this.handleOperation(async()=>{let s=this._getFinalPath(e);const r={...this.headers};i!=null&&i.upsert&&(r["x-upsert"]="true");const o=await fs(this.fetch,`${this.url}/object/upload/sign/${s}`,{},{headers:r}),a=new URL(this.url+o.url),c=a.searchParams.get("token");if(!c)throw new Qf("No token returned by API");return{signedUrl:a.toString(),path:e,token:c}})}async update(e,i,s){return this.uploadOrUpdate("PUT",e,i,s)}async move(e,i,s){return this.handleOperation(async()=>await fs(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:i,destinationBucket:s==null?void 0:s.destinationBucket},{headers:this.headers}))}async copy(e,i,s){return this.handleOperation(async()=>({path:(await fs(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:i,destinationBucket:s==null?void 0:s.destinationBucket},{headers:this.headers})).Key}))}async createSignedUrl(e,i,s){return this.handleOperation(async()=>{let r=this._getFinalPath(e);const o=typeof(s==null?void 0:s.transform)=="object"&&s.transform!==null&&Object.keys(s.transform).length>0;let a=await fs(this.fetch,`${this.url}/object/sign/${r}`,{expiresIn:i,...o?{transform:s.transform}:{}},{headers:this.headers});const c=new URLSearchParams;s!=null&&s.download&&c.set("download",s.download===!0?"":s.download),(s==null?void 0:s.cacheNonce)!=null&&c.set("cacheNonce",String(s.cacheNonce));const l=c.toString();return{signedUrl:encodeURI(`${this.url}${a.signedURL}${l?`&${l}`:""}`)}})}async createSignedUrls(e,i,s){return this.handleOperation(async()=>{const r=await fs(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:i,paths:e},{headers:this.headers}),o=new URLSearchParams;s!=null&&s.download&&o.set("download",s.download===!0?"":s.download),(s==null?void 0:s.cacheNonce)!=null&&o.set("cacheNonce",String(s.cacheNonce));const a=o.toString();return r.map(c=>({...c,signedUrl:c.signedURL?encodeURI(`${this.url}${c.signedURL}${a?`&${a}`:""}`):null}))})}download(e,i,s){const o=typeof(i==null?void 0:i.transform)=="object"&&i.transform!==null&&Object.keys(i.transform).length>0?"render/image/authenticated":"object",a=new URLSearchParams;i!=null&&i.transform&&this.applyTransformOptsToQuery(a,i.transform),(i==null?void 0:i.cacheNonce)!=null&&a.set("cacheNonce",String(i.cacheNonce));const c=a.toString(),l=this._getFinalPath(e),h=V(()=>dg(this.fetch,`${this.url}/${o}/${l}${c?`?${c}`:""}`,{headers:this.headers,noResolveJson:!0},s),"downloadFn");return new rA(h,this.shouldThrowOnError)}async info(e){const i=this._getFinalPath(e);return this.handleOperation(async()=>{const s=await dg(this.fetch,`${this.url}/object/info/${i}`,{headers:this.headers});return Rd(s)})}async exists(e){var s;const i=this._getFinalPath(e);try{return await nA(this.fetch,`${this.url}/object/${i}`,{headers:this.headers}),{data:!0,error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(Ka(r)){const o=r instanceof Cd?r.status:r instanceof Y2?(s=r.originalError)==null?void 0:s.status:void 0;if(o!==void 0&&[400,404].includes(o))return{data:!1,error:r}}throw r}}getPublicUrl(e,i){const s=this._getFinalPath(e),r=new URLSearchParams;i!=null&&i.download&&r.set("download",i.download===!0?"":i.download),i!=null&&i.transform&&this.applyTransformOptsToQuery(r,i.transform),(i==null?void 0:i.cacheNonce)!=null&&r.set("cacheNonce",String(i.cacheNonce));const o=r.toString(),c=typeof(i==null?void 0:i.transform)=="object"&&i.transform!==null&&Object.keys(i.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${c}/public/${s}`)+(o?`?${o}`:"")}}}async remove(e){return this.handleOperation(async()=>await pg(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}))}async purgeCache(e,i,s){return this.handleOperation(async()=>{const r=J4(this._getFinalPath(e)),o=new URLSearchParams;i!=null&&i.transformations&&o.set("transformations","true");const a=o.toString();return await pg(this.fetch,`${this.url}/cdn/${r}${a?`?${a}`:""}`,{},{headers:this.headers},s)})}async list(e,i,s){return this.handleOperation(async()=>{const r=i!=null&&i.sortBy?{...nu.sortBy,...i.sortBy}:nu.sortBy,o={...nu,...i,sortBy:r,prefix:e||""};return await fs(this.fetch,`${this.url}/object/list/${this.bucketId}`,o,{headers:this.headers},s)})}async listV2(e,i){return this.handleOperation(async()=>{const s={...e};return await fs(this.fetch,`${this.url}/object/list-v2/${this.bucketId}`,s,{headers:this.headers},i)})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,"")}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(e,i){return i.width&&e.set("width",i.width.toString()),i.height&&e.set("height",i.height.toString()),i.resize&&e.set("resize",i.resize),i.format&&e.set("format",i.format),i.quality&&e.set("quality",i.quality.toString()),e}},V(_o,"StorageFileApi"),_o),aA="2.112.3",cA={"X-Client-Info":`storage-js/${aA}`},Nc="runtime",gg=600,_g=3600,vo,xn=(vo=class extends Error{constructor(t){super(t),this.name="CloudStoragePathError"}},V(vo,"CloudStoragePathError"),vo),Eg,yo,lA=(Eg=Symbol.toStringTag,yo=class{constructor(t,e){$(this,"blob");$(this,"stream");$(this,Eg,"WorkBuddyStorageDownload");this.blob=t,this.stream=e}asStream(){return this.stream()}then(t,e){return this.blob().then(t,e)}catch(t){return this.blob().catch(t)}finally(t){return this.blob().finally(t)}},V(yo,"WorkBuddyStorageDownload"),yo),xo,vg=(xo=class{constructor(t){$(this,"fileApi");this.fileApi=t}upload(t,e,i){return pn(this.fileApi.upload(on(t),e,i))}update(t,e,i){return pn(this.fileApi.update(on(t),e,i))}list(t="",e){return pn(this.fileApi.list(Id(t),e))}listPage(t){return pn(this.fileApi.listV2({...t,prefix:Id((t==null?void 0:t.prefix)??"")}))}info(t){return pn(this.fileApi.info(on(t)))}async exists(t){const e=await this.fileApi.exists(on(t));return e.error?{data:null,error:tp(e.error)}:{data:e.data,error:null}}download(t){const e=this.fileApi.download(on(t));return new lA(()=>pn(e),()=>pn(e.asStream()))}remove(t){if(t.length===0)throw new xn("remove requires at least one object path.");return pn(this.fileApi.remove(t.map(on)))}copy(t,e){return pn(this.fileApi.copy(on(t),on(e)))}move(t,e){return pn(this.fileApi.move(on(t),on(e)))}createSignedUrl(t,e=gg){return pn(this.fileApi.createSignedUrl(on(t),Dd(e)))}createSignedUrls(t,e=gg){if(t.length===0)throw new xn("createSignedUrls requires at least one object path.");return pn(this.fileApi.createSignedUrls(t.map(on),Dd(e)))}createSignedUploadUrl(t,e){return pn(this.fileApi.createSignedUploadUrl(on(t),{upsert:(e==null?void 0:e.upsert)??!1}))}uploadToSignedUrl(t,e,i,s){if(!e)throw new xn("signed upload token is required.");return pn(this.fileApi.uploadToSignedUrl(on(t),e,i,s))}},V(xo,"WorkBuddyStorageBucket"),xo),So,hA=(So=class extends vg{constructor(e){const s=e.from(Nc);super(s);$(this,"runtime");this.runtime=new vg(s)}from(e=Nc){if(e!==Nc)throw new xn(`Only the "${Nc}" storage bucket is available.`);return this.runtime}userPath(e,i){return Ld("users",e,i)}sharedPath(e,i){return Ld("shared",e,i)}},V(So,"WorkBuddyStorageModule"),So);function J2(n,t){const e={from:V(i=>new oA(`${n.endpoint}${Ol.storage}`,cA,i,t),"from")};return new hA(e)}V(J2,"createStorageModule");function Ld(n,t,e){const i=Q2(t,"owner/user id"),s=zl(e,!1);return on(`${n}/${i}/${s}`)}V(Ld,"scopedPath");function on(n){const t=zl(n,!1);if(!t.includes("/"))throw new xn("Object paths must use users/<uid>/... or shared/<ownerUid>/....");const[e,i,...s]=t.split("/");if(e!=="users"&&e!=="shared"||!i||s.length===0)throw new xn("Object paths must use users/<uid>/... or shared/<ownerUid>/....");return t}V(on,"validateObjectPath");function Id(n){if(n==="")return"";const t=zl(n,!0),[e,i]=t.split("/");if(e==="shared"&&!i)return"shared";if(e!=="users"&&e!=="shared"||!i)throw new xn("List prefixes must start with users/<uid> or shared/<ownerUid>.");return t}V(Id,"validateObjectPrefix");function zl(n,t){if(typeof n!="string"||n.trim()==="")throw new xn("Storage path must be a non-empty relative path.");let e=n.trim();for(let r=0;r<3;r+=1)try{const o=decodeURIComponent(e);if(o===e)break;e=o}catch{throw new xn("Storage path contains invalid URL encoding.")}if(e.startsWith("/")||e.includes("\\")||e.includes("\0")||e.includes("//")||!t&&e.endsWith("/"))throw new xn("Storage path is not a safe relative object path.");const i=t?e.replace(/\/+$/,""):e;if(i.split("/").some(r=>r===""||r==="."||r===".."))throw new xn("Storage path traversal is not allowed.");return i}V(zl,"validatePath");function Q2(n,t){if(!n)throw new xn(`${t} is not a valid storage path segment.`);let e=n;for(let i=0;i<3;i+=1)try{const s=decodeURIComponent(e);if(s===e)break;e=s}catch{throw new xn(`${t} contains invalid URL encoding.`)}if(e.includes("/")||e.includes("\\")||e.includes("\0")||e==="."||e==="..")throw new xn(`${t} is not a valid storage path segment.`);return e}V(Q2,"validatePathSegment");function Dd(n){if(!Number.isInteger(n)||n<=0||n>_g)throw new xn(`Signed URL expiry must be an integer between 1 and ${_g} seconds.`);return n}V(Dd,"validateSignedURLTTL");async function pn(n){const t=await n;return t.error?{data:null,error:tp(t.error)}:t.data===null?{data:null,error:{name:"CloudStorageResponseError",message:"Storage API returned neither data nor an error."}}:{data:t.data,error:null}}V(pn,"mapStorageResult");function tp(n){if(n instanceof Error){const t=n;return{name:t.name,message:t.message,status:t.status,statusCode:t.statusCode,code:t.code,cause:n}}return{name:"CloudStorageError",message:String(n),cause:n}}V(tp,"normalizeStorageError");var uA=/^wbpk_/;function ep(n,t){if(typeof n!="string"||n.trim()==="")throw new Ss(`${t} is required and must be a non-empty string.`);const e=n.trim();let i;try{i=new URL(e)}catch{throw new Ss(`${t} must be an absolute URL, received: ${e}`)}if(i.protocol!=="https:"&&i.protocol!=="http:")throw new Ss(`${t} must use http(s), received protocol: ${i.protocol}`);return e.replace(/\/+$/,"")}V(ep,"normalizeHttpUrl");function tv(n){var e;if(n!=null&&n!=="")return ep(n,"endpoint");const t=(e=globalThis.location)==null?void 0:e.origin;if(typeof t!="string"||t==="")throw new Ss("endpoint is required outside browsers (no location.origin to fall back to).");return t.replace(/\/+$/,"")}V(tv,"resolveEndpoint");function ev(n){if(typeof n!="string"||n.trim()==="")throw new Ss("publishableKey is required and must be a non-empty string.");const t=n.trim();if(!uA.test(t))throw new Ss('publishableKey must start with "wbpk_".');return t}V(ev,"normalizePublishableKey");function nv(n){if(n)return n;if(typeof globalThis.fetch!="function")throw new Ss("Global fetch is unavailable in this runtime; pass options.fetch explicitly.");return globalThis.fetch.bind(globalThis)}V(nv,"resolveFetch");function iv(n){if(!n||typeof n!="object")throw new Ss("createWorkBuddyCloud requires publishableKey.");return Object.freeze({endpoint:tv(n.endpoint),oauthRelayBaseUrl:n.oauthRelayBaseUrl?ep(n.oauthRelayBaseUrl,"oauthRelayBaseUrl"):"",publishableKey:ev(n.publishableKey),fetch:nv(n.fetch)})}V(iv,"resolveRuntimeConfig");var Mo,dA=(Mo=class{constructor(t,e={}){$(this,"config");$(this,"database");$(this,"auth");$(this,"storage");$(this,"llm");this.config=t,this.auth=new U4(t,vd(t,M4),{storage:e.storage,workBuddyMiniProgram:e.workBuddyMiniProgram});const i=vd(t,()=>this.auth.getAccessToken());this.database=H2(t,i),this.storage=J2(t,i),this.llm=new Y4(t,i)}get endpoint(){return this.config.endpoint}get oauthRelayBaseUrl(){return this.config.oauthRelayBaseUrl}},V(Mo,"WorkBuddyCloudClient"),Mo);function sv(n){return new dA(iv(n),{storage:n.storage})}V(sv,"createWorkBuddyCloud");function fA(n){return n.kind==="unauthenticated"||n.code==="invalid_grant"}V(fA,"shouldClearCredentials");const iu={endpoint:"https://car-owners-tree.app.workbuddy.host",oauthRelayBaseUrl:"https://www.workbuddy.cn/v2/as/genie-baas/oauth",publishableKey:"wbpk_isZ4a0cSmUm0wniSPm3DxY_2izx9ofepz49QQzSHWHtC6pweD4rlfed"},pA=60,yg="car_tree_visitor_id",mA="car_tree_avatar_done",gA=25e3,_A=9e4,vA=120*1024,yA=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,Cr=sv({endpoint:iu.endpoint,oauthRelayBaseUrl:iu.oauthRelayBaseUrl,publishableKey:iu.publishableKey});function xg(){var e;if(typeof((e=globalThis.crypto)==null?void 0:e.randomUUID)=="function")return globalThis.crypto.randomUUID();const n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;const t=Array.from(n,i=>i.toString(16).padStart(2,"0")).join("");return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function xA(){try{const n=localStorage.getItem(yg);if(yA.test(n||""))return n;const t=xg();return localStorage.setItem(yg,t),t}catch{return xg()}}function Rr(n,t){return(n==null?void 0:n.code)==="23505"?new Error("你已经点亮过自己的头像啦，感谢加入！"):(n==null?void 0:n.code)==="42P01"?new Error("云端数据表尚未创建，请联系站点管理员"):(n==null?void 0:n.code)==="42501"?new Error("云端权限未开放，请联系站点管理员"):new Error(`${t}失败，请检查网络后重试`)}class SA{constructor(){this.visitorId=xA(),this.ownedAvatarId=null,this._timer=null,this._visibilityHandler=null}hasUploaded(){return!!this.ownedAvatarId}async _touch(){const t=new Date().toISOString(),{data:e,error:i}=await Cr.database.from("site_visits").update({last_seen:t}).eq("visitor_id",this.visitorId).select("visitor_id");if(i)throw Rr(i,"更新在线状态");if(Array.isArray(e)&&e.length)return;const s=await Cr.database.from("site_visits").insert({visitor_id:this.visitorId,last_seen:t});if(s.error&&s.error.code!=="23505")throw Rr(s.error,"登记访问")}async enter(){return await this._touch(),this.stats()}async heartbeat(){await this._touch()}async stats(){const{count:t,error:e}=await Cr.database.from("site_visits").select("*",{count:"exact",head:!0});if(e)throw Rr(e,"读取车主总数");const i=new Date(Date.now()-_A).toISOString(),{count:s,error:r}=await Cr.database.from("site_visits").select("*",{count:"exact",head:!0}).gte("last_seen",i);if(r)throw Rr(r,"读取在线人数");return{total:t||0,online:s||0}}async listAvatars(){const{data:t,error:e}=await Cr.database.from("car_owner_avatars").select("id, visitor_id, nickname, avatar_data, width, height, created_at").order("created_at",{ascending:!1}).limit(pA);if(e)throw Rr(e,"读取车主头像");const i=Array.isArray(t)?t:[],s=i.find(r=>r.visitor_id===this.visitorId);return this.ownedAvatarId=s?`avatar-${s.id}`:null,i.reverse().map(r=>({id:`avatar-${r.id}`,dataUrl:r.avatar_data,width:r.width,height:r.height,nickname:r.nickname||"",createdAt:r.created_at}))}async addAvatar(t,e=""){if(!t||!/^image\//.test(t.type))throw new Error("请选择图片文件");if(t.size>10*1024*1024)throw new Error("图片太大啦，请选择 10MB 以内的照片");const{dataUrl:i,width:s,height:r}=await Wf(t,{maxSide:320,quality:.8,maxBytes:vA});if(i.length>18e4)throw new Error("头像压缩失败，请换一张照片试试");const{data:o,error:a}=await Cr.database.from("car_owner_avatars").insert({visitor_id:this.visitorId,nickname:String(e).trim().slice(0,24),avatar_data:i,width:s,height:r}).select("id, avatar_data, width, height, nickname");if(a)throw Rr(a,"上传头像");const c=Array.isArray(o)?o[0]:null;if(!c)throw new Error("上传未成功，请稍后重试");this.ownedAvatarId=`avatar-${c.id}`;try{localStorage.setItem(mA,"1")}catch{}return{id:this.ownedAvatarId,dataUrl:c.avatar_data,width:c.width,height:c.height,nickname:c.nickname||""}}startPresence(t,e=()=>{}){const i=async()=>{try{await this.heartbeat(),t(await this.stats())}catch(s){e(s)}};return this._timer=setInterval(i,gA),this._visibilityHandler=()=>{document.hidden||i()},document.addEventListener("visibilitychange",this._visibilityHandler),()=>this.stopPresence()}stopPresence(){this._timer&&clearInterval(this._timer),this._timer=null,this._visibilityHandler&&(document.removeEventListener("visibilitychange",this._visibilityHandler),this._visibilityHandler=null)}}const MA=document.getElementById("scene"),Ud=document.getElementById("webgl-error"),rv=document.getElementById("webgl-error-title"),ov=document.getElementById("webgl-error-text"),Zc=new URL(location.href).searchParams.get("s");let xi;function Sg({total:n,online:t}){const e=document.getElementById("stat-total"),i=document.getElementById("stat-online");e&&(e.textContent=n.toLocaleString()),i&&(i.textContent=t.toLocaleString())}function av(n){var i,s;if(ov.textContent=n,Ud.classList.remove("hidden"),Zc===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const e=document.createElement("a");if(e.href=$f(),e.className="tool-btn",e.textContent="制作我的圣诞树",rv.textContent=(xi==null?void 0:xi.greeting)||"无法打开圣诞树分享",t.replaceChildren(),xi){const r=document.createElement("p");r.textContent=[(i=xi.blessing)==null?void 0:i.to,...((s=xi.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of xi.photos){const c=document.createElement("a");c.className="photo-thumb-card",c.href=a.url;const l=document.createElement("img");l.src=a.url,l.alt="查看分享照片",l.loading="lazy",c.append(l),o.append(c)}t.append(r,o)}t.append(e)}async function bA(){var h;const n=new y4({deferStart:!0}),t=u=>{var d,f;(f=(d=u.target)==null?void 0:d.closest)!=null&&f.call(d,"#btn-sound, #btn-music-next")||n.unlock({fromGesture:!0})};for(const u of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(u,t,{capture:!0,passive:!0});const e=()=>n.unlock({fromGesture:!0});typeof((h=window.WeixinJSBridge)==null?void 0:h.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},e):document.addEventListener("WeixinJSBridgeReady",e,{once:!0}),document.addEventListener("visibilitychange",()=>n.setPageHidden(document.hidden)),Zc!==null&&(rv.textContent="正在打开圣诞树分享",ov.textContent="正在读取照片和祝福…",Ud.classList.remove("hidden"),xi=await bT(Zc),Ud.classList.add("hidden"));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!c.introCompleted||!!(i!=null&&i.openingPlaying)||c.photoFireworks.playing),o=Zc===null?new SA:null,a=o||xi?null:new vT,c=new SE(MA,{onStatus:u=>i==null?void 0:i.updateStatus(u),onError:u=>av(u),onSpark:()=>{var u;return n.playSpark((((u=c._ndc)==null?void 0:u.x)||0)*.65)},onFireworkSound:(u,d)=>n.playFireworkEvent(u,d),onFirstFrame:()=>{n.markSceneReady(),setTimeout(()=>{n.isPendingUnlock&&(i==null||i.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{i==null||i.playIntroPoetry(),r(),l.schedulePreload()},onFocusChange:u=>{i==null||i.syncModeUI(),u&&n.playSfx("flip")},onReticleUpdate:u=>i==null?void 0:i.updateReticle(u),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(u,d)=>{i==null||i.syncPhotoFireworksUI(u,d),r()},playFireworksWithoutPhotos:u=>i.playFireworksWithoutPhotos(u)}),l=new mT({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:u=>i==null?void 0:i.handleCamState(u),onGestureLabel:(u,d)=>i==null?void 0:i.handleGestureLabel(u,d),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:u=>{c.photoFireworks.playing||u==="SCATTER"&&c.mode==="FOCUS"||c.mode!==u&&(c.setMode(u),i==null||i.syncModeUI(),n.playSfx(u==="SCATTER"?"explode":"gather"))},hasPhotos:()=>c.photoWall.hasVisiblePhotos()&&(c.mode==="SCATTER"||c.mode==="FOCUS"),onPinchGrab:(u,d)=>{c.grabNearestPhoto(u,d,!0)},onPinchRelease:()=>c.releasePinchedPhoto(),onPinchSpark:(u,d)=>{c.triggerSparkAtNDC(u,d)},onFrame:(u,d)=>{c.applyHandInput(u,d)}});if(i=new p4({experience:c,handController:l,photoStore:a,community:o,sharedTree:xi,sound:n,onOpeningPlaybackChange:r}),s=_E(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),c.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:c.treeParticles.particleCount,mode:c.mode,theme:c.targetTheme.name}),o){try{Sg(await o.enter())}catch(u){console.warn("Community stats unavailable:",u==null?void 0:u.message)}o.startPresence(Sg,u=>{console.warn("Presence heartbeat failed:",u==null?void 0:u.message)})}}bA().catch(n=>{console.error(n),av((n==null?void 0:n.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});

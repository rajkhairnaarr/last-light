(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(){try{if(window.top!==window||!window.isSecureContext||!(`serviceWorker`in navigator))return;let e=((document.querySelector(`script[type="module"][src]`)?.src??``).split(`/`).pop()??``).replace(/[^a-zA-Z0-9_-]/g,``)||`dev`,r=new URL(`sw.js?v=${e}`,document.baseURI).href;navigator.serviceWorker.register(r).then(e=>t(e,r)).then(n).then(e=>{let t=[location.href,...performance.getEntriesByType(`resource`).map(e=>e.name)];e.postMessage({type:`cache`,urls:t})}).catch(e=>console.warn(`Offline cache unavailable`,e))}catch(e){console.warn(`Offline cache unavailable`,e)}}function t(e,t){let n=()=>[e.installing,e.waiting,e.active].find(e=>e?.scriptURL===t),r=n();return r?Promise.resolve(r):new Promise(t=>e.addEventListener(`updatefound`,()=>{let e=n();e&&t(e)}))}function n(e){return new Promise((t,n)=>{let r=()=>{e.state===`activated`?t(e):e.state===`redundant`&&n(Error(`the new service worker failed to install`))};e.addEventListener(`statechange`,r),r()})}var r=`attached`,i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,O=1023,k=1026,A=1027,j=1028,M=1029,N=1030,P=1031,F=1033,I=33776,ee=33777,te=33778,L=33779,ne=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,R=36285,at=36286,ot=2300,st=2301,z=2302,ct=2303,lt=2400,ut=2401,dt=2402,ft=2500,pt=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=`300 es`,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Et(){let e=Tt(`canvas`);return e.style.display=`block`,e}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,B(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=1234567,un=Math.PI/180,dn=180/Math.PI;function fn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log2(e))}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U={DEG2RAD:un,RAD2DEG:dn,generateUUID:fn,clamp:H,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ln=e);let t=ln+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*un},radToDeg:function(e){return e*dn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new G,xn=new yn,Sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new Sn,wn=new Sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new Sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),En=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Tt(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new G,lr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=O,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=fn(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new G,gr=new K,_r=new G(0,0,0),vr=new G(1,1,1),yr=new G,br=new G,xr=new G,Sr=new K,Cr=new yn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new G,ti=new yn,ni=new K,ri=new G,ii=new G,ai=new G,oi=new yn,si=new G(1,0,0),ci=new G(0,1,0),li=new G(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new wr,r=new yn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new Sn}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new G(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=pn(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=bi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return En.workingToColorSpace(wi.copy(this),e),Math.round(H(wi.r*255,0,255))*65536+Math.round(H(wi.g*255,0,255))*256+Math.round(H(wi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=mt){En.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=mn(xi.h,Si.h,t),r=mn(xi.s,Si.s,t),i=mn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new q;q.NAMES=bi;var Ti=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new G,na=new G,ra=new G,ia=new G,aa=new G,oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=new ur,fa=new ur,pa=new ur,ma=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new G,new G,new G,new G,new G,new G,new G,new G],_a=new G,va=new ha,ya=new G,ba=new G,xa=new G,Sa=new G,Ca=new G,wa=new G,Ta=new G,Ea=new G,eo=new G,to=new G,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new G,ao=new W,oo=0,so=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ha,fo=new G,po=new G,mo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new K,_o=new gi,vo=new G,yo=new ha,bo=new ha,xo=new G,So=new G,Co=new G,wo=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,yo.min),Co.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(yo.min,bo.min),Co.addVectors(yo.max,bo.max),yo.expandByPoint(So),yo.expandByPoint(Co)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var es=new G,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.round(e*t)}},ns=new G,rs=new G,is=new Sn,as=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,us=new G,ds=new G,fs=new G,ps=new W,ms=new W,hs=new K,gs=new G,_s=new G,vs=new G,ys=new W,bs=new W,xs=new W,Ss=class extends gi{constructor(e=new cs){if(super(),this.isSprite=!0,this.type=`Sprite`,ls===void 0){ls=new wo;let e=new To(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute(`position`,new ts(e,3,0,!1)),ls.setAttribute(`uv`,new ts(e,2,3,!1))}this.geometry=ls,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ds.setFromMatrixScale(this.matrixWorld),hs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Cs(gs.set(-.5,-.5,0),fs,a,ds,r,i),Cs(_s.set(.5,-.5,0),fs,a,ds,r,i),Cs(vs.set(.5,.5,0),fs,a,ds,r,i),ys.set(0,0),bs.set(1,0),xs.set(1,1);let o=e.ray.intersectTriangle(gs,_s,vs,!1,us);if(o===null&&(Cs(_s.set(-.5,.5,0),fs,a,ds,r,i),bs.set(0,1),(o=e.ray.intersectTriangle(gs,vs,_s,!1,us))===null))return;let s=e.ray.origin.distanceTo(us);s<e.near||s>e.far||t.push({distance:s,point:us.clone(),uv:ma.getInterpolation(us,gs,_s,vs,ys,bs,xs,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cs(e,t,n,r,i,a){ps.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ms.copy(ps):(ms.x=a*ps.x-i*ps.y,ms.y=i*ps.x+a*ps.y),e.copy(t),e.x+=ms.x,e.y+=ms.y,e.applyMatrix4(hs)}var ws=new G,Ts=new G,Es=new G,ec=new G,tc=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ts.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ec.dot(this.direction),s=-ec.dot(Es),c=ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ts).addScaledVector(Es,d),f}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),r=ws.dot(ws)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,L=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*L,oe=ee*ie-te*re,se=L*te-ne*ee;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=I*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new K,ic=new tc,ac=new mo,oc=new G,sc=new G,cc=new G,lc=new G,uc=new G,dc=new G,fc=new G,pc=new W,mc=new W,hc=new W,gc=new ur,_c=new ur,vc=new G,yc=new G,bc=class extends gi{constructor(e=new wo,t=new nc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_c.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gc.fromBufferAttribute(a[e],t),o?_c.addScaledVector(gc,r):_c.addScaledVector(gc.sub(n),r))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ic.copy(e.ray).recast(e.near),ac.containsPoint(ic.origin)===!1&&(ic.intersectSphere(ac,oc)===null||ic.origin.distanceToSquared(oc)>(e.far-e.near)**2)||(rc.copy(i).invert(),ic.copy(e.ray).applyMatrix4(rc),(n.boundingBox===null||ic.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ic)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;yc.copy(s),yc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:e}}function Sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,sc),e.getVertexAttribute(`position`,c,cc),e.getVertexAttribute(`position`,l,lc);let u=xc(e,t,n,r,sc,cc,lc,vc);if(u){let t=new G;ma.getBarycoord(vc,sc,cc,lc,t),i&&(e.getVertexAttribute(`uv`,s,pc),e.getVertexAttribute(`uv`,c,mc),e.getVertexAttribute(`uv`,l,hc),u.uv=new W().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,pc),e.getVertexAttribute(`uv1`,c,mc),e.getVertexAttribute(`uv1`,l,hc),u.uv1=new W().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),o&&(e.getVertexAttribute(`normal`,s,uc),e.getVertexAttribute(`normal`,c,dc),e.getVertexAttribute(`normal`,l,fc),u.normal=new G().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ma.getNormal(sc,cc,lc,n.normal),u.face=n,u.barycoord=t}return u}var Cc=new ur,wc=new ur,Tc=new ur,Ec=new ur,el=new ur,tl=new G,nl=new mo,rl=new K,il=new tc,al=class extends bc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=r,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(r),e.ray.intersectsSphere(nl)!==!1&&(rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl),this.boundingBox===null||il.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,il))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(el.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,el),n.x=el.x,n.y=el.y,n.z=el.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ur,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;wc.fromBufferAttribute(r.attributes.skinIndex,e),Tc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Cc.copy(t),t.set(0,0,0,0)):(Cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Tc.getComponent(e);if(r!==0){let i=wc.getComponent(e);Ec.copy(Cc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Ec,r)}}return t.isVector4&&(t.w=Cc.w),t.applyMatrix4(this.bindMatrixInverse)}},ol=class extends gi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},sl=class extends lr{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cl=new K,ll=new K,ul=class e{constructor(e=[],t=[]){this.uuid=fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ll;cl.multiplyMatrices(i,t[r]),cl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sl(t,e,e,O,y);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new ol),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},dl=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fl=new K,pl=new K,ml=[],hl=new ha,gl=new K,_l=new bc,vl=new mo,yl=class extends bc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),hl.copy(e.boundingBox).applyMatrix4(fl),this.boundingBox.union(hl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),vl.copy(e.boundingSphere).applyMatrix4(fl),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fl),pl.multiplyMatrices(n,fl),_l.matrixWorld=pl,_l.raycast(e,ml);for(let e=0,n=ml.length;e<n;e++){let n=ml[e];n.instanceId=i,n.object=this,t.push(n)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(r*this.count),r,this.count,j,y));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bl=new mo,xl=new W(.5,.5),Sl=new G,Cl=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bl)}intersectsSprite(e){return bl.center.set(0,0,0),bl.radius=.7071067811865476+xl.distanceTo(e.center),bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(bl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wl=new K,Tl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cl),n[e].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},El=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eu=new G,tu=new G,nu=new K,ru=new tc,iu=new mo,au=new G,ou=new G,su=class extends gi{constructor(e=new wo,t=new El){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)eu.fromBufferAttribute(t,e-1),tu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=eu.distanceTo(tu);e.setAttribute(`lineDistance`,new J(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),iu.radius+=i,e.ray.intersectsSphere(iu)===!1)return;nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=cu(this,e,ru,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=cu(this,e,ru,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=cu(this,e,ru,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=cu(this,e,ru,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(eu.fromBufferAttribute(s,i),tu.fromBufferAttribute(s,a),n.distanceSqToSegment(eu,tu,au,ou)>r)return;au.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:ou.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var lu=new G,uu=new G,du=class extends su{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)lu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+lu.distanceTo(uu);e.setAttribute(`lineDistance`,new J(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},fu=class extends su{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},pu=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new K,hu=new tc,gu=new mo,_u=new G,vu=class extends gi{constructor(e=new wo,t=new pu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(r),gu.radius+=i,e.ray.intersectsSphere(gu)===!1)return;mu.copy(r).invert(),hu.copy(e.ray).applyMatrix4(mu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);_u.fromBufferAttribute(l,n),yu(_u,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)_u.fromBufferAttribute(l,a),yu(_u,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function yu(e,t,n,r,i,a,o){let s=hu.distanceSqToPoint(e);if(s<n){let n=new G;hu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bu=class extends lr{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},xu=class extends bu{constructor(e,t,n,r,i,o){super(e,t,n,i,o),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=a,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Su=class extends bu{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Cu=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wu=class extends lr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tu=class extends lr{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eu=class extends Tu{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ed=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},td=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nd=class e extends wo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},rd=class e extends wo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},id=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ad=class e extends wo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},od=new G,sd=new G,cd=new G,ld=new ma,ud=class extends wo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(un*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=ld;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),ld.getNormal(cd),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=ld[c[e]],o=ld[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(cd.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:cd.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;od.fromBufferAttribute(a,t),sd.fromBufferAttribute(a,n),d.push(od.x,od.y,od.z),d.push(sd.x,sd.y,sd.z)}this.setAttribute(`position`,new J(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},dd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fd=class extends dd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pd=class extends fd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function md(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hd=new G,gd=new G,_d=new md,vd=new md,yd=new md,bd=class extends dd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(gd.subVectors(r[0],r[1]).add(r[0]),c=gd);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_d.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_d.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_d.calc(s),vd.calc(s),yd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Cd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var wd=class extends dd{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cd(e,r.x,i.x,a.x,o.x),Cd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Td=class extends dd{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cd(e,r.x,i.x,a.x,o.x),Cd(e,r.y,i.y,a.y,o.y),Cd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ed=class extends dd{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends dd{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends dd{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sd(e,r.x,i.x,a.x),Sd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends dd{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sd(e,r.x,i.x,a.x),Sd(e,r.y,i.y,a.y),Sd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rf=class extends dd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xd(o,s.x,c.x,l.x,u.x),xd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},af=Object.freeze({__proto__:null,ArcCurve:pd,CatmullRomCurve3:bd,CubicBezierCurve:wd,CubicBezierCurve3:Td,EllipseCurve:fd,LineCurve:Ed,LineCurve3:ef,QuadraticBezierCurve:tf,QuadraticBezierCurve3:nf,SplineCurve:rf}),of=class extends dd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new af[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new af[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sf=class extends of{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ed(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tf(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wd(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cf=class extends sf{constructor(e){super(e),this.uuid=fn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sf().fromJSON(n))}return this}};function lf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=uf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=_f(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ff(a,o,n,s,c,l,0),o}function uf(e,t,n,r,i){let a;if(i===mp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=dp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=dp(i/r|0,e[i],e[i+1],a);return a&&rp(a,a.next)&&(fp(a),a=a.next),a}function df(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rp(n,n.next)||np(n.prev,n,n.next)===0)){if(fp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ff(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Sf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mf(e,r,i,a):pf(e))t.push(c.i,e.i,l.i),fp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hf(df(e),t),ff(e,t,n,r,i,a,2)):o===2&&gf(e,t,n,r,i,a):ff(df(e),t,n,r,i,a,1);break}}}function pf(e){let t=e.prev,n=e,r=e.next;if(np(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ep(i,s,a,c,o,l,m.x,m.y)&&np(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(np(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wf(p,m,t,n,r),v=wf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ep(s,u,c,d,l,f,y.x,y.y)&&np(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ep(s,u,c,d,l,f,b.x,b.y)&&np(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ep(s,u,c,d,l,f,y.x,y.y)&&np(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ep(s,u,c,d,l,f,b.x,b.y)&&np(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rp(r,i)&&ip(r,n,n.next,i)&&cp(r,i)&&cp(i,r)&&(t.push(r.i,n.i,i.i),fp(n),fp(n.next),n=e=i),n=n.next}while(n!==e);return df(n)}function gf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tp(o,e)){let s=up(o,e);o=df(o,o.next),s=df(s,s.next),ff(o,t,n,r,i,a,0),ff(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _f(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=uf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Tf(o))}i.sort(vf);for(let e=0;e<i.length;e++)n=yf(i[e],n);return n}function vf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yf(e,t){let n=bf(e,t);if(!n)return t;let r=up(n,e);return df(r,r.next),df(n,n.next)}function bf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rp(e,n))return n;do{if(rp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ef(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xf(e,t){return np(e.prev,e,t.prev)<0&&np(t.next,e,e.next)<0}function Sf(e,t,n,r){let i=e;do i.z===0&&(i.z=wf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Cf(i)}function Cf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Tf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ef(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ep(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ef(e,t,n,r,i,a,o,s)}function tp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sp(e,t)&&(cp(e,t)&&cp(t,e)&&lp(e,t)&&(np(e.prev,e,t.prev)||np(e,t.prev,t))||rp(e,t)&&np(e.prev,e,e.next)>0&&np(t.prev,t,t.next)>0)}function np(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rp(e,t){return e.x===t.x&&e.y===t.y}function ip(e,t,n,r){let i=op(np(e,t,n)),a=op(np(e,t,r)),o=op(np(n,r,e)),s=op(np(n,r,t));return!!(i!==a&&o!==s||i===0&&ap(e,n,t)||a===0&&ap(e,r,t)||o===0&&ap(n,e,r)||s===0&&ap(n,t,r))}function ap(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function op(e){return e>0?1:e<0?-1:0}function sp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ip(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function cp(e,t){return np(e.prev,e,e.next)<0?np(e,t,e.next)>=0&&np(e,e.prev,t)>=0:np(e,t,e.prev)<0||np(e,e.next,t)<0}function lp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function up(e,t){let n=pp(e.i,e.x,e.y),r=pp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function dp(e,t,n,r){let i=pp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var hp=class{static triangulate(e,t,n=2){return lf(e,t,n)}},gp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_p(e),vp(n,e);let a=e.length;t.forEach(_p);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vp(n,t[e]);let o=hp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _p(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yp=class e extends wo{constructor(e=new cf([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;gp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];gp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=gp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);L(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);L(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=gp.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ne(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function re(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new af[i.type]().fromJSON(i)),new e(r,t.options)}},bp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function xp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Sp=class e extends ad{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cp=class e extends ad{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wp=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tp=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ep=class e extends wo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function em(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nm(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tm(e){let t={};for(let n=0;n<e.length;n++){let r=em(e[n]);for(let e in r)t[e]=r[e]}return t}function nm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function im(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var am={clone:em,merge:tm},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cm=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=em(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lm=class extends cm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},um=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dm=class extends um{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fm=class extends ss{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new q(0xffffff),this.specular=new q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pm=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mm=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hm=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _m(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function vm(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function ym(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function bm(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var xm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sm=class extends xm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cm=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wm=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tm=class extends xm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=th(n,t,g,y,r);i[p]=Em(x,o,_,b,m)}return i}};function Em(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function th(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Em(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gm(t,this.TimeBufferType),this.values=gm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gm(e.times,Array),values:gm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_m(e.settings)&&(n.settings={inTangents:gm(e.settings.inTangents,Array),outTangents:gm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_m(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_m(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_m(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ih(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nh.prototype.ValueTypeName=``,nh.prototype.TimeBufferType=Float32Array,nh.prototype.ValueBufferType=Float32Array,nh.prototype.DefaultInterpolation=st;var ah=class extends nh{constructor(e,t,n){super(e,t,n)}};ah.prototype.ValueTypeName=`bool`,ah.prototype.ValueBufferType=Array,ah.prototype.DefaultInterpolation=ot,ah.prototype.InterpolantFactoryMethodLinear=void 0,ah.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};oh.prototype.ValueTypeName=`color`;var sh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};sh.prototype.ValueTypeName=`number`;var ch=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},lh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};lh.prototype.ValueTypeName=`quaternion`,lh.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends nh{constructor(e,t,n){super(e,t,n)}};uh.prototype.ValueTypeName=`string`,uh.prototype.ValueBufferType=Array,uh.prototype.DefaultInterpolation=ot,uh.prototype.InterpolantFactoryMethodLinear=void 0,uh.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}};dh.prototype.ValueTypeName=`vector`;var fh=class{constructor(e=``,t=-1,n=[],r=ft){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(mh(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(nh.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=vm(o);o=ym(o,1,c),s=ym(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new sh(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ph(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return sh;case`vector`:case`vector2`:case`vector3`:case`vector4`:return dh;case`color`:return oh;case`quaternion`:return lh;case`bool`:case`boolean`:return ah;case`string`:return uh}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function mh(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ph(e.type),n;if(e.times===void 0){let t=[],n=[];bm(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),_m(e.settings)&&(n.settings={inTangents:gm(e.settings.inTangents,Float32Array),outTangents:gm(e.settings.outTangents,Float32Array)}),n}var hh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gh(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _h=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vh=class{constructor(e){this.manager=e===void 0?_h:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var yh={},bh=class extends Error{constructor(e,t){super(e),this.response=t}},xh=class extends vh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=hh.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(yh[e]!==void 0){yh[e].push({onLoad:t,onProgress:n,onError:r});return}yh[e]=[],yh[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=yh[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new bh(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{hh.add(`file:${e}`,t);let n=yh[e];delete yh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=yh[e];if(n===void 0)throw this.manager.itemError(e),t;delete yh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sh=new WeakMap,Ch=class extends vh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hh.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Sh.get(a);e===void 0&&(e=[],Sh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=Sh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Sh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),hh.remove(`image:${e}`);let n=Sh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Sh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hh.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},wh=class extends vh{constructor(e){super(e)}load(e,t,n,r){let i=new lr,a=new Ch(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Th=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eh=class extends Th{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eg=new K,tg=new G,ng=new G,rg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=p,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(tg),ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ng),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){eg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ig=new G,ag=new yn,og=new G,sg=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ig,ag,og),og.x===1&&og.y===1&&og.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ig,ag,og.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ig,ag,og),og.x===1&&og.y===1&&og.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ig,ag,og.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cg=new G,lg=new W,ug=new W,dg=class extends sg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cg.x,cg.y).multiplyScalar(-e/cg.z),cg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cg.x,cg.y).multiplyScalar(-e/cg.z)}getViewSize(e,t){return this.getViewBounds(e,lg,ug),t.subVectors(ug,lg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fg=class extends rg{constructor(){super(new dg(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pg=class extends Th{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mg=class extends rg{constructor(){super(new dg(90,1,.5,500)),this.isPointLightShadow=!0}},hg=class extends Th{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gg=class extends sg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_g=class extends rg{constructor(){super(new gg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vg=class extends Th{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new _g}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yg=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bg=class extends wo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xg=new WeakMap,Sg=class extends vh{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hh.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{xg.has(a)===!0?(r&&r(xg.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return hh.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),xg.set(s,t),hh.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});hh.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cg=-90,wg=1,Tg=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dg(Cg,wg,e,t);r.layers=this.layers,this.add(r);let i=new dg(Cg,wg,e,t);i.layers=this.layers,this.add(i);let a=new dg(Cg,wg,e,t);a.layers=this.layers,this.add(a);let o=new dg(Cg,wg,e,t);o.layers=this.layers,this.add(o);let s=new dg(Cg,wg,e,t);s.layers=this.layers,this.add(s);let c=new dg(Cg,wg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eg=class extends dg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},e_=RegExp(`[\\[\\]\\.:\\/]`,`g`),t_=`[^\\[\\]\\.:\\/]`,n_=`((?:WC+[\\/:])*)`.replace(`WC`,t_),r_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,t_),i_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,t_),a_=RegExp(`^`+n_+`([^\\[\\]:\\/]+)?`+r_+i_+`$`),o_=[`material`,`materials`,`bones`,`map`],s_=[`__proto__`,`constructor`,`prototype`],c_=class{constructor(e,t,n){let r=n||l_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},l_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(e_,``)}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);o_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(s_.includes(r)||s_.includes(n.objectIndex)||s_.includes(i)||s_.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};l_.Composite=c_,l_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},l_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},l_.prototype.GetterByBindingType=[l_.prototype._getValue_direct,l_.prototype._getValue_array,l_.prototype._getValue_arrayElement,l_.prototype._getValue_toArray],l_.prototype.SetterByBindingTypeAndVersioning=[[l_.prototype._setValue_direct,l_.prototype._setValue_direct_setNeedsUpdate,l_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_array,l_.prototype._setValue_array_setNeedsUpdate,l_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_arrayElement,l_.prototype._setValue_arrayElement_setNeedsUpdate,l_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l_.prototype._setValue_fromArray,l_.prototype._setValue_fromArray_setNeedsUpdate,l_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var u_=new G,d_=new G,f_=new G,p_=new G,m_=new G,h_=new G,g_=new G,__=class{constructor(e=new G,t=new G){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){u_.subVectors(e,this.start),d_.subVectors(this.end,this.start);let n=d_.dot(d_);if(n===0)return 0;let r=d_.dot(u_)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=h_,n=g_){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;f_.subVectors(c,o),p_.subVectors(l,s),m_.subVectors(o,s);let u=f_.dot(f_),d=p_.dot(p_),f=p_.dot(m_);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=f_.dot(m_);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=f_.dot(p_),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(f_,i),n.copy(s).addScaledVector(p_,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function v_(e,t,n,r){let i=y_(r);switch(n){case E:return e*t;case j:case M:return e*t/i.components*i.byteLength;case N:case P:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case O:case F:return e*t*4/i.components*i.byteLength;case I:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ne:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case R:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function y_(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function b_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function x_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var S_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},C_=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new td(5,5,5),i=new cm({name:`CubemapFromEquirect`,uniforms:em(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new Tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},w_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tg(1,10,null),this._boxMesh=new bc(new td(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=t1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function T_(e,t,n){return new C_(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:ht,depthBuffer:n})}function E_(e,t,n){return new cm({name:e,uniforms:t,vertexShader:S_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function e1(e){return E_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function t1(e){return E_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n1=256,r1=256,i1=512,a1=class{constructor(e){this._cubeMapGenerator=new w_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),n1),o=Math.min(2*a,r1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=T_(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),r1),i1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=T_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o1(){return E_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},envMapRotation:{value:new Sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},s1={basic:{uniforms:tm([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:S_.meshbasic_vert,fragmentShader:S_.meshbasic_frag},lambert:{uniforms:tm([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:S_.meshlambert_vert,fragmentShader:S_.meshlambert_frag},phong:{uniforms:tm([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:S_.meshphong_vert,fragmentShader:S_.meshphong_frag},standard:{uniforms:tm([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:S_.meshphysical_vert,fragmentShader:S_.meshphysical_frag},toon:{uniforms:tm([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:S_.meshtoon_vert,fragmentShader:S_.meshtoon_frag},matcap:{uniforms:tm([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:S_.meshmatcap_vert,fragmentShader:S_.meshmatcap_frag},points:{uniforms:tm([Y.points,Y.fog]),vertexShader:S_.points_vert,fragmentShader:S_.points_frag},dashed:{uniforms:tm([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:S_.linedashed_vert,fragmentShader:S_.linedashed_frag},depth:{uniforms:tm([Y.common,Y.displacementmap]),vertexShader:S_.depth_vert,fragmentShader:S_.depth_frag},normal:{uniforms:tm([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:S_.meshnormal_vert,fragmentShader:S_.meshnormal_frag},sprite:{uniforms:tm([Y.sprite,Y.fog]),vertexShader:S_.sprite_vert,fragmentShader:S_.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:S_.background_vert,fragmentShader:S_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Sn}},vertexShader:S_.backgroundCube_vert,fragmentShader:S_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:S_.cube_vert,fragmentShader:S_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:S_.equirect_vert,fragmentShader:S_.equirect_frag},distance:{uniforms:tm([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:S_.distance_vert,fragmentShader:S_.distance_frag},shadow:{uniforms:tm([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:S_.shadow_vert,fragmentShader:S_.shadow_frag}};s1.physical={uniforms:tm([s1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:S_.meshphysical_vert,fragmentShader:S_.meshphysical_frag};var c1={r:0,b:0,g:0},l1=new K,u1=new Sn;u1.set(-1,0,0,0,1,0,0,0,1);function d1(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new a1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(c1,im(e)),n.buffers.color.setClear(c1.r,c1.g,c1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bc(new td(1,1,1),new cm({name:`BackgroundCubeMaterial`,uniforms:em(s1.backgroundCube.uniforms),vertexShader:s1.backgroundCube.vertexShader,fragmentShader:s1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u1),l.material.toneMapped=En.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bc(new wp(2,2),new cm({name:`BackgroundMaterial`,uniforms:em(s1.background.uniforms),vertexShader:s1.background.vertexShader,fragmentShader:s1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function f1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function p1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function m1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function h1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var g1=256,_1=3,v1=20,y1=256,b1=16,x1=3,S1=new G,C1=new q,w1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new w_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=S1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(C1));let h=new Tg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g1,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?g1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=T_(e,!1,!1),n=Math.log2(e)-_1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=T_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T1(),this._integrationMaterial=E1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/b1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-x1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(y1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function T1(){return E_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E1(){return E_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e0(){return E_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function t0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new C_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new w1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new w1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function n0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function r0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function i0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function a0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function o0(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pr(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function s0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var c0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function l0(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new bc(u,d),p=new gg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tu(t,n),a===!0&&(l.format=A,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=c0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u0=new lr,d0=new Tu(1,1),f0=new Eu(1),p0=new pr,m0=new mr,h0=new Cu,g0=[],_0=[],v0=new Float32Array(16),y0=new Float32Array(9),b0=new Float32Array(4);function x0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=g0[i];if(a===void 0&&(a=new Float32Array(i),g0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function S0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function C0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function w0(e,t){let n=_0[t];n===void 0&&(n=new Int32Array(t),_0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function T0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function E0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2fv(this.addr,t),C0(n,t)}}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(S0(n,t))return;e.uniform3fv(this.addr,t),C0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4fv(this.addr,t),C0(n,t)}}function nv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;b0.set(r),e.uniformMatrix2fv(this.addr,!1,b0),C0(n,r)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;y0.set(r),e.uniformMatrix3fv(this.addr,!1,y0),C0(n,r)}}function iv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;v0.set(r),e.uniformMatrix4fv(this.addr,!1,v0),C0(n,r)}}function av(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2iv(this.addr,t),C0(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S0(n,t))return;e.uniform3iv(this.addr,t),C0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4iv(this.addr,t),C0(n,t)}}function lv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2uiv(this.addr,t),C0(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S0(n,t))return;e.uniform3uiv(this.addr,t),C0(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4uiv(this.addr,t),C0(n,t)}}function pv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pv(d0):u0,n.setTexture2D(t||a,i)}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||m0,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pv(f0):h0,n.setTextureCube(t||a,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||p0,i)}function vv(e){switch(e){case 5126:return T0;case 35664:return E0;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return rv;case 35676:return iv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return sv;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}function yv(e,t){e.uniform1fv(this.addr,t)}function bv(e,t){let n=x0(t,this.size,2);e.uniform2fv(this.addr,n)}function xv(e,t){let n=x0(t,this.size,3);e.uniform3fv(this.addr,n)}function Sv(e,t){let n=x0(t,this.size,4);e.uniform4fv(this.addr,n)}function Cv(e,t){let n=x0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wv(e,t){let n=x0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tv(e,t){let n=x0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ev(e,t){e.uniform1iv(this.addr,t)}function ey(e,t){e.uniform2iv(this.addr,t)}function ty(e,t){e.uniform3iv(this.addr,t)}function ny(e,t){e.uniform4iv(this.addr,t)}function ry(e,t){e.uniform1uiv(this.addr,t)}function iy(e,t){e.uniform2uiv(this.addr,t)}function ay(e,t){e.uniform3uiv(this.addr,t)}function oy(e,t){e.uniform4uiv(this.addr,t)}function sy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i),o;S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pv(d0):u0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i);S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||m0,a[e])}function ly(e,t,n){let r=this.cache,i=t.length,a=w0(n,i),o;S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pv(f0):h0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i);S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||p0,a[e])}function dy(e){switch(e){case 5126:return yv;case 35664:return bv;case 35665:return xv;case 35666:return Sv;case 35674:return Cv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return ry;case 36294:return iy;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return uy}}var fy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},py=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},my=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hy=/(\w+)(\])?(\[|\.)?/g;function gy(e,t){e.seq.push(t),e.map[t.id]=t}function _y(e,t,n){let r=e.name,i=r.length;for(hy.lastIndex=0;;){let a=hy.exec(r),o=hy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gy(n,l===void 0?new fy(s,e,t):new py(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new my(s),gy(n,e)),n=e}}}var vy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_y(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var by=37297,xy=0;function Sy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cy=new Sn;function wy(e){En._getMatrix(Cy,En.workingColorSpace,e);let t=`mat3( ${Cy.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ty(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sy(e.getShaderSource(t),r)}return i}var Ey={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},e2=new G;function t2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function n2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function r2(e){return e!==``}function i2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function s2(e){return e.replace(o2,c2)}function c2(e,t){let n=S_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return s2(n)}var l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u2(e){return e.replace(l2,d2)}function d2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function f2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var p2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},m2={302:`ENVMAP_MODE_REFRACTION`},h2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function g2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return p2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:m2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:h2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(r2).join(`
`),p=t2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r2).join(`
`)).length>0&&(g+=`
`)):(h=[f2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(r2).join(`
`),g=[f2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:S_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Ey[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,S_.colorspace_pars_fragment,function(e,t){let n=wy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(En.getLuminanceCoefficients(e2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${e2.x.toFixed(4)}, ${e2.y.toFixed(4)}, ${e2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(r2).join(`
`)),o=s2(o),o=i2(o,n),o=a2(o,n),s=s2(s),s=i2(s,n),s=a2(s,n),o=u2(o),s=u2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yy(i,i.VERTEX_SHADER,v),x=yy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ty(i,b,`vertex`),n=Ty(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vy(i,m),w=n2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,by)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _2=0,v2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new y2(e),t.set(e,n)),n}},y2=class{constructor(e){this.id=_2++,this.code=e,this.usedTimes=0}};function b2(e,t,n,r,i,a){let o=new Tr,s=new v2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=s1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,L=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ct.length-1:null,envMapSize:te?ct[0].width:null,aoMap:L,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=s1[t];n=am.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new g2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function x2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function S2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||S2),r.length>1&&r.sort(t||C2),i.length>1&&i.sort(t||C2)}}}function T2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new w2,e.set(t,[i])):n>=r.length?(i=new w2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function E2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function e4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var t4=0;function n4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r4(e){let t=new E2,n=e4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i4(e){let t=new r4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i4(e),t.set(n,[a])):r>=i.length?(a=new i4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c4=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],l4=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],u4=new K,d4=new G,f4=new G;function p4(e,t,n){let r=new Cl,i=new W,a=new W,o=new ur,c=new mm,l=new hm,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new cm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:o4,fragmentShader:s4}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new wo;g.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bc(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new fr(i.x,i.y,{format:N,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Tu(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new C_(i.x),p.map.depthTexture=new Eu(i.x,v)):(p.map=new fr(i.x,i.y),p.map.depthTexture=new Tu(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d4.setFromMatrixPosition(d.matrixWorld),e.position.copy(d4),f4.copy(e.position),f4.add(c4[t]),e.up.copy(l4[t]),e.lookAt(f4),e.updateMatrixWorld(),n.makeTranslation(-d4.x,-d4.y,-d4.z),u4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(u4,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(i.x,i.y,{format:N,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m4(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new ur().fromArray(F),te=new ur().fromArray(I);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h4(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){L(e.target)}function te(e){ne(e.target)}function L(e){e.removeEventListener(`dispose`,ee),I(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),I(e),ae(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},de={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=me(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),r=i.colorSpace===``?null:En.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=D(i.image,!1,p.maxTextureSize);r=Ee(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=M(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);pe(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=P(i,r);if(i.isDepthTexture)f=N(i.format===A,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&ge(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=v_(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=v_(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=et(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);O(i)&&i.mipmapsAutoUpdate===!0&&k(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a){if(i.image.length!==6)return;let o=me(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=En.getPrimaries(En.workingColorSpace),r=i.colorSpace===``?null:En.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=Ee(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=M(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=P(i,h),C;if(pe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=N(i.format===A,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=et(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=M(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,we(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let l=s.__webglTexture,u=we(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),F(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Te(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=M(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),pe(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=j(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):L(t))}C.clear(),b.clear()}}function g4(e,t){return{convert:function(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v4=`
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

}`,y4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cm({vertexShader:_4,fragmentShader:v4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bc(new wp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b4=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new y4,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new W,E=null,D=null,j=new dg;j.viewport=new ur;let M=new dg;M.viewport=new ur;let N=[j,M],P=new Eg,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new yi,S[e]=t),t.getHandSpace()};function ee(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,L);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}F=null,I=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,L),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?A:k,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fr(d.textureWidth,d.textureHeight,{format:O,type:p,depthTexture:new Tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new fr(f.framebufferWidth,f.framebufferHeight,{format:O,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),re(e,P,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let ie=null,ae=new b_;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new dg,o.layers.enable(n),o.viewport=new ur,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ed,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},x4=new K,S4=new Sn;S4.set(-1,0,0,0,1,0,0,0,1);function C4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(x4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(S4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,im(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function w4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var T4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E4=null;function e3(){return E4===null&&(E4=new sl(T4,16,16,N,b),E4.name=`DFG_LUT`,E4.minFilter=u,E4.magFilter=u,E4.wrapS=a,E4.wrapT=a,E4.generateMipmaps=!1,E4.needsUpdate=!0),E4}var t3=class{constructor(e={}){let{canvas:t=Et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=p}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let _=m,y=new Set([F,P,M]),w=new Set([p,v,g,C,x,S]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,te=null,L=null,ne=null,re=null;this._outputColorSpace=mt;let ie=0,ae=0,oe=null,se=-1,ce=null,le=new ur,ue=new ur,de=null,fe=new q(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new ur(0,0,me,he),be=new ur(0,0,me,he),xe=!1,Se=new Cl,Ce=new Tl,we=!1,Te=!1,Ee=new K,et=new G,tt=new ur,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,lt,ut,dt,ft,pt,ht,gt,_t,vt,yt,bt,xt,Ct,wt,Tt,en,nn,rn,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function sn(){ot=new n0(R),ot.init(),nn=new g4(R,ot),st=new m1(R,ot,e,nn),z=new m4(R,ot),st.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),L=R.createFramebuffer(),ne=R.createFramebuffer(),re=R.createFramebuffer(),ct=new a0(R),lt=new x2,ut=new h4(R,ot,z,lt,st,nn,ct),dt=new t0(I),ft=new x_(R),rn=new f1(R,ft),pt=new r0(R,ft,ct,rn),ht=new s0(R,pt,ft,rn,ct),wt=new o0(R,st,ut),bt=new h1(lt),gt=new b2(I,dt,ot,st,rn,bt),_t=new C4(I,lt),vt=new T2,yt=new a4(ot),Ct=new d1(I,dt,z,ht,h,s),xt=new p4(I,ht,st),on=new w4(R,ct,st,z),Tt=new p1(R,ot,ct),en=new i0(R,ot,ct),ct.programs=gt.programs,I.capabilities=st,I.extensions=ot,I.properties=lt,I.renderLists=vt,I.shadowMap=xt,I.state=z,I.info=ct}_!==1009&&(N=new l0(_,t.width,t.height,o,r,i));let cn=new b4(I,R);this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=y.has(t)}if(e){let e=oe.texture.type,t=w.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),N!==null&&N.dispose(),Ct.dispose(),vt.dispose(),yt.dispose(),ut.dispose(),lt.dispose(),dt.dispose(),ht.dispose(),pt.dispose(),rn.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),gn.stop()};function ln(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ee=!0}function un(){tn(`WebGLRenderer: Context Restored.`),ee=!1;let e=ct.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;sn(),ct.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=lt.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),lt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=ft.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=lt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function H(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),we===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),k=yt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),te!==null&&te.updateLights(k.state.lightsArray),Te=this.localClippingEnabled,(we=bt.init(this.clippingPlanes,Te))===!0&&bt.setGlobalState(this.clippingPlanes,t),te!==null&&xt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),k=j.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=lt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new b_;gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;te!==null&&te.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=N!==null&&(oe===null||n)&&N.begin(I,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,oe),k=yt.get(e,j.length),k.init(t),k.state.textureUnits=ut.getTextureUnits(),j.push(k),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,St,t.reversedDepth),Te=this.localClippingEnabled,we=bt.init(this.clippingPlanes,Te),O=vt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,I.sortObjects)}_n(e,t,0,I.sortObjects),O.finish(),te!==null&&te.updateLights(k.state.lightsArray),I.sortObjects===!0&&O.sort(_e,ve),(rt=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Ct.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&bt.beginShadows();let i=k.state.shadowsArray;if(xt.render(i,e,t),we===!0&&bt.endShadows(),(r&&N.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)U(n,r,e,i[t]);rt&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(O,e,n,n.viewport)}}else r.length>0&&U(n,r,e,t),rt&&Ct.render(e),vn(O,e,t)}oe!==null&&ae===0&&(ut.updateMultisampleRenderTarget(oe),ut.updateRenderTargetMipmap(oe)),r&&N.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),se=-1,ce=null,j.pop(),j.length>0?(k=j[j.length-1],ut.setTextureUnits(k.state.textureUnits),we===!0&&bt.setGlobalState(I.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,te!==null&&te.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ht.update(e),a=e.material;a.visible&&O.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,tt.z,s,t)}}else a.visible&&O.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),we===!0&&bt.setGlobalState(I.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&W(i,t,n),a.length>0&&W(a,t,n),o.length>0&&W(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function U(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(fe),(pe=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),rt&&Ct.render(n);let u=I.toneMapping;I.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),we===!0&&bt.setGlobalState(I.clippingPlanes,r),W(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),I.toneMapping=u}function W(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=nt);let r=lt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=gt.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,I),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=lt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=lt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=nt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=lt.get(r),y=k.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;bt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Sn(r,t,i,s,h):xn(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,ut),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,ut),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,ut),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,ut)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,ut),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,ut),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,ut));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&wt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=e3()),w){if(E.setValue(R,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&er(O,T),a&&r.fog===!0&&_t.refreshFogUniforms(O,a),_t.refreshMaterialUniforms(O,r,ge,he,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}vy.upload(R,Cn(v),O,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vy.upload(R,Cn(v),O,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,S),on.bind(n,S)}}return S}function er(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=lt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),lt.get(e.texture).__webglTexture=t,lt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=lt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=lt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,lt.get(e.texture).__webglTexture,lt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&lt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=lt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?lt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=L),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=lt.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function tr(e){let t=lt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await an(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=lt.get(e),r=lt.get(t),h=lt.get(n.__renderTarget),g=lt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||lt.has(e)){let n=lt.get(e),r=lt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ne),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){lt.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}},n3=1/60,r3=5,i3=class{ctx;systems;acc=0;last=0;raf=0;frozen=!1;constructor(e,t){this.ctx=e,this.systems=t}async init(){for(let e of this.systems)await e.init?.();this.resize(),window.addEventListener(`resize`,this.resize),window.visualViewport?.addEventListener(`resize`,this.resize)}start(){this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}resize=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.ctx.camera.aspect=e/t,this.ctx.camera.updateProjectionMatrix();for(let n of this.systems)n.resize?.(e,t);this.ctx.pipeline.resize(e,t,this.ctx.quality.pixelScale)};frame=e=>{this.raf=requestAnimationFrame(this.frame);let t=(e-this.last)/1e3;this.last=e,this.step(Math.min(Math.max(t,0),.1))};step(e){let{ctx:t,systems:n}=this,r=!t.state.paused&&!this.frozen;if(r){this.acc+=e;let r=0;for(;this.acc>=n3&&r++<r3;){for(let e of n)e.fixedUpdate?.(n3);this.acc-=n3}this.acc>n3&&(this.acc=0),t.time+=e}for(let t of n)(r||t.runsWhenPaused)&&t.update?.(e);t.quality.skipRender||t.pipeline.render(r?e:0)}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener(`resize`,this.resize),window.visualViewport?.removeEventListener(`resize`,this.resize);for(let e of[...this.systems].reverse())e.dispose?.()}};function a3(){let e=new Map;return{on(t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>r.delete(n)},emit(t,n){let r=e.get(t);if(r)for(let e of r)e(n)}}}var o3={exposure:.58,contrast:1.34,saturation:.92,shadowTint:661028,highlightTint:0xffcf9c,hazeColor:0x9fbdd0,haze:.7,grain:.12,halation:.8,vignette:.38,sunAzimuth:35,sunElevation:9};function s3(e,t=new G){let n=U.degToRad(e.sunAzimuth),r=U.degToRad(e.sunElevation);return t.set(-Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}function c3(e=location.search,t=location.hash){let n=new URLSearchParams(e),r=n.get(`q`),i=n.get(`room`)===`test`||t===`#test`?`test`:`level`;return{room:i,menu:n.get(`menu`)!==`0`&&!n.has(`shot`)&&i===`level`,shot:n.get(`shot`),forceTouch:n.get(`touch`)===`1`||n.has(`shot`),quality:r===`low`||r===`medium`||r===`high`?r:null}}function l3(e){let t=()=>e.emit(`state`,{phase:n.phase,paused:n.paused}),n={phase:`loading`,paused:!1,setPhase(e){n.phase!==e&&(n.phase=e,t())},setPaused(e){n.paused!==e&&(n.paused=e,t())}};return n}function u3(e,t){let n=new G,r={ready:!1,error:null,ctx:e,engine:t,setView(r){let i=e.level.heroViews.find(e=>e.id===r);return i?(t.frozen=!0,e.camera.position.fromArray(i.position),e.camera.lookAt(n.fromArray(i.target)),e.camera.fov=i.fov??e.settings.values.fov,e.camera.updateProjectionMatrix(),e.camera.updateMatrixWorld(!0),e.time=12,e.level.update?.(e.time,0),!0):!1},stats(){let t=e.renderer.info;return{calls:t.render.calls,triangles:t.render.triangles,textures:t.memory.textures,geometries:t.memory.geometries,programs:t.programs?.length??0}}};return window.__game=r,r}async function d3(e,t){let{retries:n=2,stallMs:r=2e4,retryDelayMs:i=400}=t,a=e.split(`/`).pop()??e,o=``;for(let a=0;a<=n;a++){a&&await new Promise(e=>setTimeout(e,i*a));let n=new AbortController,s,c=()=>{clearTimeout(s),s=setTimeout(()=>n.abort(Error(`the connection stalled`)),r)};try{c();let r=await t.fetch(e,{signal:n.signal,cache:a?`reload`:`default`});if(!r.ok)throw Error(`server answered ${r.status}`);let i=await f3(r,e=>{c(),t.onBytes(e)});if(i.byteLength!==t.bytes)throw Error(`expected ${t.bytes} bytes, got ${i.byteLength}`);return t.onBytes(i.byteLength),i}catch(e){o=e instanceof Error?e.message:String(e)}finally{clearTimeout(s)}}throw Error(`Could not download ${a}: ${o}. Check the connection and retry.`)}async function f3(e,t){if(!e.body)return e.arrayBuffer();let n=e.body.getReader(),r=[],i=0;for(;;){let{done:e,value:a}=await n.read();if(e)break;r.push(a),i+=a.byteLength,t(i)}let a=new Uint8Array(i),o=0;for(let e of r)a.set(e,o),o+=e.byteLength;return a.buffer}function p3(e){let t=JSON.parse(e);if(!Array.isArray(t?.entries))throw Error(`Asset list is damaged (assets/manifest.json has no entries).`);return t}function m3(e,t){let n=e.reduce((e,t)=>e+t,0),r=e.map(()=>0),i=0,a=()=>{let e=r.reduce((e,t)=>e+t,0),a=n>0?Math.min(1,e/n):1;a>i&&(i=a,t(i))};return{set(t,n){r[t]=Math.max(0,Math.min(n,e[t])),a()},done(t){this.set(t,e[t])},finish(){i<1&&(i=1,t(1))},get fraction(){return i}}}var h3=`modulepreload`,g3=function(e,t){return new URL(e,t).href},_3={},v3={},y3=function(e){return e.pathname.endsWith(`.css`)},b3=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},x3=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=g3(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=y3(i);return b3(_3,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?v3[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:h3,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete v3[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(v3[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},S3=6;function C3(e,t={}){let n=t.fetch??((e,t)=>fetch(e,t)),r=new Map,i=new Map,a,o,s,c=0,l=()=>t.baseUrl??new URL(`assets/`,document.baseURI).href;async function u(){let e=`${l()}manifest.json`,r=``;for(let i=0;i<3;i++){i&&await new Promise(e=>setTimeout(e,(t.retryDelayMs??400)*i));try{let t=await n(e,{cache:`no-cache`});if(t.status===404)return{version:1,entries:[]};if(!t.ok)throw Error(`server answered ${t.status}`);let r=await t.text();return r.trimStart().startsWith(`<`)?{version:1,entries:[]}:p3(r)}catch(e){r=e instanceof Error?e.message:String(e)}}throw Error(`Could not load the asset list: ${r}. Check the connection and retry.`)}async function d(t,n){if(t.type===`audio`)return{type:`audio`,value:n};let r=await(o??=x3(()=>import(`./decoders-DUu5B2OP.js`),[],import.meta.url).catch(e=>{throw o=void 0,e}));return s??=r.createDecoders(e,l()),t.type===`texture`?{type:`texture`,value:await s.texture(n,t)}:{type:`model`,value:await s.model(n,t)}}function f(e,a){if(r.has(e.id))return a(e.bytes),Promise.resolve();let o=i.get(e.id);if(!o){let a=new Set,s=c;o={promise:d3(l()+e.url,{fetch:n,bytes:e.bytes,retryDelayMs:t.retryDelayMs,onBytes:e=>{for(let t of a)t(e)}}).then(t=>d(e,t)).then(t=>{s===c?r.set(e.id,t):p(t)}).catch(t=>{throw i.delete(e.id),t}),listeners:a},i.set(e.id,o)}return o.listeners.add(a),o.promise.then(()=>a(e.bytes))}function p(e){e.type===`texture`?e.value.dispose():e.type===`model`&&x3(()=>import(`./decoders-DUu5B2OP.js`).then(t=>t.disposeModel(e.value)),[],import.meta.url)}function m(e,t){let n=r.get(e);if(!n)throw Error(`Asset not loaded: "${e}". Check it is in the manifest and its group has loaded.`);if(n.type!==t)throw Error(`Asset "${e}" is ${n.type}, not ${t}.`);return n.value}return{async loadGroup(e,t){a??=u().catch(e=>{throw a=void 0,e});let n=(await a).entries.filter(t=>t.group===e),r=``,i=m3(n.map(e=>e.bytes),e=>t?.(e,r)),o={texture:`textures`,model:`models`,audio:`sound`},s=0,c=[],l=()=>e===`first`&&c.length>0;if(await Promise.all(Array.from({length:Math.min(S3,n.length)},async()=>{for(;s<n.length&&!l();){let e=s++,t=n[e];try{await f(t,n=>{r=`Loading ${o[t.type]}`,i.set(e,n)})}catch(e){c.push(e)}}})),c.length===1||e===`first`&&c.length)throw c[0];if(c.length){let e=c.map(e=>e instanceof Error?e.message:String(e));throw Error(`${c.length} files failed to load:
${e.join(`
`)}`)}i.finish()},texture:e=>m(e,`texture`),model(e){let t=m(e,`model`);return s.clone(t)},audio:e=>m(e,`audio`).slice(0),has:e=>r.has(e),dispose(){c++;for(let e of r.values())p(e);r.clear(),i.clear(),a=void 0,s?.dispose(),s=void 0}}}var w3=[{key:`exposure`,label:`Exposure`,min:.2,max:3,step:.01},{key:`contrast`,label:`Contrast`,min:.5,max:1.8,step:.01},{key:`saturation`,label:`Saturation`,min:0,max:2,step:.01},{key:`haze`,label:`Haze`,min:0,max:2,step:.01},{key:`grain`,label:`Grain`,min:0,max:1,step:.01},{key:`halation`,label:`Halation`,min:0,max:1.5,step:.01},{key:`vignette`,label:`Vignette`,min:0,max:1,step:.01},{key:`sunAzimuth`,label:`Sun azimuth`,min:-180,max:180,step:1},{key:`sunElevation`,label:`Sun elevation`,min:0,max:60,step:.5}],T3=[{key:`shadowTint`,label:`Shadow tint`},{key:`highlightTint`,label:`Highlight tint`},{key:`hazeColor`,label:`Haze colour`}],E3=e=>`#${(e&0xffffff).toString(16).padStart(6,`0`)}`;function e6(e){if(typeof e==`number`)return Number.isInteger(e)&&e>=0&&e<=0xffffff?e:null;if(typeof e!=`string`)return null;let t=/^\s*(?:#|0x)?([0-9a-f]{6})\s*$/i.exec(e);return t?parseInt(t[1],16):null}function t6(e,t){return t.toFixed(e.step>=1?0:e.step>=.5?1:2)}function n6(e){let t={};for(let n of w3)t[n.key]=Math.round(e[n.key]*1e3)/1e3;for(let n of T3)t[n.key]=E3(e[n.key]);return JSON.stringify(t,null,2)}function r6(e){let t;try{let n=e.replace(/[“”]/g,`"`);t=JSON.parse(n.slice(n.indexOf(`{`),n.lastIndexOf(`}`)+1))}catch{throw Error(`Not readable JSON`)}let n=t??{},r={};for(let e of w3){let t=n[e.key];typeof t==`number`&&Number.isFinite(t)&&(r[e.key]=Math.min(e.max,Math.max(e.min,t)))}for(let e of T3){let t=e6(n[e.key]);t!==null&&(r[e.key]=t)}if(Object.keys(r).length===0)throw Error(`No look values found`);return r}var i6=`
.dbg{position:fixed;top:calc(var(--sat) + 6px);bottom:calc(var(--sab) + 6px);width:232px;z-index:1000;display:flex;flex-direction:column;
  pointer-events:auto;background:rgba(11,18,20,.86);border:1px solid rgba(181,169,138,.22);border-radius:10px;color:#D8CFB5;
  font:12px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;touch-action:pan-y}
.dbg[hidden],.dbg [hidden]{display:none}
.dbg.right{right:calc(var(--sar) + 6px)}
.dbg.left{left:calc(var(--sal) + 6px)}
.dbg-head{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 12px;border-bottom:1px solid rgba(181,169,138,.16);touch-action:none;cursor:grab}
.dbg-title{flex:1;font-weight:600;letter-spacing:.12em;font-size:11px}
.dbg button{font:inherit;color:inherit;background:rgba(181,169,138,.12);border:0;border-radius:6px;min-width:34px;min-height:34px;padding:0 8px;cursor:pointer;touch-action:manipulation}
.dbg button:active{background:rgba(217,72,28,.55)}
.dbg button:disabled{opacity:.25;background:none;cursor:default}
.dbg-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding:2px 4px 6px 12px}
.dbg-row{display:grid;grid-template-columns:1fr auto 34px;align-items:center;column-gap:6px;touch-action:pan-y}
.dbg-row output{color:#D8CFB5}
.dbg-slider{grid-column:1/-1;position:relative;height:28px;margin-right:8px;touch-action:pan-y;cursor:pointer;border-radius:6px}
.dbg-slider:focus-visible{outline:1px solid #7F929C}
.dbg-track{position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:#24343F;overflow:hidden}
.dbg-fill{height:100%;background:#D9481C}
.dbg-thumb{position:absolute;top:6px;width:16px;height:16px;border-radius:50%;background:#8C8570;box-shadow:0 0 0 1px #0B1214}
.dbg-row input[type=color]{width:44px;height:30px;padding:0;border:0;background:none;touch-action:manipulation}
.dbg-row.color{grid-template-columns:1fr auto auto 34px;min-height:38px}
.dbg-foot{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-top:1px solid rgba(181,169,138,.16)}
.dbg-foot button{flex:1 0 auto;white-space:nowrap}
.dbg-box{width:100%;height:96px;font:11px/1.35 ui-monospace,monospace;color:#D8CFB5;background:#05090a;border:1px solid rgba(181,169,138,.3);border-radius:6px;padding:6px;
  -webkit-user-select:text;user-select:text;touch-action:pan-y}
.dbg-note{width:100%;color:#7F929C;min-height:0}
.dbg-note:empty{display:none}
`,a6=10,o6=1.2;function s6(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,Math.round(n*1e3)/1e3))}function c6(e,t,n,r){let i=document.createElement(`div`);i.className=`dbg-slider`,i.tabIndex=0,i.setAttribute(`role`,`slider`),i.setAttribute(`aria-valuemin`,String(e.min)),i.setAttribute(`aria-valuemax`,String(e.max));let a=document.createElement(`div`);a.className=`dbg-track`;let o=document.createElement(`div`);o.className=`dbg-fill`;let s=document.createElement(`div`);s.className=`dbg-thumb`,a.append(o),i.append(a,s);let c=null,l=`undecided`,u=0,d=0,f=0,p=t=>{let r=i.getBoundingClientRect();n(function(e,t,n,r){let i=Math.min(1,Math.max(0,(t-n-8)/Math.max(1,r-16)));return s6(e,e.min+i*(e.max-e.min))}(e,t,r.left,r.width))};return i.addEventListener(`pointerdown`,e=>{c===null&&e.button===0&&(c=e.pointerId,l=`undecided`,u=e.clientX,d=e.clientY,f=t())}),i.addEventListener(`pointermove`,e=>{e.pointerId===c&&(l===`undecided`&&(l=function(e,t){return Math.hypot(e,t)<a6?`undecided`:Math.abs(e)>Math.abs(t)*o6?`drag`:`scroll`}(e.clientX-u,e.clientY-d))===`drag`&&i.setPointerCapture(e.pointerId),l===`drag`&&p(e.clientX))}),i.addEventListener(`pointerup`,e=>{e.pointerId===c&&(c=null,l===`undecided`&&!r()&&p(e.clientX))}),i.addEventListener(`pointercancel`,e=>{e.pointerId===c&&(c=null,l===`drag`&&n(f))}),i.addEventListener(`keydown`,r=>{let i=(e.max-e.min)/10,a={ArrowLeft:t()-e.step,ArrowDown:t()-e.step,ArrowRight:t()+e.step,ArrowUp:t()+e.step,PageDown:t()-i,PageUp:t()+i,Home:e.min,End:e.max}[r.key];a!==void 0&&(r.preventDefault(),n(s6(e,a)))}),{element:i,show(t,n){let r=(t-e.min)/(e.max-e.min),a=Math.min(1,Math.max(0,r));s.style.left=`calc(${a*100}% - ${a*16}px)`,o.style.width=`${a*100}%`,i.setAttribute(`aria-valuenow`,String(t)),i.setAttribute(`aria-valuetext`,n)}}}var l6=250,u6=150,d6=[`pointerdown`,`pointermove`,`touchstart`,`touchmove`,`touchend`,`touchcancel`,`mousedown`,`mousemove`,`mouseup`,`click`,`dblclick`,`wheel`,`contextmenu`];function f6(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function p6(e,t,n){let r=f6(`button`,``,e);return r.type=`button`,r.title=t,r.setAttribute(`aria-label`,t),r.addEventListener(`click`,n),r}var m6=e=>e instanceof HTMLTextAreaElement||e instanceof HTMLInputElement&&e.type===`text`;function h6(e){if(e.params.shot!==null)return{name:`debug-panel`,runsWhenPaused:!0};let t={...e.look},n=!1,r=-1/0,i=!1,a=[],o=()=>{for(let e of a)e()},s=f6(`style`);s.textContent=i6;let c=f6(`div`,`dbg right`);c.hidden=!0,c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-label`,`Look panel`);let l=f6(`div`,`dbg-head`),u=e=>{c.classList.toggle(`left`,e===`left`),c.classList.toggle(`right`,e===`right`)};l.append(f6(`span`,`dbg-title`,`LOOK`),p6(`⇄`,`Move to the other side`,()=>u(c.classList.contains(`left`)?`right`:`left`)),p6(`✕`,`Close`,()=>w(!1)));let d=null;l.addEventListener(`pointerdown`,e=>{e.target instanceof HTMLButtonElement||(d=e.pointerId,l.setPointerCapture(e.pointerId))}),l.addEventListener(`pointermove`,e=>{e.pointerId===d&&u(e.clientX<window.innerWidth/2?`left`:`right`)});let f=e=>{e.pointerId===d&&(d=null)};l.addEventListener(`pointerup`,f),l.addEventListener(`pointercancel`,f),l.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1});let p=f6(`div`,`dbg-body`),m=-1/0;p.addEventListener(`scroll`,()=>{m=performance.now()},{passive:!0});let h=()=>performance.now()-m<u6;for(let n of w3){let r=f6(`div`,`dbg-row`),i=f6(`span`,``,n.label);i.id=`dbg-${n.key}-label`;let s=f6(`output`),c=p6(`↺`,`Reset ${n.label}`,()=>{e.look[n.key]=t[n.key],o()}),l=c6(n,()=>e.look[n.key],t=>{e.look[n.key]=t,u()},h);l.element.id=`dbg-${n.key}`,l.element.setAttribute(`aria-labelledby`,i.id);let u=()=>{let r=t6(n,e.look[n.key]);s.textContent=r,l.show(e.look[n.key],r),c.disabled=e.look[n.key]===t[n.key]};a.push(u),r.append(i,s,c,l.element),p.append(r)}for(let{key:n,label:r}of T3){let i=f6(`div`,`dbg-row color`),s=f6(`label`,``,r);s.htmlFor=`dbg-${n}`;let c=f6(`output`),l=f6(`input`);l.type=`color`,l.id=`dbg-${n}`;let u=p6(`↺`,`Reset ${r}`,()=>{e.look[n]=t[n],o()}),d=()=>{c.textContent=E3(e.look[n]),u.disabled=e.look[n]===t[n]};l.addEventListener(`input`,()=>{let t=e6(l.value);t!==null&&(e.look[n]=t),d()}),a.push(()=>{l.value=E3(e.look[n]),d()}),i.append(s,c,l,u),p.append(i)}let g=f6(`div`,`dbg-foot`),_=f6(`textarea`,`dbg-box`);_.hidden=!0,_.spellcheck=!1,_.setAttribute(`aria-label`,`Look values as JSON`);let v=f6(`div`,`dbg-note`);v.setAttribute(`role`,`status`);let y=p6(`Apply pasted`,`Apply pasted values`,()=>{try{Object.assign(e.look,r6(_.value)),o(),b(!1),v.textContent=`Values applied`}catch(e){v.textContent=e instanceof Error?e.message:String(e)}});y.hidden=!0;let b=(e,t=``,n=!1)=>{_.hidden=!e,y.hidden=!(e&&n),_.value=t},x=p6(`Copy values`,`Copy values`,()=>{let t=n6(e.look),n=()=>{b(!0,t),_.focus(),_.setSelectionRange(0,_.value.length,`backward`),_.scrollTop=0,v.textContent=`Clipboard blocked: copy the text above`};try{navigator.clipboard.writeText(t).then(()=>{b(!1),v.textContent=`Copied`},n)}catch{n()}}),S=p6(`Paste`,`Paste values`,()=>{!_.hidden&&!y.hidden?(b(!1),v.textContent=``):(b(!0,``,!0),_.focus(),v.textContent=`Paste the values above, then apply`)}),C=p6(`Reset all`,`Reset all values`,()=>{Object.assign(e.look,t),o(),b(!1),v.textContent=``});g.append(_,y,v,x,S,C),c.append(l,p,g);function w(t){i=t,c.hidden=!t,t?(o(),e.input.reset(),document.pointerLockElement&&document.exitPointerLock?.()):(b(!1),v.textContent=``,document.activeElement?.blur?.())}for(let e of d6)c.addEventListener(e,e=>e.stopPropagation(),{passive:!0});let T=new Set;c.addEventListener(`pointerdown`,e=>T.add(e.pointerId),!0);for(let e of[`pointerup`,`pointercancel`])c.addEventListener(e,e=>{T.delete(e.pointerId)&&e.stopPropagation()});let E=e=>e.code===`KeyG`&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!m6(e.target),D=e=>{E(e)&&(n=!0)};return c.addEventListener(`keydown`,e=>{D(e),e.stopPropagation()}),window.addEventListener(`keydown`,D),{name:`debug-panel`,runsWhenPaused:!0,init(){e.ui.append(s,c)},update(){if(!e.input.consume(`debug`)&&!n)return;n=!1;let t=performance.now();t-r<l6||(r=t,w(!i))},dispose(){window.removeEventListener(`keydown`,D),c.remove(),s.remove()}}}var g6=Math.PI/180,_6=.6*g6,v6=3*g6,y6=30*g6,b6=250;function x6(){let e=new wr,t=new yn,n=new yn(-Math.SQRT1_2,0,0,Math.SQRT1_2),r=new G,i=0,a=0,o=-1/0;return{reset(){o=-1/0},sample(s,c,l,u,d,f){e.set(c*g6,s*g6,-l*g6,`YXZ`),r.set(0,0,-1).applyQuaternion(t.setFromEuler(e).multiply(n));let p=Math.atan2(-r.x,-r.z),m=Math.asin(Math.max(-1,Math.min(1,r.y))),h=u-o,g=-Math.atan2(Math.sin(p-i),Math.cos(p-i)),_=m-a;if(i=p,a=m,o=u,!(h>0&&h<=b6))return;Math.abs(m)>80*g6&&(g=0);let v=Math.hypot(g,_);if(v>y6)return;let y=Math.max(0,Math.min(1,(v/(h/1e3)-_6)/(v6-_6)))*d;f.x+=g*y,f.y+=_*y}}}var S6={samples:0},C6=!1;function w6(){let e=globalThis.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);if(C6||typeof e.requestPermission!=`function`)return Promise.resolve(!0);try{return e.requestPermission().then(e=>C6=e!==`denied`,()=>!1)}catch{return Promise.resolve(!1)}}var T6=(e,t=`0 0 32 32`)=>`<svg viewBox="${t}" aria-hidden="true">${e}</svg>`,E6={fire:T6(`<path class="fill" d="M11 27V14c0-4 2-8 5-10 3 2 5 6 5 10v13z"/><path d="M11 22h10"/>`),aim:T6(`<circle cx="16" cy="16" r="9"/><path d="M16 2v8M16 22v8M2 16h8M22 16h8"/>`),reload:T6(`<path d="M25 11a10 10 0 1 0 1 8"/><path d="M26 4v8h-8"/>`),crouch:T6(`<path d="M7 7l9 9 9-9M7 15l9 9 9-9M8 29h16"/>`),jump:T6(`<path d="M7 16l9-9 9 9M7 24l9-9 9 9M8 29h16"/>`),pause:T6(`<path d="M11 7v18M21 7v18"/>`),swap:T6(`<path class="fill" d="M3 9h34l2-3h4v7h7v4H39l-3 3h-8l-3 7h-6l2-8h-6l-3 3H3l3-7H3z"/><path d="M52 8a10 10 0 0 1 2 13m0 0 3-4m-3 4-5-2"/>`,`0 0 64 32`)};function eb(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;visibility:hidden;pointer-events:none;padding:var(--sat) var(--sar) var(--sab) var(--sal)`,e.appendChild(t);let n={top:0,right:0,bottom:0,left:0};return{read(){let e=getComputedStyle(t);return n.top=parseFloat(e.paddingTop)||0,n.right=parseFloat(e.paddingRight)||0,n.bottom=Math.max(14,parseFloat(e.paddingBottom)||0),n.left=parseFloat(e.paddingLeft)||0,n},remove:()=>t.remove()}}function tb(e=`touch`){let t=new Map,n=new Set,r=new Set,i={move:new W,look:new W,sprint:!1,device:e,held:e=>r.has(e)||(t.get(e)??0)>0,consume:e=>n.delete(e),press(e){t.set(e,(t.get(e)??0)+1),n.add(e),e===`jump`&&r.delete(`crouch`)},release(e){let n=t.get(e)??0;n>0&&t.set(e,n-1)},toggle(e){r.delete(e)||(r.add(e),n.add(e))},clearToggle(e){r.delete(e)},reset(){t.clear(),n.clear(),r.clear(),i.move.set(0,0),i.look.set(0,0),i.sprint=!1}};return i}var nb=.0022;function rb(e,t,n){let r=new Set,i=new Set,a=!1,o=!1,s=0,c=!1,l=!1,u=[],d=(e,t,n,r)=>{e.addEventListener(t,n,r),u.push(()=>e.removeEventListener(t,n,r))};function f(){let e=(r.has(`KeyD`)||r.has(`ArrowRight`)?1:0)-(r.has(`KeyA`)||r.has(`ArrowLeft`)?1:0),n=(r.has(`KeyW`)||r.has(`ArrowUp`)?1:0)-(r.has(`KeyS`)||r.has(`ArrowDown`)?1:0),i=Math.hypot(e,n)||1;t.move.set(e/i,n/i);let a=n>0&&(r.has(`ShiftLeft`)||r.has(`ShiftRight`));a?c||(t.clearToggle(`crouch`),t.clearToggle(`aim`)):l=!1,c=a,t.sprint=a&&!l}function p(){c&&(l=!0,t.sprint=!1)}let m=e=>{t.press(e),t.release(e)};d(window,`keydown`,i=>{if(!(i.target instanceof HTMLInputElement||i.target instanceof HTMLSelectElement)&&!(i.target instanceof HTMLButtonElement&&i.code!==`Escape`&&i.code!==`KeyP`)&&((i.code===`Space`||i.code.startsWith(`Arrow`)||i.ctrlKey&&a)&&i.preventDefault(),!i.repeat)){if(n.used(),i.code===`Escape`||i.code===`KeyP`)return n.pause();if(i.code===`KeyG`)return m(`debug`);e.state.paused||(r.add(i.code),i.code===`Space`?t.press(`jump`):i.code===`KeyR`?m(`reload`):i.code===`KeyQ`?m(`swap`):(i.code===`KeyC`||i.code===`ControlLeft`||i.code===`ControlRight`)&&(t.toggle(`crouch`),t.held(`crouch`)&&p()),f())}}),d(window,`keyup`,e=>{r.delete(e.code)&&(e.code===`Space`&&t.release(`jump`),f())});function h(){if(!(o||a))try{e.canvas.requestPointerLock()?.catch?.(()=>{o=!0})}catch{o=!0}}d(document,`pointerlockerror`,()=>{o=!0}),d(document,`pointerlockchange`,()=>{let t=a;a=document.pointerLockElement===e.canvas,t&&!a&&!e.state.paused&&n.pause()});let g=e=>e===0?`fire`:e===2?`aim`:null;return d(window,`mousedown`,r=>{if(r.target!==e.canvas&&!a||(n.used(),e.state.paused))return;if(!a&&!o)return h();let s=g(r.button);s&&!i.has(r.button)&&(i.add(r.button),t.press(s),s===`aim`&&p()),r.preventDefault()}),d(window,`mouseup`,e=>{let n=g(e.button);n&&i.delete(e.button)&&t.release(n)}),d(window,`mousemove`,n=>{if(e.state.paused||!(a||o&&i.size>0))return;let r=e.settings.values,s=nb*r.sensitivity*(t.held(`aim`)?r.aimSensitivity:1);t.look.x+=n.movementX*s,t.look.y-=n.movementY*s}),d(window,`wheel`,t=>{e.state.paused||t.target!==e.canvas||Math.abs(t.deltaY)<1||t.timeStamp-s<200||(s=t.timeStamp,m(`swap`))},{passive:!0}),{lock:h,reset(){r.clear(),i.clear(),c=l=!1},unlock(){a&&document.exitPointerLock()},dispose(){for(let e of u)e()}}}var ib=.14,ab=1.3,ob=1.1,sb=1.8;function cb(e,t,n){e.originX=t,e.originY=n,e.knobX=e.knobY=e.x=e.y=0,e.sprint=!1}function lb(e,t,n,r){let i=t-e.originX,a=n-e.originY,o=Math.hypot(i,a);if(o>r*sb){let s=(o-r*sb)/o;e.originX+=i*s,e.originY+=a*s,i=t-e.originX,a=n-e.originY,o=r*sb}let s=o>0?i/o:0,c=o>0?a/o:0,l=Math.min(1,Math.max(0,(o/r-ib)/.86));e.x=s*l,e.y=-c*l,e.knobX=s*Math.min(o,r),e.knobY=c*Math.min(o,r),e.sprint=-c>.7&&o>r*(e.sprint?ob:ab)}function ub(e){e.knobX=e.knobY=e.x=e.y=0,e.sprint=!1}var db={fire:[130,100,88,88],aim:[130,214,58,58],jump:[44,128,60,60],crouch:[48,44,54,54],reload:[228,46,54,54],swap:[236,130,80,50],pause:[38,34,48,48]},fb=Object.keys(db),pb=48;function mb(e,t,n,r){let[i,,a]=db.swap,[,o,,s]=db.aim,c=(e*.6-n.right-2)/(i+a/2),l=(t-n.top-n.bottom)/(o+s/2);return Math.max(.7,Math.min(1.5,r,c,l))}function hb(e,t){if(e.w===e.h&&t.w===t.h)return Math.hypot(e.x-t.x,e.y-t.y)-(e.w+t.w)/2;let n=Math.max(0,Math.abs(e.x-t.x)-(e.w+t.w)/2),r=Math.max(0,Math.abs(e.y-t.y)-(e.h+t.h)/2);return Math.hypot(n,r)}var gb=(e,t)=>t?{...e,right:e.left}:e;function _b(e,t,n,r){let i=mb(e,t,gb(n,r.leftHanded),r.buttonScale),a=r.leftHanded?-1:1,o=(o,s)=>{let[c,l,u,d]=db[o],f=Math.max(pb,u*i),p=Math.max(pb,d*i),m=r.leftHanded?n.left+c*i:e-n.right-c*i,h=o===`pause`?n.top+l*i:t-n.bottom-l*i,g=s?r.buttonOffsets[o]:void 0;return g&&(m+=a*g.x*e,h+=g.y*t),m=Math.min(e-n.right-f/2,Math.max(n.left+f/2,m)),h=Math.min(t-n.bottom-p/2,Math.max(n.top+p/2,h)),{id:o,x:m,y:h,w:f,h:p}},s=o=>{let s=56*i,c=r.leftHanded?e-n.right-118:n.left+118,l=t-n.bottom-92,u=o?r.buttonOffsets.stick:void 0;u&&(c+=a*u.x*e,l+=u.y*t);let d=r.leftHanded?e*.6:n.left+s,f=r.leftHanded?e-n.right-s:e*.4;return c=Math.min(f,Math.max(d,c)),l=Math.min(t-n.bottom-s,Math.max(n.top+s,l)),{x:c,y:l,r:s}},c=fb.map(e=>o(e,!0)),l=s(!0),u=e=>hb(e,{x:l.x,y:l.y,w:l.r*2,h:l.r*2})<0,d=new Set(fb.filter(e=>r.buttonOffsets[e])),f=!!r.buttonOffsets.stick;for(let e=!0;e;){e=!1;for(let t=0;t<c.length;t++){let n=c[t].id;d.has(n)&&(u(c[t])||c.some((e,n)=>n!==t&&hb(c[t],e)<0))&&(c[t]=o(n,!1),d.delete(n),e=!0)}f&&c.some(e=>!d.has(e.id)&&u(e))&&(l=s(!1),f=!1,e=!0)}return{buttons:c,stick:l}}function vb(e,t,n){let r=null,i=5;for(let a of e){let e;(e=a.w===a.h?Math.hypot(t-a.x,n-a.y)-a.w/2:Math.max(Math.abs(t-a.x)-a.w/2,Math.abs(n-a.y)-a.h/2))<=i&&(i=e,r=a.id)}return r}function yb(e){let t=document.createElement(`div`);return t.className=`ctl-screen ctl-rotate`,t.hidden=!0,t.setAttribute(`role`,`alert`),t.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="8" width="24" height="44" rx="4"/><path d="M50 40c6 8 2 18-12 18m0 0 5-5m-5 5 5 5"/></svg><strong>Rotate your phone</strong>`,e.appendChild(t),{show(e){t.hidden=!e},dispose(){t.remove()}}}var bb=.0055;function xb(e,t){let n=new Map,r={originX:0,originY:0,knobX:0,knobY:0,x:0,y:0,sprint:!1},i=[],a=1,o=1,s=!1,c=0,l=0,u=!1,d=e=>t().leftHanded?e>a*.6:e<a*.4;function f(t,n){let i=r.sprint;lb(r,t,n,56*o),e.move.set(r.x,r.y),r.sprint?i||(e.clearToggle(`crouch`),e.clearToggle(`aim`)):s=!1,e.sprint=r.sprint&&!s}function p(){let e=null;for(let t of n.values())t.owner===`spare`&&(e=t);e&&(e.owner=`stick`,cb(r,e.startX,e.startY),s=!1,f(e.x,e.y))}function m(t){let n=t.owner;n===`stick`?(ub(r),e.move.set(0,0),e.sprint=!1):(n===`fire`||n===`reload`||n===`jump`||n===`swap`)&&e.release(n)}function h(t,r){let i=n.get(t);i&&(n.delete(t),m(i),i.owner===`stick`&&p(),n.size===0&&(u&&l===3&&r-c<500&&(e.press(`debug`),e.release(`debug`)),u=!1))}return{stick:r,down:function(t,a,o,f){let p=n.get(t);p&&(m(p),n.delete(t)),n.size===0&&(c=f,l=0,u=!0),l++,f-c>250&&(u=!1);let h=vb(i,a,o),g;if(h)g=h,u=!1,h===`aim`||h===`crouch`?(e.toggle(h),r.sprint&&e.held(h)&&(s=!0,e.sprint=!1)):e.press(h);else if(d(a)){u=!1;let e=!1;for(let t of n.values())t.owner===`stick`&&(e=!0);g=e?`spare`:`stick`,e||(cb(r,a,o),s=!1)}else g=`look`;return n.set(t,{owner:g,x:a,y:o,startX:a,startY:o,time:f}),g},move:function(r,i,a,o){let s=n.get(r);if(!s)return;let c=i-s.x,l=a-s.y,d=Math.max(4,o-s.time);s.x=i,s.y=a,s.time=o,Math.hypot(i-s.startX,a-s.startY)>12&&(u=!1);let p=t();if(s.owner===`stick`)f(i,a);else if(s.owner===`look`||s.owner===`fire`||s.owner===`aim`||s.owner===`jump`){let t=bb*(1+Math.min(.6,Math.max(0,Math.hypot(c,l)/d-.35)*.5))*p.sensitivity*(e.held(`aim`)?p.aimSensitivity:1);e.look.x+=c*t,e.look.y-=l*t}},up:h,cancel:function(e,t){u=!1,h(e,t)},reset:function(){n.clear(),u=!1,s=!1,ub(r),e.reset()},setLayout(e,t,n=1){a=e,i=t,o=n},owner:e=>n.get(e)?.owner??null,pressed(e){for(let t of n.values())if(t.owner===e)return!0;return!1},get count(){return n.size}}}function Sb(e){let t=tb(window.matchMedia?.(`(pointer: coarse)`).matches??navigator.maxTouchPoints>0?`touch`:`mouse`),n=xb(t,()=>e.settings.values),r=e.params.shot!==null,i=document.createElement(`div`);i.className=`ctl-root`;let a=document.createElement(`div`);a.className=`ctl-stick idle`,a.innerHTML=`<div class="ctl-knob"></div><div class="ctl-run"><svg viewBox="0 0 32 32"><path d="M8 17l8-8 8 8M8 25l8-8 8 8"/></svg></div>`;let o=a.firstElementChild;i.appendChild(a);let s={};for(let e of fb){let t=document.createElement(`div`);t.className=`ctl-btn ctl-${e}`,t.dataset.button=e,t.innerHTML=E6[e],i.appendChild(t),s[e]=t}e.ui.appendChild(i);let c=eb(e.ui),l=!1,u=1,d=0,f=0;function p(){let a=window.innerWidth,o=window.innerHeight,p=c.read(),g=e.settings.values,{buttons:v,stick:y}=_b(a,o,p,g);u=y.r/56,n.setLayout(a,v,u);for(let e of v){let t=s[e.id];t.style.width=`${e.w}px`,t.style.height=`${e.h}px`,t.style.transform=`translate(${e.x-e.w/2}px, ${e.y-e.h/2}px)`}i.style.setProperty(`--ctl-opacity`,String(g.buttonOpacity)),d=y.x,f=y.y;let b=t.device===`touch`&&o>a;b!==l&&(l=b)&&_(),i.hidden=!(r||e.params.forceTouch||t.device===`touch`),h.show(l&&!r),m()}function m(){for(let e of fb)s[e].classList.toggle(`down`,n.pressed(e)),(e===`aim`||e===`crouch`)&&s[e].classList.toggle(`on`,t.held(e));let e=n.stick,r=n.pressed(`stick`);a.style.transform=`translate(${r?e.originX:d}px, ${r?e.originY:f}px) scale(${u})`,o.style.transform=`translate(${e.knobX/u}px, ${e.knobY/u}px)`,a.classList.toggle(`idle`,!r),a.classList.toggle(`sprint`,t.sprint)}let h=yb(e.ui);function g(){n.reset(),y.reset(),m()}function _(){r||(g(),e.state.phase!==`menu`&&e.state.phase!==`loading`&&e.state.setPaused(!0))}function v(e){t.device!==e&&(n.reset(),y.reset(),t.device=e,p())}let y=rb(e,t,{used:()=>v(`mouse`),pause(){e.state.phase!==`menu`&&(e.state.paused?l||e.state.setPaused(!1):(_(),y.unlock()))}}),b=[],x=(e,t,n,r)=>{e.addEventListener(t,n,r),b.push(()=>e.removeEventListener(t,n,r))},S=t=>t===i||t===e.canvas||t===e.ui||t===document.body;x(window,`pointerdown`,a=>{if(a.pointerType===`mouse`)a.target===i&&(v(`mouse`),y.lock());else if(S(a.target)&&(v(`touch`),!(e.state.paused||r))){try{a.target.setPointerCapture(a.pointerId)}catch{}if(n.down(a.pointerId,a.clientX,a.clientY,a.timeStamp),n.pressed(`pause`)&&t.consume(`pause`))return _();m()}}),x(window,`pointermove`,e=>{if(e.pointerType===`mouse`||n.owner(e.pointerId)===null)return;let t=e.getCoalescedEvents?.();if(t&&t.length)for(let r of t)n.move(e.pointerId,r.clientX,r.clientY,r.timeStamp);else n.move(e.pointerId,e.clientX,e.clientY,e.timeStamp);m()});let C=e=>{n.owner(e.pointerId)!==null&&(n.up(e.pointerId,e.timeStamp),m())},w=e=>{n.owner(e.pointerId)!==null&&(n.cancel(e.pointerId,e.timeStamp),m())};x(window,`pointerup`,C),x(window,`pointercancel`,w),x(window,`lostpointercapture`,w);let T=e=>e.preventDefault(),E={passive:!1};x(document,`touchstart`,e=>{S(e.target)&&e.preventDefault()},E),x(document,`touchmove`,e=>{(S(e.target)||e.touches.length>1)&&e.preventDefault()},E),x(document,`touchend`,e=>{S(e.target)&&e.cancelable&&e.preventDefault()},E);for(let e of[`gesturestart`,`gesturechange`,`gestureend`,`dblclick`,`contextmenu`,`selectstart`,`dragstart`])x(document,e,T,E);x(window,`blur`,()=>_()),x(document,`visibilitychange`,()=>{document.hidden&&_()}),x(window,`resize`,()=>{(function(){let e=window.innerWidth>=window.innerHeight;e!==D&&g(),D=e})(),p()});let D=window.innerWidth>=window.innerHeight,O=x6(),k={x:0,y:0},A=!1;function j(n){n.alpha!==null&&n.beta!==null&&n.gamma!==null&&(S6.samples++,k.x=k.y=0,O.sample(n.alpha,n.beta,n.gamma,n.timeStamp,e.settings.values.aimSensitivity/.6,k),e.state.phase===`playing`&&!e.state.paused&&t.held(`aim`)&&(t.look.x+=k.x,t.look.y+=k.y))}function M(){let t=e.settings.values.gyro&&!r;t!==A&&(A=t,O.reset(),t?window.addEventListener(`deviceorientation`,j):window.removeEventListener(`deviceorientation`,j))}return M(),b.push(e.events.on(`state`,e=>{(e.paused||e.phase!==`playing`)&&g()}),e.settings.onChange(e=>{e===`gyro`&&M(),p()}),()=>window.removeEventListener(`deviceorientation`,j)),{state:t,system:{name:`input`,runsWhenPaused:!0,init(){p()},update(){i.hidden||(s.aim.classList.toggle(`on`,t.held(`aim`)),s.crouch.classList.toggle(`on`,t.held(`crouch`)))},dispose(){for(let e of b)e();y.dispose(),h.dispose(),i.remove(),c.remove()}}}}var Cb={uSunDir:{value:new G(0,.15,-1)},uHazeCol:{value:new q},uGlowCol:{value:new q},uHazeAmt:{value:1},uGap:{value:new ur(-32,-24,-172,0)},uSky:{value:null},uDrift:{value:0},uTime:{value:0},uTier:{value:1},uLamp:{value:[new ur,new ur,new ur,new ur]},uPool:{value:new ur(0,0,1,0)}},wb=`
#define HAS_ATMO
uniform vec3 uSunDir; uniform vec3 uHazeCol; uniform vec3 uGlowCol; uniform float uHazeAmt; uniform vec4 uGap;
uniform float uTier; uniform vec4 uLamp[4]; uniform vec4 uPool;

/* Colour of a fully hazed ray: pale blue-grey air that turns to cream, then honey, toward the sun. */
/* g is how much of the sun's glow this ray picks up: all of it for open sky, less for solid shapes in front of it. */
vec3 atmoHazeG(vec3 dir, float g) {
  vec2 h = normalize(dir.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  float a2 = 2.0 * (1.0 - dot(h, hs)); // squared angle along the horizon
  float dy = dir.y - uSunDir.y;
  float wide = exp(-a2 * 1.5) * exp(-max(dir.y, 0.0) * 1.6);
  float tight = exp(-(a2 + dy * dy) * 9.0);
  vec3 cream = mix(uHazeCol * vec3(1.42, 1.16, 0.94), uGlowCol, 0.35);
  vec3 c = mix(uHazeCol * (0.78 + 0.22 * wide), cream, clamp(wide * 0.95, 0.0, 1.0) * g);
  return mix(c, uGlowCol, tight * 0.75 * g);
}
vec3 atmoHaze(vec3 dir) { return atmoHazeG(dir, 1.0); }
/* 0..1 haze amount between the camera and a point. */
float atmoAmount(vec3 cam, vec3 p) {
  vec3 v = p - cam;
  float d = length(v);
  float dy = v.y / 16.0;
  float e0 = exp(-max(cam.y, 0.0) / 16.0);
  float slab = abs(dy) > 0.001 ? e0 * (1.0 - exp(-clamp(dy, -4.0, 40.0))) / dy : e0;
  float start = max(d - 12.0, 0.0);
  return 1.0 - exp(-uHazeAmt * start * (0.0014 + 0.0030 * slab));
}
/* Haze in front of a point: colour and amount. */
vec4 atmoVeil(vec3 cam, vec3 p) {
  vec3 v = p - cam;
  // Solid shapes stand in front of the glow: only the lit air between us and them carries it.
  float d = length(v);
  return vec4(atmoHazeG(v / d, mix(0.95, 0.55, smoothstep(0.0, 0.25, v.y / d)) * smoothstep(10.0, 160.0, d)), atmoAmount(cam, p));
}
vec3 atmoApply(vec3 col, vec3 cam, vec3 p) { vec4 h = atmoVeil(cam, p); return mix(col, h.rgb, h.a); }
/* Wet sheen: the bright mouth of the canyon mirrored in anything that faces it. n, v in world space. */
vec3 atmoSheen(vec3 n, vec3 v) {
  vec3 mouth = normalize(vec3(uSunDir.x * 0.7, 0.42, uSunDir.z));
  float s = max(dot(reflect(-v, n), mouth), 0.0);
  s *= s; s *= s;
  return mix(uHazeCol, uGlowCol, 0.4) * s * s;
}
/* Cold edge light for shaded man-made faces: tops, and faces turned to either end of the canyon, separate from each other. */
vec3 atmoEdge(vec3 n, vec3 v) {
  float rim = 1.0 - max(dot(n, v), 0.0);
  return uHazeCol * (0.10 * max(n.y, 0.0) + 0.08 * max(-n.x, 0.0) + 0.5 * rim * rim * rim);
}
/* Honey light from the lamps, for the diffuse term. The low tier gets glow cards instead. */
vec3 atmoLamps(vec3 p, vec3 n) {
  float s = 0.0;
  #if ! defined( LITE ) || ! defined( DENSE )
  #ifdef LITE
  // Only the lamps that can reach: 0 and 1 light the hut, 2 the bridge.
  bool hut = distance(p, uLamp[0].xyz) < 11.0;
  if (uTier > 0.5 && (hut || distance(p, uLamp[2].xyz) < 9.0)) for (int i = hut ? 0 : 2; i < (hut ? 2 : 3); i++) {
  #else
  if (uTier > 0.5) for (int i = 0; i < 4; i++) {
  #endif
    vec3 d = uLamp[i].xyz - p;
    float r = dot(d, d), w = max(1.0 - r * 0.012, 0.0);
    s += uLamp[i].w * w * w * max(dot(d, n) * inversesqrt(r + 0.01) * 0.85 + 0.15, 0.0) / (0.5 + r);
  }
  #endif
  return vec3(1.0, 0.52, 0.21) * s;
}
/* Sunlight that reaches a point past the west wall, 0..1, soft edged. */
#if defined( LITE ) && defined( ATMO_FRAG )
/* Worked out per vertex: it changes over metres, not over pixels. */
varying float vSun;
float atmoSun(vec3 p) { return vSun; }
#else
float atmoSun(vec3 p) {
  if (uGap.w < 0.5 || p.x < uGap.x + 2.0 || p.z < -135.0) return 1.0;
  float t = (uGap.x - p.x) / min(uSunDir.x, -0.02);
  vec2 q = vec2(p.y, p.z) + t * uSunDir.yz;
  float open = smoothstep(uGap.y + 9.0, uGap.y - 9.0, q.y) * smoothstep(uGap.z - 12.0, uGap.z + 12.0, q.y);
  // Clouds near the sun dapple the high walls: broad soft pools of gold, no regular beat.
  float cloud = 0.62 + 0.38 * smoothstep(-0.7, 0.5, sin(p.z * 0.061 + p.y * 0.035 + 0.6) + 0.5 * sin(p.z * 0.137 - p.y * 0.07 + 1.3));
  // The foot of the east wall stands in the ship's and the headland's shade, so figures on dock and shore read against it.
  float climb = 9.0 - 0.05 * p.z + 20.0 * smoothstep(-40.0, -10.0, p.z) + 2.2 * sin(p.z * 0.17) + 1.1 * sin(p.z * 0.43 + 1.0);
  float wall = smoothstep(35.0, 37.5, p.x);
  vec2 pool = p.xz - uPool.xy;
  return open * mix(1.0, cloud * mix(0.18, 1.0, smoothstep(climb - 5.0, climb + 7.0, p.y)), wall) * (1.0 + uPool.w * exp(-dot(pool, pool) * uPool.z));
}
#endif
/* Warm rim on edges turned to the sun: lifts figures, crates and masts off the haze. */
vec3 atmoRim(vec3 n, vec3 v, vec3 p) {
  float f = 1.0 - max(dot(n, v), 0.0);
  return uGlowCol * (f * f * f * (1.0 - 0.9 * max(n.y, 0.0)) * smoothstep(-0.05, 0.75, dot(n, normalize(vec3(uSunDir.x * 1.6, 0.45, uSunDir.z)))) * (0.4 + 0.6 * min(atmoSun(p), 1.0)));
}
`,Tb=`
uniform sampler2D uSky; uniform float uDrift;
vec3 atmoSky(vec3 dir, float lod) {
  vec2 h = normalize(dir.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  float az = atan(hs.x * h.y - hs.y * h.x, dot(h, hs));
  float el = asin(clamp(dir.y, 0.0, 1.0)) * 0.63662;
  vec3 t = textureLod(uSky, vec2(0.5 + az * 0.159155 + uDrift, clamp(pow(el, 0.7), 0.01, 0.985)), lod).rgb;
  t = t * (0.62 + 1.35 * dot(t, vec3(0.3, 0.6, 0.1)));
  // The lowest band is the haze itself, so ridges and sea melt into it exactly.
  return mix(t * 1.25, atmoHaze(dir), exp(-max(dir.y, 0.0) * 11.0) * 0.96);
}
/* The sky without a texture read: the low tier's reflections. */
vec3 atmoSkyLite(vec3 dir) { return mix(atmoHaze(dir), uHazeCol * vec3(0.74, 0.92, 1.06), smoothstep(0.05, 0.75, dir.y)); }
float atmoOpen = 1.0; // set by atmoMirror: how much of the sky the ray really reaches
/* How much of a box a ray passes through, softened: a stand-in for what still water would mirror. */
float atmoBox(vec3 p, vec3 r, vec3 lo, vec3 hi, float soft) {
  vec3 k = 1.0 / (r + vec3(1e-4)), a = (lo - p) * k, b = (hi - p) * k, n = min(a, b), f = max(a, b);
  float t0 = max(max(n.x, n.y), max(n.z, 0.0)), t1 = min(min(f.x, f.y), f.z);
  return smoothstep(0.0, soft, t1 - t0);
}
/* The sun's long soft column on anything wet and level. */
vec3 atmoStreak(vec3 r) {
  vec2 h = normalize(r.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  return uGlowCol * vec3(1.0, 0.86, 0.66) * exp(-2.0 * (1.0 - dot(h, hs)) * 26.0) * exp(-max(r.y, 0.0) * 3.2) * atmoOpen;
}
/* What a reflected ray sees: sky, a canyon wall in haze, or the ship. */
#ifdef LITE
/* Lite: glow is the haze toward the ray, handed in where the caller has it already. */
vec3 atmoMirrorL(vec3 p, vec3 r, float lod, vec3 glow) {
  vec3 sky = lod < 2.4 ? atmoSky(r, lod) : mix(glow, uHazeCol * vec3(0.74, 0.92, 1.06), smoothstep(0.05, 0.75, r.y));
  float t = min(abs((r.x > 0.0 ? 42.0 - p.x : -32.0 - p.x) / (abs(r.x) + 0.001)), 2000.0);
  vec3 h = p + r * t;
  float solid = (r.x > 0.0 ? smoothstep(-150.0, -105.0, h.z) : smoothstep(-34.0, -18.0, h.z)) * smoothstep(112.0, 78.0, h.y);
  vec3 rock = r.x > 0.0 ? mix(vec3(0.10, 0.12, 0.13), vec3(0.62, 0.44, 0.28), smoothstep(4.0, 26.0, h.y) * 0.8) : vec3(0.12, 0.155, 0.175);
  sky = mix(sky, mix(rock, mix(uHazeCol * 0.85, glow, 0.6), min(t * 0.0045 * uHazeAmt, 0.85)), solid);
  atmoOpen = 1.0 - solid;
  float box = p.y < 1.0 ? atmoBox(p, r, vec3(-6.4, 0.2, -35.0), vec3(6.4, 4.3, 34.0), 1.6) * 0.8 : atmoBox(p, r, vec3(-4.6, 3.2, -2.0), vec3(4.6, 9.2, 12.0), 7.0) * 0.75;
  atmoOpen *= 1.0 - box;
  return mix(sky, p.y < 1.0 ? vec3(0.055, 0.10, 0.12) : vec3(0.16, 0.165, 0.165), box);
}
vec3 atmoMirror(vec3 p, vec3 r, float lod) { return atmoMirrorL(p, r, lod, atmoHaze(r)); }
#else
vec3 atmoMirror(vec3 p, vec3 r, float lod) {
  vec3 sky;
  // Below the high tier blurred reflections do without the painted sky: nobody can tell.
  if (uTier < 0.5 || (uTier < 1.5 && lod > 2.4)) sky = atmoSkyLite(r); else sky = atmoSky(r, lod);
  float t = min(abs((r.x > 0.0 ? 42.0 - p.x : -32.0 - p.x) / (abs(r.x) + 0.001)), 2000.0);
  vec3 h = p + r * t;
  float solid = r.x > 0.0 ? smoothstep(-150.0, -105.0, h.z) : smoothstep(-34.0, -18.0, h.z);
  solid *= smoothstep(112.0, 78.0, h.y);
  vec3 air = atmoHazeG(normalize(vec3(r.x, 0.0, r.z)), 0.7);
  // Past the break: the second headland's seaward tip.
  if (uTier > 1.5) {
  float t2 = (-172.0 - p.z) / min(r.z, -0.001);
  vec2 h2 = p.xy + r.xy * t2;
  float top = 100.0 * smoothstep(-82.0, -28.0, h2.x) * smoothstep(-8.0, -20.0, h2.x);
  float land = smoothstep(top + 10.0, top - 10.0, h2.y) * step(1.0, top) * step(r.z, -0.05);
  sky = mix(sky, air * 0.82, land);
  }
  // The east wall stands in the sun, the west one in cool shade.
  vec3 rock = r.x > 0.0 ? mix(vec3(0.10, 0.12, 0.13), vec3(0.62, 0.44, 0.28), smoothstep(4.0, 26.0, h.y) * 0.8) : vec3(0.12, 0.155, 0.175) + 0.1 * clamp(h.y / 80.0, 0.0, 1.0);
  sky = mix(sky, mix(rock, air, 1.0 - exp(-t * 0.006 * uHazeAmt)), solid);
  if (uTier > 0.5) {
    if (p.y < 1.0) sky = mix(sky, vec3(0.055, 0.10, 0.12), atmoBox(p, r, vec3(-6.4, 0.2, -35.0), vec3(6.4, 4.3, 34.0), 1.6) * 0.8);
    float house = atmoBox(p, r, vec3(-4.6, 3.2, -2.0), vec3(4.6, 9.2, 12.0), 7.0);
    sky = mix(sky, vec3(0.16, 0.165, 0.165), house * 0.75);
    atmoOpen = 1.0 - house;
  }
  atmoOpen *= 1.0 - solid;
  return sky;
}
#endif
`,Eb=S_;Eb.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogWorld;
 #ifdef LITE
  ${wb}
  varying float vSun;
  #ifdef DENSE
   varying vec4 vVeil;
  #endif
 #endif
#endif`,Eb.fog_vertex=`#ifdef USE_FOG
 vFogWorld = cameraPosition + transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
 #ifdef LITE
 vSun = atmoSun( vFogWorld );
 #ifdef DENSE
 vVeil = atmoVeil( cameraPosition, vFogWorld );
 #endif
 #endif
#endif`,Eb.fog_pars_fragment=`#ifdef USE_FOG
 #define ATMO_FRAG
 varying vec3 vFogWorld;
 #ifdef DENSE
 varying vec4 vVeil;
 #endif
${wb}
 #if defined( LITE ) && ! defined( DENSE )
 vec3 atmoAir;
 #endif
#endif`,Eb.fog_fragment=`#ifdef USE_FOG
 #ifdef DENSE
 gl_FragColor.rgb = mix( gl_FragColor.rgb, vVeil.rgb, vVeil.a );
 #elif defined( LITE )
 float airD = distance( vFogWorld, cameraPosition );
 gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( uHazeCol * 0.85, atmoAir, smoothstep( 10.0, 160.0, airD ) * 0.8 ), atmoAmount( cameraPosition, vFogWorld ) );
 #else
 gl_FragColor.rgb = atmoApply( gl_FragColor.rgb, cameraPosition, vFogWorld );
 #endif
#endif`,Eb.shadowmap_pars_fragment=Eb.shadowmap_pars_fragment.replace(`shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi )`,`
  #ifdef LITE
  shadow = texture( shadowMap, shadowCoord.xyz );
  #else
  #ifdef HAS_ATMO
  if ( uTier < 0.5 ) shadow = texture( shadowMap, shadowCoord.xyz );
  else if ( uTier < 1.5 ) shadow = 0.5 * ( texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 3, phi ) * radius, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - vogelDiskSample( 1, 3, phi ) * radius, shadowCoord.z ) ) );
  else
  #endif
  shadow = (
    texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi )`),Eb.shadowmap_pars_fragment=Eb.shadowmap_pars_fragment.replace(/(vogelDiskSample\( 4, 5, phi \)[^;]*;)/,`$1
  #endif`),/4, 5, phi[^;]*;\n  #endif/.test(Eb.shadowmap_pars_fragment)||console.warn(`atmosphere: shadow chunk changed`),Eb.shadowmap_pars_fragment.includes(`HAS_ATMO`)||console.warn(`atmosphere: shadow chunk changed, tiers share one shadow filter`),Eb.lights_pars_begin=Eb.lights_pars_begin.replace(`light.color = directionalLight.color;`,`#ifdef USE_FOG
    light.color = directionalLight.color * atmoSun( vFogWorld );
  #else
    light.color = directionalLight.color;
  #endif`),Eb.lights_fragment_end+=`
#if defined( USE_FOG ) && ! defined( ATMO_OWN )
{
  vec3 atmoN = inverseTransformDirection( normal, viewMatrix ), atmoV = normalize( cameraPosition - vFogWorld );
  reflectedLight.directDiffuse += atmoLamps( vFogWorld, atmoN ) * diffuseColor.rgb + atmoRim( atmoN, atmoV, vFogWorld ) * 1.1;
}
#endif
`;function e8(e){Object.assign(e.uniforms,Cb)}function t8(e,t,n=``,r=`0.0`){return e.replace(`#include <opaque_fragment>`,`
    #ifdef USE_FOG
      vec3 wetN = inverseTransformDirection( normal, viewMatrix ), wetV = normalize( cameraPosition - vFogWorld );
      outgoingLight += atmoSheen( wetN, wetV ) * ( ${t} )${n?` + atmoEdge( wetN, wetV ) * ( ${n} )`:``} + atmoLamps( vFogWorld, wetN ) * diffuseColor.rgb;
      if ( ( ${r} ) > 0.0 ) outgoingLight += atmoRim( wetN, wetV, vFogWorld ) * ( ${r} );
    #endif
    #include <opaque_fragment>`)}function n8(e,t,n){let r=e?new pm({vertexColors:!0}):new fm({vertexColors:!0,...n});return r.defines={ATMO_OWN:1,...e?{LITE:1,...t?{DENSE:1}:{}}:{}},r}ss.prototype.onBeforeCompile=function(e){e8(e)};function r8(e,t,n,r,i=!1){let a=new sl(new Uint8Array([e,t,n,r]),1,1);return i&&(a.colorSpace=mt),a.needsUpdate=!0,a}var i8=new q,a8={low:0,medium:1,high:2};function o8(e,t,n){Cb.uTier.value=a8[t],Cb.uTime.value=n,s3(e,Cb.uSunDir.value),Cb.uHazeCol.value.set(e.hazeColor).multiplyScalar(1.3),i8.set(0xffc078),Cb.uGlowCol.value.set(e.highlightTint).lerp(i8,.62).multiplyScalar(1.75),Cb.uHazeAmt.value=e.haze}var s8=null,c8=new G,l8=!0;function u8(e,t){let n=new _i;n.name=`light-rig`;let r=new vg(new q(1,.7,.4),9.6);r.name=`sun`,r.castShadow=!0;let i=r.shadow.camera;i.left=-t.halfWidth,i.right=t.halfWidth,i.top=t.up,i.bottom=-t.down,i.near=5,i.far=290;let a=e.quality?.tier===`low`?1024:2048;r.shadow.mapSize.set(a,a/2),r.shadow.bias=a<2048?-.0011:-7e-4,r.shadow.normalBias=a<2048?.11:.07,r.shadow.radius=a<2048?.7:1.6,r.target.position.copy(t.center);let o=new Eh(new q(.72,.86,1),new q(.34,.33,.31),1.35);return o.position.set(-.25,1,-.75),n.add(r,r.target,o),s8={sun:r,center:t.center},l8=!0,n}function d8(e){if(!s8)return;let t=Cb.uSunDir.value;!l8&&c8.distanceToSquared(t)<1e-8||(c8.copy(t),l8=!1,s8.sun.position.copy(s8.center).addScaledVector(t,210),s8.sun.updateMatrixWorld(),e.shadowMap.needsUpdate=!0)}var f8=0,p8=1,m8=new G,h8=new __,g8=new as,_8=new G,v8=new ma,y8=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new C8,this.unassigned=new C8,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new S8(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new G;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,m8)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===f8){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new G,t=new G,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,h8.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){h8.closestPointToPoint(n.point,!0,_8);let e=_8.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,g8.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(g8.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(g8.distanceToPoint(l.point)<0){u.push(b8.create(o,s,c),b8.create(l,s,o),b8.create(l,c,s),b8.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(b8.create(o,c,s),b8.create(l,o,s),b8.create(l,s,c),b8.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===f8&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=p8;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===f8&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=b8.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},b8=class e{constructor(){this.normal=new G,this.midpoint=new G,this.area=0,this.constant=0,this.outside=null,this.mark=f8,this.edge=null}static create(t,n,r){let i=new e,a=new x8(t,i),o=new x8(n,i),s=new x8(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return v8.set(e.point,t.point,n.point),v8.getNormal(this.normal),v8.getMidpoint(this.midpoint),this.area=v8.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},x8=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},S8=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},C8=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},w8=class extends wo{constructor(e=[]){super();let t=[],n=[],r=new y8().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new J(t,3)),this.setAttribute(`normal`,new J(n,3))}};function T8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=E8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=E8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function E8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?y:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new so(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function ex(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var tx=()=>({position:new G,yaw:0,feet:[new G,new G],crouch:0,aim:0,aimPitch:0,run:0,flinch:0,stagger:0,recoil:0,dead:-1,fall:new G(0,0,1),fade:1}),nx=()=>({hips:new G,knees:new G,chest:new G,neck:new G,head:new G,muzzle:new G}),rx=0,ix=1,ax=2,ox=3,sx=4,cx=5,lx=[9,8,4,1,6,1],ux=.7;function dx(e){let t=[],n=.5,r=.5-e;for(let e of[-1,1])for(let i of[-1,1])for(let a of[-1,1])t.push(new G(e*n,i*r,a*r),new G(e*r,i*n,a*r),new G(e*r,i*r,a*n));return new w8(t)}function fx(){let e=(e,t,n,r,i,a=0)=>new td(e,t,n).rotateX(a).translate(0,r,i).toNonIndexed(),t=new id(.016,.016,.3,6).rotateX(Math.PI/2).translate(0,.055,-.5).toNonIndexed();return T8([e(.055,.095,.4,.05,-.08),e(.045,.085,.2,.03,.2),e(.03,.15,.065,-.07,-.14,.2),e(.03,.09,.04,-.035,.02,-.3),e(.04,.045,.12,.12,-.06),e(.05,.05,.14,.05,-.33),t])}function px(e,t){return e.onBeforeCompile=e=>{e8(e),e.vertexShader=`attribute float aFade;
varying float vFade;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vFade = aFade;`),e.fragmentShader=`varying float vFade;
`+e.fragmentShader.replace(`void main() {`,`void main() {
      if ( vFade < 0.999 && fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) > vFade ) discard;`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float edge = 1.0 - clamp( abs( dot( normal, normalize( vViewPosition ) ) ), 0.0, 1.0 );
        outgoingLight += vec3( 0.20, 0.30, 0.36 ) * edge * edge * edge;
        #include <opaque_fragment>`))},e.customProgramCacheKey=()=>`enemy-fade-${t}`,e}function mx(){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.hypot(n-15.5,t-15.5)/16;e.set([0,0,0,Math.round(255*Math.max(0,1-r*r))],(t*32+n)*4)}let t=new sl(e,32,32);return t.magFilter=t.minFilter=u,t.needsUpdate=!0,t}var hx=new G(0,1,0),gx=class{group=new _i;meshes;fades=[];used=[0,0,0,0,0,0];m=new K;death=new K;t1=new K;q=new yn;f=new G;r=new G;spine=new G;back=new G;side=new G;a=new G;b=new G;c=new G;d=new G;e=new G;pole=new G;gun=new G;gunDir=new G;scale=new G;pos=new G;shadowTex=mx();fade=1;falling=!1;constructor(e){this.group.name=`enemies`;let t=px(new um({color:0xffffff,roughness:.62,metalness:.2}),!0),n=px(new nc({color:new q(2.4,.24,.035)}),!1),r=new nc({map:this.shadowTex,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),i=[new id(.76,1,1,8).translate(0,.5,0),dx(.16),new Tp(1,10,7),fx(),new td(1,1,1),new wp(1,1).rotateX(-Math.PI/2)];this.meshes=i.map((i,a)=>{let o=lx[a]*e;if(a!==cx){let e=new dl(new Float32Array(o).fill(1),1);e.setUsage(bt),i.setAttribute(`aFade`,e),this.fades[a]=e}let s=new yl(i,a===sx?n:a===cx?r:t,o);return s.name=`enemy-${[`limbs`,`gear`,`helmets`,`rifles`,`marks`,`shadows`][a]}`,s.instanceMatrix.setUsage(bt),s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=a!==cx&&a!==sx,s.count=0,this.group.add(s),s});let a=new q(.055,.082,.098),o=new q(.024,.032,.04),s=new q(.095,.105,.095),c=new q(.03,.033,.038);[[a,a,a,a,a,a,a,a,o],[s,a,s,o,o,o,o,o],[o,s,a,a],[c]].forEach((t,n)=>{for(let r=0;r<lx[n]*e;r++)this.meshes[n].setColorAt(r,t[r%lx[n]])})}begin(){this.used.fill(0)}end(){for(let e=0;e<this.meshes.length;e++){let t=this.meshes[e];t.count=this.used[e],t.visible=this.used[e]>0,t.instanceMatrix.needsUpdate=!0,e!==cx&&(this.fades[e].needsUpdate=!0)}}put(e){let t=this.used[e]++;this.falling&&e!==cx&&this.m.premultiply(this.death),this.meshes[e].setMatrixAt(t,this.m),e!==cx&&(this.fades[e].array[t]=this.fade)}seg(e,t,n){this.d.subVectors(t,e);let r=this.d.length()||1e-4;this.q.setFromUnitVectors(hx,this.d.divideScalar(r)),this.m.compose(e,this.q,this.scale.set(n,r,n)),this.put(rx)}block(e,t,n,r,i){this.m.makeBasis(this.side,this.spine,this.back).scale(this.scale.set(n,r,i)).setPosition(t),this.put(e)}boot(e){this.pos.copy(e).addScaledVector(this.f,.05).y+=.05,this.m.makeBasis(this.r,hx,this.c.copy(this.f).negate()).scale(this.scale.set(.13,.11,.29)).setPosition(this.pos),this.put(ix)}joint(e,t,n,r,i,a){let o=this.d.subVectors(t,e),s=o.length()||1e-4;o.divideScalar(s);let c=Math.min(Math.max(s,.05),n+r-.001),l=(n*n-r*r+c*c)/(2*c),u=Math.sqrt(Math.max(0,n*n-l*l));return a.copy(i).addScaledVector(o,-i.dot(o)).normalize(),a.multiplyScalar(u).addScaledVector(o,l).add(e)}mark(e,t,n,r,i){this.block(sx,e,t*i,n*i,r*Math.min(i,1.25))}pose(e,t,n=0){let r=U.clamp(n/13,1,1.9),{f:i,r:a,spine:o,back:s,side:c,a:l,b:u,c:d,e:f,pole:p,gun:m,gunDir:h}=this,g=Math.sin(e.yaw),_=Math.cos(e.yaw);i.set(-g,0,-_),a.set(_,0,-g);let v=e.dead>=0?Math.min(1,e.dead/.35):0,y=Math.abs((e.feet[0].x-e.feet[1].x)*i.x+(e.feet[0].z-e.feet[1].z)*i.z),b=U.lerp(.96,.56,e.crouch)-Math.min(.07,y*.07)-e.run*.06-e.stagger*.1-v*.18,x=.07+e.run*.24+e.crouch*.3+e.aim*.06-e.flinch*.3-e.stagger*.5-v*.35-Math.max(0,e.aimPitch)*e.aim*.22,S=t.hips.copy(e.position).addScaledVector(i,-e.crouch*.12-e.stagger*.12);S.y+=b,o.set(i.x*Math.sin(x),Math.cos(x),i.z*Math.sin(x));let C=e.aim*.35+Math.sin(e.flinch*3)*.2;c.copy(a).multiplyScalar(Math.cos(C)).addScaledVector(i,-Math.sin(C)*.6).normalize(),c.addScaledVector(o,-c.dot(o)).normalize(),s.crossVectors(c,o).normalize();let w=t.chest.copy(S).addScaledVector(o,.36),T=t.neck.copy(S).addScaledVector(o,.55),E=t.head.copy(T).addScaledVector(o,.14).addScaledVector(hx,.07).addScaledVector(i,e.aim*.04);if(this.fade=e.fade,this.falling=e.dead>=0,this.falling){let t=Math.min(1,e.dead/ux),n=t*t*1.5-(t>=1?Math.max(0,.1-(e.dead-ux)*.5)*Math.sin((e.dead-ux)*18):0);this.a.crossVectors(hx,e.fall).normalize(),this.q.setFromAxisAngle(this.a,n),this.death.makeTranslation(e.position.x,e.position.y+.12*t,e.position.z).multiply(this.t1.makeRotationFromQuaternion(this.q)).multiply(this.t1.makeTranslation(-e.position.x,-e.position.y,-e.position.z))}l.copy(w).addScaledVector(s,.005),this.block(ix,l,.42,.42,.27),l.copy(S).addScaledVector(o,.06),this.block(ix,l,.32,.25,.22),l.copy(w).addScaledVector(s,.2),this.block(ix,l,.3,.36,.17),p.copy(i),t.knees.set(0,0,0);for(let n=0;n<2;n++){let r=n===0?-1:1;this.boot(e.feet[n]),l.copy(S).addScaledVector(a,r*.11),u.copy(e.feet[n]).y+=.09,this.joint(l,u,.47,.47,p,d),this.seg(l,d,.1),this.seg(d,u,.082),t.knees.addScaledVector(d,.5)}let D=e.aimPitch+e.recoil*.12;m.copy(w).addScaledVector(c,.04).addScaledVector(i,.24),m.y-=.1,h.copy(i).multiplyScalar(.72).addScaledVector(a,-.55),h.y=-.42+e.run*.3,h.normalize(),u.set(i.x*Math.cos(D),Math.sin(D),i.z*Math.cos(D)),l.copy(T).addScaledVector(c,.11).addScaledVector(u,.24),l.y-=.05,m.lerp(l,e.aim),h.lerp(u,e.aim).normalize(),m.addScaledVector(h,-e.recoil*.05),v>0&&(m.addScaledVector(a,v*.2).y-=v*.3),this.q.setFromUnitVectors(l.set(0,0,-1),h),this.m.compose(m,this.q,this.scale.set(1,1,1)),this.put(ox),t.muzzle.copy(m).addScaledVector(h,.66).y+=.055;for(let t=0;t<2;t++){let n=t===0?-1:1;l.copy(T).addScaledVector(o,-.08).addScaledVector(c,n*.22),u.copy(m).addScaledVector(h,t===0?.3-Math.min(.14,Math.abs(D)*e.aim*.12):-.01),u.y+=t===0?.02:-.02,v>0&&u.lerp(f.copy(l).addScaledVector(a,n*.35).addScaledVector(hx,-.35),v),p.copy(a).multiplyScalar(n*.8).addScaledVector(hx,-1),this.joint(l,u,.31,.31,p,d),this.seg(l,d,.07),this.seg(d,u,.056),this.block(ix,u,.085,.085,.1),this.pos.copy(l).addScaledVector(o,.015),this.m.makeBasis(c,o,s).scale(this.scale.set(.1,.085,.11)).setPosition(this.pos),this.pads[t].copy(this.m),this.pos.copy(l).addScaledVector(c,n*.095).addScaledVector(o,.02),this.block(sx,this.pos,.022,.11*r,.13*r)}this.pos.copy(S).addScaledVector(o,.17),this.block(ix,this.pos,.35,.07,.245),l.copy(T).addScaledVector(o,-.02),this.seg(l,E,.065),this.q.setFromAxisAngle(this.a.crossVectors(s,o).normalize(),-e.aimPitch*.75),this.a.dot(c)<0&&this.q.invert(),o.applyQuaternion(this.q),s.applyQuaternion(this.q),this.block(ax,E,.105,.125,.115),this.pos.copy(E).addScaledVector(o,.045).addScaledVector(s,.008),this.block(ax,this.pos,.14,.11,.155);for(let e=0;e<2;e++)this.m.copy(this.pads[e]),this.put(ax);this.pos.copy(E).addScaledVector(s,-.125).addScaledVector(o,.005),this.mark(this.pos,.16,.045,.03,r),this.pos.copy(w).addScaledVector(s,.29).addScaledVector(o,.09),this.mark(this.pos,.22,.06,.02,r),this.pos.copy(w).addScaledVector(s,-.142).addScaledVector(o,.1).addScaledVector(c,-.1),this.mark(this.pos,.08,.035,.02,r),this.pos.copy(E).addScaledVector(s,.162).addScaledVector(o,.06),this.mark(this.pos,.09,.03,.022,r),this.falling&&=(t.hips.applyMatrix4(this.death),t.knees.applyMatrix4(this.death),t.chest.applyMatrix4(this.death),t.neck.applyMatrix4(this.death),t.head.applyMatrix4(this.death),t.muzzle.applyMatrix4(this.death),!1);let O=1.1*e.fade*(e.dead>=0?1+Math.min(1,e.dead)*.5:1);this.pos.copy(e.position).y+=.025,e.dead>=0&&this.pos.addScaledVector(e.fall,.7*Math.min(1,e.dead/ux)),this.m.makeScale(O,1,O).setPosition(this.pos),this.put(cx)}pads=[new K,new K];dispose(){for(let e of this.meshes)e.geometry.dispose(),e.material.dispose(),e.dispose();this.shadowTex.dispose()}},_x=1.25,vx=65535,yx=2**-24,bx=Symbol(`SKIP_GENERATION`),xx={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[bx]:!1};function Sx(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function Cx(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function wx(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function Tx(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function Ex(e,t){return t[e+15]===vx}function e5(e,t){return t[e+6]}function t5(e,t){return t[e+14]}function n5(e){return e+8}function r5(e,t){return e+t[e+6]*8}function i5(e,t){return t[e+7]}function a5(e){return e}function o5(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var s5=8,c5=8,l5=new Int32Array(s5),u5=new Float32Array(48),d5=new Float32Array(48),f5=new Float32Array(6),p5=new Float32Array(6),m5=new Int32Array(c5),h5=new Float32Array(48);function g5(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function _5(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function v5(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=Cx(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=Cx(e))!==-1&&(s=y5(n,r,i,o));else if(a===2){let a=Tx(e),c=_x*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/s5;if(i<c5){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[m5[a-1]+2*e]>i;)m5[a]=m5[a-1],a--;m5[a]=r}for(let e=0;e<3;e++)f5[e]=1/0,f5[e+3]=-1/0,p5[e]=1/0,p5[e+3]=-1/0;for(let e=i-1;e>=0;e--)wx(m5[e],n,p5),h5.set(p5,e*6);for(let t=0;t<i-1;t++){wx(m5[t],n,f5);let r=n[m5[t+1]+2*e];if(n[m5[t]+2*e]===r)continue;let l=t+1,u=i-l,d=Tx(f5)/a,f=_5(h5,l*6)/a,p=1+_x*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<s5;e++){l5[e]=0;for(let t=0;t<3;t++)u5[e*6+t]=1/0,u5[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=s5&&(i=7),l5[i]++,g5(t,n,u5,i*6)}for(let e=0;e<6;e++)d5[42+e]=u5[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)d5[t+e]=Math.min(u5[t+e],d5[n+e]),d5[t+e+3]=Math.max(u5[t+e+3],d5[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=l5[n];if(d!==0)for(let e=0;e<3;e++)t===0?(f5[e]=u5[u+e],f5[e+3]=u5[u+e+3]):(f5[e]=Math.min(f5[e],u5[u+e]),f5[e+3]=Math.max(f5[e+3],u5[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=Tx(f5)/a);let m=i-t;m!==0&&(p=_5(d5,u+6)/a);let h=1+_x*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function y5(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function b5(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var x5=2**32,S5=new Float32Array(6),C5=new Float32Array(6);function w5(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return o5(t,n,r,S5,C5),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=vx,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(S5,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=v5(S5,C5,t,e,n,u),h=f.axis===-1?-1:b5(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,Cx(S5)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;o5(t,e,v,S5,C5),S(e,v,r+1);let C=y-i;if(C>x5)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;o5(t,h,w,S5,C5),S(h,w,r+1)}}function T5(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>w5(e,o,n.offset,n.count,t,a))}var E5=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},e7=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},t7,n7,r7=[],i7=new E5(()=>new ha);function a7(e,t,n,r,i,a){t7=i7.getPrimitive(),n7=i7.getPrimitive(),r7.push(t7,n7),e7.setBuffer(e._roots[t]);let o=o7(0,e.geometry,n,r,i,a);e7.clearBuffer(),i7.releasePrimitive(t7),i7.releasePrimitive(n7),r7.pop(),r7.pop();let s=r7.length;return s>0&&(n7=r7[s-1],t7=r7[s-2]),o}function o7(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=e7,u=e*2;if(Ex(u,c)){let t=e5(e,l),n=t5(u,c);return Sx(a5(e),s,t7),r(t,n,!1,o,a+e/8,t7)}{let u=n5(e),d=r5(e,l),f=u,p=d,m,h,g,_;if(i&&(g=t7,_=n7,Sx(a5(f),s,g),Sx(a5(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=t7,Sx(a5(f),s,g));let v=Ex(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&o7(f,t,n,r,i,a,o+1);if(b)return!0;_=n7,Sx(a5(p),s,_);let x=Ex(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&o7(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=e7,r=e*2;for(;!Ex(r,t);)e=n5(e),r=e*2;return e5(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=e7,r=e*2;for(;!Ex(r,t);)e=r5(e,n),r=e*2;return e5(e,n)+t5(r,t)}}}var s7=new e7.constructor,c7=new e7.constructor,l7=new E5(()=>new ha),u7=new ha,d7=new ha,f7=new ha,p7=new ha,m7=!1;function h7(e,t,n,r){if(m7)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);m7=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new K().copy(n).invert();for(let e=0,t=i.length;e<t;e++){s7.setBuffer(i[e]),c=0;let t=l7.getPrimitive();Sx(a5(0),s7.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(c7.setBuffer(a[e]),o=g7(0,0,n,l,r,s,c,0,0,t),c7.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(l7.releasePrimitive(t),s7.clearBuffer(),s+=i[e].byteLength/32,o)break}return m7=!1,o}function g7(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=c7,f=s7):(d=s7,f=c7);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=Ex(y,h),S=Ex(b,v),C=!1;if(S&&x)C=u?i(e5(t,_),t5(t*2,v),e5(e,m),t5(e*2,h),c,o+t/8,s,a+e/8):i(e5(e,m),t5(e*2,h),e5(t,_),t5(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=l7.getPrimitive();Sx(a5(t),g,l),l.applyMatrix4(n);let d=n5(e),f=r5(e,m);Sx(a5(d),p,u7),Sx(a5(f),p,d7);let h=l.intersectsBox(u7),_=l.intersectsBox(d7);C=h&&g7(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&g7(t,f,r,n,i,o,a,c,s+1,l,!u),l7.releasePrimitive(l)}else{let d=n5(t),f=r5(t,_);Sx(a5(d),g,f7),Sx(a5(f),g,p7);let h=l.intersectsBox(f7),v=l.intersectsBox(p7);if(h&&v)C=g7(e,d,n,r,i,a,o,s,c+1,l,u)||g7(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=g7(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=l7.getPrimitive();t.copy(f7).applyMatrix4(n);let l=n5(e),f=r5(e,m);Sx(a5(l),p,u7),Sx(a5(f),p,d7);let h=t.intersectsBox(u7),g=t.intersectsBox(d7);C=h&&g7(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&g7(d,f,r,n,i,o,a,c,s+1,t,!u),l7.releasePrimitive(t)}}else if(v){if(x)C=g7(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=l7.getPrimitive();t.copy(p7).applyMatrix4(n);let l=n5(e),d=r5(e,m);Sx(a5(l),p,u7),Sx(a5(d),p,d7);let h=t.intersectsBox(u7),g=t.intersectsBox(d7);C=h&&g7(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&g7(f,d,r,n,i,o,a,c,s+1,t,!u),l7.releasePrimitive(t)}}}return C}var _7=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!Ex(r,n);)e=n5(e),r=e*2;return e5(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!Ex(r,n);)e=r5(e,t),r=e*2;return e5(e,t)+t5(r,n)};let i=(e,r,a)=>{let o=Ex(r*2,n);if(!e(a,o,r)&&!o){let n=n5(r),o=r5(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=i5(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},v7=new ha,y7=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var b7=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...xx,...e},T5(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,y7,0);let[e,t,r,u,d,f]=y7;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,y7,0);let[e,t,a,o,s,c]=y7,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*yx,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*yx,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*yx}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;Ex(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){_7.setBVH(this,t),_7.traverse(e),_7.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(Ex(n,i)){let e=e5(t,r),o=t5(n,i);this.writePrimitiveRangeBounds(e,o,y7,0),a.set(y7,t)}else{let e=n5(t),n=r5(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{Sx(0,new Float32Array(t),v7),e.union(v7)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=a7(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return h7(this,e,t,r)}};function x7(){return typeof SharedArrayBuffer<`u`}function S7(e){return e.index?e.index.count:e.attributes.position.count}function C7(e){return S7(e)/3}function w7(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function T7(e,t){if(!e.index){let n=e.attributes.position.count,r=w7(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new so(r,1));for(let e=0;e<n;e++)r[e]=e}}function E7(e,t,n){let r=function(e,t,n){let r=S7(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=S7(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function e9(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var t9=class extends b7{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!x7())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={...xx,...t})[bx]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=e9(E7(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else T7(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ha))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:E7(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},n9=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};n9.prototype.setFromBox=(function(){let e=new G;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var r9=(function(){let e=new G,t=new G,n=new G;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),i9=(function(){let e=new W,t=new G,n=new G;return function(r,i,a,o){r9(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),a9=(function(){let e=new G,t=new G,n=new as,r=new __;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),o9=[`x`,`y`,`z`],s9=1e-15,c9=s9*s9;function l9(e){return Math.abs(e)<s9}var u9=class extends ma{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new G),this.satBounds=[,,,,].fill().map(()=>new n9),this.points=[this.a,this.b,this.c],this.plane=new as,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new __,this.needsUpdate=!0}intersectsSphere(e){return a9(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<s9?h<s9||g<s9?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<s9?g<s9?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<s9&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};u9.prototype.closestPointToSegment=(function(){let e=new G,t=new G,n=new __;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),i9(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),u9.prototype.intersectsTriangle=(function(){let e=new u9,t=new n9,n=new n9,r=new G,i=new G,a=new G,o=new G,s=new __,c=new __,l=new G,u=new W,d=new W;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return l9(o)?l9(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):l9(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return l9(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<c9&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(l9(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:l9(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<c9&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);l9(g)&&(g=0),l9(_)&&(_=0),l9(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);l9(S)&&(S=0),l9(C)&&(C=0),l9(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=o9[O],M=this.a[j],N=this.b[j],P=this.c[j],F=t.a[j],I=t.b[j],ee=t.c[j];if(m(this,M,N,P,b,x,g,_,y,u,s)||m(t,F,I,ee,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),u9.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),u9.prototype.distanceToTriangle=(function(){let e=new G,t=new G,n=[`a`,`b`,`c`],r=new __,i=new __;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),i9(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var d9=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new G,this.max=new G,this.matrix=new K,this.invMatrix=new K,this.points=Array(8).fill().map(()=>new G),this.satAxes=[,,,].fill().map(()=>new G),this.satBounds=[,,,].fill().map(()=>new n9),this.alignedSatBounds=[,,,].fill().map(()=>new n9),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};d9.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},d9.prototype.intersectsBox=(function(){let e=new n9;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),d9.prototype.intersectsTriangle=(function(){let e=new u9,t=[,,,],n=new n9,r=new n9,i=new G;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),d9.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},d9.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),d9.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new __),n=Array(12).fill().map(()=>new __),r=new G,i=new G;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){i9(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var f9=new class extends E5{constructor(){super(()=>new u9)}},p9=new G,m9=new G;function h9(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(p9.copy(t).clamp(e.min,e.max),p9.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,p9);let r=t.distanceToSquared(p9);return r<s&&(m9.copy(p9),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(m9):n.point=m9.clone(),n.distance=l,n.faceIndex=c,n}var g9=!0,_9=new G,v9=new G,y9=new G,b9=new W,x9=new W,S9=new W,C9=new G,w9=new G,T9=new G,E9=new G;function eS(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}function tS(e,t,n,r,i,a,o,s,c,l,u){_9.fromBufferAttribute(t,a),v9.fromBufferAttribute(t,o),y9.fromBufferAttribute(t,s);let d=eS(e,_9,v9,y9,E9,c,l,u);if(d){if(r){b9.fromBufferAttribute(r,a),x9.fromBufferAttribute(r,o),S9.fromBufferAttribute(r,s),d.uv=new W;let e=ma.getInterpolation(E9,_9,v9,y9,b9,x9,S9,d.uv);g9||(d.uv=e)}if(i){b9.fromBufferAttribute(i,a),x9.fromBufferAttribute(i,o),S9.fromBufferAttribute(i,s),d.uv1=new W;let e=ma.getInterpolation(E9,_9,v9,y9,b9,x9,S9,d.uv1);g9||(d.uv1=e)}if(n){C9.fromBufferAttribute(n,a),w9.fromBufferAttribute(n,o),T9.fromBufferAttribute(n,s),d.normal=new G;let t=ma.getInterpolation(E9,_9,v9,y9,C9,w9,T9,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),g9||(d.normal=t)}let t={a,b:o,c:s,normal:new G,materialIndex:0};if(ma.getNormal(_9,v9,y9,t.normal),d.face=t,d.faceIndex=a,g9){let e=new G;ma.getBarycoord(E9,_9,v9,y9,e),d.barycoord=e}}return d}function nS(e){return e&&e.isMaterial?e.side:e}function rS(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=nS(t[v]),s=tS(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=nS(t),s=tS(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function iS(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function aS(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=rS(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function oS(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,iS(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function sS(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(Ex(l,s)){let t=e5(e,o),n=t5(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=n5(e),i=r5(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function cS(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function lS(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=rS(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function uS(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),iS(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function dS(e,t,n,r,i,a,o){e7.setBuffer(e._roots[t]),cS(0,e7.float32Array,r,a,o)&&fS(0,e,n,r,i,a,o),e7.clearBuffer()}function fS(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=e7,u=e*2;if(Ex(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)rS(c,t,n,e,a,o,s)})(t,n,r,e5(e,l),t5(u,c),i,a,o);else{let c=n5(e);cS(c,s,r,a,o)&&fS(c,t,n,r,i,a,o);let u=r5(e,l);cS(u,s,r,a,o)&&fS(u,t,n,r,i,a,o)}}var pS=[`x`,`y`,`z`];function mS(e,t,n,r,i,a){e7.setBuffer(e._roots[t]);let o=null;return cS(0,e7.float32Array,r,i,a)&&(o=hS(0,e,n,r,i,a)),e7.clearBuffer(),o}function hS(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=e7,l=e*2;if(Ex(l,s))return aS(t,n,r,e5(e,c),t5(l,s),i,a);{let s=i5(e,c),l=pS[s],u=r.direction[l]>=0,d,f;u?(d=n5(e),f=r5(e,c)):(d=r5(e,c),f=n5(e));let p=cS(d,o,r,i,a)?hS(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=cS(f,o,r,i,a)?hS(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var gS=new ha,_S=new u9,vS=new u9,yS=new K,bS=new d9,xS=new d9;function SS(e,t,n,r){e7.setBuffer(e._roots[t]);let i=CS(0,e,n,r);return e7.clearBuffer(),i}function CS(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=e7,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),bS.set(n.boundingBox.min,n.boundingBox.max,r),i=bS),Ex(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=e5(e,s),m=t5(c,o);if(yS.copy(r).invert(),n.boundsTree)return Sx(a5(e),a,xS),xS.matrix.copy(yS),xS.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>xS.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(iS(vS,t,l,u),vS.needsUpdate=!0,e.intersectsTriangle(vS))return!0;return!1}});{let e=C7(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){iS(_S,t,l,u),_S.a.applyMatrix4(yS),_S.b.applyMatrix4(yS),_S.c.applyMatrix4(yS),_S.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(iS(vS,t,d,f),vS.needsUpdate=!0,_S.intersectsTriangle(vS))return!0}}}else{let o=n5(e),c=r5(e,s);return Sx(a5(o),a,gS),!!(i.intersectsBox(gS)&&CS(o,t,n,r,i)||(Sx(a5(c),a,gS),i.intersectsBox(gS)&&CS(c,t,n,r,i)))}}var wS=new K,TS=new d9,ES=new d9,eC=new G,tC=new G,nC=new G,rC=new G;function iC(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),TS.set(t.boundingBox.min,t.boundingBox.max,n),TS.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=f9.getPrimitive(),p=f9.getPrimitive(),m=eC,h=tC,g=null,_=null;i&&(g=nC,_=rC);let v=1/0,y=null,b=null;return wS.copy(n).invert(),ES.matrix.copy(wS),e.shapecast({boundsTraverseOrder:e=>TS.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(ES.min.copy(e.min),ES.max.copy(e.max),ES.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>ES.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){iS(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){iS(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=C7(t);for(let t=0,o=i;t<o;t++){iS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){iS(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),f9.releasePrimitive(f),f9.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(wS),h.applyMatrix4(wS),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function aC(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(Ex(u,s)){let t=e5(n,o),a=t5(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=n5(n),r=r5(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function oC(e,t,n,r,i,a,o){e7.setBuffer(e._roots[t]),cS(0,e7.float32Array,r,a,o)&&sC(0,e,n,r,i,a,o),e7.clearBuffer()}function sC(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=e7,u=e*2;if(Ex(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)rS(c,t,n,l?l[e]:e,a,o,s)})(t,n,r,e5(e,l),t5(u,c),i,a,o);else{let c=n5(e);cS(c,s,r,a,o)&&sC(c,t,n,r,i,a,o);let u=r5(e,l);cS(u,s,r,a,o)&&sC(u,t,n,r,i,a,o)}}var cC=[`x`,`y`,`z`];function lC(e,t,n,r,i,a){e7.setBuffer(e._roots[t]);let o=null;return cS(0,e7.float32Array,r,i,a)&&(o=uC(0,e,n,r,i,a)),e7.clearBuffer(),o}function uC(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=e7,l=e*2;if(Ex(l,s))return lS(t,n,r,e5(e,c),t5(l,s),i,a);{let s=i5(e,c),l=cC[s],u=r.direction[l]>=0,d,f;u?(d=n5(e),f=r5(e,c)):(d=r5(e,c),f=n5(e));let p=cS(d,o,r,i,a)?uC(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=cS(f,o,r,i,a)?uC(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var dC=new ha,fC=new u9,pC=new u9,mC=new K,hC=new d9,gC=new d9;function _C(e,t,n,r){e7.setBuffer(e._roots[t]);let i=vC(0,e,n,r);return e7.clearBuffer(),i}function vC(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=e7,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),hC.set(n.boundingBox.min,n.boundingBox.max,r),i=hC),Ex(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=e5(e,s),m=t5(c,o);if(mC.copy(r).invert(),n.boundsTree)return Sx(a5(e),a,gC),gC.matrix.copy(mC),gC.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>gC.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(iS(pC,3*t.resolveTriangleIndex(n),l,u),pC.needsUpdate=!0,e.intersectsTriangle(pC))return!0;return!1}});{let e=C7(n);for(let n=p,r=m+p;n<r;n++){iS(fC,3*t.resolveTriangleIndex(n),l,u),fC.a.applyMatrix4(mC),fC.b.applyMatrix4(mC),fC.c.applyMatrix4(mC),fC.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(iS(pC,t,d,f),pC.needsUpdate=!0,fC.intersectsTriangle(pC))return!0}}}else{let o=n5(e),c=r5(e,s);return Sx(a5(o),a,dC),!!(i.intersectsBox(dC)&&vC(o,t,n,r,i)||(Sx(a5(c),a,dC),i.intersectsBox(dC)&&vC(c,t,n,r,i)))}}var yC=new K,bC=new d9,xC=new d9,SC=new G,CC=new G,wC=new G,TC=new G;function EC(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),bC.set(t.boundingBox.min,t.boundingBox.max,n),bC.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=f9.getPrimitive(),p=f9.getPrimitive(),m=SC,h=CC,g=null,_=null;i&&(g=wC,_=TC);let v=1/0,y=null,b=null;return yC.copy(n).invert(),xC.matrix.copy(yC),e.shapecast({boundsTraverseOrder:e=>bC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(xC.min.copy(e.min),xC.max.copy(e.max),xC.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>xC.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);iS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);iS(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=C7(t);for(let t=0,s=o;t<s;t++){iS(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);iS(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),f9.releasePrimitive(f),f9.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(yC),h.applyMatrix4(yC),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function ew(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var tw=new d9,nw=new tc,rw=new G,iw=new K,aw=new G,ow=[`getX`,`getY`,`getZ`],sw=class e extends t9{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;Ex(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[bx]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new so(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[ow[e]](c),i=a[ow[e]](l),o=a[ow[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*yx}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;iw.copy(e.matrixWorld).invert(),nw.copy(t.ray).applyMatrix4(iw),aw.setFromMatrixScale(e.matrixWorld),rw.copy(nw.direction).multiply(aw);let i=rw.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(nw,r,a,o);(i=ew(i,e,t))&&n.push(i)}else{let i=this.raycast(nw,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=ew(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?aC:sS)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?oC:dS;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?lC:mS;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?_C:SS;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=f9.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?uS:oS});return f9.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=f9.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=f9.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);iS(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(iS(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return tw.set(e.min,e.max,t),tw.needsUpdate=!0,this.shapecast({intersectsBounds:e=>tw.intersectsBox(e),intersectsTriangle:e=>tw.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?EC:iC)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return h9(this,e,t,n,r)}},cw=.45,lw=[.72,1.1,1.45],uw=3,dw=.36,fw=.5,pw=[1,0,-1,0,0,1,0,-1,1,1,-1,1,-1,-1,1,-1],mw=()=>({pts:new Float32Array(288),n:0,i:0}),hw=class{level;ready=!1;x0=0;z0=0;nx=0;nz=0;h=new Float32Array;links=new Int8Array;live=new Uint8Array;bvh;top=0;cursor=0;started=!1;g=new Float32Array;parent=new Int32Array;stamp=new Uint32Array;closed=new Uint32Array;costAt=new Float32Array;costStamp=new Uint32Array;heap=new Int32Array;keys=new Float32Array;heapSize=0;trail=new Int32Array;run=0;goalNode=-1;cost;len=0;cursorAt=0;probeAt=0;reach=0;here=new G;walked=0;extra=0;nodeCount=0;constructor(e){this.level=e}build(e=1/0){if(this.ready)return!0;let t=e===1/0?1/0:performance.now()+e;this.started||this.start();let n=this.nx*this.nz;for(;this.cursor<n;)if(this.column(this.cursor++),!(this.cursor&63)&&performance.now()>=t)return!1;return this.connect(),this.ready=!0,!0}start(){this.started=!0;let e=this.level,t=[e.playerSpawn.position,e.extraction.position,...[...e.checkpoints,...e.enemySpawns,...e.coverPoints].map(e=>e.position),...e.patrolRoutes.flatMap(e=>e.points)],n=new ha().setFromPoints(t).expandByScalar(7);this.x0=n.min.x,this.z0=n.min.z,this.nx=Math.ceil((n.max.x-n.min.x)/cw)+1,this.nz=Math.ceil((n.max.z-n.min.z)/cw)+1,this.top=n.max.y+3;let r=e.colliders.filter(e=>e.surface!==`water`).map(e=>{let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();for(let e of Object.keys(t.attributes))e!==`position`&&t.deleteAttribute(e);return t}),i=T8(r);this.bvh=new sw(i),r.forEach(e=>e.dispose());let a=this.nx*this.nz*uw;this.h=new Float32Array(a).fill(NaN),this.links=new Int8Array(a*8).fill(-1),this.live=new Uint8Array(a)}ray=new tc(new G,new G(0,-1,0));probe=new G;near={point:new G,distance:0,faceIndex:0};column(e){let t=this.x0+e%this.nx*cw,n=this.z0+Math.floor(e/this.nx)*cw;this.ray.origin.set(t+.001,this.top,n+7e-4);let r=this.bvh.raycast(this.ray,2);r.sort((e,t)=>e.distance-t.distance);let i=0,a=1/0;for(let o of r){let r=o.point.y;if(!(o.face.normal.y<.75||r<.05||a-r<.3)&&this.fits(t,r,n)&&(this.h[e*uw+i]=r,a=r,++i===uw))break}}fits(e,t,n){for(let r of lw)if(this.bvh.closestPointToPoint(this.probe.set(e,t+r,n),this.near,0,.38)&&this.near.distance<.38)return!1;return!0}layerNear(e,t,n){let r=-1,i=n;for(let n=0;n<uw;n++){let a=Math.abs(this.h[e*uw+n]-t);a<=i&&(i=a,r=n)}return r}connect(){let{nx:e,nz:t}=this;for(let n=0;n<e*t;n++){let r=n%e,i=Math.floor(n/e);for(let a=0;a<uw;a++){let o=n*uw+a,s=this.h[o];if(!Number.isNaN(s))for(let n=0;n<8;n++){let a=r+pw[n*2],c=i+pw[n*2+1];if(a<0||c<0||a>=e||c>=t)continue;let l=this.layerNear(c*e+a,s,dw);l<0||n>=4&&(this.layerNear(i*e+a,s,dw)<0||this.layerNear(c*e+r,s,dw)<0)||(this.links[o*8+n]=l)}}}let n=e*t*uw;this.g=new Float32Array(n),this.parent=new Int32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.costAt=new Float32Array(n),this.costStamp=new Uint32Array(n),this.heap=new Int32Array(n*4),this.keys=new Float32Array(n*4),this.trail=new Int32Array(n);let r=this.anyNear(this.level.playerSpawn.position,8,0);if(r<0)return;let i=this.trail,a=0,o=0;for(i[o++]=r,this.live[r]=1;a<o;){let e=i[a++];for(let t=0;t<8;t++){let n=this.next(e,t);n<0||this.live[n]||(this.live[n]=1,i[o++]=n)}}this.nodeCount=o}next(e,t){let n=this.links[e*8+t];return n<0?-1:(Math.floor(e/uw)+pw[t*2]+pw[t*2+1]*this.nx)*uw+n}nodeX(e){return this.x0+Math.floor(e/uw)%this.nx*cw}nodeZ(e){return this.z0+Math.floor(Math.floor(e/uw)/this.nx)*cw}nodeY(e){return this.h[e]}at(e,t,n){let r=Math.round((e-this.x0)/cw),i=Math.round((n-this.z0)/cw);if(r<0||i<0||r>=this.nx||i>=this.nz)return-1;let a=i*this.nx+r,o=this.layerNear(a,t,fw);if(o<0)return-1;let s=a*uw+o;return this.live[s]?s:-1}height(e,t,n){let r=(e-this.x0)/cw,i=(n-this.z0)/cw,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=0,u=0;for(let e=0;e<4;e++){let n=a+(e&1),r=o+(e>>1);if(n<0||r<0||n>=this.nx||r>=this.nz)continue;let i=r*this.nx+n,d=this.layerNear(i,t,fw);if(d<0||!this.live[i*uw+d])continue;let f=(e&1?s:1-s)*(e>>1?c:1-c)+1e-4;l+=this.h[i*uw+d]*f,u+=f}return u>0?l/u:t}anyNear(e,t,n){let r=Math.round((e.x-this.x0)/cw),i=Math.round((e.z-this.z0)/cw),a=-1,o=1/0;for(let s=0;s<=t;s++){for(let t=-s;t<=s;t++)for(let c=-s;c<=s;c++){if(Math.max(Math.abs(t),Math.abs(c))!==s)continue;let l=r+t,u=i+c;if(l<0||u<0||l>=this.nx||u>=this.nz)continue;let d=u*this.nx+l,f=this.layerNear(d,e.y,1.2);if(f<0)continue;let p=d*uw+f;if(n&&!this.live[p])continue;let m=(this.nodeX(p)-e.x)**2+(this.nodeZ(p)-e.z)**2+(this.h[p]-e.y)**2;m<o&&(o=m,a=p)}if(a>=0&&s*.45>Math.sqrt(o))break}return a}floor(e,t,n){let r=Math.round((e-this.x0)/cw),i=Math.round((t-this.z0)/cw);if(r<0||i<0||r>=this.nx||i>=this.nz)return-1;let a=i*this.nx+r,o=this.layerNear(a,n,30);return o>=0&&this.live[a*uw+o]?a*uw+o:-1}nearest(e){return this.anyNear(e,7,1)}walkable(e,t,n,r,i,a,o=.14){let s=r-e,c=a-n,l=Math.hypot(s,c);if(this.walked=0,l<1e-4)return Math.abs(i-t)<fw;let u=Math.ceil(l/.18),d=-c/l*o,f=s/l*o,p=t;for(let t=1;t<=u;t++){this.walked=t;let r=e+s*t/u,i=n+c*t/u,a=this.at(r,p,i);if(a<0||t<u&&(this.at(r+d,p,i+f)<0||this.at(r-d,p,i-f)<0))return!1;p=this.h[a]}return Math.abs(p-i)<fw}push(e,t){let n=this.heapSize++;for(;n>0;){let e=n-1>>1;if(this.keys[e]<=t)break;this.heap[n]=this.heap[e],this.keys[n]=this.keys[e],n=e}this.heap[n]=e,this.keys[n]=t}pop(){let e=this.heap[0],t=--this.heapSize,n=this.heap[t],r=this.keys[t],i=0;for(;;){let e=i*2+1;if(e>=t||(e+1<t&&this.keys[e+1]<this.keys[e]&&e++,this.keys[e]>=r))break;this.heap[i]=this.heap[e],this.keys[i]=this.keys[e],i=e}return this.heap[i]=n,this.keys[i]=r,e}result=`failed`;find(e,t,n,r){return n.n=n.i=0,!this.begin(e,t,r)||(this.search(1/0),this.result!==`found`)?!1:(this.smooth(n,1/0),n.n>0)}begin(e,t,n){if(this.result=`failed`,!this.ready)return!1;let r=this.nearest(e),i=this.nearest(t);if(r<0||i<0)return!1;let a=++this.run;return this.goalNode=i,this.cost=n,this.heapSize=0,this.stamp[r]=a,this.g[r]=0,this.parent[r]=-1,this.push(r,0),this.len=0,this.here.set(e.x,this.h[r],e.z),this.result=`running`,!0}search(e){let t=this.run,n=this.goalNode,r=this.cost,i=this.nodeX(n),a=this.nodeZ(n),o=r?2:1,s=o+(r?96:0);for(;this.result===`running`&&e>=s;){if(!this.heapSize){this.result=`failed`;break}this.extra=0;let n=this.pop();if(n===this.goalNode)return this.result=`found`,e;if(this.closed[n]===t)e--;else{this.closed[n]=t;for(let e=0;e<8;e++){let o=this.next(n,e);if(o<0||this.closed[o]===t)continue;let s=e<4?cw:cw*1.4142;r&&(this.costStamp[o]!==t&&(this.costStamp[o]=t,this.costAt[o]=r(this.nodeX(o),this.h[o],this.nodeZ(o))),s*=1+this.costAt[o]);let c=this.g[n]+s;if(!(this.stamp[o]===t&&c>=this.g[o])&&(this.stamp[o]=t,this.g[o]=c,this.parent[o]=n,this.heapSize<this.heap.length)){let e=Math.abs(this.nodeX(o)-i),t=Math.abs(this.nodeZ(o)-a);this.push(o,c+(Math.max(e,t)+.4142*Math.min(e,t))*1.02)}}e-=o+this.extra}}return e}smoothed=!1;smooth(e,t){let n=this.goalNode;if(!this.len){e.n=e.i=0;for(let e=n;e>=0;e=this.parent[e])this.trail[this.len++]=e;this.cursorAt=this.len-1,this.reach=this.cost?5:40,this.probeAt=Math.max(0,this.cursorAt-this.reach),this.smoothed=!1,t-=Math.min(t,this.len>>2)}let r=this.here;for(;this.cursorAt>0&&e.n<96;){let n=this.cursorAt,i=this.probeAt;for(;i<n-1;){let e=this.trail[i],n=this.nodeX(e),a=this.nodeZ(e),o=1+Math.ceil(Math.hypot(n-r.x,a-r.z)/.18);if(t<o)return this.probeAt=i,t;let s=this.walkable(r.x,r.y,r.z,n,this.h[e],a);if(t-=1+this.walked,s)break;i++}let a=this.trail[i];r.set(this.nodeX(a),this.h[a],this.nodeZ(a)),e.pts[e.n*3]=r.x,e.pts[e.n*3+1]=r.y,e.pts[e.n*3+2]=r.z,e.n++,this.cursorAt=i,this.probeAt=Math.max(0,i-this.reach)}return this.len===1&&(e.pts[0]=this.nodeX(n),e.pts[1]=this.h[n],e.pts[2]=this.nodeZ(n),e.n=1),this.smoothed=!0,t}},gw=(e,t,n)=>t+(n-t)*e.random();function _w(e){let t=tx(),n=nx(),r=new G,i=()=>new G;return{id:0,slot:e,active:!1,alive:!1,health:0,pose:t,points:n,velocity:r,view:{id:0,chest:n.chest,head:n.head,velocity:r,alive:!1},path:mw(),want:{kind:null,goal:i(),seq:0,since:0},moving:!1,speed:0,wantYaw:0,wantCrouch:0,wantAim:0,wantPitch:0,angleAt:-99,goal:i(),progress:i(),progressAt:0,stuck:0,gait:-1,gaveUpAt:-99,foot:[0,1].map(e=>({from:i(),to:i(),at:t.feet[e],t:1,dur:.3})),known:!1,lastKnown:i(),visible:!1,lastSeen:-99,sightedAt:-99,meter:0,noise:0,alertAt:-1,alertPos:i(),state:`patrol`,stateAt:0,thinkAt:0,route:null,routeIndex:0,waitUntil:0,cover:-1,hide:i(),peek:i(),crouchCover:!1,exposed:!1,spent:!1,blocked:!1,phaseUntil:0,bursts:0,blanks:0,fled:!1,searched:0,reactAt:0,firstBurst:!0,burst:0,missing:!1,nextShot:0,warnedAt:-99,staggerUntil:0,deadAt:0}}var vw=()=>({hit:!1,distance:0,point:new G,normal:new G,surface:`concrete`});function yw(e,t,n,r,i){if(r)return-1/0;let a=n.x-e.position.x,o=n.z-e.position.z,s=Math.hypot(a,o);if(s>40)return-1/0;let c=(e.facing.x*a+e.facing.z*o)/(s||1),l=n.y-e.position.y>1.5;if(!l&&s<5||!l&&c<.35)return-1/0;let u=Math.hypot(e.position.x-t.x,e.position.z-t.z)+Math.abs(e.position.y-t.y)*3;if(u>28)return-1/0;let d=Math.hypot(n.x-t.x,n.z-t.z),f=Math.max(0,d-s),p=c*10-u*.45-Math.abs(s-14)*.3-f*.15,m=i();return l&&!m?-1/0:p+(m?8:-6)}var bw=new G,xw=9,Sw=new G,Cw=new G,ww=[3,6,9,13,17];function Tw(e,t){let n=e.nav.nearest(t);return n>=0&&Math.abs(e.nav.nodeY(n)-t.y)<.9&&Math.hypot(e.nav.nodeX(n)-t.x,e.nav.nodeZ(n)-t.z)<1.2}var Ew=()=>({i:0,score:-1/0,target:new G,from:new G,spot:new G});function eT(e,t,n){e.i=0,e.score=-1/0,e.from.copy(t),e.target.copy(n)}var tT=ww.length*12*2,nT=(e,t)=>t.i>=tT+e.ctx.level.coverPoints.length+e.ctx.level.enemySpawns.length;function rT(e,t,n){let r=e.ctx.level;if(n<tT){let r=Math.floor(n/24),i=Math.floor(n%24/2)*Math.PI/6+r*.26,a=ww[r];return e.nav.floor(t.target.x+Math.sin(i)*a,t.target.z+Math.cos(i)*a,n%2?t.target.y:t.from.y)}let i=r.coverPoints.length;return e.nav.nearest(n-tT<i?r.coverPoints[n-tT].position:r.enemySpawns[n-tT-i].position)}function iT(e,t,n,r){let{target:i,from:a}=n;Sw.copy(i).y+=1.15;let o=Math.max(9,(i.y-a.y)*1.1);for(;!nT(e,n)&&r>=14;){let s=rT(e,n,n.i++);if(r-=2,s<0)continue;Cw.set(e.nav.nodeX(s),e.nav.nodeY(s)+1.3,e.nav.nodeZ(s));let c=Math.hypot(Cw.x-i.x,Cw.z-i.z),l=-Math.abs(c-o)-Math.hypot(Cw.x-a.x,Cw.z-a.z)*.4-Math.abs(Cw.y-1.3-a.y);for(let n of e.agents){if(n===t||!n.alive)continue;let e=n.moving?n.goal:n.pose.position;Math.hypot(e.x-Cw.x,e.z-Cw.z)<1.1&&(l-=40)}l+100<=n.score||(r-=12,e.ctx.collision.lineOfSight(Cw,Sw)&&(l+=100),l>n.score&&(n.score=l,n.spot.set(Cw.x,Cw.y-1.3,Cw.z)))}return r}Ew();var aT=5;function oT(e,t){t.moving||(t.stuck=0,t.progress.copy(t.pose.position),t.progressAt=e.clock),t.moving=t.path.n>0,t.path.i=0}function sT(e,t,n,r,i=`go`){let a=t.pose.position;t.speed=r,t.goal.copy(n),a.distanceTo(n)<aT&&Tw(e,n)&&e.nav.walkable(a.x,a.y,a.z,n.x,n.y,n.z)?(t.want.kind=null,t.path.pts[0]=n.x,t.path.pts[1]=n.y,t.path.pts[2]=n.z,t.path.n=1,oT(e,t)):e.search.ask(t,i,n)}var cT=e=>e.moving||e.want.kind!==null;function lT(e){e.moving=!1,e.path.n=0,e.velocity.set(0,0,0)}function uT(e){lT(e),e.want.kind=null}function dT(e,t,n,r){for(let i of e.agents){if(i===t||!i.alive||i.moving)continue;let e=i.pose.position;if(Math.abs(e.y-t.pose.position.y)<1.2&&(e.x-n)**2+(e.z-r)**2<.3844)return!0}return!1}function fT(e,t,n,r,i){if(e.nav.at(n,r,i)<0)return!1;let a=t.pose.position;for(let o of e.agents){if(o===t||!o.alive)continue;let e=o.pose.position;if(Math.abs(e.y-r)>1.2)continue;let s=(e.x-n)**2+(e.z-i)**2;if(s<.3844&&s<(e.x-a.x)**2+(e.z-a.z)**2)return!1}let o=e.ctx.player.position;if(Math.abs(o.y-r)>1.2)return!0;let s=(o.x-n)**2+(o.z-i)**2;return s>=.5625||s>=(o.x-a.x)**2+(o.z-a.z)**2}function pT(e,t,n){let r=t.pose.position,i=t.pose,a=r.x,o=r.z,s=e.clock<t.staggerUntil;if(t.moving&&!s){let a=t.path,o=a.pts[a.i*3],s=a.pts[a.i*3+2],c=o-r.x,l=s-r.z,u=Math.hypot(c,l);for(;u<.16&&a.i<a.n-1;)a.i++,o=a.pts[a.i*3],s=a.pts[a.i*3+2],c=o-r.x,l=s-r.z,u=Math.hypot(c,l);if(u<.16||a.i===a.n-1&&u<.9&&dT(e,t,o,s))lT(t);else{let a=c/u,o=l/u;for(let n of e.agents){if(n===t||!n.alive)continue;let e=n.pose.position.x-r.x,i=n.pose.position.z-r.z,s=Math.hypot(e,i);if(s>1.3||s<.001||e*a+i*o<0)continue;let c=1.3-s,l=a-o*c,u=o+a*c,d=Math.hypot(l,u);a=l/d,o=u/d}let s=Math.min(u,t.speed*(i.crouch>.5?.55:1)*n);for(let n=0;n<5;n++){let i=n===0||n===1?r.x+a*s:n===2?r.x:r.x+(n===3?-o:o)*s,c=n===0?r.z+o*s:n===1?r.z:n===2?r.z+o*s:r.z+(n===3?a:-a)*s;if(!(Math.abs(i-r.x)+Math.abs(c-r.z)<s*.2||!fT(e,t,i,r.y,c))){bw.set(i,e.nav.height(i,r.y,c),c),r.copy(bw);break}}}t.moving&&t.want.kind===null&&e.clock-t.progressAt>.9&&(r.distanceToSquared(t.progress)<.09?t.stuck++===0?e.search.ask(t,`go`,t.goal):(t.gaveUpAt=e.clock,uT(t)):t.stuck=0,t.progress.copy(r),t.progressAt=e.clock)}else t.moving&&(t.progressAt=e.clock);t.velocity.set((r.x-a)/n,0,(r.z-o)/n);let c=Math.hypot(t.velocity.x,t.velocity.z),l=U.euclideanModulo(t.wantYaw-i.yaw+Math.PI,Math.PI*2)-Math.PI;s||(i.yaw+=U.clamp(l,-9*n,xw*n)),i.crouch+=U.clamp(t.wantCrouch-i.crouch,-4*n,4*n),i.aim+=U.clamp(t.wantAim-i.aim,-5*n,5*n),i.aimPitch+=U.clamp(t.wantPitch-i.aimPitch,-4*n,4*n),i.run+=(U.clamp((c-1.6)/2.2,0,1)-i.run)*Math.min(1,8*n),i.flinch*=Math.exp(-9*n),i.stagger=Math.max(0,Math.min(1,(t.staggerUntil-e.clock)*2.5)),i.recoil*=Math.exp(-14*n),hT(e,t,c,n)}var mT=e=>U.clamp(.12+e*.07,.17,.42);function hT(e,t,n,r){let i=t.pose.position,a=t.pose.yaw,o=.15+t.pose.crouch*.05,s=Math.cos(a),c=-Math.sin(a),l=-Math.sin(a),u=-Math.cos(a),d=U.clamp(.34-n*.035,.18,.34),f=n>.3,p=mT(n),m=f?t.velocity.x/n:0,h=f?t.velocity.z/n:0,g=t.gait;t.gait=f?t.gait<0?0:(t.gait+r/(2*p/n+d))%1:-1;let _=-1,v=.17;for(let a=0;a<2;a++){let y=t.foot[a],b=a===0?-1:1,x=f?0:-b*(.08+t.pose.crouch*.16),S=i.x+s*b*o+l*x,C=i.z+c*b*o+u*x;if(y.t<1){y.t=Math.min(1,y.t+r/y.dur);let a=y.dur*(1-y.t);y.to.set(S+t.velocity.x*a+m*p,i.y,C+t.velocity.z*a+h*p),y.to.y=e.nav.height(y.to.x,i.y,y.to.z);let o=y.t,s=o*o*(3-2*o);y.at.lerpVectors(y.from,y.to,s),y.at.y+=Math.sin(Math.PI*o)*(.07+Math.min(.12,n*.03));continue}let w=y.at.x-S,T=y.at.z-C,E=Math.hypot(w,T)+Math.abs(y.at.y-i.y)*.3;if(E>1.6)y.at.set(S,i.y,C);else if(!f)E>v&&(v=E,_=a);else{let e=a===0?0:.5,n=g<0?a===0:(t.gait-e+1)%1<(g-e+1)%1,r=w*m+T*h,i=Math.abs(T*m-w*h);(n||i>.32||r<-p-.3||r>p+.3)&&gT(y,d)}}_>=0&&t.foot[1-_].t>=1&&gT(t.foot[_],d)}function gT(e,t){e.from.copy(e.at),e.to.copy(e.at),e.t=0,e.dur=t}function _T(e){let t=e.pose.position,n=e.pose.yaw;for(let r=0;r<2;r++){let i=r===0?-.15:.15;e.foot[r].at.set(t.x+Math.cos(n)*i,t.y,t.z-Math.sin(n)*i),e.foot[r].t=1}e.gait=-1}var vT={maxActive:5,maxShooters:2,health:100,reactionMin:.5,reactionMax:.9,glanceMin:.25,glanceMax:.35,warnLead:.75,warnFresh:4,damageMin:6,damageMax:9,shotGap:.12,highGap:1.5,highGapMoving:2.2,highGapAir:3,sightRange:40,skyTruce:21,alertRange:55,sightHalfAngle:60*Math.PI/180,alertHalfAngle:105*Math.PI/180,gunshotHearing:48,sprintHearing:14},yT=class{max;held;constructor(e){this.max=e,this.held=Array(e).fill(-1)}has(e){return this.held.includes(e)}acquire(e){if(this.has(e))return!0;let t=this.held.indexOf(-1);return t<0?!1:(this.held[t]=e,!0)}release(e){let t=this.held.indexOf(e);t>=0&&(this.held[t]=-1)}clear(){this.held.fill(-1)}get count(){let e=0;for(let t of this.held)t>=0&&e++;return e}};function bT(e,t,n,r,i=!1){let a=U.clamp(1.15-e/40,.15,1),o=U.clamp(1-t/9,.3,1),s=U.clamp(.35+n*.3,.35,1);return .42*a*o*s*(r?.55:1)*(i?.45:1)}function xT(e,t,n,r,i,a,o=.95){let s=a.x-e.x,c=a.y-e.y,l=a.z-e.z,u=Math.sin(t),d=Math.cos(t),f=Math.sin(n),p=Math.cos(n),m=s*d-l*u,h=-s*u-l*d,g=h*p+c*f,_=c*p-h*f;if(g<=.05)return!1;let v=Math.tan(U.degToRad(r)/2)*o;return Math.abs(_)<=g*v&&Math.abs(m)<=g*v*i}function ST(e,t,n,r){let i=e.x-n.x,a=e.y-n.y,o=e.z-n.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-r*r,l=s*s-c;if(l<0)return 1/0;let u=-s-Math.sqrt(l);return u>=0?u:c<=0?0:1/0}function CT(e,t,n,r,i){let a=r.x-n.x,o=r.y-n.y,s=r.z-n.z,c=e.x-n.x,l=e.y-n.y,u=e.z-n.z,d=a*a+o*o+s*s,f=a*t.x+o*t.y+s*t.z,p=a*c+o*l+s*u,m=t.x*c+t.y*l+t.z*u,h=c*c+l*l+u*u,g=d-f*f,_=d*m-p*f,v=d*h-p*p-i*i*d,y=Math.min(ST(e,t,n,i),ST(e,t,r,i));if(g>1e-9){let e=_*_-g*v;if(e>=0){let t=(-_-Math.sqrt(e))/g,n=p+t*f;t>=0&&n>0&&n<d&&(y=Math.min(y,t))}}return y}var wT=new G,TT=new G,ET=new G,eE=vw(),tE=-1,nE=1;function rE(e){return e.clock-tE<.5&&e.clock>=tE?nE:(tE=e.clock,TT.copy(e.ctx.player.position).y+=1.1,nE=e.ctx.look&&e.ctx.collision.raycast(TT,s3(e.ctx.look,ET),60,eE)?.72:1)}function iE(e,t,n){let r=e.ctx.player,i=t.pose,a=t.visible;if(t.visible=!1,r.alive&&r.position.y<vT.skyTruce){let a=t.points.head;wT.copy(r.position).y+=r.crouching?1:1.65,TT.copy(r.position).y+=r.crouching?.65:1.15;let o=wT.x-a.x,s=wT.z-a.z,c=Math.hypot(o,wT.y-a.y,s),l=t.state!==`patrol`&&t.state!==`return`,u=(l?vT.alertRange:vT.sightRange)*rE(e);if(c<u){let d=Math.abs(U.euclideanModulo(Math.atan2(-o,-s)-i.yaw+Math.PI,Math.PI*2)-Math.PI);if((d<(l?vT.alertHalfAngle:vT.sightHalfAngle)||c<2.5)&&(e.ctx.collision.lineOfSight(a,wT)||e.ctx.collision.lineOfSight(a,TT))){t.visible=!0;let e=c<4||l?12:.5+3*(1-c/u);d>.6&&(e*=.6),r.crouching&&(e*=.6),Math.hypot(r.velocity.x,r.velocity.z)>3&&(e*=1.4),t.meter=Math.min(1,t.meter+e*n)}}}t.visible?(!a&&e.clock-t.lastSeen>1.5?(t.sightedAt=e.clock,t.reactAt=e.clock+gw(e,vT.reactionMin,vT.reactionMax),e.clock-t.lastSeen>6&&(t.firstBurst=!0)):a||(t.reactAt=Math.max(t.reactAt,e.clock+gw(e,vT.glanceMin,vT.glanceMax))),t.meter>=1&&(t.lastSeen=e.clock,t.lastKnown.copy(r.position),t.known=!0)):t.meter=Math.max(0,t.meter-.15*n)}function aE(e,t,n,r,i){if(!t.alive||t.visible||t.pose.position.distanceTo(n)>r)return;let a=Math.min(2.5,t.pose.position.distanceTo(n)*.08);t.lastKnown.set(n.x+gw(e,-a,a),n.y,n.z+gw(e,-a,a)),t.known=!0,t.noise=Math.max(t.noise,i?2:1)}function oE(e,t,n=30){if(t.known)for(let r of e.agents)r===t||!r.alive||r.alertAt>=0||r.pose.position.distanceTo(t.pose.position)>n||(r.alertAt=e.clock+gw(e,.5,1.2),r.alertPos.copy(t.lastKnown))}var sE=new G,cE=new G,lE=vw(),uE={weapon:`enemy-rifle`,origin:new G,dir:new G,end:new G,byPlayer:!1},dE={point:lE.point,normal:lE.normal,surface:lE.surface},fE={id:0,position:new G};function pE(e,t,n=e.ctx.camera.fov,r=e.ctx.camera.aspect){let i=e.ctx.player;return xT(i.eye,i.yaw+i.recoil.x,i.pitch+i.recoil.y,n,r,t)}function mE(e,t){if(pE(e,t.points.chest,22,1))return!1;for(let n of e.agents)if(n!==t&&n.alive&&pE(e,n.points.chest,14,1))return!0;return!1}function hE(e,t){return t.burst>0?!0:!t.visible||t.meter<1||e.clock<t.reactAt||e.clock<t.staggerUntil||!e.shooters.acquire(t.id)?!1:(t.burst=3+Math.floor(e.random()*3),t.missing=t.firstBurst,t.firstBurst=!1,t.nextShot=e.clock+.05,!0)}function gE(e,t){t.burst=0,e.shooters.release(t.id)}function _E(e,t){if(t.burst<=0||e.clock<t.nextShot||e.clock<t.staggerUntil)return;let n=e.ctx.player,r=t.points.muzzle,i=e.ctx.collision;if(!t.visible||!n.alive||!i.lineOfSight(t.points.chest,r)){gE(e,t);return}if(t.pose.aim<.75)return;if(n.position.y-t.pose.position.y>1.2&&(sE.copy(n.position).y+=1.15,!i.lineOfSight(r,sE))){t.blocked=!0,gE(e,t);return}if(!pE(e,t.points.chest)&&(e.clock-t.warnedAt>vT.warnFresh&&(t.warnedAt=e.clock,fE.id=t.id,fE.position.copy(t.pose.position),e.ctx.events.emit(`enemy:warn`,fE)),e.clock-t.warnedAt<vT.warnLead))return;sE.copy(n.position).y+=n.crouching?.7:1.15;let a=bT(r.distanceTo(sE),n.grounded===!1?n.velocity.length():Math.hypot(n.velocity.x,n.velocity.z),e.clock-t.sightedAt,mE(e,t),n.grounded===!1),o=n.grounded===!1||n.position.y-t.pose.position.y>1.2||!Tw(e,n.position),s=!t.missing&&(!o||e.clock>=e.highHitAt)&&e.random()<a;cE.set(sE.z-r.z,0,r.x-sE.x).normalize(),s?sE.addScaledVector(cE,gw(e,-.12,.12)).y+=gw(e,-.2,.2):sE.addScaledVector(cE,(e.random()<.5?-1:1)*gw(e,.7,1.4)).y+=gw(e,-.2,.7),uE.origin.copy(r);let c=r.distanceTo(sE);uE.dir.subVectors(sE,r).divideScalar(c||1);let l=i.raycast(r,uE.dir,s?c:80,lE);if(l)uE.end.copy(lE.point);else if(s){if(uE.end.copy(sE),o){let t=n.grounded===!1?vT.highGapAir:Math.hypot(n.velocity.x,n.velocity.z)>1?vT.highGapMoving:vT.highGap;e.highHitAt=e.clock+t}n.hurt(Math.round(gw(e,vT.damageMin,vT.damageMax)),r)}else uE.end.copy(r).addScaledVector(uE.dir,80);e.ctx.events.emit(`weapon:fire`,uE),l&&(dE.surface=lE.surface,e.ctx.events.emit(`impact`,dE)),t.pose.recoil=1,t.nextShot=e.clock+vT.shotGap,--t.burst<=0&&gE(e,t)}var vE=new G,yE=new G,bE=new G,xE=new G,SE=new G,CE=.1,wE=1.45,TE=1.5,EE=2.9,eD=4.3;function tD(e,t,n){t.state===`flank`&&n!==`flank`&&e.flankers.release(t.id),n!==`peek`&&gE(e,t),t.state=n,t.stateAt=e.clock,t.phaseUntil=0,t.exposed=!1}var nD=(e,t)=>Math.atan2(e.pose.position.x-t.x,e.pose.position.z-t.z);function rD(e,t,n,r){return vE.copy(r).y+=1.6,yE.copy(t).y+=n,!e.ctx.collision.lineOfSight(vE,yE)}function iD(e,t){let n=t.hide;SE.set(n.z-t.lastKnown.z,0,t.lastKnown.x-n.x).normalize();let r=+!t.crouchCover;for(let i=r;i<=6;i++){let r=i===0?0:Math.ceil(i/2)*.6*(i%2?1:-1);if(bE.copy(n).addScaledVector(SE,r),(!i||e.nav.walkable(n.x,n.y,n.z,bE.x,n.y,bE.z,0))&&!rD(e,bE,1.55,t.lastKnown)){t.peek.copy(bE);return}}t.peek.copy(n)}function aD(e,t,n){let r=e.ctx.level.coverPoints[n].position;for(let i of e.agents)if(i!==t&&i.alive&&(i.cover===n||i.cover>=0&&i.hide.distanceToSquared(r)<1.44||i.pose.position.distanceToSquared(r)<1))return!0;return!1}function oD(e,t,n=-1){let r=e.ctx.level.coverPoints,i=-1,a=0;for(let o=0;o<r.length;o++){if(o===n)continue;let s=r[o],c=yw(s,t.pose.position,t.lastKnown,aD(e,t,o),()=>rD(e,s.position,s.crouch?.75:1.3,t.lastKnown));if(c===-1/0)continue;let l=c+e.random()*1.5;(i<0||l>a)&&(i=o,a=l)}return i}function sD(e,t,n,r=eD){let i=oD(e,t,n===`reposition`?t.cover:-1);if(tD(e,t,n),t.bursts=t.blanks=0,t.cover=i,i>=0){let n=e.ctx.level.coverPoints[i];t.crouchCover=n.crouch;let a=e.nav.nearest(n.position);if(a>=0){t.hide.set(e.nav.nodeX(a),e.nav.nodeY(a),e.nav.nodeZ(a)),sT(e,t,t.hide,r,`cover`);return}t.cover=-1}cD(e,t,r)}function cD(e,t,n){t.lastKnown.y-t.pose.position.y>1.5&&uD(e,t,xE)?(t.crouchCover=!0,t.hide.copy(xE),sT(e,t,xE,n)):dD(e,t)}var lD=[0,1.5,3,5,7];function uD(e,t,n){let r=t.pose.position;for(let i=0;i<lD.length;i++)for(let a=0;a<(i?8:1);a++){let o=a*Math.PI/4+t.slot,s=lD[i],c=e.nav.floor(r.x+Math.sin(o)*s,r.z+Math.cos(o)*s,r.y);if(!(c<0)&&(bE.set(e.nav.nodeX(c),e.nav.nodeY(c),e.nav.nodeZ(c)),!(Math.abs(bE.y-r.y)>2||!rD(e,bE,.95,t.lastKnown))&&(n.copy(bE),t.hide.copy(n),iD(e,t),!rD(e,t.peek,1.55,t.lastKnown))))return!0}return!1}function dD(e,t){uT(t),t.hide.copy(t.pose.position),iD(e,t),t.cover<0&&t.lastKnown.y-t.pose.position.y>1.2&&e.clock-t.gaveUpAt>4&&rD(e,t.peek,1.55,t.lastKnown)&&e.search.ask(t,`hold`,t.lastKnown),t.state!==`peek`&&tD(e,t,`peek`),t.crouchCover=rD(e,t.hide,.75,t.lastKnown)}var fD=1.8,pD=new Map,mD,hD;function gD(e,t,n){let r=mD,i=Math.round(e/fD),a=Math.round(n/fD),o=Math.round(t/2),s=((i+512)*1024+a+512)*16+o,c=pD.get(s);return c===void 0&&(bE.set(i*fD,t+1.2,a*fD),c=0,pE(r,bE,80,r.ctx.camera.aspect)&&(vE.copy(hD.lastKnown).y+=1.6,r.nav.extra+=12,r.ctx.collision.lineOfSight(vE,bE)&&(c=6)),pD.set(s,c)),c}function _D(e,t){return mD=e,hD=t,pD.clear(),gD}function vD(e,t){if(!e.flankers.acquire(t.id))return!1;let n=t.lastKnown,r=t.pose.position,i=Math.atan2(r.x-n.x,r.z-n.z),a=-1/0;vE.copy(n).y+=1.6;for(let t=0;t<12;t++){let o=i+(t%2?1:-1)*gw(e,1,2.2),s=gw(e,8,15);bE.set(n.x+Math.sin(o)*s,n.y,n.z+Math.cos(o)*s);let c=e.nav.nearest(bE);if(c<0||(bE.set(e.nav.nodeX(c),e.nav.nodeY(c)+1.5,e.nav.nodeZ(c)),Math.abs(bE.y-vE.y)>4||!e.ctx.collision.lineOfSight(bE,vE)))continue;let l=(pE(e,bE)?0:10)-r.distanceTo(bE)*.2;l>a&&(a=l,xE.set(bE.x,bE.y-1.5,bE.z))}return a>-1/0?(e.search.ask(t,`flank`,xE),!0):(e.flankers.release(t.id),!1)}function yD(e,t,n){return n.distanceToSquared(t.pose.position)<=2?!1:t.want.kind!==`hold`||!rD(e,n,1.55,t.lastKnown)}function bD(e,t,n,r){if(n===`flank`){if(!r){e.flankers.release(t.id);return}tD(e,t,`flank`),t.cover=-1,t.speed=3.4}else if(n===`hold`||n===`angle`){if(!r)return;tD(e,t,`reposition`),t.cover=-1,t.speed=n===`hold`?EE:t.speed,n===`hold`&&(t.crouchCover=!1)}else n===`cover`&&(r?t.hide.copy(t.goal):(t.cover=-1,cD(e,t,t.speed)))}function xD(e,t,n){return e.clock-t.angleAt<4?!1:(t.angleAt=e.clock,t.speed=n,e.search.ask(t,`angle`,t.lastKnown),!0)}function SD(e,t,n){n&&oE(e,t),sD(e,t,`cover`)}function CD(e,t){tD(e,t,`search`),t.cover=-1,t.searched=0,sT(e,t,t.lastKnown,2.4)}function wD(e,t){tD(e,t,`return`),t.cover=-1,t.known=!1,t.meter=0,t.firstBurst=!0;let n=t.route;if(!n)return;let r=1/0;n.points.forEach((e,n)=>{let i=e.distanceToSquared(t.pose.position);i<r&&(r=i,t.routeIndex=n)}),sT(e,t,n.points[t.routeIndex],TE)}function TD(e,t){let n=e.clock;if(t.want.kind===`flank`||t.want.kind===`hold`||t.want.kind===`angle`){t.burst>0&&n>t.phaseUntil+2?gE(e,t):t.burst===0&&t.exposed&&!t.spent&&t.visible&&hE(e,t)&&(t.spent=!0);return}if(t.blocked&&(t.blocked=!1,xD(e,t,EE)))return;let r=t.lastKnown.y-t.pose.position.y;if(!(t.visible&&!t.moving&&r>4&&e.clock-t.gaveUpAt>4&&Math.hypot(t.lastKnown.x-t.pose.position.x,t.lastKnown.z-t.pose.position.z)<r*.45&&xD(e,t,eD))){if(t.burst>0)n>t.phaseUntil+2&&gE(e,t);else if(t.exposed)n>=t.phaseUntil?(t.exposed=!1,t.visible||t.blanks++,t.phaseUntil=n+gw(e,.8,2),t.peek.distanceToSquared(t.hide)>.04&&sT(e,t,t.hide,EE)):!t.moving&&!t.spent&&hE(e,t)&&(t.spent=!0,t.bursts++,t.phaseUntil=n+gw(e,.7,1.1));else if(n>=t.phaseUntil){let r=n-t.lastSeen>3;if(t.bursts>=3||t.blanks>=2||n-t.stateAt>12||r&&t.blanks>=1){(function(e,t){e.clock-t.lastSeen>5?CD(e,t):e.random()<.45&&vD(e,t)||sD(e,t,`reposition`)})(e,t);return}if(t.visible&&!t.moving&&t.cover>=0&&!rD(e,t.hide,t.crouchCover?.75:1.3,t.lastKnown)){sD(e,t,`reposition`);return}iD(e,t),t.exposed=!0,t.spent=!1,t.phaseUntil=n+gw(e,2,2.8),t.peek.distanceToSquared(t.hide)>.04&&sT(e,t,t.peek,EE)}}}function ED(e,t){iE(e,t,CE);let n=e.clock;t.state!==`flank`&&t.want.kind!==`flank`&&e.flankers.release(t.id);let r=t.state===`patrol`||t.state===`return`||t.state===`suspicious`||t.state===`search`;switch(t.alertAt>=0&&n>=t.alertAt?(t.alertAt=-1,r&&(t.visible||(t.lastKnown.copy(t.alertPos),t.known=!0),t.meter=1,SD(e,t,!1))):r&&t.visible&&t.meter>=1?SD(e,t,!0):r&&t.noise>=2&&(t.meter=1,SD(e,t,!0)),t.state){case`patrol`:{if(t.noise>0||t.meter>.3){t.visible&&(t.lastKnown.copy(e.ctx.player.position),t.known=!0),uT(t),tD(e,t,`suspicious`);break}let r=t.route;if(!r||cT(t))break;t.waitUntil===0?t.waitUntil=n+gw(e,.8,2.5):n>=t.waitUntil&&(t.waitUntil=0,t.routeIndex=(t.routeIndex+1)%r.points.length,sT(e,t,r.points[t.routeIndex],TE));break}case`suspicious`:n-t.stateAt>1.4&&!cT(t)&&t.phaseUntil===0&&(t.phaseUntil=1,sT(e,t,t.lastKnown,TE)),(t.phaseUntil===1&&!cT(t)&&n-t.stateAt>4||n-t.stateAt>12)&&wD(e,t);break;case`cover`:case`reposition`:(!cT(t)||n-t.stateAt>9)&&dD(e,t);break;case`peek`:n-t.lastSeen>7&&n-t.stateAt>3?CD(e,t):TD(e,t);break;case`flank`:(!cT(t)||n-t.stateAt>14||t.visible&&t.pose.position.distanceTo(t.lastKnown)<12)&&dD(e,t);break;case`search`:n-t.stateAt>18?wD(e,t):cT(t)||(t.waitUntil===0?t.waitUntil=n+gw(e,1.2,2.2):n>=t.waitUntil&&(t.waitUntil=0,++t.searched>3?wD(e,t):sT(e,t,bE.set(t.goal.x+gw(e,-6,6),t.goal.y,t.goal.z+gw(e,-6,6)),2)));break;case`return`:t.noise>0||t.meter>.3?(uT(t),tD(e,t,`suspicious`)):cT(t)||tD(e,t,`patrol`)}t.noise=0,eO(e,t)}function eO(e,t){let n=t.pose.position,r=e.clock,i=t.state===`peek`||t.state===`suspicious`||t.visible&&t.meter>=1,a=t.moving&&t.speed>=eD&&t.state!==`peek`;if(t.moving&&(a||!i)&&t.path.n){let e=t.path.i*3;bE.set(t.path.pts[e],n.y,t.path.pts[e+2]),bE.distanceToSquared(n)>.04&&(t.wantYaw=nD(t,bE))}else t.known?t.wantYaw=nD(t,t.lastKnown):t.state===`search`&&(t.wantYaw+=Math.sin(r*2+t.slot)*.2);t.state===`search`&&!t.moving&&(t.wantYaw+=Math.sin(r*1.7+t.slot)*.25),t.wantCrouch=t.state===`peek`&&!t.exposed&&t.burst===0&&!t.moving&&t.crouchCover?1:0,t.wantAim=t.state===`patrol`||t.state===`return`||a?0:t.state===`peek`?t.exposed||t.burst>0?1:.2:.6;let o=t.visible&&t.meter>=1?e.ctx.player.position:t.lastKnown;t.wantPitch=t.known?U.clamp(Math.atan2(o.y+1.2-t.points.chest.y,Math.max(.5,Math.hypot(o.x-n.x,o.z-n.z))),-1.2,wE):0}var tO=3e3,nO=class{hooks;used=0;seq=0;agent=null;current=0;stage=`begin`;scan=Ew();path=mw();startX=0;startY=0;startZ=0;constructor(e){this.hooks=e}get orders(){return this.seq}get inFlight(){return this.agent}ask(e,t,n){let r=e.want;if(r.kind===t&&r.goal.distanceToSquared(n)<.25)return;let i=r.kind!==null;r.seq=++this.seq,i||(r.since=r.seq),r.kind=t,r.goal.copy(n)}step(e,t=tO){let n=t;for(;;){let t=this.agent;if(t&&(!t.alive||t.want.kind===null||t.want.seq!==this.current)&&(t=this.agent=null),!t){if(!(t=this.next(e)))break;this.agent=t,this.current=t.want.seq,this.stage=`scan`;let n=t.want.kind;n===`flank`||(n===`go`||n===`cover`)&&Tw(e,t.want.goal)?this.stage=`begin`:eT(this.scan,t.pose.position,t.want.goal)}let r=n,i=this.stage;if(n=this.advance(e,t,n),this.agent&&n===r&&this.stage===i)break}this.used=t-n}next(e){let t=null;for(let n=0;n<e.agents.length;n++){let r=e.agents[n];r.alive&&r.want.kind!==null&&(!t||r.want.since<t.want.since)&&(t=r)}return t}advance(e,t,n){let r=e.nav,i=t.want.kind;if(this.stage===`scan`){if(n=iT(e,t,this.scan,n),!nT(e,this.scan)||n<12)return n;let r=this.scan.spot,a=this.scan.score>-1/0;return(i===`hold`||i===`angle`)&&(n-=12,!a||!this.hooks.worthIt(e,t,r))?this.finish(e,t,!1,n):(a&&t.want.goal.copy(r),this.stage=`begin`,n)}if(this.stage===`begin`){if(n<40)return n;n-=40;let a=t.pose.position;return this.startX=a.x,this.startY=a.y,this.startZ=a.z,r.begin(a,t.want.goal,i===`flank`?this.hooks.flankCost(e,t):void 0)?(this.stage=`search`,n):this.finish(e,t,!1,n)}return this.stage===`search`?(n=r.search(n),r.result===`failed`?this.finish(e,t,!1,n):(r.result===`found`&&(this.stage=`smooth`,this.path.n=0),n)):(n=r.smooth(this.path,n),r.smoothed?this.finish(e,t,this.path.n>0,n):n)}finish(e,t,n,r){let i=t.want.kind;return this.agent=null,n?(t.goal.copy(t.want.goal),this.hand(e,t)):(i===`go`||i===`cover`)&&(t.moving=!1,t.path.n=0),t.want.kind=null,this.hooks.arrived(e,t,i,n),r}hand(e,t){let n=this.path.pts,r=t.path.pts,i=t.pose.position,a=+!e.nav.walkable(i.x,i.y,i.z,n[0],n[1],n[2],0),o=Math.min(this.path.n,r.length/3-a);a&&(r[0]=this.startX,r[1]=this.startY,r[2]=this.startZ);for(let e=0;e<o*3;e++)r[e+a*3]=n[e];t.path.n=o+a,oT(e,t)}},rO={minDistance:15,quiet:12,settle:1,repeat:30};function iO(e,t,n){let r=new G,i=new G,a=null,o=null,s=0,c=-1,l=0,u=0,d=new Map;function f(t){let n=e.level,r=e.player.grounded===!1?0:9,i=n.playerSpawn.area,a=1/0;for(let e of[n.coverPoints,n.enemySpawns,n.checkpoints,n.pickupPoints])for(let n of e){let e=(n.position.x-t.x)**2+(n.position.z-t.z)**2+(n.position.y-t.y)**2*r;e<a&&(a=e,i=n.area)}return i}function p(t){let n=e.player;r.copy(n.position).y+=1.65;let a=!1,o=!1;for(let s of[.4,1.1,1.7])i.copy(t).y+=s,e.collision.lineOfSight(r,i)&&(a=!0,o||=xT(n.eye,n.yaw,n.pitch,e.camera.fov,e.camera.aspect,i,1.1));return{los:a,seen:o}}function m(r){let i=e.level,a=e.player.position,o=i.enemySpawns.filter(e=>e.area===r);if(!o.length)return!1;let s=3+Math.floor(n()*2),c=vT.maxActive-t.aliveCount;if(c<s&&(c+=t.retireFar(24,s-c)),c<=0)return!1;let l=o.reduce((e,t)=>e.add(t.position),new G).divideScalar(o.length),u=i.patrolRoutes.filter(e=>e.area===r),d=[],f=(e,t)=>{if(e.position.distanceTo(a)<rO.minDistance)return;let r=p(e.position);r.seen||d.push({at:e,rank:t+ +!!r.los+n()*.5})};for(let e of o)f(e,0);for(let e of u)for(let t of e.points)f({position:t,yaw:0,area:r},2);for(let e of i.enemySpawns)e.area!==r&&e.position.distanceTo(l)<24&&f(e,4);d.sort((e,t)=>e.rank-t.rank);let m=[];for(let{at:e}of d){if(m.length>=Math.min(s,c))break;if(!m.some(t=>t.distanceTo(e.position)<2.5)){if(t.spawn(e,{route:u.length?u[m.length%u.length]:void 0})<0)break;m.push(e.position)}}return m.length>0}return{areaOf:f,reset(){a=o=null,s=u=0,c=-1,l=0,d.clear()},step(n){if(l+=n,t.aliveCount>0?c=-1:c<0&&(c=l),l<u)return;u=l+.5;let r=f(e.player.position);if(r!==o&&(o=r,s=l),l-s<rO.settle)return;let i=r!==a&&!(t.aliveCount>0&&l-(d.get(r)??-999)<rO.repeat),p=a!==null&&c>=0&&l-c>=rO.quiet;(i||p)&&m(r)&&(a=r,d.set(r,l),c=-1)}}}var aO=6,oO=1.2,sO=4;function cO(e,t=Math.random){let n=null,r=Array.from({length:vT.maxActive},(e,t)=>_w(t)),i={ctx:e,agents:r,shooters:new yT(vT.maxShooters),flankers:new yT(1),clock:0,highHitAt:0,random:t,search:new nO({flankCost:_D,worthIt:yD,arrived:bD}),get nav(){return n??=new hw(e.level)}},a=new gx(vT.maxActive);e.scene?.add(a.group);let o=r.map(e=>e.view),s=1,c=0,l=new G,u=new G,d=new G,f={id:0,headshot:!1,killed:!1,point:new G};function p(){a.begin();for(let t of r)t.active&&a.pose(t.pose,t.points,e.camera?t.pose.position.distanceTo(e.camera.position):0);a.end()}let m=!1;function h(t,n){if(c>=vT.maxActive)return-1;let a=i.nav;if(!a.ready)return m=!0,-1;let o=a.nearest(t.position);if(o<0)return-1;let l=r.find(e=>!e.active);if(!(l??=r.filter(e=>!e.alive).sort((e,t)=>e.deadAt-t.deadAt)[0]))return-1;let u=l.pose;if(u.position.set(a.nodeX(o),a.nodeY(o),a.nodeZ(o)),u.yaw=l.wantYaw=t.yaw,u.crouch=u.aim=u.run=u.flinch=u.stagger=u.recoil=u.aimPitch=l.wantPitch=0,u.dead=-1,u.fade=1,l.id=s++,l.view.id=l.id,l.active=l.alive=l.view.alive=!0,l.health=vT.health,uT(l),_T(l),l.route=n?.route??null,l.routeIndex=0,l.waitUntil=l.stateAt=l.phaseUntil=0,l.state=`patrol`,l.stateAt=i.clock,l.thinkAt=i.clock+l.slot*CE/vT.maxActive,l.known=l.visible=l.exposed=l.spent=l.blocked=l.fled=l.missing=!1,l.lastSeen=l.sightedAt=l.warnedAt=l.gaveUpAt=-99,l.angleAt=-99,l.meter=l.noise=l.burst=l.bursts=l.blanks=l.searched=l.staggerUntil=l.reactAt=0,l.alertAt=l.cover=-1,l.lastKnown.copy(u.position),l.alertPos.copy(u.position),l.goal.copy(u.position),l.firstBurst=!0,l.route){let e=1/0;l.route.points.forEach((t,n)=>{let r=t.distanceToSquared(u.position);r<e&&(e=r,l.routeIndex=n)}),sT(i,l,l.route.points[l.routeIndex],1.5)}return n?.alerted&&(l.alertAt=i.clock+gw(i,.2,.8),l.alertPos.copy(e.player.position)),c++,p(),l.id}function g(e){gE(i,e),i.flankers.release(e.id),uT(e),e.cover=-1}function _(e){e.alive&&c--,g(e),e.active=e.alive=e.view.alive=!1}function v(e,t){g(e),e.alive=e.view.alive=!1,c--,e.deadAt=i.clock,e.pose.dead=0,d.set(t.x,0,t.z),d.lengthSq()<1e-6&&d.set(Math.sin(e.pose.yaw),0,Math.cos(e.pose.yaw)),d.normalize();let n=e.pose.position;for(let e of[0,.7,-.7,1.4,-1.4]){let t=Math.cos(e),r=Math.sin(e),a=d.x*t-d.z*r,o=d.x*r+d.z*t;if(i.nav.walkable(n.x,n.y,n.z,n.x+a*1.3,n.y,n.z+o*1.3,0)){d.set(a,0,o);break}}e.pose.fall.copy(d),e.velocity.set(0,0,0),oE(i,e,12)}let y={targets:o,world:i,redraw:p,get aliveCount(){return c},get navReady(){return n?.ready??!1},spawn:h,clear(){for(let e of r)_(e);i.shooters.clear(),i.flankers.clear(),p()},raycast(e,t,n,i){let a=n,o=null,s=!1;for(let n of r){if(!n.alive)continue;let r=n.points,i=ST(e,t,r.head,.17);l.copy(n.pose.position).y+=.12;let c=Math.min(CT(e,t,r.hips,r.neck,.23),CT(e,t,r.knees,r.hips,.2),CT(e,t,l,r.knees,.16)),u=i<=c+.2,d=u?i:c;d<a&&(a=d,o=n,s=u)}return o?(i.id=o.id,i.distance=a,i.headshot=s,i.point.copy(t).multiplyScalar(a).add(e),u.copy(s?o.points.head:o.points.chest),s||(u.y=i.point.y),i.normal.subVectors(i.point,u).normalize(),!0):!1},damage(t,n,a,o,s){let c=r.find(e=>e.alive&&e.id===t);if(!c||!(n>0))return;c.health-=n;let l=c.health<=0;if(f.id=t,f.headshot=a,f.killed=l,f.point.copy(o),l)v(c,s);else{let e=a||n>=40;c.pose.flinch=1,c.staggerUntil=Math.max(c.staggerUntil,i.clock+(e?.7:.12)),c.nextShot=Math.max(c.nextShot,i.clock+.35),e&&gE(i,c),c.visible||(d.set(s.x,0,s.z).normalize(),c.lastKnown.copy(c.pose.position).addScaledVector(d,-12),c.known=!0,c.noise=2),c.meter=1,c.health<50&&!c.fled&&(c.fled=!0,sD(i,c,`reposition`))}e.events.emit(`enemy:hit`,f)},debug:()=>r.filter(e=>e.active).map(e=>({id:e.id,state:e.state,x:e.pose.position.x,y:e.pose.position.y,z:e.pose.position.z,alive:e.alive,health:e.health,moving:e.moving,speed:Math.hypot(e.velocity.x,e.velocity.z),crouch:e.pose.crouch,visible:e.visible,shooting:i.shooters.has(e.id)}))},b=iO(e,{get aliveCount(){return c},spawn:h,retireFar(t,n){let a=0;for(let o of r){if(a>=n)break;!o.alive||o.state!==`patrol`&&o.state!==`return`||o.pose.position.distanceTo(e.player.position)<t||pE(i,o.points.chest)||(_(o),a++)}return a}},t),x=()=>e.params.room!==`test`&&!e.params.shot,S=[e.events.on(`weapon:fire`,e=>{if(e.byPlayer)for(let t of r)aE(i,t,e.origin,vT.gunshotHearing,!0)}),e.events.on(`player:footstep`,t=>{if(t.sprinting)for(let t of r)aE(i,t,e.player.position,vT.sprintHearing,!1)}),e.events.on(`player:respawn`,()=>b.reset()),e.events.on(`state`,({phase:e})=>{if(e!==`playing`){for(let e of r)gE(i,e);e===`menu`&&(y.clear(),b.reset())}})];return{api:y,system:{name:`enemies`,fixedUpdate(t){if(e.state.phase!==`playing`||!i.nav.ready)return;i.clock+=t;let n=!1;for(let e of r)e.active&&(n=!0,e.alive?(i.clock>=e.thinkAt&&(e.thinkAt=i.clock+CE,ED(i,e)),pT(i,e,t),_E(i,e)):(e.pose.dead=i.clock-e.deadAt,e.pose.fade=1-U.clamp((e.pose.dead-aO)/oO,0,1),e.pose.dead>7.2&&(e.active=!1)));i.search.step(i),x()&&b.step(t),n&&p()},update(){(function(){let t=e.level.root.getObjectByName(`standins`),n=e.params.shot!==null||e.state.phase===`menu`||e.state.phase===`loading`;t&&t.visible!==n&&(t.visible=n,l8=!0)})(),(x()||m)&&!i.nav.ready&&i.nav.build(sO)},dispose(){S.forEach(e=>e()),e.scene?.remove(a.group),a.dispose()}},world:i,director:b}}function lO(e){let t=[],n=[],r=[],i=[],a=.62;e.forEach((e,o)=>{let s=Math.cos(e.ry),c=Math.sin(e.ry);for(let[i,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=i*(e.hx+a),u=o*(e.hz+a);t.push(e.x+l*s+u*c,e.y+.012,e.z-l*c+u*s),n.push(l,u),r.push(e.hx,e.hz)}i.push(o*4,o*4+2,o*4+1,o*4,o*4+3,o*4+2)});let o=new wo;o.setAttribute(`position`,new J(t,3)),o.setAttribute(`aLocal`,new J(n,2)),o.setAttribute(`aHalf`,new J(r,2)),o.setIndex(i);let s=new bc(o,new cm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{...Cb},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`attribute vec2 aLocal, aHalf; varying vec2 vL, vH; varying float vA;
${wb}
void main() { vL = aLocal; vH = aHalf; vA = 0.72 * (1.0 - atmoAmount(cameraPosition, position)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec2 vL, vH; varying float vA;
      void main() {
        vec2 d = max(abs(vL) - vH, 0.0);
        float a = clamp(1.0 - length(d) / ${a.toFixed(2)}, 0.0, 1.0);
        gl_FragColor = vec4(0.020, 0.024, 0.030, a * a * a * vA);
      }`}));return s.name=`contact`,s.renderOrder=1,s.matrixAutoUpdate=!1,s}var uO=`vec3 swayBy(vec4 s, float t) { return s.xyz * (sin(t * 1.15 + s.w) + 0.35 * sin(t * 2.7 + s.w * 1.7)); }`;function dO(e,t){let n=(n,r)=>{let i=(n%t+t)%t*374761393+(r%t+t)%t*668265263+e*69069;return(((i=Math.imul(i^i>>>13,0x4bf19f61))^i>>>16)>>>0)/0xffffffff};return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n(r,i),c=n(r+1,i),l=n(r,i+1),u=n(r+1,i+1);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}}function fO(e,t,n){let r=new Float32Array(e*e),a=[dO(91,4),dO(92,8),dO(93,16),dO(94,32)];for(let n=0;n<e;n++)for(let i=0;i<e;i++)r[n*e+i]=t(i/e,n/e);let o=new Uint8Array(e*e*4),s=(t,n)=>r[(n+e)%e*e+(t+e)%e],c=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=(t*e+r)*4,l=r/e,u=t/e;o[i]=c(.5+(s(r+1,t)-s(r-1,t))*n),o[i+1]=c(.5+(s(r,t+1)-s(r,t-1))*n),o[i+2]=c(s(r,t)),o[i+3]=c(a[0](l*4,u*4)*.5+a[1](l*8,u*8)*.27+a[2](l*16,u*16)*.15+a[3](l*32,u*32)*.08)}let l=new sl(o,e,e,O);return l.wrapS=l.wrapT=i,l.magFilter=u,l.minFilter=f,l.generateMipmaps=!0,l.anisotropy=1,l.needsUpdate=!0,l}var pO=e=>1-Math.abs(2*e-1),mO=null,hO=null;function gO(){if(mO)return mO;let e=dO(7,3),t=dO(1,7),n=dO(2,17),r=dO(3,41),i=dO(4,64);return mO=fO(256,(a,o)=>{let s=a+(e(a*3,o*3)-.5)*.22;return pO(t(s*7,o*7*0+o*7))**2*.46+pO(n(s*17,o*17))*.27+pO(r(s*41,o*41))*.17+i(a*64,o*64)*.1},3.2)}function _O(){if(hO)return hO;let e=dO(17,4),t=dO(11,6),n=dO(12,13),r=dO(13,29);return hO=fO(256,(i,a)=>{let o=(e(i*4,a*4)-.5)*.16;return pO(t((i+o)*6,(a+o)*6))*.55+pO(n((i-o)*13,(a+o)*13))*.3+pO(r(i*29,a*29))*.15},2.6)}var vO=`
  vec3 px = dFdx(vViewPosition), py = dFdy(vViewPosition);
  vec2 ux = dFdx(vMetres), uy = dFdy(vMetres);
  vec3 pu = cross(py, normal), pv = cross(normal, px);
  vec3 T = pu * ux.x + pv * uy.x, B = pu * ux.y + pv * uy.y;
  float inv = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-12);
  T *= inv; B *= inv;`;function yO(e,t,n=!1){let r=e!==`stone`,i=e!==`cliff`,a=n8(n,!0,{specular:1842204,shininess:24}),o={value:t??r8(128,128,230,110)};return a.onBeforeCompile=t=>{e8(t),t.uniforms.uRock=o,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vMetres;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMetres = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vMetres; uniform sampler2D uRock; float rockWet;`).replace(`#include <normal_fragment_maps>`,`
        {
          vec4 r1, r2; vec3 push;
          // The wall behind the dock is a backdrop: broader, softer, in shade.
          float calm = ${e===`cliff`?`smoothstep(-36.0, -14.0, vFogWorld.z) * step(30.0, vFogWorld.x)`:`0.0`};
          ${i?`
          vec3 gN = inverseTransformDirection(normal, viewMatrix), aN = pow(abs(gN), vec3(5.0));
          aN /= aN.x + aN.y + aN.z;
          vec3 wp = vFogWorld * ${r?`0.115`:`0.23`};
          ${n?`
          // One projection, the side this patch faces most.
          bool isY = aN.y > max(aN.x, aN.z), isX = aN.x > aN.z;
          vec2 q = isY ? wp.xz : isX ? wp.zy : wp.xy;
          r1 = texture2D(uRock, q + (isY ? 0.31 : isX ? 0.0 : 0.63)); r2 = texture2D(uRock, q * 3.7);
          vec2 b2 = (r1.xy - 0.5) + (r2.xy - 0.5) * 0.7;
          vec3 bend = isY ? vec3(b2.x, 0.0, -b2.y) : isX ? vec3(0.0, b2.y, b2.x) : vec3(b2, 0.0);
          `:`
          vec4 sx = texture2D(uRock, wp.zy), sy = texture2D(uRock, wp.xz + 0.31), sz = texture2D(uRock, wp.xy + 0.63);
          r1 = sx * aN.x + sy * aN.y + sz * aN.z;
          r2 = texture2D(uRock, (aN.y > 0.5 ? wp.xz : aN.x > aN.z ? wp.zy : wp.xy) * 3.7);
          vec3 bend = vec3(0.0, sx.y - 0.5, sx.x - 0.5) * aN.x + vec3(sy.x - 0.5, 0.0, 0.5 - sy.y) * aN.y + vec3(sz.xy - 0.5, 0.0) * aN.z;
          bend += (aN.y > 0.5 ? vec3(r2.x - 0.5, 0.0, 0.5 - r2.y) : aN.x > aN.z ? vec3(0.0, r2.y - 0.5, r2.x - 0.5) : vec3(r2.xy - 0.5, 0.0)) * 0.7;
          `}
          push = (viewMatrix * vec4(bend * ${r?`2.2`:`2.7`}, 0.0)).xyz;
          `:`
          ${vO}
          r1 = texture2D(uRock, vMetres * vec2(0.052, 0.046));
          r2 = texture2D(uRock, vMetres * vec2(0.21, 0.19) + 0.37);
          vec2 sl = (r1.xy - 0.5) * 2.3 + (r2.xy - 0.5) * 1.3;
          push = T * sl.x + B * sl.y;
          `}
          normal = normalize(normal + push * (1.0 - 0.5 * calm));
          float up = inverseTransformDirection(normal, viewMatrix).y;
          float tone = (0.35 + ${r?`2.1`:`1.9`} * r1.a) * (0.45 + 1.55 * r2.a) * (0.16 + 0.84 * r1.b * r1.b * r2.b);
          tone = mix(tone, 0.78, 0.45 * calm);
          diffuseColor.rgb *= tone;
          // Moss and pale lichen settle where rain does, above the splash.
          float high = smoothstep(2.5, 8.0, vFogWorld.y);
          float moss = smoothstep(0.30, 0.75, up + (r1.a - 0.4) * 0.7) * ${r?`high`:`0.12 * smoothstep(1.6, 3.0, vFogWorld.y)`};
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.150, 0.170, 0.080) * (0.5 + tone * 0.7), moss * 0.75);
          // Wet and darker at the waterline.
          rockWet = smoothstep(2.4, 0.5, vFogWorld.y + (r1.a - 0.4) * 2.0);
          diffuseColor.rgb *= 1.0 - 0.45 * rockWet;
        }`),(!n||i)&&(t.fragmentShader=t8(t.fragmentShader,`0.05 + 0.55 * rockWet`,`0.10`,i?`0.55`:`0.0`))},a.customProgramCacheKey=()=>`rock-`+e,a}function bO(e,t,n=!1){let r=e===`wood`,i=e===`sway`,a=n8(n,i,{specular:r?1315860:2894892,shininess:r?18:34}),o={value:t??r8(128,128,235,110)};a.onBeforeCompile=e=>{e8(e),e.uniforms.uSurf=o,e.uniforms.uNoise={value:gO()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aFace; varying vec2 vMetres; varying vec2 vHalf;`+(i?`
attribute vec4 aSway; uniform float uTime;
${uO}`:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMetres = aFace.xy; vHalf = aFace.zw;`+(i?`
transformed += swayBy( aSway, uTime );`:``)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vMetres; varying vec2 vHalf; uniform sampler2D uSurf, uNoise; float solidWet, solidDamp; vec3 solidUp;`).replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>
#ifdef USE_FOG
${Tb}
#endif`).replace(`#include <normal_fragment_maps>`,`
        {
          ${vO}
          ${n&&!i?`atmoAir = atmoHazeG(normalize(vFogWorld - cameraPosition), 1.0); // haze toward this pixel: mirrored in wet boards and mixed in as fog`:``}
          vec3 flatN = inverseTransformDirection(normal, viewMatrix);
          vec2 shift = fract(vHalf * vec2(7.31, 3.17));
          vec4 tx = texture2D(uSurf, vMetres * ${r?`0.46`:`0.36`} + shift);
          vec2 sl = (tx.xy - 0.5) * ${r?`1.5`:`0.8`};
          // Edges: rounded over about 2 cm, rubbed pale. Never thinner than a pixel.
          vec2 fw = max(fwidth(vMetres), vec2(1e-4));
          vec2 gap = vHalf - abs(vMetres);
          vec2 roundW = max(vec2(${r?`0.018`:`0.022`}), fw * 1.2);
          vec2 e = smoothstep(roundW, vec2(0.0), gap) * smoothstep(vec2(0.0), roundW * 1.5, vHalf);
          sl += e * sign(vMetres) * 0.9;
          float edge = max(e.x, e.y);
          float rub = smoothstep(0.10, 0.0, min(gap.x, gap.y)) * smoothstep(0.30, 0.55, tx.a);
          vec3 base = diffuseColor.rgb;
          ${r?`
          diffuseColor.rgb *= (0.25 + 5.2 * tx.a) * (0.3 + 0.7 * tx.b);
          diffuseColor.rgb = mix(diffuseColor.rgb, base * 2.0, 0.35 * edge + 0.2 * rub);
          `:`
          // Plate seams on anything big enough to be made of plates.
          vec2 cell = abs(fract(vMetres / vec2(2.4, 1.3) + 0.5) - 0.5) * vec2(2.4, 1.3);
          vec2 seam = smoothstep(max(vec2(0.012), fw), vec2(0.0), cell) * step(vec2(1.3, 0.9), vHalf) * step(vHalf, vec2(90.0)) * min(vec2(1.0), 0.02 / fw);
          float line = max(seam.x, seam.y);
          diffuseColor.rgb *= 0.91 + 0.20 * tx.a;
          diffuseColor.rgb *= 1.0 - 0.45 * line;
          // Rust blooms where the paint has flaked, mostly near edges and seams.
          float flake = smoothstep(0.22, 0.07, tx.a) * smoothstep(0.08, 0.35, min(vHalf.x, vHalf.y)) * (0.16 + 0.55 * smoothstep(0.22, 0.0, min(gap.x, gap.y)) + 0.3 * line);
          // Cloth and netting carry a code in place of their half size.
          float cloth = step(vHalf.x, 98.5) * step(96.5, vHalf.x);
          if (cloth > 0.5) {
            flake = 0.0;
            vec2 q = abs(fract(mat2(0.707, 0.707, -0.707, 0.707) * vMetres * 9.0) - 0.5);
            float knot = smoothstep(0.30, 0.44, max(q.x, q.y));
            diffuseColor.rgb = vHalf.x < 97.5 ? base * mix(0.30, 1.45, mix(knot, 0.4, clamp(fw.x * 9.0, 0.0, 1.0))) : base * (0.75 + 0.5 * tx.a);
            sl *= 0.4;
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.170, 0.085, 0.050), flake);
          diffuseColor.rgb = mix(diffuseColor.rgb, base * 1.35 + 0.05, 0.45 * edge);
          sl *= 1.0;
          `}
          solidUp = flatN;
          // Decks after rain: damp dark boards, puddles drawn out along the planks. Only on broad level faces.
          solidWet = smoothstep(0.9, 0.98, flatN.y); solidDamp = 0.0;
          float broad = smoothstep(1.2, 3.0, max(vHalf.x, vHalf.y)) * solidWet;
          if (broad > 0.01) {
            vec2 dp = vFogWorld.xz;
            float w1 = texture2D(uNoise, vec2(dp.x * 0.105, dp.y * 0.026)).a, w2 = w1;
            ${n?`w2 = mix(w1, tx.a, 0.35);`:`w2 = texture2D(uNoise, vec2(dp.x * 0.47 + 0.3, dp.y * 0.061)).a;`}
            float w = w1 * 0.62 + w2 * 0.38 + (0.5 - tx.b) * 0.10;
            solidDamp = broad * smoothstep(0.38, 0.54, w);
            solidWet = broad * (0.16 + 0.24 * solidDamp + 0.60 * smoothstep(0.535, 0.60, w));
            diffuseColor.rgb *= 1.0 - 0.50 * solidDamp;
            sl *= 1.0 - 0.6 * solidDamp;
          } else solidWet *= 0.10;
          normal = normalize(normal + T * sl.x + B * sl.y);
        }`),e.fragmentShader=t8(e.fragmentShader,r?`0.10`:`0.16`,r?`0.14`:`0.22`,`0.75`).replace(`#include <opaque_fragment>`,`
      #ifdef USE_FOG
      if (solidWet > 0.01) {
        vec3 wv = normalize(vFogWorld - cameraPosition);
        float pud = smoothstep(0.45, 0.95, solidWet);
        vec3 rn = normalize(mix(solidUp, inverseTransformDirection(normal, viewMatrix), mix(0.30, 0.05, pud)));
        vec3 rr = reflect(wv, rn); rr.y = abs(rr.y) + 0.02;
        float fr = 0.04 + mix(0.62, 0.88, pud) * pow(1.0 - max(dot(-wv, rn), 0.0), 3.4);
        rr = normalize(rr);
        outgoingLight = mix(outgoingLight, ${n&&!i?`atmoMirrorL(vFogWorld, rr, mix(3.5, 1.5, pud), atmoAir)`:`atmoMirror(vFogWorld, rr, mix(3.5, 1.5, pud))`} * 0.95, fr * solidWet);
        outgoingLight += atmoStreak(rr) * solidWet * (0.10 + fr) * 0.9;
      }
      #endif
      #include <opaque_fragment>`)};let s=a.onBeforeCompile;return a.onBeforeCompile=(e,t)=>{s(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`if (vColor.r > 1.3) { vec2 pane = vMetres / max(vHalf, vec2(0.05)); outgoingLight = vColor.r > 3.0 ? vColor.rgb : vColor.rgb * mix(vec3(0.30, 0.22, 0.16), vec3(1.0), smoothstep(1.5, 0.1, length(pane - vec2(0.15, 0.35)))); }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`solid-`+e,a}function xO(e,t,n=!1){let r=n8(n,!0,{specular:789516,shininess:20}),i=r8(128,128,235,150),a={uSand:{value:e??i},uPebble:{value:t??i},uNoise:{value:gO()},uWaves:{value:_O()}};return r.onBeforeCompile=e=>{e8(e),Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aGround; varying vec3 vG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vG = aGround;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vG; uniform sampler2D uSand, uPebble, uNoise, uWaves; uniform float uTime; float gWet, gMirror, gFoam;`).replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>
#ifdef USE_FOG
${Tb}
#endif`).replace(`#include <normal_fragment_maps>`,`
      {
        vec2 p = vFogWorld.xz;
        vec4 s1 = texture2D(uSand, mat2(0.94, 0.34, -0.34, 0.94) * p * 0.21);
        ${n?`vec4 nn = texture2D(uNoise, p * 0.05); float n1 = nn.a, n2 = 0.5 + (nn.b - 0.35) * 0.55;`:`float n1 = texture2D(uNoise, p * 0.041).a, n2 = texture2D(uNoise, p * 0.17 + 0.4).a;`}
        float peb = smoothstep(0.42, 0.60, vG.y + (n2 - 0.5) * 1.1);
        ${n?`// Pebbles and moving water are read only where there are any.
        vec4 k = vec4(0.5);
        if (peb > 0.01) k = texture2D(uPebble, p * 0.40);`:`vec4 k = texture2D(uPebble, p * 0.40);`}
        vec2 sl = mix((s1.xy - 0.5) * 1.5, (k.xy - 0.5) * 1.9, peb);
        // Wet by height, with a wandering edge. The swash breathes.
        float h = vFogWorld.y + (n1 - 0.5) * 0.55, swash = 0.13 + 0.10 * sin(uTime * 0.55 + n1 * 9.0);
        gWet = smoothstep(1.05, 0.30, h);
        float film = smoothstep(0.05, -0.03, vFogWorld.y - swash) * step(0.001, 1.0 - vG.z);
        float rim = vG.x + (n2 - 0.5) * 0.34 + (n1 - 0.5) * 0.16;
        float pool = smoothstep(0.50, 0.555, rim);
        gWet = max(gWet, smoothstep(0.22, 0.52, rim));
        vec3 grit = vColor.rgb * (0.42 + 0.95 * s1.a) * (0.80 + 0.40 * n2);
        vec3 stones = vec3(0.36, 0.35, 0.34) * (0.18 + 1.75 * k.a * k.a) * (0.35 + 0.65 * k.b);
        diffuseColor.rgb = mix(grit, stones, peb);
        diffuseColor.rgb *= 1.0 - 0.52 * gWet;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.50, 0.72, 0.72) + vec3(0.0, 0.012, 0.014), pool);
        sl *= (1.0 - 0.5 * gWet) * (1.0 - max(pool, film));
        // Breeze on the pools.
        float still = max(pool, film); vec4 wv0 = vec4(0.5);
        ${n?`if (max(still, smoothstep(0.08, 0.05, abs(vFogWorld.y - swash))) > 0.0) wv0 = texture2D(uWaves, p * 0.29 + uTime * vec2(0.021, 0.013));`:`wv0 = texture2D(uWaves, p * 0.31 + uTime * vec2(0.021, 0.013));`}
        vec2 w = wv0.xy - 0.5;
        sl += w * (0.05 + 0.5 * vG.z) * max(pool, film);
        vec3 gN = inverseTransformDirection(normal, viewMatrix);
        gN = normalize(mix(gN, vec3(0.0, 1.0, 0.0), max(pool, film * 0.8)));
        normal = normalize((viewMatrix * vec4(normalize(gN + vec3(sl.x, 0.0, -sl.y)), 0.0)).xyz);
        gMirror = max(max(pool, film * 0.9), 0.32 * gWet * (1.0 - 0.6 * peb));
        // Lace where the sheet of water ends, round the pools' edge, and all over a churned one.
        float lace = ${n?`wv0.z`:`texture2D(uWaves, p * 0.27 + vec2(uTime * 0.012, 0.0)).z`};
        float edge = abs(vFogWorld.y - swash);
        gFoam = smoothstep(0.055, 0.0, edge) * smoothstep(0.35, 0.62, lace) + film * 0.35 * smoothstep(0.55, 0.8, lace);
        gFoam += vG.z * pool * smoothstep(0.25, 0.7, lace + vG.z * 0.35);
        gFoam = clamp(gFoam, 0.0, 0.85);
      }`),e.fragmentShader=(n?e.fragmentShader:t8(e.fragmentShader,`0.03 + 0.25 * gWet`,`0.06`)).replace(`#include <opaque_fragment>`,`
      #ifdef USE_FOG
      ${n?`if (gMirror + gFoam > 0.04)`:``} {
        vec3 wv = normalize(vFogWorld - cameraPosition), rn = inverseTransformDirection(normal, viewMatrix), rr = reflect(wv, rn);
        rr = normalize(vec3(rr.x, abs(rr.y) + 0.01, rr.z));
        float fr = 0.05 + 0.90 * pow(1.0 - max(dot(-wv, rn), 0.0), 3.2);
        vec3 sky = atmoMirror(vFogWorld, rr, mix(3.5, 1.0, smoothstep(0.4, 0.9, gMirror)));
        outgoingLight = mix(outgoingLight, sky, gMirror * fr) + atmoStreak(rr) * gMirror * fr * 0.5;
        outgoingLight = mix(outgoingLight, uHazeCol * 0.85 + uGlowCol * 0.25 * atmoSun(vFogWorld), gFoam);
      }
      #endif
      #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`ground`,r}var SO=[0,0,0,0];function CO(e){let t=new bg,n=new wp(1,1);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`));let r=(n,r,i)=>t.setAttribute(n,new dl(new Float32Array(e.flatMap(i)),r));r(`aAt`,4,e=>[e.x,e.y,e.z,e.size]),r(`aSway`,4,e=>e.sway??SO),r(`aCol`,4,e=>[...e.color,e.pool?2:e.pulse??0]),t.instanceCount=e.length;let i=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,blending:2,side:2,uniforms:{...Cb},vertexShader:`
      attribute vec4 aAt, aSway, aCol; uniform float uTime, uTier; varying vec2 vP; varying vec3 vC;
      ${uO}
      void main() {
        vP = position.xy * 2.0; vC = aCol.rgb;
        vec3 c = aAt.xyz + swayBy(aSway, uTime);
        if (aCol.a > 1.5) { // floor pool
          gl_Position = uTier > 0.5 ? vec4(2.0) : projectionMatrix * viewMatrix * vec4(c + vec3(position.x, 0.0, position.y) * aAt.w, 1.0);
          return;
        }
        float beat = 0.5 + 0.5 * sin(uTime * 2.6 + aAt.x);
        vC *= mix(1.0, 0.25 + 1.3 * beat * beat, aCol.a);
        vec4 v = viewMatrix * vec4(c, 1.0);
        v.xyz *= 1.0 - min(aAt.w * 0.35 / max(-v.z, 0.1), 0.5); // a little toward the eye, so the lamp itself does not cut it
        v.xy += position.xy * aAt.w;
        vC *= smoothstep(0.4, 2.5, -v.z);
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`varying vec2 vP; varying vec3 vC; void main() { float r = 1.0 - min(length(vP), 1.0); gl_FragColor = vec4(vC * (r * r * r * 0.55 + r * r * r * r * r * r * r * r * 1.6), 1.0); }`}));return i.name=`halos`,i.renderOrder=12,i.frustumCulled=!1,i}function wO(e){let t=new bg,n=new wp(1,1);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`));let r=[],i=[],a=[];for(let t of e)for(let e=0;e<t.n;e++)r.push(...t.at,e/t.n+e%3*.07),i.push(...t.go,t.life),a.push(t.from,t.to,t.a,t.white);t.setAttribute(`aAt`,new dl(new Float32Array(r),4)),t.setAttribute(`aGo`,new dl(new Float32Array(i),4)),t.setAttribute(`aShape`,new dl(new Float32Array(a),4)),t.instanceCount=r.length/4;let o=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{...Cb,uNoise:{value:gO()}},vertexShader:`
      attribute vec4 aAt, aGo, aShape; uniform float uTime; varying vec2 vP; varying vec3 vK, vC, vL; varying vec4 vH;
      ${wb}
      void main() {
        float k = fract(uTime / aGo.w + aAt.w), s = fract(aAt.w * 7.31), e = 1.0 - (1.0 - k) * (1.0 - k);
        vec3 c = aAt.xyz + aGo.xyz * vec3(k, e, k) + vec3(sin(s * 40.0 + k * 3.0), 0.0, cos(s * 31.0 + k * 2.5)) * 0.35 * aShape.x * (0.4 + k * 2.0);
        float size = mix(aShape.x, aShape.y, e), turn = s * 6.28 + k * 0.8;
        vec4 v = viewMatrix * vec4(c, 1.0);
        vec2 q = position.xy * size;
        v.xy += vec2(q.x * cos(turn) - q.y * sin(turn), q.x * sin(turn) + q.y * cos(turn));
        vP = position.xy * 2.0; vH = atmoVeil(cameraPosition, c);
        vC = mix(uHazeCol * 0.62, uHazeCol * 0.98, aShape.w); vL = uGlowCol * (0.28 + 0.22 * aShape.w) * atmoSun(c);
        vK = vec3(aShape.z * smoothstep(0.0, 0.12, k) * (1.0 - k) * (1.0 - k) * smoothstep(size * 0.4, size * 1.3, -v.z), aShape.w, s);
        gl_Position = vK.x < 0.004 ? vec4(2.0) : projectionMatrix * v;
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vK, vC, vL; varying vec4 vH; uniform sampler2D uNoise;
      void main() {
        float r = max(0.0, 1.0 - dot(vP, vP)), n = texture2D(uNoise, vP * 0.17 + vK.z * 3.7).a;
        float a = vK.x * r * smoothstep(0.25, 0.7, n * 0.6 + r * 0.5);
        gl_FragColor = vec4(mix(vC + vL * (0.5 + 0.5 * n), vH.rgb, vH.a), a);
      }`}));return o.name=`puffs`,o.renderOrder=9,o.frustumCulled=!1,o}function TO(e){let t=new wo,n=new Float32Array(e*3);for(let e=0;e<n.length;e++){let t=Math.sin(e*127.1+11.7)*43758.5453;n[e]=t-Math.floor(t)}t.setAttribute(`position`,new so(n,3));let r=new vu(t,new cm({transparent:!0,depthWrite:!1,fog:!1,blending:2,uniforms:{...Cb},vertexShader:`
      uniform float uTime, uTier; uniform vec3 uSunDir; varying float vA;
      void main() {
        vec3 box = vec3(18.0, 9.0, 18.0), drift = vec3(0.35, 0.05, 0.22) * uTime + vec3(sin(uTime * 0.4 + position.x * 50.0), sin(uTime * 0.31 + position.y * 60.0), cos(uTime * 0.37 + position.z * 40.0)) * 0.35;
        vec3 w = cameraPosition + (fract(position + (drift - cameraPosition) / box) - 0.5) * box;
        vec4 v = viewMatrix * vec4(w, 1.0);
        vec3 d = normalize(w - cameraPosition);
        // Motes shine when they stand near the sun, as dust does.
        float toSun = max(dot(d, uSunDir), 0.0);
        vA = (0.10 + 1.1 * pow(toSun, 6.0)) * smoothstep(0.8, 2.5, -v.z) * smoothstep(9.0, 5.0, -v.z) * (0.5 + 0.5 * sin(uTime * 1.7 + position.x * 90.0));
        gl_Position = vA < 0.02 || w.y < 0.2 ? vec4(2.0) : projectionMatrix * v;
        gl_PointSize = clamp(projectionMatrix[1][1] * (9.0 + 9.0 * position.y) / -v.z, 1.5, 9.0);
      }`,fragmentShader:`varying float vA; uniform vec3 uGlowCol; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(uGlowCol * (vA * r * r * 0.7), 1.0); }`}));return r.name=`motes`,r.renderOrder=13,r.frustumCulled=!1,r}var EO={value:1};function ek(e){let t=new bg,n=new wp(1,1,6,2);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`));let r=new Float32Array(e.length*4),i=new Float32Array(e.length*3);[...e].sort((e,t)=>e.z-t.z).forEach((e,t)=>{r.set([e.x,e.y,e.z,e.a],t*4),i.set([e.w,e.h,+!!e.extra],t*3)}),t.setAttribute(`aPlace`,new dl(r,4)),t.setAttribute(`aSize`,new dl(i,3)),t.instanceCount=e.length;let a=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,uniforms:{...Cb,uMist:EO,uNoise:{value:gO()}},vertexShader:`
      attribute vec4 aPlace; attribute vec3 aSize; uniform float uTime, uMist;
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vSeed; varying vec3 vC;
      ${wb}
      void main() {
        vec3 c = aPlace.xyz;
        vSeed = fract(c.x * 0.137 + c.z * 0.071);
        c.x += sin(uTime * 0.05 + vSeed * 40.0) * 5.0;
        vec2 toCam = cameraPosition.xz - c.xz;
        float d = max(length(toCam), 0.01);
        vec3 right = vec3(toCam.y, 0.0, -toCam.x) / d;
        vW = c + right * position.x * aSize.x + vec3(0.0, position.y * aSize.y, 0.0);
        vP = position.xy * 2.0;
        vA = aPlace.w * smoothstep(aSize.x * 0.25, aSize.x * 0.7, d);
        vA *= mix(1.0 + 0.25 * (1.0 - uMist), uMist, aSize.z);
        vC = atmoHazeG(normalize(vW - cameraPosition), 0.8) * 1.04; // per vertex: cards overlap, so their pixels must be almost free
        vA *= min(uHazeAmt, 1.6);
        // A card nobody can see costs nothing.
        gl_Position = vA < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vSeed; varying vec3 vC;
      uniform float uTime; uniform sampler2D uNoise;
      void main() {
        float n = texture2D(uNoise, vP * vec2(0.34, 0.15) + vec2(uTime * 0.004 + vSeed, vSeed * 3.1)).a;
        float edge = max(0.0, 1.0 - dot(vP, vP));
        edge *= smoothstep(0.0, 0.75, edge + (n - 0.5) * 0.5 * edge); // ragged and slow at the rim, never an oval
        float a = vA * edge * smoothstep(0.28, 0.72, n) * smoothstep(0.0, 1.5, vW.y);
        gl_FragColor = vec4(vC, a);
      }`}));return a.name=`mist`,a.frustumCulled=!1,a.renderOrder=10,a}var tk=-64,nk=-190,rk=.6,ik=200,ak=416,ok=12;function sk(e,t=[]){let n=1e4,r=new Float32Array(ik*ak).fill(n),i=(e,t,n=0)=>{let i=Math.round((e-tk)/rk),a=Math.round((t-nk)/rk);i>=0&&a>=0&&i<ik&&a<ak&&(r[a*ik+i]=Math.min(r[a*ik+i],n))};for(let t of e){let e=t.getAttribute(`position`).array,n=t.index.array,r=[];for(let t=0;t<n.length;t+=3){r.length=0;for(let i=0;i<3;i++){let a=n[t+i]*3,o=n[t+(i+1)%3]*3,s=e[a+1],c=e[o+1];if(s>0==c>0)continue;let l=s/(s-c);r.push(e[a]+(e[o]-e[a])*l,e[a+2]+(e[o+2]-e[a+2])*l)}if(r.length<4)continue;let a=Math.ceil(Math.hypot(r[2]-r[0],r[3]-r[1])/(rk*.7))+1;for(let e=0;e<=a;e++)i(r[0]+(r[2]-r[0])*e/a,r[1]+(r[3]-r[1])*e/a)}}for(let[e,n,r]of t)for(let t=0;t<40;t++)i(e+Math.cos(t)*r*(t/40),n+Math.sin(t)*r*(t/40));let a=(e,t)=>e<0||t<0||e>=ik||t>=ak?n:r[t*ik+e],o=rk,s=rk*Math.SQRT2;for(let e=0;e<ak;e++)for(let t=0;t<ik;t++)r[e*ik+t]=Math.min(a(t,e),a(t-1,e)+o,a(t,e-1)+o,a(t-1,e-1)+s,a(t+1,e-1)+s);for(let e=415;e>=0;e--)for(let t=199;t>=0;t--)r[e*ik+t]=Math.min(a(t,e),a(t+1,e)+o,a(t,e+1)+o,a(t+1,e+1)+s,a(t-1,e+1)+s);let c=new Uint8Array(ik*ak);for(let e=0;e<c.length;e++)c[e]=Math.min(255,r[e]/ok*255);let l=new sl(c,ik,ak,j);return l.magFilter=l.minFilter=u,l.unpackAlignment=1,l.needsUpdate=!0,{texture:l,box:new ur(tk,nk,1/(ik*rk),1/(ak*rk))}}function ck(){let e=[],t=[];[-.5,-.1,0,.012,.03,.05,.075,.105,.14,.18,.23,.3,.4,.55,.75,1.05,1.35,1.5708].forEach((n,r)=>{for(let i=0;i<=40;i++){let a=i/40*2-1;if(e.push(Math.sign(a)*Math.abs(a)**1.5*Math.PI,n,0),r&&i<40){let e=(r-1)*41+i;t.push(e,e+1,e+40+1,e+1,e+40+2,e+40+1)}}});let n=new wo;return n.setAttribute(`position`,new J(e,3)),n.setIndex(t),n}function lk(e,t){let n=am.merge([Y.lights]);return Object.assign(n,Cb,{uWaves:{value:_O()},uShore:{value:e.texture},uShoreBox:{value:e.box},receiveShadow:{value:!0}}),new cm({lights:!0,fog:!1,uniforms:n,defines:t?{LITE:1}:{},vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      varying vec3 vW;
      void main() {
        vec3 transformedNormal = normalMatrix * vec3(0.0, 1.0, 0.0);
        #define HAS_NORMAL
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vW = worldPosition.xyz;
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #include <shadowmap_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <packing>
      ${wb}
      ${Tb}
      varying vec3 vW; uniform float uTime; uniform sampler2D uWaves, uShore; uniform vec4 uShoreBox; uniform bool receiveShadow;
      #include <shadowmap_pars_fragment>
      void main() {
        vec3 v = cameraPosition - vW;
        float d = length(v);
        v /= d;
        vec2 p = vW.xz;
        #ifdef LITE
        vec3 tb = texture2D(uWaves, p.yx * 0.042 + uTime * vec2(-0.012, 0.008)).yxz;
        vec3 tc = texture2D(uWaves, p * 0.17 + uTime * vec2(0.026, -0.021)).xyz;
        vec3 ta = tb.yxz;
        #else
        vec3 ta = texture2D(uWaves, p * 0.017 + uTime * vec2(0.005, 0.009)).xyz;
        vec3 tb = texture2D(uWaves, p.yx * 0.055 + uTime * vec2(-0.014, 0.008)).yxz;
        vec3 tc = texture2D(uWaves, p * 0.19 + uTime * vec2(0.026, -0.021)).xyz;
        #endif
        vec2 a = ta.xy - 0.5, b = tb.xy - 0.5, c = tc.xy - 0.5;
        float far = 1.0 / (1.0 + d * 0.012);
        vec2 s = a * 0.42 + b * 0.38 + c * 0.32 * far;
        vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
        // Distant waves show only their near faces, so tilt less with range.
        vec3 nr = normalize(vec3(-s.x * 0.85 * far, 1.0, -s.y * 0.85 * far));
        float f = 0.02 + 0.98 * pow(1.0 - max(dot(nr, v), 0.0), 5.0);
        vec3 r = reflect(-v, nr);
        r.y = abs(r.y) + 0.015;

        // Metres to the nearest solid thing at the waterline.
        vec2 q = (p - uShoreBox.xy) * uShoreBox.zw;
        vec2 in01 = step(vec2(0.0), q) * step(q, vec2(1.0));
        float near = mix(12.0, texture2D(uShore, q).r * 12.0, in01.x * in01.y);

        float lit = atmoSun(vW);
        #if NUM_DIR_LIGHT_SHADOWS > 0 && ! defined( LITE )
          lit *= getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, 1.0, directionalLightShadows[0].shadowBias, 3.0, vDirectionalShadowCoord[0]);
        #endif
        // Body colour: clear teal, paler over the shallows and where light passes through a crest.
        float shallow = exp(-near * 0.32);
        vec3 body = mix(vec3(0.012, 0.088, 0.108), vec3(0.070, 0.250, 0.235), shallow);
        body += vec3(0.02, 0.10, 0.09) * smoothstep(0.5, 0.95, ta.z * 0.5 + tb.z * 0.5) * (0.35 + 0.65 * lit);
        #ifdef LITE
        // A flat sea mirrors the very haze it fades into: same direction, one evaluation.
        vec3 air = atmoHazeG(-v, 1.0), col = mix(body, atmoMirrorL(vW, normalize(r), 2.5, air), f);
        #else
        vec3 col = mix(body, atmoMirror(vW, normalize(r), 2.5), f);
        #endif

        // Glitter: many small points in a long soft path, never a slab of orange.
        vec3 hv = normalize(v + uSunDir);
        float nh = max(dot(n, hv), 0.0);
        float path = pow(nh, 70.0);
        float points = smoothstep(0.80, 0.95, tc.z * 0.62 + tb.z * 0.38) * pow(nh, 38.0) * 5.0 + smoothstep(0.9985, 0.9999, nh) * 4.0;
        col += uGlowCol * vec3(1.0, 0.86, 0.66) * (path * 0.42 + points * 0.8) * lit * (0.3 + 0.7 * f);

        // Foam: a lapping lace at the edge and a looser band that lets go of it.
        float lace = tc.z * 0.6 + tb.z * 0.4;
        float lap = 0.55 + 0.35 * sin(uTime * 0.7 + p.x * 0.35 + p.y * 0.27);
        // Solid only in a thin broken line; everything else is holes, so the teal shows through.
        float holes = smoothstep(0.34, 0.74, lace);
        float foam = smoothstep(lap * 0.55, 0.0, near - lace * 0.35) * (0.35 + 0.65 * holes);
        foam += 0.6 * holes * smoothstep(2.6, 0.3, near + (0.5 - lace) * 1.6);
        foam += 0.3 * smoothstep(0.66, 0.86, lace) * smoothstep(5.0, 1.5, near);
        foam += 0.5 * smoothstep(0.84, 0.95, lace * 0.75 + ta.z * 0.25) * far; // a few loose caps
        vec3 white = uHazeCol * 0.95 + uGlowCol * 0.28 * lit;
        col = mix(col, white, clamp(foam, 0.0, 0.62));
        #ifdef LITE
        gl_FragColor = vec4(mix(col, mix(uHazeCol * 0.85, air, smoothstep(10.0, 160.0, d) * 0.95), atmoAmount(cameraPosition, vW)), 1.0);
        #else
        gl_FragColor = vec4(atmoApply(col, cameraPosition, vW), 1.0);
        #endif
      }`})}var uk=[],dk=0,fk=!1,pk=e=>+(e===`high`);function mk(e,t){let n=[null,null],r=n[dk]=t(dk===0);for(let t of e)t.material=r;uk.push({meshes:e,make:t,mats:n})}function hk(e,t,n,r){let i=pk(r);if(i===dk||fk||!uk.length)return;fk=!0;let a=new ea;a.fog=t.fog;for(let e of uk){let t=new bc(e.meshes[0].geometry,e.mats[i]??=e.make(i===0));t.receiveShadow=e.meshes[0].receiveShadow,a.add(t)}let o=uk.slice(),s=()=>{if(o[0]===uk[0]){for(let e of uk)for(let t of e.meshes)t.material=e.mats[i];dk=i,fk=!1}};e.compileAsync(a,n,t).then(s,s)}function X(e,t,n=0){let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,0x55fdc781);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff}function gk(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=X(r,i,n),c=X(r+1,i,n),l=X(r,i+1,n),u=X(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}var _k=(e,t,n=0)=>1-Math.abs(2*gk(e,t,n)-1),vk=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},yk=(e,t,n)=>e+(t-e)*n,bk=new K,xk=new yn,Sk=new wr,Ck=new G(1,1,1),wk=e=>bk.compose(new G(e.x??0,e.y??0,e.z??0),xk.setFromEuler(Sk.set(e.rx??0,e.ry??0,e.rz??0,`YXZ`)),Ck),Tk=class e{keepUv;parts=[];small=[];casting=!0;cast(e){return this.casting=e,this}push(e){return(this.casting?this.parts:this.small).push(e),this}constructor(e=!1){this.keepUv=e}static minBar=0;paint=null;tint(e){return this.paint=e,this}add(e,t=.2,n,r){n&&e.applyMatrix4(wk(n));let i=e.getAttribute(`position`),a=this.paint,o=typeof t==`number`?.35+t/.15*.65:1,[s,c,l]=typeof t==`number`?a?[a[0]*o,a[1]*o,a[2]*o]:[t*.98,t,+t]:t,u=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let t=r===void 0?1:.6+.4*vk(r,r+1.3,i.getY(e));u.set([s*t,c*t,l*t],e*3)}let d=e.getAttribute(`color`);if(d)for(let e=0;e<u.length;e++)u[e]*=d.array[e];return e.setAttribute(`color`,new so(u,3)),this.keepUv||(e.getAttribute(`aFace`)||Ek(e),e.deleteAttribute(`uv`)),e.deleteAttribute(`uv1`),e.index||e.setIndex(Array.from({length:i.count},(e,t)=>t)),this.push(e)}box(e,t,n,r,i,a,o=.2,s=0,c=!0){return this.add(new td(r,i,a),o,{x:e,y:t+i/2,z:n,ry:s},c?t:void 0)}span(e,t,n,r,i,a,o=.2,s=!1){return this.box((e+r)/2,t,(n+a)/2,r-e,i-t,a-n,o,0,s)}bar(t,n,r,i=.2,a=6,o=r){r=Math.max(r,e.minBar),o=Math.max(o,e.minBar);let s=new G(...t),c=new G(...n),l=c.clone().sub(s),u=new id(o,r,l.length(),a,1);return u.applyQuaternion(new yn().setFromUnitVectors(new G(0,1,0),l.clone().normalize())),this.add(u,i,{x:(s.x+c.x)/2,y:(s.y+c.y)/2,z:(s.z+c.z)/2})}cyl(e,t,n,r,i,a=.2,o=14,s=r){return this.add(new id(s,r,i,o),a,{x:e,y:t+i/2,z:n},t)}rail(e,t=1.05,n=.2,r=1.6){for(let i=0;i+1<e.length;i++){let[a,o]=[e[i],e[i+1]],s=Math.max(1,Math.round(Math.hypot(o[0]-a[0],o[2]-a[2])/r)),c=(e,t)=>[a[0]+(o[0]-a[0])*e,a[1]+(o[1]-a[1])*e+t,a[2]+(o[2]-a[2])*e];for(let e=0;e<=s;e++)this.bar(c(e/s,0),c(e/s,t),.03,n,4);this.bar(c(0,t),c(1,t),.035,n,4),this.bar(c(0,t*.55),c(1,t*.55),.022,n,4)}return this}container(t,n,r,i,a=0,o=.2,s=0){let c=2.4,l=new e().tint(this.paint),u=o,d=u*1.25;l.box(0,.08,0,i-.12,2.44,2.26,u*.85);for(let e of[-1,1])for(let t of[-1,1])l.box(e*(i/2-.09),0,t*(c/2-.09),.18,2.55,.18,d);for(let e of[-1,1])for(let t of[0,2.3899999999999997])l.box(0,t,e*(c/2-.08),i,.16,.14,d,0,!1);for(let e of[-1,1])l.box(e*(i/2-.05),2.3899999999999997,0,.1,.16,c,d,0,!1);let f=Math.floor(i/.42);for(let e=1;e<f;e++)for(let t of[-1,1])l.box(-i/2+e*i/f,.16,t*(c/2-.055),.17,2.23,.06,t>0&&s?s:d,0,!1);if(s)for(let e of[.02,2.4299999999999997])l.box(i/2+.01,e,0,.08,.1,c,s,0,!1);for(let e of[-.7,-.25,.25,.7])l.box(i/2-.02,.15,e,s?.09:.05,2.25,s?.09:.05,s||d,0,!1);let p=l.merged();return p.applyMatrix4(wk({x:t,y:n,z:r,ry:a})),this.push(p)}raw(e){return this.push(e)}merged(){let e=[...this.parts,...this.small];if(!e.length)return null;let t=T8(e,!1);if(!t)throw Error(`Geo: attribute mismatch while merging`);return t.userData.castCount=this.parts.reduce((e,t)=>e+t.index.count,0),e.forEach(e=>e.dispose()),this.parts=[],this.small=[],t}mesh(e,t,n=!0){let r=new bc(this.merged()??new wo,t);r.name=e,r.castShadow=r.receiveShadow=n;let i=r.geometry.userData.castCount;return n&&(r.castShadow=i>0,r.onBeforeShadow=()=>r.geometry.setDrawRange(0,i),r.onAfterShadow=()=>r.geometry.setDrawRange(0,1/0)),r.matrixAutoUpdate=!1,r}};function Ek(e){let t=e.getAttribute(`position`),n=e.getAttribute(`uv`),r=t.count,i=new Float32Array(r*4),a=e.parameters??{};if(e.type===`BoxGeometry`){let{width:e,height:t,depth:r}=a;[[r,t],[r,t],[e,r],[e,r],[e,t],[e,t]].forEach(([e,t],r)=>{let a=e>t&&t<.6;for(let o=r*4;o<r*4+4;o++){let r=(n.getX(o)-.5)*e,s=(n.getY(o)-.5)*t;i.set(a?[s,r,t/2,e/2]:[r,s,e/2,t/2],o*4)}})}else{let e=(a.radiusBottom??a.radius??0)*2*Math.PI,o=a.height??e/2;for(let a=0;a<r;a++)i.set(e?[n.getX(a)*e,n.getY(a)*o,99,99]:[t.getX(a)+t.getZ(a),t.getY(a),99,99],a*4)}e.setAttribute(`aFace`,new so(i,4))}function eA(e,t){let n=e.getAttribute(`position`),r=e.index.array,i=[],a=[new G,new G,new G];for(let e=0;e<r.length;e+=3){for(let t=0;t<3;t++)a[t].fromBufferAttribute(n,r[e+t]);t(a[0],a[1],a[2])&&i.push(r[e],r[e+1],r[e+2])}return e.setIndex(i),e}function tA(e,t=!1){let n=e[0].length,r=[],i=[],a=[],o=[],s=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=0;e.forEach((t,o)=>{o&&(c+=s(e[o-1][0],t[0]));let l=0,u=n===2&&s(t[0],t[1])>2.5?s(t[0],t[1])/2:0;t.forEach((e,n)=>{n&&(l+=s(t[n-1],e)),r.push(...e),i.push(n,o),a.push(l-u,c,99,99)})});for(let r=0;r+1<e.length;r++)for(let e=0;e+1<n;e++){let i=r*n+e,a=i+1,s=i+n,c=s+1;t?o.push(i,s,a,a,s,c):o.push(i,a,s,a,c,s)}let l=new wo;return l.setAttribute(`position`,new J(r,3)),l.setAttribute(`uv`,new J(i,2)),l.setAttribute(`aFace`,new J(a,4)),l.setIndex(o),l.computeVertexNormals(),l}var nA=class{floors;list=[];feet=[];constructor(e=[]){this.floors=e}add(e,t,n=!1){for(let t of Object.keys(e.attributes))t!==`position`&&e.deleteAttribute(t);this.list.push(n?{geometry:e,surface:t,playerOnly:n}:{geometry:e,surface:t})}box(e,t,n,r,i,a,o,s=0,c=!1){let l=new td(r,i,a);l.applyMatrix4(wk({x:e,y:t+i/2,z:n,ry:s})),this.add(l,o,c),!c&&this.floors.includes(t)&&i>.4&&Math.min(r,a)>.13&&this.feet.push({x:e,z:n,hx:r/2,hz:a/2,ry:s,y:t})}span(e,t,n,r,i,a,o,s=!1){this.box((e+r)/2,t,(n+a)/2,r-e,i-t,a-n,o,0,s)}ramp(e,t,n,r,i=.2){let a=new G(...e),o=new G(...t),s=o.clone().sub(a),c=s.length(),l=s.clone().normalize(),u=new G(0,1,0).cross(l).normalize(),d=l.clone().cross(u),f=new td(n,i,c),p=new K().makeBasis(u,d,l);p.setPosition(a.add(o).multiplyScalar(.5).addScaledVector(d,-i/2)),f.applyMatrix4(p),this.add(f,r)}wall(e,t,n,r,i=!0,a=.12){i&&n>=6&&(n=24);for(let o=0;o+1<e.length;o++){let[s,c]=e[o],[l,u]=e[o+1],d=Math.hypot(l-s,u-c);this.box((s+l)/2,t,(c+u)/2,d+a,n,a,r,-Math.atan2(u-c,l-s),i)}}cyl(e,t,n,r,i,a,o=8){let s=new id(r,r,i,o);s.translate(e,t+i/2,n),this.add(s,a),this.floors.includes(t)&&this.feet.push({x:e,z:n,hx:r*.8,hz:r*.8,ry:0,y:t})}},rA=[.56,.43,.26],iA=[.12,.25,.23],aA=[.15,.27,.29],oA=[.62,.17,.08],sA=[.72,.47,.17],cA=[.78,.74,.66],lA=[.07,.075,.08],uA=98,dA=97;function fA(e,t){let n=e.getAttribute(`position`),r=new Float32Array(n.count*4);for(let e=0;e<n.count;e++)r.set(t(n.getX(e),n.getY(e),n.getZ(e)),e*4);return e.setAttribute(`aSway`,new so(r,4)),e}var pA=(e,t,n)=>(r,i)=>[(e-i)*t*.86,0,(e-i)*t*.5,n];function mA(e,t,n,r,i,a=3,o=rA){for(let s=0;s<a;s++)e.add(new Ep(i*(1-s%2*.07),.05,4,11),o,{x:t+.02*Math.sin(s*5),y:n+.05+s*.08,z:r+.02*Math.cos(s*7),rx:Math.PI/2});e.bar([t+i,n+.05,r],[t+i*2.1,n+.04,r+i*.9],.04,o,4)}function hA(e,t,n,r,i){for(let a=0;a<8;a++)e.add(new Ep(.31,.075,6,3,Math.PI/4),a%2?cA:oA,{x:t,y:n,z:r,ry:i,rz:a*Math.PI/4})}function gA(e,t,n,r,i,a,o,s,c,l=c?iA:aA){let u=[],d=[],f=[];for(let e=0;e<=5;e++)for(let l=0;l<=14;l++){let f=l%14/14*Math.PI*2,p=e/5,m=.78+.45*gk(Math.cos(f)*1.7+9,Math.sin(f)*1.7+9,s),h=Math.cos(p*Math.PI/2)**.55*m,g=Math.sin(p*Math.PI/2)*(.72+.5*gk(Math.cos(f)*h*2.6+5,Math.sin(f)*h*2.6+5,s+1)),_=Math.cos(f)*h*i,v=Math.sin(f)*h*a;u.push(t+_,n+g*o,r+v),d.push(_+v*.3,v+g*o,c?dA:uA,c?dA:uA)}for(let e=0;e<5;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+1,i=n+14+1,a=i+1;f.push(n,i,r,r,i,a)}e.add(vA(u,d,f),l,void 0,n-.4)}function _A(e,t,n,r,i,a,o,s,c,l=aA){let u=[],d=[],f=[],p=[[0,1.1],[.1,1.07],[.55,1],[.9,.985],[1,.9],[1.03,.45],[1.04,0]],m=Math.cos(s),h=Math.sin(s);p.forEach(([e,s])=>{for(let l=0;l<=20;l++){let f=l%20/20*Math.PI*2,p=Math.max(Math.abs(Math.cos(f)),Math.abs(Math.sin(f)))**.82,g=1+(X(l%20,3,c)-.5)*.12*(1-e),_=Math.cos(f)/p*s*g*i/2,v=Math.sin(f)/p*s*g*o/2,y=n+e*a+(e>=1?.05*gk(_*2+3,v*2+3,c):0);u.push(t+_*m+v*h,y,r-_*h+v*m),d.push(f*1.2,e*a,uA,uA)}});for(let e=0;e+1<p.length;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+1,i=n+20+1,a=i+1;f.push(n,i,r,r,i,a)}e.add(vA(u,d,f),l,void 0,n-.2);for(let s of[-.28,.28]){let c=(e,n)=>[t+s*i*m+e*h,n,r-s*i*h+e*m];e.bar(c(-o/2-.03,n+.1),c(-o/2-.02,n+a),.022,rA,4),e.bar(c(-o/2,n+a*1.03),c(o/2,n+a*1.03),.022,rA,4),e.bar(c(o/2+.02,n+a),c(o/2+.03,n+.1),.022,rA,4)}}function vA(e,t,n){let r=new wo;return r.setAttribute(`position`,new J(e,3)),r.setAttribute(`uv`,new J(new Float32Array(e.length/3*2),2)),r.setAttribute(`aFace`,new J(t,4)),r.setIndex(n),r.computeVertexNormals(),r}function yA(e,t,n,r,i,a=iA){let o=new Tk;o.box(0,0,0,.92,.07,.6,rA,0,!1);let s=new id(.29,.29,.86,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI),c=s.getAttribute(`position`),l=new Float32Array(c.count*4);for(let e=0;e<c.count;e++)c.getY(e)<0&&c.setY(e,-c.getY(e)),l.set([c.getX(e),Math.atan2(c.getY(e),c.getZ(e))*.3,dA,dA],e*4);s.setAttribute(`aFace`,new so(l,4)),s.computeVertexNormals(),o.add(s,a,{y:.07});for(let e of[-.43,0,.43])o.add(new Ep(.3,.022,4,8,Math.PI),rA,{x:e,y:.07,ry:Math.PI/2});let u=o.merged();u.rotateY(i),u.translate(t,n,r),e.raw(u)}function bA(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=.1+.05*X(o,1,a),s=[oA,sA,cA][Math.floor(X(o,2,a)*2.99)];e.add(new Tp(i,8,6).scale(1,1.35,1),s,{x:t+(X(o,3,a)-.5)*.16,y:n-o*.24,z:r+(X(o,4,a)-.5)*.16})}e.bar([t,n+.2,r],[t,n-i*.24,r],.015,rA,3)}function xA(e,t,n,r,i,a,o=1){let s=new Tk,c=o;s.bar([n,r,i],[n,r-.16*c,i],.012,lA,3),s.cyl(n,r-.24*c,i,.1*c,.08*c,oA,8,.03*c),s.cyl(n,r-.5*c,i,.07*c,.26*c,[5.5,2.9,1.05],8),s.cyl(n,r-.56*c,i,.1*c,.06*c,oA,8);for(let e=0;e<4;e++){let t=e*1.571+.4,a=n+Math.cos(t)*.09*c,o=i+Math.sin(t)*.09*c;s.bar([a,r-.52*c,o],[a,r-.22*c,o],.01,lA,3)}let l=pA(r,.13,a);e.raw(fA(s.merged(),l)),t.push({x:n,y:r-.38*c,z:i,size:1.5*c,color:[1.5,.74,.28],sway:l(n,r-.38*c,i)})}function SA(e,t,n,r,i){e.add(new Ep(.3,.12,6,12),lA,{x:t,y:n,z:r,ry:i}),e.bar([t,n+.3,r],[t,n+.8,r],.02,rA,3)}var CA={A:[[0,0,2,6,4,0],[.8,2.2,3.2,2.2]],D:[[0,0,0,6,2.4,6,4,4.4,4,1.6,2.4,0,0,0]],E:[[4,0,0,0,0,6,4,6],[0,3,3,3]],H:[[0,0,0,6],[4,0,4,6],[0,3,4,3]],I:[[2,0,2,6]],L:[[0,6,0,0,4,0]],N:[[0,0,0,6,4,0,4,6]],R:[[0,0,0,6,3.2,6,4,5.2,4,3.8,3.2,3,0,3],[2,3,4,0]],S:[[4,5.2,3,6,1,6,0,5,.4,3.6,3.6,2.4,4,1,3,0,1,0,0,.8]],T:[[2,0,2,6],[0,6,4,6]],1:[[1,5,2.2,6,2.2,0]],4:[[3,0,3,6,0,2,4,2]],7:[[0,6,4,6,1.4,0]]};function wA(e,t,n,r,i,a,o){let s=a/6,c=r.clone().cross(i).normalize(),l=a*.075,u=0;for(let a of t){for(let t of CA[a]??[])for(let a=0;a+3<t.length;a+=2){let d=e=>n.clone().addScaledVector(r,(u+t[e])*s).addScaledVector(i,t[e+1]*s),f=d(a),p=d(a+2),m=p.clone().sub(f),h=new td(m.length()+l*1.6,l*2,.02),g=m.normalize();h.applyMatrix4(new K().makeBasis(g,c.clone().cross(g),c).setPosition(f.add(p).multiplyScalar(.5))),e.add(h,o)}u+=CA[a]?5.6:3}}function TA(e,t,n,r,i,a,o=!1){let s=[],c=[],l=[],u=[],d=[];for(let f=0;f<i;f++){let i=X(f,1,a)*6.283,p=X(f,2,a)*r*(o?.5:.42),m=r*(.55+.6*X(f,3,a)),h=o?.95:.25+.4*X(f,4,a),g=o?.03+.035*X(f,6,a):.016+.012*X(f,6,a),_=Math.cos(i),v=Math.sin(i),y=e+_*p,b=n+v*p,x=e*.6+n*.4+f*.13,S=o?5:2,C=s.length/3,w=X(f,7,a);for(let e=0;e<=S;e++){let n=e/S,r=o?n*.9:n*n*h,a=o?Math.sin(n*8+i*3)*.13:0,p=y+_*r*m+v*a,T=b+v*r*m-_*a,E=t+(o?.025+.03*Math.abs(Math.sin(n*5+f))*(1-n):n*m*(1-.3*h*n)),D=g*(o?1-.6*n*n:1-n*.92),O=.35+.65*n;for(let e of[-1,1])s.push(p-v*D*e,E,T+_*D*e),c.push(_*(o?.2:.8),o?1:.4,v*(o?.2:.8)),o?l.push(.12+.05*w,.085+.02*w,.035):l.push((.2+.22*w)*O,(.26+.1*w)*O,(.085+.05*w)*O),u.push(o?0:.1*m*n*n,0,o?0:.06*m*n*n,x);if(e){let t=C+(e-1)*2;d.push(t,t+1,t+2,t+1,t+3,t+2)}}}let f=new wo;return f.setAttribute(`position`,new J(s,3)),f.setAttribute(`normal`,new J(c,3)),f.setAttribute(`color`,new J(l,3)),f.setAttribute(`aSway`,new J(u,4)),f.setIndex(d),f}var Z=3.2,EA=6.2,ej=9.1,tj=34,nj=-13;function rj(e){if(e>26)return 6.5-.9*((e-26)/8)**2;if(e>nj)return 6.5;let t=Math.min(1,(nj-e)/25);return 6.5*Math.max(0,1-t**2.3)**.85}function ij(e,t,n){let r=Math.max(0,(nj-t)/25),i=(n+1.2)/4.4;return new G(e*rj(t)*(1-(.12+.5*r*r)*(1-i)**1.5),n,t+r*r*6.5*(1-i)**1.2)}var aj=e=>4.25+.6*vk(-14,-36,e)**1.3,oj=[6.1,7.9],sj=[-17.9,-16.1],Q={cream:[.84,.76,.62],slate:[.085,.165,.195],oxide:[.26,.105,.075],buff:[.62,.42,.2],grey:[.27,.3,.31],teal:[.12,.25,.26],clay:[.4,.2,.135],sand:[.5,.43,.31],teak:[.4,.265,.155],timber:[.4,.275,.165],dark:[.055,.065,.07]};function cj(e,t,n,r,i,a){lj(e.tint(Q.grey),t,a),uj(e.tint(Q.cream),n,a),hj(e.tint(Q.buff),n,r,i),gj(e.tint(Q.grey),t,a),bj(e.tint(Q.grey),t,n,a)}function lj(e,t,n){let r=[];for(let e=tj;e>-14;e-=2)r.push(e);for(let e=-14;e>=-37.6;--e)r.push(e);r.push(-37.9);for(let e of[...oj,...sj])r.push(e);r.sort((e,t)=>t-e);let i=(e,t)=>[oj,sj].some(([n,r])=>(e+t)/2>n&&(e+t)/2<r);for(let t of[-1,1]){let n=e=>Math.max(0,(nj-e)/25),a=tA(r.map(e=>{let r=rj(e),i=n(e),a=[];for(let n of[0,.38,.4,.6,.93,.945,1]){let o=1-(.12+.5*i*i)*(1-n)**1.5;a.push([t*r*o,-1.2+4.4*n,e+i*i*6.5*(1-n)**1.2])}return a}),t>0),o=a.getAttribute(`position`),s=new Float32Array(o.count*3);for(let e=0;e<o.count;e++)s.set(o.getY(e)<.5?Q.oxide:o.getY(e)>3?Q.cream:Q.slate,e*3);a.setAttribute(`color`,new so(s,3)),e.add(a,[1,1,1]);for(let n=0;n+1<r.length;n++){let[a,o]=[r[n],r[n+1]],s=rj(a),c=rj(o);if(o>-37&&e.bar([t*(s+.05),2.95,a],[t*(c+.05),2.95,o],.13,.08,5),t>0&&i(a,o))continue;let l=aj(a),u=aj(o),d=Math.max(0,s-.22),f=Math.max(0,c-.22),p=3.1500000000000004;e.tint(Q.slate).add(tA([[[t*s,p,a],[t*s,l,a]],[[t*c,p,o],[t*c,u,o]]],t>0),.15),e.tint(Q.cream).add(tA([[[t*d,p,a],[t*d,l,a]],[[t*f,p,o],[t*f,u,o]]],t<0),.17),e.add(tA([[[t*s,l,a],[t*d,l,a]],[[t*c,u,o],[t*f,u,o]]],t>0),Q.teak),o>-13&&e.box(t*(d-.05),Z,a,.15,(l-Z)*.9,.07,.15,0,!1)}}let a=rj(tj);e.span(-a,-1.2,33.88,a,Z,tj,.1),e.span(-a,Z,33.8,a,4.25,tj,.15),e.tint(Q.grey),t.add(tA(r.map(e=>[[-rj(e),Z,e],[rj(e),Z,e]])),Q.teak);for(let e=tj;e>-34;e-=4){let t=Math.max(rj(e),rj(e-4));n.span(-t,2.7,e-4,t,Z,e,`metal`)}for(let e of[-1,1])for(let t=0;t+1<r.length;t++){let[a,o]=[r[t],r[t+1]];if(o<-34||e>0&&i(a,o))continue;let s=[[e*(rj(a)-.12),a],[e*(rj(o)-.12),o]];n.wall(s,Z,aj(o)-Z,`metal`,!1,.22)}n.wall([[-a,33.9],[a,33.9]],Z,1.05,`metal`,!1,.2)}function uj(e,t,n){e.span(-4.5,Z,-2,4.5,6,12,.14,!0),e.span(-4.7,5.98,-2.1,4.7,EA,12.1,.18),n.span(-4.5,Z,-2,4.5,EA,12,`metal`);for(let t of[-1,1])e.span(t*4.5,Z,-2.02,t*4.52,4.2,12.02,Q.teal),e.span(t*4.5,4.2,-2.02,t*4.53,4.2700000000000005,12.02,Q.buff);for(let t of[-2.02,12])e.span(-4.52,Z,t,4.52,4.2,t+.02,Q.teal),e.span(-4.52,4.2,t-.01,4.52,4.2700000000000005,t+.03,Q.buff);for(let[t,n]of[[4.5,9.5],[4.5,1.5],[-4.5,9.5],[-4.5,3]])e.box(t,3.4000000000000004,n,.16,2.1,1.1,Q.teak),e.box(t*1.02,4.800000000000001,n,.12,.35,.35,Q.dark);for(let t of[-.6,4.2,6.2,11.4])for(let n of[-1,1])e.bar([n*4.58,Z,t],[n*4.58,EA,t],.07,.12,5);e.box(-2.6,3.3000000000000003,12,1.2,2.2,.16,Q.teak);for(let n of[-1,.6,2.2])e.box(n,4.9,12,.7,.5,.12,Q.dark),t.box(n,4.95,12.07,.6,.4,.03,pj,0,!1),e.box(n,4.84,12.03,.84,.06,.16,Q.buff);t.box(-2.6,5.75,12.12,.5,.12,.14,fj,0,!1);for(let t of[-1,1])e.span(t>0?4.5:-6.4,5.98,-2.1,t>0?6.4:-4.5,EA,.4,.16),n.span(t>0?4.5:-6.4,5.98,-2,t>0?6.4:-4.5,EA,.4,`metal`),e.span(t>0?6.28:-6.4,EA,-2.1,t>0?6.4:-6.28,7.300000000000001,.4,.14),e.bar([t*6.2,4.2,-1.9],[t*4.7,6,-1.9],.07,.12,5),e.bar([t*6.3,Z,.3],[t*6.3,EA,.3],.07,.12,5),n.wall([[t*4.6,.4],[t*6.34,.4],[t*6.34,-2.05]],EA,1.1,`metal`,!1,.12),e.span(t>0?4.6:-6.4,EA,.3,t>0?6.4:-4.6,7.300000000000001,.4,.14);let[r,i,a,o,s,c]=[-3,3,-.4,7,EA,8.85],l=s+1.05,u=s+2.2,d=(t,r,i,a,o,s)=>{e.span(t,r,i,a,o,s,.15),n.span(t,r,i,a,o,s,`metal`)};d(r,s,a,i,l,a+.14),d(r,u,a,i,c,a+.14),d(r,s,o-.14,i,l,o),d(r,u,o-.14,i,c,o),d(-3,l,o-.14,-1.7,u,o),d(1.7,l,o-.14,3,u,o);for(let t=0;t<=6;t++)e.box(r+.08+t*.973,l,a+.07,.14,u-l,.16,.12,0,!1);for(let t=0;t<=2;t++)e.box(-1.7+t*1.7,l,o-.07,.12,u-l,.14,.12,0,!1);for(let t of[-1,1]){let[n,r]=t>0?[2.86,3]:[-3,-2.86];d(n,s,a,r,l,4.4),d(n,u,a,r,c,4.4);for(let n of[a+.1,1.2,2.8,4.3])e.box(t*2.93,l,n,.14,u-l,.14,.12,0,!1);d(n,s,6.1,r,c,o),d(n,s+2.2,4.4,r,c,6.1)}e.box(0,s,.55,4.4,1,.7,Q.slate),n.box(0,s,.55,4.4,1,.7,`metal`),e.box(0,s,5.2,1.6,1.05,.9,Q.slate),n.box(0,s,5.2,1.6,1.05,.9,`metal`),t.box(-1,s+1,.7,.8,.05,.3,[.5,1.1,1.3],0,!1),t.box(0,c-.06,3.2,1.4,.05,.16,fj,0,!1),e.span(-3.5,c,-1.3,3.5,ej,7.4,.19),n.span(-3.5,c,-1.3,3.5,ej,7.4,`metal`),e.span(-2.1,ej,1.4,2.1,10.799999999999999,6.2,.13,!0),e.span(-2.3,10.799999999999999,1.2,2.3,10.959999999999999,6.4,.17),n.span(-2.2,ej,1.3,2.2,10.959999999999999,6.3,`metal`),n.cyl(0,10.959999999999999,3.4,.3,6,`metal`,6),n.cyl(1.5,10.959999999999999,5.2,.72,1.55,`metal`,8);let f=new id(.95,1.25,6.4,14);f.scale(.85,1,1.25),e.tint(Q.buff).add(f,.15,{x:0,y:9.4,z:9.3,rx:.08},EA);let p=new id(1.08,1.02,.5,14);p.scale(.85,1,1.25),e.add(p,Q.dark,{x:0,y:12.4,z:9.55,rx:.08});for(let t of[-.35,.35])e.bar([t,12.2,9.5],[t,13.600000000000001,9.7],.16,.06,7);n.box(0,EA,9.3,2.1,5,2.6,`metal`);let m=new id(1.03,1.075,1,14);m.scale(.85,1,1.25),e.add(m,Q.slate,{x:0,y:11.4,z:9.46,rx:.08}),e.tint(Q.cream);for(let t of[-1,1])e.bar([t*3.9,6.75,9.8],[t*3.9,6.75,11.3],.36,.3,10),n.box(t*3.9,EA,10.55,.76,.92,1.56,`metal`);e.add(new Tp(.75,14,10),.3,{x:1.5,y:11.8,z:5.2}),e.bar([1.5,10.9,5.2],[1.5,11.5,5.2],.3,.1,8);let h=EA,g=[[[4.55,h,.4],[4.55,h,12],[-.4,h,12]],[[-4.55,h,.4],[-4.55,h,12],[-2,h,12],[-2,h,13.6],[-.4,h,13.6]],[[4.5,h,-2],[-2.7,h,-2]],[[-4.5,h,-2],[-6.3,h,-2]],[[6.3,h,-2],[4.5,h,-2]]];for(let t of g)e.rail(t,1.05,.16),n.wall(t.map(([e,,t])=>[e,t]),h,1.1,`metal`,!0,.06);e.span(-2,6.0200000000000005,12,-.4,h,13.6,.17),n.span(-2,6,12,-.4,h,13.6,`metal`),e.bar([-1.9,Z,13.5],[-1.9,h,13.5],.08,.12),e.bar([-.5,Z,13.5],[-.5,h,13.5],.08,.12),dj(e,n,[4.3,Z,12.8],[-.4,h,12.8],1.6),dj(e,n,[-3.6,Z,-6.7],[-3.6,h,-2],1.6)}function dj(e,t,n,r,i){t.ramp(n,r,i,`metal`);let a=new G(...n),o=new G(...r),s=o.clone().sub(a).setY(0).normalize(),c=new G(-s.z,0,s.x).multiplyScalar(i/2);for(let t=0;t<15;t++){let n=a.clone().lerp(o,(t+.5)/15);e.box(n.x,n.y-.03,n.z,Math.abs(s.x)>.5?.3:i,.05,Math.abs(s.x)>.5?i:.3,.17,0,!1)}for(let n of[-1,1]){let r=a.clone().addScaledVector(c,n),i=o.clone().addScaledVector(c,n);e.bar([r.x,r.y,r.z],[i.x,i.y,i.z],.09,.12,4),e.rail([[r.x,r.y,r.z],[i.x,i.y,i.z]],1,.16,1.5);for(let e=0;e<5;e++){let n=r.clone().lerp(i,e/5),a=r.clone().lerp(i,(e+1)/5);t.wall([[n.x,n.z],[a.x,a.z]],n.y-.1,1.7,`metal`,!0,.05)}}}var fj=[7.5,3.6,1.2],pj=[1.75,.88,.34];function mj(e,t,n,r,i,a,o=0){let s=e=>[n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e-4*i*e*(1-e),n[2]+(r[2]-n[2])*e],c=Math.hypot(r[0]-n[0],r[2]-n[2]),l=new Tk,u=(e,t,i)=>{let a=Math.min(1,Math.max(0,((e-n[0])*(r[0]-n[0])+(i-n[2])*(r[2]-n[2]))/(c*c))),o=4*a*(1-a)*.16;return[o,o*.2,o*.6,n[0]+.8]};for(let e=0;e<a;e++){if(l.bar(s(e/a),s((e+1)/a),.016,Q.dark,3),e<o)continue;let n=s((e+.5)/a);l.add(new Cp(.08),fj,{x:n[0],y:n[1]-.09,z:n[2]}),t.push({x:n[0],y:n[1]-.09,z:n[2],size:.95,color:[1.2,.6,.23],sway:u(n[0],0,n[2])})}e.raw(fA(l.merged(),u))}function hj(e,t,n,r){let i=10.9,a=3.4;e.bar([0,i,a],[0,22.4,a],.26,.09,8,.1),e.bar([-1.3,i,5],[0,16.9,a],.12,.09),e.bar([1.3,i,5],[0,16.9,a],.12,.09);for(let[t,n,r]of[[3.4,2.6,.11],[6.1,3.4,.1],[8.3,1.9,.07]]){e.bar([-n,i+t,a],[n,i+t,a],r,.09);for(let r of[-1,1])e.bar([r*n*.8,i+t,a],[r*n*.8,i+t+1.2,a],.045,.09,4)}e.box(0,14.5,2.8,2.7,.3,.35,.2,.35,!1),e.box(0,17.3,3,1.9,.22,.25,.2,-.5,!1),e.cyl(0,13.8,a,.7,.5,.12,10);for(let[t,n,r]of[[-4.4,EA,11.5],[4.4,EA,11.5],[-3.2,ej,-1],[3.2,ej,-1]])e.bar([0,19.5,a],[t,n,r],.025,.07,3);e.bar([0,20.4,a],[0,18.6,-23.5],.025,.07,3),t.add(new Tp(.16,8,6),fj,{x:0,y:22.5,z:a});for(let e of[-1,1])mj(n,r,[e*3.2,ej,-1.1],[e*.3,13.5,-23.4],1.2,13,3);mj(n,r,[.9,12.5,9.8],[3.6,11.6,33.5],2.2,14)}function gj(e,t,n){e.tint(Q.teal).container(-4.95,Z,20.5,6.1,Math.PI/2,.15),n.span(-6.4,Z,17.45,-3.75,5.75,23.55,`metal`),e.tint(Q.buff),e.cyl(-4.9,Z,15.2,.75,4.2,.13,12,.6),n.cyl(-4.9,Z,15.2,.75,4.2,`metal`),e.box(-4.9,7.4,15.2,1.7,1.3,1.9,.12,.3,!1),vj(e,[-4.7,8.2,15.6],[-1.5,15,25.5],.42),e.bar([-4.9,8.600000000000001,15],[-5,11.600000000000001,14.4],.14,.1),e.bar([-5,11.600000000000001,14.4],[-1.6,15,25.3],.03,.08,3);for(let t of[-1,1])e.bar([t*4.7,Z,31.6],[t*3.6,11.6,33.6],.3,.13,6,.24),e.bar([t*4.9,Z,29.2],[t*4.1,7.6,32.5],.13,.1),n.box(t*4.6,Z,31.8,.7,3,.8,`metal`);e.bar([-3.8,11.6,33.6],[3.8,11.6,33.6],.3,.13),e.bar([0,11.5,33.6],[0,8.6,33.6],.04,.08,4),e.tint(Q.slate),e.bar([-3,3.8000000000000003,27.6],[-1.2,3.8000000000000003,27.6],.4,.16,14);for(let t of[-3.05,-1.15])e.bar([t-.05,3.8000000000000003,27.6],[t+.05,3.8000000000000003,27.6],.56,.13,18);e.box(-2.1,Z,27.6,2.3,.2,1.3,.1),n.box(-2.1,Z,27.6,2.2,1.12,1.2,`metal`),_j(t,n,1.3,19.6,1.7,1.1,1.3,.12),_j(t,n,4.6,17.4,1.5,1.95,1.5,-.08),_j(t,n,4.9,24.3,1.4,1.1,1.8,.05),_j(t,n,-1.6,23.4,1.6,1.1,1.2,-.3),e.cyl(5.4,Z,21,.42,.95,.14),e.cyl(5.3,Z,20,.42,.95,.12),n.box(5.35,Z,20.5,.8,.95,1.8,`metal`)}function _j(e,t,n,r,i,a,o,s=0,c=Z,l=1){let u=Q.timber,d=[u[0]*l*.85,u[1]*l*.85,u[2]*l*.85],f=[u[0]*l*1.25,u[1]*l*1.25,u[2]*l*1.25];e.box(n,c,r,i-.08,a-.02,o-.08,d,s);let p=new Tk;for(let e of[-1,1])for(let t of[-1,1])p.box(e*(i/2-.05),0,t*(o/2-.05),.1,a,.1,f);for(let e of[0,a-.1]){for(let t of[-1,1])p.box(0,e,t*(o/2-.05),i,.1,.1,f,0,!1);for(let t of[-1,1])p.box(t*(i/2-.05),e,0,.1,.1,o,f,0,!1)}let m=p.merged();m.rotateY(s),m.translate(n,c,r),e.raw(m),t.box(n,c,r,i,a,o,`wood`,s)}function vj(e,t,n,r){let i=new G(...t),a=new G(...n),o=a.clone().sub(i).normalize(),s=new G(0,1,0).cross(o).normalize().multiplyScalar(r),c=o.clone().cross(s).normalize().multiplyScalar(r*1.4),l=(e,t)=>{let n=i.clone().lerp(a,e).addScaledVector(t,1-e*.55);return[n.x,n.y,n.z]},u=s.clone().negate();for(let t of[s,u,c])e.bar(l(0,t),l(1,t),.075,.1,5);for(let t=0;t<9;t++){let n=t/9,r=(t+1)/9;e.bar(l(n,s),l(r,c),.04,.1,4),e.bar(l(n,u),l(r,c),.04,.1,4),e.bar(l(n,s),l(r,u),.04,.1,4)}}var yj=8.5;function bj(e,t,n,r){e.box(0,Z,-13.4,3.6,.95,6.4,.15),t.box(0,4.15,-13.4,3.8,.17,6.6,Q.timber);for(let t=0;t<5;t++)e.box(0,4.32,-15.8+t*1.2,3.8,.06,.12,.17,0,!1);r.box(0,Z,-13.4,3.8,1.12,6.6,`metal`),e.tint(Q.clay).container(4.9,Z,-9.6,6.1,Math.PI/2,.12),r.span(3.7,Z,-12.65,6.4,5.75,-6.55,`metal`),e.tint(Q.teal).container(-4.85,Z,-14.4,6.1,Math.PI/2,.15),r.span(-6.4,Z,-17.45,-3.65,5.75,-11.35,`metal`),_j(t,r,-2.5,-20.3,1.6,1.95,1.5,.1),_j(t,r,4,-21.6,1.5,1.1,1.3,-.15),_j(t,r,.9,-7.2,1.6,1.1,1.1,.08),_j(t,r,3.6,-25.2,1.4,1.1,1.4,.3),_j(t,r,-3.7,-24.8,1.4,1.1,1.6,-.2),e.tint(Q.buff),e.bar([0,Z,-23.5],[0,18.8,-23.5],.3,.1,9,.13),r.cyl(0,Z,-23.5,.34,8,`metal`),e.bar([-2.3,13.6,-23.5],[2.3,13.6,-23.5],.11,.1),e.bar([-1.3,16.4,-23.5],[1.3,16.4,-23.5],.08,.1),t.box(0,8.38,-23.5,2.5,.12,2.3,Q.teak,0,!1),r.box(0,8.38,-23.5,2.5,.12,2.3,`wood`);for(let t of[-1,1]){e.box(t*1.21,8.3,-23.5,.09,.26,2.4,.12,0,!1),e.box(0,8.3,-23.5+t*1.11,2.5,.26,.09,.12,0,!1);for(let n of[-1,1])e.bar([0,7,-23.5],[t*1.1,8.3,-23.5+n*1],.05,.1,4)}for(let t of[-1,1])e.bar([t*2.2,13.5,-23.5],[t*5.6,4.2,-20.5],.025,.07,3),e.bar([t*.2,16.4,-23.5],[t*4.6,4.800000000000001,-27],.025,.07,3);e.bar([0,18,-23.5],[0,5.9,-37],.03,.07,3),e.bar([-.3,4.800000000000001,-23.3],[-6.8,12.4,-18.5],.14,.1,6,.09),e.bar([0,13.6,-23.5],[-6.8,12.4,-18.5],.025,.07,3),n.add(new Tp(.2,10,8),fj,{x:0,y:8.08,z:-22.7}),e.tint(Q.slate),e.bar([-1.05,3.8000000000000003,-28.4],[1.05,3.8000000000000003,-28.4],.34,.14,14);for(let t of[-1,1]){e.box(t*.42,Z,-28.4,.12,.95,1.05),e.box(t*1.1,Z,-28.4,.12,.95,1.05),e.add(new id(.45,.45,.06,16).rotateZ(Math.PI/2),Q.buff,{x:t*.52,y:3.8000000000000003,z:-28.4}),e.add(new id(.45,.45,.06,16).rotateZ(Math.PI/2),Q.buff,{x:+t,y:3.8000000000000003,z:-28.4});for(let n=0;n<4;n++)e.add(new Ep(.36,.055,4,12),[.5,.39,.24],{x:t*(.61+n*.1),y:3.8000000000000003,z:-28.4,ry:Math.PI/2});e.add(new id(.26,.17,.26,12).rotateZ(-t*Math.PI/2),Q.buff,{x:t*1.3,y:3.8000000000000003,z:-28.4})}e.box(0,Z,-28.4,.7,.92,.8,Q.teal),e.box(0,4.12,-28.4,.5,.1,.6,Q.buff),r.box(0,Z,-28.4,2.6,1.05,1.2,`metal`);for(let[t,n]of[[4.9,-20.6],[-5.2,-21],[2.6,-30],[-2.6,-30]])e.cyl(t,Z,n,.16,.6,.12,8),e.cyl(t,Z,n-.6,.16,.6,.12,8),r.box(t,Z,n-.3,.34,.6,.94,`metal`);e.tint(Q.cream);for(let[t,n]of[[-1.5,-8.6],[5.3,-5],[-5.4,-8.6]])e.cyl(t,Z,n,.2,.9,.13,8),e.cyl(t,4.1000000000000005,n,.36,.22,.15,10),r.cyl(t,Z,n,.3,1.1,`metal`,6)}var xj={x:13.6,z:-58.5,yaw:.42},Sj=(e,t,n)=>new G(e,t,n).applyAxisAngle(new G(0,1,0),xj.yaw).add(new G(xj.x,.1,xj.z)),Cj=Sj(-.75,4.55,0),wj=(e,t,n)=>{let r=e-xj.x,i=n-xj.z,a=Math.cos(xj.yaw),o=Math.sin(xj.yaw),s=r*o+i*a,c=r*a-i*o,l=.035;return[-(t-.2)*l*o,.05+s*l+c*.008,-(t-.2)*l*a,1.1]};function Tj(e,t,n){let r=new Tk,i=e=>1+.04*Math.max(0,e+.5)**2+.02*Math.max(0,-e-1.5)**2,a=[-4,-3.2,-2.2,-1.1,0,1.1,2.1,2.9,3.6,4.1,4.4],o=[1.22,1.38,1.47,1.5,1.5,1.44,1.24,.96,.6,.28,.04],s=[[-.55,.42,0],[.02,.8,0],[.02,.83,1],[.3,.91,1],[.3,.94,1],[.56,.97,1],[.56,.995,1],[.8,1,1],[.8,1.03,2],[1,1.04,2]];for(let e of[-1,1]){let t=tA(a.map((t,n)=>s.map(([r,a])=>{let s=i(t);return[t-(n>6?(1-r)*.16*(n-6):0),r<0?r:r*s,e*o[n]*a]})),e>0),n=t.getAttribute(`position`),c=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)c.set([Q.oxide,Q.cream,Q.teal][s[e%s.length][2]],e*3);t.setAttribute(`color`,new so(c,3)),r.add(t,[1,1,1]),r.add(tA(a.map((t,n)=>[[t-(n>6?.1*(n-6):0),.45,e*Math.max(0,o[n]*.9-.1)],[t,i(t),e*Math.max(0,o[n]-.06)]]),e<0),[.5,.42,.3]);for(let t=0;t+1<a.length;t++)r.bar([a[t],i(a[t])+.02,e*o[t]],[a[t+1],i(a[t+1])+.02,e*o[t+1]],.075,Q.teak,6);for(let t of[1,2,3,4,5,6])r.box(a[t],.45,e*(o[t]-.12),.07,i(a[t])-.45,.08,Q.teak,0,!1);for(let t of[-2.8,-.4])r.add(new Ep(.24,.09,6,12),lA,{x:t,y:.55,z:e*1.56});r.add(new Tp(.17,10,8).scale(1,1.5,1),oA,{x:1.4,y:.55,z:e*1.56}),r.bar([1.4,.8,e*1.54],[1.4,1.15,e*1.45],.015,rA,3);let l=new G(e,0,-.36).normalize();wA(r,`TERN`,new G(e>0?2.05:3.28,.8,e>0?1.31:-.9),l.set(e,0,-.36).normalize(),new G(0,1,0),.24,Q.slate)}r.add(tA(a.slice(0,7).map((e,t)=>[[e,.46,-o[t]*.96],[e,.46,o[t]*.96]])),Q.teak),r.box(-4,-.5,0,.14,1.55,2.4,Q.teak,0,!1),r.box(-4.12,.1,0,.12,.7,.34,lA,0,!1),r.add(tA([5,6,7,8,9].map(e=>[[a[e],i(a[e])-.08,-o[e]*.95],[a[e],i(a[e])-.08,o[e]*.95]])),[.62,.52,.36]),r.box(1.1,.46,0,.08,.65,2.7,Q.cream,0,!1),r.box(1.85,1,0,.7,.16,.7,Q.teal,0,!1),r.cyl(3.1,1.1,0,.08,.5,Q.teak,6),r.bar([2.95,1.45,-.25],[2.95,1.45,.25],.04,lA,5),mA(r,2.65,1.12,.42,.2,3);let c=-1.45,l=.75,u=.88,d=.45,f=1.42,p=2.28;for(let e of[-1,1]){r.span(c,d,e>0?.8200000000000001:-.88,l,f,e>0?u:-.88+.06,Q.cream),r.span(c,p,e>0?.8200000000000001:-.88,l,2.5,e>0?u:-.88+.06,Q.cream);for(let t of[c,-.35,.66])r.span(t,f,e>0?.8:-.89,t+.09,p,e>0?.89:-.8,Q.teak);r.span(-1.3599999999999999,f,e*.83-.01,.66,p,e*.83+.01,pj)}r.span(.69,d,-.88,l,f,u,Q.cream),r.span(.69,p,-.88,l,2.5,u,Q.cream);for(let e of[-.88,-.045,.79])r.span(.67,f,e,.76,p,e+.09,Q.teak);r.span(.69,f,-.88,.71,p,u,pj),r.box(-.35,2.5,0,2.75,.09,2.2,Q.teal,0,!1),r.box(-.35,2.58,0,2.55,.05,2,cA,0,!1),r.box(.35,.45,.1,.5,.9,1,Q.teak,0,!1),r.add(new Ep(.2,.025,5,12),Q.teak,{x:.05,y:1.5,z:.25,ry:Math.PI/2}),r.bar([-1.2,2.82,.55],[-.3,2.82,.55],.2,cA,9),hA(r,-.35,1,.93,0),r.cyl(.45,2.62,-.4,.07,.2,lA,6),r.add(new Tp(.15,10,8),Q.buff,{x:.5,y:2.95,z:-.4}),r.cyl(-1.2,2.6,-.62,.07,.9,lA,7),r.cyl(-1.2,3.45,-.62,.1,.08,lA,7),r.bar([-.75,2.6,0],[-.75,4.42,0],.05,Q.buff,6,.035),r.bar([-.75,3.7,-.6],[-.75,3.7,.6],.025,Q.buff,4),r.box(-.6,3.25,0,.12,.1,.7,cA,.3,!1),r.bar([-.75,4.35,0],[3.9,1.95,0],.012,lA,3),r.bar([-.75,4.35,0],[-3.9,1.1,0],.012,lA,3),r.bar([-.75,3.7,.6],[-.9,5.2,.62],.01,lA,3),r.cyl(-.75,4.42,0,.075,.05,lA,8),r.add(new Tp(.045,8,6),[16,9,4],{x:-.75,y:4.55,z:0});for(let e=0;e<4;e++){let t=e*1.571;r.bar([-.75+Math.cos(t)*.075,4.45,Math.sin(t)*.075],[-.75+Math.cos(t)*.05,4.66,Math.sin(t)*.05],.008,lA,3)}r.cyl(-.75,4.65,0,.06,.04,oA,8,.02),yA(r,-2.7,.46,.55,.2),yA(r,-2.75,.46,-.35,-.15,[.3,.17,.1]),yA(r,-2.65,.88,.2,.5),r.box(-3.5,.46,.6,.55,.3,.75,sA,.1,!1),r.cyl(-3.5,.46,-.5,.14,.28,oA,9,.17),mA(r,-1.9,.46,-.85,.22,3),r.cyl(-1.62,2.2,.5,.05,.16,fj,6),r.bar([-1.62,2.36,.5],[-1.62,2.5,.5],.01,lA,3),e.raw(fA((e=>{let t=e.merged();return t.rotateY(xj.yaw),t.translate(xj.x,.1,xj.z),t})(r),wj));let m=(e,n,r,i,a,o=0)=>{let s=Sj(e,n,r);t.push({x:s.x,y:s.y,z:s.z,size:i,color:a,sway:wj(s.x,s.y,s.z),pulse:o})};m(-.75,4.55,0,1.5,[3.4,.85,.14],1),m(-1.62,2.28,.5,1.3,[1.4,.7,.26]),m(-.35,1.85,0,3.2,[.24,.11,.04]),n.box(xj.x,-.5,xj.z,8.2,1.06,2.8,`wood`,xj.yaw);let h=Sj(-.35,0,0);n.box(h.x,.5,h.z,2.2,2.15,1.76,`wood`,xj.yaw);for(let[n,r,i,a]of[[-7,-78,1,0],[6,-92,1,2.2]]){let o=new Tk().tint(Q.clay);o.cyl(n,-.4,r,1.1*i,1.1,.12,12,.95*i),o.bar([n,.6,r],[n,3.6*i,r],.07,.1,5);for(let e of[0,2.1,4.2])o.bar([n+Math.cos(e)*.8,.6,r+Math.sin(e)*.8],[n,3*i,r],.05,.1,4);o.add(new Tp(.16,8,6),fj,{x:n,y:3.75*i,z:r});let s=(e,t,i)=>[t*.05,.1+(e-n)*-.05,t*.03+(i-r)*0,a];e.raw(fA(o.merged(),s)),t.push({x:n,y:3.75*i,z:r,size:2.6,color:[1.6,.7,.22],sway:s(n,3.75*i,r),pulse:.6})}}function Ej(e,t,n){let r=t/7.4+(gk(e/34,0,n+4)-.5)*1.7+e*.011+(gk(0,t/13,n+7)-.5)*1.1,i=Math.floor(r);return[i,r-i]}function eM(e,t,n){let r=(gk(e/22,t/30,n+5)-.5)*7,i=e+t*.08+r,a=_k(i/44,t/230,n)**1.4-.45,o=_k(i/15,t/90,n+1)**1.5-.35,[s,c]=Ej(e,t,n),l=X(s,Math.floor((e+X(s,3,n)*20)/(5+7*X(s,4,n))),n+2)-.5,u=X(s,9,n)-.5,d=1.5*vk(.15,.9,c)-1.9*vk(.9,1,c),f=.25+.75*vk(.35,.7,gk(e/17,t/21,n+11));return a*11+o*5+(u*1.6+l*2.6+d*.8)*f+(_k(i/3.1,t/9,n+3)-.5)*.9}function tM(e){let{path:t,height:n,seed:r,rows:i}=e,a=new bd(t.map(([e,t])=>new G(e,0,t)),!1,`centripetal`),o=Math.max(8,Math.round(a.getLength()/e.step)),s=a.getSpacedPoints(o),c=e.relief??1,l=e.lean??.19,u=e.tone??.36,d=i+1+2,f=new Float32Array((o+1)*d*3),p=new Float32Array((o+1)*d*2),m=new Float32Array((o+1)*d*3),h=a.getLength(),g=0;for(let t=0;t<=o;t++){let a=s[Math.max(0,t-2)],_=s[Math.min(o,t+2)],v=s[t],y=_.x-a.x,b=_.z-a.z,x=Math.hypot(y,b)||1,S=b/x,C=-y/x,w=t/o*h,T=n*(e.profile?.(v.x,v.z)??1)*(.8+.34*gk(w/38,1,r+8))+_k(w/9,2,r+9)*7+gk(w/3,3,r)*2.5;for(let t=0;t<d;t++,g++){let n=Math.min(1,t/i),a=Math.max(0,t-i),o=a?T+(a===1?2:-3):-3+(T+3)*n**1.22,s=Math.min(o,T),d=eM(w,s,r)*c*(.45+.55*vk(-3,14,s))-s*l+3*Math.exp(-Math.max(s,0)/5)-a*(e.cap??14);f.set([v.x+S*d,o,v.z+C*d],g*3),p.set([w,s],g*2);let[h]=Ej(w,s,r),_=X(h,5,r),y=.72+.5*gk(w/9,s/60,r+6),b=u*(.8+.38*_)*y,x=(X(h,6,r)-.4)*.16;t>=i?m.set([b*.62,b*.72,b*.42],g*3):m.set([b*(1.02+x),b,b*(.96-x)],g*3)}}let _=[];for(let e=0;e<o;e++)for(let t=0;t+1<d;t++){let n=e*d+t,r=n+1,i=n+d,a=i+1;_.push(n,r,i,r,a,i)}let v=new wo;return v.setAttribute(`position`,new so(f,3)),v.setAttribute(`uv`,new so(p,2)),v.setAttribute(`color`,new so(m,3)),v.setIndex(_),v.computeVertexNormals(),v.userData={cols:o,total:d,rows:i},v}var nM=[[-18,3,-60],[0,2,-230],[0,30,-210],[0,2,-130],[20,3,-58],[36,3,-40],[36,3,0],[34,3,19],[0,4,33],[-6,4,-30],[6,12,8],[0,45,-60],[0,45,25],[-26,3,-80],[14,25,-110]].map(([e,t,n])=>new G(e,t,n));function rM(e){let t=new G,n=new G;eA(e,(e,r,i)=>{t.subVectors(r,e).cross(n.subVectors(i,e));let a=t.length()*2;return nM.some(r=>n.subVectors(r,e).dot(t)>-a)})}var iM=[[47,60],[45,38],[43,20],[42,4],[42,-12],[43,-28],[42,-44],[39,-58],[36,-72],[37,-92],[46,-112]];function aM(){return[{name:`west-headland`,spec:{path:[[-150,-52],[-96,-50],[-62,-40],[-42,-28],[-33,-14],[-31,8],[-32,34],[-31,62]],height:92,seed:11,step:1.4,rows:46,relief:.8,profile:e=>.6+.4*vk(-150,-50,e)}},{name:`closed-end`,spec:{path:[[-37,44],[-31,62],[-26,88],[-6,104],[20,104],[40,88],[47,60],[54,42]],height:104,seed:12,step:2.3,rows:30,relief:.8,profile:(e,t)=>t>60?1.1:1}},{name:`east-wall`,spec:{path:[...iM,[80,-128]],height:104,seed:13,step:1.3,rows:50,relief:.62}},{name:`west-slab-2`,spec:{path:[[-150,-268],[-86,-262],[-40,-250],[-23,-226],[-21,-196],[-33,-177],[-60,-171],[-150,-166]],height:108,seed:21,step:2.6,rows:32,profile:e=>(.04+.96*vk(-90,-50,e))*(.86+.14*vk(-22,-44,e)),cap:5}},{name:`east-slab-2`,spec:{path:[[130,-164],[66,-168],[38,-178],[27,-200],[30,-232],[56,-252],[130,-258]],height:118,seed:22,step:2.8,rows:30}},{name:`west-slab-3`,spec:{path:[[-210,-420],[-90,-414],[-36,-400],[-24,-368],[-36,-340],[-90,-330],[-210,-326]],height:112,seed:23,step:3.6,rows:26,lean:.15,profile:e=>.03+.97*vk(-185,-60,e),cap:4}},{name:`east-slab-3`,spec:{path:[[180,-322],[80,-328],[38,-342],[24,-372],[40,-410],[180,-430]],height:122,seed:24,step:4,rows:24,lean:.15}},{name:`far-stack`,spec:{path:[[-480,-420],[-400,-436],[-300,-430],[-196,-410],[-160,-372],[-220,-345],[-400,-335],[-480,-352]],height:92,relief:.5,cap:21,seed:25,step:6,rows:16,profile:e=>.03+(.62*vk(-150,-235,e)+.3*vk(-255,-310,e))*vk(-470,-350,e)}}]}function oM(e,t,n,r=0){let{cols:i,total:a,rows:o}=e.userData,s=e.getAttribute(`position`),c=(e,t)=>new G().fromBufferAttribute(s,e*a+t),l=1,u=1e9;for(let e=1;e<i;e++){let r=c(e,3),i=(r.x-t)**2+(r.z-n)**2;i<u&&(u=i,l=e)}let d=c(l,o-1).sub(c(l,o+1)).setY(0).normalize(),f=c(l,o),p=[],m=[],h=[];for(let e=o;e>=0;e--){let t=0,n=-1e9;for(let r=-1;r<=1;r++){let a=c(Math.min(i,Math.max(0,l+r)),e);t=a.y,n=Math.max(n,(a.x-f.x)*d.x+(a.z-f.z)*d.z)}if(m.push(n+.3),h.push(t),t<=r)break}let g=m.length,_=m.map((e,t)=>{let n=e;for(let e=0;e<=t;e++)for(let r=t;r<g;r++)e!==r&&(n=Math.max(n,m[e]+(m[r]-m[e])*(h[e]-h[t])/(h[e]-h[r])));return n});for(let e=0;e<6;e++)for(let e=1;e+1<g;e++)_[e]=Math.max(_[e],(_[e-1]+_[e+1])/2+.02);return _.forEach((e,t)=>p.push(new G(f.x+d.x*e,Math.max(h[t],r-.2),f.z+d.z*e))),{line:p,out:d}}var sM=1.6,cM=e=>[e*2.75,e*2.35,e*1.85],lM=new G(28,4.1,5);function uM(e,t,n,r,i,a){let o=sM;t.tint(Q.timber),e.tint(Q.grey),t.span(15,1.25,-6,35.5,1.55,20,.12);for(let e=15.25;e<35.5;e+=.5)t.box(e,1.54,7,.46,.06,26,cM(.1+.03*Math.sin(e*7.3)),0,!1);a.span(15,1.1,-6,35.5,o,20,`wood`),t.span(14.8,1,-6.1,15.05,1.7400000000000002,20.1,.13),t.span(15,1,19.9,35.5,1.7400000000000002,20.15,.13);for(let e=-5;e<=20;e+=4.1)for(let n of[15.1,21,27,33])t.cyl(n,-2,e,.24,3.4,.09,8);for(let e=-5;e<=20;e+=4.1)t.cyl(14.75,-2,e,.2,4.4,.1,8);for(let t of[-3,3,11,17])e.cyl(15.7,o,t,.17,.5,.1,8),e.cyl(15.7,2.02,t,.25,.12,.12,8),a.cyl(15.7,o,t,.24,.54,`metal`,6);dM(e,a,[6.3,Z,(oj[0]+oj[1])/2],[15.3,o,7],1.7),dM(e,a,[6.05,Z,(sj[0]+sj[1])/2],[14.6,1.5,-17],1.7),t.span(14.5,1.32,-18.4,18.2,1.5,-15.6,.15),a.span(14.5,1.1,-18.4,18.2,1.5,-15.6,`wood`);for(let e of[14.7,16.6])for(let n of[-18.1,-15.9])t.cyl(e,-1.5,n,.16,3,.09,7);for(let[e,n]of[[[6.3,3.9,24],[15.7,2,17]],[[6.4,3.9,-6],[15.7,2,-3]],[[4.8,4.8,-26],[17.9,2.25,-22.4]]])fM(t,e,n);pM(t,e,n,a),e.tint(Q.sand).container(18.1,o,13.4,3.4,0,.14),a.box(18.1,o,13.4,3.4,2.55,2.4,`metal`),e.tint(Q.teal).container(32.2,o,13.4,6.1,Math.PI/2,.15),e.tint(Q.clay).container(32.3,4.15,13.9,6.1,Math.PI/2-.05,.13),e.tint(Q.cream),a.box(32.2,o,13.4,2.4,5.1,6.1,`metal`);let s=new nd(1.05,3.4,6,16).rotateX(Math.PI/2);e.tint(Q.grey).add(s,.2,{x:33.35,y:2.95,z:.6},o),e.box(33.35,o,-.8,1.8,.7,.3,.1),e.box(33.35,o,2,1.8,.7,.3,.1),a.box(33.35,o,.6,1.3,2.38,4.6,`metal`),a.box(33.35,o,.6,2.1,1.75,5,`metal`);let c=(e,n,r,i,s,c=0,l=1)=>_j(t,a,e,n,r,i,s,c,o,l);c(19.6,3,1.7,1.1,1.2,.15),c(22.85,.4,1.8,1.1,1.3,-.05),c(20.2,-4.2,1.5,1.95,1.5,.08),c(25.2,9.9,1.5,1.1,1.2,.2),c(26.6,-3.2,1.7,1.1,1.2,.05),c(17.6,.6,1.4,1.1,1.4,-.1),c(28.4,11.9,1.3,1.1,1.3,.3),c(17.4,9.6,1.4,1.1,1.4,0,.85),e.tint(Q.slate);for(let[t,n]of[[24.1,-.2],[24.7,.4],[30.4,-1.2],[31,-1.8],[17.1,17.8],[17.9,18.1]])e.cyl(t,o,n,.32,.92,.15,12);a.box(24.4,o,.1,1.2,.92,1.2,`metal`),a.box(30.7,o,-1.5,1.2,.92,1.2,`metal`),a.box(17.5,o,17.95,1.5,.92,1,`metal`),e.tint(Q.buff),e.bar([17.2,o,-4.2],[17.2,11,-4.2],.17,.1,8,.1),e.bar([17.2,10.7,-4.2],[18.9,11.1,-3.6],.07,.1,5),e.bar([17.2,9,-4.2],[18.5,10.9,-3.7],.04,.1,4),e.box(19,10.959999999999999,-3.55,.8,.16,.42,.1,.3,!1),n.box(19,10.879999999999999,-3.55,.62,.08,.3,fj,.3,!1),a.cyl(17.2,o,-4.2,.2,6,`metal`,6),e.bar([16.4,o,18.6],[16.4,13.5,18.6],.32,.1,8,.24),e.bar([16.4,13.2,18.6],[23.5,16.5,15.5],.2,.1,6,.1),e.bar([16.4,13.2,18.6],[14,12.4,19.6],.22,.1,6),e.bar([16.4,15.4,18.6],[23.5,16.5,15.5],.03,.08,3),e.bar([16.4,13,18.6],[16.4,15.4,18.6],.12,.1,6),e.bar([23.4,16.4,15.5],[23.4,10.5,15.5],.03,.08,3),a.cyl(16.4,o,18.6,.36,8,`metal`),mj(r,i,[17.2,9.2,-4.2],[25,6.199999999999999,5],1,9),mj(r,i,[25,6.199999999999999,5],[16.4,10.5,18.6],1.3,11)}function dM(e,t,n,r,i){t.ramp(r,n,i,`metal`,.16);let a=Math.hypot(r[0]-n[0],r[1]-n[1]),o=Math.atan2(r[1]-n[1],r[0]-n[0]);e.add(new td(a,.1,i),.17,{x:(n[0]+r[0])/2,y:(n[1]+r[1])/2-.05,z:n[2],rz:o});let s=Math.round(a/.45);for(let t=1;t<s;t++)e.add(new td(.05,.04,i),.2,{x:n[0]+(r[0]-n[0])*t/s,y:n[1]+(r[1]-n[1])*t/s+.01,z:n[2],rz:o});for(let a of[-1,1]){let o=n[2]+a*i/2;e.bar([n[0],n[1]-.14,o],[r[0],r[1]-.14,o],.11,.12,4),e.rail([[n[0],n[1],o],[r[0],r[1],o]],1.05,.17,1.4);for(let e=0;e<6;e++){let i=n[0]+(r[0]-n[0])*e/6,a=n[0]+(r[0]-n[0])*(e+1)/6,s=n[1]+(r[1]-n[1])*(e+1)/6;t.wall([[i,o],[a,o]],s-.2,32-s+.2,`metal`,!0,.06)}}}function fM(e,t,n){let r=t;for(let i=1;i<=7;i++){let a=i/7,o=[t[0]+(n[0]-t[0])*a,t[1]+(n[1]-t[1])*a-Math.sin(a*Math.PI)*.8,t[2]+(n[2]-t[2])*a];e.bar(r,o,.045,.12,4),r=o}}function pM(e,t,n,r){let i=e.tint([.6,.33,.165]),a=sM,o=(e,t,n,o,s,c,l=.15)=>{i.span(e,a+t,n,o,a+s,c,l,t===0),r.span(e,a+t,n,o,a+s,c,`wood`)};o(25,0,2,25.16,3,4.2),o(25,2.25,4.2,25.16,3,5.8),o(25,0,5.8,25.16,3,8),o(25,0,2,26,3,2.16),o(26,0,2,27.6,1.05,2.16),o(26,2.1,2,27.6,3,2.16),o(27.6,0,2,28.4,3,2.16),o(28.4,2.25,2,30,3,2.16),o(30,0,2,31,3,2.16),o(25,0,7.84,27,3,8),o(27,0,7.84,29,1.05,8),o(27,2.1,7.84,29,3,8),o(29,0,7.84,31,3,8),o(30.84,0,2,31,3,8);for(let e=2.4;e<8;e+=.6)(e<4.1||e>5.9)&&i.box(24.97,a,e,.07,3,.08,.17);for(let e=25.4;e<31;e+=.6)(e<25.95||e>30.05)&&i.box(e,a,1.97,.08,3,.07,.17),(e<26.95||e>29.05)&&i.box(e,a,8.03,.08,3,.07,.17);i.span(24.94,a,4.08,25.05,3.95,4.2,Q.cream),i.span(24.94,a,5.8,25.05,3.95,5.92,Q.cream),i.span(24.94,3.85,4.08,25.05,3.97,5.92,Q.cream);let s=.5,c=3.55,l=c/Math.cos(s),u=4.6+Math.tan(s)*c-.28;for(let e of[-1,1])i.add(new td(7.2,.14,l),[.17,.115,.09],{x:28,y:u-Math.tan(s)*c/2,z:5+e*c/2,rx:e*s});for(let e of[25.02,30.82]){let t=new cf([new W(-3,0),new W(3,0),new W(0,Math.tan(s)*3+.1)]);i.add(new yp(t,{depth:.16,bevelEnabled:!1}).rotateY(Math.PI/2),.13,{x:e,y:4.55,z:5})}i.span(25,4.54,2,31,4.6,8,.1),r.span(25,4.55,2,31,4.6+.1,8,`wood`);let d=u+.08,f=d-Math.tan(s)*c;for(let e of[-1,1])r.ramp([28,f,5+e*c],[28,d,5],7.2,`wood`,.14);i.box(28,d-.06,5,7.3,.12,.36,[.2,.14,.11],0,!1),r.cyl(29.6,5.1,6.6,.16,2.2,`metal`,6),r.cyl(30.2,4.6+.6,3.4,.09,6,`metal`,5),t.tint(Q.grey),t.cyl(29.6,4.6,6.6,.14,2.6,.08,8),t.cyl(29.6,7.1,6.6,.22,.14,.09,8),t.bar([30.2,4.6+.6,3.4],[30.2,13,3.4],.07,.1,5,.03);for(let e of[8,9.2,10.3])t.bar([29.5,a+e,3.4],[30.9,a+e,3.4],.025,.1,3);t.bar([30.2,10.6,3.4],[25.4,4.8,2.2],.02,.08,3),t.bar([30.2,10.6,3.4],[30.8,4.8,8],.02,.08,3),i.box(30.2,a,5.4,.9,.95,3,Q.timber),r.box(30.2,a,5.4,.9,.95,3,`wood`),i.box(24.72,4.220000000000001,5,.5,.08,.5,.1,0,!1),n.add(new Tp(.15,10,8),fj,{x:24.62,y:4.1,z:5}),n.add(new Tp(.13,10,8),fj,{x:lM.x,y:4.220000000000001,z:lM.z})}var mM={x:-44,z:-120,top:14},hM=[[-64,24],[-58,17],[-52,14.6],[-46,14.8],[-40,14.2],[-33,16.2],[-26,17.6],[-20,15.2],[-14,14.6],[-8,16.5],[0,20]];function gM(e){if(e<=hM[0][0])return hM[0][1];for(let t=0;t+1<hM.length;t++){let[n,r]=hM[t],[i,a]=hM[t+1];if(e<=i)return yk(r,a,vk(n,i,e))}return hM[hM.length-1][1]}var _M=[[19.6,-25.4,1.25],[25.2,-27,1.9],[27.6,-16.8,1.25],[31.3,-29,1.5],[18.6,-51,1.2],[21.6,-41.8,1.7],[28.4,-44.2,1.3],[38.9,-10.9,1.9]],vM=[],yM=e=>vM[e]??=Math.min(...[0,1,2,3,4,5].map(t=>xM(_M[e][0]+Math.cos(t*1.047)*_M[e][2]*.9,_M[e][1]+Math.sin(t*1.047)*_M[e][2]*.9)));function bM(e,t){let n=xM(e,t);for(let r=0;r<_M.length;r++){let[i,a,o]=_M[r],s=Math.hypot(e-i,t-a);s<o*1.7&&(n=yk(n,yM(r),vk(o*1.7,o*.95,s)))}return n}function xM(e,t){let n=e-gM(t),r=n<0?n*.55:.95*Math.tanh(n/2.6)+.06*n;r+=(gk(e/6.5,t/6.5,41)-.5)*.7*vk(0,4,n),r+=(_k(e/3.1+t/9,t/4.2,42)-.5)*.26*vk(-1,3,n),r+=1.15*Math.exp(-((e-28)**2+(t+33.4)**2)/15),r+=.35*Math.max(0,e-35.5)**1.35;let i=vk(-12.5,-6.2,t)*vk(15.5,18,e);r=yk(r,1.6,i),t>-6&&(r-=(t+6)*.9*(1-vk(34,38,e)));let a=1-vk(1.6,4.6,Math.hypot(e-17.6,t+17));return yk(r,1.5,a)}function SM(e,t,n,r,i,a,o,s,c=.2,l=!1){let u=new Sp(1,s),d=u.getAttribute(`position`),f=new Float32Array(d.count*2),p=new Float32Array(d.count*3),m=new G;for(let u=0;u<d.count;u++){m.fromBufferAttribute(d,u).normalize();let h=1.12;for(let e=0;e<9;e++){let t=X(e,o,3)*6.283,n=(X(e,o,4)-.35)*1.5,r=Math.cos(t)*Math.cos(n),i=Math.sin(n),a=Math.sin(t)*Math.cos(n),s=m.x*r+m.y*i+m.z*a;s>.05&&(h=Math.min(h,(.72+.25*X(e,o,5))/s))}h*=.94+.13*gk(m.x*3+o,m.y*4+m.z*3,o),s>1&&(h*=1-.1*_k(m.x*2.3+m.z*1.1+o,m.y*2.1-m.z*.8,o+5)**3-.045*_k(m.x*5.1+o,m.y*4.7+m.z*3.9,o+6)**2),l&&m.y*h>.74&&(h=(.74+(m.y*h-.74)*.12)/m.y);let g=m.x*h*r,_=m.y*h*i,v=m.z*h*a;d.setXYZ(u,e+g,t+_,n+v),f.set([g*.8+v*.6+e,t+_+(v*.8-g*.6)*.75+n],u*2);let y=c*1.25*(.62+.38*vk(-.35,.45,m.y)),b=X(o,7,2)*.1;p.set([y*(.98+b),y,y*(1-b)],u*3)}return u.setAttribute(`uv`,new so(f,2)),u.setAttribute(`color`,new so(p,3)),u.setIndex(Array.from({length:d.count},(e,t)=>t)),u.computeVertexNormals(),s>1&&TM(u),u}var CM=[[-3.6,9.5,30,2.1],[3.4,16,21.5,2.3],[4.2,13.6,-7.4,2],[22.4,12.6,16.6,2.5],[29.2,17,13,2.3],[22,14.4,-11,2.6]];function wM([e,t,n,r],i,a){let o=r*.62,s=t-o*.76,c=SM(e,s,n,r,o,r,i,a,.2,!0),l=c.getAttribute(`position`),u=c.getAttribute(`color`),d=c.getAttribute(`normal`);for(let r=0;r<l.count;r++){let i=Math.min(Math.max((s-l.getY(r))/o,0),1),a=1-.62*i**1.4,c=vk(.55,.9,d.getY(r))*vk(t-.5*o,t-.15*o,l.getY(r));l.setXYZ(r,e+(l.getX(r)-e)*a,l.getY(r)-i*i*o*1.3,n+(l.getZ(r)-n)*a),u.setXYZ(r,u.getX(r)*(1-c)+.15*c,u.getY(r)*(1-c)+.18*c,u.getZ(r)*(1-c)+.07*c)}return c}function TM(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=new Map;for(let e=0;e<t.count;e++){let n=`${Math.round(t.getX(e)*200)},${Math.round(t.getY(e)*200)},${Math.round(t.getZ(e)*200)}`,i=r.get(n);i?i.push(e):r.set(n,[e])}let i=Float32Array.from(n.array);for(let e of r.values())for(let t of e){let r=0,a=0,o=0;for(let n of e)i[t*3]*i[n*3]+i[t*3+1]*i[n*3+1]+i[t*3+2]*i[n*3+2]>.62&&(r+=i[n*3],a+=i[n*3+1],o+=i[n*3+2]);let s=Math.hypot(r,a,o)||1;n.setXYZ(t,r/s,a/s,o/s)}}var EM=[[23,-13.5,1.5,1.15,1.2,`low`],[32.2,-16,1.7,2.4,1.5,`tall`],[20.8,-21.5,1.4,1.2,1.1,`low`],[26,-21.5,1.3,1.2,1.3,`low`],[30.8,-21.2,1.7,2.6,1.6,`tall`],[22.2,-28.5,1.5,1.2,1.2,`low`],[24.6,-33.2,1.4,1.3,1.1,`low`],[18.6,-31.2,1.1,2.3,1.2,`tall`],[23.6,-45.5,1.5,1.25,1.2,`low`],[29.8,-47.5,1.9,2.6,1.7,`tall`],[23.4,-50.4,1.2,1.15,1.1,`low`],[25.4,-53,1.7,2.3,1.4,`tall`],[34.8,-14.6,1.5,3.3,1.5,`tall`]],eN=e=>eA(e,(e,t,n)=>{let r=e=>e.y<bM(e.x,e.z)-.3||e.y<-1.3;return!(r(e)&&r(t)&&r(n))});function tN(e,t,n,r){n.raw(eA(nN(10,-66,48,120,.75,!0),(e,t,n)=>Math.max(e.y,t.y,n.y)>-1.3&&![e,t,n].every(e=>e.x>15.6&&e.x<35&&e.z>-5&&e.z<19.4)));let i=nN(14,-62,24,60,1,!1);r.add(i,`rock`);let a=100;for(let[t,n,i,o,s,c]of EM){let l=bM(t,n)+(c===`tall`?o*.35:0);e.raw(eN(SM(t,l,n,i,o,s,a,4,.19,!0))),r.add(SM(t,l,n,i*.97,o,s*.97,a,3,.2,!0),`rock`),a++}e.cast(!1),CM.forEach((t,n)=>{e.raw(wM(t,700+n,4)),r.add(wM(t,700+n,3),`rock`)}),e.cast(!1);for(let t=0;t<34;t++){let n=-62+t*2.6+X(t,1,8)*1.5,r=1.2+X(t,2,8)*2.4,i=38.6+X(t,3,8)*3;e.raw(eN(SM(i,bM(Math.min(i,40),Math.min(n,-6))*.5+.6,n,r*1.2,r,r,200+t,r>2.4?3:2,.17)))}for(let t=0;t<26;t++){let n=-63+t*2.1,r=.4+X(t,5,8)**2*1.5,i=gM(n)-.8-X(t,6,8)*3;Math.abs(n+17)<2.5||n<-44||n>-9||e.raw(eN(SM(i,-.1,n,r*1.3,r,r,300+t,2,.13)))}for(let t=0;t<210;t++){let n=Math.floor(t/9),r=18+X(n,1,9)*17,i=-57+X(n,2,9)*48,a=r+(X(t,3,9)-.5)*4.5,o=i+(X(t,4,9)-.5)*4.5,s=.07+.24*X(t,5,9)**3;a<gM(o)-.5||a>38||Math.hypot(a-17.6,o+17)<3.4||e.raw(SM(a,bM(a,o)+s*.25,o,s*1.35,s*.8,s,500+t,+(s>.14),.14+.12*X(t,6,9)))}iN(t,r),t.cast(!1);let o=mM;t.raw(rN([[o.x,-4,o.z,11],[o.x+.6,4,o.z,8.6],[o.x-.3,10,o.z,6.6],[o.x,o.top-1,o.z,5.2],[o.x,o.top,o.z,.1]],405,22,20,.2));for(let[e,n,r,i,a]of[[7,-110,6,36,401],[-14,-152,9,27,402],[21,-86,4.5,15,403],[13,-150,9,48,404]])aN(t,e,n,r,i,a)}function nN(e,t,n,r,i,a){let o=new wp(n*i,r*i,n,r).rotateX(-Math.PI/2).translate(e+n*i/2,0,t+r*i/2),s=o.getAttribute(`position`),c=new Float32Array(s.count*3),l=new Float32Array(s.count*3);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getZ(e),r=bM(t,n);s.setY(e,r+(a?(_k(t/1.3+n/5,n/1.7,43)-.5)*.07:0));let i=0,o=0;_M.forEach(([e,r,a],s)=>{let c=1-Math.hypot(t-e,n-r)/(2*a);c>i&&(i=c,o=+(s===_M.length-1))});let u=9;for(let[e,r,i,,a]of EM)u=Math.min(u,Math.hypot((t-e)/i,(n-r)/a)*Math.min(i,a)-Math.min(i,a));for(let[e,r,i]of[[17.4,-37.7,2.9],[34.2,-38,4.2]])u=Math.min(u,Math.hypot(t-e,n-r)-i);let d=.72*Math.exp(-(((r-.72)/.16)**2))+.6*Math.exp(-(((r-1.55)/.08)**2))*gk(t/4,n/7,47);c.set([i,Math.max(d,.62*Math.exp(-Math.max(u,0)*1.1),.8*vk(35,38,t),.55*Math.exp(-(((i-.36)/.09)**2))),o*vk(.1,.4,i)],e*3);let f=(.8+.32*gk(t/5,n/5,45))*(1-.5*Math.exp(-Math.max(u,0)*1.6)),p=gk(t/9,n/9,46)*.06;l.set([f*(.46+p),f*.375,f*(.275-p*.5)],e*3)}return o.deleteAttribute(`uv`),o.setAttribute(`aGround`,new so(c,3)),o.setAttribute(`color`,new so(l,3)),o.computeVertexNormals(),o}function rN(e,t,n,r,i){let a=new bd(e.map(([e,t,n])=>new G(e,t,n))),o=[],s=[],c=[],l=[],u=new G,d=new G,f=new G(0,0,1),p=new G;for(let l=0;l<=n;l++){let m=l/n,h=m*(e.length-1),g=Math.min(e.length-2,Math.floor(h)),_=yk(e[g][3],e[g+1][3],vk(0,1,h-g));a.getPoint(m,p),a.getTangent(m,u),d.crossVectors(f,u).normalize();for(let e=0;e<=r;e++){let n=e%r/r*Math.PI*2,a=Math.cos(n),l=Math.sin(n),u=p.x+d.x*a*_,f=p.y+d.y*a*_,m=p.z+l*_,h=(_k((u+m*1.3)/3.4+f*.05,f/11,t)-.5)*.62+(_k((u-m)/1.3,f/4.5,t+1)-.5)*.26+(gk(u/5,f/5+m/5,t+2)-.5)*.5,g=f/2.3+(u+m)*.06+gk(u/6,f/7,t+4)*1.4,v=g-Math.floor(g),y=(X(Math.floor(g),8,t)-.5)*.1+.07*(vk(.1,.85,v)-vk(.85,1,v)),b=_*(1+h*.5+y)*(1+.16*Math.abs(a)**6);o.push(p.x+d.x*a*b,p.y+d.y*a*b,p.z+l*b*.9),s.push(e/r*_*6.28+u*.1,f);let x=Math.floor(f/2.3+(u+m)*.06+gk(u/6,f/7,t+4)*1.4),S=(X(x,6,t)-.4)*.16,C=i*1.7*(.78+.4*X(x,5,t))*(.8+.4*gk(u/3,f/6,t+3));c.push(C*(1.02+S),C,C*(.96-S))}}let m=r+1;for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*m+t,r=n+1,i=n+m,a=i+1;l.push(n,r,i,r,a,i)}let h=new wo;return h.setAttribute(`position`,new J(o,3)),h.setAttribute(`uv`,new J(s,2)),h.setAttribute(`color`,new J(c,3)),h.setIndex(l),h.computeVertexNormals(),h}function iN(e,t){e.raw(rN([[17.2,-2,-37.5,3],[17.6,3,-37.7,2.5],[18.4,8.5,-38,2.2],[21.4,13.6,-38.2,2.5],[26.4,15,-38.4,2.9],[31.2,12.6,-38.4,3.3],[33.8,6.5,-38,3.6],[34.8,-2,-37.6,4.4]],61,56,28,.2)),t.cyl(17.4,-1,-37.7,2.75,10,`rock`,9),t.cyl(34.2,-1,-38,4,10,`rock`,9),t.box(25.8,10.5,-38,17,5,4.6,`rock`)}function aN(e,t,n,r,i,a){e.raw(rN([[t,-3,n,r*1.3],[t+r*.16,i*.22,n,+r],[t-r*.05,i*.5,n,r*.86],[t-r*.18,i*.76,n,r*.62],[t+r*.05,i*.93,n,r*.42],[t+r*.12,i,n,.05]],a,34,18,.17))}function oN(e){return e.ship.tint(null).cast(!1),e.dock.tint(null).cast(!1),e.wood.tint(null),sN(e.wood),cN(e),lN(e),dN(e),fN(e),mN()}function sN(e){let t=Z+.007,n=[.62,.58,.5],r=[.66,.42,.1],i=(n,r,i,a,o,s)=>{let c=new wp(o,Math.hypot(i-n,a-r)).rotateX(-Math.PI/2),l=c.getAttribute(`position`),u=new Float32Array(l.count*4);for(let e=0;e<l.count;e++)u.set([l.getX(e),l.getZ(e),99,99],e*4);c.setAttribute(`aFace`,new so(u,4)),e.add(c,s,{x:(n+i)/2,y:t,z:(r+a)/2,ry:Math.atan2(i-n,a-r)})};e.cast(!1);for(let e of[-1,1])i(e*2.2,-17.1,e*2.2,-9.7,.12,r);for(let e of[-17.1,-9.7])i(-2.26,e,2.26,e,.12,r);for(let e=0;e<9;e++)for(let t of[-17.55,-9.25])i(-2+e*.5,t-.22,-1.75+e*.5,t+.22,.14,e%2?r:n);for(let e of[-1,1])i(e*4.85,-3.6,e*4.85,13.8,.09,r);for(let e=0;e<28;e++){let t=e/28*6.283,r=(e+.93)/28*6.283,a=2.3;i(1+Math.cos(t)*a,27.3+Math.sin(t)*a,1+Math.cos(r)*a,27.3+Math.sin(r)*a,.13,n)}i(-.1,27.3,2.1,27.3,.16,n),i(1,26.2,1,28.4,.16,n),e.cast(!0)}function cN({ship:e,wood:t,sway:n,halos:r,puffs:i,col:a}){mA(e,-2.9,Z,32.5,.42,4),mA(e,5.5,Z,22.4,.3,3,[.2,.3,.33]),mA(e,-3.2,Z,25.4,.3,3),e.cast(!0),gA(e,.2,Z,32.6,1.25,.72,.6,5,!0),e.cast(!1),bA(e,.9,Z+.75,32.2,3,4),e.cast(!0),_A(e,3,Z,32.4,1.5,.95,1.1,.05,3),e.cast(!1),a.box(3,Z,32.4,1.6,.97,1.2,`wood`,.05);for(let t of[0,.4])yA(e,5.45,Z+t,28.9,1.5+t*.3,t?[.3,.17,.1]:void 0);a.box(5.45,Z,28.9,.66,.78,.98,`wood`,.05),hA(e,-3.75,Z+1.75,12.12,0),e.box(3.9,Z+.5,12.1,.7,.8,.18,oA,0,!1);for(let t of[-1,1]){hA(e,t*4.62,Z+1.7,t>0?6.9:7.6,Math.PI/2);for(let n of[.22,.3])e.add(new Ep(n,.045,5,14),[.42,.3,.16],{x:t*4.66,y:Z+1.2,z:t>0?3.1:5.2,ry:Math.PI/2})}for(let t of[16,25])hA(e,6.17,Z+.62,t,Math.PI/2);e.cyl(-.7,Z,28,.15,.3,sA,9,.19),e.bar([-3,Z+.03,28.5],[-2.3,Z+.03,28.65],.025,lA,5),e.box(-1.3,Z,28.5,.5,.22,.26,oA,.4,!1);let o=new Tk;o.bar([-1.5,14.9,25.5],[-1.5,9.9,25.5],.03,lA,3),o.box(-1.5,9.4,25.5,.3,.5,.3,sA,0,!1),o.add(new Ep(.17,.05,5,10,4.4),lA,{x:-1.5,y:9.15,z:25.5}),n.raw(fA(o.merged(),pA(14.9,.035,.4))),xA(n,r,-.5,EA-.12,13.55,.3),xA(n,r,4.6,EA-.24,11.4,1.7),xA(n,r,-4.6,EA-.24,11.4,2.9),r.push({x:-2.6,y:Z+2.6,z:12.3,size:1.6,color:[1.3,.64,.24]}),i.push({at:[0,13.7,9.7],n:9,go:[7,5.5,4.2],from:.7,to:5.5,life:13,a:.3,white:0})}function lN({ship:e,wood:t,sway:n,halos:r,col:i}){let a=(e,t=.27)=>rj(e)-t,o=e=>Math.atan2(rj(e-.5)-rj(e+.5),1);for(let t of[-1,1])for(let n=-13.4;n>-33;--n){if(t>0&&n<-15&&n>-19)continue;let r=a(n,.235),i=a(n-1,.235),s=aj(n);aj(n-1),e.add(uN([t*r,Z,n],[t*i,Z,n-1],[t*i,Z+.46,n-1],[t*r,Z+.46,n],t>0),Q.teal),e.bar([t*(r-.02),Z+.49,n],[t*(i-.02),Z+.49,n-1],.035,Q.buff,4),Math.round(n*10)%20==-14||Math.round(n)%2==0?e.bar([t*(r-.03),s-.12,n],[t*(r-.42),Z,n],.045,cA,4):e.box(t*(r+.01),Z+.05,n-.5,.05,.16,.5,lA,-t*o(n),!1)}for(let[t,n]of[[1,-20.5],[1,-26.5],[-1,-22.5],[-1,-11]])hA(e,t*a(n,.34),Z+.78,n,Math.PI/2-t*o(n));for(let t of[-1,1]){let n=t*a(-31.4,.32);e.add(new Ep(.24,.08,6,12),lA,{x:n,y:Z+.62,z:-31.4,ry:Math.PI/2-t*o(-31.4)}),e.add(new rd(.22,12),[.02,.025,.03],{x:n-t*.03,y:Z+.62,z:-31.4,ry:-t*(Math.PI/2-o(-31.4))});for(let r=0;r<9;r++){let i=r/8;e.add(new Ep(.085,.028,4,6),lA,{x:t*.75+(n-t*.75)*i,y:Z+.72-.35*Math.sin(i*Math.PI),z:-28.6-2.8*i,ry:t*.6,rz:r%2?1.4:0})}e.cyl(t*.75,Z,-29.3,.06,.9,Q.slate,8),e.add(new Ep(.19,.025,5,12),oA,{x:t*.75,y:Z+.95,z:-29.3,rx:1.1})}let s=-32.75,c=rj(s)-.3;e.span(-c,Z,-32.83,c,Z+1.28,s,Q.cream),e.span(-c,Z,s,c,Z+.42,-32.73,Q.teal),e.bar([-c,Z+1.3,-32.79],[c,Z+1.3,-32.79],.06,Q.teak,6),wA(e,`HALDIS`,new G(-1.62,Z+.62,-32.735),new G(1,0,0),new G(0,1,0),.42,Q.slate);for(let t of[-1,1])for(let n=0;n<6;n++){let r=t>0?-20.6-n*.95:-25.7+n*.95,i=ij(t,r,1.75),a=ij(t,r+(t>0?-.9:.9),1.75).sub(i).normalize(),o=ij(t,r,2.45).sub(i).normalize();i.x+=t*.03,wA(e,`HALDIS`[n],i,a,o,.72,cA)}mA(e,-4.75,Z,-22.5,.32,4),mA(e,1.9,Z,-30.2,.3,3),mA(e,5.3,Z,-20,.22,2),e.cast(!0),gA(e,-4.6,Z,-10,.75,.9,.42,9,!0),e.cast(!1),bA(e,-4.3,Z+.6,-10,3,8),e.box(6.02,Z+.25,-14.4,.24,.75,.62,oA,0,!1),e.add(new Ep(.2,.05,5,12),cA,{x:5.88,y:Z+.63,z:-14.4,ry:Math.PI/2}),xA(n,r,2.4,EA-.24,-2.35,.8),xA(n,r,-1.2,EA-.24,-2.35,2.2),xA(n,r,6,EA-.24,-1.6,1.2),xA(n,r,-6,EA-.24,-1.6,3.1);for(let t of[-.6,1,3.2])e.box(t,Z+1.55,-2.03,.8,.62,.1,Q.buff,0,!1),e.box(t,Z+1.62,-2.06,.62,.48,.1,[2.2,1.15,.46],0,!1);t.box(1.9,Z+.42,-2.35,1.6,.07,.4,Q.teak,0,!1);for(let e of[1.2,2.6])t.box(e,Z,-2.35,.08,.42,.36,Q.teak,0,!1);i.box(1.9,Z,-2.35,1.6,.49,.42,`wood`);let l=new Tk;l.bar([-6.8,12.4,-18.5],[-6.8,8.7,-18.5],.025,lA,3),l.box(-6.8,8.35,-18.5,.2,.4,.2,sA,0,!1),l.add(new Ep(.12,.035,5,10,4.4),lA,{x:-6.8,y:8.2,z:-18.5}),n.raw(fA(l.merged(),pA(12.4,.05,1.9))),r.push({x:0,y:yj-.42,z:-22.7,size:2.4,color:[1.5,.74,.28]})}function uN(e,t,n,r,i){let a=new wo,o=Math.hypot(t[0]-e[0],t[2]-e[2]),s=r[1]-e[1];return a.setAttribute(`position`,new J([...e,...t,...n,...r],3)),a.setAttribute(`uv`,new J([0,0,1,0,1,1,0,1],2)),a.setAttribute(`aFace`,new J([0,0,99,99,o,0,99,99,o,s,99,99,0,s,99,99],4)),a.setIndex(i?[0,2,1,0,3,2]:[0,1,2,0,2,3]),a.computeVertexNormals(),a}function dN({dock:e,wood:t,sway:n,halos:r,puffs:i,col:a}){let o=sM,s=[1.75,.88,.34],c=(t,n,i)=>{e.box(t,o+1.02,n,.09,.98,i+.2,cA,0,!1),e.box(t-.035,o+1.12,n,.06,.78,i,s,0,!1),e.box(t-.05,o+1.12,n,.06,.78,.05,cA,0,!1),e.box(t-.05,o+1.48,n,.06,.05,i,cA,0,!1),e.box(t-.09,o+.94,n,.24,.07,i+.3,cA,0,!1),r.push({x:t-.25,y:o+1.5,z:n,size:2.4,color:[.32,.15,.05]})};c(24.94,3.1,.95),c(24.94,6.95,.95);let l=new id(.42,.42,.1,16).rotateZ(Math.PI/2);e.add(l,cA,{x:24.92,y:o+3.72,z:5}),e.add(new id(.32,.32,.12,16).rotateZ(Math.PI/2),s,{x:24.9,y:o+3.72,z:5}),r.push({x:24.6,y:o+3.72,z:5,size:2,color:[.6,.3,.11]},{x:24.5,y:o+2.5,z:5,size:2,color:[1.1,.54,.2]},{x:28,y:o+2.6,z:5,size:2.2,color:[1.2,.6,.22]}),r.push({x:23.9,y:o+.03,z:5,size:6.5,color:[.42,.21,.08],pool:!0},{x:28,y:o+.03,z:5,size:5,color:[.5,.25,.09],pool:!0});for(let e of[-1,1]){let n=3.55/Math.cos(.5);t.add(new td(.1,.26,n),cA,{x:24.38,y:o+3+1.94-.42-.97,z:5+e*1.775,rx:e*.5}),t.span(24.9,o,5+e*3-.09,24.98,o+3,5+e*3+.09,cA)}t.box(24.5,o+.42,7,.42,.07,1.5,Q.teak,0,!1);for(let e of[6.4,7.6])t.box(24.5,o,e,.36,.42,.08,Q.teak,0,!1);a.box(24.55,o,7,.42,.49,1.5,`wood`),e.cyl(24.5,o+.49,7.45,.05,.1,oA,8),bA(e,24.82,o+2.35,2.25,5,21),bA(e,24.82,o+2.35,7.85,4,22),hA(e,24.88,o+2.62,3.1,Math.PI/2);for(let e=0;e<26;e++){let n=Math.floor(e/9);t.add(new id(.085,.085,.42,7).rotateX(Math.PI/2),[.42+.14*X(e,1,3),.27+.06*X(e,2,3),.15],{x:29.35+e%9*.175+n*.087,y:o+.09+n*.15,z:8.27})}a.box(30.1,o,8.27,1.65,.5,.42,`wood`),i.push({at:[29.6,o+5.75,6.6],n:9,go:[3.2,6.5,1.6],from:.28,to:2.6,life:11,a:.42,white:.55});for(let[e,i,s]of[[15.5,5.5,1],[15.5,8.6,1],[34.9,-5.3,-1]])t.cyl(e,o,i,.085,2.5,Q.timber,7,.07),t.bar([e,o+2.42,i],[e+s*.62,o+2.5,i],.035,Q.timber,5),t.bar([e,o+2,i],[e+s*.4,o+2.46,i],.025,Q.timber,4),a.cyl(e,o,i,.1,2.5,`wood`,6),xA(n,r,e+s*.55,o+2.48,i,e+i,1.25);xA(n,r,24.55,o+2.78,8.3,2);for(let[t,n]of[[0,0],[1,.4],[2,.8]])yA(e,16.05,o+n,-.4,1.57+t*.12,t===1?[.3,.17,.1]:void 0);e.cast(!0),yA(e,16.05,o,.65,1.5),e.cast(!1),a.box(16.05,o,-.4,.66,1.18,.98,`wood`),a.box(16.05,o,.65,.66,.4,.98,`wood`),mA(e,16.3,o,11.8,.36,4),mA(e,16.25,o,3.7,.3,3),mA(e,15.8,o,15.6,.4,3,[.2,.3,.33]),e.cast(!0),gA(e,34.5,o,11.4,.62,1.3,.62,31,!0),e.cast(!1),gA(e,16,o,13.6,.55,.8,.4,33,!0,[.33,.18,.09]),bA(e,34.2,o+.7,11.8,4,34),e.cast(!0),_A(e,34.2,o,8.9,1.5,1,1.5,.1,35),e.cast(!1),a.box(34.2,o,8.9,1.6,1.03,1.6,`wood`,.1),e.box(33.5,o,4.9,.8,.26,.5,sA,.1,!1),e.box(33.52,o+.27,4.88,.8,.26,.5,aA,.2,!1),e.box(33.45,o+.54,4.95,.8,.26,.5,sA,-.05,!1),a.box(33.5,o,4.9,.84,.8,.56,`wood`,.1);for(let t of[-3.9,1.1,5,9.4,13.5,17.6])SA(e,14.62,.95,t,Math.PI/2);wA(e,`4171`,new G(16.38,o+1.7,12.75),new G(0,0,1),new G(0,1,0),.42,cA),t.box(15.55,o+.012,7,.3,.012,1.7,sA,0,!1)}function fN({dock:e,wood:t,puffs:n,col:r}){let i=pN.x,a=pN.z,o=bM(i,a);e.box(i,o-.4,a,1,.95,1,[.34,.33,.31],.3),e.cyl(i,o+.55,a,.15,.42,lA,10),e.cyl(i,o+.92,a,.24,.1,lA,10),e.add(new Ep(.18,.05,5,12),rA,{x:i,y:o+.72,z:a,rx:Math.PI/2}),r.box(i,o-.4,a,1,.95,1,`concrete`,.3),r.cyl(i,o+.55,a,.24,.47,`metal`,6);for(let[e,n,r,i,a]of[[18.4,-43.6,20.4,-45.1,.15],[30.6,-54.6,32.8,-53.4,.17],[17.9,-20.2,19.1,-19.4,.09],[32.6,-31.6,34.8,-32.8,.16],[24.2,-56.6,25.8,-57.2,.12],[21.8,-10.6,23.6,-11.4,.13]]){let o=[e,bM(e,n)+a*.6,n],s=[r,bM(r,i)+a*1.1,i],c=[(e+r)/2,(o[1]+s[1])/2+a,(n+i)/2+.12];t.bar(o,c,a*.8,[.5,.44,.36],7,a),t.bar(c,s,a,[.5,.44,.36],7,a*.55),t.bar(c,[c[0]+.3,c[1]+.5,c[2]-.35],a*.4,[.5,.44,.36],5,a*.15)}for(let[t,n]of[[19,-47.5],[31.8,-44.8],[20,-29.4]]){let r=bM(t,n);e.add(new Tp(.2,10,8),t>25?sA:oA,{x:t,y:r+.13,z:n}),e.bar([t,r+.1,n],[t+.6,r+.04,n+.3],.02,rA,3)}for(let[e,t,r]of[[15,-38.2,.5],[15.4,-28.5,.34],[13.4,-47,.3],[-2,-38.6,.3]])n.push({at:[e,.1,t],n:4,go:[.9,1.9,.7],from:.6,to:2.2,life:3.4,a:r,white:1})}var pN={x:17.9,z:-22.4};function mN(){let e=[],t=(e,t)=>EM.every(([n,r,i,,a])=>Math.hypot((e-n)/i,(t-r)/a)>1.02);for(let n=0;n<90;n++){let r=Math.floor(n/5),i=-57+X(r,1,71)*48,a=34.6+X(r,2,71)*2.6+(X(n,3,71)-.5)*2,o=i+(X(n,4,71)-.5)*2.6;Math.abs(o+38)<4.5||!t(a,o)||a<34||e.push(TA(a,bM(a,o)-.03,o,.42+.35*X(n,5,71),11,n))}EM.forEach(([t,n,r,,i],a)=>{for(let o=0;o<4;o++){let s=.6+X(a,o,72)*2.2,c=t+Math.cos(s)*r*1.08,l=n+Math.sin(s)*i*1.08;bM(c,l)>1&&e.push(TA(c,bM(c,l)-.03,l,.28+.22*X(a,o,73),8,300+a*7+o))}});for(let n=0;n<46;n++){let r=-58+X(n,1,74)*46,i=gM(r)+.7+X(n,2,74)**1.6*3.4;bM(i,r)<.22||Math.abs(r+17)<2.6||!t(i,r)||e.push(TA(i,bM(i,r),r,.6+.5*X(n,3,74),6,500+n,!0))}CM.forEach(([t,n,r,i],a)=>{for(let o=0;o<9;o++){let s=o*.7+X(a,o,75)*.5,c=i*(.55+.12*X(a,o,76));e.push(TA(t+Math.cos(s)*c,n-.06,r+Math.sin(s)*c,.3+.2*X(a,o,77),8,900+a*9+o))}});let n=T8(e,!1);return e.forEach(e=>e.dispose()),n}var hN={wet:0,rush:0,slide:0},gN=620,_N=70,vN=15;function yN(){let e=77,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=new _i,r=e=>{let n=new bg,r=new wp(2,2);return n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`)),n.setAttribute(`a`,new dl(Float32Array.from({length:e*4},t),4)),n.instanceCount=e,n},i={...Cb,uVel:{value:new G},uDrop:{value:new G},uOpen:{value:1}},a=(e,t,r,a)=>{let o=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,blending:2,uniforms:i,vertexShader:r,fragmentShader:a}));return o.name=e,o.frustumCulled=!1,o.renderOrder=13,n.add(o),o},o=r(gN);a(`rain`,o,`
    attribute vec4 a; uniform vec3 uVel, uDrop; uniform float uOpen; varying vec2 vP; varying vec3 vC;
    ${wb}
    void main() {
      vec3 box = vec3(26.0, 18.0, 26.0), c = mod(a.xyz * box + uDrop * (0.9 + 0.2 * a.w) - cameraPosition, box) - box * 0.5;
      float d = length(c);
      // The thread points along the way the drop moves past the eye, so speed makes it slant.
      vec3 past = vec3(1.6, -${vN}.0, -1.0) - uVel, dir = normalize(past), eye = c / max(d, 0.01);
      vec3 side = normalize(cross(dir, eye) + vec3(0.0001));
      vec3 w = cameraPosition + c + dir * position.y * length(past) * 0.021 + side * position.x * (0.005 + d * 0.0016);
      float to = max(dot(eye, uSunDir), 0.0);
      vC = atmoHazeG(eye, 0.6) * 0.55 + vec3(1.0, 0.7, 0.42) * (0.24 + 2.2 * to * to * to * to);
      vC *= (0.5 + 0.5 * a.w) * smoothstep(0.9, 2.6, d) * smoothstep(13.0, 8.0, d) * mix(smoothstep(6.0, 11.0, d), 1.0, uOpen);
      vP = position.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
    }`,`
    varying vec2 vP; varying vec3 vC;
    void main() { gl_FragColor = vec4(vC * (1.0 - vP.x * vP.x) * (1.0 - vP.y * vP.y) * 0.9, 1.0); }`);let s=a(`rain-rings`,r(_N),`
    attribute vec4 a; varying vec2 vP; varying vec3 vC; varying float vT;
    ${wb}
    uniform float uTime;
    void main() {
      float t = uTime * (1.1 + a.w * 0.5) + a.y * 9.0, n = floor(t); vT = t - n;
      vec2 at = fract(a.xz + vec2(n * 0.618, n * 0.382)) * 28.0;
      vec2 c = mod(at - cameraPosition.xz, 28.0) - 14.0;
      float d = length(c);
      vC = (atmoHazeG(vec3(c.x / max(d, 0.1), 0.1, c.y / max(d, 0.1)), 0.6) * 0.5 + 0.1) * smoothstep(14.0, 8.0, d) * smoothstep(16.0, 5.0, cameraPosition.y);
      vP = position.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(vec3(cameraPosition.x + c.x, 0.13, cameraPosition.z + c.y) + vec3(position.x, 0.0, position.y) * 0.42 * (0.2 + 0.8 * vT), 1.0);
    }`,`
    varying vec2 vP; varying vec3 vC; varying float vT;
    void main() { float r = length(vP), ring = smoothstep(0.62, 0.84, r) * smoothstep(1.0, 0.86, r); gl_FragColor = vec4(vC * ring * (1.0 - vT), 1.0); }`),c=new G(.05,1,.03).normalize(),l=new G,u=new G,d=new G(0,0,-1),f={point:new G,normal:new G,distance:0,surface:`rock`},p=i.uDrop.value,m=0,h=1;return{group:n,update(e,t){let n=e.player,r=e.camera;if(!n||t<=0)return;let a=(e,n,r)=>e+(n-e)*Math.min(1,r*t),g=n.velocity,_=e.quality?.tier??`medium`;o.instanceCount=_===`low`?gN*.45:_===`medium`?gN*.75:gN,i.uVel.value.lerp(g,Math.min(1,8*t)),p.set((p.x+1.6*t)%2600,(p.y-vN*t)%1800,(p.z-t)%2600),(m+=t)>.15&&(m=0,h=+!e.collision.raycast(r.position,c,30,f)),i.uOpen.value=a(i.uOpen.value,h,5),s.visible=r.position.y<16,r.getWorldDirection(l),u.set(-l.z,0,l.x).normalize();let v=Math.asin(U.clamp((d.z*l.x-d.x*l.z)*-1,-1,1))/Math.max(t,.004);d.copy(l);let y=e.state.phase===`playing`&&n.flying,b=y?g.length():0;hN.wet=a(hN.wet,h*(y?1:.45),h?.8:.5),hN.rush=a(hN.rush,U.smoothstep(b,7,26),4),hN.slide=a(hN.slide,y?U.clamp(g.dot(u)/24+v*.16,-1,1):0,7)}}}var bN=[[-10,50,46,11,5],[19,57,12,10,4],[-13,43,-40,10,4],[18,60,-62,13,5],[-42,47,-92,15,5],[16,40,-122,12,5],[-34,66,-150,20,6],[-88,58,-190,30,6],[60,72,-250,34,6],[-30,84,-330,46,6]],xN=4,SN=192,CN;function wN(){if(CN)return CN;let e=5,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=new Uint8Array(768*SN*4);for(let e=0;e<xN;e++){let r=36864,i=new Float32Array(r).fill(-9),a=new Float32Array(r).fill(-9),o=new Float32Array(r).fill(9),s=new Float32Array(r),c=new Float32Array(r),l=(e,t,n,r,l)=>{let u=e=>(e*.5+.5)*SN;for(let d=Math.max(0,Math.floor(u(t-r)));d<Math.min(SN,u(t+r));d++)for(let f=Math.max(0,Math.floor(u(e-r)));f<Math.min(SN,u(e+r));f++){let u=(f+.5)/SN*2-1-e,p=(d+.5)/SN*2-1-t,m=r*r-u*u-p*p;if(m<=0)continue;let h=Math.sqrt(m),g=d*SN+f,_=n+h;o[g]=Math.min(o[g],n-h),_>i[g]?(a[g]=i[g],i[g]=_,s[g]=s[g]*(1-l)+u/r*l,c[g]=c[g]*(1-l)+p/r*l):a[g]=Math.max(a[g],_)}},u=[];for(let e=0;e<11;e++){let e=(t()*2-1)*.55,n=.34*(1-(e/.75)**2),r=.2+t()*.14;u.push([e,-.2+t()*(n+.12),(t()-.5)*.4,r])}for(let[e,t,n,r]of u)l(e,t,n,r,1);for(let[e,n,r]of[[.45,13,.55],[.22,34,.32],[.11,80,.2]])for(let[i,a,o,s]of u)for(let c=0;c<n;c++){let n=t()*Math.PI*2,c=t()*1.6-.6,u=Math.sqrt(Math.max(0,1-c*c));l(i+Math.cos(n)*u*s*.94,a+Math.sin(n)*u*s*(Math.sin(n)<0?.6:.96),o+c*s*.9,s*e*(.6+t()*.7),r)}let d=new Float32Array(r),f=new Float32Array(r);for(let e=0;e<r;e++)i[e]>-8?(d[e]=U.smoothstep(i[e]-o[e],.02,.6),f[e]=.45+.55*U.smoothstep(i[e]-a[e],0,.05)):f[e]=1;let p=(e,t)=>{let n=e;for(let e of[1,SN]){let i=new Float32Array(r);for(let r=0;r<SN;r++)for(let a=0;a<SN;a++){let o=0,s=e===1?a:r;for(let i=-t;i<=t;i++)o+=s+i<0||s+i>=SN?0:n[r*SN+a+i*e];i[r*SN+a]=o/(2*t+1)}n=i}return n};d=p(p(d,5),3),f=p(f,2);let m=p(p(s,3),2),h=p(p(c,3),2),g=Float32Array.from({length:4096},t),_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>g[(t&63)<<6|e&63];return(c(n,r)*(1-o)+c(n+1,r)*o)*(1-s)+(c(n,r+1)*(1-o)+c(n+1,r+1)*o)*s},v=(e,t)=>_(e,t)*.5+_(e*2.1+9,t*2.1)*.28+_(e*4.3,t*4.3+5)*.15+_(e*8.7,t*8.7)*.07;for(let t=0;t<SN;t++)for(let r=0;r<SN;r++){let i=(t*768+e*SN+r)*4,a=(v(r/15,t/15)-.5)*30,o=(v(r/15+31,t/15+17)-.5)*30,s=Math.min(191,Math.max(0,Math.round(t+o)))*SN+Math.min(191,Math.max(0,Math.round(r+a))),c=v(r/11+50,t/8+3),l=U.smoothstep(d[s]*1.5-(1-c)*.62,0,.75),u=Math.min(1,Math.min(r,t,191-r,191-t)/10);n[i]=(m[s]*.5+.5)*255,n[i+1]=(h[s]*.5+.5)*255,n[i+2]=Math.min(1,f[s])*255,n[i+3]=l*u*255}}return CN=new sl(n,768,SN),CN.magFilter=u,CN.minFilter=f,CN.generateMipmaps=!0,CN.needsUpdate=!0,CN}function TN(){let e=23,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=[];bN.forEach(([e,r,i,a,o],s)=>{for(let c=0;c<o;c++){let l=o>1?c/(o-1)*2-1:0,u=a*(.78-.3*Math.abs(l))*(.85+t()*.3);n.push({p:[e+l*a*.8,r+(u-a*.6)*.35,i+(t()-.5)*a*.9,u],q:[Math.floor(t()*xN),t()<.5?-1:1,s,.85+t()*.3],d:0})}});let r=new bg,i=new wp(2,2);r.index=i.index,r.setAttribute(`position`,i.getAttribute(`position`));let a=new dl(new Float32Array(n.length*4),4),o=new dl(new Float32Array(n.length*4),4);r.setAttribute(`a`,a.setUsage(bt)),r.setAttribute(`b`,o.setUsage(bt)),r.instanceCount=n.length;let s=new bc(r,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,forceSinglePass:!0,uniforms:{...Cb,uHeaps:{value:wN()}},vertexShader:`
      attribute vec4 a, b; uniform float uTime; varying vec2 vUv2; varying vec3 vSun, vUpL, vLit, vShade, vAir; varying float vFlip, vA, vBack, vFar;
      ${wb}
      void main() {
        vec3 c = a.xyz; c.x += sin(uTime * 0.02 + b.z * 1.7) * 3.0; c.y += sin(uTime * 0.09 + b.z * 2.3) * 0.5;
        vec3 to = cameraPosition - c; float d = length(to); to /= max(d, 0.01);
        // Upright whatever way the player leans. Seen from above or below the card tips over with the eye.
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), to) + vec3(0.0001, 0.0, 0.0)), up = cross(to, right);
        vec3 w = c + (right * position.x * 1.3 * b.w + up * position.y) * a.w * 1.25;
        vUv2 = vec2((b.x + position.x * b.y * 0.5 + 0.5) / ${xN}.0, position.y * 0.5 + 0.5);
        vFlip = b.y;
        vSun = vec3(dot(uSunDir, right), dot(uSunDir, up), dot(uSunDir, to));
        vUpL = vec3(0.0, up.y, to.y);
        vBack = pow(max(dot(-to, uSunDir), 0.0), 3.0);
        vFar = smoothstep(70.0, 420.0, d) * 0.72;
        vAir = atmoHazeG(-to, 0.85);
        vLit = mix(vec3(1.12, 0.84, 0.62), vec3(1.8, 1.08, 0.6), vBack);
        vShade = mix(vec3(0.52, 0.60, 0.78), vec3(0.80, 0.60, 0.58), sqrt(vBack));
        vA = smoothstep(0.12, 1.0, d / (a.w * 1.25));
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uHeaps; varying vec2 vUv2; varying vec3 vSun, vUpL, vLit, vShade, vAir; varying float vFlip, vA, vBack, vFar;
      void main() {
        vec4 t = texture2D(uHeaps, vUv2);
        float cover = t.a * vA;
        if (cover < 0.006) discard;
        vec2 xy = (t.rg * 2.0 - 1.0) * vec2(vFlip, 1.0);
        vec3 n = vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy))));
        // Light goes round and into vapour, so it wraps; the sky fills in from above.
        float sun = clamp(dot(n, vSun) * 0.62 + 0.42, 0.0, 1.0), sky = dot(n, vUpL) * 0.5 + 0.5;
        sun *= sun * (0.4 + 0.6 * t.b);
        vec3 c = vShade * (0.4 + 0.85 * sky) * (0.6 + 0.4 * t.b) + vLit * sun;
        // With the sun behind, light comes through: most where it is thin, some everywhere.
        c += vec3(1.25, 0.74, 0.36) * sqrt(vBack) * (0.55 * smoothstep(0.35, 1.0, sky) + 0.42 * (1.0 - smoothstep(0.0, 1.0, t.a)));
        gl_FragColor = vec4(mix(c, vAir, vFar), cover * (1.0 - 0.12 * vBack));
      }`}));s.name=`clouds`,s.frustumCulled=!1,s.renderOrder=12;let c=0;return{mesh:s,update(e,t){if((c-=t)>0)return;c=.2;let r=e.position;for(let e of n)e.d=(e.p[0]-r.x)**2+(e.p[1]-r.y)**2+(e.p[2]-r.z)**2;n.sort((e,t)=>t.d-e.d),n.forEach((e,t)=>{a.set(e.p,t*4),o.set(e.q,t*4)}),a.needsUpdate=o.needsUpdate=!0}}}var EN=46,eP=60,tP=6;function nP(e,t){let n=new bg,r=new wp(2,2);n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`));let i=new Float32Array(e*4),a=new Float32Array(e*4);for(let n=0;n<e;n++)t(n,i,a);return n.setAttribute(`a`,new dl(i,4)),n.setAttribute(`b`,new dl(a,4)),n.instanceCount=e,n}function rP(e,t,n,r,i,a,o){let s=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,forceSinglePass:!0,blending:r?2:1,uniforms:i,vertexShader:a,fragmentShader:o}));return s.name=e,s.frustumCulled=!1,s.renderOrder=n,s}function iP(){let e=11,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=new _i;n.name=`wonder`;let r=new wo,i=[],a=[],o=[];for(let[e,t,n,r]of[[31,43.6,1,0],[49,57,.42,1]]){let s=i.length/3;for(let c=0;c<=96;c++)for(let l of[0,1]){let u=U.degToRad(l?t:e),d=c/96*Math.PI*2;i.push(Math.cos(d)*Math.sin(u),Math.sin(d)*Math.sin(u),Math.cos(u)),a.push(r?1-l:l,n),c<96&&l===0&&o.push(s+c*2,s+c*2+1,s+c*2+2,s+c*2+2,s+c*2+1,s+c*2+3)}}r.setAttribute(`position`,new J(i,3)),r.setAttribute(`tint`,new J(a,2)),r.setIndex(o),n.add(rP(`rainbow`,r,11,!0,{uSunDir:Cb.uSunDir,uTime:Cb.uTime},`
    attribute vec2 tint; uniform vec3 uSunDir; varying vec2 vT; varying float vUp, vAlong;
    void main() {
      vec3 f = -uSunDir, r = normalize(cross(vec3(0.0, 1.0, 0.0), f)), u = cross(f, r);
      vec3 d = r * position.x + u * position.y + f * position.z;
      vT = tint; vUp = d.y; vAlong = atan(position.y, position.x);
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + d * 62.0, 1.0);
    }`,`
    varying vec2 vT; varying float vUp, vAlong; uniform float uTime;
    float bell(float x, float m, float w) { x = (x - m) / w; return exp(-x * x); }
    /* The colours run into each other, wide and pale like light in wet air. x: 0 violet, 1 red. */
    vec3 spectrum(float x) {
      return vec3(1.0, 0.16, 0.05) * bell(x, 0.86, 0.17) + vec3(0.95, 0.62, 0.08) * bell(x, 0.64, 0.15) + vec3(0.22, 0.85, 0.24) * bell(x, 0.45, 0.16)
        + vec3(0.08, 0.5, 1.0) * bell(x, 0.26, 0.15) + vec3(0.42, 0.16, 0.85) * bell(x, 0.07, 0.15);
    }
    void main() {
      vec3 c;
      if (vT.y > 0.5) {
        float t = vT.x;
        float x = (t - 0.60) / 0.36;
        c = 2.1 * spectrum(x) + 0.3 * spectrum((t - 0.46) / 0.18) * vec3(0.8, 0.9, 1.0);
        // The air inside the bow is brighter than outside it.
        c += vec3(0.30, 0.29, 0.27) * smoothstep(0.0, 0.72, t) * smoothstep(0.98, 0.7, t);
        c *= smoothstep(1.0, 0.95, t);
      } else c = spectrum(vT.x * 1.2 - 0.1) * smoothstep(0.0, 0.15, vT.x) * smoothstep(1.0, 0.85, vT.x);
      // Showers are never even: it swells and thins along the arc, slowly.
      float wet = 0.72 + 0.2 * sin(vAlong * 2.3 + uTime * 0.05) + 0.14 * sin(vAlong * 5.1 - uTime * 0.07 + 1.3);
      gl_FragColor = vec4(c * vT.y * wet * 0.1 * smoothstep(-0.42, 0.12, vUp), 1.0);
    }`));let s=TN();n.add(s.mesh);let c={uVel:{value:new G},uFast:{value:0}};n.add(rP(`wind`,nP(EN,(e,n)=>n.set([t(),t(),t(),.5+t()*.5],e*4)),13,!0,c,`
    attribute vec4 a; uniform vec3 uVel; uniform float uFast; varying vec2 vP; varying float vA;
    void main() {
      vec3 box = vec3(30.0, 18.0, 30.0), c = mod(a.xyz * box - cameraPosition, box) - box * 0.5, dir = normalize(uVel + vec3(0.0001));
      float d = length(c);
      vec3 side = normalize(cross(dir, c + vec3(0.001, 0.002, 0.0)));
      vP = position.xy; vA = uFast * a.w * smoothstep(3.0, 6.0, d) * smoothstep(15.0, 9.0, d);
      vec3 w = cameraPosition + c + dir * position.x * (0.5 + 2.4 * uFast) + side * position.y * 0.012;
      gl_Position = vA < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(w, 1.0);
    }`,`
    varying vec2 vP; varying float vA;
    void main() { gl_FragColor = vec4(vec3(1.0, 0.88, 0.7) * vA * 0.34 * (1.0 - vP.x * vP.x), 1.0); }`));let l=nP(eP,(e,n,r)=>r.set([t(),t(),t(),t()],e*4)),u=l.getAttribute(`a`);u.setUsage(bt);let d=new Float32Array(eP).fill(9),f=new Float32Array(180),p=rP(`spray`,l,13,!1,{},`
    attribute vec4 a, b; varying vec2 vP; varying float vA;
    void main() {
      vP = position.xy; vA = max(0.0, 1.0 - a.w); vA *= smoothstep(0.0, 0.1, a.w);
      vec4 v = viewMatrix * vec4(a.xyz, 1.0);
      v.xy += position.xy * (0.12 + a.w * 0.75) * (0.5 + b.x);
      gl_Position = vA <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
    }`,`
    varying vec2 vP; varying float vA;
    void main() { float r = 1.0 - dot(vP, vP); if (r < 0.0) discard; gl_FragColor = vec4(1.0, 0.95, 0.88, r * r * vA * 0.42); }`);p.visible=!1,n.add(p);let m={uSunDir:Cb.uSunDir,uSee:{value:0}},h=[[0,.95,.3,1],[.55,.05,.1,.3],[.8,.028,.14,.9],[1.3,.1,.05,.1],[1.62,.045,.1,.6],[1.95,.17,.045,.4]];n.add(rP(`sun-glow`,nP(tP,(e,t)=>t.set(h[e],e*4)),20,!0,m,`
    attribute vec4 a; uniform vec3 uSunDir; uniform float uSee; varying vec2 vP; varying vec3 vC; varying float vGlow;
    void main() {
      vec4 s = projectionMatrix * vec4(mat3(viewMatrix) * uSunDir, 1.0);
      vec2 p = s.xy / max(s.w, 0.001);
      float on = step(0.0, s.w) * uSee * smoothstep(1.7, 0.8, max(abs(p.x), abs(p.y)));
      vP = position.xy; vGlow = a.x > 0.0 ? 0.0 : 1.0;
      vC = mix(vec3(0.45, 0.75, 1.0), vec3(1.0, 0.66, 0.34), a.w) * a.z * on;
      vec2 size = vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.0) * a.y;
      gl_Position = on < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(p * (1.0 - a.x) + position.xy * size, 0.0, 1.0);
    }`,`
    varying vec2 vP; varying vec3 vC; varying float vGlow;
    void main() {
      float r = length(vP); if (r > 1.0) discard;
      float soft = pow(1.0 - r, 2.4), ring = smoothstep(1.0, 0.86, r) * (0.55 + 0.45 * smoothstep(0.4, 0.95, r));
      gl_FragColor = vec4(vC * mix(ring, soft, vGlow), 1.0);
    }`)),n.children[n.children.length-1].material.depthTest=!1;let g=new G,_={point:new G,normal:new G,distance:0,surface:`rock`},v=0,y=0,b=0,x=0;return{group:n,update(e,t){let n=e.player,r=e.camera;if(!n||t<=0)return;let i=e.state.phase===`playing`,a=n.velocity,o=i&&n.flying?a.length():0;s.update(r,t),c.uVel.value.copy(a),c.uFast.value+=(U.smoothstep(o,9,26)-c.uFast.value)*Math.min(1,4*t),(v+=t)>.12&&(v=0,y=+!e.collision.raycast(r.position,g.copy(Cb.uSunDir.value).normalize(),240,_)),m.uSee.value+=(y-m.uSee.value)*Math.min(1,7*t);let l=+(o>5&&n.position.y<3),h=!1;x+=l*t*Math.min(90,o*4.5);for(let e=0;e<eP;e++){if(d[e]>=1&&x>=1){--x;let t=(b++%2?1:-1)*(1.3+Math.random()*1.4),r=1/Math.max(1,Math.hypot(a.x,a.z)),i=4+Math.random()*7;u.setXYZW(e,n.position.x+a.x*r*i-a.z*r*t,.05,n.position.z+a.z*r*i+a.x*r*t,0),f.set([-a.z*r*t*.9+a.x*.25,2+Math.random()*2.6,a.x*r*t*.9+a.z*.25],e*3),d[e]=0}d[e]>=1||(h=!0,d[e]+=t*1.25,f[e*3+1]-=6*t,u.setXYZW(e,u.getX(e)+f[e*3]*t,Math.max(.02,u.getY(e)+f[e*3+1]*t),u.getZ(e)+f[e*3+2]*t,Math.min(1,d[e])))}x=Math.min(x,2),p.visible=h,h&&(u.needsUpdate=!0)}}}var aP=[{id:`spawn`,title:`Spawn, aft deck`,position:[2.9,4.85,28.6],target:[-.4,8.8,0],subject:`Ship superstructure as a black mass against the sunlit canyon gap`},{id:`foredeck-entrance`,title:`Onto the foredeck`,position:[-3.5,7.85,-1.2],target:[-2,7.2,-24],subject:`Foremast with its lamp, seen from the top of the fore stair`},{id:`foredeck-fight`,title:`Foredeck fight`,position:[2.9,4.85,-15.2],target:[1.5,4.75,-25],subject:`Enemy line in front of bright haze between cargo cover`},{id:`dock-entrance`,title:`Gangway to the dock`,position:[11.4,3.94,7],target:[28,4.6,4.4],subject:`Outpost hut with its lamps, cliff behind`},{id:`dock-fight`,title:`Dock outpost fight`,position:[24.4,3.25,16.8],target:[22,3.5,-2],subject:`Enemies silhouetted between hut and containers, ship behind`},{id:`shore-entrance`,title:`Down to the shoreline`,position:[21.4,3.1,-17.4],target:[25.4,7.2,-38],subject:`Sea arch, lit from the side`},{id:`shore-fight`,title:`Shoreline fight`,position:[34.2,3.66,-24.4],target:[26.6,4.6,-36],subject:`Enemies on wet rock against the glitter path`},{id:`extraction`,title:`Extraction`,position:[17.2,2.4,-47.6],target:[15.2,3.4,-60],subject:`Extraction boat with orange beacon on the sun path`}];function oP(e,t,n){return e===`shore`?t>14.5&&t<18.2&&n>-18.4&&n<-15.6?1.5:bM(t,n):e===`dock`?sM:e===`bridge`?EA:Z}var sP=(e,t,n)=>new G(t,oP(e,t,n),n),cP=(e,t,n,r=0)=>({position:sP(e,t,n),yaw:r,area:e}),lP=(e,t,n,r,i,a)=>({position:sP(e,t,n),facing:new G(r,0,i).normalize(),crouch:a,area:e}),uP=(e,...t)=>({area:e,points:t.map(([t,n])=>sP(e,t,n))});function dP(){return{playerSpawn:cP(`aft`,2.9,28.6,.12),checkpoints:[cP(`aft`,2.9,28.6,.12),cP(`foredeck`,5.4,-3.6,.35),cP(`dock`,17.2,7,-Math.PI/2),cP(`shore`,24,-9,.1),cP(`shore`,25.5,-34,.3)],enemySpawns:[cP(`foredeck`,-1.6,-30.6,Math.PI),cP(`foredeck`,1.8,-31,Math.PI),cP(`foredeck`,-4.6,-19.4,Math.PI),cP(`foredeck`,4.6,-23,Math.PI),cP(`bridge`,0,3,0),cP(`bridge`,2.5,10.8,Math.PI),cP(`dock`,34.2,17.6,Math.PI/2),cP(`dock`,29.3,6.8,Math.PI/2),cP(`dock`,34,-4.6,Math.PI/2),cP(`dock`,19,16.6,0),cP(`shore`,32,-31.5,.6),cP(`shore`,18,-55,Math.PI),cP(`shore`,30,-52,Math.PI),cP(`shore`,34.4,-20,.8),cP(`shore`,20.4,-34.5,Math.PI)],coverPoints:[lP(`aft`,1.4,20.7,0,-1,!0),lP(`aft`,4.6,18.6,0,-1,!1),lP(`aft`,4.9,25.7,0,-1,!0),lP(`aft`,-1.4,24.5,0,-1,!0),lP(`aft`,-2.1,28.7,0,-1,!0),lP(`aft`,-4.9,24.1,0,-1,!1),lP(`foredeck`,0,-9.6,0,-1,!0),lP(`foredeck`,0,-17.3,0,1,!0),lP(`foredeck`,-2.6,-21.6,0,1,!1),lP(`foredeck`,4,-22.8,0,1,!0),lP(`foredeck`,3.6,-26.4,0,1,!0),lP(`foredeck`,-3.7,-26.1,0,1,!0),lP(`foredeck`,4.9,-13.2,0,1,!1),lP(`foredeck`,-4.9,-18,0,1,!1),lP(`foredeck`,0,-29.6,0,1,!0),lP(`foredeck`,.9,-6.1,0,-1,!0),lP(`bridge`,0,1.4,0,-1,!0),lP(`bridge`,0,6.1,0,-1,!0),lP(`bridge`,0,11.1,0,-1,!1),lP(`dock`,21,3.1,-1,0,!0),lP(`dock`,22.85,-.8,0,1,!0),lP(`dock`,20.2,-5.4,0,1,!1),lP(`dock`,17.6,-.7,0,1,!0),lP(`dock`,26.5,-4.3,0,1,!0),lP(`dock`,25.3,11,0,-1,!0),lP(`dock`,20.3,13.4,-1,0,!1),lP(`dock`,33.6,-2.4,0,1,!1),lP(`dock`,31.5,9.4,0,1,!1),lP(`dock`,17.4,10.9,0,-1,!0),lP(`dock`,24.5,3,1,0,!1),lP(`shore`,23,-15.4,0,1,!0),lP(`shore`,32,-18.4,0,1,!1),lP(`shore`,20.8,-23.2,0,1,!0),lP(`shore`,26,-23.4,0,1,!0),lP(`shore`,30.8,-23.4,0,1,!1),lP(`shore`,22.2,-30.3,0,1,!0),lP(`shore`,24.6,-34.9,0,1,!0),lP(`shore`,23.6,-47.3,0,1,!0),lP(`shore`,29.6,-50,0,1,!1),lP(`shore`,21,-38,-1,0,!1),lP(`shore`,25.4,-50.8,0,-1,!1)],patrolRoutes:[uP(`foredeck`,[-2.8,-10],[-2.8,-18.4],[0,-19.6],[2.8,-18.6],[2.8,-9.6]),uP(`foredeck`,[-1.6,-25.6],[1.8,-25.6],[1.8,-30.6],[-1.6,-30.6]),uP(`bridge`,[3.75,1],[3.75,8.4],[2,11.3],[-3,8],[-3.75,6],[-3.75,1]),uP(`dock`,[17,2],[24,5],[23.4,10],[17,10.8]),uP(`dock`,[23,-4.6],[30,-4.8],[31.8,6],[30,10]),uP(`dock`,[19,15.6],[29.6,17.6],[29.6,10.2],[24.2,10.6]),uP(`shore`,[20,-13],[32,-12],[28.4,-21],[23.6,-24.8]),uP(`shore`,[27,-33.6],[25.6,-41.6],[21.6,-47],[26.6,-48.6]),uP(`shore`,[18.4,-24.5],[20.6,-33.6],[27,-33],[29.8,-25])],pickupPoints:[cP(`aft`,-4.9,26,0),cP(`aft`,2.8,14.6,0),cP(`foredeck`,4.6,-18.8,0),cP(`foredeck`,-2.6,-28.4,0),cP(`bridge`,-2,3.4,0),cP(`dock`,28,6.8,0),cP(`dock`,30.6,18.4,0),cP(`dock`,18,3.6,0),cP(`shore`,29,-13.4,0),cP(`shore`,20.4,-26,0),cP(`shore`,30.6,-42.5,0),cP(`shore`,22,-54,0)],extraction:{position:sP(`shore`,18.9,-55.6),radius:2.6}}}function fP(e){let t=[],n=[],r=[];e.forEach((e,i)=>{let a=new G(0,1,0).cross(e.out).normalize(),o=t.length/3,s=e.line[0].y;e.line.forEach((c,l)=>{let u=l/(e.line.length-1),d=(e.top+(e.foot-e.top)*u**.8)/2;for(let r of[-1,0,1]){let o=c.clone().addScaledVector(a,r*d).addScaledVector(e.out,r===0?.35:0);t.push(o.x,o.y,o.z),n.push(r,s-c.y+i*37)}if(l)for(let e of[0,1]){let t=o+(l-1)*3+e;r.push(t,t+3,t+1,t+1,t+3,t+4)}})});let i=new wo;i.setAttribute(`position`,new J(t,3)),i.setAttribute(`uv`,new J(n,2)),i.setIndex(r);let a=new bc(i,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,uniforms:{...Cb,uNoise:{value:gO()}},vertexShader:`varying vec3 vW, vL; varying vec2 vU; varying vec4 vH;
${wb}
void main() { vU = uv; vW = position; vL = uGlowCol * 0.42 * atmoSun(position); vH = atmoVeil(cameraPosition, position); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec3 vW, vL; varying vec2 vU; varying vec4 vH; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uHazeCol;
      void main() {
        // Water speeds up as it drops: threads near the rim, torn veils lower down.
        float fall = sqrt(max(vU.y, 0.0) + 4.0) * 2.0;
        float n1 = texture2D(uNoise, vec2(vU.x * 0.21 + 0.13, fall * 0.055 - uTime * 0.42)).a;
        float n2 = texture2D(uNoise, vec2(vU.x * 0.55, fall * 0.12 - uTime * 0.78)).b;
        float edge = 1.0 - smoothstep(0.25, 1.0, abs(vU.x) + (n1 - 0.5) * 0.9);
        float a = edge * (0.40 + 0.75 * smoothstep(0.30, 0.75, n1 * 0.6 + n2 * 0.5));
        a *= mix(0.55, 1.0, smoothstep(0.0, 6.0, vW.y));
        vec3 c = uHazeCol * (0.82 + 0.35 * n2) + vL * (0.5 + n2);
        gl_FragColor = vec4(mix(c, vH.rgb, vH.a), clamp(a, 0.0, 0.94));
      }`}));return a.name=`falls`,a.renderOrder=8,a.frustumCulled=!1,a.matrixAutoUpdate=!1,a}function pP(e){let t=new bg,n=new wp(1,1);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`)),t.setAttribute(`aFrom`,new dl(new Float32Array(e.flatMap(e=>[e.x,e.y,e.z,e.len])),4)),t.setAttribute(`aShape`,new dl(new Float32Array(e.flatMap(e=>[e.w,e.a])),2)),t.setAttribute(`aTo`,new dl(new Float32Array(e.flatMap(e=>e.to?[...e.to,1]:[0,0,0,0])),4)),t.instanceCount=e.length;let r=new bc(t,new cm({transparent:!0,depthWrite:!1,fog:!1,side:2,blending:2,uniforms:{...Cb,uNoise:{value:gO()}},vertexShader:`
      attribute vec4 aFrom; attribute vec2 aShape; attribute vec4 aTo; uniform vec3 uSunDir;
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vS; varying float vE;
      void main() {
        vE = aTo.w;
        vec3 axis = aTo.w > 0.5 ? normalize(aTo.xyz - aFrom.xyz) : -uSunDir, mid = aFrom.xyz + axis * (position.y + 0.5) * aFrom.w;
        vec3 side = normalize(cross(axis, cameraPosition - mid));
        vP = vec2(position.x * 2.0, position.y + 0.5);
        vS = fract(aFrom.x * 0.37 + aFrom.z * 0.11);
        vA = aShape.y;
        vW = mid + side * position.x * aShape.x * (0.7 + 0.6 * vP.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vS; varying float vE;
      uniform float uTime; uniform sampler2D uNoise; uniform vec3 uGlowCol; uniform float uHazeAmt;
      void main() {
        float n = texture2D(uNoise, vec2(vP.x * 0.16 + vS + uTime * 0.0035, vP.y * 0.10 + vS)).a;
        // Two kinds: broad breaths of light, and clear beams with firm sides that live to the end.
        float d = distance(vW, cameraPosition), across = 1.0 - vP.x * vP.x;
        across = vE > 0.5 ? min(across * 2.2, 1.0) * (0.55 + 0.45 * n) : across * across * across * across * n * 1.1;
        float a = vA * across * min(vP.y * 4.5, 1.0) * min((1.0 - vP.y) * (vE > 0.5 ? 3.3 : 1.8), 1.0) * clamp(vE > 0.5 ? (d - 1.0) * 0.17 : (d - 4.0) * 0.05, 0.0, 1.0) * min(max(vW.y, 0.0) * (vE > 0.5 ? 1.0 : 0.33), 1.0);
        gl_FragColor = vec4(uGlowCol * a * 1.7 * min(uHazeAmt, 1.6), 1.0);
      }`}));return r.name=`shafts`,r.renderOrder=11,r.frustumCulled=!1,r}function mP(e){let t=new bg,n=[0,0,-.32,.07,0,.12,-.07,0,.12,0,0,.42],r=[0,2,1,1,2,3];for(let e of[-1,1]){let t=n.length/3;n.push(0,0,-.12,0,0,.12,e*.42,0,-.17,e*.42,0,.06,e*1.02,0,.12),r.push(t,t+1,t+2,t+2,t+1,t+3,t+2,t+3,t+4)}t.setAttribute(`position`,new J(n,3)),t.setIndex(r),t.setAttribute(`aRing`,new dl(new Float32Array(e.flat()),4)),t.instanceCount=e.length;let i=new bc(t,new cm({fog:!1,side:2,uniforms:{...Cb},vertexShader:`
      attribute vec4 aRing; uniform float uTime; varying vec3 vW; varying float vL;
      void main() {
        float seed = fract(aRing.x * 0.731 + aRing.z * 0.377 + aRing.w * 0.19), way = seed > 0.5 ? 1.0 : -1.0;
        float a = seed * 6.283 + way * uTime * (4.2 + seed) / aRing.w;
        float beat = uTime * (7.0 + seed * 2.0) + seed * 30.0;
        float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.35 + seed * 20.0));
        float span = abs(position.x);
        vec3 p = position * 1.7;
        p.y += span * (0.16 + 0.55 * sin(beat) * (1.0 - glide)) - max(span - 0.42, 0.0) * 0.35;
        p.y += p.x * way * 0.35; // banked into the turn
        vec3 fwd = vec3(-sin(a), 0.0, cos(a)) * way, right = vec3(fwd.z, 0.0, -fwd.x);
        vec3 c = aRing.xyz + vec3(cos(a) * aRing.w, sin(a * 2.0 + seed * 9.0) * 1.3, sin(a) * aRing.w);
        vW = c + right * p.x + vec3(0.0, p.y, 0.0) - fwd * p.z;
        vL = span;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`
      varying vec3 vW; varying float vL;
      ${wb}
      void main() {
        vec3 c = mix(vec3(0.52, 0.52, 0.50), vec3(0.08, 0.09, 0.10), smoothstep(0.75, 0.9, vL)) * (uHazeCol + uGlowCol * 0.4 * atmoSun(vW));
        gl_FragColor = vec4(atmoApply(c, cameraPosition, vW), 1.0);
      }`}));return i.name=`gulls`,i.frustumCulled=!1,i}function hP(e){let t=[],n=[],r=[],i=[],a=new W(.86,.5);for(let o of e){let e=t.length/3;for(let s=0;s<=12;s++)for(let c=0;c<=3;c++){let l=s/12,u=c/3;if(t.push(o.at[0]+a.x*l*o.len,o.at[1]-u*o.h*(1-l*.12),o.at[2]+a.y*l*o.len),n.push(l,u),r.push(...c===0||c===3?o.color:o.band),s<12&&c<3){let t=e+s*4+c;i.push(t,t+1,t+3+1,t+1,t+3+2,t+3+1)}}}let o=new wo;o.setAttribute(`position`,new J(t,3)),o.setAttribute(`uv`,new J(n,2)),o.setAttribute(`color`,new J(r,3)),o.setIndex(i);let s=new bc(o,new cm({fog:!1,side:2,vertexColors:!0,uniforms:{...Cb,uNoise:{value:_O()}},vertexShader:`
      uniform float uTime; varying vec3 vW, vC; varying float vF;
      void main() {
        float ph = uv.x * 7.5 - uTime * 5.2 + uv.y * 0.7, k = uv.x * 0.30;
        vW = position + vec3(-0.5, 0.0, 0.86) * sin(ph) * k + vec3(0.0, -uv.x * uv.x * 0.25 + 0.05 * sin(ph * 0.7), 0.0);
        vF = cos(ph) * uv.x; vC = color;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`
      varying vec3 vW, vC; varying float vF;
      ${wb}
      void main() {
        vec3 c = vC * (uHazeCol * (0.85 + 0.25 * vF) + uGlowCol * (0.55 + 0.35 * vF) * atmoSun(vW));
        gl_FragColor = vec4(atmoApply(c, cameraPosition, vW), 1.0);
      }`}));return s.name=`flags`,s.frustumCulled=!1,s}var gP=[{wall:`east-wall`,x:36,z:-76,top:2.6,foot:8.5},{wall:`east-wall`,x:42,z:-11,top:1.3,foot:3.6,at:1.6},{wall:`east-slab-2`,x:28,z:-206,top:4.5,foot:13}];function _P(e,t,n){n.push({x:mM.x,y:mM.top+17.7,z:mM.z,size:13,color:[1.5,.8,.34],pulse:.7});let{x:r,z:i,top:a}=mM,o=a-.8;e.tint(Q.cream),e.cyl(r,o,i,2.9,1.2,.12,18),e.bar([r,o+1,i],[r,o+17,i],2.3,.15,18,1.45),e.bar([r,o+7,i],[r,o+11,i],2,Q.clay,18,1.8),e.cyl(r,o+17,i,2.3,.35,Q.slate,18);for(let t=0;t<10;t++){let n=t*.628,a=[r+Math.cos(n)*2.15,o+17.3,i+Math.sin(n)*2.15];e.bar(a,[a[0],a[1]+1,a[2]],.05,Q.slate,4)}for(let t=0;t<6;t++){let n=t*1.047;e.bar([r+Math.cos(n)*1.15,o+17.3,i+Math.sin(n)*1.15],[r+Math.cos(n)*1.15,o+19.6,i+Math.sin(n)*1.15],.09,Q.slate,4)}t.add(new id(.8,.8,1.7,12),fj,{x:r,y:o+18.5,z:i}),e.bar([r,o+19.6,i],[r,o+21.2,i],1.6,Q.slate,18,.15),e.bar([r,o+21,i],[r,o+22.8,i],.07,Q.slate,5),e.box(r+3.6,o-.6,i+1.2,3.4,2.6,2.8,.14,.3),e.box(r+3.6,o+2,i+1.2,3.8,.3,3.2,Q.clay,.3)}function vP(e){let t=new _i;t.name=`spectacle`;let n=gP.map(t=>({...oM(e.get(t.wall),t.x,t.z,t.at),top:t.top,foot:t.foot})),r=[],i=[],a=[];n.forEach(e=>{let t=e.line[e.line.length-1],n=e.foot;r.push([t.x+e.out.x*n*.3,t.z+e.out.z*n*.3,n*.8]),a.push({at:[t.x+e.out.x*.6,Math.max(t.y,0)+.3,t.z+e.out.z*.6],n:6,go:[e.out.x*n*.7+.6,n*.55,e.out.z*n*.7],from:n*.28,to:+n,life:4.2,a:.5,white:1}),i.push({x:t.x+e.out.x*n*.5,y:n*.45,z:t.z+e.out.z*n*.5,w:n*3.4,h:n*1.7,a:.7},{x:t.x+e.out.x*n*.4,y:n*1.1,z:t.z+e.out.z*n*.4,w:n*2.6,h:n*3.2,a:.34,extra:!0})}),t.add(fP(n)),t.add(pP([{x:-74,y:46,z:-128,len:150,w:22.5,a:.2},{x:-62,y:40,z:-104,len:130,w:13.5,a:.17},{x:-84,y:58,z:-112,len:150,w:30,a:.16},{x:-52,y:52,z:-128,len:150,w:16.5,a:.18},{x:-40,y:36,z:-140,len:130,w:19.5,a:.16},{x:-60,y:66,z:-150,len:170,w:27,a:.15},{x:8,y:13.5,z:-62,len:48,w:6.9,a:.16},{x:18.6,y:9.6,z:-43,len:18.5,w:1,a:.3,to:[26.4,.8,-31.4]},{x:20.8,y:11.4,z:-43,len:20.5,w:1.7,a:.34,to:[29.4,1.2,-30.2]},{x:23.9,y:11.6,z:-43,len:20,w:.8,a:.26,to:[32.2,1.4,-31]}])),t.add(mP([[-8,27,-28,13],[-6,31,-34,17],[-12,24,-40,11],[-3,34,-22,20],[8,29,-50,15],[12,25,-58,12],[2,38,-70,24],[-24,24,-96,18],[-34,30,-108,15],[-40,38,-118,12],[20,21,-46,9],[24,26,-40,13],[-14,20,4,14],[14,30,6,16]]));let o=ej+1.8;return t.add(hP([{at:[.06,o+9.4,3.4],len:2.6,h:1.5,color:Q.slate,band:Q.cream},{at:[.06,18.2,-23.5],len:1.9,h:1,color:Q.cream,band:Q.clay}])),{group:t,feet:r,mist:i,puffs:a}}function yP(e){let t=new Tk().tint([.1,.12,.13]),n=new Tk,r=.075,i=e?.52:.94,a=e?-.3:-.1;e?(t.bar([-.13,i,.05],[-.17,.5,-.38],.1,r,8,.085),t.bar([-.17,.5,-.38],[-.17,.06,-.3],.085,r,8,.06),t.bar([.13,i,.05],[.18,.14,-.12],.1,r,8,.08),t.bar([.18,.14,-.12],[.18,.08,.34],.08,r,8,.06)):(t.bar([-.12,i,0],[-.2,.5,-.1],.105,r,8,.085),t.bar([-.2,.5,-.1],[-.21,.08,0],.085,r,8,.06),t.bar([.12,i,0],[.19,.5,.02],.105,r,8,.085),t.bar([.19,.5,.02],[.24,.08,.2],.085,r,8,.06),t.box(-.21,0,-.06,.12,.1,.3,r),t.box(.24,0,.14,.12,.1,.3,r));let o=(e,t=0)=>[0,i+e,t+a*e],s=new id(.235,.165,.56,10);s.scale(1,1,.68),t.add(s,r,{x:0,y:i+.27,z:a*.27,rx:a}),t.add(new td(.36,.36,.3),r*1.2,{x:0,y:i+.32,z:a*.32,rx:a}),t.add(new td(.3,.4,.17),r,{x:0,y:i+.33,z:a*.33+.2,rx:a});let c=o(.52),l=o(.75);t.bar([c[0]-.24,c[1],c[2]],[c[0]+.24,c[1],c[2]],.085,r,8),t.bar([-.25,c[1],c[2]],[-.3,c[1]-.25,c[2]-.12],.065,r,7),t.bar([-.3,c[1]-.25,c[2]-.12],[-.06,c[1]-.14,c[2]-.45],.055,r,7),t.bar([.25,c[1],c[2]],[.31,c[1]-.27,c[2]-.02],.065,r,7),t.bar([.31,c[1]-.27,c[2]-.02],[.1,c[1]-.16,c[2]-.2],.055,r,7),t.add(new td(.055,.1,.62),r*.7,{x:.05,y:c[1]-.1,z:c[2]-.35,ry:.12}),t.bar([0,c[1]-.08,c[2]-.62],[-.03,c[1]-.08,c[2]-.92],.017,r*.7,5),t.box(.06,c[1]-.32,c[2]-.32,.04,.18,.08,r*.7,0,!1),t.bar(o(.52),l,.065,r,7);let u=new Tp(.118,12,10);u.scale(.92,1.15,1.05),t.add(u,r,{x:l[0],y:l[1]+.02,z:l[2]-.02});let d=new Tp(.142,14,8,0,Math.PI*2,0,Math.PI*.55);d.scale(.95,1,1.12),t.add(d,r*1.3,{x:l[0],y:l[1]+.03,z:l[2]-.01});let f=[2.3,.21,.035];for(let e of[-1,1])n.add(new td(.03,.13,.11),f,{x:e*.325,y:c[1]-.07,z:c[2]-.03});return n.add(new td(.19,.045,.02),f,{x:0,y:l[1]+.02,z:l[2]-.145}),n.add(new td(.2,.05,.02),f,{x:0,y:c[1]-.04,z:c[2]+.31}),{body:t.merged(),mark:n.merged()}}function bP(e,t,n){let r=new _i;r.name=`standins`;let i=t.clone(),a=n.clone();i.onBeforeCompile=t.onBeforeCompile,i.customProgramCacheKey=t.customProgramCacheKey;let o=new gi;for(let t of[!1,!0]){let n=e.filter(e=>!!e.crouch===t);if(!n.length)continue;let s=yP(t);for(let[e,t]of[[s.body,i],[s.mark,a]]){let a=new yl(e,t,n.length);n.forEach((e,t)=>{o.position.set(e.x,e.y,e.z),o.rotation.y=e.yaw,o.updateMatrix(),a.setMatrixAt(t,o.matrix)}),a.castShadow=a.receiveShadow=t===i,a.computeBoundingSphere(),r.add(a)}}return r}var xP=[{x:-10,y:5,z:-70,w:70,h:14,a:.23},{x:14,y:7,z:-100,w:80,h:18,a:.27,extra:!0},{x:-30,y:9,z:-118,w:90,h:24,a:.29},{x:8,y:10,z:-150,w:100,h:30,a:.31,extra:!0},{x:-8,y:14,z:-210,w:130,h:40,a:.34},{x:10,y:20,z:-275,w:170,h:56,a:.37,extra:!0},{x:-60,y:8,z:-75,w:80,h:22,a:.27,extra:!0},{x:-90,y:12,z:-110,w:100,h:30,a:.31},{x:36,y:7,z:-64,w:40,h:16,a:.22,extra:!0},{x:.3,y:4.6,z:-26.6,w:11,h:5.5,a:.5},{x:.3,y:4.4,z:-22.6,w:11.5,h:4.5,a:.35,extra:!0},{x:20,y:3.4,z:-46,w:30,h:8,a:.3},{x:14.5,y:3.2,z:-9,w:19,h:7,a:.4},{x:11,y:3.6,z:-14,w:24,h:8,a:.4,extra:!0},{x:38,y:7,z:6,w:54,h:15,a:.5},{x:40,y:15,z:2,w:64,h:20,a:.34,extra:!0},{x:38,y:22,z:-20,w:46,h:13,a:.16},{x:39,y:30,z:10,w:60,h:14,a:.18,extra:!0},{x:-22,y:4,z:-30,w:40,h:9,a:.24,extra:!0}];function SP(e){Cb.uGap.value.w=1,e.scene.fog??=new Ti(4877952,.01);let t=new _i;t.name=`level`;let n=t=>e.assets?.has(t)?e.assets.texture(t):null;(function(e){Cb.uSky.value=e??r8(176,196,210,255,!0)})(n(`sky-dusk`)),Tk.minBar=e.quality?.tier===`low`?.045:0,function(e){uk.length=0,dk=pk(e),fk=!1}(e.quality?.tier??`medium`);let r=new nc,i=new nc({vertexColors:!0}),a=new nA([Z,sM,EA]),o=new Tk,s=new Tk,c=new Tk,l=new Tk(!0),u=new Tk(!0),d=new Tk,f=new Tk(!0),p=new Tk,m=[],h=[];cj(o,s,d,p,m,a),uM(c,s,d,p,m,a),tN(u,l,f,a),Tj(p,m,a),_P(c,d,m);let g=oN({ship:o,wood:s,dock:c,sway:p,halos:m,puffs:h,col:a});EP(a);let _=[o.mesh(`ship`,r),s.mesh(`timber`,r),c.mesh(`dock`,r),u.mesh(`shore`,r),l.mesh(`arch`,r),f.mesh(`ground`,r,!1)];_[5].receiveShadow=!0;let v=p.mesh(`sway`,r,!1),y=[];t.add(..._,v,function(e){let t=new bc(e,new cm({fog:!1,side:2,vertexColors:!0,uniforms:{...Cb},vertexShader:`
      attribute vec4 aSway; uniform float uTime; varying vec3 vC;
      ${uO}
      ${wb}
      void main() {
        vec3 w = position + swayBy(aSway, uTime * 1.4), v = normalize(w - cameraPosition);
        float through = pow(max(dot(v, uSunDir), 0.0), 3.0), face = abs(dot(normalize(normal), uSunDir));
        vC = atmoApply(color * (uHazeCol * 0.95 + uGlowCol * vec3(1.0, 0.85, 0.5) * (0.35 + 0.65 * face + 1.6 * through) * atmoSun(w)), cameraPosition, w);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:`varying vec3 vC; void main() { gl_FragColor = vec4(vC, 1.0); }`}));return t.name=`greens`,t.matrixAutoUpdate=!1,t}(g),d.mesh(`lamps`,i,!1));let b=new Map;for(let{name:e,spec:n}of aM()){let i=new bc(tM(n),r);y.push(i),b.set(e,i.geometry),rM(i.geometry),i.name=e,i.receiveShadow=e===`east-wall`||e===`west-headland`,i.matrixAutoUpdate=!1,t.add(i)}let x=vP(b),S=function(){let e=new bc(new wp(1500,1300,1,1).rotateX(-Math.PI/2).translate(0,0,-300));return e.name=`water`,e.receiveShadow=!0,e.renderOrder=4,e}(),C=sk([..._,v,...y].map(e=>e.geometry),x.feet);mk([_[0],_[2]],e=>bO(`steel`,n(`steel`),e)),mk([_[1]],e=>bO(`wood`,n(`planks`),e)),mk([_[3]],e=>yO(`stone`,n(`rock-stone`),e)),mk([_[4]],e=>yO(`arch`,n(`rock-cliff`),e)),mk([_[5]],e=>xO(n(`sand`),n(`pebbles`),e)),mk([v],e=>bO(`sway`,n(`steel`),e)),mk(y,e=>yO(`cliff`,n(`rock-cliff`),e)),mk([S],e=>lk(C,e)),r.dispose(),h.push(...x.puffs),t.add(CO(m),wO(h),TO(170)),t.add(function(){let e=new cm({side:2,depthWrite:!1,fog:!1,uniforms:{...Cb},vertexShader:`
      varying vec3 vDir, vAir; varying vec2 vUvS; varying float vMix; uniform float uDrift;
      ${wb}
      void main() {
        float az = position.x, el = position.y;
        vec2 hs = normalize(uSunDir.xz);
        vec3 d = vec3((hs.x * cos(az) - hs.y * sin(az)) * cos(el), sin(el), (hs.y * cos(az) + hs.x * sin(az)) * cos(el));
        vDir = d; vAir = atmoHaze(d); vMix = exp(-max(d.y, 0.0) * 11.0) * 0.96;
        vUvS = vec2(0.5 + az * 0.159155 + uDrift, clamp(pow(max(el, 0.0) * 0.63662, 0.7), 0.01, 0.985));
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(d * 10.0, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir, vAir; varying vec2 vUvS; varying float vMix; uniform sampler2D uSky; uniform vec3 uSunDir, uGlowCol;
      void main() {
        vec3 t = texture2D(uSky, vUvS).rgb;
        t *= 0.62 + 1.35 * dot(t, vec3(0.3, 0.6, 0.1));
        vec3 c = mix(t * 1.25, vAir, vMix);
        // The sun: a small bright disc in a soft bloom, veiled by the clouds around it.
        vec3 o = normalize(vDir) - uSunDir;
        float r2 = dot(o, o);
        if (r2 < 0.12) c += uGlowCol * (vec3(2.6, 2.3, 1.8) * smoothstep(0.00042, 0.00026, r2) + vec3(0.9, 0.72, 0.45) * exp(-r2 * 900.0) + vec3(0.32, 0.22, 0.11) * exp(-r2 * 60.0));
        gl_FragColor = vec4(c, 1.0);
      }`}),t=new bc(ck(),e);return t.name=`sky`,t.frustumCulled=!1,t.renderOrder=5,t}(),S,lO(a.feet),ek([...xP,...x.mist]),x.group);let w=iP(),T=yN();t.add(w.group,T.group),t.add(u8(e,{center:new G(14,5,-14),halfWidth:45,up:27,down:14})),Cb.uPool.value.set(28.6,-31.2,.085,1.3);let E=Cb.uLamp.value;E[0].set(lM.x,lM.y,lM.z,5),E[1].set(24,lM.y-.1,5,1.1),E[2].set(0,EA+2.2,3.2,3),E[3].set(Cj.x,Cj.y,Cj.z,2.5),e.params?.shot&&t.add(bP(wP,bO(`steel`,n(`steel`),!0),i)),t.updateMatrixWorld(!0);for(let e of[`arch`,`dock`,`east-wall`])t.traverse(t=>{t instanceof bc&&t.name===e&&TP(t.geometry,a)});return{root:t,colliders:a.list,...dP(),airspace:{minX:-56,maxX:41,minZ:-150,maxZ:78},heroViews:aP,update(t,n){(function(e,t){let n=(e===`low`?0:1)-EO.value;EO.value+=t>0?Math.sign(n)*Math.min(Math.abs(n),t*.5):n})(e.quality?.tier??`medium`,n),w.update(e,n),T.update(e,n),Cb.uDrift.value=.006*Math.sin(t*.012)},dispose(){(function(){for(let e of uk)e.mats.forEach(e=>e?.dispose());uk.length=0})(),Cb.uGap.value.w=0,Cb.uPool.value.w=0,Cb.uLamp.value.forEach(e=>e.set(0,0,0,0)),t.traverse(e=>{(e instanceof bc||e instanceof vu)&&(e.geometry.dispose(),e.material.dispose())})}}}var CP=(e,t,n,r,i=!1)=>({x:t,y:oP(e,t,n),z:n,yaw:r,crouch:i}),wP=[CP(`foredeck`,1.85,-20.1,Math.PI-.2),CP(`foredeck`,-2.2,-24.6,Math.PI-.4),CP(`foredeck`,4.2,-24,Math.PI+.1),CP(`dock`,20.45,9,Math.PI+.4),CP(`dock`,23.2,5.3,Math.PI+1.2),CP(`dock`,20.9,-1.2,Math.PI+.3),CP(`shore`,30.1,-30,Math.PI+.45),CP(`shore`,25.6,-40.5,Math.PI+.5),CP(`shore`,29,-35.6,Math.PI+.1)];function TP(e,t){let n=e.getAttribute(`position`),r=e.getIndex(),i=[],a=r?r.count:n.count;for(let e=0;e+2<a;e+=3){let t=[0,1,2].map(t=>r?r.getX(e+t):e+t),a=n.getX(t[0]),o=n.getZ(t[0]);if(!(o>-61||o<-165||a<-70||a>60||Math.max(...t.map(e=>n.getY(e)))<-1))for(let e of t)i.push(n.getX(e),n.getY(e),n.getZ(e))}if(i.length===0)return;let o=new wo;o.setAttribute(`position`,new J(i,3)),t.add(o,`rock`)}function EP(e){e.wall([[38.6,-57],[35.6,-50],[36.4,-40],[36.4,-2],[41.4,-2]],-1,12,`rock`,!0,.3),e.wall(iM.map(([e,t])=>[e-1,t]),-2,112,`rock`,!1,1),e.wall([[-31,62],[-31,0],[-34,-16],[-60,-40]],-2,112,`rock`,!1,1),e.wall([[-31,62],[0,96],[47,60]],-2,112,`rock`,!1,1);let t=new wp(400,400).rotateX(-Math.PI/2).translate(0,-.02,-60);e.add(t,`water`)}function eF(e){let t=new _i,n=[],r=new Map,a=[],o=[];function s(e,t,i,o=!1){i&&n.push({geometry:e,surface:i,playerOnly:o});let s=r.get(t);s||r.set(t,s=[]),s.push(e.index?e.toNonIndexed():e.clone()),a.push(new ud(e,30))}function c(e,t,n,r,i,a,o,c=`concrete`,l=0){s(new td(r,i,a).rotateY(l).translate(e,t+i/2,n),o,c)}function l(e,t,n,r,i,a){let o=r/Math.tan(U.degToRad(i)),c=new td(n,r,o).translate(e,r/2,t-o/2),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++)l.getY(e)>r/2&&l.getZ(e)>t-o/2&&l.setY(e,0);return c.computeVertexNormals(),s(c,a,`metal`),t-o}function u(e,n,r,i,a=1,s=!1){let c=document.createElement(`canvas`);c.width=256,c.height=64;let l=c.getContext(`2d`);l.font=`600 36px system-ui, sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillStyle=`rgba(11,18,20,0.75)`;let u=Math.min(256,l.measureText(e).width+28);l.fillRect(128-u/2,6,u,52),l.fillStyle=`#d8cca8`,l.fillText(e,128,34);let d=new wu(c);d.colorSpace=mt;let f=new cs({map:d,depthWrite:!1,sizeAttenuation:!s}),p=new Ss(f);p.position.set(n,r,i),p.scale.set(2*a,.5*a,1).multiplyScalar(s?.17:1),t.add(p),o.push(d,f)}let d=5664896,f=6123385,p=9067076,m=4875376,h=document.createElement(`canvas`);h.width=h.height=128;let g=h.getContext(`2d`);g.fillStyle=`#46565f`,g.fillRect(0,0,128,128);for(let e=0;e<500;e++)g.fillStyle=e%2?`rgba(0,0,0,0.05)`:`rgba(255,255,255,0.035)`,g.fillRect(e*53%127,e*97%131,2,2);g.strokeStyle=`#718590`,g.lineWidth=3,g.strokeRect(0,0,128,128);let _=new wu(h);_.colorSpace=mt,_.wrapS=_.wrapT=i,_.repeat.set(40,41),_.anisotropy=8;let v=new td(40,1,41).translate(0,-.5,-.5);n.push({geometry:v,surface:`concrete`});let y=new pm({map:_}),b=new bc(new wp(40,41).rotateX(-Math.PI/2).translate(0,0,-.5),y);t.add(b),o.push(_,y,b.geometry);for(let[e,t,r,i]of[[0,-21.25,41,.5],[0,20.25,41,.5],[-20.25,-.5,.5,41],[20.25,-.5,.5,41]])c(e,0,t,r,2.6,i,d),n.push({geometry:new td(r,24,i).translate(e,14.6,t),surface:`concrete`,playerOnly:!0});[[`metal`,9083042],[`rock`,5920336],[`wood`,8018492],[`concrete`,9144964],[`water`,1922400],[`flesh`,9194053],[`glass`,9421e3]].forEach(([e,t],n)=>{let r=(n-3)*2.4;c(r,0,11.5,2,.012,2,t,e),u(e,r,.22,10.3,.5)}),[15,30,44,50].forEach((e,t)=>{let n=-18+t*3.6,r=l(n,5,2.6,1.6,e,e>45?p:7043712);c(n,0,r-1,2.6,1.6,2,m,`metal`),u(`${e}°`,n,2.5,r-1)}),[.2,.35,.5].forEach((e,t)=>{let n=7.5+t*3.8;for(let t=1;t<=3;t++)c(n,0,5-t*1.3,2.6,e*t,1.3,e>.4?p:f,`wood`);u(`step ${e} m`,n,e*3+.8,1.7)}),c(6.4,0,-8,.4,1.35,5,d),c(9.6,0,-8,.4,1.35,5,d),c(8,1.35,-8,3.6,.6,5,f,`metal`),u(`crouch`,8,2.4,-5.4),c(12.8,0,-8,3,2.2,.6,f,`rock`),c(17.6,0,-8,5,2.2,.6,f,`rock`),u(`0.8 m`,14.7,2.7,-8),c(16,0,-18,6,2,.5,f),c(18.75,0,-15.5,.5,2,5.5,f),c(9,0,-16,6,2,.5,f),c(9.9,0,-14.2,6,2,.5,f,`concrete`,-Math.PI/5),u(`corners`,13,2.7,-16),c(-15.5,0,-10,4,.6,3,m,`wood`),c(-9.5,0,-10,4,.6,3,m,`wood`),c(-18,0,-10,1,.3,3,f,`wood`),c(-7,0,-10,1,.3,3,f,`wood`),u(`2 m jump`,-12.5,1.7,-10),c(-13,0,-17,2,1.1,2,f,`wood`),c(-8,0,-15,1.2,2.4,1.2,d,`metal`),c(0,0,19.3,8,.008,.15,0xb5a98a),c(2.4,0,2,1.8,2.4,.4,d,`metal`),u(`wall`,2.4,2.7,2.2);let x=rF(e,t,o,[10,20,40].map(e=>19.3-e));[10,20,40].forEach(e=>u(`${e} m`,-4.6,2.3,19.3-e,1,!0)),e.targets.push(x.provider);for(let[e,n]of r){for(let e of n)e.deleteAttribute(`uv`);let r=T8(n),i=new pm({color:e,flatShading:!0});t.add(new bc(r,i)),o.push(r,i,...n)}let S=T8(a),C=new El({color:0xb5a98a,transparent:!0,opacity:.35});t.add(new du(S,C)),o.push(S,C,...a),t.add(new Eh(0xa4c4d8,4868164,2.4));let w=new vg(0xffa060,2.4);s3(e.look,w.position),w.position.y=.55,t.add(w),e.scene.background=new q(2834768),e.scene.fog=new Ei(2834768,30,110);let T=(e,t,n)=>new G(e,t,n);return{root:t,colliders:n,playerSpawn:{position:T(0,0,16),yaw:0,area:`aft`},checkpoints:[],enemySpawns:[],coverPoints:[],patrolRoutes:[],pickupPoints:[],extraction:{position:T(0,0,-18),radius:3},heroViews:[{id:`spawn`,title:`Test room`,position:[0,1.65,17],target:[-1,1.2,0],subject:`Test room`}],update(e,t){x.update(e,t)},dispose(){let t=e.targets.indexOf(x.provider);t>=0&&e.targets.splice(t,1);for(let e of o)e.dispose()}}}var tF=100,nF=2;function rF(e,t,n,r){let i=new td(.55,1.15,.08).translate(0,.85,0),a=new td(.28,.28,.08).translate(0,1.62,0),o=new rd(.11,20).translate(0,1.1,.045),s=new nc({color:725524});n.push(i,a,o,s);let c=new q(0xd8cca8),l=new q(0xff5a1e),u=r.map((e,r)=>{let l=new nc({color:c.clone()}),u=new _i;u.add(new bc(i,l),new bc(a,l),new bc(o,s)),u.position.set(0,0,e);let d=document.createElement(`canvas`);d.width=128,d.height=64;let f=new wu(d);f.colorSpace=mt;let p=new cs({map:f,depthWrite:!1,depthTest:!1,sizeAttenuation:!1}),m=new Ss(p);m.scale.set(.11,.055,1),m.visible=!1,t.add(u,m),n.push(l,f,p);let h={id:r,alive:!0,chest:new G(0,1.1,e),head:new G(0,1.62,e),velocity:new G};return{group:u,material:l,plate:m,map:f,paint:d.getContext(`2d`),view:h,z:e,speed:.9-r*.18,phase:r*2.1,clock:r*2.1/(.9-r*.18),health:tF,total:0,shown:0,down:0,flinch:0,fall:0}});function d(e,t,n){let r=e.paint;r.clearRect(0,0,128,64),r.fillStyle=`rgba(11,18,20,0.8)`,r.fillRect(4,4,120,56),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=e.view.alive?n?`#ff8a4a`:`#f4f1e8`:`#ff5a1e`,r.font=`700 32px system-ui, sans-serif`,r.fillText(String(Math.round(t)),64,24),r.font=`500 16px system-ui, sans-serif`,r.fillStyle=`#b5a98a`,r.fillText(e.view.alive?`${n?`head  `:``}total ${Math.round(e.total)}`:`down`,64,48),e.map.needsUpdate=!0}let f=new ha,p=new tc,m=new G,h={id:0,headshot:!1,killed:!1,point:new G};return{provider:{targets:u.map(e=>e.view),raycast(e,t,n,r){p.origin.copy(e),p.direction.copy(t);let i=n,a=!1;for(let n=0;n<u.length;n++){let o=u[n];if(!o.view.alive)continue;let s=o.group.position.x;for(let c=0;c<2;c++){if(c===0?(f.min.set(s-.275,.275,o.z-.04),f.max.set(s+.275,1.425,o.z+.04)):(f.min.set(s-.14,1.48,o.z-.04),f.max.set(s+.14,1.76,o.z+.04)),!p.intersectBox(f,m))continue;let l=m.distanceTo(e);l>=i||(i=l,a=!0,r.id=n,r.distance=l,r.point.copy(m),r.normal.set(0,0,t.z<0?1:-1),r.headshot=c===1)}}return a},damage(t,n,r,i){let a=u[t];a&&a.view.alive&&(a.health-=n,a.total+=n,a.flinch=1,a.shown=1.4,a.health<=0&&(a.view.alive=!1,a.down=nF,a.view.velocity.set(0,0,0)),d(a,n,r),h.id=t,h.headshot=r,h.killed=!a.view.alive,h.point.copy(i),e.events.emit(`enemy:hit`,h))}},update:function(e,t){for(let e of u){if(e.view.alive){e.clock+=t;let n=Math.sin(e.clock*e.speed)*3.2;e.view.velocity.x=Math.cos(e.clock*e.speed)*3.2*e.speed,e.group.position.x=e.view.chest.x=e.view.head.x=n}else(e.down-=t)<=0&&(e.view.alive=!0,e.health=tF,e.total=0);e.fall=U.clamp(e.fall+(e.view.alive?-t:t)*4,0,1),e.flinch=Math.max(0,e.flinch-t*6),e.group.rotation.x=-e.fall*e.fall*1.5-e.flinch*.16,e.material.color.lerpColors(c,l,e.flinch),e.shown-=t,e.plate.visible=e.shown>0,e.plate.position.set(e.group.position.x,2.15,e.z)}}}}var iF=.35,aF=.35,oF=.7009,sF=.12,cF=1e-4,lF=.004,uF=[`metal`,`rock`,`wood`,`concrete`,`water`,`flesh`,`glass`],dF=[0,0];for(let e=0;e<8;e++)dF.push(Math.cos(e*Math.PI/4)*.7,Math.sin(e*Math.PI/4)*.7);function fF(){let e=new Float32Array,t=new Float32Array,n=new Uint8Array,r=new Uint8Array,i=new Float32Array,a=new Int32Array,o=new Int32Array,s=new Int32Array,c=0,l=new Int32Array,u=0,d=-1;function f(n,l,f,p,m,h,g,_,v){u=g,d=-1;let y=1/(p||1e-12),b=1/(m||1e-12),x=1/(h||1e-12),S=0;for(;S<c;){let c=S*6,g=(i[c]-n)*y,C=(i[c+3]-n)*y,w=Math.min(g,C),T=Math.max(g,C);if(g=(i[c+1]-l)*b,C=(i[c+4]-l)*b,w=Math.max(w,Math.min(g,C)),T=Math.min(T,Math.max(g,C)),g=(i[c+2]-f)*x,C=(i[c+5]-f)*x,w=Math.max(w,Math.min(g,C)),(T=Math.min(T,Math.max(g,C)))<Math.max(w,0)-1e-6||w>u)S=s[S];else{for(let i=a[S],s=i+o[S];i<s;i++){if(_){if(Math.abs(t[i*3+1])<oF)continue}else if(r[i])continue;let a=i*9,o=e[a+3]-e[a],s=e[a+4]-e[a+1],c=e[a+5]-e[a+2],g=e[a+6]-e[a],y=e[a+7]-e[a+1],b=e[a+8]-e[a+2],x=m*b-h*y,S=h*g-p*b,C=p*y-m*g,w=o*x+s*S+c*C;if(w>-1e-10&&w<1e-10)continue;let T=1/w,E=n-e[a],D=l-e[a+1],O=f-e[a+2],k=(E*x+D*S+O*C)*T;if(k<-1e-6||k>1+1e-6)continue;let A=D*c-O*s,j=O*o-E*c,M=E*s-D*o,N=(p*A+m*j+h*M)*T;if(N<-1e-6||k+N>1+1e-6)continue;let P=(g*A+y*j+b*M)*T;if(!(P<0||P>u)&&(u=P,d=i,v))return!0}S++}}return d>=0}function p(e,t,n,r,u,d){let f=0,p=0;for(;p<c;){let c=p*6;if(i[c]>r||i[c+3]<e||i[c+1]>u||i[c+4]<t||i[c+2]>d||i[c+5]<n)p=s[p];else{for(let e=a[p],t=e+o[p];e<t;e++)l[f++]=e;p++}}return f}let m=new ma,h=new G,g=new G,_=new G,v=new G,y=new G,b=0;function x(e,t,n,r,i,a){let o=(e-r)**2+(t-i)**2+(n-a)**2;o<b&&(b=o,h.set(e,t,n),g.set(r,i,a))}function S(e,t,n,r){b=1/0,m.closestPointToPoint(_.set(e,t,r),v),x(e,t,r,v.x,v.y,v.z),m.closestPointToPoint(_.set(e,n,r),v),x(e,n,r,v.x,v.y,v.z);let i=n-t;for(let n=0;n<3;n++){let a=n===0?m.a:n===1?m.b:m.c,o=n===0?m.b:n===1?m.c:m.a,s=o.x-a.x,c=o.y-a.y,l=o.z-a.z,u=e-a.x,d=t-a.y,f=r-a.z,p=s*s+c*c+l*l,h=s*u+c*d+l*f,g=0,_=p-c*c;i>0&&_>1e-10&&(g=U.clamp((c*h-d*p)/_,0,i));let v=(h+c*g)/p;(v<0||v>1)&&(v=v<0?0:1,g=U.clamp(a.y+c*v-t,0,i)),x(e,t+g,r,a.x+s*v,a.y+c*v,a.z+l*v)}let a=m.b.x-m.a.x,o=m.b.z-m.a.z,s=m.c.x-m.a.x,c=m.c.z-m.a.z,l=a*c-o*s;if(i>0&&Math.abs(l)>1e-10){let i=e-m.a.x,u=r-m.a.z,d=(i*c-u*s)/l,f=(a*u-o*i)/l;if(d>=0&&f>=0&&d+f<=1){let i=m.a.y+d*(m.b.y-m.a.y)+f*(m.c.y-m.a.y);i>=t&&i<=n&&x(e,i,r,e,i,r)}}return b}let C=-1,w=new W;function T(e,t,n,r){let i=e.radius,a=n+iF+i,o=Math.max(a,n+e.height-i),s=p(t-i,a-i,r-i,t+i,o+i,r+i),c=0;w.set(0,0);for(let e=0;e<s;e++){E(l[e]);let n=S(t,a,o,r);if(n>=(i-lF)*(i-lF))continue;let s=i-Math.sqrt(n);s<=c||(c=s,w.set(h.x-g.x,h.z-g.z),w.lengthSq()>1e-8?w.normalize():w.set(0,0))}return c}function E(t){m.a.fromArray(e,t*9),m.b.fromArray(e,t*9+3),m.c.fromArray(e,t*9+6)}function D(e,n,r,i,a){let o=e.radius,s=e.position,c=e.velocity,u=n?iF:0,d=0;C=-1;for(let f=0;f<6;f++){d=0;let f=p(s.x-o,s.y+u,s.z-o,s.x+o,s.y+Math.max(e.height,u+2*o),s.z+o);for(let p=0;p<f;p++){let f=l[p];E(f);let _=s.y+u+o,v=S(s.x,_,Math.max(_,s.y+e.height-o),s.z);if(v>=(o-cF)*(o-cF))continue;let b=Math.sqrt(v),x=o-b;b>1e-5?y.subVectors(h,g).divideScalar(b):(y.fromArray(t,f*3),y.x*(r-m.a.x)+y.y*(i+e.height*.5-m.a.y)+y.z*(a-m.a.z)<0&&y.negate());let w=Math.hypot(y.x,y.z);if(!(n&&y.y<oF&&w<=.2)){if(d=Math.max(d,x),y.y>=oF)s.y+=x/y.y,c.y<=0&&Math.abs(t[f*3+1])>=oF&&(C=f),c.y<0&&(c.y=0);else if(n){let e=y.x/w,t=y.z/w;s.x+=e*x/w,s.z+=t*x/w;let n=c.x*e+c.z*t;n<0&&(c.x-=e*n,c.z-=t*n)}else{s.addScaledVector(y,x);let e=c.dot(y);if(e<0){let t=c.y;c.addScaledVector(y,-e),y.y>-.2&&(c.y=Math.min(c.y,Math.max(t,0)))}y.y<-.2&&c.y>0&&(c.y=0)}}}if(d===0)break}return d}function O(e,r,i){let a=e.position;if(e.velocity.y>0){e.grounded=!1;return}let o=r||i>=0,s=a.y+iF+.02,c=.37+(o?aF:.005),l=-1/0,p=-1;for(let n=0;n<dF.length;n+=2){let r=dF[n]*e.radius,i=dF[n+1]*e.radius;if(!f(a.x+r,s,a.z+i,0,-1,0,c,!0,!1))continue;let o=s-u,m=d*3,h=Math.min(o,o+(t[m]*r+t[m+2]*i)/t[m+1]);h>l&&h<=a.y+.35+.001&&(l=h,p=d)}if(p<0||!o&&l<a.y-.005){if(i<0){e.grounded=!1;return}l=a.y,p=i}a.y=l,e.velocity.y=0,e.grounded=!0,e.groundNormal.fromArray(t,p*3),e.groundNormal.y<0&&e.groundNormal.negate(),e.groundSurface=uF[n[p]]}function k(e,t,n,r,i){let a=e.position,o=T(e,a.x,a.y,a.z);if(o===0)return;let s=w.x,c=w.y,l=T(e,n,r,i)+1e-4;if(o<=l)return;let u=e.velocity,d=a.x-n,f=a.z-i,p=d*s+f*c;if(p<0&&(d-=s*p,f-=c*p),t&&(s!==0||c!==0)&&(a.set(n+d,r,i+f),O(e,!0,-1),e.grounded&&T(e,a.x,a.y,a.z)<=l)){let e=u.x*s+u.z*c;e<0&&(u.x-=s*e,u.z-=c*e)}else a.set(n,t?r:a.y,i),u.x=u.z=0,O(e,t,-1)}return{build:function(u){let d=[],f=[],p=[new G,new G,new G],m=new G,h=new G;for(let e of u){let t=e.geometry.getAttribute(`position`),n=e.geometry.getIndex(),r=n?n.count:t.count,i=uF.indexOf(e.surface)|(e.playerOnly?16:0);for(let e=0;e+2<r;e+=3){for(let r=0;r<3;r++)p[r].fromBufferAttribute(t,n?n.getX(e+r):e+r);if(!(m.subVectors(p[1],p[0]).cross(h.subVectors(p[2],p[0])).lengthSq()<1e-12)){for(let e=0;e<3;e++)d.push(p[e].x,p[e].y,p[e].z);f.push(i)}}}let g=f.length;if(c=0,e=new Float32Array(g*9),t=new Float32Array(g*3),n=new Uint8Array(g),r=new Uint8Array(g),l=new Int32Array(g),!g)return;let _=new wo;_.setAttribute(`position`,new J(d,3)),_.setIndex(Array.from({length:g*3},(e,t)=>t));let v=new sw(_,{indirect:!1,targetLeafSize:6}),y=_.getIndex();for(let i=0;i<g;i++){let a=Math.floor(y.getX(i*3)/3);for(let t=0;t<9;t++)e[i*9+t]=d[a*9+t];n[i]=f[a]&15,r[i]=f[a]>>4,p[0].fromArray(e,i*9),p[1].fromArray(e,i*9+3),p[2].fromArray(e,i*9+6),m.subVectors(p[1],p[0]).cross(h.subVectors(p[2],p[0])).normalize().toArray(t,i*3)}let b=[],x=[],S=[],C=[],w=[];for(v.traverse((e,t,n,r,i)=>{let a=x.length;for(;w.length&&w[w.length-1].depth>=e;)C[w.pop().node]=a;let o=n;for(let e=0;e<6;e++)b.push(o[e]);x.push(t?r:0),S.push(t?i:0),C.push(0),w.push({node:a,depth:e})}),c=x.length;w.length;)C[w.pop().node]=c;i=new Float32Array(b),a=Int32Array.from(x),o=Int32Array.from(S),s=Int32Array.from(C)},raycast:function(e,r,i,a){return a.hit=f(e.x,e.y,e.z,r.x,r.y,r.z,i,!1,!1),a.hit?(a.distance=u,a.point.copy(r).multiplyScalar(u).add(e),a.normal.fromArray(t,d*3),a.normal.dot(r)>0&&a.normal.negate(),a.surface=uF[n[d]],!0):!1},lineOfSight:function(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i);return a<1e-6||!f(e.x,e.y,e.z,n/a,r/a,i/a,a-1e-4,!1,!0)},moveCapsule:function(e,t){let n=e.position,r=e.velocity,i=Math.max(Math.hypot(r.x,r.z),Math.abs(r.y))*t,a=Math.min(64,Math.max(1,Math.ceil(i/sF))),o=t/a;for(let t=0;t<a;t++){let t=e.grounded&&r.y<=1e-4;t?r.y=0:e.grounded=!1;let i=n.x,a=n.y,s=n.z;n.addScaledVector(r,o),D(e,t,i,a,s)>.05&&(n.set(i,a,s),C=-1),O(e,t,t?-1:C),e.grounded&&k(e,t,i,a,s)}}}}var $={radius:.32,standHeight:1.8,crouchHeight:1.15,eyeDrop:.15,walk:4.2,sprint:6.5,crouch:2.1,aim:2.6,gravity:22,jumpHeight:2.2,apexBand:2.5,apexGravity:.5,fallGravity:1.5,maxFall:30,coyote:.1,buffer:.12,slideTime:.7,slideStart:8,slideEnd:4.5,flyDelay:.2,flySpeed:15,flyFast:27,flyAimSpeed:4,flyUp:11,flyEase:2.6,ceiling:62,seaLift:7,headwind:1.6},pF={max:100,regenDelay:5,regenPerSecond:25,respawn:2.2,protection:2},mF=(e=>Math.sqrt(2*$.gravity*e-$.apexBand**2*(1/$.apexGravity-1)))($.jumpHeight),hF=$.buffer-.02;function gF(e,t,n){if(!e)return;let r=$.headwind;n.x=Math.min(Math.max(n.x,(e.minX-t.x)*r),(e.maxX-t.x)*r),n.z=Math.min(Math.max(n.z,(e.minZ-t.z)*r),(e.maxZ-t.z)*r)}function _F(e,t,n,r){let i=n?$.apexBand:0;for(r.rise=0;t>1e-9;){if(e<=-$.maxFall+1e-9)return r.rise-=$.maxFall*t,-$.maxFall;let n=$.gravity,a=i;e<=-i+1e-9?(n*=$.fallGravity,a=-$.maxFall):e<=i+1e-9&&(n*=$.apexGravity,a=-i);let o=Math.min(t,(e-a)/n);r.rise+=e*o-n*o*o/2,e=o<t?a:e-n*o,t-=o}return e}var vF=1.5;function yF(e){let t={position:new G,velocity:new G,eye:new G,yaw:0,pitch:0,grounded:!0,crouching:!1,sprinting:!1,aim:0,recoil:new W,health:pF.max,maxHealth:pF.max,alive:!0,teleport:ie,hurt:function(n,r){e.state.phase!==`playing`||!t.alive||m>0||!(n>0)||(t.health=Math.max(0,t.health-n),p=0,f.amount=n,f.from.copy(r),e.events.emit(`player:damage`,f),t.health>0||(t.alive=!1,t.sprinting=!1,t.velocity.set(0,Math.min(0,t.velocity.y),0),F=-1,L=!1,h=0,e.events.emit(`player:death`,d),e.state.setPhase(`dead`)))},revive:g,soar(){L=!0,n.grounded=t.grounded=!1}},n={position:t.position,velocity:t.velocity,radius:$.radius,height:$.standHeight,grounded:!0,groundNormal:new G(0,1,0),groundSurface:`concrete`},r=new G,i=new G,a=new G,o=new G(0,1,0),s=new G(0,-1,0),c={hit:!1,distance:0,point:new G,normal:new G,surface:`concrete`},l={surface:n.groundSurface,sprinting:!1},u={surface:n.groundSurface,speed:0},d={},f={amount:0,from:new G},p=0,m=0,h=0;function g(){t.health=t.maxHealth,t.alive=!0,m=pF.protection,p=h=0,e.events.emit(`player:respawn`,d)}function _(){var t=e;let n=t.level.checkpoints[t.save?.data.checkpoint??-1]??t.level.playerSpawn;ie(n.position,n.yaw),g(),e.weapons.reset(),e.enemies.clear(),v(),e.input.clearToggle?.(`crouch`),e.input.clearToggle?.(`aim`),e.state.setPhase(`playing`)}function v(){e.input.consume(`jump`),e.input.consume(`fire`),e.input.consume(`reload`),e.input.consume(`swap`)}function y(r){if(n.grounded)return;let i=t.velocity,a=_F(i.y,r,!1,N);i.set(0,N.rise/r,0),e.collision.moveCapsule(n,r),i.y=n.grounded?0:a,t.grounded=n.grounded}function b(n){if(e.state.phase===`dead`){if(v(),t.alive)return e.state.setPhase(`playing`);y(n),(h+=n)>=pF.respawn-1e-6&&_()}else e.state.phase===`playing`&&t.alive&&(m=Math.max(0,m-n),(p+=n)>=pF.regenDelay&&t.health<t.maxHealth&&(t.health=Math.min(t.maxHealth,t.health+pF.regenPerSecond*n)))}let x=0,S=0,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=0,N={rise:0},P=!1,F=-1,I=new W,ee=!1,te=0,L=!1,ne=0,re=0;function ie(e,a,o=0){t.position.copy(e),r.copy(e),i.copy(e),t.velocity.set(0,0,0),t.recoil.set(0,0),t.yaw=a,t.pitch=o,t.grounded=n.grounded=!0,t.crouching=t.sprinting=!1,n.height=$.standHeight,O=k=A=D=T=S=C=x=M=0,P=ee=L=!1,te=0,F=-1,se(1,0)}function ae(){F=-1,e.input.clearToggle?.(`crouch`)}function oe(r){let i=$.radius*.95,s=n.height-.1;for(let n=0;n<9;n++){let l=n*Math.PI/4;if(a.copy(t.position),a.y+=s,n<8&&(a.x+=Math.cos(l)*i,a.z+=Math.sin(l)*i),e.collision.raycast(a,o,r-s,c))return!1}return!0}function se(i,a){let o=e.settings.values;O*=Math.exp(-14*a);for(let e=Math.min(a,.1);e>1e-6;e-=1/60){let t=Math.min(e,1/60);A+=(-140*k-18*A)*t,k=Math.max(-.3,k+A*t)}let s=Math.hypot(t.velocity.x,t.velocity.z),c=t.grounded?Math.min(1.5,s/$.walk)*(1-.85*t.aim):0;D+=(c-D)*Math.min(1,10*a);let l=Math.sin(E)*.018*D;t.eye.lerpVectors(r,t.position,i),t.eye.x+=Math.cos(t.yaw)*l,t.eye.z-=Math.sin(t.yaw)*l,t.eye.y+=n.height-$.eyeDrop+O+k-Math.abs(Math.cos(E))*.035*D;let u=t.alive?0:U.smoothstep(h,0,1.1),d=a>0?U.euclideanModulo(t.yaw-re+Math.PI,Math.PI*2)-Math.PI:0;re=t.yaw;let f=L?U.clamp(d/Math.max(a,1/120)*.1*Math.min(1,s/$.flySpeed)-e.input.move.x*.16,-.3,.3)*(1-t.aim):0;ne+=(f-ne)*(1-Math.exp(-3.5*a)),t.flying=L;let p=e.camera;p.position.copy(t.eye),p.position.y-=u*(n.height-$.eyeDrop-.35),p.rotation.set(U.clamp(t.pitch+t.recoil.y,-1.5,vF),t.yaw+t.recoil.x,u*.45+ne,`YXZ`);let m=L?2+14*Math.min(1,t.velocity.length()/$.flyFast):F>=0?8:t.sprinting&&s>$.walk?5:0;j+=(m-j)*Math.min(1,8*a),M*=Math.exp(-6*a);let g=U.lerp(o.fov+j+5*M,o.fov*.72,t.aim);Math.abs(p.fov-g)>.01&&(p.fov=g,p.updateProjectionMatrix())}return{state:t,system:{name:`player`,fixedUpdate:function(o){if(r.copy(t.position),x-=o,b(o),e.state.phase!==`playing`||!t.alive)return;let f=e.input,p=t.position,m=t.velocity,h=f.held(`crouch`);if(h&&!ee&&t.sprinting&&n.grounded){let e=Math.hypot(m.x,m.z);e>$.walk&&(F=0,I.set(m.x/e,m.z/e))}ee=h,F>=0&&((F+=o)>=$.slideTime||!h||!n.grounded)&&ae();let g=h&&!L?$.crouchHeight:$.standHeight;g>n.height&&!oe(g)&&(g=n.height),n.height+=U.clamp(g-n.height,-(F>=0?8:5)*o,4*o),t.crouching=n.height<$.standHeight-.05,n.grounded?(S=$.coyote,P=!1):S-=o;let _=f.consume(`jump`);(C=_?$.buffer:C-o)>0&&S>0?(m.y=mF,n.grounded=!1,P=!0,F=-1,C=S=0,e.events.emit(`player:jump`,d)):_&&!n.grounded&&!L&&!(m.y<0&&function(n){return _F(n,hF,P,N),a.copy(t.position).y+=.05,e.collision.raycast(a,s,.05-N.rise,c)}(m.y))&&(m.y=Math.max(m.y,$.flyUp),L=!0,C=0,M=1,e.events.emit(`player:jump`,d));let v=f.held(`jump`);(te=v&&!n.grounded?te+o:0)>=$.flyDelay-1e-6&&!h&&(L=!0);let y=f.move.x,D=f.move.y,k=Math.min(1,Math.hypot(y,D));t.sprinting=f.sprint&&D>.5&&!t.crouching&&t.aim<.5&&!f.held(`aim`)&&!f.held(`fire`);let j=Math.sin(t.yaw),ne=Math.cos(t.yaw);if(F>=0){let e=U.lerp($.slideStart,$.slideEnd,F/$.slideTime);m.x=I.x*e,m.z=I.y*e}else if(L){t.sprinting=!1;let e=U.lerp(f.sprint&&D>.5?$.flyFast:$.flySpeed,$.flyAimSpeed,t.aim),n=Math.cos(t.pitch),r=1-Math.exp(-$.flyEase*o);m.x+=((y*ne-D*j*n)*e-m.x)*r,m.z+=((-y*j-D*ne*n)*e-m.z)*r;let i=(v?$.flyUp:0)-(h?$.flyUp:0);m.y+=(D*Math.sin(t.pitch)*e+i-m.y)*r}else{let e=t.crouching?$.crouch:t.sprinting?$.sprint:U.lerp($.walk,$.aim,t.aim),r=t.sprinting&&k>0?e/k:e,i=(y*ne-D*j)*r,a=(-y*j-D*ne)*r,s=Math.hypot(i,a);if(!n.grounded&&s>0){let e=(m.x*i+m.z*a)/s;e>s&&(i*=e/s,a*=e/s)}let c=n.grounded?k>0?45:55:k>0?40:1,l=i-m.x,u=a-m.z,d=Math.hypot(l,u),f=d>c*o?c*o/d:1;m.x+=l*f,m.z+=u*f}gF(e.level?.airspace,p,m);let re=n.grounded,se=0;if(!re){let e=($.ceiling-p.y)*1.2;m.y>0&&(m.y=Math.min(m.y,Math.max(0,e))),L?se=m.y:(se=_F(m.y,o,P,N),m.y=N.rise/o)}let ce=m.y,le=re?-m.y:-se,ue=p.x,de=p.z,fe=p.y;e.collision.moveCapsule(n,o),!re&&!n.grounded&&(m.y=Math.abs(m.y-ce)<1e-9?se:Math.min(m.y,0)),t.grounded=n.grounded;let pe=L;if(n.grounded&&L&&n.groundSurface!==`water`&&!h&&(v||k>.2)&&(n.grounded=t.grounded=!1,m.y=Math.max(m.y,1.5)),n.grounded&&L&&(L=!1,f.clearToggle?.(`crouch`)),F>=0){let e=Math.hypot(m.x,m.z);e<2?ae():I.set(m.x/e,m.z/e)}if(n.grounded&&!re){let t=Math.max(0,le);A-=Math.min(3,t*.3),u.surface=n.groundSurface,u.speed=t,t>1.5&&e.events.emit(`player:land`,u)}n.grounded&&re&&Math.abs(p.y-fe)>.115&&(O=U.clamp(O-(p.y-fe),-.45,.45));let me=Math.hypot(p.x-ue,p.z-de);if(n.grounded&&F<0&&me>.2*o){T+=me;let r=t.sprinting?2.1:t.crouching?1.2:1.7;E+=me/r*Math.PI,T>=r&&(T%=r,l.surface=n.groundSurface,l.sprinting=t.sprinting,e.events.emit(`player:footstep`,l))}if(w+=o,n.grounded&&n.groundSurface!==`water`&&w>.25&&(a.copy(p).y+=.3,e.collision.raycast(a,s,.5,c)&&(i.copy(p),w=0)),n.grounded&&n.groundSurface===`water`&&p.y<.005){let e=pe;m.y=e?1.2:$.seaLift,e||(M=1),n.grounded=t.grounded=!1,L=!0,P=!0}else p.y<-2.5&&ie(i,t.yaw,t.pitch)},update:function(n){let r=e.input;e.state.phase===`playing`&&t.alive&&(t.yaw=U.euclideanModulo(t.yaw-r.look.x+Math.PI,Math.PI*2)-Math.PI,t.pitch=U.clamp(t.pitch+r.look.y,-1.5,vF)),r.look.set(0,0);let i=1/60;x=U.clamp(x+n,0,i),e.state.phase!==`menu`&&se(x/i,n)}}}}var bF=1e3,xF=8,SF=400,CF=250,wF=3,TF=2e3,EF=2e4,eI=12e4,tI=20,nI=36,rI=.85,iI=.7,aI=1.08,oI=5e3,sI=12e4,cI=5e3,lI=class{factor=1;cap=0;displayMs=1e3/60;minFactor;samples=[];elapsed=0;settle=SF;good=0;stuck=0;upWait=oI;trial=0;trialWindows=0;longRun=0;capAge=0;reprobeWait=EF;probe=null;constructor(e=.5){this.minFactor=Math.min(1,e)}setMinFactor(e){this.minFactor=Math.min(1,e),this.factor=Math.max(this.factor,this.minFactor)}setDisplay(e){this.displayMs=e,this.cap=this.good=this.stuck=this.trial=0,this.probe=null,this.interrupt()}get budget(){return Math.max(tI,this.displayMs*1.2)}get badCap(){return Math.max(nI,this.displayMs*1.2)}reset(e=this.minFactor,t=1){this.minFactor=Math.min(1,e),this.factor=Math.min(1,Math.max(this.minFactor,t)),this.cap=0,this.good=this.stuck=this.trial=this.longRun=this.capAge=0,this.upWait=oI,this.reprobeWait=EF,this.probe=null,this.interrupt()}interrupt(){this.samples.length=0,this.elapsed=0,this.settle=SF}push(e){if(!(e>0))return`none`;if(e<=CF)this.longRun=0;else if(++this.longRun<wF)return this.interrupt(),`none`;if(this.settle>0)return this.settle-=e,`none`;this.samples.push(e),this.elapsed+=e;let t=this.samples.length>=xF||this.elapsed>=TF&&this.samples.length>=wF;if(this.elapsed<bF||!t)return`none`;let n=this.samples.sort((e,t)=>e-t),r=n[Math.floor((n.length-1)*.9)],i=this.elapsed/n.length,a=this.elapsed;this.samples.length=0,this.elapsed=0;let o=this.factor,s=this.judge(r,i,a);return s===`none`?this.factor===o?`none`:(this.settle=SF,`changed`):s}judge(e,t,n){this.cap&&e<this.cap*.8&&(this.cap=0,this.reprobeWait=EF);let r=e>(this.cap?this.cap*1.15:this.budget),i=this.factor<=this.minFactor+1e-6;if(this.probe){let n=this.probe;return t<n.mean*.92?(n.mean=t,n.factor=this.factor,n.p90=e,n.fails=0,n.quick=!1):n.fails++,r?i&&n.factor<n.start?this.probe=null:n.fails>=(n.quick?1:3)||i&&n.fails>0?(this.factor=n.factor,this.cap=n.p90,this.capAge=0,this.probe=null):i||this.step(rI):this.probe=null,`none`}return this.cap&&!r&&!i&&e>this.budget&&(this.capAge+=n,this.capAge>=this.reprobeWait)?(this.reprobeWait=Math.min(this.reprobeWait*2,eI),this.cap=0,this.trial=0,this.startProbe(t,e,!0),`none`):r&&this.minFactor>=.999&&e<=this.badCap?(this.cap=e,`none`):(this.stuck=r&&i||this.cap>this.badCap?this.stuck+n:0,this.stuck>=cI?(this.stuck=0,`drop-tier`):r?(this.good=0,this.trial?(this.factor=this.trial,this.trial=0,this.upWait=Math.min(this.upWait*2,sI)):i||this.startProbe(t,e),`none`):(this.trial&&++this.trialWindows>=3&&(this.trial=0),this.good+=n,this.good>=this.upWait&&this.factor<1&&this.cap<=this.badCap&&(this.trial=this.factor,this.trialWindows=0,this.good=0,this.step(aI)),`none`))}startProbe(e,t,n=!1){this.probe={start:this.factor,mean:e,factor:this.factor,p90:t,fails:0,quick:n},this.step(n?iI:rI)}step(e){this.factor=Math.min(1,Math.max(this.minFactor,this.factor*e))}},uI=21,dI=700,fI=7,pI=3,mI=2e4,hI=class{displayMs=1e3/60;active=!1;slow=0;wait=0;nextWait=mI;seen=0;fast=0;times=new Float32Array(4);get capped(){return this.displayMs>uI}push(e){if(this.active){if(this.seen>=pI&&(this.times[this.seen-pI]=e),++this.seen<fI)return!1;this.active=!1,this.times.sort();let t=this.times[this.times.length>>1];return this.displayMs=t>uI&&t<60?t:1e3/60,this.wait=this.nextWait,this.nextWait*=2,this.slow=0,!0}return this.wait-=e,this.capped?(this.fast=e<this.displayMs*.75?this.fast+1:0,this.fast<6?!1:(this.displayMs=1e3/60,this.fast=this.slow=0,this.wait=0,this.nextWait=mI,!0)):(this.slow=Math.max(0,this.slow+(e>uI?Math.min(e,100):-e)),this.slow>=dI&&this.wait<=0&&(this.active=!0,this.seen=0),!1)}interrupt(){this.active=!1,this.slow=this.fast=0}},gI={low:6e5,medium:11e5,high:18e5},_I=.6,vI={high:1.6,medium:1.25,low:_I},yI=/swiftshader|llvmpipe|software|mali-[34t]\d*|mali-g(31|5[12])\b|adreno \(tm\) [345]\d\d|powervr|videocore|intel.*(hd|uhd) graphics/i,bI=/adreno \(tm\) (7[3-9]\d|8\d\d)|mali-g(71[0-9]|[789]\d\d)|immortalis|xclipse|apple m\d|nvidia|geforce|radeon (rx|pro)/i;function xI(e){let t=e.renderer??``;return yI.test(t)?`low`:/apple m\d/i.test(t)?`high`:/apple/i.test(t)?(e.dpr??2)>=3&&(e.screen??390)>=390?`high`:`medium`:(e.memory??8)<=3||(e.cores??8)<=4?`low`:bI.test(t)||!e.touch&&(e.cores??0)>=8&&(e.memory??8)>=8?`high`:`medium`}function SI(e,t,n,r,i=!1){let a=Math.sqrt(gI[e]/Math.max(1,t*n)),o=Math.max(Math.min(r,_I),Math.min(r,a)),s=i?Math.min(vI[e],Math.max(_I,o*.7)):_I;return{max:o,floor:Math.min(o,r,s)}}var CI={high:`medium`,medium:`low`,low:null};function wI(e){let t=``;try{let n=e.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);t=String(n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:n.RENDERER)??``)}catch{}return{renderer:t,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory,screen:Math.min(window.screen?.width??0,window.screen?.height??0)||void 0,dpr:window.devicePixelRatio,touch:navigator.maxTouchPoints>0}}function TI(e){let t=e.params.quality,n=t??xI(wI(e.renderer)),r=()=>t??(e.settings.values.quality===`auto`?n:e.settings.values.quality),i=t===null&&e.params.shot===null,a=()=>i&&e.settings.values.quality===`auto`,o={tier:r(),pixelScale:1,auto:i,fps:0,frameMs:0,displayHz:60,skipRender:!1},s=new lI,c=new hI;function l(){let e=SI(o.tier,window.innerWidth,window.innerHeight,window.devicePixelRatio||1,a());s.setMinFactor(e.floor/e.max);let t=Math.round(Math.max(e.floor,e.max*(i?s.factor:1))*1e3)/1e3;return t!==o.pixelScale&&(o.pixelScale=t,!0)}l();let u=()=>e.events.emit(`quality`,{tier:o.tier,pixelScale:o.pixelScale}),d=0,f=0,p=0,m,h=()=>{d=0,s.interrupt(),c.interrupt(),o.skipRender=!1};function g(e=!1){let t=r();if(e&&t===o.tier)return;o.tier=t;let n=SI(t,window.innerWidth,window.innerHeight,window.devicePixelRatio||1,a());s.reset(n.floor/n.max,e?o.pixelScale/n.max:1),l(),u()}return{state:o,system:{name:`quality`,runsWhenPaused:!0,init(){document.addEventListener(`visibilitychange`,h),m=e.settings.onChange(e=>{e===`quality`&&g()})},update(){let t=performance.now(),r=d?t-d:0;if(d=t,!r||document.hidden){r&&s.interrupt();return}if(f+=r,p++,f>=500&&(o.frameMs=f/p,o.fps=1e3/o.frameMs,f=p=0),!i||e.state.paused||e.state.phase===`loading`){s.interrupt(),c.interrupt(),o.skipRender=!1;return}let a=c.push(r);if(o.skipRender=c.active,a&&(o.displayHz=Math.round(1e3/c.displayMs),s.setDisplay(c.displayMs)),c.active||a)return;let m=s.push(r);if(m===`changed`)l()&&u();else if(m===`drop-tier`){let t=CI[o.tier];t&&e.settings.values.quality===`auto`&&(n=t,g(!0))}},resize(){s.interrupt(),l()},dispose(){document.removeEventListener(`visibilitychange`,h),m?.()}}}}var EI=`out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,eL=`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; uniform vec2 uPx;
`,tL=eL+`
vec3 tap(vec2 d) { vec3 c = min(texture(tSrc, vUv + d * uPx).rgb, vec3(24.0)); return c / (1.0 + max(c.r, max(c.g, c.b))); }
void main() {
  vec3 c = (tap(vec2(-1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0))) * 0.25;
  float m = max(c.r, max(c.g, c.b));
  c /= max(1.0 - m, 0.04);
  m = max(c.r, max(c.g, c.b));
  // Warm light passes sooner than cold: haze must not bloom, orange must.
  float warm = clamp((c.r - c.b) / max(m, 0.001), 0.0, 1.0);
  float t = mix(1.9, 1.05, warm);
  float k = clamp(m - t + 0.35, 0.0, 0.7);
  o = vec4(c * max(k * k / 1.4, m - t) / max(m, 0.001), 1.0);
}`,nL=eL+`
void main() {
  o = (texture(tSrc, vUv) * 4.0 + texture(tSrc, vUv - uPx) + texture(tSrc, vUv + uPx)
    + texture(tSrc, vUv + vec2(uPx.x, -uPx.y)) + texture(tSrc, vUv - vec2(uPx.x, -uPx.y))) / 8.0;
}`,rL=eL+`
void main() {
  vec2 h = uPx;
  o = (texture(tSrc, vUv + vec2(-h.x * 2.0, 0.0)) + texture(tSrc, vUv + vec2(h.x * 2.0, 0.0))
    + texture(tSrc, vUv + vec2(0.0, -h.y * 2.0)) + texture(tSrc, vUv + vec2(0.0, h.y * 2.0))
    + 2.0 * (texture(tSrc, vUv - h) + texture(tSrc, vUv + h) + texture(tSrc, vUv + vec2(h.x, -h.y)) + texture(tSrc, vUv + vec2(-h.x, h.y)))) / 12.0;
}`,iL=eL+`
uniform vec3 uSun; uniform float uReach, uAspect, uFirst;
void main() {
  vec2 step = (uSun.xy - vUv) * uReach / 14.0, p = vUv + step * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) * uFirst;
  vec3 c = vec3(0.0); float w = 1.0, all = 0.0;
  for (int i = 0; i < 14; i++) {
    vec3 s = texture(tSrc, clamp(p, 0.001, 0.999)).rgb;
    if (uFirst > 0.5) {
      vec2 d = (p - uSun.xy) * vec2(uAspect, 1.0);
      float l = dot(s, vec3(0.3, 0.6, 0.1));
      // An even, firm source, or the disc alone would paint everything.
      s = vec3(smoothstep(0.75, 1.7, l) * exp(-dot(d, d) * 1.5));
    }
    c += s * w; all += w; w *= mix(0.97, 0.965, uFirst); p += step;
  }
  o = vec4(c / all, 1.0);
}`,aL=eL+`
uniform sampler2D tGlow, tRays;
uniform vec3 uRays;
uniform float uExposure, uContrast, uSaturation, uGrain, uHalation, uVignette, uBrightness, uSeed, uAspect;
uniform vec3 uShadow, uHighlight;
/* A long soft shoulder: skies and lamps roll off without changing hue, darks keep a short toe. */
vec3 film(vec3 x) { x *= 0.92; x = x * x / (x + 0.040); return clamp(x * (1.0 + x / 9.0) / (1.0 + x * 0.80), 0.0, 1.0); }
uniform vec4 uLens; // wet, rush, slide, time
/* Drops on the glass. Each is a tiny lens: it shows the scene behind it upside down. xy: bend, z: rim light. */
vec3 drops(vec2 uv, float scale, float salt, float amount) {
  vec2 p = uv * scale, id = floor(p), f = p - id - 0.5;
  vec3 h = fract(sin(vec3(dot(id, vec2(127.1, 311.7)), dot(id, vec2(269.5, 183.3)), dot(id, vec2(419.2, 371.9))) + salt) * 43758.5453);
  float beat = uLens.w * (0.10 + 0.08 * h.x) + h.z * 7.0, n = floor(beat), t = beat - n;
  h = fract(h + n * vec3(0.618, 0.382, 0.271));
  if (h.z > amount) return vec3(0.0);
  float size = (0.10 + 0.17 * h.x * h.y) * smoothstep(0.0, 0.04, t) * smoothstep(1.0, 0.6, t);
  // It holds on, then lets go and runs down.
  vec2 d = f - vec2((h.x - 0.5) * 0.5, (h.y - 0.5) * 0.4 + 0.12 - 0.3 * t * t * t);
  d.y *= d.y > 0.0 ? 0.72 : 1.0;
  float r = length(d) / max(size, 0.001);
  if (r > 1.0) return vec3(0.0);
  float on = smoothstep(1.0, 0.8, r);
  return vec3(-d * (1.7 + 1.6 * r * r) * on / scale * 1.7, on * (smoothstep(0.55, 1.0, r) * smoothstep(-0.2, 0.9, -d.y / size) - 0.35 * smoothstep(0.4, 1.0, r) * smoothstep(0.0, 1.0, d.y / size)));
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33 + uSeed); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 mid = vUv - 0.5, at = vUv;
  vec3 bend = vec3(0.0);
  if (uLens.x > 0.01) {
    vec2 g = vec2(vUv.x * uAspect, vUv.y);
    // Fewer in the middle, where the eye rests.
    float room = uLens.x * smoothstep(0.02, 0.3, dot(mid, mid) * 1.3 + 0.01);
    bend = drops(g, 5.0, 0.0, 0.42 * room) + drops(g + 3.7, 9.0, 2.0, 0.2 * room);
    at = clamp(vUv + bend.xy * vec2(1.0 / uAspect, 1.0) * 2.2, 0.002, 0.998);
  }
  vec3 c = texture(tSrc, at).rgb;
  // Speed smears the sides and leaves the middle sharp.
  float edge = smoothstep(0.2, 0.52, abs(mid.x) + 0.35 * mid.y * mid.y);
  vec2 smear = (mid * uLens.y * 0.048 + vec2(uLens.z * 0.024, 0.0)) * edge;
  if (dot(smear, smear) > 0.000004) {
    float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) - 0.5;
    for (int i = 1; i < 6; i++) c += texture(tSrc, clamp(at - smear * (float(i) + j) / 5.0, 0.002, 0.998)).rgb;
    c /= 6.0;
  }
  c *= 1.0 + bend.z * 0.9;
  // Halation: a warm breath around the sun and the lamps.
  c += texture(tGlow, vUv).rgb * vec3(1.0, 0.62, 0.36) * uHalation * 0.6;
  float ray = texture(tRays, vUv).r;
  c = c * (1.0 - 0.16 * min(uRays.r, 1.0) * (1.0 - ray)) + uRays * ray * (0.55 + 0.6 * ray) / (1.0 + 2.2 * dot(c, vec3(0.3, 0.6, 0.1)));
  vec2 q = (vUv - 0.5) * vec2(mix(1.0, uAspect, 0.35), 1.0);
  c *= uExposure * (1.0 - uVignette * smoothstep(0.12, 0.95, dot(q, q) * 1.9));
  c = pow(film(c), vec3(1.0 / 2.2));
  c = clamp((c - 0.36) * uContrast + 0.36, 0.0, 1.0);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = max(mix(vec3(l), c, uSaturation), 0.0);
  // Split tone: shadows lean to the shadow tint and never fall below it, highlights roll to the pale warm tint.
  float sh = 1.0 - smoothstep(0.0, 0.42, l);
  vec3 hueS = uShadow / max(dot(uShadow, vec3(0.299, 0.587, 0.114)), 0.001);
  c = mix(c, l * hueS, sh * 0.26);
  // Print film: teal in the lower mids, gold in the upper mids, the brightness left alone.
  c += (vec3(-0.030, 0.006, 0.022) * smoothstep(0.08, 0.3, l) * smoothstep(0.62, 0.34, l) + vec3(0.034, 0.010, -0.034) * smoothstep(0.42, 0.72, l)) * smoothstep(1.0, 0.86, l);
  c = max(c, 0.0);
  c = uShadow + c * (1.0 - uShadow);
  vec3 hueH = uHighlight / max(uHighlight.r, max(uHighlight.g, uHighlight.b));
  c *= mix(vec3(1.0), hueH, smoothstep(0.5, 1.0, l) * 0.6);
  if (uBrightness != 1.0) c = pow(c, vec3(1.0 / uBrightness));
  // Grain, strongest in the mid-darks like real stock; the same number dithers the last bit.
  float g = hash(gl_FragCoord.xy) - 0.5;
  o = vec4(c + g * (uGrain * 0.17 * (1.0 - l) * (0.35 + l) + 0.0039), 1.0);
}`,oL=2.5;function sL(e){let{renderer:t,scene:n,camera:r,look:i}=e,a=t.getContext();t.outputColorSpace=ht,t.toneMapping=0,t.autoClear=!0,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,n.fog||=new Ti(4877952,.01);let o=a.getExtension(`EXT_color_buffer_float`)||a.getExtension(`EXT_color_buffer_half_float`)?b:p,s=!!a.getExtension(`EXT_color_buffer_float`),c=()=>s&&e.quality.tier!==`high`,l=(e,t,n=!1)=>new fr(4,4,{type:n?T:o,format:n?D:O,samples:e,depthBuffer:t,generateMipmaps:!1,minFilter:u,magFilter:u}),d=()=>e.quality.tier===`low`?0:4,f=e.quality.tier,m=l(d(),!0,c()),h=[l(0,!1,s),l(0,!1,s),l(0,!1,s),l(0,!1,s)],g=e=>({value:e}),_=(e,t,n=!1)=>new lm({glslVersion:xt,vertexShader:`precision highp float; in vec3 position;
`+EI,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,fog:!1,...n?{transparent:!0,blending:5,blendSrc:201,blendDst:201}:{}}),v=()=>({tSrc:g(null),uPx:g(new W)}),y=_(tL,v()),x=_(nL,v()),S=_(rL,v(),!0),C=_(aL,{...v(),tGlow:g(null),tRays:g(null),uRays:g(new G),uLens:g(new ur),uExposure:g(1),uContrast:g(1),uSaturation:g(1),uGrain:g(0),uHalation:g(0),uVignette:g(0),uBrightness:g(1),uSeed:g(0),uAspect:g(2),uShadow:g(new q),uHighlight:g(new q)}),w=_(iL,{...v(),uSun:g(new G),uReach:g(1),uAspect:g(2),uFirst:g(1)}),E=[l(0,!1,s),l(0,!1,s)],k=new G,A=new G,j=e=>{let t=Cb.uSunDir.value,n=r.getWorldDirection(A).dot(t);k.copy(r.position).addScaledVector(t,100).project(r);let i=Math.max(Math.abs(k.x),Math.abs(k.y)),a=n>.1?U.smoothstep(1.9-i,0,.9)*oL:0;C.uniforms.uRays.value.set(1,.66,.34).multiplyScalar(a),C.uniforms.tRays.value||(C.uniforms.tRays.value=E[1].texture),a<=0||(w.uniforms.uSun.value.set(k.x*.5+.5,k.y*.5+.5,0),w.uniforms.uAspect.value=m.width/m.height,w.uniforms.uFirst.value=1,w.uniforms.uReach.value=.92,F(w,e,E[0]),w.uniforms.uFirst.value=0,w.uniforms.uReach.value=.1,F(w,E[0],E[1]))},M=new wo;M.setAttribute(`position`,new so(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let N=new bc(M,C);N.frustumCulled=!1;let P=new sg,F=(e,n,r)=>{e.uniforms.tSrc.value=n.texture,e.uniforms.uPx.value.set(1/n.width,1/n.height),N.material=e,t.setRenderTarget(r),t.render(N,P)},I=()=>{if(e.quality.tier===`low`)return F(y,m,h[1]),j(m),F(x,h[1],h[2]),h[2].texture;F(y,m,h[0]),j(m);for(let e=1;e<4;e++)F(x,h[e-1],h[e]);let n=e.quality.tier===`high`?0:1;t.autoClear=!1;for(let e=3;e>n;e--)F(S,h[e],h[e-1]);return t.autoClear=!0,h[n].texture};o8(i,e.quality.tier,e.time),d8(t),t.setRenderTarget(m);let ee=new W;return{render(){if(o8(i,e.quality.tier,e.time),d8(t),f!==e.quality.tier){f=e.quality.tier;let{width:t,height:n}=m;m.dispose(),m=l(d(),!0,c()),m.setSize(t,n)}t.setRenderTarget(m),hk(t,n,r,e.quality.tier),t.render(n,r);let a=C.uniforms;a.uHalation.value=i.halation*(e.quality.tier===`low`?1.5:1),i.halation>0&&(a.tGlow.value=I()),a.uLens.value.set(e.quality.tier===`low`?0:hN.wet,hN.rush,hN.slide,e.time%600),a.uExposure.value=i.exposure,a.uContrast.value=i.contrast,a.uSaturation.value=i.saturation,a.uGrain.value=i.grain,a.uVignette.value=i.vignette,a.uBrightness.value=e.settings.values.brightness,a.uSeed.value=e.time*13.7%7,a.uAspect.value=m.width/m.height,a.uShadow.value.setHex(i.shadowTint,ht),a.uHighlight.value.setHex(i.highlightTint,ht),F(C,m,null)},resize(e,n,r){t.setPixelRatio(r),t.setSize(e,n,!1),t.getDrawingBufferSize(ee),m.setSize(ee.x,ee.y),h.forEach((e,t)=>e.setSize(Math.max(2,ee.x>>t+2),Math.max(2,ee.y>>t+2))),E.forEach(e=>e.setSize(Math.max(2,ee.x>>2),Math.max(2,ee.y>>2)))},dispose(){m.dispose(),[...h,...E].forEach(e=>e.dispose()),[w,y,x,S,C].forEach(e=>e.dispose()),M.dispose()}}}var cL=4,lL=.16,uL=.35,dL=1.1,fL=1.2;function pL(e,t,n){let r=-Math.sin(e)*t-Math.cos(e)*n,i=Math.cos(e)*t-Math.sin(e)*n;return Math.atan2(i,r)}function mL(e,t){let n=document.createElement(`div`);n.className=`hud`,n.hidden=!0,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`
    <div class="hud-centre">
      <div class="hud-cross"><i></i><i></i><i></i><i></i><b></b></div>
      <svg class="hud-hit" viewBox="-20 -20 40 40">
        <path d="M-12-12L-6-6M12-12L6-6M-12 12L-6 6M12 12L6 6"/>
        <path class="head" d="M0-17L4-13L0-9L-4-13Z"/>
      </svg>
    </div>
    <div class="hud-status">
      <div class="hud-health" hidden><i></i></div>
    </div>
    <div class="hud-gun">
      <div class="hud-ammo"><span class="hud-name"></span><span class="hud-mag"></span><span class="hud-reserve"></span></div>
      <div class="hud-reload idle"><i></i></div>
    </div>`;let r=e=>n.querySelector(e),i=r(`.hud-centre`),a=r(`.hud-cross`),o=r(`.hud-hit`),s=r(`.hud-health`),c=s.firstElementChild,l=r(`.hud-reload`),u=l.firstElementChild,d=r(`.hud-ammo`),f=r(`.hud-mag`),p=r(`.hud-reserve`),m=r(`.hud-name`),h=r(`.hud-gun`),g=!0,_=()=>{g=!0};window.addEventListener(`resize`,_);function v(){g=!1,h.style.right=``;let t=e.ui.querySelector(`.ctl-pause`)?.getBoundingClientRect();if(!t||t.width===0||t.left<window.innerWidth/2||t.top>60)return;let n=window.innerWidth-t.left+10;n>window.innerWidth-h.getBoundingClientRect().right&&(h.style.right=`${Math.ceil(n)}px`)}function y(e){return Array.from({length:cL},()=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`class`,`hud-arc ${e}`),t.setAttribute(`viewBox`,`-110 -110 220 220`);let n=e===`hurt`?88:102;return t.innerHTML=`<path d="M${-n*.4226} ${-n*.9063}A${n} ${n} 0 0 1 ${n*.4226} ${-n*.9063}"/>`,i.appendChild(t),{el:t,x:0,z:0,left:0,life:1,angle:999,opacity:0}})}let b=y(`hurt`),x=y(`warn`);e.ui.appendChild(n);function S(e,t,n,r){let i=e[0];for(let r of e){if(r.left>0&&Math.hypot(r.x-t,r.z-n)<2){i=r;break}r.left<i.left&&(i=r)}i.x=t,i.z=n,i.left=i.life=r}let C=0,w=-1,T=-1,E=-1,D=-1,O=-1,k=-1,A=-1;function j(){C=0,o.classList.remove(`on`);for(let e of[b,x])for(let t of e)t.left=0,t.opacity=0,t.el.style.opacity=`0`}let M=[e.settings.onChange(_),()=>window.removeEventListener(`resize`,_),e.events.on(`state`,t=>{(function(){let t=(e.state.phase===`playing`||e.state.phase===`dead`)&&!e.state.paused;n.hidden=!t,a.hidden=e.state.phase!==`playing`})(),(t.paused||t.phase!==`playing`)&&j()}),e.events.on(`enemy:hit`,e=>{C>lL&&!e.killed||(C=e.killed?uL:lL,o.classList.toggle(`kill`,e.killed),o.classList.toggle(`headshot`,e.headshot),o.classList.add(`on`))}),e.events.on(`player:damage`,e=>S(b,e.from.x,e.from.z,dL)),e.events.on(`enemy:warn`,e=>S(x,e.position.x,e.position.z,fL))];function N(t,n,r){let i=e.player;for(let e of t){if(e.left<=0&&e.opacity===0)continue;e.left=Math.max(0,e.left-n);let t=pL(i.yaw,e.x-i.position.x,e.z-i.position.z),a=Math.round(Math.min(1,e.left/e.life*2)*20)/20;Math.abs(t)<r&&(a=0);let o=Math.round(t*180/Math.PI);o!==e.angle&&(e.angle=o,e.el.style.rotate=`${o}deg`),a!==e.opacity&&(e.opacity=a,e.el.style.opacity=String(a))}}return{update:function(r){let i=e.player,h=e.camera;g&&!n.hidden&&v();let _=Math.tan(h.fov*Math.PI/360),y=Math.round(Math.tan(t.spread)/_*(window.innerHeight/2))+3;y!==w&&(w=y,a.style.setProperty(`--hud-gap`,`${y}px`));let S=i.sprinting?0:Math.round((1-i.aim)*10)/10;S!==T&&(T=S,a.style.opacity=String(S)),C>0&&(C-=r)<=0&&o.classList.remove(`on`);let j=t.current,M=t.list[j];j!==O&&(O=j,m.textContent=M.name,E=-1),M.magazine!==E&&(E=M.magazine,f.textContent=String(E),d.classList.toggle(`low`,E<=M.magazineSize*.25)),M.reserve!==D&&(D=M.reserve,p.textContent=`/ ${D}`);let P=t.reloading?Math.round(t.reloadProgress*45)/45:-1;P!==A&&(A=P,l.classList.toggle(`idle`,P<0),u.style.scale=`${Math.max(0,P)} 1`);let F=Math.ceil(i.health);F!==k&&(k=F,s.hidden=F>=i.maxHealth,s.classList.toggle(`low`,F<=35),c.style.scale=`${F/i.maxHealth} 1`),N(b,r,0),N(x,r,Math.atan(_*h.aspect))},clear:j,dispose(){for(let e of M)e();n.remove()}}}var hL=.7,gL=2.2,_L=[{id:`rifle`,name:`Rifle`,auto:!0,magazine:30,reserve:120,interval:.1,damage:26,reload:2.1,holster:.18,draw:.38,spread:{hip:.02,aim:.0025,bloom:.0045,bloomMax:.032,move:.02,air:.012},recoil:[[0,.62],[.04,.45],[-.03,.42],[.02,.42],[.08,.4],[.14,.36],[.18,.32],[.2,.28],[.18,.24],[.1,.22],[-.04,.2],[-.16,.18],[-.24,.16],[-.26,.15],[-.22,.14],[-.14,.14],[.02,.13],[.16,.12],[.22,.12],[.2,.11]],loopFrom:8,aimRecoil:.55,crouchRecoil:.75},{id:`sidearm`,name:`Sidearm`,auto:!1,magazine:12,reserve:48,interval:.12,damage:40,reload:1.4,holster:.12,draw:.22,spread:{hip:.014,aim:.002,bloom:.017,bloomMax:.05,move:.012,air:.01},recoil:[[.1,1.25],[-.12,1.15],[.14,1.2],[-.1,1.15]],loopFrom:0,aimRecoil:.65,crouchRecoil:.8}];function vL(e,t,n){let r=Math.cos(t);return n.set(-Math.sin(e)*r,Math.sin(t),-Math.cos(e)*r)}var yL=new G,bL=new G;function xL(e,t,n=Math.random){if(t<=0)return e;yL.set(-e.z,0,e.x),yL.lengthSq()<1e-8&&yL.set(1,0,0),yL.normalize(),bL.crossVectors(yL,e);let r=Math.tan(t)*Math.sqrt(n()),i=n()*Math.PI*2;return e.addScaledVector(yL,Math.cos(i)*r).addScaledVector(bL,Math.sin(i)*r).normalize()}var SL=()=>({kind:`none`,provider:null,id:-1,headshot:!1,distance:0,end:new G,normal:new G,surface:`concrete`}),CL=2;function wL(){let e={hit:!1,distance:0,point:new G,normal:new G,surface:`concrete`},t={id:-1,distance:0,point:new G,normal:new G,headshot:!1},n=new G,r=new G;function i(t,n,i,a){r.subVectors(i,n);let o=r.length();return o<1e-4?!1:(r.divideScalar(o),t.raycast(n,r,Math.min(a,o-.05),e))}function a(t){return t.kind=`world`,t.provider=null,t.id=-1,t.headshot=!1,t.distance=e.distance,t.end.copy(e.point),t.normal.copy(e.normal),t.surface=e.surface,t}return{trace(r,o,s,c,l,u){if(i(r,s,l,1/0))return a(u);u.kind=`none`,u.provider=null,u.id=-1,u.headshot=!1;let d=250;r.raycast(s,c,250,e)&&(d=e.distance,u.kind=`world`,u.normal.copy(e.normal),u.surface=e.surface);for(let e=0;e<o.length;e++){let n=o[e];!n.raycast(s,c,d,t)||t.distance>=d||(d=t.distance,u.kind=`target`,u.provider=n,u.id=t.id,u.headshot=t.headshot,u.normal.copy(t.normal),u.surface=`flesh`)}return u.distance=d,u.end.copy(c).multiplyScalar(d).add(s),n.copy(l),i(r,n,u.end,CL)?a(u):u}}}var TL=.45,EL=.14,eR=.035,tR=.32,nR=62,rR=70,iR=1/60,aR=2e-4;function oR(){let e=new G,t=new G,n={strength:0,right:0,up:0};function r(r,i,a,o,s=0,c=0){n.strength=0;let l=a.yaw+a.recoil.x-s,u=a.pitch+a.recoil.y+c,d=Math.tan(o*Math.PI/360)/Math.tan(nR*Math.PI/360),f=1/0,p=null;for(let o=0;o<i.length;o++){let s=i[o].targets;for(let i=0;i<s.length;i++){let o=s[i];if(!o.alive)continue;vL(l,u,t);let c=e.subVectors(o.chest,a.eye).dot(t);if(c<=.5||c>rR)continue;let m=U.clamp(a.eye.y+t.y*c,o.chest.y-.15,o.head.y);e.set(o.chest.x,m,o.chest.z),t.subVectors(e,a.eye);let h=t.length(),g=Math.atan2(-t.x,-t.z),_=-U.euclideanModulo(g-l+Math.PI,Math.PI*2)+Math.PI,v=Math.asin(U.clamp(t.y/h,-1,1))-u,y=Math.hypot(_*Math.cos(u),v),b=Math.atan(tR/h),x=b+eR*d,S=b+.11*d,C=y/S;C>=1||C>=f||(r.lineOfSight(a.eye,o.chest)||r.lineOfSight(a.eye,o.head))&&(f=C,p=o,n.strength=1-U.smoothstep(y,x*.6,S),n.right=_,n.up=v)}}return p||(n.strength=0),n}return{find:r,apply:function(e,t,n,i,a,o){let s=t.look.length()>aR,c=t.move.length()>.1;if(!s&&!c)return;let l=Math.max(1,Math.ceil(e/iR-.001)),u=e/l,d=t.look.x/l,f=t.look.y/l,p=0,m=0;for(let e=0;e<l;e++){let e=r(n,i,a,o,p,m),t=1-TL*e.strength,s=d*t,c=f*t,l=e.right-s,h=e.up-c,g=Math.hypot(l,h);if(e.strength>0&&g>1e-4){let t=Math.min(g,EL*e.strength*u)/g;s+=l*t,c+=h*t}p+=s,m+=c}t.look.set(p,m)}}}var sR=.08,cR=.1,lR=.12,uR=1e-6;function dR(e,t){let n=e.map(e=>({id:e.id,name:e.name,magazine:e.magazine,magazineSize:e.magazine,reserve:e.reserve})),r=0,i=0,a=!1,o=10,s=0,c=-1,l=-1,u=0,d=0,f=0,p=!1,m=0;function h(){c=-1}function g(){let i=n[r];return c>=0||l>=0||i.magazine>=i.magazineSize||i.reserve<=0?!1:(c=0,a=!1,m=0,t.reload(r,e[r].reload),!0)}return{list:n,step:function(_,v){v.swap&&(l===0?(d=(d+1)%e.length,t.swap(d)):function(e){h(),l=0,u=0,d=e,a=!1,p=!1,f=0,m=0,t.swap(e)}((r+1)%e.length)),(o+=_)>e[r].interval+lR&&(s=0),i-=_,!a&&i<0&&(i=0),v.trigger||(p=!1);let y=v.pressed||m>0;if(m=v.pressed?cR-_:m-_,l>=0){u+=_,l===0&&u>=e[r].holster-uR&&(u-=e[r].holster,l=1,r=d,i=0,s=0),l===1&&u>=e[r].draw-uR&&(l=-1),a=!1;return}let b=e[r],x=n[r];if(c>=0){if((c+=_)>=b.reload-uR){let e=Math.min(x.magazineSize-x.magazine,x.reserve);x.magazine+=e,x.reserve-=e,c=-1,i=0}a=!1;return}if(v.reload&&g(),c>=0)return;let S=y||v.auto||b.auto&&v.trigger,C=!1;for(;S&&i<=uR;){if(x.magazine<=0){(!p||v.pressed)&&(p=!0,t.empty(r),g()),m=0;break}if(x.magazine--,i+=b.interval,o=0,m=0,C=!0,t.shot(r,s++),!b.auto||!v.trigger)break}a=b.auto&&v.trigger&&x.magazine>0&&(C||a),x.magazine<=0&&x.reserve>0?(f+=_)>=.35&&!v.trigger&&g():f=0},get current(){return r},set current(t){r=Math.max(0,Math.min(e.length-1,Math.floor(t))),l=-1,h(),a=!1,i=0,s=0},get state(){return l>=0?`swapping`:c>=0?`reloading`:n[r].magazine<=0?`empty`:i>uR?`firing`:`idle`},get reloading(){return c>=0},get reloadProgress(){return c<0?0:Math.min(1,c/e[r].reload)},get swapping(){return l>=0},get holstered(){return l<0?0:l===0?Math.min(1,u/e[r].holster):Math.max(0,1-u/e[r].draw)},cancelReload:h,halt(){h(),l===0&&(r=d),l=-1,a=!1,i=0,s=0,f=0,p=!1,m=0},addAmmo(t){n.forEach((n,r)=>{n.reserve=Math.min(e[r].reserve,n.reserve+Math.ceil(e[r].reserve*Math.max(0,t)))})},reset(){this.halt(),r=0,o=10,n.forEach((t,n)=>{t.magazine=e[n].magazine,t.reserve=e[n].reserve})}}}var fR=U.DEG2RAD,pR=.18;function mR(e){let t=new W,n=10,r=e.pitch;return{kick(r,i){let a=r.recoil.length,[o,s]=r.recoil[i<a?i:r.loopFrom+(i-r.loopFrom)%(a-r.loopFrom)],c=fR*U.lerp(1,r.aimRecoil,e.aim)*(e.crouching?r.crouchRecoil:1);t.x-=o*c,t.y=Math.min(.2,t.y+s*c),n=0},update(i){n+=i;let a=e.pitch-r;if(a<0&&t.y>0&&e.recoil.y>0){let n=Math.min(-a,t.y,e.recoil.y);t.y-=n,e.recoil.y-=n,e.pitch+=n}r=e.pitch;let o=Math.min(i,n-pR);o>0&&t.multiplyScalar(Math.exp(-9*o)),e.recoil.lerp(t,1-Math.exp(-32*i)),n>.6&&e.recoil.lengthSq()<1e-8&&(e.recoil.set(0,0),t.set(0,0))},reset(){t.set(0,0),e.recoil.set(0,0),n=10,r=e.pitch}}}var hR=20,gR=230,_R=7,vR=72,yR=48,bR=(e,t,n,r,i,a,o,s)=>({color:new q(e),count:t,size:n,grow:r,life:i,speed:a,gravity:o,alpha:s}),xR={metal:bR(9081496,2,.08,.5,.3,.7,0,.5),rock:bR(8222314,5,.1,.8,.6,1.3,2,.75),wood:bR(8017974,5,.06,.45,.5,1.8,5,.85),concrete:bR(0xa8a498,5,.1,.8,.6,1.2,1.5,.75),water:bR(0xd6e6ea,7,.08,.5,.5,2.6,9,.8),flesh:bR(6165520,4,.07,.4,.3,1.2,3,.85),glass:bR(0xcfe8ee,4,.04,.1,.45,2.4,8,.9)},SR=bR(0xffffff,6,.028,-.02,.22,5,9,1);SR.color.setRGB(6,2.6,.7);function CR(e,t){let n=new _i;n.name=`weapon-effects`,e.scene.add(n);let r=new wo,i=new Float32Array(240),a=new Float32Array(240),o=[];for(let e=0;e<hR;e++){let t=e*4;o.push(t,t+1,t+2,t+2,t+1,t+3);for(let e=2;e<4;e++)a.set([3.2,1.9,.8],t*3+e*3)}r.setAttribute(`position`,new so(i,3).setUsage(bt)),r.setAttribute(`color`,new so(a,3)),r.setIndex(o);let s=new nc({vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0}),c=new bc(r,s);c.frustumCulled=!1,c.visible=!1,n.add(c);let l=Array.from({length:hR},()=>({from:new G,dir:new G,length:0,travelled:0,live:!1})),u=0,d=new wp(1,1),f=new dl(new Float32Array(vR),1).setUsage(bt);d.setAttribute(`aAlpha`,f);let p=new nc({transparent:!0,depthWrite:!1});p.onBeforeCompile=e=>{e8(e),e.vertexShader=`attribute float aAlpha;
varying vec3 vPuff;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vPuff = vec3(position.xy, aAlpha);`),e.fragmentShader=`varying vec3 vPuff;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
  diffuseColor.a *= vPuff.z * smoothstep(0.5, 0.18, length(vPuff.xy));`)},p.customProgramCacheKey=()=>`impact-puff`;let m=new yl(d,p,vR);m.instanceMatrix.setUsage(bt);let h=new q(1,1,1);for(let e=0;e<vR;e++)m.setColorAt(e,h);m.count=0,m.frustumCulled=!1,m.visible=!1,n.add(m);let g=Array.from({length:vR},()=>({position:new G,velocity:new G,kind:SR,age:0,live:!1})),_=0,v=new rd(.032,9),y=new nc({color:789774,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new yl(v,y,yR);b.count=0,b.frustumCulled=!1,b.visible=!1,n.add(b);let x=0,S=new K,C=new yn,w=new G,T=new G,E=new G,D=new G,O=new G,k=new G,A=new G(0,0,1);function j(e,t){let n=l[u];u=(u+1)%hR,n.from.copy(e),n.dir.subVectors(t,e),n.length=n.dir.length(),n.live=n.length>1.5,n.live&&(n.dir.divideScalar(n.length),n.travelled=Math.min(n.length,2.5))}function M(e,t,n){for(let r=0;r<n.count;r++){let r=g[_];_=(_+1)%vR,r.kind=n,r.live=!0,r.age=0,r.position.copy(e).addScaledVector(t,.04),r.velocity.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.2).addScaledVector(t,.4+Math.random()*.8).multiplyScalar(n.speed)}}let N=[e.events.on(`weapon:fire`,e=>{j(e.byPlayer&&t?t(T):e.origin,e.end)}),e.events.on(`impact`,function(e){M(e.point,e.normal,xR[e.surface]),(e.surface===`metal`||e.surface===`glass`||e.surface===`rock`)&&M(e.point,e.normal,SR),e.surface!==`water`&&e.surface!==`flesh`&&e.surface!==`glass`&&(C.setFromUnitVectors(A,e.normal),T.copy(e.point).addScaledVector(e.normal,.006),b.setMatrixAt(x,S.compose(T,C,w.setScalar(.8+Math.random()*.5))),x=(x+1)%yR,b.count=Math.min(yR,b.count+1),b.instanceMatrix.needsUpdate=!0,b.visible=!0)})];return{root:n,update:function(t){let n=e.camera.position,a=!1;for(let e=0;e<hR;e++){let r=l[e],o=e*12;if(r.live){let e=Math.min(r.travelled,r.length),s=Math.max(0,r.travelled-_R);if(s>=r.length)r.live=!1;else{D.copy(r.from).addScaledVector(r.dir,e),O.copy(r.from).addScaledVector(r.dir,Math.min(s,e)),k.subVectors(n,D),E.crossVectors(r.dir,k).normalize();let c=Math.min(.016,.003+k.length()*9e-4);i[o]=O.x+E.x*c*.4,i[o+1]=O.y+E.y*c*.4,i[o+2]=O.z+E.z*c*.4,i[o+3]=O.x-E.x*c*.4,i[o+4]=O.y-E.y*c*.4,i[o+5]=O.z-E.z*c*.4,i[o+6]=D.x+E.x*c,i[o+7]=D.y+E.y*c,i[o+8]=D.z+E.z*c,i[o+9]=D.x-E.x*c,i[o+10]=D.y-E.y*c,i[o+11]=D.z-E.z*c,r.travelled+=gR*t,a=!0}}r.live||i.fill(0,o,o+12)}c.visible=a,a&&(r.attributes.position.needsUpdate=!0);let o=0;for(let n=0;n<vR;n++){let r=g[n];if(!r.live)continue;r.age+=t;let i=r.age/r.kind.life;i>=1?r.live=!1:(r.velocity.multiplyScalar(Math.exp(-3*t)),r.velocity.y-=r.kind.gravity*t,r.position.addScaledVector(r.velocity,t),w.setScalar(Math.max(.005,r.kind.size+r.kind.grow*r.kind.size*3*Math.sqrt(i))),m.setMatrixAt(o,S.compose(r.position,e.camera.quaternion,w)),m.setColorAt(o,r.kind.color),f.array[o]=r.kind.alpha*(1-i*i),o++)}m.count=o,m.visible=o>0,o>0&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,f.needsUpdate=!0)},clear:function(e=!1){for(let e of l)e.live=!1;for(let e of g)e.live=!1;i.fill(0),c.visible=m.visible=!1,m.count=0,e&&(b.count=x=0,b.visible=!1)},dispose(){for(let e of N)e();e.scene.remove(n);for(let e of[r,s,d,p,v,y,m,b])e.dispose()}}}var wR=new G;function TR(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wR.copy(t),wR[r]=0,wR.normalize();let l=.5*o/(o+s),u=1-wR.angleTo(e)/c;return Math.sign(wR[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ER=class e extends td{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=TR(m,c,`z`,`y`,i,n),f[a+1]=1-TR(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-TR(m,c,`z`,`y`,i,n),f[a+1]=1-TR(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-TR(m,c,`x`,`z`,i,e),f[a+1]=TR(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-TR(m,c,`x`,`z`,i,e),f[a+1]=1-TR(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-TR(m,c,`x`,`y`,i,e),f[a+1]=1-TR(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=TR(m,c,`x`,`y`,i,e),f[a+1]=1-TR(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ez={steel:3818572,edge:6714235,black:1909543,grip:2828581,sand:8747612,glove:4208687,sleeve:5067856};function tz(){let e=[];function t(t,n,r=0){let i=t.index?t.toNonIndexed():t;i!==t&&t.dispose(),i.deleteAttribute(`uv`);let a=i.getAttribute(`position`).count,o=new q(n),s=new Float32Array(a*3);for(let e=0;e<a;e++)o.toArray(s,e*3);i.setAttribute(`color`,new so(s,3)),i.setAttribute(`aGlow`,new so(new Float32Array(a).fill(r),1)),e.push(i)}return{block(e,n,r,i,a,o,s,c=0,l=0,u=!1){t(new ER(e,n,r,2,Math.min(e,n,r)*.28).rotateX(c).rotateY(l).translate(i,a,o),s,u?-1:0)},tube(e,n,r,i,a,o,s=12){t(new id(e,e,n,s).rotateX(Math.PI/2).translate(r,i,a),o)},ring(e,n,r,i,a,o){t(new Ep(e,n,8,24).translate(r,i,a),o)},arm(e,n,r,i,a,o,s,c){t(new ER(e,n,r,2,Math.min(e,n,r)*.28).rotateX(s).rotateY(c).translate(i,a,o),ez.sleeve,-1)},dot(e,n,r,i){t(new Tp(e,8,6).translate(n,r,i),0xff5a1e,1)},merge(){let t=T8(e);for(let t of e)t.dispose();return e.length=0,t}}}function nz(e,t){return e.onBeforeCompile=e=>{e8(e),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
  gl_Position.z = (gl_Position.z + gl_Position.w) * 0.02 - gl_Position.w;`),t&&(e.uniforms.uAim=t.aim,e.vertexShader=`attribute float aGlow;
uniform float uAim;
varying float vGlow;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vGlow = max(aGlow, 0.0);
  if (aGlow < 0.0) transformed.y -= uAim * 0.45;`),e.fragmentShader=`varying float vGlow;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vGlow * 4.0;
  // Sunset on the top faces and round the edges, so the gun never reads as a flat black shape.
  float top = max(normal.y, 0.0);
  float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += vec3(1.0, 0.55, 0.24) * (0.09 * top * top + 0.22 * rim * rim * rim);`))},e.customProgramCacheKey=()=>t?`viewmodel-gun`:`viewmodel`,e}function rz(){let e=tz();e.block(.036,.042,.2,0,-.036,-.03,ez.steel);for(let t=0;t<5;t++)e.block(.039,.03,.005,0,-.034,.055-t*.012,ez.black);e.block(.034,.024,.17,0,-.066,-.038,ez.black),e.block(.03,.01,.07,0,-.082,-.08,ez.edge),e.tube(.009,.014,0,-.033,-.135,ez.black),e.block(.034,.105,.052,0,-.118,.045,ez.grip,-.22),e.block(.038,.07,.036,0,-.115,.045,ez.sand,-.22),e.block(.01,.008,.055,0,-.1,-.012,ez.black),e.block(.009,.018,.012,-.0095,-.009,.06,ez.black),e.block(.009,.018,.012,.0095,-.009,.06,ez.black),e.block(.005,.016,.008,0,-.009,-.12,ez.black),e.dot(.0022,0,0,-.12),e.block(.06,.075,.07,.006,-.118,.055,ez.glove,-.2),e.block(.018,.018,.07,.024,-.084,.015,ez.glove),e.arm(.08,.08,.32,.07,-.2,.22,.4,.35);let t=tz();return t.block(.026,.09,.038,0,-.14,.05,ez.steel,-.22),t.block(.036,.012,.05,0,-.185,.06,ez.black,-.22),t.block(.04,.062,.062,-.03,-.13,.04,ez.glove,-.2),t.block(.05,.022,.03,-.006,-.125,.004,ez.glove),t.arm(.074,.074,.3,-.11,-.21,.19,.4,-.45),{body:e.merge(),magazine:t.merge(),muzzle:new G(0,-.033,-.145),scale:.9,hip:new G(.155,-.09,-.46),aimed:new G(0,0,-.38)}}function iz(){let e=tz();e.block(.052,.07,.25,0,-.098,0,ez.steel),e.block(.03,.014,.25,0,-.058,-.01,ez.black);for(let t=0;t<8;t++)e.block(.034,.006,.012,0,-.049,.08-t*.028,ez.edge);e.block(.056,.022,.12,0,-.105,.01,ez.sand),e.block(.048,.054,.2,0,-.09,-.22,ez.black),e.block(.052,.012,.17,0,-.078,-.22,ez.edge),e.tube(.011,.16,0,-.084,-.39,ez.steel),e.tube(.018,.06,0,-.084,-.49,ez.black,8),e.tube(.008,.19,0,-.058,-.24,ez.edge,8),e.block(.036,.04,.14,0,-.1,.19,ez.black),e.block(.048,.11,.05,0,-.13,.27,ez.steel),e.block(.038,.11,.048,0,-.176,.065,ez.grip,-.35),e.block(.012,.01,.07,0,-.152,.005,ez.black),e.block(.034,.02,.05,0,-.04,-.02,ez.steel),e.ring(.027,.0045,0,0,-.02,ez.black),e.block(.008,.01,.012,0,-.03,-.02,ez.black),e.dot(.0017,0,0,-.02),e.block(.006,.03,.008,0,-.045,-.31,ez.black),e.block(.062,.07,.085,.006,-.175,.078,ez.glove,-.3),e.block(.022,.022,.07,.022,-.142,.04,ez.glove),e.arm(.085,.085,.32,.07,-.245,.25,.35,.32);let t=tz();return t.block(.032,.1,.062,0,-.175,-.055,ez.steel,.12),t.block(.034,.075,.062,0,-.245,-.072,ez.sand,.3),t.block(.066,.04,.09,-.006,-.135,-.21,ez.glove),t.block(.02,.06,.08,.034,-.11,-.21,ez.glove),t.arm(.078,.078,.34,-.1,-.23,-.04,.45,-.5),{body:e.merge(),magazine:t.merge(),muzzle:new G(0,-.084,-.53),scale:.72,hip:new G(.22,-.08,-.52),aimed:new G(0,0,-.44)}}var az=58,oz=.045,sz=U.smoothstep,cz=(e,t,n,r,i)=>sz(e,t,n)*(1-sz(e,r,i));function lz(e,t){let n=[],r=[],i=(e,t,i,a,o)=>{n.push(Math.cos(e)*t,Math.sin(e)*t,0),r.push(i,a,o)};for(let e=0;e<14;e++)i(0,0,7,5,2.6),i(e/14*Math.PI*2,.042,0,0,0),i((e+1)/14*Math.PI*2,.042,0,0,0);e.forEach((e,n)=>{let r=.065+(n*37+t*53)%11*.0045;i(e-.42,.018,3.4,1.5,.4),i(e,r,0,0,0),i(e+.42,.018,3.4,1.5,.4),i(0,0,4,2.2,.7),i(e-.42,.018,3.4,1.5,.4),i(e+.42,.018,3.4,1.5,.4)});let a=new wo;return a.setAttribute(`position`,new J(n,3)),a.setAttribute(`color`,new J(r,3)),a}function uz(e,t){let n=new _i;n.name=`view-model`;let r=new _i;n.add(r);let i={value:0},a=nz(new fm({vertexColors:!0,shininess:42,specular:3422268}),{aim:i}),o=[iz(),rz()],s=o.map(e=>{let t=new bc(e.body,a),n=new bc(e.magazine,a);t.frustumCulled=n.frustumCulled=!1;let i=new _i;return i.add(t,n),i.visible=!1,r.add(i),{group:i,magazine:n}}),c=[lz([.2,1.9,3.3,5.1],0),lz([.9,2.4,4.4],1),lz([1.4,3,3.9,5.6,.1],2)],l=nz(new nc({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,forceSinglePass:!0})),u=new bc(c[0],l);u.frustumCulled=!1,u.renderOrder=10,u.visible=!1,r.add(u);let d=new hg(0xffa050,0,11,2);n.visible=!1,e.scene.add(n,d);let f=0,p=0,m=0,h=!1,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=new W;return{root:n,place:function(a){let c=e.player,l=e.camera,w=t.current,T=o[w];m=!c.flying||c.aim>.05||t.reloading||e.input.held(`fire`)?0:m+a,p=U.clamp(p+(m>.8?2.2:-9)*a,0,1),n.visible=c.alive&&p<.99,p>.99!==h&&typeof document<`u`&&(h=!h,document.documentElement?.classList?.toggle(`peaceful`,h));for(let e=0;e<s.length;e++)s[e].group.visible=e===w;let E=sz(c.aim,0,1);i.value=E,r.scale.setScalar(T.scale);let D=1-.9*E,O=Math.hypot(c.velocity.x,c.velocity.z);v+=((c.sprinting&&O>3&&!t.reloading?1:0)-v)*Math.min(1,9*a),b+=((c.grounded?Math.min(1.5,O/4.2):0)-b)*Math.min(1,8*a),y+=O*a*1.85;let k=U.euclideanModulo(c.yaw-x+Math.PI,Math.PI*2)-Math.PI,A=c.pitch-S;x=c.yaw,S=c.pitch;let j=1-Math.exp(-10*a);C.x=U.clamp(C.x+k*.25,-.05,.05)*(1-j),C.y=U.clamp(C.y-A*.25,-.04,.04)*(1-j);for(let e=Math.min(a,.1);e>1e-6;e-=1/60){let t=Math.min(e,1/60);_+=(-560*g-42*_)*t,g+=_*t}let M=t.reloading?t.reloadProgress:0,N=cz(M,0,.16,.82,1),P=cz(M,.14,.34,.52,.72),F=cz(M,.72,.78,.78,.86),I=Math.max(t.holstered,p);r.position.lerpVectors(T.hip,T.aimed,E),r.position.x+=(C.x*.5+Math.sin(y)*.011*b)*D-.06*v-.03*N,r.position.y+=(C.y*.5-Math.abs(Math.cos(y))*.012*b)*D-.07*v-.035*N+.012*F-.3*I-g*.05*D,r.position.z+=g*(.55-.3*E),r.rotation.set(g*(.9-.7*E)+C.y*D-.3*v+.22*N-.8*I,C.x*D+.75*v+.2*N,C.x*.8*D+.2*v+.55*N-.08*F,`YXZ`),s[w].magazine.position.set(-.05*P,-.3*P,.04*P),f-=a,u.visible=f>0,d.intensity*=Math.exp(-32*a),d.intensity<.05&&(d.intensity=0),n.position.copy(l.position),n.quaternion.copy(l.quaternion);let ee=Math.tan(U.degToRad(l.fov)/2)/Math.tan(U.degToRad(az)/2);n.scale.set(ee,ee,1),n.updateMatrixWorld(!0)},fire(){let n=o[t.current];_+=(t.current===0?2.2:3.6)*(1-.45*e.player.aim),f=oz,u.position.copy(n.muzzle),u.geometry=c[Math.floor(Math.random()*c.length)],u.rotation.z=Math.random()*Math.PI*2,u.scale.setScalar((t.current===0?1:.75)*(.8+Math.random()*.45)*(1-.6*e.player.aim)),u.visible=!0,this.muzzleWorld(d.position),d.intensity=22},muzzleWorld(e){return e.copy(o[t.current].muzzle).applyMatrix4(r.matrixWorld)},clear(){f=g=_=v=b=0,u.visible=!1,d.intensity=0,C.set(0,0),x=e.player?.yaw??0,S=e.player?.pitch??0},hide(){this.clear(),n.visible=!1},dispose(){e.scene.remove(n,d);for(let e of o)e.body.dispose(),e.magazine.dispose();for(let e of c)e.dispose();a.dispose(),l.dispose(),d.dispose()}}}var dz=.18,fz=.14,pz=.11,mz=.22,hz=1.5;function gz(e){let t=oR(),n=wL(),r=SL(),i=new G,a=new G,o=new G,s=new G,c={id:-1,distance:0,point:new G,normal:new G,headshot:!1},l=SL(),u={trigger:!1,pressed:!1,reload:!1,swap:!1},d={weapon:``,origin:a,dir:i,end:r.end,byPlayer:!0},f={point:r.end,normal:r.normal,surface:r.surface},p={weapon:``,duration:0},m={weapon:``},h=null,g=0,_=0,v=0,y=-1,b=0,x=dR(_L,{shot:function(t,o){let c=_L[t],l=e.player;T(i),s.set(-i.z,0,i.x).normalize();let u=1-l.aim;if(a.copy(l.eye).addScaledVector(i,.6).addScaledVector(s,.16*u),a.y-=.07+.08*u,xL(i,_),n.trace(e.collision,e.targets,l.eye,i,a,r),S?.fire(),d.weapon=c.id,e.events.emit(`weapon:fire`,d),h?.kick(c,o),g=Math.min(c.spread.bloomMax,g+c.spread.bloom),v=.18,w(c.id===`rifle`?9:16),r.kind!==`none`&&(f.surface=r.surface,e.events.emit(`impact`,f),r.kind===`target`)){let e=c.damage*function(e){let t=(e-30)/40;return 1-(1-hL)*Math.max(0,Math.min(1,t))}(r.distance)*(r.headshot?gL:1);r.provider.damage(r.id,e,r.headshot,r.end,i)}},empty(t){m.weapon=_L[t].id,e.events.emit(`weapon:empty`,m)},reload(t,n){p.weapon=_L[t].id,p.duration=n,e.events.emit(`weapon:reload`,p)},swap(t){g=0,m.weapon=_L[t].id,e.events.emit(`weapon:swap`,m)}}),S=e.params.shot?null:uz(e,x),C=e.params.shot?null:CR(e,S?e=>S.muzzleWorld(e):null);function w(t){if(e.settings.values.vibration)try{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;navigator.vibrate?.(t)}catch{}}function T(t){let n=e.player;return vL(n.yaw+n.recoil.x,U.clamp(n.pitch+n.recoil.y,-1.5,hz),t)}function E(){let t=_L[x.current].spread,n=e.player,r=n.aim,i=Math.min(1.5,Math.hypot(n.velocity.x,n.velocity.z)/$.walk);_=U.lerp(t.hip,t.aim,r)+g*(1-.65*r)+t.move*i*(1-.7*r)*(n.grounded?1:.35)+(n.grounded?0:t.air*(1-.85*r)),n.crouching&&(_*=.7)}function D(t){if(!e.settings.values.autoFire||e.player.sprinting||x.reloading||x.swapping)return y=-1,!1;T(o),n.trace(e.collision,e.targets,e.player.eye,o,e.player.eye,l);let r=!1;if(l.kind===`target`&&l.distance<250){let t=l.provider.targets;for(let n=0;n<t.length;n++)t[n].id===l.id&&(r=t[n].alive&&l.provider.raycast(e.player.eye,o,250,c))}return(y=r?y<0?0:y+t:-1)>=sR-1e-6}function O(){b=0,y=-1,g=0,x.halt()}let k={list:x.list,get current(){return x.current},set current(e){x.current=e},get reloading(){return x.reloading},get reloadProgress(){return x.reloadProgress},get spread(){return _},addAmmo:e=>x.addAmmo(e),reset:function(){O(),x.reset(),h?.reset(),e.player&&(e.player.aim=0),S?.clear(),C?.clear(!0)}},A=e.params.shot||!e.ui?null:mL(e,k),j=[];return{api:k,aimAssist:{name:`aim-assist`,update(n){e.state.phase===`playing`&&e.player.alive&&e.input.device===`touch`&&e.settings.values.aimAssist&&t.apply(n,e.input,e.collision,e.targets,e.player,e.camera.fov)}},system:{name:`weapons`,init(){h=mR(e.player),E(),j.push(e.events.on(`state`,t=>{if(t.phase!==`playing`||t.paused){O();try{navigator.vibrate?.(0)}catch{}t.phase!==`playing`&&(h.reset(),e.player.aim=0),S?.clear(),C?.clear(),t.phase!==`playing`&&!t.paused&&S?.hide()}}),e.events.on(`enemy:hit`,e=>{w(e.killed?40:24),e.killed&&(b=mz)}),e.events.on(`player:damage`,()=>w(45)))},update(t){let n=e.input,r=e.player,i=n.consume(`fire`),a=n.consume(`reload`),o=n.consume(`swap`);if(C?.update(t),e.state.phase!==`playing`||!r.alive){S?.hide(),A?.update(t);return}let s=n.held(`aim`)&&!r.sprinting&&!x.reloading&&!x.swapping;if(r.aim=U.clamp(r.aim+(s?t/dz:-t/fz),0,1),h.update(t),(v-=t)<0&&(g=Math.max(0,g-pz*Math.min(t,-v))),E(),b>0){let n=(b/mz)**2,r=(mz-b)*70;e.camera.rotation.z+=Math.sin(r)*.012*n,e.camera.rotation.x+=Math.sin(r*1.7)*.006*n,b-=t}S?.place(t);let c=D(t);u.trigger=n.held(`fire`)||c,u.pressed=i,u.auto=c,u.reload=a,u.swap=o,x.step(t,u),E(),A?.update(t)},dispose(){for(let e of j)e();S?.dispose(),C?.dispose(),A?.dispose()}}}}function _z(e,t,n,r){let i=r.safe.left+e.w/2,a=r.width-r.safe.right-e.w/2;return e.id===`stick`&&(r.leftHanded?i=Math.max(i,r.width*.6):a=Math.min(a,r.width*.4)),{x:Math.min(a,Math.max(i,t)),y:Math.min(r.height-r.safe.bottom-e.h/2,Math.max(r.safe.top+e.h/2,n))}}function vz(e,t,n){return n&&Math.abs(e.x-n.x)<(e.w+n.w)/2&&Math.abs(e.y-n.y)<(e.h+n.h)/2?!1:t.every(t=>t.id===e.id||hb(e,t)>=7.5)}function yz(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function bz(e,t,n=``){let r=yz(`button`,`menu-btn ${n}`.trim(),e);return r.type=`button`,r.addEventListener(`click`,t),r}var xz=0;function Sz(e,t,n){let r=yz(`div`,`menu-row menu-${e}`),i=yz(`div`,`menu-text`),a=yz(`span`,`menu-label`,t),o=yz(`span`,`menu-hint`,n);return a.id=`menu-l${++xz}`,o.id=`menu-h${xz}`,i.append(a,o),r.append(i),{root:r,describe:e=>{e.setAttribute(`aria-labelledby`,a.id),e.setAttribute(`aria-describedby`,o.id)},state:(e,t)=>{o.textContent=e||t||n,o.hidden=!o.textContent,r.classList.toggle(`off`,!!e)}}}function Cz(e){let t=Sz(`slider`,e.label,e.hint??``),n=yz(`output`,`menu-value`),r=yz(`input`,`menu-range`);r.type=`range`,r.dataset.setting=e.key,r.step=String(e.step),t.describe(r),t.root.append(n,r);let i=()=>{let t=Number(r.value);n.textContent=e.format(t),r.setAttribute(`aria-valuetext`,e.format(t));let i=Number(r.max)-Number(r.min);r.style.setProperty(`--fill`,`${i>0?(t-Number(r.min))/i*100:100}%`)};return r.addEventListener(`input`,()=>{e.set(Number(r.value)),i()}),{el:t.root,sync(n,a){let[o,s]=e.bounds?.()??[e.min,e.max];r.min=String(o),r.max=String(s),r.value=String(e.get()),r.disabled=!!n,t.state(n,a),i()}}}function wz(e){let t=Sz(`toggle`,e.label,e.hint??``),n=yz(`button`,`menu-switch`);return n.type=`button`,n.dataset.setting=e.key,n.setAttribute(`role`,`switch`),n.append(yz(`i`)),t.describe(n),t.root.append(n),n.addEventListener(`click`,()=>e.set(!e.get())),t.root.addEventListener(`click`,e=>{!n.disabled&&!n.contains(e.target)&&n.click()}),{el:t.root,sync(r,i){n.disabled=!!r,n.setAttribute(`aria-checked`,String(!r&&e.get())),t.state(r,i)}}}function Tz(e){let t=Sz(`segmented`,e.label,e.hint??``),n=yz(`div`,`menu-segments`);n.setAttribute(`role`,`radiogroup`),n.dataset.setting=e.key,t.describe(n);let r=e.options.map(([t,r])=>{let i=yz(`button`,`menu-segment`,r);return i.type=`button`,i.dataset.value=t,i.setAttribute(`role`,`radio`),i.addEventListener(`click`,()=>e.set(t)),n.append(i),i});return n.addEventListener(`keydown`,e=>{let t=e.code===`ArrowRight`||e.code===`ArrowDown`?1:e.code===`ArrowLeft`||e.code===`ArrowUp`?-1:0;if(!t)return;e.preventDefault();let n=(r.indexOf(e.target)+t+r.length)%r.length;r[n].focus(),r[n].click()}),t.root.append(n),{el:t.root,sync(n,i){let a=e.get();for(let e of r){let t=e.dataset.value===a;e.setAttribute(`aria-checked`,String(t)),e.tabIndex=t?0:-1,e.disabled=!!n}t.state(n,i)}}}var Ez={fire:`Fire`,aim:`Aim`,reload:`Reload`,crouch:`Crouch`,jump:`Jump`,swap:`Swap weapon`,pause:`Pause`,stick:`Movement stick`},eB={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function tB(e,t,n){let r=yz(`div`,`menu-screen menu-editor`);r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,`Edit button positions`);let i=yz(`div`,`menu-toolbar menu-panel`),a=bz(`Reset`,()=>{e.settings.set(`buttonOffsets`,{}),h()}),o=bz(`Done`,n,`primary`);i.append(yz(`span`,`menu-hint`,`Drag to move`),a,o),r.append(i);let s=[...fb,`stick`],c=s.map(e=>({id:e,x:0,y:0,w:0,h:0})),l=s.map((e,t)=>{let n=yz(`button`,`menu-handle menu-handle-${e}`);return n.type=`button`,n.dataset.handle=e,n.setAttribute(`aria-label`,`${Ez[e]}. Arrow keys move it.`),n.innerHTML=e===`stick`?`<i></i>`:E6[e],r.append(n),n.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),n.addEventListener(`pointerdown`,e=>_(e,t)),n.addEventListener(`pointermove`,e=>v(e)),n.addEventListener(`pointerup`,e=>y(e.pointerId,!0)),n.addEventListener(`pointercancel`,e=>y(e.pointerId,!1)),n.addEventListener(`lostpointercapture`,e=>y(e.pointerId,!1)),n.addEventListener(`keydown`,e=>x(e,t)),n}),u=new Map,d={width:1,height:1,safe:{top:0,right:0,bottom:0,left:0},leftHanded:!1},f;function p(e){let t=c[e];l[e].style.width=`${t.w}px`,l[e].style.height=`${t.h}px`,l[e].style.transform=`translate(${t.x-t.w/2}px, ${t.y-t.h/2}px)`}function m(t){let n={...e.settings.values,buttonOffsets:t},{buttons:r,stick:i}=_b(d.width,d.height,d.safe,n),a=r;return a.push({id:`stick`,x:i.x,y:i.y,w:i.r*2,h:i.r*2}),a}function h(){b(),d.width=window.innerWidth,d.height=window.innerHeight,d.safe=t(),d.leftHanded=e.settings.values.leftHanded;for(let t of m(e.settings.values.buttonOffsets)){let e=s.indexOf(t.id);Object.assign(c[e],t),p(e)}let n=i.getBoundingClientRect();f=n.width?{x:n.x+n.width/2,y:n.y+n.height/2,w:n.width,h:n.height}:void 0}function g(t){let n=c[t],r=m({}),i=d.leftHanded?-1:1,a={...e.settings.values.buttonOffsets};for(let e=0;e<c.length;e++)e!==t&&c[e].x===r[e].x&&c[e].y===r[e].y&&delete a[c[e].id];a[n.id]={x:i*(n.x-r[t].x)/d.width,y:(n.y-r[t].y)/d.height},e.settings.set(`buttonOffsets`,a)}function _(e,t){if(e.button>0)return;for(let e of u.values())if(e.index===t)return;e.preventDefault();try{l[t].setPointerCapture(e.pointerId)}catch{}let n=c[t];u.set(e.pointerId,{index:t,dx:n.x-e.clientX,dy:n.y-e.clientY,fromX:n.x,fromY:n.y}),l[t].classList.add(`held`)}function v(e){let t=u.get(e.pointerId);if(!t)return;let n=c[t.index],r=_z(n,e.clientX+t.dx,e.clientY+t.dy,d);n.x=r.x,n.y=r.y,p(t.index),l[t.index].classList.toggle(`bad`,!vz(n,c,f))}function y(e,t){let n=u.get(e);if(!n)return;u.delete(e);let r=c[n.index];l[n.index].classList.remove(`held`,`bad`),t&&(r.x!==n.fromX||r.y!==n.fromY)&&vz(r,c,f)?g(n.index):(r.x=n.fromX,r.y=n.fromY,p(n.index),vz(r,c,f)||h())}function b(){for(let e of[...u.keys()])y(e,!1)}function x(e,t){let n=eB[e.code];if(!n)return;e.preventDefault();let r=c[t],i=e.shiftKey?24:8,{x:a,y:o}=r;Object.assign(r,_z(r,a+n[0]*i,o+n[1]*i,d)),(r.x!==a||r.y!==o)&&vz(r,c,f)?(p(t),g(t)):(r.x=a,r.y=o)}return{el:r,focus:o,place:h,cancel:b}}var nB=`# Credits

Generated by \`npm run assets\`. Do not edit by hand.

## Assets

| Asset | Author | Licence | Source |
|---|---|---|---|
| pebbles | Amal Kumar | CC0 | https://polyhaven.com/a/ganges_river_pebbles |
| planks | Dario Barresi, Dimitrios Savva | CC0 | https://polyhaven.com/a/weathered_planks |
| rock-cliff | Amal Kumar | CC0 | https://polyhaven.com/a/marble_cliff_01 |
| rock-stone | Dimitrios Savva, Rico Cilliers | CC0 | https://polyhaven.com/a/rock_boulder_dry |
| sand | Rob Tuytel | CC0 | https://polyhaven.com/a/aerial_beach_01 |
| sky-dusk | Greg Zaal, Jarod Guest | CC0 | https://polyhaven.com/a/kloppenheim_06_puresky |
| steel | Amal Kumar | CC0 | https://polyhaven.com/a/rusty_metal_04 |

## Libraries

- three.js (including the Basis, meshopt and zstd loader wrappers in its examples), MIT. Copyright (c) 2010-2026 three.js authors. https://github.com/mrdoob/three.js
- three-mesh-bvh, MIT. Copyright (c) 2018 Garrett Johnson. https://github.com/gkjohnson/three-mesh-bvh
- Basis Universal transcoder (public/basis), Apache-2.0. Copyright Binomial LLC. https://github.com/BinomialLLC/basis_universal
- meshoptimizer decoder, MIT. Copyright (c) 2016-2026 Arseny Kapoulkine. https://github.com/zeux/meshoptimizer

## MIT licence text

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The Apache-2.0 text is at https://www.apache.org/licenses/LICENSE-2.0
`;function rB(e){let t=[],n=[],r=``;for(let i of e.split(`
`))if(i.startsWith(`## `))r=i.slice(3).trim();else if(r===`Assets`&&i.startsWith(`|`)){let e=i.split(`|`).map(e=>e.trim());e[1]&&e[1]!==`Asset`&&!/^-+$/.test(e[1])&&t.push({name:e[1],author:e[2],licence:e[3]})}else r===`Libraries`&&i.startsWith(`- `)&&n.push(i.slice(2).split(/\.? Copyright| https?:/)[0].replace(/ \(.*?\)/,``));return{assets:t,libraries:n}}var iB=()=>rB(nB);function aB(e,t){let{checkpoints:n,playerSpawn:r}=e.level,i=t?e.save.data.checkpoint:-1,a=i>=0?n[Math.min(i,n.length-1)]??r:r;e.input.reset(),e.enemies.clear(),e.weapons.reset(),e.player.revive(),a===r&&e.player.soar?(e.player.teleport(a.position.clone().set(7,27,50),.2,-.13),e.player.soar()):e.player.teleport(a.position,a.yaw)}var oB=e=>e.save.data.checkpoint>=0,sB={sensitivity:1,aimSensitivity:.6,fov:62,volume:.8,brightness:1,quality:`auto`,buttonScale:1,buttonOpacity:.55,buttonOffsets:{},leftHanded:!1,aimAssist:!0,autoFire:!1,gyro:!1,vibration:!0,showFps:!0},cB=`last-light:settings:v1`,lB={sensitivity:[.2,3],aimSensitivity:[.1,2],fov:[50,80],volume:[0,1],brightness:[.7,1.4],buttonScale:[.7,1.5],buttonOpacity:[.2,1]},uB=[`fire`,`aim`,`reload`,`crouch`,`jump`,`swap`,`pause`,`stick`],dB=[`auto`,`low`,`medium`,`high`],fB=e=>typeof e==`object`&&!!e&&!Array.isArray(e),pB=(e,t,n)=>Math.min(n,Math.max(t,e));function mB(e){let t={};if(!fB(e))return t;for(let n of uB){let r=Object.prototype.hasOwnProperty.call(e,n)?e[n]:void 0;if(!fB(r))continue;let{x:i,y:a}=r;typeof i==`number`&&typeof a==`number`&&Number.isFinite(i)&&Number.isFinite(a)&&(t[n]={x:pB(i,-1,1),y:pB(a,-1,1)})}return t}function hB(e,t,n){if(e===`buttonOffsets`)return mB(t);if(e===`quality`)return dB.includes(t)?t:n;let r=lB[e];return r?typeof t==`number`&&Number.isFinite(t)?pB(t,r[0],r[1]):n:typeof t==`boolean`?t:n}function gB(e){let t={...sB,buttonOffsets:{}};if(!fB(e))return t;for(let n of Object.keys(sB))Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=hB(n,e[n],t[n]));return t}var _B=()=>globalThis.localStorage;function vB(e=_B){let t=gB(null);try{let n=e()?.getItem(cB);n&&(t=gB(JSON.parse(n)))}catch{}let n=new Set,r=()=>{try{e()?.setItem(cB,JSON.stringify(t))}catch{}},i=e=>{for(let t of n)t(e)};return{get values(){return t},set(e,n){let a=hB(e,n,t[e]);t[e]!==a&&(t={...t,[e]:a},r(),i(e))},reset(){t={...sB,buttonOffsets:{}},r();for(let e of Object.keys(t))i(e)},onChange(e){return n.add(e),()=>n.delete(e)}}}var yB=e=>`${Math.round(e*100)}%`,bB=2;function xB(e,t){let n=yz(`div`,`menu-screen menu-settings`),r=yz(`div`,`menu-panel`);r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,`Settings`);let i=yz(`div`,`menu-head`),a=bz(`Back`,t.back,`back`);i.append(yz(`h2`,``,`Settings`),a);let o=yz(`div`,`menu-scroll`);r.append(i,o),n.append(r);let s=()=>e.settings.values,c=(t,n)=>e.settings.set(t,n),l=(e,t,n,r,i=``)=>Cz({key:e,label:t,hint:i,step:n,format:r,min:lB[e][0],max:lB[e][1],get:()=>s()[e],set:t=>c(e,t)}),u=(e,t,n=``)=>wz({key:e,label:t,hint:n,get:()=>s()[e],set:t=>c(e,t)}),d=!1,f=!1,p=0,m=0,h=wz({key:`gyro`,label:`Gyro aiming`,hint:`Tilt the phone for fine aim while you aim`,get:()=>s().gyro,set(e){if(d=f=!1,p=0,m=S6.samples,!e)return c(`gyro`,!1);w6().then(e=>{d=!e,c(`gyro`,e),T()})}}),g=wz({key:`vibration`,label:`Vibration`,get:()=>s().vibration,set(e){if(c(`vibration`,e),e)try{navigator.vibrate?.(30)}catch{}}}),_=()=>{let e=t.insets(),n=s().leftHanded?{...e,right:e.left}:e,r=mb(window.innerWidth,window.innerHeight,n,lB.buttonScale[1]);return Math.floor(r*20+1e-6)/20},v=Cz({key:`buttonScale`,label:`Button size`,step:.05,format:yB,min:lB.buttonScale[0],max:lB.buttonScale[1],bounds:()=>[lB.buttonScale[0],Math.max(lB.buttonScale[0],_())],get:()=>s().buttonScale,set:e=>c(`buttonScale`,e)}),y=Tz({key:`quality`,label:`Quality`,options:[[`auto`,`Auto`],[`low`,`Low`],[`medium`,`Medium`],[`high`,`High`]],get:()=>s().quality,set:e=>c(`quality`,e)}),b=bz(`Edit button positions`,t.editButtons,`wide`),x=yz(`p`,`menu-hint`),S=bz(`Reset all settings`,()=>t.confirmReset(()=>e.settings.reset()),`wide quiet`),C={sensitivity:l(`sensitivity`,`Look sensitivity`,.05,yB),aimSensitivity:l(`aimSensitivity`,`Aim sensitivity`,.05,yB),aimAssist:u(`aimAssist`,`Aim assist`,`Gentle help near a target`),autoFire:u(`autoFire`,`Auto-fire`,`Fires when the sight is on an enemy`),gyro:h,fov:l(`fov`,`Field of view`,1,e=>`${e}°`),brightness:l(`brightness`,`Brightness`,.05,yB),quality:y,showFps:u(`showFps`,`Show frame rate`),volume:l(`volume`,`Volume`,.05,yB),vibration:g,buttonSize:v,buttonOpacity:l(`buttonOpacity`,`Button opacity`,.05,yB),leftHanded:u(`leftHanded`,`Left-handed`,`Stick on the right, buttons on the left`)},w=(e,...t)=>{let n=yz(`section`);n.append(yz(`h3`,``,e),...t.map(e=>e instanceof HTMLElement?e:e.el)),o.append(n)};w(`Aiming`,C.sensitivity,C.aimSensitivity,C.aimAssist,C.autoFire,C.gyro),w(`Picture`,C.fov,C.brightness,C.quality,C.showFps),w(`Sound and feel`,C.volume,C.vibration),w(`Touch controls`,C.buttonSize,C.buttonOpacity,C.leftHanded,b,x),o.append(S);function T(){var t,n;r.classList.toggle(`lefty`,s().leftHanded);let i=(t={touch:e.input.device===`touch`||e.params.forceTouch,hasOrientation:`DeviceOrientationEvent`in window,secure:window.isSecureContext,hasVibrate:typeof navigator.vibrate==`function`,forcedQuality:e.params.quality},n=t.touch?null:`For touch screens`,{touchControls:n,aimAssist:n,gyro:t.touch?t.secure?t.hasOrientation?null:`This browser has no motion sensor`:`Needs a secure (https) page`:`Needs a phone with a motion sensor`,vibration:t.hasVibrate?t.touch?null:`For phones`:`Not supported by this browser`,quality:t.forcedQuality?`Fixed to ${t.forcedQuality} by the link`:null});for(let e of[`sensitivity`,`aimSensitivity`,`autoFire`,`fov`,`brightness`,`showFps`,`volume`])C[e].sync();C.aimAssist.sync(i.aimAssist),C.gyro.sync(i.gyro,d?`Motion access was refused. Allow it in browser settings.`:f?`No motion data from this device`:void 0),C.vibration.sync(i.vibration),C.quality.sync(i.quality,s().quality===`auto`?`Now running ${e.quality.tier}`:void 0);let a=_()<=lB.buttonScale[0],o=_()<lB.buttonScale[1]?`This screen fits up to ${yB(_())}`:void 0;C.buttonSize.sync(i.touchControls??(a?`This screen has room for one size only`:null),o),C.buttonOpacity.sync(i.touchControls),C.leftHanded.sync(i.touchControls),b.disabled=!!i.touchControls,x.textContent=i.touchControls??``,x.hidden=!i.touchControls}return{el:n,focus:a,edit:b,sync:T,top(){o.scrollTop=0},update(e){s().gyro&&!f&&S6.samples===m&&((p+=e)<bB||(f=!0,T()))}}}var SB=[{position:[17.2,2.4,-47.6],target:[9.2,3.4,-56.6]},{position:[-3.5,7.85,-1.2],target:[-2,7.2,-24]},{position:[2.9,4.85,28.6],target:[-.4,8.8,0]}],CB=2.6,wB=1.5;function TB(e,t){let n=new G,r=new G,i=new G,a=new G,o=new G(0,1,0),s=window.matchMedia?.(`(prefers-reduced-motion: reduce)`),c=0,l=0,u=!1;function d(e){e!==u&&(u=e,t.classList.toggle(`dip`,e))}function f(t){let s=SB[c];n.fromArray(s.position),r.fromArray(s.target),a.subVectors(r,n).setY(0).normalize(),i.crossVectors(a,o),n.addScaledVector(i,(t-.5)*CB).addScaledVector(a,t*wB),r.addScaledVector(i,(t-.5)*CB*.6);let l=e.camera;l.position.copy(n),l.lookAt(r);let u=e.settings.values.fov;l.fov!==u&&(l.fov=u,l.updateProjectionMatrix())}return{start(){c=0,l=0,d(!1),f(s?.matches?.5:0)},stop(){d(!1)},update(e){s?.matches?(d(!1),c=0,f(.5)):((l+=e)>=12&&(l=0,c=(c+1)%SB.length),d(l>11.2),f(l/12))}}}function EB(e){let t=yz(`div`,`menu-root`),n=yz(`div`,`menu-curtain`);t.append(n);let r=eb(e.ui),i=()=>e.input.device===`touch`,a=`none`,o=null,s=!1,c=yz(`div`,`menu-screen menu-title`),l=yz(`div`,`menu-column`),u=yz(`h1`,``,`LAST LIGHT`),d=bz(`Continue`,()=>ue(!0),`primary`),f=bz(`Play`,()=>{oB(e)?L(`Start a new run? The saved checkpoint will be lost.`,`New run`,()=>ue(!1)):ue(!1)}),p=bz(`Settings`,()=>re(`settings`)),m=bz(`Credits`,()=>re(`credits`));l.append(u,d,f,p,m),c.append(l),c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-label`,`Last Light main menu`);let h=yz(`div`,`menu-screen menu-pause`),g=yz(`div`,`menu-panel`);g.setAttribute(`role`,`dialog`),g.setAttribute(`aria-label`,`Paused`);let _=bz(`Resume`,()=>{se(),e.state.setPaused(!1),e.input.device===`mouse`&&le()},`primary`),v=bz(`Restart`,()=>{L(oB(e)?`Restart from the beginning? The saved checkpoint will be lost.`:`Restart from the beginning?`,`Restart`,()=>{e.save.clearRun(),aB(e,!1),e.state.setPhase(`playing`),e.state.setPaused(!1),oe()})}),y=bz(`Settings`,()=>re(`settings`)),b=bz(`Quit to menu`,()=>L(`Quit to the menu? You keep your last checkpoint.`,`Quit`,()=>{aB(e,!1),e.state.setPhase(`menu`),e.state.setPaused(!1),oe()}));g.append(yz(`h2`,``,`Paused`),_,v,y,b),h.append(g);let x=yz(`div`,`menu-screen menu-credits`),S=yz(`div`,`menu-panel`);S.setAttribute(`role`,`dialog`),S.setAttribute(`aria-label`,`Credits`);let C=yz(`div`,`menu-head`),w=bz(`Back`,()=>ie(),`back`);C.append(yz(`h2`,``,`Credits`),w);let T=yz(`div`,`menu-scroll`);T.tabIndex=0;let{assets:E,libraries:D}=iB();T.append(yz(`h3`,``,`Textures and sky, from Poly Haven`));for(let e of E)T.append(yz(`p`,``,`${e.name}: ${e.author} (${e.licence})`));T.append(yz(`h3`,``,`Code libraries`));for(let e of D)T.append(yz(`p`,``,e));S.append(C,T),x.append(S);let O=xB(e,{insets:()=>r.read(),back:()=>ie(),editButtons:()=>re(`editor`),confirmReset:e=>L(`Put every setting back to how it started?`,`Reset`,e)}),k=tB(e,()=>r.read(),()=>{re(`settings`),s&&O.edit.focus()}),A=yz(`div`,`menu-screen menu-confirm`),j=yz(`div`,`menu-panel`);j.setAttribute(`role`,`alertdialog`),j.setAttribute(`aria-modal`,`true`);let M=yz(`p`);M.id=`menu-question`,j.setAttribute(`aria-labelledby`,M.id);let N=null,P=null,F=bz(`Cancel`,()=>ne(!0)),I=bz(``,()=>{let e=N;ne(!1),e?.()},`primary`),ee=yz(`div`,`menu-choices`);ee.append(F,I),j.append(M,ee),A.append(j);let te={title:c,pause:h,settings:O.el,editor:k.el,credits:x};for(let e of[...Object.values(te),A])e.hidden=!0,t.append(e);function L(e,t,n){M.textContent=e,I.textContent=t,N=n,P=document.activeElement,A.hidden=!1,a!==`none`&&(te[a].inert=!0),(s||!i())&&F.focus({preventScroll:!0})}function ne(e){A.hidden||(A.hidden=!0,N=null,a!==`none`&&(te[a].inert=!1),e&&s&&P?.focus({preventScroll:!0}))}function re(n){ne(!1);let r=document.activeElement;r&&t.contains(r)&&r.blur(),a===`editor`&&k.cancel();let o=a;a=n;for(let[e,t]of Object.entries(te))t.hidden=e!==n,t.inert=!1;if(n===`none`?delete e.ui.dataset.screen:e.ui.dataset.screen=n,n===`title`){let t=oB(e);d.hidden=!t,f.classList.toggle(`primary`,!t)}n===`settings`&&(O.sync(),o!==`editor`&&O.top()),n===`editor`&&k.place(),(s||!i())&&(n===`title`?d.hidden?f:d:n===`pause`?_:n===`settings`?O.focus:n===`editor`?k.focus:n===`credits`?w:null)?.focus({preventScroll:!0})}function ie(){A.hidden?a===`editor`?re(`settings`):(a===`settings`||a===`credits`)&&re(o??`none`):ne(!0)}let ae=TB(e,n);function oe(){n.classList.add(`black`),n.offsetWidth,n.classList.remove(`black`)}function se(){e.settings.values.gyro&&i()&&w6()}function ce(){if(!i())return;let e=()=>{window.screen.orientation?.lock?.(`landscape`).catch(()=>{})};try{let t=document.documentElement;document.fullscreenElement?e():t.requestFullscreen?.({navigationUI:`hide`})?.then(e).catch(()=>{})}catch{}}function le(){try{e.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}}function ue(t){ce(),se(),t||e.save.clearRun(),aB(e,t),oe(),e.state.setPhase(`playing`),e.state.setPaused(!1),e.input.device===`mouse`&&le()}function de(){if(e.params.shot!==null)return;let t=e.state.phase===`menu`?`title`:e.state.paused?`pause`:null;t!==o&&(o=t,t===`title`?ae.start():ae.stop(),re(t??`none`))}let fe=[],pe=(e,t,n,r=!0)=>{e.addEventListener(t,n,r),fe.push(()=>e.removeEventListener(t,n,r))},me=new Set,he=!1;pe(t,`pointerdown`,e=>{s=!1,e.isPrimary&&me.clear(),me.size||(he=!1),me.add(e.pointerId),me.size>1&&(he=!0)});let ge=e=>{me.delete(e.pointerId)};return pe(window,`pointerup`,ge),pe(window,`pointercancel`,ge),pe(t,`click`,e=>{he&&e.detail>0&&a!==`editor`&&(e.stopPropagation(),e.preventDefault())}),pe(window,`blur`,()=>{me.clear(),k.cancel()}),pe(window,`keydown`,e=>{if(s=!0,a!==`none`){if(e.code===`Escape`||e.code===`KeyP`){if(a===`pause`&&A.hidden)return;e.stopImmediatePropagation(),e.preventDefault(),e.repeat||ie()}else if((a===`title`||a===`pause`)&&(e.code===`ArrowDown`||e.code===`ArrowUp`)){let t=[...(A.hidden?te[a]:A).querySelectorAll(`button:not([hidden])`)],n=t.indexOf(document.activeElement),r=e.code===`ArrowDown`?1:-1;t[n<0?0:(n+r+t.length)%t.length]?.focus(),e.preventDefault()}}}),{system:{name:`menus`,runsWhenPaused:!0,init(){e.ui.appendChild(t),fe.push(e.events.on(`state`,de),e.events.on(`quality`,()=>{a===`settings`&&O.sync()}),e.settings.onChange(t=>{if(t===`fov`&&e.state.phase!==`menu`){let t=e.settings.values.fov;e.camera.fov=t+(t*.72-t)*e.player.aim,e.camera.updateProjectionMatrix()}a===`settings`&&O.sync()})),de()},update(t){e.state.phase===`menu`&&ae.update(t),a===`settings`&&O.update(t)},resize:()=>{a===`editor`&&k.place(),a===`settings`&&O.sync()},dispose(){for(let e of fe)e();r.remove(),t.remove(),delete e.ui.dataset.screen}},open(){e.state.setPhase(`menu`),de()}}}function eV(e=300){let t=new Float32Array(e),n=new Float32Array(e),r=0,i=0,a={fps:0,low:0,ms:0};return{push(n){t[r]=n,r=(r+1)%e,i<e&&i++},clear(){r=i=0},read(){if(!i)return a.fps=a.low=a.ms=0,a;let r=0;for(let a=0;a<e;a++){let e=a<i?t[a]:0;n[a]=e,r+=e}n.sort();let o=n[e-i+Math.ceil((i-1)*.99)];return a.ms=r/i,a.fps=1e3/a.ms,a.low=1e3/o,a}}}function tV(e){if(e.params.shot!==null)return{name:`perf-overlay`};let t=eV(),n,r,i=0,a=0,o=()=>{n&&(n.hidden=!e.settings.values.showFps)};function s(){let r=t.read(),{calls:i,triangles:a}=e.renderer.info.render,o=e.quality;n.textContent=`${r.fps.toFixed(0)} fps · 1% ${r.low.toFixed(0)} · ${r.ms.toFixed(1)} ms${o.displayHz<50?` (display limit ${o.displayHz})`:``} · ${o.pixelScale.toFixed(2)}x ${o.tier} · ${i} dc · ${(a/1e3).toFixed(0)}k tri`}return{name:`perf-overlay`,runsWhenPaused:!0,init(){n=document.createElement(`div`),n.className=`ll-perf`,e.ui.appendChild(n),r=e.settings.onChange(e=>{e===`showFps`&&o()}),o()},update(){let e=performance.now(),r=i?e-i:0;i=e,!r||r>1e3||(t.push(r),(a+=r)<500||n.hidden||(a=0,queueMicrotask(s)))},dispose(){r?.(),n?.remove()}}}var nV={version:1,checkpoint:-1,runTime:0,bestTime:null,totalKills:0,completions:0},rV=`last-light:save:v1`,iV=99,aV=(e,t,n,r=2**53-1)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,e)):t;function oV(e){if(typeof e!=`object`||!e||Array.isArray(e))return{...nV};let t=e;return typeof t.version==`number`&&t.version>nV.version?{...nV}:{version:1,checkpoint:Math.round(aV(t.checkpoint,-1,-1,iV)),runTime:aV(t.runTime,0,0),bestTime:typeof t.bestTime==`number`&&Number.isFinite(t.bestTime)&&t.bestTime>0?t.bestTime:null,totalKills:Math.round(aV(t.totalKills,0,0)),completions:Math.round(aV(t.completions,0,0))}}function sV(e=()=>globalThis.localStorage){let t={...nV};try{let n=e()?.getItem(rV);n&&(t=oV(JSON.parse(n)))}catch{}let n=n=>{t=n;try{e()?.setItem(rV,JSON.stringify(t))}catch{}};return{get data(){return t},update(e){n(oV({...t,...e,version:1}))},clearRun(){n({...t,checkpoint:-1,runTime:0})}}}var cV=450,lV=document.getElementById(`view`),uV=document.getElementById(`ui`),dV=function(e){let t=new URLSearchParams(location.search).has(`shot`),n=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},r=n(`div`,`ll-loading`),i=n(`h1`,`ll-loading-title`,`LAST LIGHT`),a=n(`div`,`ll-loading-track`),o=n(`div`,`ll-loading-bar`),s=n(`p`,`ll-loading-label`,`Loading`),c=n(`button`,`ll-loading-retry`,`Retry`);a.setAttribute(`role`,`progressbar`),a.setAttribute(`aria-valuemin`,`0`),a.setAttribute(`aria-valuemax`,`100`),s.setAttribute(`aria-live`,`polite`),c.type=`button`,c.hidden=!0,c.addEventListener(`click`,()=>location.reload()),a.append(o),r.append(i,a,s,c),e.appendChild(r);let l=0,u=!1;return{progress(e,t){u||(l=Math.max(l,Math.min(1,e||0)),o.style.transform=`scaleX(${l})`,a.setAttribute(`aria-valuenow`,String(Math.round(l*100))),t&&(s.textContent=t))},fail(t){u=!0,console.error(t),r.classList.add(`ll-failed`),r.classList.remove(`ll-done`),s.textContent=t,s.setAttribute(`role`,`alert`),c.hidden=!1,r.isConnected||e.appendChild(r)},done(){return u?Promise.resolve():(this.progress(1,``),t?(r.remove(),Promise.resolve()):(r.classList.add(`ll-done`),new Promise(e=>setTimeout(()=>{r.remove(),e()},cV))))}}}(uV);(async function(e,t,n){let r=c3(),i=a3(),a=vB(),o=new t3({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:r.shot!==null});o.toneMapping=0,o.info.autoReset=!1;let s={canvas:e,ui:t,renderer:o,params:r,events:i,settings:a,scene:new ea,camera:new dg(a.values.fov,1,.05,900),state:l3(i),time:0,look:{...o3},targets:[],save:sV(),collision:fF(),assets:C3(o)},c=TI(s);s.quality=c.state;let l=Sb(s);s.input=l.state,await s.assets.loadGroup(`first`,(e,t)=>n.progress(e*.9,t)),n.progress(.92,`Building the canyon`),s.level=r.room===`test`?eF(s):SP(s),s.scene.add(s.level.root),s.collision.build(s.level.colliders);let u=yF(s);s.player=u.state;let d=cO(s);s.enemies=d.api,s.targets.push(d.api);let f=gz(s);s.weapons=f.api,s.pipeline=sL(s);let p=EB(s),m=new i3(s,[{name:`info-reset`,runsWhenPaused:!0,update:()=>o.info.reset()},l.system,p.system,f.aimAssist,u.system,f.system,d.system,{name:`level`,update:e=>s.level.update?.(s.time,e)},c.system,tV(s),h6(s)]),h=u3(s,m);await m.init();let g=s.level.playerSpawn;return s.player.teleport(g.position,g.yaw),n.progress(.97,`Warming up shaders`),await o.compileAsync(s.scene,s.camera),i.on(`quality`,()=>m.resize()),r.menu?p.open():s.state.setPhase(`playing`),r.shot&&h.setView(r.shot),m.step(0),await n.done(),h.ready=!0,s.assets.loadGroup(`stream`).catch(e=>console.warn(`Streaming assets failed`,e)),m})(lV,uV,dV).then(t=>{t.start(),e()}).catch(e=>{console.error(e),window.__game&&(window.__game.error=String(e)),dV.fail(e instanceof Error?e.message:String(e))}),window.addEventListener(`hashchange`,()=>location.reload());export{hg as $,fu as A,fe as At,K as B,w as Bt,To as C,I as Ct,st as D,ue as Dt,ot as E,i as Et,ht as F,pg as Ft,o as G,nc as H,W as Ht,vh as I,lr as It,c as J,s as K,yg as L,wh as Lt,u as M,ul as Mt,f as N,al as Nt,su as O,at as Ot,d as P,mo as Pt,dg as Q,ss as R,p as Rt,yl as S,ne as St,xm as T,j as Tt,dm as U,G as Ut,bc as V,g as Vt,um as W,dh as Wt,gi as X,sh as Y,gg as Z,y as _,L as _t,so as a,le as at,Sg as b,oe as bt,q as c,de as ct,Su as d,_e as dt,vu as et,bu as f,et as ft,xh as g,ee as gt,vg as h,ie as ht,ha as i,lh as it,du as j,mt as jt,El as k,it as kt,En as l,O as lt,sl as m,ae as mt,fh as n,l_ as nt,wo as o,R as ot,mr as p,ce as pt,l as q,ol as r,yn as rt,a as s,rt as st,ex as t,pu as tt,xu as u,pe as ut,_i as v,D as vt,ts as w,N as wt,dl as x,se as xt,b as y,nt as yt,U as z,T as zt};
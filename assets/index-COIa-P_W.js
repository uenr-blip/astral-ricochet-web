var wh=Object.defineProperty;var Ah=(r,e,t)=>e in r?wh(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var F=(r,e,t)=>Ah(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="174",Rh=0,ja=1,Ch=2,wc=1,Ac=2,Pn=3,Fn=0,Nt=1,Xt=2,ni=0,Xi=1,yt=2,Ka=3,Ja=4,Ih=5,mi=100,Lh=101,Ph=102,Dh=103,Uh=104,Nh=200,Bh=201,Fh=202,Oh=203,Eo=204,To=205,kh=206,zh=207,Hh=208,Vh=209,Gh=210,Wh=211,Xh=212,$h=213,qh=214,wo=0,Ao=1,Ro=2,Yi=3,Co=4,Io=5,Lo=6,Po=7,Rc=0,Zh=1,Yh=2,ii=0,jh=1,Kh=2,Jh=3,Cc=4,Qh=5,ed=6,td=7,Qa="attached",nd="detached",Ic=300,ji=301,Ki=302,Do=303,Uo=304,Rr=306,Ji=1e3,ei=1001,vr=1002,Vt=1003,Lc=1004,Ss=1005,Yt=1006,dr=1007,Un=1008,On=1009,Pc=1010,Dc=1011,Rs=1012,ya=1013,xi=1014,dn=1015,Ps=1016,Ma=1017,Sa=1018,Qi=1020,Uc=35902,Nc=1021,Bc=1022,tn=1023,Fc=1024,Oc=1025,$i=1026,es=1027,ba=1028,Ea=1029,kc=1030,Ta=1031,wa=1033,ur=33776,fr=33777,pr=33778,mr=33779,No=35840,Bo=35841,Fo=35842,Oo=35843,ko=36196,zo=37492,Ho=37496,Vo=37808,Go=37809,Wo=37810,Xo=37811,$o=37812,qo=37813,Zo=37814,Yo=37815,jo=37816,Ko=37817,Jo=37818,Qo=37819,ea=37820,ta=37821,gr=36492,na=36494,ia=36495,zc=36283,sa=36284,ra=36285,oa=36286,id=2200,sd=2201,rd=2202,Cs=2300,Is=2301,Nr=2302,Vi=2400,Gi=2401,xr=2402,Aa=2500,od=2501,ad=0,Hc=1,aa=2,ld=3200,cd=3201,Vc=0,hd=1,Qn="",bt="srgb",Gt="srgb-linear",yr="linear",st="srgb",bi=7680,el=519,dd=512,ud=513,fd=514,Gc=515,pd=516,md=517,gd=518,_d=519,la=35044,tl="300 es",Nn=2e3,Mr=2001;class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nl=1234567;const Es=Math.PI/180,ts=180/Math.PI;function un(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function Ra(r,e){return(r%e+e)%e}function vd(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function xd(r,e,t){return r!==e?(t-r)/(e-r):0}function Ts(r,e,t){return(1-t)*r+t*e}function yd(r,e,t,n){return Ts(r,e,1-Math.exp(-t*n))}function Md(r,e=1){return e-Math.abs(Ra(r,e*2)-e)}function Sd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function bd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ed(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Td(r,e){return r+Math.random()*(e-r)}function wd(r){return r*(.5-Math.random())}function Ad(r){r!==void 0&&(nl=r);let e=nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rd(r){return r*Es}function Cd(r){return r*ts}function Id(r){return(r&r-1)===0&&r!==0}function Ld(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Pd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Dd(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ud={DEG2RAD:Es,RAD2DEG:ts,generateUUID:un,clamp:ze,euclideanModulo:Ra,mapLinear:vd,inverseLerp:xd,lerp:Ts,damp:yd,pingpong:Md,smoothstep:Sd,smootherstep:bd,randInt:Ed,randFloat:Td,randFloatSpread:wd,seededRandom:Ad,degToRad:Rd,radToDeg:Cd,isPowerOfTwo:Id,ceilPowerOfTwo:Ld,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Dd,normalize:nt,denormalize:cn};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,n,i,s,o,a,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],y=i[4],v=i[7],x=i[2],T=i[5],A=i[8];return s[0]=o*_+a*M+l*x,s[3]=o*m+a*y+l*T,s[6]=o*p+a*v+l*A,s[1]=c*_+h*M+d*x,s[4]=c*m+h*y+d*T,s[7]=c*p+h*v+d*A,s[2]=u*_+f*M+g*x,s[5]=u*m+f*y+g*T,s[8]=u*p+f*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Br.makeScale(e,t)),this}rotate(e){return this.premultiply(Br.makeRotation(-e)),this}translate(e,t){return this.premultiply(Br.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new Ne;function Wc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Nd(){const r=Ls("canvas");return r.style.display="block",r}const il={};function fi(r){r in il||(il[r]=!0,console.warn(r))}function Bd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Od(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const r={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Gt]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}const $e=kd();function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ei;class zd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=Ls("canvas")),Ei.width=e.width,Ei.height=e.height;const n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ls("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hd=0;class Ca{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Fr(i[o].image)):s.push(Fr(i[o]))}else s=Fr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Fr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?zd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vd=0;class Et extends Mi{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=ei,i=ei,s=Yt,o=Un,a=tn,l=On,c=Et.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=un(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Ic;Et.DEFAULT_ANISOTROPY=1;class Ke{constructor(e=0,t=0,n=0,i=1){Ke.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,x=(p+1)/2,T=(h+u)/4,A=(d+_)/4,I=(g+m)/4;return y>v&&y>x?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=A/n):v>x?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=I/i):x<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(x),n=A/s,i=I/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gd extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Et(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ca(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Gd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xc extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wd extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const x=Math.sqrt(y),T=Math.atan2(x,p*M);m=Math.sin(m*T)/x,a=Math.sin(a*T)/x}const v=a*M;if(l=l*m+u*v,c=c*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Or.copy(this).projectOnVector(e),this.sub(Or)}reflect(e){return this.sub(Or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new R,ol=new fn;class Mn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(s,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Os.subVectors(this.max,us),Ti.subVectors(e.a,us),wi.subVectors(e.b,us),Ai.subVectors(e.c,us),kn.subVectors(wi,Ti),zn.subVectors(Ai,wi),oi.subVectors(Ti,Ai);let t=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-oi.z,oi.y,kn.z,0,-kn.x,zn.z,0,-zn.x,oi.z,0,-oi.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-oi.y,oi.x,0];return!kr(t,Ti,wi,Ai,Os)||(t=[1,0,0,0,1,0,0,0,1],!kr(t,Ti,wi,Ai,Os))?!1:(ks.crossVectors(kn,zn),t=[ks.x,ks.y,ks.z],kr(t,Ti,wi,Ai,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wn=[new R,new R,new R,new R,new R,new R,new R,new R],rn=new R,Fs=new Mn,Ti=new R,wi=new R,Ai=new R,kn=new R,zn=new R,oi=new R,us=new R,Os=new R,ks=new R,ai=new R;function kr(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ai.fromArray(r,s);const a=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Xd=new Mn,fs=new R,zr=new R;class Sn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(zr)),this.expandByPoint(fs.copy(e.center).sub(zr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new R,Hr=new R,zs=new R,Hn=new R,Vr=new R,Hs=new R,Gr=new R;class Ds{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hr.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Hr);const s=e.distanceTo(t)*.5,o=-this.direction.dot(zs),a=Hn.dot(this.direction),l=-Hn.dot(zs),c=Hn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Hr).addScaledVector(zs,u),f}intersectSphere(e,t){An.subVectors(e.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,i,s){Vr.subVectors(t,e),Hs.subVectors(n,e),Gr.crossVectors(Vr,Hs);let o=this.direction.dot(Gr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,e);const l=a*this.direction.dot(Hs.crossVectors(Hn,Hs));if(l<0)return null;const c=a*this.direction.dot(Vr.cross(Hn));if(c<0||l+c>o)return null;const h=-a*Hn.dot(Gr);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m)}set(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),o=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,qd)}lookAt(e,t,n){const i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Vn.crossVectors(n,qt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Vn.crossVectors(n,qt)),Vn.normalize(),Vs.crossVectors(qt,Vn),i[0]=Vn.x,i[4]=Vs.x,i[8]=qt.x,i[1]=Vn.y,i[5]=Vs.y,i[9]=qt.y,i[2]=Vn.z,i[6]=Vs.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],x=n[15],T=i[0],A=i[4],I=i[8],E=i[12],S=i[1],L=i[5],z=i[9],B=i[13],V=i[2],j=i[6],X=i[10],te=i[14],W=i[3],oe=i[7],ue=i[11],Se=i[15];return s[0]=o*T+a*S+l*V+c*W,s[4]=o*A+a*L+l*j+c*oe,s[8]=o*I+a*z+l*X+c*ue,s[12]=o*E+a*B+l*te+c*Se,s[1]=h*T+d*S+u*V+f*W,s[5]=h*A+d*L+u*j+f*oe,s[9]=h*I+d*z+u*X+f*ue,s[13]=h*E+d*B+u*te+f*Se,s[2]=g*T+_*S+m*V+p*W,s[6]=g*A+_*L+m*j+p*oe,s[10]=g*I+_*z+m*X+p*ue,s[14]=g*E+_*B+m*te+p*Se,s[3]=M*T+y*S+v*V+x*W,s[7]=M*A+y*L+v*j+x*oe,s[11]=M*I+y*z+v*X+x*ue,s[15]=M*E+y*B+v*te+x*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+_*(+t*l*f-t*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+m*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,v=h*_*c-g*d*c+g*a*f-o*_*f-h*a*p+o*d*p,x=g*d*l-h*_*l-g*a*u+o*_*u+h*a*m-o*d*m,T=t*M+n*y+i*v+s*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=M*A,e[1]=(_*u*s-d*m*s-_*i*f+n*m*f+d*i*p-n*u*p)*A,e[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*A,e[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*A,e[4]=y*A,e[5]=(h*m*s-g*u*s+g*i*f-t*m*f-h*i*p+t*u*p)*A,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*A,e[7]=(o*u*s-h*l*s+h*i*c-t*u*c-o*i*f+t*l*f)*A,e[8]=v*A,e[9]=(g*d*s-h*_*s-g*n*f+t*_*f+h*n*p-t*d*p)*A,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*f-t*a*f)*A,e[12]=x*A,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*A,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*A,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,_=o*h,m=o*d,p=a*d,M=l*c,y=l*h,v=l*d,x=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*x,i[1]=(f+v)*x,i[2]=(g-y)*x,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(u+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-M)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ri.set(i[0],i[1],i[2]).length();const o=Ri.set(i[4],i[5],i[6]).length(),a=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);const c=1/s,h=1/o,d=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,t.setFromRotationMatrix(on),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Nn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(a===Nn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Mr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Nn){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-s),u=(t+e)*c,f=(n+i)*h;let g,_;if(a===Nn)g=(o+s)*d,_=-2*d;else if(a===Mr)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new R,on=new De,$d=new R(0,0,0),qd=new R(1,1,1),Vn=new R,Vs=new R,qt=new R,al=new De,ll=new fn;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Ia{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const cl=new R,Ci=new fn,Rn=new De,Gs=new R,ps=new R,Yd=new R,jd=new fn,hl=new R(1,0,0),dl=new R(0,1,0),ul=new R(0,0,1),fl={type:"added"},Kd={type:"removed"},Ii={type:"childadded",child:null},Wr={type:"childremoved",child:null};class ht extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new R,t=new yn,n=new fn,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ne}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ps,Gs,this.up):Rn.lookAt(Gs,ps,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ht.DEFAULT_UP=new R(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new R,Cn=new R,Xr=new R,In=new R,Li=new R,Pi=new R,pl=new R,$r=new R,qr=new R,Zr=new R,Yr=new Ke,jr=new Ke,Kr=new Ke;class hn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){an.subVectors(i,t),Cn.subVectors(n,t),Xr.subVectors(e,t);const o=an.dot(an),a=an.dot(Cn),l=an.dot(Xr),c=Cn.dot(Cn),h=Cn.dot(Xr),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Yr.setScalar(0),jr.setScalar(0),Kr.setScalar(0),Yr.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),Kr.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Yr,s.x),o.addScaledVector(jr,s.y),o.addScaledVector(Kr,s.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),Cn.subVectors(e,t),an.cross(Cn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),an.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Li.subVectors(i,n),Pi.subVectors(s,n),$r.subVectors(e,n);const l=Li.dot($r),c=Pi.dot($r);if(l<=0&&c<=0)return t.copy(n);qr.subVectors(e,i);const h=Li.dot(qr),d=Pi.dot(qr);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Li,o);Zr.subVectors(e,s);const f=Li.dot(Zr),g=Pi.dot(Zr);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Pi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return pl.subVectors(s,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(pl,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(Li,o).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Jr(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Ra(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Jr(o,s,e+1/3),this.g=Jr(o,s,e),this.b=Jr(o,s,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return $e.fromWorkingColorSpace(Ut.copy(this),e),Math.round(ze(Ut.r*255,0,255))*65536+Math.round(ze(Ut.g*255,0,255))*256+Math.round(ze(Ut.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Ut.copy(this),t);const n=Ut.r,i=Ut.g,s=Ut.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=bt){$e.fromWorkingColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,i=Ut.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Ws);const n=Ts(Gn.h,Ws.h,t),i=Ts(Gn.s,Ws.s,t),s=Ts(Gn.l,Ws.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new ye;ye.NAMES=$c;let Jd=0;class xn extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Xi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=To,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==To&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Re extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new R,Xs=new ve;let Qd=0;class Rt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=la,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==la&&(e.usage=this.usage),e}}class qc extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zc extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let eu=0;const Qt=new De,Qr=new ht,Di=new R,Zt=new Mn,ms=new Mn,At=new R;class Lt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wc(e)?Zc:qc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ne().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Qr.lookAt(e),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(Zt.min,ms.min),Zt.expandByPoint(At),At.addVectors(Zt.max,ms.max),Zt.expandByPoint(At)):(Zt.expandByPoint(ms.min),Zt.expandByPoint(ms.max))}Zt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)At.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(At));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)At.fromBufferAttribute(a,c),l&&(Di.fromBufferAttribute(e,c),At.add(Di)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new R,l[I]=new R;const c=new R,h=new R,d=new R,u=new ve,f=new ve,g=new ve,_=new R,m=new R;function p(I,E,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(_),a[E].add(_),a[S].add(_),l[I].add(m),l[E].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,E=M.length;I<E;++I){const S=M[I],L=S.start,z=S.count;for(let B=L,V=L+z;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new R,v=new R,x=new R,T=new R;function A(I){x.fromBufferAttribute(i,I),T.copy(x);const E=a[I];y.copy(E),y.sub(x.multiplyScalar(x.dot(E))).normalize(),v.crossVectors(T,E);const L=v.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,E=M.length;I<E;++I){const S=M[I],L=S.start,z=S.count;for(let B=L,V=L+z;B<V;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Rt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new De,li=new Ds,$s=new Sn,gl=new R,qs=new R,Zs=new R,Ys=new R,eo=new R,js=new R,_l=new R,Ks=new R;class Q extends ht{constructor(e=new Lt,t=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(eo.fromBufferAttribute(d,e),o?js.addScaledVector(eo,h):js.addScaledVector(eo.sub(t),h))}t.add(js)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),li.copy(e.ray).recast(e.near),!($s.containsPoint(li.origin)===!1&&(li.intersectSphere($s,gl)===null||li.origin.distanceToSquared(gl)>(e.far-e.near)**2))&&(ml.copy(s).invert(),li.copy(e.ray).applyMatrix4(ml),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,x=y;v<x;v+=3){const T=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);i=Js(this,p,e,n,c,h,d,T,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=Js(this,o,e,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,x=y;v<x;v+=3){const T=v,A=v+1,I=v+2;i=Js(this,p,e,n,c,h,d,T,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,y=m+1,v=m+2;i=Js(this,o,e,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function tu(r,e,t,n,i,s,o,a){let l;if(e.side===Nt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Fn,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:r}}function Js(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,qs),r.getVertexPosition(l,Zs),r.getVertexPosition(c,Ys);const h=tu(r,e,t,n,qs,Zs,Ys,_l);if(h){const d=new R;hn.getBarycoord(_l,qs,Zs,Ys,d),i&&(h.uv=hn.getInterpolatedAttribute(i,a,l,c,d,new ve)),s&&(h.uv1=hn.getInterpolatedAttribute(s,a,l,c,d,new ve)),o&&(h.normal=hn.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};hn.getNormal(qs,Zs,Ys,u.normal),h.face=u,h.barycoord=d}return h}class kt extends Lt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function g(_,m,p,M,y,v,x,T,A,I,E){const S=v/A,L=x/I,z=v/2,B=x/2,V=T/2,j=A+1,X=I+1;let te=0,W=0;const oe=new R;for(let ue=0;ue<X;ue++){const Se=ue*L-B;for(let ke=0;ke<j;ke++){const rt=ke*S-z;oe[_]=rt*M,oe[m]=Se*y,oe[p]=V,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[p]=T>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(ke/A),d.push(1-ue/I),te+=1}}for(let ue=0;ue<I;ue++)for(let Se=0;Se<A;Se++){const ke=u+Se+j*ue,rt=u+Se+j*(ue+1),q=u+(Se+1)+j*(ue+1),ne=u+(Se+1)+j*ue;l.push(ke,rt,ne),l.push(rt,q,ne),W+=6}a.addGroup(f,W,E),f+=W,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ns(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(r){const e={};for(let t=0;t<r.length;t++){const n=ns(r[t]);for(const i in n)e[i]=n[i]}return e}function nu(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Yc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const iu={clone:ns,merge:Ot};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jc extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new R,vl=new ve,xl=new ve;class zt extends jc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,vl,xl),t.subVectors(xl,vl)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ni=1;class ou extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zt(Ui,Ni,e,t);i.layers=this.layers,this.add(i);const s=new zt(Ui,Ni,e,t);s.layers=this.layers,this.add(s);const o=new zt(Ui,Ni,e,t);o.layers=this.layers,this.add(o);const a=new zt(Ui,Ni,e,t);a.layers=this.layers,this.add(a);const l=new zt(Ui,Ni,e,t);l.layers=this.layers,this.add(l);const c=new zt(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kc extends Et{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ji,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class au extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Kc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kt(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:ni});s.uniforms.tEquirect.value=t;const o=new Q(i,s),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Yt),new ou(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Oe extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lu={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Sr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new Sr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jc extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class cu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=la,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ft=new R;class La{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new La(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const yl=new R,Ml=new Ke,Sl=new Ke,hu=new R,bl=new De,Qs=new R,no=new Sn,El=new De,io=new Ds;class du extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qa,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qs),this.boundingBox.expandByPoint(Qs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qs),this.boundingSphere.expandByPoint(Qs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),e.ray.intersectsSphere(no)!==!1&&(El.copy(i).invert(),io.copy(e.ray).applyMatrix4(El),!(this.boundingBox!==null&&io.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,io)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ml.fromBufferAttribute(i.attributes.skinIndex,e),Sl.fromBufferAttribute(i.attributes.skinWeight,e),yl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Sl.getComponent(s);if(o!==0){const a=Ml.getComponent(s);bl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hu.copy(yl).applyMatrix4(bl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qc extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class eh extends Et{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Vt,h=Vt,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tl=new De,uu=new De;class Pa{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:uu;Tl.multiplyMatrices(a,t[s]),Tl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Pa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new eh(t,e,e,tn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Qc),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ca extends Rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new De,wl=new De,er=[],Al=new Mn,fu=new De,gs=new Q,_s=new Sn;class pu extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Al.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Al)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),_s.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bi),wl.multiplyMatrices(n,Bi),gs.matrixWorld=wl,gs.raycast(e,er);for(let o=0,a=er.length;o<a;o++){const l=er[o];l.instanceId=s,l.object=this,t.push(l)}er.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new eh(new Float32Array(i*this.count),i,this.count,ba,dn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const so=new R,mu=new R,gu=new Ne;class jn{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=so.subVectors(n,t).cross(mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(so),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gu.getNormalMatrix(e),i=this.coplanarPoint(so).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Sn,tr=new R;class Da{constructor(e=new jn,t=new jn,n=new jn,i=new jn,s=new jn,o=new jn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-s,u-c,m-f,v-p).normalize(),n[1].setComponents(l+s,u+c,m+f,v+p).normalize(),n[2].setComponents(l+o,u+h,m+g,v+M).normalize(),n[3].setComponents(l-o,u-h,m-g,v-M).normalize(),n[4].setComponents(l-a,u-d,m-_,v-y).normalize(),t===Nn)n[5].setComponents(l+a,u+d,m+_,v+y).normalize();else if(t===Mr)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(tr.x=i.normal.x>0?e.max.x:e.min.x,tr.y=i.normal.y>0?e.max.y:e.min.y,tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class th extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const br=new R,Er=new R,Rl=new De,vs=new Ds,nr=new Sn,ro=new R,Cl=new R;class Ua extends ht{constructor(e=new Lt,t=new th){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)br.fromBufferAttribute(t,i-1),Er.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=br.distanceTo(Er);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),nr.radius+=s,e.ray.intersectsSphere(nr)===!1)return;Rl.copy(i).invert(),vs.copy(e.ray).applyMatrix4(Rl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),M=h.getX(_+1),y=ir(this,e,vs,l,p,M,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=ir(this,e,vs,l,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=ir(this,e,vs,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=ir(this,e,vs,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ir(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(br.fromBufferAttribute(a,i),Er.fromBufferAttribute(a,s),t.distanceSqToSegment(br,Er,ro,Cl)>n)return;ro.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ro);if(!(c<e.near||c>e.far))return{distance:c,point:Cl.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Il=new R,Ll=new R;class _u extends Ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Il.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Il.distanceTo(Ll);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vu extends Ua{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Na extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pl=new De,ha=new Ds,sr=new Sn,rr=new R;class nh extends ht{constructor(e=new Lt,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(i),sr.radius+=s,e.ray.intersectsSphere(sr)===!1)return;Pl.copy(i).invert(),ha.copy(e.ray).applyMatrix4(Pl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);rr.fromBufferAttribute(d,m),Dl(rr,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)rr.fromBufferAttribute(d,g),Dl(rr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Dl(r,e,t,n,i,s,o){const a=ha.distanceSqToPoint(r);if(a<t){const l=new R;ha.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class xu extends Et{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends Et{constructor(e,t,n,i,s,o,a,l,c,h=$i){if(h!==$i&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=xi),n===void 0&&h===es&&(n=Qi),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ba extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new R,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ln extends Lt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function M(){const v=new R,x=new R;let T=0;const A=(t-e)/n;for(let I=0;I<=s;I++){const E=[],S=I/s,L=S*(t-e)+e;for(let z=0;z<=i;z++){const B=z/i,V=B*l+a,j=Math.sin(V),X=Math.cos(V);x.x=L*j,x.y=-S*n+m,x.z=L*X,d.push(x.x,x.y,x.z),v.set(j,A,X).normalize(),u.push(v.x,v.y,v.z),f.push(B,1-S),E.push(g++)}_.push(E)}for(let I=0;I<i;I++)for(let E=0;E<s;E++){const S=_[E][I],L=_[E+1][I],z=_[E+1][I+1],B=_[E][I+1];(e>0||E!==0)&&(h.push(S,L,B),T+=3),(t>0||E!==s-1)&&(h.push(L,z,B),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const x=g,T=new ve,A=new R;let I=0;const E=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const L=g;for(let z=0;z<=i;z++){const V=z/i*l+a,j=Math.cos(V),X=Math.sin(V);A.x=E*X,A.y=m*S,A.z=E*j,d.push(A.x,A.y,A.z),u.push(0,S,0),T.x=j*.5+.5,T.y=X*.5*S+.5,f.push(T.x,T.y),g++}for(let z=0;z<i;z++){const B=x+z,V=L+z;v===!0?h.push(V,V+1,B):h.push(V+1,V,B),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kn extends ln{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Kn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cr extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new R,v=new R,x=new R;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],v),f(t[T+2],x),l(y,v,x,M)}function l(M,y,v,x){const T=x+1,A=[];for(let I=0;I<=T;I++){A[I]=[];const E=M.clone().lerp(v,I/T),S=y.clone().lerp(v,I/T),L=T-I;for(let z=0;z<=L;z++)z===0&&I===T?A[I][z]=E:A[I][z]=E.clone().lerp(S,z/L)}for(let I=0;I<T;I++)for(let E=0;E<2*(T-I)-1;E++){const S=Math.floor(E/2);E%2===0?(u(A[I][S+1]),u(A[I+1][S]),u(A[I][S])):(u(A[I][S+1]),u(A[I+1][S+1]),u(A[I+1][S]))}}function c(M){const y=new R;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(M),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){const M=new R;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];const v=m(M)/2/Math.PI+.5,x=p(M)/Math.PI+.5;o.push(v,1-x)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const y=o[M+0],v=o[M+2],x=o[M+4],T=Math.max(y,v,x),A=Math.min(y,v,x);T>.9&&A<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),x<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){const M=new R,y=new R,v=new R,x=new R,T=new ve,A=new ve,I=new ve;for(let E=0,S=0;E<s.length;E+=9,S+=6){M.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),x.copy(M).add(y).add(v).divideScalar(3);const L=m(x);_(T,S+0,M,L),_(A,S+2,y,L),_(I,S+4,v,L)}}function _(M,y,v,x){x<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=x/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.vertices,e.indices,e.radius,e.details)}}class Tr extends Cr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tr(e.radius,e.detail)}}class gi extends Cr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gi(e.radius,e.detail)}}class vi extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*u-o;for(let y=0;y<c;y++){const v=y*d-s;g.push(v,-M,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,v=M+c*(p+1),x=M+1+c*(p+1),T=M+1+c*p;f.push(y,v,T),f.push(v,x,T)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jn extends Lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new R,u=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let x=0;x<=t;x++){const T=x/t;d.x=-e*Math.cos(i+T*s)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(i+T*s)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=h[p][M+1],v=h[p][M],x=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(y,v,T),(p!==n-1||l<Math.PI)&&f.push(v,x,T)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ft extends Lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,d=new R,u=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ot extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bn extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yu extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mu extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function or(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Su(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function bu(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ul(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function sh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Us{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Eu extends Us{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vi,endingEnd:Vi}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gi:s=e,a=2*t-n;break;case xr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gi:o=e,l=2*n-t;break;case xr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let x=0;x!==a;++x)s[x]=p*o[h+x]+M*o[c+x]+y*o[l+x]+v*o[d+x];return s}}class rh extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}}class Tu extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case Nr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Su(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nr,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Is;class as extends En{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Cs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class oh extends En{}oh.prototype.ValueTypeName="color";class is extends En{}is.prototype.ValueTypeName="number";class wu extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)fn.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ss extends En{InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}}ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends En{constructor(e,t,n){super(e,t,n)}}ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Cs;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;class rs extends En{}rs.prototype.ValueTypeName="vector";class da{constructor(e="",t=-1,n=[],i=Aa){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=un(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ru(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=bu(l);l=Ul(l,1,h),c=Ul(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,_){if(f.length!==0){const m=[],p=[];sh(f,m,p,g),m.length!==0&&_.push(new d(u,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let M=0;M!==u[g].morphTargets.length;++M){const y=u[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new is(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+t[d].name+"]";n(rs,f+".position",u,"pos",i),n(ss,f+".quaternion",u,"rot",i),n(rs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Au(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return oh;case"quaternion":return ss;case"bool":case"boolean":return as;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ru(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Au(r.type);if(r.times===void 0){const t=[],n=[];sh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const ti={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Cu{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Iu=new Cu;class cs{constructor(e){this.manager=e!==void 0?e:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ln={};class Lu extends Error{constructor(e,t){super(e),this.response=t}}class ah extends cs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ti.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:n,onError:i});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ln[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){M();function M(){d.read().then(({done:y,value:v})=>{if(y)p.close();else{_+=v.byteLength;const x=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,A=h.length;T<A;T++){const I=h[T];I.onProgress&&I.onProgress(x)}p.enqueue(v),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ti.add(e,c);const h=Ln[e];delete Ln[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ln[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ln[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Pu extends cs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ti.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=Ls("img");function l(){h(),ti.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class lh extends cs{constructor(e){super(e)}load(e,t,n,i){const s=new Et,o=new Pu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Ir extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Du extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const oo=new De,Nl=new R,Bl=new R;class Fa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nl),Bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bl),t.updateMatrixWorld(),oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Uu extends Fa{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Nu extends Ir{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Fl=new De,xs=new R,ao=new R;class Bu extends Fa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),ao.copy(n.position),ao.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ao),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),Fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl)}}class ws extends Ir{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Oa extends jc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fu extends Fa{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ua extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class As{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ou extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ti.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ti.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ti.add(e,l),s.manager.itemStart(e)}}class ku extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class zu{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){fn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;fn.multiplyQuaternionsFlat(e,o,e,t,e,n),fn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const ka="\\[\\]\\.:\\/",Hu=new RegExp("["+ka+"]","g"),za="[^"+ka+"]",Vu="[^"+ka.replace("\\.","")+"]",Gu=/((?:WC+[\/:])*)/.source.replace("WC",za),Wu=/(WCOD+)?/.source.replace("WCOD",Vu),Xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",za),$u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",za),qu=new RegExp("^"+Gu+Wu+Xu+$u+"$"),Zu=["material","materials","bones","map"];class Yu{constructor(e,t,n){const i=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class et{constructor(e,t,n){this.path=t,this.parsedPath=n||et.parseTrackName(t),this.node=et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new et.Composite(e,t,n):new et(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hu,"")}static parseTrackName(e){const t=qu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Zu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=et.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}et.Composite=Yu;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ju{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Vi,endingEnd:Vi};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=sd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case od:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Aa:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===rd;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===id){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Gi,i.endingEnd=Gi):(e?i.endingStart=this.zeroSlopeAtStart?Gi:Vi:i.endingStart=xr,t?i.endingEnd=this.zeroSlopeAtEnd?Gi:Vi:i.endingEnd=xr)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const Ku=new Float32Array(1);class Ju extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){const u=i[d],f=u.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;g=new zu(et.create(n,f,_),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new rh(new Float32Array(2),new Float32Array(2),1,Ku),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?da.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Aa),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new ju(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?da.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Ol=new De;class Qu{constructor(e,t,n=0,i=1/0){this.ray=new Ds(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ol.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ol),this}intersectObject(e,t=!0,n=[]){return fa(e,this,n,t),n.sort(kl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)fa(e[i],this,n,t);return n.sort(kl),n}}function kl(r,e){return r.distance-e.distance}function fa(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)fa(s[o],e,t,!0)}}function zl(r,e,t,n){const i=ef(n);switch(t){case Nc:return r*e;case Fc:return r*e;case Oc:return r*e*2;case ba:return r*e/i.components*i.byteLength;case Ea:return r*e/i.components*i.byteLength;case kc:return r*e*2/i.components*i.byteLength;case Ta:return r*e*2/i.components*i.byteLength;case Bc:return r*e*3/i.components*i.byteLength;case tn:return r*e*4/i.components*i.byteLength;case wa:return r*e*4/i.components*i.byteLength;case ur:case fr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Oo:return Math.max(r,16)*Math.max(e,8)/4;case No:case Fo:return Math.max(r,8)*Math.max(e,8)/2;case ko:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case gr:case na:case ia:return Math.ceil(r/4)*Math.ceil(e/4)*16;case zc:case sa:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ra:case oa:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ef(r){switch(r){case On:case Pc:return{byteLength:1,components:1};case Rs:case Dc:case Ps:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case xi:case ya:case dn:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ch(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function tf(r){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:df,batching_vertex:uf,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:vf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:Ef,color_vertex:Tf,common:wf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Lf,emissivemap_pars_fragment:Pf,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Bf,envmap_pars_fragment:Ff,envmap_pars_vertex:Of,envmap_physical_pars_fragment:Yf,envmap_vertex:kf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:qf,lights_pars_begin:Zf,lights_toon_fragment:jf,lights_toon_pars_fragment:Kf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:ep,lights_physical_pars_fragment:tp,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:dp,map_particle_pars_fragment:up,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:vp,morphtarget_vertex:xp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:bp,normal_vertex:Ep,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Pp,project_vertex:Dp,dithering_fragment:Up,dithering_pars_fragment:Np,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:$p,specularmap_pars_fragment:qp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Yp,transmission_fragment:jp,transmission_pars_fragment:Kp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:em,worldpos_vertex:tm,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:om,cube_frag:am,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:dm,equirect_vert:um,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:_m,meshlambert_vert:vm,meshlambert_frag:xm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:bm,meshphong_vert:Em,meshphong_frag:Tm,meshphysical_vert:wm,meshphysical_frag:Am,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Im,points_frag:Lm,shadow_vert:Pm,shadow_frag:Dm,sprite_vert:Um,sprite_frag:Nm},ie={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},vn={basic:{uniforms:Ot([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ot([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ot([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ot([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ot([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ot([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ot([ie.points,ie.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ot([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ot([ie.common,ie.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ot([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ot([ie.sprite,ie.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Ot([ie.common,ie.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Ot([ie.lights,ie.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};vn.physical={uniforms:Ot([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const ar={r:0,b:0,g:0},hi=new yn,Bm=new De;function Fm(r,e,t,n,i,s,o){const a=new ye(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const x=g(y);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){const x=g(v);x&&(x.isCubeTexture||x.mapping===Rr)?(h===void 0&&(h=new Q(new kt(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ns(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(hi)),h.material.toneMapped=$e.getTransfer(x.colorSpace)!==st,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Q(new vi(2,2),new pn({name:"BackgroundMaterial",uniforms:ns(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$e.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ar,Yc(r)),n.buffers.color.setClear(ar.r,ar.g,ar.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m,dispose:M}}function Om(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(S,L,z,B,V){let j=!1;const X=d(B,z,L);s!==X&&(s=X,c(s.object)),j=f(S,B,z,V),j&&g(S,B,z,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(S,L,z,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function d(S,L,z){const B=z.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let j=V[L.id];j===void 0&&(j={},V[L.id]=j);let X=j[B];return X===void 0&&(X=u(l()),j[B]=X),X}function u(S){const L=[],z=[],B=[];for(let V=0;V<t;V++)L[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,L,z,B){const V=s.attributes,j=L.attributes;let X=0;const te=z.getAttributes();for(const W in te)if(te[W].location>=0){const ue=V[W];let Se=j[W];if(Se===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),ue===void 0||ue.attribute!==Se||Se&&ue.data!==Se.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(S,L,z,B){const V={},j=L.attributes;let X=0;const te=z.getAttributes();for(const W in te)if(te[W].location>=0){let ue=j[W];ue===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));const Se={};Se.attribute=ue,ue&&ue.data&&(Se.data=ue.data),V[W]=Se,X++}s.attributes=V,s.attributesNum=X,s.index=B}function _(){const S=s.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const z=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;z[S]=1,B[S]===0&&(r.enableVertexAttribArray(S),B[S]=1),V[S]!==L&&(r.vertexAttribDivisor(S,L),V[S]=L)}function M(){const S=s.newAttributes,L=s.enabledAttributes;for(let z=0,B=L.length;z<B;z++)L[z]!==S[z]&&(r.disableVertexAttribArray(z),L[z]=0)}function y(S,L,z,B,V,j,X){X===!0?r.vertexAttribIPointer(S,L,z,V,j):r.vertexAttribPointer(S,L,z,B,V,j)}function v(S,L,z,B){_();const V=B.attributes,j=z.getAttributes(),X=L.defaultAttributeValues;for(const te in j){const W=j[te];if(W.location>=0){let oe=V[te];if(oe===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){const ue=oe.normalized,Se=oe.itemSize,ke=e.get(oe);if(ke===void 0)continue;const rt=ke.buffer,q=ke.type,ne=ke.bytesPerElement,_e=q===r.INT||q===r.UNSIGNED_INT||oe.gpuType===ya;if(oe.isInterleavedBufferAttribute){const ae=oe.data,we=ae.stride,je=oe.offset;if(ae.isInstancedInterleavedBuffer){for(let Ce=0;Ce<W.locationSize;Ce++)p(W.location+Ce,ae.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,rt);for(let Ce=0;Ce<W.locationSize;Ce++)y(W.location+Ce,Se/W.locationSize,q,ue,we*ne,(je+Se/W.locationSize*Ce)*ne,_e)}else{if(oe.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae,oe.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);r.bindBuffer(r.ARRAY_BUFFER,rt);for(let ae=0;ae<W.locationSize;ae++)y(W.location+ae,Se/W.locationSize,q,ue,Se*ne,Se/W.locationSize*ae*ne,_e)}}else if(X!==void 0){const ue=X[te];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(W.location,ue);break;case 3:r.vertexAttrib3fv(W.location,ue);break;case 4:r.vertexAttrib4fv(W.location,ue);break;default:r.vertexAttrib1fv(W.location,ue)}}}}M()}function x(){I();for(const S in n){const L=n[S];for(const z in L){const B=L[z];for(const V in B)h(B[V].object),delete B[V];delete L[z]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const z in L){const B=L[z];for(const V in B)h(B[V].object),delete B[V];delete L[z]}delete n[S.id]}function A(S){for(const L in n){const z=n[L];if(z[S.id]===void 0)continue;const B=z[S.id];for(const V in B)h(B[V].object),delete B[V];delete z[S.id]}}function I(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function km(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==tn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!I)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:x,maxSamples:T}}function Hm(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new jn,a=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,y=M*4;let v=p.clippingState||null;l.value=v,v=h(g,u,y,f);for(let x=0;x!==y;++x)v[x]=t[x];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Vm(r){let e=new WeakMap;function t(o,a){return a===Do?o.mapping=ji:a===Uo&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Do||a===Uo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new au(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Wi=4,Hl=[.125,.215,.35,.446,.526,.582],_i=20,lo=new Oa,Vl=new ye;let co=null,ho=0,uo=0,fo=!1;const pi=(1+Math.sqrt(5))/2,Fi=1/pi,Gl=[new R(-pi,Fi,0),new R(pi,Fi,0),new R(-Fi,0,pi),new R(Fi,0,pi),new R(0,pi,-Fi),new R(0,pi,Fi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Gm=new R;class pa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=Gm}=s;co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(co,ho,uo),this._renderer.xr.enabled=fo,e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ps,format:tn,colorSpace:Gt,depthBuffer:!1},i=Wl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(s)),this._blurMaterial=Xm(s,e,t)}return i}_compileMaterial(e){const t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,lo)}_sceneToCubeUV(e,t,n,i,s){const l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Vl),d.toneMapping=ii,d.autoClear=!1;const g=new Re({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),_=new Q(new kt,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Vl),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const v=this._cubeSize;lr(i,y*v,M>2?v:0,v,v),d.setRenderTarget(i),m&&d.render(_,l),d.render(e,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ji||e.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,lo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Gl[(i-s-1)%Gl.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Q(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_i-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):_i;m>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const p=[];let M=0;for(let A=0;A<_i;++A){const I=A/_,E=Math.exp(-I*I/2);p.push(E),A===0?M+=E:A<m&&(M+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const v=this._sizeLods[i],x=3*v*(i>y-Wi?i-y+Wi:0),T=4*(this._cubeSize-v);lr(t,x,T,3*v,2*v),l.setRenderTarget(t),l.render(d,lo)}}function Wm(r){const e=[],t=[],n=[];let i=r;const s=r-Wi+1+Hl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Wi?l=Hl[o-r+Wi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(E,_*g*T),y.set(u,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const x=new Lt;x.setAttribute("position",new Rt(M,_)),x.setAttribute("uv",new Rt(y,m)),x.setAttribute("faceIndex",new Rt(v,p)),e.push(x),i>Wi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wl(r,e,t){const n=new yi(r,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Xm(r,e,t){const n=new Float32Array(_i),i=new R(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Xl(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function $l(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function $m(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Do||l===Uo,h=l===ji||l===Ki;if(c||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new pa(r)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new pa(r)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qm(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&fi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zm(r,e,t,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,v=M.length;y<v;y+=3){const x=M[y+0],T=M[y+1],A=M[y+2];u.push(x,T,T,A,A,x)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const x=y+0,T=y+1,A=y+2;u.push(x,T,T,A,A,x)}}else return;const m=new(Wc(u)?Zc:qc)(u,1);m.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Ym(r,e,t){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function jm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Km(r,e,t){const n=new WeakMap,i=new Ke;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const T=new Float32Array(v*x*4*d),A=new Xc(T,v,x,d);A.type=dn,A.needsUpdate=!0;const I=y*4;for(let S=0;S<d;S++){const L=m[S],z=p[S],B=M[S],V=v*x*4*S;for(let j=0;j<L.count;j++){const X=j*I;f===!0&&(i.fromBufferAttribute(L,j),T[V+X+0]=i.x,T[V+X+1]=i.y,T[V+X+2]=i.z,T[V+X+3]=0),g===!0&&(i.fromBufferAttribute(z,j),T[V+X+4]=i.x,T[V+X+5]=i.y,T[V+X+6]=i.z,T[V+X+7]=0),_===!0&&(i.fromBufferAttribute(B,j),T[V+X+8]=i.x,T[V+X+9]=i.y,T[V+X+10]=i.z,T[V+X+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new ve(v,x)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Jm(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const hh=new Et,ql=new ih(1,1),dh=new Xc,uh=new Wd,fh=new Kc,Zl=[],Yl=[],jl=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function hs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Zl[i];if(s===void 0&&(s=new Float32Array(i),Zl[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Lr(r,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Qm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function eg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function tg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function ig(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Jl.set(n),r.uniformMatrix2fv(this.addr,!1,Jl),wt(t,n)}}function sg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Kl.set(n),r.uniformMatrix3fv(this.addr,!1,Kl),wt(t,n)}}function rg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;jl.set(n),r.uniformMatrix4fv(this.addr,!1,jl),wt(t,n)}}function og(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ag(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function lg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function hg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function dg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function ug(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function fg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function pg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ql.compareFunction=Gc,s=ql):s=hh,t.setTexture2D(e||s,i)}function mg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||uh,i)}function gg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fh,i)}function _g(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dh,i)}function vg(r){switch(r){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return dg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function xg(r,e){r.uniform1fv(this.addr,e)}function yg(r,e){const t=hs(e,this.size,2);r.uniform2fv(this.addr,t)}function Mg(r,e){const t=hs(e,this.size,3);r.uniform3fv(this.addr,t)}function Sg(r,e){const t=hs(e,this.size,4);r.uniform4fv(this.addr,t)}function bg(r,e){const t=hs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Eg(r,e){const t=hs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Tg(r,e){const t=hs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function wg(r,e){r.uniform1iv(this.addr,e)}function Ag(r,e){r.uniform2iv(this.addr,e)}function Rg(r,e){r.uniform3iv(this.addr,e)}function Cg(r,e){r.uniform4iv(this.addr,e)}function Ig(r,e){r.uniform1uiv(this.addr,e)}function Lg(r,e){r.uniform2uiv(this.addr,e)}function Pg(r,e){r.uniform3uiv(this.addr,e)}function Dg(r,e){r.uniform4uiv(this.addr,e)}function Ug(r,e,t){const n=this.cache,i=e.length,s=Lr(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||hh,s[o])}function Ng(r,e,t){const n=this.cache,i=e.length,s=Lr(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||uh,s[o])}function Bg(r,e,t){const n=this.cache,i=e.length,s=Lr(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fh,s[o])}function Fg(r,e,t){const n=this.cache,i=e.length,s=Lr(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||dh,s[o])}function Og(r){switch(r){case 5126:return xg;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Lg;case 36295:return Pg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Fg}}class kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}}class zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}}class Hg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const po=/(\w+)(\])?(\[|\.)?/g;function Ql(r,e){r.seq.push(e),r.map[e.id]=e}function Vg(r,e,t){const n=r.name,i=n.length;for(po.lastIndex=0;;){const s=po.exec(n),o=po.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ql(t,c===void 0?new kg(a,r,e):new zg(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Hg(a),Ql(t,d)),t=d}}}class _r{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Vg(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function ec(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Gg=37297;let Wg=0;function Xg(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const tc=new Ne;function $g(r){$e._getMatrix(tc,$e.workingColorSpace,r);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(r)){case yr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function nc(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Xg(r.getShaderSource(e),o)}else return i}function qg(r,e){const t=$g(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(r,e){let t;switch(e){case jh:t="Linear";break;case Kh:t="Reinhard";break;case Jh:t="Cineon";break;case Cc:t="ACESFilmic";break;case ed:t="AgX";break;case td:t="Neutral";break;case Qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new R;function Yg(){$e.getLuminanceCoefficients(cr);const r=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Kg(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jg(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function bs(r){return r!==""}function ic(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(r){return r.replace(Qg,t0)}const e0=new Map;function t0(r,e){let t=Fe[e];if(t===void 0){const n=e0.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ma(t)}const n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(r){return r.replace(n0,i0)}function i0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function oc(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ac?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function r0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ji:case Ki:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function a0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Rc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function l0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c0(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=s0(t),c=r0(t),h=o0(t),d=a0(t),u=l0(t),f=jg(t),g=Kg(s),_=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(m=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Fe.tonemapping_pars_fragment:"",t.toneMapping!==ii?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=ma(o),o=ic(o,t),o=sc(o,t),a=ma(a),a=ic(a,t),a=sc(a,t),o=rc(o),a=rc(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,v=M+p+a,x=ec(i,i.VERTEX_SHADER,y),T=ec(i,i.FRAGMENT_SHADER,v);i.attachShader(_,x),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(x).trim(),V=i.getShaderInfoLog(T).trim();let j=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,x,T);else{const te=nc(i,x,"vertex"),W=nc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+te+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(X=!1);X&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(x),i.deleteShader(T),I=new _r(i,_),E=Jg(i,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Gg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=T,this}let h0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u0(e),t.set(e,n)),n}}class u0{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}}function f0(r,e,t,n,i,s,o){const a=new Ia,l=new d0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,L,z,B){const V=z.fog,j=B.geometry,X=E.isMeshStandardMaterial?z.environment:null,te=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),W=te&&te.mapping===Rr?te.image.height:null,oe=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Se=ue!==void 0?ue.length:0;let ke=0;j.morphAttributes.position!==void 0&&(ke=1),j.morphAttributes.normal!==void 0&&(ke=2),j.morphAttributes.color!==void 0&&(ke=3);let rt,q,ne,_e;if(oe){const tt=vn[oe];rt=tt.vertexShader,q=tt.fragmentShader}else rt=E.vertexShader,q=E.fragmentShader,l.update(E),ne=l.getVertexShaderID(E),_e=l.getFragmentShaderID(E);const ae=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),je=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,vt=!!E.map,ut=!!E.matcap,Ve=!!te,P=!!E.aoMap,jt=!!E.lightMap,Ge=!!E.bumpMap,We=!!E.normalMap,be=!!E.displacementMap,lt=!!E.emissiveMap,Me=!!E.metalnessMap,C=!!E.roughnessMap,b=E.anisotropy>0,O=E.clearcoat>0,Z=E.dispersion>0,K=E.iridescence>0,$=E.sheen>0,xe=E.transmission>0,le=b&&!!E.anisotropyMap,fe=O&&!!E.clearcoatMap,qe=O&&!!E.clearcoatNormalMap,ee=O&&!!E.clearcoatRoughnessMap,pe=K&&!!E.iridescenceMap,Ae=K&&!!E.iridescenceThicknessMap,Ie=$&&!!E.sheenColorMap,me=$&&!!E.sheenRoughnessMap,Xe=!!E.specularMap,Be=!!E.specularColorMap,at=!!E.specularIntensityMap,D=xe&&!!E.transmissionMap,se=xe&&!!E.thicknessMap,G=!!E.gradientMap,Y=!!E.alphaMap,he=E.alphaTest>0,ce=!!E.alphaHash,Ue=!!E.extensions;let pt=ii;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(pt=r.toneMapping);const Pt={shaderID:oe,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:q,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:je,instancingColor:je&&B.instanceColor!==null,instancingMorph:je&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Gt,alphaToCoverage:!!E.alphaToCoverage,map:vt,matcap:ut,envMap:Ve,envMapMode:Ve&&te.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:jt,bumpMap:Ge,normalMap:We,displacementMap:u&&be,emissiveMap:lt,normalMapObjectSpace:We&&E.normalMapType===hd,normalMapTangentSpace:We&&E.normalMapType===Vc,metalnessMap:Me,roughnessMap:C,anisotropy:b,anisotropyMap:le,clearcoat:O,clearcoatMap:fe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:$,sheenColorMap:Ie,sheenRoughnessMap:me,specularMap:Xe,specularColorMap:Be,specularIntensityMap:at,transmission:xe,transmissionMap:D,thicknessMap:se,gradientMap:G,opaque:E.transparent===!1&&E.blending===Xi&&E.alphaToCoverage===!1,alphaMap:Y,alphaTest:he,alphaHash:ce,combine:E.combine,mapUv:vt&&_(E.map.channel),aoMapUv:P&&_(E.aoMap.channel),lightMapUv:jt&&_(E.lightMap.channel),bumpMapUv:Ge&&_(E.bumpMap.channel),normalMapUv:We&&_(E.normalMap.channel),displacementMapUv:be&&_(E.displacementMap.channel),emissiveMapUv:lt&&_(E.emissiveMap.channel),metalnessMapUv:Me&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:le&&_(E.anisotropyMap.channel),clearcoatMapUv:fe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(E.sheenRoughnessMap.channel),specularMapUv:Xe&&_(E.specularMap.channel),specularColorMapUv:Be&&_(E.specularColorMap.channel),specularIntensityMapUv:at&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:se&&_(E.thicknessMap.channel),alphaMapUv:Y&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(We||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(vt||Y),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,decodeVideoTexture:vt&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===st,decodeVideoTextureEmissive:lt&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===st,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xt,flipSided:E.side===Nt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(M(S,E),y(S,E),S.push(r.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const S=g[E.type];let L;if(S){const z=vn[S];L=iu.clone(z.uniforms)}else L=E.uniforms;return L}function x(E,S){let L;for(let z=0,B=h.length;z<B;z++){const V=h[z];if(V.cacheKey===S){L=V,++L.usedTimes;break}}return L===void 0&&(L=new c0(r,S,E,s),h.push(L)),L}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:x,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function p0(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function m0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ac(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function lc(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=r[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},r[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||m0),n.length>1&&n.sort(u||ac),i.length>1&&i.sort(u||ac)}function h(){for(let d=e,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function g0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new lc,r.set(n,[o])):i>=s.length?(o=new lc,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function _0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ye};break;case"SpotLight":t={position:new R,direction:new R,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function v0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let x0=0;function y0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function M0(r){const e=new _0,t=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new De,o=new De;function a(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,y=0,v=0,x=0,T=0,A=0;c.sort(y0);for(let E=0,S=c.length;E<S;E++){const L=c[E],z=L.color,B=L.intensity,V=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*B,d+=z.g*B,u+=z.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],B);A++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const te=L.shadow,W=t.get(L);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(B),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;const te=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,te.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=te.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=j,v++}_++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(z).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const te=L.shadow,W=t.get(L);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=X,g++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==x||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=x,I.numLightProbes=A,n.version=x0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function cc(r){const e=new M0(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function S0(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new cc(r),e.set(i,[a])):s>=o.length?(a=new cc(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`;function T0(r,e,t){let n=new Da;const i=new ve,s=new ve,o=new Ke,a=new yu({depthPacking:cd}),l=new Mu,c={},h=t.maxTextureSize,d={[Fn]:Nt,[Nt]:Fn,[Xt]:Xt},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:b0,fragmentShader:E0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Q(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=r.getRenderTarget(),S=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),z=r.state;z.setBlending(ni),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==Pn&&this.type===Pn,V=p===Pn&&this.type!==Pn;for(let j=0,X=T.length;j<X;j++){const te=T[j],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const oe=W.getFrameExtents();if(i.multiply(oe),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/oe.x),i.x=s.x*oe.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/oe.y),i.y=s.y*oe.y,W.mapSize.y=s.y)),W.map===null||B===!0||V===!0){const Se=this.type!==Pn?{minFilter:Vt,magFilter:Vt}:{};W.map!==null&&W.map.dispose(),W.map=new yi(i.x,i.y,Se),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ue=W.getViewportCount();for(let Se=0;Se<ue;Se++){const ke=W.getViewport(Se);o.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),z.viewport(o),W.updateMatrices(te,Se),n=W.getFrustum(),v(A,I,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===Pn&&M(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,S,L)};function M(T,A){const I=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yi(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,I,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,I,f,_,null)}function y(T,A,I,E){let S=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=S.uuid,B=A.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let j=V[B];j===void 0&&(j=S.clone(),V[B]=j,A.addEventListener("dispose",x)),S=j}if(S.visible=A.visible,S.wireframe=A.wireframe,E===Pn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=r.properties.get(S);z.light=I}return S}function v(T,A,I,E,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const B=e.update(T),V=T.material;if(Array.isArray(V)){const j=B.groups;for(let X=0,te=j.length;X<te;X++){const W=j[X],oe=V[W.materialIndex];if(oe&&oe.visible){const ue=y(T,oe,E,S);T.onBeforeShadow(r,T,A,I,B,ue,W),r.renderBufferDirect(I,null,B,ue,T,W),T.onAfterShadow(r,T,A,I,B,ue,W)}}}else if(V.visible){const j=y(T,V,E,S);T.onBeforeShadow(r,T,A,I,B,j,null),r.renderBufferDirect(I,null,B,j,T,null),T.onAfterShadow(r,T,A,I,B,j,null)}}const z=T.children;for(let B=0,V=z.length;B<V;B++)v(z[B],A,I,E,S)}function x(T){T.target.removeEventListener("dispose",x);for(const I in c){const E=c[I],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const w0={[wo]:Ao,[Ro]:Lo,[Co]:Po,[Yi]:Io,[Ao]:wo,[Lo]:Ro,[Po]:Co,[Io]:Yi};function A0(r,e){function t(){let D=!1;const se=new Ke;let G=null;const Y=new Ke(0,0,0,0);return{setMask:function(he){G!==he&&!D&&(r.colorMask(he,he,he,he),G=he)},setLocked:function(he){D=he},setClear:function(he,ce,Ue,pt,Pt){Pt===!0&&(he*=pt,ce*=pt,Ue*=pt),se.set(he,ce,Ue,pt),Y.equals(se)===!1&&(r.clearColor(he,ce,Ue,pt),Y.copy(se))},reset:function(){D=!1,G=null,Y.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,G=null,Y=null,he=null;return{setReversed:function(ce){if(se!==ce){const Ue=e.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);const pt=he;he=null,this.setClear(pt)}se=ce},getReversed:function(){return se},setTest:function(ce){ce?ae(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(ce){G!==ce&&!D&&(r.depthMask(ce),G=ce)},setFunc:function(ce){if(se&&(ce=w0[ce]),Y!==ce){switch(ce){case wo:r.depthFunc(r.NEVER);break;case Ao:r.depthFunc(r.ALWAYS);break;case Ro:r.depthFunc(r.LESS);break;case Yi:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Io:r.depthFunc(r.GEQUAL);break;case Lo:r.depthFunc(r.GREATER);break;case Po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Y=ce}},setLocked:function(ce){D=ce},setClear:function(ce){he!==ce&&(se&&(ce=1-ce),r.clearDepth(ce),he=ce)},reset:function(){D=!1,G=null,Y=null,he=null,se=!1}}}function i(){let D=!1,se=null,G=null,Y=null,he=null,ce=null,Ue=null,pt=null,Pt=null;return{setTest:function(tt){D||(tt?ae(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(tt){se!==tt&&!D&&(r.stencilMask(tt),se=tt)},setFunc:function(tt,nn,Tn){(G!==tt||Y!==nn||he!==Tn)&&(r.stencilFunc(tt,nn,Tn),G=tt,Y=nn,he=Tn)},setOp:function(tt,nn,Tn){(ce!==tt||Ue!==nn||pt!==Tn)&&(r.stencilOp(tt,nn,Tn),ce=tt,Ue=nn,pt=Tn)},setLocked:function(tt){D=tt},setClear:function(tt){Pt!==tt&&(r.clearStencil(tt),Pt=tt)},reset:function(){D=!1,se=null,G=null,Y=null,he=null,ce=null,Ue=null,pt=null,Pt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,x=null,T=null,A=new ye(0,0,0),I=0,E=!1,S=null,L=null,z=null,B=null,V=null;const j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,te=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=te>=2);let oe=null,ue={};const Se=r.getParameter(r.SCISSOR_BOX),ke=r.getParameter(r.VIEWPORT),rt=new Ke().fromArray(Se),q=new Ke().fromArray(ke);function ne(D,se,G,Y){const he=new Uint8Array(4),ce=r.createTexture();r.bindTexture(D,ce),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ue=0;Ue<G;Ue++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,Y,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(se+Ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return ce}const _e={};_e[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),_e[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_e[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(r.DEPTH_TEST),o.setFunc(Yi),Ge(!1),We(ja),ae(r.CULL_FACE),P(ni);function ae(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function je(D,se){return d[D]!==se?(r.bindFramebuffer(D,se),d[D]=se,D===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=se),D===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(D,se){let G=f,Y=!1;if(D){G=u.get(se),G===void 0&&(G=[],u.set(se,G));const he=D.textures;if(G.length!==he.length||G[0]!==r.COLOR_ATTACHMENT0){for(let ce=0,Ue=he.length;ce<Ue;ce++)G[ce]=r.COLOR_ATTACHMENT0+ce;G.length=he.length,Y=!0}}else G[0]!==r.BACK&&(G[0]=r.BACK,Y=!0);Y&&r.drawBuffers(G)}function vt(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const ut={[mi]:r.FUNC_ADD,[Lh]:r.FUNC_SUBTRACT,[Ph]:r.FUNC_REVERSE_SUBTRACT};ut[Dh]=r.MIN,ut[Uh]=r.MAX;const Ve={[Nh]:r.ZERO,[Bh]:r.ONE,[Fh]:r.SRC_COLOR,[Eo]:r.SRC_ALPHA,[Gh]:r.SRC_ALPHA_SATURATE,[Hh]:r.DST_COLOR,[kh]:r.DST_ALPHA,[Oh]:r.ONE_MINUS_SRC_COLOR,[To]:r.ONE_MINUS_SRC_ALPHA,[Vh]:r.ONE_MINUS_DST_COLOR,[zh]:r.ONE_MINUS_DST_ALPHA,[Wh]:r.CONSTANT_COLOR,[Xh]:r.ONE_MINUS_CONSTANT_COLOR,[$h]:r.CONSTANT_ALPHA,[qh]:r.ONE_MINUS_CONSTANT_ALPHA};function P(D,se,G,Y,he,ce,Ue,pt,Pt,tt){if(D===ni){_===!0&&(we(r.BLEND),_=!1);return}if(_===!1&&(ae(r.BLEND),_=!0),D!==Ih){if(D!==m||tt!==E){if((p!==mi||v!==mi)&&(r.blendEquation(r.FUNC_ADD),p=mi,v=mi),tt)switch(D){case Xi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yt:r.blendFunc(r.ONE,r.ONE);break;case Ka:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ja:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yt:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ka:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ja:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,y=null,x=null,T=null,A.set(0,0,0),I=0,m=D,E=tt}return}he=he||se,ce=ce||G,Ue=Ue||Y,(se!==p||he!==v)&&(r.blendEquationSeparate(ut[se],ut[he]),p=se,v=he),(G!==M||Y!==y||ce!==x||Ue!==T)&&(r.blendFuncSeparate(Ve[G],Ve[Y],Ve[ce],Ve[Ue]),M=G,y=Y,x=ce,T=Ue),(pt.equals(A)===!1||Pt!==I)&&(r.blendColor(pt.r,pt.g,pt.b,Pt),A.copy(pt),I=Pt),m=D,E=!1}function jt(D,se){D.side===Xt?we(r.CULL_FACE):ae(r.CULL_FACE);let G=D.side===Nt;se&&(G=!G),Ge(G),D.blending===Xi&&D.transparent===!1?P(ni):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const Y=D.stencilWrite;a.setTest(Y),Y&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(D){S!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),S=D)}function We(D){D!==Rh?(ae(r.CULL_FACE),D!==L&&(D===ja?r.cullFace(r.BACK):D===Ch?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),L=D}function be(D){D!==z&&(X&&r.lineWidth(D),z=D)}function lt(D,se,G){D?(ae(r.POLYGON_OFFSET_FILL),(B!==se||V!==G)&&(r.polygonOffset(se,G),B=se,V=G)):we(r.POLYGON_OFFSET_FILL)}function Me(D){D?ae(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function C(D){D===void 0&&(D=r.TEXTURE0+j-1),oe!==D&&(r.activeTexture(D),oe=D)}function b(D,se,G){G===void 0&&(oe===null?G=r.TEXTURE0+j-1:G=oe);let Y=ue[G];Y===void 0&&(Y={type:void 0,texture:void 0},ue[G]=Y),(Y.type!==D||Y.texture!==se)&&(oe!==G&&(r.activeTexture(G),oe=G),r.bindTexture(D,se||_e[D]),Y.type=D,Y.texture=se)}function O(){const D=ue[oe];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{r.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{r.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{r.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{r.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{r.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{r.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{r.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{r.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{r.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{r.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){rt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),rt.copy(D))}function me(D){q.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Xe(D,se){let G=c.get(se);G===void 0&&(G=new WeakMap,c.set(se,G));let Y=G.get(D);Y===void 0&&(Y=r.getUniformBlockIndex(se,D.name),G.set(D,Y))}function Be(D,se){const Y=c.get(se).get(D);l.get(se)!==Y&&(r.uniformBlockBinding(se,Y,D.__bindingPointIndex),l.set(se,Y))}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},oe=null,ue={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,x=null,T=null,A=new ye(0,0,0),I=0,E=!1,S=null,L=null,z=null,B=null,V=null,rt.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:we,bindFramebuffer:je,drawBuffers:Ce,useProgram:vt,setBlending:P,setMaterial:jt,setFlipSided:Ge,setCullFace:We,setLineWidth:be,setPolygonOffset:lt,setScissorTest:Me,activeTexture:C,bindTexture:b,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:pe,texImage3D:Ae,updateUBOMapping:Xe,uniformBlockBinding:Be,texStorage2D:qe,texStorage3D:ee,texSubImage2D:$,texSubImage3D:xe,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Ie,viewport:me,reset:at}}function R0(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Ls("canvas")}function _(C,b,O){let Z=1;const K=Me(C);if((K.width>O||K.height>O)&&(Z=O/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(Z*K.width),xe=Math.floor(Z*K.height);d===void 0&&(d=g($,xe));const le=b?g($,xe):d;return le.width=$,le.height=xe,le.getContext("2d").drawImage(C,0,0,$,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+xe+")."),le}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,b,O,Z,K=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=b;if(b===r.RED&&(O===r.FLOAT&&($=r.R32F),O===r.HALF_FLOAT&&($=r.R16F),O===r.UNSIGNED_BYTE&&($=r.R8)),b===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.R8UI),O===r.UNSIGNED_SHORT&&($=r.R16UI),O===r.UNSIGNED_INT&&($=r.R32UI),O===r.BYTE&&($=r.R8I),O===r.SHORT&&($=r.R16I),O===r.INT&&($=r.R32I)),b===r.RG&&(O===r.FLOAT&&($=r.RG32F),O===r.HALF_FLOAT&&($=r.RG16F),O===r.UNSIGNED_BYTE&&($=r.RG8)),b===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RG8UI),O===r.UNSIGNED_SHORT&&($=r.RG16UI),O===r.UNSIGNED_INT&&($=r.RG32UI),O===r.BYTE&&($=r.RG8I),O===r.SHORT&&($=r.RG16I),O===r.INT&&($=r.RG32I)),b===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RGB8UI),O===r.UNSIGNED_SHORT&&($=r.RGB16UI),O===r.UNSIGNED_INT&&($=r.RGB32UI),O===r.BYTE&&($=r.RGB8I),O===r.SHORT&&($=r.RGB16I),O===r.INT&&($=r.RGB32I)),b===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RGBA8UI),O===r.UNSIGNED_SHORT&&($=r.RGBA16UI),O===r.UNSIGNED_INT&&($=r.RGBA32UI),O===r.BYTE&&($=r.RGBA8I),O===r.SHORT&&($=r.RGBA16I),O===r.INT&&($=r.RGBA32I)),b===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),b===r.RGBA){const xe=K?yr:$e.getTransfer(Z);O===r.FLOAT&&($=r.RGBA32F),O===r.HALF_FLOAT&&($=r.RGBA16F),O===r.UNSIGNED_BYTE&&($=xe===st?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(C,b){let O;return C?b===null||b===xi||b===Qi?O=r.DEPTH24_STENCIL8:b===dn?O=r.DEPTH32F_STENCIL8:b===Rs&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Qi?O=r.DEPTH_COMPONENT24:b===dn?O=r.DEPTH_COMPONENT32F:b===Rs&&(O=r.DEPTH_COMPONENT16),O}function x(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==Yt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),S(b)}function I(C){const b=n.get(C);if(b.__webglInit===void 0)return;const O=C.source,Z=u.get(O);if(Z){const K=Z[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(C),Object.keys(Z).length===0&&u.delete(O)}n.remove(C)}function E(C){const b=n.get(C);r.deleteTexture(b.__webglTexture);const O=C.source,Z=u.get(O);delete Z[b.__cacheKey],o.memory.textures--}function S(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let K=0;K<b.__webglFramebuffer[Z].length;K++)r.deleteFramebuffer(b.__webglFramebuffer[Z][K]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=C.textures;for(let Z=0,K=O.length;Z<K;Z++){const $=n.get(O[Z]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(C)}let L=0;function z(){L=0}function B(){const C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function V(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){const O=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,b);return}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+b)}function X(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+b)}function te(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,b);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+b)}function W(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){ne(O,C,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+b)}const oe={[Ji]:r.REPEAT,[ei]:r.CLAMP_TO_EDGE,[vr]:r.MIRRORED_REPEAT},ue={[Vt]:r.NEAREST,[Lc]:r.NEAREST_MIPMAP_NEAREST,[Ss]:r.NEAREST_MIPMAP_LINEAR,[Yt]:r.LINEAR,[dr]:r.LINEAR_MIPMAP_NEAREST,[Un]:r.LINEAR_MIPMAP_LINEAR},Se={[dd]:r.NEVER,[_d]:r.ALWAYS,[ud]:r.LESS,[Gc]:r.LEQUAL,[fd]:r.EQUAL,[gd]:r.GEQUAL,[pd]:r.GREATER,[md]:r.NOTEQUAL};function ke(C,b){if(b.type===dn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Yt||b.magFilter===dr||b.magFilter===Ss||b.magFilter===Un||b.minFilter===Yt||b.minFilter===dr||b.minFilter===Ss||b.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,oe[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,oe[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,oe[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ue[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==Ss&&b.minFilter!==Un||b.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function rt(C,b){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const Z=b.source;let K=u.get(Z);K===void 0&&(K={},u.set(Z,K));const $=V(b);if($!==C.__cacheKey){K[$]===void 0&&(K[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[$].usedTimes++;const xe=K[C.__cacheKey];xe!==void 0&&(K[C.__cacheKey].usedTimes--,xe.usedTimes===0&&E(b)),C.__cacheKey=$,C.__webglTexture=K[$].texture}return O}function q(C,b,O){let Z=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=r.TEXTURE_3D);const K=rt(C,b),$=b.source;t.bindTexture(Z,C.__webglTexture,r.TEXTURE0+O);const xe=n.get($);if($.version!==xe.__version||K===!0){t.activeTexture(r.TEXTURE0+O);const le=$e.getPrimaries($e.workingColorSpace),fe=b.colorSpace===Qn?null:$e.getPrimaries(b.colorSpace),qe=b.colorSpace===Qn||le===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ee=_(b.image,!1,i.maxTextureSize);ee=lt(b,ee);const pe=s.convert(b.format,b.colorSpace),Ae=s.convert(b.type);let Ie=y(b.internalFormat,pe,Ae,b.colorSpace,b.isVideoTexture);ke(Z,b);let me;const Xe=b.mipmaps,Be=b.isVideoTexture!==!0,at=xe.__version===void 0||K===!0,D=$.dataReady,se=x(b,ee);if(b.isDepthTexture)Ie=v(b.format===es,b.type),at&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Ie,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,Ie,ee.width,ee.height,0,pe,Ae,null));else if(b.isDataTexture)if(Xe.length>0){Be&&at&&t.texStorage2D(r.TEXTURE_2D,se,Ie,Xe[0].width,Xe[0].height);for(let G=0,Y=Xe.length;G<Y;G++)me=Xe[G],Be?D&&t.texSubImage2D(r.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(r.TEXTURE_2D,G,Ie,me.width,me.height,0,pe,Ae,me.data);b.generateMipmaps=!1}else Be?(at&&t.texStorage2D(r.TEXTURE_2D,se,Ie,ee.width,ee.height),D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(r.TEXTURE_2D,0,Ie,ee.width,ee.height,0,pe,Ae,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,se,Ie,Xe[0].width,Xe[0].height,ee.depth);for(let G=0,Y=Xe.length;G<Y;G++)if(me=Xe[G],b.format!==tn)if(pe!==null)if(Be){if(D)if(b.layerUpdates.size>0){const he=zl(me.width,me.height,b.format,b.type);for(const ce of b.layerUpdates){const Ue=me.data.subarray(ce*he/me.data.BYTES_PER_ELEMENT,(ce+1)*he/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,ce,me.width,me.height,1,pe,Ue)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,G,Ie,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?D&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,G,Ie,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{Be&&at&&t.texStorage2D(r.TEXTURE_2D,se,Ie,Xe[0].width,Xe[0].height);for(let G=0,Y=Xe.length;G<Y;G++)me=Xe[G],b.format!==tn?pe!==null?Be?D&&t.compressedTexSubImage2D(r.TEXTURE_2D,G,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(r.TEXTURE_2D,G,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?D&&t.texSubImage2D(r.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(r.TEXTURE_2D,G,Ie,me.width,me.height,0,pe,Ae,me.data)}else if(b.isDataArrayTexture)if(Be){if(at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,se,Ie,ee.width,ee.height,ee.depth),D)if(b.layerUpdates.size>0){const G=zl(ee.width,ee.height,b.format,b.type);for(const Y of b.layerUpdates){const he=ee.data.subarray(Y*G/ee.data.BYTES_PER_ELEMENT,(Y+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Y,ee.width,ee.height,1,pe,Ae,he)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(b.isData3DTexture)Be?(at&&t.texStorage3D(r.TEXTURE_3D,se,Ie,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(b.isFramebufferTexture){if(at)if(Be)t.texStorage2D(r.TEXTURE_2D,se,Ie,ee.width,ee.height);else{let G=ee.width,Y=ee.height;for(let he=0;he<se;he++)t.texImage2D(r.TEXTURE_2D,he,Ie,G,Y,0,pe,Ae,null),G>>=1,Y>>=1}}else if(Xe.length>0){if(Be&&at){const G=Me(Xe[0]);t.texStorage2D(r.TEXTURE_2D,se,Ie,G.width,G.height)}for(let G=0,Y=Xe.length;G<Y;G++)me=Xe[G],Be?D&&t.texSubImage2D(r.TEXTURE_2D,G,0,0,pe,Ae,me):t.texImage2D(r.TEXTURE_2D,G,Ie,pe,Ae,me);b.generateMipmaps=!1}else if(Be){if(at){const G=Me(ee);t.texStorage2D(r.TEXTURE_2D,se,Ie,G.width,G.height)}D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(r.TEXTURE_2D,0,Ie,pe,Ae,ee);m(b)&&p(Z),xe.__version=$.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ne(C,b,O){if(b.image.length!==6)return;const Z=rt(C,b),K=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+O);const $=n.get(K);if(K.version!==$.__version||Z===!0){t.activeTexture(r.TEXTURE0+O);const xe=$e.getPrimaries($e.workingColorSpace),le=b.colorSpace===Qn?null:$e.getPrimaries(b.colorSpace),fe=b.colorSpace===Qn||xe===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const qe=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let Y=0;Y<6;Y++)!qe&&!ee?pe[Y]=_(b.image[Y],!0,i.maxCubemapSize):pe[Y]=ee?b.image[Y].image:b.image[Y],pe[Y]=lt(b,pe[Y]);const Ae=pe[0],Ie=s.convert(b.format,b.colorSpace),me=s.convert(b.type),Xe=y(b.internalFormat,Ie,me,b.colorSpace),Be=b.isVideoTexture!==!0,at=$.__version===void 0||Z===!0,D=K.dataReady;let se=x(b,Ae);ke(r.TEXTURE_CUBE_MAP,b);let G;if(qe){Be&&at&&t.texStorage2D(r.TEXTURE_CUBE_MAP,se,Xe,Ae.width,Ae.height);for(let Y=0;Y<6;Y++){G=pe[Y].mipmaps;for(let he=0;he<G.length;he++){const ce=G[he];b.format!==tn?Ie!==null?Be?D&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,ce.width,ce.height,Ie,ce.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Xe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,ce.width,ce.height,Ie,me,ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Xe,ce.width,ce.height,0,Ie,me,ce.data)}}}else{if(G=b.mipmaps,Be&&at){G.length>0&&se++;const Y=Me(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,se,Xe,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ee){Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pe[Y].width,pe[Y].height,Ie,me,pe[Y].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xe,pe[Y].width,pe[Y].height,0,Ie,me,pe[Y].data);for(let he=0;he<G.length;he++){const Ue=G[he].image[Y].image;Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Ue.width,Ue.height,Ie,me,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Xe,Ue.width,Ue.height,0,Ie,me,Ue.data)}}else{Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ie,me,pe[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xe,Ie,me,pe[Y]);for(let he=0;he<G.length;he++){const ce=G[he];Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Ie,me,ce.image[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Xe,Ie,me,ce.image[Y])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),$.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _e(C,b,O,Z,K,$){const xe=s.convert(O.format,O.colorSpace),le=s.convert(O.type),fe=y(O.internalFormat,xe,le,O.colorSpace),qe=n.get(b),ee=n.get(O);if(ee.__renderTarget=b,!qe.__hasExternalTextures){const pe=Math.max(1,b.width>>$),Ae=Math.max(1,b.height>>$);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?t.texImage3D(K,$,fe,pe,Ae,b.depth,0,xe,le,null):t.texImage2D(K,$,fe,pe,Ae,0,xe,le,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),We(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,K,ee.__webglTexture,0,Ge(b)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,K,ee.__webglTexture,$),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ae(C,b,O){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){const Z=b.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,$=v(b.stencilBuffer,K),xe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=Ge(b);We(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,$,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,$,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,$,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,C)}else{const Z=b.textures;for(let K=0;K<Z.length;K++){const $=Z[K],xe=s.convert($.format,$.colorSpace),le=s.convert($.type),fe=y($.internalFormat,xe,le,$.colorSpace),qe=Ge(b);O&&We(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,fe,b.width,b.height):We(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe,fe,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,fe,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const K=Z.__webglTexture,$=Ge(b);if(b.depthTexture.format===$i)We(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(b.depthTexture.format===es)We(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function je(C){const b=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=Z}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");we(b.__webglFramebuffer,C)}else if(O){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=r.createRenderbuffer(),ae(b.__webglDepthbuffer[Z],C,!1);else{const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,$)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ae(b.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,K)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(C,b,O){const Z=n.get(C);b!==void 0&&_e(Z.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&je(C)}function vt(C){const b=C.texture,O=n.get(C),Z=n.get(b);C.addEventListener("dispose",A);const K=C.textures,$=C.isWebGLCubeRenderTarget===!0,xe=K.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=b.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[le]=[];for(let fe=0;fe<b.mipmaps.length;fe++)O.__webglFramebuffer[le][fe]=r.createFramebuffer()}else O.__webglFramebuffer[le]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)O.__webglFramebuffer[le]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(xe)for(let le=0,fe=K.length;le<fe;le++){const qe=n.get(K[le]);qe.__webglTexture===void 0&&(qe.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&We(C)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){const fe=K[le];O.__webglColorRenderbuffer[le]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[le]);const qe=s.convert(fe.format,fe.colorSpace),ee=s.convert(fe.type),pe=y(fe.internalFormat,qe,ee,fe.colorSpace,C.isXRRenderTarget===!0),Ae=Ge(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,pe,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,O.__webglColorRenderbuffer[le])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),ke(r.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)_e(O.__webglFramebuffer[le][fe],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,fe);else _e(O.__webglFramebuffer[le],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let le=0,fe=K.length;le<fe;le++){const qe=K[le],ee=n.get(qe);t.bindTexture(r.TEXTURE_2D,ee.__webglTexture),ke(r.TEXTURE_2D,qe),_e(O.__webglFramebuffer,C,qe,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,0),m(qe)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let le=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),ke(le,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)_e(O.__webglFramebuffer[fe],C,b,r.COLOR_ATTACHMENT0,le,fe);else _e(O.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,le,0);m(b)&&p(le),t.unbindTexture()}C.depthBuffer&&je(C)}function ut(C){const b=C.textures;for(let O=0,Z=b.length;O<Z;O++){const K=b[O];if(m(K)){const $=M(C),xe=n.get(K).__webglTexture;t.bindTexture($,xe),p($),t.unbindTexture()}}}const Ve=[],P=[];function jt(C){if(C.samples>0){if(We(C)===!1){const b=C.textures,O=C.width,Z=C.height;let K=r.COLOR_BUFFER_BIT;const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(C),le=b.length>1;if(le)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),le){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const qe=n.get(b[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qe,0)}r.blitFramebuffer(0,0,O,Z,0,0,O,Z,K,r.NEAREST),l===!0&&(Ve.length=0,P.length=0,Ve.push(r.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ve.push($),P.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),le)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const qe=n.get(b[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,qe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ge(C){return Math.min(i.maxSamples,C.samples)}function We(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function lt(C,b){const O=C.colorSpace,Z=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Gt&&O!==Qn&&($e.getTransfer(O)===st?(Z!==tn||K!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=Ce,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=We}function C0(r,e){function t(n,i=Qn){let s;const o=$e.getTransfer(i);if(n===On)return r.UNSIGNED_BYTE;if(n===Ma)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return r.BYTE;if(n===Dc)return r.SHORT;if(n===Rs)return r.UNSIGNED_SHORT;if(n===ya)return r.INT;if(n===xi)return r.UNSIGNED_INT;if(n===dn)return r.FLOAT;if(n===Ps)return r.HALF_FLOAT;if(n===Nc)return r.ALPHA;if(n===Bc)return r.RGB;if(n===tn)return r.RGBA;if(n===Fc)return r.LUMINANCE;if(n===Oc)return r.LUMINANCE_ALPHA;if(n===$i)return r.DEPTH_COMPONENT;if(n===es)return r.DEPTH_STENCIL;if(n===ba)return r.RED;if(n===Ea)return r.RED_INTEGER;if(n===kc)return r.RG;if(n===Ta)return r.RG_INTEGER;if(n===wa)return r.RGBA_INTEGER;if(n===ur||n===fr||n===pr||n===mr)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ur)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ur)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Bo||n===Fo||n===Oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===No)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===zo||n===Ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ko||n===zo)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Wo||n===Xo||n===$o||n===qo||n===Zo||n===Yo||n===jo||n===Ko||n===Jo||n===Qo||n===ea||n===ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ea)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===na||n===ia)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===gr)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===sa||n===ra||n===oa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`;class P0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Et,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:I0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D0 extends Mi{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new P0,m=t.getContextAttributes();let p=null,M=null;const y=[],v=[],x=new ve;let T=null;const A=new zt;A.viewport=new Ke;const I=new zt;I.viewport=new Ke;const E=[A,I],S=new ku;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=y[q];return ne===void 0&&(ne=new to,y[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=y[q];return ne===void 0&&(ne=new to,y[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=y[q];return ne===void 0&&(ne=new to,y[q]=ne),ne.getHandSpace()};function B(q){const ne=v.indexOf(q.inputSource);if(ne===-1)return;const _e=y[ne];_e!==void 0&&(_e.update(q.inputSource,q.frame,c||o),_e.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let q=0;q<y.length;q++){const ne=v[q];ne!==null&&(v[q]=null,y[q].disconnect(ne))}L=null,z=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,M=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ae=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=m.stencil?es:$i,ae=m.stencil?Qi:xi);const je={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(je),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new yi(u.textureWidth,u.textureHeight,{format:tn,type:On,depthTexture:new ih(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yi(f.framebufferWidth,f.framebufferHeight,{format:tn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(q){for(let ne=0;ne<q.removed.length;ne++){const _e=q.removed[ne],ae=v.indexOf(_e);ae>=0&&(v[ae]=null,y[ae].disconnect(_e))}for(let ne=0;ne<q.added.length;ne++){const _e=q.added[ne];let ae=v.indexOf(_e);if(ae===-1){for(let je=0;je<y.length;je++)if(je>=v.length){v.push(_e),ae=je;break}else if(v[je]===null){v[je]=_e,ae=je;break}if(ae===-1)break}const we=y[ae];we&&we.connect(_e)}}const X=new R,te=new R;function W(q,ne,_e){X.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(_e.matrixWorld);const ae=X.distanceTo(te),we=ne.projectionMatrix.elements,je=_e.projectionMatrix.elements,Ce=we[14]/(we[10]-1),vt=we[14]/(we[10]+1),ut=(we[9]+1)/we[5],Ve=(we[9]-1)/we[5],P=(we[8]-1)/we[0],jt=(je[8]+1)/je[0],Ge=Ce*P,We=Ce*jt,be=ae/(-P+jt),lt=be*-P;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),we[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Me=Ce+be,C=vt+be,b=Ge-lt,O=We+(ae-lt),Z=ut*vt/C*Me,K=Ve*vt/C*Me;q.projectionMatrix.makePerspective(b,O,Z,K,Me,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ne=q.near,_e=q.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),S.near=I.near=A.near=ne,S.far=I.far=A.far=_e,(L!==S.near||z!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,z=S.far),A.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,S.layers.mask=A.layers.mask|I.layers.mask;const ae=q.parent,we=S.cameras;oe(S,ae);for(let je=0;je<we.length;je++)oe(we[je],ae);we.length===2?W(S,A,I):S.projectionMatrix.copy(A.projectionMatrix),ue(q,S,ae)};function ue(q,ne,_e){_e===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(_e.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ts*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Se=null;function ke(q,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;_e.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let Ce=0;Ce<_e.length;Ce++){const vt=_e[Ce];let ut=null;if(f!==null)ut=f.getViewport(vt);else{const P=d.getViewSubImage(u,vt);ut=P.viewport,Ce===0&&(e.setRenderTargetTextures(M,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(M))}let Ve=E[Ce];Ve===void 0&&(Ve=new zt,Ve.layers.enable(Ce),Ve.viewport=new Ke,E[Ce]=Ve),Ve.matrix.fromArray(vt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(vt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ut.x,ut.y,ut.width,ut.height),Ce===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(Ve)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const Ce=d.getDepthInformation(_e[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,i.renderState)}}for(let _e=0;_e<y.length;_e++){const ae=v[_e],we=y[_e];ae!==null&&we!==void 0&&we.update(ae,ne,c||o)}Se&&Se(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const rt=new ch;rt.setAnimationLoop(ke),this.setAnimationLoop=function(q){Se=q},this.dispose=function(){}}}const di=new yn,U0=new De;function N0(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,di.copy(v),di.x*=-1,di.y*=-1,di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B0(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const x=y.program;n.updateUBOMapping(M,x);const T=e.render.frame;s[M.id]!==T&&(u(M),s[M.id]=T)}function h(M){const y=d();M.__bindingPointIndex=y;const v=r.createBuffer(),x=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,x,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=i[M.id],v=M.uniforms,x=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,S=I.length;E<S;E++){const L=I[E];if(f(L,T,E,x)===!0){const z=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let j=0;j<B.length;j++){const X=B[j],te=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,z+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=te.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,y,v,x){const T=M.value,A=y+"_"+v;if(x[A]===void 0)return typeof T=="number"||typeof T=="boolean"?x[A]=T:x[A]=T.clone(),!0;{const I=x[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return x[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){const y=M.uniforms;let v=0;const x=16;for(let A=0,I=y.length;A<I;A++){const E=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,L=E.length;S<L;S++){const z=E[S],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,j=B.length;V<j;V++){const X=B[V],te=_(X),W=v%x,oe=W%te.boundary,ue=W+oe;v+=oe,ue!==0&&x-ue<te.storage&&(v+=x-ue),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=te.storage}}}const T=v%x;return T>0&&(v+=x-T),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class F0{constructor(e={}){const{canvas:t=Nd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=ii,this.toneMappingExposure=1;const v=this;let x=!1,T=0,A=0,I=null,E=-1,S=null;const L=new Ke,z=new Ke;let B=null;const V=new ye(0);let j=0,X=t.width,te=t.height,W=1,oe=null,ue=null;const Se=new Ke(0,0,X,te),ke=new Ke(0,0,X,te);let rt=!1;const q=new Da;let ne=!1,_e=!1;this.transmissionResolutionScale=1;const ae=new De,we=new De,je=new R,Ce=new Ke,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Ve(){return I===null?W:1}let P=n;function jt(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){const U="webgl2";if(P=jt(U,w),P===null)throw jt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,We,be,lt,Me,C,b,O,Z,K,$,xe,le,fe,qe,ee,pe,Ae,Ie,me,Xe,Be,at,D;function se(){Ge=new qm(P),Ge.init(),Be=new C0(P,Ge),We=new zm(P,Ge,e,Be),be=new A0(P,Ge),We.reverseDepthBuffer&&u&&be.buffers.depth.setReversed(!0),lt=new jm(P),Me=new p0,C=new R0(P,Ge,be,Me,We,Be,lt),b=new Vm(v),O=new $m(v),Z=new tf(P),at=new Om(P,Z),K=new Zm(P,Z,lt,at),$=new Jm(P,K,Z,lt),Ie=new Km(P,We,C),ee=new Hm(Me),xe=new f0(v,b,O,Ge,We,at,ee),le=new N0(v,Me),fe=new g0,qe=new S0(Ge),Ae=new Fm(v,b,O,be,$,f,l),pe=new T0(v,$,We),D=new B0(P,lt,We,be),me=new km(P,Ge,lt),Xe=new Ym(P,Ge,lt),lt.programs=xe.programs,v.capabilities=We,v.extensions=Ge,v.properties=Me,v.renderLists=fe,v.shadowMap=pe,v.state=be,v.info=lt}se();const G=new D0(v,P);this.xr=G,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(X,te,!1))},this.getSize=function(w){return w.set(X,te)},this.setSize=function(w,U,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,te=U,t.width=Math.floor(w*W),t.height=Math.floor(U*W),k===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(X*W,te*W).floor()},this.setDrawingBufferSize=function(w,U,k){X=w,te=U,W=k,t.width=Math.floor(w*k),t.height=Math.floor(U*k),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,U,k,H){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,U,k,H),be.viewport(L.copy(Se).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ke)},this.setScissor=function(w,U,k,H){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,U,k,H),be.scissor(z.copy(ke).multiplyScalar(W).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){be.setScissorTest(rt=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,k=!0){let H=0;if(w){let N=!1;if(I!==null){const J=I.texture.format;N=J===wa||J===Ta||J===Ea}if(N){const J=I.texture.type,re=J===On||J===xi||J===Rs||J===Qi||J===Ma||J===Sa,de=Ae.getClearColor(),ge=Ae.getClearAlpha(),Le=de.r,Pe=de.g,Ee=de.b;re?(g[0]=Le,g[1]=Pe,g[2]=Ee,g[3]=ge,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Le,_[1]=Pe,_[2]=Ee,_[3]=ge,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}U&&(H|=P.DEPTH_BUFFER_BIT),k&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ae.dispose(),fe.dispose(),qe.dispose(),Me.dispose(),b.dispose(),O.dispose(),$.dispose(),at.dispose(),D.dispose(),xe.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ga),G.removeEventListener("sessionend",Wa),si.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const w=lt.autoReset,U=pe.enabled,k=pe.autoUpdate,H=pe.needsUpdate,N=pe.type;se(),lt.autoReset=w,pe.enabled=U,pe.autoUpdate=k,pe.needsUpdate=H,pe.type=N}function ce(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ue(w){const U=w.target;U.removeEventListener("dispose",Ue),pt(U)}function pt(w){Pt(w),Me.remove(w)}function Pt(w){const U=Me.get(w).programs;U!==void 0&&(U.forEach(function(k){xe.releaseProgram(k)}),w.isShaderMaterial&&xe.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,k,H,N,J){U===null&&(U=vt);const re=N.isMesh&&N.matrixWorld.determinant()<0,de=yh(w,U,k,H,N);be.setMaterial(H,re);let ge=k.index,Le=1;if(H.wireframe===!0){if(ge=K.getWireframeAttribute(k),ge===void 0)return;Le=2}const Pe=k.drawRange,Ee=k.attributes.position;let Ze=Pe.start*Le,Je=(Pe.start+Pe.count)*Le;J!==null&&(Ze=Math.max(Ze,J.start*Le),Je=Math.min(Je,(J.start+J.count)*Le)),ge!==null?(Ze=Math.max(Ze,0),Je=Math.min(Je,ge.count)):Ee!=null&&(Ze=Math.max(Ze,0),Je=Math.min(Je,Ee.count));const Mt=Je-Ze;if(Mt<0||Mt===1/0)return;at.setup(N,H,de,k,ge);let mt,Ye=me;if(ge!==null&&(mt=Z.get(ge),Ye=Xe,Ye.setIndex(mt)),N.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Ve()),Ye.setMode(P.LINES)):Ye.setMode(P.TRIANGLES);else if(N.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),be.setLineWidth(Te*Ve()),N.isLineSegments?Ye.setMode(P.LINES):N.isLineLoop?Ye.setMode(P.LINE_LOOP):Ye.setMode(P.LINE_STRIP)}else N.isPoints?Ye.setMode(P.POINTS):N.isSprite&&Ye.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ye.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Te=N._multiDrawStarts,Ct=N._multiDrawCounts,Qe=N._multiDrawCount,sn=ge?Z.get(ge).bytesPerElement:1,Si=Me.get(H).currentProgram.getUniforms();for(let $t=0;$t<Qe;$t++)Si.setValue(P,"_gl_DrawID",$t),Ye.render(Te[$t]/sn,Ct[$t])}else if(N.isInstancedMesh)Ye.renderInstances(Ze,Mt,N.count);else if(k.isInstancedBufferGeometry){const Te=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ct=Math.min(k.instanceCount,Te);Ye.renderInstances(Ze,Mt,Ct)}else Ye.render(Ze,Mt)};function tt(w,U,k){w.transparent===!0&&w.side===Xt&&w.forceSinglePass===!1?(w.side=Nt,w.needsUpdate=!0,Bs(w,U,k),w.side=Fn,w.needsUpdate=!0,Bs(w,U,k),w.side=Xt):Bs(w,U,k)}this.compile=function(w,U,k=null){k===null&&(k=w),p=qe.get(k),p.init(U),y.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==k&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const J=N.material;if(J)if(Array.isArray(J))for(let re=0;re<J.length;re++){const de=J[re];tt(de,k,N),H.add(de)}else tt(J,k,N),H.add(J)}),p=y.pop(),H},this.compileAsync=function(w,U,k=null){const H=this.compile(w,U,k);return new Promise(N=>{function J(){if(H.forEach(function(re){Me.get(re).currentProgram.isReady()&&H.delete(re)}),H.size===0){N(w);return}setTimeout(J,10)}Ge.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let nn=null;function Tn(w){nn&&nn(w)}function Ga(){si.stop()}function Wa(){si.start()}const si=new ch;si.setAnimationLoop(Tn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(w){nn=w,G.setAnimationLoop(w),w===null?si.stop():si.start()},G.addEventListener("sessionstart",Ga),G.addEventListener("sessionend",Wa),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,I),p=qe.get(w,y.length),p.init(U),y.push(p),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(we),_e=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,_e),m=fe.get(w,M.length),m.init(),M.push(m),G.enabled===!0&&G.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&Dr(J,U,-1/0,v.sortObjects)}Dr(w,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,ue),ut=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,ut&&Ae.addToRenderList(m,w),this.info.render.frame++,ne===!0&&ee.beginShadows();const k=p.state.shadowsArray;pe.render(k,w,U),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const J=U.cameras;if(N.length>0)for(let re=0,de=J.length;re<de;re++){const ge=J[re];$a(H,N,w,ge)}ut&&Ae.render(w);for(let re=0,de=J.length;re<de;re++){const ge=J[re];Xa(m,w,ge,ge.viewport)}}else N.length>0&&$a(H,N,w,U),ut&&Ae.render(w),Xa(m,w,U);I!==null&&A===0&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,U),at.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ne===!0&&ee.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Dr(w,U,k,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){H&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);const re=$.update(w),de=w.material;de.visible&&m.push(w,re,de,k,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const re=$.update(w),de=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Ce.copy(re.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(de)){const ge=re.groups;for(let Le=0,Pe=ge.length;Le<Pe;Le++){const Ee=ge[Le],Ze=de[Ee.materialIndex];Ze&&Ze.visible&&m.push(w,re,Ze,k,Ce.z,Ee)}}else de.visible&&m.push(w,re,de,k,Ce.z,null)}}const J=w.children;for(let re=0,de=J.length;re<de;re++)Dr(J[re],U,k,H)}function Xa(w,U,k,H){const N=w.opaque,J=w.transmissive,re=w.transparent;p.setupLightsView(k),ne===!0&&ee.setGlobalState(v.clippingPlanes,k),H&&be.viewport(L.copy(H)),N.length>0&&Ns(N,U,k),J.length>0&&Ns(J,U,k),re.length>0&&Ns(re,U,k),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function $a(w,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new yi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Ps:On,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const J=p.state.transmissionRenderTarget[H.id],re=H.viewport||L;J.setSize(re.z*v.transmissionResolutionScale,re.w*v.transmissionResolutionScale);const de=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(V),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),ut&&Ae.render(k);const ge=v.toneMapping;v.toneMapping=ii;const Le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&ee.setGlobalState(v.clippingPlanes,H),Ns(w,k,H),C.updateMultisampleRenderTarget(J),C.updateRenderTargetMipmap(J),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ee=0,Ze=U.length;Ee<Ze;Ee++){const Je=U[Ee],Mt=Je.object,mt=Je.geometry,Ye=Je.material,Te=Je.group;if(Ye.side===Xt&&Mt.layers.test(H.layers)){const Ct=Ye.side;Ye.side=Nt,Ye.needsUpdate=!0,qa(Mt,k,H,mt,Ye,Te),Ye.side=Ct,Ye.needsUpdate=!0,Pe=!0}}Pe===!0&&(C.updateMultisampleRenderTarget(J),C.updateRenderTargetMipmap(J))}v.setRenderTarget(de),v.setClearColor(V,j),Le!==void 0&&(H.viewport=Le),v.toneMapping=ge}function Ns(w,U,k){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,J=w.length;N<J;N++){const re=w[N],de=re.object,ge=re.geometry,Le=H===null?re.material:H,Pe=re.group;de.layers.test(k.layers)&&qa(de,U,k,ge,Le,Pe)}}function qa(w,U,k,H,N,J){w.onBeforeRender(v,U,k,H,N,J),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,U,k,H,w,J),N.transparent===!0&&N.side===Xt&&N.forceSinglePass===!1?(N.side=Nt,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,w,J),N.side=Fn,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,w,J),N.side=Xt):v.renderBufferDirect(k,U,H,N,w,J),w.onAfterRender(v,U,k,H,N,J)}function Bs(w,U,k){U.isScene!==!0&&(U=vt);const H=Me.get(w),N=p.state.lights,J=p.state.shadowsArray,re=N.state.version,de=xe.getParameters(w,N.state,J,U,k),ge=xe.getProgramCacheKey(de);let Le=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?O:b).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Ue),Le=new Map,H.programs=Le);let Pe=Le.get(ge);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===re)return Ya(w,de),Pe}else de.uniforms=xe.getUniforms(w),w.onBeforeCompile(de,v),Pe=xe.acquireProgram(de,ge),Le.set(ge,Pe),H.uniforms=de.uniforms;const Ee=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),Ya(w,de),H.needsLights=Sh(w),H.lightsStateVersion=re,H.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function Za(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ya(w,U){const k=Me.get(w);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function yh(w,U,k,H,N){U.isScene!==!0&&(U=vt),C.resetTextureUnits();const J=U.fog,re=H.isMeshStandardMaterial?U.environment:null,de=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gt,ge=(H.isMeshStandardMaterial?O:b).get(H.envMap||re),Le=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Pe=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!k.morphAttributes.position,Ze=!!k.morphAttributes.normal,Je=!!k.morphAttributes.color;let Mt=ii;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Mt=v.toneMapping);const mt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ye=mt!==void 0?mt.length:0,Te=Me.get(H),Ct=p.state.lights;if(ne===!0&&(_e===!0||w!==S)){const Bt=w===S&&H.id===E;ee.setState(H,w,Bt)}let Qe=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Ct.state.version||Te.outputColorSpace!==de||N.isBatchedMesh&&Te.batching===!1||!N.isBatchedMesh&&Te.batching===!0||N.isBatchedMesh&&Te.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Te.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Te.instancing===!1||!N.isInstancedMesh&&Te.instancing===!0||N.isSkinnedMesh&&Te.skinning===!1||!N.isSkinnedMesh&&Te.skinning===!0||N.isInstancedMesh&&Te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Te.instancingMorph===!1&&N.morphTexture!==null||Te.envMap!==ge||H.fog===!0&&Te.fog!==J||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==Le||Te.vertexTangents!==Pe||Te.morphTargets!==Ee||Te.morphNormals!==Ze||Te.morphColors!==Je||Te.toneMapping!==Mt||Te.morphTargetsCount!==Ye)&&(Qe=!0):(Qe=!0,Te.__version=H.version);let sn=Te.currentProgram;Qe===!0&&(sn=Bs(H,U,N));let Si=!1,$t=!1,ds=!1;const ct=sn.getUniforms(),Kt=Te.uniforms;if(be.useProgram(sn.program)&&(Si=!0,$t=!0,ds=!0),H.id!==E&&(E=H.id,$t=!0),Si||S!==w){be.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Fd(ae),Od(ae),ct.setValue(P,"projectionMatrix",ae)):ct.setValue(P,"projectionMatrix",w.projectionMatrix),ct.setValue(P,"viewMatrix",w.matrixWorldInverse);const Wt=ct.map.cameraPosition;Wt!==void 0&&Wt.setValue(P,je.setFromMatrixPosition(w.matrixWorld)),We.logarithmicDepthBuffer&&ct.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,$t=!0,ds=!0)}if(N.isSkinnedMesh){ct.setOptional(P,N,"bindMatrix"),ct.setOptional(P,N,"bindMatrixInverse");const Bt=N.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ct.setValue(P,"boneTexture",Bt.boneTexture,C))}N.isBatchedMesh&&(ct.setOptional(P,N,"batchingTexture"),ct.setValue(P,"batchingTexture",N._matricesTexture,C),ct.setOptional(P,N,"batchingIdTexture"),ct.setValue(P,"batchingIdTexture",N._indirectTexture,C),ct.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&ct.setValue(P,"batchingColorTexture",N._colorsTexture,C));const Jt=k.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Ie.update(N,k,sn),($t||Te.receiveShadow!==N.receiveShadow)&&(Te.receiveShadow=N.receiveShadow,ct.setValue(P,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Kt.envMap.value=ge,Kt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),$t&&(ct.setValue(P,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&Mh(Kt,ds),J&&H.fog===!0&&le.refreshFogUniforms(Kt,J),le.refreshMaterialUniforms(Kt,H,W,te,p.state.transmissionRenderTarget[w.id]),_r.upload(P,Za(Te),Kt,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(P,Za(Te),Kt,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(P,"center",N.center),ct.setValue(P,"modelViewMatrix",N.modelViewMatrix),ct.setValue(P,"normalMatrix",N.normalMatrix),ct.setValue(P,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Bt=H.uniformsGroups;for(let Wt=0,Ur=Bt.length;Wt<Ur;Wt++){const ri=Bt[Wt];D.update(ri,sn),D.bind(ri,sn)}}return sn}function Mh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Sh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,U,k){Me.get(w.texture).__webglTexture=U,Me.get(w.depthTexture).__webglTexture=k;const H=Me.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const k=Me.get(w);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const bh=P.createFramebuffer();this.setRenderTarget=function(w,U=0,k=0){I=w,T=U,A=k;let H=!0,N=null,J=!1,re=!1;if(w){const ge=Me.get(w);if(ge.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(ge.__hasExternalTextures)C.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ee=w.depthTexture;if(ge.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(re=!0);const Pe=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?N=Pe[U][k]:N=Pe[U],J=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?N=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[k]:N=Pe,L.copy(w.viewport),z.copy(w.scissor),B=w.scissorTest}else L.copy(Se).multiplyScalar(W).floor(),z.copy(ke).multiplyScalar(W).floor(),B=rt;if(k!==0&&(N=bh),be.bindFramebuffer(P.FRAMEBUFFER,N)&&H&&be.drawBuffers(w,N),be.viewport(L),be.scissor(z),be.setScissorTest(B),J){const ge=Me.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,k)}else if(re){const ge=Me.get(w.texture),Le=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,k,Le)}else if(w!==null&&k!==0){const ge=Me.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(w,U,k,H,N,J,re){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&re!==void 0&&(de=de[re]),de){be.bindFramebuffer(P.FRAMEBUFFER,de);try{const ge=w.texture,Le=ge.format,Pe=ge.type;if(!We.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&k>=0&&k<=w.height-N&&P.readPixels(U,k,H,N,Be.convert(Le),Be.convert(Pe),J)}finally{const ge=I!==null?Me.get(I).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(w,U,k,H,N,J,re){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&re!==void 0&&(de=de[re]),de){const ge=w.texture,Le=ge.format,Pe=ge.type;if(!We.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&k>=0&&k<=w.height-N){be.bindFramebuffer(P.FRAMEBUFFER,de);const Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,J.byteLength,P.STREAM_READ),P.readPixels(U,k,H,N,Be.convert(Le),Be.convert(Pe),0);const Ze=I!==null?Me.get(I).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,Ze);const Je=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bd(P,Je,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,J),P.deleteBuffer(Ee),P.deleteSync(Je),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,k=0){w.isTexture!==!0&&(fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-k),N=Math.floor(w.image.width*H),J=Math.floor(w.image.height*H),re=U!==null?U.x:0,de=U!==null?U.y:0;C.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,re,de,N,J),be.unbindTexture()};const Eh=P.createFramebuffer(),Th=P.createFramebuffer();this.copyTextureToTexture=function(w,U,k=null,H=null,N=0,J=null){w.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],J=arguments[3]||0,k=null),J===null&&(N!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=N,N=0):J=0);let re,de,ge,Le,Pe,Ee,Ze,Je,Mt;const mt=w.isCompressedTexture?w.mipmaps[J]:w.image;if(k!==null)re=k.max.x-k.min.x,de=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Le=k.min.x,Pe=k.min.y,Ee=k.isBox3?k.min.z:0;else{const Jt=Math.pow(2,-N);re=Math.floor(mt.width*Jt),de=Math.floor(mt.height*Jt),w.isDataArrayTexture?ge=mt.depth:w.isData3DTexture?ge=Math.floor(mt.depth*Jt):ge=1,Le=0,Pe=0,Ee=0}H!==null?(Ze=H.x,Je=H.y,Mt=H.z):(Ze=0,Je=0,Mt=0);const Ye=Be.convert(U.format),Te=Be.convert(U.type);let Ct;U.isData3DTexture?(C.setTexture3D(U,0),Ct=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Ct=P.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Ct=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const Qe=P.getParameter(P.UNPACK_ROW_LENGTH),sn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Si=P.getParameter(P.UNPACK_SKIP_PIXELS),$t=P.getParameter(P.UNPACK_SKIP_ROWS),ds=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Le),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee);const ct=w.isDataArrayTexture||w.isData3DTexture,Kt=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const Jt=Me.get(w),Bt=Me.get(U),Wt=Me.get(Jt.__renderTarget),Ur=Me.get(Bt.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Wt.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ur.__webglFramebuffer);for(let ri=0;ri<ge;ri++)ct&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,N,Ee+ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,J,Mt+ri)),P.blitFramebuffer(Le,Pe,re,de,Ze,Je,re,de,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||Me.has(w)){const Jt=Me.get(w),Bt=Me.get(U);be.bindFramebuffer(P.READ_FRAMEBUFFER,Eh),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Th);for(let Wt=0;Wt<ge;Wt++)ct?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,N,Ee+Wt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,N),Kt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,J,Mt+Wt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,J),N!==0?P.blitFramebuffer(Le,Pe,re,de,Ze,Je,re,de,P.COLOR_BUFFER_BIT,P.NEAREST):Kt?P.copyTexSubImage3D(Ct,J,Ze,Je,Mt+Wt,Le,Pe,re,de):P.copyTexSubImage2D(Ct,J,Ze,Je,Le,Pe,re,de);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Kt?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ct,J,Ze,Je,Mt,re,de,ge,Ye,Te,mt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ct,J,Ze,Je,Mt,re,de,ge,Ye,mt.data):P.texSubImage3D(Ct,J,Ze,Je,Mt,re,de,ge,Ye,Te,mt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,J,Ze,Je,re,de,Ye,Te,mt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,J,Ze,Je,mt.width,mt.height,Ye,mt.data):P.texSubImage2D(P.TEXTURE_2D,J,Ze,Je,re,de,Ye,Te,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,sn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Si),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ds),J===0&&U.generateMipmaps&&P.generateMipmap(Ct),be.unbindTexture()},this.copyTextureToTexture3D=function(w,U,k=null,H=null,N=0){return w.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,k,H,N)},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,be.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}function hc(r,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===aa||e===Hc){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===aa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class O0 extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new G0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new i_(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=As.extractUrlBase(e);o=As.resolveURL(c,this.path)}else o=As.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ah(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ph){try{o[He.KHR_BINARY_GLTF]=new s_(e)}catch(d){i&&i(d);return}s=JSON.parse(o[He.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new __(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case He.KHR_MATERIALS_UNLIT:o[d]=new H0;break;case He.KHR_DRACO_MESH_COMPRESSION:o[d]=new r_(s,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:o[d]=new o_;break;case He.KHR_MESH_QUANTIZATION:o[d]=new a_;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function k0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class z0{constructor(e){this.parser=e,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ua(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ws(h),c.distance=d;break;case"spot":c=new Nu(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Dn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class H0{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return Re}extendParams(e,t,n){const i=[];e.color=new ye(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}}class V0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class G0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(s)}}class W0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class X0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class $0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class q0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Z0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(a[0],a[1],a[2],Gt),Promise.all(s)}}class Y0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class j0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(s)}}class K0{constructor(e){this.parser=e,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class J0{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Q0{constructor(e){this.parser=e,this.name=He.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class e_{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class t_{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class n_{constructor(e){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class i_{constructor(e){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==en.TRIANGLES&&c.mode!==en.TRIANGLE_STRIP&&c.mode!==en.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const _=new De,m=new R,p=new fn,M=new R(1,1,1),y=new pu(g.geometry,g.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,_.compose(m,p,M));for(const v in l)if(v==="_COLOR_0"){const x=l[v];y.instanceColor=new ca(x.array,x.itemSize,x.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ht.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ph="glTF",ys=12,dc={JSON:1313821514,BIN:5130562};class s_{constructor(e){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ph)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ys,s=new DataView(e,ys);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===dc.JSON){const c=new Uint8Array(e,ys+o,a);this.content=n.decode(c)}else if(l===dc.BIN){const c=ys+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class r_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=ga[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=ga[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],f=Zi[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}d(f)},a,c,Gt,u)})})}}class o_{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class a_{constructor(){this.name=He.KHR_MESH_QUANTIZATION}}class mh extends Us{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,_=g-c,m=-2*f+3*u,p=f-u,M=1-m,y=p-u+d;for(let v=0;v!==a;v++){const x=o[_+v+a],T=o[_+v+l]*h,A=o[g+v+a],I=o[g+v]*h;s[v]=M*x+y*T+m*A+p*I}return s}}const l_=new fn;class c_ extends mh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return l_.fromArray(s).normalize().toArray(s),s}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Zi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uc={9728:Vt,9729:Yt,9984:Lc,9985:dr,9986:Ss,9987:Un},fc={33071:ei,33648:vr,10497:Ji},mo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ga={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h_={CUBICSPLINE:void 0,LINEAR:Is,STEP:Cs},go={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),r.DefaultMaterial}function ui(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function f_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p_(r){let e;const t=r.extensions&&r.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_o(t.attributes):e=r.indices+":"+_o(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+_o(r.targets[n]);return e}function _o(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _a(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const g_=new De;class __{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new k0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new lh(this.options.manager):this.textureLoader=new Ou(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ah(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ui(s,a,i),Dn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(As.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=mo[i.type],a=Zi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Rt(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=mo[i.type],c=Zi[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==d){const p=Math.floor(u/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(M);y||(_=new c(a,p*f,i.count*f/h),y=new cu(_,f/h),t.cache.add(M,y)),m=new La(y,l,u%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,u,i.count*l),m=new Rt(_,l,g);if(i.sparse!==void 0){const p=mo.SCALAR,M=Zi[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,x=new M(o[1],y,i.sparse.count*p),T=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,I=x.length;A<I;A++){const E=x[A];if(m.setX(E,T[A*l]),l>=2&&m.setY(E,T[A*l+1]),l>=3&&m.setZ(E,T[A*l+2]),l>=4&&m.setW(E,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=uc[u.magFilter]||Yt,h.minFilter=uc[u.minFilter]||Un,h.wrapS=fc[u.wrapS]||Ji,h.wrapT=fc[u.wrapT]||Ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Et(_);m.needsUpdate=!0,u(m)}),t.load(As.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Dn(d,o),d.userData.mimeType=o.mimeType||m_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[He.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Na,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new th,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ot}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[He.KHR_MATERIALS_UNLIT]){const d=i[He.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Gt),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,bt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Xt);const h=s.alphaMode||go.OPAQUE;if(h===go.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===go.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Re&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ve(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Re&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Re){const d=s.emissiveFactor;a.emissive=new ye().setRGB(d[0],d[1],d[2],Gt)}return s.emissiveTexture!==void 0&&o!==Re&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,bt)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),Dn(d,s),t.associations.set(d,{materials:e}),s.extensions&&ui(i,d,s),d})}createUniqueName(e){const t=et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pc(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=p_(c),d=i[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[He.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=pc(new Lt,c,t),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?d_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const M=c[f];if(m.mode===en.TRIANGLES||m.mode===en.TRIANGLE_STRIP||m.mode===en.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new du(_,M):new Q(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===en.TRIANGLE_STRIP?p.geometry=hc(p.geometry,Hc):m.mode===en.TRIANGLE_FAN&&(p.geometry=hc(p.geometry,aa));else if(m.mode===en.LINES)p=new _u(_,M);else if(m.mode===en.LINE_STRIP)p=new Ua(_,M);else if(m.mode===en.LINE_LOOP)p=new vu(_,M);else if(m.mode===en.POINTS)p=new nh(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&f_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Dn(p,s),m.extensions&&ui(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&ui(i,d[0],s),d[0];const u=new Oe;s.extensions&&ui(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Ud.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Oa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const u=new De;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pa(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let M=0,y=u.length;M<y;M++){const v=u[M],x=f[M],T=g[M],A=_[M],I=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const E=n._createAnimationTracks(v,x,T,A,I);if(E)for(let S=0;S<E.length;S++)p.push(E[S])}return new da(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,g_)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Qc:c.length>1?h=new Oe:c.length===1?h=c[0]:h=new ht,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Dn(h,s),s.extensions&&ui(n,h,s),s.matrix!==void 0){const d=new De;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Oe;n.name&&(s.name=i.createUniqueName(n.name)),Dn(s,n),n.extensions&&ui(t,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof xn||u instanceof Et)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,l=[];Xn[s.path]===Xn.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Xn[s.path]){case Xn.weights:c=is;break;case Xn.rotation:c=ss;break;case Xn.position:case Xn.scale:c=rs;break;default:switch(n.itemSize){case 1:c=is;break;case 2:case 3:default:c=rs;break}break}const h=i.interpolation!==void 0?h_[i.interpolation]:Is,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+Xn[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_a(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ss?c_:mh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function v_(r,e,t){const n=e.attributes,i=new Mn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=_a(Zi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new R,l=new R;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=_a(Zi[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Sn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function pc(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=ga[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return $e.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Dn(r,e),v_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?u_(r,e.targets,t):r})}function x_(r){const e=new Map,t=new Map,n=r.clone();return gh(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function gh(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)gh(r.children[n],e.children[n],t)}class y_ extends Jc{constructor(){super();const e=new kt;e.deleteAttribute("uv");const t=new ot({side:Nt}),n=new ot,i=new ws(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Q(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Q(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Q(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Q(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Q(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Q(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Q(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Q(e,Oi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new Q(e,Oi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Q(e,Oi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Q(e,Oi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Q(e,Oi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Q(e,Oi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Oi(r){const e=new Re;return e.color.setScalar(r),e}const vo=[293.66,329.63,392,440,523.25,587.33,659.25,783.99,880,1046.5],mc=[[293.66,392,440,587.33,523.25,440,392,329.63],[220,261.63,293.66,329.63,293.66,220,196,220],[392,523.25,587.33,783.99,659.25,587.33,523.25,440],[146.83,174.61,220,196,164.81,146.83,130.81,146.83]];class M_{constructor(){F(this,"ctx",null);F(this,"bgmTimer",null);F(this,"bgmStep",0);F(this,"realmIdx",0);F(this,"enabled",!0)}ensureCtx(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}unlockAndStartBgm(e){this.realmIdx=e,this.ensureCtx(),this.startBgmLoop()}setRealm(e){this.realmIdx=e}toggle(){return this.enabled=!this.enabled,!this.enabled&&this.bgmTimer!==null?(window.clearInterval(this.bgmTimer),this.bgmTimer=null):this.enabled&&(this.ensureCtx(),this.startBgmLoop()),this.enabled}startBgmLoop(){this.bgmTimer===null&&(this.bgmTimer=window.setInterval(()=>{if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;const e=mc[this.realmIdx%mc.length],t=e[this.bgmStep%e.length];this.bgmStep++;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type=this.realmIdx===1?"sawtooth":"triangle",i.frequency.setValueAtTime(t,n),s.gain.setValueAtTime(.001,n),s.gain.linearRampToValueAtTime(this.realmIdx===1?.032:.045,n+.02),s.gain.exponentialRampToValueAtTime(8e-4,n+.92);const o=this.ctx.createBiquadFilter();if(o.type="lowpass",o.frequency.value=this.realmIdx===2?2600:1400,i.connect(o).connect(s).connect(this.ctx.destination),i.start(n),i.stop(n+.95),this.realmIdx===1){const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(98,n),a.frequency.exponentialRampToValueAtTime(40,n+.18),l.gain.setValueAtTime(.09,n),l.gain.exponentialRampToValueAtTime(.001,n+.22),a.connect(l).connect(this.ctx.destination),a.start(n),a.stop(n+.24)}},680))}playHit(e,t){const n=this.ensureCtx();if(!n)return;const i=n.currentTime,s=vo[Math.min(vo.length-1,e%vo.length)]*(t?1.25:1),o=n.createOscillator(),a=n.createGain();o.type=t?"triangle":"sine",o.frequency.setValueAtTime(s,i),o.frequency.exponentialRampToValueAtTime(s*.92,i+.11),a.gain.setValueAtTime(t?.14:.08,i),a.gain.exponentialRampToValueAtTime(.001,i+.12),o.connect(a).connect(n.destination),o.start(i),o.stop(i+.13)}playPickup(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,t),n.frequency.exponentialRampToValueAtTime(1046.5,t+.16),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.19)}playShatter(e){const t=this.ensureCtx();if(!t)return;const n=t.currentTime,i=e?.45:.24,s=t.createOscillator(),o=t.createGain();s.type="sawtooth",s.frequency.setValueAtTime(e?160:260,n),s.frequency.exponentialRampToValueAtTime(42,n+i),o.gain.setValueAtTime(e?.22:.13,n),o.gain.exponentialRampToValueAtTime(.001,n+i),s.connect(o).connect(t.destination),s.start(n),s.stop(n+i+.02)}playExplosion(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(135,t),n.frequency.exponentialRampToValueAtTime(28,t+.38),i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.42),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.44);const s=Math.floor(e.sampleRate*.32),o=e.createBuffer(1,s,e.sampleRate),a=o.getChannelData(0);for(let d=0;d<s;d++)a[d]=(Math.random()*2-1)*Math.exp(-d/s*4.2);const l=e.createBufferSource();l.buffer=o;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(1100,t),c.frequency.exponentialRampToValueAtTime(220,t+.3);const h=e.createGain();h.gain.setValueAtTime(.24,t),l.connect(c).connect(h).connect(e.destination),l.start(t)}playArrayChime(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime;[659.25,987.77].forEach((n,i)=>{const s=e.createOscillator(),o=e.createGain();s.type="sine",s.frequency.setValueAtTime(n,t+i*.035),o.gain.setValueAtTime(.085,t+i*.035),o.gain.exponentialRampToValueAtTime(.001,t+.24+i*.04),s.connect(o).connect(e.destination),s.start(t+i*.035),s.stop(t+.3)})}playStaggerBreak(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const s=e.createOscillator(),o=e.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t+i*.045),o.gain.setValueAtTime(.14,t+i*.045),o.gain.exponentialRampToValueAtTime(.001,t+.45+i*.04),s.connect(o).connect(e.destination),s.start(t+i*.045),s.stop(t+.52)})}playSkill(e){const t=this.ensureCtx();if(!t)return;const n=t.currentTime,i=(s,o,a,l)=>{const c=Math.floor(t.sampleRate*s),h=t.createBuffer(1,c,t.sampleRate),d=h.getChannelData(0);for(let _=0;_<c;_++)d[_]=(Math.random()*2-1)*Math.exp(-_/c*3.5);const u=t.createBufferSource();u.buffer=h;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(o,n),f.Q.value=a;const g=t.createGain();g.gain.setValueAtTime(l,n),u.connect(f).connect(g).connect(t.destination),u.start(n)};if(e==="rain")i(.55,1600,1.8,.28),[880,1174,1568].forEach((s,o)=>{const a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.setValueAtTime(s,n+o*.05),a.frequency.exponentialRampToValueAtTime(s*.45,n+.45),l.gain.setValueAtTime(.09,n+o*.05),l.gain.exponentialRampToValueAtTime(.001,n+.48),a.connect(l).connect(t.destination),a.start(n+o*.05),a.stop(n+.5)});else if(e==="freeze")[1760,2349,3136].forEach((s,o)=>{const a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.setValueAtTime(s,n+o*.04),l.gain.setValueAtTime(.09,n+o*.04),l.gain.exponentialRampToValueAtTime(.001,n+.65),a.connect(l).connect(t.destination),a.start(n+o*.04),a.stop(n+.68)});else if(e==="shatter"){const s=t.createOscillator(),o=t.createGain();s.type="sine",s.frequency.setValueAtTime(140,n),s.frequency.exponentialRampToValueAtTime(34,n+.55),o.gain.setValueAtTime(.32,n),o.gain.exponentialRampToValueAtTime(.001,n+.6),s.connect(o).connect(t.destination),s.start(n),s.stop(n+.62)}else if(e==="thunder"){i(.6,520,.9,.38);const s=t.createOscillator(),o=t.createGain();s.type="sawtooth",s.frequency.setValueAtTime(640,n),s.frequency.exponentialRampToValueAtTime(48,n+.52),o.gain.setValueAtTime(.2,n),o.gain.exponentialRampToValueAtTime(.001,n+.55),s.connect(o).connect(t.destination),s.start(n),s.stop(n+.58)}else i(.65,920,1.4,.25),[293.66,440,587.33].forEach(s=>{const o=t.createOscillator(),a=t.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*1.5,n+.5),a.gain.setValueAtTime(.09,n),a.gain.exponentialRampToValueAtTime(.001,n+.58),o.connect(a).connect(t.destination),o.start(n),o.stop(n+.6)})}}function S_(){return new pn({side:Nt,depthWrite:!1,uniforms:{uTime:{value:0},uZenith:{value:new ye(597040)},uHorizon:{value:new ye(4951206)},uGlow:{value:new ye(16770995)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGlow;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.05 + vec2(2.3, 1.7); a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.4 + 0.18, 0.0, 1.0);
        float az = atan(d.x, -d.z);

        // Luminous atmospheric sky gradient (deep zenith -> misty jade/amber horizon)
        vec3 col = mix(uHorizon, uZenith, pow(h, 0.68));

        // Soft celestial sun/moon halo behind the Xianmen archway (az ~ 0, y ~ 0.24)
        vec3 moonDir = normalize(vec3(0.0, 0.26, -1.0));
        float mDot = max(0.0, dot(d, moonDir));
        col += uGlow * pow(mDot, 10.0) * 0.45;
        col += uGlow * smoothstep(0.9965, 0.9985, mDot) * 0.9;

        // 3 layered distant Chinese Shan-Shui mountain silhouettes with mist fade!
        float m1 = 0.16 + 0.12 * sin(az * 3.0 + 0.4) + 0.06 * fbm(vec2(az * 4.5, 1.0));
        float m2 = 0.08 + 0.09 * sin(az * 5.0 - 1.1) + 0.05 * fbm(vec2(az * 7.0, 3.0));
        float layer1 = smoothstep(m1 + 0.015, m1 - 0.015, d.y);
        float layer2 = smoothstep(m2 + 0.012, m2 - 0.012, d.y);
        col = mix(col, mix(uZenith, uHorizon, 0.42), layer1 * 0.55);
        col = mix(col, mix(uZenith, uHorizon, 0.24), layer2 * 0.72);

        // Drifting luminous cloud veil near horizon
        float cMist = fbm(vec2(az * 3.2 + uTime * 0.03, d.y * 5.5));
        float mistBand = exp(-pow((d.y - 0.04) * 5.2, 2.0));
        col = mix(col, mix(uHorizon, uGlow, 0.28), mistBand * (0.45 + cMist * 0.45));

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function b_(){return new pn({uniforms:{uTime:{value:0},uSkyDeep:{value:new ye(.06,.18,.3)},uCloudTint:{value:new ye(.62,.85,.94)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uSkyDeep;
      uniform vec3 uCloudTint;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(3.1, 1.7); a *= 0.5; }
        return v;
      }

      void main() {
        vec2 uv = vUv * 5.0;
        float t = uTime * 0.08;
        float c1 = fbm(uv + vec2(t, -t * 0.4));
        float c2 = fbm(uv * 1.7 - vec2(t * 0.6, t * 0.3) + c1 * 0.8);
        float cloud = smoothstep(0.32, 0.84, c1 * 0.55 + c2 * 0.55);
        vec3 col = mix(uSkyDeep, uCloudTint, cloud * 0.72);
        // Brighter horizon mist near top
        col = mix(col, uCloudTint * 1.12, smoothstep(0.55, 1.0, vUv.y) * 0.38);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function E_(){return new pn({transparent:!0,depthWrite:!1,side:Xt,blending:yt,uniforms:{uTime:{value:0},uCore:{value:new ye(.95,.99,1)},uPrimary:{value:new ye(.18,.78,1)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uCore;
      uniform vec3 uPrimary;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }

      void main() {
        float along = vUv.x;
        float across = abs(vUv.y - 0.5) * 2.0;
        float bristle = noise(vec2(along * 8.0 - uTime * 5.0, vUv.y * 16.0));
        float edge = 1.0 - smoothstep(0.28, 0.96, across + along * 0.42 - bristle * 0.32);
        float fade = smoothstep(1.0, 0.06, along);
        float alpha = edge * fade * 0.9;
        vec3 col = mix(uPrimary, uCore, smoothstep(0.55, 0.0, across) * (1.0 - along * 0.6));
        gl_FragColor = vec4(col * 1.45, alpha);
      }
    `})}const Ms=[{id:1,zh:"第一重 · 青云剑台",en:"Ch.1 Cloud Peak",bossZh:"玄石镇妖尊",bossEn:"Stone Sovereign",waves:5,skinIdx:0,hpMult:.92,reward:60,descZh:"5劫试炼 · 适合初入仙途",descEn:"5 Waves · Novice Trial"},{id:2,zh:"第二重 · 赤壁熔炉",en:"Ch.2 Cinnabar Gorge",bossZh:"九幽炎尊鼎",bossEn:"Flame Cauldron",waves:8,skinIdx:1,hpMult:1.05,reward:100,descZh:"8劫秘境 · 爆裂宫灯频出",descEn:"8 Waves · Explosive Lanterns"},{id:3,zh:"第三重 · 月宫寒潭",en:"Ch.3 Moon Palace",bossZh:"寒霜玄冰尊",bossEn:"Frost Monarch",waves:10,skinIdx:2,hpMult:1.18,reward:150,descZh:"10劫秘境 · 护体妖盾与反弹玉柱",descEn:"10 Waves · Shielded Elites & Bumpers"},{id:4,zh:"第四重 · 幽冥剑冢",en:"Ch.4 Sword Tomb",bossZh:"幽冥剑魔鼎",bossEn:"Abyssal Demon",waves:12,skinIdx:3,hpMult:1.32,reward:220,descZh:"12劫秘境 · 位移妖王高压试炼",descEn:"12 Waves · Shifting Boss Trial"},{id:5,zh:"第五重 · 凌霄渡劫",en:"Ch.5 Celestial Peak",bossZh:"凌霄天魔尊",bossEn:"Celestial Overlord",waves:15,skinIdx:0,hpMult:1.48,reward:350,descZh:"15劫终极渡劫 · 大乘剑仙试炼",descEn:"15 Waves · Ultimate Tribulation"}],gc=[{zh:"炼气期",en:"Qi Refining",minLvl:0},{zh:"筑基期",en:"Foundation",minLvl:3},{zh:"金丹期",en:"Golden Core",minLvl:6},{zh:"元婴期",en:"Nascent Soul",minLvl:10},{zh:"化神期",en:"Spirit Severing",minLvl:14},{zh:"渡劫期",en:"Tribulation",minLvl:18},{zh:"大乘剑仙",en:"Immortal Sovereign",minLvl:24}],_c=[{key:"swords",zh:"万剑诀",en:"Sword Volley",descZh:"每级永久 +1 初始飞剑",descEn:"+1 Starting Sword / lv",baseCost:30,step:25,max:10},{key:"dmg",zh:"淬剑术",en:"Blade Tempering",descZh:"每级永久 +1 基础剑威",descEn:"+1 Base Damage / lv",baseCost:50,step:45,max:8},{key:"crit",zh:"剑心诀",en:"Sword Heart",descZh:"每级永久 +4% 暴击几率",descEn:"+4% Crit Chance / lv",baseCost:35,step:30,max:8},{key:"qi",zh:"聚灵脉",en:"Spirit Meridian",descZh:"每级剑魂灵力充能 +15%",descEn:"+15% Sword Qi Charge / lv",baseCost:35,step:30,max:8}],xo=[{id:"lotus_fan",icon:"🪭",zh:"青莲宝扇",en:"Lotus Fan",descZh:"开局万剑归宗 +1 次 · 飞剑提速 +12%",descEn:"+1 Sword Rain & +12% Speed",cost:0},{id:"taiji_jade",icon:"☯",zh:"太极玉佩",en:"Taiji Jade",descZh:"每劫额外多生成 1 座分影/暴击法阵",descEn:"+1 Extra Arena Portal every wave",cost:80},{id:"thunder_drum",icon:"⚡",zh:"紫金雷鼓",en:"Thunder Drum",descZh:"开局自带 1 级「九霄神雷」连锁天雷",descEn:"Start with Lv.1 Chain Lightning",cost:140},{id:"crimson_seal",icon:"🔥",zh:"赤霄炎印",en:"Crimson Seal",descZh:"开局自带 1 级「三昧真火」斩妖爆裂",descEn:"Start with Lv.1 Fire AoE Nova",cost:200},{id:"giant_jian",icon:"⚔",zh:"玄天巨阙",en:"Giant Jian",descZh:"开局自带「重剑无锋」每第5剑3×巨剑",descEn:"Start with 3× Giant Jian every 5th shot",cost:260},{id:"chaos_urn",icon:"🏺",zh:"混沌乾坤鼎",en:"Chaos Cauldron",descZh:"全途径灵石掉落 +50% · 暴击 +15%",descEn:"+50% Spirit Stones & +15% Crit",cost:360}],hr=[{id:"azure_lotus",zh:"青莲剑气",en:"Azure Lotus",descZh:"苍蓝银白飞白剑气丝带",descEn:"Cobalt & silver ink ribbon",core:15465471,pri:1210613,spark:4048895,cost:0},{id:"crimson_flame",zh:"赤霄烈焰",en:"Crimson Flame",descZh:"朱砂赤墨流火剑气丝带",descEn:"Cinnabar crimson fire ribbon",core:16770764,pri:15408927,spark:16732723,cost:60},{id:"violet_thunder",zh:"紫霄神雷",en:"Violet Thunder",descZh:"九霄紫电雷光剑气丝带",descEn:"Royal violet lightning ribbon",core:16048383,pri:10173951,spark:13204991,cost:90},{id:"imperial_gold",zh:"鎏金帝剑",en:"Imperial Gold",descZh:"玄金帝皇圣光剑气丝带",descEn:"Molten antique gold ribbon",core:16776160,pri:15116325,spark:16766287,cost:120},{id:"jade_ghost",zh:"幽冥青火",en:"Jade Ghostfire",descZh:"幽冥碧玉灵火剑气丝带",descEn:"Emerald jade ghostfire ribbon",core:15138805,pri:1362322,spark:5174712,cost:150}],va=[{id:"first_blood",zh:"初试锋芒",en:"First Blood",descZh:"累计斩妖 10 次",descEn:"Slay 10 enemies",reward:20,check:r=>r.stats.totalSlays>=10},{id:"combo_30",zh:"剑气纵横",en:"Blade Storm",descZh:"单轮达成 30 连斩",descEn:"Reach 30× combo",reward:30,check:r=>r.bestCombo>=30},{id:"combo_80",zh:"剑心通明",en:"Sword Epiphany",descZh:"单轮达成 80 连斩",descEn:"Reach 80× combo",reward:60,check:r=>r.bestCombo>=80},{id:"boss_1",zh:"初斩妖尊",en:"Boss Slayer",descZh:"击破 1 座九幽妖尊 Boss",descEn:"Defeat 1 Boss",reward:40,check:r=>r.stats.bossSlays>=1},{id:"wave_15",zh:"登峰造极",en:"Cloud Peak",descZh:"突破至第 15 劫",descEn:"Reach Wave 15",reward:80,check:r=>r.bestWave>=15},{id:"chest_3",zh:"寻宝仙师",en:"Treasure Hunter",descZh:"累计击碎 3 个灵石宝箱",descEn:"Open 3 Treasure Chests",reward:45,check:r=>r.stats.chestsBroken>=3},{id:"shield_5",zh:"绕后破盾",en:"Shield Breaker",descZh:"绕后击碎 5 次护体妖盾",descEn:"Break 5 Enemy Shields",reward:50,check:r=>r.stats.shieldsBroken>=5},{id:"skill_10",zh:"仙法宗师",en:"Grand Caster",descZh:"累计施放 10 次主动仙法",descEn:"Cast 10 Active Skills",reward:40,check:r=>r.stats.skillsCast>=10},{id:"realm_jindan",zh:"大道金丹",en:"Golden Core",descZh:"修为境界晋升至金丹期",descEn:"Reach Golden Core Realm",reward:80,check:r=>vh(r)>=6},{id:"daily_1",zh:"每日问剑",en:"Daily Duelist",descZh:"完成 1 局每日剑阵挑战",descEn:"Complete 1 Daily Seed run",reward:35,check:r=>r.stats.dailyRuns>=1}],_h="astral_ricochet_web_save_v2";function T_(){const r={spiritStones:45,bestScore:0,bestWave:1,bestCombo:0,heroIdx:0,skinIdx:0,equippedArtifact:"lotus_fan",ownedArtifacts:["lotus_fan"],equippedSwordSkin:"azure_lotus",ownedSwordSkins:["azure_lotus"],claimedAchievements:[],clearedChapters:[],leaderboard:[],stats:{totalSlays:0,bossSlays:0,chestsBroken:0,shieldsBroken:0,skillsCast:0,dailyRuns:0},upgrades:{swords:0,dmg:0,crit:0,qi:0},adFree:!1,starterPackOwned:!1};try{const e=localStorage.getItem(_h)||localStorage.getItem("astral_ricochet_web_save_v1");if(!e)return r;const t=JSON.parse(e);return{...r,...t,ownedArtifacts:Array.isArray(t.ownedArtifacts)&&t.ownedArtifacts.length>0?t.ownedArtifacts:["lotus_fan"],ownedSwordSkins:Array.isArray(t.ownedSwordSkins)&&t.ownedSwordSkins.length>0?t.ownedSwordSkins:["azure_lotus"],claimedAchievements:Array.isArray(t.claimedAchievements)?t.claimedAchievements:[],clearedChapters:Array.isArray(t.clearedChapters)?t.clearedChapters:[],leaderboard:Array.isArray(t.leaderboard)?t.leaderboard:[],stats:{...r.stats,...t.stats||{}},upgrades:{...r.upgrades,...t.upgrades||{}}}}catch{return r}}function It(r){try{localStorage.setItem(_h,JSON.stringify(r))}catch{}}function w_(r){return va.filter(e=>e.check(r)&&!r.claimedAchievements.includes(e.id)).length}function vc(r,e){e.score<=0||(r.leaderboard.push(e),r.leaderboard.sort((t,n)=>n.score-t.score),r.leaderboard=r.leaderboard.slice(0,10),It(r))}function vh(r){const e=r.upgrades;return e.swords+e.dmg+e.crit+e.qi}function $n(r,e){const t=vh(r);let n=gc[0];for(const s of gc)t>=s.minLvl&&(n=s);const i=t%3+1;return e?`${n.zh}·第${i}层`:`${n.en} Lv.${t+1}`}function xc(r,e){return r.baseCost+e*r.step}const A_="modulepreload",R_=function(r,e){return new URL(r,e).href},yc={},yo=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=o(t.map(h=>{if(h=R_(h,n),h in yc)return;yc[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":A_,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((_,m)=>{g.addEventListener("load",_),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var os;(function(r){r.Unimplemented="UNIMPLEMENTED",r.Unavailable="UNAVAILABLE"})(os||(os={}));class Mo extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const C_=r=>{var e,t;return r?.androidBridge?"android":!((t=(e=r?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},I_=r=>{const e=r.CapacitorCustomPlatform||null,t=r.Capacitor||{},n=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:C_(r),s=()=>i()!=="web",o=d=>{const u=c.get(d);return!!(u?.platforms.has(i())||a(d))},a=d=>{var u;return(u=t.PluginHeaders)===null||u===void 0?void 0:u.find(f=>f.name===d)},l=d=>r.console.error(d),c=new Map,h=(d,u={})=>{const f=c.get(d);if(f)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),f.proxy;const g=i(),_=a(d);let m;const p=async()=>(!m&&g in u?m=typeof u[g]=="function"?m=await u[g]():m=u[g]:e!==null&&!m&&"web"in u&&(m=typeof u.web=="function"?m=await u.web():m=u.web),m),M=(I,E)=>{var S,L;if(_){const z=_?.methods.find(B=>E===B.name);if(z)return z.rtype==="promise"?B=>t.nativePromise(d,E.toString(),B):(B,V)=>t.nativeCallback(d,E.toString(),B,V);if(I)return(S=I[E])===null||S===void 0?void 0:S.bind(I)}else{if(I)return(L=I[E])===null||L===void 0?void 0:L.bind(I);throw new Mo(`"${d}" plugin is not implemented on ${g}`,os.Unimplemented)}},y=I=>{let E;const S=(...L)=>{const z=p().then(B=>{const V=M(B,I);if(V){const j=V(...L);return E=j?.remove,j}else throw new Mo(`"${d}.${I}()" is not implemented on ${g}`,os.Unimplemented)});return I==="addListener"&&(z.remove=async()=>E()),z};return S.toString=()=>`${I.toString()}() { [capacitor code] }`,Object.defineProperty(S,"name",{value:I,writable:!1,configurable:!1}),S},v=y("addListener"),x=y("removeListener"),T=(I,E)=>{const S=v({eventName:I},E).then(B=>B),L=async()=>{const B=await S;await x({eventName:I,callbackId:B})},z=new Promise(B=>S.then(()=>B({remove:L})));return z.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await L()},z},A=new Proxy({},{get(I,E){switch(E){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?T:v;case"removeListener":return x;default:return y(E)}}});return n[d]=A,c.set(d,{name:d,proxy:A,platforms:new Set([...Object.keys(u),..._?[g]:[]])}),A};return t.convertFileSrc||(t.convertFileSrc=d=>d),t.getPlatform=i,t.handleError=l,t.isNativePlatform=s,t.isPluginAvailable=o,t.registerPlugin=h,t.Exception=Mo,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},L_=r=>r.Capacitor=I_(r),wr=L_(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Pr=wr.registerPlugin;class Va{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let s=this.retainedEventArguments[e];s||(s=[]),s.push(t),this.retainedEventArguments[e]=s}return}i.forEach(s=>s(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new wr.Exception(e,os.Unimplemented)}unavailable(e="not available"){return new wr.Exception(e,os.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const Mc=r=>encodeURIComponent(r).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Sc=r=>r.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class P_ extends Va{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,s]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Sc(i).trim(),s=Sc(s).trim(),t[i]=s}),t}async setCookie(e){try{const t=Mc(e.key),n=Mc(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${s}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Pr("CapacitorCookies",{web:()=>new P_});const D_=async r=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(r)}),U_=(r={})=>{const e=Object.keys(r);return Object.keys(r).map(i=>i.toLocaleLowerCase()).reduce((i,s,o)=>(i[s]=r[e[o]],i),{})},N_=(r,e=!0)=>r?Object.entries(r).reduce((n,i)=>{const[s,o]=i;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${s}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${s}=${a}`),`${n}&${l}`},"").substr(1):null,B_=(r,e={})=>{const t=Object.assign({method:r.method||"GET",headers:r.headers},e),i=U_(r.headers)["content-type"]||"";if(typeof r.data=="string")t.body=r.data;else if(i.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[o,a]of Object.entries(r.data||{}))s.set(o,a);t.body=s.toString()}else if(i.includes("multipart/form-data")||r.data instanceof FormData){const s=new FormData;if(r.data instanceof FormData)r.data.forEach((a,l)=>{s.append(l,a)});else for(const a of Object.keys(r.data))s.append(a,r.data[a]);t.body=s;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof r.data=="object")&&(t.body=JSON.stringify(r.data));return t};class F_ extends Va{async request(e){const t=B_(e,e.webFetchExtra),n=N_(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,s=await fetch(i,t),o=s.headers.get("content-type")||"";let{responseType:a="text"}=s.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await s.blob(),l=await D_(c);break;case"json":l=await s.json();break;case"document":case"text":default:l=await s.text()}const h={};return s.headers.forEach((d,u)=>{h[u]=d}),{data:l,headers:h,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Pr("CapacitorHttp",{web:()=>new F_});var bc;(function(r){r.Dark="DARK",r.Light="LIGHT",r.Default="DEFAULT"})(bc||(bc={}));var Ec;(function(r){r.StatusBar="StatusBar",r.NavigationBar="NavigationBar"})(Ec||(Ec={}));class O_ extends Va{async setStyle(){this.unavailable("not available for web")}async getStyle(){throw this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Pr("SystemBars",{web:()=>new O_});const Ht={ADMOB_IOS_APP_ID:"ca-app-pub-2092820007688051~9185832558",ADMOB_IOS_REWARDED_ID:"ca-app-pub-2092820007688051/6368097528",ADMOB_TESTING_MODE:!1,PRODUCT_IDS:{REMOVE_ADS:"ink.shushu.swordimmortal.remove_ads",STARTER_PACK:"ink.shushu.swordimmortal.starter_pack",STONES_50K:"ink.shushu.swordimmortal.stones_50k"}},xh=[{id:Ht.PRODUCT_IDS.REMOVE_ADS,type:"non_consumable",icon:"👑",zhName:"仙尊免广令",enName:"Immortal Ad-Free Pass",zhDesc:"永久去除广告 · 复活/双倍灵石/刷新仙法全免广告一键秒领",enDesc:"No ads forever · Instant 1-tap Revive, 2× Stones & Relic Rerolls",zhBadge:"最超值",enBadge:"BEST VALUE",fallbackPrice:"$2.99"},{id:Ht.PRODUCT_IDS.STARTER_PACK,type:"non_consumable",icon:"🔥",zhName:"赤霄御剑新手包",enName:"Crimson Starter Pack",zhDesc:"立得 +10,000 灵石 + 解锁「赤霄烈焰」剑气 + 「赤霄炎印」仙器",enDesc:"+10,000 Spirit Stones + Crimson Flame Trail + Crimson Seal Artifact",zhBadge:"限购 1 次",enBadge:"ONE-TIME",fallbackPrice:"$1.99"},{id:Ht.PRODUCT_IDS.STONES_50K,type:"consumable",icon:"💎",zhName:"大乘灵石宝匣",enName:"Mahayana Spirit Chest",zhDesc:"立得 +50,000 灵石 · 极速突破大乘境、炼化全部法宝",enDesc:"+50,000 Spirit Stones · Rapidly ascend realms & forge all artifacts",fallbackPrice:"$4.99"}],So=Pr("SwordStore");class k_{constructor(){F(this,"admobReady",!1);F(this,"priceMap",new Map);F(this,"native",wr.isNativePlatform())}async init(){if(this.native){try{const{AdMob:e}=await yo(async()=>{const{AdMob:t}=await import("./esm-ubdaB_Yk.js");return{AdMob:t}},[],import.meta.url);await e.initialize({initializeForTesting:Ht.ADMOB_TESTING_MODE}),this.admobReady=!0,this.preloadRewarded()}catch(e){console.warn("[Monetization] AdMob init skipped:",e)}try{const e=await So.getProducts({productIds:xh.map(t=>t.id)});for(const t of e.products||[])t.id&&t.displayPrice&&this.priceMap.set(t.id,t.displayPrice)}catch(e){console.warn("[Monetization] StoreKit getProducts skipped:",e)}}}getDisplayPrice(e){return this.priceMap.get(e.id)||e.fallbackPrice}async preloadRewarded(){if(!(!this.native||!this.admobReady))try{const{AdMob:e}=await yo(async()=>{const{AdMob:t}=await import("./esm-ubdaB_Yk.js");return{AdMob:t}},[],import.meta.url);await e.prepareRewardVideoAd({adId:Ht.ADMOB_IOS_REWARDED_ID,isTesting:Ht.ADMOB_TESTING_MODE})}catch{}}async requestReward(e,t,n){if(t)return{granted:!0,viaAdFree:!0};if(this.native)try{const{AdMob:s,RewardAdPluginEvents:o}=await yo(async()=>{const{AdMob:c,RewardAdPluginEvents:h}=await import("./esm-ubdaB_Yk.js");return{AdMob:c,RewardAdPluginEvents:h}},[],import.meta.url);this.admobReady||(await s.initialize({initializeForTesting:Ht.ADMOB_TESTING_MODE}),this.admobReady=!0);let a=!1;const l=await s.addListener(o.Rewarded,()=>{a=!0});try{await s.prepareRewardVideoAd({adId:Ht.ADMOB_IOS_REWARDED_ID,isTesting:Ht.ADMOB_TESTING_MODE});const c=await s.showRewardVideoAd();c&&(c.amount>0||c.type)&&(a=!0)}finally{await l.remove(),this.preloadRewarded()}return a?{granted:!0}:{granted:!1,reason:n?"未看完视频，未获得奖励":"Ad closed early"}}catch(s){return console.warn("[Monetization] Rewarded ad failed:",e,s),{granted:!1,reason:n?"广告加载中，请稍后再试":"Ad is loading, please try again"}}const i=window.CrazyGames?.SDK?.ad;return i?.requestAd?new Promise(s=>{i.requestAd("rewarded",{adFinished:()=>s({granted:!0}),adError:()=>s({granted:!1,reason:n?"广告暂不可用":"Ad unavailable"})})}):this.runWebPreviewAd(n)}runWebPreviewAd(e){return new Promise(t=>{const n=document.createElement("div");n.className="ad-sim-overlay",n.innerHTML=`
        <div class="ad-sim-card">
          <div class="ad-sim-title">${e?"🎬 激励仙缘演武中...":"🎬 Rewarded Preview..."}</div>
          <div class="ad-sim-sub">${e?"iOS 正式版将展示 AdMob 激励视频（免广令玩家可一键跳过）":"Native iOS displays AdMob Rewarded Video (Instant with Ad-Free Pass)"}</div>
          <div class="ad-sim-bar"><div class="ad-sim-fill"></div></div>
        </div>
      `,document.body.appendChild(n),setTimeout(()=>{n.remove(),t({granted:!0})},1500)})}async purchase(e,t){if(this.native)try{const n=await So.purchase({productId:e});return n.status==="purchased"?{ok:!0,status:"purchased"}:n.status==="cancelled"?{ok:!1,status:"cancelled"}:{ok:!1,status:n.status||"failed",message:n.message||(t?"支付未完成，请稍后重试":"Purchase did not complete")}}catch(n){return{ok:!1,status:"failed",message:n instanceof Error?n.message:t?"App Store 连接失败":"App Store unavailable"}}return{ok:!1,status:"web_only",message:t?"请在 iOS App Store 版内完成 Apple 内购支付":"In-App Purchases are available in the iOS App Store app"}}async restorePurchases(e){if(this.native)try{const n=(await So.restorePurchases()).entitledProductIds||[];return{ok:!0,entitledProductIds:n,message:n.length>0?e?`已恢复 ${n.length} 项历史购买`:`Restored ${n.length} purchase(s)`:e?"未找到可恢复的历史购买记录":"No previous purchases found"}}catch{return{ok:!1,entitledProductIds:[],message:e?"恢复购买失败，请检查网络":"Restore failed, please try again"}}return{ok:!1,entitledProductIds:[],message:e?"请在 iOS App Store 版内恢复购买":"Restore Purchases is available in the iOS App Store app"}}}const zi=6,Yn=1.48,Ar=.14,Hi=Yn+Ar,xt=(zi*Hi-Ar)*.5,mn=-xt-.12,qn=xt+.12,gn=-6.8,ki=4.1,it=5.25,gt=.24,Zn=22.5,_t=[{zh:"青莲剑仙",en:"Azure Sword",passiveZh:"【剑莲生影】每 20 连斩自动飞出 2 柄青莲幻剑",passiveEn:"Every 20th combo spawns 2 phantom swords",model:"hero_sword_immortal",yaw:Math.PI,swords:4,dmg:1,crit:.12,thunder:0,aura:4048895},{zh:"赤焰刀尊",en:"Flame Lord",passiveZh:"【赤焰灼心】每次暴击触发赤炎溅射周围妖印",passiveEn:"Every Crit triggers crimson AoE splash",model:"hero_flame_lord",yaw:Math.PI*.5,swords:3,dmg:2,crit:.22,thunder:0,aura:16729907},{zh:"九霄雷修",en:"Sky Thunder",passiveZh:"【天雷引】飞剑碰壁弹射 22% 引落紫霄天雷",passiveEn:"Wall bounce has 22% chance to arc lightning",model:"hero_thunder_daoist",yaw:Math.PI*.5,swords:4,dmg:1,crit:.14,thunder:1,aura:12741631}],Tc=[{lv:1,zh:"炼气期",en:"Qi Cond.",unlockSkill:"rain",unlockZh:"万剑归宗"},{lv:2,zh:"筑基期",en:"Foundation",unlockSkill:"freeze",unlockZh:"玄冰阵"},{lv:3,zh:"金丹期",en:"Golden Core",unlockSkill:"shatter",unlockZh:"震天印"},{lv:4,zh:"元婴期",en:"Nascent Soul",unlockSkill:"thunder",unlockZh:"九霄天雷"},{lv:5,zh:"化神期",en:"Deity Trans.",unlockSkill:"lotus",unlockZh:"赤莲焚天"},{lv:6,zh:"炼虚期",en:"Void Ref.",unlockSkill:"",unlockZh:"剑威 +1"},{lv:7,zh:"合体期",en:"Body Fusion",unlockSkill:"",unlockZh:"全仙法 +1"},{lv:8,zh:"渡劫期",en:"Tribulation",unlockSkill:"",unlockZh:"真元回满"},{lv:9,zh:"大乘剑仙",en:"Mahayana",unlockSkill:"",unlockZh:"飞剑 +3"}],bo={rain:{lv:1,realmZh:"炼气"},freeze:{lv:2,realmZh:"筑基"},shatter:{lv:3,realmZh:"金丹"},thunder:{lv:4,realmZh:"元婴"},lotus:{lv:5,realmZh:"化神"}},_n=[{zh:"太极云巅",en:"Taiji Peak",horizon:"./ui/shanshui_horizon.png",floor:"./ui/arena_jade_bagua.jpg",floorTint:16777215,railCol:1453352,trimCol:14464100,moteCol:16774338,moteVy:.42,skyDeep:[.04,.14,.24],cloudTint:[.46,.72,.84],lantern:16761446,ribbonCore:16055807,ribbonPri:2537727},{zh:"丹青赤壁",en:"Cinnabar Gorge",horizon:"./ui/shanshui_cinnabar.png",floor:"./ui/arena_cinnabar_lava.jpg",floorTint:16777215,railCol:2888208,trimCol:15771202,moteCol:16742456,moteVy:.95,skyDeep:[.14,.06,.06],cloudTint:[.72,.48,.4],lantern:16740403,ribbonCore:16773334,ribbonPri:16728104},{zh:"青花月宫",en:"Moon Porcelain",horizon:"./ui/shanshui_horizon.png",floor:"./ui/arena_moon_porcelain.jpg",floorTint:16777215,railCol:1583949,trimCol:14215423,moteCol:14480639,moteVy:-.58,skyDeep:[.05,.12,.28],cloudTint:[.56,.72,.88],lantern:9230591,ribbonCore:16317695,ribbonPri:3902719},{zh:"幽冥剑冢",en:"Sword Tomb",horizon:"./ui/shanshui_cinnabar.png",floor:"./ui/arena_sword_tomb.jpg",floorTint:16777215,railCol:1320484,trimCol:7788212,moteCol:5439434,moteVy:.62,skyDeep:[.03,.13,.14],cloudTint:[.36,.66,.6],lantern:5173438,ribbonCore:16187384,ribbonPri:2677160},{zh:"蓬莱仙岛",en:"Penglai Lotus",horizon:"./ui/shanshui_horizon.png",floor:"./ui/arena_moon_porcelain.jpg",floorTint:16770284,railCol:3875380,trimCol:16107640,moteCol:16758996,moteVy:-.38,skyDeep:[.14,.09,.22],cloudTint:[.82,.62,.74],lantern:16752324,ribbonCore:16773880,ribbonPri:16740008},{zh:"九霄雷池",en:"Thunder Pool",horizon:"./ui/shanshui_cinnabar.png",floor:"./ui/arena_sword_tomb.jpg",floorTint:13940991,railCol:1971254,trimCol:13143295,moteCol:13672191,moteVy:.85,skyDeep:[.08,.04,.18],cloudTint:[.52,.36,.78],lantern:13138175,ribbonCore:16314111,ribbonPri:10178047}],z_=[{id:"volley",rarity:"rare",icon:"✦",zh:"万剑分身",en:"Spirit Blades",dzh:"永久 +4 柄青莲古剑",den:"+4 Flying Swords"},{id:"heavy",rarity:"epic",icon:"◈",zh:"炼气破境",en:"Qi Tempering",dzh:"所有飞剑基础剑威 +1",den:"Base Sword Damage +1"},{id:"lightning",rarity:"epic",icon:"⚡",zh:"九霄神雷",en:"Sky Thunder",dzh:"每 4 击引落九霄天雷",den:"Every 4th hit arcs lightning"},{id:"nova",rarity:"epic",icon:"✹",zh:"三昧真火",en:"Samadhi Fire",dzh:"斩妖触发朱砂真火爆裂",den:"Slay triggers cinnabar AoE"},{id:"pierce",rarity:"rare",icon:"❖",zh:"御剑穿心",en:"Sword Pierce",dzh:"+18% 穿透妖印与护盾",den:"+18% Pierce & Shield Break"},{id:"crit",rarity:"rare",icon:"✧",zh:"剑心会意",en:"Sword Heart",dzh:"+22% 触发 2× 暴击剑气",den:"+22% 2× Crit"},{id:"twin",rarity:"legend",icon:"⟐",zh:"阴阳双剑",en:"Twin Blades",dzh:"双剑齐发速率翻倍 +2 剑",den:"Dual launch +2 Swords"},{id:"ricochet_dmg",rarity:"rare",icon:"⟳",zh:"借力打力",en:"Bank Mastery",dzh:"每次碰壁弹射伤害 +1（最高+5）",den:"+1 DMG per wall bounce (max +5)"},{id:"frost_bite",rarity:"rare",icon:"❄",zh:"寒冰剑意",en:"Frost Edge",dzh:"18% 几率冰封妖印延缓下落",den:"18% chance to Freeze enemy"},{id:"qi_surge",rarity:"rare",icon:"☯",zh:"灵脉涌动",en:"Qi Surge",dzh:"剑魂灵力槽充能提速 +65%",den:"+65% Sword Qi Charge"},{id:"giant_blade",rarity:"legend",icon:"⚔",zh:"重剑无锋",en:"Giant Jian",dzh:"每第 5 剑化为 3× 伤害巨阙神剑",den:"Every 5th sword is 3× Giant Jian"},{id:"backstab",rarity:"epic",icon:"☽",zh:"暗影绕后",en:"Backstab",dzh:"从上方/背后绕击妖印 2× 暴伤",den:"2× DMG hitting from behind"},{id:"vital_elixir",rarity:"legend",icon:"♥",zh:"九转还魂丹",en:"Immortal Elixir",dzh:"立刻恢复 +2 护体真元，真元上限 +1！",den:"Heal +2 HP & Max HP +1"}];class H_{constructor(){F(this,"s",123456789)}seed(e){this.s=e>>>0||1}randomize(){this.s=(Date.now()^Math.random()*4294967295)>>>0||1}next(){let e=this.s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}int(e,t){return Math.floor(this.range(e,t+.9999))}}class V_{constructor(){F(this,"shell",document.getElementById("game-shell"));F(this,"canvas",document.getElementById("gl-canvas"));F(this,"worldLabels",document.getElementById("world-labels"));F(this,"audio",new M_);F(this,"rng",new H_);F(this,"save",T_());F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"camBasePos",new R(0,15.2,15.6));F(this,"camLobbyPos",new R(0,2.65,10.6));F(this,"camLookCur",new R(0,.2,.35));F(this,"arenaFloorMat");F(this,"arenaRailMat");F(this,"arenaTrimMat");F(this,"floorTextures",{});F(this,"cloudSeaMat",b_());F(this,"skyDomeMat",S_());F(this,"ribbonMat",E_());F(this,"spiritMotes");F(this,"spiritMotePos");F(this,"cloudPuffs",[]);F(this,"bgMat");F(this,"horizonTextures",{});F(this,"lanternLights",[]);F(this,"modelCache",{});F(this,"modelClips",{});F(this,"modelSkinned",{});F(this,"heroMixer",null);F(this,"heroBones",{});F(this,"heroBoneRest",{});F(this,"heroActions",{});F(this,"stoneRoot",new Oe);F(this,"realmPropsRoot",new Oe);F(this,"orbRoot",new Oe);F(this,"fxRoot",new Oe);F(this,"aimRoot",new Oe);F(this,"heroNode",new Oe);F(this,"heroModel",new Oe);F(this,"heroModelWrap",new Oe);F(this,"heroSwordPivot",new Oe);F(this,"pedestalRing");F(this,"pedestalLight");F(this,"altarLight");F(this,"dangerLine");F(this,"langZh",(()=>{try{const e=localStorage.getItem("jwcs_lang");return e==="en"?!1:e==="zh"?!0:/^zh/i.test(navigator.language||"zh")}catch{return!0}})());F(this,"modeDaily",!1);F(this,"activeChapter",null);F(this,"hitstopTimer",0);F(this,"paused",!1);F(this,"guideFromPause",!1);F(this,"vaultTab","artifacts");F(this,"monetization",new k_);F(this,"revivedThisRun",!1);F(this,"doubledStonesThisRun",!1);F(this,"rerolledThisDraft",!1);F(this,"lastDraftFromLevelUp",!1);F(this,"dailyKey",new Date().toISOString().slice(0,10));F(this,"phase","title");F(this,"wave",1);F(this,"score",0);F(this,"runStonesEarned",0);F(this,"heroHp",5);F(this,"heroMaxHp",5);F(this,"runLv",1);F(this,"runXp",0);F(this,"runXpNext",260);F(this,"pendingLevelUps",0);F(this,"combo",0);F(this,"hitCounter",0);F(this,"firedSeq",0);F(this,"volleyElapsed",0);F(this,"orbCount",10);F(this,"baseDmg",1);F(this,"lightningLvl",0);F(this,"novaLvl",0);F(this,"pierceChance",0);F(this,"critChance",.16);F(this,"twinLaunch",!1);F(this,"ricochetDmgLvl",0);F(this,"frostBiteChance",0);F(this,"qiSurgeMult",1);F(this,"giantBladeLvl",0);F(this,"backstabLvl",0);F(this,"swordQi",0);F(this,"activeRelics",[]);F(this,"frozenTurns",0);F(this,"lotusCritTurn",!1);F(this,"bossTurnTick",0);F(this,"powers",{rain:1,freeze:1,shatter:1,thunder:1,lotus:1});F(this,"launchX",0);F(this,"nextLaunchX",999);F(this,"isDragging",!1);F(this,"aimValid",!1);F(this,"aimDir",new ve(0,-1));F(this,"fireDir",new ve(0,-1));F(this,"pendingFire",0);F(this,"fireTimer",0);F(this,"speedBoost",!1);F(this,"shakeTrauma",0);F(this,"elapsed",0);F(this,"lastTs",0);F(this,"heroCastTimer",0);F(this,"heroCastSkill","rain");F(this,"heroSlashTimer",0);F(this,"heroSlashSide",1);F(this,"heroComboStep",0);F(this,"heroTargetYaw",0);F(this,"lobbySpinYaw",0);F(this,"lobbySpinVel",0);F(this,"lobbyDragging",!1);F(this,"lobbyLastX",0);F(this,"heroGhostCd",0);F(this,"heroSwords",[]);F(this,"heroAnimUniforms",{uHeroTime:{value:0},uHeroTwist:{value:0},uHeroLean:{value:0},uHeroBank:{value:0},uHeroWind:{value:.4}});F(this,"stones",[]);F(this,"pickups",[]);F(this,"portals",[]);F(this,"spiritArray",null);F(this,"hasFiredFirstShot",!1);F(this,"arrayTextCd",0);F(this,"bumpers",[]);F(this,"notifiedAch",new Set);F(this,"orbs",[]);F(this,"uiDirty",!1);F(this,"tmpV3",new R);F(this,"tmpV3B",new R);F(this,"tmpV3C",new R);F(this,"tmpUp",new R(0,1,0));F(this,"tmpLookLobby",new R(0,1.15,it-.2));F(this,"tmpLookBattle",new R(0,.2,.35));F(this,"shockwaveGeo",new ft(1,.09,10,28));F(this,"aimDotGeo",new Jn(.095,8,8));F(this,"aimDotMat",new Re({color:4048895,transparent:!0,opacity:.82}));F(this,"aimReticleGeo",new ft(.32,.04,8,24));F(this,"aimReticleMat",new Re({color:4048895,transparent:!0,opacity:.92}));F(this,"aimDotPool",[]);F(this,"aimReticleMesh",null);F(this,"fxList",[]);F(this,"sparkGeo",new gi(.11,0));F(this,"floatLabels",[]);F(this,"raycaster",new Qu);F(this,"boardPlane",new jn(new R(0,1,0),-.48))}async init(){this.setupThree(),this.bindUI(),this.monetization.init(),await this.loadAllAssets(),this.buildArena(),this.buildHero(),this.applyHeroClass(this.save.heroIdx),this.applySkin(this.save.skinIdx),this.applySwordSkin(),this.spawnWave(1),this.syncStaticI18n(),this.refreshUI(),document.getElementById("loading-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.lastTs=performance.now(),requestAnimationFrame(e=>this.loop(e)),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}setupThree(){this.renderer=new F0({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=Cc,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ac,this.scene=new Jc,this.scene.background=new ye(464939);const e=new pa(this.renderer);this.scene.environment=e.fromScene(new y_,.04).texture,this.scene.environmentIntensity=.72,e.dispose(),this.scene.fog=new Sr(728108,.022),this.camera=new zt(39,9/16,.5,90),this.camera.position.copy(this.camBasePos),this.camera.lookAt(0,.2,.35);const t=new ua(16770749,2.35);t.position.set(8,19,11),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-5e-4,t.shadow.camera.left=-8,t.shadow.camera.right=8,t.shadow.camera.top=10,t.shadow.camera.bottom=-10,this.scene.add(t);const n=new ua(5424383,.72);n.position.set(-9,13,-9),this.scene.add(n);const i=new Du(8964328,793385,.52);this.scene.add(i),this.altarLight=new ws(16765578,5.5,13,1.6),this.altarLight.position.set(0,2.8,-.4),this.scene.add(this.altarLight),this.scene.add(this.stoneRoot,this.realmPropsRoot,this.orbRoot,this.fxRoot,this.aimRoot);const s=()=>{const o=this.shell.getBoundingClientRect();this.renderer.setSize(o.width,o.height,!1),this.camera.aspect=o.width/Math.max(1,o.height),this.camera.updateProjectionMatrix()};window.addEventListener("resize",s),s()}async loadAllAssets(){const e=new O0,t=new lh,n=document.getElementById("loading-fill"),i=document.getElementById("loading-text"),s=[{key:"hero_sword_immortal",h:2.05},{key:"hero_flame_lord",h:2.1},{key:"hero_thunder_daoist",h:2.1},{key:"flying_sword",h:1.18,layFlat:!0},{key:"enemy_demon_soldier",h:1.88},{key:"enemy_demon_cultivator",h:1.94},{key:"enemy_demon_healer",h:1.92},{key:"enemy_heavy_oni",h:2.05},{key:"boss_qiongqi_beast",h:2.95},{key:"boss_demon_lord",h:3.1},{key:"pickup_jade_elixir",h:1.05},{key:"prop_ink_pillar",h:2.15},{key:"env_xianmen_arch",h:5.5}];for(const l of["./ui/shanshui_horizon.png","./ui/shanshui_cinnabar.png"]){const c=t.load(l);c.colorSpace=bt,this.horizonTextures[l]=c}const o=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());for(const l of _n)if(!this.floorTextures[l.floor]){const c=t.load(l.floor);c.colorSpace=bt,c.anisotropy=o,this.floorTextures[l.floor]=c}let a=0;await Promise.all(s.map(async l=>{try{const c=await e.loadAsync(`./models/${l.key}.glb?v=demons1`);let h=!1;c.scene.traverse(d=>{d.isSkinnedMesh&&(h=!0)}),this.modelSkinned[l.key]=h,this.modelCache[l.key]=this.normalizeModel(c.scene,l.h,!!l.layFlat),c.animations&&c.animations.length>0&&(this.modelClips[l.key]=c.animations)}catch(c){console.warn("Model fallback for",l.key,c);const h=new Q(new kt(1,1,1),new ot({color:3705016}));this.modelCache[l.key]=h}a++,n.style.width=`${Math.round(a/s.length*100)}%`,i.textContent=`正在凝聚 3D 仙侠高模 (${a}/${s.length})...`}))}normalizeModel(e,t,n){const i=new Oe,s=new Oe;n&&(s.rotation.x=-Math.PI*.5),s.add(e),i.add(s),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),i.updateMatrixWorld(!0);const o=new Mn().setFromObject(s),a=new R,l=new R;o.getSize(a),o.getCenter(l);const c=n?Math.max(a.x,a.y,a.z,.001):Math.max(a.y,.001),h=t/c;s.scale.setScalar(h);const d=n?l.y:o.min.y;return s.position.set(-l.x*h,-d*h,-l.z*h),i}cloneModel(e){const t=this.modelCache[e];return t?this.modelSkinned[e]||this.modelClips[e]&&this.modelClips[e].length>0?x_(t):t.clone(!0):new Oe}buildArena(){const e=this.floorTextures[_n[0].floor];this.arenaFloorMat=new ot({map:e,bumpMap:e,bumpScale:.045,roughness:.3,metalness:.24,envMapIntensity:1.15});const t=new Q(new vi(xt*2+.5,16.8),this.arenaFloorMat);t.rotation.x=-Math.PI*.5,t.position.set(0,0,-.25),t.receiveShadow=!0,this.scene.add(t);const n=new Q(new vi(48,46),this.cloudSeaMat);n.rotation.x=-Math.PI*.5,n.position.set(0,-.55,-3.5),this.scene.add(n),this.arenaRailMat=new ot({color:1453352,roughness:.28,metalness:.22,envMapIntensity:1.1}),this.arenaTrimMat=new ot({color:14464100,roughness:.24,metalness:.88,envMapIntensity:1.3});const i=this.arenaRailMat,s=this.arenaTrimMat;for(const M of[-1,1]){const y=M*(xt+.28),v=new Q(new kt(.32,.42,16.8),i);v.position.set(y,.18,-.25),this.scene.add(v);const x=new Q(new kt(.08,.47,16.8),s);x.position.set(y-M*.14,.21,-.25),this.scene.add(x);for(const T of[-7.4,-2.4,2.6,6.8]){const A=this.cloneModel("prop_ink_pillar");A.position.set(M*(xt+.48),0,T),A.scale.setScalar(.82),this.scene.add(A)}}const o=new Q(new kt(xt*2+.9,.48,.36),i);o.position.set(0,.22,gn-.55),this.scene.add(o);const a=75;this.spiritMotePos=new Float32Array(a*3);for(let M=0;M<a;M++)this.spiritMotePos[M*3]=(Math.random()-.5)*14,this.spiritMotePos[M*3+1]=.3+Math.random()*6.5,this.spiritMotePos[M*3+2]=-8+Math.random()*15;const l=new Lt;l.setAttribute("position",new Rt(this.spiritMotePos,3));const c=document.createElement("canvas");c.width=32,c.height=32;const h=c.getContext("2d"),d=h.createRadialGradient(16,16,1,16,16,16);d.addColorStop(0,"rgba(255, 252, 224, 1)"),d.addColorStop(.4,"rgba(160, 240, 255, 0.65)"),d.addColorStop(1,"rgba(120, 220, 255, 0)"),h.fillStyle=d,h.fillRect(0,0,32,32);const u=new xu(c),f=new Na({map:u,color:16777215,size:.34,transparent:!0,opacity:.85,blending:yt,depthWrite:!1});this.spiritMotes=new nh(l,f),this.scene.add(this.spiritMotes);const g=new Q(new Jn(52,32,24),this.skyDomeMat);this.scene.add(g),this.bgMat=new Re({visible:!1});const _=new ot({color:15136767,roughness:.9,metalness:0,emissive:3894924,emissiveIntensity:.35,transparent:!0,opacity:.78}),m=new Jn(1,14,12);this.cloudPuffs=[];for(let M=0;M<8;M++){const y=new Oe,x=(M%2===0?-1:1)*(xt+2.2+M%3*.9),T=-7.2+M*1.9;for(let A=0;A<3;A++){const I=new Q(m,_);I.scale.set(1.25-A*.22,.42,.85-A*.14),I.position.set((A-1)*.85,A===1?.16:0,(A-1)*.25),y.add(I)}y.position.set(x,-.35+M%3*.25,T),this.scene.add(y),this.cloudPuffs.push({grp:y,baseX:x,speed:.35+M%3*.15,phase:M*1.3})}const p=this.cloneModel("env_xianmen_arch");p.position.set(0,0,gn-1.25),p.scale.set(.98,.72,.95),this.scene.add(p),this.lanternLights=[];for(const M of[-3.8,3.8]){const y=new ws(16747069,10.5,11,1.5);y.position.set(M,2.3,gn-.85),this.scene.add(y),this.lanternLights.push(y)}this.dangerLine=new Q(new vi(xt*2+.04,.14),new Re({color:16734786,transparent:!0,opacity:.36,blending:yt,depthWrite:!1})),this.dangerLine.rotation.x=-Math.PI*.5,this.dangerLine.position.set(0,.04,ki),this.scene.add(this.dangerLine)}buildHero(){this.heroNode.position.set(0,.02,it),this.heroNode.add(this.heroModel),this.heroModel.add(this.heroModelWrap),this.scene.add(this.heroNode),this.pedestalRing=new Q(new ft(.64,.065,14,40),new Re({color:4048895})),this.pedestalRing.rotation.x=Math.PI*.5,this.pedestalRing.position.set(0,.06,0),this.heroNode.add(this.pedestalRing),this.heroSwordPivot.position.set(0,1.15,0),this.heroNode.add(this.heroSwordPivot),this.heroSwords=[];for(let e=0;e<2;e++){const t=e===0?-1:1,n=this.cloneModel("flying_sword");n.position.set(t*1.18,.12,-.32),n.rotation.y=t*.35,n.scale.setScalar(.56),this.heroSwordPivot.add(n),this.heroSwords.push(n)}this.pedestalLight=new ws(4048895,1.6,4.5,1.8),this.pedestalLight.position.set(0,.28,0),this.heroNode.add(this.pedestalLight)}injectHeroLivingShader(e){e.traverse(t=>{const n=t;if(!n.isMesh||!n.geometry)return;n.geometry.computeBoundingBox();const i=n.geometry.boundingBox,s=i?i.min.y:0,o=i?Math.max(.01,i.max.y-i.min.y):1,a=l=>{const c=l.clone();return c.onBeforeCompile=h=>{h.uniforms.uHeroTime=this.heroAnimUniforms.uHeroTime,h.uniforms.uHeroTwist=this.heroAnimUniforms.uHeroTwist,h.uniforms.uHeroLean=this.heroAnimUniforms.uHeroLean,h.uniforms.uHeroBank=this.heroAnimUniforms.uHeroBank,h.uniforms.uHeroWind=this.heroAnimUniforms.uHeroWind,h.uniforms.uHeroMinY={value:s},h.uniforms.uHeroHeight={value:o},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
              uniform float uHeroTime;
              uniform float uHeroTwist;
              uniform float uHeroLean;
              uniform float uHeroBank;
              uniform float uHeroWind;
              uniform float uHeroMinY;
              uniform float uHeroHeight;`).replace("#include <begin_vertex>",`vec3 transformed = vec3( position );
              float hNorm = clamp((transformed.y - uHeroMinY) / uHeroHeight, 0.0, 1.0);
              float chestMask = sin(clamp((hNorm - 0.38) / 0.46, 0.0, 1.0) * 3.14159);
              transformed.xz *= (1.0 + sin(uHeroTime * 2.8) * 0.024 * chestMask);
              float clothMask = smoothstep(0.08, 0.34, hNorm) * (1.0 - smoothstep(0.68, 0.94, hNorm) * 0.42);
              float wPhase = uHeroTime * (3.6 + uHeroWind * 2.4);
              float windAmp = (0.016 + uHeroWind * 0.036) * clothMask;
              transformed.x += sin(wPhase + transformed.y * 5.0 + transformed.x * 3.0) * windAmp;
              transformed.z += cos(wPhase * 1.15 - transformed.z * 4.5 + transformed.y * 3.5) * windAmp;
              float upperMask = smoothstep(0.16, 0.95, hNorm);
              float twistAng = uHeroTwist * upperMask;
              float ct = cos(twistAng);
              float st = sin(twistAng);
              transformed.xz = vec2(transformed.x * ct - transformed.z * st, transformed.x * st + transformed.z * ct);
              float bendMask = upperMask * upperMask;
              transformed.z += uHeroLean * bendMask * uHeroHeight * 0.24;
              transformed.x += uHeroBank * bendMask * uHeroHeight * 0.24;`)},c.customProgramCacheKey=()=>`hero-living-v1-${s.toFixed(2)}-${o.toFixed(2)}`,c};Array.isArray(n.material)?n.material=n.material.map(a):n.material&&(n.material=a(n.material))})}spawnHeroAfterimage(e,t=.28){const n=new Re({color:e,transparent:!0,opacity:.48,blending:yt,depthWrite:!1}),i=new Q(this.shockwaveGeo,n);i.rotation.x=Math.PI*.5,i.position.set(this.heroNode.position.x,.14,this.heroNode.position.z),i.scale.setScalar(.55),this.fxRoot.add(i),this.fxList.push({node:i,life:t,max:t,update:s=>{const o=.55+s*.65;i.scale.set(o,o,1),n.opacity=.48*(1-s)}})}applyHeroClass(e){for(this.save.heroIdx=e,It(this.save);this.heroModelWrap.children.length>0;)this.heroModelWrap.remove(this.heroModelWrap.children[0]);this.heroMixer&&(this.heroMixer.stopAllAction(),this.heroMixer=null),this.heroActions={},this.heroBones={},this.heroBoneRest={};const t=_t[e],n=this.cloneModel(t.model);n.scale.setScalar(.95),n.rotation.y=t.yaw,n.traverse(s=>{if(s.isBone){const a=s.name.replace(/^mixamorig:?/i,"");this.heroBones[a]=s,this.heroBoneRest[a]=s.rotation.clone()}const o=s;if(o.isMesh&&o.material){const a=l=>{const c=l.clone();return typeof c.roughness=="number"&&(c.roughness=Math.max(.62,c.roughness)),typeof c.metalness=="number"&&(c.metalness=Math.min(.22,c.metalness)),c.envMapIntensity=.42,c};o.material=Array.isArray(o.material)?o.material.map(a):a(o.material)}});const i=this.modelClips[t.model];if(i&&i.length>0){this.heroMixer=new Ju(n);const s=this.heroMixer.clipAction(i[0]);s.play(),this.heroActions.main=s,i.forEach(o=>{this.heroActions[o.name.toLowerCase()]=this.heroMixer.clipAction(o)})}else Object.keys(this.heroBones).length===0&&this.injectHeroLivingShader(n);this.heroModelWrap.add(n),this.pedestalRing.material.color.setHex(t.aura),this.pedestalLight.color.setHex(t.aura),this.applySwordSkin(),this.spawnShockwave(new R(this.heroNode.position.x,.15,it),t.aura,2.2,.45)}updateHeroSkeleton(e,t,n,i){if(Object.keys(this.heroBones).length===0)return;const s=this.elapsed,o={},a=(c,h,d,u)=>{o[c]=[h,d,u]};if(t==="skill"){const c=Math.sin(n*Math.PI);if(this.heroCastSkill==="rain")a("Spine1",-.14*c,0,0),a("Head",-.16*c,0,0),a("RightArm",-.28*c,0,-.68*c),a("RightForeArm",0,-.25*c,-.2*c),a("LeftArm",-.28*c,0,.68*c),a("LeftForeArm",0,.25*c,.2*c);else if(this.heroCastSkill==="freeze")a("Spine1",.12*c,Math.sin(n*Math.PI)*.18,0),a("RightArm",-.62*c,.22*c,-.18*c),a("RightForeArm",0,-.35*c,0),a("LeftArm",-.62*c,-.22*c,.18*c),a("LeftForeArm",0,.35*c,0);else if(this.heroCastSkill==="shatter"){const h=n<.3?-(n/.3)*.7:Math.sin((n-.3)/.7*Math.PI);a("Spine1",h*.22,-h*.16,0),a("RightArm",-.45+h*.68,.15,-.48+h*.5),a("RightForeArm",0,-.32,0),a("LeftArm",.15*h,-.18,.32)}else this.heroCastSkill==="thunder"?(a("Spine1",-.12*c,.16*c,0),a("Head",-.14*c,0,0),a("RightArm",-.22*c,0,-.82*c),a("LeftArm",-.42*c,.32*c,.22*c),a("LeftForeArm",0,.65*c,0)):(a("Spine1",-.1*c,0,0),a("RightArm",-.1,-.18*c,-.62*c),a("LeftArm",-.1,.18*c,.62*c))}else if(t==="fire"){const c=Math.sin(s*3.8)*.035;a("Spine1",.08+i*.12,-.14+i*.24,0),a("Spine2",.06+i*.08,-.12+i*.28,0),a("Head",-.04,.12-i*.18,0),a("RightArm",-.52-i*.28+c,.12+i*.22,-.28-i*.24),a("RightForeArm",0,-.32-i*.18,0),a("LeftArm",-.36+c,.22,.26),a("LeftForeArm",0,.58,0)}else if(t==="aim"){const c=Math.sin(s*3)*.025;a("Spine",.05,-.18,0),a("Spine2",.04,-.2,0),a("Head",-.03,.28,0),a("RightArm",.18+c,-.22,-.34),a("RightForeArm",0,-.45,0),a("LeftArm",-.68+c,.08,.14),a("LeftForeArm",0,.18,0)}else{const c=Math.sin(s*2.1),h=Math.cos(s*1.3);a("Spine1",c*.03,h*.05,0),a("Spine2",c*.025,h*.04,0),a("Head",-c*.02,-h*.07,0),a("RightArm",-.12+c*.035,-.08,-.16+c*.025),a("RightForeArm",0,-.28-c*.035,0),a("LeftArm",-.18-c*.03,.12,.18-c*.025),a("LeftForeArm",0,.4+c*.03,0)}const l=Math.min(1,e*7.5);for(const[c,h]of Object.entries(this.heroBones)){const d=this.heroBoneRest[c];if(!d)continue;const u=o[c]||[0,0,0];h.rotation.x+=(d.x+u[0]-h.rotation.x)*l,h.rotation.y+=(d.y+u[1]-h.rotation.y)*l,h.rotation.z+=(d.z+u[2]-h.rotation.z)*l}}getActiveSwordSkin(){return hr.find(e=>e.id===this.save.equippedSwordSkin)||hr[0]}applySwordSkin(){const e=this.getActiveSwordSkin(),t=e.id===hr[0].id;this.ribbonMat.uniforms.uCore.value.setHex(e.core),this.ribbonMat.uniforms.uPrimary.value.setHex(t?_t[this.save.heroIdx].aura:e.pri)}disposeFxObject(e){e.traverse(t=>{const n=t;if(!n.isMesh)return;n.geometry&&n.geometry!==this.sparkGeo&&n.geometry!==this.shockwaveGeo&&n.geometry!==this.aimDotGeo&&n.geometry!==this.aimReticleGeo&&n.geometry.dispose();const i=Array.isArray(n.material)?n.material:n.material?[n.material]:[];for(const s of i)s&&s!==this.ribbonMat&&s!==this.aimDotMat&&s!==this.aimReticleMat&&s.dispose()})}rebuildRealmProps(e){for(;this.realmPropsRoot.children.length>0;){const n=this.realmPropsRoot.children[0];this.realmPropsRoot.remove(n),this.disposeFxObject(n)}const t=e%_n.length;if(t===1){const n=new ot({color:2625552,roughness:.85,metalness:.15,emissive:2229764}),i=new Re({color:16736804,transparent:!0,opacity:.9});for(const s of[-1,1]){for(const o of[-5.2,.5,4.8]){const a=new Q(new Kn(.95,3.6,6),n);a.position.set(s*(xt+1.9),1.2,o),a.rotation.z=-s*.18,this.realmPropsRoot.add(a)}for(const o of[-4.6,2.2]){const a=new Q(new ln(.42,.25,.5,10),new ot({color:4857106,metalness:.75,roughness:.3}));a.position.set(s*(xt+.82),1.35,o);const l=new Q(new Kn(.32,.85,8),i);l.position.set(s*(xt+.82),1.95,o),l.name="animProp",this.realmPropsRoot.add(a,l)}}}else if(t===2){const n=new Q(new Jn(2.65,24,24),new Re({color:15398655}));n.position.set(0,5.2,gn-4.2),this.realmPropsRoot.add(n);const i=new ot({color:10281727,roughness:.12,metalness:.45,emissive:1458790,transparent:!0,opacity:.88});for(const s of[-1,1])for(const o of[-5.5,-1.2,3.2]){const a=new Q(new gi(.65,0),i);a.scale.set(.8,2.4,.8),a.position.set(s*(xt+1.35),1.6,o),a.name="animProp",this.realmPropsRoot.add(a)}}else if(t===3)for(const n of[-1,1])for(let i=0;i<5;i++){const s=this.cloneModel("flying_sword");s.scale.setScalar(1.35),s.position.set(n*(xt+1.15+i%2*.55),1.4,-6.2+i*2.9),s.rotation.set(Math.PI*.5+.18,n*.45,n*(.28+i%3*.12)),this.realmPropsRoot.add(s)}else if(t===4){const n=new ot({color:16754892,roughness:.35,metalness:.2,emissive:4855341}),i=new Re({color:16769144});for(const s of[-1,1])for(const o of[-5.2,-.4,3.8]){const a=new Oe;a.position.set(s*(xt+1.45),1.1,o),a.name="animProp";for(let c=0;c<6;c++){const h=c*Math.PI*2/6,d=new Q(new Kn(.28,.65,5),n);d.position.set(Math.cos(h)*.32,0,Math.sin(h)*.32),d.rotation.z=-Math.cos(h)*.7,d.rotation.x=Math.sin(h)*.7,a.add(d)}const l=new Q(new Jn(.22,10,10),i);a.add(l),this.realmPropsRoot.add(a)}}else if(t===5){const n=new ot({color:3877980,roughness:.25,metalness:.85,emissive:1969728}),i=new Re({color:13667583});for(const s of[-1,1])for(const o of[-4.8,2.4]){const a=new Q(new ln(.18,.55,3.8,8),n);a.position.set(s*(xt+1.25),1.6,o);const l=new Q(new ft(.62,.05,8,24),i);l.rotation.x=Math.PI*.5,l.position.set(s*(xt+1.25),3.1,o),l.name="animProp",this.realmPropsRoot.add(a,l)}}}applySkin(e){this.save.skinIdx=e%_n.length,It(this.save);const t=_n[this.save.skinIdx],n=this.floorTextures[t.floor];this.arenaFloorMat&&n&&(this.arenaFloorMat.map=n,this.arenaFloorMat.bumpMap=n,this.arenaFloorMat.color.setHex(t.floorTint).multiplyScalar(.74),this.arenaFloorMat.roughness=.44,this.arenaFloorMat.needsUpdate=!0),this.arenaRailMat&&this.arenaRailMat.color.setHex(t.railCol),this.arenaTrimMat&&this.arenaTrimMat.color.setHex(t.trimCol),this.spiritMotes&&this.spiritMotes.material.color.setHex(t.moteCol),this.cloudSeaMat.uniforms.uSkyDeep.value.setRGB(...t.skyDeep),this.cloudSeaMat.uniforms.uCloudTint.value.setRGB(...t.cloudTint),this.skyDomeMat.uniforms.uZenith.value.setRGB(t.skyDeep[0]*1.4,t.skyDeep[1]*1.4,t.skyDeep[2]*1.5),this.skyDomeMat.uniforms.uHorizon.value.setRGB(...t.cloudTint),this.skyDomeMat.uniforms.uGlow.value.setHex(t.lantern),this.scene&&(this.scene.background=new ye(t.skyDeep[0],t.skyDeep[1],t.skyDeep[2]),this.scene.fog instanceof Sr&&this.scene.fog.color.setRGB(t.skyDeep[0]*1.15,t.skyDeep[1]*1.15,t.skyDeep[2]*1.25)),this.altarLight&&this.altarLight.color.setHex(t.lantern),this.rebuildRealmProps(this.save.skinIdx),this.applySwordSkin(),this.bgMat&&this.horizonTextures[t.horizon]&&(this.bgMat.map=this.horizonTextures[t.horizon],this.bgMat.needsUpdate=!0),this.lanternLights.forEach(i=>i.color.setHex(t.lantern)),this.audio.setRealm(e)}bindUI(){const e=document.getElementById("lobby-hero-pills");_t.forEach((h,d)=>{const u=document.createElement("button");u.className="hero-pill",u.textContent=h.zh,u.onclick=()=>{this.lobbySpinYaw=0,this.lobbySpinVel=0,this.applyHeroClass(d),this.audio.playPickup(),this.refreshUI()},e.appendChild(u)}),document.getElementById("btn-hero-prev").onclick=()=>{this.lobbySpinYaw=0,this.lobbySpinVel=0,this.applyHeroClass((this.save.heroIdx+_t.length-1)%_t.length),this.audio.playPickup(),this.refreshUI()},document.getElementById("btn-hero-next").onclick=()=>{this.lobbySpinYaw=0,this.lobbySpinVel=0,this.applyHeroClass((this.save.heroIdx+1)%_t.length),this.audio.playPickup(),this.refreshUI()};const t=document.getElementById("title-overlay");t.addEventListener("pointerdown",h=>{this.phase==="title"&&(h.target.closest("button")||(this.lobbyDragging=!0,this.lobbyLastX=h.clientX,this.lobbySpinVel=0,t.setPointerCapture(h.pointerId)))}),t.addEventListener("pointermove",h=>{if(!this.lobbyDragging||this.phase!=="title")return;const d=h.clientX-this.lobbyLastX;this.lobbyLastX=h.clientX,this.lobbySpinYaw+=d*.014,this.lobbySpinVel=d*.014});const n=()=>{this.lobbyDragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),document.getElementById("btn-lobby-skin").onclick=()=>{this.applySkin((this.save.skinIdx+1)%_n.length),this.audio.playPickup(),this.refreshUI()},document.getElementById("btn-lobby-sound").onclick=()=>{const h=this.audio.toggle();document.getElementById("btn-sound").textContent=h?"律":"静",document.getElementById("btn-lobby-sound").textContent=h?"律":"静"};const i=(h=!1)=>{this.guideFromPause=h,document.getElementById(h?"pause-overlay":"title-overlay").classList.add("hidden"),document.getElementById("guide-overlay").classList.remove("hidden")},s=()=>{document.getElementById("guide-overlay").classList.add("hidden"),document.getElementById(this.guideFromPause?"pause-overlay":"title-overlay").classList.remove("hidden")};document.getElementById("btn-lobby-guide").onclick=()=>i(!1),document.getElementById("btn-pause-guide").onclick=()=>i(!0),document.getElementById("btn-guide-close").onclick=s,document.getElementById("guide-overlay").addEventListener("click",h=>{h.target===h.currentTarget&&s()});const o=()=>{this.langZh=!this.langZh;try{localStorage.setItem("jwcs_lang",this.langZh?"zh":"en")}catch{}this.syncStaticI18n(),this.refreshUI()};document.getElementById("btn-lobby-lang").onclick=o;const a=()=>{this.paused=!1,this.phase="title",this.activeChapter=null,this.lobbySpinYaw=0,this.lobbySpinVel=0,this.isDragging=!1,this.clearAim(),["pause-overlay","relic-overlay","encounter-overlay","guide-overlay","over-overlay","victory-overlay"].forEach(h=>{document.getElementById(h)?.classList.add("hidden")}),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()};document.getElementById("btn-home").onclick=a,document.getElementById("btn-pause").onclick=()=>this.togglePause(),document.getElementById("btn-pause-resume").onclick=()=>this.togglePause(!1),document.getElementById("btn-pause-restart").onclick=()=>{this.paused=!1,document.getElementById("pause-overlay").classList.add("hidden"),this.startGame()},document.getElementById("btn-pause-home").onclick=a,document.getElementById("tab-artifacts").onclick=()=>{this.vaultTab="artifacts",this.renderVaultModal()},document.getElementById("tab-sword-skins").onclick=()=>{this.vaultTab="skins",this.renderVaultModal()},document.getElementById("tab-shop").onclick=()=>{this.vaultTab="shop",this.renderVaultModal()},document.getElementById("btn-lobby-shop").onclick=()=>{this.vaultTab="shop",this.openVault()},document.getElementById("btn-over-revive").onclick=()=>void this.handleReviveAd(),document.getElementById("btn-over-double").onclick=()=>void this.handleDoubleStonesAd(),document.getElementById("btn-relic-reroll").onclick=()=>void this.handleRerollRelicAd(),document.getElementById("btn-skin").onclick=()=>{this.applySkin((this.save.skinIdx+1)%_n.length),this.audio.playPickup(),this.refreshUI()},document.getElementById("btn-sound").onclick=()=>{const h=this.audio.toggle(),d=this.langZh?h?"律":"静":h?"♪":"✕";document.getElementById("btn-sound").textContent=d,document.getElementById("btn-lobby-sound").textContent=d},document.getElementById("btn-lang").onclick=o,document.getElementById("btn-campaign").onclick=()=>this.openCampaign(),document.getElementById("btn-endless").onclick=()=>{this.modeDaily=!1,this.activeChapter=null,this.refreshUI()},document.getElementById("btn-daily").onclick=()=>{this.modeDaily=!0,this.activeChapter=null,this.refreshUI()},document.getElementById("btn-camp-close").onclick=()=>{document.getElementById("campaign-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden")},document.getElementById("btn-vic-home").onclick=()=>{document.getElementById("victory-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.phase="title",this.activeChapter=null,this.refreshUI()},document.getElementById("btn-vic-next").onclick=()=>{document.getElementById("victory-overlay").classList.add("hidden");const h=this.activeChapter?this.activeChapter.id:1,d=Ms.find(u=>u.id===h+1)||Ms[Ms.length-1];this.startChapter(d)},document.getElementById("btn-play").onclick=()=>this.startGame(),document.getElementById("btn-retry").onclick=()=>this.startGame(),document.getElementById("btn-cultivate").onclick=()=>this.openCultivation(),document.getElementById("btn-vault").onclick=()=>this.openVault(),document.getElementById("btn-ach").onclick=()=>this.openAchievements(),document.getElementById("btn-rank").onclick=()=>this.openRank(),document.getElementById("btn-over-cult").onclick=()=>{document.getElementById("over-overlay").classList.add("hidden"),this.openCultivation()},document.getElementById("btn-share").onclick=()=>{const h=_t[this.save.heroIdx],u=`【剑问长生 · ${this.modeDaily?`每日剑阵 ${this.dailyKey}`:"无尽试炼"}】${h.zh}（${$n(this.save,!0)}）突破第 ${this.wave} 劫 · ${this.score} 分 · 最高连斩 ×${this.save.bestCombo}！`;navigator.clipboard?.writeText(u).catch(()=>{});const f=document.getElementById("btn-share");f.textContent="✓ 已复制战绩",setTimeout(()=>{f.textContent="📜 复制战绩"},1800)},document.getElementById("btn-cult-close").onclick=()=>{document.getElementById("cultivate-overlay").classList.add("hidden"),(this.phase==="title"||this.phase==="gameover")&&(document.getElementById("title-overlay").classList.remove("hidden"),this.phase="title"),this.refreshUI()},document.getElementById("btn-vault-close").onclick=()=>{document.getElementById("vault-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()},document.getElementById("btn-rank-close").onclick=()=>{document.getElementById("rank-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden")},document.getElementById("btn-ach-close").onclick=()=>{document.getElementById("ach-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()};const l=[["cultivate-overlay",()=>{document.getElementById("cultivate-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()}],["vault-overlay",()=>{document.getElementById("vault-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()}],["ach-overlay",()=>{document.getElementById("ach-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden"),this.refreshUI()}],["rank-overlay",()=>{document.getElementById("rank-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden")}],["campaign-overlay",()=>{document.getElementById("campaign-overlay").classList.add("hidden"),document.getElementById("title-overlay").classList.remove("hidden")}],["pause-overlay",()=>this.togglePause(!1)]];for(const[h,d]of l)document.getElementById(h).addEventListener("click",u=>{u.target===u.currentTarget&&d()});window.addEventListener("keydown",h=>{if(h.code==="Escape"&&(this.phase==="aiming"||this.phase==="firing")){this.togglePause();return}if(this.paused||this.phase!=="aiming"&&this.phase!=="firing")return;const d=["rain","freeze","shatter","thunder","lotus"];if(h.key>="1"&&h.key<="5")this.usePower(d[Number(h.key)-1]);else if(h.code==="Space"&&this.phase==="firing"){h.preventDefault(),this.speedBoost=!this.speedBoost;const u=document.getElementById("btn-speed");u.textContent=this.speedBoost?"疾速 2.4× ✦":"疾速 2.4×",u.classList.toggle("active",this.speedBoost)}else(h.key==="r"||h.key==="R")&&this.phase==="firing"&&this.recallAll()}),document.getElementById("btn-speed").onclick=()=>{this.speedBoost=!this.speedBoost;const h=document.getElementById("btn-speed");h.textContent=this.speedBoost?"疾速 2.4× ✦":"疾速 2.4×",h.classList.toggle("active",this.speedBoost)},document.getElementById("btn-recall").onclick=()=>this.recallAll(),document.querySelectorAll(".skill-slot").forEach(h=>{h.onclick=()=>{const d=h.dataset.skill;this.usePower(d)}});const c=h=>{const d=this.canvas.getBoundingClientRect(),u=new ve((h.clientX-d.left)/d.width*2-1,-((h.clientY-d.top)/d.height)*2+1);this.raycaster.setFromCamera(u,this.camera);const f=new R;return this.raycaster.ray.intersectPlane(this.boardPlane,f),new ve(f.x,f.z)};this.canvas.addEventListener("pointerdown",h=>{this.phase==="aiming"&&(this.audio.unlockAndStartBgm(this.save.skinIdx),document.getElementById("aim-hint").classList.add("hidden"),this.isDragging=!0,this.canvas.setPointerCapture(h.pointerId),this.updateAim(c(h)))}),this.canvas.addEventListener("pointermove",h=>{!this.isDragging||this.phase!=="aiming"||this.updateAim(c(h))}),this.canvas.addEventListener("pointerup",()=>{this.isDragging&&(this.isDragging=!1,this.clearAim(),document.getElementById("aim-cancel-tip").classList.add("hidden"),this.aimValid&&this.phase==="aiming"&&(this.hasFiredFirstShot=!0,this.haptic(10),this.launchVolley()))}),this.canvas.addEventListener("pointercancel",()=>{this.isDragging&&(this.isDragging=!1,this.aimValid=!1,this.clearAim(),document.getElementById("aim-cancel-tip").classList.add("hidden"))})}haptic(e){try{navigator.vibrate?.(e)}catch{}}openCampaign(){document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("campaign-overlay").classList.remove("hidden");const e=document.getElementById("campaign-list");e.innerHTML="";for(const t of Ms){const n=this.save.clearedChapters.includes(t.id),i=t.id===1||this.save.clearedChapters.includes(t.id-1),s=document.createElement("div");s.className="cult-row",s.innerHTML=`
        <div>
          <div class="c-name">${n?"★ ":""}${this.langZh?t.zh:t.en}</div>
          <div class="c-desc">${this.langZh?t.descZh:t.descEn} · ${this.langZh?"首通":"1st Clear"} ✦+${t.reward}</div>
        </div>
      `;const o=document.createElement("button");o.className=`cult-buy${n?" equipped":""}`,o.disabled=!i,o.textContent=i?n?this.langZh?"重战":"REPLAY":this.langZh?"闯关":"PLAY":this.langZh?"未解锁":"LOCKED",o.onclick=()=>{document.getElementById("campaign-overlay").classList.add("hidden"),this.startChapter(t)},s.appendChild(o),e.appendChild(s)}}startChapter(e){this.activeChapter=e,this.modeDaily=!1,this.applySkin(e.skinIdx),this.startGame()}openAchievements(){document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("ach-overlay").classList.remove("hidden"),this.renderAchievementsModal()}renderAchievementsModal(){document.getElementById("ach-stones").textContent=`✦ ${this.save.spiritStones} ${this.langZh?"灵石":"Stones"}`;const e=document.getElementById("ach-list");e.innerHTML="";for(const t of va){const n=t.check(this.save),i=this.save.claimedAchievements.includes(t.id),s=document.createElement("div");s.className="cult-row",s.innerHTML=`
        <div>
          <div class="c-name">🎖 ${this.langZh?t.zh:t.en}</div>
          <div class="c-desc">${this.langZh?t.descZh:t.descEn}</div>
        </div>
      `;const o=document.createElement("button");o.className=`cult-buy${i?" equipped":""}`,i?(o.textContent=this.langZh?"已领取":"CLAIMED",o.disabled=!0):n?(o.textContent=this.langZh?`✦ +${t.reward} 领取`:`✦ +${t.reward} CLAIM`,o.onclick=()=>{this.save.claimedAchievements.push(t.id),this.save.spiritStones+=t.reward,It(this.save),this.audio.playPickup(),this.renderAchievementsModal(),this.refreshUI()}):(o.textContent=`✦ +${t.reward}`,o.disabled=!0),s.appendChild(o),e.appendChild(s)}}checkAchievementToasts(){for(const e of va)if(!(this.save.claimedAchievements.includes(e.id)||this.notifiedAch.has(e.id))&&e.check(this.save)){this.notifiedAch.add(e.id);const t=document.getElementById("ach-toast");t.textContent=this.langZh?`🎖 达成成就「${e.zh}」· 可领 +${e.reward} 灵石`:`🎖 Unlocked: ${e.en} (+${e.reward} Stones)`,t.classList.remove("hidden"),setTimeout(()=>t.classList.add("hidden"),3200);break}}togglePause(e){if(this.paused=e!==void 0?e:!this.paused,document.getElementById("pause-overlay").classList.toggle("hidden",!this.paused),this.paused){const n=_t[this.save.heroIdx],i=xo.find(a=>a.id===this.save.equippedArtifact)||xo[0],s=this.getActiveSwordSkin(),o=this.getRunRealm(this.runLv);document.getElementById("pause-stats").innerHTML=this.langZh?`
          <div>本局进度：<b>第 ${this.wave} 劫</b> · 真元：<b>♥ ${this.heroHp}/${this.heroMaxHp}</b> · 境界：<b>${o.zh} (Lv.${this.runLv})</b></div>
          <div>修仙流派：<b>${n.zh}</b>（${$n(this.save,!0)}）</div>
          <div>佩带法宝：<b>${i.icon} ${i.zh}</b> · 剑气幻化：<b>${s.zh}</b></div>
          <div>飞剑数量：<b>${this.orbCount}</b> · 基础剑威：<b>${this.baseDmg}</b> · 暴击率：<b>${Math.round(this.critChance*100)}%</b></div>
          <div>穿透率：<b>${Math.round(this.pierceChance*100)}%</b> · 碰壁增伤：<b>+${this.ricochetDmgLvl}</b> · 雷霆/真火：<b>Lv.${this.lightningLvl} / Lv.${this.novaLvl}</b></div>
        `:`
          <div>Run: <b>Wave ${this.wave}</b> · HP: <b>♥ ${this.heroHp}/${this.heroMaxHp}</b> · Realm: <b>${o.en} (Lv.${this.runLv})</b></div>
          <div>Hero: <b>${n.en}</b> (${$n(this.save,!1)})</div>
          <div>Artifact: <b>${i.icon} ${i.en}</b> · Trail: <b>${s.en}</b></div>
          <div>Swords: <b>${this.orbCount}</b> · Base DMG: <b>${this.baseDmg}</b> · Crit: <b>${Math.round(this.critChance*100)}%</b></div>
          <div>Pierce: <b>${Math.round(this.pierceChance*100)}%</b> · Bounce DMG: <b>+${this.ricochetDmgLvl}</b> · Bolt/Fire: <b>Lv.${this.lightningLvl} / Lv.${this.novaLvl}</b></div>
        `}}openVault(){document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("vault-overlay").classList.remove("hidden"),this.renderVaultModal()}renderVaultModal(){document.getElementById("vault-stones").textContent=`✦ ${this.save.spiritStones} ${this.langZh?"灵石":"Stones"}`,document.getElementById("tab-artifacts").classList.toggle("active",this.vaultTab==="artifacts"),document.getElementById("tab-sword-skins").classList.toggle("active",this.vaultTab==="skins"),document.getElementById("tab-shop").classList.toggle("active",this.vaultTab==="shop");const e=document.getElementById("vault-list");if(e.innerHTML="",this.vaultTab==="shop"){const t=document.createElement("div");t.className="shop-card free-ad",t.innerHTML=`
        <div>
          <div class="c-name">🎬 ${this.langZh?"仙缘赐石 · +300 灵石":"Immortal Gift · +300 Stones"}</div>
          <div class="c-desc">${this.save.adFree?this.langZh?"仙尊免广令生效 · 一键免费领取灵石":"Ad-Free Pass active · Instant free claim":this.langZh?"观看一段激励视频，立即获赠 300 灵石":"Watch a short rewarded video for +300 Spirit Stones"}</div>
        </div>
      `;const n=document.createElement("button");n.className="shop-buy free-btn",n.textContent=this.save.adFree?this.langZh?"免广领取":"CLAIM":this.langZh?"看广告领":"WATCH AD",n.onclick=async()=>{n.disabled=!0;const s=await this.monetization.requestReward("free_stones",this.save.adFree,this.langZh);n.disabled=!1,s.granted?(this.save.spiritStones+=300,It(this.save),this.audio.playPickup(),this.showToast(this.langZh?"✦ 获得 +300 灵石！":"✦ Received +300 Spirit Stones!"),this.renderVaultModal(),this.refreshUI()):s.reason&&this.showToast(s.reason)},t.appendChild(n),e.appendChild(t);for(const s of xh){const o=s.id===Ht.PRODUCT_IDS.REMOVE_ADS&&this.save.adFree||s.id===Ht.PRODUCT_IDS.STARTER_PACK&&this.save.starterPackOwned,a=document.createElement("div");a.className=`shop-card${s.id===Ht.PRODUCT_IDS.REMOVE_ADS?" featured":""}`;const l=s.zhBadge?`<span class="shop-badge">${this.langZh?s.zhBadge:s.enBadge}</span>`:"";a.innerHTML=`
          <div>
            <div class="c-name">${s.icon} ${this.langZh?s.zhName:s.enName}${l}</div>
            <div class="c-desc">${this.langZh?s.zhDesc:s.enDesc}</div>
          </div>
        `;const c=document.createElement("button");c.className=`shop-buy${o?" owned":""}`,o?(c.textContent=this.langZh?"已拥有":"OWNED",c.disabled=!0):(c.textContent=this.monetization.getDisplayPrice(s),c.onclick=async()=>{c.disabled=!0;const h=await this.monetization.purchase(s.id,this.langZh);c.disabled=!1,h.ok?(this.applyIapEntitlement(s.id),this.renderVaultModal(),this.refreshUI()):h.message&&this.showToast(h.message)}),a.appendChild(c),e.appendChild(a)}const i=document.createElement("button");i.className="shop-restore-btn",i.textContent=this.langZh?"↻ 恢复已购项目（Restore Purchases）":"↻ Restore Purchases",i.onclick=async()=>{i.disabled=!0;const s=await this.monetization.restorePurchases(this.langZh);i.disabled=!1;for(const o of s.entitledProductIds)this.applyIapEntitlement(o,!0);this.showToast(s.message),this.renderVaultModal(),this.refreshUI()},e.appendChild(i);return}if(this.vaultTab==="skins"){for(const t of hr){const n=this.save.ownedSwordSkins.includes(t.id),i=this.save.equippedSwordSkin===t.id,s=`#${t.spark.toString(16).padStart(6,"0")}`,o=document.createElement("div");o.className="cult-row",o.innerHTML=`
          <div>
            <div class="c-name"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${s};margin-right:6px;box-shadow:0 0 8px ${s};"></span>${this.langZh?t.zh:t.en}</div>
            <div class="c-desc">${this.langZh?t.descZh:t.descEn}</div>
          </div>
        `;const a=document.createElement("button");a.className=`cult-buy${i?" equipped":""}`,i?(a.textContent=this.langZh?"已幻化":"ACTIVE",a.disabled=!0):n?(a.textContent=this.langZh?"启用":"EQUIP",a.onclick=()=>{this.save.equippedSwordSkin=t.id,It(this.save),this.applySwordSkin(),this.audio.playPickup(),this.renderVaultModal()}):(a.textContent=this.langZh?`✦ ${t.cost} 解锁`:`✦ ${t.cost} UNLOCK`,a.disabled=this.save.spiritStones<t.cost,a.onclick=()=>{this.save.spiritStones<t.cost||(this.save.spiritStones-=t.cost,this.save.ownedSwordSkins.push(t.id),this.save.equippedSwordSkin=t.id,It(this.save),this.applySwordSkin(),this.audio.playPickup(),this.renderVaultModal(),this.refreshUI())}),o.appendChild(a),e.appendChild(o)}return}for(const t of xo){const n=this.save.ownedArtifacts.includes(t.id),i=this.save.equippedArtifact===t.id,s=document.createElement("div");s.className="cult-row",s.innerHTML=`
        <div>
          <div class="c-name">${t.icon} ${this.langZh?t.zh:t.en}</div>
          <div class="c-desc">${this.langZh?t.descZh:t.descEn}</div>
        </div>
      `;const o=document.createElement("button");o.className=`cult-buy${i?" equipped":""}`,i?(o.textContent=this.langZh?"已佩带":"EQUIPPED",o.disabled=!0):n?(o.textContent=this.langZh?"佩带":"EQUIP",o.onclick=()=>{this.save.equippedArtifact=t.id,It(this.save),this.audio.playPickup(),this.renderVaultModal(),this.refreshUI()}):(o.textContent=this.langZh?`✦ ${t.cost} 炼化`:`✦ ${t.cost} FORGE`,o.disabled=this.save.spiritStones<t.cost,o.onclick=()=>{this.save.spiritStones<t.cost||(this.save.spiritStones-=t.cost,this.save.ownedArtifacts.push(t.id),this.save.equippedArtifact=t.id,It(this.save),this.audio.playPickup(),this.renderVaultModal(),this.refreshUI())}),s.appendChild(o),e.appendChild(s)}}openRank(){document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("rank-overlay").classList.remove("hidden");const e=document.getElementById("rank-list");if(e.innerHTML="",this.save.leaderboard.length===0){e.innerHTML=`<div class="cult-realm-banner">${this.langZh?"尚无登榜战绩，快去御剑斩妖吧！":"No records yet. Enter the arena!"}</div>`;return}this.save.leaderboard.forEach((t,n)=>{const i=document.createElement("div");i.className="cult-row",i.innerHTML=`
        <div>
          <div class="c-name">#${n+1} ${this.langZh?t.heroZh:_t.find(s=>s.zh===t.heroZh)?.en||t.heroZh} · <span style="color:#fce398">${t.score} ${this.langZh?"分":"PTS"}</span></div>
          <div class="c-desc">${t.daily?this.langZh?"🌐 每日剑阵":"🌐 Daily":this.langZh?"无尽试炼":"Endless"} · ${this.langZh?`第 ${t.wave} 劫 · 最高连斩 ×${t.combo}`:`Wave ${t.wave} · Max ×${t.combo}`} · ${t.date}</div>
        </div>
      `,e.appendChild(i)})}openCultivation(){document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("cultivate-overlay").classList.remove("hidden"),this.renderCultivationModal()}renderCultivationModal(){document.getElementById("cult-stones").textContent=`✦ ${this.save.spiritStones} ${this.langZh?"灵石":"Stones"}`,document.getElementById("cult-realm-banner").textContent=this.langZh?`当前境界：${$n(this.save,!0)} · 永久生效于所有角色`:`Realm: ${$n(this.save,!1)} · Permanent across all runs`;const e=document.getElementById("cult-list");e.innerHTML="";for(const t of _c){const n=this.save.upgrades[t.key],i=xc(t,n),s=n>=t.max,o=document.createElement("div");o.className="cult-row",o.innerHTML=`
        <div>
          <div class="c-name">${this.langZh?t.zh:t.en} <span style="color:#8af0d0;font-size:12px;">Lv.${n}/${t.max}</span></div>
          <div class="c-desc">${this.langZh?t.descZh:t.descEn}</div>
        </div>
      `;const a=document.createElement("button");a.className="cult-buy",a.disabled=s||this.save.spiritStones<i,a.textContent=s?this.langZh?"已圆满":"MAX":this.langZh?`✦ ${i} 突破`:`✦ ${i} UP`,a.onclick=()=>{s||this.save.spiritStones<i||(this.save.spiritStones-=i,this.save.upgrades[t.key]+=1,It(this.save),this.audio.playPickup(),this.renderCultivationModal(),this.refreshUI())},o.appendChild(a),e.appendChild(o)}}startGame(){if(this.audio.unlockAndStartBgm(this.save.skinIdx),this.clearEntities(),this.modeDaily){let s=2166136261;for(const o of`WEB_TAIJI_${this.dailyKey}`)s=Math.imul(s^o.charCodeAt(0),16777619);this.rng.seed(s)}else this.rng.randomize();const e=_t[this.save.heroIdx],t=this.save.upgrades,n=this.save.equippedArtifact;this.wave=1,this.score=0,this.runStonesEarned=0,this.heroMaxHp=5,this.heroHp=5,this.runLv=1,this.runXp=0,this.runXpNext=260,this.pendingLevelUps=0,this.combo=0,this.hitCounter=0,this.firedSeq=0,this.volleyElapsed=0,this.orbCount=e.swords+t.swords,this.baseDmg=e.dmg+t.dmg,this.lightningLvl=e.thunder+(n==="thunder_drum"?1:0),this.novaLvl=n==="crimson_seal"?1:0,this.pierceChance=0,this.critChance=Math.min(.9,e.crit+t.crit*.04+(n==="chaos_urn"?.15:0)),this.twinLaunch=!1,this.ricochetDmgLvl=0,this.frostBiteChance=0,this.qiSurgeMult=1+t.qi*.15,this.giantBladeLvl=n==="giant_jian"?1:0,this.backstabLvl=0,this.swordQi=0,this.activeRelics=[],this.frozenTurns=0,this.lotusCritTurn=!1,this.bossTurnTick=0,this.powers={rain:n==="lotus_fan"?2:1,freeze:0,shatter:0,thunder:0,lotus:0},this.launchX=0,this.nextLaunchX=999,this.speedBoost=!1,this.hasFiredFirstShot=!1,this.revivedThisRun=!1,this.doubledStonesThisRun=!1,this.rerolledThisDraft=!1,this.lobbySpinYaw=0,this.lobbySpinVel=0,this.heroNode.rotation.y=(this.heroNode.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI,this.heroTargetYaw=0;const i=document.getElementById("btn-speed");i&&(i.textContent=this.langZh?"疾速 2.4×":"2.4× Fast",i.classList.remove("active")),this.phase="aiming",document.getElementById("title-overlay").classList.add("hidden"),document.getElementById("over-overlay").classList.add("hidden"),document.getElementById("victory-overlay").classList.add("hidden"),document.getElementById("relic-overlay").classList.add("hidden"),document.getElementById("cultivate-overlay").classList.add("hidden"),document.getElementById("campaign-overlay").classList.add("hidden"),this.spawnWave(1),this.syncStaticI18n(),this.refreshUI()}clearEntities(){this.stones.forEach(e=>{this.stoneRoot.remove(e.node),e.lblEl.remove()}),this.pickups.forEach(e=>{this.stoneRoot.remove(e.node),e.lblEl.remove()}),this.portals.forEach(e=>{this.stoneRoot.remove(e.node),e.lblEl.remove()}),this.spiritArray&&(this.stoneRoot.remove(this.spiritArray.node),this.spiritArray.lblEl.remove(),this.spiritArray=null),this.bumpers.forEach(e=>{this.stoneRoot.remove(e.node),this.disposeFxObject(e.node)}),this.orbs.forEach(e=>{this.orbRoot.remove(e.node),this.fxRoot.remove(e.ribbon),e.ribbon.geometry.dispose()}),this.stones=[],this.pickups=[],this.portals=[],this.bumpers=[],this.orbs=[],this.clearAim()}colToX(e,t=1){return-xt+e*Hi+(t===1?Yn*.5:Yn+Ar*.5)}rowToZ(e){return gn+.8+e*Hi}makeWorldLabel(e,t){const n=document.createElement("div");return n.className=`w-lbl ${e}`,n.textContent=t,this.worldLabels.appendChild(n),n}spawnWave(e){const n=this.activeChapter!==null&&e===this.activeChapter.waves||e%5===0,i=this.activeChapter?this.activeChapter.hpMult:1,s=e<=3?e===1?3:e===2?5:9:e<10?e*2.2+Math.pow(e,1.44)*1.05:e<20?e*2.5+Math.pow(e,1.5)*1.15:e*2.8+Math.pow(e,1.55)*1.22,o=Math.max(3,Math.round(s*i*this.rng.range(.92,1.12))),a=new Set;if(e===6?this.spawnFloatingText(new R(0,2,-1.5),this.langZh?"⚠ 妖潮加剧 · 阵型加密!":"⚠ SWARM INTENSIFIES!","#ff9d5c",!0):e===12?this.spawnFloatingText(new R(0,2,-1.5),this.langZh?"⚠ 妖灯疾射 · 护盾暴增!":"⚠ ELITE BARRAGE!","#ff5e42",!0):e>=20&&e%10===0&&this.spawnFloatingText(new R(0,2,-1.5),this.langZh?"☠ 炼狱天劫 · 妖王降临!":"☠ INFERNAL TRIBULATION!","#ff3b30",!0),n){const y=this.rng.int(0,zi-2);a.add(y),a.add(y+1);const v=4.4+Math.floor(e/10)*.85;this.createMonster(y,2,Math.round(o*v),"boss",!1)}const l=[];for(let y=0;y<zi;y++)a.has(y)||l.push(y);if(l.length>0){const y=this.rng.int(0,l.length-1),v=l.splice(y,1)[0];this.createElixir(v)}if(this.heroHp<this.heroMaxHp&&l.length>0&&(e%3===0||this.heroHp<=2&&this.rng.next()<.55)){const y=this.rng.int(0,l.length-1),v=l.splice(y,1)[0];this.createHealElixir(v)}if(!n&&e%3===0&&l.length>0){const y=this.rng.int(0,l.length-1),v=l.splice(y,1)[0];this.createMonster(v,1,Math.max(4,Math.round(o*.92)),"chest",!1)}const c=e===1?1:e>=12?.45:.68,h=l.length>=2&&this.rng.next()<c?e>=4&&e<15&&this.rng.next()<.3?2:1:0;for(let y=0;y<h&&l.length>0;y++){const v=this.rng.int(0,l.length-1),x=l.splice(v,1)[0],T=e===1?2:Math.max(3,Math.round(o*.45));this.createMonster(x,1,T,"barrel",!1)}const d=n?e>=10?3:2:e>=7?4+(this.rng.next()<.52?1:0):3+(this.rng.next()<.42?1:0),u=Math.min(l.length,d),f=e<4?0:Math.min(.48,.16+(e-4)*.022),g=e<=2?0:e<6?.16:e<12?.2:.24,_=e<=3?0:e<10?.16:.2,m=e<=4?1:2;let p=0,M=0;for(let y=0;y<u;y++){const v=this.rng.int(0,l.length-1),x=l.splice(v,1)[0],T=this.rng.next();let A="golem";T<g&&p<m?(A="bomb",p++):T<g+_&&M<2&&(A="crystal",M++);const I=A==="bomb"?Math.max(3,Math.round(o*.82)):o,E=A==="golem"&&this.rng.next()<f;this.createMonster(x,1,I,A,E)}this.refreshPortals(e),this.refreshSpiritArray(e),this.refreshBumpers(e)}refreshSpiritArray(e){if(this.spiritArray&&e%2===0)return;this.spiritArray&&(this.stoneRoot.remove(this.spiritArray.node),this.spiritArray.lblEl.remove(),this.spiritArray=null);const t=this.rng.range(-xt+1.5,xt-1.5),n=this.rng.range(-.6,2.3),i=new Oe;i.position.set(t,.06,n);const s=new Q(new ft(.76,.045,10,36),new Re({color:4584136,transparent:!0,opacity:.9}));s.rotation.x=Math.PI*.5;const o=new Q(new ft(.46,.035,8,6),new Re({color:16769144,transparent:!0,opacity:.85}));o.rotation.x=Math.PI*.5;const a=new Q(new Ba(.74,24),new Re({color:2023608,transparent:!0,opacity:.16,depthWrite:!1}));a.rotation.x=-Math.PI*.5,i.add(s,o,a),this.stoneRoot.add(i);const l=this.makeWorldLabel("array",this.langZh?"☯ 聚灵阵":"☯ QI ARRAY");this.spiritArray={node:i,outerRing:s,innerRing:o,lblEl:l,x:t,z:n,pulse:0}}refreshBumpers(e){if(this.bumpers.forEach(n=>this.stoneRoot.remove(n.node)),this.bumpers=[],e<4)return;const t=e>=8?2:1;for(let n=0;n<t;n++){const i=t===1?this.rng.range(-2.2,2.2):n===0?-2.4:2.4,s=this.rng.range(.6,2.5),o=new Oe;o.position.set(i,0,s);const a=new Q(new ln(.32,.4,.88,8),new ot({color:868936,roughness:.22,metalness:.55,emissive:402472}));a.position.y=.44;const l=new Q(new ft(.37,.04,8,24),new ot({color:15122019,roughness:.24,metalness:.88,emissive:3877384}));l.rotation.x=Math.PI*.5,l.position.y=.72;const c=new Q(new ft(.48,.032,8,28),new Re({color:5699028,transparent:!0,opacity:.82,blending:yt,depthWrite:!1}));c.rotation.x=Math.PI*.5,c.position.y=.08;const h=new Q(new gi(.18,1),new ot({color:8320998,roughness:.12,metalness:.3,emissive:2537640,emissiveIntensity:.85}));h.position.y=1.06,o.add(a,l,c,h),this.stoneRoot.add(o),this.bumpers.push({node:o,x:i,z:s,r:.44,pulse:0})}}refreshPortals(e){this.portals.forEach(n=>{this.stoneRoot.remove(n.node),n.lblEl.remove()}),this.portals=[];const t=(e<3?1:2)+(this.save.equippedArtifact==="taiji_jade"?1:0);for(let n=0;n<t;n++){const i=n===0?"split":"crit",s=this.rng.range(-xt+1.2,xt-1.2),o=this.rng.range(-1.6,2),a=new Oe;a.position.set(s,.08,o);const l=i==="split"?3727615:16763965,c=new Q(new ft(.52,.055,12,32),new Re({color:l}));c.rotation.x=Math.PI*.5,a.add(c),this.stoneRoot.add(a);const h=this.makeWorldLabel("portal",i==="split"?this.langZh?"分影×2":"SPLIT×2":this.langZh?"暴击×2":"CRIT×2");h.style.color=i==="split"?"#7ef0ff":"#ffe27a",this.portals.push({node:a,ring:c,lblEl:h,x:s,z:o,type:i})}}createMonster(e,t,n,i,s){const o=new Oe,a=this.colToX(e,t),l=this.rowToZ(0);o.position.set(a,.02,this.rowToZ(-1));let c;if(i==="chest"){const f=new Oe,g=new Q(new kt(.98,.68,.78),new ot({color:6035476,roughness:.32,metalness:.42,emissive:2361093}));g.position.y=.36;const _=new Q(new kt(1.04,.22,.84),new ot({color:8004124,roughness:.28,metalness:.5,emissive:2820615}));_.position.y=.8;const m=new ot({color:16240747,roughness:.18,metalness:.92,emissive:5519368}),p=new Q(new kt(.12,.94,.86),m);p.position.set(-.3,.46,0);const M=p.clone();M.position.x=.3;const y=new Q(new gi(.16,0),new Re({color:16770180}));y.position.set(0,.68,.44);const v=new Q(new ft(.62,.032,8,24),new Re({color:16767334,transparent:!0,opacity:.75,blending:yt,depthWrite:!1}));v.rotation.x=Math.PI*.5,v.position.y=.08,f.add(g,_,p,M,y,v),c=f}else if(i==="barrel"){const f=new Oe,g=new Q(new ln(.46,.48,.98,16),new ot({color:12066072,roughness:.34,metalness:.32,emissive:4852488}));g.position.y=.5;const _=new Q(new ft(.48,.045,8,20),new ot({color:16108386,roughness:.22,metalness:.88,emissive:4862470}));_.rotation.x=Math.PI*.5,_.position.y=.24;const m=_.clone();m.position.y=.76;const p=new Q(new ft(.58,.035,8,24),new Re({color:16747563,transparent:!0,opacity:.9}));p.rotation.x=Math.PI*.5,p.position.y=.52,p.name="talismanRing",f.add(g,_,m,p),c=f}else{const f=Math.floor(this.wave/5)%2===1?"boss_qiongqi_beast":"boss_demon_lord",g=i==="boss"?f:i==="bomb"?"enemy_demon_cultivator":i==="crystal"?"enemy_demon_healer":s?"enemy_heavy_oni":"enemy_demon_soldier";c=this.cloneModel(g),c.scale.setScalar(i==="boss"?1.1:s?1.08:1.05),c.rotation.y=-Math.PI*.5;const _=this.save.skinIdx;if(_>0){const m=[16777215,16747622,10281727,7534024],p=[0,3869702,664132,405026];if(c.traverse(M=>{const y=M;if(!y.isMesh||!y.material)return;const v=x=>{const T=x.clone();return T.color&&T.color.multiply(new ye(m[_])),T.emissive&&T.emissive.setHex(p[_]),T};y.material=Array.isArray(y.material)?y.material.map(v):v(y.material)}),i==="boss"||i==="bomb"){const M=_===1?16734758:_===2?8053503:4126132,y=new Q(new ft(i==="boss"?1.05:.56,.045,8,24),new Re({color:M,transparent:!0,opacity:.85}));y.rotation.x=Math.PI*.5,y.position.y=i==="boss"?1.65:1.15,c.add(y)}}}o.add(c);let h=null;s&&(h=new Q(new kt(Yn*.92,.92,.12),new Re({color:4578303,transparent:!0,opacity:.62})),h.position.set(0,.65,Yn*.5),o.add(h)),this.stoneRoot.add(o);const d=i==="boss"?"♛ ":i==="bomb"?"🔥射 ":i==="crystal"?"💚医 ":i==="chest"?"✦ ":i==="barrel"?"💥 ":"",u=this.makeWorldLabel(i,`${d}${n}`);this.stones.push({node:o,model:c,shieldMesh:h,lblEl:u,col:e,row:0,span:t,x:a,z:o.position.z,tz:l,hw:t===1?Yn*.48:Yn+Ar*.45,hd:Yn*.48,hp:n,maxHp:n,kind:i,shielded:s,enraged:!1,charging:!1,staggerHp:0,staggerMax:0,stunned:!1,chargeRing:null,actionCd:i==="bomb"?this.wave>=12?1:2:1,flash:0,bounce:0,frozen:!1})}createElixir(e){const t=new Oe,n=this.colToX(e,1),i=this.rowToZ(0);t.position.set(n,.12,this.rowToZ(-1));const s=this.save.skinIdx;if(s===0){const a=this.cloneModel("pickup_jade_elixir");a.scale.setScalar(.95),t.add(a)}else if(s===1){const a=new Q(new Jn(.38,18,16),new ot({color:16733220,roughness:.18,metalness:.65,emissive:8002052}));a.position.y=.45;const l=new Q(new ft(.52,.045,10,24),new Re({color:16765530}));l.position.y=.45,l.rotation.x=Math.PI*.35,t.add(a,l)}else if(s===2){const a=new Q(new Tr(.36,1),new ot({color:14218495,roughness:.12,metalness:.85,emissive:1989770}));a.position.y=.48;const l=new Q(new ft(.5,.04,10,24),new Re({color:9233151}));l.position.y=.48,l.rotation.x=Math.PI*.5,t.add(a,l)}else{const a=new Q(new gi(.4,0),new ot({color:4125364,roughness:.16,metalness:.72,emissive:741947}));a.position.y=.48,a.scale.set(.85,1.35,.85);const l=new Q(new ft(.5,.035,8,24),new Re({color:8320980}));l.position.y=.48,l.rotation.x=Math.PI*.4,t.add(a,l)}this.stoneRoot.add(t);const o=this.makeWorldLabel("pickup","+1");this.pickups.push({node:t,lblEl:o,x:n,z:t.position.z,tz:i,collected:!1,kind:"sword"})}createHealElixir(e){const t=this.colToX(e,1),n=this.rowToZ(0),i=new Oe;i.position.set(t,.2,n-1.5);const s=new Q(new Tr(.36,1),new ot({color:3732124,roughness:.14,metalness:.35,emissive:1478486,emissiveIntensity:.9}));s.position.y=.5;const o=new Q(new ft(.52,.045,8,28),new Re({color:16741783,transparent:!0,opacity:.95}));o.position.y=.5,o.rotation.x=Math.PI*.35;const a=new Q(new ft(.42,.03,8,24),new Re({color:8323011,transparent:!0,opacity:.9}));a.position.y=.5,a.rotation.y=Math.PI*.4,i.add(s,o,a),this.stoneRoot.add(i);const l=this.makeWorldLabel("pickup","♥+1");l.style.color="#7effc3",l.style.borderColor="rgba(56, 242, 156, 0.75)",this.pickups.push({node:i,lblEl:l,x:t,z:i.position.z,tz:n,collected:!1,kind:"heal"})}spawnFlyingSword(e,t,n=!1,i=!1){const s=this.cloneModel("flying_sword");s.scale.setScalar(i?1.72:n?.78:.96);const o=t?t.clone():new ve(this.launchX,it),a=new R(o.x,.48,o.y);s.position.copy(a),s.rotation.y=Math.atan2(-e.x,-e.y),this.orbRoot.add(s);const l=10,c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),d=[];for(let m=0;m<l;m++){const p=m/(l-1);if(h[m*4]=p,h[m*4+1]=0,h[m*4+2]=p,h[m*4+3]=1,m<l-1){const M=m*2,y=M+1,v=M+2,x=M+3;d.push(M,y,v,y,x,v)}}const u=new Lt;u.setAttribute("position",new Rt(c,3)),u.setAttribute("uv",new Rt(h,2)),u.setIndex(d);const f=new Q(u,this.ribbonMat);f.frustumCulled=!1,this.fxRoot.add(f);const g=Array.from({length:l},()=>a.clone()),_=this.save.equippedArtifact==="lotus_fan"?1.12:1;this.orbs.push({node:s,ribbon:f,ribbonPos:c,trail:g,pos:o,vel:e.clone().normalize().multiplyScalar(Zn*_),active:!0,isClone:n,isGiant:i,overcharged:!1,arrayBoosted:!1,wallBounces:0,sideStall:0,portalsUsed:new Set,pierced:new Set})}updateRibbon(e){const t=e.ribbonPos,n=e.trail.length,i=this.tmpV3,s=this.tmpV3B,o=this.tmpUp;for(let a=0;a<n;a++){const l=e.trail[a];a===0?i.subVectors(e.trail[0],e.trail[1]):i.subVectors(e.trail[a-1],l),i.lengthSq()<1e-4?i.set(0,0,-1):i.normalize(),s.crossVectors(i,o).normalize();const c=a/(n-1),h=(e.isGiant?.42:.24)*(1-c*.85),d=a*6;t[d]=l.x-s.x*h,t[d+1]=l.y+Math.sin(c*Math.PI)*.12,t[d+2]=l.z-s.z*h,t[d+3]=l.x+s.x*h,t[d+4]=l.y-Math.sin(c*Math.PI)*.05,t[d+5]=l.z+s.z*h}e.ribbon.geometry.attributes.position.needsUpdate=!0}spawnSparkBurst(e,t,n=10){const i=new Oe;i.position.copy(e);const s=new Re({color:t,transparent:!0,opacity:1,blending:yt,depthWrite:!1}),o=[];for(let l=0;l<n;l++){const c=new Q(this.sparkGeo,s),h=Math.random()*Math.PI*2,d=2.8+Math.random()*5.6;o.push(new R(Math.cos(h)*d,2.5+Math.random()*5.2,Math.sin(h)*d)),i.add(c)}this.fxRoot.add(i);const a=.44;this.fxList.push({node:i,life:a,max:a,update:(l,c)=>{i.children.forEach((h,d)=>{const u=o[d];u.y-=15*c,h.position.addScaledVector(u,c),h.rotation.x+=9*c,h.rotation.y+=7*c,h.scale.setScalar(Math.max(.05,1-l))}),s.opacity=1-l}})}spawnShockwave(e,t,n=2.4,i=.45){const s=new Re({color:t,transparent:!0,opacity:.9,blending:yt,depthWrite:!1}),o=new Q(this.shockwaveGeo,s);o.rotation.x=Math.PI*.5,o.position.copy(e),o.scale.setScalar(.2),this.fxRoot.add(o),this.fxList.push({node:o,life:i,max:i,update:a=>{const l=.2+(n-.2)*(1-Math.pow(1-a,2.2));o.scale.set(l,l,1),s.opacity=1-a}})}spawnBeam(e,t,n,i=.12,s=.36){const o=new R().subVectors(t,e),a=o.length();if(a<.05)return;const l=new Re({color:n,transparent:!0,opacity:.95,blending:yt,depthWrite:!1}),c=new Q(new ln(i,i,a,8),l);c.position.addVectors(e,t).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new R(0,1,0),o.normalize()),this.fxRoot.add(c),this.fxList.push({node:c,life:s,max:s,update:h=>{const d=Math.max(.05,1-h);c.scale.set(d,1,d),l.opacity=1-h}})}spawnCalligraphyArc(e,t,n,i=.55){const s=new ft(t,.24,8,32,Math.PI*1.4),o=new Q(s,this.ribbonMat);o.rotation.x=Math.PI*.5,o.position.set(e.x,e.y+n,e.z),this.fxRoot.add(o);const a=this.rng.range(-4,4);this.fxList.push({node:o,life:i,max:i,update:(l,c)=>{o.rotation.z+=a*c;const h=.8+l*.5;o.scale.set(h,h,1-l*.6)}})}spawnSwordQiSlash(e,t,n,i){const s=new Oe;s.position.copy(e);const o=Math.atan2(t.x,t.y);s.rotation.y=o;const a=Math.min(4,Math.max(1,i)),l=1.25+a*.48,c=2.6+a*1.35,h=.34+a*.08,d=[],u=(g,_,m,p,M,y,v)=>{const x=new Re({color:p,transparent:!0,opacity:.96,blending:yt,depthWrite:!1,side:Xt});d.push(x);const T=new Q(new ft(g,_,8,28,m),x);T.rotation.x=Math.PI*.5,T.rotation.z=-m*.5+Math.PI*.5;const A=new Oe;A.rotation.z=M,A.position.set(0,v,y),A.add(T),s.add(A)};u(l,.14+a*.035,Math.PI*.82,n,0,0,0),u(l*.96,.055+a*.015,Math.PI*.68,16777215,0,.08,.02),a>=2&&(u(l*1.18,.12,Math.PI*.92,n,.42,-.35,.18),u(l*1.18,.12,Math.PI*.92,n,-.42,-.35,.18)),a>=3&&(u(l*1.48,.16,Math.PI*1.08,16770206,0,-.65,.25),this.spawnShockwave(new R(e.x,.16,e.z),n,3.2+a*.4,.42)),a>=4&&(u(l*1.35,.15,Math.PI*.95,16765522,Math.PI*.5,.1,.45),this.spawnSparkBurst(e,16770206,14)),this.fxRoot.add(s);const f=new R(t.x,0,t.y).normalize();this.fxList.push({node:s,life:h,max:h,update:(g,_)=>{const m=1-Math.pow(1-g,2.1);s.position.copy(e).addScaledVector(f,c*m);const p=.65+m*(.65+a*.18);s.scale.set(p,p*(.95+m*.2),p);const M=g<.25?1:Math.max(0,1-(g-.25)/.75);d.forEach(y=>y.opacity=M*.95),a>=3&&Math.random()<_*28&&this.spawnSparkBurst(s.position.clone(),n,2)}})}spawnFallingSword(e,t,n){const i=new Oe,s=12.5+this.rng.range(0,3.5);i.position.set(e.x,s,e.z);const o=new Re({color:16777215,transparent:!0,opacity:.96,blending:yt,depthWrite:!1}),a=new Re({color:t,transparent:!0,opacity:.85,blending:yt,depthWrite:!1}),l=new Q(new Kn(.11,2.1,4),o);l.rotation.x=Math.PI;const c=new Q(new ln(.06,.22,3.2,6),a);c.position.y=.8;const h=new Q(new kt(.62,.08,.12),a);h.position.y=1.05,i.add(l,c,h),i.visible=!1,this.fxRoot.add(i);const d=.24,u=.34,f=n+d+u;let g=!1;this.fxList.push({node:i,life:f,max:f,update:_=>{const m=_*f;if(m<n)return;i.visible=!0;const p=m-n;if(p<d){const M=p/d;i.position.y=s+(.65-s)*(M*M),o.opacity=1,a.opacity=.9}else{g||(g=!0,i.position.y=.65,this.spawnShockwave(new R(e.x,.14,e.z),t,1.8,.32),this.spawnSparkBurst(new R(e.x,.5,e.z),t,5));const M=(p-d)/u;o.opacity=Math.max(0,1-M),a.opacity=Math.max(0,.85*(1-M))}}})}spawnIceCrystalBurst(e,t=1){const n=new Oe;n.position.set(e.x,.05,e.z);const i=new Re({color:9368319,transparent:!0,opacity:.9,blending:yt,depthWrite:!1}),s=new Re({color:16777215,transparent:!0,opacity:.95,blending:yt,depthWrite:!1});for(let a=0;a<5;a++){const l=a/5*Math.PI*2,c=(a===0?1.85:1.05+a%2*.35)*t,h=(a===0?.24:.16)*t,d=new Q(new Kn(h,c,5),a===0?s:i);d.position.set(a===0?0:Math.cos(l)*.32*t,c*.45,a===0?0:Math.sin(l)*.32*t),a>0&&(d.rotation.z=-Math.cos(l)*.34,d.rotation.x=Math.sin(l)*.34),n.add(d)}n.scale.set(1,.05,1),this.fxRoot.add(n);const o=.78;this.fxList.push({node:n,life:o,max:o,update:a=>{const l=a<.22?a/.22:1;n.scale.set(1,.05+.95*(1-Math.pow(1-l,2.5)),1);const c=a<.55?1:Math.max(0,1-(a-.55)/.45);i.opacity=.88*c,s.opacity=.95*c}})}spawnJaggedLightning(e,t,n=13798655){const i=new Oe,s=new Re({color:16777215,transparent:!0,opacity:1,blending:yt,depthWrite:!1}),o=new Re({color:n,transparent:!0,opacity:.9,blending:yt,depthWrite:!1}),a=(d,u,f,g)=>{const _=new R().subVectors(u,d),m=_.length();if(m<.05)return;const p=new Q(new ln(f,f*.85,m,6),g);p.position.addVectors(d,u).multiplyScalar(.5),p.quaternion.setFromUnitVectors(new R(0,1,0),_.normalize()),i.add(p)},l=8,c=[];for(let d=0;d<=l;d++){const u=d/l,f=new R().lerpVectors(e,t,u);d>0&&d<l&&(f.x+=this.rng.range(-.68,.68),f.z+=this.rng.range(-.55,.55)),c.push(f)}for(let d=0;d<l;d++)if(a(c[d],c[d+1],.075,s),a(c[d],c[d+1],.19,o),d===2||d===4){const u=c[d+1].clone().add(new R(this.rng.range(-1.4,1.4),-1.6,this.rng.range(-1,1)));a(c[d],u,.08,o)}this.fxRoot.add(i);const h=.44;this.fxList.push({node:i,life:h,max:h,update:d=>{const u=Math.sin(d*65)>-.35?1:.35,f=Math.max(0,1-d);s.opacity=f*u,o.opacity=f*.85*u}})}spawnBlazingLotus(e){const t=new Oe;t.position.set(e.x,.25,e.z);const n=new Re({color:16726815,transparent:!0,opacity:.92,blending:yt,depthWrite:!1,side:Xt}),i=new Re({color:16761415,transparent:!0,opacity:.96,blending:yt,depthWrite:!1,side:Xt}),s=new Re({color:16739118,transparent:!0,opacity:.72,blending:yt,depthWrite:!1}),o=[],a=[],l=new Kn(.68,2.35,4);l.scale(1,1,.26),l.translate(0,1.15,0);for(let d=0;d<10;d++){const u=new Oe;u.rotation.y=d/10*Math.PI*2;const f=new Q(l,n);u.add(f),t.add(u),o.push(u)}for(let d=0;d<6;d++){const u=new Oe;u.rotation.y=d/6*Math.PI*2+.3;const f=new Q(l,i);f.scale.setScalar(.72),u.add(f),t.add(u),a.push(u)}const c=new Q(new ln(.75,1.85,11.5,14,1,!0),s);c.position.y=5.5,t.add(c),this.fxRoot.add(t);const h=.92;this.fxList.push({node:t,life:h,max:h,update:(d,u)=>{t.rotation.y+=2.2*u;const f=1-Math.pow(1-Math.min(1,d*2.2),2.5),g=.45+f*1.45;t.scale.set(g,.7+f*.65,g),o.forEach(m=>{m.children[0].rotation.x=.25+f*1.05}),a.forEach(m=>{m.children[0].rotation.x=.15+f*.62}),c.scale.set(.4+d*1.5,1,.4+d*1.5);const _=d<.45?1:Math.max(0,1-(d-.45)/.55);n.opacity=.92*_,i.opacity=.96*_,s.opacity=.68*_}})}spawnFloatingText(e,t,n,i=!1){this.floatLabels.length>=24&&this.floatLabels.shift()?.el.remove();const s=this.makeWorldLabel("float",t);s.style.color=n,s.style.fontSize=i?"24px":"16px",this.floatLabels.push({el:s,pos:e.clone().add(new R(this.rng.range(-.3,.3),.7,0)),life:i?.68:.45,max:i?.68:.45})}ensureAimPool(){if(this.aimDotPool.length===0){for(let e=0;e<56;e++){const t=new Q(this.aimDotGeo,this.aimDotMat);t.visible=!1,this.aimRoot.add(t),this.aimDotPool.push(t)}this.aimReticleMesh=new Q(this.aimReticleGeo,this.aimReticleMat),this.aimReticleMesh.rotation.x=Math.PI*.5,this.aimReticleMesh.visible=!1,this.aimRoot.add(this.aimReticleMesh)}}clearAim(){for(let e=0;e<this.aimDotPool.length;e++)this.aimDotPool[e].visible=!1;this.aimReticleMesh&&(this.aimReticleMesh.visible=!1)}updateAim(e){this.ensureAimPool();const t=e.clone().sub(new ve(this.launchX,it));if(t.y>.45&&t.negate(),t.length()<.42){this.aimValid=!1,this.clearAim(),document.getElementById("aim-cancel-tip").classList.remove("hidden");return}document.getElementById("aim-cancel-tip").classList.add("hidden");let n=Math.atan2(t.y,t.x);n>0&&(n=t.x<0?-Math.PI+.18:-.18),n=Math.max(-Math.PI+.18,Math.min(-.18,n)),this.aimDir.set(Math.cos(n),Math.sin(n)),this.aimValid=!0,this.heroTargetYaw=Math.atan2(-this.aimDir.x,-this.aimDir.y),this.clearAim();const i=[new ve(this.launchX,it)],s=new ve(this.launchX,it),o=this.aimDir.clone();let a=!1,l=null,c=!1,h=!1;const d=.16;for(let g=0;g<120;g++){if(s.addScaledVector(o,d),this.spiritArray){const p=s.x-this.spiritArray.x,M=s.y-this.spiritArray.z;p*p+M*M<.85*.85&&(h=!0)}if(s.x-gt<mn||s.x+gt>qn){if(s.x=Math.max(mn+gt,Math.min(qn-gt,s.x)),l||(l=s.clone()),i.push(s.clone()),a)break;o.x=-o.x,a=!0}else if(s.y-gt<gn-.3){if(s.y=gn-.3+gt,l||(l=s.clone()),i.push(s.clone()),a)break;o.y=-o.y,a=!0}let _=!1;for(const p of this.bumpers){const M=s.x-p.x,y=s.y-p.z,v=gt+p.r,x=M*M+y*y;if(x<v*v&&x>1e-4){const T=Math.sqrt(x),A=M/T,I=y/T;if(s.x=p.x+A*(v+.02),s.y=p.z+I*(v+.02),l||(l=s.clone()),i.push(s.clone()),a)_=!0;else{const E=o.x*A+o.y*I;E<0&&(o.x-=2*E*A,o.y-=2*E*I,o.normalize()),a=!0}break}}if(_)break;let m=!1;for(const p of this.stones){const M=Math.max(p.x-p.hw,Math.min(p.x+p.hw,s.x)),y=Math.max(p.z-p.hd,Math.min(p.z+p.hd,s.y)),v=s.x-M,x=s.y-y,T=v*v+x*x;if(T<gt*gt){if(p.kind==="barrel"&&(c=!0),l||(l=s.clone()),i.push(s.clone()),a)m=!0;else{const A=Math.sqrt(T),I=A===0?0:v/A,E=A===0?-1:x/A,S=gt-A+.02;Math.abs(I)>Math.abs(E)?(o.x=I>0?Math.abs(o.x):-Math.abs(o.x),s.x+=I*S):(o.y=E>0?Math.abs(o.y):-Math.abs(o.y),s.y+=E*S),a=!0}break}}if(m)break}i.push(s.clone());const u=c?16743209:h?4584136:_t[this.save.heroIdx].aura;this.aimDotMat.color.setHex(u),this.aimReticleMat.color.setHex(u);let f=0;for(let g=0;g<i.length-1;g++){const _=this.tmpV3.set(i[g].x,.48,i[g].y),m=this.tmpV3B.set(i[g+1].x,.48,i[g+1].y),p=Math.max(1,Math.floor(_.distanceTo(m)/.52));for(let M=1;M<=p&&!(f>=this.aimDotPool.length);M++){const y=this.aimDotPool[f++];y.position.lerpVectors(_,m,M/p);const v=Math.max(.42,(g===0?1:.78)*(1-f*.012));y.scale.setScalar(v),y.visible=!0}}l&&this.aimReticleMesh&&(this.aimReticleMesh.position.set(l.x,.48,l.y),this.aimReticleMesh.visible=!0)}launchVolley(){this.phase="firing",this.combo=0,this.firedSeq=0,this.volleyElapsed=0,this.speedBoost=!1,this.nextLaunchX=999,this.pendingFire=this.orbCount,this.fireDir.copy(this.aimDir),this.fireTimer=0,this.heroSlashTimer=.55;const e=this.lotusCritTurn?16731438:_t[this.save.heroIdx].aura,t=Math.min(4,1+Math.floor((this.runLv-1)/2)+(this.lotusCritTurn?2:0)+(this.swordQi>=100?1:0));this.spawnSwordQiSlash(new R(this.heroNode.position.x,.95,it-.65),this.fireDir,e,t),this.refreshUI()}recallAll(){this.phase==="firing"&&(this.pendingFire=0,this.orbs.forEach(e=>{e.active&&(e.active=!1,this.orbRoot.remove(e.node),this.fxRoot.remove(e.ribbon),e.ribbon.geometry.dispose())}),this.orbs=[],this.finishTurn())}usePower(e){const t=bo[e];if(t&&this.runLv<t.lv||this.phase!=="aiming"&&this.phase!=="firing"||(this.powers[e]||0)<=0)return;this.powers[e]--,this.save.stats.skillsCast++,It(this.save),this.checkAchievementToasts(),this.audio.playSkill(e),this.haptic(18),this.heroCastSkill=e,this.heroCastTimer=.86;const n=_t[this.save.heroIdx].aura,i=new R(this.heroNode.position.x,.22,it);if(this.spawnShockwave(i,n,3.2,.48),e==="rain"){const s=Math.max(4,Math.round(this.baseDmg*(3.2+this.wave*.5)));this.spawnSwordQiSlash(new R(this.heroNode.position.x,1.1,it-.8),new ve(0,-1),n,2),this.spawnCalligraphyArc(new R(0,.35,-1.2),4.8,1.4,.65);for(let o=0;o<14;o++){const a=mn+.55+(qn-mn-1.1)*(o%7)/6+this.rng.range(-.28,.28),l=this.rng.range(gn+.9,ki-1);this.spawnFallingSword(new R(a,0,l),o%3===0?16770206:n,o*.032)}this.shakeTrauma=.85,[...this.stones].forEach(o=>this.damageStone(o,s,new R(o.x,.7,o.z),!0))}else if(e==="freeze")this.frozenTurns+=2,this.stones.forEach(s=>{s.frozen=!0,this.spawnIceCrystalBurst(new R(s.x,0,s.z),s.span>1?1.45:.95)}),this.spawnIceCrystalBurst(new R(0,0,-.8),1.7),this.spawnShockwave(new R(0,.16,-.8),6744319,6.2,.72),this.spawnShockwave(new R(0,.42,-.8),16777215,4.4,.58),this.spawnSparkBurst(new R(0,1.1,-.8),9368319,18);else if(e==="shatter"){if(this.stones.length>0){const s=Math.max(...this.stones.map(a=>a.row)),o=this.stones.filter(a=>a.row===s);if(o.length>0){const a=o[0].z;this.spawnSwordQiSlash(new R(mn-.6,.95,a),new ve(1,0),16765522,4),this.spawnBeam(new R(mn-.6,.78,a),new R(qn+.6,.78,a),16765522,.28,.48),this.spawnBeam(new R(mn-.6,.85,a),new R(qn+.6,.85,a),16777215,.11,.36),this.spawnShockwave(new R(0,.18,a),16765522,5.8,.6),this.shakeTrauma=.98;const l=Math.max(10,Math.round(this.baseDmg*(7.5+this.wave*1.2)));o.forEach(c=>{this.spawnSparkBurst(new R(c.x,.8,c.z),16765522,10),this.damageStone(c,l,new R(c.x,.7,c.z),!0)})}}}else if(e==="thunder"){const s=[...this.stones].sort((a,l)=>l.hp-a.hp),o=Math.max(7,Math.round(this.baseDmg*(5.5+this.wave*.9)));this.shakeTrauma=.94,this.spawnSwordQiSlash(new R(this.heroNode.position.x,1.25,it-.7),new ve(0,-1),13073919,3),this.spawnShockwave(new R(0,9.5,-1.5),11627519,5.2,.55);for(let a=0;a<Math.min(6,s.length);a++){const l=s[a],c=new R(l.x,.6,l.z);this.spawnJaggedLightning(new R(l.x+this.rng.range(-1.1,1.1),12.5,l.z),c,13073919),this.spawnShockwave(new R(l.x,.16,l.z),13798655,2.8,.48),this.spawnSparkBurst(c,14858495,8),this.spawnFloatingText(c,"天雷!","#e2b8ff",!0),this.damageStone(l,o,c,!0)}}else if(e==="lotus"){this.lotusCritTurn=!0;const s=Math.max(5,Math.round(this.baseDmg*(3.8+this.wave*.65)));this.spawnBlazingLotus(new R(0,0,-.8)),this.spawnSwordQiSlash(new R(this.heroNode.position.x,1.2,it-.7),new ve(0,-1),16731438,4),this.spawnShockwave(new R(0,.2,-.8),16731438,6.8,.72),this.spawnShockwave(new R(0,.45,-.8),16761415,5.2,.6),this.spawnSparkBurst(new R(0,1.5,-.8),16739118,24),this.shakeTrauma=1,[...this.stones].forEach(o=>this.damageStone(o,s,new R(o.x,.7,o.z),!0))}this.phase==="aiming"&&this.stones.length===0&&(this.wave++,this.spawnWave(this.wave)),this.refreshUI()}loop(e){if(this.paused){this.lastTs=e,requestAnimationFrame(x=>this.loop(x));return}const t=Math.min((e-this.lastTs)/1e3,.033);this.lastTs=e,this.hitstopTimer>0&&(this.hitstopTimer=Math.max(0,this.hitstopTimer-t));const n=this.hitstopTimer>0?t*.18:t;if(this.elapsed+=n,this.cloudSeaMat.uniforms.uTime.value=this.elapsed,this.skyDomeMat.uniforms.uTime.value=this.elapsed,this.ribbonMat.uniforms.uTime.value=this.elapsed,this.spiritMotes){const x=_n[this.save.skinIdx].moteVy;for(let T=0;T<this.spiritMotePos.length;T+=3)this.spiritMotePos[T+1]+=n*x,this.spiritMotePos[T]+=Math.sin(this.elapsed*1.3+T)*n*(x<0?.28:.16),x>0&&this.spiritMotePos[T+1]>6.8&&(this.spiritMotePos[T+1]=.3),x<0&&this.spiritMotePos[T+1]<.2&&(this.spiritMotePos[T+1]=6.8);this.spiritMotes.geometry.attributes.position.needsUpdate=!0}const i=this.phase==="title";if(this.stoneRoot.visible=!i,this.altarLight&&(this.altarLight.intensity=4.6+Math.sin(this.elapsed*1.45)*1.65),this.dangerLine&&(this.dangerLine.visible=!i,!i)){const x=this.stones.some(A=>A.z>=ki-Hi*2.1),T=this.dangerLine.material;T.opacity=x?.48+Math.sin(this.elapsed*7.5)*.28:.2+Math.sin(this.elapsed*1.8)*.08}const s=i?this.camLobbyPos:this.camBasePos,o=i?this.tmpLookLobby:this.tmpLookBattle;if(this.shakeTrauma>0&&!i){this.shakeTrauma=Math.max(0,this.shakeTrauma-n*2.8);const x=this.shakeTrauma*this.shakeTrauma*.42;this.camera.position.set(s.x+(Math.random()*2-1)*x,s.y+(Math.random()*2-1)*x*.5,s.z+(Math.random()*2-1)*x)}else this.camera.position.lerp(s,Math.min(1,n*6.5));this.camLookCur.lerp(o,Math.min(1,n*6.5)),this.camera.lookAt(this.camLookCur);const a=_t[this.save.heroIdx].aura,l=this.phase==="firing"&&this.pendingFire===0&&this.nextLaunchX<900?this.nextLaunchX:this.launchX,c=this.heroNode.position.x;this.heroNode.position.x+=(l-this.heroNode.position.x)*Math.min(1,n*11);const h=(this.heroNode.position.x-c)/Math.max(.001,n);if(i)!this.lobbyDragging&&Math.abs(this.lobbySpinVel)>5e-4&&(this.lobbySpinYaw+=this.lobbySpinVel*(n*60),this.lobbySpinVel*=Math.exp(-n*4.5)),this.heroTargetYaw=Math.PI-.15+this.lobbySpinYaw,this.heroNode.rotation.y+=(this.heroTargetYaw-this.heroNode.rotation.y)*Math.min(1,n*15);else{!this.isDragging&&this.phase!=="firing"&&(this.heroTargetYaw=0);const x=(this.heroTargetYaw-this.heroNode.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;this.heroNode.rotation.y+=x*Math.min(1,n*13)}this.pedestalRing.rotation.z=this.elapsed*(this.isDragging?3.8:1.6),this.heroGhostCd>0&&(this.heroGhostCd-=n),Math.abs(h)>2.4&&this.heroGhostCd<=0&&(this.spawnHeroAfterimage(a,.24),this.heroGhostCd=.08);let d=0,u=0,f=Math.max(-.85,Math.min(.85,-h*.16)),g=.45+Math.min(1.6,Math.abs(h)*.25),_=0,m="idle";if(this.heroCastTimer>0){m="skill",this.heroCastTimer=Math.max(0,this.heroCastTimer-n);const x=1-this.heroCastTimer/.86,T=1-Math.pow(1-Math.min(1,x*1.4),3);if(this.heroGhostCd<=0&&x>.08&&x<.78&&(this.spawnHeroAfterimage(a,.3),this.heroGhostCd=.11),this.heroCastSkill==="rain"){const A=Math.sin(x*Math.PI);this.heroModel.position.set(0,A*1.85,0),this.heroModel.rotation.set(A*.18,Math.sin(x*Math.PI*2)*.22,0),u=-A*.55,d=Math.sin(x*Math.PI*2)*.45,g=3.2,_=A*.12-(x>.85?(1-x)*.4:0)}else if(this.heroCastSkill==="freeze"){const A=Math.sin(x*Math.PI);this.heroModel.position.set(0,.18+A*.35,0),this.heroModel.rotation.set(0,T*Math.PI*2,0),d=Math.sin(x*Math.PI*2)*.75,u=A*.35,g=2.4,_=-A*.08}else if(this.heroCastSkill==="shatter")if(x<.24){const A=x/.24;this.heroModel.position.set(0,-A*.08,A*.38),this.heroModel.rotation.set(A*.24,-A*.35,0),u=A*.5,d=-A*.65,_=-A*.12}else{const A=(x-.24)/.76,I=Math.sin(A*Math.PI);this.heroModel.position.set(0,Math.sin(Math.pow(A,.65)*Math.PI)*1.25,-I*1.35),this.heroModel.rotation.set(-I*.35,(1-A)*.45,0),u=-I*.85,d=I*.6,g=3.4,_=I*.16}else if(this.heroCastSkill==="thunder"){const A=Math.sin(x*Math.PI);this.heroModel.position.set(Math.sin(x*42)*.05*A,A*1.35,0),this.heroModel.rotation.set(-.12*A,T*Math.PI*4,0),d=Math.sin(x*28)*.55,g=3.6,_=A*.14}else{const A=Math.sin(x*Math.PI);this.heroModel.position.set(0,A*1.5,-A*.4),this.heroModel.rotation.set(-.14*A,T*Math.PI*3,Math.sin(x*Math.PI*2)*.24),d=Math.cos(x*Math.PI*2)*.7,u=-A*.45,g=3,_=A*.11}}else if(this.phase==="firing"){m="fire",this.heroSlashTimer>0&&(this.heroSlashTimer=Math.max(0,this.heroSlashTimer-n));const x=this.heroSlashTimer>0?1-this.heroSlashTimer/.55:1,T=this.heroSlashTimer>0?Math.sin(x*Math.PI):0,A=Math.sin(this.elapsed*3.2)*.05;this.heroModel.position.x+=(0-this.heroModel.position.x)*Math.min(1,n*8),this.heroModel.position.y+=(.14+T*.14+A-this.heroModel.position.y)*Math.min(1,n*9),this.heroModel.position.z+=(-T*.18-this.heroModel.position.z)*Math.min(1,n*9),this.heroModel.rotation.x+=(-.08-T*.1-this.heroModel.rotation.x)*Math.min(1,n*9),this.heroModel.rotation.y+=(T*.16-this.heroModel.rotation.y)*Math.min(1,n*9),this.heroModel.rotation.z+=(0-this.heroModel.rotation.z)*Math.min(1,n*9),d=T*.35,u=-.18-T*.25,g=1.45,_=T*.05}else if(this.isDragging&&this.aimValid){m="aim";const x=Math.sin(this.elapsed*5.2);this.heroModel.position.x+=(0-this.heroModel.position.x)*Math.min(1,n*10),this.heroModel.position.y+=(.14+.04*x-this.heroModel.position.y)*Math.min(1,n*10),this.heroModel.position.z+=(.22-this.heroModel.position.z)*Math.min(1,n*10),this.heroModel.rotation.x+=(.12-this.heroModel.rotation.x)*Math.min(1,n*10),this.heroModel.rotation.y+=(-.28-this.heroModel.rotation.y)*Math.min(1,n*10),this.heroModel.rotation.z+=(.06-this.heroModel.rotation.z)*Math.min(1,n*10),d=-.58,u=.42,g=1.35,_=-.05+x*.02}else{const x=Math.sin(this.elapsed*2.1),T=Math.cos(this.elapsed*1.45);this.heroModel.position.x+=(T*.05-this.heroModel.position.x)*Math.min(1,n*7),this.heroModel.position.y+=(.08+.08*x-this.heroModel.position.y)*Math.min(1,n*7),this.heroModel.position.z+=(0-this.heroModel.position.z)*Math.min(1,n*7),this.heroModel.rotation.x+=(x*.045-this.heroModel.rotation.x)*Math.min(1,n*7),this.heroModel.rotation.y+=(T*.12-this.heroModel.rotation.y)*Math.min(1,n*6),this.heroModel.rotation.z+=(T*.04-this.heroModel.rotation.z)*Math.min(1,n*7),d=T*.22,u=x*.12,_=x*.025}const p=1+_,M=1/Math.sqrt(Math.max(.72,p));this.heroModel.scale.set(M,p,M);const y=this.heroCastTimer>0?1-this.heroCastTimer/.86:0,v=this.heroSlashTimer>0?Math.sin((1-this.heroSlashTimer/.55)*Math.PI):0;if(this.updateHeroSkeleton(n,m,y,v),this.heroAnimUniforms.uHeroTime.value=this.elapsed,this.heroAnimUniforms.uHeroTwist.value+=(d-this.heroAnimUniforms.uHeroTwist.value)*Math.min(1,n*16),this.heroAnimUniforms.uHeroLean.value+=(u-this.heroAnimUniforms.uHeroLean.value)*Math.min(1,n*16),this.heroAnimUniforms.uHeroBank.value+=(f-this.heroAnimUniforms.uHeroBank.value)*Math.min(1,n*14),this.heroAnimUniforms.uHeroWind.value+=(g-this.heroAnimUniforms.uHeroWind.value)*Math.min(1,n*8),this.heroSwordPivot.position.y=1.15+this.heroModel.position.y*.65,i)this.heroSwordPivot.rotation.y+=(0-this.heroSwordPivot.rotation.y)*Math.min(1,n*8),this.heroSwords.forEach((x,T)=>{const A=T===0?-1:1,I=Math.sin(this.elapsed*2.4+T*Math.PI)*.08;x.position.lerp(this.tmpV3.set(A*1.16,.16+I,.36),Math.min(1,n*10)),x.rotation.y+=(A*.42-x.rotation.y)*Math.min(1,n*10),x.rotation.z+=(-A*.18-x.rotation.z)*Math.min(1,n*10)});else if(m==="aim")this.heroSwordPivot.rotation.y+=(0-this.heroSwordPivot.rotation.y)*Math.min(1,n*10),this.heroSwords.forEach((x,T)=>{const A=T===0?-1:1;x.position.lerp(this.tmpV3.set(A*1.12,.32+Math.sin(this.elapsed*5+T)*.05,.35),Math.min(1,n*12)),x.rotation.y+=(0-x.rotation.y)*Math.min(1,n*12),x.rotation.z+=(-A*.28-x.rotation.z)*Math.min(1,n*12)});else{const x=m==="skill"?7.2:m==="fire"?3.8:1.35,T=m==="skill"?1.55:1.24;this.heroSwordPivot.rotation.y+=n*x,this.heroSwords.forEach((A,I)=>{const E=I*Math.PI,S=Math.sin(this.elapsed*3+I*Math.PI)*.14;A.position.lerp(this.tmpV3.set(Math.cos(E)*T,S,Math.sin(E)*T),Math.min(1,n*10)),A.rotation.y=-E+Math.PI*.5,A.rotation.z+=(0-A.rotation.z)*Math.min(1,n*10)})}for(const x of this.stones){if(x.z+=(x.tz-x.z)*Math.min(1,n*12),x.node.position.z=x.z,x.bounce>0){x.bounce=Math.max(0,x.bounce-n*6.5);const T=1+x.bounce*.14;x.node.scale.set(T,1/T,T)}else x.node.scale.set(1,1,1);if(x.kind==="golem"||x.kind==="bomb"||x.kind==="crystal"||x.kind==="boss"){const T=Math.atan2(this.heroNode.position.x-x.x,Math.max(.8,it-x.z));x.model.rotation.y=-Math.PI*.5+T*.55,(x.kind==="crystal"||x.kind==="bomb")&&(x.model.position.y=.08+Math.sin(this.elapsed*3+x.col)*.07)}if(x.kind==="barrel"){const T=x.model.getObjectByName("talismanRing");T&&(T.rotation.z=this.elapsed*2.8,T.position.y=.52+Math.sin(this.elapsed*5+x.col)*.08)}if(x.chargeRing){x.chargeRing.rotation.z=-this.elapsed*3.4;const T=1+Math.sin(this.elapsed*8)*.12;x.chargeRing.scale.set(T,T,1)}x.flash>0&&(x.flash=Math.max(0,x.flash-n*7.5))}if(this.spiritArray)if(this.spiritArray.outerRing.rotation.z=this.elapsed*1.6,this.spiritArray.innerRing.rotation.z=-this.elapsed*2.5,this.spiritArray.pulse>0){this.spiritArray.pulse=Math.max(0,this.spiritArray.pulse-n*5);const x=1+this.spiritArray.pulse*.25;this.spiritArray.node.scale.set(x,1,x)}else this.spiritArray.node.scale.set(1,1,1);this.arrayTextCd>0&&(this.arrayTextCd=Math.max(0,this.arrayTextCd-n));for(const x of this.pickups)x.collected||(x.z+=(x.tz-x.z)*Math.min(1,n*12),x.node.position.set(x.x,.16+.12*Math.sin(this.elapsed*3.8),x.z),x.node.rotation.y=this.elapsed*2.2);for(const x of this.portals)x.ring.rotation.z=this.elapsed*(x.type==="split"?2.6:-3.2);for(const x of this.bumpers)if(x.pulse>0){x.pulse=Math.max(0,x.pulse-n*6);const T=1+x.pulse*.24;x.node.scale.set(T,1,T)}else x.node.scale.set(1,1,1);for(let x=this.fxList.length-1;x>=0;x--){const T=this.fxList[x];T.life-=n,T.life<=0?(this.fxRoot.remove(T.node),this.disposeFxObject(T.node),this.fxList.splice(x,1)):T.update(1-T.life/T.max,n)}if(this.heroMixer){const x=this.heroCastTimer>0?1.55:this.heroSlashTimer>0?1.35:this.isDragging?.75:.95;this.heroMixer.timeScale=x,this.heroMixer.update(n)}for(const x of this.cloudPuffs)x.grp.position.x=x.baseX+Math.sin(this.elapsed*x.speed+x.phase)*.55,x.grp.position.y=-.35+Math.cos(this.elapsed*x.speed*.8+x.phase)*.14;this.realmPropsRoot.children.forEach((x,T)=>{x.name==="animProp"&&(x.userData.baseY===void 0&&(x.userData.baseY=x.position.y),x.rotation.y+=n*(.9+T%3*.3),x.position.y=x.userData.baseY+Math.sin(this.elapsed*2.5+T)*.16)}),this.phase==="firing"&&this.stepFiring(n),this.uiDirty&&(this.uiDirty=!1,this.refreshUI()),this.renderer.render(this.scene,this.camera),this.projectWorldLabels(n),requestAnimationFrame(x=>this.loop(x))}stepFiring(e){this.volleyElapsed+=e;const t=this.volleyElapsed>6,n=this.speedBoost?2.4:t?1.65:1,i=this.speedBoost||t?5:3,s=e*n/i,o=this.twinLaunch?.044:.058;if(this.pendingFire>0)for(this.fireTimer-=e*n;this.fireTimer<=0&&this.pendingFire>0;){this.fireTimer+=o;const c=this.twinLaunch?Math.min(2,this.pendingFire):1;for(let h=0;h<c;h++){this.firedSeq++;const d=c===2?h===0?-.025:.025:0,u=this.giantBladeLvl>0&&this.firedSeq%5===0,f=this.fireDir.clone().rotateAround(new ve(0,0),d);this.spawnFlyingSword(f,void 0,!1,u),this.pendingFire--}this.pendingFire>0&&this.pendingFire%8===0&&this.spawnCalligraphyArc(new R(this.heroNode.position.x,.72,it-.85),1.45,.12,.26)}const a=[];for(let c=0;c<i;c++)for(const h of this.orbs){if(!h.active)continue;h.pos.addScaledVector(h.vel,s);let d=!1,u=!1;if(h.pos.x-gt<mn?(h.pos.x=mn+gt,h.vel.x=Math.abs(h.vel.x),h.wallBounces=Math.min(5,h.wallBounces+1),d=!0,u=!0):h.pos.x+gt>qn&&(h.pos.x=qn-gt,h.vel.x=-Math.abs(h.vel.x),h.wallBounces=Math.min(5,h.wallBounces+1),d=!0,u=!0),h.pos.y-gt<gn-.3&&(h.pos.y=gn-.3+gt,h.vel.y=Math.abs(h.vel.y),h.wallBounces=Math.min(5,h.wallBounces+1),d=!0,h.sideStall=0),u){h.sideStall++;const f=h.vel.length()||Zn;if(Math.abs(h.vel.y)<f*.22||h.sideStall>=4){const g=h.sideStall>=4||h.vel.y>=0?1:-1;h.vel.y=g*Math.max(Math.abs(h.vel.y),f*.28),h.vel.normalize().multiplyScalar(f),h.sideStall>=4&&(h.sideStall=0)}}if(d&&this.save.heroIdx===2&&this.stones.length>0&&Math.random()<.22){const f=this.stones[this.rng.int(0,this.stones.length-1)],g=new R(h.pos.x,.55,h.pos.y),_=new R(f.x,.85,f.z);this.spawnBeam(g,_,13073919,.07,.22),this.damageStone(f,Math.max(1,this.baseDmg),_,!1)}if(h.pos.y+gt>=it+.35&&h.vel.y>0){h.active=!1,this.nextLaunchX>900&&!h.isClone&&(this.nextLaunchX=h.pos.x),this.orbRoot.remove(h.node),this.fxRoot.remove(h.ribbon),h.ribbon.geometry.dispose();continue}for(const f of this.bumpers){const g=h.pos.x-f.x,_=h.pos.y-f.z,m=g*g+_*_,p=gt+f.r;if(m<p*p&&m>1e-4){const M=Math.sqrt(m),y=g/M,v=_/M,x=h.vel.x*y+h.vel.y*v;if(x<0){h.vel.x-=2*x*y,h.vel.y-=2*x*v;const T=h.vel.length()||Zn;Math.abs(h.vel.y)<T*.24&&(h.vel.y=(h.vel.y>=0?1:-1)*T*.26,h.vel.normalize().multiplyScalar(T)),h.pos.x=f.x+y*(p+.03),h.pos.y=f.z+v*(p+.03),h.wallBounces=Math.min(5,h.wallBounces+1),f.pulse=1,this.addSwordQi(5),this.audio.playPickup(),this.spawnSparkBurst(new R(f.x,.7,f.z),5699028,6)}}}if(this.spiritArray&&!h.arrayBoosted){const f=this.spiritArray,g=h.pos.x-f.x,_=h.pos.y-f.z;if(g*g+_*_<.85*.85){h.arrayBoosted=!0,h.vel.multiplyScalar(1.18);const m=h.vel.length();m>Zn*1.38&&h.vel.multiplyScalar(Zn*1.38/m),f.pulse=1,this.addSwordQi(10),this.audio.playArrayChime(),this.spawnShockwave(new R(f.x,.15,f.z),4584136,1.85,.34),this.arrayTextCd<=0&&(this.arrayTextCd=.55,this.spawnFloatingText(new R(f.x,.9,f.z),this.langZh?"☯ 聚灵增威!":"☯ QI SURGE!","#7ef7d4",!1))}}for(const f of this.portals){if(h.portalsUsed.has(f))continue;const g=h.pos.x-f.x,_=h.pos.y-f.z;g*g+_*_<.66*.66&&(h.portalsUsed.add(f),f.type==="split"&&!h.isClone&&this.orbs.length+a.length<40?(a.push({dir:h.vel.clone().normalize().rotateAround(new ve(0,0),.28),pos:h.pos.clone()}),this.audio.playPickup(),this.spawnShockwave(new R(f.x,.2,f.z),3727615,1.3,.28)):f.type==="crit"&&!h.overcharged&&(h.overcharged=!0,this.spawnShockwave(new R(f.x,.2,f.z),16763965,1.3,.28)))}for(const f of this.pickups){if(f.collected)continue;const g=h.pos.x-f.x,_=h.pos.y-f.z,m=gt+.44;g*g+_*_<m*m&&(f.collected=!0,this.stoneRoot.remove(f.node),f.lblEl.remove(),this.audio.playPickup(),f.kind==="heal"?(this.heroHp<this.heroMaxHp?this.healHero(1,this.langZh?"回春灵丹":"Elixir"):(this.runStonesEarned+=25,this.save.spiritStones+=25,this.spawnFloatingText(new R(f.x,1.1,f.z),"✦ 满元转化 +25 灵石","#ffe078",!1)),this.spawnShockwave(new R(f.x,.35,f.z),3732124,1.75,.38)):(this.orbCount++,this.spawnShockwave(new R(f.x,.35,f.z),5174712,1.4,.32)),this.uiDirty=!0)}for(let f=this.stones.length-1;f>=0;f--){const g=this.stones[f],_=Math.max(g.x-g.hw,Math.min(g.x+g.hw,h.pos.x)),m=Math.max(g.z-g.hd,Math.min(g.z+g.hd,h.pos.y)),p=h.pos.x-_,M=h.pos.y-m,y=p*p+M*M;if(y>=gt*gt){h.pierced.delete(g);continue}const v=Math.sqrt(y),x=v===0?0:p/v,T=v===0?-1:M/v,A=T>.45,I=T<-.35;if(h.isGiant||this.pierceChance>0&&!h.pierced.has(g)&&Math.random()<this.pierceChance)h.pierced.add(g);else{const S=gt-v+.02;Math.abs(x)>Math.abs(T)?(h.vel.x=x>0?Math.abs(h.vel.x):-Math.abs(h.vel.x),h.pos.x+=x*S):(h.vel.y=T>0?Math.abs(h.vel.y):-Math.abs(h.vel.y),h.pos.y+=T*S),Math.abs(h.vel.y)<Zn*.14&&(h.vel.y=(h.vel.y>=0?1:-1)*Zn*.16,h.vel.normalize().multiplyScalar(Zn))}h.sideStall=0,this.applyHit(g,new R(h.pos.x,.55,h.pos.y),h,A,I);break}}for(const c of a)this.spawnFlyingSword(c.dir,c.pos,!0,!1);let l=!1;for(const c of this.orbs){if(!c.active)continue;l=!0;const h=new R(c.pos.x,.48,c.pos.y);c.node.position.copy(h),c.node.rotation.y=Math.atan2(-c.vel.x,-c.vel.y),c.trail.unshift(h),c.trail.length>10&&c.trail.pop(),this.updateRibbon(c)}this.pendingFire===0&&!l&&(this.orbs=[],this.finishTurn())}addSwordQi(e){if(this.swordQi+=e*this.qiSurgeMult,this.swordQi>=100){this.swordQi-=100;const t=["rain","freeze","shatter","thunder","lotus"].filter(i=>this.runLv>=bo[i].lv);let n=t[this.rng.int(0,t.length-1)]||"rain";for(const i of t)if((this.powers[i]||0)===0){n=i;break}this.powers[n]=(this.powers[n]||0)+1,this.audio.playPickup(),this.spawnShockwave(new R(this.heroNode.position.x,.25,it),16768345,3.6,.55),this.spawnFloatingText(new R(this.heroNode.position.x,1.7,it),this.langZh?"剑魂圆满 +1仙法!":"QI FULL +1 SKILL!","#ffe678",!0)}}applyHit(e,t,n,i,s){if(this.combo++,this.combo>this.save.bestCombo&&(this.save.bestCombo=this.combo),this.addSwordQi(this.combo<20?2.4:3.4),e.shielded)if(i&&!n.isGiant){this.audio.playHit(0,!1),this.combo%2===0&&this.spawnFloatingText(t,this.langZh?"护盾格挡":"SHIELDED","#7ee8ff",!1),this.damageStone(e,1,t,!1),this.uiDirty=!0;return}else(s||n.isGiant)&&(e.shielded=!1,this.save.stats.shieldsBroken++,e.shieldMesh&&(e.node.remove(e.shieldMesh),e.shieldMesh=null),this.spawnFloatingText(t,this.langZh?"绕后破盾!":"SHIELD BREAK!","#ffe066",!0),this.spawnShockwave(t,4578303,1.9,.36));const o=n.wallBounces*this.ricochetDmgLvl,a=this.lotusCritTurn||n.overcharged||Math.random()<this.critChance;let l=(this.baseDmg+o)*(n.isGiant?3:1)*(a?2:1);if(n.arrayBoosted&&(l=Math.ceil(l*1.5)),s&&this.backstabLvl>0&&(l*=2),e.kind==="boss"&&e.charging&&e.staggerHp>0&&(e.staggerHp-=l,e.staggerHp<=0)){e.charging=!1,e.stunned=!0,e.chargeRing&&(e.node.remove(e.chargeRing),e.chargeRing=null),this.hitstopTimer=.12,this.shakeTrauma=Math.min(1,this.shakeTrauma+.72),this.audio.playStaggerBreak(),this.haptic([25,35,25]);const d=new R(e.x,1.2,e.z);this.spawnCalligraphyArc(d,3.6,.9,.55),this.spawnShockwave(new R(e.x,.25,e.z),16769126,4.8,.52),this.spawnSparkBurst(d,16769126,22),this.save.spiritStones+=15,this.runStonesEarned+=15,It(this.save),this.spawnFloatingText(new R(e.x,2.3,e.z),this.langZh?"✦ 破绽击破 · 眩晕 +15灵石!":"✦ STAGGER BREAK +15 STONES!","#ffe678",!0);const u=Math.max(6,Math.round(e.maxHp*.12));this.damageStone(e,u,d,!0)}this.audio.playHit(this.combo,a||n.isGiant),this.damageStone(e,l,t,a||n.isGiant),this.save.heroIdx===0&&this.combo%20===0&&this.orbs.length<44&&(this.spawnFlyingSword(new ve(-.22,-.97),new ve(this.heroNode.position.x,it),!0,!1),this.spawnFlyingSword(new ve(.22,-.97),new ve(this.heroNode.position.x,it),!0,!1),this.spawnFloatingText(new R(this.heroNode.position.x,1.6,it),this.langZh?"剑莲生影!":"LOTUS ECHO!","#7ef0ff",!0)),this.save.heroIdx===1&&a&&(this.spawnShockwave(t,16731438,1.85,.26),[...this.stones].forEach(d=>{d!==e&&Math.hypot(d.x-e.x,d.z-e.z)<=1.95&&this.damageStone(d,Math.max(1,Math.ceil(this.baseDmg*.7)),new R(d.x,.7,d.z),!1)})),this.frostBiteChance>0&&!e.frozen&&Math.random()<this.frostBiteChance&&(e.frozen=!0);const c=this.getActiveSwordSkin().spark;n.isGiant?(this.spawnShockwave(t,16766287,2,.34),this.spawnFloatingText(t,this.langZh?`巨剑 ${l}!`:`GIANT ${l}!`,"#ffdd59",!0)):a?(this.spawnShockwave(t,c,1.35,.28),this.spawnFloatingText(t,this.langZh?`暴击 ${l}!`:`CRIT ${l}!`,"#ffe373",!0)):this.combo%3===0&&this.spawnFloatingText(t,`-${l}`,"#e8f4ff",!1);const h={15:"剑气初成!",30:"势如破竹!",50:"万剑归心!",80:"剑道通神!",120:"天下无双!"};h[this.combo]&&(this.spawnFloatingText(new R(0,1.9,-.5),`✦ ${h[this.combo]} ✦`,"#ffe678",!0),this.audio.playPickup()),this.lightningLvl>0&&(this.hitCounter++,this.hitCounter%4===0&&this.triggerLightning(e)),this.uiDirty=!0}damageStone(e,t,n,i){const s=this.stones.indexOf(e);if(s!==-1)if(e.hp-=t,e.flash=1,e.bounce=1,this.score+=t*(e.kind==="boss"?20:e.kind==="crystal"?15:10),this.score>this.save.bestScore&&(this.save.bestScore=this.score),e.hp<=0){this.stones.splice(s,1);const o=new R(e.x,.7,e.z),a=e.kind==="boss";this.stoneRoot.remove(e.node),e.lblEl.remove(),this.audio.playShatter(a),a&&(this.hitstopTimer=.14,this.heroHp<this.heroMaxHp&&this.healHero(1,this.langZh?"斩妖回元":"Boss Slain")),this.shakeTrauma=Math.min(1,this.shakeTrauma+(a?.85:.32));const l=e.kind==="chest";this.save.stats.totalSlays++,a&&this.save.stats.bossSlays++,l&&this.save.stats.chestsBroken++,this.checkAchievementToasts();const c=a?e.enraged?40:25:l?12:2,h=Math.round(c*(this.save.equippedArtifact==="chaos_urn"?1.5:1));this.runStonesEarned+=h,this.save.spiritStones+=h;const d=a?85:l?40:e.kind==="bomb"||e.kind==="crystal"?30:22;if(this.gainRunXp(d),this.spawnSparkBurst(o,a||l?16766287:_t[this.save.heroIdx].aura,a?22:12),a||l){a&&this.spawnCalligraphyArc(o,3.8,1.1,.6),this.spawnShockwave(o,16766287,a?4.6:2.8,.55);const u=["rain","freeze","shatter","thunder","lotus"],f=u[this.rng.int(0,u.length-1)];this.powers[f]=(this.powers[f]||0)+1,l&&this.spawnFloatingText(o,`✦ +${h}灵石 +1仙法!`,"#ffe678",!0)}else this.spawnShockwave(o,_t[this.save.heroIdx].aura,1.8,.35);if(e.kind==="barrel"){this.audio.playExplosion(),this.hitstopTimer=Math.max(this.hitstopTimer,.055),this.shakeTrauma=Math.min(1,this.shakeTrauma+.65),this.haptic(25),this.spawnSparkBurst(o,16743209,18),this.spawnFloatingText(o,this.langZh?"🔥 赤符爆裂!":"🔥 BARREL BLAST!","#ffb347",!0);const u=Math.max(6,Math.round(this.baseDmg*5+this.wave*2.2));this.triggerBlast(o,2.85,u,!0)}else e.kind==="bomb"?this.triggerBlast(o,3.6,Math.max(4,this.baseDmg*4)):this.novaLvl>0&&this.triggerBlast(o,2.8,this.baseDmg*(1+this.novaLvl))}else{e.kind==="boss"&&!e.enraged&&e.hp<=e.maxHp*.5&&(e.enraged=!0,this.spawnShockwave(new R(e.x,.3,e.z),16722463,4.5,.55),this.spawnFloatingText(new R(e.x,2.2,e.z),this.langZh?"♛ 妖尊狂暴!":"♛ BOSS ENRAGED!","#ff5e42",!0));const o=e.kind==="boss"?"♛ ":e.kind==="bomb"?e.actionCd<=1?"⚠射 ":"🔥射 ":e.kind==="crystal"?"💚医 ":e.kind==="chest"?"✦ ":e.kind==="barrel"?"💥 ":"";e.lblEl.textContent=`${o}${e.hp}`,this.spawnSparkBurst(n,_t[this.save.heroIdx].aura,i?8:4)}}getRunRealm(e){return Tc[Math.min(Tc.length-1,Math.max(0,e-1))]}gainRunXp(e){for(this.runXp+=e;this.runXp>=this.runXpNext;){this.runXp-=this.runXpNext,this.runLv++,this.runXpNext=Math.round(this.runXpNext*1.55+90),this.pendingLevelUps=Math.min(1,this.pendingLevelUps+1);const t=this.getRunRealm(this.runLv);t.unlockSkill?this.powers[t.unlockSkill]=(this.powers[t.unlockSkill]||0)+1:this.runLv===6?this.baseDmg+=1:this.runLv===7?["rain","freeze","shatter","thunder","lotus"].forEach(i=>{this.powers[i]=(this.powers[i]||0)+1}):this.runLv===8?this.heroHp=this.heroMaxHp:this.runLv>=9&&(this.orbCount+=3),this.heroHp<this.heroMaxHp&&(this.heroHp=Math.min(this.heroMaxHp,this.heroHp+1)),this.audio.playStaggerBreak(),this.spawnShockwave(new R(this.heroNode.position.x,.25,it),16769126,4.4,.65);const n=t.unlockSkill?` · 解锁【${t.unlockZh}】!`:` · ${t.unlockZh}!`;this.spawnFloatingText(new R(this.heroNode.position.x,2.25,it),this.langZh?`⚡ 突破【${t.zh}】${n}`:`⚡ ${t.en}!`,"#ffe678",!0)}}healHero(e,t){const n=this.heroHp;this.heroHp=Math.min(this.heroMaxHp,this.heroHp+e);const i=this.heroHp-n;i<=0||(this.spawnShockwave(new R(this.heroNode.position.x,.38,it),3732124,3,.48),this.spawnFloatingText(new R(this.heroNode.position.x,2.2,it),`💚 +${i} 真元 · ${t}`,"#7effc3",!0))}damageHero(e,t){this.heroHp=Math.max(0,this.heroHp-e),this.shakeTrauma=Math.min(1,this.shakeTrauma+.78),this.audio.playShatter(!0),this.haptic([35,30,35]);const n=document.getElementById("dmg-flash");n.classList.add("hit"),setTimeout(()=>n.classList.remove("hit"),180),this.spawnShockwave(new R(this.heroNode.position.x,.4,it),16723492,3.2,.42),this.spawnFloatingText(new R(this.heroNode.position.x,2.1,it),`💔 -${e} 真元 · ${t}`,"#ff6b6b",!0)}triggerGameOver(){this.phase="gameover",this.wave>this.save.bestWave&&(this.save.bestWave=this.wave),this.modeDaily&&this.save.stats.dailyRuns++,this.checkAchievementToasts(),vc(this.save,{score:this.score,wave:this.wave,combo:this.save.bestCombo,heroZh:_t[this.save.heroIdx].zh,realmZh:$n(this.save,!0),daily:this.modeDaily,date:this.dailyKey}),this.audio.playShatter(!0),this.refreshUI()}triggerBlast(e,t,n,i=!1){this.spawnShockwave(e,i?16743209:16731446,t*.95,.44),[...this.stones].forEach(s=>{const o=new R(s.x,.7,s.z);if(o.distanceTo(e)<=t){const a=i&&s.kind==="barrel"?s.hp:n;this.damageStone(s,a,o,i)}})}triggerLightning(e){const t=new R(e.x,.85,e.z),n=this.stones.filter(i=>i!==e).sort((i,s)=>(i.x-e.x)**2+(i.z-e.z)**2-((s.x-e.x)**2+(s.z-e.z)**2));for(let i=0;i<Math.min(2,n.length);i++){const s=n[i],o=new R(s.x,.85,s.z);this.spawnBeam(t,o,7395071,.06,.22),this.damageStone(s,Math.max(1,this.baseDmg*this.lightningLvl),o,!1)}}finishTurn(){this.speedBoost=!1;const e=document.getElementById("btn-speed");if(e&&(e.textContent="疾速 2.4×",e.classList.remove("active")),this.lotusCritTurn=!1,this.nextLaunchX<900&&(this.launchX=Math.max(mn+.55,Math.min(qn-.55,this.nextLaunchX))),this.frozenTurns>0)this.frozenTurns--,this.frozenTurns===0&&this.stones.forEach(n=>n.frozen=!1);else{for(const n of this.stones)if(n.stunned)n.stunned=!1,this.spawnFloatingText(new R(n.x,2,n.z),this.langZh?"✦ 眩晕苏醒":"STUN RECOVERED","#ffe27a",!1);else if(n.frozen)n.frozen=!1;else{const i=this.wave>=15&&n.kind==="golem"&&n.hp<n.maxHp*.5&&this.rng.next()<.22?2:1;n.row+=i,n.tz=this.rowToZ(n.row),i===2&&this.spawnFloatingText(new R(n.x,1.8,n.z),this.langZh?"⚠ 狂暴疾进!":"⚠ SURGE!","#ff7a5c",!1)}for(let n=this.pickups.length-1;n>=0;n--){const i=this.pickups[n];i.tz+=Hi,(i.collected||i.tz>=ki)&&(this.stoneRoot.remove(i.node),i.lblEl.remove(),this.pickups.splice(n,1))}}const t=new R(this.heroNode.position.x,.9,it);for(const n of this.stones)if(!(n.frozen||n.stunned)){if(n.kind==="bomb"&&this.wave>=2)if(n.actionCd--,n.actionCd<=0){n.actionCd=2;const i=new R(n.x,.9,n.z);this.spawnBeam(i,t,16726820,.16,.42),this.damageHero(1,this.langZh?"妖灯火矢":"FIREBOLT"),n.lblEl.textContent=`🔥射 ${n.hp}`}else n.lblEl.textContent=`⚠射 ${n.hp}`,this.spawnFloatingText(new R(n.x,1.7,n.z),this.langZh?"⚠ 瞄准主角!":"⚠ AIMING!","#ff9d5c",!1);else if(n.kind==="crystal"&&this.wave>=2){const i=this.stones.filter(s=>s!==n&&s.kind!=="barrel"&&s.kind!=="chest"&&s.hp<s.maxHp).sort((s,o)=>s.hp/s.maxHp-o.hp/o.maxHp).slice(0,2);for(const s of i){const o=Math.max(2,Math.round(s.maxHp*.25));s.hp=Math.min(s.maxHp,s.hp+o),this.spawnBeam(new R(n.x,.9,n.z),new R(s.x,.9,s.z),4584872,.09,.38),this.spawnFloatingText(new R(s.x,1.8,s.z),`💚 +${o}`,"#7ef7be",!1);const a=s.kind==="boss"?"♛ ":s.kind==="bomb"?"🔥射 ":s.kind==="crystal"?"💚医 ":"";s.lblEl.textContent=`${a}${s.hp}`}}}for(const n of this.stones)if(n.kind==="boss"){if(this.bossTurnTick++,this.wave>=10){const i=n.col<zi-2?n.col+1:0;n.col=i,n.x=this.colToX(i,2),n.node.position.x=n.x}if(n.charging){n.charging=!1,n.chargeRing&&(n.node.remove(n.chargeRing),n.chargeRing=null),this.spawnBeam(new R(n.x,1.2,n.z),t,16722463,.24,.5),this.damageHero(1,this.langZh?"妖尊轰击":"BOSS BLAST");const i=Math.max(0,Math.min(zi-1,n.col+(n.col<zi-2?2:-1)));this.createMonster(i,1,Math.max(3,Math.round(this.wave*1.4)),"bomb",!1),this.spawnBeam(new R(n.x,1.2,n.z),new R(this.colToX(i),.8,this.rowToZ(0)),16726831,.14,.45),this.spawnFloatingText(new R(n.x,2,n.z),this.langZh?"♛ 妖印爆发 · 唤灯!":"♛ DEMON BLAST!","#ff6248",!0)}else if(this.bossTurnTick%2===1){n.charging=!0,n.staggerMax=Math.max(10,Math.round(n.maxHp*.24)),n.staggerHp=n.staggerMax;const i=new Q(new ft(1.55,.08,10,36),new Re({color:16758832,transparent:!0,opacity:.92}));i.rotation.x=Math.PI*.5,i.position.y=.28,n.node.add(i),n.chargeRing=i,this.spawnFloatingText(new R(n.x,2.2,n.z),this.langZh?"⚡ 妖印蓄力 · 击破破绽!":"⚡ BOSS CHARGING!","#ffe27a",!0)}break}for(let n=this.stones.length-1;n>=0;n--){const i=this.stones[n];i.tz+i.hd>=ki&&(i.kind==="boss"?(this.damageHero(2,this.langZh?"妖尊破阵":"BOSS BREACH"),i.row=Math.max(0,i.row-2),i.tz=this.rowToZ(i.row)):(i.kind!=="barrel"&&i.kind!=="chest"&&this.damageHero(1,this.langZh?"妖魔冲阵":"BREACH"),this.stoneRoot.remove(i.node),i.lblEl.remove(),this.stones.splice(n,1)))}if(this.heroHp<=0){this.triggerGameOver();return}if(this.activeChapter&&this.wave>=this.activeChapter.waves&&this.stones.length===0){this.phase="victory";const n=this.activeChapter,i=!this.save.clearedChapters.includes(n.id),s=i?n.reward:Math.round(n.reward*.35);i&&this.save.clearedChapters.push(n.id),this.save.spiritStones+=s,this.runStonesEarned+=s,vc(this.save,{score:this.score,wave:this.wave,combo:this.save.bestCombo,heroZh:_t[this.save.heroIdx].zh,realmZh:$n(this.save,!0),daily:!1,date:this.dailyKey}),document.getElementById("lbl-vic-title").textContent=this.langZh?n.zh:n.en,document.getElementById("lbl-vic-score").textContent=String(this.score),document.getElementById("lbl-vic-reward").textContent=this.langZh?`${i?"首通大礼":"通关奖励"} ✦ +${s} 灵石（本局共获 +${this.runStonesEarned}）`:`Clear Bonus ✦ +${s} Spirit Stones`,document.getElementById("btn-vic-next").classList.toggle("hidden",n.id>=Ms.length),document.getElementById("victory-overlay").classList.remove("hidden"),this.audio.playPickup(),this.refreshUI();return}this.wave%5,this.wave++,this.wave>this.save.bestWave&&(this.save.bestWave=this.wave),It(this.save),(!this.activeChapter||this.wave<=this.activeChapter.waves)&&this.spawnWave(this.wave),this.pendingLevelUps>0?(this.pendingLevelUps=0,this.openRelicDraft(!0)):this.wave%12===0&&(!this.activeChapter||this.wave<this.activeChapter.waves)?this.openEncounter():this.phase="aiming",this.refreshUI()}openEncounter(){this.phase="encounter";const e=[{title:"✦ 仙缘奇遇 · 太古剑碑",desc:"雾海深处浮现一座刻满古剑意的石碑，剑意凌厉逼人。",choices:[{head:"⚔ 以血祭剑（高风险高回报）",desc:"场上妖印立刻下移 1 行 → 永久 +5 柄飞剑、基础剑威 +1！",act:()=>{this.orbCount+=5,this.baseDmg+=1,this.stones.forEach(i=>{i.row++,i.tz=this.rowToZ(i.row)})}},{head:"☯ 静心观碑（稳健获益）",desc:"立刻收获 ✦ +25 灵石，并随机补充 +1 次仙法充能。",act:()=>{this.save.spiritStones+=25,this.runStonesEarned+=25;const i=["rain","freeze","shatter","thunder","lotus"],s=i[this.rng.int(0,i.length-1)];this.powers[s]=(this.powers[s]||0)+1,It(this.save)}}]},{title:"✦ 仙缘奇遇 · 悬空丹炉",desc:"一座青铜仙炉飘浮阵中，丹香四溢，似有极品灵丹将成。",choices:[{head:"🔥 开炉夺丹",desc:"永久暴击率 +15%、穿透率 +15%！",act:()=>{this.critChance=Math.min(.92,this.critChance+.15),this.pierceChance=Math.min(.7,this.pierceChance+.15)}},{head:"❄ 寒泉封炉",desc:"全屏妖印冰封 2 回合，且剑魂灵力槽立刻充能 +100%！",act:()=>{this.frozenTurns+=2,this.stones.forEach(i=>i.frozen=!0),this.addSwordQi(100)}}]},{title:"✦ 仙缘奇遇 · 云游剑仙",desc:"白衣剑客踏剑而过，邀你共试一剑。",choices:[{head:"⚡ 联手破阵",desc:"场上所有妖印立刻削减 40% 血量 + 获赠 ✦ +20 灵石！",act:()=>{this.save.spiritStones+=20,this.runStonesEarned+=20,It(this.save),[...this.stones].forEach(i=>this.damageStone(i,Math.max(2,Math.round(i.hp*.4)),new R(i.x,.7,i.z),!0))}},{head:"✦ 讨教仙法",desc:"五大主动仙法全部回复 +1 次充能！",act:()=>{["rain","freeze","shatter","thunder","lotus"].forEach(i=>{this.powers[i]=(this.powers[i]||0)+1})}}]}],t=e[this.rng.int(0,e.length-1)];document.getElementById("enc-title").textContent=t.title,document.getElementById("enc-desc").textContent=t.desc;const n=document.getElementById("enc-choices");n.innerHTML="";for(const i of t.choices){const s=document.createElement("button");s.className="relic-btn",s.innerHTML=`<div class="r-head">${i.head}</div><div class="r-desc">${i.desc}</div>`,s.onclick=()=>{this.audio.playPickup(),i.act(),document.getElementById("encounter-overlay").classList.add("hidden"),this.phase="aiming",this.refreshUI()},n.appendChild(s)}document.getElementById("encounter-overlay").classList.remove("hidden")}getRelicStatDiff(e){const t=this.langZh;return e==="volley"?t?`飞剑 ${this.orbCount} → ${this.orbCount+4}`:`Swords ${this.orbCount} → ${this.orbCount+4}`:e==="heavy"?t?`剑威 ${this.baseDmg} → ${this.baseDmg+1}`:`Base DMG ${this.baseDmg} → ${this.baseDmg+1}`:e==="crit"?t?`暴击 ${Math.round(this.critChance*100)}% → ${Math.min(85,Math.round((this.critChance+.22)*100))}%`:`Crit ${Math.round(this.critChance*100)}% → ${Math.min(85,Math.round((this.critChance+.22)*100))}%`:e==="pierce"?t?`穿透 ${Math.round(this.pierceChance*100)}% → ${Math.min(65,Math.round((this.pierceChance+.18)*100))}%`:`Pierce ${Math.round(this.pierceChance*100)}% → ${Math.min(65,Math.round((this.pierceChance+.18)*100))}%`:e==="twin"?t?`双发模式 + 飞剑 ${this.orbCount} → ${this.orbCount+2}`:`Twin Volley + Swords ${this.orbCount} → ${this.orbCount+2}`:e==="vital_elixir"?t?`真元 ${this.heroHp}/${this.heroMaxHp} → ${Math.min(this.heroMaxHp+1,this.heroHp+2)}/${this.heroMaxHp+1}`:`HP ${this.heroHp}/${this.heroMaxHp} → ${Math.min(this.heroMaxHp+1,this.heroHp+2)}/${this.heroMaxHp+1}`:e==="lightning"?t?`天雷 Lv.${this.lightningLvl} → Lv.${this.lightningLvl+1}`:`Lightning Lv.${this.lightningLvl} → Lv.${this.lightningLvl+1}`:e==="nova"?t?`真火 Lv.${this.novaLvl} → Lv.${this.novaLvl+1}`:`Flame Nova Lv.${this.novaLvl} → Lv.${this.novaLvl+1}`:e==="giant_blade"?t?`巨阙神剑 Lv.${this.giantBladeLvl} → Lv.${this.giantBladeLvl+1}`:`Giant Blade Lv.${this.giantBladeLvl} → Lv.${this.giantBladeLvl+1}`:t?"立刻生效 · 持续整局":"Instant · Lasts Full Run"}openRelicDraft(e=!1,t=!1){this.phase="skill",this.lastDraftFromLevelUp=e,t||(this.rerolledThisDraft=!1);const n=document.getElementById("btn-relic-reroll");n&&(n.disabled=this.rerolledThisDraft,n.classList.toggle("hidden",this.rerolledThisDraft),n.textContent=this.save.adFree?this.langZh?"✦ 免广刷新 3 个仙法":"✦ Free Reroll Relics":this.langZh?"🎬 看广告刷新 3 个仙法":"🎬 Watch Ad · Reroll Relics");const i=this.getRunRealm(this.runLv);document.getElementById("relic-title").textContent=e?this.langZh?`⚡ 突破【${i.zh}】· 择一仙法`:`⚡ ${i.en} · PICK 1`:this.langZh?`♛ 突破第 ${this.wave-1} 劫 · 择一仙法`:`♛ WAVE ${this.wave-1} CLEARED · PICK 1`;const s=document.getElementById("relic-cards");s.innerHTML="";const o=[...z_].filter(l=>l.id!=="vital_elixir"||this.heroHp<this.heroMaxHp);for(let l=o.length-1;l>0;l--){const c=this.rng.int(0,l);[o[l],o[c]]=[o[c],o[l]]}if(this.heroHp<=2){const l=o.findIndex(c=>c.id==="vital_elixir");l>2&&([o[2],o[l]]=[o[l],o[2]])}const a=this.langZh?{rare:"良品",epic:"仙品",legend:"神品"}:{rare:"Rare",epic:"Epic",legend:"Mythic"};for(let l=0;l<Math.min(3,o.length);l++){const c=o[l],h=document.createElement("button");h.className=`relic-btn ${c.rarity}`,h.innerHTML=`
        <div class="r-head">
          <span>${c.icon}  ${this.langZh?c.zh:c.en}</span>
          <span class="r-tag ${c.rarity}">${a[c.rarity]||"仙品"}</span>
        </div>
        <div class="r-desc">${this.langZh?c.dzh:c.den}</div>
        <div class="r-diff">▸ ${this.getRelicStatDiff(c.id)}</div>
      `,h.onclick=()=>{this.audio.playPickup(),this.activeRelics.push(c.icon),c.id==="volley"?this.orbCount+=4:c.id==="heavy"?this.baseDmg+=1:c.id==="lightning"?this.lightningLvl+=1:c.id==="nova"?this.novaLvl+=1:c.id==="pierce"?this.pierceChance=Math.min(.65,this.pierceChance+.18):c.id==="crit"?this.critChance=Math.min(.85,this.critChance+.22):c.id==="twin"?(this.twinLaunch=!0,this.orbCount+=2):c.id==="ricochet_dmg"?this.ricochetDmgLvl+=1:c.id==="frost_bite"?this.frostBiteChance=Math.min(.55,this.frostBiteChance+.18):c.id==="qi_surge"?this.qiSurgeMult+=.65:c.id==="giant_blade"?this.giantBladeLvl+=1:c.id==="backstab"?this.backstabLvl+=1:c.id==="vital_elixir"&&(this.heroMaxHp+=1,this.heroHp=Math.min(this.heroMaxHp,this.heroHp+2)),document.getElementById("relic-overlay").classList.add("hidden"),this.pendingLevelUps>0?(this.pendingLevelUps--,this.openRelicDraft(!0)):this.phase="aiming",this.refreshUI()},s.appendChild(h)}document.getElementById("relic-overlay").classList.remove("hidden")}projectWorldLabels(e){const t=this.shell.clientWidth,n=this.shell.clientHeight,i=this.tmpV3,s=(o,a,l,c)=>{if(i.set(o,a,l).project(this.camera),i.z>1){c.style.display="none";return}c.style.display="block";const h=(i.x*.5+.5)*t,d=(-i.y*.5+.5)*n;c.style.transform=`translate3d(${h.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -50%)`};for(const o of this.stones)s(o.x,o.kind==="boss"?2.15:1.78,o.z,o.lblEl);for(const o of this.pickups)o.collected||s(o.x,1.35,o.z,o.lblEl);for(const o of this.portals)s(o.x,.5,o.z,o.lblEl);this.spiritArray&&s(this.spiritArray.x,.45,this.spiritArray.z,this.spiritArray.lblEl);for(let o=this.floatLabels.length-1;o>=0;o--){const a=this.floatLabels[o];a.life-=e,a.life<=0?(a.el.remove(),this.floatLabels.splice(o,1)):(a.pos.y+=e*1.65,a.el.style.opacity=String(Math.min(1,a.life/a.max*1.4)),s(a.pos.x,a.pos.y,a.pos.z,a.el))}}syncStaticI18n(){const e=this.langZh;document.title=e?"剑问长生 · 3D 修仙御剑肉鸽":"Sword of Immortality · 3D Xianxia Roguelite";const t=(l,c)=>{const h=document.querySelector(l);h&&(h.textContent=c)};t("#btn-campaign",e?"⚔ 秘境闯关":"⚔ Campaign"),t("#btn-endless",e?"无尽试炼":"Endless"),t("#btn-lobby-guide",e?"笈":"?"),t("#btn-home",e?"返":"⌂"),t("#btn-skin",e?"墨":"Map");const n=document.getElementById("btn-sound")?.textContent||"律",i=n==="静"||n==="✕",s=e?i?"静":"律":i?"✕":"♪";t("#btn-sound",s),t("#btn-lobby-sound",s),t("#btn-speed",this.speedBoost?e?"疾速 2.4× ✓":"2.4× ON":e?"疾速 2.4×":"2.4× Fast"),t("#btn-recall",e?"归鞘收剑":"Recall"),t("#aim-cancel-tip",e?"松手取消发射":"Release to Cancel");const o=[["#btn-cultivate > span:last-child","修炼","Cultivate"],["#btn-vault > span:last-child","藏宝阁","Vault"],["#btn-lobby-shop > span:last-child",this.save.adFree?"免广":"仙坊",this.save.adFree?"VIP":"Shop"],["#btn-ach > span:last-child","成就","Feats"],["#btn-rank > span:last-child","琅琊榜","Ranks"]];for(const[l,c,h]of o){const d=document.querySelector(l);d&&d.firstChild&&d.firstChild.nodeType===Node.TEXT_NODE?d.firstChild.textContent=e?c:h:d&&!d.querySelector(".red-dot")&&(d.textContent=e?c:h)}t("#cult-title",e?"☯ 境界修炼 · 灵石破境":"☯ Cultivation · Permanent Upgrades"),t("#btn-cult-close",e?"返回剑台":"Back to Arena"),t("#vault-overlay h2",e?"✦ 藏宝阁 · 仙器与仙坊":"✦ Treasure Vault & Shop"),t("#tab-artifacts",e?"🏺 仙器法宝":"🏺 Artifacts"),t("#tab-sword-skins",e?"✦ 剑气幻化":"✦ Sword Trails"),t("#tab-shop",e?"💎 仙坊特惠":"💎 Shop"),t("#btn-vault-close",e?"返回剑台":"Back to Arena"),t("#campaign-overlay h2",e?"⚔ 秘境闯关 · 五重渡劫":"⚔ Story Campaign · 5 Realms"),t("#btn-camp-close",e?"返回剑台":"Back to Arena"),t("#ach-overlay h2",e?"🎖 仙道成就 · 灵石悬赏":"🎖 Achievements · Spirit Bounties"),t("#btn-ach-close",e?"返回剑台":"Back to Arena"),t("#rank-overlay h2",e?"🏆 琅琊榜 · 仙界战绩":"🏆 Immortal Hall of Fame"),t("#btn-rank-close",e?"返回剑台":"Back to Arena"),t("#pause-overlay h2",e?"⏸ 暂歇调息 · 当前构筑":"⏸ Paused · Current Build"),t("#btn-pause-resume",e?"继续斩妖":"Resume"),t("#btn-pause-restart",e?"重开本局":"Restart"),t("#btn-pause-guide",e?"📜 剑道秘笈":"📜 Codex"),t("#btn-pause-home",e?"返回封面":"Lobby"),t("#over-overlay .over-kicker",e?"劫 数 已 尽":"TRIBULATION FALLEN"),t("#btn-share",e?"📜 复制战绩":"📜 Share Run"),t("#btn-over-cult",e?"☯ 境界突破":"☯ Cultivate"),t("#btn-retry",e?"再 入 剑 阵":"PLAY AGAIN"),t("#victory-overlay .over-kicker",e?"秘 境 通 关 · 渡 劫 成 功":"REALM CONQUERED · VICTORY"),t("#btn-vic-home",e?"返回剑台":"Lobby"),t("#btn-vic-next",e?"下一重秘境":"NEXT REALM"),t("#guide-overlay h2",e?"📜 剑道秘笈 · 破局心法":"📜 Sword Codex · Combat Guide"),t("#btn-guide-close",e?"了然于胸 · 返回":"Got It · Back");const a=document.querySelector("#guide-overlay .guide-list");a&&(a.innerHTML=e?`
          <div class="guide-item"><div class="guide-h">一、借墙绕后 · 破盾连斩</div><div class="guide-p">斜角擦墙将飞剑送入敌阵后方反复弹射，可打出数十连斩，并<b>绕后击碎玄铁重甲妖傀的正面妖盾</b>。</div></div>
          <div class="guide-item"><div class="guide-h">二、集火顺序 · 先杀威胁</div><div class="guide-p">优先秒掉 <b>🔥射 血煞魔修</b>（发火球扣真元）与 <b>💚医 九幽巫祝</b>（给魔众回血）；顺路引爆 <b>💥 赤符桶</b> 触发连锁清屏。</div></div>
          <div class="guide-item"><div class="guide-h">三、阵法借力 · 剑威倍增</div><div class="guide-p">瞄准时让剑路穿过 <b>☯ 聚灵阵</b>（+50% 剑威并加速充能）以及 <b>分影×2 / 暴击×2</b> 法阵，单轮伤害翻倍。</div></div>
          <div class="guide-item"><div class="guide-h">四、破绽打断 · 斩杀双妖王</div><div class="guide-p">第 5/10/15…劫降临 <b>穷奇凶兽 / 血煞魔尊</b>；蓄力时全力集火打破 <b>⚡ 破绽槽</b> 可眩晕 Boss 并爆大量灵石！</div></div>
          <div class="guide-item"><div class="guide-h">五、残血回春 · 留招渡劫</div><div class="guide-p">血量不满时优先吃掉战场 <b>♥+1 回春灵丹</b>；<b>玄冰阵</b>（冻结 2 回合）与 <b>震天印</b>（秒清前排）留作危急救场。</div></div>
          <div class="guide-keys">电脑快捷键：<b>1–5</b> 放仙法 · <b>Space</b> 2.4× 疾速 · <b>R</b> 一键收剑 · <b>Esc</b> 暂停</div>
        `:`
          <div class="guide-item"><div class="guide-h">1. Bank Shots & Shield Break</div><div class="guide-p">Angle shots off side walls behind enemy lines for huge ricochet combos and to <b>shatter Heavy Oni frontal shields from behind</b>.</div></div>
          <div class="guide-item"><div class="guide-h">2. Priority Targets</div><div class="guide-p">Eliminate <b>🔥 Blood Cultivators</b> (fireball shooters) and <b>💚 Demon Shamans</b> (healers) first; detonate <b>💥 Talisman Barrels</b> for AoE clears.</div></div>
          <div class="guide-item"><div class="guide-h">3. Formation Multipliers</div><div class="guide-p">Thread volleys through the <b>☯ Qi Array</b> (+50% DMG & Qi charge) and <b>SPLIT×2 / CRIT×2</b> rings to multiply damage.</div></div>
          <div class="guide-item"><div class="guide-h">4. Boss Stagger Break</div><div class="guide-p">Every 5 waves, <b>Qiongqi Beast / Blood Demon Lord</b> descends. Focus fire during charge-up to break <b>⚡ Stagger</b> for stun & bonus stones!</div></div>
          <div class="guide-item"><div class="guide-h">5. Vitality & Clutch Ultimates</div><div class="guide-p">Collect <b>♥+1 Healing Elixirs</b> when wounded; save <b>Frost Domain</b> (2-turn freeze) and <b>Taiji Shatter</b> (front-row wipe) for emergencies.</div></div>
          <div class="guide-keys">Hotkeys: <b>1–5</b> Cast Skills · <b>Space</b> 2.4× Speed · <b>R</b> Recall · <b>Esc</b> Pause</div>
        `)}refreshUI(){this.shell.classList.toggle("in-lobby",this.phase==="title"),document.getElementById("seal-wave").textContent=this.langZh?`第 ${this.wave} 劫`:`W ${this.wave}`,document.getElementById("lbl-stats").textContent=this.langZh?`飞剑 ${this.orbCount} · 剑威 ${this.baseDmg}`:`SWORDS ${this.orbCount} · DMG ${this.baseDmg}`,document.getElementById("lbl-stones").textContent=`✦ ${this.save.spiritStones} ${this.langZh?"灵石":"Stones"}`,document.getElementById("lobby-stones").textContent=`✦ ${this.save.spiritStones} ${this.langZh?"灵石":"Stones"}`,document.getElementById("lbl-score").textContent=String(this.score),document.getElementById("btn-lang").textContent=this.langZh?"EN":"中",document.getElementById("btn-lobby-lang").textContent=this.langZh?"EN":"中",document.getElementById("realm-badge").textContent=$n(this.save,this.langZh),document.getElementById("lobby-best").textContent=this.langZh?`最高 ${this.save.bestScore} 分 · 突破第 ${this.save.bestWave} 劫`:`Best ${this.save.bestScore} · Wave ${this.save.bestWave}`,document.getElementById("btn-lobby-skin").textContent=`❖ ${this.langZh?_n[this.save.skinIdx].zh:_n[this.save.skinIdx].en}`,document.getElementById("lbl-relics").textContent=this.activeRelics.join(" "),document.getElementById("qi-fill").style.width=`${Math.min(100,this.swordQi)}%`,document.getElementById("lbl-qi").textContent=this.langZh?`剑魂灵力 ${Math.floor(this.swordQi)}%`:`SWORD QI ${Math.floor(this.swordQi)}%`;const e=document.getElementById("lbl-combo"),t=this.phase==="firing"&&this.combo>=25;this.shell.classList.toggle("overdrive",t),this.phase==="firing"&&this.combo>=4?(e.classList.remove("hidden"),e.textContent=`×${this.combo} ${this.combo>=25?this.langZh?"剑意沸腾!":"OVERDRIVE!":this.langZh?"连斩":"COMBO"}`):e.classList.add("hidden");const n=w_(this.save);document.getElementById("ach-dot").classList.toggle("hidden",n===0);const i=_c.some(f=>this.save.upgrades[f.key]<f.max&&this.save.spiritStones>=xc(f,this.save.upgrades[f.key]));document.getElementById("cult-dot").classList.toggle("hidden",!i);const s=this.phase!=="title";if(document.getElementById("run-status-bar").classList.toggle("hidden",!s),s){const f=document.getElementById("hp-pill");f.textContent=`♥ ${this.heroHp}/${this.heroMaxHp}`,f.classList.toggle("low",this.heroHp<=2);const g=this.getRunRealm(this.runLv);document.getElementById("xp-fill").style.width=`${Math.min(100,this.runXp/Math.max(1,this.runXpNext)*100)}%`,document.getElementById("lbl-xp").textContent=this.langZh?`${g.zh} (Lv.${this.runLv}) · 修为 ${this.runXp}/${this.runXpNext}`:`${g.en} Lv.${this.runLv} · ${this.runXp}/${this.runXpNext}`}const o=this.stones.find(f=>f.kind==="boss"),a=document.getElementById("boss-bar-wrap"),l=document.getElementById("boss-stagger-wrap");if(o&&this.phase!=="title"){a.classList.remove("hidden"),a.classList.toggle("enraged",o.enraged||o.charging),document.getElementById("boss-bar-fill").style.width=`${Math.max(0,o.hp/Math.max(1,o.maxHp)*100)}%`;const f=Math.floor(this.wave/5)%2===1,g=f?"穷奇凶兽":"血煞魔尊",_=f?"QIONGQI BEAST":"BLOOD DEMON LORD",m=this.activeChapter?this.langZh?this.activeChapter.bossZh:this.activeChapter.bossEn:this.langZh?g:_,p=o.stunned?this.langZh?"【眩晕】":"[STUNNED] ":o.enraged?this.langZh?"【狂暴】":"[ENRAGED] ":"";document.getElementById("lbl-boss-bar").textContent=`♛ ${p}${m}  ${o.hp} / ${o.maxHp}`,o.charging&&o.staggerMax>0?(l.classList.remove("hidden"),document.getElementById("boss-stagger-fill").style.width=`${Math.max(0,o.staggerHp/o.staggerMax*100)}%`,document.getElementById("lbl-boss-stagger").textContent=this.langZh?`⚡ 妖印蓄力破绽 ${Math.max(0,o.staggerHp)}/${o.staggerMax} · 击破眩晕!`:`⚡ STAGGER ${Math.max(0,o.staggerHp)}/${o.staggerMax} · BREAK TO STUN!`):l.classList.add("hidden")}else a.classList.add("hidden"),l.classList.add("hidden");const c=document.getElementById("aim-hint");c.classList.toggle("hidden",this.phase!=="aiming"||this.hasFiredFirstShot||this.wave>1),c.textContent=this.langZh?"✦ 滑动瞄准 · 借墙弹射引爆 🔥赤符桶 / 穿过 ☯聚灵阵":"✦ Drag to Aim · Bank off walls into 🔥Barrels & ☯Qi Array",document.getElementById("btn-pause").classList.toggle("hidden",this.phase!=="aiming"&&this.phase!=="firing"),document.getElementById("fire-bar").classList.toggle("hidden",this.phase!=="firing");const h=this.phase==="aiming"||this.phase==="firing",d={rain:this.langZh?"万剑归宗":"Swords",freeze:this.langZh?"玄冰阵":"Frost",shatter:this.langZh?"震天印":"Taiji",thunder:this.langZh?"九霄天雷":"Thunder",lotus:this.langZh?"赤莲焚天":"Lotus"};document.querySelectorAll(".skill-slot").forEach(f=>{const g=f.dataset.skill,_=bo[g],m=_&&this.runLv<_.lv,p=this.powers[g]||0;f.disabled=m||!h||p<=0,f.querySelector(".badge").textContent=m?"🔒":String(p),f.querySelector(".skill-cap").textContent=m?this.langZh?`${_.realmZh}解锁`:`Lv.${_.lv}`:d[g]});const u=_t[this.save.heroIdx];if(document.querySelectorAll("#lobby-hero-pills .hero-pill").forEach((f,g)=>{f.classList.toggle("active",g===this.save.heroIdx),f.textContent=this.langZh?_t[g].zh:_t[g].en}),document.getElementById("hero-passive-tip").textContent=this.langZh?u.passiveZh:u.passiveEn,document.getElementById("btn-endless").classList.toggle("active",!this.modeDaily),document.getElementById("btn-daily").classList.toggle("active",this.modeDaily),document.getElementById("btn-daily").textContent=this.langZh?"每日剑阵":"Daily",document.getElementById("btn-play").textContent=this.langZh?this.modeDaily?"挑 战 今 日":"御 剑 开 战":"ENTER ARENA",this.phase==="gameover"){document.getElementById("over-overlay").classList.remove("hidden"),document.getElementById("lbl-over-score").textContent=String(this.score),document.getElementById("lbl-over-sub").textContent=this.langZh?`突破第 ${this.wave} 劫 · 最高分 ${this.save.bestScore} · 最高连斩 ×${this.save.bestCombo}`:`Wave ${this.wave} · Best ${this.save.bestScore} · Max Combo ×${this.save.bestCombo}`,document.getElementById("lbl-over-reward").textContent=this.langZh?`本局斩妖收获 ✦ +${this.runStonesEarned} 灵石（可用于境界突破）`:`Earned ✦ +${this.runStonesEarned} Spirit Stones`;const f=document.getElementById("btn-over-revive");f&&(f.disabled=this.revivedThisRun,f.classList.toggle("hidden",this.revivedThisRun),f.textContent=this.save.adFree?this.langZh?"♥ 免广满血复活":"♥ Free Full Revive":this.langZh?"♥ 看广告满血复活":"♥ Watch Ad · Revive");const g=document.getElementById("btn-over-double");if(g){const _=this.doubledStonesThisRun||this.runStonesEarned<=0;g.disabled=_,g.classList.toggle("hidden",_),g.textContent=this.save.adFree?this.langZh?`✦ 免广灵石 ×2 (+${this.runStonesEarned})`:`✦ Free 2× Stones (+${this.runStonesEarned})`:this.langZh?`✦ 看广告灵石 ×2 (+${this.runStonesEarned})`:"✦ Watch Ad · 2× Stones"}}}showToast(e){const t=document.getElementById("ach-toast");t&&(t.textContent=e,t.classList.remove("hidden"),clearTimeout(t._tid),t._tid=window.setTimeout(()=>t.classList.add("hidden"),2600))}applyIapEntitlement(e,t=!1){e===Ht.PRODUCT_IDS.REMOVE_ADS?(this.save.adFree=!0,t||this.showToast(this.langZh?"👑 仙尊免广令已激活！全福利一键免广秒领":"👑 Immortal Ad-Free Pass Activated!")):e===Ht.PRODUCT_IDS.STARTER_PACK?(this.save.starterPackOwned||(this.save.starterPackOwned=!0,this.save.spiritStones+=1e4,this.save.ownedSwordSkins.includes("crimson_flame")||this.save.ownedSwordSkins.push("crimson_flame"),this.save.ownedArtifacts.includes("crimson_seal")||this.save.ownedArtifacts.push("crimson_seal"),this.save.equippedSwordSkin="crimson_flame",this.applySwordSkin()),t||this.showToast(this.langZh?"🔥 赤霄新手包已到账！+10,000 灵石 & 炎印":"🔥 Crimson Starter Pack Unlocked! +10,000 Stones")):e===Ht.PRODUCT_IDS.STONES_50K&&(this.save.spiritStones+=5e4,t||this.showToast(this.langZh?"💎 大乘灵石宝匣已到账！+50,000 灵石":"💎 +50,000 Spirit Stones Added!")),It(this.save),this.syncStaticI18n(),this.audio.playPickup()}async handleReviveAd(){if(this.revivedThisRun||this.phase!=="gameover")return;const e=document.getElementById("btn-over-revive");e&&(e.disabled=!0);const t=await this.monetization.requestReward("revive",this.save.adFree,this.langZh);if(!t.granted){e&&(e.disabled=!1),t.reason&&this.showToast(t.reason);return}this.revivedThisRun=!0,this.heroHp=this.heroMaxHp;const n=ki-Hi*2.1;this.stones.filter(s=>s.z>=n&&s.kind!=="boss").forEach(s=>this.damageStone(s,s.hp+999,new R(s.x,.8,s.z),!1)),this.stones.forEach(s=>{s.kind==="boss"&&s.z>=n&&(s.row=Math.max(0,s.row-2),s.z=this.rowToZ(s.row),s.node.position.z=s.z)}),this.spawnShockwave(new R(this.heroNode.position.x,.5,it),5174712,5.5,.55),document.getElementById("over-overlay").classList.add("hidden"),this.phase="aiming",this.audio.playPickup(),this.showToast(this.langZh?"♥ 真元重燃 · 满血复活！":"♥ Full Vitality Restored!"),this.refreshUI()}async handleDoubleStonesAd(){if(this.doubledStonesThisRun||this.runStonesEarned<=0)return;const e=document.getElementById("btn-over-double");e&&(e.disabled=!0);const t=await this.monetization.requestReward("double_stones",this.save.adFree,this.langZh);if(!t.granted){e&&(e.disabled=!1),t.reason&&this.showToast(t.reason);return}this.doubledStonesThisRun=!0;const n=this.runStonesEarned;this.save.spiritStones+=n,this.runStonesEarned+=n,It(this.save),this.audio.playPickup(),this.showToast(this.langZh?`✦ 灵石翻倍！额外获得 +${n} 灵石`:`✦ 2× Stones! +${n} Bonus Spirit Stones`),this.refreshUI()}async handleRerollRelicAd(){if(this.rerolledThisDraft||this.phase!=="skill")return;const e=document.getElementById("btn-relic-reroll");e&&(e.disabled=!0);const t=await this.monetization.requestReward("reroll_relic",this.save.adFree,this.langZh);if(!t.granted){e&&(e.disabled=!1),t.reason&&this.showToast(t.reason);return}this.rerolledThisDraft=!0,this.audio.playPickup(),this.openRelicDraft(this.lastDraftFromLevelUp,!0)}}new V_().init();export{wr as C,Va as W,yo as _,Pr as r};

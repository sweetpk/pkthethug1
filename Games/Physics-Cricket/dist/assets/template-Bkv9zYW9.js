(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tl="170",fu=0,Rl=1,du=2,ih=1,sh=2,Hn=3,ui=0,He=1,ye=2,ci=0,os=1,na=2,Cl=3,Pl=4,pu=5,Ti=100,mu=101,gu=102,xu=103,_u=104,vu=200,Mu=201,yu=202,Su=203,ia=204,sa=205,Eu=206,bu=207,Tu=208,wu=209,Au=210,Ru=211,Cu=212,Pu=213,Lu=214,ra=0,oa=1,aa=2,hs=3,la=4,ca=5,ha=6,ua=7,rh=0,Du=1,Iu=2,hi=0,Uu=1,Nu=2,Fu=3,Ou=4,Bu=5,zu=6,ku=7,oh=300,us=301,fs=302,fa=303,da=304,no=306,li=1e3,Ri=1001,pa=1002,nn=1003,Hu=1004,rr=1005,Cn=1006,mo=1007,Ci=1008,Yn=1009,ah=1010,lh=1011,qs=1012,el=1013,Pi=1014,Pn=1015,Qs=1016,nl=1017,il=1018,ds=1020,ch=35902,hh=1021,uh=1022,En=1023,fh=1024,dh=1025,as=1026,ps=1027,sl=1028,rl=1029,ph=1030,ol=1031,al=1033,kr=33776,Hr=33777,Vr=33778,Gr=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,Ma=37492,ya=37496,Sa=37808,Ea=37809,ba=37810,Ta=37811,wa=37812,Aa=37813,Ra=37814,Ca=37815,Pa=37816,La=37817,Da=37818,Ia=37819,Ua=37820,Na=37821,Wr=36492,Fa=36494,Oa=36495,mh=36283,Ba=36284,za=36285,ka=36286,Vu=3200,Gu=3201,gh=0,Wu=1,Gn="",en="srgb",_s="srgb-linear",io="linear",me="srgb",Oi=7680,Ll=519,Xu=512,qu=513,Yu=514,xh=515,Zu=516,$u=517,Ku=518,Ju=519,Ha=35044,ju=35048,Dl="300 es",Wn=2e3,Yr=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const ls=Math.PI/180,Ys=180/Math.PI;function Dn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function ll(i,t){return(i%t+t)%t}function Qu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tf(i,t,e){return i!==t?(e-i)/(t-i):0}function Hs(i,t,e){return(1-e)*i+e*t}function ef(i,t,e,n){return Hs(i,t,1-Math.exp(-e*n))}function nf(i,t=1){return t-Math.abs(ll(i,t*2)-t)}function sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function of(i,t){return i+Math.floor(Math.random()*(t-i+1))}function af(i,t){return i+Math.random()*(t-i)}function lf(i){return i*(.5-Math.random())}function cf(i){i!==void 0&&(Il=i);let t=Il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hf(i){return i*ls}function uf(i){return i*Ys}function ff(i){return(i&i-1)===0&&i!==0}function df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qe={DEG2RAD:ls,RAD2DEG:Ys,generateUUID:Dn,clamp:Oe,euclideanModulo:ll,mapLinear:Qu,inverseLerp:tf,lerp:Hs,damp:ef,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:of,randFloat:af,randFloatSpread:lf,seededRandom:cf,degToRad:hf,radToDeg:uf,isPowerOfTwo:ff,ceilPowerOfTwo:df,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:pe,denormalize:Sn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],E=s[1],y=s[4],M=s[7],I=s[2],C=s[5],w=s[8];return r[0]=o*x+a*E+l*I,r[3]=o*m+a*y+l*C,r[6]=o*p+a*M+l*w,r[1]=c*x+u*E+f*I,r[4]=c*m+u*y+f*C,r[7]=c*p+u*M+f*w,r[2]=h*x+d*E+g*I,r[5]=h*m+d*y+g*C,r[8]=h*p+d*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(go.makeScale(t,e)),this}rotate(t){return this.premultiply(go.makeRotation(-t)),this}translate(t,e){return this.premultiply(go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const go=new ee;function _h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=Zr("canvas");return i.style.display="block",i}const Ul={};function Os(i){i in Ul||(Ul[i]=!0,console.warn(i))}function xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _f(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nl=[.64,.33,.3,.6,.15,.06],Fl=[.2126,.7152,.0722],Ol=[.3127,.329],Bl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[_s]:{primaries:Nl,whitePoint:Ol,transfer:io,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:Fl,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Nl,whitePoint:Ol,transfer:me,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:Fl,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let Bi;class Mf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Zr("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class vh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xo(s[o].image)):r.push(xo(s[o]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sf=0;class Ye extends vs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Ri,s=Ri,r=Cn,o=Ci,a=En,l=Yn,c=Ye.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Dn(),this.name="",this.source=new vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=oh;Ye.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,I=(p+1)/2,C=(u+h)/4,w=(f+x)/4,D=(g+m)/4;return y>M&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=w/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=w/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-x)/E,this.z=(h-u)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ef extends vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new vh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Ef{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mh extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bf extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ze{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==h||c!==d||u!==g){let m=1-a;const p=l*h+c*d+u*g+f*x,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const I=Math.sqrt(y),C=Math.atan2(I,p*E);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}const M=a*E;if(l=l*m+h*M,c=c*m+d*M,u=u*m+g*M,f=f*m+x*M,m===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=I,c*=I,u*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-a*d,t[e+2]=c*g+u*d+a*h-l*f,t[e+3]=u*g-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new P,kl=new Ze;class Ui{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),ar.subVectors(this.max,Ts),zi.subVectors(t.a,Ts),ki.subVectors(t.b,Ts),Hi.subVectors(t.c,Ts),jn.subVectors(ki,zi),Qn.subVectors(Hi,ki),pi.subVectors(zi,Hi);let e=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];return!vo(e,zi,ki,Hi,ar)||(e=[1,0,0,0,1,0,0,0,1],!vo(e,zi,ki,Hi,ar))?!1:(lr.crossVectors(jn,Qn),e=[lr.x,lr.y,lr.z],vo(e,zi,ki,Hi,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,or=new Ui,zi=new P,ki=new P,Hi=new P,jn=new P,Qn=new P,pi=new P,Ts=new P,ar=new P,lr=new P,mi=new P;function vo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);const a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),u=n.dot(mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Tf=new Ui,ws=new P,Mo=new P;class Ms{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);const e=ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(Mo)),this.expandByPoint(ws.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new P,yo=new P,cr=new P,ti=new P,So=new P,hr=new P,Eo=new P;class yh{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(yo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=ti.dot(this.direction),l=-ti.dot(cr),c=ti.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){const x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yo).addScaledVector(cr,h),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){So.subVectors(e,t),hr.subVectors(n,t),Eo.crossVectors(So,hr);let o=this.direction.dot(Eo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const l=a*this.direction.dot(hr.crossVectors(ti,hr));if(l<0)return null;const c=a*this.direction.dot(So.cross(ti));if(c<0||l+c>o)return null;const u=-a*ti.dot(Eo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,l,c,u,f,h,d,g,x,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,u,f,h,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,d=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,g=c*u,x=c*f;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,g=c*u,x=c*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,d=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-x*f}else if(t.order==="XZY"){const h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Af)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ei.crossVectors(n,an),ei.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ei.crossVectors(n,an)),ei.normalize(),ur.crossVectors(an,ei),s[0]=ei.x,s[4]=ur.x,s[8]=an.x,s[1]=ei.y,s[5]=ur.y,s[9]=an.y,s[2]=ei.z,s[6]=ur.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],y=n[7],M=n[11],I=n[15],C=s[0],w=s[4],D=s[8],_=s[12],v=s[1],R=s[5],k=s[9],H=s[13],X=s[2],Y=s[6],Z=s[10],Q=s[14],q=s[3],at=s[7],pt=s[11],mt=s[15];return r[0]=o*C+a*v+l*X+c*q,r[4]=o*w+a*R+l*Y+c*at,r[8]=o*D+a*k+l*Z+c*pt,r[12]=o*_+a*H+l*Q+c*mt,r[1]=u*C+f*v+h*X+d*q,r[5]=u*w+f*R+h*Y+d*at,r[9]=u*D+f*k+h*Z+d*pt,r[13]=u*_+f*H+h*Q+d*mt,r[2]=g*C+x*v+m*X+p*q,r[6]=g*w+x*R+m*Y+p*at,r[10]=g*D+x*k+m*Z+p*pt,r[14]=g*_+x*H+m*Q+p*mt,r[3]=E*C+y*v+M*X+I*q,r[7]=E*w+y*R+M*Y+I*at,r[11]=E*D+y*k+M*Z+I*pt,r[15]=E*_+y*H+M*Q+I*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*d-n*l*d)+x*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*f+e*a*h+s*o*f-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=f*m*c-x*h*c+x*l*d-a*m*d-f*l*p+a*h*p,y=g*h*c-u*m*c-g*l*d+o*m*d+u*l*p-o*h*p,M=u*x*c-g*f*c+g*a*d-o*x*d-u*a*p+o*f*p,I=g*f*l-u*x*l-g*a*h+o*x*h+u*a*m-o*f*m,C=e*E+n*y+s*M+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/C;return t[0]=E*w,t[1]=(x*h*r-f*m*r-x*s*d+n*m*d+f*s*p-n*h*p)*w,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*w,t[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*d-n*l*d)*w,t[4]=y*w,t[5]=(u*m*r-g*h*r+g*s*d-e*m*d-u*s*p+e*h*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*d+e*l*d)*w,t[8]=M*w,t[9]=(g*f*r-u*x*r-g*n*d+e*x*d+u*n*p-e*f*p)*w,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*d-e*a*d)*w,t[12]=I*w,t[13]=(u*x*s-g*f*s+g*n*h-e*x*h-u*n*m+e*f*m)*w,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*w,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*h+e*a*h)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,g=r*f,x=o*u,m=o*f,p=a*f,E=l*c,y=l*u,M=l*f,I=n.x,C=n.y,w=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+M)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(h+p))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+y)*w,s[9]=(m-E)*w,s[10]=(1-(h+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/r,u=1/o,f=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s);let d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){const l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(o-r),h=(e+t)*c,d=(n+s)*u;let g,x;if(a===Wn)g=(o+r)*f,x=-2*f;else if(a===Yr)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vi=new P,vn=new le,wf=new P(0,0,0),Af=new P(1,1,1),ei=new P,ur=new P,an=new P,Hl=new le,Vl=new Ze;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rf=0;const Gl=new P,Gi=new Ze,Bn=new le,fr=new P,As=new P,Cf=new P,Pf=new Ze,Wl=new P(1,0,0),Xl=new P(0,1,0),ql=new P(0,0,1),Yl={type:"added"},Lf={type:"removed"},Wi={type:"childadded",child:null},bo={type:"childremoved",child:null};class Le extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new P,e=new bn,n=new Ze,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ee}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fr.copy(t):fr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(As,fr,this.up):Bn.lookAt(fr,As,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lf),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Le.DEFAULT_UP=new P(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new P,zn=new P,To=new P,kn=new P,Xi=new P,qi=new P,Zl=new P,wo=new P,Ao=new P,Ro=new P,Co=new Ee,Po=new Ee,Lo=new Ee;class hn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),zn.subVectors(n,e),To.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(zn),l=Mn.dot(To),c=zn.dot(zn),u=zn.dot(To),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Co.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Co.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Co,r.x),o.addScaledVector(Po,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),zn.subVectors(t,e),Mn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Mn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Xi.subVectors(s,n),qi.subVectors(r,n),wo.subVectors(t,n);const l=Xi.dot(wo),c=qi.dot(wo);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const u=Xi.dot(Ao),f=qi.dot(Ao);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Xi,o);Ro.subVectors(t,r);const d=Xi.dot(Ro),g=qi.dot(Ro);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(qi,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Zl.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Zl,a);const p=1/(m+x+h);return o=x*p,a=h*p,e.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=ll(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Do(o,r,t+1/3),this.g=Do(o,r,t),this.b=Do(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return oe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Oe(Ge.r*255,0,255))*65536+Math.round(Oe(Ge.g*255,0,255))*256+Math.round(Oe(Ge.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=en){oe.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(dr);const n=Hs(ni.h,dr.h,e),s=Hs(ni.s,dr.s,e),r=Hs(ni.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new jt;jt.NAMES=Eh;let Df=0;class Ni extends vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Dn(),this.name="",this.blending=os,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends Ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new P,pr=new dt;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ha&&(t.usage=this.usage),t}}class bh extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Th extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let If=0;const dn=new le,Io=new Le,Yi=new P,ln=new Ui,Rs=new Ui,Ue=new P;class be extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?Th:bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(ln.min,Rs.min),ln.expandByPoint(Ue),Ue.addVectors(ln.max,Rs.max),ln.expandByPoint(Ue)):(ln.expandByPoint(Rs.min),ln.expandByPoint(Rs.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ue.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(t,c),Ue.add(Yi)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;const c=new P,u=new P,f=new P,h=new dt,d=new dt,g=new dt,x=new P,m=new P;function p(D,_,v){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),h.fromBufferAttribute(r,D),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,v),u.sub(c),f.sub(c),d.sub(h),g.sub(h);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[D].add(x),a[_].add(x),a[v].add(x),l[D].add(m),l[_].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,_=E.length;D<_;++D){const v=E[D],R=v.start,k=v.count;for(let H=R,X=R+k;H<X;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new P,M=new P,I=new P,C=new P;function w(D){I.fromBufferAttribute(s,D),C.copy(I);const _=a[D];y.copy(_),y.sub(I.multiplyScalar(I.dot(_))).normalize(),M.crossVectors(C,_);const R=M.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,_=E.length;D<_;++D){const v=E[D],R=v.start,k=v.count;for(let H=R,X=R+k;H<X;H+=3)w(t.getX(H+0)),w(t.getX(H+1)),w(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,f=new P;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new Ae(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $l=new le,gi=new yh,mr=new Ms,Kl=new P,gr=new P,xr=new P,_r=new P,Uo=new P,vr=new P,Jl=new P,Mr=new P;class j extends Le{constructor(t=new be,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(Uo.fromBufferAttribute(f,t),o?vr.addScaledVector(Uo,u):vr.addScaledVector(Uo.sub(e),u))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(mr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(mr,Kl)===null||gi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&($l.copy(r).invert(),gi.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,I=y;M<I;M+=3){const C=a.getX(M),w=a.getX(M+1),D=a.getX(M+2);s=yr(this,p,t,n,c,u,f,C,w,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const E=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=yr(this,o,t,n,c,u,f,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,I=y;M<I;M+=3){const C=M,w=M+1,D=M+2;s=yr(this,p,t,n,c,u,f,C,w,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const E=m,y=m+1,M=m+2;s=yr(this,o,t,n,c,u,f,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Uf(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;Mr.copy(a),Mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:i}}function yr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,gr),i.getVertexPosition(l,xr),i.getVertexPosition(c,_r);const u=Uf(i,t,e,n,gr,xr,_r,Jl);if(u){const f=new P;hn.getBarycoord(Jl,gr,xr,_r,f),s&&(u.uv=hn.getInterpolatedAttribute(s,a,l,c,f,new dt)),r&&(u.uv1=hn.getInterpolatedAttribute(r,a,l,c,f,new dt)),o&&(u.normal=hn.getInterpolatedAttribute(o,a,l,c,f,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new P,materialIndex:0};hn.getNormal(gr,xr,_r,h.normal),u.face=h,u.barycoord=f}return u}class ne extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function g(x,m,p,E,y,M,I,C,w,D,_){const v=M/w,R=I/D,k=M/2,H=I/2,X=C/2,Y=w+1,Z=D+1;let Q=0,q=0;const at=new P;for(let pt=0;pt<Z;pt++){const mt=pt*R-H;for(let vt=0;vt<Y;vt++){const St=vt*v-k;at[x]=St*E,at[m]=mt*y,at[p]=X,c.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[p]=C>0?1:-1,u.push(at.x,at.y,at.z),f.push(vt/w),f.push(1-pt/D),Q+=1}}for(let pt=0;pt<D;pt++)for(let mt=0;mt<w;mt++){const vt=h+mt+Y*pt,St=h+mt+Y*(pt+1),tt=h+(mt+1)+Y*(pt+1),ht=h+(mt+1)+Y*pt;l.push(vt,St,ht),l.push(St,tt,ht),q+=6}a.addGroup(d,q,_),d+=q,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function Nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Ff={clone:ms,merge:tn};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends Ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ah extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new P,jl=new dt,Ql=new dt;class pn extends Ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Ql),e.subVectors(Ql,jl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,$i=1;class zf extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Zi,$i,t,e);s.layers=this.layers,this.add(s);const r=new pn(Zi,$i,t,e);r.layers=this.layers,this.add(r);const o=new pn(Zi,$i,t,e);o.layers=this.layers,this.add(o);const a=new pn(Zi,$i,t,e);a.layers=this.layers,this.add(a);const l=new pn(Zi,$i,t,e);l.layers=this.layers,this.add(l);const c=new pn(Zi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rh extends Ye{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kf extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:ci});r.uniforms.tEquirect.value=e;const o=new j(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Cn),new zf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const No=new P,Hf=new P,Vf=new ee;class Si{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ms,Sr=new P;class cl{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],E=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,h-c,m-d,M-p).normalize(),n[1].setComponents(l+r,h+c,m+d,M+p).normalize(),n[2].setComponents(l+o,h+u,m+g,M+E).normalize(),n[3].setComponents(l-o,h-u,m-g,M-E).normalize(),n[4].setComponents(l-a,h-f,m-x,M-y).normalize(),e===Wn)n[5].setComponents(l+a,h+f,m+x,M+y).normalize();else if(e===Yr)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ch(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gf(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class qe extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const E=p*h-o;for(let y=0;y<c;y++){const M=y*f-r;g.push(M,-E,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const y=E+c*p,M=E+c*(p+1),I=E+1+c*(p+1),C=E+1+c*p;d.push(y,M,C),d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:$f,aomap_fragment:Kf,aomap_pars_fragment:Jf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:xd,emissivemap_fragment:_d,emissivemap_pars_fragment:vd,colorspace_fragment:Md,colorspace_pars_fragment:yd,envmap_fragment:Sd,envmap_common_pars_fragment:Ed,envmap_pars_fragment:bd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Fd,envmap_vertex:wd,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Dd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Hd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Gd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:$d,map_fragment:Kd,map_pars_fragment:Jd,map_particle_fragment:jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:_p,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:Sp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Dp,specularmap_fragment:Ip,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Hp,worldpos_vertex:Vp,background_vert:Gp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:Zp,depth_vert:$p,depth_frag:Kp,distanceRGBA_vert:Jp,distanceRGBA_frag:jp,equirect_vert:Qp,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:_0,shadow_vert:v0,shadow_frag:M0,sprite_vert:y0,sprite_frag:S0},Tt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},An={basic:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:tn([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:tn([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:tn([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:tn([Tt.lights,Tt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};An.physical={uniforms:tn([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Er={r:0,b:0,g:0},_i=new bn,E0=new le;function b0(i,t,e,n,s,r,o){const a=new jt(0);let l=r===!0?0:1,c,u,f=null,h=0,d=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function x(E){let y=!1;const M=g(E);M===null?p(a,l):M&&M.isColor&&(p(M,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===no)?(u===void 0&&(u=new j(new ne(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ms(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_i.copy(y.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(_i)),u.material.toneMapped=oe.getTransfer(M.colorSpace)!==me,(f!==M||h!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new j(new qe(2,2),new gn({name:"BackgroundMaterial",uniforms:ms(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Er,wh(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:x,addToRenderList:m}}function T0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(v,R,k,H,X){let Y=!1;const Z=f(H,k,R);r!==Z&&(r=Z,c(r.object)),Y=d(v,H,k,X),Y&&g(v,H,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(v,R,k,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,R,k){const H=k.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let Y=X[R.id];Y===void 0&&(Y={},X[R.id]=Y);let Z=Y[H];return Z===void 0&&(Z=h(l()),Y[H]=Z),Z}function h(v){const R=[],k=[],H=[];for(let X=0;X<e;X++)R[X]=0,k[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:H,object:v,attributes:{},index:null}}function d(v,R,k,H){const X=r.attributes,Y=R.attributes;let Z=0;const Q=k.getAttributes();for(const q in Q)if(Q[q].location>=0){const pt=X[q];let mt=Y[q];if(mt===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor)),pt===void 0||pt.attribute!==mt||mt&&pt.data!==mt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==H}function g(v,R,k,H){const X={},Y=R.attributes;let Z=0;const Q=k.getAttributes();for(const q in Q)if(Q[q].location>=0){let pt=Y[q];pt===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));const mt={};mt.attribute=pt,pt&&pt.data&&(mt.data=pt.data),X[q]=mt,Z++}r.attributes=X,r.attributesNum=Z,r.index=H}function x(){const v=r.newAttributes;for(let R=0,k=v.length;R<k;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){const k=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,H[v]===0&&(i.enableVertexAttribArray(v),H[v]=1),X[v]!==R&&(i.vertexAttribDivisor(v,R),X[v]=R)}function E(){const v=r.newAttributes,R=r.enabledAttributes;for(let k=0,H=R.length;k<H;k++)R[k]!==v[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function y(v,R,k,H,X,Y,Z){Z===!0?i.vertexAttribIPointer(v,R,k,X,Y):i.vertexAttribPointer(v,R,k,H,X,Y)}function M(v,R,k,H){x();const X=H.attributes,Y=k.getAttributes(),Z=R.defaultAttributeValues;for(const Q in Y){const q=Y[Q];if(q.location>=0){let at=X[Q];if(at===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const pt=at.normalized,mt=at.itemSize,vt=t.get(at);if(vt===void 0)continue;const St=vt.buffer,tt=vt.type,ht=vt.bytesPerElement,Et=tt===i.INT||tt===i.UNSIGNED_INT||at.gpuType===el;if(at.isInterleavedBufferAttribute){const lt=at.data,zt=lt.stride,Yt=at.offset;if(lt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<q.locationSize;Gt++)p(q.location+Gt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Gt=0;Gt<q.locationSize;Gt++)m(q.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Gt=0;Gt<q.locationSize;Gt++)y(q.location+Gt,mt/q.locationSize,tt,pt,zt*ht,(Yt+mt/q.locationSize*Gt)*ht,Et)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)p(q.location+lt,at.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<q.locationSize;lt++)m(q.location+lt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let lt=0;lt<q.locationSize;lt++)y(q.location+lt,mt/q.locationSize,tt,pt,mt*ht,mt/q.locationSize*lt*ht,Et)}}else if(Z!==void 0){const pt=Z[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(q.location,pt);break;case 3:i.vertexAttrib3fv(q.location,pt);break;case 4:i.vertexAttrib4fv(q.location,pt);break;default:i.vertexAttrib1fv(q.location,pt)}}}}E()}function I(){D();for(const v in n){const R=n[v];for(const k in R){const H=R[k];for(const X in H)u(H[X].object),delete H[X];delete R[k]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const k in R){const H=R[k];for(const X in H)u(H[X].object),delete H[X];delete R[k]}delete n[v.id]}function w(v){for(const R in n){const k=n[R];if(k[v.id]===void 0)continue;const H=k[v.id];for(const X in H)u(H[X].object),delete H[X];delete k[v.id]}}function D(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function w0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function l(c,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function A0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==En&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const D=w===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pn&&!D)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:C}}function R0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Si,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const E=r?0:n,y=E*4;let M=p.clippingState||null;l.value=M,M=u(g,h,y,d);for(let I=0;I!==y;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(f[y]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function C0(i){let t=new WeakMap;function e(o,a){return a===fa?o.mapping=us:a===da&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fa||a===da)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ph extends Ah{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const is=4,tc=[.125,.215,.35,.446,.526,.582],wi=20,Fo=new Ph,ec=new jt;let Oo=null,Bo=0,zo=0,ko=!1;const Ei=(1+Math.sqrt(5))/2,Ki=1/Ei,nc=[new P(-Ei,Ki,0),new P(Ei,Ki,0),new P(-Ki,0,Ei),new P(Ki,0,Ei),new P(0,Ei,-Ki),new P(0,Ei,Ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Bo,zo),this._renderer.xr.enabled=ko,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Qs,format:En,colorSpace:_s,depthBuffer:!1},s=sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=L0(r,t,e)}return s}_compileMaterial(t){const e=new j(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,n,s){const a=new pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(ec),u.toneMapping=hi,u.autoClear=!1;const d=new ge({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new j(new ne,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(ec),x=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;br(s,E*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new j(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nc[(s-r-1)%nc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new j(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wi-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let E=0;for(let w=0;w<wi;++w){const D=w/x,_=Math.exp(-D*D/2);p.push(_),w===0?E+=_:w<m&&(E+=2*_)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const M=this._sizeLods[s],I=3*M*(s>y-is?s-y+is:0),C=4*(this._cubeSize-M);br(e,I,C,3*M,2*M),l.setRenderTarget(e),l.render(f,Fo)}}function P0(i){const t=[],e=[],n=[];let s=i;const r=i-is+1+tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-is?l=tc[o-i+is-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*d),y=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let C=0;C<d;C++){const w=C%3*2/3-1,D=C>2?0:-1,_=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];E.set(_,x*g*C),y.set(h,m*g*C);const v=[C,C,C,C,C,C];M.set(v,p*g*C)}const I=new be;I.setAttribute("position",new Ae(E,x)),I.setAttribute("uv",new Ae(y,m)),I.setAttribute("faceIndex",new Ae(M,p)),t.push(I),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sc(i,t,e){const n=new Li(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L0(i,t,e){const n=new Float32Array(wi),s=new P(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function rc(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function oc(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function D0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fa||l===da,u=l===us||l===fs;if(c||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ic(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ic(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,t,e,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const x=h.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,g=f.attributes.position;let x=0;if(d!==null){const E=d.array;x=d.version;for(let y=0,M=E.length;y<M;y+=3){const I=E[y+0],C=E[y+1],w=E[y+2];h.push(I,C,C,w,w,I)}}else if(g!==void 0){const E=g.array;x=g.version;for(let y=0,M=E.length/3-1;y<M;y+=3){const I=y+0,C=y+1,w=y+2;h.push(I,C,C,w,w,I)}}else return;const m=new(_h(h)?Th:bh)(h,1);m.version=x;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function N0(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(h,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*x[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function F0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,t,e){const n=new WeakMap,s=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let v=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var d=v;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let I=a.attributes.position.count*M,C=1;I>t.maxTextureSize&&(C=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const w=new Float32Array(I*C*4*f),D=new Mh(w,I,C,f);D.type=Pn,D.needsUpdate=!0;const _=M*4;for(let R=0;R<f;R++){const k=p[R],H=E[R],X=y[R],Y=I*C*4*R;for(let Z=0;Z<k.count;Z++){const Q=Z*_;g===!0&&(s.fromBufferAttribute(k,Z),w[Y+Q+0]=s.x,w[Y+Q+1]=s.y,w[Y+Q+2]=s.z,w[Y+Q+3]=0),x===!0&&(s.fromBufferAttribute(H,Z),w[Y+Q+4]=s.x,w[Y+Q+5]=s.y,w[Y+Q+6]=s.z,w[Y+Q+7]=0),m===!0&&(s.fromBufferAttribute(X,Z),w[Y+Q+8]=s.x,w[Y+Q+9]=s.y,w[Y+Q+10]=s.z,w[Y+Q+11]=X.itemSize===4?s.w:1)}}h={count:f,texture:D,size:new dt(I,C)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function B0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Lh extends Ye{constructor(t,e,n,s,r,o,a,l,c,u=as){if(u!==as&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===as&&(n=Pi),n===void 0&&u===ps&&(n=ds),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Dh=new Ye,ac=new Lh(1,1),Ih=new Mh,Uh=new bf,Nh=new Rh,lc=[],cc=[],hc=new Float32Array(16),uc=new Float32Array(9),fc=new Float32Array(4);function ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function G0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;fc.set(n),i.uniformMatrix2fv(this.addr,!1,fc),Ie(e,n)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),Ie(e,n)}}function X0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),Ie(e,n)}}function q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ac.compareFunction=xh,r=ac):r=Dh,e.setTexture2D(t||r,s)}function em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nh,s)}function im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function sm(i){switch(i){case 5126:return z0;case 35664:return k0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return J0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}function rm(i,t){i.uniform1fv(this.addr,t)}function om(i,t){const e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function am(i,t){const e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function lm(i,t){const e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function cm(i,t){const e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hm(i,t){const e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function um(i,t){const e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fm(i,t){i.uniform1iv(this.addr,t)}function dm(i,t){i.uniform2iv(this.addr,t)}function pm(i,t){i.uniform3iv(this.addr,t)}function mm(i,t){i.uniform4iv(this.addr,t)}function gm(i,t){i.uniform1uiv(this.addr,t)}function xm(i,t){i.uniform2uiv(this.addr,t)}function _m(i,t){i.uniform3uiv(this.addr,t)}function vm(i,t){i.uniform4uiv(this.addr,t)}function Mm(i,t,e){const n=this.cache,s=t.length,r=so(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dh,r[o])}function ym(i,t,e){const n=this.cache,s=t.length,r=so(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uh,r[o])}function Sm(i,t,e){const n=this.cache,s=t.length,r=so(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nh,r[o])}function Em(i,t,e){const n=this.cache,s=t.length,r=so(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ih,r[o])}function bm(i){switch(i){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return fm;case 35667:case 35671:return dm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return xm;case 36295:return _m;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Em}}class Tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sm(e.type)}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bm(e.type)}}class Am{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function dc(i,t){i.seq.push(t),i.map[t.id]=t}function Rm(i,t,e){const n=i.name,s=n.length;for(Ho.lastIndex=0;;){const r=Ho.exec(n),o=Ho.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dc(e,c===void 0?new Tm(a,i,t):new wm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Am(a),dc(e,f)),e=f}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function pc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cm=37297;let Pm=0;function Lm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const mc=new ee;function Dm(i){oe._getMatrix(mc,oe.workingColorSpace,i);const t=`mat3( ${mc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lm(i.getShaderSource(t),o)}else return s}function Im(i,t){const e=Dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Um(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case zu:e="AgX";break;case ku:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new P;function Nm(){oe.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Om(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bs(i){return i!==""}function xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(i){return i.replace(zm,Hm)}const km=new Map;function Hm(i,t){let e=ie[t];if(e===void 0){const n=km.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Va(e)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(i){return i.replace(Vm,Gm)}function Gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Xm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ym(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Iu:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $m(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Wm(e),c=Xm(e),u=qm(e),f=Ym(e),h=Zm(e),d=Fm(e),g=Om(r),x=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(m=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ie.tonemapping_pars_fragment:"",e.toneMapping!==hi?Um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),Nm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=Va(o),o=xc(o,e),o=_c(o,e),a=Va(a),a=xc(a,e),a=_c(a,e),o=vc(o),a=vc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=E+m+o,M=E+p+a,I=pc(s,s.VERTEX_SHADER,y),C=pc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,I),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(C).trim();let Y=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,C);else{const Q=gc(s,I,"vertex"),q=gc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||X==="")&&(Z=!1);Z&&(R.diagnostics={runnable:Y,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(I),s.deleteShader(C),D=new Xr(s,x),_=Bm(s,x)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Cm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}let Km=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jm(t),e.set(t,n)),n}}class jm{constructor(t){this.id=Km++,this.code=t,this.usedTimes=0}}function Qm(i,t,e,n,s,r,o){const a=new Sh,l=new Jm,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,v,R,k,H){const X=k.fog,Y=H.geometry,Z=_.isMeshStandardMaterial?k.environment:null,Q=(_.isMeshStandardMaterial?e:t).get(_.envMap||Z),q=Q&&Q.mapping===no?Q.image.height:null,at=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=pt!==void 0?pt.length:0;let vt=0;Y.morphAttributes.position!==void 0&&(vt=1),Y.morphAttributes.normal!==void 0&&(vt=2),Y.morphAttributes.color!==void 0&&(vt=3);let St,tt,ht,Et;if(at){const Jt=An[at];St=Jt.vertexShader,tt=Jt.fragmentShader}else St=_.vertexShader,tt=_.fragmentShader,l.update(_),ht=l.getVertexShaderID(_),Et=l.getFragmentShaderID(_);const lt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Yt=H.isInstancedMesh===!0,Gt=H.isBatchedMesh===!0,re=!!_.map,ct=!!_.matcap,gt=!!Q,U=!!_.aoMap,Ut=!!_.lightMap,ot=!!_.bumpMap,wt=!!_.normalMap,_t=!!_.displacementMap,kt=!!_.emissiveMap,bt=!!_.metalnessMap,L=!!_.roughnessMap,b=_.anisotropy>0,$=_.clearcoat>0,et=_.dispersion>0,ut=_.iridescence>0,st=_.sheen>0,It=_.transmission>0,xt=b&&!!_.anisotropyMap,At=$&&!!_.clearcoatMap,Qt=$&&!!_.clearcoatNormalMap,ft=$&&!!_.clearcoatRoughnessMap,Dt=ut&&!!_.iridescenceMap,Vt=ut&&!!_.iridescenceThicknessMap,Xt=st&&!!_.sheenColorMap,Pt=st&&!!_.sheenRoughnessMap,$t=!!_.specularMap,S=!!_.specularColorMap,z=!!_.specularIntensityMap,T=It&&!!_.transmissionMap,B=It&&!!_.thicknessMap,O=!!_.gradientMap,V=!!_.alphaMap,nt=_.alphaTest>0,rt=!!_.alphaHash,Rt=!!_.extensions;let Nt=hi;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);const qt={shaderID:at,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:tt,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&H._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&H.instanceColor!==null,instancingMorph:Yt&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_s,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:ct,envMap:gt,envMapMode:gt&&Q.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:Ut,bumpMap:ot,normalMap:wt,displacementMap:h&&_t,emissiveMap:kt,normalMapObjectSpace:wt&&_.normalMapType===Wu,normalMapTangentSpace:wt&&_.normalMapType===gh,metalnessMap:bt,roughnessMap:L,anisotropy:b,anisotropyMap:xt,clearcoat:$,clearcoatMap:At,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ft,dispersion:et,iridescence:ut,iridescenceMap:Dt,iridescenceThicknessMap:Vt,sheen:st,sheenColorMap:Xt,sheenRoughnessMap:Pt,specularMap:$t,specularColorMap:S,specularIntensityMap:z,transmission:It,transmissionMap:T,thicknessMap:B,gradientMap:O,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:V,alphaTest:nt,alphaHash:rt,combine:_.combine,mapUv:re&&x(_.map.channel),aoMapUv:U&&x(_.aoMap.channel),lightMapUv:Ut&&x(_.lightMap.channel),bumpMapUv:ot&&x(_.bumpMap.channel),normalMapUv:wt&&x(_.normalMap.channel),displacementMapUv:_t&&x(_.displacementMap.channel),emissiveMapUv:kt&&x(_.emissiveMap.channel),metalnessMapUv:bt&&x(_.metalnessMap.channel),roughnessMapUv:L&&x(_.roughnessMap.channel),anisotropyMapUv:xt&&x(_.anisotropyMap.channel),clearcoatMapUv:At&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(_.sheenRoughnessMap.channel),specularMapUv:$t&&x(_.specularMap.channel),specularColorMapUv:S&&x(_.specularColorMap.channel),specularIntensityMapUv:z&&x(_.specularIntensityMap.channel),transmissionMapUv:T&&x(_.transmissionMap.channel),thicknessMapUv:B&&x(_.thicknessMap.channel),alphaMapUv:V&&x(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(wt||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(re||V),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:zt,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:vt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ye,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function p(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(E(v,_),y(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function E(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function y(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const v=g[_.type];let R;if(v){const k=An[v];R=Ff.clone(k.uniforms)}else R=_.uniforms;return R}function I(_,v){let R;for(let k=0,H=u.length;k<H;k++){const X=u[k];if(X.cacheKey===v){R=X,++R.usedTimes;break}}return R===void 0&&(R=new $m(i,v,_,r),u.push(R)),R}function C(_){if(--_.usedTimes===0){const v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function w(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:D}}function tg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,h,d,g,x,m){const p=o(f,h,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,h,d,g,x,m){const p=o(f,h,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||eg),n.length>1&&n.sort(h||yc),s.length>1&&s.sort(h||yc)}function u(){for(let f=t,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ng(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Sc,i.set(n,[o])):s>=r.length?(o=new Sc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new jt};break;case"SpotLight":e={position:new P,direction:new P,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let rg=0;function og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ag(i){const t=new ig,e=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new le,o=new le;function a(c){let u=0,f=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,E=0,y=0,M=0,I=0,C=0,w=0;c.sort(og);for(let _=0,v=c.length;_<v;_++){const R=c[_],k=R.color,H=R.intensity,X=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=k.r*H,f+=k.g*H,h+=k.b*H;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(R.sh.coefficients[Z],H);w++}else if(R.isDirectionalLight){const Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,q=e.get(R);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=R.shadow.matrix,E++}n.directional[d]=Z,d++}else if(R.isSpotLight){const Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(k).multiplyScalar(H),Z.distance=X,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,n.spot[x]=Z;const Q=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,Q.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[x]=Q.matrix,R.castShadow){const q=e.get(R);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Y,M++}x++}else if(R.isRectAreaLight){const Z=t.get(R);Z.color.copy(k).multiplyScalar(H),Z.halfWidth.set(R.width*.5,0,0),Z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=Z,m++}else if(R.isPointLight){const Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){const Q=R.shadow,q=e.get(R);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=Z,g++}else if(R.isHemisphereLight){const Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(H),Z.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==I||D.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=I,D.numLightProbes=w,n.version=rg++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const y=c[p];if(y.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=n.point[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ec(i){const t=new ag(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ec(i),t.set(s,[a])):r>=o.length?(a=new Ec(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class cg extends Ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hg extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function dg(i,t,e){let n=new cl;const s=new dt,r=new dt,o=new Ee,a=new cg({depthPacking:Gu}),l=new hg,c={},u=e.maxTextureSize,f={[ui]:He,[He]:ui,[ye]:ye},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new j(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(C,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const _=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ci),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=p!==Hn&&this.type===Hn,X=p===Hn&&this.type!==Hn;for(let Y=0,Z=C.length;Y<Z;Y++){const Q=C[Y],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const at=q.getFrameExtents();if(s.multiply(at),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,q.mapSize.y=r.y)),q.map===null||H===!0||X===!0){const mt=this.type!==Hn?{minFilter:nn,magFilter:nn}:{};q.map!==null&&q.map.dispose(),q.map=new Li(s.x,s.y,mt),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const pt=q.getViewportCount();for(let mt=0;mt<pt;mt++){const vt=q.getViewport(mt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),k.viewport(o),q.updateMatrices(Q,mt),n=q.getFrustum(),M(w,D,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===Hn&&E(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,v,R)};function E(C,w){const D=t.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Li(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,D,h,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,D,d,x,null)}function y(C,w,D,_){let v=null;const R=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)v=R;else if(v=D.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const k=v.uuid,H=w.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let Y=X[H];Y===void 0&&(Y=v.clone(),X[H]=Y,w.addEventListener("dispose",I)),v=Y}if(v.visible=w.visible,v.wireframe=w.wireframe,_===Hn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:f[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=i.properties.get(v);k.light=D}return v}function M(C,w,D,_,v){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Hn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const H=t.update(C),X=C.material;if(Array.isArray(X)){const Y=H.groups;for(let Z=0,Q=Y.length;Z<Q;Z++){const q=Y[Z],at=X[q.materialIndex];if(at&&at.visible){const pt=y(C,at,_,v);C.onBeforeShadow(i,C,w,D,H,pt,q),i.renderBufferDirect(D,null,H,pt,C,q),C.onAfterShadow(i,C,w,D,H,pt,q)}}}else if(X.visible){const Y=y(C,X,_,v);C.onBeforeShadow(i,C,w,D,H,Y,null),i.renderBufferDirect(D,null,H,Y,C,null),C.onAfterShadow(i,C,w,D,H,Y,null)}}const k=C.children;for(let H=0,X=k.length;H<X;H++)M(k[H],w,D,_,v)}function I(C){C.target.removeEventListener("dispose",I);for(const D in c){const _=c[D],v=C.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const pg={[ra]:oa,[aa]:ha,[la]:ua,[hs]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:hs};function mg(i,t){function e(){let T=!1;const B=new Ee;let O=null;const V=new Ee(0,0,0,0);return{setMask:function(nt){O!==nt&&!T&&(i.colorMask(nt,nt,nt,nt),O=nt)},setLocked:function(nt){T=nt},setClear:function(nt,rt,Rt,Nt,qt){qt===!0&&(nt*=Nt,rt*=Nt,Rt*=Nt),B.set(nt,rt,Rt,Nt),V.equals(B)===!1&&(i.clearColor(nt,rt,Rt,Nt),V.copy(B))},reset:function(){T=!1,O=null,V.set(-1,0,0,0)}}}function n(){let T=!1,B=!1,O=null,V=null,nt=null;return{setReversed:function(rt){if(B!==rt){const Rt=t.get("EXT_clip_control");B?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);const Nt=nt;nt=null,this.setClear(Nt)}B=rt},getReversed:function(){return B},setTest:function(rt){rt?lt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(rt){O!==rt&&!T&&(i.depthMask(rt),O=rt)},setFunc:function(rt){if(B&&(rt=pg[rt]),V!==rt){switch(rt){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=rt}},setLocked:function(rt){T=rt},setClear:function(rt){nt!==rt&&(B&&(rt=1-rt),i.clearDepth(rt),nt=rt)},reset:function(){T=!1,O=null,V=null,nt=null,B=!1}}}function s(){let T=!1,B=null,O=null,V=null,nt=null,rt=null,Rt=null,Nt=null,qt=null;return{setTest:function(Jt){T||(Jt?lt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Jt){B!==Jt&&!T&&(i.stencilMask(Jt),B=Jt)},setFunc:function(Jt,Re,$e){(O!==Jt||V!==Re||nt!==$e)&&(i.stencilFunc(Jt,Re,$e),O=Jt,V=Re,nt=$e)},setOp:function(Jt,Re,$e){(rt!==Jt||Rt!==Re||Nt!==$e)&&(i.stencilOp(Jt,Re,$e),rt=Jt,Rt=Re,Nt=$e)},setLocked:function(Jt){T=Jt},setClear:function(Jt){qt!==Jt&&(i.clearStencil(Jt),qt=Jt)},reset:function(){T=!1,B=null,O=null,V=null,nt=null,rt=null,Rt=null,Nt=null,qt=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,y=null,M=null,I=null,C=null,w=new jt(0,0,0),D=0,_=!1,v=null,R=null,k=null,H=null,X=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=Q>=2);let at=null,pt={};const mt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),St=new Ee().fromArray(mt),tt=new Ee().fromArray(vt);function ht(T,B,O,V){const nt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(T,rt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<O;Rt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(B+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return rt}const Et={};Et[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(hs),ot(!1),wt(Rl),lt(i.CULL_FACE),U(ci);function lt(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function zt(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function Yt(T,B){return f[T]!==B?(i.bindFramebuffer(T,B),f[T]=B,T===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=B),T===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=B),!0):!1}function Gt(T,B){let O=d,V=!1;if(T){O=h.get(B),O===void 0&&(O=[],h.set(B,O));const nt=T.textures;if(O.length!==nt.length||O[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Rt=nt.length;rt<Rt;rt++)O[rt]=i.COLOR_ATTACHMENT0+rt;O.length=nt.length,V=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,V=!0);V&&i.drawBuffers(O)}function re(T){return g!==T?(i.useProgram(T),g=T,!0):!1}const ct={[Ti]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};ct[xu]=i.MIN,ct[_u]=i.MAX;const gt={[vu]:i.ZERO,[Mu]:i.ONE,[yu]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(T,B,O,V,nt,rt,Rt,Nt,qt,Jt){if(T===ci){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),T!==pu){if(T!==m||Jt!==_){if((p!==Ti||M!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,M=Ti),Jt)switch(T){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}E=null,y=null,I=null,C=null,w.set(0,0,0),D=0,m=T,_=Jt}return}nt=nt||B,rt=rt||O,Rt=Rt||V,(B!==p||nt!==M)&&(i.blendEquationSeparate(ct[B],ct[nt]),p=B,M=nt),(O!==E||V!==y||rt!==I||Rt!==C)&&(i.blendFuncSeparate(gt[O],gt[V],gt[rt],gt[Rt]),E=O,y=V,I=rt,C=Rt),(Nt.equals(w)===!1||qt!==D)&&(i.blendColor(Nt.r,Nt.g,Nt.b,qt),w.copy(Nt),D=qt),m=T,_=!1}function Ut(T,B){T.side===ye?zt(i.CULL_FACE):lt(i.CULL_FACE);let O=T.side===He;B&&(O=!O),ot(O),T.blending===os&&T.transparent===!1?U(ci):U(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);const V=T.stencilWrite;a.setTest(V),V&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),kt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(T){v!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),v=T)}function wt(T){T!==fu?(lt(i.CULL_FACE),T!==R&&(T===Rl?i.cullFace(i.BACK):T===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),R=T}function _t(T){T!==k&&(Z&&i.lineWidth(T),k=T)}function kt(T,B,O){T?(lt(i.POLYGON_OFFSET_FILL),(H!==B||X!==O)&&(i.polygonOffset(B,O),H=B,X=O)):zt(i.POLYGON_OFFSET_FILL)}function bt(T){T?lt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function L(T){T===void 0&&(T=i.TEXTURE0+Y-1),at!==T&&(i.activeTexture(T),at=T)}function b(T,B,O){O===void 0&&(at===null?O=i.TEXTURE0+Y-1:O=at);let V=pt[O];V===void 0&&(V={type:void 0,texture:void 0},pt[O]=V),(V.type!==T||V.texture!==B)&&(at!==O&&(i.activeTexture(O),at=O),i.bindTexture(T,B||Et[T]),V.type=T,V.texture=B)}function $(){const T=pt[at];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Xt(T){St.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),St.copy(T))}function Pt(T){tt.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),tt.copy(T))}function $t(T,B){let O=c.get(B);O===void 0&&(O=new WeakMap,c.set(B,O));let V=O.get(T);V===void 0&&(V=i.getUniformBlockIndex(B,T.name),O.set(T,V))}function S(T,B){const V=c.get(B).get(T);l.get(B)!==V&&(i.uniformBlockBinding(B,V,T.__bindingPointIndex),l.set(B,V))}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},at=null,pt={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,y=null,M=null,I=null,C=null,w=new jt(0,0,0),D=0,_=!1,v=null,R=null,k=null,H=null,X=null,St.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:zt,bindFramebuffer:Yt,drawBuffers:Gt,useProgram:re,setBlending:U,setMaterial:Ut,setFlipSided:ot,setCullFace:wt,setLineWidth:_t,setPolygonOffset:kt,setScissorTest:bt,activeTexture:L,bindTexture:b,unbindTexture:$,compressedTexImage2D:et,compressedTexImage3D:ut,texImage2D:Dt,texImage3D:Vt,updateUBOMapping:$t,uniformBlockBinding:S,texStorage2D:Qt,texStorage3D:ft,texSubImage2D:st,texSubImage3D:It,compressedTexSubImage2D:xt,compressedTexSubImage3D:At,scissor:Xt,viewport:Pt,reset:z}}function bc(i,t,e,n){const s=gg(n);switch(e){case hh:return i*t;case fh:return i*t;case dh:return i*t*2;case sl:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case _a:return Math.max(i,16)*Math.max(t,8)/4;case ma:case xa:return Math.max(i,8)*Math.max(t,8)/2;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(i){switch(i){case Yn:case ah:return{byteLength:1,components:1};case qs:case lh:case Qs:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Pi:case el:case Pn:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):Zr("canvas")}function x(L,b,$){let et=1;const ut=bt(L);if((ut.width>$||ut.height>$)&&(et=$/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(et*ut.width),It=Math.floor(et*ut.height);f===void 0&&(f=g(st,It));const xt=b?g(st,It):f;return xt.width=st,xt.height=It,xt.getContext("2d").drawImage(L,0,0,st,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+It+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,b,$,et,ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=b;if(b===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),b===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),b===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),b===i.RGBA){const It=ut?io:oe.getTransfer(et);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=It===me?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(L,b){let $;return L?b===null||b===Pi||b===ds?$=i.DEPTH24_STENCIL8:b===Pn?$=i.DEPTH32F_STENCIL8:b===qs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===ds?$=i.DEPTH_COMPONENT24:b===Pn?$=i.DEPTH_COMPONENT32F:b===qs&&($=i.DEPTH_COMPONENT16),$}function I(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function C(L){const b=L.target;b.removeEventListener("dispose",C),D(b),b.isVideoTexture&&u.delete(b)}function w(L){const b=L.target;b.removeEventListener("dispose",w),v(b)}function D(L){const b=n.get(L);if(b.__webglInit===void 0)return;const $=L.source,et=h.get($);if(et){const ut=et[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&_(L),Object.keys(et).length===0&&h.delete($)}n.remove(L)}function _(L){const b=n.get(L);i.deleteTexture(b.__webglTexture);const $=L.source,et=h.get($);delete et[b.__cacheKey],o.memory.textures--}function v(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=L.textures;for(let et=0,ut=$.length;et<ut;et++){const st=n.get($[et]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove($[et])}n.remove(L)}let R=0;function k(){R=0}function H(){const L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function X(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Y(L,b){const $=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){const et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt($,L,b);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function Z(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){tt($,L,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function Q(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){tt($,L,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function q(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){ht($,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}const at={[li]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},pt={[nn]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},mt={[Xu]:i.NEVER,[Ju]:i.ALWAYS,[qu]:i.LESS,[xh]:i.LEQUAL,[Yu]:i.EQUAL,[Ku]:i.GEQUAL,[Zu]:i.GREATER,[$u]:i.NOTEQUAL};function vt(L,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===mo||b.magFilter===rr||b.magFilter===Ci||b.minFilter===Cn||b.minFilter===mo||b.minFilter===rr||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,at[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,at[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,at[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,pt[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==rr&&b.minFilter!==Ci||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function St(L,b){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C));const et=b.source;let ut=h.get(et);ut===void 0&&(ut={},h.set(et,ut));const st=X(b);if(st!==L.__cacheKey){ut[st]===void 0&&(ut[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ut[st].usedTimes++;const It=ut[L.__cacheKey];It!==void 0&&(ut[L.__cacheKey].usedTimes--,It.usedTimes===0&&_(b)),L.__cacheKey=st,L.__webglTexture=ut[st].texture}return $}function tt(L,b,$){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);const ut=St(L,b),st=b.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+$);const It=n.get(st);if(st.version!==It.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);const xt=oe.getPrimaries(oe.workingColorSpace),At=b.colorSpace===Gn?null:oe.getPrimaries(b.colorSpace),Qt=b.colorSpace===Gn||xt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ft=x(b.image,!1,s.maxTextureSize);ft=kt(b,ft);const Dt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type);let Xt=y(b.internalFormat,Dt,Vt,b.colorSpace,b.isVideoTexture);vt(et,b);let Pt;const $t=b.mipmaps,S=b.isVideoTexture!==!0,z=It.__version===void 0||ut===!0,T=st.dataReady,B=I(b,ft);if(b.isDepthTexture)Xt=M(b.format===ps,b.type),z&&(S?e.texStorage2D(i.TEXTURE_2D,1,Xt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Dt,Vt,null));else if(b.isDataTexture)if($t.length>0){S&&z&&e.texStorage2D(i.TEXTURE_2D,B,Xt,$t[0].width,$t[0].height);for(let O=0,V=$t.length;O<V;O++)Pt=$t[O],S?T&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,Pt.width,Pt.height,Dt,Vt,Pt.data):e.texImage2D(i.TEXTURE_2D,O,Xt,Pt.width,Pt.height,0,Dt,Vt,Pt.data);b.generateMipmaps=!1}else S?(z&&e.texStorage2D(i.TEXTURE_2D,B,Xt,ft.width,ft.height),T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Dt,Vt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Dt,Vt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){S&&z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Xt,$t[0].width,$t[0].height,ft.depth);for(let O=0,V=$t.length;O<V;O++)if(Pt=$t[O],b.format!==En)if(Dt!==null)if(S){if(T)if(b.layerUpdates.size>0){const nt=bc(Pt.width,Pt.height,b.format,b.type);for(const rt of b.layerUpdates){const Rt=Pt.data.subarray(rt*nt/Pt.data.BYTES_PER_ELEMENT,(rt+1)*nt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,rt,Pt.width,Pt.height,1,Dt,Rt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Pt.width,Pt.height,ft.depth,Dt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,Xt,Pt.width,Pt.height,ft.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Pt.width,Pt.height,ft.depth,Dt,Vt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,O,Xt,Pt.width,Pt.height,ft.depth,0,Dt,Vt,Pt.data)}else{S&&z&&e.texStorage2D(i.TEXTURE_2D,B,Xt,$t[0].width,$t[0].height);for(let O=0,V=$t.length;O<V;O++)Pt=$t[O],b.format!==En?Dt!==null?S?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,O,Xt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?T&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,Pt.width,Pt.height,Dt,Vt,Pt.data):e.texImage2D(i.TEXTURE_2D,O,Xt,Pt.width,Pt.height,0,Dt,Vt,Pt.data)}else if(b.isDataArrayTexture)if(S){if(z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Xt,ft.width,ft.height,ft.depth),T)if(b.layerUpdates.size>0){const O=bc(ft.width,ft.height,b.format,b.type);for(const V of b.layerUpdates){const nt=ft.data.subarray(V*O/ft.data.BYTES_PER_ELEMENT,(V+1)*O/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,ft.width,ft.height,1,Dt,Vt,nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Dt,Vt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ft.width,ft.height,ft.depth,0,Dt,Vt,ft.data);else if(b.isData3DTexture)S?(z&&e.texStorage3D(i.TEXTURE_3D,B,Xt,ft.width,ft.height,ft.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Dt,Vt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ft.width,ft.height,ft.depth,0,Dt,Vt,ft.data);else if(b.isFramebufferTexture){if(z)if(S)e.texStorage2D(i.TEXTURE_2D,B,Xt,ft.width,ft.height);else{let O=ft.width,V=ft.height;for(let nt=0;nt<B;nt++)e.texImage2D(i.TEXTURE_2D,nt,Xt,O,V,0,Dt,Vt,null),O>>=1,V>>=1}}else if($t.length>0){if(S&&z){const O=bt($t[0]);e.texStorage2D(i.TEXTURE_2D,B,Xt,O.width,O.height)}for(let O=0,V=$t.length;O<V;O++)Pt=$t[O],S?T&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,Dt,Vt,Pt):e.texImage2D(i.TEXTURE_2D,O,Xt,Dt,Vt,Pt);b.generateMipmaps=!1}else if(S){if(z){const O=bt(ft);e.texStorage2D(i.TEXTURE_2D,B,Xt,O.width,O.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Vt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Dt,Vt,ft);m(b)&&p(et),It.__version=st.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ht(L,b,$){if(b.image.length!==6)return;const et=St(L,b),ut=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);const st=n.get(ut);if(ut.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+$);const It=oe.getPrimaries(oe.workingColorSpace),xt=b.colorSpace===Gn?null:oe.getPrimaries(b.colorSpace),At=b.colorSpace===Gn||It===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,Dt=[];for(let V=0;V<6;V++)!Qt&&!ft?Dt[V]=x(b.image[V],!0,s.maxCubemapSize):Dt[V]=ft?b.image[V].image:b.image[V],Dt[V]=kt(b,Dt[V]);const Vt=Dt[0],Xt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),$t=y(b.internalFormat,Xt,Pt,b.colorSpace),S=b.isVideoTexture!==!0,z=st.__version===void 0||et===!0,T=ut.dataReady;let B=I(b,Vt);vt(i.TEXTURE_CUBE_MAP,b);let O;if(Qt){S&&z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,B,$t,Vt.width,Vt.height);for(let V=0;V<6;V++){O=Dt[V].mipmaps;for(let nt=0;nt<O.length;nt++){const rt=O[nt];b.format!==En?Xt!==null?S?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt,0,0,rt.width,rt.height,Xt,rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt,$t,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt,0,0,rt.width,rt.height,Xt,Pt,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt,$t,rt.width,rt.height,0,Xt,Pt,rt.data)}}}else{if(O=b.mipmaps,S&&z){O.length>0&&B++;const V=bt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,B,$t,V.width,V.height)}for(let V=0;V<6;V++)if(ft){S?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Dt[V].width,Dt[V].height,Xt,Pt,Dt[V].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,$t,Dt[V].width,Dt[V].height,0,Xt,Pt,Dt[V].data);for(let nt=0;nt<O.length;nt++){const Rt=O[nt].image[V].image;S?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt+1,0,0,Rt.width,Rt.height,Xt,Pt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt+1,$t,Rt.width,Rt.height,0,Xt,Pt,Rt.data)}}else{S?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Xt,Pt,Dt[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,$t,Xt,Pt,Dt[V]);for(let nt=0;nt<O.length;nt++){const rt=O[nt];S?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt+1,0,0,Xt,Pt,rt.image[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,nt+1,$t,Xt,Pt,rt.image[V])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),st.__version=ut.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Et(L,b,$,et,ut,st){const It=r.convert($.format,$.colorSpace),xt=r.convert($.type),At=y($.internalFormat,It,xt,$.colorSpace),Qt=n.get(b),ft=n.get($);if(ft.__renderTarget=b,!Qt.__hasExternalTextures){const Dt=Math.max(1,b.width>>st),Vt=Math.max(1,b.height>>st);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,At,Dt,Vt,b.depth,0,It,xt,null):e.texImage2D(ut,st,At,Dt,Vt,0,It,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,ut,ft.__webglTexture,0,ot(b)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,ut,ft.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(L,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){const et=b.depthTexture,ut=et&&et.isDepthTexture?et.type:null,st=M(b.stencilBuffer,ut),It=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=ot(b);wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,st,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,L)}else{const et=b.textures;for(let ut=0;ut<et.length;ut++){const st=et[ut],It=r.convert(st.format,st.colorSpace),xt=r.convert(st.type),At=y(st.internalFormat,It,xt,st.colorSpace),Qt=ot(b);$&&wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,At,b.width,b.height):wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const ut=et.__webglTexture,st=ot(b);if(b.depthTexture.format===as)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(b.depthTexture.format===ps)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Yt(L){const b=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const et=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){const ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=et}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");zt(b.__webglFramebuffer,L)}else if($){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[et],L,!1);else{const ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(L,b,$){const et=n.get(L);b!==void 0&&Et(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Yt(L)}function re(L){const b=L.texture,$=n.get(L),et=n.get(b);L.addEventListener("dispose",w);const ut=L.textures,st=L.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,o.memory.textures++),st){$.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[xt]=[];for(let At=0;At<b.mipmaps.length;At++)$.__webglFramebuffer[xt][At]=i.createFramebuffer()}else $.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)$.__webglFramebuffer[xt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(It)for(let xt=0,At=ut.length;xt<At;xt++){const Qt=n.get(ut[xt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&wt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){const At=ut[xt];$.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xt]);const Qt=r.convert(At.format,At.colorSpace),ft=r.convert(At.type),Dt=y(At.internalFormat,Qt,ft,At.colorSpace,L.isXRRenderTarget===!0),Vt=ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,$.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),lt($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),vt(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Et($.__webglFramebuffer[xt][At],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else Et($.__webglFramebuffer[xt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let xt=0,At=ut.length;xt<At;xt++){const Qt=ut[xt],ft=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),vt(i.TEXTURE_2D,Qt),Et($.__webglFramebuffer,L,Qt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,et.__webglTexture),vt(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Et($.__webglFramebuffer[At],L,b,i.COLOR_ATTACHMENT0,xt,At);else Et($.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}L.depthBuffer&&Yt(L)}function ct(L){const b=L.textures;for(let $=0,et=b.length;$<et;$++){const ut=b[$];if(m(ut)){const st=E(L),It=n.get(ut).__webglTexture;e.bindTexture(st,It),p(st),e.unbindTexture()}}}const gt=[],U=[];function Ut(L){if(L.samples>0){if(wt(L)===!1){const b=L.textures,$=L.width,et=L.height;let ut=i.COLOR_BUFFER_BIT;const st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(L),xt=b.length>1;if(xt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<b.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Qt=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,$,et,0,0,$,et,ut,i.NEAREST),l===!0&&(gt.length=0,U.length=0,gt.push(i.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.resolveDepthBuffer===!1&&(gt.push(st),U.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Qt=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ot(L){return Math.min(s.maxSamples,L.samples)}function wt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(L){const b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function kt(L,b){const $=L.colorSpace,et=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==_s&&$!==Gn&&(oe.getTransfer($)===me?(et!==En||ut!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function bt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=wt}function _g(i,t){function e(n,s=Gn){let r;const o=oe.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===En)return i.RGBA;if(n===fh)return i.LUMINANCE;if(n===dh)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===kr||n===Hr||n===Vr||n===Gr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===Ma||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===Ma)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===ba||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Ba||n===za||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class vg extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class he extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mg={type:"move"};class Vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`;class Eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gn({vertexShader:yg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bg extends vs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const x=new Eg,m=e.getContextAttributes();let p=null,E=null;const y=[],M=[],I=new dt;let C=null;const w=new pn;w.viewport=new Ee;const D=new pn;D.viewport=new Ee;const _=[w,D],v=new vg;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=y[tt];return ht===void 0&&(ht=new Vo,y[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=y[tt];return ht===void 0&&(ht=new Vo,y[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=y[tt];return ht===void 0&&(ht=new Vo,y[tt]=ht),ht.getHandSpace()};function H(tt){const ht=M.indexOf(tt.inputSource);if(ht===-1)return;const Et=y[ht];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,c||o),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let tt=0;tt<y.length;tt++){const ht=M[tt];ht!==null&&(M[tt]=null,y[tt].disconnect(ht))}R=null,k=null,x.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,E=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Li(d.framebufferWidth,d.framebufferHeight,{format:En,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,Et=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?ps:as,Et=m.stencil?ds:Pi);const zt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Li(h.textureWidth,h.textureHeight,{format:En,type:Yn,depthTexture:new Lh(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(tt){for(let ht=0;ht<tt.removed.length;ht++){const Et=tt.removed[ht],lt=M.indexOf(Et);lt>=0&&(M[lt]=null,y[lt].disconnect(Et))}for(let ht=0;ht<tt.added.length;ht++){const Et=tt.added[ht];let lt=M.indexOf(Et);if(lt===-1){for(let Yt=0;Yt<y.length;Yt++)if(Yt>=M.length){M.push(Et),lt=Yt;break}else if(M[Yt]===null){M[Yt]=Et,lt=Yt;break}if(lt===-1)break}const zt=y[lt];zt&&zt.connect(Et)}}const Z=new P,Q=new P;function q(tt,ht,Et){Z.setFromMatrixPosition(ht.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const lt=Z.distanceTo(Q),zt=ht.projectionMatrix.elements,Yt=Et.projectionMatrix.elements,Gt=zt[14]/(zt[10]-1),re=zt[14]/(zt[10]+1),ct=(zt[9]+1)/zt[5],gt=(zt[9]-1)/zt[5],U=(zt[8]-1)/zt[0],Ut=(Yt[8]+1)/Yt[0],ot=Gt*U,wt=Gt*Ut,_t=lt/(-U+Ut),kt=_t*-U;if(ht.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(kt),tt.translateZ(_t),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),zt[10]===-1)tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const bt=Gt+_t,L=re+_t,b=ot-kt,$=wt+(lt-kt),et=ct*re/L*bt,ut=gt*re/L*bt;tt.projectionMatrix.makePerspective(b,$,et,ut,bt,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function at(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,Et=tt.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),v.near=D.near=w.near=ht,v.far=D.far=w.far=Et,(R!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,k=v.far),w.layers.mask=tt.layers.mask|2,D.layers.mask=tt.layers.mask|4,v.layers.mask=w.layers.mask|D.layers.mask;const lt=tt.parent,zt=v.cameras;at(v,lt);for(let Yt=0;Yt<zt.length;Yt++)at(zt[Yt],lt);zt.length===2?q(v,w,D):v.projectionMatrix.copy(w.projectionMatrix),pt(tt,v,lt)};function pt(tt,ht,Et){Et===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ys*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let mt=null;function vt(tt,ht){if(u=ht.getViewerPose(c||o),g=ht,u!==null){const Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let lt=!1;Et.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Yt=0;Yt<Et.length;Yt++){const Gt=Et[Yt];let re=null;if(d!==null)re=d.getViewport(Gt);else{const gt=f.getViewSubImage(h,Gt);re=gt.viewport,Yt===0&&(t.setRenderTargetTextures(E,gt.colorTexture,h.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(E))}let ct=_[Yt];ct===void 0&&(ct=new pn,ct.layers.enable(Yt),ct.viewport=new Ee,_[Yt]=ct),ct.matrix.fromArray(Gt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Gt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(re.x,re.y,re.width,re.height),Yt===0&&(v.matrix.copy(ct.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(ct)}const zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const Yt=f.getDepthInformation(Et[0]);Yt&&Yt.isValid&&Yt.texture&&x.init(t,Yt,s.renderState)}}for(let Et=0;Et<y.length;Et++){const lt=M[Et],zt=y[Et];lt!==null&&zt!==void 0&&zt.update(lt,ht,c||o)}mt&&mt(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const St=new Ch;St.setAnimationLoop(vt),this.setAnimationLoop=function(tt){mt=tt},this.dispose=function(){}}}const vi=new bn,Tg=new le;function wg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),y=E.envMap,M=E.envMapRotation;y&&(m.envMap.value=y,vi.copy(M),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ag(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const M=y.program;n.uniformBlockBinding(E,M)}function c(E,y){let M=s[E.id];M===void 0&&(g(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",m));const I=y.program;n.updateUBOMapping(E,I);const C=t.render.frame;r[E.id]!==C&&(h(E),r[E.id]=C)}function u(E){const y=f();E.__bindingPointIndex=y;const M=i.createBuffer(),I=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){const y=s[E.id],M=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,w=M.length;C<w;C++){const D=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,v=D.length;_<v;_++){const R=D[_];if(d(R,C,_,I)===!0){const k=R.__offset,H=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let Y=0;Y<H.length;Y++){const Z=H[Y],Q=x(Z);typeof Z=="number"||typeof Z=="boolean"?(R.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,k+X,R.__data)):Z.isMatrix3?(R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0):(Z.toArray(R.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,y,M,I){const C=E.value,w=y+"_"+M;if(I[w]===void 0)return typeof C=="number"||typeof C=="boolean"?I[w]=C:I[w]=C.clone(),!0;{const D=I[w];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return I[w]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(E){const y=E.uniforms;let M=0;const I=16;for(let w=0,D=y.length;w<D;w++){const _=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,R=_.length;v<R;v++){const k=_[v],H=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Y=H.length;X<Y;X++){const Z=H[X],Q=x(Z),q=M%I,at=q%Q.boundary,pt=q+at;M+=at,pt!==0&&I-pt<Q.storage&&(M+=I-pt),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=Q.storage}}}const C=M%I;return C>0&&(M+=I-C),E.__size=M,E.__cache={},this}function x(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){const y=E.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Rg{constructor(t={}){const{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=hi,this.toneMappingExposure=1;const M=this;let I=!1,C=0,w=0,D=null,_=-1,v=null;const R=new Ee,k=new Ee;let H=null;const X=new jt(0);let Y=0,Z=e.width,Q=e.height,q=1,at=null,pt=null;const mt=new Ee(0,0,Z,Q),vt=new Ee(0,0,Z,Q);let St=!1;const tt=new cl;let ht=!1,Et=!1;const lt=new le,zt=new le,Yt=new P,Gt=new Ee,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function gt(){return D===null?q:1}let U=n;function Ut(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tl}`),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),U===null){const G="webgl2";if(U=Ut(G,A),U===null)throw Ut(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ot,wt,_t,kt,bt,L,b,$,et,ut,st,It,xt,At,Qt,ft,Dt,Vt,Xt,Pt,$t,S,z,T;function B(){ot=new I0(U),ot.init(),S=new _g(U,ot),wt=new A0(U,ot,t,S),_t=new mg(U,ot),wt.reverseDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),kt=new F0(U),bt=new tg,L=new xg(U,ot,_t,bt,wt,S,kt),b=new C0(M),$=new D0(M),et=new Gf(U),z=new T0(U,et),ut=new U0(U,et,kt,z),st=new B0(U,ut,et,kt),Xt=new O0(U,wt,L),ft=new R0(bt),It=new Qm(M,b,$,ot,wt,z,ft),xt=new wg(M,bt),At=new ng,Qt=new lg(ot),Vt=new b0(M,b,$,_t,st,d,l),Dt=new dg(M,st,wt),T=new Ag(U,kt,wt,_t),Pt=new w0(U,ot,kt),$t=new N0(U,ot,kt),kt.programs=It.programs,M.capabilities=wt,M.extensions=ot,M.properties=bt,M.renderLists=At,M.shadowMap=Dt,M.state=_t,M.info=kt}B();const O=new bg(M,U);this.xr=O,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(Z,Q,!1))},this.getSize=function(A){return A.set(Z,Q)},this.setSize=function(A,G,K=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,Q=G,e.width=Math.floor(A*q),e.height=Math.floor(G*q),K===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Z*q,Q*q).floor()},this.setDrawingBufferSize=function(A,G,K){Z=A,Q=G,q=K,e.width=Math.floor(A*K),e.height=Math.floor(G*K),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,G,K,J){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,G,K,J),_t.viewport(R.copy(mt).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,G,K,J){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,G,K,J),_t.scissor(k.copy(vt).multiplyScalar(q).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(A){_t.setScissorTest(St=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(A=!0,G=!0,K=!0){let J=0;if(A){let W=!1;if(D!==null){const Mt=D.texture.format;W=Mt===al||Mt===ol||Mt===rl}if(W){const Mt=D.texture.type,Lt=Mt===Yn||Mt===Pi||Mt===qs||Mt===ds||Mt===nl||Mt===il,Ft=Vt.getClearColor(),Ot=Vt.getClearAlpha(),Kt=Ft.r,te=Ft.g,Bt=Ft.b;Lt?(g[0]=Kt,g[1]=te,g[2]=Bt,g[3]=Ot,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Kt,x[1]=te,x[2]=Bt,x[3]=Ot,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}G&&(J|=U.DEPTH_BUFFER_BIT),K&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),At.dispose(),Qt.dispose(),bt.dispose(),b.dispose(),$.dispose(),st.dispose(),z.dispose(),T.dispose(),It.dispose(),O.dispose(),O.removeEventListener("sessionstart",nr),O.removeEventListener("sessionend",Tn),Ke.stop()};function V(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=kt.autoReset,G=Dt.enabled,K=Dt.autoUpdate,J=Dt.needsUpdate,W=Dt.type;B(),kt.autoReset=A,Dt.enabled=G,Dt.autoUpdate=K,Dt.needsUpdate=J,Dt.type=W}function rt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Rt(A){const G=A.target;G.removeEventListener("dispose",Rt),Nt(G)}function Nt(A){qt(A),bt.remove(A)}function qt(A){const G=bt.get(A).programs;G!==void 0&&(G.forEach(function(K){It.releaseProgram(K)}),A.isShaderMaterial&&It.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,J,W,Mt){G===null&&(G=re);const Lt=W.isMesh&&W.matrixWorld.determinant()<0,Ft=cu(A,G,K,J,W);_t.setMaterial(J,Lt);let Ot=K.index,Kt=1;if(J.wireframe===!0){if(Ot=ut.getWireframeAttribute(K),Ot===void 0)return;Kt=2}const te=K.drawRange,Bt=K.attributes.position;let ce=te.start*Kt,xe=(te.start+te.count)*Kt;Mt!==null&&(ce=Math.max(ce,Mt.start*Kt),xe=Math.min(xe,(Mt.start+Mt.count)*Kt)),Ot!==null?(ce=Math.max(ce,0),xe=Math.min(xe,Ot.count)):Bt!=null&&(ce=Math.max(ce,0),xe=Math.min(xe,Bt.count));const _e=xe-ce;if(_e<0||_e===1/0)return;z.setup(W,J,Ft,K,Ot);let sn,ue=Pt;if(Ot!==null&&(sn=et.get(Ot),ue=$t,ue.setIndex(sn)),W.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*gt()),ue.setMode(U.LINES)):ue.setMode(U.TRIANGLES);else if(W.isLine){let Ht=J.linewidth;Ht===void 0&&(Ht=1),_t.setLineWidth(Ht*gt()),W.isLineSegments?ue.setMode(U.LINES):W.isLineLoop?ue.setMode(U.LINE_LOOP):ue.setMode(U.LINE_STRIP)}else W.isPoints?ue.setMode(U.POINTS):W.isSprite&&ue.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ue.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ht=W._multiDrawStarts,Nn=W._multiDrawCounts,fe=W._multiDrawCount,xn=Ot?et.get(Ot).bytesPerElement:1,Fi=bt.get(J).currentProgram.getUniforms();for(let on=0;on<fe;on++)Fi.setValue(U,"_gl_DrawID",on),ue.render(Ht[on]/xn,Nn[on])}else if(W.isInstancedMesh)ue.renderInstances(ce,_e,W.count);else if(K.isInstancedBufferGeometry){const Ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nn=Math.min(K.instanceCount,Ht);ue.renderInstances(ce,_e,Nn)}else ue.render(ce,_e)};function Jt(A,G,K){A.transparent===!0&&A.side===ye&&A.forceSinglePass===!1?(A.side=He,A.needsUpdate=!0,sr(A,G,K),A.side=ui,A.needsUpdate=!0,sr(A,G,K),A.side=ye):sr(A,G,K)}this.compile=function(A,G,K=null){K===null&&(K=A),p=Qt.get(K),p.init(G),y.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const Ft=Mt[Lt];Jt(Ft,K,W),J.add(Ft)}else Jt(Mt,K,W),J.add(Mt)}),y.pop(),p=null,J},this.compileAsync=function(A,G,K=null){const J=this.compile(A,G,K);return new Promise(W=>{function Mt(){if(J.forEach(function(Lt){bt.get(Lt).currentProgram.isReady()&&J.delete(Lt)}),J.size===0){W(A);return}setTimeout(Mt,10)}ot.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Re=null;function $e(A){Re&&Re(A)}function nr(){Ke.stop()}function Tn(){Ke.start()}const Ke=new Ch;Ke.setAnimationLoop($e),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(A){Re=A,O.setAnimationLoop(A),A===null?Ke.stop():Ke.start()},O.addEventListener("sessionstart",nr),O.addEventListener("sessionend",Tn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(G),G=O.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,G,D),p=Qt.get(A,y.length),p.init(G),y.push(p),zt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),tt.setFromProjectionMatrix(zt),Et=this.localClippingEnabled,ht=ft.init(this.clippingPlanes,Et),m=At.get(A,E.length),m.init(),E.push(m),O.enabled===!0&&O.isPresenting===!0){const Mt=M.xr.getDepthSensingMesh();Mt!==null&&po(Mt,G,-1/0,M.sortObjects)}po(A,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,pt),ct=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,ct&&Vt.addToRenderList(m,A),this.info.render.frame++,ht===!0&&ft.beginShadows();const K=p.state.shadowsArray;Dt.render(K,A,G),ht===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){const Mt=G.cameras;if(W.length>0)for(let Lt=0,Ft=Mt.length;Lt<Ft;Lt++){const Ot=Mt[Lt];El(J,W,A,Ot)}ct&&Vt.render(A);for(let Lt=0,Ft=Mt.length;Lt<Ft;Lt++){const Ot=Mt[Lt];Sl(m,A,Ot,Ot.viewport)}}else W.length>0&&El(J,W,A,G),ct&&Vt.render(A),Sl(m,A,G);D!==null&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(M,A,G),z.resetDefaultState(),_=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],ht===!0&&ft.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function po(A,G,K,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||tt.intersectsSprite(A)){J&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);const Lt=st.update(A),Ft=A.material;Ft.visible&&m.push(A,Lt,Ft,K,Gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||tt.intersectsObject(A))){const Lt=st.update(A),Ft=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Gt.copy(Lt.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Ft)){const Ot=Lt.groups;for(let Kt=0,te=Ot.length;Kt<te;Kt++){const Bt=Ot[Kt],ce=Ft[Bt.materialIndex];ce&&ce.visible&&m.push(A,Lt,ce,K,Gt.z,Bt)}}else Ft.visible&&m.push(A,Lt,Ft,K,Gt.z,null)}}const Mt=A.children;for(let Lt=0,Ft=Mt.length;Lt<Ft;Lt++)po(Mt[Lt],G,K,J)}function Sl(A,G,K,J){const W=A.opaque,Mt=A.transmissive,Lt=A.transparent;p.setupLightsView(K),ht===!0&&ft.setGlobalState(M.clippingPlanes,K),J&&_t.viewport(R.copy(J)),W.length>0&&ir(W,G,K),Mt.length>0&&ir(Mt,G,K),Lt.length>0&&ir(Lt,G,K),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function El(A,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Li(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Qs:Yn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[J.id],Lt=J.viewport||R;Mt.setSize(Lt.z,Lt.w);const Ft=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(X),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),ct&&Vt.render(K);const Ot=M.toneMapping;M.toneMapping=hi;const Kt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ht===!0&&ft.setGlobalState(M.clippingPlanes,J),ir(A,K,J),L.updateMultisampleRenderTarget(Mt),L.updateRenderTargetMipmap(Mt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Bt=0,ce=G.length;Bt<ce;Bt++){const xe=G[Bt],_e=xe.object,sn=xe.geometry,ue=xe.material,Ht=xe.group;if(ue.side===ye&&_e.layers.test(J.layers)){const Nn=ue.side;ue.side=He,ue.needsUpdate=!0,bl(_e,K,J,sn,ue,Ht),ue.side=Nn,ue.needsUpdate=!0,te=!0}}te===!0&&(L.updateMultisampleRenderTarget(Mt),L.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Ft),M.setClearColor(X,Y),Kt!==void 0&&(J.viewport=Kt),M.toneMapping=Ot}function ir(A,G,K){const J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Mt=A.length;W<Mt;W++){const Lt=A[W],Ft=Lt.object,Ot=Lt.geometry,Kt=J===null?Lt.material:J,te=Lt.group;Ft.layers.test(K.layers)&&bl(Ft,G,K,Ot,Kt,te)}}function bl(A,G,K,J,W,Mt){A.onBeforeRender(M,G,K,J,W,Mt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(M,G,K,J,A,Mt),W.transparent===!0&&W.side===ye&&W.forceSinglePass===!1?(W.side=He,W.needsUpdate=!0,M.renderBufferDirect(K,G,J,W,A,Mt),W.side=ui,W.needsUpdate=!0,M.renderBufferDirect(K,G,J,W,A,Mt),W.side=ye):M.renderBufferDirect(K,G,J,W,A,Mt),A.onAfterRender(M,G,K,J,W,Mt)}function sr(A,G,K){G.isScene!==!0&&(G=re);const J=bt.get(A),W=p.state.lights,Mt=p.state.shadowsArray,Lt=W.state.version,Ft=It.getParameters(A,W.state,Mt,G,K),Ot=It.getProgramCacheKey(Ft);let Kt=J.programs;J.environment=A.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(A.isMeshStandardMaterial?$:b).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",Rt),Kt=new Map,J.programs=Kt);let te=Kt.get(Ot);if(te!==void 0){if(J.currentProgram===te&&J.lightsStateVersion===Lt)return wl(A,Ft),te}else Ft.uniforms=It.getUniforms(A),A.onBeforeCompile(Ft,M),te=It.acquireProgram(Ft,Ot),Kt.set(Ot,te),J.uniforms=Ft.uniforms;const Bt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),wl(A,Ft),J.needsLights=uu(A),J.lightsStateVersion=Lt,J.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=te,J.uniformsList=null,te}function Tl(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function wl(A,G){const K=bt.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function cu(A,G,K,J,W){G.isScene!==!0&&(G=re),L.resetTextureUnits();const Mt=G.fog,Lt=J.isMeshStandardMaterial?G.environment:null,Ft=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:_s,Ot=(J.isMeshStandardMaterial?$:b).get(J.envMap||Lt),Kt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,te=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!K.morphAttributes.position,ce=!!K.morphAttributes.normal,xe=!!K.morphAttributes.color;let _e=hi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_e=M.toneMapping);const sn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=sn!==void 0?sn.length:0,Ht=bt.get(J),Nn=p.state.lights;if(ht===!0&&(Et===!0||A!==v)){const fn=A===v&&J.id===_;ft.setState(J,A,fn)}let fe=!1;J.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Nn.state.version||Ht.outputColorSpace!==Ft||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Ot||J.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Kt||Ht.vertexTangents!==te||Ht.morphTargets!==Bt||Ht.morphNormals!==ce||Ht.morphColors!==xe||Ht.toneMapping!==_e||Ht.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Ht.__version=J.version);let xn=Ht.currentProgram;fe===!0&&(xn=sr(J,G,W));let Fi=!1,on=!1,Es=!1;const ve=xn.getUniforms(),wn=Ht.uniforms;if(_t.useProgram(xn.program)&&(Fi=!0,on=!0,Es=!0),J.id!==_&&(_=J.id,on=!0),Fi||v!==A){_t.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),_f(lt),vf(lt),ve.setValue(U,"projectionMatrix",lt)):ve.setValue(U,"projectionMatrix",A.projectionMatrix),ve.setValue(U,"viewMatrix",A.matrixWorldInverse);const Kn=ve.map.cameraPosition;Kn!==void 0&&Kn.setValue(U,Yt.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,on=!0,Es=!0)}if(W.isSkinnedMesh){ve.setOptional(U,W,"bindMatrix"),ve.setOptional(U,W,"bindMatrixInverse");const fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),ve.setValue(U,"boneTexture",fn.boneTexture,L))}W.isBatchedMesh&&(ve.setOptional(U,W,"batchingTexture"),ve.setValue(U,"batchingTexture",W._matricesTexture,L),ve.setOptional(U,W,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",W._indirectTexture,L),ve.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",W._colorsTexture,L));const bs=K.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Xt.update(W,K,xn),(on||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,ve.setValue(U,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(wn.envMap.value=Ot,wn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(wn.envMapIntensity.value=G.environmentIntensity),on&&(ve.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&hu(wn,Es),Mt&&J.fog===!0&&xt.refreshFogUniforms(wn,Mt),xt.refreshMaterialUniforms(wn,J,q,Q,p.state.transmissionRenderTarget[A.id]),Xr.upload(U,Tl(Ht),wn,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Xr.upload(U,Tl(Ht),wn,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(U,"center",W.center),ve.setValue(U,"modelViewMatrix",W.modelViewMatrix),ve.setValue(U,"normalMatrix",W.normalMatrix),ve.setValue(U,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const fn=J.uniformsGroups;for(let Kn=0,Jn=fn.length;Kn<Jn;Kn++){const Al=fn[Kn];T.update(Al,xn),T.bind(Al,xn)}}return xn}function hu(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function uu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,G,K){bt.get(A.texture).__webglTexture=G,bt.get(A.depthTexture).__webglTexture=K;const J=bt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){const K=bt.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,K=0){D=A,C=G,w=K;let J=!0,W=null,Mt=!1,Lt=!1;if(A){const Ot=bt.get(A);if(Ot.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Ot.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ot.__hasExternalTextures)L.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Bt=A.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&bt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Kt=A.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Lt=!0);const te=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[G])?W=te[G][K]:W=te[G],Mt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?W=bt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?W=te[K]:W=te,R.copy(A.viewport),k.copy(A.scissor),H=A.scissorTest}else R.copy(mt).multiplyScalar(q).floor(),k.copy(vt).multiplyScalar(q).floor(),H=St;if(_t.bindFramebuffer(U.FRAMEBUFFER,W)&&J&&_t.drawBuffers(A,W),_t.viewport(R),_t.scissor(k),_t.setScissorTest(H),Mt){const Ot=bt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ot.__webglTexture,K)}else if(Lt){const Ot=bt.get(A.texture),Kt=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,K||0,Kt)}_=-1},this.readRenderTargetPixels=function(A,G,K,J,W,Mt,Lt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){_t.bindFramebuffer(U.FRAMEBUFFER,Ft);try{const Ot=A.texture,Kt=Ot.format,te=Ot.type;if(!wt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&K>=0&&K<=A.height-W&&U.readPixels(G,K,J,W,S.convert(Kt),S.convert(te),Mt)}finally{const Ot=D!==null?bt.get(D).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,J,W,Mt,Lt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){const Ot=A.texture,Kt=Ot.format,te=Ot.type;if(!wt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-J&&K>=0&&K<=A.height-W){_t.bindFramebuffer(U.FRAMEBUFFER,Ft);const Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(G,K,J,W,S.convert(Kt),S.convert(te),0);const ce=D!==null?bt.get(D).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,ce);const xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xf(U,xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(Bt),U.deleteSync(xe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,K=0){A.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-K),W=Math.floor(A.image.width*J),Mt=Math.floor(A.image.height*J),Lt=G!==null?G.x:0,Ft=G!==null?G.y:0;L.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Lt,Ft,W,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(A,G,K=null,J=null,W=0){A.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],G=arguments[2],W=arguments[3]||0,K=null);let Mt,Lt,Ft,Ot,Kt,te,Bt,ce,xe;const _e=A.isCompressedTexture?A.mipmaps[W]:A.image;K!==null?(Mt=K.max.x-K.min.x,Lt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,Kt=K.min.y,te=K.isBox3?K.min.z:0):(Mt=_e.width,Lt=_e.height,Ft=_e.depth||1,Ot=0,Kt=0,te=0),J!==null?(Bt=J.x,ce=J.y,xe=J.z):(Bt=0,ce=0,xe=0);const sn=S.convert(G.format),ue=S.convert(G.type);let Ht;G.isData3DTexture?(L.setTexture3D(G,0),Ht=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Ht=U.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Nn=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),xn=U.getParameter(U.UNPACK_SKIP_PIXELS),Fi=U.getParameter(U.UNPACK_SKIP_ROWS),on=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,te);const Es=A.isDataArrayTexture||A.isData3DTexture,ve=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const wn=bt.get(A),bs=bt.get(G),fn=bt.get(wn.__renderTarget),Kn=bt.get(bs.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,fn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Jn=0;Jn<Ft;Jn++)Es&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,W,te+Jn),A.isDepthTexture?(ve&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(G).__webglTexture,W,xe+Jn),U.blitFramebuffer(Ot,Kt,Mt,Lt,Bt,ce,Mt,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ve?U.copyTexSubImage3D(Ht,W,Bt,ce,xe+Jn,Ot,Kt,Mt,Lt):U.copyTexSubImage2D(Ht,W,Bt,ce,xe+Jn,Ot,Kt,Mt,Lt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ve?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ht,W,Bt,ce,xe,Mt,Lt,Ft,sn,ue,_e.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,W,Bt,ce,xe,Mt,Lt,Ft,sn,_e.data):U.texSubImage3D(Ht,W,Bt,ce,xe,Mt,Lt,Ft,sn,ue,_e):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,W,Bt,ce,Mt,Lt,sn,ue,_e.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,W,Bt,ce,_e.width,_e.height,sn,_e.data):U.texSubImage2D(U.TEXTURE_2D,W,Bt,ce,Mt,Lt,sn,ue,_e);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,on),W===0&&G.generateMipmaps&&U.generateMipmap(Ht),_t.unbindTexture()},this.copyTextureToTexture3D=function(A,G,K=null,J=null,W=0){return A.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,A=arguments[2],G=arguments[3],W=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,K,J,W)},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){C=0,w=0,D=null,_t.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class ul{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new ul(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cg extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new P;class $r{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fh extends Ni{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ji;const Cs=new P,ji=new P,Qi=new P,ts=new dt,Ps=new dt,Oh=new le,wr=new P,Ls=new P,Ar=new P,Tc=new dt,Go=new dt,wc=new dt;class Lg extends Le{constructor(t=new Fh){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pg(e,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new $r(n,3,0,!1)),Ji.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Ji,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),Oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Rr(wr.set(-.5,-.5,0),Qi,o,ji,s,r),Rr(Ls.set(.5,-.5,0),Qi,o,ji,s,r),Rr(Ar.set(.5,.5,0),Qi,o,ji,s,r),Tc.set(0,0),Go.set(1,0),wc.set(1,1);let a=t.ray.intersectTriangle(wr,Ls,Ar,!1,Cs);if(a===null&&(Rr(Ls.set(-.5,.5,0),Qi,o,ji,s,r),Go.set(0,1),a=t.ray.intersectTriangle(wr,Ar,Ls,!1,Cs),a===null))return;const l=t.ray.origin.distanceTo(Cs);l<t.near||l>t.far||e.push({distance:l,point:Cs.clone(),uv:hn.getInterpolation(Cs,wr,Ls,Ar,Tc,Go,wc,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(i,t,e,n,s,r){ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*ts.x-s*ts.y,Ps.y=s*ts.x+r*ts.y):Ps.copy(ts),i.copy(t),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Oh)}class Dg extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,u=nn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new le,Rc=new le,Cr=[],Cc=new Ui,Ig=new le,Ds=new j,Is=new Ms;class Ga extends j{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Cc.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Is.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Rc.multiplyMatrices(n,es),Ds.matrixWorld=Rc,Ds.raycast(t,Cr);for(let o=0,a=Cr.length;o<a;o++){const l=Cr[o];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dg(new Float32Array(s*this.count),s,this.count,sl,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class fl extends Ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kr=new P,Jr=new P,Pc=new le,Us=new yh,Pr=new Ms,Wo=new P,Lc=new P;class Bh extends Le{constructor(t=new be,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Kr.fromBufferAttribute(e,s-1),Jr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Kr.distanceTo(Jr);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;Pc.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=u.getX(x),E=u.getX(x+1),y=Lr(this,t,Us,l,p,E);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),p=Lr(this,t,Us,l,x,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=Lr(this,t,Us,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Lr(this,t,Us,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Kr.fromBufferAttribute(o,s),Jr.fromBufferAttribute(o,r),e.distanceSqToSegment(Kr,Jr,Wo,Lc)>n)return;Wo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Wo);if(!(l<t.near||l>t.far))return{distance:l,point:Lc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Dc=new P,Ic=new P;class Ug extends Bh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Dc.fromBufferAttribute(e,s),Ic.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dc.distanceTo(Ic);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dl extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],o=[],a=new P,l=new le;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pl extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ng extends pl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Dr=new P,Xo=new ml,qo=new ml,Yo=new ml;class Fg extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),c=Dr);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Xo.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,x,m),qo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,x,m),Yo.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),qo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Yo.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Xo.calc(l),qo.calc(l),Yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Og(i,t){const e=1-i;return e*e*t}function Bg(i,t){return 2*(1-i)*i*t}function zg(i,t){return i*i*t}function Vs(i,t,e,n){return Og(i,t)+Bg(i,e)+zg(i,n)}function kg(i,t){const e=1-i;return e*e*e*t}function Hg(i,t){const e=1-i;return 3*e*e*i*t}function Vg(i,t){return 3*(1-i)*i*i*t}function Gg(i,t){return i*i*i*t}function Gs(i,t,e,n,s){return kg(i,t)+Hg(i,e)+Vg(i,n)+Gg(i,s)}class zh extends In{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(t,s.x,r.x,o.x,a.x),Gs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wg extends In{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(t,s.x,r.x,o.x,a.x),Gs(t,s.y,r.y,o.y,a.y),Gs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kh extends In{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xg extends In{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hh extends In{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qg extends In{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y),Vs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,u.x,f.x),Uc(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Wa=Object.freeze({__proto__:null,ArcCurve:Ng,CatmullRomCurve3:Fg,CubicBezierCurve:zh,CubicBezierCurve3:Wg,EllipseCurve:pl,LineCurve:kh,LineCurve3:Xg,QuadraticBezierCurve:Hh,QuadraticBezierCurve3:qg,SplineCurve:Vh});class Yg extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}}class Xa extends Yg{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kh(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hh(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new zh(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new pl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ro extends be{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,f=new P,h=new dt,d=new P,g=new P,x=new P;let m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let E=0;E<=e;E++){const y=n+E*u*s,M=Math.sin(y),I=Math.cos(y);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*M,f.y=t[C].y,f.z=t[C].x*I,o.push(f.x,f.y,f.z),h.x=E/e,h.y=C/(t.length-1),a.push(h.x,h.y);const w=l[3*C+0]*M,D=l[3*C+1],_=l[3*C+0]*I;c.push(w,D,_)}}for(let E=0;E<e;E++)for(let y=0;y<t.length-1;y++){const M=y+E*t.length,I=M,C=M+t.length,w=M+t.length+1,D=M+1;r.push(I,C,D),r.push(w,D,C)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.points,t.segments,t.phiStart,t.phiLength)}}class Be extends ro{constructor(t=1,e=1,n=4,s=8){const r=new Xa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Be(t.radius,t.length,t.capSegments,t.radialSegments)}}class Un extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,u=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let g=0;const x=[],m=n/2;let p=0;E(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function E(){const M=new P,I=new P;let C=0;const w=(e-t)/n;for(let D=0;D<=r;D++){const _=[],v=D/r,R=v*(e-t)+t;for(let k=0;k<=s;k++){const H=k/s,X=H*l+a,Y=Math.sin(X),Z=Math.cos(X);I.x=R*Y,I.y=-v*n+m,I.z=R*Z,f.push(I.x,I.y,I.z),M.set(Y,w,Z).normalize(),h.push(M.x,M.y,M.z),d.push(H,1-v),_.push(g++)}x.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){const v=x[_][D],R=x[_+1][D],k=x[_+1][D+1],H=x[_][D+1];(t>0||_!==0)&&(u.push(v,R,H),C+=3),(e>0||_!==r-1)&&(u.push(R,k,H),C+=3)}c.addGroup(p,C,0),p+=C}function y(M){const I=g,C=new dt,w=new P;let D=0;const _=M===!0?t:e,v=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*v,0),h.push(0,v,0),d.push(.5,.5),g++;const R=g;for(let k=0;k<=s;k++){const X=k/s*l+a,Y=Math.cos(X),Z=Math.sin(X);w.x=_*Z,w.y=m*v,w.z=_*Y,f.push(w.x,w.y,w.z),h.push(0,v,0),C.x=Y*.5+.5,C.y=Z*.5*v+.5,d.push(C.x,C.y),g++}for(let k=0;k<s;k++){const H=I+k,X=R+k;M===!0?u.push(X,X+1,H):u.push(X+1,X,H),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ir=new P,Ur=new P,Zo=new P,Nr=new hn;class Zg extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ls*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:p}=Nr;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Nr.getNormal(Zo),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){const y=(E+1)%3,M=f[E],I=f[y],C=Nr[u[E]],w=Nr[u[y]],D=`${M}_${I}`,_=`${I}_${M}`;_ in h&&h[_]?(Zo.dot(h[_].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(w.x,w.y,w.z)),h[_]=null):D in h||(h[D]={index0:c[E],index1:c[y],normal:Zo.clone()})}}for(const g in h)if(h[g]){const{index0:x,index1:m}=h[g];Ir.fromBufferAttribute(a,x),Ur.fromBufferAttribute(a,m),d.push(Ir.x,Ir.y,Ir.z),d.push(Ur.x,Ur.y,Ur.z)}this.setAttribute("position",new de(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Gh extends Xa{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xa().fromJSON(s))}return this}}const $g={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Wh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,h,d;if(n&&(r=tx(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)f=i[g],h=i[g+1],f<a&&(a=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Zs(r,o,e,a,l,d,0),o}};function Wh(i,t,e,n,s){let r,o;if(s===ux(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Nc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Nc(r,i[r],i[r+1],o);return o&&oo(o,o.next)&&(Ks(o),o=o.next),o}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(oo(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Jg(i,n,s,r):Kg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ks(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jg(Di(i),t,e),Zs(i,t,e,n,s,r,2)):o===2&&Qg(i,t,e,n,s,r):Zs(Di(i),t,e,n,s,r,1);break}}}function Kg(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&ss(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<f?u<h?u:h:f<h?f:h,x=a>l?a>c?a:c:l>c?l:c,m=u>f?u>h?u:h:f>h?f:h,p=qa(d,g,t,e,n),E=qa(x,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=E;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ss(a,u,l,f,c,h,y.x,y.y)&&Se(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ss(a,u,l,f,c,h,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ss(a,u,l,f,c,h,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=E;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ss(a,u,l,f,c,h,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!oo(s,r)&&Xh(s,n,n.next,r)&&$s(s,r)&&$s(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ks(n),Ks(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Qg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lx(o,a)){let l=qh(o,a);o=Di(o,o.next),l=Di(l,l.next),Zs(o,t,e,n,s,r,0),Zs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tx(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Wh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ax(c));for(s.sort(ex),r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(i,t){return i.x-t.x}function nx(i,t){const e=ix(i,t);if(!e)return t;const n=qh(e,i);return Di(n,n.next),Di(e,e.next)}function ix(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ss(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),$s(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&sx(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function sx(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function rx(i,t,e,n){let s=i;do s.z===0&&(s.z=qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ax(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ss(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cx(i,t)&&($s(i,t)&&$s(t,i)&&hx(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||oo(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function oo(i,t){return i.x===t.x&&i.y===t.y}function Xh(i,t,e,n){const s=Or(Se(i,t,e)),r=Or(Se(i,t,n)),o=Or(Se(e,n,i)),a=Or(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&Fr(i,e,t)||r===0&&Fr(i,n,t)||o===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function cx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function hx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qh(i,t){const e=new Ya(i.i,i.x,i.y),n=new Ya(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nc(i,t,e,n){const s=new Ya(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ya(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ws{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ws.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Fc(t),Oc(n,t);let o=t.length;e.forEach(Fc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Oc(n,e[l]);const a=$g.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Fc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class gl extends be{constructor(t=new Gh([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:fx;let y,M=!1,I,C,w,D;p&&(y=p.getSpacedPoints(u),M=!0,h=!1,I=p.computeFrenetFrames(u,!1),C=new P,w=new P,D=new P),h||(m=0,d=0,g=0,x=0);const _=a.extractPoints(c);let v=_.shape;const R=_.holes;if(!Ws.isClockWise(v)){v=v.reverse();for(let ct=0,gt=R.length;ct<gt;ct++){const U=R[ct];Ws.isClockWise(U)&&(R[ct]=U.reverse())}}const H=Ws.triangulateShape(v,R),X=v;for(let ct=0,gt=R.length;ct<gt;ct++){const U=R[ct];v=v.concat(U)}function Y(ct,gt,U){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(gt,U)}const Z=v.length,Q=H.length;function q(ct,gt,U){let Ut,ot,wt;const _t=ct.x-gt.x,kt=ct.y-gt.y,bt=U.x-ct.x,L=U.y-ct.y,b=_t*_t+kt*kt,$=_t*L-kt*bt;if(Math.abs($)>Number.EPSILON){const et=Math.sqrt(b),ut=Math.sqrt(bt*bt+L*L),st=gt.x-kt/et,It=gt.y+_t/et,xt=U.x-L/ut,At=U.y+bt/ut,Qt=((xt-st)*L-(At-It)*bt)/(_t*L-kt*bt);Ut=st+_t*Qt-ct.x,ot=It+kt*Qt-ct.y;const ft=Ut*Ut+ot*ot;if(ft<=2)return new dt(Ut,ot);wt=Math.sqrt(ft/2)}else{let et=!1;_t>Number.EPSILON?bt>Number.EPSILON&&(et=!0):_t<-Number.EPSILON?bt<-Number.EPSILON&&(et=!0):Math.sign(kt)===Math.sign(L)&&(et=!0),et?(Ut=-kt,ot=_t,wt=Math.sqrt(b)):(Ut=_t,ot=kt,wt=Math.sqrt(b/2))}return new dt(Ut/wt,ot/wt)}const at=[];for(let ct=0,gt=X.length,U=gt-1,Ut=ct+1;ct<gt;ct++,U++,Ut++)U===gt&&(U=0),Ut===gt&&(Ut=0),at[ct]=q(X[ct],X[U],X[Ut]);const pt=[];let mt,vt=at.concat();for(let ct=0,gt=R.length;ct<gt;ct++){const U=R[ct];mt=[];for(let Ut=0,ot=U.length,wt=ot-1,_t=Ut+1;Ut<ot;Ut++,wt++,_t++)wt===ot&&(wt=0),_t===ot&&(_t=0),mt[Ut]=q(U[Ut],U[wt],U[_t]);pt.push(mt),vt=vt.concat(mt)}for(let ct=0;ct<m;ct++){const gt=ct/m,U=d*Math.cos(gt*Math.PI/2),Ut=g*Math.sin(gt*Math.PI/2)+x;for(let ot=0,wt=X.length;ot<wt;ot++){const _t=Y(X[ot],at[ot],Ut);lt(_t.x,_t.y,-U)}for(let ot=0,wt=R.length;ot<wt;ot++){const _t=R[ot];mt=pt[ot];for(let kt=0,bt=_t.length;kt<bt;kt++){const L=Y(_t[kt],mt[kt],Ut);lt(L.x,L.y,-U)}}}const St=g+x;for(let ct=0;ct<Z;ct++){const gt=h?Y(v[ct],vt[ct],St):v[ct];M?(w.copy(I.normals[0]).multiplyScalar(gt.x),C.copy(I.binormals[0]).multiplyScalar(gt.y),D.copy(y[0]).add(w).add(C),lt(D.x,D.y,D.z)):lt(gt.x,gt.y,0)}for(let ct=1;ct<=u;ct++)for(let gt=0;gt<Z;gt++){const U=h?Y(v[gt],vt[gt],St):v[gt];M?(w.copy(I.normals[ct]).multiplyScalar(U.x),C.copy(I.binormals[ct]).multiplyScalar(U.y),D.copy(y[ct]).add(w).add(C),lt(D.x,D.y,D.z)):lt(U.x,U.y,f/u*ct)}for(let ct=m-1;ct>=0;ct--){const gt=ct/m,U=d*Math.cos(gt*Math.PI/2),Ut=g*Math.sin(gt*Math.PI/2)+x;for(let ot=0,wt=X.length;ot<wt;ot++){const _t=Y(X[ot],at[ot],Ut);lt(_t.x,_t.y,f+U)}for(let ot=0,wt=R.length;ot<wt;ot++){const _t=R[ot];mt=pt[ot];for(let kt=0,bt=_t.length;kt<bt;kt++){const L=Y(_t[kt],mt[kt],Ut);M?lt(L.x,L.y+y[u-1].y,y[u-1].x+U):lt(L.x,L.y,f+U)}}}tt(),ht();function tt(){const ct=s.length/3;if(h){let gt=0,U=Z*gt;for(let Ut=0;Ut<Q;Ut++){const ot=H[Ut];zt(ot[2]+U,ot[1]+U,ot[0]+U)}gt=u+m*2,U=Z*gt;for(let Ut=0;Ut<Q;Ut++){const ot=H[Ut];zt(ot[0]+U,ot[1]+U,ot[2]+U)}}else{for(let gt=0;gt<Q;gt++){const U=H[gt];zt(U[2],U[1],U[0])}for(let gt=0;gt<Q;gt++){const U=H[gt];zt(U[0]+Z*u,U[1]+Z*u,U[2]+Z*u)}}n.addGroup(ct,s.length/3-ct,0)}function ht(){const ct=s.length/3;let gt=0;Et(X,gt),gt+=X.length;for(let U=0,Ut=R.length;U<Ut;U++){const ot=R[U];Et(ot,gt),gt+=ot.length}n.addGroup(ct,s.length/3-ct,1)}function Et(ct,gt){let U=ct.length;for(;--U>=0;){const Ut=U;let ot=U-1;ot<0&&(ot=ct.length-1);for(let wt=0,_t=u+m*2;wt<_t;wt++){const kt=Z*wt,bt=Z*(wt+1),L=gt+Ut+kt,b=gt+ot+kt,$=gt+ot+bt,et=gt+Ut+bt;Yt(L,b,$,et)}}}function lt(ct,gt,U){l.push(ct),l.push(gt),l.push(U)}function zt(ct,gt,U){Gt(ct),Gt(gt),Gt(U);const Ut=s.length/3,ot=E.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);re(ot[0]),re(ot[1]),re(ot[2])}function Yt(ct,gt,U,Ut){Gt(ct),Gt(gt),Gt(Ut),Gt(gt),Gt(U),Gt(Ut);const ot=s.length/3,wt=E.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);re(wt[0]),re(wt[1]),re(wt[3]),re(wt[1]),re(wt[2]),re(wt[3])}function Gt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function re(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wa[s.type]().fromJSON(s)),new gl(n,t.options)}}const fx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(h,1-g),new dt(x,1-p)]:[new dt(a,1-l),new dt(u,1-f),new dt(d,1-g),new dt(m,1-p)]}};function dx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ao extends be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,d=new P,g=new dt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const E=p+m,y=E,M=E+n+1,I=E+n+2,C=E+1;a.push(y,M,C),a.push(M,I,C)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class we extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new P,h=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const E=[],y=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const C=I/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(C+M,1-y),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){const y=u[p][E+1],M=u[p][E],I=u[p+1][E],C=u[p+1][E+1];(p!==0||o>0)&&d.push(y,M,C),(p!==n-1||l<Math.PI)&&d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gs extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new P,f=new P,h=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class px extends Ni{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Yh extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mx extends Yh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new le,Bc=new P,zc=new P;class gx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zc),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xx extends gx{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _x extends Yh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new xx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);const Rn=20.12,it={physics:{dt:1/240,maxStepsPerFrame:24,gravity:9.81,airDensity:1.2,maxMicroSteps:64,microStepDistance:.006},ball:{radius:.036,mass:.16,dragCoefficient:.28,magnusCoefficient:16e-5,spinDecay:.2,maxMagnusAccel:3.4},ground:{pitchRestitution:.58,pitchFriction:.24,outfieldRestitution:.48,outfieldFriction:.2,rollingResistance:.12,rollThreshold:.85},bat:{mass:1.28,totalLength:.965,bladeLength:.56,bladeWidth:.108,collisionWidth:.145,bladeFace:.02,bladeBack:-.032,handleRadius:.018,gripFromToe:.8,comFromToe:.39,inertiaTransverse:.09,inertiaLong:.0022,sweetSpotFromToe:.19,sweetSpotWidth:.15,restitution:.76,restitutionFloor:.54,handCouplingMass:1.4,edgeRestitutionLoss:.25,friction:.26,softHandsMin:.4,softHandsSpeed:4.5,swingPowerMultiplier:1.14,maxExitSpeed:52},control:{mouseSensitivity:1,joystickSensitivity:1,responsiveness:1,showJoystick:"auto",mouseRadPerPixel:.0068,joystickRangeA:1.75,joystickRangeB:1.85,springFrequency:46,damping:.92,maxTiltSpeed:62,maxTiltAccel:2600,faceFollowRate:30,faceVelocityRef:7,restTilt:{a:0,b:.25},tiltMin:{a:-1.45,b:-1.35},tiltMax:{a:1.45,b:3},recenterRate:0,handsRest:{x:.04,y:.81,z:-1.12},swingMemoryTau:.08},body:{x:-.1,z:-.8,radius:.21,height:1.5},camera:{position:{x:0,y:1.58,z:.82},pitchDeg:-14.5,verticalFov:66,minHorizontalFov:74},stumps:{z:0,spacing:.1143,height:.711,radius:.0175},field:{boundaryRadius:55,centerZ:-Rn/2,pitchHalfWidth:1.52},bowling:{speeds:{slow:[78,95],medium:[125,140],fastMedium:[125,140],swing:[140,150],fast:[145,160]},releaseHeight:2.15,lines:{outsideOff:[.18,.32],off:[.07,.14],middle:[-.03,.03],leg:[-.13,-.07],outsideLeg:[-.26,-.17]},lengths:{yorker:[1.1,1.8],full:[2.4,4.2],good:[4.4,6.2],short:[5,6.5]}},fielding:{maxSpeed:6.6,jogSpeed:3.6,keeperSpeed:5.8,accel:18,reactionBase:.18,reactionInfieldFast:.24,catchRadius:1.15,diveCatchRadius:1.55,fastShotCatchRadius:.62,keeperCatchRadius:1.45,keeperCatchZoneRadius:6.5,keeperGroundRadius:3.8,keeperDepthSlow:2.35,keeperDepthFast:8.75,slipDepthSlow:2.85,slipDepthFast:8.05,slipWidthSlow:2.4,slipWidthFast:3.6,minSeparation:2.6,minCatchHeight:.14,maxCatchHeight:2.38,minCatchAirTime:.12,stopRadius:1.1,slideStopRadius:1.45,positions:[{id:"keeper",name:"Wicketkeeper",x:.22,z:3.8,isKeeper:!0,ring:"keeper"},{id:"slip",name:"First Slip",x:3.1,z:4.3,ring:"close"},{id:"point",name:"Point",x:19.5,z:-2.5,ring:"infield"},{id:"cover",name:"Cover",x:17.5,z:-14.5,ring:"infield"},{id:"midOff",name:"Mid-Off",x:6.8,z:-24.5,ring:"infield"},{id:"midOn",name:"Mid-On",x:-6.8,z:-24.5,ring:"infield"},{id:"midWicket",name:"Mid-Wicket",x:-18,z:-13.5,ring:"infield"},{id:"squareLeg",name:"Square Leg",x:-17.5,z:1.5,ring:"infield"},{id:"longOff",name:"Long-Off",x:14.5,z:-53.5,ring:"boundary"},{id:"longOn",name:"Long-On",x:-14.5,z:-53.5,ring:"boundary"},{id:"deepCover",name:"Deep Cover",x:33,z:-38.5,ring:"boundary"},{id:"deepMidWicket",name:"Deep Mid-Wicket",x:-34,z:-34.5,ring:"boundary"}]},game:{ballsPerOver:6,wickets:10,deadBallTimeout:8.5,resultPause:1.25},audio:{muted:!1,volume:.9}},Zh="physics-cricket-settings-v1";function vx(){try{const i=localStorage.getItem(Zh);if(!i)return;const t=JSON.parse(i);for(const e of["mouseSensitivity","joystickSensitivity","responsiveness"])typeof t[e]=="number"&&isFinite(t[e])&&(it.control[e]=t[e]);typeof t.showJoystick=="string"&&(it.control.showJoystick=t.showJoystick),typeof t.muted=="boolean"&&(it.audio.muted=t.muted),typeof t.volume=="number"&&isFinite(t.volume)&&(it.audio.volume=Math.max(0,Math.min(1,t.volume)))}catch{}}function lo(){try{const i=it.control,t=it.audio;localStorage.setItem(Zh,JSON.stringify({mouseSensitivity:i.mouseSensitivity,joystickSensitivity:i.joystickSensitivity,responsiveness:i.responsiveness,showJoystick:i.showJoystick,muted:!!t.muted,volume:Math.max(0,Math.min(1,Number(t.volume)||0))}))}catch{}}const kc=new P,Ko=new P,Jo=new P,Hc=new le;function oi(i,t,e){return i<t?t:i>e?e:i}function zs(i,t,e){const n=oi((e-i)/(t-i),0,1);return n*n*(3-2*n)}function $h(i){return i-.45*zs(-.2,1.1,i)}function Mx(i,t,e){const n=oi(i,-1.5,1.5),s=$h(t),r=Math.cos(n);return e.set(Math.sin(n),-r*Math.cos(s),-r*Math.sin(s))}class yx{constructor(){const t=it.control;this.tilt=new dt(t.restTilt.a,t.restTilt.b),this.tiltVel=new dt,this.target=this.tilt.clone(),this.stepTarget=this.tilt.clone(),this.position=new P,this.quaternion=new Ze,this.prevPosition=new P,this.prevQuaternion=new Ze,this.hands=new P,this.dir=new P(0,-1,0),this.face=new P(0,0,-1),this.sweetLocal=new P(0,it.bat.sweetSpotFromToe,it.bat.bladeFace),this.sweetPos=new P,this.prevSweetPos=new P,this.sweetVel=new P,this.intentVel=new P,this.swingMemoryVel=new P,this.push=new P,this.prevFreeSweet=new P,this.lastDt=it.physics.dt,this.reset()}reset(){const t=it.control;this.tilt.set(t.restTilt.a,t.restTilt.b),this.tiltVel.set(0,0),this.target.copy(this.tilt),this.stepTarget.copy(this.tilt),this.sweetVel.set(0,0,0),this.intentVel.set(0,0,0),this.swingMemoryVel.set(0,0,0),this._computePose(0,!0),this.prevFreeSweet.subVectors(this.sweetPos,this.push),this.prevPosition.copy(this.position),this.prevQuaternion.copy(this.quaternion),this.prevSweetPos.copy(this.sweetPos)}clampTarget(t){const e=it.control;return t.x=oi(t.x,e.tiltMin.a,e.tiltMax.a),t.y=oi(t.y,e.tiltMin.b,e.tiltMax.b),t}addTargetDelta(t,e){this.target.x+=t,this.target.y+=e,this.clampTarget(this.target)}setTargetAbsolute(t,e){this.target.set(t,e),this.clampTarget(this.target)}recenter(t,e){if(e<=0)return;const n=it.control.restTilt,s=1-Math.exp(-e*t);this.target.x+=(n.a-this.target.x)*s,this.target.y+=(n.b-this.target.y)*s}step(t,e){const n=it.control,s=n.responsiveness,r=n.springFrequency*Math.sqrt(s),o=n.damping;this.stepTarget.copy(e),this.prevPosition.copy(this.position),this.prevQuaternion.copy(this.quaternion),this.prevSweetPos.copy(this.sweetPos);let a=r*r*(e.x-this.tilt.x)-2*o*r*this.tiltVel.x,l=r*r*(e.y-this.tilt.y)-2*o*r*this.tiltVel.y;const c=n.maxTiltAccel*s,u=Math.hypot(a,l);u>c&&(a*=c/u,l*=c/u),this.tiltVel.x+=a*t,this.tiltVel.y+=l*t;const f=this.tiltVel.length();if(f>n.maxTiltSpeed&&this.tiltVel.multiplyScalar(n.maxTiltSpeed/f),this.tilt.x+=this.tiltVel.x*t,this.tilt.y+=this.tiltVel.y*t,this.tilt.x=oi(this.tilt.x,n.tiltMin.a-.05,n.tiltMax.a+.05),this.tilt.y=oi(this.tilt.y,n.tiltMin.b-.1,n.tiltMax.b+.1),this._computePose(t,!1),this.lastDt=t,t>0){this.sweetVel.subVectors(this.sweetPos,this.prevSweetPos).divideScalar(t),this.intentVel.subVectors(this.sweetPos,this.push).sub(this.prevFreeSweet).divideScalar(t);const h=Math.exp(-t/(n.swingMemoryTau||.075));if(this.swingMemoryVel.multiplyScalar(h),this.intentVel.lengthSq()>this.swingMemoryVel.lengthSq()){this.swingMemoryVel.copy(this.intentVel);const d=this.swingMemoryVel.length();d>28&&this.swingMemoryVel.multiplyScalar(28/d)}}this.prevFreeSweet.subVectors(this.sweetPos,this.push)}_computePose(t,e){const n=it.control,s=it.bat,r=this.tilt.x,o=this.tilt.y,a=n.handsRest,l=zs(-.2,1.1,o);this.hands.set(a.x+.16*Math.tanh(r*.9),a.y+.36*zs(.9,2.6,o)+.06*Math.min(Math.abs(r),1.4)*zs(.4,1.4,o),a.z-.3*l+.12*zs(1.8,2.9,o)),Mx(r,o,this.dir),this.position.copy(this.hands).addScaledVector(this.dir,s.gripFromToe);const c=$h(o),u=Jo.set(0,Math.sin(c),-Math.cos(c));u.addScaledVector(this.dir,-u.dot(this.dir)).normalize();const f=this.intentVel,h=f.dot(u),d=Math.abs(h)-h,g=1/n.faceVelocityRef,x=kc.set(u.x+(f.x+d*u.x)*g,u.y+(f.y+d*u.y)*g,u.z+(f.z+d*u.z)*g);x.addScaledVector(this.dir,-x.dot(this.dir)),x.lengthSq()<1e-8&&x.copy(u),x.normalize(),e?this.face.copy(x):this.face.lerp(x,1-Math.exp(-n.faceFollowRate*Math.sqrt(n.responsiveness)*t)),this.face.addScaledVector(this.dir,-this.face.dot(this.dir)),this.face.lengthSq()<1e-8&&this.face.copy(x),this.face.normalize(),this._applyConstraints();const m=Ko.copy(this.dir).negate(),p=Jo.crossVectors(m,this.face).normalize();Hc.makeBasis(p,m,this.face),this.quaternion.setFromRotationMatrix(Hc),this.sweetPos.copy(this.sweetLocal).applyQuaternion(this.quaternion).add(this.position)}_applyConstraints(){const t=it.bat,e=t.bladeWidth*.5,n=Ko.copy(this.dir).negate(),s=Jo.crossVectors(n,this.face).normalize(),r=[[0,0,0],[-e,0,t.bladeFace],[e,0,t.bladeFace],[-e,0,t.bladeBack],[e,0,t.bladeBack],[-e,t.bladeLength,t.bladeFace],[e,t.bladeLength,t.bladeFace]];let o=0;for(let a=0;a<r.length;a++){const l=r[a],c=this.position.y+o+l[0]*s.y+l[1]*n.y+l[2]*this.face.y;c<.003&&(o+=.003-c)}this.push.set(0,o,0),o&&(this.position.y+=o,this.hands.y+=o)}poseAt(t,e,n){e.lerpVectors(this.prevPosition,this.position,t),n.slerpQuaternions(this.prevQuaternion,this.quaternion,t)}pointVelocity(t,e){const n=kc.copy(t).applyQuaternion(this.quaternion).add(this.position),s=Ko.copy(t).applyQuaternion(this.prevQuaternion).add(this.prevPosition);e.subVectors(n,s).divideScalar(this.lastDt||it.physics.dt);const r=it.bat,o=r.gripFromToe-r.sweetSpotFromToe,a=oi(Math.abs(r.gripFromToe-t.y),.18,r.gripFromToe),l=oi(a/o,.35,1.25),c=this.swingMemoryVel.length()*l;return c>e.length()&&c>2&&e.copy(this.swingMemoryVel).multiplyScalar(l),e}get sweetSpeed(){return Math.max(this.sweetVel.length(),this.swingMemoryVel.length())}}const Br=new P,Ns=new P,Sx=new Ze;function jr(i,t){return Math.abs(i)<it.field.pitchHalfWidth&&t<1.3&&t>-Rn-1.3}class Kh{constructor(){this.pos=new P,this.vel=new P,this.spin=new P,this.prevPos=new P,this.orientation=new Ze,this.prevOrientation=new Ze,this.active=!1,this.rolling=!1,this.events=[];const t=it.ball;this.dragK=.5*it.physics.airDensity*t.dragCoefficient*Math.PI*t.radius*t.radius/t.mass}launch(t,e,n=null){this.pos.copy(t),this.prevPos.copy(t),this.vel.copy(e),n?this.spin.copy(n):this.spin.set(-e.length()*2,0,0),this.active=!0,this.rolling=!1}step(t){if(this.prevPos.copy(this.pos),this.prevOrientation.copy(this.orientation),!this.active)return;const e=it.ball,n=it.physics.gravity,s=e.radius,r=this.vel,o=r.length();if(this.rolling){const l=Math.hypot(r.x,r.z),c=it.ground.rollingResistance*n*(jr(this.pos.x,this.pos.z)?.6:1)+this.dragK*l*l,u=Math.max(0,l-c*t);l>1e-6?(r.x*=u/l,r.z*=u/l):(r.x=0,r.z=0),r.y=0,this.pos.x+=r.x*t,this.pos.z+=r.z*t,this.pos.y=s,this.spin.set(r.z/s,0,-r.x/s)}else{Br.set(0,-n,0),Br.addScaledVector(r,-this.dragK*o),Ns.crossVectors(this.spin,r).multiplyScalar(e.magnusCoefficient);const l=Ns.length();l>e.maxMagnusAccel&&Ns.multiplyScalar(e.maxMagnusAccel/l),Br.add(Ns),r.addScaledVector(Br,t),this.pos.addScaledVector(r,t),this.spin.multiplyScalar(Math.exp(-e.spinDecay*t)),this.pos.y<s&&r.y<0&&this._bounce(s)}const a=this.spin.length();if(a>1e-4){const l=Sx.setFromAxisAngle(Ns.copy(this.spin).divideScalar(a),a*t);this.orientation.premultiply(l)}}_bounce(t){const e=it.ground,n=this.vel,s=jr(this.pos.x,this.pos.z),r=s?e.pitchRestitution:e.outfieldRestitution,o=s?e.pitchFriction:e.outfieldFriction,a=-n.y;this.pos.y=t+(t-this.pos.y)*r,n.y=a*r;const l=this.spin,c=n.x+l.z*t,u=n.z-l.x*t,f=Math.hypot(c,u);if(f>1e-6){const h=Math.min(o*(1+r)*a,f*.2857142857142857),d=-c/f*h,g=-u/f*h;n.x+=d,n.z+=g;const x=5/(2*t);l.x+=-g*x,l.z+=d*x}this.events.push({type:"bounce",onPitch:s,speed:a,pos:this.pos.clone()}),n.y<e.rollThreshold&&(n.y=0,this.pos.y=t,this.rolling=!0)}}const Vn=new P,Vc=new P,Gc=new P,jo=new Ze,Wc=new Ze,Xc=new P;function mn(i,t,e){return i<t?t:i>e?e:i}function Fs(i,t,e){const n=mn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Qr(i,t,e){const n=it.bat,s=(n.collisionWidth||n.bladeWidth)/2,r=-s,o=s,a=0,l=n.bladeLength,c=n.bladeBack,u=n.bladeFace;let f,h;if(!(i.x>r&&i.x<o&&i.y>a&&i.y<l&&i.z>c&&i.z<u))t.set(mn(i.x,r,o),mn(i.y,a,l),mn(i.z,c,u)),e.subVectors(i,t),f=e.length(),e.divideScalar(f||1);else{const I=[i.x-r,o-i.x,i.y-a,l-i.y,i.z-c,u-i.z];let C=0;for(let w=1;w<6;w++)I[w]<I[C]&&(C=w);t.copy(i),e.set(0,0,0),C===0&&(t.x=r,e.x=-1),C===1&&(t.x=o,e.x=1),C===2&&(t.y=a,e.y=-1),C===3&&(t.y=l,e.y=1),C===4&&(t.z=c,e.z=-1),C===5&&(t.z=u,e.z=1),f=-I[C]}h="blade";const g=(c+u)/2,x=mn(i.y,l,n.totalLength),m=i.x,p=i.y-x,E=i.z-g,y=Math.hypot(m,p,E),M=y-n.handleRadius;return M<f&&(f=M,h="handle",y>1e-7?e.set(m/y,p/y,E/y):e.set(0,0,1),t.set(0,x,g).addScaledVector(e,n.handleRadius)),Qr.region=h,f}Qr.region="blade";function Ex(i,t,e){const n=it.ball.radius,s=t.prevPos,r=t.pos,o=it.bat.totalLength/2,a=Xc.set(0,o,0).applyQuaternion(i.prevQuaternion).add(i.prevPosition),l=a.x,c=a.y,u=a.z,f=Xc.set(0,o,0).applyQuaternion(i.quaternion).add(i.position),h=i.position.distanceTo(i.prevPosition)+2*o*i.quaternion.angleTo(i.prevQuaternion),d=s.distanceTo(r),g=o+.08+n+h+d,x=Math.hypot(s.x-l,s.y-c,s.z-u),m=r.distanceTo(f);if(Math.min(x,m)>g)return null;const p=it.physics,E=mn(Math.ceil((h+d)/p.microStepDistance),1,p.maxMicroSteps),y=new P;for(let M=1;M<=E;M++){const I=M/E;if(i.poseAt(I,y,jo),Wc.copy(jo).invert(),Vn.lerpVectors(s,r,I).sub(y).applyQuaternion(Wc),Qr(Vn,Gc,Vc)<n){const w=bx(i,t,Gc.clone(),Vc.clone(),Qr.region,y,jo,I,e);if(w)return w}}return null}function bx(i,t,e,n,s,r,o,a,l){const c=it.bat,u=it.ball,f=u.radius,h=(c.collisionWidth||c.bladeWidth)/2,d=n.clone();if(s==="blade"&&e.z>=-.005&&e.y>.012){const ht=mn(e.x/h,-1,1),Et=Math.abs(ht);if(Et<.88)d.set(ht*.3,.05,1).normalize();else{const lt=Fs(.85,1,Et);d.set(Math.sign(ht)*(.3+.58*lt),.06,1-.55*lt).normalize()}}const g=d.clone().applyQuaternion(o).normalize(),x=e.clone().applyQuaternion(o).add(r),m=i.pointVelocity(e,new P),p=m.length();if(p>3.5){const Et=1+((c.swingPowerMultiplier||1.25)-1)*Fs(3.5,11,p);if(m.multiplyScalar(Et),s==="blade"&&g.z<-.5&&(m.y>1.5||i.tilt.y>.35)){const lt=.24*Fs(5,16,p)*Fs(.1,.9,i.tilt.y);g.y=mn(g.y+lt,-.35,.62),g.normalize()}}const E=g.clone().multiplyScalar(-f),M=t.vel.clone().add(new P().crossVectors(t.spin,E)).sub(m),I=M.dot(g);if(I>=-.05)return null;const C=e.clone().sub(new P(0,c.comFromToe,0)),w=new P().crossVectors(C,d),_=1/(1/(c.mass+c.handCouplingMass)+w.x*w.x/c.inertiaTransverse+w.y*w.y/c.inertiaLong+w.z*w.z/c.inertiaTransverse);let v,R,k;if(s==="blade"){v=c.restitutionFloor+(1-c.restitutionFloor)*Math.exp(-Math.pow((e.y-c.sweetSpotFromToe)/c.sweetSpotWidth,2));const ht=mn(Math.abs(e.x)/h,0,1);R=1-c.edgeRestitutionLoss*Math.pow(ht,3),k=Math.max(.25,d.z)}else v=.45,R=.7,k=.3;const H=Math.max(0,m.dot(g)),X=c.softHandsMin+(1-c.softHandsMin)*Fs(0,c.softHandsSpeed,H),Y=c.restitution*v*R*(.75+.25*k)*X,Z=-(1+Y)*I/(1/u.mass+1/_),Q=g.clone().multiplyScalar(Z/u.mass),q=M.clone().addScaledVector(g,-I),at=q.length(),pt=.4*u.mass*f*f;if(at>1e-5){const ht=at/(3.5/u.mass+1/_),Et=Math.min(c.friction*Z,ht),lt=q.multiplyScalar(-Et/at);Q.addScaledVector(lt,1/u.mass),t.spin.add(new P().crossVectors(E,lt).divideScalar(pt))}const mt=t.vel.length();t.vel.add(Q);let vt=t.vel.length();vt>c.maxExitSpeed&&(t.vel.multiplyScalar(c.maxExitSpeed/vt),vt=c.maxExitSpeed),t.pos.copy(x).addScaledVector(g,f+.002).addScaledVector(t.vel,(1-a)*l),t.rolling=!1,typeof i.onBallImpact=="function"&&i.onBallImpact(H);const St=mn(v*R*k,0,1),tt=s==="handle"||k<.72||Math.abs(e.x)>h*.86;return{type:"bat",region:s,quality:St,edge:tt,restitution:Y,effectiveMass:_,contactLocal:e,normal:g,batSpeed:m.length(),batNormalSpeed:H,incomingSpeed:mt,exitSpeed:vt,impulse:Z,pos:x}}function qc(i,t,e){const n=it.stumps,s=it.ball.radius,r=i.prevPos,o=i.pos,a=Math.min(r.z,o.z);if(Math.max(r.z,o.z)<e-.3||a>e+.3||Math.min(r.y,o.y)>n.height+.06)return null;const c=mn(Math.ceil(r.distanceTo(o)/.008),1,64);for(let u=1;u<=c;u++){Vn.lerpVectors(r,o,u/c);for(let f=-1;f<=1;f++){const h=f*n.spacing,d=mn(Vn.y,0,n.height+.015),g=Vn.x-h,x=Vn.y-d,m=Vn.z-e,p=Math.hypot(g,x,m);if(p<s+n.radius){const E=new P(g,x,m).divideScalar(p||1),y=i.vel.dot(E),M=i.vel.length();return y<0&&i.vel.addScaledVector(E,-1.25*y),i.vel.multiplyScalar(.7),i.pos.copy(Vn).addScaledVector(E,s+n.radius-p+.002),i.rolling=!1,{type:"stumps",stump:f,speed:M,normal:E,pos:Vn.clone()}}}}return null}const Ne=0,Fe=-1.22;function Pe(i,t,e){return i<t?t:i>e?e:i}function yn(i,t,e){return i+(t-i)*e}function Mi(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Me(i,t=.8){const e=it.field,n=Math.max(1,e.boundaryRadius-t),s=i.x,r=i.z-e.centerZ,o=Math.hypot(s,r);if(o>n){const a=n/o;i.x=s*a,i.z=e.centerZ+r*a}}class Tx{constructor(){this.fielders=it.fielding.positions.map(t=>{const e=new P(t.x,0,t.z),n=e.clone(),s=Math.atan2(Ne-t.x,Fe-t.z);return{id:t.id,name:t.name,isKeeper:!!t.isKeeper,ring:t.ring,defaultHome:e,home:n,baseFacing:s,pos:n.clone(),vel:new P,target:n.clone(),facing:s,state:"idle",stridePhase:0,reactionTimer:0,actionTimer:0,jumpY:0,_jumpPeak:0,diveDir:0,catchStyle:"chest",stopStyle:"pickup",catchHeight:1.2,_role:"idle",_interceptPt:n.clone(),_ballDist:99,_ballY:0}}),this.byId={};for(const t of this.fielders)this.byId[t.id]=t;this.keeper=this.fielders.find(t=>t.isKeeper)||this.fielders[0],this.slip=this.byId.slip||null,this._backupPt=new P,this._groundPt=new P,this._scored=[],this.ballPos=new P(0,-10,0),this.ballVel=new P,this.ballActive=!1,this.flightSamples=[],this.groundSamples=[],this.groundEndSpot=new P,this.primaryGroundChaser=null,this.shotHistory=[],this.deliveryContext={pace:"medium",kmh:112,lineX:0},this.currentTactic="Balanced Straight-V",this.activeKeeperCatchZone=it.fielding.keeperCatchZoneRadius,this.resetMatch()}resetMatch(){this.shotHistory.length=0,this.deliveryContext={pace:"medium",kmh:112,lineX:0},this.currentTactic="Balanced Straight-V",this.activeKeeperCatchZone=it.fielding.keeperCatchZoneRadius;for(const t of this.fielders)t.home.copy(t.defaultHome),t.baseFacing=Math.atan2(Ne-t.home.x,Fe-t.home.z);this.resetDelivery()}resetDelivery(){for(const t of this.fielders)t.pos.copy(t.home),t.vel.set(0,0,0),t.target.copy(t.home),t.baseFacing=Math.atan2(Ne-t.home.x,Fe-t.home.z),t.facing=t.baseFacing,t.state="idle",t.stridePhase=0,t.reactionTimer=0,t.actionTimer=0,t.jumpY=0,t._jumpPeak=0,t.diveDir=0,t.catchStyle="chest",t.stopStyle="pickup",t.catchHeight=1.2,t._role="idle",t._interceptPt.copy(t.home),t._ballDist=99,t._ballY=0;this.hit=!1,this.groundedAfterHit=!1,this.hitTime=-1,this.firstContact=null,this.resolved=!1,this.heldBallPos=null,this.holder=null,this.landingSpot=null,this.flightSamples.length=0,this.groundSamples.length=0,this.groundEndSpot.set(0,0,0),this.designatedCatcher=null,this.primaryGroundChaser=null,this.primaryChasers=[],this.ballActive=!1,this.ballPos.set(0,-10,0),this.ballVel.set(0,0,0)}setDeliveryContext(t){const e=it.fielding;this.deliveryContext=t||{pace:"medium",kmh:112,lineX:0};const n=(t==null?void 0:t.pace)==="fast"?136:(t==null?void 0:t.pace)==="slow"?86:112,s=(t==null?void 0:t.kmh)??n,r=Pe((s-80)/62,0,1);for(const a of this.fielders)a.home.copy(a.defaultHome);const o=Pe((t==null?void 0:t.lineX)||0,-.35,.35)*.35;this.keeper.home.set(.2+.12*r+o,0,yn(e.keeperDepthSlow,e.keeperDepthFast,r)),this.slip&&this.slip.home.set(yn(e.slipWidthSlow,e.slipWidthFast,r),0,yn(e.slipDepthSlow,e.slipDepthFast,r)),this.activeKeeperCatchZone=e.keeperCatchZoneRadius+r*1.6,this._applyTacticalFieldShifts(r);for(const a of this.fielders)Me(a.home,1.4);this._enforceHomeSeparation();for(const a of this.fielders)a.baseFacing=Math.atan2(Ne-a.home.x,Fe-a.home.z),a.pos.copy(a.home),a.target.copy(a.home),a._interceptPt.copy(a.home),a.facing=a.baseFacing}_applyTacticalFieldShifts(t){const e=this.shotHistory.length,n=1+(t-.45)*.1;if(e>=2){let s=0,r=0,o=0,a=0,l=0;for(let f=0;f<e;f++){const h=this.shotHistory[f],d=1+f*.35;l+=d,h.lofted&&(a+=d),Math.abs(h.angleDeg)<=24?s+=d:h.angleDeg>24?r+=d:o+=d}const c=l>0?a/l:0,u=(f,h,d)=>{this.byId[f]&&this.byId[f].home.set(h,0,d)};r>s&&r>=o?(this.currentTactic="Off-Side Cover Trap",u("longOff",16.5,-52),u("longOn",-8.5,-54.5),u("deepCover",35.5,-32),u("cover",16,-16.5),u("point",20,-5.5),u("midOff",9.2,-23.5)):o>s&&o>r?(this.currentTactic="Leg-Side Mid-Wicket Trap",u("longOn",-16.5,-52),u("longOff",8.5,-54.5),u("deepMidWicket",-36,-28),u("midOn",-9.2,-23.5),u("midWicket",-17.5,-16),u("squareLeg",-18.5,-2)):(this.currentTactic="Straight-V Boundary Trap",u("longOff",11.2,-54.2),u("longOn",-11.2,-54.2),u("midOff",8.5,-24),u("midOn",-8.5,-24));for(const f of this.fielders){if(f.ring!=="infield")continue;const h=f.home.x-Ne,d=f.home.z-Fe;f.home.set(Ne+h*n,0,Fe+d*n)}if(c>=.45){const f=it.field.centerZ;for(const h of this.fielders)if(h.ring==="infield"){const d=h.home.x-Ne,g=h.home.z-Fe,x=Math.hypot(d,g)||1;h.home.x+=d/x*3.2,h.home.z+=g/x*3.2}else if(h.ring==="boundary"){const d=h.home.x,g=h.home.z-f,x=Math.hypot(d,g)||1,m=52.5;h.home.set(d/x*m,0,f+g/x*m)}}else if(c<=.15&&e>=3){for(const f of this.fielders)if(f.ring==="infield"){const h=f.home.x-Ne,d=f.home.z-Fe,g=Math.hypot(h,d)||1;f.home.x-=h/g*1.8,f.home.z-=d/g*1.8}}}else{this.currentTactic="Balanced Straight-V";for(const s of this.fielders){if(s.ring!=="infield")continue;const r=s.home.x-Ne,o=s.home.z-Fe;s.home.set(Ne+r*n,0,Fe+o*n)}}}_enforceHomeSeparation(){const t=it.fielding.minSeparation||2.6,e=this.fielders;for(let n=0;n<e.length;n++){const s=e[n];for(let r=n+1;r<e.length;r++){const o=e[r];let a=o.home.x-s.home.x,l=o.home.z-s.home.z,c=Math.hypot(a,l);if(c>=t)continue;c<1e-4&&(a=1,l=0,c=1);const u=t-c,f=a/c,h=l/c,d=s.isKeeper?0:o.isKeeper?1:.5,g=1-d;s.home.x-=f*u*d,s.home.z-=h*u*d,o.home.x+=f*u*g,o.home.z+=h*u*g,Me(s.home,1.4),Me(o.home,1.4)}}}onBatHit(t,e){if(this.hit)return;const n=it.fielding;if(this.hit=!0,this.hitTime=t.time,this.firstContact=t,!t.edge&&t.exitSpeed>8.5){const s=Math.atan2(e.vel.x,-e.vel.z)*180/Math.PI,r=e.vel.y>6.2&&t.exitSpeed>17;this.shotHistory.push({angleDeg:s,exitSpeed:t.exitSpeed,lofted:r}),this.shotHistory.length>8&&this.shotHistory.shift()}(e.vel.y<-.8||e.pos.y<.14&&e.vel.y<=.4)&&(this.groundedAfterHit=!0),this.landingSpot=this._predictLanding(e);for(const s of this.fielders)t.edge?s.reactionTimer=s.isKeeper||s.id==="slip"?.07:.15:s.ring==="infield"&&t.exitSpeed>30?s.reactionTimer=n.reactionInfieldFast:s.reactionTimer=n.reactionBase}onBounce(t,e){this.hit&&(t.time-this.hitTime>.045||e.vel.y<2.2)&&(this.groundedAfterHit=!0)}_predictLanding(t){const e=it.ball,n=it.physics.gravity,s=e.radius,r=1/60;this.flightSamples.length=0;let o=t.pos.x,a=t.pos.y,l=t.pos.z,c=t.vel.x,u=t.vel.y,f=t.vel.z,h=t.spin.x,d=t.spin.y,g=t.spin.z,x=a,m=0;const p=Math.exp(-e.spinDecay*r);if(a<=s&&u<=0)return{x:o,z:l,tFlight:0,maxH:x,vx:c,vz:f};for(let E=0;E<360;E++){const y=Math.hypot(c,u,f);let M=-t.dragK*y*c,I=-n-t.dragK*y*u,C=-t.dragK*y*f,w=(d*f-g*u)*e.magnusCoefficient,D=(g*c-h*f)*e.magnusCoefficient,_=(h*u-d*c)*e.magnusCoefficient;const v=Math.hypot(w,D,_);if(v>e.maxMagnusAccel){const R=e.maxMagnusAccel/v;w*=R,D*=R,_*=R}if(M+=w,I+=D,C+=_,c+=M*r,u+=I*r,f+=C*r,o+=c*r,a+=u*r,l+=f*r,h*=p,d*=p,g*=p,m+=r,a>x&&(x=a),E%3===2&&a>s&&this.flightSamples.push({x:o,y:a,z:l,t:m}),a<=s)return{x:o,z:l,tFlight:m,maxH:x,vx:c,vz:f}}return{x:o,z:l,tFlight:m,maxH:x,vx:c,vz:f}}step(t,e,n,s){var f;const r=it.fielding;if(e){this.ballPos.copy(e.pos),this.ballVel.copy(e.vel),this.ballActive=!!e.active;for(const h of this.fielders)h._ballDist=Math.hypot(e.pos.x-h.pos.x,e.pos.z-h.pos.z),h._ballY=e.pos.y}if(this.resolved){const h=this.holder;if(h){h.actionTimer+=t;const g=h.state==="diving"?5:8.5;if(h.vel.multiplyScalar(Math.exp(-g*t)),h.pos.addScaledVector(h.vel,t),Me(h.pos,.7),h.state==="catching"&&h._jumpPeak>0)if(h.actionTimer<.32){const x=h.actionTimer/.32;h.jumpY=h._jumpPeak*Math.cos(x*Math.PI*.5)}else h.jumpY=0;this.heldBallPos&&this._updateHeldBallPosition(h)}const d=h?h.pos:this.ballPos;for(const g of this.fielders){if(g===h)continue;g.vel.multiplyScalar(Math.exp(-6.5*t)),g.pos.addScaledVector(g.vel,t),Me(g.pos,.75);const x=g.vel.length();x>.2?g.stridePhase+=x*t*2.8:(g.state=g.isKeeper?"keeper_guard":"idle",g.facing=Mi(g.facing,Math.atan2(d.x-g.pos.x,d.z-g.pos.z),Pe(10*t,0,1)))}return}if(!e.active)return;if(!this.hit){for(const h of this.fielders)if(h.ring==="infield"){if(e.pos.z<-6.5){const d=Ne-h.home.x,g=Fe-h.home.z,x=Math.hypot(d,g)||1;h.target.set(h.home.x+d/x*.55,0,h.home.z+g/x*.55),this._steerFielder(h,t,r.jogSpeed*.45,!1)}else h.vel.multiplyScalar(Math.exp(-12*t));h.state=h.vel.lengthSq()>.04?"walk_in":"idle",h.state==="idle"&&(h.facing=h.baseFacing)}if(e.pos.z>-2.5){const h=this.keeper,d=Pe(e.pos.x+e.vel.x*.12,-2.2,2.2);h.target.set(d,0,h.home.z),this._steerFielder(h,t,r.keeperSpeed,!0);const g=Math.hypot(e.pos.x-h.pos.x,e.pos.z-h.pos.z);e.pos.z>=h.pos.z-.35&&g<1.35&&e.pos.y<1.95&&this._completeStop(h,e,s,!1,"keeper_take")}return}const o=n-this.hitTime;e.rolling&&o>.08&&(this.groundedAfterHit=!0);const a=it.field,l=Math.hypot(e.pos.x,e.pos.z-a.centerZ);if(!(l<a.boundaryRadius-.15)){for(const h of this.fielders)h.vel.multiplyScalar(Math.exp(-8*t)),h.vel.lengthSq()<.04&&(h.state="idle");return}(this.groundedAfterHit||e.rolling||!this.landingSpot)&&this._updateGroundPath(e),this._assignChasers(e,o);for(const h of this.fielders){if(h._role==="idle"||o<h.reactionTimer){h.vel.multiplyScalar(Math.exp(-8*t)),h.vel.lengthSq()<.04&&(h.state=h.isKeeper?"keeper_guard":"idle",h.facing=Mi(h.facing,Math.atan2(e.pos.x-h.pos.x,e.pos.z-h.pos.z),Pe(14*t,0,1)));continue}if(this._computeFielderTarget(h,e,o),h._role==="keeper_guard"){const x=Math.hypot(e.pos.x-h.home.x,e.pos.z-h.home.z),m=e.pos.z<-2||x>10?r.jogSpeed*1.1:r.jogSpeed*.85;this._steerFielder(h,t,m,!1),h.vel.length()>.25?h.state="backup":(h.state="keeper_guard",h.facing=Mi(h.facing,Math.atan2(e.pos.x-h.pos.x,e.pos.z-h.pos.z),Pe(16*t,0,1)));continue}let d=r.jogSpeed;h._role==="catcher"||h._role==="chase"?d=h.isKeeper?r.keeperSpeed:r.maxSpeed:h._role==="relay"?d=r.jogSpeed*.85:h._role==="watch_shift"&&(d=r.jogSpeed*.55),this._steerFielder(h,t,d,!1);const g=h.vel.length();h._role==="catcher"?Math.hypot(h.target.x-h.pos.x,h.target.z-h.pos.z)<.85&&g<1.4?(h.state="set_catch",h.facing=Mi(h.facing,Math.atan2(e.pos.x-h.pos.x,e.pos.z-h.pos.z),Pe(18*t,0,1))):h.state="chasing":h._role==="chase"?(h.state=g>.2?"chasing":"idle",h.state==="idle"&&(h.facing=Mi(h.facing,Math.atan2(e.pos.x-h.pos.x,e.pos.z-h.pos.z),Pe(14*t,0,1)))):(h.state=g>.2?"backup":"idle",h.state==="idle"&&(h.facing=Mi(h.facing,Math.atan2(e.pos.x-h.pos.x,e.pos.z-h.pos.z),Pe(14*t,0,1))))}if(this._enforceSeparation(),!this.groundedAfterHit&&!e.rolling&&o>=r.minCatchAirTime&&l<a.boundaryRadius-.4&&e.pos.y>=r.minCatchHeight&&e.pos.y<=r.maxCatchHeight){const h=this.firstContact&&!this.firstContact.edge&&this.firstContact.quality>.78&&this.firstContact.exitSpeed>31&&o<.48;if(!(h&&e.pos.y>=1.85)){const d=this._orderedCatchCandidates(e,o);for(const g of d){const x=e.pos.x-g.pos.x,m=e.pos.z-g.pos.z,p=Math.hypot(x,m);let E;if((g.isKeeper||g.id==="slip")&&((f=this.firstContact)!=null&&f.edge)?E=r.keeperCatchRadius:h?E=r.fastShotCatchRadius:o>.5?E=r.diveCatchRadius:E=r.catchRadius,p<=E){const y=x*(e.vel.x-g.vel.x)+m*(e.vel.z-g.vel.z),M=e.pos.y+e.vel.y*.035,I=Math.hypot(e.pos.x+e.vel.x*.035,e.pos.z+e.vel.z*.035-a.centerZ),C=M>=r.minCatchHeight+.06&&M<=r.maxCatchHeight-.05&&I<a.boundaryRadius-.45;if(y<-.15&&p>.28&&C)continue;this._completeCatch(g,e,p,s);return}}}}if((this.groundedAfterHit||e.rolling||e.pos.y<r.minCatchHeight)&&o>=.14&&l<a.boundaryRadius-.25&&e.pos.y<=1.25){const h=e.vel.length(),d=l>a.boundaryRadius-9.5&&h>3.2,g=this._orderedStopCandidates(e,o);for(const x of g){const m=e.pos.x-x.pos.x,p=e.pos.z-x.pos.z,E=Math.hypot(m,p);let y=r.stopRadius;if(d?y=r.slideStopRadius:h>30&&o<.42?y=.75:h<20&&o>.45&&(y=r.slideStopRadius),E<=y){if(m*(e.vel.x-x.vel.x)+p*(e.vel.z-x.vel.z)<-.15&&E>.35&&h>1.5&&Math.hypot(e.pos.x+e.vel.x*.035,e.pos.z+e.vel.z*.035-a.centerZ)<a.boundaryRadius-.35)continue;this._completeStop(x,e,s,E>.95,null,E);return}}}}_updateHeldBallPosition(t){const e=t.actionTimer;let n=1.15,s=.24,r=0;if(t.state==="diving")if(e<.6)n=.36,s=.35,r=t.diveDir*.18;else{const l=Pe((e-.6)/.25,0,1);n=.64+1.05*l,s=.24*(1-l)+.06,r=-.2*l}else if(t.state==="catching")if(e<.34)n=t.catchStyle==="overhead"?1.9+t.jumpY:t.catchStyle==="low"?.56:1.24,s=t.catchStyle==="low"?.34:.28;else{const l=Pe((e-.34)/.2,0,1);n=1.24+(2.06-1.24)*l,s=.26*(1-l)+.08*l,r=-.2*l}else if(t.state==="fielded")if(t.stopStyle==="keeper_take")n=Pe(t.catchHeight,.45,1.35),s=.32;else{const l=t.stopStyle==="slide"?.36:.26;if(e<l)n=t.stopStyle==="slide"?.28:.26,s=.34,r=t.stopStyle==="slide"?-.16:0;else if(e<l+.24){const c=Pe((e-l)/.24,0,1);n=yn(.28,1.42,c),s=yn(.32,-.14,c),r=yn(0,-.22,c)}else{const c=Pe((e-(l+.24))/.22,0,1);n=yn(1.42,1.18,c),s=yn(-.14,.28,c),r=yn(-.22,-.14,c)}}const o=Math.sin(t.facing),a=Math.cos(t.facing);this.heldBallPos.set(t.pos.x+o*s+a*r,n,t.pos.z+a*s-o*r)}_orderedCatchCandidates(t,e){const n=[];this.designatedCatcher&&e>=this.designatedCatcher.reactionTimer*.75&&!this._keeperIneligibleAtBall(this.designatedCatcher,t)&&n.push(this.designatedCatcher);const s=[];for(const r of this.fielders){if(r===this.designatedCatcher||e<r.reactionTimer*.75||this._keeperIneligibleAtBall(r,t))continue;const o=Math.hypot(t.pos.x-r.pos.x,t.pos.z-r.pos.z);s.push({f:r,hd:o})}s.sort((r,o)=>r.hd-o.hd);for(const r of s)n.push(r.f);return n}_orderedStopCandidates(t,e){const n=[];for(const s of this.fielders){if(e<s.reactionTimer*.85)continue;const r=Math.hypot(t.pos.x-s.pos.x,t.pos.z-s.pos.z);n.push({f:s,hd:r})}return n.sort((s,r)=>s.hd-r.hd),n.map(s=>s.f)}_keeperIneligibleAtBall(t,e){return t.isKeeper?Math.hypot(e.pos.x-t.home.x,e.pos.z-t.home.z)>this.activeKeeperCatchZone||e.pos.z<-1.8:!1}_evaluateAerialIntercept(t,e){const n=it.fielding,s=Math.max(0,t.reactionTimer-e),r=t.isKeeper?n.keeperSpeed:n.maxSpeed,o=this.landingSpot;let a=null,l=null,c=null;const u=(f,h,d,g,x)=>{const m=Math.hypot(f-t.pos.x,d-t.pos.z),p=e+s+m/r,E=p-g,M=Math.max(0,g-e-s)*r+(x?n.diveCatchRadius:n.catchRadius),I={ix:f,iy:h,iz:d,it:g,dist:m,timeToReach:p,deficit:E,reachable:m<=M};(x||I.reachable||E<=.16)&&(!c||E<c.deficit)&&(c=I),E<=0&&(a||(a=I),!l&&h<=1.85&&(l=I))};for(let f=0;f<this.flightSamples.length;f++){const h=this.flightSamples[f];h.t>=e+.08&&h.y>=.2&&h.y<=2.18&&u(h.x,h.y,h.z,h.t,!1)}return u(o.x,.2,o.z,o.tFlight,!0),l||a||c}_updateGroundPath(t){this.groundSamples.length=0;const e=it.ball,n=it.physics.gravity,s=it.ground,r=e.radius,o=1/30,a=it.field.boundaryRadius-.75,l=it.field.centerZ,c=Math.exp(-e.spinDecay*o);let u=t.pos.x,f=t.pos.y,h=t.pos.z,d=t.vel.x,g=t.vel.y,x=t.vel.z,m=t.spin.x,p=t.spin.y,E=t.spin.z,y=!!t.rolling,M=0;this.groundEndSpot.set(u,0,h);for(let I=0;I<168;I++){if(y){const C=Math.hypot(d,x);if(C<.15)break;const w=s.rollingResistance*n*(jr(u,h)?.6:1)+t.dragK*C*C,_=Math.max(0,C-w*o)/C;d*=_,x*=_,g=0,u+=d*o,h+=x*o,f=r}else{const C=Math.hypot(d,g,x);let w=-t.dragK*C*d,D=-n-t.dragK*C*g,_=-t.dragK*C*x,v=(p*x-E*g)*e.magnusCoefficient,R=(E*d-m*x)*e.magnusCoefficient,k=(m*g-p*d)*e.magnusCoefficient;const H=Math.hypot(v,R,k);if(H>e.maxMagnusAccel){const X=e.maxMagnusAccel/H;v*=X,R*=X,k*=X}if(d+=(w+v)*o,g+=(D+R)*o,x+=(_+k)*o,u+=d*o,f+=g*o,h+=x*o,m*=c,p*=c,E*=c,f<=r&&g<0){const X=jr(u,h),Y=X?s.pitchRestitution:s.outfieldRestitution,Z=X?s.pitchFriction:s.outfieldFriction,Q=-g;f=r+(r-f)*Y,g=Q*Y;const q=d+E*r,at=x-m*r,pt=Math.hypot(q,at);if(pt>1e-6){const mt=Math.min(Z*(1+Y)*Q,pt*.2857142857142857),vt=-q/pt*mt,St=-at/pt*mt;d+=vt,x+=St;const tt=5/(2*r);m+=-St*tt,E+=vt*tt}g<s.rollThreshold&&(g=0,f=r,y=!0)}}if(M+=o,this.groundEndSpot.set(u,0,h),Math.hypot(u,h-l)>=a){Me(this.groundEndSpot,.85),this.groundSamples.push({x:this.groundEndSpot.x,z:this.groundEndSpot.z,t:M});break}I%2===1&&this.groundSamples.push({x:u,z:h,t:M})}Me(this.groundEndSpot,.85)}_predictGroundIntercept(t,e,n,s){const r=it.fielding,o=Math.hypot(e.vel.x,e.vel.z),a=Math.max(0,t.reactionTimer-n),l=t.isKeeper?r.keeperSpeed:r.maxSpeed;if(o<1||this.groundSamples.length===0)return s.set(e.pos.x,0,e.pos.z),Me(s,.8),a+Math.hypot(s.x-t.pos.x,s.z-t.pos.z)/l;const c=r.stopRadius*.65;for(let u=0;u<this.groundSamples.length;u++){const f=this.groundSamples[u],h=Math.max(0,f.t-a)*l+c;if(Math.hypot(f.x-t.pos.x,f.z-t.pos.z)<=h)return s.set(f.x,0,f.z),Me(s,.8),f.t}return s.copy(this.groundEndSpot),Me(s,.85),a+Math.hypot(s.x-t.pos.x,s.z-t.pos.z)/l}_assignChasers(t,e){var a;const n=it.fielding;this.primaryChasers.length=0;for(const l of this.fielders)l._role="idle";const s=!this.groundedAfterHit&&!t.rolling&&this.landingSpot;let r=null,o=null;if(s){let l=1/0;const c=[];let u=null;for(const g of this.fielders){const x=this._evaluateAerialIntercept(g,e);if(!x)continue;const m={f:g,...x};g.isKeeper?u=m:(c.push(m),x.timeToReach<l&&(l=x.timeToReach))}const f=[];for(const g of c){const x=g.f===this.designatedCatcher?-.18:0;g.score=g.deficit+x,f.push(g)}if(u&&Math.hypot(u.ix-this.keeper.home.x,u.iz-this.keeper.home.z)<=this.activeKeeperCatchZone&&u.iz>=-1.8&&u.deficit<=.18&&u.timeToReach<=l+.02){const m=u.f===this.designatedCatcher?-.18:0;u.score=u.deficit+m,f.push(u)}f.sort((g,x)=>g.score-x.score);const h=f[0],d=h&&h.f===this.designatedCatcher?.36:.28;if(h&&h.deficit<=d){this.designatedCatcher=h.f,h.f._role="catcher",h.f._interceptPt.set(h.ix,0,h.iz),Me(h.f._interceptPt,.9),this.primaryChasers.push(h.f),r=h.f,o=h.f._interceptPt;const g=Math.hypot(this.landingSpot.vx,this.landingSpot.vz);let x=g>.5?this.landingSpot.vx/g:h.ix-Ne,m=g>.5?this.landingSpot.vz/g:h.iz-Fe;const p=Math.hypot(x,m)||1;x/=p,m/=p;let E=null,y=1/0;for(const M of c){if(M.f===h.f)continue;const I=Math.hypot(M.f.pos.x-h.ix,M.f.pos.z-h.iz);I<24&&I<y&&(y=I,E=M.f)}E&&(this._placeBackupPoint(h.f._interceptPt,x,m,8,6.8,E._interceptPt),E._role="backup")}else{this.designatedCatcher=null;const g=this.landingSpot.x+(this.landingSpot.vx||t.vel.x)*.55,x=this.landingSpot.z+(this.landingSpot.vz||t.vel.z)*.55;c.sort((p,E)=>{const y=Math.hypot(p.f.pos.x-g,p.f.pos.z-x),M=Math.hypot(E.f.pos.x-g,E.f.pos.z-x);return y-M});const m=(a=c[0])==null?void 0:a.f;if(m){this.primaryGroundChaser=m,m._role="chase",m._interceptPt.set(g,0,x),Me(m._interceptPt,.9),this.primaryChasers.push(m),r=m,o=m._interceptPt;const p=Math.hypot(this.landingSpot.vx,this.landingSpot.vz),E=p>.5?this.landingSpot.vx/p:0,y=p>.5?this.landingSpot.vz/p:-1;for(let M=1;M<c.length;M++){const I=c[M].f;if(Math.hypot(I.pos.x-this.landingSpot.x,I.pos.z-this.landingSpot.z)<26){this._placeBackupPoint(m._interceptPt,E,y,8,6.8,I._interceptPt),I._role="backup";break}}}}}else{this.designatedCatcher=null;const l=Math.hypot(t.vel.x,t.vel.z),c=l>.5?t.vel.x/l:0,u=l>.5?t.vel.z/l:-1,f=Math.hypot(t.pos.x-Ne,t.pos.z-Fe);let h=1/0;const d=[];let g=null;for(const p of this.fielders){const E=this._predictGroundIntercept(p,t,e,this._groundPt),y=this._groundPt.x,M=this._groundPt.z,I=Math.hypot(y-p.pos.x,M-p.pos.z),C=Math.hypot(p.pos.x-Ne,p.pos.z-Fe),w=t.pos.x-p.pos.x,D=t.pos.z-p.pos.z,_=Math.hypot(w,D)||1,v=(w*t.vel.x+D*t.vel.z)/_,R=p.ring==="infield"&&f>C+2.2&&v>n.maxSpeed*.92&&_>2.4;let k=E+I*.002;R?k+=2.2:p===this.primaryGroundChaser&&(k-=.16);const H={f:p,interceptTime:E,timeScore:k,ptX:y,ptZ:M};p.isKeeper?g=H:(d.push(H),E<h&&(h=E))}const x=d.slice();if(g){const p=Math.hypot(t.pos.x-this.keeper.home.x,t.pos.z-this.keeper.home.z);l<4.2&&p<=n.keeperGroundRadius&&t.pos.z>=-.8&&g.interceptTime<=h-.02&&x.push(g)}x.sort((p,E)=>p.timeScore-E.timeScore);const m=x[0];if(m){const p=m.f;this.primaryGroundChaser=p,p._role="chase",p._interceptPt.set(m.ptX,0,m.ptZ),this.primaryChasers.push(p),r=p,o=p._interceptPt;const E=Math.hypot(p.pos.x-t.pos.x,p.pos.z-t.pos.z);if(l>4.5&&E>3.5){this._backupPt.copy(p._interceptPt);let y=null,M=1/0;for(const I of d){if(I.f===p)continue;const C=Math.hypot(I.f.pos.x-this._backupPt.x,I.f.pos.z-this._backupPt.z);C<28&&C<M&&(M=C,y=I.f)}y&&(this._placeBackupPoint(this._backupPt,c,u,7.5,6.5,y._interceptPt),y._role="backup")}}}if(this.keeper&&this.keeper._role!=="catcher"&&this.keeper._role!=="chase"&&(this.keeper._role="keeper_guard"),r&&o&&Math.hypot(o.x-Ne,o.z-Fe)>=15){const c=yn(Ne,o.x,.55),u=yn(Fe,o.z,.55);let f=null,h=1/0;for(const d of this.fielders){if(d._role!=="idle"||d.isKeeper||d.ring!=="infield")continue;const g=Math.hypot(d.pos.x-o.x,d.pos.z-o.z);if(g>34||g<8)continue;const x=Math.hypot(d.pos.x-c,d.pos.z-u);x<h&&(h=x,f=d)}f&&(f._interceptPt.set(c,0,u),Me(f._interceptPt,1),Math.hypot(f._interceptPt.x-o.x,f._interceptPt.z-o.z)>=8&&(f._role="relay"))}for(const l of this.fielders){if(l._role!=="idle"||l.isKeeper)continue;const c=t.pos.x-l.home.x,u=t.pos.z-l.home.z,f=Math.hypot(c,u)||1,h=Math.min(1.4,f*.15);l._interceptPt.set(l.home.x+c/f*h,0,l.home.z+u/f*h),Me(l._interceptPt,1),l._role="watch_shift"}}_placeBackupPoint(t,e,n,s,r,o){o.set(t.x+e*s,0,t.z+n*s),Me(o,1);const a=o.x-t.x,l=o.z-t.z;if(Math.hypot(a,l)<r){const u=-n,f=e;o.set(t.x+u*r,0,t.z+f*r),Me(o,1),Math.hypot(o.x-t.x,o.z-t.z)<r&&(o.set(t.x-e*r,0,t.z-n*r),Me(o,1))}}_computeFielderTarget(t,e,n){if(t._role==="keeper_guard"){const s=Math.hypot(e.pos.x-t.home.x,e.pos.z-t.home.z);e.pos.z<-2||s>10?t.target.set(Pe(e.pos.x*.08,-.8,.8),0,.65):t.target.set(t.home.x+Pe((e.pos.x-t.home.x)*.18,-1,1),0,t.home.z+Pe((e.pos.z-t.home.z)*.12,-.6,.6));return}if(t._role==="catcher"||t._role==="backup"||t._role==="relay"||t._role==="watch_shift"){t.target.copy(t._interceptPt),Me(t.target,.9);return}if(!this.groundedAfterHit&&this.landingSpot){t.target.copy(t._interceptPt),Me(t.target,.9);return}this._predictGroundIntercept(t,e,n,t.target),Me(t.target,.8)}_steerFielder(t,e,n,s=!1){const r=it.fielding,o=t.target.x-t.pos.x,a=t.target.z-t.pos.z,l=Math.hypot(o,a);let c=0,u=0;if(l>.1){const m=Math.min(n,l*8);c=o/l*m,u=a/l*m}const f=c-t.vel.x,h=u-t.vel.z,d=Math.hypot(f,h),g=r.accel*e;d>g&&d>1e-6?(t.vel.x+=f/d*g,t.vel.z+=h/d*g):(t.vel.x=c,t.vel.z=u);const x=Math.hypot(t.vel.x,t.vel.z);if(x>n&&(t.vel.x*=n/x,t.vel.z*=n/x),t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,t.pos.y=0,x>.2)if(t.stridePhase+=x*e*2.8,s)t.facing=t.baseFacing;else{const m=Math.atan2(t.vel.x,t.vel.z);t.facing=Mi(t.facing,m,Pe(16*e,0,1))}else s&&(t.facing=t.baseFacing)}_enforceSeparation(){const t=it.fielding.minSeparation||2.6,e=this.fielders,n=s=>s._role==="catcher"?4:s._role==="chase"||s.isKeeper?3:s._role==="backup"?2:s._role==="relay"?1:0;for(let s=0;s<e.length;s++){const r=e[s];for(let o=s+1;o<e.length;o++){const a=e[o];let l=a.pos.x-r.pos.x,c=a.pos.z-r.pos.z,u=Math.hypot(l,c);if(u>=t)continue;u<1e-4&&(l=1,c=0,u=1);const f=l/u,h=c/u,d=t-u,g=n(r),x=n(a);let m=.5,p=.5;g>x?(m=0,p=1):x>g&&(m=1,p=0),r.pos.x-=f*d*m,r.pos.z-=h*d*m,a.pos.x+=f*d*p,a.pos.z+=h*d*p,Me(r.pos,.8),Me(a.pos,.8)}}}_completeCatch(t,e,n,s){this.resolved=!0,this.holder=t,t.actionTimer=0;const r=n>.92||n>.68&&e.pos.y<.45;if(t.state=r?"diving":"catching",t.catchHeight=e.pos.y,r?t.catchStyle="dive":e.pos.y>=1.62?t.catchStyle="overhead":e.pos.y<.82?t.catchStyle="low":t.catchStyle="chest",Math.hypot(e.vel.x,e.vel.z)>1?t.facing=Math.atan2(-e.vel.x,-e.vel.z):t.facing=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z),Number.isFinite(t.facing)||(t.facing=t.baseFacing),r){const a=e.pos.x-t.pos.x,l=e.pos.z-t.pos.z,c=a*Math.cos(t.facing)-l*Math.sin(t.facing);t.diveDir=c>=0?1:-1;const u=Math.hypot(a,l)||1;t.vel.set(a/u*3.2,0,l/u*3.2),t._jumpPeak=0,t.jumpY=0}else{t.diveDir=0,n>.12&&(t.pos.x+=(e.pos.x-t.pos.x)*.85,t.pos.z+=(e.pos.z-t.pos.z)*.85),t.vel.multiplyScalar(.15);const a=t.catchStyle==="overhead"?Math.max(0,Math.min(.42,e.pos.y-1.72)):0;t._jumpPeak=a,t.jumpY=a}e.vel.set(0,0,0),e.active=!1,e.rolling=!1,this.heldBallPos=new P(t.pos.x,Math.max(.45,Math.min(2.15,e.pos.y)),t.pos.z),this._updateHeldBallPosition(t),s.push({type:"catch",fielder:t.name,fielderId:t.id,isKeeper:t.isKeeper,diving:r,catchStyle:t.catchStyle,pos:this.heldBallPos.clone()})}_completeStop(t,e,n,s,r=null,o=0){this.resolved=!0,this.holder=t,t.actionTimer=0,t.state="fielded",t._jumpPeak=0,t.jumpY=0;const a=it.field,l=Math.hypot(e.pos.x,e.pos.z-a.centerZ),c=e.vel.length(),u=l>a.boundaryRadius-6,f=r?!1:s&&c>4.5||u&&c>3.2&&o>.65;if(t.stopStyle=r||(f?"slide":"pickup"),t.catchHeight=e.pos.y,r==="keeper_take")t.facing=t.baseFacing,t.diveDir=0,t.pos.set(Pe(e.pos.x,-2.4,2.4),0,t.home.z);else if(f){const d=e.pos.x-t.pos.x,g=e.pos.z-t.pos.z;t.facing=Math.atan2(Ne-e.pos.x,Fe-e.pos.z);const x=d*Math.cos(t.facing)-g*Math.sin(t.facing);t.diveDir=x>=0?1:-1,t.pos.set(e.pos.x,0,e.pos.z),Me(t.pos,.85),t.vel.multiplyScalar(.35),e.pos.set(t.pos.x,it.ball.radius,t.pos.z)}else t.diveDir=0,t.pos.set(e.pos.x,0,e.pos.z),Me(t.pos,.85),t.facing=Math.atan2(Ne-e.pos.x,Fe-e.pos.z),t.vel.set(0,0,0),e.pos.set(t.pos.x,it.ball.radius,t.pos.z);e.vel.set(0,0,0),e.rolling=!0,e.pos.y=it.ball.radius,this.heldBallPos=new P(t.pos.x,.85,t.pos.z),this._updateHeldBallPosition(t);const h=Math.hypot(t.pos.x-t.home.x,t.pos.z-t.home.z);n.push({type:"fielded",fielder:t.name,fielderId:t.id,isKeeper:t.isKeeper,sliding:f,stopStyle:t.stopStyle,chaseDist:h,pos:e.pos.clone()})}}class wx{constructor(){this.bat=new yx,this.ball=new Kh,this.fielding=new Tx,this.events=[],this.stumpsBroken=!1,this.nonStrikerBroken=!1,this.time=0,this.lastBatContactTime=-1,this._target=new dt}resetDelivery(){this.ball.active=!1,this.ball.rolling=!1,this.fielding.resetDelivery(),this.stumpsBroken=!1,this.nonStrikerBroken=!1,this.lastBatContactTime=-1,this.events.length=0}step(t,e){this.time+=t,this.bat.step(t,e);const n=this.ball;if(n.step(t),n.active){const s=Ex(this.bat,n,t);if(s&&(s.repeat=this.lastBatContactTime>=0&&this.time-this.lastBatContactTime<.12,s.time=this.time,this.lastBatContactTime=this.time,this.fielding.onBatHit(s,n),this.events.push(s)),!this.stumpsBroken){const r=qc(n,t,it.stumps.z);r&&(this.stumpsBroken=!0,r.time=this.time,this.events.push(r))}if(!this.nonStrikerBroken){const r=qc(n,t,-it.stumps.z-20.12);r&&(this.nonStrikerBroken=!0,r.isNonStriker=!0,r.time=this.time,this.events.push(r))}}if(n.events.length){for(const s of n.events)s.time=this.time,s.type==="bounce"&&this.fielding.onBounce(s,n),this.events.push(s);n.events.length=0}this.fielding.step(t,n,this.time,this.events)}drainEvents(){const t=this.events.slice();return this.events.length=0,t}}const ze=(i,t)=>i+Math.random()*(t-i),Yc=i=>i[Math.floor(Math.random()*i.length)],Zc=[{name:"Half-volley outside off",line:"outsideOff",length:"full",cat:"easy"},{name:"Slot ball on middle",line:"middle",length:"full",cat:"easy"},{name:"Overpitched on the pads",line:"leg",length:"full",cat:"easy"},{name:"Full and wide outside off",line:"outsideOff",length:"full",cat:"easy"},{name:"Half-volley on off stump",line:"off",length:"full",cat:"easy"},{name:"Good length, off stump",line:"off",length:"good",cat:"stock"},{name:"Good length, middle",line:"middle",length:"good",cat:"stock"},{name:"Good length outside off",line:"outsideOff",length:"good",cat:"stock"},{name:"Full on off stump",line:"off",length:"full",cat:"stock"},{name:"Good length on leg stump",line:"leg",length:"good",cat:"stock"},{name:"Yorker on middle",line:"middle",length:"yorker",cat:"hard"},{name:"Yorker on off",line:"off",length:"yorker",cat:"hard"},{name:"Full attacking length",line:"middle",length:"full",cat:"hard"},{name:"Good length at off stump",line:"off",length:"good",cat:"hard"},{name:"Yorker on leg stump",line:"leg",length:"yorker",cat:"hard"}],$c=[{id:"fastMediumR",name:"Right-arm Fast-Medium",hand:"right",style:"fastMedium",pace:"medium",speedRange:[125,140],runSpeed:6.2,runDistance:11.5},{id:"fastR",name:"Right-arm Fast",hand:"right",style:"fast",pace:"fast",speedRange:[145,160],runSpeed:7.2,runDistance:14},{id:"fastL",name:"Left-arm Fast",hand:"left",style:"fast",pace:"fast",speedRange:[145,160],runSpeed:7.2,runDistance:14},{id:"inSwingR",name:"Right-arm Fast (Inswing)",hand:"right",style:"inSwing",pace:"fast",speedRange:[140,150],runSpeed:6.8,runDistance:13},{id:"outSwingR",name:"Right-arm Fast (Outswing)",hand:"right",style:"outSwing",pace:"fast",speedRange:[140,150],runSpeed:6.8,runDistance:13},{id:"offSpinR",name:"Right-arm Offbreak",hand:"right",style:"offSpin",pace:"slow",speedRange:[78,95],runSpeed:3.6,runDistance:5},{id:"offSpinL",name:"Slow Left-arm Orthodox",hand:"left",style:"offSpin",pace:"slow",speedRange:[78,95],runSpeed:3.6,runDistance:5},{id:"legSpinR",name:"Right-arm Legbreak",hand:"right",style:"legSpin",pace:"slow",speedRange:[78,95],runSpeed:3.6,runDistance:5}];function Ax(i,t){const e=new P;return i==="fastMedium"?e.set(-t*2,ze(-90,90),ze(-55,55)):i==="fast"?e.set(-t*2.1,ze(-75,75),ze(-45,45)):i==="inSwing"?e.set(-t*1.9,-ze(460,580),ze(115,165)):i==="outSwing"?e.set(-t*1.9,ze(460,580),-ze(115,165)):i==="offSpin"?e.set(ze(125,150),ze(60,90),ze(470,550)):i==="legSpin"?e.set(ze(130,155),-ze(65,95),-ze(500,580)):e.set(-t*2,0,0),e}class Rx{constructor(){this.reset()}reset(){this.consecutiveHard=0,this.ballsSinceEasy=0,this.lastTemplate=null,this.recentRuns=[],this.overIndex=-1,this.bowler=null,this.lastBowlerType=null}startOver(t){this.overIndex=t;const e=$c.filter(n=>n!==this.lastBowlerType);this.bowler=Yc(e),this.lastBowlerType=this.bowler}recordOutcome(t){this.recentRuns.push(t),this.recentRuns.length>4&&this.recentRuns.shift()}next(){const t=this.recentRuns.reduce((p,E)=>p+E,0);let e=.18+.1*this.consecutiveHard+.05*Math.max(0,this.ballsSinceEasy-3),n=.22+(t>=8?.18:0)-.08*this.consecutiveHard;e=Math.min(e,.6),n=Math.max(n,.05);const s=Math.random(),r=s<e?"easy":s<e+n?"hard":"stock",o=this.bowler||$c[0];let a=Zc.filter(p=>p.cat===r&&p!==this.lastTemplate);o.pace==="slow"&&(a=a.filter(p=>!(p.length==="yorker"&&p.cat==="hard"&&Math.random()<.5))),a.length||(a=Zc.filter(p=>p.cat==="stock"));const l=Yc(a);this.lastTemplate=l,this.consecutiveHard=r==="hard"?this.consecutiveHard+1:0,this.ballsSinceEasy=r==="easy"?0:this.ballsSinceEasy+1;const[c,u]=o.speedRange||it.bowling.speeds[o.pace],f=ze(c,u),h=f/3.6;let d=l.line;o.style==="offSpin"&&d==="outsideLeg"&&(d="leg"),o.style==="legSpin"&&d==="outsideOff"&&(d="off");const g=it.bowling.lines[d],x=it.bowling.lengths[l.length],m=ze(g[0],g[1]);return{name:l.name,category:r,bowler:o,pace:o.pace,kmh:f,speed:h,lineX:m,bounceX:m,bounceDist:ze(x[0],x[1]),spin:Ax(o.style,h)}}}const je=new Kh;function Cx(i,t){const e=it.ball.radius,n=it.physics.gravity,s=it.ball,r=.5*it.physics.airDensity*s.dragCoefficient*Math.PI*s.radius*s.radius/s.mass,o=it.physics.dt,a=it.stumps.z-t.bounceDist;if(!t.spin){t.bounceX=t.lineX;const x=new P(t.lineX,e,it.stumps.z),m=new P(x.x-i.x,0,x.z-i.z).normalize(),p=C=>{const w=t.speed*Math.cos(C);let D=m.x*w,_=m.z*w,v=t.speed*Math.sin(C);i.x;let R=i.y,k=i.z;for(let H=0;H<2e3;H++){const X=Math.hypot(D,v,_);if(D+=-r*X*D*o,v+=(-n-r*X*v)*o,_+=-r*X*_*o,R+=v*o,k+=_*o,R<=e)return k;if(k>5)return 10}return 10};let E=-.6,y=.35;for(let C=0;C<40;C++){const w=(E+y)/2;p(w)<a?E=w:y=w}const M=(E+y)/2,I=t.speed*Math.cos(M);return new P(m.x*I,t.speed*Math.sin(M),m.z*I)}const l=t.spin;let c=t.lineX,u=-.1,f=t.lineX;const h=new P,d=new P;for(let x=0;x<3;x++){h.set(c-i.x,0,it.stumps.z-i.z).normalize();let m=-.6,p=.38;for(let I=0;I<28;I++){const C=(m+p)/2,w=t.speed*Math.cos(C);d.set(h.x*w,t.speed*Math.sin(C),h.z*w),je.launch(i,d,l),je.events.length=0;let D=10;for(let _=0;_<1200;_++){if(je.step(o),je.events.length){D=je.events[0].pos.z,je.events.length=0;break}if(je.pos.z>5)break}D<a?m=C:p=C}u=(m+p)/2;const E=t.speed*Math.cos(u);d.set(h.x*E,t.speed*Math.sin(u),h.z*E),je.launch(i,d,l),je.events.length=0;let y=c,M=c;for(let I=0;I<1500;I++)if(je.step(o),je.events.length&&(y=je.events[0].pos.x,je.events.length=0),je.pos.z>=it.stumps.z){M=je.pos.x;break}f=y,c-=(M-t.lineX)*.85}t.bounceX=f,h.set(c-i.x,0,it.stumps.z-i.z).normalize();const g=t.speed*Math.cos(u);return new P(h.x*g,t.speed*Math.sin(u),h.z*g)}const Px=-Rn+1.22,to={hipHeight:.98,torsoLength:.56,shoulderHalf:.2,armLength:.7,legLength:.96,bodyX:.42};function Jh(i){const e=i.runSpeed,n=i.pace==="slow"?.55:.42,s=i.runDistance/e+.35,r=e*n*.6,o=Px-.35,a=o-r,l=e*(s-.35*(1-Math.exp(-s/.35)));return{v:e,tau:.35,tGather:n,tRun:s,gatherDist:r,zRelease:o,zGather:a,zStart:a-l,tRelease:s+n,stride:i.pace==="slow"?1.2:1.9,releaseAngle:Math.PI-.05,hand:i.hand==="left"?"left":"right"}}const yi=new P,Kc=new P;function jh(i,t,e={}){const n=to,s=t.hand==="left",r=s?-1:1;let o,a=r*n.bodyX,l=0,c,u,f,h,d,g=0,x=0,m;const p=.2*t.v;if(i<=t.tRun){const w=Math.max(0,i);m=t.v*(w-t.tau*(1-Math.exp(-w/t.tau))),o=t.zStart+m;const D=m/t.stride*Math.PI*2;h=.75*Math.sin(D),d=-h,g=.6*Math.max(0,Math.sin(D+1.2))+.2,x=.6*Math.max(0,Math.sin(D+1.2+Math.PI))+.2,l=.05*Math.abs(Math.sin(D)),c=.18,u=.25-.45*Math.sin(D),f=.25+.45*Math.sin(D)}else if(i<=t.tRelease){const w=(i-t.tRun)/t.tGather;o=t.zGather+t.v*t.tGather*(w-.4*w*w),l=.16*Math.sin(Math.PI*Math.min(1,w*1.25)),c=.18-.42*Math.sin(Math.PI*Math.min(1,w*1.3))+.12*w*w,u=.2+(t.releaseAngle-.2)*Math.pow(w,2.2),f=w<.6?.25+(Math.PI-.1-.25)*(w/.6):Math.PI-.1-2.2*((w-.6)/.4),h=-.55*Math.min(1,w*1.6),d=.45*w,g=.5*(1-w),x=.6*Math.sin(Math.PI*w)}else{const w=i-t.tRelease,D=.7;o=t.zRelease+p*D*(1-Math.exp(-w/D))+.9*(1-Math.exp(-w/.25)),a=r*(n.bodyX+.9*(1-Math.exp(-w/.8))),c=.3+.35*(1-Math.exp(-w/.2)),u=t.releaseAngle+(2*Math.PI+.35-t.releaseAngle)*(1-Math.exp(-w/.11)),f=.9+.2*Math.exp(-w/.2),h=-.5*Math.exp(-w/.5),d=.5*Math.exp(-w/.4)+.2*Math.sin(w*6)*Math.exp(-w),g=.3,x=.4,l=0}e.x=a,e.z=o,e.y=l,e.lean=c,s?(e.armL=u,e.armR=f,e.legR=h,e.legL=d,e.kneeR=g,e.kneeL=x):(e.armR=u,e.armL=f,e.legL=h,e.legR=d,e.kneeL=g,e.kneeR=x);const E=n.hipHeight+l;yi.set(-r*n.shoulderHalf,n.torsoLength,0),Kc.set(0,-Math.cos(u),-Math.sin(u)).multiplyScalar(n.armLength),yi.add(Kc);const y=Math.cos(c),M=Math.sin(c),I=yi.y*y-yi.z*M,C=yi.y*M+yi.z*y;return e.hand=(e.hand||new P).set(a+yi.x,E+I,o+C),e}class Lx{start(){this.hit=!1,this.firstContact=null,this.groundedAfterHit=!1,this.result=null,this.t=0,this.tHit=0,this.maxHeight=0,this.closestToHead=1/0}update(t,e,n){var s;if(this.result)return this.result;this.t+=t;for(const r of n)if(r.type==="bat"&&!this.hit)this.hit=!0,this.firstContact=r,this.tHit=this.t;else if(r.type==="bounce"&&this.hit)(this.t-this.tHit>.06||e.vel.y<2.5)&&(this.groundedAfterHit=!0);else if(r.type==="stumps"){if(r.isNonStriker)continue;return this.result={kind:"wicket",runs:0,text:this.hit?"Played on!":"Bowled!"},this.result}else if(r.type==="catch"){const o=Math.hypot(r.pos.x,r.pos.z+1.22);return this.result={kind:"wicket",caught:!0,fielder:r.fielder,runs:0,text:r.isKeeper?"Caught behind!":`Caught (${r.fielder})!`,distance:Math.round(o)},this.result}else if(r.type==="fielded")if(this.hit){const o=Math.hypot(r.pos.x,r.pos.z+1.22),a=Math.max(0,this.t-this.tHit);return this.result=this.scoreInfieldOrOutfield(o,r.fielder,a,r.chaseDist??0),this.result}else return this.result={kind:"dot",runs:0,text:"Dot ball",distance:0},this.result;if(!e.active)return null;if(this.hit){e.rolling&&this.t-this.tHit>.08&&(this.groundedAfterHit=!0),this.maxHeight=Math.max(this.maxHeight,e.pos.y);const r=it.field,o=e.pos.x,a=e.pos.z-r.centerZ,l=Math.hypot(o,a),c=Math.hypot(e.pos.x,e.pos.z+1.22);if(l>=r.boundaryRadius){if(!this.groundedAfterHit&&this.maxHeight>1.2){const d=((s=this.firstContact)==null?void 0:s.exitSpeed)||Math.hypot(e.vel.x,e.vel.y,e.vel.z),g=Math.hypot(e.vel.x,e.vel.z),x=Math.max(0,Math.min(1,(d-25)/22)),m=Math.max(0,Math.min(13,(g-8)*.65)),p=Math.max(78,Math.min(115,Math.round(78+x*24+m)));this.result={kind:"six",runs:6,text:"SIX!",distance:p}}else this.result={kind:"four",runs:4,text:"FOUR!"};return this.result}const u=e.vel.length(),f=Math.max(0,this.t-this.tHit);if(c<12&&e.rolling&&u<.25||f>it.game.deadBallTimeout)return this.result=this.scoreInfieldOrOutfield(c,"",f,c<12?0:10),this.result}else if(e.pos.z>it.stumps.z+1||e.pos.y<-1||e.rolling&&e.vel.length()<.5||this.t>4)return this.result={kind:"dot",runs:0,text:"Dot ball",distance:0},this.result;return null}scoreInfieldOrOutfield(t,e="",n=0,s=0){const r=Math.round(t);if(t<6.5)return{kind:"dot",runs:0,text:"Defended",distance:r,fielder:e};if(t<18)return{kind:"dot",runs:0,text:e?`Fielded (${e})`:"No run",distance:r,fielder:e};const o=Math.min(.55,Math.max(0,s-4)*.045),a=n+o;let l=0;return t>=46&&n>=3.5&&s>=11.5&&a>=4?l=3:t>=38&&n>=2.55&&s>=8&&a>=2.95?l=2:(t>=26&&n>=1.45&&a>=1.6&&!(t<32&&s<5&&n<1.75)||t>=18&&t<26&&n>=2.15&&s>=8.5&&a>=2.45)&&(l=1),l===3?{kind:"runs",runs:3,text:"3 RUNS!",distance:r,fielder:e}:l===2?{kind:"runs",runs:2,text:"2 RUNS!",distance:r,fielder:e}:l===1?{kind:"runs",runs:1,text:"1 RUN!",distance:r,fielder:e}:{kind:"dot",runs:0,text:e?`Fielded (${e})`:"No run",distance:r,fielder:e}}}function Dx(i=5,t=Math.random){const n=[2,5,10].includes(i)?i:5,s=n*6,r=10,[o,a]=n===2?[15,19]:[18,21],l=Math.ceil(n*o),c=Math.floor(n*a),u=l+Math.floor(t()*(c-l+1)),f=+(u/s*6).toFixed(1);return{mode:"exhibition",overs:n,totalOvers:n,maxBalls:s,maxWickets:r,startBalls:0,startRuns:0,startWickets:0,wicketsRemaining:r,target:u,needRuns:u,ballsRemaining:s,reqRR:f,banner:`CHASE ${u} IN ${n} OVERS!`}}function Ix(i=Math.random){const s=i()<.5?4:5,r=s*6,o=60-r,a=3+Math.floor(i()*3),l=10-a,c=13.5+i()*3.5,u=Math.round(r/6*c),f=Math.ceil(o/6*21),h=Math.floor(o/6*24),d=f+Math.floor(i()*(h-f+1)),g=u+d,x=+(d/o*6).toFixed(1);return{mode:"scenario",overs:10,totalOvers:10,maxBalls:60,maxWickets:10,elapsedOvers:s,startBalls:r,startRuns:u,startWickets:l,wicketsRemaining:a,target:g,needRuns:d,ballsRemaining:o,reqRR:x,banner:`SCENARIO: ${u}/${l} (${s}.0 OV) · NEED ${d} OFF ${o}B`}}function tr({runs:i,wickets:t,balls:e,target:n,maxBalls:s,maxWickets:r}){const o=Math.max(0,n-i),a=Math.max(0,s-e),l=Math.max(0,r-t),c=a>0?+(o/a*6).toFixed(1):o>0?99.9:0;if(i>=n)return{finished:!0,outcome:"won",title:"VICTORY!",badge:"TARGET CHASED!",summary:`Won by ${l} wicket${l===1?"":"s"} (${a} ball${a===1?"":"s"} remaining)`,runsNeeded:0,ballsRemaining:a,wicketsRemaining:l,reqRR:0};if(t>=r||e>=s){if(i===n-1)return{finished:!0,outcome:"tied",title:"MATCH TIED!",badge:"SCORES LEVEL",summary:`Tied at ${i}/${t} (Target ${n})`,runsNeeded:o,ballsRemaining:a,wicketsRemaining:l,reqRR:c};const u=n-1-i;return{finished:!0,outcome:"lost",title:"DEFEAT!",badge:t>=r?"ALL OUT":"OVERS UP",summary:`Lost by ${u} run${u===1?"":"s"} · Needed ${n}`,runsNeeded:o,ballsRemaining:a,wicketsRemaining:l,reqRR:c}}return{finished:!1,outcome:"in_progress",runsNeeded:o,ballsRemaining:a,wicketsRemaining:l,reqRR:c}}class Ux{constructor(t,e,n){this.canvas=t,this.isTouchDevice=!!(typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints&&navigator.maxTouchPoints>0)||typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches),this.locked=!1,this.mouseDX=0,this.mouseDY=0,this.mouseIdleTime=0,this.stick={x:0,y:0,active:!1,id:null},this.originX=0,this.originY=0,this.usingJoystick=this.isTouchDevice,this.joyEl=e,this.knobEl=n,this.onLockChange=null,document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.onLockChange&&this.onLockChange(this.locked)}),document.addEventListener("pointerlockerror",()=>{this.locked=!1}),document.addEventListener("mousemove",s=>{this.locked&&(Math.abs(s.movementX)>400||Math.abs(s.movementY)>400||(this.mouseDX+=s.movementX,this.mouseDY+=s.movementY))}),this._setupJoystick()}requestLock(){if(!this.locked)try{const t=this.canvas.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>{try{this.canvas.requestPointerLock()}catch{}})}catch{try{this.canvas.requestPointerLock()}catch{}}}releaseLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}}_setupJoystick(){const t=this.joyEl,e=this.knobEl,n=()=>t&&t.clientWidth>20?t.clientWidth*.5:70,s=l=>!l||!l.closest?!1:!!(l.closest("#topControls")||l.closest(".icon-btn")||l.closest("button")||l.closest("a")||l.closest("input")||l.closest("select")||l.closest(".overlay:not(.hidden)")),r=l=>{const c=n();let u=(l.clientX-this.originX)/c,f=(l.clientY-this.originY)/c;const h=Math.hypot(u,f);h>1&&(u/=h,f/=h),this.stick.x=u,this.stick.y=f,e&&(e.style.transform=`translate(${u*c*.75}px, ${f*c*.75}px)`)};window.addEventListener("touchstart",l=>{if(s(l.target)||document.querySelector(".overlay:not(.hidden)")||this.stick.active)return;const c=l.changedTouches[0];c&&(l.preventDefault(),this.stick.id=c.identifier,this.stick.active=!0,this.usingJoystick=!0,this.originX=c.clientX,this.originY=c.clientY,this.stick.x=0,this.stick.y=0,t&&(t.style.left=`${c.clientX}px`,t.style.top=`${c.clientY}px`,t.style.right="auto",t.style.bottom="auto",t.classList.add("active")),e&&(e.style.transform="translate(0px, 0px)"))},{passive:!1}),window.addEventListener("touchmove",l=>{if(this.stick.active){for(const c of l.changedTouches)if(c.identifier===this.stick.id){l.preventDefault(),r(c);break}}},{passive:!1});const o=l=>{if(this.stick.active){for(const c of l.changedTouches)if(c.identifier===this.stick.id){this.stick.active=!1,this.stick.id=null,this.stick.x=0,this.stick.y=0,t&&t.classList.remove("active"),e&&(e.style.transform="translate(0px, 0px)");break}}};window.addEventListener("touchend",o),window.addEventListener("touchcancel",o),window.addEventListener("blur",()=>{this.stick.active&&(this.stick.active=!1,this.stick.id=null,this.stick.x=0,this.stick.y=0,t&&t.classList.remove("active"),e&&(e.style.transform="translate(0px, 0px)"))});let a=!1;t&&(t.addEventListener("mousedown",l=>{this.locked||(a=!0,this.stick.active=!0,this.usingJoystick=!0,this.originX=l.clientX,this.originY=l.clientY,t.style.left=`${l.clientX}px`,t.style.top=`${l.clientY}px`,t.classList.add("active"),l.stopPropagation())}),window.addEventListener("mousemove",l=>{if(a&&!this.locked){const c=n();let u=(l.clientX-this.originX)/c,f=(l.clientY-this.originY)/c;const h=Math.hypot(u,f);h>1&&(u/=h,f/=h),this.stick.x=u,this.stick.y=f,e&&(e.style.transform=`translate(${u*c*.75}px, ${f*c*.75}px)`)}}),window.addEventListener("mouseup",()=>{a&&(a=!1,this.stick.active=!1,this.stick.x=0,this.stick.y=0,t.classList.remove("active"),e&&(e.style.transform="translate(0px, 0px)"))}))}applyTo(t,e,n){const s=it.control;if(this.mouseDX||this.mouseDY){this.usingJoystick=!1;const r=s.mouseRadPerPixel*s.mouseSensitivity;t.addTargetDelta(this.mouseDX*r,-this.mouseDY*r),this.mouseDX=0,this.mouseDY=0}if(this.stick.active){this.usingJoystick=!0;const r=s.joystickSensitivity,o=s.restTilt,a=f=>Math.sign(f)*Math.pow(Math.abs(f),1.25),l=a(this.stick.x),c=a(-this.stick.y),u=c>=0?s.tiltMax.b-o.b:o.b-s.tiltMin.b;t.setTargetAbsolute(o.a+l*s.joystickRangeA*r,o.b+c*u*r)}else this.usingJoystick&&t.recenter(n,6)}}class Nx{constructor(){this.ctx=null,this.master=null,this.crowdGain=null,this.enabled=!0,this.volume=.9}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume(),this.master&&(this.master.gain.value=this.enabled?this.volume:0);return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?this.volume:0,this.master.connect(this.ctx.destination),this.noise=this._makeNoise(2),this._startCrowd())}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}_makeNoise(t){const e=this.ctx.sampleRate*t,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return n}_noiseBurst({freq:t,q:e=1,type:n="bandpass",gain:s=.5,attack:r=.001,decay:o=.08,when:a=0}){if(s<=1e-4)return;const l=this.ctx,c=l.currentTime+a,u=l.createBufferSource();u.buffer=this.noise;const f=l.createBiquadFilter();f.type=n,f.frequency.value=t,f.Q.value=e;const h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(s,c+r),h.gain.exponentialRampToValueAtTime(1e-4,c+r+o),u.connect(f).connect(h).connect(this.master),u.start(c,Math.random()),u.stop(c+r+o+.05)}_tone({freq:t,endFreq:e,gain:n=.3,decay:s=.1,type:r="sine",when:o=0}){if(n<=1e-4)return;const a=this.ctx,l=a.currentTime+o,c=a.createOscillator();c.type=r,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(e,l+s);const u=a.createGain();u.gain.setValueAtTime(n,l),u.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(u).connect(this.master),c.start(l),c.stop(l+s+.05)}batHit(t,e,n,s){if(!this.ctx)return;const r=.25+.75*e;if(n)this._noiseBurst({freq:3600,q:7,gain:.55*r,decay:.028}),this._tone({freq:2200,endFreq:1500,gain:.15*r,decay:.045,type:"triangle"});else if(s)this._noiseBurst({freq:650,q:1.4,type:"lowpass",gain:.55*r,decay:.045}),this._tone({freq:240,endFreq:160,gain:.3*r,decay:.055});else{const o=Math.max(0,Math.min(1,t)),a=.05+.12*o;this._noiseBurst({freq:2200+800*o,q:3.5,gain:.95*r*(.8+.4*o),decay:.025+.02*o}),this._tone({freq:560+140*o,endFreq:380,gain:.42*r*(.6+.5*o),decay:a,type:"triangle"}),this._tone({freq:175,endFreq:110,gain:.45*r*(.7+.3*o),decay:a*1.3,type:"sine"}),o>.7&&this._tone({freq:880,endFreq:720,gain:.18*r,decay:a*.7,type:"sine",when:.002})}}bounce(t){if(!this.ctx)return;const e=Math.min(1,t);this._noiseBurst({freq:320,q:1.2,type:"lowpass",gain:.32*e,decay:.045}),this._noiseBurst({freq:1100,q:2,type:"bandpass",gain:.15*e,decay:.025}),this._tone({freq:140,endFreq:85,gain:.2*e,decay:.04})}stumps(){this.ctx&&(this._noiseBurst({freq:2400,q:3.2,gain:.75,decay:.05}),this._tone({freq:920,endFreq:520,gain:.35,decay:.14,type:"triangle"}),this._noiseBurst({freq:1700,q:4.5,gain:.45,decay:.04,when:.04}),this._tone({freq:1250,endFreq:700,gain:.22,decay:.08,type:"square",when:.06}),this._noiseBurst({freq:1300,q:3,gain:.35,decay:.06,when:.09}),this.cheer(.65,2.2))}whoosh(t){this.ctx&&(this._noiseBurst({freq:1100,q:1,gain:.18*t,attack:.03,decay:.14}),this.gasp())}gasp(){if(!this.ctx||!this.crowdGain)return;const t=this.crowdGain.gain,e=this.ctx.currentTime;t.cancelScheduledValues(e),t.setValueAtTime(t.value,e),t.linearRampToValueAtTime(.08,e+.12),t.linearRampToValueAtTime(.035,e+1.2)}_startCrowd(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=850,n.Q.value=.55,this.crowdGain=t.createGain(),this.crowdGain.gain.value=.035,e.connect(n).connect(this.crowdGain).connect(this.master),e.start()}cheer(t=1,e=2.5){if(!this.ctx||!this.crowdGain)return;const n=this.crowdGain.gain,s=this.ctx.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(.035+.28*t,s+.18),n.exponentialRampToValueAtTime(.035,s+e)}boundaryFanfare(t=!1){if(!this.ctx||!this.enabled)return;const e=t?[523.25,659.25,783.99,1046.5]:[523.25,659.25,783.99],n=t?.13:.11;e.forEach((s,r)=>{this._tone({freq:s,gain:.18,decay:.24,type:"triangle",when:r*n}),this._tone({freq:s*2,gain:.08,decay:.16,type:"sine",when:r*n})})}appeal(){!this.ctx||!this.enabled||(this._tone({freq:280,endFreq:420,gain:.24,decay:.28,type:"triangle"}),this._tone({freq:440,endFreq:620,gain:.16,decay:.22,type:"sine"}),this._noiseBurst({freq:1400,q:2.2,gain:.22,decay:.18,attack:.02}))}wicketWhistle(){!this.ctx||!this.enabled||(this._tone({freq:2800,gain:.22,decay:.38,type:"sine",when:.12}),this._tone({freq:2980,gain:.2,decay:.38,type:"sine",when:.12}))}boundaryClap(){if(!this.ctx||!this.enabled)return;const t=6,n=60/126;for(let s=0;s<t;s++)this._noiseBurst({freq:1250+(Math.random()-.5)*180,q:2,type:"bandpass",gain:.3,decay:.038,when:.42+s*n}),this._tone({freq:210,gain:.1,decay:.032,when:.42+s*n})}bowlerStride(){!this.ctx||!this.enabled||(this._noiseBurst({freq:220,q:1.2,type:"lowpass",gain:.22,decay:.05}),this._tone({freq:115,endFreq:68,gain:.2,decay:.065}))}bowlerRelease(){!this.ctx||!this.enabled||(this._noiseBurst({freq:620,q:1.6,gain:.16,decay:.07,attack:.02}),this._tone({freq:185,endFreq:125,gain:.14,decay:.09,type:"triangle"}))}ballFlyby(t){if(!this.ctx||!this.enabled||t<105)return;const e=Math.min(1,(t-95)/45);this._noiseBurst({freq:1350+e*650,q:2.2,gain:.15*e,attack:.04,decay:.12})}catchOut(){!this.ctx||!this.enabled||(this._noiseBurst({freq:900,q:1.8,gain:.55,decay:.04}),this._tone({freq:210,endFreq:120,gain:.35,decay:.05}),this.appeal(),this.wicketWhistle(),this.cheer(.75,2.4))}fieldStop(){!this.ctx||!this.enabled||(this._noiseBurst({freq:520,q:1.2,type:"lowpass",gain:.32,decay:.05}),this._tone({freq:165,endFreq:95,gain:.22,decay:.045}))}setMuted(t){return this.enabled=!t,this.master&&(this.master.gain.value=this.enabled?this.volume:0),this.enabled}setVolume(t){const e=Number(t);return this.volume=Math.max(0,Math.min(1,isFinite(e)?e:.9)),this.master&&(this.master.gain.value=this.enabled?this.volume:0),this.volume}toggleMute(){return this.setMuted(this.enabled)}}let si=null;function Fx(){if(si)return si;const i=document.createElement("canvas");i.width=5,i.height=1;const t=i.getContext("2d"),e=[75,130,185,230,255];for(let n=0;n<e.length;n++){const s=e[n];t.fillStyle=`rgb(${s},${s},${s})`,t.fillRect(n,0,1,1)}return si=new dl(i),si.colorSpace=Gn,si.minFilter=nn,si.magFilter=nn,si.generateMipmaps=!1,si}function Ct(i){return new px({gradientMap:Fx(),...i})}function Ox(i=.008,t=1315859,e=1){return new gn({side:He,transparent:e<.999,depthWrite:e>=.999,uniforms:{uThickness:{value:i},uColor:{value:new jt(t)},uOpacity:{value:e}},vertexShader:`
      uniform float uThickness;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vec3 mvNormal = normalize(mat3(modelViewMatrix) * normal);
        mvPosition.xyz += mvNormal * uThickness;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `})}function yt(i,t=.008,e=1315859){const n=Ox(t,e),s=new j(i.geometry,n);return i.add(s),s}function Te(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new dl(n);return s.colorSpace=en,s.anisotropy=4,s}function Bx(){const i=new he,t=Ct({color:16317180}),e=Ct({color:1976635}),n=Ct({color:14254651}),s=Ct({color:14753096}),r=Ct({color:1976635}),o=Ct({color:988970}),a=new j(new Un(.32,16),new ge({color:1315859,transparent:!0,opacity:.38,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.012,i.add(a);const l=new he;i.add(l);for(const x of[-.1,.1]){const m=new j(new Be(.068,.78,4,10),r);m.position.set(x,.48,0),m.castShadow=!0,yt(m,.012,1315859),l.add(m);const p=new j(new ne(.11,.08,.24),o);p.position.set(x,.04,.04),p.castShadow=!0,yt(p,.01,1315859),l.add(p)}const c=new j(new Be(.18,.4,5,12),s);c.position.y=1.18,c.scale.set(1.14,1,.8),c.castShadow=!0,yt(c,.014,1315859),l.add(c);const u=new j(new ae(.11,.13,.06,12),t);u.position.y=1.48,yt(u,.008,1315859),l.add(u);for(const x of[-.23,.23]){const m=new j(new Be(.046,.46,4,10),s);m.position.set(x,1.16,-.03),m.rotation.z=x<0?.12:-.12,m.rotation.x=.16,m.castShadow=!0,yt(m,.01,1315859),l.add(m);const p=new j(new we(.046,10,8),n);p.position.set(x*.92,.88,-.08),yt(p,.008,1315859),l.add(p)}const f=new j(new we(.115,14,12),n);f.position.y=1.62,f.castShadow=!0,yt(f,.012,1315859),l.add(f);const h=new j(new ae(.24,.25,.018,18),t);h.position.y=1.68,h.rotation.x=.06,h.castShadow=!0,yt(h,.008,1315859),l.add(h);const d=new j(new ae(.11,.125,.1,14),t);d.position.y=1.73,yt(d,.008,1315859),l.add(d);const g=new j(new ae(.126,.128,.025,14),e);return g.position.y=1.695,l.add(g),i.userData.body=l,i}function zx(){const i=new he,t=Ct({color:1920728}),e=Ct({color:1981066}),n=Ct({color:16347926}),s=Ct({color:1920728}),r=Ct({color:1981066}),o=Ct({color:9741240}),a=Ct({color:14254651}),l=Ct({color:16317180}),c=Ct({color:16347926}),u=Ct({color:16638023}),f=new j(new Un(.35,16),new ge({color:1315859,transparent:!0,opacity:.4,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.012,i.add(f);const h=new he;i.add(h);for(const v of[-.11,.11]){const R=new j(new Be(.07,.36,4,10),e);R.position.set(v,.72,0),R.castShadow=!0,yt(R,.012,1315859),h.add(R);const k=new j(new ne(.145,.5,.14),s);k.position.set(v,.34,.02),k.castShadow=!0,yt(k,.012,1315859),h.add(k);const H=new j(new ne(.152,.05,.145),n);H.position.set(v,.56,.02),h.add(H);const X=new j(new ne(.11,.08,.24),l);X.position.set(v,.04,.05),yt(X,.01,1315859),h.add(X)}const d=new j(new Be(.175,.38,5,12),t);d.position.y=1.18,d.scale.set(1.15,1,.8),d.rotation.x=.12,d.castShadow=!0,yt(d,.014,1315859),h.add(d);const g=new j(new ne(.32,.07,.29),n);g.position.set(0,1.24,.01),g.rotation.x=.12,h.add(g);for(const v of[-.19,.19]){const R=new j(new ne(.11,.045,.12),n);R.position.set(v,1.33,.04),R.rotation.z=v<0?.32:-.32,h.add(R)}const x=new j(new Be(.048,.44,4,10),t);x.position.set(.21,1.14,.1),x.rotation.x=-.55,x.rotation.z=-.22,x.castShadow=!0,yt(x,.01,1315859),h.add(x);const m=new j(new Be(.048,.44,4,10),t);m.position.set(-.2,1.12,.1),m.rotation.x=-.5,m.rotation.z=.25,m.castShadow=!0,yt(m,.01,1315859),h.add(m);const p=new j(new ae(.056,.056,.05,10),c);p.position.set(0,.94,.23),p.rotation.x=-.52,h.add(p);const E=new j(new we(.068,10,8),l);E.position.set(0,.9,.26),yt(E,.008,1315859),h.add(E);const y=new he;y.position.set(0,.9,.26),y.rotation.x=-.26;const M=new j(new ae(.018,.018,.3,8),r);M.position.y=-.1,yt(M,.005,1315859),y.add(M);const I=new j(new ne(.105,.56,.045),u);I.position.y=-.52,I.castShadow=!0,yt(I,.008,1315859),y.add(I),h.add(y);const C=new j(new we(.115,12,10),a);C.position.set(0,1.58,.06),h.add(C);const w=new j(new we(.132,14,12,0,Math.PI*2,0,Math.PI*.62),r);w.position.set(0,1.6,.05),w.rotation.x=-.15,w.castShadow=!0,yt(w,.012,1315859),h.add(w);const D=new j(new ae(.135,.145,.016,12,1,!1,-Math.PI*.35,Math.PI*.7),r);D.position.set(0,1.61,.11),D.rotation.x=.2,yt(D,.006,1315859),h.add(D);const _=new j(new gs(.105,.009,6,12,Math.PI*.8),o);return _.position.set(0,1.54,.09),_.rotation.x=Math.PI/2,_.rotation.z=-Math.PI*.4,h.add(_),i.userData.body=h,i}function kx(i,t){const e=it.field;i.background=new jt(3718648),i.fog=new ul(8969471,165,395);const n=new P(-28,55,18).normalize(),s=new we(420,32,18),r=new gn({side:He,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:n}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uSunDir;
      void main() {
        float h = vDir.y;
        vec3 topColor = vec3(0.05, 0.42, 0.90);
        vec3 midColor = vec3(0.20, 0.70, 0.98);
        vec3 horColor = vec3(0.88, 0.96, 1.00);
        vec3 col = mix(horColor, midColor, smoothstep(-0.02, 0.28, h));
        col = mix(col, topColor, smoothstep(0.28, 0.85, h));

        // Stylized cel-shaded sun & stepped solar corona
        float sunDot = max(0.0, dot(vDir, normalize(uSunDir)));
        float outerHalo = smoothstep(0.965, 0.978, sunDot);
        float innerHalo = smoothstep(0.986, 0.991, sunDot);
        float sunDisc = smoothstep(0.9945, 0.9960, sunDot);
        col = mix(col, vec3(1.0, 0.96, 0.78), outerHalo * 0.28);
        col = mix(col, vec3(1.0, 0.97, 0.84), innerHalo * 0.55);
        col = mix(col, vec3(1.0, 0.99, 0.93), sunDisc);

        gl_FragColor = vec4(col, 1.0);
      }
    `});i.add(new j(s,r));const o=new ge({color:16777215}),a=new ge({color:15857145}),l=new he,c=[{angle:.2,dist:265,y:135,s:2.5},{angle:.72,dist:300,y:158,s:3},{angle:1.25,dist:255,y:125,s:2.3},{angle:1.78,dist:295,y:150,s:2.8},{angle:2.3,dist:320,y:170,s:3.2},{angle:2.85,dist:270,y:132,s:2.5},{angle:3.4,dist:310,y:164,s:2.9},{angle:3.92,dist:255,y:140,s:2.4},{angle:4.45,dist:295,y:155,s:2.7},{angle:4.98,dist:280,y:145,s:2.6},{angle:5.5,dist:305,y:162,s:2.9},{angle:5.95,dist:260,y:138,s:2.3}],u=[{r:8.5,x:0,y:0,z:0},{r:6.8,x:-7,y:-1.2,z:1},{r:7.2,x:7,y:-.8,z:-1},{r:5.5,x:12,y:-2,z:2},{r:5,x:-12,y:-2.2,z:-1.5},{r:6,x:2,y:3.5,z:0}],f=u.map(S=>new we(S.r,12,10));c.forEach(S=>{const z=new he,T=Math.sin(S.angle)*S.dist,B=e.centerZ+Math.cos(S.angle)*S.dist;z.position.set(T,S.y,B),u.forEach((O,V)=>{const nt=V===3||V===4?a:o,rt=new j(f[V],nt);rt.position.set(O.x,O.y,O.z),yt(rt,.48,1315859),z.add(rt)}),z.scale.set(S.s*1.38,S.s*.82,S.s*1.15),l.add(z)}),i.add(l);const h=new mx(14412542,5078079,1.18);i.add(h);const d=new _x(16775146,1.95);d.position.set(-28,55,18),d.castShadow=!0,d.shadow.mapSize.width=2048,d.shadow.mapSize.height=2048,d.shadow.camera.near=10,d.shadow.camera.far=130,d.shadow.camera.left=-22,d.shadow.camera.right=22,d.shadow.camera.top=24,d.shadow.camera.bottom=-32,d.shadow.bias=-6e-4,i.add(d);const g=Te(1024,1024,(S,z,T)=>{S.fillStyle="#1f9e3d",S.fillRect(0,0,z,T);const B=z/2,O=T/2,V=14;for(let nt=V;nt>=1;nt--)S.beginPath(),S.arc(B,O,nt*z/(2*V),0,Math.PI*2),S.fillStyle=nt%2===0?"#2ac04c":"#1f9e3d",S.fill();S.save(),S.globalAlpha=.1,S.fillStyle="#fef08a";for(let nt=-z;nt<z*2;nt+=48)S.fillRect(nt,0,24,T);S.restore(),S.strokeStyle="#15803d",S.lineWidth=42,S.beginPath(),S.arc(B,O,z*.44,0,Math.PI*2),S.stroke(),S.fillStyle="rgba(255, 255, 255, 0.08)";for(let nt=0;nt<340;nt++){const rt=Math.random()*Math.PI*2,Rt=Math.sqrt(Math.random())*(z*.47);S.fillRect(B+Math.cos(rt)*Rt,O+Math.sin(rt)*Rt,3,3)}}),x=new j(new Un(e.boundaryRadius+16,72),Ct({map:g}));x.rotation.x=-Math.PI/2,x.position.set(0,0,e.centerZ),x.receiveShadow=!0,i.add(x);const m=new qe(.95,.16),p=new ge({color:16317180,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),E=72,y=new Ga(m,p,E),M=new le,I=new Ze,C=new P,w=new P(1,1,1),D=new bn;for(let S=0;S<E;S++){const z=S/E*Math.PI*2;C.set(Math.sin(z)*27.4,.012,e.centerZ+Math.cos(z)*27.4),D.set(-Math.PI/2,z,0,"YXZ"),I.setFromEuler(D),M.compose(C,I,w),y.setMatrixAt(S,M)}i.add(y);const _=Te(512,1024,(S,z,T)=>{S.fillStyle="#ddb67a",S.fillRect(0,0,z,T);for(let B=0;B<8;B++)S.fillStyle=B%2===0?"rgba(255,255,255,0.05)":"rgba(120,75,30,0.04)",S.fillRect(B/8*z,0,z/8,T);S.fillStyle="#ce9f60",S.fillRect(z*.24,0,z*.52,T);for(let B=0;B<42;B++){const O=z*(.34+Math.random()*.32),V=T*(.2+Math.random()*.24);S.fillStyle="rgba(130, 88, 42, 0.22)",S.beginPath(),S.ellipse(O,V,4+Math.random()*6,10+Math.random()*14,0,0,Math.PI*2),S.fill()}for(const B of[.09,.91]){const O=S.createRadialGradient(z/2,T*B,6,z/2,T*B,z*.44);O.addColorStop(0,"#aa7e44"),O.addColorStop(.6,"#c19659"),O.addColorStop(1,"rgba(221, 182, 122, 0)"),S.fillStyle=O,S.fillRect(0,B<.5?0:T*.8,z,T*.2)}S.strokeStyle="rgba(110, 72, 32, 0.24)",S.lineWidth=2;for(let B=0;B<16;B++){const O=z*(.18+Math.random()*.64),V=T*(.12+Math.random()*.76);S.beginPath(),S.moveTo(O,V),S.lineTo(O+(Math.random()-.5)*18,V+16+Math.random()*24),S.stroke()}}),v=Rn+2*2.4,R=new j(new qe(e.pitchHalfWidth*2,v),Ct({map:_,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));R.rotation.x=-Math.PI/2,R.position.set(0,.005,-Rn/2),R.receiveShadow=!0,i.add(R);const k=new Ug(new Zg(new qe(e.pitchHalfWidth*2,v)),new fl({color:1315859}));k.rotation.x=-Math.PI/2,k.position.set(0,.007,-Rn/2),i.add(k);const H=new ge({color:16777215,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),X=(S,z,T,B)=>{const O=new j(new qe(S,z),H);O.rotation.x=-Math.PI/2,O.position.set(T,.01,B),i.add(O)};for(const S of[0,-Rn]){const z=S===0?-1:1;X(3.66,.07,0,S),X(3.66,.07,0,S+z*1.22);for(const T of[-1.32,1.32])X(.07,2.44,T,S);for(const T of[-.89,.89])X(.06,.44,T,S+z*1)}const Y=new j(new gs(e.boundaryRadius,.11,8,140),Ct({color:16317180}));Y.rotation.x=Math.PI/2,Y.position.set(0,.1,e.centerZ),yt(Y,.025,1315859),i.add(Y);const Q=((S=3.3,z=.28,T=.44)=>{const B=S/2,O=new Float32Array([B,0,-z,-B,0,-z,-B,T,0,B,0,-z,-B,T,0,B,T,0,-B,0,z,B,0,z,B,T,0,-B,0,z,B,T,0,-B,T,0,-B,0,-z,-B,0,z,-B,T,0,B,0,z,B,0,-z,B,T,0,-B,0,-z,B,0,-z,B,0,z,-B,0,-z,B,0,z,-B,0,z]),V=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,.02,.02,.08,.02,.05,.08,.02,.02,.08,.02,.05,.08,.02,.02,.08,.02,.08,.08,.02,.02,.08,.08,.02,.08]),nt=new be;return nt.setAttribute("position",new Ae(O,3)),nt.setAttribute("uv",new Ae(V,2)),nt.computeVertexNormals(),nt})(3.3,.28,.44),at=[{bg:"#ffd43b",border:"#141413",tagBg:"#141413",tagCol:"#ffd43b",textCol:"#141413",tag:"PKTHETHUG.IN",text:"GAMES & STORIES"},{bg:"#fb923c",border:"#141413",tagBg:"#141413",tagCol:"#ffffff",tag:"3D ARENA FPS",text:"THAYE-THAYE"},{bg:"#0ea5e9",border:"#141413",tagBg:"#fef08a",tagCol:"#141413",tag:"EPISODE · ROMANCE",text:"AFTER THE LAST LOCAL"},{bg:"#1d4ed8",border:"#141413",tagBg:"#fde047",tagCol:"#141413",tag:"3D NAVAL ACTION",text:"SUNSHORE BASTION"},{bg:"#f8fafc",border:"#141413",tagBg:"#ef4444",tagCol:"#ffffff",tag:"SKYLINE BRAWLER",text:"BOT BASH"},{bg:"#f59e0b",border:"#141413",tagBg:"#141413",tagCol:"#fef08a",tag:"EPISODE · DRAMA",text:"NOTHING BEFORE MAY"},{bg:"#06b6d4",border:"#141413",tagBg:"#141413",tagCol:"#ffffff",tag:"ARCADE DRIFT GP",text:"SUNBURST GP"},{bg:"#e11d48",border:"#141413",tagBg:"#fde047",tagCol:"#141413",tag:"RETRO 3D FPS",text:"GOREHOUND 3D"},{bg:"#334155",border:"#141413",tagBg:"#f87171",tagCol:"#ffffff",tag:"EPISODE · TRAGEDY",text:"NO ONE SAW US LEAVE"},{bg:"#ec4899",border:"#141413",tagBg:"#141413",tagCol:"#ffffff",tag:"SLOW-MO SLASHER",text:"CYBER SLASH"},{bg:"#7c3aed",border:"#141413",tagBg:"#fde047",tagCol:"#141413",tag:"3D FREE KICKS",text:"GOLAZO 3D"},{bg:"#10b981",border:"#141413",tagBg:"#141413",tagCol:"#fef08a",tag:"ENDLESS MTB",text:"DOWNHILL RUSH"}].map(S=>{const z=Te(512,128,(T,B,O)=>{T.fillStyle=S.bg,T.fillRect(0,0,B,O),T.strokeStyle=S.border,T.lineWidth=8,T.strokeRect(4,4,B-8,O-8),T.font="900 17px system-ui, sans-serif";const V=Math.min(B-40,T.measureText(S.tag).width+26),nt=(B-V)/2;T.fillStyle=S.tagBg,T.fillRect(nt,14,V,26),T.fillStyle=S.tagCol,T.textAlign="center",T.textBaseline="middle",T.fillText(S.tag,B/2,27),T.fillStyle=S.textCol,T.font="900 36px system-ui, sans-serif",T.fillText(S.text,B/2,82,B-34)});return z.anisotropy=8,Ct({map:z})}),pt=48;for(let S=0;S<pt;S++){const z=S/pt*Math.PI*2,T=e.boundaryRadius+.48,B=new j(Q,at[S%at.length]);B.position.set(Math.sin(z)*T,0,e.centerZ+Math.cos(z)*T),B.rotation.y=z,B.castShadow=!0,B.receiveShadow=!0,yt(B,.016,1315859),i.add(B)}const mt=[{bg:"#ffd43b",pillBg:"#141413",pillCol:"#ffd43b",textCol:"#141413",tag:"THE ARCADE",title:"PKTHETHUG.IN",sub:"GAMES & STORIES"},{bg:"#ea580c",pillBg:"#141413",pillCol:"#ffffff",textCol:"#ffffff",tag:"3D ARENA FPS",title:"THAYE-THAYE",sub:"5-WEAPON ACTION"},{bg:"#0284c7",pillBg:"#fef08a",pillCol:"#141413",textCol:"#ffffff",tag:"EPISODE 01",title:"AFTER THE LAST LOCAL",sub:"MUMBAI MONSOON"},{bg:"#1d4ed8",pillBg:"#fde047",pillCol:"#141413",textCol:"#ffffff",tag:"3D NAVAL",title:"SUNSHORE BASTION",sub:"DEFEND THE FORT"},{bg:"#f8fafc",pillBg:"#ef4444",pillCol:"#ffffff",textCol:"#141413",tag:"3D BRAWLER",title:"BOT BASH",sub:"SKYLINE DOME"},{bg:"#d97706",pillBg:"#141413",pillCol:"#fef08a",textCol:"#ffffff",tag:"EPISODE 02",title:"NOTHING BEFORE MAY",sub:"DELHI PREP-YEAR"},{bg:"#0891b2",pillBg:"#141413",pillCol:"#ffffff",textCol:"#ffffff",tag:"3D RACING",title:"SUNBURST GP",sub:"ARCADE DRIFT"},{bg:"#be123c",pillBg:"#fde047",pillCol:"#141413",textCol:"#ffffff",tag:"RETRO FPS",title:"GOREHOUND 3D",sub:"HELL-FOUNDRY"},{bg:"#1e293b",pillBg:"#f87171",pillCol:"#141413",textCol:"#ffffff",tag:"EPISODE 03",title:"NO ONE SAW US LEAVE",sub:"A CLASS XII STORY"},{bg:"#db2777",pillBg:"#141413",pillCol:"#ffffff",textCol:"#ffffff",tag:"CYBER ACTION",title:"CYBER SLASH",sub:"HYPER-DASH"},{bg:"#6d28d9",pillBg:"#fde047",pillCol:"#141413",textCol:"#ffffff",tag:"3D FOOTBALL",title:"GOLAZO 3D",sub:"FREE KICK SIM"},{bg:"#059669",pillBg:"#141413",pillCol:"#fef08a",textCol:"#ffffff",tag:"ACTION MTB",title:"DOWNHILL RUSH",sub:"FREERIDE TRAIL"}],vt=Te(4096,128,(S,z,T)=>{const B=z/mt.length;for(let O=0;O<mt.length;O++){const V=mt[O],nt=O*B,rt=nt+B/2;S.fillStyle=V.bg,S.fillRect(nt,0,B,T),S.fillStyle="rgba(255, 255, 255, 0.16)";for(let qt=nt+10;qt<nt+B-6;qt+=14)S.beginPath(),S.arc(qt,12,2.8,0,Math.PI*2),S.fill(),S.beginPath(),S.arc(qt,T-12,2.8,0,Math.PI*2),S.fill();S.strokeStyle="#141413",S.lineWidth=5,S.strokeRect(nt+2.5,2.5,B-5,T-5),S.save(),S.translate(rt,T/2),S.scale(.5,1),S.textAlign="center",S.textBaseline="middle";const Rt=`${V.tag} · ${V.sub}`;S.font="900 18px system-ui, sans-serif";const Nt=Math.min(600,S.measureText(Rt).width+28);S.fillStyle=V.pillBg,S.fillRect(-Nt/2,-46,Nt,26),S.fillStyle=V.pillCol,S.fillText(Rt,0,-33),S.font="900 42px system-ui, sans-serif",S.fillStyle="rgba(20, 20, 19, 0.45)",S.fillText(V.title,3,21,610),S.fillStyle=V.textCol,S.fillText(V.title,0,18,610),S.restore()}});vt.wrapS=li,vt.repeat.set(-4,1),vt.anisotropy=8;const St=e.boundaryRadius+4.2,tt=new j(new ae(St,St,1.45,96,1,!0),new ge({map:vt,side:He}));tt.position.set(0,.725,e.centerZ),i.add(tt);const ht=Te(512,256,(S,z,T)=>{S.fillStyle="#1e293b",S.fillRect(0,0,z,T);for(let O=0;O<z;O+=128){S.fillStyle="#334155",S.fillRect(O,0,14,T),S.fillStyle="#94a3b8";for(let V=4;V<T;V+=14)S.fillRect(O+2,V,10,2)}const B=["#2563eb","#e11d48","#f59e0b","#10b981","#8b5cf6","#f8fafc","#38bdf8"];for(let O=0;O<T;O+=14){S.fillStyle="#0f172a",S.fillRect(0,O,z,3),S.fillStyle="#334155",S.fillRect(0,O+3,z,2);for(let V=18;V<z;V+=8){if(V%128<16)continue;const nt=B[Math.floor(Math.random()*B.length)];S.fillStyle=nt,S.beginPath(),S.arc(V+(Math.random()-.5)*2,O+9,3,0,Math.PI*2),S.fill(),S.fillStyle="#141413",S.beginPath(),S.arc(V,O+6,1.5,0,Math.PI*2),S.fill()}}});ht.wrapS=li,ht.repeat.set(8,1);const Et=new j(new ae(St+18,St+2,11,64,1,!0),Ct({map:ht,side:ye}));Et.position.set(0,5.5,e.centerZ),i.add(Et);const lt=Te(2048,96,(S,z,T)=>{S.fillStyle="#0f172a",S.fillRect(0,0,z,T),S.fillStyle="#fbbf24",S.fillRect(0,0,z,7),S.fillStyle="#38bdf8",S.fillRect(0,T-7,z,7);const B=[{text:"★ PKTHETHUG.IN ★",col:"#ffd43b"},{text:"PLAY 8+ 3D GAMES IN THE ARCADE",col:"#ffffff"},{text:"READ INTERACTIVE EPISODES · WITH LOVE",col:"#38bdf8"},{text:"THAYE-THAYE · BOT BASH · SUNBURST GP",col:"#fb923c"},{text:"AFTER THE LAST LOCAL · NOTHING BEFORE MAY · NO ONE SAW US LEAVE",col:"#f472b6"}],O=z/B.length;for(let V=0;V<B.length;V++){const nt=V*O;S.fillStyle="#334155",S.fillRect(nt,7,3,T-14),S.save(),S.translate(nt+O/2,T/2),S.scale(.62,1),S.fillStyle=B[V].col,S.font="900 28px system-ui, sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText(B[V].text,0,0,O*1.45),S.restore()}});lt.wrapS=li,lt.repeat.set(-6,1),lt.anisotropy=8;const zt=new j(new ae(St+19,St+18,2.4,64,1,!0),new ge({map:lt,side:ye}));zt.position.set(0,12.2,e.centerZ),i.add(zt);const Yt=new j(new ae(St+36,St+19,12.6,64,1,!0),Ct({map:ht,side:ye}));Yt.position.set(0,19.7,e.centerZ),i.add(Yt);const Gt=Te(512,64,(S,z,T)=>{S.fillStyle="#1e293b",S.fillRect(0,0,z,T),S.fillStyle="#fbbf24",S.fillRect(0,0,z,8),S.fillStyle="#38bdf8",S.fillRect(0,T-8,z,8);for(let B=0;B<z;B+=64)S.fillStyle="#0f172a",S.fillRect(B+6,14,52,T-28),S.fillStyle="#475569",S.fillRect(B,8,6,T-16)});Gt.wrapS=li,Gt.repeat.set(16,1);const re=new j(new ae(St+36,St+36,3.8,64,1,!0),Ct({map:Gt,side:ye}));re.position.set(0,27.7,e.centerZ),i.add(re);const ct=Ct({color:3359061});for(const S of[26,29.6]){const z=new j(new gs(St+36,.34,8,64),ct);z.rotation.x=Math.PI/2,z.position.set(0,S,e.centerZ),i.add(z)}const gt=24,U=new ne(.9,6.2,1.2),Ut=Ct({color:6583435}),ot=new Ga(U,Ut,gt);for(let S=0;S<gt;S++){const z=S/gt*Math.PI*2,T=St+35.2;C.set(Math.sin(z)*T,27.7,e.centerZ+Math.cos(z)*T),D.set(0,z,0,"YXZ"),I.setFromEuler(D),M.compose(C,I,w),ot.setMatrixAt(S,M)}i.add(ot);const wt=[2450411,16096779,15680580,1096065,11032055,440020],_t=Ct({color:9741240}),kt=[],bt=new ae(.12,.14,5.2,6),L=new be;L.setAttribute("position",new Ae(new Float32Array([0,2.3,0,2.5,1.35,.3,0,.4,0]),3)),L.computeVertexNormals();for(let S=0;S<24;S++){const z=S/24*Math.PI*2,T=St+36,B=Math.sin(z)*T,O=e.centerZ+Math.cos(z)*T,V=new j(bt,_t);V.position.set(B,32,O),yt(V,.03,1315859),i.add(V);const nt=new ge({color:wt[S%wt.length],side:ye}),rt=new j(L,nt);rt.position.set(B,31.8,O),rt.rotation.y=z+Math.PI/4,rt.userData={baseRotY:z+Math.PI/4,phase:S*.7},i.add(rt),kt.push(rt)}const b=Te(256,128,(S,z,T)=>{S.fillStyle="#0f172a",S.fillRect(0,0,z,T),S.strokeStyle="#64748b",S.lineWidth=6,S.strokeRect(3,3,z-6,T-6);const B=6,O=3,V=(z-24)/B,nt=(T-20)/O;for(let rt=0;rt<O;rt++)for(let Rt=0;Rt<B;Rt++){const Nt=12+(Rt+.5)*V,qt=10+(rt+.5)*nt;S.fillStyle="#fef08a",S.beginPath(),S.arc(Nt,qt,13,0,Math.PI*2),S.fill(),S.fillStyle="#ffffff",S.beginPath(),S.arc(Nt,qt,8,0,Math.PI*2),S.fill()}}),$=Ct({color:4674921}),et=Ct({color:1976635}),ut=new ge({map:b}),st=[et,et,et,et,ut,et];for(let S=0;S<4;S++){const z=Math.PI/4+S*Math.PI/2,T=St+36.8,B=Math.sin(z)*T,O=e.centerZ+Math.cos(z)*T,V=-Math.sin(z),nt=-Math.cos(z),rt=new j(new ae(.7,1.35,48,8),$);rt.position.set(B,24,O),yt(rt,.08,1315859),i.add(rt);const Rt=new j(new ne(2,1,2.8),$);Rt.position.set(B+V*.8,48.2,O+nt*.8),Rt.lookAt(0,48.2,e.centerZ),yt(Rt,.07,1315859),i.add(Rt);const Nt=new j(new ne(11,5.4,1.2),st);Nt.position.set(B+V*2.4,50.2,O+nt*2.4),Nt.lookAt(0,0,e.centerZ),yt(Nt,.09,1315859),i.add(Nt);const qt=new j(new ne(1.6,1.4,2.2),$);qt.position.copy(Nt.position),qt.quaternion.copy(Nt.quaternion),qt.translateZ(-1.4),yt(qt,.07,1315859),i.add(qt)}const It=(S,z)=>{const T=new he;T.position.set(0,0,S),T.rotation.y=z;const B=new ge({color:988970}),O=Ct({color:14870768}),V=Ct({color:3359061}),nt=new j(new ne(18,8.2,.38),B);nt.position.set(0,5.3,0),T.add(nt);const rt=new j(new ne(18.88,.44,.46),O);rt.position.set(0,9.62,0),yt(rt,.05,1315859),T.add(rt);const Rt=new j(new ne(18.88,.44,.46),O);Rt.position.set(0,.98,0),yt(Rt,.05,1315859),T.add(Rt);const Nt=new j(new ne(.44,8.2,.46),O);Nt.position.set(-9.22,5.3,0),yt(Nt,.05,1315859),T.add(Nt);const qt=new j(new ne(.44,8.2,.46),O);qt.position.set(9.22,5.3,0),yt(qt,.05,1315859),T.add(qt);for(const Jt of[-7.5,0,7.5]){const Re=new j(new ne(.45,9.4,.45),V);Re.position.set(Jt,4.7,-.45),yt(Re,.04,1315859),T.add(Re)}i.add(T)};It(e.centerZ-e.boundaryRadius-4.8,0),It(e.centerZ+e.boundaryRadius+4.8,Math.PI);const xt=Ct({color:1976635}),At=Ct({color:4674921}),Qt=Ct({color:16498468}),ft=({angle:S,width:z,height:T,y:B=24.5,r:O=St+26.5,draw:V})=>{const nt=Te(1024,512,V);nt.anisotropy=8;const rt=new he;rt.position.set(Math.sin(S)*O,B,e.centerZ+Math.cos(S)*O),rt.lookAt(0,B,e.centerZ);const Rt=new j(new qe(z,T),new ge({map:nt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Rt.position.set(0,0,.08),rt.add(Rt);const Nt=new j(new ne(z+1.1,T+1,.85),xt);Nt.position.set(0,0,-.44),yt(Nt,.1,1315859),rt.add(Nt);const qt=new j(new ne(z+.6,.34,.94),Qt);qt.position.set(0,T/2+.45,-.44),rt.add(qt);const Jt=new ae(.32,.4,8.5,8);for(const Re of[-z*.34,z*.34]){const $e=new j(Jt,At);$e.position.set(Re,-T/2-2.6,-1.2),yt($e,.06,1315859),rt.add($e)}i.add(rt)},Dt=(S,z,T,B,O,V,nt,rt)=>{const Rt=S.createLinearGradient(0,0,0,T);Rt.addColorStop(0,V),Rt.addColorStop(1,nt),S.fillStyle=Rt,S.fillRect(0,0,z,T),S.fillStyle="rgba(255, 255, 255, 0.08)";for(let Nt=24;Nt<T;Nt+=32)for(let qt=24;qt<z;qt+=32)S.beginPath(),S.arc(qt,Nt,4,0,Math.PI*2),S.fill();S.strokeStyle=rt,S.lineWidth=14,S.strokeRect(7,7,z-14,T-14),S.strokeStyle="#141413",S.lineWidth=6,S.strokeRect(16,16,z-32,T-32),S.fillStyle="#141413",S.fillRect(28,28,z-56,92),S.strokeStyle=rt,S.lineWidth=4,S.strokeRect(28,28,z-56,92),S.fillStyle=rt,S.font="900 22px system-ui, sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText(B,z/2,54),S.fillStyle="#ffffff",S.font="900 40px system-ui, sans-serif",S.fillText(O,z/2,92)},Vt=(S,z,T,B,O,V,nt)=>{const Rt=Math.ceil(nt.length/V),Nt=(B-18*(V-1))/V,qt=(O-18*(Rt-1))/Rt;nt.forEach((Jt,Re)=>{const $e=Re%V,nr=Math.floor(Re/V),Tn=z+$e*(Nt+18),Ke=T+nr*(qt+18);S.fillStyle="#141413",S.fillRect(Tn+6,Ke+6,Nt,qt),S.fillStyle=Jt.bg,S.fillRect(Tn,Ke,Nt,qt),S.strokeStyle="#141413",S.lineWidth=6,S.strokeRect(Tn,Ke,Nt,qt),S.fillStyle=Jt.tagBg,S.fillRect(Tn+16,Ke+16,Math.min(Nt-32,200),30),S.fillStyle=Jt.tagCol,S.font="900 18px system-ui, sans-serif",S.textAlign="left",S.textBaseline="middle",S.fillText(Jt.tag,Tn+26,Ke+31),S.fillStyle=Jt.titleCol||"#ffffff",S.font="900 34px system-ui, sans-serif",S.fillText(Jt.title,Tn+18,Ke+qt*.56,Nt-36),S.fillStyle=Jt.subCol||"rgba(255,255,255,0.92)",S.font="800 20px system-ui, sans-serif",S.fillText(Jt.sub,Tn+18,Ke+qt*.8,Nt-36)})},Xt=(S,z,T,B)=>{const O=S.createLinearGradient(0,0,z,T);O.addColorStop(0,B.bgTop),O.addColorStop(1,B.bgBot),S.fillStyle=O,S.fillRect(0,0,z,T),S.fillStyle=B.stripe,S.beginPath(),S.moveTo(z*.62,0),S.lineTo(z,0),S.lineTo(z,T*.48),S.lineTo(z*.44,0),S.closePath(),S.fill(),S.strokeStyle="#141413",S.lineWidth=14,S.strokeRect(7,7,z-14,T-14),S.strokeStyle=B.accent,S.lineWidth=6,S.strokeRect(20,20,z-40,T-40),S.fillStyle="#141413",S.fillRect(46,46,360,44),S.fillStyle=B.accent,S.font="900 22px system-ui, sans-serif",S.textAlign="left",S.textBaseline="middle",S.fillText(B.kicker,64,68),S.fillStyle="#141413",S.font="900 72px system-ui, sans-serif",S.fillText(B.title1,51,175,z-100),S.fillStyle="#ffffff",S.fillText(B.title1,46,170,z-100),B.title2&&(S.fillStyle="#141413",S.fillText(B.title2,51,255,z-100),S.fillStyle=B.accent,S.fillText(B.title2,46,250,z-100)),S.fillStyle="#f8fafc",S.font="800 30px system-ui, sans-serif",S.fillText(B.subtitle,48,336,z-96),S.fillStyle="#141413",S.fillRect(46,392,z-92,68),S.strokeStyle=B.accent,S.lineWidth=4,S.strokeRect(46,392,z-92,68),S.fillStyle=B.accent,S.font="900 28px system-ui, sans-serif",S.textAlign="center",S.fillText(B.cta,z/2,426,z-120)};ft({angle:Math.PI-.44,width:18.5,height:9.25,y:24.8,draw:(S,z,T)=>{Dt(S,z,T,"✦ THE ARCADE · PKTHETHUG.IN ✦","PLAY MORE 3D GAMES","#0f172a","#1e293b","#ffd43b"),Vt(S,34,142,z-68,T-176,2,[{bg:"#ea580c",tagBg:"#141413",tagCol:"#ffffff",tag:"02 ★ 3D FPS",title:"THAYE-THAYE",sub:"5-Weapon Arena Deathmatch"},{bg:"#1d4ed8",tagBg:"#fde047",tagCol:"#141413",tag:"03 ★ 3D NAVAL",title:"SUNSHORE BASTION",sub:"Broadsides & Sky Mortars"},{bg:"#f8fafc",tagBg:"#ef4444",tagCol:"#ffffff",titleCol:"#141413",subCol:"#334155",tag:"04 ★ BRAWLER",title:"BOT BASH",sub:"Skyline Dome Ring-Outs"},{bg:"#0891b2",tagBg:"#141413",tagCol:"#ffd43b",tag:"05 ★ RACING",title:"SUNBURST GP",sub:"3D Arcade Drift Circuits"}])}}),ft({angle:Math.PI-1.05,width:17,height:8.5,y:24.4,draw:(S,z,T)=>{Dt(S,z,T,"✦ WITH LOVE · WRITINGS SECTION ✦","INTERACTIVE EPISODES","#1e1b4b","#312e81","#f472b6"),Vt(S,34,142,z-68,T-176,3,[{bg:"#0284c7",tagBg:"#fef08a",tagCol:"#141413",tag:"01 ★ ROMANCE",title:"AFTER THE LAST LOCAL",sub:"Mumbai Monsoon · 5 Endings"},{bg:"#d97706",tagBg:"#141413",tagCol:"#fef08a",tag:"02 ★ DRAMA",title:"NOTHING BEFORE MAY",sub:"Delhi Prep-Year · 7 Endings"},{bg:"#334155",tagBg:"#f87171",tagCol:"#141413",tag:"03 ★ TRAGEDY",title:"NO ONE SAW US LEAVE",sub:"A Class XII Story · 7 Endings"}])}}),ft({angle:Math.PI+1.05,width:17,height:8.5,y:24.4,draw:(S,z,T)=>{Dt(S,z,T,"✦ FREE IN BROWSER · PKTHETHUG.IN ✦","MORE IN THE ARCADE","#141413","#1e293b","#38bdf8"),Vt(S,34,142,z-68,T-176,2,[{bg:"#be123c",tagBg:"#fde047",tagCol:"#141413",tag:"06 ★ RETRO FPS",title:"GOREHOUND 3D",sub:"90s Arena Carnage"},{bg:"#db2777",tagBg:"#141413",tagCol:"#ffffff",tag:"07 ★ CYBER",title:"CYBER SLASH",sub:"Bullet-Time Blade"},{bg:"#6d28d9",tagBg:"#fde047",tagCol:"#141413",tag:"08 ★ FOOTBALL",title:"GOLAZO 3D",sub:"Live 3D Free Kicks"},{bg:"#059669",tagBg:"#141413",tagCol:"#fef08a",tag:"09 ★ FREERIDE",title:"DOWNHILL RUSH",sub:"Endless Mountain Bike"}])}}),ft({angle:Math.PI-1.72,width:12,height:6.4,y:24,draw:(S,z,T)=>Xt(S,z,T,{bgTop:"#0369a1",bgBot:"#0f172a",stripe:"rgba(56, 189, 248, 0.22)",accent:"#fde047",kicker:"EPISODE 01 · ROMANCE",title1:"AFTER THE",title2:"LAST LOCAL",subtitle:"A Mumbai Monsoon Story · 6 Chapters · 5 Endings",cta:"READ IN WRITINGS → PKTHETHUG.IN"})}),ft({angle:Math.PI+1.72,width:12,height:6.4,y:24,draw:(S,z,T)=>Xt(S,z,T,{bgTop:"#b45309",bgBot:"#1c1917",stripe:"rgba(251, 191, 36, 0.22)",accent:"#ffd43b",kicker:"EPISODE 02 · DRAMA",title1:"NOTHING",title2:"BEFORE MAY",subtitle:"A Delhi Prep-Year Story · 7 Chapters · 7 Endings",cta:"READ IN WRITINGS → PKTHETHUG.IN"})}),ft({angle:.52,width:12,height:6.4,y:24,draw:(S,z,T)=>Xt(S,z,T,{bgTop:"#334155",bgBot:"#090d16",stripe:"rgba(248, 113, 113, 0.22)",accent:"#f87171",kicker:"EPISODE 03 · TRAGEDY",title1:"NO ONE SAW",title2:"US LEAVE",subtitle:"A Class XII Story · 7 Chapters · 7 Endings",cta:"READ IN WRITINGS → PKTHETHUG.IN"})}),ft({angle:-.52,width:12,height:6.4,y:24,draw:(S,z,T)=>Xt(S,z,T,{bgTop:"#ea580c",bgBot:"#431407",stripe:"rgba(253, 224, 71, 0.22)",accent:"#ffd43b",kicker:"GAME 02 · ARENA FPS",title1:"THAYE-THAYE",title2:"BHARAT SECTOR",subtitle:"Cel-Shaded 3D Deathmatch · 5 Lethal Weapons",cta:"PLAY IN THE ARCADE → PKTHETHUG.IN"})});const Pt=Bx();Pt.position.set(-.55,0,-Rn-2.5),i.add(Pt);const $t=zx();return $t.position.set(-1.38,0,-Rn+.9),$t.rotation.y=.14,i.add($t),{flags:kt,clouds:l,setBowlerSide(S="right"){const z=S==="left";Pt.position.x=z?.55:-.55,$t.position.x=z?1.38:-1.38,$t.rotation.y=z?-.14:.14},update(S){for(let z=0;z<kt.length;z++){const T=kt[z];T.rotation.y=T.userData.baseRotY+Math.sin(S*4.2+T.userData.phase)*.18,T.rotation.z=Math.sin(S*5+T.userData.phase)*.08}l.rotation.y=S*.008,Pt.userData.body&&(Pt.userData.body.position.y=Math.sin(S*2.1)*.012,Pt.userData.body.rotation.z=Math.sin(S*.9)*.018),$t.userData.body&&($t.userData.body.position.y=Math.sin(S*2.6+1.1)*.016,$t.userData.body.rotation.x=Math.sin(S*1.4)*.022)}}}class Hx{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.width=1024,this.canvas.height=512,this.ctx=this.canvas.getContext("2d"),this.tex=new dl(this.canvas),this.tex.colorSpace=en;const e=it.field.boundaryRadius+4.2,n=Math.PI+.44,s=e+27,r=25;this.group=new he,this.group.position.set(Math.sin(n)*s,r,it.field.centerZ+Math.cos(n)*s),this.group.lookAt(0,r,it.field.centerZ);const o=new ge({map:this.tex,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=new qe(22,11);this.mesh=new j(a,o),this.mesh.position.set(0,0,.08),this.group.add(this.mesh);const l=new j(new ne(23.4,12.2,1),Ct({color:1976635}));l.position.set(0,0,-.5),yt(l,.12,1315859),this.group.add(l);const c=Ct({color:3359061}),u=Ct({color:16096779});for(const g of[-7.5,0,7.5]){const x=new j(new ne(3.2,1.5,.95),c);x.position.set(g,6.85,-.5),yt(x,.08,1315859),this.group.add(x);const m=new j(new ne(2.5,.3,1.02),u);m.position.set(g,6.85,-.5),this.group.add(m)}const f=Ct({color:4674921}),h=new ae(.42,.52,11,8),d=new ne(.55,.55,8.5);for(const g of[-8.2,8.2]){const x=new j(h,f);x.position.set(g,-4.5,-1.55),yt(x,.08,1315859),this.group.add(x);for(const m of[3.2,-3.2]){const p=new j(d,f);p.position.set(g,m,-5.2),yt(p,.06,1315859),this.group.add(p)}}t.add(this.group),this.update(0,0,"0.0","MATCH IN PROGRESS")}update(t,e,n,s="",r=null){const o=this.ctx,a=1024,l=512;o.fillStyle="#0f172a",o.fillRect(0,0,a,l);const c=s.includes("SIX")||s.includes("6"),u=s.includes("FOUR")||s.includes("4"),f=s.includes("WICKET"),h=s.includes("VICTORY");if(c||u||f||h){o.save(),o.translate(a/2,l*.44);const g=c||h?"rgba(251, 191, 36, 0.16)":u?"rgba(16, 185, 129, 0.16)":"rgba(239, 68, 68, 0.18)";o.fillStyle=g;const x=16;for(let m=0;m<x;m+=2){const p=m/x*Math.PI*2,E=(m+1)/x*Math.PI*2;o.beginPath(),o.moveTo(0,0),o.lineTo(Math.cos(p)*650,Math.sin(p)*650),o.lineTo(Math.cos(E)*650,Math.sin(E)*650),o.closePath(),o.fill()}o.restore()}o.fillStyle="rgba(56, 189, 248, 0.08)";for(let g=24;g<l;g+=28)for(let x=24;x<a;x+=28)o.beginPath(),o.arc(x,g,4,0,Math.PI*2),o.fill();if(o.strokeStyle=c||h?"#fbbf24":u?"#10b981":f?"#ef4444":"#38bdf8",o.lineWidth=12,o.strokeRect(6,6,a-12,l-12),o.fillStyle="#1e3a8a",o.fillRect(16,16,a-32,84),o.strokeStyle="#fbbf24",o.lineWidth=4,o.strokeRect(16,16,a-32,84),o.fillStyle="#ffffff",o.font="900 42px system-ui, sans-serif",o.textAlign="center",o.fillText("⚡ PKTHETHUG.IN STADIUM ⚡",a/2,72),o.fillStyle="#ffffff",o.font="900 138px monospace",o.fillText(`${t}/${e}`,a/2,230),o.fillStyle="#fbbf24",o.font="900 40px system-ui, sans-serif",r&&r.target>0?(o.textAlign="left",o.fillText(`OVERS ${n}/${r.totalOvers}`,48,314),o.textAlign="right",o.fillStyle="#38bdf8",o.fillText(`TARGET ${r.target}`,a-48,314),o.textAlign="center"):o.fillText(`OVERS ${n}`,a/2,314),o.fillStyle=c||h?"#d97706":u?"#059669":f?"#dc2626":"#1e293b",o.fillRect(16,356,a-32,136),o.strokeStyle="#141413",o.lineWidth=8,o.strokeRect(16,356,a-32,136),o.fillStyle="#ffffff",!!(s&&s!=="MATCH IN PROGRESS")||!r||r.target<=0)o.font="900 44px system-ui, sans-serif",o.fillText(s||"✦ PKTHETHUG.IN · GAMES & EPISODES ✦",a/2,440);else{o.font="900 42px system-ui, sans-serif";const g=Number(r.reqRR||0).toFixed(1);o.fillText(`NEED ${r.runsNeeded} OFF ${r.ballsRemaining}B · RRR ${g}`,a/2,438)}this.tex.needsUpdate=!0}}class Qh{constructor(t,e){this.group=new he,this.z=e;const n=it.stumps,s=Te(128,512,(u,f,h)=>{u.fillStyle="#fbbf24",u.fillRect(0,0,f,h),u.strokeStyle="#d97706",u.lineWidth=2.5;for(let d=1;d<=5;d++){const g=d/6*f;u.beginPath(),u.moveTo(g,0),u.bezierCurveTo(g+4,h*.35,g-4,h*.7,g+2,h),u.stroke()}u.fillStyle="#1e293b",u.fillRect(0,h*.86,f,h*.14),u.fillStyle="#f8fafc",u.fillRect(0,h*.44,f,h*.08),u.fillStyle="#141413",u.fillRect(0,h*.44,f,4),u.fillRect(0,h*.52-4,f,4)});this.mat=Ct({map:s,color:16777215});const r=new ae(n.radius,n.radius*1.03,n.height,14);r.translate(0,n.height/2,0),this.holeMat=new ge({color:2760210,transparent:!0,opacity:.75,depthWrite:!1});const o=new Un(n.radius*1.65,14);o.rotateX(-Math.PI/2),this.stumps=[],this.outlines=[];for(let u=-1;u<=1;u++){const f=new j(o,this.holeMat);f.position.set(u*n.spacing,.007,e),this.group.add(f);const h=new j(r,this.mat);h.position.set(u*n.spacing,0,e),h.castShadow=!0,h.receiveShadow=!0;const d=yt(h,.0042,1315859);this.group.add(h),this.stumps.push(h),this.outlines.push(d)}const a=n.spacing*.49,l=[new dt(.004,-a),new dt(.0055,-a*.62),new dt(.0115,-a*.42),new dt(.013,0),new dt(.0115,a*.42),new dt(.0055,a*.62),new dt(.004,a)],c=new ro(l,12);c.rotateZ(Math.PI/2),this.bailMat=Ct({color:16096779,emissive:0}),this.bails=[];for(const u of[-.5,.5]){const f=new j(c,this.bailMat);f.position.set(u*n.spacing,n.height+.012,e),f.castShadow=!0;const h=yt(f,.0032,1315859);this.group.add(f),this.bails.push(f),this.outlines.push(h)}t.add(this.group),this.reset()}setOpacity(t){const e=Math.max(0,Math.min(1,t)),n=e<.999;this.mat.transparent!==n&&(this.mat.transparent=n,this.mat.needsUpdate=!0),this.mat.opacity=e,this.mat.depthWrite=!n,this.bailMat.transparent!==n&&(this.bailMat.transparent=n,this.bailMat.needsUpdate=!0),this.bailMat.opacity=e,this.bailMat.depthWrite=!n,this.holeMat.opacity=e*.75,this.outlines.forEach(s=>{s.material.uniforms.uOpacity.value=e,s.material.transparent=n,s.material.depthWrite=!n})}reset(){const t=it.stumps;this.anim=null,this.bailMat.color.setHex(16096779),this.bailMat.emissive.setHex(0),this.stumps.forEach((e,n)=>{e.position.set((n-1)*t.spacing,0,this.z),e.rotation.set(0,0,0)}),this.bails.forEach((e,n)=>{e.position.set((n-.5)*t.spacing,t.height+.012,this.z),e.rotation.set(0,0,0)})}shatter(t,e){this.setOpacity(1),this.bailMat.color.setHex(16722517),this.bailMat.emissive.setHex(16719426);const n=e.clone().multiplyScalar(.28);this.anim={t:0,stump:this.stumps[t+1],tiltX:Math.max(.65,Math.min(1.3,n.z*.35)),tiltZ:-n.x*.45,bails:this.bails.map(()=>new P((Math.random()-.5)*3.5+n.x,2.8+Math.random()*2.2,2.2+Math.random()*2.2+n.z)),spins:this.bails.map(()=>new P(Math.random()*22,Math.random()*22,Math.random()*22))}}update(t){const e=this.anim;if(!e||e.t>3)return;e.t+=t;const n=Math.min(1,e.t/.18);e.stump.rotation.x=e.tiltX*n,e.stump.rotation.z=e.tiltZ*n,this.bails.forEach((s,r)=>{const o=e.bails[r];s.position.y>.01?(o.y-=9.81*t,s.position.addScaledVector(o,t),s.rotation.x+=e.spins[r].x*t,s.rotation.y+=e.spins[r].y*t):(s.position.y=.01,o.set(0,0,0))})}}function Vx(){const i=it.bat,t=new he,e=Te(512,1024,(_,v,R)=>{const k=_.createLinearGradient(0,0,v,0);k.addColorStop(0,"#facc15"),k.addColorStop(.18,"#fef08a"),k.addColorStop(.5,"#fef9c3"),k.addColorStop(.82,"#fef08a"),k.addColorStop(1,"#facc15"),_.fillStyle=k,_.fillRect(0,0,v,R),_.strokeStyle="rgba(202, 138, 4, 0.55)",_.lineWidth=4;const H=8;for(let X=1;X<=H;X++){const Y=X/(H+1)*v;_.beginPath(),_.moveTo(Y,0),_.bezierCurveTo(Y+8,R*.35,Y-8,R*.7,Y+3,R),_.stroke()}_.fillStyle="#b45309",_.beginPath(),_.moveTo(v*.25,0),_.lineTo(v*.5,R*.14),_.lineTo(v*.75,0),_.closePath(),_.fill(),_.strokeStyle="#141413",_.lineWidth=4,_.stroke(),_.fillStyle="rgba(20, 20, 19, 0.14)",_.fillRect(0,0,14,R),_.fillRect(v-14,0,14,R)}),n=Ct({map:e,color:16777215}),s=Ct({color:16347926}),r=i.bladeWidth/2,o=new Gh,a=i.bladeFace,l=i.bladeBack;o.moveTo(-r,a),o.lineTo(r,a),o.lineTo(r,a-.015),o.quadraticCurveTo(r*.58,l,0,l-.008),o.quadraticCurveTo(-r*.58,l,-r,a-.015),o.lineTo(-r,a);const c=new gl(o,{depth:i.bladeLength,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:8});c.rotateX(Math.PI/2),c.translate(0,i.bladeLength,0);const u=c.attributes.position,f=c.attributes.uv;for(let _=0;_<u.count;_++){const v=u.getX(_),R=u.getY(_),k=Math.max(0,Math.min(1,(v+r)/i.bladeWidth)),H=Math.max(0,Math.min(1,R/i.bladeLength));f.setXY(_,k,H)}f.needsUpdate=!0;const h=new j(c,n);h.castShadow=!0,h.receiveShadow=!0,yt(h,.0055,1315859),t.add(h);const d=Te(256,256,(_,v,R)=>{_.clearRect(0,0,v,R),_.fillStyle="rgba(180, 83, 9, 0.14)",_.beginPath(),_.arc(v/2,R/2,v*.28,0,Math.PI*2),_.fill(),_.strokeStyle="#d97706",_.lineWidth=10,_.beginPath(),_.moveTo(v*.18,R*.56),_.lineTo(v*.5,R*.36),_.lineTo(v*.82,R*.56),_.stroke(),_.strokeStyle="#141413",_.lineWidth=4,_.stroke()}),g=new j(new qe(i.bladeWidth*.84,.1),new ge({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));g.position.set(0,i.sweetSpotFromToe,a+.0055),t.add(g);const x=Te(256,128,(_,v,R)=>{_.fillStyle="#1e3a8a",_.fillRect(8,12,v-16,R-24),_.strokeStyle="#141413",_.lineWidth=6,_.strokeRect(8,12,v-16,R-24),_.fillStyle="#fbbf24",_.font="900 30px system-ui, sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText("⚡ PKTHETHUG ⚡",v/2,R/2,v-28)}),m=new j(new qe(i.bladeWidth*.68,.044),new ge({map:x,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.position.set(0,i.bladeLength-.06,a+.0055),t.add(m);const p=Te(256,512,(_,v,R)=>{_.fillStyle="#1e3a8a",_.fillRect(0,0,v,R),_.fillStyle="#f97316",_.beginPath(),_.moveTo(0,R*.18),_.lineTo(v,R*.05),_.lineTo(v,R*.25),_.lineTo(0,R*.38),_.closePath(),_.fill(),_.strokeStyle="#f97316",_.lineWidth=10,_.strokeRect(8,8,v-16,R-16),_.fillStyle="#fbbf24",_.font="900 36px system-ui, sans-serif",_.textAlign="center",_.fillText("PKTHETHUG",v/2,R*.32,v-28),_.fillStyle="#ffffff",_.font="900 26px system-ui, sans-serif",_.fillText("PRO EDITION",v/2,R*.48,v-28),_.fillStyle="#38bdf8",_.font="900 22px system-ui, sans-serif",_.fillText("PKTHETHUG.IN",v/2,R*.68,v-28)}),E=new j(new qe(i.bladeWidth*.72,.24),new ge({map:p,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));E.position.set(0,i.bladeLength*.7,l-.0125),E.rotation.y=Math.PI,t.add(E);const y=(a+l)/2,M=new j(new ae(i.handleRadius*1.38,i.handleRadius*1.52,.026,16),s);M.position.set(0,i.bladeLength+.01,y),yt(M,.0035,1315859),t.add(M);const I=i.totalLength-i.bladeLength,C=Te(128,512,(_,v,R)=>{_.fillStyle="#f8fafc",_.fillRect(0,0,v,R);for(let k=0;k<R;k+=18)_.fillStyle="#1d4ed8",_.fillRect(0,k,v,7),_.fillStyle="#f97316",_.fillRect(0,k+7,v,4),_.fillStyle="#141413",_.fillRect(0,k+11,v,2)});C.wrapS=C.wrapT=li,C.repeat.set(1,3);const w=new j(new ae(i.handleRadius,i.handleRadius*1.08,I,16),Ct({map:C}));w.position.set(0,i.bladeLength+I/2,y),w.castShadow=!0,yt(w,.0035,1315859),t.add(w);const D=new j(new we(i.handleRadius*1.05,12,8),Ct({color:16347926}));return D.position.set(0,i.totalLength,y),yt(D,.003,1315859),t.add(D),t}class Gx{constructor(t){this.group=new he;const e=Te(128,128,(r,o,a)=>{const l=o/2,c=a/2;r.clearRect(0,0,o,a),r.strokeStyle="#141413",r.lineWidth=14,r.beginPath(),r.arc(l,c,46,0,Math.PI*2),r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=8;for(let u=0;u<4;u++){const f=u*(Math.PI/2)+.18,h=(u+1)*(Math.PI/2)-.18;r.beginPath(),r.arc(l,c,46,f,h),r.stroke()}});this.ringMat=new ge({map:e,color:1096065,side:ye,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),this.dotMat=new ge({color:16777215,side:ye,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),this.pulseMat=new ge({color:16777215,side:ye,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1});const n=new j(new qe(.52,.52),this.ringMat);n.rotation.x=-Math.PI/2,n.renderOrder=10;const s=new j(new Un(.065,24),this.dotMat);s.rotation.x=-Math.PI/2,s.renderOrder=10,this.pulseRing=new j(new ao(.28,.33,32),this.pulseMat),this.pulseRing.rotation.x=-Math.PI/2,this.pulseRing.renderOrder=10,this.group.add(n,s,this.pulseRing),this.group.renderOrder=10,this.group.position.y=.024,this.active=!1,this.fading=!1,this.alpha=0,this.timer=0,t.add(this.group)}show(t,e){const n=this.active&&!this.fading;this.group.position.set(t,.024,it.stumps.z-e);const s=e<1.9?58879:e<4.5?1096065:e<7.8?16096779:15680580;this.ringMat.color.setHex(s),this.pulseMat.color.setHex(s),this.active=!0,this.fading=!1,this.alpha=.95,n||(this.timer=0)}fadeOut(){this.fading=!0}hide(){this.active=!1,this.alpha=0,this.ringMat.opacity=0,this.dotMat.opacity=0,this.pulseMat.opacity=0}update(t,e){if(!this.active)return;this.timer+=t,this.fading&&(this.alpha=Math.max(0,this.alpha-t*2.8),this.alpha<=.01&&this.hide());const n=1+.1*Math.sin(e*14);this.group.scale.setScalar(n),this.group.rotation.y=e*.9,this.ringMat.opacity=this.alpha,this.dotMat.opacity=this.alpha*.85;const s=1+Math.max(0,1-this.timer*2.2%1)*1.3;this.pulseRing.scale.setScalar(s),this.pulseMat.opacity=this.alpha*.6}}function Wx(){const i=Te(1024,512,(o,a,l)=>{const c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#ffffff"),c.addColorStop(.5,"#f8fafc"),c.addColorStop(1,"#e2e8f0"),o.fillStyle=c,o.fillRect(0,0,a,l);const u=l/2;o.strokeStyle="rgba(15, 81, 50, 0.35)",o.lineWidth=3,o.beginPath(),o.moveTo(a*.25,0),o.lineTo(a*.25,l),o.stroke(),o.beginPath(),o.moveTo(a*.75,0),o.lineTo(a*.75,l),o.stroke(),o.fillStyle="#065f46",o.fillRect(0,u-14,a,28),o.strokeStyle="#141413",o.lineWidth=3,o.beginPath(),o.moveTo(0,u-14),o.lineTo(a,u-14),o.stroke(),o.beginPath(),o.moveTo(0,u+14),o.lineTo(a,u+14),o.stroke(),o.strokeStyle="#141413",o.lineWidth=5,o.beginPath(),o.moveTo(0,u),o.lineTo(a,u),o.stroke();const f=48;for(let h=0;h<f;h++){const d=h/f*a;o.strokeStyle="#ffffff",o.lineWidth=4,o.beginPath(),o.moveTo(d,u-10),o.lineTo(d+8,u-3),o.stroke(),o.beginPath(),o.moveTo(d,u+10),o.lineTo(d+8,u+3),o.stroke(),o.strokeStyle="#fde047",o.lineWidth=2,o.beginPath(),o.moveTo(d+5,u-10),o.lineTo(d+12,u-3),o.stroke(),o.beginPath(),o.moveTo(d+5,u+10),o.lineTo(d+12,u+3),o.stroke()}o.fillStyle="#f59e0b",o.beginPath(),o.arc(a*.25,l*.26,22,0,Math.PI*2),o.fill(),o.strokeStyle="#141413",o.lineWidth=4,o.stroke()}),t=new j(new we(it.ball.radius,28,20),Ct({map:i,color:16777215,emissive:3684408}));t.castShadow=!0,yt(t,.0028,1315859);const e=new he,n=new j(new Un(it.ball.radius*1.55,18),new ge({color:1315859,transparent:!0,opacity:.55,depthWrite:!1}));n.rotation.x=-Math.PI/2;const s=Te(128,128,(o,a,l)=>{const c=a/2,u=l/2;o.clearRect(0,0,a,l),o.strokeStyle="#ffffff",o.lineWidth=10;for(let f=0;f<4;f++)o.beginPath(),o.arc(c,u,48,f*Math.PI/2+.25,(f+1)*Math.PI/2-.25),o.stroke()}),r=new j(new qe(.56,.56),new ge({map:s,color:16096779,side:ye,transparent:!0,opacity:0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.005,e.add(n,r),e.userData.disc=n,e.userData.ring=r,{mesh:t,shadow:e}}class Xx{constructor(t,e=90){this.n=e,this.count=0,this.points=Array.from({length:e},()=>new P),this.positions=new Float32Array(e*3),this.geo=new be,this.geo.setAttribute("position",new Ae(this.positions,3)),this.mat=new fl({color:16096779,transparent:!0,opacity:.9,depthWrite:!1}),this.line=new Bh(this.geo,this.mat),this.line.frustumCulled=!1,this.line.renderOrder=8,t.add(this.line),this.ribbonMat=new gn({side:ye,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new jt(16096779)},uOpacity:{value:.85}},vertexShader:`
        attribute float aFade;
        varying float vFade;
        void main() {
          vFade = aFade;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vFade;
        void main() {
          vec3 headTint = mix(uColor, vec3(1.0), smoothstep(0.65, 1.0, vFade) * 0.55);
          gl_FragColor = vec4(headTint, vFade * uOpacity);
        }
      `});const n=[];for(let r=0;r<e-1;r++){const o=2*r,a=2*r+1,l=2*(r+1),c=2*(r+1)+1;n.push(o,a,l,a,c,l)}const s=()=>{const r=new Float32Array(e*2*3),o=new Float32Array(e*2),a=new be;a.setAttribute("position",new Ae(r,3)),a.setAttribute("aFade",new Ae(o,1)),a.setIndex(n);const l=new j(a,this.ribbonMat);return l.frustumCulled=!1,l.renderOrder=8,t.add(l),{mesh:l,geo:a,posArr:r,fadeArr:o}};this.ribbonA=s(),this.ribbonB=s(),this._tangent=new P,this._up=new P(0,1,0),this._altUp=new P(1,0,0),this._u=new P,this._v=new P,this.clear()}clear(){this.count=0,this.geo.setDrawRange(0,0),this.ribbonA.geo.setDrawRange(0,0),this.ribbonB.geo.setDrawRange(0,0),this.setColor(16096779,.9)}setColor(t,e=.9){this.mat.color.setHex(t),this.mat.opacity=e,this.ribbonMat.uniforms.uColor.value.setHex(t),this.ribbonMat.uniforms.uOpacity.value=e*.72}push(t){if(this.count>0&&t.distanceToSquared(this.points[0])<1e-5)return;this.count<this.n&&this.count++;for(let c=this.count-1;c>0;c--)this.points[c].copy(this.points[c-1]);if(this.points[0].copy(t),this.positions.copyWithin(3,0,(this.n-1)*3),this.positions[0]=t.x,this.positions[1]=t.y,this.positions[2]=t.z,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,this.count),this.count<2){this.ribbonA.geo.setDrawRange(0,0),this.ribbonB.geo.setDrawRange(0,0);return}const e=this.ribbonA.posArr,n=this.ribbonB.posArr,s=this.ribbonA.fadeArr,r=this.ribbonB.fadeArr,o=Math.max(1,this.count-1),a=it.ball.radius*.95;for(let c=0;c<this.count;c++){const u=this.points[c],f=this.points[Math.max(0,c-1)],h=this.points[Math.min(this.count-1,c+1)];this._tangent.subVectors(f,h),this._tangent.lengthSq()<1e-8?this._tangent.set(0,0,-1):this._tangent.normalize();const d=Math.abs(this._tangent.y)>.92?this._altUp:this._up;this._u.crossVectors(this._tangent,d).normalize(),this._v.crossVectors(this._tangent,this._u).normalize();const g=1-c/o,x=a*Math.pow(g,1.35),m=c*6;e[m]=u.x+this._u.x*x,e[m+1]=u.y+this._u.y*x,e[m+2]=u.z+this._u.z*x,e[m+3]=u.x-this._u.x*x,e[m+4]=u.y-this._u.y*x,e[m+5]=u.z-this._u.z*x,n[m]=u.x+this._v.x*x,n[m+1]=u.y+this._v.y*x,n[m+2]=u.z+this._v.z*x,n[m+3]=u.x-this._v.x*x,n[m+4]=u.y-this._v.y*x,n[m+5]=u.z-this._v.z*x;const p=c*2;s[p]=s[p+1]=g,r[p]=r[p+1]=g}const l=(this.count-1)*6;this.ribbonA.geo.attributes.position.needsUpdate=!0,this.ribbonA.geo.attributes.aFade.needsUpdate=!0,this.ribbonA.geo.setDrawRange(0,l),this.ribbonB.geo.attributes.position.needsUpdate=!0,this.ribbonB.geo.attributes.aFade.needsUpdate=!0,this.ribbonB.geo.setDrawRange(0,l)}}const co=[{name:"Canary Gold",shirtCss:"#facc15",shirtHex:16436245,trimHex:988970,trimCss:"#0f172a",accentCss:"#059669",accentHex:366185,pantsHex:1976635,numFill:"#0f172a",numStroke:"#ffffff"},{name:"Crimson Flame",shirtCss:"#e11d48",shirtHex:14753096,trimHex:988970,trimCss:"#0f172a",accentCss:"#fbbf24",accentHex:16498468,pantsHex:1579035,numFill:"#ffffff",numStroke:"#0f172a"},{name:"Royal Violet",shirtCss:"#9333ea",shirtHex:9647082,trimHex:988970,trimCss:"#0f172a",accentCss:"#f472b6",accentHex:16020150,pantsHex:1973067,numFill:"#fef08a",numStroke:"#0f172a"},{name:"Electric Cyan",shirtCss:"#06b6d4",shirtHex:440020,trimHex:988970,trimCss:"#0f172a",accentCss:"#fde047",accentHex:16638023,pantsHex:988970,numFill:"#0f172a",numStroke:"#ffffff"},{name:"Blaze Coral",shirtCss:"#ea580c",shirtHex:15357964,trimHex:1579035,trimCss:"#18181b",accentCss:"#fef08a",accentHex:16707722,pantsHex:1841431,numFill:"#ffffff",numStroke:"#18181b"}];function qx(i=-1,t=Math.random){const e=co.length;if(i<0||i>=e)return Math.floor(t()*e);const n=1+Math.floor(t()*(e-1));return(i+n)%e}function Jc(i){return Te(512,512,(t,e,n)=>{t.fillStyle=i.shirtCss,t.fillRect(0,0,e,n),t.fillStyle=i.trimCss,t.fillRect(0,0,e*.04,n),t.fillRect(e*.96,0,e*.04,n),t.fillRect(e*.46,0,e*.08,n);const s=e*.75;t.fillStyle=i.trimCss,t.beginPath(),t.moveTo(s-68,n*.25),t.lineTo(s,n*.44),t.lineTo(s+68,n*.25),t.lineTo(s+68,n*.35),t.lineTo(s,n*.54),t.lineTo(s-68,n*.35),t.closePath(),t.fill(),t.fillStyle=i.accentCss,t.beginPath(),t.moveTo(s-54,n*.19),t.lineTo(s,n*.35),t.lineTo(s+54,n*.19),t.lineTo(s+54,n*.25),t.lineTo(s,n*.41),t.lineTo(s-54,n*.25),t.closePath(),t.fill(),t.fillStyle=i.trimCss,t.fillRect(0,0,e,n*.1),t.font="900 96px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=6,t.strokeStyle=i.numStroke,t.strokeText("99",e*.25,n*.44),t.fillStyle=i.numFill,t.fillText("99",e*.25,n*.44)})}class Yx{constructor(t){const e=to,n=co[0],s=Jc(n),r=Ct({map:s,color:16777215}),o=Ct({color:n.shirtHex}),a=Ct({color:n.pantsHex}),l=Ct({color:n.trimHex}),c=Ct({color:14254651}),u=Ct({color:16317180}),f=Ct({color:n.shirtHex}),h=Ct({color:988970}),d=Ct({color:440020,emissive:537412}),g=Ct({color:n.shirtHex}),x=Ct({color:n.trimHex}),m=Ct({color:n.trimHex});this._kitMats={shirt:r,sleeveMat:o,pants:a,beltMat:l,shoeStripeMat:f,capMat:g,capPeakMat:x,wristbandMat:m},this.root=new he,this.groundShadow=new j(new Un(.36,18),new ge({color:1315859,transparent:!0,opacity:.44,depthWrite:!1})),this.groundShadow.rotation.x=-Math.PI/2,this.groundShadow.position.y=.012,this.root.add(this.groundShadow),this.hips=new he,this.hips.position.y=e.hipHeight,this.root.add(this.hips);const p=new j(new ae(.165,.155,.14,12),a);p.scale.set(1.12,1,.8),p.castShadow=!0,yt(p,.012,1315859),this.hips.add(p);const E=new j(new ae(.17,.17,.04,12),l);E.position.y=.055,E.scale.set(1.13,1,.81),this.hips.add(E),this.torso=new he,this.hips.add(this.torso);const y=new Be(.18,e.torsoLength-.18,6,16);y.rotateY(Math.PI/2);const M=new j(y,r);M.position.y=e.torsoLength/2,M.scale.set(1.16,1,.8),M.castShadow=!0,yt(M,.014,1315859),this.torso.add(M);const I=new j(new ae(.055,.065,.1,10),c);I.position.y=e.torsoLength+.06,yt(I,.008,1315859),this.torso.add(I);const C=new j(new we(.12,16,12),c);C.position.y=e.torsoLength+.19,C.castShadow=!0,yt(C,.012,1315859),this.torso.add(C);const w=new j(new ne(.2,.055,.05),l);w.position.set(0,C.position.y+.015,.102),yt(w,.004,1315859),this.torso.add(w);const D=new j(new ne(.18,.04,.054),d);D.position.set(0,C.position.y+.015,.105),this.torso.add(D);const _=new j(new we(.126,14,10,0,Math.PI*2,0,Math.PI*.54),g);_.position.y=C.position.y+.02,yt(_,.008,1315859),this.torso.add(_);const v=new j(new ae(.135,.14,.014,12,1,!1,-Math.PI*.36,Math.PI*.72),x);v.position.set(0,C.position.y+.035,.085),v.rotation.x=.16,yt(v,.005,1315859),this.torso.add(v);const R=X=>{const Y=new he;Y.position.set(X,e.torsoLength,0);const Z=new j(new Be(.058,.18,4,10),o);Z.position.y=-.11,Z.castShadow=!0,yt(Z,.011,1315859),Y.add(Z);const Q=new j(new Be(.042,e.armLength-.3,4,10),c);Q.position.y=-.7*.6,Q.castShadow=!0,yt(Q,.01,1315859),Y.add(Q);const q=new j(new ae(.045,.045,.055,10),m);q.position.y=-.7+.085,yt(q,.005,1315859),Y.add(q);const at=new j(new we(.048,10,8),c);return at.position.y=-.7,at.castShadow=!0,yt(at,.008,1315859),Y.add(at),this.torso.add(Y),Y};this.armR=R(-.2),this.armL=R(e.shoulderHalf);const k=(X,Y,Z)=>{const Q=new he,q=new j(new Be(Y,X-2*Y,4,10),Z);return q.position.y=-X/2,q.castShadow=!0,yt(q,.012,1315859),Q.add(q),Q},H=X=>{const Y=k(e.legLength/2,.076,a);Y.position.set(X*.105,0,0);const Z=k(e.legLength/2,.064,a);Z.position.y=-.96/2,Y.add(Z);const Q=new j(new we(.068,10,8),a);Q.position.y=0,yt(Q,.008,1315859),Z.add(Q);const q=new j(new ne(.115,.075,.25),u);q.position.set(0,-.96/2+.025,.06),q.castShadow=!0,yt(q,.01,1315859),Z.add(q);const at=new j(new ne(.12,.028,.18),f);at.position.set(0,-.96/2+.03,.05),Z.add(at);const pt=new j(new ne(.12,.022,.26),h);return pt.position.set(0,-.96/2-.015,.06),Z.add(pt),this.hips.add(Y),{thigh:Y,shin:Z}};this.legL=H(1),this.legR=H(-1),t.add(this.root)}applyKit(t){if(!t||!this._kitMats)return;const e=this._kitMats,n=e.shirt.map;e.shirt.map=Jc(t),e.shirt.needsUpdate=!0,n&&n.dispose(),e.sleeveMat.color.setHex(t.shirtHex),e.pants.color.setHex(t.pantsHex),e.beltMat.color.setHex(t.trimHex),e.shoeStripeMat.color.setHex(t.shirtHex),e.capMat.color.setHex(t.shirtHex),e.capPeakMat.color.setHex(t.trimHex),e.wristbandMat.color.setHex(t.trimHex)}apply(t){this.root.position.set(t.x,t.y,t.z),this.groundShadow.position.y=.012-t.y,this.torso.rotation.x=t.lean,this.armR.rotation.x=t.armR,this.armL.rotation.x=t.armL,this.legL.thigh.rotation.x=t.legL,this.legR.thigh.rotation.x=t.legR,this.legL.shin.rotation.x=t.kneeL,this.legR.shin.rotation.x=t.kneeR}}class Zx{constructor(t,e=240){this.max=e;const n=Te(64,64,(a,l,c)=>{const u=l/2,f=c/2;a.beginPath(),a.moveTo(u,3),a.quadraticCurveTo(u,f,l-3,f),a.quadraticCurveTo(u,f,u,c-3),a.quadraticCurveTo(u,f,3,f),a.quadraticCurveTo(u,f,u,3),a.closePath(),a.fillStyle="#ffffff",a.fill(),a.strokeStyle="#141413",a.lineWidth=3,a.stroke()}),s=new qe(.068,.068),r=new ge({map:n,side:ye,transparent:!0,depthWrite:!1});this.mesh=new Ga(s,r,e),this.mesh.instanceMatrix.setUsage(ju),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,t.add(this.mesh),this.particles=[];for(let a=0;a<e;a++)this.particles.push({active:!1,pos:new P,vel:new P,rot:new P,rotV:new P,color:new jt,scale:1,life:0,maxLife:1,gravity:9.8});this.shockwaves=[];const o=new ao(.08,.12,28);for(let a=0;a<6;a++){const l=new ge({color:16707722,side:ye,transparent:!0,opacity:0,depthWrite:!1}),c=new j(o,l);c.visible=!1,c.renderOrder=7,t.add(c),this.shockwaves.push({mesh:c,mat:l,active:!1,life:0,maxLife:.28,maxScale:4.5})}this._m=new le,this._q=new Ze,this._e=new bn,this._s=new P,this._zAxis=new P(0,0,1),this._nVec=new P,this._zero=new le().makeScale(0,0,0);for(let a=0;a<e;a++)this.mesh.setMatrixAt(a,this._zero);this.mesh.instanceMatrix.needsUpdate=!0}spawnShockwave(t,e,n,s=4.5,r=.28){let o=this.shockwaves.find(a=>!a.active)||this.shockwaves[0];o.active=!0,o.life=0,o.maxLife=r,o.maxScale=s,o.mat.color.setHex(n),o.mat.opacity=.92,o.mesh.position.copy(t),this._nVec.copy(e).normalize(),o.mesh.quaternion.setFromUnitVectors(this._zAxis,this._nVec),o.mesh.scale.setScalar(.5),o.mesh.visible=!0}spawn(t,e,n,s,r,o,a,l,c,u=9.8){let f=null;for(let h=0;h<this.max;h++)if(!this.particles[h].active){f=this.particles[h];break}f||(f=this.particles[Math.floor(Math.random()*this.max)]),f.active=!0,f.pos.set(t,e,n),f.vel.set(s,r,o),f.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),f.rotV.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),f.color.setHex(a),f.scale=l,f.life=0,f.maxLife=c,f.gravity=u}pitchDust(t){for(let e=0;e<12;e++){const n=Math.random()*Math.PI*2,s=.5+Math.random()*1.4,r=.6+Math.random()*1.5,o=Math.random()>.4?13935475:13281652;this.spawn(t.x+(Math.random()-.5)*.08,.02,t.z+(Math.random()-.5)*.08,Math.cos(n)*s,r,Math.sin(n)*s,o,.045+Math.random()*.03,.35+Math.random()*.25,3.5)}}pitchBounceRipple(t,e=16707722){this._nVec.set(0,1,0),this._m,this.spawnShockwave(new P(t.x,.026,t.z),this._nVec,e,2.2,.26)}stumpsBurst(t){const e=new P(0,0,1),n=new P(0,1,0);this.spawnShockwave(t,e,16722517,5.2,.3),this.spawnShockwave(new P(t.x,.04,t.z),n,16707722,4,.32);const s=[16722517,16707722,16096779,16777215];for(let r=0;r<32;r++){const o=Math.random()*Math.PI*2,a=2+Math.random()*5.2,l=1.6+Math.random()*4.5,c=s[Math.floor(Math.random()*s.length)];this.spawn(t.x+(Math.random()-.5)*.14,Math.max(.15,t.y),t.z,Math.cos(o)*a,l,Math.sin(o)*a+1.2,c,.052+Math.random()*.036,.38+Math.random()*.28,6.5)}}catchBurst(t){const e=new P(0,0,1),n=new P(0,1,0);this.spawnShockwave(t,e,16722517,4.8,.3),this.spawnShockwave(new P(t.x,.04,t.z),n,16707722,3.6,.32);const s=[16722517,16707722,16096779,16777215];for(let r=0;r<28;r++){const o=Math.random()*Math.PI*2,a=1.8+Math.random()*4.8,l=1.4+Math.random()*4,c=s[Math.floor(Math.random()*s.length)];this.spawn(t.x+(Math.random()-.5)*.16,Math.max(.2,t.y),t.z+(Math.random()-.5)*.16,Math.cos(o)*a,l,Math.sin(o)*a,c,.055+Math.random()*.036,.38+Math.random()*.26,6.2)}}ballFlightEmber(t,e){const n=[16707722,16096779,3718648,16777215],s=n[Math.floor(Math.random()*n.length)];this.spawn(t.x+(Math.random()-.5)*.05,t.y+(Math.random()-.5)*.05,t.z+(Math.random()-.5)*.05,-e.x*.06+(Math.random()-.5)*.9,-e.y*.06+.4+Math.random()*.8,-e.z*.06+(Math.random()-.5)*.9,s,.048+Math.random()*.025,.28+Math.random()*.16,2.2)}boundaryPyro(t=!1){const e=it.field,n=e.boundaryRadius+2.5,s=[Math.PI*.78,Math.PI*.92,Math.PI*1.08,Math.PI*1.22],r=t?[16707722,16096779,16777215,3718648,14362487]:[1096065,3462041,16707722,16777215,3718648],o=t?18:12;for(const a of s){const l=Math.sin(a)*n,c=e.centerZ+Math.cos(a)*n;for(let u=0;u<o;u++){const f=2+Math.random()*4.5,h=Math.random()*Math.PI*2,d=t?11+Math.random()*9:8+Math.random()*6,g=r[Math.floor(Math.random()*r.length)];this.spawn(l+(Math.random()-.5)*1,.6,c+(Math.random()-.5)*1,Math.cos(h)*f,d,Math.sin(h)*f,g,.18+Math.random()*.12,1.4+Math.random()*.8,6.2)}}}impactSparks(t,e){this.spawnShockwave(t,e,3718648,3.2,.22);for(let n=0;n<18;n++){const s=2.5+Math.random()*4.8,r=e.clone().add(new P((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2)).normalize(),o=Math.random()>.3?16096779:14427686;this.spawn(t.x,t.y,t.z,r.x*s,r.y*s,r.z*s,o,.038+Math.random()*.03,.26+Math.random()*.18,5.5)}}sweetSpotBurst(t,e){this.spawnShockwave(t,e,16707722,5.4,.28);for(let n=0;n<36;n++){const s=3.5+Math.random()*7.5,r=e.clone().add(new P((Math.random()-.5)*1.8,(Math.random()-.5)*1.8,(Math.random()-.5)*1.8)).normalize(),o=[16096779,3718648,14427686,16777215,366185],a=o[Math.floor(Math.random()*o.length)];this.spawn(t.x,t.y,t.z,r.x*s,r.y*s,r.z*s,a,.058+Math.random()*.045,.42+Math.random()*.25,4.5)}}boundaryFirework(t){const e=[16096779,366185,165063,14427686,16777215,14362487];for(let n=0;n<56;n++){const s=Math.random()*Math.PI*2,r=.4+Math.random()*1.5,o=4.5+Math.random()*9,a=e[Math.floor(Math.random()*e.length)];this.spawn(t.x,Math.max(.5,t.y),t.z,Math.cos(s)*o,r*o,Math.sin(s)*o,a,.08+Math.random()*.05,1.8+Math.random()*.9,3.8)}}confetti(t){const e=[16096779,366185,165063,14427686,16777215,14362487];for(let n=0;n<62;n++){const s=Math.random()*Math.PI*2,r=2+Math.random()*8,o=4.8+Math.random()*6.8,a=e[Math.floor(Math.random()*e.length)];this.spawn(t.x+(Math.random()-.5)*1.8,t.y+.5,t.z+(Math.random()-.5)*1.8,Math.cos(s)*r,o,Math.sin(s)*r,a,.068+Math.random()*.045,2.5+Math.random()*1.2,2.8)}}update(t){for(let e=0;e<this.max;e++){const n=this.particles[e];if(!n.active){this.mesh.setMatrixAt(e,this._zero);continue}if(n.life+=t,n.life>=n.maxLife){n.active=!1,this.mesh.setMatrixAt(e,this._zero);continue}n.vel.y-=n.gravity*t,n.pos.addScaledVector(n.vel,t),n.pos.y<.01&&(n.pos.y=.01,n.vel.multiplyScalar(.4)),n.rot.addScaledVector(n.rotV,t);const s=1-n.life/n.maxLife,r=n.scale*Math.max(.01,s);this._e.set(n.rot.x,n.rot.y,n.rot.z),this._q.setFromEuler(this._e),this._s.set(r,r,r),this._m.compose(n.pos,this._q,this._s),this.mesh.setMatrixAt(e,this._m),this.mesh.setColorAt(e,n.color)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0);for(let e=0;e<this.shockwaves.length;e++){const n=this.shockwaves[e];if(!n.active)continue;if(n.life+=t,n.life>=n.maxLife){n.active=!1,n.mesh.visible=!1;continue}const s=n.life/n.maxLife,r=1-(1-s)*(1-s);n.mesh.scale.setScalar(.5+(n.maxScale-.5)*r),n.mat.opacity=.92*(1-s)}}}class $x{constructor(t,e=12){this.n=e,this.count=0,this.hasPrev=!1,this.alpha=0,this.flashTime=0,this._baseColor=new jt(3718648),this._flashColor=new jt(16707722),this.toePts=Array.from({length:e},()=>new P),this.topPts=Array.from({length:e},()=>new P),this.posArr=new Float32Array(e*2*3),this.fadeArr=new Float32Array(e*2),this.edgeArr=new Float32Array(e*2);for(let s=0;s<e;s++)this.edgeArr[s*2]=0,this.edgeArr[s*2+1]=1;const n=[];for(let s=0;s<e-1;s++){const r=2*s,o=2*s+1,a=2*(s+1),l=2*(s+1)+1;n.push(r,o,a,o,l,a)}this.geo=new be,this.geo.setAttribute("position",new Ae(this.posArr,3)),this.geo.setAttribute("aFade",new Ae(this.fadeArr,1)),this.geo.setAttribute("aEdge",new Ae(this.edgeArr,1)),this.geo.setIndex(n),this.mat=new gn({side:ye,transparent:!0,depthWrite:!1,blending:na,uniforms:{uColor:{value:new jt(3718648)},uOpacity:{value:0}},vertexShader:`
        attribute float aFade;
        attribute float aEdge;
        varying float vFade;
        varying float vEdge;
        void main() {
          vFade = aFade;
          vEdge = aEdge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vFade;
        varying float vEdge;
        void main() {
          float bladeRim = smoothstep(0.0, 0.55, vEdge);
          float core = smoothstep(0.62, 1.0, vEdge) * 0.6;
          vec3 col = mix(uColor, vec3(1.0), core * vFade);
          float a = vFade * vFade * bladeRim * uOpacity;
          gl_FragColor = vec4(col, a);
        }
      `}),this.mesh=new j(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1,t.add(this.mesh),this._toe=new P,this._top=new P,this._prevToe=new P}clear(){this.count=0,this.hasPrev=!1,this.alpha=0,this.flashTime=0,this.mat.uniforms.uOpacity.value=0,this.mat.uniforms.uColor.value.copy(this._baseColor),this.mesh.visible=!1,this.geo.setDrawRange(0,0)}flash(t=16707722){this._flashColor.setHex(t),this.flashTime=.24,this.alpha=Math.max(this.alpha,.72)}update(t,e,n){if(this.flashTime>0&&e>0){this.flashTime=Math.max(0,this.flashTime-e);const c=this.flashTime/.24;this.mat.uniforms.uColor.value.lerpColors(this._baseColor,this._flashColor,c)}else this.mat.uniforms.uColor.value.copy(this._baseColor);if(!n||e<=0){this.alpha=Math.max(0,this.alpha-Math.max(0,e)*10),this.mat.uniforms.uOpacity.value=this.alpha,this.alpha<=.01&&(this.mesh.visible=!1,this.hasPrev=!1,this.count=0);return}if(this._toe.set(0,.03,0).applyQuaternion(t.quaternion).add(t.position),this._top.set(0,it.bat.bladeLength*.94,0).applyQuaternion(t.quaternion).add(t.position),!this.hasPrev){this.hasPrev=!0,this._prevToe.copy(this._toe),this.toePts[0].copy(this._toe),this.topPts[0].copy(this._top),this.count=1;return}const s=this._toe.distanceTo(this._prevToe),r=s/Math.max(1e-4,e),o=Qe.clamp((r-4.2)/14,0,1)*.62,a=o>this.alpha?22:10;if(this.alpha+=(o-this.alpha)*(1-Math.exp(-a*e)),this._prevToe.copy(this._toe),s>.004){this.count<this.n&&this.count++;for(let c=this.count-1;c>0;c--)this.toePts[c].copy(this.toePts[c-1]),this.topPts[c].copy(this.topPts[c-1]);this.toePts[0].copy(this._toe),this.topPts[0].copy(this._top)}else this.alpha<=.015&&(this.count=0);if(this.count<2||this.alpha<=.01){this.mesh.visible=!1,this.mat.uniforms.uOpacity.value=0;return}const l=Math.max(1,this.count-1);for(let c=0;c<this.count;c++){const u=this.topPts[c],f=this.toePts[c],h=c*6;this.posArr[h]=u.x,this.posArr[h+1]=u.y,this.posArr[h+2]=u.z,this.posArr[h+3]=f.x,this.posArr[h+4]=f.y,this.posArr[h+5]=f.z;const d=1-c/l;this.fadeArr[c*2]=d,this.fadeArr[c*2+1]=d}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aFade.needsUpdate=!0,this.geo.setDrawRange(0,(this.count-1)*6),this.mat.uniforms.uOpacity.value=this.alpha,this.mesh.visible=!0}}class Kx{constructor(t){const e=(n,s,r,o="#141413")=>Te(256,128,(a,l,c)=>{a.clearRect(0,0,l,c);const u=l/2,f=c/2,h=14,d=(x,m)=>{a.beginPath();for(let p=0;p<h*2;p++){const E=p/(h*2)*Math.PI*2,y=p%2===0?114:84,M=p%2===0?54:38,I=u+x+Math.cos(E)*y,C=f+m+Math.sin(E)*M;p===0?a.moveTo(I,C):a.lineTo(I,C)}a.closePath()};d(5,5),a.fillStyle="#141413",a.fill(),d(0,0);const g=a.createLinearGradient(0,12,0,c-12);g.addColorStop(0,s),g.addColorStop(1,r),a.fillStyle=g,a.fill(),a.lineWidth=6,a.strokeStyle="#141413",a.stroke(),a.font='900 42px "Bungee", Impact, system-ui, sans-serif',a.textAlign="center",a.textBaseline="middle",o==="#ffffff"?(a.lineWidth=7,a.strokeStyle="#141413",a.strokeText(n,u,f+2)):(a.fillStyle="#ffffff",a.fillText(n,u+2,f+4)),a.fillStyle=o,a.fillText(n,u,f+2)});this.textures={sweet:e("SMASH!","#fef08a","#f59e0b","#141413"),clean:e("CRACK!","#bae6fd","#38bdf8","#141413"),edge:e("NICK!","#fed7aa","#fb923c","#141413"),stumps:e("TIMBER!","#f87171","#dc2626","#ffffff"),catch:e("CAUGHT!","#f87171","#dc2626","#ffffff"),fielded:e("STOP!","#bae6fd","#38bdf8","#141413")},this.mat=new Fh({map:this.textures.clean,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),this.sprite=new Lg(this.mat),this.sprite.visible=!1,this.sprite.renderOrder=12,t.add(this.sprite),this.active=!1,this.life=0,this.maxLife=.62}spawn(t,e){this.mat.map=this.textures[t]||this.textures.clean,this.mat.needsUpdate=!0,this.sprite.position.set(e.x,Math.max(.28,e.y+.24),e.z+.12),this.sprite.scale.set(.1,.05,1),this.mat.opacity=1,this.sprite.visible=!0,this.active=!0,this.life=0}update(t){if(!this.active)return;if(this.life+=t,this.life>=this.maxLife){this.active=!1,this.sprite.visible=!1;return}const e=this.life/this.maxLife,n=e<.2?e/.2*1.2:1.2-.22*((e-.2)/.8);this.sprite.scale.set(.84*n,.42*n,1),this.sprite.position.y+=t*.68,this.mat.opacity=e<.65?1:Math.max(0,1-(e-.65)/.35)}}class Jx{constructor(t){const e=to,n=co[0],s=Ct({color:n.shirtHex}),r=Ct({color:n.trimHex}),o=Ct({color:n.trimHex}),a=Ct({color:n.pantsHex}),l=Ct({color:n.trimHex}),c=Ct({color:14254651}),u=Ct({color:16317180}),f=Ct({color:n.shirtHex}),h=Ct({color:988970}),d=Ct({color:n.shirtHex}),g=Ct({color:n.trimHex}),x=Ct({color:440020,emissive:537412}),m=Ct({color:n.trimHex}),p=Ct({color:n.shirtHex}),E=Ct({color:n.trimHex}),y=Ct({color:9741240}),M=Ct({color:n.shirtHex});this._kitMats={jerseyMat:s,trimMat:r,collarMat:o,pantsMat:a,beltMat:l,shoeStripeMat:f,capMat:d,capPeakMat:g,wristbandMat:m,padMat:p,helmetMat:E,gloveMat:M};const I=new ge({color:1315859,transparent:!0,opacity:.42,depthWrite:!1}),C=new Un(.34,16),w=new ae(.16,.15,.14,10),D=new ae(.165,.165,.04,10),_=new Be(.175,e.torsoLength-.18,5,12),v=new ne(.32,.07,.28),R=new ae(.105,.125,.05,10),k=new ae(.052,.062,.1,8),H=new we(.115,14,10),X=new ne(.19,.052,.05),Y=new ne(.17,.036,.054),Z=new we(.122,12,8,0,Math.PI*2,0,Math.PI*.54),Q=new ae(.132,.138,.014,10,1,!1,-Math.PI*.36,Math.PI*.72),q=new we(.132,14,10,0,Math.PI*2,0,Math.PI*.62),at=new ae(.135,.145,.016,12,1,!1,-Math.PI*.35,Math.PI*.7),pt=new gs(.105,.009,6,12,Math.PI*.8),mt=new Be(.054,.17,4,8),vt=new Be(.04,e.armLength-.3,4,8),St=new ae(.043,.043,.05,8),tt=new we(.045,8,8),ht=new we(.072,10,8),Et=new Be(.072,e.legLength/2-.144,4,8),lt=new Be(.06,e.legLength/2-.12,4,8),zt=new we(.064,8,8),Yt=new ne(.14,.46,.13),Gt=new ne(.146,.045,.136),re=new ne(.11,.072,.24),ct=new ne(.116,.026,.17),gt=new ne(.116,.02,.25),U=Ut=>{const ot=!!Ut.isKeeper,wt=new he,_t=new j(C,I);_t.rotation.x=-Math.PI/2,_t.position.y=.012,wt.add(_t);const kt=new he;wt.add(kt);const bt=new he;bt.position.y=e.hipHeight,kt.add(bt);const L=new j(w,a);L.scale.set(1.1,1,.8),L.castShadow=!0,yt(L,.012,1315859),bt.add(L);const b=new j(D,l);b.position.y=.055,b.scale.set(1.11,1,.81),bt.add(b);const $=new he;bt.add($);const et=new j(_,s);et.position.y=e.torsoLength/2,et.scale.set(1.14,1,.8),et.castShadow=!0,yt(et,.014,1315859),$.add(et);const ut=new j(v,r);ut.position.set(0,e.torsoLength*.56,.01),$.add(ut);const st=new j(R,o);st.position.y=e.torsoLength+.01,yt(st,.007,1315859),$.add(st);const It=new j(k,c);It.position.y=e.torsoLength+.06,yt(It,.008,1315859),$.add(It);const xt=new he;xt.position.y=e.torsoLength+.185,$.add(xt);const At=new j(H,c);if(At.position.y=0,At.castShadow=!0,yt(At,.012,1315859),xt.add(At),ot){const S=new j(q,E);S.position.set(0,.015,-.005),S.rotation.x=-.14,S.castShadow=!0,yt(S,.012,1315859),xt.add(S);const z=new j(at,E);z.position.set(0,.025,.055),z.rotation.x=.18,yt(z,.006,1315859),xt.add(z);const T=new j(pt,y);T.position.set(0,-.04,.035),T.rotation.x=Math.PI/2,T.rotation.z=-Math.PI*.4,xt.add(T)}else{const S=new j(X,l);S.position.set(0,.015,.098),yt(S,.004,1315859),xt.add(S);const z=new j(Y,x);z.position.set(0,.015,.101),xt.add(z);const T=new j(Z,d);T.position.y=.02,yt(T,.008,1315859),xt.add(T);const B=new j(Q,g);B.position.set(0,.035,.082),B.rotation.x=.16,yt(B,.005,1315859),xt.add(B)}const Qt=S=>{const z=new he;z.position.set(S,e.torsoLength,0);const T=new j(mt,s);T.position.y=-.105,T.castShadow=!0,yt(T,.011,1315859),z.add(T);const B=-.28,O=new he;O.position.y=B;const V=new j(vt,c);V.position.y=-.7*.6-B,V.castShadow=!0,yt(V,.01,1315859),O.add(V);const nt=new j(St,m);nt.position.y=-.7+.085-B,yt(nt,.005,1315859),O.add(nt);const rt=new j(ot?ht:tt,ot?M:c);return rt.position.y=-.7-B,rt.castShadow=!0,yt(rt,.008,1315859),O.add(rt),z.add(O),$.add(z),{upper:z,elbow:O}},ft=Qt(e.shoulderHalf),Dt=Qt(-.2),Vt=S=>{const z=new he;z.position.set(S*.105,0,0);const T=new j(Et,a);T.position.y=-.96/4,T.castShadow=!0,yt(T,.012,1315859),z.add(T);const B=new he;B.position.y=-.96/2,z.add(B);const O=new j(lt,a);O.position.y=-.96/4,O.castShadow=!0,yt(O,.012,1315859),B.add(O);const V=new j(zt,a);if(yt(V,.008,1315859),B.add(V),ot){const Nt=new j(Yt,p);Nt.position.set(0,-.96/4,.028),Nt.castShadow=!0,yt(Nt,.011,1315859),B.add(Nt);const qt=new j(Gt,r);qt.position.set(0,-.06,.028),B.add(qt)}const nt=new j(re,u);nt.position.set(0,-.96/2+.025,.055),nt.castShadow=!0,yt(nt,.01,1315859),B.add(nt);const rt=new j(ct,f);rt.position.set(0,-.96/2+.03,.045),B.add(rt);const Rt=new j(gt,h);return Rt.position.set(0,-.96/2-.015,.055),B.add(Rt),bt.add(z),{thigh:z,shin:B}},Xt=Vt(1),Pt=Vt(-1);wt.position.set(Ut.x,0,Ut.z),t.add(wt);const $t={hipsY:ot?.66:.94,bodyRotX:0,bodyRotZ:0,torsoRotX:ot?.36:.15,torsoRotY:0,headRotX:0,headRotY:0,armLX:ot?-.75:-.28,armLZ:ot?-.14:.06,elbowLX:ot?-.65:-.45,armRX:ot?-.75:-.28,armRZ:ot?.14:-.06,elbowRX:ot?-.65:-.45,thighLX:ot?-.85:-.14,thighLZ:ot?.18:.08,shinLX:ot?1.1:.22,thighRX:ot?-.85:-.14,thighRZ:ot?-.18:-.08,shinRX:ot?1.1:.22};return{root:wt,body:kt,groundShadow:_t,hips:bt,torso:$,headGrp:xt,armL:ft,armR:Dt,legL:Xt,legR:Pt,isKeeper:ot,specId:Ut.id,pose:$t}};this.rigs=it.fielding.positions.map(U)}applyKit(t){if(!t||!this._kitMats)return;const e=this._kitMats;e.jerseyMat.color.setHex(t.shirtHex),e.trimMat.color.setHex(t.trimHex),e.collarMat.color.setHex(t.trimHex),e.pantsMat.color.setHex(t.pantsHex),e.beltMat.color.setHex(t.trimHex),e.shoeStripeMat.color.setHex(t.shirtHex),e.capMat.color.setHex(t.shirtHex),e.capPeakMat.color.setHex(t.trimHex),e.wristbandMat.color.setHex(t.trimHex),e.padMat.color.setHex(t.shirtHex),e.helmetMat.color.setHex(t.trimHex),e.gloveMat.color.setHex(t.shirtHex)}update(t,e,n,s=null){if(!t)return;const r=t.fielders,o=to,a=Qe.clamp,l=s&&s.active&&s.pos?s.pos:t.heldBallPos||(t.ballActive?t.ballPos:null);for(let c=0;c<r.length&&c<this.rigs.length;c++){const u=r[c],f=this.rigs[c],h=f.pose,d=u.jumpY||0;f.root.position.set(u.pos.x,d,u.pos.z),f.root.rotation.y=u.facing,f.groundShadow.position.y=.012-d;const g=u.vel.length(),x=u.actionTimer||0;let m=o.hipHeight,p=0,E=0,y=.15,M=0,I=0,C=0,w=-.28,D=.06,_=-.45,v=-.28,R=-.06,k=-.45,H=-.14,X=.08,Y=.22,Z=-.14,Q=-.08,q=.22,at=14,pt=!1;if(u.state==="diving"){at=24;const vt=u.diveDir||1;if(x<.25)E=-vt*1.15,p=.12,m=.44,y=.1,w=-2.45,v=-2.45,D=-.12,R=.12,_=-.2,k=-.2,H=.28,Z=.36,Y=.25,q=.3,I=-.22;else if(x<.6){const St=(x-.25)/.35;E=-vt*(1.28-.08*St),p=.08,m=.3,y=.22,w=-1.45,v=-1.45,D=-.22,R=.22,_=-1.05,k=-1.05,H=.18,Z=.42,Y=.45,q=.65}else at=12,E=-vt*.12,m=.64,y=.06,H=-.85,Y=1.15,X=.12,Z=.22,q=1.1,Q=-.1,v=-2.55,R=-.1,k=-.25,w=-.45,D=.16,_=-.55,I=-.18}else if(u.state==="catching"){at=22;const vt=u.catchStyle||"chest";x<.34?vt==="overhead"?(m=.86,y=-.1,I=-.45,w=-2.55,v=-2.55,D=-.12,R=.12,_=-.35,k=-.35,H=-.28,Y=.45,Z=.14,q=.28):vt==="low"?(m=.58,y=.56,I=.12,H=-.95,Y=1.1,X=.1,Z=-.45,q=.85,Q=-.1,w=-.88,v=-.88,D=-.18,R=.18,_=-.4,k=-.4):(m=.88,y=.12,I=.08,H=-.32,Y=.48,X=.1,Z=.14,q=.26,Q=-.1,w=-1.25,v=-1.25,D=-.22,R=.22,_=-1.05,k=-1.05):(at=14,m=o.hipHeight,y=-.06,I=-.16,v=-2.75,R=-.12,k=-.2,w=-.35,D=.14,_=-.45,H=-.12,Y=.18,Z=.1,q=.16)}else if(u.state==="fielded"){at=20;const vt=u.stopStyle||"pickup";if(vt==="keeper_take")m=a((u.catchHeight||.85)-.15,.6,.9),y=.34,H=-.8,Y=1.05,X=.18,Z=-.8,q=1.05,Q=-.18,w=-1.05,v=-1.05,D=-.2,R=.2,_=-.85,k=-.85,pt=!0;else{const St=vt==="slide"?.36:.26;if(x<St)if(vt==="slide"){const tt=u.diveDir||1;m=.36,E=-tt*.68,y=.28,H=-.55,Y=.15,Z=-.25,q=1.15,v=-1.15,R=.12,k=-.3,w=-.45,D=.35,_=-.6}else m=.62,y=.62,I=.22,H=-.95,Y=1.15,X=.12,Z=-.75,q=.95,Q=-.12,w=-.82,v=-.82,D=-.15,R=.15,_=-.3,k=-.3;else x<St+.24?(at=18,m=.96,M=-.36,y=.04,C=.22,v=-2.1,R=-.24,k=-.95,w=-1.05,D=-.08,_=-.35,H=-.24,Y=.32,X=.1,Z=.18,q=.22,Q=-.1):(at=16,m=.95,M=.16,y=.18,v=-1.15,R=-.06,k=-.65,w=-.35,D=.12,_=-.55,H=-.16,Y=.22,Z=.12,q=.18)}}else if(u.state==="set_catch"){at=16;const vt=Math.sin(n*7.5+c)*.025;m=.87+Math.abs(vt)*.3,y=.04,w=-1.3,v=-1.3,D=-.18,R=.18,_=-.85,k=-.85,H=-.38+vt,Y=.56,X=.13,Z=-.24-vt,q=.42,Q=-.13,pt=!0}else if((u.state==="chasing"||u.state==="backup"||u.state==="walk_in")&&g>.2){at=18;const vt=u.stridePhase,St=a(g/6.2,.15,1),tt=(.018+.036*St)*Math.abs(Math.sin(vt));m=.95-.03*St+tt,y=.12+.24*St,M=-.16*Math.sin(vt)*St,H=(.3+.48*St)*Math.sin(vt),Z=-H,Y=(.28+.44*St)*Math.max(0,Math.sin(vt+1.15))+.12,q=(.28+.44*St)*Math.max(0,Math.sin(vt+1.15+Math.PI))+.12;const Et=.28+.48*St;if(w=-Et*Math.sin(vt)-.12*St,v=Et*Math.sin(vt)-.12*St,D=.08,R=-.08,_=-.7-.45*St,k=-.7-.45*St,pt=u.state==="backup",u._role==="catcher"&&u.state==="chasing"&&!t.groundedAfterHit&&u._ballDist<3.8){const lt=a(1-u._ballDist/3.8,0,1);w=Qe.lerp(w,-1.35,lt),v=Qe.lerp(v,-1.35,lt),D=Qe.lerp(D,-.14,lt),R=Qe.lerp(R,.14,lt),_=Qe.lerp(_,-.8,lt),k=Qe.lerp(k,-.8,lt),pt=!0}else if(u.state==="chasing"&&(t.groundedAfterHit||u._ballY<.5)&&u._ballDist<3.2){const lt=a(1-u._ballDist/3.2,0,1);m-=.16*lt,y+=.22*lt,w=Qe.lerp(w,-.75,lt),v=Qe.lerp(v,-.75,lt),D=Qe.lerp(D,-.12,lt),R=Qe.lerp(R,.12,lt),_=Qe.lerp(_,-.45,lt),k=Qe.lerp(k,-.45,lt),pt=!0}}else if(t.resolved&&t.holder&&(t.holder.state==="catching"||t.holder.state==="diving")&&u!==t.holder)at=14,m=.96+Math.abs(Math.sin(n*6+c))*.04,y=-.06,w=-2.35,v=-2.35,D=-.14,R=.14,_=-.25,k=-.25,H=-.1,Y=.16,Z=.1,q=.16,pt=!0;else if(u.isKeeper){at=14;const vt=Math.sin(n*2.5)*.01,St=t.resolved&&t.holder&&t.holder.state==="fielded",tt=l&&t.hit&&l.z>-4?a((l.y-.8)*.14,0,.2):0;m=(St?.78:.66)+vt+tt,y=(St?.24:.36)-tt*.6,H=-.85+tt*1.2,Z=H,X=.18,Q=-.18,Y=1.1-tt*1.2,q=Y,St?(w=-1.05,v=-1.05,D=-.18,R=.18,_=-.75,k=-.75):(w=-.75,v=-.75,D=-.16,R=.16,_=-.65,k=-.65),pt=!0}else f.specId==="slip"?(at=14,m=.8+Math.sin(n*2.4+c)*.01,y=.32,H=-.45,Z=-.45,X=.14,Q=-.14,Y=.55,q=.55,w=-.55,v=-.55,D=-.1,R=.1,_=-.55,k=-.55,pt=!0):!t.hit&&l&&l.z>-9.5&&l.z<-1&&u.ring==="infield"?(at=16,m=.86,y=.24,H=-.34,Z=-.34,X=.14,Q=-.14,Y=.46,q=.46,w=-.48,v=-.48,D=-.06,R=.06,_=-.6,k=-.6,pt=!0):(at=14,m=.94+Math.sin(n*2.4+c)*.012,y=.15,H=-.14,Z=-.14,X=.08,Q=-.08,Y=.22,q=.22,w=-.28,v=-.28,D=.06,R=-.06,_=-.45,k=-.45,pt=!0);if(pt&&l){const vt=l.x-u.pos.x,St=l.z-u.pos.z,tt=Math.hypot(vt,St);if(tt>.25){let ht=(Math.atan2(vt,St)-u.facing+Math.PI)%(Math.PI*2)-Math.PI;ht<-Math.PI&&(ht+=Math.PI*2),C=a(ht,-.75,.75);const Et=l.y-(m+o.torsoLength+.18);I=a(-Math.atan2(Et,Math.max(.6,tt))-y*.65,-.68,.42)}u.state==="set_catch"&&(I=a(I,-.68,-.24))}const mt=e>0?1-Math.exp(-at*e):0;mt>0&&(h.hipsY+=(m-h.hipsY)*mt,h.bodyRotX+=(p-h.bodyRotX)*mt,h.bodyRotZ+=(E-h.bodyRotZ)*mt,h.torsoRotX+=(y-h.torsoRotX)*mt,h.torsoRotY+=(M-h.torsoRotY)*mt,h.headRotX+=(I-h.headRotX)*mt,h.headRotY+=(C-h.headRotY)*mt,h.armLX+=(w-h.armLX)*mt,h.armLZ+=(D-h.armLZ)*mt,h.elbowLX+=(_-h.elbowLX)*mt,h.armRX+=(v-h.armRX)*mt,h.armRZ+=(R-h.armRZ)*mt,h.elbowRX+=(k-h.elbowRX)*mt,h.thighLX+=(H-h.thighLX)*mt,h.thighLZ+=(X-h.thighLZ)*mt,h.shinLX+=(Y-h.shinLX)*mt,h.thighRX+=(Z-h.thighRX)*mt,h.thighRZ+=(Q-h.thighRZ)*mt,h.shinRX+=(q-h.shinRX)*mt),f.hips.position.y=h.hipsY,f.body.rotation.x=h.bodyRotX,f.body.rotation.z=h.bodyRotZ,f.torso.rotation.x=h.torsoRotX,f.torso.rotation.y=h.torsoRotY,f.headGrp.rotation.x=h.headRotX,f.headGrp.rotation.y=h.headRotY,f.armL.upper.rotation.x=h.armLX,f.armL.upper.rotation.z=h.armLZ,f.armL.elbow.rotation.x=h.elbowLX,f.armR.upper.rotation.x=h.armRX,f.armR.upper.rotation.z=h.armRZ,f.armR.elbow.rotation.x=h.elbowRX,f.legL.thigh.rotation.x=h.thighLX,f.legL.thigh.rotation.z=h.thighLZ,f.legL.shin.rotation.x=h.shinLX,f.legR.thigh.rotation.x=h.thighRX,f.legR.thigh.rotation.z=h.thighRZ,f.legR.shin.rotation.x=h.shinRX}}}vx();const F=i=>document.getElementById(i),xl=F("game"),di=!!(typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints&&navigator.maxTouchPoints>0)||typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches);di?(document.body.classList.add("touch"),document.body.classList.remove("desktop")):(document.body.classList.add("desktop"),document.body.classList.remove("touch"));const Ii=new Rg({canvas:xl,antialias:!0,powerPreference:"high-performance"});Ii.setPixelRatio(Math.min(devicePixelRatio||1,3));Ii.outputColorSpace=en;Ii.shadowMap.enabled=!0;Ii.shadowMap.type=sh;const rn=new Cg,We=new pn(it.camera.verticalFov,1,.03,900),ho=kx(rn),jc=new Hx(rn),rs=new Qh(rn,it.stumps.z),_l=new Qh(rn,-Rn),tu=new Yx(rn),eu=new Jx(rn),Xn=Vx();rn.add(Xn);const fi=new Gx(rn),{mesh:Za,shadow:ks}=Wx();rn.add(Za,ks);const xs=new Xx(rn),Xe=new Zx(rn),Xs=new $x(rn),bi=new Kx(rn),se=new wx,cn=new Rx,nu=new Lx,un=new Ux(xl,F("joystick"),F("knob")),Zt=new Nx;Zt.setVolume(it.audio.volume);Zt.setMuted(it.audio.muted);const N={mode:"menu",matchMode:"exhibition",selectedOvers:5,totalOvers:5,maxBalls:30,maxWickets:10,target:130,startRuns:0,startBalls:0,startWickets:0,matchStatus:null,fieldingKitIdx:0,phase:"idle",phaseTime:0,runupTime:0,runs:0,wickets:0,balls:0,fours:0,sixes:0,delivery:null,runup:null,releasePos:new P,releaseVel:new P,result:null,hitThisBall:!1,flinched:!1,overBalls:[],overRuns:0,overWickets:0,m25:!1,m50:!1,lastStrideStep:-1,hitFreeze:0,hasFlybyPlayed:!1,emberTimer:0,lastBanner:"MATCH IN PROGRESS"};function Ln(i,t){const e=F(i);e&&(e.className="",e.offsetWidth,e.className=t)}const Ai={},$a=new dt().copy(se.bat.target),Qc=new dt,Wt={shake:0,kick:0,follow:!1,hitTime:0,zoom:0,dirX:0,dirZ:-1,lookPos:new P(0,.5,-10),zoomPos:new P};function Js(){const i=window.innerWidth,t=window.innerHeight;Ii.setPixelRatio(Math.min(window.devicePixelRatio||1,3)),Ii.setSize(i,t,!1),We.aspect=i/t;const e=it.camera.verticalFov,n=it.camera.minHorizontalFov*Math.PI/180,s=2*Math.atan(Math.tan(n/2)/We.aspect)*180/Math.PI;We.fov=Math.min(100,Math.max(e,s)),We.updateProjectionMatrix()}window.addEventListener("resize",Js);window.addEventListener("orientationchange",()=>setTimeout(Js,200));Js();let qr=0;function ri(i,t,e=1.4){const n=F("message");n.className="",n.textContent=i,n.offsetWidth,n.className=`${t} show`,qr=e}function jx(i){const t=F("hint");i?(t.textContent=i,t.classList.add("show")):t.classList.remove("show")}function eo(i){return`${Math.floor(i/it.game.ballsPerOver)}.${i%it.game.ballsPerOver}`}function vl(){const i=tr(N);if(F("runs").textContent=N.runs,F("wkts").textContent=N.wickets,F("overs").textContent=`${eo(N.balls)}/${N.totalOvers}`,F("chaseEquation")&&(F("chaseEquation").textContent=i.outcome==="won"?"TARGET CHASED!":`Need ${i.runsNeeded} off ${i.ballsRemaining}b`),F("reqRrPill")&&(F("reqRrPill").textContent=i.outcome==="won"?"WON!":`RRR ${i.reqRR.toFixed(1)}`),F("overStrip")){const t=N.overBalls.map(e=>`<span class="ball-dot ${e.cls}">${e.txt}</span>`).join("");F("overStrip").innerHTML=t}jc&&jc.update(N.runs,N.wickets,eo(N.balls),N.lastBanner||"",{target:N.target,totalOvers:N.totalOvers,runsNeeded:i.runsNeeded,ballsRemaining:i.ballsRemaining,reqRR:i.reqRR})}function Ml(){N.balls%it.game.ballsPerOver===0&&N.balls>0&&N.overBalls.length>=it.game.ballsPerOver&&(N.overBalls=[]),N.balls%it.game.ballsPerOver===0&&N.balls/it.game.ballsPerOver!==cn.overIndex&&cn.startOver(N.balls/it.game.ballsPerOver);const i=cn.next();N.delivery=i,N.runup=Jh(i.bowler),jh(N.runup.tRelease,N.runup,Ai),N.releasePos.copy(Ai.hand),N.releaseVel.copy(Cx(N.releasePos,i)),N.phase="runup",N.phaseTime=0,N.runupTime=0,N.hitThisBall=!1,N.flinched=!1,N.lastStrideStep=-1,N.hasFlybyPlayed=!1,se.resetDelivery(),se.fielding.setDeliveryContext(i),ho.setBowlerSide(i.bowler.hand),rs.reset(),_l.reset(),xs.clear(),Xs.clear(),fi.hide(),N.emberTimer=0,Wt.follow=!1,Wt.hitTime=0,Wt.zoom=0,Xn.visible=!0,F("bowlerName").textContent=i.bowler.name,F("speed").textContent="",N.lastBanner="MATCH IN PROGRESS",vl()}function Qx(){se.ball.launch(N.releasePos,N.releaseVel,N.delivery.spin),nu.start(),fi.show(N.delivery.bounceX??N.delivery.lineX,N.delivery.bounceDist),xs.setColor(3718648,.88),N.phase="live",N.phaseTime=0,Zt.bowlerRelease(),F("speed").textContent=`${Math.round(N.delivery.kmh)} km/h`,N.delivery.kmh>=128&&Ln("vfxFlash","flash-fast")}function t_(i){N.result=i,N.phase="result",N.phaseTime=0,N.balls++,N.runs+=i.runs,N.overRuns+=i.runs,i.kind==="wicket"&&N.overWickets++,cn.recordOutcome(i.runs);let t="•",e="dot";i.kind==="four"?(t="4",e="four"):i.kind==="six"?(t="6",e="six"):i.kind==="wicket"?(t="W",e="wicket"):i.runs>0&&(t=String(i.runs),e="runs"),N.overBalls.push({txt:t,cls:e}),i.kind==="four"?(N.fours++,ri("FOUR!","four"),Zt.cheer(.85,2.5),Zt.boundaryFanfare(!1),Zt.boundaryClap(),xs.setColor(3718648,.9),Xe.boundaryPyro(!1),Ln("vfxFlash","flash-four"),Ln("speedLines","active"),N.lastBanner="★ FOUR! ★"):i.kind==="six"?(N.sixes++,ri("SIX!","six"),Zt.cheer(1,3.4),Zt.boundaryFanfare(!0),Zt.boundaryClap(),xs.setColor(16765286,.95),Xe.confetti(new P(0,1.8,-1.22)),Xe.boundaryFirework(new P(se.ball.pos.x,2.5,se.ball.pos.z)),Xe.boundaryPyro(!0),Ln("vfxFlash","flash-six"),Ln("speedLines","active"),N.lastBanner="★ MAXIMUM SIX! ★"):i.kind==="runs"?(ri(i.text,"runs",1.3),Zt.cheer(.35+i.runs*.12,1.4),N.lastBanner=`${i.runs} RUNS`):i.kind==="wicket"?(N.wickets++,ri(i.caught?"CAUGHT!":"WICKET!","wicket",1.8),i.caught||Zt.wicketWhistle(),Wt.shake=Math.max(Wt.shake,.6),N.lastBanner=i.caught?"★ CAUGHT OUT! ★":"★ WICKET! ★"):(ri(i.text,"minor",1),N.lastBanner="DOT BALL");const n=tr(N);N.matchStatus=n;const s=Math.max(0,N.runs-N.startRuns);n.finished&&n.outcome==="won"?(ri(`🏆 VICTORY! (${i.text})`,"milestone",2.4),Zt.cheer(1,3.6),Zt.boundaryFanfare(!0),Zt.boundaryClap(),Xe.confetti(new P(0,2,-1.22)),Xe.boundaryPyro(!0),N.lastBanner="★ VICTORY! TARGET CHASED! ★"):(!N.m25&&s>=25&&(N.m25=!0,setTimeout(()=>{ri("⚡ QUICKFIRE 25! ⚡","milestone",2),Zt.cheer(.7,2)},1300)),!N.m50&&s>=50&&(N.m50=!0,setTimeout(()=>{ri("🏆 HALF CENTURY! 50 RUNS 🏆","milestone",2.5),Zt.cheer(1,3.2),Xe.confetti(new P(0,2,-1.22))},1300))),i.kind==="six"&&i.distance&&N.hitThisBall&&F("lastShot").innerHTML&&!F("lastShot").innerHTML.includes("m</span>")&&(F("lastShot").innerHTML+=`<span class="shot-dist">${i.distance}m</span>`),vl()}function e_(i,t){if(t.edge)return"Edge";if(t.batNormalSpeed<3.6&&t.exitSpeed<10)return"Defensive Block";const e=Math.atan2(i.x,-i.z)*180/Math.PI,s=i.y/Math.max(1,Math.hypot(i.x,i.z))>.36&&t.exitSpeed>18?"Lofted ":"";return Math.abs(e)<=12?`${s}Straight Drive`:e>12&&e<=52?`${s}Cover Drive`:e>52?"Square Cut":e<-12&&e>=-48?`${s}On Drive`:e<-48&&e>=-85?"Leg Flick":"Pull Shot"}function n_(i){for(const t of i)if(t.type==="bat"){if(t.repeat)continue;fi.fadeOut();const e=Math.min(1,t.impulse/9),n=t.batNormalSpeed<4&&!t.edge;if(Zt.batHit(t.quality,e,t.edge,n),t.quality>.82&&!t.edge?(Xe.sweetSpotBurst(t.pos,t.normal),bi.spawn("sweet",t.pos),Xs.flash(16707722),Ln("vfxFlash","flash-sweet"),Ln("speedLines","active"),N.hitFreeze=.022):t.quality>.52&&!t.edge?(Xe.impactSparks(t.pos,t.normal),bi.spawn("clean",t.pos),Xs.flash(16498468)):t.edge&&(Zt.appeal(),bi.spawn("edge",t.pos),Xs.flash(16281969)),Wt.shake=Math.max(Wt.shake,.15+.55*e*(t.edge?.6:1)),Wt.kick=Math.max(Wt.kick,.4*e),!N.hitThisBall){N.hitThisBall=!0,xs.setColor(16096779,.92),Wt.follow=!0,Wt.hitTime=0;const s=Math.hypot(se.ball.vel.x,se.ball.vel.z);s>.5?(Wt.dirX=se.ball.vel.x/s,Wt.dirZ=se.ball.vel.z/s):(Wt.dirX=0,Wt.dirZ=-1),Wt.lookPos.copy(se.ball.pos);const r=e_(se.ball.vel,t);let o="";t.edge?o='<span class="tag-edge">EDGED</span>':t.quality>.82?o='<span class="tag-sweet">SWEET SPOT ⭐</span>':t.quality>.55&&(o='<span class="tag-clean">CRISP</span>'),F("lastShot").innerHTML=`<span class="shot-name">${r}</span>${o}`}}else t.type==="bounce"?(fi.fadeOut(),Zt.bounce(Math.min(1,t.speed/8)),Xe.pitchDust(t.pos),Xe.pitchBounceRipple(t.pos,N.hitThisBall?16498468:3718648)):t.type==="stumps"?(Zt.stumps(),Xe.stumpsBurst(t.pos),bi.spawn("stumps",t.pos),Ln("vfxFlash","flash-wicket"),(t.isNonStriker?_l:rs).shatter(t.stump,se.ball.vel.clone().add(t.normal.clone().multiplyScalar(-t.speed*.5)))):t.type==="catch"?(Zt.catchOut(),Xe.catchBurst(t.pos),bi.spawn("catch",t.pos),Ln("vfxFlash","flash-wicket"),Wt.shake=Math.max(Wt.shake,.45),F("lastShot").innerHTML&&!F("lastShot").innerHTML.includes("CAUGHT")&&(F("lastShot").innerHTML+=`<span class="tag-edge">CAUGHT (${t.fielder.toUpperCase()})</span>`)):t.type==="fielded"&&(N.hitThisBall?(Zt.fieldStop(),Xe.pitchDust(t.pos),t.sliding&&bi.spawn("fielded",t.pos)):Zt.batHit(.2,.35,!1,!0))}function i_(i,t){var n;if(N.phaseTime+=i,(N.phase==="runup"||N.phase==="live"||N.phase==="result")&&(N.runupTime+=i),N.phase==="runup"){const s=Math.floor(N.runupTime*5.4);s!==N.lastStrideStep&&N.runupTime<N.runup.tRelease-.08&&(N.lastStrideStep=s,Zt.bowlerStride()),!fi.active&&N.runupTime>=N.runup.tRun&&fi.show(N.delivery.bounceX??N.delivery.lineX,N.delivery.bounceDist)}N.phase==="runup"&&N.runupTime>=N.runup.tRelease&&Qx(),se.step(i,t);const e=se.drainEvents();if(n_(e),N.phase==="live"){!N.hasFlybyPlayed&&se.ball.pos.z>-4.5&&se.ball.pos.z<-1.2&&(N.hasFlybyPlayed=!0,Zt.ballFlyby(N.delivery.kmh)),!N.hitThisBall&&!N.flinched&&se.ball.pos.distanceTo(We.position)<.65&&(N.flinched=!0,Wt.shake=Math.max(Wt.shake,.35),Zt.whoosh(1),Ln("vfxFlash","flash-miss"));const s=nu.update(i,se.ball,e);s&&t_(s)}else if(N.phase==="result"){const s=N.result.kind==="wicket"?1.9:it.game.resultPause+(N.result.runs?.7:0);N.phaseTime>s&&((n=N.matchStatus)!=null&&n.finished||N.runs>=N.target||N.wickets>=N.maxWickets||N.balls>=N.maxBalls?l_():N.balls>N.startBalls&&N.balls%it.game.ballsPerOver===0?s_():Ml())}}function $n(){const i=it.control.showJoystick||"auto",t=i==="on"||i==="auto"&&di;F("joystick").classList.toggle("hidden",!t||N.mode!=="playing")}function Zn(i=N.matchMode,t=N.selectedOvers){Zt.init(),N.matchMode=i==="scenario"?"scenario":"exhibition",N.matchMode==="exhibition"&&(N.selectedOvers=[2,5,10].includes(t)?t:5),N.fieldingKitIdx=qx(N.fieldingKitIdx);const e=co[N.fieldingKitIdx];tu.applyKit(e),eu.applyKit(e);const n=N.matchMode==="scenario"?Ix():Dx(N.selectedOvers);N.totalOvers=n.totalOvers,N.maxBalls=n.maxBalls,N.maxWickets=n.maxWickets,N.target=n.target,N.startRuns=n.startRuns,N.startBalls=n.startBalls,N.startWickets=n.startWickets,N.matchStatus=null,N.runs=n.startRuns,N.wickets=n.startWickets,N.balls=n.startBalls,N.fours=0,N.sixes=0,N.overBalls=[],N.overRuns=0,N.overWickets=0,N.m25=N.m50=!1,N.lastBanner=n.banner,cn.reset(),cn.startOver(Math.floor(N.balls/it.game.ballsPerOver)),N.runup=Jh(cn.bowler),N.runupTime=0,se.resetDelivery(),se.fielding.resetMatch(),ho.setBowlerSide(cn.bowler.hand),se.bat.reset(),$a.copy(se.bat.target),vl(),F("lastShot").textContent="",F("bowlerName")&&(F("bowlerName").textContent=cn.bowler.name),F("speed")&&(F("speed").textContent=""),Wt.follow=!1,Wt.zoom=0,F("briefBadge")&&(F("briefBadge").textContent=N.matchMode==="scenario"?"⚡ SCENARIO CHALLENGE":"EXHIBITION CHASE"),F("briefTitle")&&(F("briefTitle").textContent=N.matchMode==="scenario"?`SCORE: ${n.startRuns}/${n.startWickets} (${n.elapsedOvers}.0/${n.totalOvers} OV)`:`TARGET: ${n.target} RUNS`),F("briefSituation")&&(F("briefSituation").textContent=N.matchMode==="scenario"?`${n.elapsedOvers} overs bowled · Target ${n.target} · ${n.wicketsRemaining} wickets in hand`:`Full ${n.totalOvers}-over innings chase · 10 wickets in hand`),F("briefEquation")&&(F("briefEquation").textContent=`NEED ${n.needRuns} RUNS OFF ${n.ballsRemaining} BALLS`),F("briefBowler")&&(F("briefBowler").textContent=`Opening Bowler: ${cn.bowler.name}`),F("briefTarget")&&(F("briefTarget").textContent=`Target: ${n.target}`),F("briefWickets")&&(F("briefWickets").textContent=`Wickets Left: ${n.wicketsRemaining}`),F("briefRrr")&&(F("briefRrr").textContent=`Req RR: ${n.reqRR.toFixed(1)} RPO`),F("startScreen").classList.add("hidden"),F("overScreen").classList.add("hidden"),F("pauseScreen").classList.add("hidden"),F("overBreakScreen")&&F("overBreakScreen").classList.add("hidden"),F("hud").classList.remove("hidden"),F("briefingScreen")&&F("briefingScreen").classList.remove("hidden"),N.mode="briefing",un.releaseLock(),$n()}function iu(){N.mode==="briefing"&&(Zt.init(),Zt.resume(),F("briefingScreen")&&F("briefingScreen").classList.add("hidden"),N.mode="playing",$n(),di||un.requestLock(),Ml(),N.runupTime=-.6,ai=0,js=performance.now())}function s_(){N.mode="over_break",un.releaseLock(),$n();const i=tr(N),t=Math.floor(N.balls/it.game.ballsPerOver),e=N.balls>0?(N.runs/N.balls*6).toFixed(1):"0.0";cn.startOver(t),ho.setBowlerSide(cn.bowler.hand),F("breakBadge")&&(F("breakBadge").textContent=`END OF OVER ${t}`),F("breakScore")&&(F("breakScore").innerHTML=`${N.runs}/${N.wickets} <span class="break-overs">(${t}.0/${N.totalOvers} OV)</span>`),F("breakEquation")&&(F("breakEquation").textContent=`Need ${i.runsNeeded} Run${i.runsNeeded===1?"":"s"} off ${i.ballsRemaining} Ball${i.ballsRemaining===1?"":"s"}`),F("breakThisOverSummary")&&(F("breakThisOverSummary").textContent=`THIS OVER: ${N.overRuns} RUN${N.overRuns===1?"":"S"} · ${N.overWickets} WKT${N.overWickets===1?"":"S"}`),F("breakOverStrip")&&(F("breakOverStrip").innerHTML=N.overBalls.map(n=>`<span class="ball-dot ${n.cls}">${n.txt}</span>`).join("")),F("breakNextBowler")&&(F("breakNextBowler").textContent=`Next Over: ${cn.bowler.name}`),F("breakRates")&&(F("breakRates").textContent=`CRR ${e} · RRR ${i.reqRR.toFixed(1)}`),F("breakBoundaries")&&(F("breakBoundaries").textContent=`4s: ${N.fours} · 6s: ${N.sixes} · Wkts Left: ${i.wicketsRemaining}`),F("continueOverBtn")&&(F("continueOverBtn").textContent=`🏏 CONTINUE TO OVER ${t+1}`),F("overBreakScreen")&&F("overBreakScreen").classList.remove("hidden")}function su(){N.mode==="over_break"&&(F("overBreakScreen")&&F("overBreakScreen").classList.add("hidden"),N.overBalls=[],N.overRuns=0,N.overWickets=0,N.mode="playing",Zt.init(),Zt.resume(),$n(),di||un.requestLock(),Ml(),N.runupTime=-.5,ai=0,js=performance.now())}const r_={home:"menuHomeView",mode:"menuModeView",overs:"menuOversView",howto:"menuHowToView"};function Ss(i="home"){for(const[t,e]of Object.entries(r_)){const n=F(e);n&&n.classList.toggle("hidden",t!==i)}}function uo(i="mode"){N.mode="menu",un.releaseLock(),Zt.suspend(),$n(),Ss(i),F("briefingScreen")&&F("briefingScreen").classList.add("hidden"),F("overBreakScreen")&&F("overBreakScreen").classList.add("hidden"),F("pauseScreen").classList.add("hidden"),F("overScreen").classList.add("hidden"),F("hud").classList.add("hidden"),F("startScreen").classList.remove("hidden")}function o_(){au(),F("pauseBadge")&&(F("pauseBadge").textContent="SETTINGS"),F("pauseTitle")&&(F("pauseTitle").textContent="Game Settings"),F("pauseMatchStatus")&&F("pauseMatchStatus").classList.add("hidden"),F("pauseMatchActions")&&F("pauseMatchActions").classList.add("hidden"),F("menuSettingsActions")&&F("menuSettingsActions").classList.remove("hidden"),F("pauseFooter")&&F("pauseFooter").classList.add("hidden"),F("startScreen").classList.add("hidden"),F("pauseScreen").classList.remove("hidden")}function a_(){F("pauseScreen").classList.add("hidden"),Ss("home"),F("startScreen").classList.remove("hidden")}function er(){if(N.mode==="playing"){if(N.mode="paused",un.releaseLock(),Zt.suspend(),au(),$n(),F("pauseBadge")&&(F("pauseBadge").textContent="MATCH PAUSED"),F("pauseTitle")&&(F("pauseTitle").textContent="Pause Menu"),F("pauseMatchStatus")){const i=tr(N);F("pauseStatusScore")&&(F("pauseStatusScore").textContent=`${N.runs}/${N.wickets}`),F("pauseStatusOvers")&&(F("pauseStatusOvers").textContent=`${eo(N.balls)}/${N.totalOvers} OV`),F("pauseStatusChase")&&(F("pauseStatusChase").textContent=i.outcome==="won"?"TARGET CHASED!":`Need ${i.runsNeeded} off ${i.ballsRemaining}b`),F("pauseMatchStatus").classList.remove("hidden")}F("pauseMatchActions")&&F("pauseMatchActions").classList.remove("hidden"),F("menuSettingsActions")&&F("menuSettingsActions").classList.add("hidden"),F("pauseFooter")&&F("pauseFooter").classList.remove("hidden"),F("pauseScreen").classList.remove("hidden")}}function ru(){N.mode==="paused"&&(F("pauseScreen").classList.add("hidden"),N.mode="playing",Zt.init(),Zt.resume(),di||un.requestLock(),$n(),ai=0,js=performance.now())}function l_(){N.mode="over",un.releaseLock(),$n();const i=tr(N),t=Math.max(0,N.runs-N.startRuns),e=Math.max(0,N.balls-N.startBalls),n=F("overBadge");n&&(n.textContent=i.badge||"INNINGS OVER",n.classList.toggle("victory-badge",i.outcome==="won"),n.classList.toggle("wicket-badge",i.outcome!=="won")),F("overTitle").textContent=i.title||"INNINGS OVER",F("overSummary")&&(F("overSummary").textContent=i.summary||`Target ${N.target}`),F("finalRuns").textContent=`${N.runs}/${N.wickets}`,F("finalBalls").textContent=`${eo(N.balls)} / ${N.totalOvers} overs · Target ${N.target}`;const s=e?(t/e*6).toFixed(1):"0.0";F("finalStats").textContent=`${N.fours} fours · ${N.sixes} sixes · ${t} off ${e}b (RR ${s})`,F("overScreen").classList.remove("hidden")}F("menuPlayBtn")&&F("menuPlayBtn").addEventListener("click",()=>Ss("mode"));F("menuExhibitionBtn")&&F("menuExhibitionBtn").addEventListener("click",()=>Ss("overs"));F("menuHowToBtn")&&F("menuHowToBtn").addEventListener("click",()=>Ss("howto"));F("menuSettingsBtn")&&F("menuSettingsBtn").addEventListener("click",o_);F("closeSettingsBtn")&&F("closeSettingsBtn").addEventListener("click",a_);document.querySelectorAll("[data-menu-target]").forEach(i=>{i.addEventListener("click",()=>Ss(i.getAttribute("data-menu-target")||"home"))});F("ex2Btn")&&F("ex2Btn").addEventListener("click",()=>Zn("exhibition",2));F("ex5Btn")&&F("ex5Btn").addEventListener("click",()=>Zn("exhibition",5));F("ex10Btn")&&F("ex10Btn").addEventListener("click",()=>Zn("exhibition",10));F("scenarioBtn")&&F("scenarioBtn").addEventListener("click",()=>Zn("scenario"));F("playBtn")&&F("playBtn").addEventListener("click",()=>Zn());F("againBtn").addEventListener("click",()=>Zn());F("restartBtn").addEventListener("click",()=>Zn());F("changeModePauseBtn")&&F("changeModePauseBtn").addEventListener("click",()=>uo("mode"));F("changeModeOverBtn")&&F("changeModeOverBtn").addEventListener("click",()=>uo("mode"));F("startChaseBtn")&&F("startChaseBtn").addEventListener("click",iu);F("changeModeBriefBtn")&&F("changeModeBriefBtn").addEventListener("click",()=>uo("mode"));F("continueOverBtn")&&F("continueOverBtn").addEventListener("click",su);F("changeModeBreakBtn")&&F("changeModeBreakBtn").addEventListener("click",()=>uo("mode"));F("resumeBtn").addEventListener("click",ru);F("pauseBtn").addEventListener("click",i=>{i.stopPropagation(),er()});function fo(){const i=Zt.enabled,t=Math.round(Zt.volume*100);F("soundBtn")&&(F("soundBtn").textContent=i?"🔊":"🔇",F("soundBtn").setAttribute("title",i?"Mute Sound (M)":"Unmute Sound (M)"),F("soundBtn").setAttribute("aria-pressed",String(i))),F("soundSettingBtn")&&(F("soundSettingBtn").textContent=i?"🔊 ON":"🔇 MUTED",F("soundSettingBtn").classList.toggle("on",i),F("soundSettingBtn").classList.toggle("muted",!i),F("soundSettingBtn").setAttribute("aria-pressed",String(i))),F("volSlider")&&(F("volSlider").value=Zt.volume,F("volSlider").classList.toggle("is-muted",!i)),F("volV")&&(F("volV").textContent=i?`${t}%`:"MUTED")}function yl(){const i=Zt.toggleMute();it.audio.muted=!i,lo(),fo()}fo();F("soundBtn")&&F("soundBtn").addEventListener("click",i=>{i.stopPropagation(),yl()});F("soundSettingBtn")&&F("soundSettingBtn").addEventListener("click",i=>{i.stopPropagation(),yl()});F("volSlider")&&F("volSlider").addEventListener("input",()=>{const i=parseFloat(F("volSlider").value);Zt.setVolume(i),it.audio.volume=Zt.volume,Zt.volume>0&&!Zt.enabled?(Zt.setMuted(!1),it.audio.muted=!1):Zt.volume===0&&Zt.enabled&&(Zt.setMuted(!0),it.audio.muted=!0),lo(),fo()});const Ka=document.documentElement,Ja=Ka.requestFullscreen||Ka.webkitRequestFullscreen,th=document.exitFullscreen||document.webkitExitFullscreen,ou=()=>document.fullscreenElement||document.webkitFullscreenElement;function ja(){Ja&&(ou()?th&&Promise.resolve(th.call(document)).catch(()=>{}):Promise.resolve(Ja.call(Ka)).catch(()=>{}))}function Qa(){const i=!!ou();F("fullscreenBtn")&&F("fullscreenBtn").setAttribute("title",i?"Exit Fullscreen (F)":"Fullscreen (F)"),F("fsSettingBtn")&&(F("fsSettingBtn").textContent=i?"ON":"OFF",F("fsSettingBtn").classList.toggle("on",i))}Ja?(F("fullscreenBtn")&&F("fullscreenBtn").addEventListener("click",i=>{i.stopPropagation(),ja()}),F("fsSettingBtn")&&F("fsSettingBtn").addEventListener("click",i=>{i.stopPropagation(),ja()}),document.addEventListener("fullscreenchange",()=>{Qa(),Js()}),document.addEventListener("webkitfullscreenchange",()=>{Qa(),Js()})):(F("fullscreenBtn")&&(F("fullscreenBtn").style.display="none"),F("fsSettingRow")&&(F("fsSettingRow").style.display="none"));xl.addEventListener("click",()=>{N.mode==="playing"&&!di&&!un.locked&&un.requestLock()});un.onLockChange=i=>{di||!i&&N.mode==="playing"&&er()};window.addEventListener("blur",er);document.addEventListener("visibilitychange",()=>{document.hidden&&er()});window.addEventListener("keydown",i=>{(i.key==="p"||i.key==="P")&&(N.mode==="paused"?ru():er()),(i.key==="r"||i.key==="R")&&(N.mode==="over"||N.mode==="paused")&&Zn(),i.key==="Enter"&&N.mode==="over"&&Zn(),(i.key==="Enter"||i.key===" ")&&N.mode==="briefing"&&(i.preventDefault(),iu()),(i.key==="Enter"||i.key===" ")&&N.mode==="over_break"&&(i.preventDefault(),su()),(i.key==="m"||i.key==="M")&&yl(),(i.key==="f"||i.key==="F")&&ja()});document.addEventListener("touchmove",i=>{N.mode==="playing"&&i.preventDefault()},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());function au(){const i=it.control;for(const[t,e]of[["mouseSens","mouseSensitivity"],["joySens","joystickSensitivity"],["resp","responsiveness"]])F(t).value=i[e],F(t+"V").textContent=i[e].toFixed(2);F("joyMode")&&(F("joyMode").value=i.showJoystick||"auto"),fo(),Qa()}for(const[i,t]of[["mouseSens","mouseSensitivity"],["joySens","joystickSensitivity"],["resp","responsiveness"]])F(i).addEventListener("input",()=>{it.control[t]=parseFloat(F(i).value),F(i+"V").textContent=it.control[t].toFixed(2),lo()});F("joyMode")&&F("joyMode").addEventListener("change",()=>{it.control.showJoystick=F("joyMode").value,lo(),$n()});const Qo=new P(it.camera.position.x,it.camera.position.y,it.camera.position.z),c_=it.camera.pitchDeg*Math.PI/180,zr=new P,ta=new P,ea=new Ze,eh=new Ze,nh=new le,h_=new P(0,1,0),ke=new P;function u_(i,t){if(N.mode==="menu"){Xn.visible=!1,fi.hide();const n=t*.14,s=26+6*Math.sin(t*.23);We.position.set(Math.sin(n)*s,7.5+2.2*Math.cos(t*.19),-10.5+Math.cos(n)*s*.75),zr.set(0,1.4,-10),We.lookAt(zr);return}Wt.shake*=Math.exp(-9*i),Wt.kick*=Math.exp(-12*i);const e=Wt.shake*.012;if(ta.set(Qo.x+e*Math.sin(t*91.3),Qo.y+e*Math.sin(t*77.1+1.3)-Wt.kick*.01,Qo.z+Wt.kick*.015),We.rotation.order="YXZ",We.rotation.set(c_+e*.6*Math.sin(t*63.7),0,e*.4*Math.sin(t*57.9)),ea.copy(We.quaternion),Wt.follow){Wt.hitTime+=i;const n=ke.x,s=ke.z- -1.22,r=Math.hypot(n,s);if(r>1.2){const f=1-Math.exp(-6*i);Wt.dirX+=(n/r-Wt.dirX)*f,Wt.dirZ+=(s/r-Wt.dirZ)*f;const h=Math.hypot(Wt.dirX,Wt.dirZ)||1;Wt.dirX/=h,Wt.dirZ/=h}const o=Wt.hitTime>.05?Math.min(1,(Wt.hitTime-.05)/.38):0;Wt.zoom+=(o-Wt.zoom)*(1-Math.exp(-9*i));const a=7.2,l=.34,c=5+.14*Math.min(r,50)+.3*Math.max(0,ke.y);Wt.zoomPos.set(-Wt.dirX*a+n*l,c,-1.22-Wt.dirZ*a+s*l),zr.set(ke.x+se.ball.vel.x*.08,Math.max(.25,ke.y*.65),ke.z+se.ball.vel.z*.08),Wt.lookPos.lerp(zr,1-Math.exp(-14*i)),We.position.lerpVectors(ta,Wt.zoomPos,Wt.zoom),nh.lookAt(We.position,Wt.lookPos,h_),eh.setFromRotationMatrix(nh),We.quaternion.slerpQuaternions(ea,eh,Wt.zoom);const u=Wt.zoom<.22;Xn.visible=u}else Wt.zoom*=Math.exp(-10*i),We.position.copy(ta),We.quaternion.copy(ea),Xn.visible=!0}function f_(i,t,e){se.bat.poseAt(i,Xn.position,Xn.quaternion),fi.update(t,e);const n=Math.max(0,N.runupTime);N.runup?jh(n,N.runup,Ai):Object.assign(Ai,{x:.42,y:0,z:-30,lean:0,armR:0,armL:0,legL:0,legR:0,kneeL:0,kneeR:0}),tu.apply(Ai),eu.update(se.fielding,t,e);const s=se.ball;se.fielding&&se.fielding.heldBallPos?ke.copy(se.fielding.heldBallPos):s.active?(ke.lerpVectors(s.prevPos,s.pos,i),Za.quaternion.copy(s.orientation),N.phase!=="runup"&&xs.push(ke)):N.phase==="runup"&&Ai.hand?ke.copy(Ai.hand):ke.set(0,-10,0),Za.position.copy(ke),ks.position.set(ke.x,.012,ke.z);const r=Math.max(0,ke.y),o=ks.userData.disc,a=ks.userData.ring;if(o&&(o.material.opacity=Math.max(.1,.5-r*.08),o.scale.setScalar(1+r*.25)),a&&(a.material.opacity=N.hitThisBall?.78:0,a.scale.setScalar(1+Math.min(2.5,Wt.zoom*1.6))),ks.visible=ke.y>-1,rs.anim)rs.setOpacity(1);else{const l=Qe.lerp(.35,1,Math.min(1,Wt.zoom*2.5));rs.setOpacity(l)}rs.update(t),_l.update(t),N.hitThisBall&&se.ball.active&&se.ball.vel.lengthSq()>484&&(N.emberTimer-=t,N.emberTimer<=0&&(Xe.ballFlightEmber(ke,se.ball.vel),N.emberTimer=.028)),Xs.update(Xn,t,Xn.visible&&N.mode==="playing"),bi.update(t),Xe.update(t),ho.update(e),u_(t,e),Ii.render(rn,We)}let js=performance.now(),ai=0;const ns=it.physics.dt;function lu(i){requestAnimationFrame(lu);let t=(i-js)/1e3;if(js=i,t>.1&&(t=.1),qr>0&&(qr-=t,qr<=0&&F("message").classList.remove("show")),N.hitFreeze>0&&(N.hitFreeze-=t,t=0),N.mode==="playing"){un.applyTo(se.bat,N.phase==="result",t),di||jx(un.locked?"":"Click to take guard (locks the mouse)"),ai+=t;let e=Math.floor(ai/ns);e>it.physics.maxStepsPerFrame&&(e=it.physics.maxStepsPerFrame,ai=e*ns);for(let n=0;n<e;n++)Qc.lerpVectors($a,se.bat.target,(n+1)/e),i_(ns,Qc);e>0&&$a.copy(se.bat.target),ai-=e*ns}else(N.mode==="menu"||N.mode==="briefing")&&se.bat.step(ns,se.bat.target);f_(N.mode==="playing"?ai/ns:1,t,i/1e3)}requestAnimationFrame(lu);window.__cricket={world:se,G:N,CONFIG:it};

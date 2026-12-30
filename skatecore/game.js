(()=>{var Ud=0,Sh=1,Fd=2;var gs=1,Od=2,hr=3,Hi=0,$e=1,Sn=2,xs=0,ur=1,Gi=2,wh=3,Th=4,tl=5;var _s=100,Bd=101,zd=102,kd=103,Vd=104,Hd=200,el=201,Gd=202,Wd=203,Eh=204,ua=205,qd=206,Xd=207,Yd=208,$d=209,Zd=210,Jd=211,jd=212,Qd=213,Kd=214,bo=0,So=1,wo=2,Zs=3,To=4,Eo=5,Ao=6,Ro=7,Ah=0,tf=1,ef=2,oi=0,Rh=1,Ch=2,Ph=3,da=4,Ih=5,Lh=6,Dh=7,hh="attached",nf="detached",Nh=300,wi=301,Wi=302,fa=303,pa=304,Js=1e3,ni=1001,Co=1002,Re=1003,nl=1004;var Uh=1005;var xn=1006,sf=1007;var Ti=1008;var wn=1009,Fh=1010,Oh=1011,dr=1012,il=1013,Zn=1014,Cn=1015,Pn=1016,sl=1017,rl=1018,ys=1020,Bh=35902,zh=35899,kh=1021,Vh=1022,Fn=1023,si=1026,li=1027,Hh=1028,al=1029,qi=1030,ol=1031;var ll=1033,ma=33776,ga=33777,xa=33778,_a=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ya=37490,_l=37491,yl=37808,vl=37809,Ml=37810,bl=37811,Sl=37812,wl=37813,Tl=37814,El=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,va=36285,Bl=36286;var Fr=2300,Po=2301,yo=2302,uh=2303,dh=2400,fh=2401,ph=2402;var rf=3200;var zl=0,af=1,Ei="",Fe="srgb",Or="srgb-linear",Br="linear",me="srgb";var vo=7680;var of=519,lf=512,cf=513,hf=514,Gh=515,uf=516,df=517,Wh=518,qh=519,Xh=35044;var Yh="300 es",Un=2e3,js=2001;function Zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jp.Float16Array=Float16Array);function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=Qs("canvas");return i.style.display="block",i}var Zu={},Ks=null;function zr(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=pf(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=pf(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in Zu||(Zu[t]=!0,Nt(...i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gf={[bo]:bo,[wo]:Ao,[To]:To,[Zs]:Eo,[So]:So,[Ao]:wo,[Ro]:Ro,[Eo]:Zs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Io=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Qp(i,t){return(i%t+t)%t}function Bc(i,t,e){return(1-e)*i+e*t}function kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qh=class Qh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var Ct=Qh,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==p||h!==x){let m=l*d+c*p+h*x+u*_;m<0&&(d=-d,p=-p,x=-x,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+d*o,c=c*g+p*o,h=h*g+x*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+x*o,u=u*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*d,t[e+1]=l*x+h*d+c*u-o*p,t[e+2]=c*x+h*p+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var B=Kh,zc=new B,Ju=new _n,tu=class tu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],_=s[0],m=s[3],g=s[6],S=s[1],T=s[4],b=s[7],M=s[2],y=s[5],f=s[8];return r[0]=a*_+o*S+l*M,r[3]=a*m+o*T+l*y,r[6]=a*g+o*b+l*f,r[1]=c*_+h*S+u*M,r[4]=c*m+h*T+u*y,r[7]=c*g+h*b+u*f,r[2]=d*_+p*S+x*M,r[5]=d*m+p*T+x*y,r[8]=d*g+p*b+x*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var qt=tu,kc=new qt,ju=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var re=Kp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Qs("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var em=0,Hc=new B,rn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=xn,a=Ti,o=Fn,l=wn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Xi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Nh;rn.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(p+1)/2,M=(g+1)/2,y=(h+d)/4,f=(u+_)/4,v=(x+m)/4;return T>b&&T>M?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=f/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=v/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=f/r,s=v/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var le=eu,Do=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,x,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,x,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=x,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,x=c*h,_=c*u;e[0]=d+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,x=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(n,Tn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(n,Tn)),Ii.normalize(),za.crossVectors(Tn,Ii),s[0]=Ii.x,s[4]=za.x,s[8]=Tn.x,s[1]=Ii.y,s[5]=za.y,s[9]=Tn.y,s[2]=Ii.z,s[6]=za.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],_=n[6],m=n[10],g=n[14],S=n[3],T=n[7],b=n[11],M=n[15],y=s[0],f=s[4],v=s[8],C=s[12],R=s[1],P=s[5],L=s[9],w=s[13],N=s[2],F=s[6],O=s[10],k=s[14],Y=s[3],q=s[7],J=s[11],ct=s[15];return r[0]=a*y+o*R+l*N+c*Y,r[4]=a*f+o*P+l*F+c*q,r[8]=a*v+o*L+l*O+c*J,r[12]=a*C+o*w+l*k+c*ct,r[1]=h*y+u*R+d*N+p*Y,r[5]=h*f+u*P+d*F+p*q,r[9]=h*v+u*L+d*O+p*J,r[13]=h*C+u*w+d*k+p*ct,r[2]=x*y+_*R+m*N+g*Y,r[6]=x*f+_*P+m*F+g*q,r[10]=x*v+_*L+m*O+g*J,r[14]=x*C+_*w+m*k+g*ct,r[3]=S*y+T*R+b*N+M*Y,r[7]=S*f+T*P+b*F+M*q,r[11]=S*v+T*L+b*O+M*J,r[15]=S*C+T*w+b*k+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],_=t[7],m=t[11],g=t[15],S=l*p-c*d,T=o*p-c*u,b=o*d-l*u,M=a*p-c*h,y=a*d-l*h,f=a*u-o*h;return e*(_*S-m*T+g*b)-n*(x*S-m*M+g*y)+s*(x*T-_*M+g*f)-r*(x*b-_*y+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],_=t[13],m=t[14],g=t[15],S=e*o-n*a,T=e*l-s*a,b=e*c-r*a,M=n*l-s*o,y=n*c-r*o,f=s*c-r*l,v=h*_-u*x,C=h*m-d*x,R=h*g-p*x,P=u*m-d*_,L=u*g-p*_,w=d*g-p*m,N=S*w-T*L+b*P+M*R-y*C+f*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(o*w-l*L+c*P)*F,t[1]=(s*L-n*w-r*P)*F,t[2]=(_*f-m*y+g*M)*F,t[3]=(d*y-u*f-p*M)*F,t[4]=(l*R-a*w-c*C)*F,t[5]=(e*w-s*R+r*C)*F,t[6]=(m*b-x*f-g*T)*F,t[7]=(h*f-d*b+p*T)*F,t[8]=(a*L-o*R+c*v)*F,t[9]=(n*R-e*L-r*v)*F,t[10]=(x*y-_*b+g*S)*F,t[11]=(u*b-h*y-p*S)*F,t[12]=(o*C-a*P-l*v)*F,t[13]=(e*P-n*C+s*v)*F,t[14]=(_*T-x*M-m*S)*F,t[15]=(h*M-u*T+d*S)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,x=r*u,_=a*h,m=a*u,g=o*u,S=l*c,T=l*h,b=l*u,M=n.x,y=n.y,f=n.z;return s[0]=(1-(_+g))*M,s[1]=(p+b)*M,s[2]=(x-T)*M,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(d+g))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(x+T)*f,s[9]=(m-S)*f,s[10]=(1-(d+_))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Un)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Un)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ko.prototype.isMatrix4=!0;var Ht=Ko,Is=new B,Hn=new Ht,nm=new B(0,0,0),im=new B(1,1,1),Ii=new B,za=new B,Tn=new B,Ku=new Ht,td=new _n,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,ed=new B,Ls=new _n,mi=new Ht,ka=new B,Er=new B,rm=new B,am=new _n,nd=new B(1,0,0),id=new B(0,1,0),sd=new B(0,0,1),rd={type:"added"},om={type:"removed"},Ds={type:"childadded",child:null},Gc={type:"childremoved",child:null},Wc=!0,qc=!0,Ye=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Yn,n=new _n,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new qt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Er,ka,this.up):mi.lookAt(ka,Er,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(mi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};Ye.DEFAULT_UP=new B(0,1,0);var ye=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Qp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return re.workingToColorSpace(nn.copy(this),t),Math.round(ne(nn.r*255,0,255))*65536+Math.round(ne(nn.g*255,0,255))*256+Math.round(ne(nn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Fe){re.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(rs),Gn.s===0&&(Gn.h=rs.h),rs.s===0&&(rs.h=Gn.h);let n=Bc(Gn.h,rs.h,e),s=Bc(Gn.s,rs.s,e),r=Bc(Gn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ot;Ot.NAMES=yf;var Hr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new B,gi=new B,Yc=new B,xi=new B,Ns=new B,Us=new B,ad=new B,$c=new B,Zc=new B,Jc=new B,jc=new le,Qc=new le,Kc=new le,nr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),gi.subVectors(n,e),Yc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(gi),l=Wn.dot(Yc),c=gi.dot(gi),h=gi.dot(Yc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jc.setScalar(0),Qc.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),gi.subVectors(t,e),Wn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),$c.subVectors(t,n);let l=Ns.dot($c),c=Us.dot($c);if(l<=0&&c<=0)return e.copy(n);Zc.subVectors(t,s);let h=Ns.dot(Zc),u=Us.dot(Zc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ns,a);Jc.subVectors(t,r);let p=Ns.dot(Jc),x=Us.dot(Jc);if(x>=0&&p<=x)return e.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Us,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return ad.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(ad,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Ha.subVectors(this.max,Ar),Fs.subVectors(t.a,Ar),Os.subVectors(t.b,Ar),Bs.subVectors(t.c,Ar),!th(cm,Fs,Os,Bs,Ha)))return!1;Li.subVectors(Os,Fs),Di.subVectors(Bs,Os),as.subVectors(Fs,Bs);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-as.z,as.y,Li.z,0,-Li.x,Di.z,0,-Di.x,as.z,0,-as.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-as.y,as.x,0];return th(e,Fs,Os,Bs,Ha)?(Ga.crossVectors(Li,Di),e=[Ga.x,Ga.y,Ga.z],th(e,Fs,Os,Bs,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Va=new $n,Fs=new B,Os=new B,Bs=new B,Li=new B,Di=new B,as=new B,Ar=new B,Ha=new B,Ga=new B,os=new B,cm=[1,0,0,0,1,0,0,0,1];function th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ue=new B,Wa=new Ct,hm=0,de=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var Gr=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=new $n,Rr=new B,eh=new B,Mi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(eh)),this.expandByPoint(Rr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,Nn=new Ht,nh=new Ye,zs=new B,En=new $n,Cr=new $n,ti=new B,qa=new B,Xa=new B,be=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?Wr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,En.min),Xa.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(En.min,Cr.min),Xa.addVectors(En.max,Cr.max),En.expandByPoint(qa),En.expandByPoint(Xa)):(En.expandByPoint(Cr.min),En.expandByPoint(Cr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(t,c),ti.add(zs)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let h=new B,u=new B,d=new B,p=new Ct,x=new Ct,_=new Ct,m=new B,g=new B;function S(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),x.sub(p),_.sub(p);let L=1/(x.x*_.y-_.x*x.y);isFinite(L)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(L),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(L),o[C].add(m),o[R].add(m),o[P].add(m),l[C].add(g),l[R].add(g),l[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,R=T.length;C<R;++C){let P=T[C],L=P.start,w=P.count;for(let N=L,F=Math.min(t.count,L+w);N<F;N+=3)S(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new B,M=new B,y=new B,f=new B;function v(C){y.fromBufferAttribute(s,C),f.copy(y);let R=o[C];b.copy(R),b.sub(y.multiplyScalar(y.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),M.crossVectors(f,R);let L=M.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,R=n.count;C<R;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let g=0;g<h;g++)d[x++]=c[p++]}return new de(d,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function od(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new B,qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.data.array)}},ih=new B,fm=new B,pm=new qt,Xn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ih.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=ur,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=ua,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ui=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Pr=new B,Vs=new B,Hs=new B,Gs=new Ct,Ir=new Ct,vf=new Ht,Ya=new B,Lr=new B,$a=new B,ld=new Ct,sh=new Ct,cd=new Ct,us=class extends Ye{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uo(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new qr(n,3,0,!1)),ks.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Za(Ya.set(-.5,-.5,0),Hs,a,Vs,s,r),Za(Lr.set(.5,-.5,0),Hs,a,Vs,s,r),Za($a.set(.5,.5,0),Hs,a,Vs,s,r),ld.set(0,0),sh.set(1,0),cd.set(1,1);let o=t.ray.intersectTriangle(Ya,Lr,$a,!1,Pr);if(o===null&&(Za(Lr.set(-.5,.5,0),Hs,a,Vs,s,r),sh.set(0,1),o=t.ray.intersectTriangle(Ya,$a,Lr,!1,Pr),o===null))return;let l=t.ray.origin.distanceTo(Pr);l<t.near||l>t.far||e.push({distance:l,point:Pr.clone(),uv:nr.getInterpolation(Pr,Ya,Lr,$a,ld,sh,cd,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Za(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Gs.x-s*Gs.y,Ir.y=s*Gs.x+r*Gs.y):Ir.copy(Gs),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(vf)}var yi=new B,rh=new B,Ja=new B,ja=new B,ir=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=ja.dot(this.direction),l=-ja.dot(Ja),c=ja.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(Ja,d),p}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,x=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,S=n.y-a.y,T=n.z-a.z,b=Math.abs(l),M=Math.abs(c),y=Math.abs(h),f,v,C,R,P,L,w,N,F,O,k,Y;if(b>=M&&b>=y?(C=l,L=u,F=x,Y=g,l>=0?(f=c,v=h,R=d,P=p,w=_,N=m,O=S,k=T):(f=h,v=c,R=p,P=d,w=m,N=_,O=T,k=S)):M>=y?(C=c,L=d,F=_,Y=S,c>=0?(f=h,v=l,R=p,P=u,w=m,N=x,O=T,k=g):(f=l,v=h,R=u,P=p,w=x,N=m,O=g,k=T)):(C=h,L=p,F=m,Y=T,h>=0?(f=l,v=c,R=u,P=d,w=x,N=_,O=g,k=S):(f=c,v=l,R=d,P=u,w=_,N=x,O=S,k=g)),C===0)return null;let q=f/C,J=v/C,ct=1/C,bt=R-q*L,St=P-J*L,W=w-q*F,st=N-J*F,xt=O-q*Y,Tt=k-J*Y,rt=xt*st-Tt*W,it=bt*Tt-St*xt,Yt=W*St-st*bt;if(s){if(rt<0||it<0||Yt<0)return null}else if((rt<0||it<0||Yt<0)&&(rt>0||it>0||Yt>0))return null;let Rt=rt+it+Yt;if(Rt===0)return null;let Gt=ct*(rt*L+it*F+Yt*Y);return(Rt>0?Gt<0:Gt>0)?null:this.at(Gt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hd=new Ht,ls=new ir,Qa=new Mi,ud=new B,Ka=new B,to=new B,eo=new B,dd=new B,fd=new B,pd=new B,no=new Ct,io=new Ct,so=new Ct,ah=new le,ro=new le,md=new B,ao=new B,Ut=class extends Ye{constructor(t=new be,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ah.fromBufferAttribute(a[c],e),o?ro.addScaledVector(ah,u):ro.addScaledVector(ah.sub(n),u))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Qa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Qa,ud)===null||ls.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(hd.copy(r).invert(),ls.copy(t.ray).applyMatrix4(hd),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,M=T;b<M;b+=3){let y=o.getX(b),f=o.getX(b+1),v=o.getX(b+2);s=oo(this,g,t,n,c,h,u,y,f,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,g=_;m<g;m+=3){let S=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=oo(this,a,t,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,M=T;b<M;b+=3){let y=b,f=b+1,v=b+2;s=oo(this,g,t,n,c,h,u,y,f,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,g=_;m<g;m+=3){let S=m,T=m+1,b=m+2;s=oo(this,a,t,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",c,eo);let h=gm(i,t,e,n,Ka,to,eo,md);if(h){let u=new B;nr.getBarycoord(md,Ka,to,eo,u),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),h.uv=new Ct().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),h.uv1=new Ct().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),a&&(i.getVertexAttribute("normal",o,dd),i.getVertexAttribute("normal",l,fd),i.getVertexAttribute("normal",c,pd),h.normal=new B().addScaledVector(dd,u.x).addScaledVector(fd,u.y).addScaledVector(pd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};nr.getNormal(Ka,to,eo,d.normal),h.face=d,h.barycoord=u}return h}var Dr=new le,gd=new le,xd=new le,_d=new le,Nr=new le,lo=new B,oh=new Mi,yd=new Ht,lh=new ir,Xr=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),t.ray.intersectsSphere(oh)!==!1&&(yd.copy(s).invert(),lh.copy(t.ray).applyMatrix4(yd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Nr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Nr),n.x=Nr.x,n.y=Nr.y,n.z=Nr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,t),xd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Dr.copy(e),e.set(0,0,0,0)):(Dr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=xd.getComponent(r);if(a!==0){let o=gd.getComponent(r);_d.copy(Dr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(_d,a)}}return e.isVector4&&(e.w=Dr.w),e.applyMatrix4(this.bindMatrixInverse)}},sr=class extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yr=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,h=Re,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new Ht,xm=new Ht,$r=class i{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:xm;vd.multiplyMatrices(o,e[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Yr(e,t,t,Fn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Nt("Skeleton: No bone found with UUID:",r),a=new sr),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}};var cs=new Mi,_m=new Ct(.5,.5),co=new B,Oi=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],x=r[8],_=r[9],m=r[10],g=r[11],S=r[12],T=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,g-x,M-S).normalize(),s[1].setComponents(c+a,p+h,g+x,M+S).normalize(),s[2].setComponents(c+o,p+u,g+_,M+T).normalize(),s[3].setComponents(c-o,p-u,g-_,M-T).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,g-m,M-b).normalize();else if(s[4].setComponents(c-l,p-d,g-m,M-b).normalize(),e===Un)s[5].setComponents(c+l,p+d,g+m,M+b).normalize();else if(e===js)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=_m.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new Ht,Fo=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oo=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bd=new Ht,mh=new ir,ho=new Mi,uo=new B,Zr=class extends Ye{constructor(t=new be,e=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;bd.copy(s).invert(),mh.copy(t.ray).applyMatrix4(bd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,_=p;x<_;x++){let m=c.getX(x);uo.fromBufferAttribute(u,m),Sd(uo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,_=p;x<_;x++)uo.fromBufferAttribute(u,x),Sd(uo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sd(i,t,e,n,s,r,a){let o=mh.distanceSqToPoint(i);if(o<e){let l=new B;mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends rn{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends rn{constructor(t,e,n=Zn,s,r,a,o=Re,l=Re,c,h=si,u=1){if(h!==si&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Si{constructor(t,e=Zn,n=wi,s,r,a=Re,o=Re,l,c=si){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function x(_,m,g,S,T,b,M,y,f,v,C){let R=b/f,P=M/v,L=b/2,w=M/2,N=y/2,F=f+1,O=v+1,k=0,Y=0,q=new B;for(let J=0;J<O;J++){let ct=J*P-w;for(let bt=0;bt<F;bt++){let St=bt*R-L;q[_]=St*S,q[m]=ct*T,q[g]=N,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=y>0?1:-1,h.push(q.x,q.y,q.z),u.push(bt/f),u.push(1-J/v),k+=1}}for(let J=0;J<v;J++)for(let ct=0;ct<f;ct++){let bt=d+ct+F*J,St=d+ct+F*(J+1),W=d+(ct+1)+F*(J+1),st=d+(ct+1)+F*J;l.push(bt,St,st),l.push(St,W,st),Y+=6}o.addGroup(p,Y,C),p+=Y,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mn=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,_=[],m=n/2,g=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function S(){let b=new B,M=new B,y=0,f=(e-t)/n;for(let v=0;v<=r;v++){let C=[],R=v/r,P=R*(e-t)+t;for(let L=0;L<=s;L++){let w=L/s,N=w*l+o,F=Math.sin(N),O=Math.cos(N);M.x=P*F,M.y=-R*n+m,M.z=P*O,u.push(M.x,M.y,M.z),b.set(F,f,O).normalize(),d.push(b.x,b.y,b.z),p.push(w,1-R),C.push(x++)}_.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let R=_[C][v],P=_[C+1][v],L=_[C+1][v+1],w=_[C][v+1];(t>0||C!==0)&&(h.push(R,P,w),y+=3),(e>0||C!==r-1)&&(h.push(P,L,w),y+=3)}c.addGroup(g,y,0),g+=y}function T(b){let M=x,y=new Ct,f=new B,v=0,C=b===!0?t:e,R=b===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),x++;let P=x;for(let L=0;L<=s;L++){let N=L/s*l+o,F=Math.cos(N),O=Math.sin(N);f.x=C*O,f.y=m*R,f.z=C*F,u.push(f.x,f.y,f.z),d.push(0,R,0),y.x=F*.5+.5,y.y=O*.5*R+.5,p.push(y.x,y.y),x++}for(let L=0;L<s;L++){let w=M+L,N=P+L;b===!0?h.push(N,N+1,w):h.push(N+1,N,w),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class i extends Mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let T=new B,b=new B,M=new B;for(let y=0;y<e.length;y+=3)p(e[y+0],T),p(e[y+1],b),p(e[y+2],M),l(T,b,M,S)}function l(S,T,b,M){let y=M+1,f=[];for(let v=0;v<=y;v++){f[v]=[];let C=S.clone().lerp(b,v/y),R=T.clone().lerp(b,v/y),P=y-v;for(let L=0;L<=P;L++)L===0&&v===y?f[v][L]=C:f[v][L]=C.clone().lerp(R,L/P)}for(let v=0;v<y;v++)for(let C=0;C<2*(y-v)-1;C++){let R=Math.floor(C/2);C%2===0?(d(f[v][R+1]),d(f[v+1][R]),d(f[v][R])):(d(f[v][R+1]),d(f[v+1][R+1]),d(f[v+1][R]))}}function c(S){let T=new B;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(S),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let S=new B;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let b=m(S)/2/Math.PI+.5,M=g(S)/Math.PI+.5;a.push(b,1-M)}x(),u()}function u(){for(let S=0;S<a.length;S+=6){let T=a[S+0],b=a[S+2],M=a[S+4],y=Math.max(T,b,M),f=Math.min(T,b,M);y>.9&&f<.1&&(T<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),M<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,T){let b=S*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function x(){let S=new B,T=new B,b=new B,M=new B,y=new Ct,f=new Ct,v=new Ct;for(let C=0,R=0;C<r.length;C+=9,R+=6){S.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),y.set(a[R+0],a[R+1]),f.set(a[R+2],a[R+3]),v.set(a[R+4],a[R+5]),M.copy(S).add(T).add(b).divideScalar(3);let P=m(M);_(y,R+0,S,P),_(f,R+2,T,P),_(v,R+4,b,P)}}function _(S,T,b,M){M<0&&S.x===1&&(a[T]=S.x-1),b.x===0&&b.z===0&&(a[T]=M/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function ym(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let p=i[d],x=i[d+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function Mf(i,t,e,n,s){let r;if(s===Um(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wd(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ea(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Ae(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Cm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mm(i,n,s,r):vm(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bm(fs(i),t),Kr(i,t,e,n,s,r,2)):a===2&&Sm(i,t,e,n,s,r):Kr(fs(i),t,e,n,s,r,1);break}}}function vm(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&Ur(s,o,r,l,a,c,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Mm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),x=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=gh(p,x,t,e,n),S=gh(_,m,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=S;){if(T.x>=p&&T.x<=_&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&Ur(o,h,l,u,c,d,T.x,T.y)&&Ae(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&Ur(o,h,l,u,c,d,b.x,b.y)&&Ae(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=_&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&Ur(o,h,l,u,c,d,T.x,T.y)&&Ae(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&Ur(o,h,l,u,c,d,b.x,b.y)&&Ae(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Sf(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function Sm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lm(a,o)){let l=wf(a,o);a=fs(a,a.next),l=fs(l,l.next),Kr(a,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Im(c))}s.sort(Tm);for(let r=0;r<s.length;r++)e=Em(s[r],e);return e}function Tm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Em(i,t){let e=Am(i,t);if(!e)return t;let n=wf(e,i);return fs(n,n.next),fs(e,e.next)}function Am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Rm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Rm(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function Cm(i,t,e,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pm(s)}function Pm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Im(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bf(i,t,e,n,s,r,a,o)}function Lm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dm(i,t)&&(ta(i,t)&&ta(t,i)&&Nm(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||rr(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Sf(i,t,e,n){let s=po(Ae(i,t,e)),r=po(Ae(i,t,n)),a=po(Ae(e,n,i)),o=po(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&fo(i,e,t)||r===0&&fo(i,n,t)||a===0&&fo(e,i,n)||o===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function Nm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wf(i,t){let e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Um(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _h=class{static triangulate(t,e,n=2){return ym(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Ed(n,t);let a=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ed(n,e[l]);let o=_h.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var na=class i extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ia=class i extends be{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,d=new Ct,p=new B,x=new B,_=new B,m=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(x)}for(let S=0;S<=e;S++){let T=n+S*h*s,b=Math.sin(T),M=Math.cos(T);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*b,u.y=t[y].y,u.z=t[y].x*M,a.push(u.x,u.y,u.z),d.x=S/e,d.y=y/(t.length-1),o.push(d.x,d.y);let f=l[3*y+0]*b,v=l[3*y+1],C=l[3*y+0]*M;c.push(f,v,C)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){let b=T+S*t.length,M=b,y=b+t.length,f=b+t.length+1,v=b+1;r.push(M,y,v),r.push(f,v,y)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ms=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],x=[],_=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let T=0;T<c;T++){let b=T*u-r;x.push(b,-S,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,b=S+c*(g+1),M=S+1+c*(g+1),y=S+1+c*g;p.push(T,b,y),p.push(b,M,y)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var an=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,p=[],x=[],_=[],m=[];for(let g=0;g<=n;g++){let S=[],T=g/n,b=a+T*o,M=t*Math.cos(b),y=Math.sqrt(t*t-M*M),f=0;g===0&&a===0?f=.5/e:g===n&&l===Math.PI&&(f=-.5/e);for(let v=0;v<=e;v++){let C=v/e,R=s+C*r;u.x=-y*Math.cos(R),u.y=M,u.z=y*Math.sin(R),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+f,1-T),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let T=h[g][S+1],b=h[g][S],M=h[g+1][S],y=h[g+1][S+1];(g!==0||a>0)&&p.push(T,b,y),(g!==n-1||l<Math.PI)&&p.push(b,M,y)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ar=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,p=new B,x=new B;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let S=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(S),p.y=(t+e*Math.cos(m))*Math.sin(S),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),x.subVectors(p,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,S=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(g,S,b),l.push(S,T,b)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Tf={clone:vs,merge:on},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ko=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-n;break;case ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,l=2*n-e;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,g=-d*m+2*d*_-d*x,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,T=(-1-p)*m+(1.5+p)*_+.5*x,b=p*m-p*_;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+S*a[c+M]+T*a[l+M]+b*a[u+M];return r}},Go=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),_=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*x;return r}let d=o*2,p=t-1;for(let x=0;x!==o;++x){let _=a[c+x],m=a[l+x],g=p*d+x*2,S=u[g],T=u[g+1],b=t*d+x*2,M=h[b],y=h[b+1],f=km(n,e,S,M,s);r[x]=Ef(f,_,T,y,m)}return r}};function Ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function km(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),mo(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;mo(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;mo(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Po;var zi=class extends Rn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="color";var Yo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var $o=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Pd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new Jo,or=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,jo=class extends or{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=qs.get(a);u===void 0&&(u=[],qs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Qs("img");function l(){h(),e&&e(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}qs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Mo.remove(`image:${t}`);let d=qs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}qs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ra=class extends or{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new jo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},lr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new Ht,Id=new B,Ld=new B,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new B,xo=new _n,ei=new B,la=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new B,Dd=new Ct,Nd=new Ct,sn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Nd),e.subVectors(Nd,Dd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yh=class extends oa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ca=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends oa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=-90,Ys=1,Vi=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Xs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new sn(Xs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new sn(Xs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new sn(Xs,Ys,t,e);o.layers=this.layers,this.add(o);let l=new sn(Xs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new sn(Xs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Qo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",Vm=new RegExp("["+Zh+"]","g"),Jh="[^"+Zh+"]",Hm="[^"+Zh.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Wm=/(WCOD+)?/.source.replace("WCOD",Hm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),Ym=new RegExp("^"+Gm+Wm+qm+Xm+"$"),$m=["material","materials","bones","map"],_o=["__proto__","constructor","prototype"],Mh=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_o.includes(n)||_o.includes(e.objectIndex)||_o.includes(s)||_o.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Mh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var nu=class nu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nu.prototype.isMatrix2=!0;var bh=nu;function jh(i,t,e,n){let s=Zm(n);switch(e){case kh:return i*t;case Hh:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case ya:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(i){switch(i){case wn:case Fh:return{byteLength:1,components:1};case dr:case Oh:case Pn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Zn:case il:case Cn:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let _=d[p],m=d[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,_=d.length;x<_;x++){let m=d[x];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ANISOTROPY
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform float backgroundBlurriness;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,gx=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Qm,alphahash_pars_fragment:Km,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:y0,color_vertex:v0,common:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:I0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:Y0,lights_physical_fragment:$0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:yg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:wg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:Bg,skinning_vertex:zg,skinnormal_vertex:kg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Wg,transmission_fragment:qg,transmission_pars_fragment:Xg,uv_pars_fragment:Yg,uv_pars_vertex:$g,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:jg,background_frag:Qg,backgroundCube_vert:Kg,backgroundCube_frag:tx,cube_vert:ex,cube_frag:nx,depth_vert:ix,depth_frag:sx,distance_vert:rx,distance_frag:ax,equirect_vert:ox,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:xx,meshnormal_frag:_x,meshphong_vert:yx,meshphong_frag:vx,meshphysical_vert:Mx,meshphysical_frag:bx,meshtoon_vert:Sx,meshtoon_frag:wx,points_vert:Tx,points_frag:Ex,shadow_vert:Ax,shadow_frag:Rx,sprite_vert:Cx,sprite_frag:Px},Ms=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:xs});r.uniforms.tEquirect.value=e;let a=new Ut(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=xn),new Vi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new Ut(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,t,e){return new Ms(i,{minFilter:Ti,generateMipmaps:t,type:Pn,colorSpace:Or,depthBuffer:e})}function mr(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:$e,blending:xs,depthTest:!1,depthWrite:!1})}function Rf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ix=256,Pf=256,Lx=512,ru=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kl(6/r),16),Ix),o=Math.min(2*a,Pf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kl(s),Pf),Lx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dx(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},hi={basic:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:on([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:on([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:on([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:on([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:on([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:on([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:on([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:on([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:on([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:on([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};hi.physical={uniforms:on([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Hl={r:0,b:0,g:0},Nx=new Ht,Jf=new qt;Jf.set(-1,0,0,0,1,0,0,0,1);function Ux(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,x=null;function _(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let f=y.mapping;(f===wi||f===Wi||f===fa||f===pa)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(M):y=t.get(y)}return y}function m(M){let y=M.background,f=p.get(M);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(M,f));let v=M.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==v){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new ru(i)),f.renderTarget=x.fromTexture(y,v,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function g(M){let y=!1,f=_(M);f===null?T(a,o):f&&f.isColor&&(T(f,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,y){let f=_(y);f&&f.isCubeTexture?(c===void 0&&(c=new Ut(new vn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:vs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=re.getTransfer(f.colorSpace)!==me,(h!==f||u!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ut(new ms(2,2),new bn({name:"BackgroundMaterial",uniforms:vs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(f.colorSpace)!==me,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function T(M,y){M.getRGB(Hl,$h(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,T(a,o)},render:g,addToRenderList:S,dispose:b}}function Fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,L,w,N,F){let O=!1,k=u(P,N,w,L);r!==k&&(r=k,c(r.object)),O=p(P,N,w,F),O&&x(P,N,w,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(P,L,w,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,w,N){let F=N.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let k=P.isInstancedMesh===!0?P.id:0,Y=O[k];Y===void 0&&(Y={},O[k]=Y);let q=Y[w.id];q===void 0&&(q={},Y[w.id]=q);let J=q[F];return J===void 0&&(J=d(l()),q[F]=J),J}function d(P){let L=[],w=[],N=[];for(let F=0;F<e;F++)L[F]=0,w[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:w,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,L,w,N){let F=r.attributes,O=L.attributes,k=0,Y=w.getAttributes();for(let q in Y)if(Y[q].location>=0){let ct=F[q],bt=O[q];if(bt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),ct===void 0||ct.attribute!==bt||bt&&ct.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function x(P,L,w,N){let F={},O=L.attributes,k=0,Y=w.getAttributes();for(let q in Y)if(Y[q].location>=0){let ct=O[q];ct===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));let bt={};bt.attribute=ct,ct&&ct.data&&(bt.data=ct.data),F[q]=bt,k++}r.attributes=F,r.attributesNum=k,r.index=N}function _(){let P=r.newAttributes;for(let L=0,w=P.length;L<w;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let w=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;w[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),F[P]!==L&&(i.vertexAttribDivisor(P,L),F[P]=L)}function S(){let P=r.newAttributes,L=r.enabledAttributes;for(let w=0,N=L.length;w<N;w++)L[w]!==P[w]&&(i.disableVertexAttribArray(w),L[w]=0)}function T(P,L,w,N,F,O,k){k===!0?i.vertexAttribIPointer(P,L,w,F,O):i.vertexAttribPointer(P,L,w,N,F,O)}function b(P,L,w,N){_();let F=N.attributes,O=w.getAttributes(),k=L.defaultAttributeValues;for(let Y in O){let q=O[Y];if(q.location>=0){let J=F[Y];if(J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ct=J.normalized,bt=J.itemSize,St=t.get(J);if(St===void 0)continue;let W=St.buffer,st=St.type,xt=St.bytesPerElement,Tt=st===i.INT||st===i.UNSIGNED_INT||J.gpuType===il;if(J.isInterleavedBufferAttribute){let rt=J.data,it=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Yt=J.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)g(q.location+Rt,rt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Rt=0;Rt<q.locationSize;Rt++)T(q.location+Rt,bt/q.locationSize,st,ct,it*xt,(Yt+bt/q.locationSize*Rt)*xt,Tt)}else{if(J.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt,J.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let rt=0;rt<q.locationSize;rt++)T(q.location+rt,bt/q.locationSize,st,ct,bt*xt,bt/q.locationSize*rt*xt,Tt)}}else if(k!==void 0){let ct=k[Y];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(q.location,ct);break;case 3:i.vertexAttrib3fv(q.location,ct);break;case 4:i.vertexAttrib4fv(q.location,ct);break;default:i.vertexAttrib1fv(q.location,ct)}}}}S()}function M(){C();for(let P in n){let L=n[P];for(let w in L){let N=L[w];for(let F in N){let O=N[F];for(let k in O)h(O[k].object),delete O[k];delete N[F]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let w in L){let N=L[w];for(let F in N){let O=N[F];for(let k in O)h(O[k].object),delete O[k];delete N[F]}}delete n[P.id]}function f(P){for(let L in n){let w=n[L];for(let N in w){let F=w[N];if(F[P.id]===void 0)continue;let O=F[P.id];for(let k in O)h(O[k].object),delete O[k];delete F[P.id]}}}function v(P){for(let L in n){let w=n[L],N=P.isInstancedMesh===!0?P.id:0,F=w[N];if(F!==void 0){for(let O in F){let k=F[O];for(let Y in k)h(k[Y].object),delete k[Y];delete F[O]}delete w[N],Object.keys(w).length===0&&delete n[L]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Ox(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Fn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let v=f===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==wn&&f!==Cn&&!v&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:M,samples:y}}function zx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,T=S*4,b=g.clippingState||null;l.value=b,b=h(x,d,T,p);for(let M=0;M!==T;++M)b[M]=e[M];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let g=p+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=p;T!==_;++T,b+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var If=256,kx=3,Vx=20,jf=256,Qf=16,Hx=3,Gx=new B,Wx=new Ot,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Wx));let m=new Vi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,kl(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Wi?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-kx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Xx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function Xx(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Yx(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function $x(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===fa||p===pa)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Ms(x.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===fa||p===pa,_=p===wi||p===Wi;if(x||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new pr(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return x&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new pr(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===fa?d.mapping=wi:p===pa&&(d.mapping=Wi),d}function l(d){let p=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Jx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(x){let _=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,T=m.count>=65535?Wr:Gr,b=new T(Math.ceil(S/3)*6,1),M=b.array;if(_!==null){let f=_.array;g=_.version;for(let v=0,C=0;v<S;v+=3){let R=f[v+0],P=f[v+1],L=f[v+2];M[C++]=R,M[C++]=P,M[C++]=P,M[C++]=L,M[C++]=L,M[C++]=R}}else{g=m.version;for(let f=0,v=0;f<S;f+=3){let C=f+0,R=f+1,P=f+2;M[v++]=C,M[v++]=R,M[v++]=R,M[v++]=P,M[v++]=P,M[v++]=C}}b.version=g;let y=r.get(x);y&&t.remove(y),r.set(x,b)}function d(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&u(x)}else u(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function jx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let b=o.attributes.position.count*T,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*M*4*u),f=new kr(y,b,M,u);f.type=Cn,f.needsUpdate=!0;let v=T*4;for(let R=0;R<u;R++){let P=m[R],L=g[R],w=S[R],N=b*M*4*R;for(let F=0;F<P.count;F++){let O=F*v;p===!0&&(s.fromBufferAttribute(P,F),y[N+O+0]=s.x,y[N+O+1]=s.y,y[N+O+2]=s.z,y[N+O+3]=0),x===!0&&(s.fromBufferAttribute(L,F),y[N+O+4]=s.x,y[N+O+5]=s.y,y[N+O+6]=s.z,y[N+O+7]=0),_===!0&&(s.fromBufferAttribute(w,F),y[N+O+8]=s.x,y[N+O+9]=s.y,y[N+O+10]=s.z,y[N+O+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new Ct(b,M)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function t_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e_={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function n_(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(h,u),p=new ca(-1,1,1,-1,0,1),x=null,_=null,m=!1,g,S=null,T=[],b=!1,M=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),l!==null&&l.setSize(y,f);for(let v=0;v<T.length;v++){let C=T[v];C.setSize&&C.setSize(y,f)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let f=a.width,v=a.height;T.length>0&&o===null&&(o=new An(f,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new An(f,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Si(f,v),r===!0&&(c.format=li,c.type=ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let P=T[R];P.setSize&&P.setSize(f,v),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,f){if(m||y.toneMapping===oi&&T.length===0)return!1;if(S=f,f!==null){let v=f.width,C=f.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=oi,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=g,m=!0;let f=performance.now(),v=(f-M)/1e3;M=f;let C=a,R=o;for(let P=0;P<T.length;P++){let L=T[P];L.enabled!==!1&&(L.render(y,R,C,v),L.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(x!==y.outputColorSpace||_!==y.toneMapping){x=y.outputColorSpace,_=y.toneMapping,u.defines={},re.getTransfer(x)===me&&(u.defines.SRGB_TRANSFER="");let P=e_[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(S),y.render(d,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Kf=new rn,tp=new Si(1,1),ep=new jr(1),np=new kr,ip=new No,sp=new Jr,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),He(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),He(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),He(e,n)}}function h_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(tp):r=Kf,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(ep):r=sp,e.setTextureCube(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return M_}}function S_(i,t){i.uniform1fv(this.addr,t)}function w_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function N_(i,t){i.uniform1uiv(this.addr,t)}function U_(i,t){i.uniform2uiv(this.addr,t)}function F_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(tp):a=Kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function k_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function H_(i){switch(i){case 5126:return S_;case 35664:return w_;case 35665:return T_;case 35666:return E_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return V_}}var au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new au(o,i,t):new ou(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lu(o),Of(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);G_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,q_=0;function X_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zf=new qt;function Y_(i){re._getMatrix(zf,re.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(t),o)}else return r}function $_(i,t){let e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[da]:"ACESFilmic",[Lh]:"AgX",[Dh]:"Neutral",[Ih]:"Custom"};function J_(i,t){let e=Z_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new B;function j_(){re.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ba(i){return i!==""}function Vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(e1,n1)}function n1(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[gs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Wi]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),u=h1(e),d=Q_(e),p=K_(r),x=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(_=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==oi?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=cu(a),a=Vf(a,e),a=Hf(a,e),o=cu(o),o=Vf(o,e),o=Hf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,T=g+m+o,b=Bf(s,s.VERTEX_SHADER,S),M=Bf(s,s.FRAGMENT_SHADER,T);s.attachShader(x,b),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(b)||"",w=s.getShaderInfoLog(M)||"",N=P.trim(),F=L.trim(),O=w.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,M);else{let q=kf(s,b,"vertex"),J=kf(s,M,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+q+`
`+J)}else N!==""?Nt("WebGLProgram: Program Info Log:",N):(F===""||O==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(M),f=new fr(s,x),v=t1(s,x)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,W_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var d1=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uu(t),e.set(t,n)),n}},uu=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(i){return i===qi||i===ya||i===va}function p1(i,t,e,n,s,r){let a=new Vr,o=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,v,C,R,P,L){let w=R.fog,N=P.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||F,O),Y=d[f.type],q=n.precision;f.precision!==null&&(q=n.getMaxPrecision(f.precision),q!==f.precision&&Nt("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=J!==void 0?J.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let St,W,st,xt;if(Y){let yt=hi[Y];St=yt.vertexShader,W=yt.fragmentShader}else{St=f.vertexShader,W=f.fragmentShader;let yt=o.getVertexShaderStage(f),jt=o.getFragmentShaderStage(f);o.update(f,yt,jt),st=yt.id,xt=jt.id}let Tt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),it=P.isInstancedMesh===!0,Yt=P.isBatchedMesh===!0,Rt=!!f.map,Gt=!!f.matcap,Jt=!!k,Wt=Jt&&k.isPMREMTexture===!0,ge=!!f.aoMap,xe=!!f.lightMap,he=!!f.bumpMap&&f.wireframe===!1,oe=!!f.normalMap,Je=!!f.displacementMap,Pe=!!f.emissiveMap,Be=!!f.metalnessMap,je=!!f.roughnessMap,Qe=f.anisotropy>0,z=f.clearcoat>0,Dn=f.diffuseRoughness>0,Te=f.dispersion>0,Ee=f.retroreflectivity>0,ut=f.iridescence>0,ze=f.sheen>0,Bt=f.transmission>0,Xt=Qe&&!!f.anisotropyMap,I=z&&!!f.clearcoatMap,E=z&&!!f.clearcoatNormalMap,V=z&&!!f.clearcoatRoughnessMap,tt=Dn&&!!f.diffuseRoughnessMap,K=ut&&!!f.iridescenceMap,lt=ut&&!!f.iridescenceThicknessMap,dt=ze&&!!f.sheenColorMap,j=ze&&!!f.sheenRoughnessMap,Q=!!f.specularMap,ht=!!f.specularColorMap,wt=!!f.specularIntensityMap,D=Bt&&!!f.transmissionMap,Z=Bt&&!!f.thicknessMap,et=!!f.gradientMap,at=!!f.alphaMap,gt=f.alphaTest>0,_t=!!f.alphaHash,zt=!!f.extensions,nt=oi;f.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Zt=Wt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,It={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:St,fragmentShader:W,defines:f.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:Yt,batchingColor:Yt&&P._colorsTexture!==null,instancing:it,instancingColor:it&&P.instanceColor!==null,instancingMorph:it&&P.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Rt,matcap:Gt,envMap:Jt,envMapMode:Jt&&k.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Zt.length-1:null,envMapSize:Wt?Zt[0].width:null,aoMap:ge,lightMap:xe,bumpMap:he,normalMap:oe,displacementMap:Je,emissiveMap:Pe,normalMapObjectSpace:oe&&f.normalMapType===af,normalMapTangentSpace:oe&&f.normalMapType===zl,packedNormalMap:oe&&f.normalMapType===zl&&f1(f.normalMap.format),metalnessMap:Be,roughnessMap:je,anisotropy:Qe,anisotropyMap:Xt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Dn,diffuseRoughnessMap:tt,dispersion:Te,retroreflection:Ee,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:ze,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ht,specularIntensityMap:wt,transmission:Bt,transmissionMap:D,thicknessMap:Z,gradientMap:et,opaque:f.transparent===!1&&f.blending===ur&&f.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:_t,combine:f.combine,mapUv:Rt&&p(f.map.channel),aoMapUv:ge&&p(f.aoMap.channel),lightMapUv:xe&&p(f.lightMap.channel),bumpMapUv:he&&p(f.bumpMap.channel),normalMapUv:oe&&p(f.normalMap.channel),displacementMapUv:Je&&p(f.displacementMap.channel),emissiveMapUv:Pe&&p(f.emissiveMap.channel),metalnessMapUv:Be&&p(f.metalnessMap.channel),roughnessMapUv:je&&p(f.roughnessMap.channel),anisotropyMapUv:Xt&&p(f.anisotropyMap.channel),clearcoatMapUv:I&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(f.sheenRoughnessMap.channel),specularMapUv:Q&&p(f.specularMap.channel),specularColorMapUv:ht&&p(f.specularColorMap.channel),specularIntensityMapUv:wt&&p(f.specularIntensityMap.channel),transmissionMapUv:D&&p(f.transmissionMap.channel),thicknessMapUv:Z&&p(f.thicknessMap.channel),alphaMapUv:at&&p(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(oe||Qe),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Rt||at),fog:!!w,useFog:f.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&oe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:bt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&f.map.isVideoTexture===!0&&re.getTransfer(f.map.colorSpace)===me,decodeVideoTextureEmissive:Pe&&f.emissiveMap.isVideoTexture===!0&&re.getTransfer(f.emissiveMap.colorSpace)===me,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Sn,flipSided:f.side===$e,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:zt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&f.extensions.multiDraw===!0||Yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function _(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)v.push(C),v.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(m(v,f),g(v,f)),v.push(f.customProgramCacheKey),v.join()}function m(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function g(f,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){let v=d[f.type],C;if(v){let R=hi[v];C=Tf.clone(R.uniforms)}else C=f.uniforms;return C}function T(f,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new u1(i,v,f,s),c.push(C),h.set(v,C)),C}function b(f){if(--f.usedTimes===0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function M(f){o.remove(f)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:y}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,x,_,m,g){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=x,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,p,x,_,m,g,S){S.reversedDepth===!0&&(m=-m);let T=o(d,p,x,_,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(d,p,x,_,m,g){let S=o(d,p,x,_,m,g);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,p){e.length>1&&e.sort(d||g1),n.length>1&&n.sort(p||qf),s.length>1&&s.sort(p||qf)}function u(){for(let d=t,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function x1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xf,i.set(n,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){let t=new _1,e=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ht,a=new Ht;function o(c){let h=0,u=0,d=0,p=0,x=0,_=0,m=0,g=0,S=0,T=0,b=0,M=0,y=0,f=0,v=0,C=0;c.sort(M1);for(let P=0,L=c.length;P<L;P++){let w=c[P],N=w.color,F=w.intensity,O=w.distance,k=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===qi?k=w.shadow.map.texture:k=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(w.isSunLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,J=e.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[x]=J,n.sunShadowMap[x]=k;let ct=q.getViewportCount();for(let bt=0;bt<ct;bt++)n.sunShadowMatrix[_+bt]=q.getMatrix(bt),n.sunShadowCascade[_+bt]=q._cascadeData[bt];_+=ct,x++}n.sun[p]=Y,p++}else if(w.isDirectionalLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,J=e.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=Y,m++}else if(w.isSpotLight){let Y=t.get(w);Y.position.setFromMatrixPosition(w.matrixWorld),Y.color.copy(N).multiplyScalar(F),Y.distance=O,Y.coneCos=Math.cos(w.angle),Y.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Y.decay=w.decay,n.spot[S]=Y;let q=w.shadow;if(w.map&&(n.spotLightMap[v]=w.map,v++,q.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[S]=q.matrix,w.castShadow){let J=e.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=k,f++}S++}else if(w.isRectAreaLight){let Y=t.get(w);Y.color.copy(N).multiplyScalar(F),Y.halfWidth.set(w.width*.5,0,0),Y.halfHeight.set(0,w.height*.5,0),n.rectArea[T]=Y,T++}else if(w.isPointLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),Y.distance=w.distance,Y.decay=w.decay,w.castShadow){let q=w.shadow,J=e.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=Y,g++}else if(w.isHemisphereLight){let Y=t.get(w);Y.skyColor.copy(w.color).multiplyScalar(F),Y.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[b]=Y,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==x||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==f||R.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=x,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=f,R.numSpotMaps=v,n.version=v1++)}function l(c,h){let u=0,d=0,p=0,x=0,_=0,m=0,g=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Yf(i){let t=new b1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(i),t.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,E1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],A1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],$f=new Ht,Ma=new B,su=new B;function R1(i,t,e){let n=new Oi,s=new Ct,r=new Ct,a=new le,o=new ko,l=new Vo,c={},h=e.maxTextureSize,u={[Hi]:$e,[$e]:Hi,[Sn]:Sn},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new be;x.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let g=this.type;this.render=function(y,f,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Od&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let w=g!==this.type;w&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=y.length;N<F;N++){let O=y[N],k=O.shadow;if(k===void 0){Nt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||w===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===hr){if(O.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new An(s.x,s.y,{format:qi,type:Pn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Si(s.x,s.y,Cn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re}else O.isPointLight?(k.map=new Ms(s.x),k.map.depthTexture=new jr(s.x,Zn)):(k.map=new An(s.x,s.y),k.map.depthTexture=new Si(s.x,s.y,Zn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=si,this.type===gs?(k.map.depthTexture.compareFunction=q?Wh:Gh,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,v);let ct=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let bt=0;bt<J;bt++){let St=k.getCamera(bt);if(O.isPointLight){let W=k.camera,st=k.matrix,xt=O.distance||W.far;xt!==W.far&&(W.far=xt,W.updateProjectionMatrix()),Ma.setFromMatrixPosition(O.matrixWorld),W.position.copy(Ma),su.copy(W.position),su.add(E1[bt]),W.up.copy(A1[bt]),W.lookAt(su),W.updateMatrixWorld(),st.makeTranslation(-Ma.x,-Ma.y,-Ma.z),$f.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix($f,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport(bt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}n=k.getFrustum(bt),b(f,v,St,O,ct,this.type)}k.isPointLightShadow!==!0&&this.type===hr&&S(k,v),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,P)};function S(y,f){let v=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new An(s.x,s.y,{format:qi,type:Pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,v,d,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,v,p,_,null)}function T(y,f,v,C){let R=null,P=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)R=P;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=R.uuid,w=f.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let F=N[w];F===void 0&&(F=R.clone(),N[w]=F,f.addEventListener("dispose",M)),R=F}if(R.visible=f.visible,R.wireframe=f.wireframe,C===hr?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:u[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=v}return R}function b(y,f,v,C,R,P){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===hr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let N=t.update(y),F=y.material;if(Array.isArray(F)){let O=N.groups;for(let k=0,Y=O.length;k<Y;k++){let q=O[k],J=F[q.materialIndex];if(J&&J.visible){let ct=T(y,J,C,P);y.onBeforeShadow(i,y,f,v,N,ct,q),i.renderBufferDirect(v,null,N,ct,y,q),y.onAfterShadow(i,y,f,v,N,ct,q)}}}else if(F.visible){let O=T(y,F,C,P);y.onBeforeShadow(i,y,f,v,N,O,null),i.renderBufferDirect(v,null,N,O,y,null),y.onAfterShadow(i,y,f,v,N,O,null)}}let w=y.children;for(let N=0,F=w.length;N<F;N++)b(w[N],f,v,C,R,P)}function M(y){y.target.removeEventListener("dispose",M);for(let v in c){let C=c[v],R=y.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function C1(i,t){function e(){let D=!1,Z=new le,et=null,at=new le(0,0,0,0);return{setMask:function(gt){et!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),et=gt)},setLocked:function(gt){D=gt},setClear:function(gt,_t,zt,nt,Zt){Zt===!0&&(gt*=nt,_t*=nt,zt*=nt),Z.set(gt,_t,zt,nt),at.equals(Z)===!1&&(i.clearColor(gt,_t,zt,nt),at.copy(Z))},reset:function(){D=!1,et=null,at.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,et=null,at=null,gt=null;return{setReversed:function(_t){if(Z!==_t){let zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;let nt=gt;gt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(_t){_t?rt(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(_t){et!==_t&&!D&&(i.depthMask(_t),et=_t)},setFunc:function(_t){if(Z&&(_t=gf[_t]),at!==_t){switch(_t){case bo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){D=_t},setClear:function(_t){gt!==_t&&(gt=_t,Z&&(_t=1-_t),i.clearDepth(_t))},reset:function(){D=!1,et=null,at=null,gt=null,Z=!1}}}function s(){let D=!1,Z=null,et=null,at=null,gt=null,_t=null,zt=null,nt=null,Zt=null;return{setTest:function(It){D||(It?rt(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(It){Z!==It&&!D&&(i.stencilMask(It),Z=It)},setFunc:function(It,yt,jt){(et!==It||at!==yt||gt!==jt)&&(i.stencilFunc(It,yt,jt),et=It,at=yt,gt=jt)},setOp:function(It,yt,jt){(_t!==It||zt!==yt||nt!==jt)&&(i.stencilOp(It,yt,jt),_t=It,zt=yt,nt=jt)},setLocked:function(It){D=It},setClear:function(It){Zt!==It&&(i.clearStencil(It),Zt=It)},reset:function(){D=!1,Z=null,et=null,at=null,gt=null,_t=null,zt=null,nt=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,x=[],_=null,m=!1,g=null,S=null,T=null,b=null,M=null,y=null,f=null,v=new Ot(0,0,0),C=0,R=!1,P=null,L=null,w=null,N=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=Y>=2);let J=null,ct={},bt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),W=new le().fromArray(bt),st=new le().fromArray(St);function xt(D,Z,et,at){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(D,_t),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Z+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Zs),oe(!1),Je(Sh),rt(i.CULL_FACE),xe(xs);function rt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function it(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Yt(D,Z){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[D]===Z?!1:(i.bindFramebuffer(D,Z),d[D]=Z,!0)}function Rt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Gt(D,Z){let et=x,at=!1;if(D){et=p.get(Z),et===void 0&&(et=[],p.set(Z,et));let gt=D.textures;if(et.length!==gt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,zt=gt.length;_t<zt;_t++)et[_t]=i.COLOR_ATTACHMENT0+_t;et.length=gt.length,at=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,at=!0);at&&i.drawBuffers(et)}function Jt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Wt={[_s]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};Wt[kd]=i.MIN,Wt[Vd]=i.MAX;let ge={[Hd]:i.ZERO,[el]:i.ONE,[Gd]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[Kd]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(D,Z,et,at,gt,_t,zt,nt,Zt,It){if(D===xs){m===!0&&(it(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),D!==tl){if(D!==g||It!==R){if((S!==_s||M!==_s)&&(i.blendEquation(i.FUNC_ADD),S=_s,M=_s),It)switch(D){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}T=null,b=null,y=null,f=null,v.set(0,0,0),C=0,g=D,R=It}return}gt=gt||Z,_t=_t||et,zt=zt||at,(Z!==S||gt!==M)&&(i.blendEquationSeparate(Wt[Z],Wt[gt]),S=Z,M=gt),(et!==T||at!==b||_t!==y||zt!==f)&&(i.blendFuncSeparate(ge[et],ge[at],ge[_t],ge[zt]),T=et,b=at,y=_t,f=zt),(nt.equals(v)===!1||Zt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,Zt),v.copy(nt),C=Zt),g=D,R=!1}function he(D,Z){D.side===Sn?it(i.CULL_FACE):rt(i.CULL_FACE);let et=D.side===$e;Z&&(et=!et),oe(et),D.blending===ur&&D.transparent===!1?xe(xs):xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Je(D){D!==Ud?(rt(i.CULL_FACE),D!==L&&(D===Sh?i.cullFace(i.BACK):D===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),L=D}function Pe(D){D!==w&&(k&&i.lineWidth(D),w=D)}function Be(D,Z,et){D?(rt(i.POLYGON_OFFSET_FILL),(N!==Z||F!==et)&&(N=Z,F=et,a.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):it(i.POLYGON_OFFSET_FILL)}function je(D){D?rt(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Qe(D){D===void 0&&(D=i.TEXTURE0+O-1),J!==D&&(i.activeTexture(D),J=D)}function z(D,Z,et){et===void 0&&(J===null?et=i.TEXTURE0+O-1:et=J);let at=ct[et];at===void 0&&(at={type:void 0,texture:void 0},ct[et]=at),(at.type!==D||at.texture!==Z)&&(J!==et&&(i.activeTexture(et),J=et),i.bindTexture(D,Z||Tt[D]),at.type=D,at.texture=Z)}function Dn(){let D=ct[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ut(){try{i.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ze(){try{i.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function tt(){try{i.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function K(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function lt(D,Z){u[D]!==Z&&(i.pixelStorei(D,Z),u[D]=Z)}function dt(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function j(D){st.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),st.copy(D))}function Q(D,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let at=et.get(D);at===void 0&&(at=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,at,at),et.set(D,at))}function ht(D,Z,et){let gt=c.get(Z).get(D);l[gt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,et),l[gt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ct={},d={},l={},p=new WeakMap,x=[],_=null,m=!1,g=null,S=null,T=null,b=null,M=null,y=null,f=null,v=new Ot(0,0,0),C=0,R=!1,P=null,L=null,w=null,N=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:it,bindFramebuffer:Yt,getBoundFramebuffer:Rt,drawBuffers:Gt,useProgram:Jt,setBlending:xe,setMaterial:he,setFlipSided:oe,setCullFace:Je,setLineWidth:Pe,setPolygonOffset:Be,setScissorTest:je,activeTexture:Qe,bindTexture:z,unbindTexture:Dn,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:V,texImage3D:tt,pixelStorei:lt,getParameter:K,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:E,texSubImage2D:ut,texSubImage3D:ze,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xt,scissor:dt,viewport:j,reset:wt}}function P1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,d,p=new WeakMap,x=new Set,_=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Qs("canvas")}function S(I,E,V){let tt=1,K=Xt(I);if((K.width>V||K.height>V)&&(tt=V/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(tt*K.width),dt=Math.floor(tt*K.height);d===void 0&&(d=g(lt,dt));let j=E?g(lt,dt):d;return j.width=lt,j.height=dt,j.getContext("2d").drawImage(I,0,0,lt,dt),Nt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+dt+")."),j}else return"data"in I&&Nt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function T(I){return I.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,E,V,tt,K,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),V===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),E===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),V===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),V===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=lt?Br:re.getTransfer(K);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),V===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function f(I,E){let V;return I?E===null||E===Zn||E===ys?V=i.DEPTH24_STENCIL8:E===Cn?V=i.DEPTH32F_STENCIL8:E===dr&&(V=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===ys?V=i.DEPTH_COMPONENT24:E===Cn?V=i.DEPTH_COMPONENT32F:E===dr&&(V=i.DEPTH_COMPONENT16),V}function v(I,E){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==xn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){let E=new WeakRef(I);n.get(I).__ref=E,x.add(E),_.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(x.delete(E),_.unregister(E))}function P(I){w(I.target)}function L(I){N(I.target)}function w(I){I.removeEventListener("dispose",P),R(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",L),R(I),Y(I)}function F(){for(let I of x){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):w(E))}x.clear(),u.clear()}function O(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,tt=p.get(V);if(tt){let K=tt[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(I),Object.keys(tt).length===0&&p.delete(V)}n.remove(I)}function k(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let V=I.source,tt=p.get(V);delete tt[E.__cacheKey],a.memory.textures--}function Y(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&w(V),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let lt=0;lt<E.__webglFramebuffer[K].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[K][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=I.textures;for(let K=0,lt=tt.length;K<lt;K++){let dt=n.get(tt[K]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(I)}let q=0;function J(){q=0}function ct(){return q}function bt(I){q=I}function St(){let I=q;return I>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function W(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function st(I,E){let V=n.get(I);if(I.isVideoTexture&&ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let tt=I.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function xt(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){xe(V,I,E);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Tt(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){xe(V,I,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function rt(I,E){let V=n.get(I);if(I.version>0&&V.__version!==I.version){he(V,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let it={[Js]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},Yt={[Re]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[Uh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Rt={[lf]:i.NEVER,[qh]:i.ALWAYS,[cf]:i.LESS,[Gh]:i.LEQUAL,[hf]:i.EQUAL,[Wh]:i.GEQUAL,[uf]:i.GREATER,[df]:i.NOTEQUAL};function Gt(I,E){let V=E.magFilter,tt=E.minFilter;if(E.type===Cn&&E.format!==si&&E.format!==li&&t.has("OES_texture_float_linear")===!1&&((V!==Re||tt!==Re&&tt!==nl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Re,tt=tt!==Re&&tt!==xn&&E.mipmaps.length>0?nl:Re),i.texParameteri(I,i.TEXTURE_WRAP_S,it[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,it[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,it[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Yt[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Yt[tt]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Re||E.minFilter!==Uh&&E.minFilter!==Ti||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),C(E));let tt=E.source,K=p.get(tt);K===void 0&&(K={},p.set(tt,K));let lt=W(E);if(lt!==I.__cacheKey){K[lt]===void 0&&(K[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[lt].usedTimes++;let dt=K[I.__cacheKey];dt!==void 0&&(K[I.__cacheKey].usedTimes--,dt.usedTimes===0&&k(E)),I.__cacheKey=lt,I.__webglTexture=K[lt].texture}return V}function Wt(I,E,V){return Math.floor(Math.floor(I/V)/E)}function ge(I,E,V,tt){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,tt,E.data);else{lt.sort((wt,D)=>wt.start-D.start);let dt=0;for(let wt=1;wt<lt.length;wt++){let D=lt[dt],Z=lt[wt],et=D.start+D.count,at=Wt(Z.start,E.width,4),gt=Wt(D.start,E.width,4);Z.start<=et+1&&at===gt&&Wt(Z.start+Z.count-1,E.width,4)===at?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++dt,lt[dt]=Z)}lt.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let wt=0,D=lt.length;wt<D;wt++){let Z=lt[wt],et=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),gt=et%E.width,_t=Math.floor(et/E.width),zt=at,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,zt,nt,V,tt,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function xe(I,E,V){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let K=Jt(I,E),lt=E.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+V);let dt=n.get(lt);if(lt.version!==dt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=re.getPrimaries(re.workingColorSpace),Zt=E.colorSpace===Ei?null:re.getPrimaries(E.colorSpace),It=E.colorSpace===Ei||nt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=S(E.image,!1,s.maxTextureSize);Q=Bt(E,Q);let ht=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),D=y(E.internalFormat,ht,wt,E.normalized,E.colorSpace,E.isVideoTexture);Gt(tt,E);let Z,et=E.mipmaps,at=E.isVideoTexture!==!0,gt=dt.__version===void 0||K===!0,_t=lt.dataReady,zt=v(E,Q);if(E.isDepthTexture)D=f(E.format===li,E.type),gt&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,wt,null));else if(E.isDataTexture)if(et.length>0){at&&gt&&e.texStorage2D(i.TEXTURE_2D,zt,D,et[0].width,et[0].height);for(let nt=0,Zt=et.length;nt<Zt;nt++)Z=et[nt],at?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,wt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,ht,wt,Z.data);E.generateMipmaps=!1}else at?(gt&&e.texStorage2D(i.TEXTURE_2D,zt,D,Q.width,Q.height),_t&&ge(E,Q,ht,wt)):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,wt,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){at&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,D,et[0].width,et[0].height,Q.depth);for(let nt=0,Zt=et.length;nt<Zt;nt++)if(Z=et[nt],E.format!==Fn)if(ht!==null)if(at){if(_t)if(E.layerUpdates.size>0){let It=jh(Z.width,Z.height,E.format,E.type);for(let yt of E.layerUpdates){let jt=Z.data.subarray(yt*It/Z.data.BYTES_PER_ELEMENT,(yt+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,yt,Z.width,Z.height,1,ht,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,Q.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,Q.depth,ht,wt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,Q.depth,0,ht,wt,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(i.TEXTURE_2D,zt,D,et[0].width,et[0].height);for(let nt=0,Zt=et.length;nt<Zt;nt++)Z=et[nt],E.format!==Fn?ht!==null?at?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,Z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,wt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,ht,wt,Z.data)}else if(E.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,D,Q.width,Q.height,Q.depth),_t)if(E.layerUpdates.size>0){let nt=jh(Q.width,Q.height,E.format,E.type);for(let Zt of E.layerUpdates){let It=Q.data.subarray(Zt*nt/Q.data.BYTES_PER_ELEMENT,(Zt+1)*nt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,Q.width,Q.height,1,ht,wt,It)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,ht,wt,Q.data);else if(E.isData3DTexture)at?(gt&&e.texStorage3D(i.TEXTURE_3D,zt,D,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,ht,wt,Q.data);else if(E.isFramebufferTexture){if(gt)if(at)e.texStorage2D(i.TEXTURE_2D,zt,D,Q.width,Q.height);else{let nt=Q.width,Zt=Q.height;for(let It=0;It<zt;It++)e.texImage2D(i.TEXTURE_2D,It,D,nt,Zt,0,ht,wt,null),nt>>=1,Zt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==nt){nt.appendChild(Q),u.add(E),nt.onpaint=jt=>{let Ne=jt.changedElements;for(let kn of u)Ne.includes(kn.image)&&(kn.needsUpdate=!0)},nt.requestPaint();return}let Zt;try{Zt=nt.getElementImageDefaultSize(Q)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;nt.requestPaint();return}let It=Math.ceil(Zt.width),yt=Math.ceil(Zt.height);if(It===0||yt===0)return;(gt||I.__width!==It||I.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=It,I.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:It,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(at&&gt){let nt=Xt(et[0]);e.texStorage2D(i.TEXTURE_2D,zt,D,nt.width,nt.height)}for(let nt=0,Zt=et.length;nt<Zt;nt++)Z=et[nt],at?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht,wt,Z):e.texImage2D(i.TEXTURE_2D,nt,D,ht,wt,Z);E.generateMipmaps=!1}else if(at){if(gt){let nt=Xt(Q);e.texStorage2D(i.TEXTURE_2D,zt,D,nt.width,nt.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,D,ht,wt,Q);T(E)&&E.mipmapsAutoUpdate===!0&&b(tt),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function he(I,E,V){if(E.image.length!==6)return;let tt=Jt(I,E),K=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let lt=n.get(K);if(K.version!==lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let dt=re.getPrimaries(re.workingColorSpace),j=E.colorSpace===Ei?null:re.getPrimaries(E.colorSpace),Q=E.colorSpace===Ei||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,wt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let yt=0;yt<6;yt++)!ht&&!wt?D[yt]=S(E.image[yt],!0,s.maxCubemapSize):D[yt]=wt?E.image[yt].image:E.image[yt],D[yt]=Bt(E,D[yt]);let Z=D[0],et=r.convert(E.format,E.colorSpace),at=r.convert(E.type),gt=y(E.internalFormat,et,at,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,zt=lt.__version===void 0||tt===!0,nt=K.dataReady,Zt=v(E,Z);Gt(i.TEXTURE_CUBE_MAP,E);let It;if(E.isDepthTexture){if(gt=f(E.format===li,E.type),zt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,Z.width,Z.height,0,et,at,null)}else if(ht){_t&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,Z.width,Z.height);for(let yt=0;yt<6;yt++){It=D[yt].mipmaps;for(let jt=0;jt<It.length;jt++){let Ne=It[jt];E.format!==Fn?et!==null?_t?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,Ne.width,Ne.height,et,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,gt,Ne.width,Ne.height,0,Ne.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,Ne.width,Ne.height,et,at,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,gt,Ne.width,Ne.height,0,et,at,Ne.data)}}}else{if(It=E.mipmaps,_t&&zt){It.length>0&&Zt++;let yt=Xt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,D[yt].width,D[yt].height,et,at,D[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,D[yt].width,D[yt].height,0,et,at,D[yt].data);for(let jt=0;jt<It.length;jt++){let kn=It[jt].image[yt].image;_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,kn.width,kn.height,et,at,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,gt,kn.width,kn.height,0,et,at,kn.data)}}else{_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,et,at,D[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,et,at,D[yt]);for(let jt=0;jt<It.length;jt++){let Ne=It[jt];_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,et,at,Ne.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,gt,et,at,Ne.image[yt])}}}T(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),lt.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function oe(I,E,V,tt,K,lt){let dt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=y(V.internalFormat,dt,j,V.normalized,V.colorSpace),ht=n.get(E),wt=n.get(V);if(wt.__renderTarget=E,!ht.__hasExternalTextures){let D=Math.max(1,E.width>>lt),Z=Math.max(1,E.height>>lt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,Q,D,Z,E.depth,0,dt,j,null):e.texImage2D(K,lt,Q,D,Z,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,wt.__webglTexture,0,Ee(E)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,wt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(I,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let tt=E.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,lt=f(E.stencilBuffer,K),dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),lt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,I)}else{let tt=E.textures;for(let K=0;K<tt.length;K++){let lt=tt[K],dt=r.convert(lt.format,lt.colorSpace),j=r.convert(lt.type),Q=y(lt.internalFormat,dt,j,lt.normalized,lt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),Q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(I,E,V){let tt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(E.depthTexture);K.__renderTarget=E;let lt=tt?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),tt?rt(E.depthTexture,0):st(E.depthTexture,0);let dt=K.__webglTexture,j=Ee(E),Q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ht=E.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===si)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else if(E.depthTexture.format===li)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=tt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let tt=0;tt<6;tt++)Pe(E.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Pe(E.__webglFramebuffer[0],I,0):Pe(E.__webglFramebuffer,I,0);else if(V){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),Je(E.__webglDepthbuffer[tt],I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Je(E.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(I,E,V){let tt=n.get(I);E!==void 0&&oe(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Be(I)}function Qe(I){let E=I.texture,V=n.get(I),tt=n.get(E);I.addEventListener("dispose",L),C(I);let K=I.textures,lt=I.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,Q=K.length;j<Q;j++){let ht=n.get(K[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ut(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let Q=K[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ht=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),D=y(Q.internalFormat,ht,wt,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=Ee(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)oe(V.__webglFramebuffer[j][Q],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else oe(V.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Q=K.length;j<Q;j++){let ht=K[j],wt=n.get(ht),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,wt.__webglTexture),Gt(D,ht),oe(V.__webglFramebuffer,I,ht,i.COLOR_ATTACHMENT0+j,D,0),T(ht)&&b(D)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,tt.__webglTexture),Gt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)oe(V.__webglFramebuffer[Q],I,E,i.COLOR_ATTACHMENT0,j,Q);else oe(V.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,j,0);T(E)?b(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Be(I)}function z(I){let E=I.textures;for(let V=0,tt=E.length;V<tt;V++){let K=E[V];if(T(K)&&K.mipmapsAutoUpdate===!0){let lt=M(I),dt=n.get(K).__webglTexture;e.bindTexture(lt,dt),b(lt),e.unbindTexture()}}}let Dn=[];function Te(I){if(I.samples>0){if(ut(I)===!1){let E=I.textures,V=I.width,tt=I.height,K=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(I),j=E.length>1;if(j)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let wt=n.get(E[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,K,i.NEAREST),l===!0&&(Dn.length=0,Dn.push(i.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Dn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let wt=n.get(E[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ee(I){return Math.min(s.maxSamples,I.samples)}function ut(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Bt(I,E){let V=I.colorSpace,tt=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Or&&V!==Ei&&(re.getTransfer(V)===me?(tt!==Fn||K!==wn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",V)),E}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=J,this.getTextureUnits=ct,this.setTextureUnits=bt,this.setTexture2D=st,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=rt,this.rebindTextures=je,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ut,this.dispose=F}function I1(i,t){function e(n,s=Ei){let r,a=re.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Fn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===al)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===ya||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===va||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new du,g={},S=e.getContextAttributes(),T=null,b=null,M=[],y=[],f=new Ct,v=null,C=null,R=new sn;R.viewport=new le;let P=new sn;P.viewport=new le;let L=[R,P],w=new Qo,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=M[W];return st===void 0&&(st=new er,M[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=M[W];return st===void 0&&(st=new er,M[W]=st),st.getGripSpace()},this.getHand=function(W){let st=M[W];return st===void 0&&(st=new er,M[W]=st),st.getHandSpace()};function O(W){let st=y.indexOf(W.inputSource);if(st===-1)return;let xt=M[st];xt!==void 0&&(xt.update(W.inputSource,W.frame,c||a),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<M.length;W++){let st=y[W];st!==null&&(y[W]=null,M[W].disconnect(st))}N=null,F=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(T),p=null,d=null,u=null,s=null,b=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(f.width,f.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,rt=null;S.depth&&(rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?li:si,Tt=S.stencil?ys:Zn);let it={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new An(d.textureWidth,d.textureHeight,{format:Fn,type:wn,depthTexture:new Si(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new An(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let st=0;st<W.removed.length;st++){let xt=W.removed[st],Tt=y.indexOf(xt);Tt>=0&&(y[Tt]=null,M[Tt].disconnect(xt))}for(let st=0;st<W.added.length;st++){let xt=W.added[st],Tt=y.indexOf(xt);if(Tt===-1){for(let it=0;it<M.length;it++)if(it>=y.length){y.push(xt),Tt=it;break}else if(y[it]===null){y[it]=xt,Tt=it;break}if(Tt===-1)break}let rt=M[Tt];rt&&rt.connect(xt)}}function q(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let st=W.near,xt=W.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),w.near=P.near=R.near=st,w.far=P.far=R.far=xt,(N!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,F=w.far),w.layers.mask=W.layers.mask|6,R.layers.mask=w.layers.mask&-5,P.layers.mask=w.layers.mask&-3;let Tt=W.parent,rt=w.cameras;q(w,Tt);for(let it=0;it<rt.length;it++)q(rt[it],Tt);w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),J(W,w,Tt)};function J(W,st,xt){xt===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Io*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(W){return g[W]};let ct=null;function bt(W,st){if(h=st.getViewerPose(c||a),x=st,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Tt=!1;xt.length!==w.cameras.length&&(w.cameras.length=0,Tt=!0);for(let Rt=0;Rt<xt.length;Rt++){let Gt=xt[Rt],Jt=null;if(p!==null)Jt=p.getViewport(Gt);else{let ge=u.getViewSubImage(d,Gt);Jt=ge.viewport,Rt===0&&(t.setRenderTargetTextures(b,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(b))}let Wt=L[Rt];Wt===void 0&&(Wt=new sn,Wt.layers.enable(Rt),Wt.viewport=new le,L[Rt]=Wt),Wt.matrix.fromArray(Gt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Gt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Rt===0&&(w.matrix.copy(Wt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Tt===!0&&w.cameras.push(Wt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Rt=u.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Gt=xt[Rt].camera;if(Gt){let Jt=g[Gt];Jt||(Jt=new Qr,g[Gt]=Jt);let Wt=u.getCameraImage(Gt);Jt.sourceTexture=Wt}}}}for(let xt=0;xt<M.length;xt++){let Tt=y[xt],rt=M[xt];Tt!==null&&rt!==void 0&&rt.update(Tt,st,c||a)}ct&&ct(W,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),x=null}let St=new Zf;St.setAnimationLoop(bt),this.setAnimationLoop=function(W){ct=W},this.dispose=function(){}}},N1=new Ht,rp=new qt;rp.set(-1,0,0,0,1,0,0,0,1);function U1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,$h(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),T=S.envMap,b=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={};function a(S,T){let b=T.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,T){let b=s[S.id];b===void 0&&(x(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let M=T.program;n.updateUBOMapping(S,M);let y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let T=i.createBuffer(),b=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,f=b.length;y<f;y++){let v=b[y];if(Array.isArray(v))for(let C=0,R=v.length;C<R;C++)h(v[C],y,C,M);else h(v,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,b,M){if(d(S,T,b,M)===!0){let y=S.__offset,f=S.value;if(Array.isArray(f)){let v=0;for(let C=0;C<f.length;C++){let R=f[C],P=_(R,!0);u(R,S.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function u(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function d(S,T,b,M){let y=S.value,f=T+"_"+b;if(Array.isArray(y)){M[f]===void 0&&(M[f]=[]);let v=M[f],C=!1;for(let R=0;R<y.length;R++)p(y[R],v,R)===!0&&(C=!0);return C}return p(y,M,f)}function p(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let M=T[b];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function x(S){let T=S.uniforms,b=0,M=16;for(let f=0,v=T.length;f<v;f++){let C=Array.isArray(T[f])?T[f]:[T[f]];for(let R=0,P=C.length;R<P;R++){let L=C[R],w=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(T[f])||Array.isArray(L.value),F=b;for(let k=0,Y=w.length;k<Y;k++){let q=w[k],J=_(q,N),ct=b%M,bt=ct%J.boundary,St=ct+bt;b+=bt,St!==0&&M-St<J.storage&&(b+=M-St),k===0&&(F=b),b+=J.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((b-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let y=b%M;return y>0&&(b+=M-y),S.__size=b,S.__cache={},this}function _(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let T=S.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function B1(){return ci===null&&(ci=new Yr(O1,16,16,qi,Pn),ci.name="DFG_LUT",ci.minFilter=xn,ci.magFilter=xn,ci.wrapS=ni,ci.wrapT=ni,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Xl=class{constructor(t={}){let{canvas:e=ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=wn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=p,m=new Set([ll,ol,al]),g=new Set([wn,Zn,dr,ys,sl,rl]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,f=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,w=null,N=null,F=null;this._outputColorSpace=Fe;let O=0,k=0,Y=null,q=-1,J=null,ct=new le,bt=new le,St=null,W=new Ot(0),st=0,xt=e.width,Tt=e.height,rt=1,it=null,Yt=null,Rt=new le(0,0,xt,Tt),Gt=new le(0,0,xt,Tt),Jt=!1,Wt=new Oi,ge=new Fo,xe=!1,he=!1,oe=new Ht,Je=new B,Pe=new le,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Qe(){return Y===null?rt:1}let z=n;function Dn(A,U){return e.getContext(A,U)}let Te,Ee,ut,ze,Bt,Xt,I,E,V,tt,K,lt,dt,j,Q,ht,wt,D,Z,et,at,gt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let U="webgl2";if(z=Dn(U,A),z===null)throw Dn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft("WebGLRenderer: "+A.message),A}function zt(){Te=new Zx(z),Te.init(),at=new I1(z,Te),Ee=new Bx(z,Te,t,at),ut=new C1(z,Te),Ee.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),w=z.createFramebuffer(),N=z.createFramebuffer(),F=z.createFramebuffer(),ze=new Qx(z),Bt=new m1,Xt=new P1(z,Te,ut,Bt,Ee,at,ze),I=new $x(R),E=new jm(z),gt=new Fx(z,E),V=new Jx(z,E,ze,gt),tt=new t_(z,V,E,gt,ze),D=new Kx(z,Ee,Xt),Q=new zx(Bt),K=new p1(R,I,Te,Ee,gt,Q),lt=new U1(R,Bt),dt=new x1,j=new S1(Te),wt=new Ux(R,I,ut,tt,x,l),ht=new R1(R,tt,Ee),_t=new F1(z,ze,Ee,ut),Z=new Ox(z,Te,ze),et=new jx(z,Te,ze),ze.programs=K.programs,R.capabilities=Ee,R.extensions=Te,R.properties=Bt,R.renderLists=dt,R.shadowMap=ht,R.state=ut,R.info=ze}_!==wn&&(C=new n_(_,e.width,e.height,o,s,r));let nt=new fu(R,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(A){A===void 0||A===rt||(rt=A,this.setSize(xt,Tt,!1))},this.getSize=function(A){return A.set(xt,Tt)},this.setSize=function(A,U,X=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,Tt=U,e.width=Math.floor(A*rt),e.height=Math.floor(U*rt),X===!0&&(e.style.width=A+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(xt*rt,Tt*rt).floor()},this.setDrawingBufferSize=function(A,U,X){xt=A,Tt=U,rt=X,e.width=Math.floor(A*X),e.height=Math.floor(U*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===wn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,U,X,H){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,U,X,H),ut.viewport(ct.copy(Rt).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(Gt)},this.setScissor=function(A,U,X,H){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,U,X,H),ut.scissor(bt.copy(Gt).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(A){ut.setScissorTest(Jt=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){Yt=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let H=0;if(A){let G=!1;if(Y!==null){let ft=Y.texture.format;G=m.has(ft)}if(G){let ft=Y.texture.type,Et=g.has(ft),pt=wt.getClearColor(),Mt=wt.getClearAlpha(),Lt=pt.r,Vt=pt.g,se=pt.b;Et?(S[0]=Lt,S[1]=Vt,S[2]=se,S[3]=Mt,z.clearBufferuiv(z.COLOR,0,S)):(T[0]=Lt,T[1]=Vt,T[2]=se,T[3]=Mt,z.clearBufferiv(z.COLOR,0,T))}else H|=z.COLOR_BUFFER_BIT}U&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),wt.dispose(),dt.dispose(),j.dispose(),Xt.dispose(),Bt.dispose(),I.dispose(),tt.dispose(),V.dispose(),gt.dispose(),_t.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",zu),nt.removeEventListener("sessionend",ku),ns.stop()};function Zt(A){A.preventDefault(),zr("WebGLRenderer: Context Lost."),P=!0}function It(){zr("WebGLRenderer: Context Restored."),P=!1;let A=ze.autoReset,U=ht.enabled,X=ht.autoUpdate,H=ht.needsUpdate,G=ht.type;zt(),ze.autoReset=A,ht.enabled=U,ht.autoUpdate=X,ht.needsUpdate=H,ht.type=G}function yt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){let U=A.target;U.removeEventListener("dispose",jt),Ne(U)}function Ne(A){kn(A),Bt.remove(A)}function kn(A){let U=Bt.get(A).programs;U!==void 0&&(U.forEach(function(X){K.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,H,G,ft){U===null&&(U=Be);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=Xp(A,U,X,H,G);ut.setMaterial(H,Et);let Mt=X.index,Lt=1;if(H.wireframe===!0){if(Mt=V.getWireframeAttribute(X),Mt===void 0)return;Lt=2}let Vt=X.drawRange,se=X.attributes.position,Pt=Vt.start*Lt,te=(Vt.start+Vt.count)*Lt;ft!==null&&(Pt=Math.max(Pt,ft.start*Lt),te=Math.min(te,(ft.start+ft.count)*Lt)),Mt!==null?(Pt=Math.max(Pt,0),te=Math.min(te,Mt.count)):se!=null&&(Pt=Math.max(Pt,0),te=Math.min(te,se.count));let Ie=te-Pt;if(Ie<0||Ie===1/0)return;gt.setup(G,H,pt,X,Mt);let Me,_e=Z;if(Mt!==null&&(Me=E.get(Mt),_e=et,_e.setIndex(Me)),G.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*Qe()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(G.isLine){let Ke=H.linewidth;Ke===void 0&&(Ke=1),ut.setLineWidth(Ke*Qe()),G.isLineSegments?_e.setMode(z.LINES):G.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else G.isPoints?_e.setMode(z.POINTS):G.isSprite&&_e.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))_e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ke=G._multiDrawStarts,At=G._multiDrawCounts,mn=G._multiDrawCount,pe=Mt?E.get(Mt).bytesPerElement:1,is=Bt.get(H).currentProgram.getUniforms();for(let tn=0;tn<mn;tn++)is.setValue(z,"_gl_DrawID",tn),_e.render(Ke[tn]/pe,At[tn])}else if(G.isInstancedMesh)_e.renderInstances(Pt,Ie,G.count);else if(X.isInstancedBufferGeometry){let Ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,Ke);_e.renderInstances(Pt,Ie,At)}else _e.render(Pt,Ie)};function Bu(A,U,X,H){L!==null&&A.isNodeMaterial&&L.setObject(H,A),xe===!0&&Q.setState(A,X,!1),A.transparent===!0&&A.side===Sn&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Tr(A,U,H),A.side=Hi,A.needsUpdate=!0,Tr(A,U,H),A.side=Sn):Tr(A,U,H)}this.compile=function(A,U,X=null){X===null&&(X=A),L!==null&&L.renderStart(A,U,X),y=j.get(X),y.init(U),v.push(y),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),he=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,he),xe===!0&&Q.setGlobalState(this.clippingPlanes,U),L!==null&&ht.render(y.state.shadowsArray,X,U);let H=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let pt=ft[Et];Bu(pt,X,U,G),H.add(pt)}else Bu(ft,X,U,G),H.add(ft)}),y=v.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(A,U,X=null){let H=this.compile(A,U,X);return new Promise(G=>{function ft(){if(H.forEach(function(Et){let Mt=Bt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(Et)}),H.size===0){G(A);return}setTimeout(ft,10)}Te.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Uc=null;function Wp(A){Uc&&Uc(A)}function zu(){ns.stop()}function ku(){ns.start()}let ns=new Zf;ns.setAnimationLoop(Wp),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(A){Uc=A,nt.setAnimationLoop(A),A===null?ns.stop():ns.start()},nt.addEventListener("sessionstart",zu),nt.addEventListener("sessionend",ku),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,U);let X=nt.enabled===!0&&nt.isPresenting===!0,H=C!==null&&(Y===null||X)&&C.begin(R,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,Y),y=j.get(A,v.length),y.init(U),y.state.textureUnits=Xt.getTextureUnits(),v.push(y),oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):Wt.setFromProjectionMatrix(oe,Un,U.reversedDepth),he=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,he),M=dt.get(A,f.length),M.init(),f.push(M),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Fc(Et,U,-1/0,R.sortObjects)}Fc(A,U,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(y.state.lightsArray),R.sortObjects===!0&&M.sort(it,Yt),je=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,je&&wt.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let G=y.state.shadowsArray;if(ht.render(G,A,U),xe===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let Et=M.opaque,pt=M.transmissive;if(y.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(pt.length>0)for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let se=Mt[Lt];Hu(Et,pt,A,se)}je&&wt.render(A);for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let se=Mt[Lt];Vu(M,A,se,se.viewport)}}else pt.length>0&&Hu(Et,pt,A,U),je&&wt.render(A),Vu(M,A,U)}Y!==null&&k===0&&(Xt.updateMultisampleRenderTarget(Y),Xt.updateRenderTargetMipmap(Y)),H&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),gt.resetDefaultState(),q=-1,J=null,v.pop(),v.length>0?(y=v[v.length-1],Xt.setTextureUnits(y.state.textureUnits),xe===!0&&Q.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?M=f[f.length-1]:M=null,L!==null&&L.renderEnd()};function Fc(A,U,X,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Et=U.isArrayCamera?ge:Wt;if(!A.frustumCulled||A.intersectsFrustum(Et)){H&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let pt=tt.update(A),Mt=A.material;Mt.visible&&M.push(A,pt,Mt,X,Pe.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Et=U.isArrayCamera?ge:Wt;if(!A.frustumCulled||A.intersectsFrustum(Et)){let pt=tt.update(A),Mt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Pe.copy(pt.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(oe)),Array.isArray(Mt)){let Lt=pt.groups;for(let Vt=0,se=Lt.length;Vt<se;Vt++){let Pt=Lt[Vt],te=Mt[Pt.materialIndex];te&&te.visible&&M.push(A,pt,te,X,Pe.z,Pt,U)}}else Mt.visible&&M.push(A,pt,Mt,X,Pe.z,null,U)}}}let ft=A.children;for(let Et=0,pt=ft.length;Et<pt;Et++)Fc(ft[Et],U,X,H)}function Vu(A,U,X,H){let{opaque:G,transmissive:ft,transparent:Et}=A;y.setupLightsView(X),xe===!0&&Q.setGlobalState(R.clippingPlanes,X),H&&ut.viewport(ct.copy(H)),G.length>0&&Oa(G,U,X),ft.length>0&&Oa(ft,U,X),Et.length>0&&Oa(Et,U,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Hu(A,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Pt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new An(1,1,{generateMipmaps:!0,type:Pt?Pn:wn,minFilter:Ti,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let ft=y.state.transmissionRenderTarget[H.id],Et=H.viewport||ct;ft.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(W),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),je&&wt.render(X);let Vt=R.toneMapping;R.toneMapping=oi;let se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),xe===!0&&Q.setGlobalState(R.clippingPlanes,H),Oa(A,X,H),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let te=0,Ie=U.length;te<Ie;te++){let Me=U[te],{object:_e,geometry:Ke,material:At,group:mn}=Me;if(At.side===Sn&&_e.layers.test(H.layers)){let pe=At.side;At.side=$e,At.needsUpdate=!0,Gu(_e,X,H,Ke,At,mn),At.side=pe,At.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,Mt,Lt),R.setClearColor(W,st),se!==void 0&&(H.viewport=se),R.toneMapping=Vt}function Oa(A,U,X){let H=U.isScene===!0?U.overrideMaterial:null;for(let G=0,ft=A.length;G<ft;G++){let Et=A[G],{object:pt,geometry:Mt,group:Lt}=Et,Vt=Et.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),pt.layers.test(X.layers)&&Gu(pt,U,X,Mt,Vt,Lt)}}function Gu(A,U,X,H,G,ft){L!==null&&G.isNodeMaterial&&L.setObject(A,G),A.onBeforeRender(R,U,X,H,G,ft),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,U,X,H,A,ft),G.transparent===!0&&G.side===Sn&&G.forceSinglePass===!1?(G.side=$e,G.needsUpdate=!0,R.renderBufferDirect(X,U,H,G,A,ft),G.side=Hi,G.needsUpdate=!0,R.renderBufferDirect(X,U,H,G,A,ft),G.side=Sn):R.renderBufferDirect(X,U,H,G,A,ft),A.onAfterRender(R,U,X,H,G,ft)}function Wu(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function Tr(A,U,X){U.isScene!==!0&&(U=Be);let H=Bt.get(A),G=y.state.lights,ft=y.state.shadowsArray,Et=G.state.version,pt=K.getParameters(A,G.state,ft,U,X,y.state.lightProbeGridArray),Mt=K.getProgramCacheKey(pt),Lt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=I.get(A.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Lt===void 0&&(A.addEventListener("dispose",jt),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let se=Lt.get(Mt);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Et)return Xu(A,pt),se}else pt.uniforms=K.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,X,pt),A.onBeforeCompile(pt,R),se=K.acquireProgram(pt,Mt),Lt.set(Mt,se),H.uniforms=pt.uniforms;let Pt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=Q.uniform),Xu(A,pt),H.needsLights=$p(A),H.lightsStateVersion=Et,H.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Wu(y.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function qp(A,U,X,H,G){let ft=Bt.get(A),Et=ft.currentProgram.id+","+H+","+G,pt=ft.programVariants.get(Et);return pt===void 0?(pt=Tr(A,U,X),ft.programVariants.set(Et,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=G),pt}function qu(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Xu(A,U){let X=Bt.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Xp(A,U,X,H,G){U.isScene!==!0&&(U=Be),Xt.resetTextureUnits();let ft=U.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,pt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:re.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=I.get(H.envMap||Et,Mt),Vt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Ie=!!X.morphAttributes.color,Me=oi;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Me=R.toneMapping);let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ke=_e!==void 0?_e.length:0,At=Bt.get(H),mn=y.state.lights;if(xe===!0&&(he===!0||A!==J)){let Se=A===J&&H.id===q;Q.setState(H,A,Se)}let pe=!1,is=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==mn.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Lt||H.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==se||At.morphTargets!==Pt||At.morphNormals!==te||At.morphColors!==Ie||At.morphTargetsCount!==Ke||At.numLightProbeGrids!==Wu(y.state.lightProbeGridArray)?pe=!0:(At.outputColorSpace!==pt||At.toneMapping!==Me)&&(is=!0):(pe=!0,At.__version=H.version);let tn=At.currentProgram;(pe===!0||is===!0)&&(tn=is===!0?qp(H,U,G,pt,Me):Tr(H,U,G),L&&H.isNodeMaterial&&L.onUpdateProgram(H,tn,At));let Ba=!1,Pi=!1,ss=!1,ue=tn.getUniforms(),qe=At.uniforms;if(ut.useProgram(tn.program)&&(Ba=!0,Pi=!0,ss=!0),H.id!==q&&(q=H.id,Pi=!0),Ba||J!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",A.projectionMatrix),ue.setValue(z,"viewMatrix",A.matrixWorldInverse);let ke=ue.map.cameraPosition;ke!==void 0&&ke.setValue(z,Je.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Pi=!0,ss=!0)}if(At.needsLights&&(mn.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",mn.state.sunShadowMap,Xt),mn.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,Xt),mn.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",mn.state.spotShadowMap,Xt),mn.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",mn.state.pointShadowMap,Xt)),G.isSkinnedMesh){ue.setOptional(z,G,"bindMatrix"),ue.setOptional(z,G,"bindMatrixInverse");let Se=G.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ue.setValue(z,"boneTexture",Se.boneTexture,Xt))}G.isBatchedMesh&&(ue.setOptional(z,G,"batchingTexture"),ue.setValue(z,"batchingTexture",G._matricesTexture,Xt),ue.setOptional(z,G,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",G._indirectTexture,Xt),ue.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",G._colorsTexture,Xt));let Vn=X.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&D.update(G,X,tn),(Pi||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,ue.setValue(z,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(qe.envMapIntensity.value=U.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=B1()),Pi){if(ue.setValue(z,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Yp(qe,ss),ft&&H.fog===!0&&lt.refreshFogUniforms(qe,ft),lt.refreshMaterialUniforms(qe,H,rt,Tt,y.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Se=b,ke=0;for(let Kn of y.state.lightProbeGridArray)Kn.texture!==null&&(Se.textures[ke]=Kn.texture,Se.min[ke]=Kn.boundingBox.min,Se.max[ke]=Kn.boundingBox.max,Se.resolution[ke]=Kn.resolution,Se.intensity[ke]=Kn.intensity,ke++);for(let Kn in Se)Se[Kn].length=ke;qe.probesSH.value=Se.textures,qe.probesMin.value=Se.min,qe.probesMax.value=Se.max,qe.probesResolution.value=Se.resolution,qe.probesIntensity.value=Se.intensity}fr.upload(z,qu(At),qe,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fr.upload(z,qu(At),qe,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(z,"center",G.center),ue.setValue(z,"modelViewMatrix",G.modelViewMatrix),ue.setValue(z,"normalMatrix",G.normalMatrix),ue.setValue(z,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Se=H.uniformsGroups;for(let ke=0,Kn=Se.length;ke<Kn;ke++){let $u=Se[ke];_t.update($u,tn),_t.bind($u,tn)}}return tn}function Yp(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function $p(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,U,X){let H=Bt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(A.texture).__webglTexture=U,Bt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Bt.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){Y=A,O=U,k=X;let H=null,G=!1,ft=!1;if(A){let pt=Bt.get(A);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),ct.copy(A.viewport),bt.copy(A.scissor),St=A.scissorTest,ut.viewport(ct),ut.scissor(bt),ut.setScissorTest(St),q=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(A);else if(pt.__hasExternalTextures)Xt.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(pt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Lt=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?H=Lt[U][X]:H=Lt[U],G=!0):A.samples>0&&Xt.useMultisampledRTT(A)===!1?H=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[X]:H=Lt,ct.copy(A.viewport),bt.copy(A.scissor),St=A.scissorTest}else ct.copy(Rt).multiplyScalar(rt).round(),bt.copy(Gt).multiplyScalar(rt).round(),St=Jt;if(X!==0&&(H=w),ut.bindFramebuffer(z.FRAMEBUFFER,H)&&ut.drawBuffers(A,H),ut.viewport(ct),ut.scissor(bt),ut.setScissorTest(St),G){let pt=Bt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,X)}else if(ft){let pt=U;for(let Mt=0;Mt<A.textures.length;Mt++){let Lt=Bt.get(A.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,X,pt)}}else if(A!==null&&X!==0){let pt=Bt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,X)}q=-1};function Yu(A){let U=Bt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ee.textureFormatReadable(A.format),U.__typeReadable=Ee.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,H,G,ft,Et,pt=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);try{let Vt=A.textures[pt],se=Vt.format,Pt=Vt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let te=Yu(Vt);if(te.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&X>=0&&X<=A.height-G&&z.readPixels(U,X,H,G,at.convert(se),at.convert(Pt),ft)}finally{ut.bindFramebuffer(z.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,H,G,ft,Et,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(U>=0&&U<=A.width-H&&X>=0&&X<=A.height-G){let Lt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);let Vt=A.textures[pt],se=Vt.format,Pt=Vt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let te=Yu(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ie),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(U,X,H,G,at.convert(se),at.convert(Pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);let Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await mf(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ie),z.deleteSync(Me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let H=Math.pow(2,-X),G=Math.floor(A.image.width*H),ft=Math.floor(A.image.height*H),Et=U!==null?U.x:0,pt=U!==null?U.y:0;Xt.setTexture2D(A,0),ut.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Et,pt,G,ft),ut.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,H=null,G=0,ft=0){let Et,pt,Mt,Lt,Vt,se,Pt,te,Ie,Me=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(X!==null)Et=X.max.x-X.min.x,pt=X.max.y-X.min.y,Mt=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,Vt=X.min.y,se=X.isBox3?X.min.z:0;else{let ue=Math.pow(2,-G);Et=Math.floor(A.width*ue),pt=Math.floor(A.height*ue),A.isDataArrayTexture?Mt=Me.depth:A.isData3DTexture?Mt=Math.floor(Me.depth*ue):Mt=1,Lt=0,Vt=0,se=0}H!==null?(Pt=H.x,te=H.y,Ie=H.z):(Pt=0,te=0,Ie=0);let _e=at.convert(U.format),Ke=at.convert(U.type),At;U.isData3DTexture?(Xt.setTexture3D(U,0),At=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xt.setTexture2DArray(U,0),At=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(U,0),At=z.TEXTURE_2D),ut.activeTexture(z.TEXTURE0),ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let mn=ut.getParameter(z.UNPACK_ROW_LENGTH),pe=ut.getParameter(z.UNPACK_IMAGE_HEIGHT),is=ut.getParameter(z.UNPACK_SKIP_PIXELS),tn=ut.getParameter(z.UNPACK_SKIP_ROWS),Ba=ut.getParameter(z.UNPACK_SKIP_IMAGES);ut.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Lt),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,se);let Pi=A.isDataArrayTexture||A.isData3DTexture,ss=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ue=Bt.get(A),qe=Bt.get(U),Vn=Bt.get(ue.__renderTarget),Se=Bt.get(qe.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ke=0;ke<Mt;ke++)Pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,G,se+ke),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,ft,Ie+ke)),z.blitFramebuffer(Lt,Vt,Lt+Et,Vt+pt,Pt,te,Pt+Et,te+pt,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Bt.has(A)){let ue=Bt.get(A),qe=Bt.get(U);ut.bindFramebuffer(z.READ_FRAMEBUFFER,N),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Vn=0;Vn<Mt;Vn++)Pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,G,se+Vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,G),ss?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,ft,Ie+Vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,ft),G!==0?z.blitFramebuffer(Lt,Vt,Lt+Et,Vt+pt,Pt,te,Pt+Et,te+pt,z.COLOR_BUFFER_BIT,z.NEAREST):ss?z.copyTexSubImage3D(At,ft,Pt,te,Ie+Vn,Lt,Vt,Et,pt):z.copyTexSubImage2D(At,ft,Pt,te,Lt,Vt,Et,pt);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(At,ft,Pt,te,Ie,Et,pt,Mt,_e,Ke,Me.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(At,ft,Pt,te,Ie,Me.width,Me.height,Mt,_e,Me.data):z.texSubImage3D(At,ft,Pt,te,Ie,Et,pt,Mt,_e,Ke,Me):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,Pt,te,Et,pt,_e,Ke,Me.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,Pt,te,Me.width,Me.height,_e,Me.data):z.texSubImage2D(z.TEXTURE_2D,ft,Pt,te,Et,pt,_e,Ke,Me);ut.pixelStorei(z.UNPACK_ROW_LENGTH,mn),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,is),ut.pixelStorei(z.UNPACK_SKIP_ROWS,tn),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,Ba),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&Xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xt.setTextureCube(A,0):A.isData3DTexture?Xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xt.setTexture2DArray(A,0):Xt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){O=0,k=0,Y=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Zl=class{constructor(t=3){this.cell=t,this.t=[],this.s=[],this.sm=[],this.n=0}add(t,e,n,s=0,r=null,a=null,o=null){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],u=n[0]-t[0],d=n[1]-t[1],p=n[2]-t[2],x=c*p-h*d,_=h*u-l*p,m=l*d-c*u,g=Math.hypot(x,_,m);g<1e-9||(this.t.push(t[0],t[1],t[2],l,c,h,u,d,p,x/g,_/g,m/g),this.s.push(s),this.sm.push(r?[...r,...a,...o]:null),this.n++)}build(){let t=this.T=new Float64Array(this.t);this.t=null;let e=this.cell,n=1e9,s=1e9,r=-1e9,a=-1e9;for(let o=0;o<this.n;o++){let l=o*12;for(let c=0;c<3;c++){let h=t[l]+(c==1?t[l+3]:c==2?t[l+6]:0),u=t[l+2]+(c==1?t[l+5]:c==2?t[l+8]:0);n=Math.min(n,h),r=Math.max(r,h),s=Math.min(s,u),a=Math.max(a,u)}}this.x0=n-.01,this.z0=s-.01,this.nx=Math.floor((r-n)/e)+1,this.nz=Math.floor((a-s)/e)+1,this.cells=Array.from({length:this.nx*this.nz},()=>null);for(let o=0;o<this.n;o++){let l=o*12,c=t[l],h=t[l+2],u=c+t[l+3],d=h+t[l+5],p=c+t[l+6],x=h+t[l+8],_=this.ix(Math.min(c,u,p)),m=this.ix(Math.max(c,u,p)),g=this.iz(Math.min(h,d,x)),S=this.iz(Math.max(h,d,x));for(let T=g;T<=S;T++)for(let b=_;b<=m;b++){let M=T*this.nx+b;(this.cells[M]||(this.cells[M]=[])).push(o)}}return this.stamp=new Uint32Array(this.n),this.mark=0,this}ix(t){let e=Math.floor((t-this.x0)/this.cell);return e<0?0:e>=this.nx?this.nx-1:e}iz(t){let e=Math.floor((t-this.z0)/this.cell);return e<0?0:e>=this.nz?this.nz-1:e}ray(t,e,n,s,r,a,o,l,c=!1){let h=this.T,u=++this.mark,d=this.stamp,p=o,x=-1,_=0,m=0,g=this.cell,S=F=>{if(F)for(let O=0;O<F.length;O++){let k=F[O];if(d[k]===u)continue;d[k]=u;let Y=k*12,q=h[Y+9],J=h[Y+10],ct=h[Y+11],bt=s*q+r*J+a*ct;if(c?Math.abs(bt)<1e-7:bt>-1e-7)continue;let St=h[Y]-t,W=h[Y+1]-e,st=h[Y+2]-n,xt=(St*q+W*J+st*ct)/bt;if(xt<0||xt>=p)continue;let Tt=s*xt-St,rt=r*xt-W,it=a*xt-st,Yt=h[Y+3],Rt=h[Y+4],Gt=h[Y+5],Jt=h[Y+6],Wt=h[Y+7],ge=h[Y+8],xe=Yt*Yt+Rt*Rt+Gt*Gt,he=Jt*Jt+Wt*Wt+ge*ge,oe=Yt*Jt+Rt*Wt+Gt*ge,Je=Tt*Yt+rt*Rt+it*Gt,Pe=Tt*Jt+rt*Wt+it*ge,Be=xe*he-oe*oe,je=(he*Je-oe*Pe)/Be,Qe=(xe*Pe-oe*Je)/Be;je<-1e-4||Qe<-1e-4||je+Qe>1.0001||(p=xt,x=k,_=je,m=Qe)}},T=Math.floor((t-this.x0)/g),b=Math.floor((n-this.z0)/g),M=s>0?1:-1,y=a>0?1:-1,f=Math.abs(s),v=Math.abs(a),C=f<1e-9?1/0:((T+(s>0?1:0))*g+this.x0-t)/s,R=v<1e-9?1/0:((b+(a>0?1:0))*g+this.z0-n)/a,P=g/f,L=g/v,w=0,N=0;for(;w<=p&&N++<400&&(T>=0&&b>=0&&T<this.nx&&b<this.nz&&S(this.cells[b*this.nx+T]),C<R?(w=C,C+=P,T+=M):(w=R,R+=L,b+=y),w!==1/0););if(x<0)return!1;if(l){let F=x*12;l.t=p,l.i=x,l.surf=this.s[x],l.x=t+s*p,l.y=e+r*p,l.z=n+a*p,l.fx=h[F+9],l.fy=h[F+10],l.fz=h[F+11];let O=this.sm[x];if(O){let k=1-_-m,Y=k*O[0]+_*O[3]+m*O[6],q=k*O[1]+_*O[4]+m*O[7],J=k*O[2]+_*O[5]+m*O[8],ct=Math.hypot(Y,q,J);l.nx=Y/ct,l.ny=q/ct,l.nz=J/ct}else l.nx=l.fx,l.ny=l.fy,l.nz=l.fz}return!0}};var ee=(i,t,e)=>i<t?t:i>e?e:i,ln=(i,t,e)=>i+(t-i)*e,xr=(i,t,e)=>{let n=ee((e-i)/(t-i),0,1);return n*n*(3-2*n)},ve=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Jl=i=>(i=(i+Math.PI)%(2*Math.PI),i<0&&(i+=2*Math.PI),i-Math.PI);function jl(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ai=i=>Math.round(i).toString().replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F");var ap=[0,1,0],pu=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],_r=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],mu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ri=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Ql=class{constructor(t=1){this.r=jl(t),this.b={},this.col=new Zl(3),this.rails=[],this.items=[],this.gaps=[],this.lights=[],this.glows=[],this.m=new Ht,this.q=new Ht,this.stack=[],this.zones=[]}at(t,e,n,s,r){this.stack.push(this.m.clone()),this.m.multiply(new Ht().makeRotationY(s||0).setPosition(t,e,n)),r(),this.m=this.stack.pop()}P(t){let e=this.m.elements,[n,s,r]=t;return[e[0]*n+e[4]*s+e[8]*r+e[12],e[1]*n+e[5]*s+e[9]*r+e[13],e[2]*n+e[6]*s+e[10]*r+e[14]]}N(t){let e=this.m.elements,[n,s,r]=t;return[e[0]*n+e[4]*s+e[8]*r,e[1]*n+e[5]*s+e[9]*r,e[2]*n+e[6]*s+e[10]*r]}poly(t,e,n={}){var l;let s=e.map(c=>this.P(c)),r=n.n&&n.n.map(c=>this.N(c)),a=n.uv,o=[0,0,0];for(let c=1;c<s.length-1;c++){let h=_r(pu(s[c],s[0]),pu(s[c+1],s[0]));o=[o[0]+h[0],o[1]+h[1],o[2]+h[2]]}if(o=Ri(o),n.out&&mu(o,this.N(n.out))<0&&(s=s.reverse(),r=r&&r.slice().reverse(),a=a&&a.slice().reverse(),o=[-o[0],-o[1],-o[2]]),!a){let c,h;Math.abs(o[1])>.75?(c=[1,0,0],h=[0,0,-1]):(c=Ri(_r(ap,o)),h=_r(o,c)),a=s.map(u=>[mu(u,c),mu(u,h)])}if(n.vis!==!1){let c=this.b[t]||(this.b[t]=[]),h=n.c||[1,1,1],u=n.tess||3;for(let d=1;d<s.length-1;d++)c.push({p:[s[0],s[d],s[d+1]],n:r?[r[0],r[d],r[d+1]]:[o,o,o],u:[a[0],a[d],a[d+1]],c:h,ts:u,far:!!n.far})}if(n.col!==!1){let c=(l=n.surf)!=null?l:this.surfOf(t);for(let h=1;h<s.length-1;h++)r?this.col.add(s[0],s[h],s[h+1],c,r[0],r[h],r[h+1]):this.col.add(s[0],s[h],s[h+1],c)}}surfOf(t){return/bois|palette|contre/.test(t)?1:/metal|acier|conteneur|grille/.test(t)?2:/pave/.test(t)?3:/carre|tuile/.test(t)?4:/herbe/.test(t)?5:/zinc/.test(t)?6:0}box(t,e,n,s,r={}){let a=()=>{var _;let o=e/2,l=s/2,c=r.taper||0,h=o-c,u=l-c,d={c:r.c,col:r.col,tess:r.tess,far:r.far,vis:r.vis,surf:r.surf},p=r.top||t,x={...d,c:r.tc||(r.top?void 0:r.c),surf:(_=r.tsurf)!=null?_:r.surf};if(this.poly(p,[[-h,n,-u],[-h,n,u],[h,n,u],[h,n,-u]],{...x,out:[0,1,0]}),this.poly(t,[[-o,0,l],[o,0,l],[h,n,u],[-h,n,u]],{...d,out:[0,0,1]}),this.poly(t,[[-o,0,-l],[o,0,-l],[h,n,-u],[-h,n,-u]],{...d,out:[0,0,-1]}),this.poly(t,[[o,0,-l],[o,0,l],[h,n,u],[h,n,-u]],{...d,out:[1,0,0]}),this.poly(t,[[-o,0,-l],[-o,0,l],[-h,n,u],[-h,n,-u]],{...d,out:[-1,0,0]}),r.under&&this.poly(t,[[-o,0,-l],[-o,0,l],[o,0,l],[o,0,-l]],{...d,out:[0,-1,0]}),r.edges){let m=r.edges===!0?"xz":r.edges,g={type:"ledge",tag:r.tag,name:r.name,strip:r.strip};m.includes("x")&&(this.edge([[-h,n,u],[h,n,u]],g),this.edge([[h,n,-u],[-h,n,-u]],g)),m.includes("z")&&(this.edge([[h,n,u],[h,n,-u]],g),this.edge([[-h,n,-u],[-h,n,u]],g))}};this.at(r.x||0,r.y||0,r.z||0,r.ry||0,a)}edge(t,e={}){if(e.strip)for(let n=0;n<t.length-1;n++)this.bar("acier",t[n],t[n+1],.035,{col:!1,c:[.75,.75,.78],seg:4});this.rails.push({pts:t.map(n=>this.P(n)),type:e.type||"ledge",tag:e.tag,name:e.name,closed:!!e.closed,h:e.h&&e.h.map(n=>this.N(n))})}bar(t,e,n,s,r={}){var h,u,d;let a=r.seg||8,o=Ri(pu(n,e)),l=Ri(Math.abs(o[1])>.9?_r(o,[1,0,0]):_r(o,ap)),c=_r(o,l);for(let p=0;p<a;p++){let x=p/a*Math.PI*2,_=(p+1)/a*Math.PI*2,m=[0,1,2].map(b=>l[b]*Math.cos(x)+c[b]*Math.sin(x)),g=[0,1,2].map(b=>l[b]*Math.cos(_)+c[b]*Math.sin(_)),S=(h=r.r2)!=null?h:s,T=(b,M,y)=>[b[0]+M[0]*y,b[1]+M[1]*y,b[2]+M[2]*y];this.poly(t,[T(e,m,s),T(e,g,s),T(n,g,S),T(n,m,S)],{n:[m,g,g,m],out:m,c:r.c,col:(u=r.col)!=null?u:!1,tess:r.tess||4,uv:(r.uv,void 0)}),r.cap&&this.poly(t,[n,T(n,m,S),T(n,g,S)],{out:o,c:r.c,col:(d=r.col)!=null?d:!1,tess:9})}}cyl(t,e,n,s={}){this.at(s.x||0,s.y||0,s.z||0,0,()=>{var r;return this.bar(t,[0,0,0],[0,n,0],e,{seg:s.seg||14,cap:!0,col:(r=s.col)!=null?r:!0,c:s.c,r2:s.r2,tess:s.tess||3})})}rail(t,e={}){var o,l;let n=e.mat||"acier",s=e.c||[1,.72,.12],r=e.r||.045;for(let c=0;c<t.length-1;c++)this.bar(n,t[c],t[c+1],r,{c:s});let a=(o=e.ground)!=null?o:0;for(let c of e.posts||[t[0],t[t.length-1]])this.bar(n,[c[0],c[1]-((l=e.drop)!=null?l:c[1]-a),c[2]],c,r*.8,{c:s,seg:6});this.edge(t.map(c=>[c[0],c[1]+r,c[2]]),{type:"rail",tag:e.tag,name:e.name})}ramp(t,e,n,s,r={}){this.at(r.x||0,r.y||0,r.z||0,r.ry||0,()=>{let a=e/2,o={c:r.c,surf:r.surf};this.poly(r.top||t,[[-a,0,0],[a,0,0],[a,n,s],[-a,n,s]],{...o,out:[0,1,-.1]}),this.poly(t,[[-a,0,s],[a,0,s],[a,n,s],[-a,n,s]],{...o,out:[0,0,1]}),this.poly(t,[[a,0,0],[a,0,s],[a,n,s]],{...o,out:[1,0,0]}),this.poly(t,[[-a,0,0],[-a,0,s],[-a,n,s]],{...o,out:[-1,0,0]}),r.lip&&this.edge([[-a,n,s],[a,n,s]],{strip:!0})})}kicker(t,e,n,s,r={}){this.at(r.x||0,r.y||0,r.z||0,r.ry||0,()=>{let a=e/2,o=6,l=[];for(let c=0;c<=o;c++){let h=c/o;l.push([s*h,n*Math.pow(h,1.55),Ri([0,1,-n/s*1.55*Math.pow(h,.55)])])}for(let c=0;c<o;c++){let h=l[c],u=l[c+1];this.poly(r.top||t,[[-a,h[1],h[0]],[a,h[1],h[0]],[a,u[1],u[0]],[-a,u[1],u[0]]],{n:[h[2],h[2],u[2],u[2]],out:[0,1,0],c:r.tc||r.c});for(let d of[-1,1])this.poly(t,[[d*a,0,h[0]],[d*a,0,u[0]],[d*a,u[1],u[0]],[d*a,h[1],h[0]]],{out:[d,0,0],c:r.c})}this.poly(t,[[-a,0,s],[a,0,s],[a,n,s],[-a,n,s]],{out:[0,0,1],c:r.c})})}quarter(t,e,n,s={}){var h;let r=s.r||n/(1-Math.cos(1.45)),a=Math.acos(1-n/r),o=r*Math.sin(a),l=(h=s.deck)!=null?h:1.6,c=12;return this.at(s.x||0,s.y||0,s.z||0,s.ry||0,()=>{let u=e/2,d=s.side||t,p=_=>{let m=a*_/c;return[r*Math.sin(m),r*(1-Math.cos(m)),[0,Math.cos(m),-Math.sin(m)],r*m]},x=Math.max(1,Math.ceil(e/3));for(let _=0;_<c;_++){let m=p(_),g=p(_+1);for(let S=0;S<x;S++){let T=-u+e*S/x,b=-u+e*(S+1)/x;this.poly(s.top||t,[[T,m[1],m[0]],[b,m[1],m[0]],[b,g[1],g[0]],[T,g[1],g[0]]],{n:[m[2],m[2],g[2],g[2]],uv:[[T,m[3]],[b,m[3]],[b,g[3]],[T,g[3]]],out:m[2],c:s.tc||s.c})}for(let S of[-1,1])this.poly(d,[[S*u,0,m[0]],[S*u,0,g[0]],[S*u,g[1],g[0]],[S*u,m[1],m[0]]],{out:[S,0,0],c:s.c})}if(l>0){this.poly(s.dm||t,[[-u,n,o],[u,n,o],[u,n,o+l],[-u,n,o+l]],{out:[0,1,0],c:s.c}),this.poly(d,[[-u,0,o+l],[u,0,o+l],[u,n,o+l],[-u,n,o+l]],{out:[0,0,1],c:s.c});for(let _ of[-1,1])this.poly(d,[[_*u,0,o],[_*u,0,o+l],[_*u,n,o+l],[_*u,n,o]],{out:[_,0,0],c:s.c})}if(this.bar("acier",[-u,n,o],[u,n,o],.05,{c:[.8,.8,.84]}),this.edge([[-u,n+.03,o-.02],[u,n+.03,o-.02]],{type:"lip",h:[[0,0,-1]],tag:s.tag,name:s.name}),s.guard){let _=[[-u,n+1,o+l-.1],[u,n+1,o+l-.1]];this.bar("acier",..._,.04,{c:s.gc||[.4,.42,.46]});for(let m=0;m<=x;m++)this.bar("acier",[-u+e*m/x,n,o+l-.1],[-u+e*m/x,n+1,o+l-.1],.03,{c:s.gc||[.4,.42,.46],seg:5})}}),o+l}stairs(t,e,n,s,r,a={}){this.at(a.x||0,a.y||0,a.z||0,a.ry||0,()=>{let o=e/2,l=n*s,c=n*r;for(let h=0;h<n;h++){let u=l-h*s,d=h*r;h?this.poly(t,[[-o,u,d-0],[o,u,d],[o,u,d+r],[-o,u,d+r]],{out:[0,1,0],col:!1,c:a.c}):this.poly(t,[[-o,u,d],[o,u,d],[o,u,d+r],[-o,u,d+r]],{out:[0,1,0],col:!1,c:a.c}),this.poly(t,[[-o,u-s,d+r],[o,u-s,d+r],[o,u,d+r],[-o,u,d+r]],{out:[0,0,1],col:!1,c:(a.c||[1,1,1]).map(p=>p*.86)});for(let p of[-1,1])this.poly(t,[[p*o,0,d],[p*o,0,d+r],[p*o,u,d+r],[p*o,u,d]],{out:[p,0,0],c:a.c})}this.poly(t,[[-o,l,0],[o,l,0],[o,0,c],[-o,0,c]],{out:[0,1,.1],vis:!1});for(let h of a.rails||[])this.rail([[h,l+.85,-.5],[h,l+.85,0],[h,.85,c],[h,.85,c+.5]],{posts:[[h,l+.85,-.3],[h,l/2+.85,c/2],[h,.85,c+.3]],drop:.85,tag:a.tag,name:a.name,c:a.rc});for(let h of a.hubbas||[]){let p=h*(o+.25),x=p-.5/2,_=p+.5/2,m=[[x,l+.55,0],[_,l+.55,0],[_,.55,c],[x,.55,c]];this.poly(a.hm||t,m,{out:[0,1,.1],c:a.hc});for(let g of[x,_])this.poly(a.hm||t,[[g,0,0],[g,0,c],[g,.55,c],[g,l+.55,0]],{out:[g<p?-1:1,0,0],c:a.hc});this.poly(a.hm||t,[[x,0,c],[_,0,c],[_,.55,c],[x,.55,c]],{out:[0,0,1],c:a.hc}),this.poly(a.hm||t,[[x,0,0],[_,0,0],[_,l+.55,0],[x,l+.55,0]],{out:[0,0,-1],c:a.hc});for(let g of[x,_])this.edge([[g,l+.55,0],[g,.55,c]],{strip:!0,tag:a.tag,name:a.name})}})}rrect(t,e,n,s=8){let r=[];for(let[a,o,l]of[[t/2-n,e/2-n,0],[-t/2+n,e/2-n,1],[-t/2+n,-e/2+n,2],[t/2-n,-e/2+n,3]])for(let c=0;c<=s;c++){let h=(l+c/s)*Math.PI/2;r.push([a+n*Math.cos(h),o+n*Math.sin(h),-Math.cos(h),-Math.sin(h)])}return r}bowl(t,e,n,s,r,a={}){let o=a.x||0,l=a.z||0,c=a.y||0,h=this.rrect(e,n,s,a.seg||9),u=a.th||1.45,d=r/(1-Math.cos(u)),p=d*Math.sin(u),x=11,_=[];for(let S=0;S<h.length;S++){let T=h[S],b=h[(S+1)%h.length],M=Math.hypot(b[0]-T[0],b[1]-T[1]),y=Math.max(1,Math.ceil(M/2.5));for(let f=0;f<y;f++){let v=f/y;_.push([T[0]+(b[0]-T[0])*v,T[1]+(b[1]-T[1])*v,...f?[(T[2]+b[2])/2,(T[3]+b[3])/2]:[T[2],T[3]]])}}for(let S of _){let T=Math.hypot(S[2],S[3]);S[2]/=T,S[3]/=T}let m=_.length,g=[0];for(let S=0;S<m;S++){let T=_[S],b=_[(S+1)%m];g.push(g[S]+Math.hypot(b[0]-T[0],b[1]-T[1]))}return this.at(o,c,l,0,()=>{let S=(M,y)=>{let f=_[M%m],v=u*(1-y/x),C=p-d*Math.sin(v);return{p:[f[0]+f[2]*C,-r+d*(1-Math.cos(v)),f[1]+f[3]*C],n:Ri([f[2]*Math.sin(v),Math.cos(v),f[3]*Math.sin(v)]),v:d*u*y/x}};for(let M=0;M<m;M++)for(let y=0;y<x;y++){let f=S(M,y),v=S(M+1,y),C=S(M+1,y+1),R=S(M,y+1),P=a.band&&y==0;this.poly(P?a.band:t,[f.p,v.p,C.p,R.p],{n:[f.n,v.n,C.n,R.n],uv:[[g[M],f.v],[g[M+1],v.v],[g[M+1],C.v],[g[M],R.v]],out:f.n,c:P?a.bc:a.c})}let T=_.map(M=>[M[0]+M[2]*p,-r,M[1]+M[3]*p]);this.area(a.fm||t,T.map(M=>[M[0],M[2]]),[],-r,{c:a.fc||a.c,tess:1.4});let b=_.map(M=>[M[0]+M[2]*.02,.05,M[1]+M[3]*.02]);for(let M=0;M<m;M++)this.bar(a.cope||"margelle",[_[M][0],0,_[M][1]],[_[(M+1)%m][0],0,_[(M+1)%m][1]],.085,{c:a.cc||[1,1,1],seg:6,tess:9});this.edge([...b,b[0]],{type:"lip",closed:!0,h:_.map((M,y)=>{let f=_[(y+1)%m];return Ri([M[2]+f[2],0,M[3]+f[3]])}),tag:a.tag,name:a.name})}),_.map(S=>{let T=this.P([S[0]+o,0,S[1]+l]);return[T[0],T[2]]})}area(t,e,n,s,r={}){let a=e.map(c=>new Ct(c[0],c[1])),o=n.map(c=>c.map(h=>new Ct(h[0],h[1])));ps.isClockWise(a)&&a.reverse(),o.forEach(c=>{ps.isClockWise(c)||c.reverse()});let l=[...a,...o.flat()];for(let c of ps.triangulateShape(a,o))this.poly(t,c.map(h=>[l[h].x,s,l[h].y]),{out:[0,1,0],tess:r.tess||1.5,c:r.c,surf:r.surf,col:r.col})}rect(t,e,n,s){return[[t,e],[n,e],[n,s],[t,s]]}plane(t,e,n,s={}){this.at(s.x||0,s.y||0,s.z||0,s.ry||0,()=>this.poly(t,[[-e/2,0,0],[e/2,0,0],[e/2,n,0],[-e/2,n,0]],{uv:s.uv||[[0,0],[1,0],[1,1],[0,1]],out:[0,0,1],col:!1,c:s.c,tess:99}))}ball(t,e,n={}){var p,x;let s=new na(1,(p=n.det)!=null?p:1),r=s.attributes.position,a=n.sx||1,o=n.sy||1,l=n.sz||1,c=n.jit||0,h=new Map,u=_=>{let m=r.getX(_),g=r.getY(_),S=r.getZ(_),T=[m,g,S].map(M=>M.toFixed(3)).join(),b=h.get(T);return b===void 0&&(b=1+(this.r()-.5)*c,h.set(T,b)),[(n.x||0)+m*e*a*b,(n.y||0)+g*e*o*b,(n.z||0)+S*e*l*b]},d=_=>Ri([r.getX(_)/a,r.getY(_)/o,r.getZ(_)/l]);for(let _=0;_<r.count;_+=3)this.poly(t,[u(_),u(_+1),u(_+2)],{n:n.flat?void 0:[d(_),d(_+1),d(_+2)],col:(x=n.col)!=null?x:!1,c:n.c,tess:99,far:n.far})}tree(t,e,n=5,s=[.55,.75,.35],r={}){let a=r.y||0;this.at(t,a,e,this.r()*6,()=>{this.bar("ecorce",[0,0,0],[.1,n*.6,0],.16,{r2:.09,seg:7,col:!0});for(let o=0;o<4;o++){let l=o*1.7;this.bar("ecorce",[.1,n*.5,0],[Math.cos(l)*n*.2,n*.75,Math.sin(l)*n*.2],.07,{r2:.03,seg:5})}for(let o=0;o<7;o++){let l=this.r()*6.28,c=this.r()*n*.24,h=.75+this.r()*.45;this.ball("feuille",n*(.17+this.r()*.09),{x:Math.cos(l)*c,z:Math.sin(l)*c,y:n*(.68+this.r()*.3),jit:.35,sy:.8,c:s.map(u=>u*h*.62),det:2})}})}lamp(t,e,n=5,s={}){this.at(t,s.y||0,e,s.ry||0,()=>{let r=s.c||[.16,.18,.2];this.bar("acier",[0,0,0],[0,.6,0],.11,{r2:.07,c:r,col:!0}),this.bar("acier",[0,.6,0],[0,n,0],.055,{c:r,col:!0}),this.bar("acier",[0,n,0],[0,n+.15,.9],.04,{c:r}),this.box("acier",.3,.1,.55,{y:n+.1,z:1,c:r,col:!1,under:!0}),this.poly("lueur",[[-.12,n+.09,.78],[.12,n+.09,.78],[.12,n+.09,1.22],[-.12,n+.09,1.22]],{out:[0,-1,0],col:!1,c:s.lc||[1,.8,.5]}),this.glows.push({p:this.P([0,n,1]),c:s.lc||[1,.8,.5],s:s.gs||2.4})})}item(t,e,n,s,r={}){let a=this.P([e,n,s]);this.items.push({kind:t,p:a,...r})}gap(t,e,n,s,r){this.gaps.push({id:t,name:e,pts:n,a:s,b:r})}meshData(){let t={};for(let e in this.b){let n=[],s=[],r=[],a=[],o=[],l=new Map,c=(d,p,x,_)=>{let m=d[0].toFixed(3)+","+d[1].toFixed(3)+","+d[2].toFixed(3)+","+p[0].toFixed(2)+","+p[1].toFixed(2)+","+p[2].toFixed(2)+","+x[0].toFixed(2)+","+x[1].toFixed(2)+","+_[0].toFixed(2)+_[1].toFixed(2)+_[2].toFixed(2),g=l.get(m);return g===void 0&&(g=n.length/3,l.set(m,g),n.push(...d),s.push(...p),r.push(...x),a.push(..._)),g},h=(d,p)=>d.map((x,_)=>(x+p[_])/2),u=(d,p,x,_,m,g)=>{let S=[0,1,2].map(f=>{let v=d[f],C=d[(f+1)%3];return g<9&&(v[0]-C[0])**2+(v[1]-C[1])**2+(v[2]-C[2])**2>m*m}),T=S[0]+S[1]+S[2];if(!T){o.push(...[0,1,2].map(f=>c(d[f],p[f],x[f],_)));return}let b=f=>[d[f],p[f],x[f]],M=f=>{let v=(f+1)%3;return[h(d[f],d[v]),Ri(h(p[f],p[v])),h(x[f],x[v])]},y=(f,v,C)=>u([f[0],v[0],C[0]],[f[1],v[1],C[1]],[f[2],v[2],C[2]],_,m,g+1);if(T==3){let f=M(0),v=M(1),C=M(2);y(b(0),f,C),y(f,b(1),v),y(C,v,b(2)),y(f,v,C)}else if(T==1){let f=S.indexOf(!0),v=M(f);y(b(f),v,b((f+2)%3)),y(v,b((f+1)%3),b((f+2)%3))}else{let f=S.indexOf(!1),v=b(f),C=b((f+1)%3),R=b((f+2)%3),P=M((f+1)%3),L=M((f+2)%3);y(P,R,L),y(v,C,P),y(v,P,L)}};for(let d of this.b[e])u(d.p,d.n,d.u,d.c,d.ts,0);t[e]={pos:n,nor:s,uv:r,col:a,idx:o}}return t}};var gu={asphalte:{t:"asphalte",s:6,r:.92,n:1},beton:{t:"beton",s:6,r:.88,n:.8},lisse:{t:"lisse",s:7,r:.62,n:.7},brique:{t:"brique",s:2.6,r:.9,n:1},pave:{t:"pave",s:2.2,r:.78,n:1},dalle:{t:"dalle",s:3.2,r:.75,n:.8},bois:{t:"bois",s:2,r:.72,n:.9},contre:{t:"contre",s:2.44,r:.6,n:.7},conteneur:{t:"conteneur",s:2.4,r:.55,m:.25,n:1},metal:{t:"metal",s:3,r:.5,m:.35,n:.6},acier:{r:.32,m:.75},zinc:{t:"zinc",s:2.4,r:.42,m:.55,n:1},carreau:{t:"carreau",s:2.4,r:.28,n:.8},platre:{t:"platre",s:6,r:.9,n:.8},herbe:{t:"herbe",s:3,r:1,n:1},margelle:{t:"lisse",s:3,r:.6,n:.4},immeuble:{t:"immeuble",s:12,r:.85,n:.9,e:"immeubleE"},usine:{t:"usine",s:12,r:.85,n:.9},feuille:{r:.85,flat:1},ecorce:{r:.95},plastique:{r:.35},verre:{r:.08,m:.6},lueur:{glow:1},fresque0:{t:"fresque0",s:1,r:.8},fresque1:{t:"fresque1",s:1,r:.8},fresque2:{t:"fresque2",s:1,r:.8},fresque3:{t:"fresque3",s:1,r:.8}},op={},lp=4,z1=new ra,bs=(i,t)=>op[i]||(op[i]=new Promise(e=>z1.load("tex/"+i+".webp",n=>{n.wrapS=n.wrapT=Js,n.anisotropy=lp,t&&(n.colorSpace=Fe),e(n)},void 0,()=>e(null)))),k1=`varying vec3 d;uniform vec3 zen,hor,gnd,sunC,sunD,cloudC;uniform float cov,stars,sunS;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<6;i++){t+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return t;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.52));float s=max(dot(v,sunD),0.);
c+=sunC*(pow(s,6.)*.16+pow(s,40.)*.3)*(1.-stars);c+=sunC*smoothstep(sunS,sunS+.0006,s)*4.;
if(y>.0){vec2 p=v.xz/(y+.13)*1.15;float f=fb(p+3.);float g=fb(p+3.+sunD.xz*.16);float k=smoothstep(1.-cov,1.-cov+.32,f)*smoothstep(0.,.14,y);float lit=clamp(.62+(f-g)*3.2,0.,1.);c=mix(c,mix(cloudC*.62,cloudC*1.12+sunC*pow(s,5.)*.35,lit),k*.88);
if(stars>0.){vec2 q=v.xz/(y+.35)*90.;vec2 i=floor(q);float r=h(i);c+=stars*(1.-k)*step(.975,r)*smoothstep(.34,.0,length(fract(q)-.5))*vec3(.8,.9,1.)*fract(r*91.);}}
else c=mix(hor,mix(hor,gnd,.4),smoothstep(0.,-.3,y));gl_FragColor=vec4(c,1.);}`,Kl=class{constructor(t,e){this.R=t,this.scene=e,lp=Math.min(8,t.capabilities.getMaxAnisotropy()),this.g=null}async load(t,e,n=()=>{}){this.dispose();let s=new Ql(t.seed||5);t.build(s),s.col.build(),this.kit=s,this.def=t,n(.25);let r=await(await fetch("ao/"+t.id+".bin")).arrayBuffer(),a=new Uint32Array(r,0,1)[0],o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a))),l=4+a;n(.45);let c=o.map(d=>d[0]),h=this.g=new ye,u=0;this.tris=0,await Promise.all(c.map(async d=>{let p=gu[d];p&&p.t&&await Promise.all([bs(p.t,!0),!/^fresque/.test(p.t)&&bs(p.t+"_n"),p.e&&bs(p.e,!0)]),n(.45+.4*(++u/c.length))}));for(let[d,p,x,_]of o){let m=gu[d],g=(w,N)=>{let F=new w(r,l,N);return l+=F.byteLength,F},S=g(Float32Array,p*3),T=g(Float32Array,p*2),b=g(Int8Array,p*4),M=g(Uint8Array,p*4),y=g(Uint32Array,x);if(!m){console.error("mati\xE8re inconnue",d);continue}let f=new be,v=1/(m.s||1);f.setAttribute("position",new de(S,3)),f.setAttribute("normal",new de(b,4,!0)),f.setAttribute("uv",new de(T.map(w=>w*v),2));let C=new Float32Array(p*3),R=new Uint8Array(p);for(let w=0;w<p;w++){R[w]=M[w*4+3];for(let N=0;N<3;N++)C[w*3+N]=M[w*4+N]/255*_}f.setAttribute("color",new de(C,3)),f.setAttribute("aoV",new de(R,1,!0)),f.setIndex(new de(y,1)),this.tris+=x/3;let P=await this.material(d,t),L=new Ut(f,P);L.receiveShadow=!m.glow,L.castShadow=!m.glow&&d!=="verre",L.matrixAutoUpdate=!1,h.add(L)}if(this.scene.add(h),this.sky(t,e),s.glows.length){let d=this.glowTex||(this.glowTex=xu());for(let p of s.glows){let x=new us(new Ui({map:d,color:new Ot(...p.c),blending:Gi,depthWrite:!1,transparent:!0,opacity:t.night?.62:.16,fog:!1}));x.position.set(...p.p),x.scale.setScalar(p.s*(t.night?1.5:1)),h.add(x)}}if(t.water){let d=t.water,p=(await bs("platre_n")).clone();p.repeat.set(d.w/9,d.d/9),p.needsUpdate=!0,this.waterT=p;let x=new Ut(new ms(d.w,d.d),new Ce({color:d.c,roughness:.12,metalness:.2,normalMap:p,normalScale:new Ct(1.3,1.3)}));x.rotation.x=-Math.PI/2,x.position.set(d.x,d.y,d.z),h.add(x)}else this.waterT=null;return n(1),this}async material(t,e){let n=gu[t];if(n.glow)return new Fi({vertexColors:!0,color:e.night?16777215:14211288,fog:!1});let s={vertexColors:!0,roughness:n.r,metalness:n.m||0};if(n.t){s.map=await bs(n.t,!0);let a=/^fresque/.test(n.t)?null:await bs(n.t+"_n");a&&(s.normalMap=a,s.normalScale=new Ct(n.n,n.n))}n.flat&&(s.flatShading=!1),n.e&&e.night&&(s.emissiveMap=await bs(n.e,!0),s.emissive=new Ot(1,1,1),s.emissiveIntensity=1.3),e.wet&&/asphalte|beton|lisse|zinc|pave/.test(t)&&(s.roughness*=e.wet);let r=new Ce(s);return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aoV;varying float vAo;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAo=aoV;vWp=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;varying vec3 vWp;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float mac=nn(vWp.xz*.13+vWp.y*.21)*.6+nn(vWp.xz*.47+vWp.y*.3)*.4;diffuseColor.rgb*=.8+.4*mac;diffuseColor.rgb*=mix(1.,vAo,.45);`).replace("#include <aomap_fragment>","float aoo=vAo*vAo;reflectedLight.indirectDiffuse*=aoo;reflectedLight.indirectSpecular*=aoo;")},r}sky(t,e){var x,_,m,g,S,T,b;let n=t.sky,s=M=>new Ot(M),r=new B(...n.sun).normalize();this.sunDir=r;let a=new bn({side:$e,depthWrite:!1,uniforms:{zen:{value:s(n.zen)},hor:{value:s(n.hor)},gnd:{value:s(n.gnd)},sunC:{value:s(n.sunC)},cloudC:{value:s(n.cloud)},sunD:{value:r},cov:{value:(x=n.cov)!=null?x:.5},stars:{value:n.stars||0},sunS:{value:(_=n.sunS)!=null?_:.9992}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:k1}),o=new hs;o.add(new Ut(new vn(20,20,20),a)),this.cube&&this.cube.dispose(),this.env&&this.env.dispose();let l=this.cube=new Ms(e.sky||768,{type:Pn,generateMipmaps:!0,minFilter:Ti});new Vi(.1,50,l).update(this.R,o);let c=new pr(this.R);this.env=c.fromCubemap(l.texture),c.dispose(),this.scene.background=l.texture,this.scene.backgroundRotation.set(0,0,0),this.scene.environment=this.env.texture,this.scene.environmentIntensity=(m=n.env)!=null?m:.7,this.scene.fog=new Hr(s(n.fog||n.hor),n.f0||40,n.f1||190);let h=this.sun||(this.sun=new ha);h.color=s(n.lightC||n.sunC),h.intensity=(g=n.light)!=null?g:3,h.castShadow=!0;let u=h.shadow.camera,d=e.shadowR||34;u.left=u.bottom=-d,u.right=u.top=d,u.near=1,u.far=160,u.updateProjectionMatrix(),this.shS=d,h.shadow.mapSize.x!==e.shadow&&(h.shadow.map&&h.shadow.map.dispose(),h.shadow.map=null,h.shadow.mapSize.set(e.shadow,e.shadow)),h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.shadow.radius=2,this.scene.add(h,h.target);let p=this.hemi||(this.hemi=new aa);p.color=s(n.hemi||n.zen),p.groundColor=s(n.gnd),p.intensity=(S=n.hemiI)!=null?S:.5,this.scene.add(p);for(let M of this.pts||[])this.scene.remove(M);if(this.pts=(t.points||[]).slice(0,(T=e.points)!=null?T:4).map(M=>{let y=new cr(M.c,M.i,M.d,1.8);return y.position.set(...M.p),this.scene.add(y),y}),this.suiv=null,t.night){let M=this.suiv=new cr("#ffd9b8",16,9,1.6);this.scene.add(M),this.pts.push(M)}this.R.toneMappingExposure=(b=n.exp)!=null?b:1}follow(t,e,n){if(!this.sun)return;this.suiv&&this.suiv.position.set(t.x-e*2.2,t.y+2.4,t.z-n*2.2);let s=this.shS,r=2*s/this.sun.shadow.mapSize.x,a=Math.round((t.x+e*s*.45)/r)*r,o=Math.round((t.z+n*s*.45)/r)*r;this.sun.target.position.set(a,0,o),this.sun.position.set(a,0,o).addScaledVector(this.sunDir,80)}tick(t){this.waterT&&this.waterT.offset.set(t*.012,t*.02)}dispose(){this.g&&(this.scene.remove(this.g),this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.g=null)}};function xu(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.7)"),e.addColorStop(.35,"rgba(255,255,255,.2)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new bi(i);return n.colorSpace=Fe,n}var ec=[.78,.2,.14],_u=[.13,.36,.55],yu=[.95,.66,.12],cp=[.16,.46,.38],vu=[.9,.88,.82],Sa=[.93,.42,.13],up=[.55,.57,.6];function tc(i,t,e,n,s,r={}){var o;let a=r.y||0;i.box("conteneur",2.44,2.6,r.l||6.1,{x:t,y:a,z:e,ry:n,c:s,edges:(o=r.edges)!=null?o:"z",strip:!0,top:"metal",tc:s.map(l=>l*.85),name:r.name,tag:r.tag,far:r.far,tess:r.far?7:void 0}),r.far||i.at(t,a,e,n,()=>{let l=(r.l||6.1)/2;for(let c of[-1,1])for(let h of[-1,1])i.box("acier",.14,2.62,.14,{x:c*1.19,z:h*(l-.04),c:s.map(u=>u*.6),col:!1});for(let c of[-1,1])for(let h of[-.55,-.2,.2,.55])i.bar("acier",[h,.15,c*(l+.05)],[h,2.45,c*(l+.05)],.022,{c:up,seg:5})})}function hp(i,t,e){i.at(t,0,e,0,()=>{let n=yu,s=17;for(let r of[-5,5])for(let a of[-4.5,4.5])i.box("metal",.8,s,.8,{x:r,z:a,c:n}),i.box("metal",1.3,.7,2.2,{x:r,z:a,c:[.2,.22,.25]});for(let r of[-5,5])i.box("metal",.6,.7,8.4,{x:r,y:5.6,z:0,c:n,under:!0}),i.bar("metal",[r,6,-4.3],[r,s,4.3],.16,{c:n}),i.bar("metal",[r,6,4.3],[r,s,-4.3],.16,{c:n});for(let r of[-4.5,4.5])i.box("metal",10.6,.8,.7,{y:s,z:r,c:n,under:!0,far:!0});for(let r of[-1.6,1.6])i.box("metal",.6,1.1,42,{x:r,y:s+.8,z:-9,c:n,under:!0,far:!0});for(let r=-28;r<12;r+=3)i.box("metal",3.2,.25,.25,{y:s+1.2,z:r,c:n,far:!0});i.box("metal",3,2.4,3,{y:s-1.9,z:-12,c:vu,under:!0,far:!0}),i.poly("verre",[[-1.3,s-1.6,-13.52],[1.3,s-1.6,-13.52],[1.3,s-.1,-13.52],[-1.3,s-.1,-13.52]],{out:[0,0,-1],col:!1,c:[.3,.45,.55]});for(let r of[-1,1])i.bar("acier",[r*1.6,s+2,-26],[r*1.2,s+9,2],.09,{c:n}),i.bar("acier",[r*1.2,s+1.8,2],[r*1.2,s+9,2],.2,{c:n});i.bar("acier",[0,s-1,-20],[0,8,-20],.05,{c:[.1,.1,.1]}),i.box("conteneur",2.44,2.6,6.1,{y:5.4,z:-20,c:ec,under:!0,far:!0,col:!1})})}var dp={id:"quai",name:"Quai des Grues",sub:"Port de commerce, dix-huit heures",need:0,seed:11,music:0,sky:{zen:"#3f78b5",hor:"#ffc48a",gnd:"#6d5a4c",sunC:"#ffb066",lightC:"#ffbd80",cloud:"#ffd9c0",sun:[-.72,.42,-.46],cov:.52,light:4.4,env:.85,hemi:"#8fb6e0",hemiI:.8,fog:"#eeb68c",f0:45,f1:185,exp:1.02},water:{x:0,z:-130,w:460,d:197,y:-2.2,c:"#1d4a55"},bounds:[-41,-34,41,34],spawn:{x:0,z:-9,ry:0},build(i){let t=[i.bowl("lisse",17,12,4.6,2.3,{x:-21,z:4,c:[1,1,1],fc:[.95,.97,1],name:"Bord de la fosse",tag:"fosse",cc:[.95,.55,.2]})];i.area("asphalte",i.rect(-42,-14,42,34),t,0,{c:[1.25,1.22,1.18]}),i.area("beton",i.rect(-42,-31,42,-14),[],0,{c:[1,.97,.93]}),i.box("beton",84,.42,.8,{x:0,z:-30.6,edges:"x",strip:!0,name:"Bord du quai",tag:"quai",c:[.95,.93,.9]}),i.poly("beton",[[-42,-4,-31],[42,-4,-31],[42,0,-31],[-42,0,-31]],{out:[0,0,-1],col:!1,c:[.6,.6,.6]});for(let s=-36;s<=36;s+=12)i.at(s,0,-32.2,0,()=>{i.cyl("acier",.28,.5,{y:-.2,c:[.12,.12,.13],r2:.22}),i.cyl("acier",.4,.16,{y:.3,c:[.12,.12,.13]})});for(let s=-30;s<=30;s+=4)i.poly("beton",[[s,.012,-14.4],[s+2.2,.012,-14.4],[s+2.2,.012,-14.2],[s,.012,-14.2]],{out:[0,1,0],col:!1,c:[1.5,1.2,.35]});for(let s of[-27.5,-18.5])i.box("acier",84,.02,.12,{z:s,c:[.4,.38,.36],col:!1});hp(i,-22,-23),hp(i,20,-23),i.box("lisse",12,1.15,8.4,{x:2,z:3,taper:3,edges:!1,c:[1.02,1,.97]}),i.rail([[2-4.4,1.15+.42,3],[2+4.4,1.15+.42,3]],{posts:[[-1,1.57,3],[2,1.57,3],[5,1.57,3]],ground:1.1,name:"Rail du module",tag:"module",c:Sa}),i.box("beton",11,.5,1,{x:4,z:-9.8-4,edges:"x",strip:!0,name:"Muret du docker",tag:"muret",c:[1.05,1,.94]}),i.box("beton",5,.34,1.4,{x:-9,z:-18.5,edges:!0,strip:!0,c:[1.02,.98,.92]}),i.quarter("contre",22,2.7,{x:6,z:34-1.6-2.7*1-.15,deck:1.9,name:"L\xE8vre du hangar",tag:"hangar",guard:!0,side:"bois",dm:"bois",c:[1,.96,.9]}),i.box("usine",60,12,14,{x:10,z:41.2,far:!0,c:[1,.95,.9],top:"beton"}),i.box("metal",61,.6,15,{x:10,y:12,z:41.2,far:!0,c:[.35,.4,.42]}),i.box("beton",18,1.2,10,{x:-32.5,z:29,edges:"x",strip:!0,name:"Quai de chargement",tag:"chargement",c:[1,.98,.94]}),i.stairs("beton",5,6,.2,.36,{x:-29,z:24,ry:Math.PI,rails:[0],hubbas:[1,-1],c:[1.02,1,.96],hc:[1.1,.95,.8],name:"Rampe des dockers",tag:"escalier",rc:Sa}),i.ramp("beton",4,1.2,4.6,{x:-37.4,z:19.4,c:[1.05,1,.96]}),i.box("platre",22,9,9,{x:-32.5,z:38.4,c:[.75,.82,.84],far:!0,top:"metal"});for(let s=0;s<3;s++)i.box("metal",3.4,3.1,.2,{x:-39+s*5.4,y:1.2,z:33.85,c:[_u,Sa,cp][s],col:!1}),i.box("metal",3.9,.18,1.2,{x:-39+s*5.4,y:4.5,z:33.4,c:[.25,.28,.3],col:!1,under:!0});i.quarter("lisse",18,2.5,{x:-42+1.6+2.5,z:-2,ry:-Math.PI/2,deck:1.7,tag:"ouest",c:[1,1,1]}),i.quarter("contre",20,3.1,{x:42-1.7-3.2,z:4,ry:Math.PI/2,deck:1.8,tag:"est",name:"L\xE8vre est",side:"bois",dm:"bois",c:[1,.95,.88]}),tc(i,24,-10.4,Math.PI/2,_u,{name:"Toit du conteneur",tag:"toits"}),tc(i,14.2,-10.4,Math.PI/2,ec,{name:"Toit du conteneur",tag:"toits"}),i.ramp("contre",2.44,2.6,6.4,{x:33.45,z:-10.4,ry:-Math.PI/2}),i.kicker("contre",3,1.05,2.7,{x:-7,z:15,ry:Math.PI/2}),i.kicker("contre",3,1.05,2.7,{x:4.6,z:15,ry:-Math.PI/2}),i.rail([[-2.9,.75,17.8],[3.4,.75,17.8]],{posts:[[-2.6,.75,17.8],[0,.75,17.8],[3.1,.75,17.8]],tag:"plat",name:"Rail plat",c:[.2,.65,.7]});{let s=[];for(let r=0;r<=10;r++){let a=r/10*Math.PI*.9;s.push([14-8*Math.cos(a),.62,20-5*Math.sin(a)+0])}i.rail(s,{posts:[s[0],s[3],s[5],s[7],s[10]],tag:"arc",name:"Grand arc",c:yu})}let e=[ec,_u,yu,cp,Sa,vu,up];for(let s of[-1,1])for(let r=0;r<11;r++){let a=-28.5+r*6.2,o=2+Math.floor(i.r()*3);for(let l=0;l<Math.max(o,3);l++)tc(i,s*43.4,a,0,e[Math.floor(i.r()*7)],{y:l*2.62,edges:!1,far:l>0||r%2})}for(let s=0;s<9;s++)for(let r=0;r<2+s%3;r++)tc(i,n(s),52+s*7%5*3,Math.PI/2,e[(s*3+r)%7],{y:r*2.62,edges:!1,far:!0});function n(s){return-30+s*8}i.plane("fresque0",15,7.5,{x:16,y:3.7,z:34.12,ry:Math.PI});for(let[s,r,a]of[[-11,24,5],[-14,21.5,3],[33,20,4],[31.5,22.6,6]])for(let o=0;o<a;o++)i.box("bois",1.2,.13,1.1,{x:s,z:r,y:o*.15,ry:i.r()*.12,c:[.95,.85,.72]});for(let[s,r]of[[30,27],[-12.5,27.5]])i.at(s,0,r,.4,()=>{i.bar("bois",[0,.75,-.45],[0,.75,-.35],.75,{seg:18,cap:!0,col:!0}),i.bar("bois",[0,.75,.45],[0,.75,.35],.75,{seg:18,cap:!0,col:!0}),i.bar("plastique",[0,.75,-.4],[0,.75,.4],.5,{seg:14,c:[.1,.1,.12],col:!0})});i.at(6,-2.2,-47,0,()=>{let s=[.12,.22,.3];i.box("metal",64,6.2,13,{taper:0,c:s,far:!0,col:!1}),i.box("metal",64.2,.6,13.2,{y:.2,c:ec,far:!0,col:!1}),i.box("metal",9,8,10,{x:27,y:6.2,c:vu,far:!0,col:!1}),i.box("verre",9.1,1,10.1,{x:27,y:12,c:[.2,.3,.36],far:!0,col:!1}),i.cyl("metal",1.3,4,{x:28.5,y:14.2,c:Sa,col:!1});for(let r=0;r<8;r++)for(let a=0;a<1+r*5%4;a++)for(let o=0;o<4;o++)i.box("conteneur",6,2.6,2.44,{x:-27+r*6.2,y:6.2+a*2.6,z:-3.8+o*2.5,c:e[(r*2+a*3+o*5)%7],far:!0,col:!1})});for(let[s,r]of[[-34,-12],[34,-16.5],[-13,-12.5],[27,12]])i.lamp(s,r,6.5,{ry:s>0?-1.2:1.2});for(let s=0;s<26;s++){let r=.2+s/26*2.75;i.box("immeuble",15,12+Math.floor(i.r()*9)*3,12,{x:Math.cos(r)*(130+i.r()*30),z:Math.sin(r)*(120+i.r()*30),ry:-r,far:!0,col:!1,c:[.62,.66,.72]})}for(let[s,r,a]of[[2,3.6,3],[19.1,4.5,-10.4],[-21,2.9,-3],[36.6,5.3,4],[-29,3.4,21]])i.item("c",s,r,a);for(let[s,r]of[[-4,10],[24,1],[12,-27.8],[-33,14.5],[-11,-6]])i.item("s",s,0,r);i.gap("toits","Saut de conteneur",600,[20,1.8,-12,28,4,-8.8],[10.8,1.8,-12,17.6,4,-8.8]),i.gap("kick","Double tremplin",350,[-8,.4,13,-3.6,3,17],[.8,.3,13,5,3,17]),i.gap("marches","Par-dessus les marches",450,[-34,.9,23.2,-24,3.8,34],[-34,-.2,12,-24,.6,21.6])},kinds:{c:"mouette",s:"bidon"},goals:[{t:"score",n:12e3},{t:"score",n:4e4},{t:"score",n:1e5},{t:"combo",n:15e3},{t:"c",txt:"D\xE9loger les 5 mouettes"},{t:"s",txt:"Renverser les 5 bidons"},{t:"gap",id:"toits",txt:"Sauter d\u2019un conteneur \xE0 l\u2019autre"},{t:"grind",tag:"quai",n:12,txt:"Grinder 12 m sur le bord du quai"}]};var wa=[1.04,1,.92],$i=[1,.96,.88],V1=[.18,.4,.32],H1=[.75,.24,.17],Ss=[.16,.18,.2];var fp={id:"place",name:"Place Carillon",sub:"Vieille ville, neuf heures",need:3,seed:23,music:1,sky:{zen:"#2f74c9",hor:"#d3e6f2",gnd:"#8a8171",sunC:"#fff0cf",lightC:"#fff0d8",cloud:"#ffffff",sun:[.55,.72,-.42],cov:.44,light:3.9,env:.62,hemi:"#a9cdf5",hemiI:.6,fog:"#cfe0ec",f0:55,f1:260,exp:.84},bounds:[-38,-34,38,34],spawn:{x:4,z:-26,ry:-.1},build(i){let t=i.bowl("lisse",14,14,6.98,2.1,{x:2,z:-4,seg:9,name:"Bord de la fontaine",tag:"fontaine",c:[1.02,1,.95],band:"carreau",bc:[.45,.78,.85],cc:[1.05,1,.9]});i.area("pave",i.rect(-38,-34,38,16),[t],0,{c:[1.08,1.05,1]}),i.area("dalle",i.rect(-38,16,38,34),[],2,{c:[1,.98,.95]}),i.at(2,-2.1,-4,0,()=>{i.cyl("dalle",.75,1,{c:$i,r2:.6}),i.cyl("dalle",.34,2.6,{y:1,c:$i}),i.cyl("dalle",.62,.25,{y:3.6,c:$i}),i.ball("acier",.55,{y:4.35,c:[.35,.62,.55],det:3}),i.bar("acier",[0,4.8,0],[0,5.7,0],.05,{c:[.8,.62,.2],r2:.01})}),i.poly("dalle",[[-38,0,16],[38,0,16],[38,2,16],[-38,2,16]],{out:[0,0,-1],c:[.92,.88,.8]});for(let[s,r]of[[-38,-34.6],[-29.4,-14.6],[-3.4,14],[21,38]])i.box("dalle",r-s,.42,.5,{x:(s+r)/2,y:2,z:16.25,edges:"x",strip:!0,name:"Parapet de la terrasse",tag:"parapet",c:wa});i.stairs("dalle",10,10,.2,.4,{x:-9,z:16,ry:Math.PI,rails:[-1.6,1.6],hubbas:[1,-1],c:wa,hc:$i,name:"Rampe du grand escalier",tag:"escalier",rc:Ss}),i.ramp("dalle",5,2,7.5,{x:-32,z:8.5,c:$i}),i.ramp("contre",7,2,6,{x:17.5,z:10}),i.box("dalle",20,13,12,{x:-9,y:2,z:41.5,c:[.98,.93,.84],far:!0,top:"zinc"}),i.box("dalle",7,24,7,{x:-9,y:2,z:39,c:[1.02,.97,.88],far:!0}),i.box("zinc",7.6,8,7.6,{x:-9,y:26,z:39,taper:3.6,far:!0,c:[.62,.75,.78]}),i.box("dalle",7.8,.6,7.8,{x:-9,y:19,z:39,far:!0,c:wa});for(let s of[21.8])i.at(-9,s,35.42,Math.PI,()=>{i.bar("dalle",[0,0,-.1],[0,0,.12],2.1,{seg:28,cap:!0,c:[1.15,1.12,1.05]}),i.bar("acier",[0,0,.16],[.75,.75,.16],.07,{c:Ss}),i.bar("acier",[0,0,.16],[-.25,1.5,.16],.05,{c:Ss});for(let r=0;r<12;r++){let a=r*Math.PI/6;i.bar("acier",[Math.sin(a)*1.6,Math.cos(a)*1.6,.14],[Math.sin(a)*1.9,Math.cos(a)*1.9,.14],.05,{c:Ss,seg:4})}});i.at(-9,2,35.4,Math.PI,()=>{i.box("bois",3,4.4,.2,{c:[.55,.35,.22]}),i.box("dalle",4,.5,.7,{y:4.4,c:$i});for(let s of[-1,1])i.cyl("dalle",.28,4.4,{x:s*1.8,z:.3,c:$i})}),i.quarter("contre",14,2.4,{x:-26,y:2,z:34-1.5-2.35,deck:1.5,tag:"eglise",name:"L\xE8vre du parvis",side:"bois",dm:"bois",guard:!0}),i.quarter("contre",18,2.4,{x:15,y:2,z:34-1.5-2.35,deck:1.5,tag:"eglise",name:"L\xE8vre du parvis",side:"bois",dm:"bois",guard:!0});let e=(s,r,a,o,l,c,h=0)=>{i.box("immeuble",a,l,o,{x:s,z:r,y:h,c,far:!0,top:"zinc"}),i.box("zinc",a,3.2,o,{x:s,z:r,y:h+l,taper:1.6,far:!0,c:[.68,.74,.8]});for(let u=0;u<3;u++)i.box("brique",.9,2.2,.7,{x:s-a/2+a*(u+.5)/3,z:r,y:h+l+2,far:!0,c:[1,.92,.85]})};e(-46,-20,15.9,24,12,[1,.97,.9]),e(-46,5,16,24,15,[1.02,.9,.8]),e(-46,30,15.9,24,12,[.95,1,.95]),e(46,-22,16,24,15,[1,.92,.82]),e(46,3,15.9,24,12,[1.04,1,.9]),e(46,28,16,24,15,[.96,.98,1]);for(let s=0;s<4;s++)e(-30+s*21,-42,20.9,16,[15,12,15,12][s],[[1,.95,.86],[1.03,.88,.78],[.97,1,.98],[1.04,1,.88]][s]);e(17,44,24,16,12,[1,.96,.9],2),e(-31,44,20,16,12,[1.03,.92,.84],2);for(let s=0;s<14;s++){let r=s/14*6.28;e(Math.cos(r)*(86+i.r()*20),Math.sin(r)*(80+i.r()*18),18,18,15+i.r()*9,[.92,.92,.95])}i.quarter("lisse",20,2.6,{x:38-1.6-2.55,z:-16,ry:Math.PI/2,deck:1.7,tag:"est",name:"L\xE8vre des arcades",c:[1.05,1.02,.98]}),i.quarter("lisse",22,2.6,{x:-38+1.6+2.55,z:-8,ry:-Math.PI/2,deck:1.7,tag:"ouest",name:"L\xE8vre du tabac",c:[1.05,1.02,.98]}),i.at(24,0,-1,0,()=>{i.box("bois",9,.35,7,{y:2.3,under:!0,edges:"xz",strip:!0,name:"Toit de la halle",tag:"halle",c:[.9,.7,.5]});for(let s of[-4.1,4.1])for(let r of[-3.1,3.1])i.box("bois",.3,2.3,.3,{x:s,z:r,c:[.7,.5,.35]});for(let s=0;s<9;s++)i.poly("plastique",[[-4.5+s,2.62,-3.55],[-3.5+s,2.62,-3.55],[-3.5+s,2.1,-4.3],[-4.5+s,2.1,-4.3]],{out:[0,1,-1],col:!1,c:s%2?[.95,.92,.85]:H1});for(let s=0;s<4;s++){i.box("bois",1.5,.8,.9,{x:-2.7+s*1.8,z:1.8,c:[1,.85,.65]});for(let r=0;r<7;r++)i.ball("plastique",.11,{x:-3.2+s*1.8+r%4*.32,y:.88,z:1.6+(r>3?.3:0),c:[[.9,.35,.1],[.85,.12,.1],[.35,.6,.15],[.95,.75,.1]][s]})}}),i.ramp("contre",3.4,2.65,6.4,{x:24,z:-10.9});for(let[s,r,a]of[[-17,-14,0],[-17,-20,0],[14,-24,0],[-8,-28.5,0]])i.at(s,0,r,a,()=>{i.box("dalle",5,.46,.75,{edges:"x",strip:!0,name:"Banc public",tag:"banc",c:wa})});for(let[s,r]of[[-24,-27],[27,-27.5],[-22,3]])i.box("dalle",4.6,.75,4.6,{x:s,z:r,taper:.9,c:$i}),i.box("herbe",2.6,.1,2.6,{x:s,z:r,y:.75}),i.tree(s,r,6.2,[.42,.62,.24],{y:.8});for(let[s,r]of[[-20,24],[3,25],[31,23]])i.box("dalle",3,.55,3,{x:s,y:2,z:r,edges:!0,strip:!0,name:"Jardini\xE8re",tag:"jardiniere",c:wa}),i.tree(s,r,5.4,[.4,.6,.26],{y:2.5});i.box("lisse",9,.9,6,{x:-8,z:-9.5-0,taper:2.1,c:[1.03,1,.95]}),i.rail([[-11.2,.9+.4,-9.5],[-4.8,.9+.4,-9.5]],{ground:.85,name:"Rail du chantier",tag:"chantier",c:[1,.45,.12]}),i.kicker("contre",2.8,1,2.6,{x:-25,z:-17.5,ry:0}),i.at(-33,0,-28,0,()=>{for(let s=0;s<8;s++)i.poly("plastique",[[-4+s,3.2,-5.8],[-3+s,3.2,-5.8],[-3+s,2.6,-3.6],[-4+s,2.6,-3.6]],{out:[0,1,1],col:!1,c:s%2?[.95,.92,.85]:V1})});for(let[s,r]of[[-34,-29],[-30.5,-30.3]])i.at(s,0,r,0,()=>{i.cyl("acier",.05,.72,{c:Ss}),i.cyl("metal",.42,.04,{y:.72,c:[.9,.9,.88]}),i.cyl("acier",.25,.03,{c:Ss})});let n=[[.94,.32,.18],[1,.75,.2],[.15,.65,.62],[.97,.95,.88]];for(let[s,r]of[[[-38,9,-14],[2,6,-4]],[[38,9,-14],[2,6,-4]],[[-12,14,33],[2,6,-4]]]){let a=null;for(let o=0;o<=26;o++){let l=o/26,c=[s[0]+(r[0]-s[0])*l,s[1]+(r[1]-s[1])*l-Math.sin(l*3.14)*1.6,s[2]+(r[2]-s[2])*l];if(a){i.bar("acier",a,c,.012,{seg:3,c:Ss,tess:9});let h=[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2],u=(c[0]-a[0])*.3,d=(c[2]-a[2])*.3;for(let p of[1,-1])i.poly("plastique",[[h[0]-u,h[1],h[2]-d],[h[0]+u,h[1],h[2]+d],[h[0],h[1]-.62,h[2]]],{out:[p*d,0,-p*u],col:!1,c:n[o%4]})}a=c}}i.plane("fresque1",11,5.5,{x:37.9,y:5,z:20,ry:-Math.PI/2});for(let[s,r,a]of[[-15,12,0],[10,10,0],[-28,-22,0],[33,-29,0],[-15,20,2],[9,20,2]])i.lamp(s,r,4.6,{y:a,c:[.1,.2,.18]});for(let[s,r,a]of[[2,3.4,-9.5],[24,4.4,-1],[-9,4.4,12.5],[-35.6,4.9,-8],[15,6.6,31.6]])i.item("c",s,r,a);for(let[s,r]of[[-33,-26.8],[-29.4,-28.6],[-12,-24],[12,-17],[19,-22]])i.item("s",s,0,r);i.gap("halle","Halle \xE0 la terrasse",700,[19,2.2,-5,29,5,3.4],[14,-.2,3.6,33,8,34]),i.gap("escalier","Grand escalier d\u2019un trait",500,[-14.5,1.7,15.2,-3.5,5,34],[-15,-.2,4,-3,.7,12.6]),i.gap("fontaine","Par-dessus la fontaine",1200,[-6,-.4,-12,10,.8,4],[-6,-2.3,-12,10,.8,4]),i.gaps.pop()},kinds:{c:"cloche",s:"chaise"},goals:[{t:"score",n:2e4},{t:"score",n:6e4},{t:"score",n:15e4},{t:"combo",n:25e3},{t:"c",txt:"Faire sonner les 5 cloches"},{t:"s",txt:"Renverser les 5 chaises du caf\xE9"},{t:"gap",id:"escalier",txt:"Sauter le grand escalier"},{t:"grind",tag:"escalier",n:4,txt:"Descendre une rampe du grand escalier en grind"}]};var Ta=[.35,.86,.88],nc=[1,.45,.5],Ea=[1,.78,.2],cn=[1.05,1.05,1.03],ic=[.95,.42,.3];function G1(i,t,e,n,s={}){for(let r=0;r<t.length-1;r++){let a=t[r],o=t[r+1],l=10,c=[o[0]-a[0],0,o[2]-a[2]],h=Math.hypot(c[0],c[2])||1,u=[c[2]/h,0,-c[0]/h],d=(x,_,m)=>{let g=Math.PI*(1+_/l);return[x[0]+u[0]*Math.cos(g)*m,x[1]+Math.sin(g)*m,x[2]+u[2]*Math.cos(g)*m]},p=(x,_)=>{let m=Math.PI*(1+x/l);return[u[0]*Math.cos(m)*_,Math.sin(m)*_,u[2]*Math.cos(m)*_]};for(let x=0;x<l;x++)i.poly("plastique",[d(a,x,e),d(a,x+1,e),d(o,x+1,e),d(o,x,e)],{n:[p(x,-1),p(x+1,-1),p(x+1,-1),p(x,-1)],out:p(x+.5,-1),c:n.map(_=>_*1.05),col:!1,far:!0}),i.poly("plastique",[d(a,x,e+.05),d(a,x+1,e+.05),d(o,x+1,e+.05),d(o,x,e+.05)],{n:[p(x,1),p(x+1,1),p(x+1,1),p(x,1)],out:p(x+.5,1),c:n,col:!1,far:!0});r%4===0&&a[1]-e>.4&&i.bar("metal",[a[0],0,a[2]],[a[0],a[1]-e,a[2]],.14,{c:cn,col:!0})}}function W1(i,t,e,n){i.at(t,0,e,i.r()*6,()=>{let s=[0,0,0];for(let r=1;r<=6;r++){let a=[Math.sin(r*.25)*.5,n*r/6,0];i.bar("ecorce",s,a,.2-.015*r,{r2:.18-.015*r,seg:8,c:[.62,.5,.36],col:r<4}),s=a}for(let r=0;r<11;r++){let a=r/11*6.28+i.r()*.3,o=2.3+i.r()*.6,l=s;for(let c=1;c<=5;c++){let h=c/5,u=[s[0]+Math.cos(a)*o*h,s[1]+.75*Math.sin(h*2.6)-h*h*1.35,s[2]+Math.sin(a)*o*h],d=.36*Math.sin(Math.min(1,h+.12)*2.8),p=.36*Math.sin(Math.min(1,h-.08)*2.8),x=[-Math.sin(a),0,Math.cos(a)];for(let _ of[1,-1])i.poly("feuille",[[l[0]-x[0]*p,l[1]-.08,l[2]-x[2]*p],[l[0]+x[0]*p,l[1]-.08,l[2]+x[2]*p],[u[0]+x[0]*d,u[1]-.08,u[2]+x[2]*d],[u[0]-x[0]*d,u[1]-.08,u[2]-x[2]*d]],{out:[0,_,0],col:!1,c:[.24+.07*(r%3),.45,.15],tess:99});l=u}}})}var pp={id:"bassins",name:"Les Grandes Eaux",sub:"Parc aquatique ferm\xE9, plein midi",need:8,seed:37,music:2,sky:{zen:"#1279d1",hor:"#bfe6ee",gnd:"#a79a80",sunC:"#fff6dd",lightC:"#fff4e0",cloud:"#ffffff",sun:[-.38,.8,-.46],cov:.36,light:3.7,env:.6,hemi:"#a6dcf5",hemiI:.6,fog:"#c4e6ee",f0:60,f1:260,exp:.76},bounds:[-42,-32,42,32],kill:-4.5,spawn:{x:-30,z:-8.4,ry:1.57},build(i){let t={band:"carreau",bc:[.2,.42,.75],cc:cn,fm:"carreau",fc:[.62,.92,.95],c:[.68,.95,.97]},e=[i.bowl("carreau",25,14,5.2,2.7,{x:-9,z:3,name:"Bord du grand bassin",tag:"grand",...t}),i.bowl("carreau",12,12,5.95,3,{x:17,z:14,name:"Bord du bassin rond",tag:"rond",...t,c:[.98,.86,.72],fc:[1,.9,.76],bc:[.85,.3,.26]}),i.bowl("carreau",44,5.6,2.75,1.7,{x:6,z:-19,name:"Bord de la rivi\xE8re",tag:"riviere",...t})];i.area("beton",i.rect(-42,-32,42,32),e,0,{c:[1.16,1.13,1.05]});for(let[n,s,r]of[[-19.6,-4,0],[1.6,10,Math.PI]])i.at(n,0,s,r,()=>{for(let a of[-.3,.3])i.bar("acier",[a,0,-.25],[a,.85,-.25],.028,{c:[.9,.92,.95]}),i.bar("acier",[a,.85,-.25],[a,.85,.3],.028,{c:[.9,.92,.95]}),i.bar("acier",[a,.85,.3],[a,-1,.3],.028,{c:[.9,.92,.95]})});i.box("platre",88,6,3,{x:0,z:33.6,c:cn,top:"margelle",tess:5}),i.box("platre",88,6,3,{x:0,z:-33.6,c:cn,top:"margelle",tess:5}),i.box("platre",3,6,66,{x:-43.6,z:0,c:cn,top:"margelle",tess:5}),i.box("platre",3,6,66,{x:43.6,z:0,c:cn,top:"margelle",tess:5});for(let[n,s,r,a]of[[0,32.06,88,.1],[0,-32.06,88,.1],[-42.06,0,.1,64],[42.06,0,.1,64]])for(let[o,l]of[[1.1,Ta],[1.75,Ea],[2.4,nc]])i.box("plastique",r,.42,a,{x:n,z:s,y:o,c:l,col:!1});i.quarter("lisse",22,2.6,{x:-22,z:32-1.4-2.55,deck:1.45,tag:"nord",name:"L\xE8vre des cabines",c:cn}),i.quarter("lisse",20,3.2,{x:42-1.4-3.15,z:-1,ry:Math.PI/2,deck:1.45,tag:"est",name:"L\xE8vre du snack",c:[1.05,.98,.9]}),i.quarter("lisse",22,2.6,{x:-42+1.4+2.55,z:-6,ry:-Math.PI/2,deck:1.45,tag:"ouest",name:"L\xE8vre des douches",c:cn}),i.at(-24.4,0,3,0,()=>{i.box("beton",1.3,4.6,1.6,{x:-1.4,c:cn}),i.box("beton",4.6,.22,1.2,{x:.6,y:4.6,under:!0,c:Ta});for(let n of[-.55,.55]){i.bar("acier",[-1.9,5.7,n],[1.2,5.7,n],.03,{c:Ea});for(let s of[-1.9,-.4,1.2])i.bar("acier",[s,4.8,n],[s,5.7,n],.025,{c:Ea,seg:5})}}),i.box("carreau",9,1,6,{x:27,z:-9.5,taper:2,c:[1,.8,.42]}),i.box("margelle",4.4,.42,.7,{x:27,y:1,z:-9.5,edges:"x",strip:!0,name:"Socle du dauphin",tag:"socle",c:cn});{let n=[];for(let r=0;r<=22;r++)n.push([-31+r*.62,-12.6+Math.sin(r*.42)*1.5]);for(let r=0;r<22;r++){let[a,o]=n[r],[l,c]=n[r+1],h=.42;i.poly("margelle",[[a,.48,o-h],[l,.48,c-h],[l,.48,c+h],[a,.48,o+h]],{out:[0,1,0],c:[1,.96,.92]});for(let u of[-1,1])i.poly("carreau",[[a,0,o+u*h],[l,0,c+u*h],[l,.48,c+u*h],[a,.48,o+u*h]],{out:[0,0,u],c:nc})}for(let r of[-1,1])i.edge(n.map(a=>[a[0],.48,a[1]+r*.42]),{strip:!0,name:"La vague",tag:"vague"});for(let r of[0,22]){let[a,o]=n[r];i.poly("carreau",[[a,0,o-.42],[a,0,o+.42],[a,.48,o+.42],[a,.48,o-.42]],{out:[r?1:-1,0,0],c:nc})}}{let n=[Ea,ic,Ta];for(let s=0;s<3;s++){let r=[];for(let a=0;a<=34;a++){let o=a/34;r.push([34-Math.sin(o*9+s*2.1)*(5.2-s),12.5-o*10.6+s*0,40+s*3.4-o*(3+s*2)])}G1(i,r.map(a=>[a[0]-s*9,a[1]+s*.6,a[2]]),.85,n[s])}i.box("metal",5,12,5,{x:36,z:46,c:cn,far:!0}),i.box("metal",6,.5,6,{x:36,y:12,z:46,c:nc,far:!0})}{let n=[];for(let s=0;s<=16;s++){let r=s/16;n.push([33.6-s*.95,3-2.45*r*r*(3-2*r),27.5+Math.sin(r*5)*1.1])}for(let s=0;s<16;s++){let r=n[s],a=n[s+1];i.poly("plastique",[[r[0],r[1],r[2]-.4],[a[0],a[1],a[2]-.4],[a[0],a[1],a[2]+.4],[r[0],r[1],r[2]+.4]],{out:[0,1,0],c:ic});for(let o of[-1,1])i.poly("plastique",[[r[0],r[1]-.35,r[2]+o*.4],[a[0],a[1]-.35,a[2]+o*.4],[a[0],a[1],a[2]+o*.4],[r[0],r[1],r[2]+o*.4]],{out:[0,0,o],c:ic.map(l=>l*.85)});s%4===0&&i.bar("metal",[r[0],0,r[2]],[r[0],r[1]-.3,r[2]],.09,{c:cn})}for(let s of[-1,1])i.edge(n.map(r=>[r[0],r[1],r[2]+s*.4]),{strip:!0,name:"Petit toboggan",tag:"toboggan"});i.box("lisse",5,3,8,{x:36.4,z:27.8,c:cn,edges:"z",strip:!0}),i.ramp("contre",4,3,8,{x:36.4,z:15.8})}i.at(-2,0,-27.4+55,Math.PI,()=>{}),i.at(3,0,28.6,Math.PI,()=>{i.box("platre",9,3,4,{c:[1,.92,.85]}),i.box("plastique",10,.35,5.4,{y:3,z:.4,under:!0,c:ic}),i.box("bois",7,.12,.8,{y:1.05,z:2.2,under:!0,c:[1,.85,.65]}),i.poly("acier",[[-3.4,1.2,2.02],[3.4,1.2,2.02],[3.4,2.6,2.02],[-3.4,2.6,2.02]],{out:[0,0,1],col:!1,c:[.2,.25,.28]})}),i.rail([[-14,.6,16],[-4,.6,16]],{posts:[[-13.6,.6,16],[-9,.6,16],[-4.4,.6,16]],name:"Barre du p\xE9diluve",tag:"pediluve",c:Ta}),i.rail([[-34,.55,8],[-34,.55,18]],{name:"Barre des vestiaires",tag:"vestiaire",c:Ea}),i.kicker("contre",3.4,1.3,3.8,{x:6,z:-12.1,ry:Math.PI}),i.box("carreau",6,.42,1.4,{x:17,z:2.6,edges:"x",strip:!0,name:"Margelle ronde",tag:"margelle",c:[.95,.98,1]}),i.plane("fresque2",16,4.4,{x:-22,y:1.2+1.6,z:-32,ry:0,uv:[[0,.18],[1,.18],[1,.82],[0,.82]]});for(let[n,s,r]of[[-30,-26,.3],[-27.6,-26.4,.1],[31,-26,-.4],[-33,24,1]])i.at(n,0,s,r,()=>{for(let a=0;a<7;a++)i.box("plastique",.62,.04,.16,{y:.34,z:-.7+a*.21,c:cn,col:!1});i.poly("plastique",[[-.31,.38,.72],[.31,.38,.72],[.31,.95,1.2],[-.31,.95,1.2]],{out:[0,1,-1],c:Ta,col:!1});for(let a of[-.28,.28])for(let o of[-.6,.6])i.bar("acier",[a,0,o],[a,.34,o],.02,{c:cn,seg:5})});for(let[n,s,r]of[[-37,-28,6],[-11,-29.5,7],[38,-28,6.5],[27,24,6],[-37.5,22,7],[9,-11,5.4],[28,4,6]])i.cyl("margelle",.9,.4,{x:n,z:s,c:cn}),W1(i,n,s,r);for(let n=0;n<18;n++){let s=n/18*6.28;i.ball("feuille",9+i.r()*6,{x:Math.cos(s)*(72+i.r()*25),y:1,z:Math.sin(s)*(62+i.r()*20),sy:.75,c:[.16+i.r()*.1,.3,.13],det:3,jit:.3,far:!0})}for(let n=0;n<12;n++){let s=n/12*6.28+.2;i.box("immeuble",21,12+Math.floor(i.r()*6)*3,12,{x:Math.cos(s)*140,z:Math.sin(s)*130,ry:-s,far:!0,col:!1,c:[.9,.93,.96]})}for(let[n,s,r]of[[-9,2.7,-4.4],[17,3.2,20],[-14,-.3,-19],[38.8,5.6,-1],[-34,2.2,13]])i.item("c",n,s,r);for(let[n,s]of[[-28,-22.5],[10,2],[-20,14],[32,-20.5],[8,24]])i.item("s",n,0,s);i.gap("riviere","Franchir la rivi\xE8re",600,[1,.3,-16.6,11,4,-9],[-2,-.3,-32,15,1,-21.7]),i.gap("rond","D\u2019un bassin \xE0 l\u2019autre",900,[-22,-1.4,-5,4,.6,11],[11,-3.2,8,23,.6,20]),i.gaps[1].two=1,i.gaps.pop()},kinds:{c:"canard",s:"parasol"},goals:[{t:"score",n:3e4},{t:"score",n:9e4},{t:"score",n:22e4},{t:"combo",n:4e4},{t:"c",txt:"Attraper les 5 canards"},{t:"s",txt:"Renverser les 5 parasols"},{t:"gap",id:"riviere",txt:"Franchir la rivi\xE8re d\u2019un saut"},{t:"grind",tag:"grand",n:15,txt:"Grinder 15 m au bord du grand bassin"}]};var sc=[.92,1,1.1],Mu=[.85,.8,.78],q1=[1.9,.35,.85],X1=[.25,1.7,1.6],Y1=[1.9,1.15,.42],mp={id:"toits",name:"Toits de Zinc",sub:"Septi\xE8me \xE9tage, minuit pile",need:14,seed:51,music:3,night:!0,wet:.62,sky:{zen:"#0a1030",hor:"#4a3a6e",gnd:"#1a1830",sunC:"#b9c8ff",lightC:"#a9bcff",cloud:"#4a4575",sun:[.5,.6,-.62],cov:.4,light:2.3,env:1.15,hemi:"#737ba6",hemiI:1.1,fog:"#3a3160",f0:40,f1:210,stars:1,sunS:.9985,exp:1.12},points:[{p:[0,4.5,12],c:"#ff5f9e",i:60,d:26},{p:[-24,4,-14],c:"#ffae55",i:45,d:22},{p:[28,5.5,4],c:"#35e0d0",i:50,d:24},{p:[4,3.5,-26],c:"#ffb75e",i:40,d:20}],bounds:[-46,-42,46,38],kill:-6,spawn:{x:-6,z:-9,ry:.25},build(i){let t=(r,a,o,l,c,h={})=>{i.area(h.m||"lisse",i.rect(r,a,o,l),h.holes||[],c,{c:h.c||[.9,.85,.84]});let u=(r+o)/2,d=(a+l)/2,p=o-r,x=l-a,_=30;for(let[m,g,S]of[[[r,l],[o,l],[0,0,1]],[[r,a],[o,a],[0,0,-1]],[[o,a],[o,l],[1,0,0]],[[r,a],[r,l],[-1,0,0]]])i.poly("immeuble",[[m[0],c-_,m[1]],[g[0],c-_,g[1]],[g[0],c,g[1]],[m[0],c,m[1]]],{out:S,far:!0,c:[.75,.75,.85],uv:S[0]?[[m[1],-_],[g[1],-_],[g[1],0],[m[1],0]]:[[m[0],-_],[g[0],-_],[g[0],0],[m[0],0]]})},e=(r,a,o,l={})=>{let c=Math.hypot(a[0]-r[0],a[1]-r[1]),h=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);i.box("brique",c,l.h||.5,.45,{x:(r[0]+a[0])/2,z:(r[1]+a[1])/2,y:o,ry:h,edges:"x",strip:!0,name:l.name||"Corniche",tag:l.tag||"corniche",c:Mu,top:"zinc"})},n=i.bowl("lisse",13,10,4.6,2.1,{x:-12,z:8,name:"Bord du r\xE9servoir",tag:"reservoir",c:[.8,.84,.95],cc:[1.7,.5,.9],th:1.42});t(-26,-18,16,20,0,{holes:[n]}),e([-26,19.8],[16,19.8],0,{h:.55}),e([-25.8,-6],[-25.8,20],0),e([-26,-17.8],[-4,-17.8],0),e([10,-17.8],[16,-17.8],0),e([15.8,10],[15.8,20],0),e([15.8,-18],[15.8,-3.5],0),t(20.5,-16,42,24,1.5),e([20.5,23.8],[42,23.8],1.5),e([20.5,-15.8],[42,-15.8],1.5),e([20.7,11],[20.7,24],1.5),e([20.7,-16],[20.7,-4.5],1.5),i.quarter("contre",26,2.8,{x:42-1.4-2.8,y:1.5,z:4,ry:Math.PI/2,deck:1.4,tag:"neon",name:"L\xE8vre du n\xE9on",side:"bois",dm:"bois",guard:!0,c:[.95,.85,.82]}),t(-14,-40,24,-22.5,-1.4),e([-14,-39.8],[24,-39.8],-1.4),e([-13.8,-40],[-13.8,-22.5],-1.4),e([23.8,-40],[23.8,-22.5],-1.4),i.quarter("contre",20,2.5,{x:4,y:-1.4,z:-40+1.4+2.5,ry:Math.PI,deck:1.3,tag:"sud",name:"L\xE8vre de la cour",side:"bois",dm:"bois",c:[.95,.85,.82]}),t(-44,-22,-30.2,4,.6),e([-43.8,-22],[-43.8,4],.6),e([-44,-21.8],[-30.2,-21.8],.6),e([-44,3.8],[-30.2,3.8],.6),i.quarter("lisse",14,2.3,{x:-44+1.3+2.3,y:.6,z:-9,ry:-Math.PI/2,deck:1.2,tag:"ouest",name:"L\xE8vre du pigeonnier",c:[.85,.88,1]}),i.ramp("contre",5,1.5,4.3+.4,{x:15.9-.1,z:3.4,ry:Math.PI/2,c:[1,.9,.8]}),i.kicker("contre",5,.9,2.6,{x:3,z:-15.2,ry:Math.PI,c:[1,.9,.8]}),i.kicker("contre",4,.8,2.4,{x:-23.4,z:-12,ry:-Math.PI/2,c:[1,.9,.8]}),i.kicker("contre",4,.8,2.4,{x:-32.8,y:.6,z:-12,ry:Math.PI/2,c:[1,.9,.8]}),i.poly("bois",[[11.4-6.9+6.9,-1.4,-24.5],[9.4-0,-1.4,-24.5],[9.4,0,-17.9],[11.4,0,-17.9]].map(o=>[o[0]-3.2+3.2,o[1],o[2]]),{out:[0,1,0],c:[.9,.75,.6]}),i.box("zinc",10,1.5,7,{x:4,z:4,taper:2.3,c:sc}),i.rail([[1.2,1.5+.42,4],[6.8,1.5+.42,4]],{ground:1.45,name:"Fa\xEEtage",tag:"faitage",c:[.25,.9,.85]}),i.ramp("zinc",14,2.6,4.5,{x:-9,z:15.1,c:sc}),i.box("brique",14,2.6,.5,{x:-9,z:19.8,c:Mu}),i.ramp("zinc",9,2.2,3.8,{x:27.5,y:1.5,z:19.6,c:sc});for(let[r,a,o,l,c,h]of[[9,0,-8.5,6,2.2,0],[30,1.5,-8,6,2.2,Math.PI/2],[-4,-1.4,-30.5,7,2.2,0]])i.at(r,a,o,h,()=>{i.box("acier",l,.5,c,{c:[.2,.22,.28],edges:!0,strip:!0,name:"Verri\xE8re",tag:"verriere"});for(let u=0;u<l;u++)for(let d of[-1,1])i.poly("lueur",[[-l/2+u+.08,.515,d>0?.06:-c/2+.12],[-l/2+u+.92,.515,d>0?.06:-c/2+.12],[-l/2+u+.92,.515,d>0?c/2-.12:-.06],[-l/2+u+.08,.515,d>0?c/2-.12:-.06]],{out:[0,1,0],col:!1,c:[1,.66,.3]});i.glows.push({p:i.P([0,1,0]),c:[1,.6,.25],s:5})});let s=(r,a,o,l,c=0)=>i.at(r,a,o,c,()=>{i.box("brique",l*.8+.3,2.3,.9,{c:Mu}),i.box("beton",l*.8+.5,.16,1.1,{y:2.3,c:[.8,.8,.85]});for(let h=0;h<l;h++)i.cyl("brique",.17,.62,{x:(h-(l-1)/2)*.8,y:2.46,c:[1.05,.62,.45],r2:.13})});s(-21,0,-1.5,3),s(12.5,0,16.5,4),s(24,1.5,12.5,3,Math.PI/2),s(-36.5,.6,1.6,4),s(20,-1.4,-26,3,Math.PI/2),s(-10.5,-1.4,-26,2);for(let[r,a,o]of[[-1,0,-13.5],[36,1.5,-12.5],[14,-1.4,-35]])i.box("metal",1.8,1.1,1.3,{x:r,y:a,z:o,c:[.7,.74,.82],edges:!0}),i.at(r,a+1.1,o,0,()=>i.cyl("acier",.42,.12,{c:[.15,.16,.2]}));i.at(37,1.5,20,0,()=>{for(let r of[-1.1,1.1])for(let a of[-1.1,1.1])i.bar("metal",[r,0,a],[r*.9,3.6,a*.9],.1,{c:[.3,.3,.36],col:!0});i.cyl("bois",1.75,3,{y:3.6,c:[.7,.5,.4],seg:18}),i.at(0,6.6,0,0,()=>i.bar("zinc",[0,0,0],[0,1.3,0],1.95,{r2:.05,seg:18,c:sc}))}),i.at(0,0,20.6,Math.PI,()=>{for(let a of[-6,-2,2,6])i.bar("metal",[a,-.5,-.4],[a,7.2,-.4],.09,{c:[.25,.25,.3]});i.plane("fresque3",13,6.2,{y:1.3});let r=[[-6.6,1.2],[6.6,1.2],[6.6,7.6],[-6.6,7.6],[-6.6,1.2]];for(let a=0;a<4;a++)i.bar("lueur",[...r[a],.05],[...r[a+1],.05],.07,{c:q1});i.glows.push({p:i.P([0,4.4,.6]),c:[1,.25,.55],s:13})});for(let[r,a,o]of[[[41.7,5.6,-9],[41.7,5.6,17],X1],[[-43.6,4.2,-16],[-43.6,4.2,-2],Y1]]){i.bar("lueur",r,a,.06,{c:o});for(let l=0;l<4;l++)i.glows.push({p:i.P([r[0],r[1],r[2]+(a[2]-r[2])*(l+.5)/4]),c:o.map(c=>c*.5),s:5})}for(let[r,a]of[[[-21,3.2,-1.5],[-1,2.4,4]],[[12.5,3.3,16.5],[24,4.6,12.5]],[[-10.5,1.7,-26],[20,1.8,-26]]]){let o=null;for(let l=0;l<=18;l++){let c=l/18,h=[r[0]+(a[0]-r[0])*c,r[1]+(a[1]-r[1])*c-Math.sin(c*3.14)*.8+.9,r[2]+(a[2]-r[2])*c];o&&(i.bar("acier",o,h,.012,{seg:3,c:[.1,.1,.12],tess:9}),i.ball("lueur",.055,{x:h[0],y:h[1]-.07,z:h[2],c:[1.6,1,.4],det:0}),l%2&&i.glows.push({p:i.P([h[0],h[1]-.07,h[2]]),c:[1,.6,.25],s:.9})),o=h}}i.rail([[-8,.55,-6],[-8,.55,-15]],{name:"Rail de minuit",tag:"minuit",c:[1,.3,.6]}),i.rail([[29,2.1,-3],[29,2.1,7]],{posts:[[29,2.1,-2.7],[29,2.1,2],[29,2.1,6.7]],ground:1.5,name:"Rail du belv\xE9d\xE8re",tag:"belvedere",c:[.25,.9,.85]}),i.edge([[15.4,.95,-6.5],[18.2,1.3,-7],[21,2.1,-7.5]],{type:"rail",name:"Le funambule",tag:"cable"}),i.bar("acier",[15.4,.9,-6.5],[18.2,1.25,-7],.04,{c:[.8,.8,.9]}),i.bar("acier",[18.2,1.25,-7],[21,2.05,-7.5],.04,{c:[.8,.8,.9]});for(let r=0;r<46;r++){let a=r/46*6.283+i.r()*.1,o=66+i.r()*70+r%3*14,l=18+i.r()*30,c=12+Math.floor(i.r()*3)*3;i.box("immeuble",c,l,12,{x:Math.cos(a)*o,y:-30,z:Math.sin(a)*o,ry:-a+1.57,far:!0,col:!1,c:[.6,.6,.75],top:"zinc"}),r%2&&i.box("zinc",c,3.5,12,{x:Math.cos(a)*o,y:-30+l,z:Math.sin(a)*o,ry:-a+1.57,taper:2,far:!0,col:!1,c:[.6,.65,.8]})}i.area("asphalte",i.rect(-120,-120,120,120),[],-30,{tess:60,c:[.5,.5,.6],col:!1});for(let r=0;r<40;r++)i.glows.push({p:[(i.r()-.5)*150,-27,(i.r()-.5)*150],c:[1,.62,.3],s:7});for(let[r,a,o]of[[4,3.6,4],[18.2,3.2,3.4],[-12,2.9,2.8],[3,.9,-20.4],[-28.2,2.4,-12]])i.item("c",r,a,o);for(let[r,a,o]of[[-18,0,-14],[12,0,-14],[33,1.5,10],[8,-1.4,-28],[-36,.6,-15.5]])i.item("s",r,a,o);i.gap("cour","Plongeon sur la cour",600,[-2,-.2,-18.4,9,3,-14.6],[-13,-1.6,-39,23,1.5,-22.4]),i.gap("ouest","Saut du pigeonnier",700,[-26.4,.2,-15,-24,3,-9],[-43,.4,-21,-30,3,3]),i.gap("est","Vers le n\xE9on",500,[15,.6,.4,21,2.4,6.5],[20.4,1.3,-15,41,5,23])},kinds:{c:"lanterne",s:"antenne"},goals:[{t:"score",n:4e4},{t:"score",n:13e4},{t:"score",n:3e5},{t:"combo",n:6e4},{t:"c",txt:"Allumer les 5 lanternes"},{t:"s",txt:"Renverser les 5 antennes"},{t:"gap",id:"ouest",txt:"Sauter jusqu\u2019au toit du pigeonnier"},{t:"grind",tag:"neon",n:10,txt:"Grinder 10 m sous le n\xE9on"}]};var On=[dp,fp,pp,mp];var gp={c:{n:"Kickflip",p:120,x:1,y:0,d:.46},g:{n:"Kickflip",p:120,x:1,y:0,d:.46},d:{n:"Heelflip",p:120,x:-1,y:0,d:.46},h:{n:"Impossible",p:200,x:0,y:0,z:1,d:.58},b:{n:"Pop shove-it",p:100,x:0,y:.5,d:.42},hg:{n:"Varial kickflip",p:220,x:1,y:.5,d:.54},hd:{n:"Varial heelflip",p:220,x:-1,y:-.5,d:.54},bg:{n:"360 flip",p:300,x:1,y:1,d:.64},bd:{n:"Hardflip",p:280,x:1,y:-.5,d:.6}},bu={Kickflip:{n:"Double kickflip",p:300,x:2,y:0,d:.72},Heelflip:{n:"Double heelflip",p:300,x:-2,y:0,d:.72},"Pop shove-it":{n:"360 shove-it",p:260,x:0,y:1,d:.66},Impossible:{n:"Double impossible",p:420,x:0,y:0,z:2,d:.86},"Varial kickflip":{n:"Nightmare flip",p:440,x:2,y:.5,d:.8},"Varial heelflip":{n:"Laser flip",p:460,x:-1,y:-1,d:.78},"360 flip":{n:"540 flip",p:520,x:1,y:1.5,d:.86},Hardflip:{n:"360 hardflip",p:480,x:1,y:-1,d:.8}},xp={c:{n:"Indy",p:150,h:"R",z:0,x:1,twist:.25},d:{n:"Indy",p:150,h:"R",z:0,x:1,twist:.25},g:{n:"Melon",p:160,h:"L",z:.05,x:-1,twist:-.35},h:{n:"Nosegrab",p:170,h:"L",z:.38,x:0,pitch:-.35},b:{n:"Tailgrab",p:170,h:"R",z:-.38,x:0,pitch:.35},hg:{n:"Japan",p:260,h:"L",z:.12,x:1,twist:-.5,tweak:1},hd:{n:"Rocket",p:260,h:"B",z:.38,x:0,pitch:-.8},bg:{n:"Stalefish",p:240,h:"R",z:-.1,x:-1,twist:.7},bd:{n:"Roast beef",p:240,h:"R",z:-.02,x:-1,twist:.3,open:1}},_p={c:{n:"50-50",p:100,yaw:0,pit:0},h:{n:"Nosegrind",p:160,yaw:0,pit:.26},b:{n:"5-0",p:150,yaw:0,pit:-.26},g:{n:"Boardslide",p:180,yaw:1.57,pit:0},d:{n:"Lipslide",p:190,yaw:-1.57,pit:0},hg:{n:"Crooked",p:220,yaw:.42,pit:.2},hd:{n:"Overcrook",p:220,yaw:-.42,pit:.2},bg:{n:"Smith",p:230,yaw:.3,pit:-.2},bd:{n:"Feeble",p:230,yaw:-.3,pit:-.16}},Su={m:{n:"Manual",p:80,pit:-.24},n:{n:"Nose manual",p:100,pit:.24}},Aa={air:[{n:"Grand Albatros",p:1800,k:"grab",h:"N",alb:1,d:.95},{n:"Toupie du phare",p:2e3,k:"flip",x:3,y:1.5,d:.95},{n:"Coup de vent",p:2200,k:"flip",x:0,y:3,d:.95},{n:"Pirouette sal\xE9e",p:2400,k:"flip",x:-2,y:-1,z:1,d:1}],grind:{n:"Glissade du si\xE8cle",p:900,yaw:1.57,pit:0,spin:1},manual:{n:"Valse sur deux roues",p:700,pit:-.3,spin:1}};function rc(i,t){if(Math.hypot(i,t)<.38)return"c";let n=Math.round(Math.atan2(t,i)/(Math.PI/4));return{0:"d",1:"hd",2:"h",3:"hg",4:"g","-4":"g","-3":"bg","-2":"b","-1":"bd"}[n]}var $1=[1,.75,.5,.3,.15],ac=class{constructor(t){this.ev=t,this.reset()}reset(){this.score=0,this.best=0,this.used={},this.flux=0,this.clear()}clear(){this.list=[],this.pts=0,this.mult=0,this.active=!1}add(t,e,n={}){let s=n.key||t,r=n.free?0:(this.used[s]=(this.used[s]||0)+1)-1,a=Math.round(e*$1[Math.min(r,4)]*(n.x||1));return this.list.push({name:(n.pre||"")+t,p:a}),this.pts+=a,n.nomult||this.mult++,this.active=!0,this.ev("trick",t,a),a}hold(t){this.pts+=t}rename(t){this.list.length&&(this.list[this.list.length-1].name=t)}get total(){return Math.round(this.pts)*Math.max(1,this.mult)}bank(){if(!this.active)return 0;let t=this.total;this.score+=t,this.best=Math.max(this.best,t);let e=this.mult;this.flux=Math.min(1,this.flux+t/9e3+e*.02);let n=this.list;return this.clear(),this.ev("bank",t,e,n),t}lose(){let t=this.total,e=this.active;this.flux*=.35,this.clear(),e&&this.ev("lost",t)}};var ui=()=>new B,In=new B(0,1,0),kt=ui(),Le=ui(),Ge=ui(),yp=new _n,ws=16.5,oc=class{constructor(t,e,n,s){this.k=t,this.def=e,this.ev=s||(()=>{}),this.st=Object.assign({vit:1,saut:1,spin:1,equi:1},n),this.assist=!0,this.pos=ui(),this.vel=ui(),this.n=ui().copy(In),this.fwd=ui(),this.up=ui().copy(In),this.last=ui(),this.hit={},this.combo=new ac((...r)=>this.ev(...r)),this.rails=t.rails.map((r,a)=>this.prep(r,a)),this.spawn()}prep(t,e){let n=t.pts.map(a=>new B(...a)),s=[0];for(let a=1;a<n.length;a++)s.push(s[a-1]+n[a].distanceTo(n[a-1]));let r=new $n().setFromPoints(n).expandByScalar(1.8);return{...t,i:e,p:n,L:s,len:s[s.length-1],h:t.h&&t.h.map(a=>new B(...a)),b:r}}spawn(t){let e=this.def.spawn;this.pos.set(e.x,e.y||0,e.z),this.fwd.set(Math.sin(e.ry),0,Math.cos(e.ry)),t&&(this.pos.copy(t.pos),this.fwd.copy(t.fwd)),this.vel.set(0,0,0),this.n.copy(In),this.up.copy(In),this.state="sol",this.vert=null,this.switch=!1,this.trick=null,this.grab=null,this.bal=0,this.balV=0,this.manual=null,this.crouch=0,this.airT=0,this.spinA=0,this.airTricks=0,this.grace=0,this.bailT=0,this.push=0,this.squash=0,this.takeoff=ui().copy(this.pos),this.safe={pos:this.pos.clone(),fwd:this.fwd.clone()},this.safeT=0,this.buf={},this.railCd=0,this.lastRail=-1,this.time=this.time||0,this.wall=null,this.grindYaw=0,this.lean=0,this.speed=0,this.graceVert=0,this.maxH=0,this.immune=0,this.spec=null,this.manDist=0,this.grDist=0}right(t){return t.crossVectors(this.fwd,this.n)}rot(t){yp.setFromAxisAngle(this.n,t),this.fwd.applyQuaternion(yp).normalize()}ortho(){this.fwd.addScaledVector(this.n,-this.fwd.dot(this.n)),this.fwd.lengthSq()<1e-6&&(this.fwd.set(0,0,1),this.fwd.addScaledVector(this.n,-this.fwd.dot(this.n))),this.fwd.normalize()}ray(t,e,n){return this.k.col.ray(t.x,t.y,t.z,e.x,e.y,e.z,n,this.hit)}step(t,e){var o;this.time+=t;let n=e.p||{};for(let l of["flip","grab","grind","manual","spec"])n[l]?this.buf[l]=.28:this.buf[l]>0&&(this.buf[l]-=t);if(n.manual&&(this.buf.manual=.75),n.grind&&(this.armed=!0,this.buf.grind=.4),this.railCd-=t,this.squash=ve(this.squash,0,7,t),this.state==="chute"){this.bail(t);return}let s=this.state;s==="sol"?this.ground(t,e):s==="air"?this.air(t,e):s==="grind"?this.grind(t,e):s==="mur"&&this.wallride(t,e),this.up.lerp(this.n,1-Math.exp(-(this.state==="sol"?22:7)*t)).normalize(),this.speed=this.vel.length();let r=this.def.bounds,a=this.pos;(a.y<((o=this.def.kill)!=null?o:-3.4)||a.x<r[0]-3||a.x>r[2]+3||a.z<r[1]-3||a.z>r[3]+3)&&(this.ev(this.def.water?"plouf":"hors"),this.combo.lose(),this.spawn(this.safe),this.fade=1)}ground(t,e){let n=this.st,s=this.n,r=this.manual,a=this.vel.dot(this.fwd),o=s.y>.93;this.crouch=ve(this.crouch,e.ollie?1:0,e.ollie?9:14,t);let l=(r?1.3:ln(3.1,1.95,ee(a/12,0,1)))*(e.ollie?.7:1);this.lean=ve(this.lean,r?0:e.x,9,t),this.rot(-e.x*Math.sqrt(Math.abs(e.x))*l*t),kt.copy(In).multiplyScalar(-ws).addScaledVector(s,ws*s.y);let c=kt.dot(this.fwd);this.right(Le);let h=kt.dot(Le);a+=c*(c<0?.68:.92)*t,Math.abs(h)>.4&&this.rot(-ee(h/Math.max(a,2.2),-3.4,3.4)*t);let u=10.2*n.vit*(e.ollie?1.07:1);if(e.y<-.7&&!r&&o?(a-=9*t*Math.sign(a),this.brake=!0,Math.abs(a)<.4&&(a=0)):(this.brake=!1,!r&&s.y>.86&&a<u*(this.go===!1?0:1)?(a+=ln(3.2,.5,ee(a/u,0,1))*t,this.pushing=a<u*.86&&!e.ollie&&o):this.pushing=!1),this.go===!1&&(a=ve(a,0,3,t)),a-=a*(r?.02:.035)*t,a>17&&(a=ve(a,17,2,t)),a<-.15&&(a=-a,this.fwd.negate(),this.switch=!this.switch),this.vel.copy(this.fwd).multiplyScalar(a),r){if(this.bal2(t,e.y,r.spec?.8:1),this.manT+=t,this.manDist+=a*t,this.combo.hold((r.p*.9+r.p*this.manT*.25)*t),r.spin&&(this.manSpin=(this.manSpin||0)+t*9),Math.abs(this.bal)>1){this.fall();return}a<1.2&&o&&(this.endManual(),this.settle()),this.buf.manual>0&&this.manT>.3&&(this.buf.manual=0,this.endManual(),this.grace=.05)}if(this.grace>0?(this.grace-=t,this.buf.manual>0?this.startManual(e):this.graceVert&&this.buf.grind>0&&(this.buf.grind=0,this.graceVert=0,this.switch=!this.switch,this.revertA=Math.PI,this.combo.add("Revert",100,{key:"Revert"}),this.grace=.55,this.ev("revert")),this.grace<=0&&!this.manual&&this.settle()):this.buf.manual>0&&!r&&o&&a>2&&this.startManual(e),this.revertA=ve(this.revertA||0,0,12,t),e.p&&e.p.ollieUp||this.buf.flip>0&&!r&&!e.ollie&&s.y>.6){this.jump(e.p&&e.p.ollieUp?this.crouch:.75,e);return}if(r&&this.buf.flip>0){this.jump(.7,e);return}this.move(t,e)}move(t,e){let n=this.n,s=this.vel.length();if(s>.05&&(kt.copy(this.vel).divideScalar(s),Le.copy(this.pos).addScaledVector(n,.36),this.ray(Le,kt,.34+s*t))){let a=this.hit;if(Ge.set(a.fx,a.fy,a.fz),Ge.dot(n)<.5&&a.fy<.8){let o=this.vel.dot(Ge),l=-o;this.vel.addScaledVector(Ge,-o*1.35),this.vel.addScaledVector(n,-this.vel.dot(n)),this.vel.multiplyScalar(l>5?.55:.85);let c=this.vel.length();if(c>.2&&this.fwd.copy(this.vel).divideScalar(c),l>3&&this.ev("choc",l),this.manual&&l>4){this.fall();return}}}this.pos.addScaledVector(this.vel,t),Le.copy(this.pos).addScaledVector(n,.5),kt.copy(n).negate();let r=.14+s*t*1.1;if(this.ray(Le,kt,.5+r)){let a=this.hit;Ge.set(a.nx,a.ny,a.nz);let o=this.vel.dot(Ge);if(Ge.dot(n)>.45&&!(o>2.1&&a.t>.5-.02)){this.pos.set(a.x,a.y,a.z),this.surf=a.surf;let l=this.vel.length();this.n.copy(Ge),this.ortho(),this.vel.copy(this.fwd).multiplyScalar(l),this.safeT+=t,this.n.y>.985&&this.safeT>.5&&this.k.col.ray(this.pos.x+this.fwd.x*4,this.pos.y+1,this.pos.z+this.fwd.z*4,0,-1,0,1.6,{})&&(this.safeT=0,this.safe.pos.copy(this.pos),this.safe.fwd.copy(this.fwd));return}}this.leave(e,!1)}leave(t,e){this.takeoff.copy(this.pos),this.takeN=this.n.clone();let n=this.n.y<.5&&this.vel.y>.8;if(this.manual&&this.endManual(),this.state="air",this.airT=0,this.spinA=0,this.airTricks=0,this.maxH=this.pos.y,this.vert=null,this.spinBase=0,this.trickEnd=0,this.maxAir=0,n){let s=this.nearLip();if(s&&!(t&&t.y>.75&&t.ollie===!1&&e)){this.vert=s.r;let r=s.h,a=this.vel.dot(r);this.vel.addScaledVector(r,-a),this.n.copy(r),this.ortho(),this.vel.y=Math.max(this.vel.y,2.5)}else s&&(this.vel.addScaledVector(s.h,-this.vel.dot(s.h)-3.4),this.vel.y=Math.max(this.vel.y,4.5),this.n.copy(In),this.ortho(),this.xfer=!0)}else!e&&this.vel.y>0&&this.takeN.y<.98&&(this.vel.y*=1.04)}nearLip(t=2.2,e=1.4){let n=t,s=null;for(let r of this.rails){if(r.type!=="lip"||!r.b.containsPoint(this.pos)&&!r.closed)continue;let a=this.closest(r,this.pos,!0);a&&a.d<n&&a.d2<e&&(n=a.d,s={r,...a})}return s}closest(t,e,n=!1){let s=1e9,r=null;for(let a=0;a<t.p.length-1;a++){let o=t.p[a],l=t.p[a+1];if(kt.subVectors(l,o),Le.subVectors(e,o),n){let _=kt.y;kt.y=0,Le.y=0}let c=kt.lengthSq();if(c<1e-8)continue;let h=ee(kt.dot(Le)/c,0,1),u=o.x+(l.x-o.x)*h,d=o.y+(l.y-o.y)*h,p=o.z+(l.z-o.z)*h,x=n?Math.hypot(e.x-u,e.z-p):Math.hypot(e.x-u,e.y-d,e.z-p);x<s&&(s=x,r={i:a,t:h,x:u,y:d,z:p,d:x,d2:Math.abs(e.y-d),s:t.L[a]+(t.L[a+1]-t.L[a])*h})}if(r&&t.h){let a=t.h[Math.min(r.i,t.h.length-1)].clone();if(t.closed||t.h.length>1){let o=t.h.length,l=r.t<.5?(r.i-1+o)%o:(r.i+1)%o,c=Math.abs(r.t-.5);a.lerp(t.h[l],c).normalize()}r.h=a}return r}jump(t,e){let n=(4.7+2.3*ee(t,0,1))*(.86+.14*this.st.saut)*Math.sqrt(this.st.saut),s=this.n,r=s.y<.6,a=!!this.manual;if(r){let c=kt.copy(In).addScaledVector(s,-s.y).normalize();this.vel.y>-1?this.vel.addScaledVector(c,n*.72):this.vel.addScaledVector(s,n*.6)}else this.vel.addScaledVector(In,n*.8).addScaledVector(s,n*.2);let o=s.y<.93&&this.vel.y>1.5?this.nearLip(2.4,3):null,l=Math.hypot(s.x,s.z)||1;o&&(o.h.x*s.x+o.h.z*s.z)/l>.7&&!(e.y>.75)?(this.n.copy(o.h),this.leave(e,!0),this.vert&&(this.pos.y=Math.max(this.pos.y,o.y-.35))):(this.leave(e,!0),this.pos.addScaledVector(s,.05)),this.jumped=!0,this.crouch=0,this.grace=0,this.ev("ollie"),this.popT=.22,this.hasOllie=!0,!a&&!this.combo.active&&(this.ollieOnly=!0)}air(t,e){this.airT+=t,this.popT-=t;let n=this.n;this.vel.y-=ws*t,this.maxH=Math.max(this.maxH,this.pos.y);let s=this.pos.x,r=this.pos.y,a=this.pos.z,o=5.9*this.st.spin*(Math.abs(e.x)>.25?e.x:0);this.spinV=ve(this.spinV||0,o,11,t),this.rot(-this.spinV*t),this.spinA+=this.spinV*t,this.vert||(this.n.lerp(this.landN(),1-Math.exp(-6*t)).normalize(),this.ortho());let l=this.vel.y<1.5;if(Math.abs(e.x)<.25&&(this.vert||l)&&(kt.copy(this.vel).addScaledVector(n,-this.vel.dot(n)),kt.lengthSq()>1)){kt.normalize();let _=Math.atan2(Le.crossVectors(this.fwd,kt).dot(n),this.fwd.dot(kt)),m=Math.abs(_)>Math.PI/2?Jl(_-Math.PI):_,g=(this.assist?1:.4)*(this.vert?5:7);Math.abs(m)>.02&&this.rot(ee(m*g,-4.5,4.5)*t)}if(this.airTricksStep(t,e),this.pos.addScaledVector(this.vel,t),this.vert){let _=this.closest(this.vert,this.pos,!0);if(this.vert.closed){let m=_.h,g=(this.pos.x-_.x)*m.x+(this.pos.z-_.z)*m.z,S=(.18-g)*Math.min(1,14*t);this.pos.addScaledVector(m,S);let T=this.vel.dot(m);this.vel.addScaledVector(m,-T),this.n.lerp(m,Math.min(1,14*t)).normalize(),this.ortho()}else{let m=_.h,g=(this.pos.x-_.x)*m.x+(this.pos.z-_.z)*m.z,S=(.16-g)*Math.min(1,9*t);this.pos.addScaledVector(m,S)}this.pos.y<_.y-3.5&&(this.vert=null)}if((this.buf.grind>0||e.grind&&this.armed)&&this.tryGrind(e))return;let c=this.pos.x-s,h=this.pos.y-r,u=this.pos.z-a,d=Math.hypot(c,h,u);kt.set(s,r,a).addScaledVector(this.n,.45),Le.set(this.pos.x-kt.x,this.pos.y-kt.y,this.pos.z-kt.z);let p=Le.length();if(Le.divideScalar(p),this.ray(kt,Le,p)){let _=this.hit;if(Ge.set(_.nx,_.ny,_.nz),this.vel.dot(Ge)<.2&&this.airT>.05&&(_.fy>.32||this.vert||_.fy>.02&&this.vel.y<-2&&this.nearLip())){this.pos.set(_.x,_.y,_.z),this.surf=_.surf,this.land(Ge,e);return}}let x=Math.hypot(this.vel.x,this.vel.z);if(x>.3&&!this.vert){if(kt.set(s,r+.45,a),Le.set(this.vel.x/x,0,this.vel.z/x),this.ray(kt,Le,.42+x*t)){let _=this.hit;if(Math.abs(_.fy)<.4){Ge.set(_.fx,_.fy,_.fz).normalize();let m=this.vel.dot(Ge);if(m<0){if((this.buf.grind>0||e.grind)&&Math.abs(_.fy)<.1&&x>4&&-m<x*.93&&!this.wallUsed){this.buf.grind=0,this.startWall(_);return}this.vel.addScaledVector(Ge,-m*1.25),this.pos.x=s+Ge.x*.02,this.pos.z=a+Ge.z*.02,-m>4&&(this.vel.x*=.6,this.vel.z*=.6,this.ev("choc",-m))}}}this.vel.y>0&&(kt.set(s,r+1.1,a),this.ray(kt,In,.5)&&this.hit.fy<-.5&&(this.vel.y=-.5))}}landN(){let t=kt.copy(this.pos),e=Le.copy(this.vel),n=.09,s={};if(this._ln&&(this._lc=(this._lc||0)+1)%4)return this._ln;let r=In;for(let a=0;a<9;a++){let o=t.x+e.x*n,l=t.y+e.y*n,c=t.z+e.z*n;e.y-=ws*n;let h=Math.hypot(o-t.x,l-t.y,c-t.z);if(h>1e-4&&this.k.col.ray(t.x,t.y+.05,t.z,(o-t.x)/h,(l-t.y)/h,(c-t.z)/h,h,s)){s.ny>.3&&(r=new B(s.nx,s.ny,s.nz));break}t.set(o,l,c)}return this._ln=r}airTricksStep(t,e){let n=this.trick;if(n){if(n.t+=t,n.k==="flip"&&this.buf.flip>0&&!n.dbl&&n.t<n.d*.62&&bu[n.n]){this.buf.flip=0;let s=bu[n.n];Object.assign(n,{...s,k:"flip",dbl:1,t:n.t*.75})}n.t>=n.d&&(this.trick=null,this.airTricks++,this.addAir(n.n,n.p,n.spec),this.ev("attrape"))}if(this.grab){let s=this.grab;s.t+=t,s.t>.16&&!s.in&&(s.in=1,this.airTricks++,this.addAir(s.n,s.p,s.spec)),s.in&&this.combo.hold(s.p*1.1*t);let r=this.assist&&this.vel.y<0&&this.closeGround();(!e.grab&&s.t>.2&&!s.spec||r||s.spec&&s.t>s.d)&&(this.grab=null)}if(!this.trick&&!this.grab)if(this.buf.spec>0&&this.combo.flux>=1){this.buf.spec=0;let s=Aa.air[Math.floor(this.skin||0)%Aa.air.length];this.combo.flux=0,this.ev("special",s.n),s.k==="grab"?this.grab={...s,t:0,spec:1}:this.trick={...s,t:0,spec:1}}else if(this.buf.flip>0){this.buf.flip=0;let s=gp[rc(e.x,e.y)];this.trick={...s,k:"flip",t:0,sw:this.switch},this.ev("flip")}else this.buf.grab>0&&(this.buf.grab=0,this.grab={...xp[rc(e.x,e.y)],t:0},this.ev("grab"))}closeGround(){return this.k.col.ray(this.pos.x+this.vel.x*.13,this.pos.y+.3,this.pos.z+this.vel.z*.13,0,-1,0,.5-this.vel.y*.15,{})}addAir(t,e,n){this.combo.add(t,e,{key:t,pre:(this.vert&&!n,"")}),this.airList=(this.airList||0)+1}land(t,e){let n=-this.vel.dot(t),s=!!this.vert||t.y<.5,r=this.airT;this.n.copy(t),this.wallUsed=!1,this.xfer=!1,this.vel.addScaledVector(t,-this.vel.dot(t));let a=this.vel.length();this.ortho();let o=0;if(a>1.2){kt.copy(this.vel).divideScalar(a);let h=ee(this.fwd.dot(kt),-1,1),u=Math.acos(h);u>Math.PI/2&&(this.switch=!this.switch,u=Math.PI-u),o=u,this.fwd.copy(kt)}this.vert=null,this.state="sol",this.squash=ee(n/9,.25,1);let l=this.trick;if(l){if(l.t>l.d*.74)this.airTricks++,this.addAir(l.n,l.p,l.spec),this.trick=null;else if(this.immune<=0){this.fall();return}}if(this.grab){if(!this.assist||this.grab.spec&&this.grab.t<this.grab.d*.7){this.fall();return}this.grab=null}if(o>(this.assist?1.12:.8)&&a>3&&r>.25){this.fall();return}if(n>21){this.fall();return}let c=Math.floor((Math.abs(this.spinA)+.7)/Math.PI);if(c>0&&r>.3){let h=c*180;if(this.airTricks){let u=this.combo.list[this.combo.list.length-1],d=Math.round(u.p*c*.5);u.p+=d,this.combo.pts+=d,u.name=h+" "+u.name}else this.combo.add(h+(s?" vert":""),120*c,{key:"rot"+h})}else!this.airTricks&&r>.45&&this.jumped&&!this.combo.active?this.combo.add(s?"Air":"Ollie",s?80:30,{key:"Ollie"}):!this.airTricks&&s&&r>.8&&this.combo.add("Air",80,{key:"Ollie"});this.jumped=!1,this.gapCheck(e),this.maxAir=r,this.ev("reception",n,r,this.surf),this.bal=0,this.balV=0,this.grace=s?.5:.3,this.graceVert=s?1:0,this.rattrape=o>.6,this.buf.manual>0&&this.startManual(e),this.combo.active&&a<5&&t.y>.9&&this.vel.copy(this.fwd).multiplyScalar(5)}gapCheck(){let t=this.takeoff,e=this.pos,n=(s,r)=>r.x>=s[0]&&r.y>=s[1]&&r.z>=s[2]&&r.x<=s[3]&&r.y<=s[4]&&r.z<=s[5];for(let s of this.k.gaps)(n(s.a,t)&&n(s.b,e)||s.two&&n(s.b,t)&&n(s.a,e))&&(this.combo.add(s.name,s.pts,{free:!0}),this.ev("gap",s.id,s.name,s.pts))}settle(){this.graceVert=0,this.combo.bank()}startManual(t){this.buf.manual=0;let e=this.combo.flux>=1&&this.buf.spec>0,n=e?{...Aa.manual,spec:1}:t.y>.5?Su.n:Su.m;e&&(this.combo.flux=0,this.buf.spec=0,this.ev("special",n.n)),this.manual=n,this.manT=0,this.manDist=0,this.grace=0,this.graceVert=0,this.combo.add(n.n,n.p,{key:"Manual"}),this.bal=(Math.random()-.5)*.12,this.balV=0,this.ev("manual")}endManual(){this.ev("finManual",this.manDist),this.manual=null,this.manSpin=0,this.bal=0}bal2(t,e,n){let s=this.state==="grind"?this.grT:this.manT,r=this.combo.mult,a=(2.1+s*.42+Math.min(r,14)*.07)*n/this.st.equi*(this.assist?.82:1.15);this.wob=(this.wob||0)+t;let o=(Math.sin(this.wob*2.7)+Math.sin(this.wob*4.3+1))*.32;this.balV+=(this.bal*a*1.5+o*a*.35- -e*7.2)*t,this.balV*=Math.exp(-1.5*t),this.bal+=this.balV*t}tryGrind(t){if(this.vel.y>(this.vert?1:4.5))return!1;let e=this.assist?1.25:.9,n=null,s=null;for(let m of this.rails){if(m.i===this.lastRail&&this.railCd>0||!m.b.containsPoint(this.pos))continue;let g=this.closest(m,this.pos);if(!g)continue;let S=this.pos.y-g.y;if(S<-.75||S>1.15)continue;let T=Math.hypot(this.pos.x-g.x,this.pos.z-g.z)+Math.abs(S)*.35;T<e&&(e=T,n=g,s=m)}if(!n)return!1;let r=s.p[n.i],a=s.p[n.i+1];kt.subVectors(a,r).normalize();let o=this.vel.dot(kt),l=this.fwd.dot(kt),c=Math.abs(o)>1?Math.sign(o):Math.sign(l)||1,h=c>0?s.len-n.s:n.s;if(!s.closed&&h<.35)return!1;let u=Math.hypot(this.vel.x,this.vel.z);this.gv=Math.max(Math.abs(o),u*.72,5.4)*c,this.gr=s,this.gs=n.s,this.state="grind",this.grT=0,this.grDist=0;let d=this.trick;if(d){if(d.t>d.d*.55)this.addAir(d.n,d.p,d.spec);else return this.fall(),!0;this.trick=null}this.grab=null,this.gapGrind=this.takeoff.clone();let p=this.combo.flux>=1&&this.buf.spec>0,x=p?{...Aa.grind,spec:1}:_p[rc(t.x,t.y)];p&&(this.combo.flux=0,this.buf.spec=0,this.ev("special",x.n));let _=Math.floor((Math.abs(this.spinA)+.7)/Math.PI);return this.gd=x,this.combo.add(x.n,x.p,{key:x.n,pre:_?_*180+" ":"",x:1+_*.3}),this.buf.grind=0,this.fwd.dot(kt)*c<0&&(this.switch=!this.switch),this.bal=(Math.random()-.5)*.16,this.balV=0,this.vert=null,this.wallUsed=!1,this.pos.set(n.x,n.y,n.z),this.gapCheck(),this.ev("grind",s.type),!0}grind(t,e){let n=this.gr;this.grT+=t;let s=0,r=this.gs;for(;s<n.p.length-2&&n.L[s+1]<r;)s++;let a=n.p[s],o=n.p[s+1];kt.subVectors(o,a).normalize(),this.gv-=ws*kt.y*.55*t,this.gv-=this.gv*.06*t,Math.abs(this.gv)<3&&Math.abs(kt.y)<.1&&(this.gv=3*Math.sign(this.gv||1));let l=Math.sign(this.gv);this.gs+=this.gv*t,this.grDist+=Math.abs(this.gv)*t,this.vel.copy(kt).multiplyScalar(this.gv),this.fwd.copy(kt).multiplyScalar(l),this.n.copy(In);let c=this.fwd.y;if(this.ortho(),Math.abs(c)>.08&&(this.n.set(0,1,0).addScaledVector(kt,-kt.y).normalize(),this.fwd.copy(kt).multiplyScalar(l)),this.crouch=ve(this.crouch,e.ollie?1:0,10,t),this.bal2(t,e.x,this.gd.spec?.8:1),this.combo.hold((this.gd.p*1.1+this.gd.p*this.grT*.3)*t),this.ev("grindT",n.tag,this.grDist),n.closed&&(this.gs<0&&(this.gs+=n.len),this.gs>n.len&&(this.gs-=n.len)),Math.abs(this.bal)>1){this.exitGrind(),this.fall();return}let h=!n.closed&&(this.gs<0||this.gs>n.len);if(!h){let u=(this.gs-n.L[s])/(n.L[s+1]-n.L[s]);this.pos.lerpVectors(a,o,u)}if(h||e.p&&(e.p.ollieUp||e.p.flip)){this.exitGrind();let u=!h;if(this.takeoff.copy(this.pos),this.state="air",this.airT=0,this.spinA=0,this.airTricks=0,this.vert=null,this.vel.y=Math.max(this.vel.y,0)+(u?5.2*Math.sqrt(this.st.saut):1.6),u)if(this.jumped=!0,this.ev("ollie"),this.popT=.2,this.buf.flip=e.p&&e.p.flip?.25:0,n.type==="lip"){let d=this.closest(n,this.pos,!0);e.y>.75?this.vel.addScaledVector(d.h,-3):(this.vert=n,this.n.copy(d.h),this.ortho(),this.pos.addScaledVector(d.h,.12),this.vel.y+=1)}else this.right(Le),this.vel.addScaledVector(Le,e.x*2.2);else this.pos.y+=.03}}exitGrind(){this.armed=!1,this.buf.grind=0,this.lastRail=this.gr.i,this.railCd=.35,this.ev("finGrind",this.gr.tag,this.grDist),this.bal=0}startWall(t){this.state="mur",this.wall=new B(t.fx,0,t.fz).normalize(),this.wallT=0,this.wallUsed=!0,this.pos.set(t.x,t.y-.45,t.z).addScaledVector(this.wall,.02),this.vel.addScaledVector(this.wall,-this.vel.dot(this.wall));let e=Math.max(Math.hypot(this.vel.x,this.vel.z),6),n=this.vel.y;this.vel.y=0,this.vel.normalize().multiplyScalar(e),this.vel.y=ee(n,.5,3.4),this.n.copy(this.wall),this.fwd.copy(this.vel),this.ortho(),this.trick=null,this.grab=null,this.combo.add("Wallride",200,{key:"Wallride"}),this.ev("mur")}wallride(t,e){this.wallT+=t,this.vel.y-=ws*.33*t,this.combo.hold(160*t),this.crouch=ve(this.crouch,e.ollie?1:0,10,t),this.n.copy(this.wall),this.fwd.copy(this.vel).normalize(),this.ortho(),this.pos.addScaledVector(this.vel,t),kt.copy(this.pos).addScaledVector(this.wall,.4),Le.copy(this.wall).negate();let n=this.ray(kt,Le,.8),s=this.k.col.ray(this.pos.x+this.wall.x*.4,this.pos.y+.1,this.pos.z+this.wall.z*.4,0,-1,0,.35,{}),r=e.p&&(e.p.ollieUp||e.p.flip);(r||!n||this.wallT>1.25||s)&&(this.state="air",this.airT=0,this.spinA=0,this.airTricks=0,this.takeoff.copy(this.pos),this.vel.addScaledVector(this.wall,r?3.8:1.4),r&&(this.vel.y=6,this.jumped=!0,this.combo.add("Wallie",120,{key:"Wallie"}),this.ev("ollie"),this.popT=.2),this.pos.addScaledVector(this.wall,.25),this.n.lerp(In,.35).normalize(),this.ortho())}fall(){this.state!=="chute"&&(this.manual&&this.endManual(),this.state="chute",this.bailT=0,this.trick=null,this.grab=null,this.vert=null,this.combo.lose(),this.bailV=this.vel.clone(),this.bailV.length()>8&&this.bailV.setLength(8),this.bailV.y=Math.max(this.bailV.y,0)+2.6,this.boardV=this.vel.clone().multiplyScalar(.7),this.boardV.y=3.6,this.boardP=this.pos.clone(),this.boardR=0,this.bailG=!1,this.spin0=this.fwd.clone(),this.ev("chute",this.vel.length()),this.pos.y+=.15)}bail(t){var n,s;this.bailT+=t;let e=(r,a,o,l)=>{a.y-=ws*t;let c=a.length()*t;if(c>1e-5&&(kt.copy(a).normalize(),this.k.col.ray(r.x,r.y+o,r.z,kt.x,kt.y,kt.z,c+o,this.hit)&&this.hit.t<c+o)){let h=this.hit;Ge.set(h.nx,h.ny,h.nz);let u=a.dot(Ge);u<0&&(a.addScaledVector(Ge,-u*(1+l)),a.multiplyScalar(Math.exp(-(r===this.pos?4.5:2.6)*t*(u<-1?6:1)))),r===this.pos&&h.ny>.3&&(this.bailG=!0,u<-2&&this.ev("corps",-u))}r.addScaledVector(a,t),this.k.col.ray(r.x,r.y+.8,r.z,0,-1,0,.8,this.hit)&&this.hit.y>r.y&&(r.y=this.hit.y)};if(e(this.pos,this.bailV,.18,.12),e(this.boardP,this.boardV,.08,.4),this.boardR+=this.boardV.length()*t*1.4,this.up.lerp(In,1-Math.exp(-6*t)).normalize(),this.n.copy(this.up),this.ortho(),this.vel.copy(this.bailV),this.pos.y<((n=this.def.kill)!=null?n:-3.4)||this.bailT>1.75){let r=this.pos.y<((s=this.def.kill)!=null?s:-3.4);r&&this.def.water&&this.ev("plouf");let a=r?this.safe:this.stand();this.spawn(a),this.fade=1,this.ev("releve")}}stand(){let t=this.pos;if(this.k.col.ray(t.x,t.y+.6,t.z,0,-1,0,1.2,this.hit)&&this.hit.fy>.985){let e=this.def.bounds;if(t.x>e[0]+2&&t.x<e[2]-2&&t.z>e[1]+4&&t.z<e[3]-2)return{pos:new B(this.hit.x,this.hit.y,this.hit.z),fwd:this.fwd.clone()}}return this.safe}};var $=(i,t,e)=>new B(i,t,e),ot={hip:$(0,.96,0),spine:$(0,1.1,0),chest:$(0,1.27,0),neck:$(0,1.475,-.005),head:$(0,1.56,.01),shL:$(.175,1.42,-.01),elL:$(.37,1.225,-.02),wrL:$(.555,1.045,.01),shR:$(-.175,1.42,-.01),elR:$(-.37,1.225,-.02),wrR:$(-.555,1.045,.01),thL:$(.092,.93,0),knL:$(.12,.51,.02),anL:$(.135,.1,-.01),thR:$(-.092,.93,0),knR:$(-.12,.51,.02),anR:$(-.135,.1,-.01)},Ts={thigh:ot.thL.distanceTo(ot.knL),shin:ot.knL.distanceTo(ot.anL),arm:ot.shL.distanceTo(ot.elL),fore:ot.elL.distanceTo(ot.wrL)},hn=$(0,0,1),Eu={hip:[ot.hip,$(0,1,0),hn],spine:[ot.spine,$(0,1,0),hn],chest:[ot.chest,$(0,1,0),hn],head:[ot.neck,$(0,1,0),hn],armL:[ot.shL,ot.elL.clone().sub(ot.shL),hn],foreL:[ot.elL,ot.wrL.clone().sub(ot.elL),hn],handL:[ot.wrL,ot.wrL.clone().sub(ot.elL),hn],armR:[ot.shR,ot.elR.clone().sub(ot.shR),hn],foreR:[ot.elR,ot.wrR.clone().sub(ot.elR),hn],handR:[ot.wrR,ot.wrR.clone().sub(ot.elR),hn],thighL:[ot.thL,ot.knL.clone().sub(ot.thL),hn],shinL:[ot.knL,ot.anL.clone().sub(ot.knL),hn],footL:[ot.anL,hn,$(0,1,0)],thighR:[ot.thR,ot.knR.clone().sub(ot.thR),hn],shinR:[ot.knR,ot.anR.clone().sub(ot.knR),hn],footR:[ot.anR,hn,$(0,1,0)]},vp=$(),Ra=$(),wu=$(),Z1=new Ht;function Ca(i,t,e){return Ra.copy(t).normalize(),wu.copy(e).addScaledVector(Ra,-e.dot(Ra)).normalize(),vp.crossVectors(Ra,wu),i.setFromRotationMatrix(Z1.makeBasis(vp,Ra,wu))}var yr=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function fe(i,t,e,n,s=1,r=1){let a=t.x-i.x,o=t.y-i.y,l=t.z-i.z,c=a*a+o*o+l*l;return(h,u,d)=>{let p=h-i.x,x=u-i.y,_=d-i.z,m=ee((p*a+x*o+_*l)/c,0,1),g=(p-a*m)/s,S=x-o*m,T=(_-l*m)/r;return(Math.hypot(g,S,T)-(e+(n-e)*m))*Math.min(s,r,1)}}var Ze=(i,t,e,n)=>(s,r,a)=>{let o=(s-i.x)/t,l=(r-i.y)/e,c=(a-i.z)/n;return(Math.hypot(o,l,c)-1)*Math.min(t,e,n)},De=(i,...t)=>(e,n,s)=>{let r=t[0](e,n,s);for(let a=1;a<t.length;a++)r=yr(r,t[a](e,n,s),i);return r};function We(i,t,e,n,s){let r=Math.ceil((e.x-t.x)/n)+1,a=Math.ceil((e.y-t.y)/n)+1,o=Math.ceil((e.z-t.z)/n)+1,l=new Float32Array(r*a*o),c=(b,M,y)=>(y*a+M)*r+b;for(let b=0;b<o;b++)for(let M=0;M<a;M++)for(let y=0;y<r;y++)l[c(y,M,b)]=i(t.x+y*n,t.y+M*n,t.z+b*n);let h=new Int32Array(r*a*o).fill(-1),u=[],d=[],p=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];for(let b=0;b<o-1;b++)for(let M=0;M<a-1;M++)for(let y=0;y<r-1;y++){let f=[],v=0;for(let w=0;w<8;w++){let N=l[c(y+(w&1),M+(w>>1&1),b+(w>>2))];f.push(N),N<0&&(v|=1<<w)}if(v===0||v===255)continue;let C=0,R=0,P=0,L=0;for(let[w,N]of p){if((v>>w&1)===(v>>N&1))continue;let F=f[w]/(f[w]-f[N]);C+=(w&1)+((N&1)-(w&1))*F,R+=(w>>1&1)+((N>>1&1)-(w>>1&1))*F,P+=(w>>2)+((N>>2)-(w>>2))*F,L++}h[c(y,M,b)]=u.length/3,u.push(t.x+(y+C/L)*n,t.y+(M+R/L)*n,t.z+(b+P/L)*n)}let x=(b,M,y,f,v)=>{b<0||M<0||y<0||f<0||(v?d.push(b,M,y,b,y,f):d.push(b,y,M,b,f,y))};for(let b=1;b<o-1;b++)for(let M=1;M<a-1;M++)for(let y=1;y<r-1;y++){let f=l[c(y,M,b)]<0;f!==l[c(y+1,M,b)]<0&&x(h[c(y,M-1,b-1)],h[c(y,M,b-1)],h[c(y,M,b)],h[c(y,M-1,b)],f),f!==l[c(y,M+1,b)]<0&&x(h[c(y-1,M,b-1)],h[c(y-1,M,b)],h[c(y,M,b)],h[c(y,M,b-1)],f),f!==l[c(y,M,b+1)]<0&&x(h[c(y-1,M-1,b)],h[c(y,M-1,b)],h[c(y,M,b)],h[c(y-1,M,b)],f)}let _=u.length/3,m=new Float32Array(_*3),g=new Float32Array(_*3),S=.004,T=new Ot;for(let b=0;b<_;b++){let M=u[b*3],y=u[b*3+1],f=u[b*3+2],v=i(M+S,y,f)-i(M-S,y,f),C=i(M,y+S,f)-i(M,y-S,f),R=i(M,y,f+S)-i(M,y,f-S),P=Math.hypot(v,C,R)||1;m[b*3]=v/P,m[b*3+1]=C/P,m[b*3+2]=R/P,T.set(s(M,y,f,v/P,C/P,R/P)),g[b*3]=T.r,g[b*3+1]=T.g,g[b*3+2]=T.b}return{pos:u,nor:m,col:g,idx:d}}var J1=(i,t,e)=>{let n=e.x-t.x,s=e.y-t.y,r=e.z-t.z,a=ee(((i[0]-t.x)*n+(i[1]-t.y)*s+(i[2]-t.z)*r)/(n*n+s*s+r*r),0,1);return Math.hypot(i[0]-t.x-n*a,i[1]-t.y-s*a,i[2]-t.z-r*a)},bp=Object.keys(Eu),j1={hip:[$(-.05,.93,0),$(.05,.98,0)],spine:[ot.spine,ot.chest],chest:[ot.chest,$(0,1.45,0)],head:[ot.neck,$(0,1.72,0)],armL:[ot.shL,ot.elL],foreL:[ot.elL,ot.wrL],handL:[ot.wrL,$(.64,.96,.02)],armR:[ot.shR,ot.elR],foreR:[ot.elR,ot.wrR],handR:[ot.wrR,$(-.64,.96,.02)],thighL:[ot.thL,ot.knL],shinL:[ot.knL,ot.anL],footL:[ot.anL,$(.14,.04,.13)],thighR:[ot.thR,ot.knR],shinR:[ot.knR,ot.anR],footR:[ot.anR,$(-.14,.04,.13)]};function Q1(i,t,e=5){let n=new be,s=i.pos.length/3,r=new Uint16Array(s*4),a=new Float32Array(s*4);for(let o=0;o<s;o++){let l=[i.pos[o*3],i.pos[o*3+1],i.pos[o*3+2]],c=t.map(u=>{let d=l[1]<.86?0:.02;return u.endsWith("L")&&l[0]<-d||u.endsWith("R")&&l[0]>d?[u,0]:[u,1/Math.pow(J1(l,...j1[u])+.012,e)]}).sort((u,d)=>d[1]-u[1]).slice(0,4),h=c.reduce((u,d)=>u+d[1],0);c.forEach((u,d)=>{r[o*4+d]=bp.indexOf(u[0]),a[o*4+d]=u[1]/h})}return n.setAttribute("position",new ae(i.pos,3)),n.setAttribute("normal",new de(i.nor,3)),n.setAttribute("color",new de(i.col,3)),n.setAttribute("skinIndex",new de(r,4)),n.setAttribute("skinWeight",new de(a,4)),n.setIndex(i.idx),n}function K1(i,t,e,n,s){return i.customProgramCacheKey=()=>"peint"+(s||0),i.onBeforeCompile=r=>{r.uniforms.pF={value:t},r.uniforms.pB={value:e},r.uniforms.pX={value:new le(...n)},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;uniform sampler2D pF,pB;uniform vec4 pX;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 pu=(vB.`+(s?"zy":"xy")+"-pX.xy)*pX.zw;diffuseColor.rgb=mix(texture2D(pB,pu).rgb,texture2D(pF,pu).rgb,step(0.,vB.z));")},i}function lc(i,t,e,n,s){let r=[];for(let a of[!1,!0]){let o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*(n-t)/(e-i));let l=o.getContext("2d");l.setTransform(1024/(e-i),0,0,-o.height/(n-t),-i*1024/(e-i),n*o.height/(n-t)),s(l,a);let c=new bi(o);c.colorSpace=Fe,c.anisotropy=4,r.push(c)}return[...r,[i,t,1/(e-i),1/(n-t)]]}function cc(i,t,e,n,s,r){i.fillStyle=s,i.beginPath(),i.moveTo(t-n,e-.15*n),i.quadraticCurveTo(t-.38*n,e+.62*n,t+.1*n,e+.1*n),i.quadraticCurveTo(t+.55*n,e+.85*n,t+1.1*n,e+.52*n),i.quadraticCurveTo(t+.68*n,e+.3*n,t+.5*n,e-.22*n),i.quadraticCurveTo(t+.1*n,e-.62*n,t-n,e-.15*n),i.fill(),i.fillStyle=r;for(let a of[-.36,.28])i.beginPath(),i.arc(t+a*n,e-.66*n,.15*n,0,7),i.fill()}var Tu={bird:cc,chat(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.moveTo(t-.8*n,e+.95*n),i.lineTo(t-.28*n,e+.5*n),i.lineTo(t+.28*n,e+.5*n),i.lineTo(t+.8*n,e+.95*n),i.lineTo(t+.86*n,e-.1*n),i.quadraticCurveTo(t+.6*n,e-.85*n,t,e-.85*n),i.quadraticCurveTo(t-.6*n,e-.85*n,t-.86*n,e-.1*n),i.fill(),i.fillStyle="#1c1622";for(let r of[-.36,.36])i.beginPath(),i.ellipse(t+r*n,e-.02*n,.11*n,.2*n,0,0,7),i.fill();i.beginPath(),i.moveTo(t-.1*n,e-.34*n),i.lineTo(t+.1*n,e-.34*n),i.lineTo(t,e-.47*n),i.fill()},soleil(i,t,e,n,s){i.fillStyle=s;for(let r=0;r<8;r++){let a=r*Math.PI/4;i.beginPath(),i.moveTo(t+Math.cos(a-.2)*.62*n,e+Math.sin(a-.2)*.62*n),i.lineTo(t+Math.cos(a)*1.08*n,e+Math.sin(a)*1.08*n),i.lineTo(t+Math.cos(a+.2)*.62*n,e+Math.sin(a+.2)*.62*n),i.fill()}i.beginPath(),i.arc(t,e,.5*n,0,7),i.fill()},comete(i,t,e,n,s){i.strokeStyle=s,i.lineCap="round";for(let r=0;r<3;r++)i.lineWidth=.13*n,i.beginPath(),i.moveTo(t+(.15-r*.12)*n,e+(-.1+r*.26)*n),i.lineTo(t+(-.95+r*.2)*n,e+(-.75+r*.3)*n),i.stroke();i.fillStyle=s,i.beginPath();for(let r=0;r<10;r++){let a=r*Math.PI/5+.3,o=(r%2?.26:.6)*n;i.lineTo(t+.42*n+Math.cos(a)*o,e+.4*n+Math.sin(a)*o)}i.fill()},onde(i,t,e,n,s){i.strokeStyle=s,i.lineWidth=.2*n,i.lineCap="round";for(let r=0;r<3;r++){i.beginPath();for(let a=-1;a<=1.001;a+=.1)i.lineTo(t+a*n,e+(.55-r*.55)*n+Math.sin(a*5)*.17*n);i.stroke()}}},Mp=(i,t,e,n)=>n*(Math.sin(t*62+Math.sin(i*21+e*17)*2.1)*.6+Math.sin(t*37+i*44-e*31)*.4);function Sp(i){let t=[],e=new ye,n={},s=[];for(let M of bp){let y=new sr,[f,v,C]=Eu[M];y.position.copy(f),Ca(y.quaternion,v,C),n[M]=y,s.push(y),e.add(y)}e.updateMatrixWorld(!0);let r=new $r(s),a=[],o=(M,y,f,v,C)=>{let R=new Ce({vertexColors:!0,roughness:f});C&&K1(R,...C);let P=new Xr(Q1(M,y,v),R);P.bind(r,new Ht),P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,e.add(P),a.push(P)},l=i.w||1,c=i.taille||1,h=i.epaules||.12,u=(M,y,f,v,C=1)=>{let R=M>0?"L":"R",P=ot["sh"+R],L=ot["el"+R],w=ot["wr"+R],N=L.clone().lerp(w,C);return[fe(P,L,y,f),fe(L,N,f,v)]},d=i.top==="hoodie",p=i.top!=="tshirt",x=i.top==="gilet";{let M=De(.09,fe($(0,1,0),$(0,1.17,.005),.142*l,.148*l*c,1.12,.82),fe($(0,1.17,.005),$(0,1.37,0),.148*l*c,.142*l,1.2,.82),fe($(-h,1.415,-.01),$(h,1.415,-.01),.074,.074)),y=p?[...u(1,.076*l,.066*l,.05,.93),...u(-1,.076*l,.066*l,.05,.93)]:[...u(1,.082*l,.082*l,.05).slice(0,1),...u(-1,.082*l,.082*l,.05).slice(0,1)],f=De(.05,M,...y);d&&(f=De(.035,f,fe($(-.07,1.475,-.085),$(.07,1.475,-.085),.062,.062),fe($(.095,1.475,-.05),$(.045,1.44,.09),.035,.026),fe($(-.095,1.475,-.05),$(-.045,1.44,.09),.035,.026))),i.top==="veste"&&(f=De(.012,f,fe($(0,1.43,-.008),$(0,1.505,-.002),.071,.066)));let v=$(0,.93,0),C=p?.935:.925;f=De(.05,f,fe($(0,C+.05,0),$(0,1.05,0),.152*l,.15*l,1.16,.92));let R=(w,N,F)=>{let O=Math.max(f(w,N,F),C-N);return p||(O=Math.max(O,Math.abs(w)-.315-(N-1.28)*.2)),O+Mp(w,N,F,.0034)},P=()=>"#ffffff",L=lc(-.6,.85,.6,1.6,(w,N)=>{let F=(O,...k)=>{w.fillStyle=O,w.fillRect(...k)};if(F(i.c1,-.6,.85,1.2,.75),p){F(i.c2,-.25,.85,.5,.115);for(let O of[-1,1])w.fillStyle=i.c2,w.save(),w.translate(O*.51,1.09),w.rotate(O*-.79),w.fillRect(-.12,-.2,.3*0+.24,0),w.restore(),w.beginPath(),w.moveTo(O*.48,1.2),w.lineTo(O*.7,1.2),w.lineTo(O*.7,.86),w.lineTo(O*.44,.95),w.lineTo(O*.53,1.09),w.fill()}else{for(let O of[-1,1])w.fillStyle=i.c2,w.beginPath(),w.moveTo(O*.285,1.6),w.lineTo(O*.285,1.1),w.lineTo(O*.6,1.1),w.lineTo(O*.6,1.6),w.fill();w.fillStyle=i.c2,w.beginPath(),w.ellipse(0,1.51,.1,.055,0,0,7),w.fill()}if(i.band&&F(i.band,-.27,1.17,.54,.1),i.band&&F(i.logo,-.27,1.205,.54,.012),i.raies){w.strokeStyle=i.raies,w.lineWidth=.026;for(let O of[-1,1])for(let k=0;k<4;k++){let Y=.3+k*.2,q=.175+(.555-.175)*Y,J=1.42+(1.045-1.42)*Y;w.beginPath(),w.moveTo(O*(q-.075),J-.075),w.lineTo(O*(q+.075),J+.075),w.stroke()}}if(i.stripe){w.strokeStyle=i.stripe,w.lineWidth=.016;for(let O of[-1,1])for(let k of[0,.03])w.beginPath(),w.moveTo(O*(.13+k),1.5+k*.6),w.lineTo(O*(.37+k*.7),1.225+.075+k*.7),w.lineTo(O*(.52+k*.7),1.13+k*.7),w.stroke();F(i.stripe,-.25,.965,.5,.008)}if(N?(w.fillStyle=i.logo,w.beginPath(),w.arc(0,1.25,.096,0,7),w.fill(),(Tu[i.mark]||cc)(w,0,1.26,.068,i.c1,i.c1)):i.top==="veste"?(F("#c9ccd0",-.005,.86,.01,.7),(Tu[i.mark]||cc)(w,.085,1.31,.034,i.logo,i.logo)):i.band||(Tu[i.mark]||cc)(w,0,d?1.25:1.3,d?.058:.07,i.logo,i.logo),d&&!N){w.strokeStyle=i.c2,w.lineWidth=.007,w.beginPath(),w.moveTo(-.075,1.14),w.lineTo(.075,1.14),w.lineTo(.11,1.02),w.lineTo(-.11,1.02),w.closePath(),w.stroke(),w.strokeStyle=i.logo,w.lineWidth=.006;for(let O of[-1,1])w.beginPath(),w.moveTo(O*.035,1.43),w.lineTo(O*.04,1.33),w.stroke()}});o(We(R,$(-.6,.87,-.22),$(.6,1.58,.22),.0165,P),["hip","spine","chest","armL","foreL","armR","foreR"],.88,6,L)}{let M=[fe($(0,1.42,-.01),$(0,1.57,.005),.052,.05)];for(let v of[1,-1]){if(!p)M.push(...u(v,.048,.04,.029));else{let w=v>0?"L":"R";M.push(fe(ot["el"+w].clone().lerp(ot["wr"+w],.7),ot["wr"+w],.032,.028))}let C=v>0?"L":"R",R=ot["wr"+C],P=Eu["hand"+C][1].clone().normalize(),L=(w,N,F=0)=>R.clone().addScaledVector(P,w).add($(0,0,N)).add($(v*F*.7,F*.7,0));M.push(fe(L(.02,0),L(.07,.002),.03,.034,1,1.1));for(let w=0;w<4;w++)M.push(fe(L(.085,-.027+w*.018),L(.155-(w===0||w===3?.016:0),-.032+w*.021,-.018),.0105,.0085));M.push(fe(L(.035,.03),L(.085,.062,-.008),.0125,.0095))}let y=De(.014,...M),f=i.gloves;o(We(y,$(-.72,.84,-.12),$(.72,1.6,.14),.0095,v=>f&&Math.abs(v)>.55?f:i.skin),["chest","head","armL","foreL","handL","armR","foreR","handR"],.62,7)}{let M=i.pants==="short",y=[fe($(-.05,.965,0),$(.05,.965,0),.128*l,.128*l,1,.9),Ze($(0,.9,-.03),.15*l*(i.fem?1.07:1),.1,.125*l)],f=i.baggy||1;for(let w of["L","R"]){let N=ot["th"+w],F=ot["kn"+w],O=ot["an"+w];y.push(fe(N,F,.098*l*f,.076*f)),M||y.push(fe(F,O.clone().lerp(F,.12),.076*f,.066*f))}let v=De(.045,...y.slice(0,2)),C=(y.length-2)/2,R=De(.045,v,...y.slice(2,2+C)),P=De(.045,v,...y.slice(2+C));o(We((w,N,F)=>{let O=Math.max(w>0?R(w,N,F):P(w,N,F),N-1.035);return M&&(O=Math.max(O,.44-N)),N<.855&&(O=Math.max(O,.0105-Math.abs(w))),O+Mp(w,N*1.1,F,N<.3?.006:.0038)},$(-.27,.08,-.2),$(.27,1.05,.2),.0165,()=>"#ffffff"),["hip","thighL","shinL","thighR","shinR"],.9,7,lc(-.27,.06,.27,1.06,(w,N)=>{if(w.fillStyle=i.p1,w.fillRect(-.3,0,.6,1.1),w.fillStyle=i.belt||"#1c1c1e",w.fillRect(-.3,.985,.6,.1),M&&(w.fillStyle=i.p2,w.fillRect(-.3,.4,.6,.075)),w.strokeStyle="rgba(0,0,0,.28)",w.lineWidth=.005,w.beginPath(),N)for(let F of[-1,1])w.rect(F*.075-.04,.84,.08,.085);else for(let F of[-1,1])w.moveTo(F*.075,.98),w.quadraticCurveTo(F*.09,.91,F*.16,.9);if(w.stroke(),i.side){w.strokeStyle=i.side,w.lineWidth=.02;for(let F of[-1,1])w.beginPath(),w.moveTo(F*.19,.95),w.lineTo(F*.21,.5),w.lineTo(F*.2,.06),w.stroke()}}))}if(i.pants==="short"){let M=De(.02,fe(ot.knL.clone().lerp(ot.thL,.3),ot.knL,.058,.05),fe(ot.knL,ot.anL,.052,.036),fe(ot.knR.clone().lerp(ot.thR,.3),ot.knR,.058,.05),fe(ot.knR,ot.anR,.052,.036),Ze($(.125,.36,-.022),.045,.1,.045),Ze($(-.125,.36,-.022),.045,.1,.045));o(We(M,$(-.22,.06,-.12),$(.22,.72,.12),.013,(y,f)=>f<.3?f>.26&&f<.28?i.sock2:i.sock:i.skin),["thighL","shinL","thighR","shinR"],.7,7)}{let M=R=>{let P=.137*R;return De(.03,fe($(P,.052,-.045),$(P,.05,.13),.047,.043,.95,1),fe($(P,.075,-.04),$(P,.12,-.012),.05,.046),Ze($(P,.052,.135),.05,.04,.055),fe($(P,.09,0),$(P,.058,.12),.036,.028))},y=(R,P,L)=>Math.min(M(1)(R,P,L),M(-1)(R,P,L)),f=M(1),v=M(-1);o(We((R,P,L)=>{let w=R>0?f(R,P,L):v(R,P,L);return w=Math.max(w,.008-P,P-.155),P<.034&&(w-=.004),w},$(-.21,-.004,-.12),$(.21,.17,.21),.0095,()=>"#ffffff"),["footL","footR"],.7,9,[...lc(-.13,-.01,.22,.18,R=>{R.fillStyle=i.shoe,R.fillRect(-.2,-.1,.5,.4),R.fillStyle=i.shoe2,R.beginPath(),R.moveTo(-.2,0),R.lineTo(-.062,0),R.lineTo(-.075,.2),R.lineTo(-.2,.2),R.fill(),R.fillStyle="#f4f1ea";for(let P=0;P<4;P++)R.fillRect(.022+P*.02,.083-P*.004,.009,.1);R.fillStyle=i.sole,R.fillRect(-.2,-.1,.5,.136),R.fillStyle=i.shoe2,R.fillRect(-.2,.02,.5,.005)}),1])}{let M=ot.head,y=$(0,1.655,.012),f=De(.035,Ze($(0,1.68,-.004),.079,.092,.096),Ze($(0,1.615,.03),.058,.066,.068),fe($(0,1.565,.052),$(0,1.572,.062),.022,.022)),v=De(.012,fe($(0,1.662,.0905),$(0,1.626,.106),.0052,.0078),Ze($(-.0085,1.6195,.099),.0068,.006,.008),Ze($(.0085,1.6195,.099),.0068,.006,.008)),C=De(.01,Ze($(.081,1.645,-.004),.012,.026,.017),Ze($(-.081,1.645,-.004),.012,.026,.017));o(We((P,L,w)=>{let N=yr(yr(f(P,L,w),C(P,L,w),.012),v(P,L,w),.014);for(let F of[-1,1])N=Math.max(N,-(Math.hypot((P-F*.03)/1.25,L-1.655,w-.107)-.0165));return N=yr(N,Math.hypot(P/2,(L-1.587)*1.6,w-.082)-.0115,.01),N},$(-.12,1.52,-.13),$(.12,1.8,.15),.0072,()=>"#ffffff"),["head"],.58,3,lc(-.12,1.5,.12,1.82,(P,L)=>{if(P.fillStyle=i.skin,P.fillRect(-.2,1.4,.4,.5),L)return;for(let O of[-1,1]){let k=P.createRadialGradient(O*.045,1.618,0,O*.045,1.618,.026);k.addColorStop(0,"rgba(214,72,62,.3)"),k.addColorStop(1,"rgba(214,72,62,0)"),P.fillStyle=k,P.fillRect(O*.045-.03,1.58,.06,.07),P.fillStyle="rgba(60,25,15,.16)",P.beginPath(),P.ellipse(O*.0295,1.655,.021,.016,0,0,7),P.fill(),i.fem&&(P.strokeStyle="#1c1210",P.lineWidth=.0034,P.beginPath(),P.moveTo(O*.013,1.656),P.quadraticCurveTo(O*.028,1.675,O*.048,1.66),P.lineTo(O*.055,1.666),P.stroke())}if(i.freckles){P.fillStyle=i.freckles;for(let O=0;O<22;O++){let k=q=>{let J=Math.sin(O*q+3)*43758.5;return J-Math.floor(J)},Y=(k(12.9)-.5)*.096;P.beginPath(),P.arc(Y,1.619+k(78.2)*.018,.0011,0,7),P.fill()}}P.fillStyle=i.lip;let w=1.5865,N=i.fem?.0205:.0215,F=i.fem?.0062:.0042;P.beginPath(),P.moveTo(-N,w),P.quadraticCurveTo(-.009,w+F*1.25,-.0035,w+F),P.lineTo(0,w+F*.72),P.lineTo(.0035,w+F),P.quadraticCurveTo(.009,w+F*1.25,N,w),P.quadraticCurveTo(0,w-F*2.4,-N,w),P.fill(),P.strokeStyle="rgba(40,10,10,.6)",P.lineWidth=.0014,P.beginPath(),P.moveTo(-N,w+.0012),P.quadraticCurveTo(0,w-.0022,N,w+.0012),P.stroke()}))}let _=n.head,m=new Ht().makeRotationFromQuaternion(_.quaternion).setPosition(_.position).invert(),g=(M,y=.8)=>{let f=new be;f.setAttribute("position",new ae(M.pos,3)),f.setAttribute("normal",new de(M.nor,3)),f.setAttribute("color",new de(M.col,3)),f.setIndex(M.idx),f.applyMatrix4(m);let v=new Ut(f,new Ce({vertexColors:!0,roughness:y}));return v.castShadow=!0,_.add(v),v};for(let M of[-1,1]){let y=new Ut(new an(.0142,16,14),new Ce({color:"#f6f3ee",roughness:.2}));y.position.set(M*.0295,1.655,.0885).applyMatrix4(m),_.add(y);let f=new Ut(new an(.0088,12,10),new Ce({color:i.eye||"#3a2a1c",roughness:.1}));f.position.set(M*.0288,1.6545,.0965).applyMatrix4(m),_.add(f);let v=new Ut(new an(.0158,14,8,0,6.29,0,1.14),new Ce({color:new Ot(i.skin).multiplyScalar(.86),roughness:.6}));v.position.set(M*.0295,1.655,.0885).applyMatrix4(m),v.rotation.x=.3,_.add(v)}let S=()=>i.hairC;g(We(De(.004,...[-1,1].flatMap(M=>[fe($(M*.015,1.6835,.1),$(M*.033,1.6885,.0945),i.fem?.0036:.0048,.004),fe($(M*.033,1.6885,.0945),$(M*.049,1.682,.084),.004,.003)])),$(-.07,1.66,.05),$(.07,1.7,.12),.0028,S));let T=Ze($(0,1.685,-.008),.0905,.096,.107);i.hair==="bonnet"&&(g(We((M,y,f)=>Math.max(De(.03,T,Ze($(0,1.735,-.03),.078,.075,.085))(M,y,f)-.003+Math.sin(Math.atan2(M,f)*44)*.0012,1.688+f*.16-y),$(-.12,1.63,-.15),$(.12,1.84,.13),.0072,(M,y,f)=>y<1.728+f*.16?i.hat2:i.hat),.95),g(We((M,y,f)=>Math.max(T(M,y,f)+.001,y-1.7-f*.16,1.655+Math.max(0,f*2.2)-y,f-.05),$(-.12,1.6,-.14),$(.12,1.74,.1),.008,S))),i.hair==="casquette"&&(g(We((M,y,f)=>{let v=Math.max(T(M,y,f)-.002,1.702-y),C=Math.max(Math.abs(y-(1.708+(f+.09)*.16-M*M*2.4))-.006,(Math.hypot(M/.08,(f+.085)/.118)-1)*.07,f+.05);return Math.min(v,C)},$(-.12,1.66,-.23),$(.12,1.81,.13),.0072,(M,y,f)=>f<-.115?i.hat2:i.hat),.85),g(We((M,y,f)=>Math.max(T(M,y,f)+.001,y-1.71,1.64+Math.max(0,f*2.4)-y,f-.05),$(-.12,1.6,-.14),$(.12,1.74,.1),.008,S)));let b=(M,y,f,v,C)=>{let R=n[M],P=new Ht().makeRotationFromQuaternion(R.quaternion).setPosition(R.position).invert(),L=new be;L.setAttribute("position",new ae(f.pos,3)),L.setAttribute("normal",new de(f.nor,3)),L.setAttribute("color",new de(f.col,3)),L.setIndex(f.idx),L.translate(-y.x,-y.y,-y.z);let w=new Ut(L,new Ce({vertexColors:!0,roughness:v})),N=new ye;N.position.copy(y).applyMatrix4(P),N.quaternion.copy(R.quaternion).invert(),N.add(w),R.add(N),t.push({me:w,k:C,x:0,z:0,vx:0,vz:0})};if(i.hair==="tresse"){g(We((y,f,v)=>{let C=Math.max(T(y,f,v)-.006,1.64+Math.max(0,v+.005)*.95-f);return yr(C,Ze($(0,1.625,-.075),.066,.055,.046)(y,f,v),.02)+Math.sin(Math.atan2(y,f-1.62)*34)*.0011},$(-.12,1.55,-.15),$(.12,1.81,.13),.0074,S),.5);let M=[];for(let y=0;y<9;y++){let f=1.6-y*.041,v=.034-.0015*y;M.push(Ze($((y%2?-1:1)*.011,f,-.118-Math.sin(y*.35)*.02),v,.03,v*.85))}M.push(fe($(0,1.235,-.122),$(0,1.16,-.112),.024,.006)),b("head",$(0,1.62,-.1),We(De(.01,...M),$(-.06,1.13,-.2),$(.06,1.65,-.06),.0074,(y,f)=>f<1.262&&f>1.236?i.lien:i.hairC),.5,1)}if(i.hair==="carre"&&g(We((M,y,f)=>{let v=De(.03,Ze($(0,1.69,-.008),.099,.1,.112),fe($(-.052,1.625,-.02),$(.052,1.625,-.02),.066,.066,1,1.15))(M,y,f),C=Math.max(Math.abs(M)-(.066+(1.7-y)*.06),y-(1.698+Math.sin(M*120)*.003+M*.12),.028-f);return Math.max(v+Math.sin(M*190+f*60)*.0012,-C,1.568+Math.max(0,-f)*.12-y)},$(-.14,1.55,-.15),$(.14,1.82,.13),.0068,(M,y,f)=>y>1.6+Math.sin(M*70)*.008?i.hairC:i.meche),.45),i.hair==="oreilles"){let M=v=>(C,R,P)=>{let L=(C-v*.056)*v,w=R-1.758,N=.036*(1-w/.074);return Math.max(Math.abs(L-w*.16)-N,Math.abs(P+.012)-.017*(1-w/.1),-w-.02)*.75},y=M(1),f=M(-1);g(We((v,C,R)=>yr(Math.max(De(.03,T,Ze($(0,1.72,-.018),.084,.078,.093))(v,C,R)-.003+Math.sin(Math.atan2(v,R)*44)*.001,1.692+R*.16-C),Math.min(y(v,C,R),f(v,C,R)),.012),$(-.125,1.63,-.15),$(.125,1.86,.13),.0068,(v,C,R,P,L,w)=>C>1.778&&w>.55&&Math.abs(Math.abs(v)-.06)<.021-(C-1.778)*.25||C<1.726+R*.16?i.hat2:i.hat),.95),g(We((v,C,R)=>Math.max(T(v,C,R)+.002,C-1.705-R*.16,1.635+Math.max(0,R*2.2)-C,R-.05),$(-.12,1.6,-.14),$(.12,1.74,.1),.008,S))}if(i.queue){let M=[],y=$(0,.985,-.12);for(let f=1;f<=12;f++){let v=f/12,C=$(0,.985-.2*Math.sin(v*2.5)+.13*v*v*1.6,-.12-.3*v);M.push(fe(y,C,.022,.022)),y=C}b("hip",$(0,.985,-.11),We(De(.008,...M),$(-.04,.72,-.47),$(.04,1.2,-.08),.0085,(f,v,C)=>C<-.375||Math.sin(C*95)>.35?i.hat2:i.hat),.95,.8)}if(i.hair==="boucles"){let M=[],y=0;for(let f=0;f<46;f++){let v=1-f/45*1.25,C=Math.sqrt(Math.max(0,1-v*v));y+=2.4;let R=Math.cos(y)*C,P=Math.sin(y)*C;P>.25&&v<.52||M.push(Ze($(R*.094,1.692+v*.1,-.012+P*.104),.031,.031,.031))}g(We(De(.012,...M),$(-.15,1.55,-.16),$(.15,1.85,.15),.0082,S),.7)}return i.phones&&g(We((M,y,f)=>{let v=Math.hypot(M,(y-1.68)*.95),C=Math.max(Math.abs(v-.112)-.006,Math.abs(f+.005)-.012,1.66-y),R=Math.min(...[-1,1].map(P=>Math.max(Math.hypot(y-1.65,f+.004)-.034,Math.abs(M-P*.098)-.015)));return Math.min(C,R)},$(-.14,1.6,-.06),$(.14,1.82,.06),.0068,()=>i.phones),.4),e.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),{root:e,bones:n,skel:r,parts:a,swings:t}}var Pa=[{id:"nathael",n:"Nathael",d:"Casque sur les oreilles, il choisit la ligne la plus rapide et n\u2019en change plus.",st:{vit:1.09,saut:1,spin:1,equi:.96},b:{mark:"onde",top:"hoodie",c1:"#1f6b4f",c2:"#123f30",logo:"#f3e7c4",skin:"#c68a5e",lip:"#96584a",hairC:"#2b1a12",hair:"boucles",phones:"#ff8a2b",pants:"long",p1:"#c9b48c",belt:"#3a2a1c",shoe:"#ff8a2b",shoe2:"#123f30",sole:"#f4eedd",baggy:1.18,w:1.02,eye:"#4a3420"}},{id:"gabichat",n:"Gabichat",d:"Retombe toujours sur ses roulettes. Les rails et les rebords, c\u2019est son territoire.",st:{vit:.98,saut:1.03,spin:.98,equi:1.22},b:{mark:"chat",top:"hoodie",c1:"#7a5bb5",c2:"#2a2233",raies:"#2a2233",logo:"#ffd9a0",skin:"#f0c4a0",lip:"#bb7466",hairC:"#b5652b",freckles:"#b06a3c",hair:"oreilles",hat:"#2a2233",hat2:"#ff9d5c",queue:1,gloves:"#2a2233",pants:"long",p1:"#33303c",belt:"#2a2233",shoe:"#ff9d5c",shoe2:"#2a2233",sole:"#f5efe6",baggy:1.12,w:1.03,eye:"#5f9a4a"}},{id:"mira",n:"Mira",d:"Plus la rampe est haute, plus elle sourit. Passe sa vie au-dessus du coping.",st:{vit:1,saut:1.14,spin:1.04,equi:.95},b:{fem:1,taille:.84,epaules:.104,mark:"soleil",top:"veste",c1:"#f2645a",c2:"#8e2440",band:"#8e2440",logo:"#ffe08a",skin:"#e9b592",lip:"#c4545a",hairC:"#17808a",meche:"#39d0c6",hair:"carre",pants:"long",p1:"#232a45",belt:"#232a45",shoe:"#f7f2e6",shoe2:"#f2645a",sole:"#39d0c6",baggy:.95,w:.92,eye:"#2f6b70"}},{id:"berenice",n:"Berenice",d:"Sa tresse tourne avec elle. Compte en demi-tours, jamais en m\xE8tres.",st:{vit:.98,saut:1.02,spin:1.17,equi:1.01},b:{fem:1,taille:.84,epaules:.104,mark:"comete",top:"tshirt",c1:"#1d2b5e",c2:"#ffcf4a",logo:"#ffcf4a",skin:"#8a5534",lip:"#7a2f35",hairC:"#6b1f24",lien:"#ffcf4a",hair:"tresse",pants:"short",p1:"#e8dfcc",p2:"#c9bb9e",belt:"#1d2b5e",sock:"#f4efe2",sock2:"#ffcf4a",shoe:"#d63a4a",shoe2:"#ffcf4a",sole:"#f4efe2",baggy:1.12,w:.91,eye:"#3a2416"}}];var Es=[{n:"Oiseau de nuit",c:["#13293d","#ff7a3d","#ffd166"]},{n:"Mar\xE9e haute",c:["#0b6e6e","#f4efe1","#ff5d73"],need:3},{n:"Tuiles rouges",c:["#c8432b","#f7d9a8","#3a1410"],need:7},{n:"Chlore",c:["#19c3c9","#ffffff","#1b3a8c"],need:12},{n:"Minuit pile",c:["#24124d","#26e0d8","#ff3d81"],need:18},{n:"Or massif",c:["#d9a520","#fff3c4","#5a3b00"],need:28}];function Au(i){let t=document.createElement("canvas");t.width=128,t.height=512;let e=t.getContext("2d"),n=Es[i].c;if(e.fillStyle=n[0],e.fillRect(0,0,128,512),i===0||i===5)for(let s=0;s<7;s++)e.strokeStyle=n[1+s%2],e.lineWidth=9,e.beginPath(),e.arc(64,256,30+s*36,0,7),e.stroke();if(i===1)for(let s=0;s<9;s++){e.fillStyle=n[1+s%2],e.beginPath(),e.moveTo(0,40+s*56);for(let r=0;r<=128;r+=8)e.lineTo(r,40+s*56+Math.sin(r*.075+s)*15);for(let r=128;r>=0;r-=8)e.lineTo(r,60+s*56+Math.sin(r*.075+s)*15);e.fill()}if(i===2)for(let s=0;s<16;s++)for(let r=-1;r<5;r++)e.fillStyle=(s+r)%3?n[1]:n[2],e.beginPath(),e.arc(r*32+(s%2?16:0)+16,s*34,14,0,Math.PI),e.fill();if(i===3)for(let s=0;s<32;s++)for(let r=0;r<8;r++)(s*5+r*3+s*r%7)%4<2&&(e.fillStyle=n[1+(s+r)%2],e.fillRect(r*16+1,s*16+1,14,14));if(i===4)for(let s=0;s<18;s++){e.fillStyle=n[1+s%2];let r=s*30;e.beginPath(),e.moveTo(0,r),e.lineTo(128,r-46),e.lineTo(128,r-36),e.lineTo(0,r+10),e.fill()}e.save(),e.translate(64,256),e.rotate(-Math.PI/2),e.scale(1.25,1.25),e.fillStyle=n[0],e.beginPath(),e.arc(0,0,48,0,7),e.fill(),e.fillStyle=n[1],e.beginPath(),e.moveTo(-42,8),e.quadraticCurveTo(-16,-28,4,-4),e.quadraticCurveTo(24,-38,47,-23),e.quadraticCurveTo(29,-14,21,10),e.quadraticCurveTo(4,26,-42,8),e.fill(),e.fillStyle=n[2];for(let s of[-15,11])e.beginPath(),e.arc(s,25,6,0,7),e.fill();return e.restore(),t}function wp(i){let t=new ye,e=.105,n=.4,s=28,r=8,a=[],o=[],l=[],c=v=>{let C=Math.abs(v),R=Math.max(0,(C-.255)/.145);return .062*R*R*(3-2*R)*1.1},h=v=>{let C=Math.abs(v),R=Math.max(0,(C-.3)/.1);return e*Math.sqrt(Math.max(0,1-R*R*.98))},u=[],d=[];for(let v of[0,1])for(let C=0;C<=s;C++){let R=-n+2*n*C/s;for(let P=0;P<=r;P++){let L=P/r*2-1,w=h(R)*L;(v?d:u).push(a.length/3),a.push(w,c(R)+L*L*.007-(v?.013:0),R),o.push(P/r,C/s)}}let p=(v,C,R,P,L)=>L.push(v,C,R,v,R,P),x=[],_=[],m=[],g=(v,C)=>v*(r+1)+C;for(let v=0;v<s;v++)for(let C=0;C<r;C++)p(u[g(v,C)],u[g(v+1,C)],u[g(v+1,C+1)],u[g(v,C+1)],x),p(d[g(v,C)],d[g(v,C+1)],d[g(v+1,C+1)],d[g(v+1,C)],_);for(let v=0;v<s;v++)p(u[g(v,0)],d[g(v,0)],d[g(v+1,0)],u[g(v+1,0)],m),p(u[g(v,r)],u[g(v+1,r)],d[g(v+1,r)],d[g(v,r)],m);let S=(v,C)=>{let R=new be;R.setAttribute("position",new ae(a,3)),R.setAttribute("uv",new ae(o,2)),R.setIndex(v);let P=R.toNonIndexed(),L=v===m?P:R;L.computeVertexNormals();let w=new Ut(L,C);return w.castShadow=!0,t.add(w),w};S(x,new Ce({color:"#1b1b1d",roughness:.95}));let T=new bi(Au(i));T.colorSpace=Fe,T.anisotropy=4;let b=S(_,new Ce({map:T,roughness:.35}));S(m,new Ce({color:"#c79a62",roughness:.7,side:Sn}));let M=new Ce({color:"#b9bcc2",roughness:.3,metalness:.85}),y=new Ce({color:"#f3ead6",roughness:.45}),f=[];for(let v of[-.215,.215]){let C=new Ut(new vn(.05,.016,.075),M);C.position.set(0,-.02,v);let R=new Ut(new Mn(.011,.017,.15,8),M);R.rotation.z=Math.PI/2,R.position.set(0,-.055,v);let P=new Ut(new Mn(.018,.024,.034,8),M);P.position.set(0,-.036,v),t.add(C,R,P);for(let L of[-1,1]){let w=new Ut(new Mn(.03,.03,.036,14),y);w.rotation.z=Math.PI/2,w.position.set(L*.088,-.066,v),w.castShadow=!0,t.add(w),f.push(w)}}return t.userData={wheels:f,under:b},t}var ce=(i=0,t=0,e=0)=>new B(i,t,e),ty=()=>new _n,yn=(i,t,e)=>new _n().setFromEuler(new Yn(i,t,e,"YXZ")),un={hy:.84,hf:-.03,ht:-.02,pi:.34,ro:.05,tw:.5,hd:1,a:[.42,-.12,.2],b:[-.44,-.06,.12],ff:.2,fb:-.24,lift:0},Xe={roule:un,arret:{...un,hy:.9,pi:.1,tw:.15,a:[.27,-.34,.13],b:[-.27,-.34,.1],hd:.55},accroupi:{...un,hy:.58,hf:-.1,pi:.8,tw:.35,a:[.36,-.3,.32],b:[-.42,-.14,.02]},vite:{...un,hy:.72,hf:-.08,pi:.62,tw:.6,a:[.36,-.2,.26],b:[-.42,-.04,-.02]},air:{...un,hy:.68,hf:-.04,pi:.5,tw:.35,a:[.5,.12,.12],b:[-.5,.2,.04]},flip:{...un,hy:.86,hf:-.02,pi:.42,tw:.3,a:[.5,.2,.14],b:[-.52,.24,.06]},grab:{...un,hy:.5,hf:-.1,pi:.85,tw:.1,a:[.5,.34,.05],b:[-.5,.36,.02]},grind:{...un,hy:.7,hf:-.03,pi:.45,tw:.35,a:[.55,.06,.1],b:[-.55,.1,.08]},manual:{...un,hy:.74,ht:-.17,pi:.36,ro:.12,tw:.5,a:[.54,.02,.16],b:[-.5,.12,.08]},nose:{...un,hy:.72,ht:.17,pi:.4,ro:-.08,tw:.45,a:[.5,.1,.12],b:[-.54,.16,.08]},mur:{...un,hy:.62,hf:-.06,pi:.6,tw:.4,a:[.5,.15,.15],b:[-.5,.25,-.05]},pousse:{...un,hy:.8,hf:.02,ht:.08,pi:.5,ro:.16,tw:1.05,a:[.28,-.26,.34],b:[-.42,-.18,-.06]},albatros:{...un,hy:.74,hf:.02,pi:.95,tw:.1,a:[.62,.16,-.16],b:[-.62,.16,-.16]},chute:{...un,hy:.8,hf:0,pi:.35,tw:0,a:[.42,.36,.3],b:[-.4,.42,.22],hd:.2},sol:{...un,hy:.84,pi:.12,tw:0,a:[.4,.3,.12],b:[-.42,.05,.16],hd:0}},hc=class{constructor(t,e,n){this.scene=t,this.body=Sp(e),this.g=new ye,this.inner=new ye,this.g.add(this.inner),this.inner.add(this.body.root),t.add(this.g),this.setBoard(n),this.p=JSON.parse(JSON.stringify(un)),this.by=.096,this.bp=0,this.byaw=0,this.rootYaw=0,this.tilt=0,this.ph=0,this.grabW=0,this.pushW=0,this.liftW=0,this.t=0,this.M=new Ht,this.wheel=0,this.lieW=0,this.tweak={tw:0,pi:0}}setBoard(t){this.board&&this.scene.remove(this.board),this.board=wp(t),this.board.matrixAutoUpdate=!1,this.scene.add(this.board)}dispose(){this.scene.remove(this.g),this.scene.remove(this.board)}toPose(t,e,n){let s=this.p;for(let r of["hy","hf","ht","pi","ro","tw","hd","ff","fb"])s[r]=ve(s[r],t[r],e,n);for(let r of["a","b"])for(let a=0;a<3;a++)s[r][a]=ve(s[r][a],t[r][a],e*.75,n)}update(t,e,n=!1){var rt;this.t+=e;let s=this.t,r=t.state,a=this.p,o=t.switch?-1:1,l=Xe.roule,c=11,h=t.trick,u=t.grab,d=t.speed,p=0,x=0,_=.096,m=0,g=t.revertA||0,S=0,T=0,b=0,M=0,y=!1,f=null;if(n)l=Xe.arret,c=5;else if(r==="sol"){if(t.manual){let it=t.manual;l=it.pit<0?Xe.manual:Xe.nose,p=it.pit*1+t.bal*-.2*0-0,p=it.pit+t.bal*.16,S=0,g+=t.manSpin||0,a.ht+=0}else l=d<.6?Xe.arret:d>9.5?Xe.vite:Xe.roule,y=t.pushing&&d>.2;m=t.lean*(t.manual?0:.24)*ee(d/6,0,1)}else if(r==="air"){if(l=Xe.air,c=12,t.popT>0&&t.jumped?p=-.62*Math.sin(ee(t.popT/.22,0,1)*Math.PI):p=ee(-t.vel.y*.018,-.12,.1)*(t.vert?0:1),h){let it=ee(h.t/h.d,0,1),Yt=xr(0,.94,it);M=(h.x||0)*6.283*Yt*o,x=(h.y||0)*6.283*Yt*o,b=(h.z||0)*-6.283*Yt,T=xr(0,.12,it)*xr(1,.8,it),l=Xe.flip,p=0,_+=.1*Math.sin(it*Math.PI)}u&&(l=u.alb?Xe.albatros:Xe.grab,c=14,u.pitch&&(p=u.pitch*xr(0,.2,u.t)),u.tweak&&(x=.5*o*xr(0,.3,u.t)))}else if(r==="grind"){l=Xe.grind;let it=t.gd;g+=it.yaw*o+(it.spin?t.grT*8:0),p=it.pit,_=Math.abs(it.yaw)>1?.018:.062,S=t.bal*.55,it.pit&&(_+=0)}else r==="mur"?(l=Xe.mur,c=14):r==="chute"&&(l=t.bailG?Xe.sol:Xe.chute,c=9);let v=t.crouch*(r==="chute"?0:1);v>.02&&!u&&(l=Tp(l,Xe.accroupi,v*(r==="air"?0:1))),t.squash>.02&&r==="sol"&&(l=Tp(l,Xe.accroupi,t.squash*.75)),this.toPose(l,c,e),this.pushW=ve(this.pushW,y?1:0,7,e),this.pushW>.05?this.ph=(this.ph+e*(1+d*.03))%1:this.ph=.55;let C=this.pushW*(this.ph<.5?1:0),R=this.ph<.5?this.ph/.5:0;this.pw2=ve(this.pw2||0,this.ph<.56?this.pushW:0,14,e),this.liftW=T,this.rootYaw=Math.abs(g-this.rootYaw)>4?g:ve(this.rootYaw,g,t.manSpin||t.gd&&t.gd.spin&&r==="grind"?60:16,e),this.tilt=ve(this.tilt,S,12,e),this.roll=ve(this.roll||0,m,9,e),this.bp=ve(this.bp,p,r==="air"?26:17,e),this.by=ve(this.by,_,20,e);let P=this.g,L=ce().copy(t.fwd),w=ce().copy(t.up);L.addScaledVector(w,-L.dot(w)).normalize();let N=ce().crossVectors(w,L),F=new Ht().makeBasis(N,w,L);P.position.copy(t.pos),P.quaternion.setFromRotationMatrix(F),P.quaternion.multiply(yn(0,this.rootYaw,0)),this.tilt&&P.quaternion.premultiply(ty().setFromAxisAngle(t.fwd,this.tilt));let O=this.M,k=Math.abs(this.bp)>.001?r==="air"&&!t.manual?0:this.bp<0?-.215:.215:0,Y=yn(-0,x,0).multiply(yn(this.bp+b,0,0)).multiply(yn(0,0,M+this.roll*.55)),q=ce(0,this.by,0);if(k){let it=ce(0,-.09,k),Yt=it.clone().applyQuaternion(yn(this.bp,0,0));q.add(it).sub(Yt)}if(r==="chute"){let it=new Ht().compose(t.boardP.clone().add(ce(0,.12,0)),yn(t.boardR*.9,t.boardR*.6,t.boardR*1.3),ce(1,1,1));this.board.matrix.copy(it),O.identity()}else O.compose(q,Y,ce(1,1,1)),P.updateMatrix(),this.board.matrix.multiplyMatrices(P.matrix,O);this.wheel+=d*e/.03;for(let it of this.board.userData.wheels)it.rotation.x=this.wheel%6.28;let J=-Math.PI/2*o;this.inner.rotation.set(0,J,0),this.inner.position.set(0,0,0);let ct=yn(0,-J,0),bt=new Ht().makeRotationFromQuaternion(ct).multiply(O);this.lieW=r==="chute"?ve(this.lieW,1,t.bailG?9:4.5,e):0;let St=this.lieW;if(St>0){let it=St*1.62,Yt=yn(it,0,0),Rt=ce(0,.84,0),Gt=Rt.clone().applyQuaternion(Yt);this.inner.quaternion.multiply(Yt);let Jt=ce(0,ln(.84,.15,St),0).applyQuaternion(yn(0,J,0));this.inner.position.copy(Jt).sub(Gt.applyQuaternion(yn(0,J,0)))}this.solve(t,o,bt,e,St,R,u,n);let W=Math.min(e,.033),st=t.vel.y,xt=ee((st-((rt=this.vy0)!=null?rt:st))/Math.max(W,.001),-60,60),Tt=n?0:d;this.vy0=st;for(let it of this.body.swings){let Yt=ee(Tt*.035-st*.05,-.25,1.1)*it.k+Math.sin(s*2.3)*.05,Rt=ee(-(t.lean||0)*.3-(t.spinV||0)*(r==="air"?.09:0),-.8,.8)*o*it.k+Math.sin(s*1.7)*.06;it.vx+=((Yt-it.x)*70-it.vx*9+xt*.12)*W,it.vz+=((Rt-it.z)*70-it.vz*9)*W,it.x=ee(it.x+it.vx*W,-.35,1.3),it.z=ee(it.z+it.vz*W,-.9,.9),it.me.rotation.set(it.x,0,it.z)}}solve(t,e,n,s,r,a,o,l){let c=this.p,h=this.body.bones,u=this.t,d=Math.sin(u*2.1)*.008,p=Math.sin(u*1.3)*.02,x=this.pw2,_=Xe.pousse,m=St=>ln(c[St],_[St],x),g=(St,W)=>ln(c[St][W],_[St][W]+(St==="a"?-1:1)*Math.sin(a*6.28)*.12*(W===0?1:0),x),S=this.grabW=ve(this.grabW,o?1:0,o?16:9,s);o&&(this.lastG=o);let T=this.lastG;this.tweak.tw=ve(this.tweak.tw,o&&o.twist||0,10,s);let b=m("hy")+d,M=m("hf"),y=m("ht"),f=m("pi"),v=m("ro")+(this.roll||0)*0,C=m("tw")+this.tweak.tw,R=this.roll||0,P=e,L=ce(y*e,b+this.by-.096,M-R*e*.55*b);t.manual&&(L.x+=t.bal*-.05*e);let w=yn(f*.42,C*.32*e,-v*.4*e),N=yn(f*.75,C*.6*e,-v*.7*e),F=yn(f+p*.4,C*e,-v*e),O=(St,W,st)=>{h[St].position.copy(W),h[St].quaternion.copy(st)},k=L.clone().add(ce(0,.14,0).applyQuaternion(w)),Y=k.clone().add(ce(0,.17,0).applyQuaternion(N)),q=Y.clone().add(ce(0,.205,-.005).applyQuaternion(F));O("hip",L,w),O("spine",k,N),O("chest",Y,F);let J=r?0:c.hd*1.12*(1-S*.25),ct=yn(ln(.12,f*.4,.6)-S*.1,J*e+(1-c.hd)*C*e*.5+(l?Math.sin(u*.6)*.35:0),0);O("head",q,r?F.clone():ct);let bt=[["L",e>0],["R",e<0]];for(let[St,W]of bt){let st=St==="L"?1:-1,xt=L.clone().add(ce(.092*st,-.03,0).applyQuaternion(w)),Tt=(W?c.ff:c.fb)*1,rt=ce(0,.004,Tt).applyMatrix4(n),it=ce(0,1,0).transformDirection(n),Yt=(W?.62:.08)*e,Gt=ce(Math.sin(Yt),0,Math.cos(Yt)).clone();Gt.addScaledVector(it,-Gt.dot(it)).normalize();let Jt=it.clone(),Wt=this.liftW;if(Wt>0||Jt.y<.2&&!r){let he=Math.max(Wt,Jt.y<.2?1:0);rt.lerp(ce(Tt*e*1.05,this.by+.27+(W?.05:0),0),he),Gt.lerp(ce(Math.sin(Yt),-.35,Math.cos(Yt)),he).normalize(),Jt.lerp(ce(0,1,.2),he).normalize()}if(!W&&x>.01){let he=a,oe=he<.62?he/.62:1-(he-.62)/.38,Je=ln(.2,-.62,oe),Pe=he<.62?0+(he<.12?(.12-he)*1.2:0):Math.sin((he-.62)/.38*3.14)*.2+.02;rt.lerp(ce(Je*e,Pe+(this.ph>.5?.1:0),.17),x);let Be=ce(e*.85,-.05,.5).normalize();he>.45&&he<.7&&(Be.y=-.75),Gt.lerp(Be,x).normalize(),Jt.lerp(ce(0,1,0),x).normalize()}if(r){let he=r,oe=Math.sin(t.bailT*9+st)*.12*(t.bailG?Math.max(0,1-t.bailT):1);rt.lerp(ce(.16*st+oe*.3,W?.06:.02,.06+(W?.18:0)+oe),he),Gt.lerp(ce(0,-.6,.6),he).normalize(),Jt.lerp(ce(0,.6,.6),he).normalize()}let ge=rt.clone().addScaledVector(Jt,.1).addScaledVector(Gt,-.045),xe=ce((W?.42:-.18)*e,0,1);Ep(h["thigh"+St],h["shin"+St],xt,ge,Ts.thigh,Ts.shin,xe),h["foot"+St].position.copy(ge),Ca(h["foot"+St].quaternion,Gt,Jt)}for(let St of["L","R"]){let W=St==="L"?1:-1,st=St==="L"==e>0,xt=Y.clone().add(ce(.175*W,.15,-.01).applyQuaternion(F)),Tt=st?"a":"b",rt=ce(g(Tt,0)*e,g(Tt,1)+d*2+Math.sin(u*1.7+W)*.012,g(Tt,2)).applyQuaternion(yn(f*.3,C*.55*e,0));(t.state==="grind"||t.manual)&&(rt.y+=t.bal*(st?-.22:.22)*(t.manual,1)+Math.sin(u*5+W)*.02),t.state==="chute"&&!t.bailG&&(rt.y+=Math.sin(t.bailT*17+W*2)*.12,rt.z+=Math.cos(t.bailT*14+W)*.1);let it=Y.clone().add(rt),Yt=ce(W*.35,-.55,-.8);if(S>.01&&T&&!T.alb)if(T.h==="B"||T.h===(e>0?St:St==="L"?"R":"L")){let Wt=T.h==="B"?.36:T.z,ge=ce((T.h==="B"?W*.07*e:(T.x||0)*-.115*e)*1,0,Wt).applyMatrix4(n);it.lerp(ge,S),Yt.lerp(ce(W*.8,.1,-.3),S)}else T.open&&it.lerp(Y.clone().add(ce(W*.5,.42,-.05)),S);let Rt=it.clone().sub(xt),Gt=(Ts.arm+Ts.fore)*.985;Rt.length()>Gt&&(it=xt.clone().addScaledVector(Rt.normalize(),Gt)),Ep(h["arm"+St],h["fore"+St],xt,it,Ts.arm,Ts.fore,Yt,!0),h["hand"+St].position.copy(it),h["hand"+St].quaternion.copy(h["fore"+St].quaternion)}}},Tp=(i,t,e)=>{var s;let n={};for(let r in i)n[r]=Array.isArray(i[r])?i[r].map((a,o)=>ln(a,t[r][o],e)):ln(i[r],(s=t[r])!=null?s:i[r],e);return n};function Ep(i,t,e,n,s,r,a,o){let l=n.clone().sub(e),c=l.length(),h=(s+r)*.999;c>h&&(c=h),l.normalize();let u=ee((s*s+c*c-r*r)/(2*s*c),-1,1),d=Math.sqrt(1-u*u)*s,p=a.clone().addScaledVector(l,-a.dot(l)).normalize(),x=e.clone().addScaledVector(l,s*u).addScaledVector(p,d),_=x.clone().sub(e).normalize(),m=n.clone().sub(x).normalize();i.position.copy(e),t.position.copy(x);let g=o?p.clone().negate():p;Ca(i.quaternion,_,g),Ca(t.quaternion,m,g)}var uc=class{constructor(){this.s={x:0,y:0},this.h={},this.pr={},this.pt=new Map,this.keys={},this.on=!1,this.stick=document.getElementById("stick"),this.knob=document.getElementById("knob"),this.pad=document.getElementById("pad"),this.btn=[...document.querySelectorAll("#pad .b")];let t={passive:!1},e=document.getElementById("touch");e.addEventListener("touchstart",s=>{s.preventDefault(),this.tch(s,1)},t),e.addEventListener("touchmove",s=>{s.preventDefault(),this.tch(s,2)},t);for(let s of["touchend","touchcancel"])e.addEventListener(s,r=>{r.preventDefault(),this.tch(r,0)},t);e.addEventListener("mousedown",s=>{this.ms=1,this.one("m",s.clientX,s.clientY,1)}),addEventListener("mousemove",s=>this.ms&&this.one("m",s.clientX,s.clientY,2)),addEventListener("mouseup",()=>{this.ms&&(this.ms=0,this.one("m",0,0,0))});let n={Space:"ollie",KeyJ:"flip",KeyK:"grab",KeyL:"grind",KeyM:"manual",Semicolon:"manual",KeyI:"spec"};addEventListener("keydown",s=>{s.repeat||(this.keys[s.code]=1,n[s.code]&&this.set(n[s.code],!0))}),addEventListener("keyup",s=>{this.keys[s.code]=0,n[s.code]&&this.set(n[s.code],!1)}),this.gp={}}layout(){this.rc=this.btn.map(t=>{let e=t.getBoundingClientRect();return{k:t.dataset.k,x:e.left+e.width/2,y:e.top+e.height/2,r:e.width/2,b:t}})}reset(){this.pt.clear(),this.h={},this.pr={},this.s={x:0,y:0},this.kn(0,0),this.stick.classList.remove("on"),this.btn.forEach(t=>t.classList.remove("dn"))}tch(t,e){for(let n of t.changedTouches)this.one(n.identifier,n.clientX,n.clientY,e)}one(t,e,n,s){if(s===1)if(e<innerWidth*.45&&![...this.pt.values()].some(r=>r.st)){let r=this.stick.getBoundingClientRect(),a={st:1,x0:r.left+r.width/2,y0:r.top+r.height/2};this.pt.set(t,a),this.stick.classList.add("on"),this.dir(a,e,n)}else{let r={k:null};this.pt.set(t,r),this.hit(r,e,n)}else if(s===2){let r=this.pt.get(t);if(!r)return;r.st?this.dir(r,e,n):this.hit(r,e,n)}else{let r=this.pt.get(t);if(!r)return;this.pt.delete(t),r.st?(this.s={x:0,y:0},this.kn(0,0),this.stick.classList.remove("on")):r.k&&this.set(r.k,!1)}}dir(t,e,n){let r=e-t.x0,a=n-t.y0,o=Math.min(1,Math.hypot(r,a)/52),l=Math.atan2(-a,r),c=o<.18?0:(o-.18)/.82;this.s={x:Math.cos(l)*c,y:Math.sin(l)*c},this.kn(Math.cos(l)*o*52,-Math.sin(l)*o*52)}kn(t,e){this.knob.style.transform=`translate(${t}px,${e}px)`}hit(t,e,n){let s=1.55,r=null;for(let a of this.rc||[]){if(a.b.classList.contains("off"))continue;let o=Math.hypot(e-a.x,n-a.y)/a.r;o<s&&(s=o,r=a.k)}r&&r!==t.k&&(t.k&&this.set(t.k,!1),t.k=r,this.set(r,!0))}set(t,e){if(!!this.h[t]===e)return;this.h[t]=e,e?(this.pr[t]=!0,this.onpress&&this.onpress(t)):t==="ollie"&&(this.pr.ollieUp=!0);let n=this.btn.find(s=>s.dataset.k===t);n&&n.classList.toggle("dn",e)}poll(){let t=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(t){let r={0:"ollie",2:"flip",1:"grab",3:"grind",5:"manual",7:"spec"};for(let l in r){let c=!!(t.buttons[l]&&t.buttons[l].pressed);c!==!!this.gp[l]&&(this.gp[l]=c,this.set(r[l],c))}let a=!!(t.buttons[9]&&t.buttons[9].pressed);a&&!this.gp.st&&this.onstart&&this.onstart(),this.gp.st=a;let o=l=>Math.abs(l)<.18?0:l;this.gs={x:o(t.axes[0])||(t.buttons[15].pressed?1:t.buttons[14].pressed?-1:0),y:-o(t.axes[1])||(t.buttons[12].pressed?1:t.buttons[13].pressed?-1:0)}}else this.gs=null;let{x:e,y:n}=this.s,s=this.keys;(s.ArrowLeft||s.KeyA||s.KeyQ)&&(e=-1),(s.ArrowRight||s.KeyD)&&(e=1),(s.ArrowUp||s.KeyW||s.KeyZ)&&(n=1),(s.ArrowDown||s.KeyS)&&(n=-1),this.gs&&(this.gs.x||this.gs.y)&&(e=this.gs.x,n=this.gs.y),this.cur={x:ee(e,-1,1),y:ee(n,-1,1),...this.h}}take(){let t=this.pr;return this.pr={},{...this.cur,p:t}}};var pc=class{constructor(){this.on=!1,this.vm=.6,this.vs=.9}init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.on=!0;let n=e.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=8,n.connect(e.destination),this.mus=e.createGain(),this.mus.gain.value=this.vm*.5,this.mus.connect(n),this.sfx=e.createGain(),this.sfx.gain.value=this.vs,this.sfx.connect(n);let s=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=s.getChannelData(0);for(let _=0;_<r.length;_++)r[_]=Math.random()*2-1;let a=(_,m,g)=>{let S=e.createBufferSource();S.buffer=s,S.loop=!0;let T=e.createBiquadFilter();T.type=_,T.frequency.value=m,T.Q.value=g;let b=e.createGain();return b.gain.value=0,S.connect(T).connect(b).connect(this.sfx),S.start(),{b:T,g:b}};this.roll=a("lowpass",400,.7),this.roll2=a("bandpass",1400,1.2),this.gr=a("bandpass",3100,5),this.gr2=a("bandpass",820,3),this.wind=a("bandpass",600,.6);let o=this.dist=e.createWaveShaper(),l=new Float32Array(1024);for(let _=0;_<1024;_++){let m=_/512-1;l[_]=Math.tanh(m*7)}o.curve=l;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=3600;let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=130;let u=e.createGain();u.gain.value=.17,o.connect(c).connect(h).connect(u).connect(this.mus);let d=this.echo=e.createDelay(1);d.delayTime.value=.27;let p=e.createGain();p.gain.value=.34;let x=e.createGain();x.gain.value=.4,d.connect(p).connect(d),d.connect(x).connect(this.mus)}vol(t,e){this.vm=t,this.vs=e,this.c&&(this.mus.gain.value=t*.5*(this.tr&&this.tr.v||1),this.sfx.gain.value=e)}suspend(){this.c&&this.c.suspend()}resume(){this.c&&this.c.resume()}noise(t,e,n,s,r,a="bandpass",o,l){let c=this.c,h=c.createBufferSource();h.buffer=this.nb;let u=c.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(n,t),o&&u.frequency.exponentialRampToValueAtTime(o,t+e),u.Q.value=s;let d=c.createGain();d.gain.setValueAtTime(r,t),d.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(u).connect(d).connect(l||this.sfx),h.start(t,Math.random()*1.5,e+.02)}tone(t,e,n,s,r="sine",a,o,l=.002){let c=this.c,h=c.createOscillator();h.type=r,h.frequency.setValueAtTime(n,t),a&&h.frequency.exponentialRampToValueAtTime(a,t+e);let u=c.createGain();return u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(s,t+l),u.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(u).connect(o||this.sfx),h.start(t),h.stop(t+e+.03),h}play(t,e=1){if(!this.c||this.c.state!=="running")return;let n=this.c.currentTime+.002,s=(...a)=>this.noise(n,...a),r=(...a)=>this.tone(n,...a);switch(t){case"ollie":s(.05,2300,1.2,.7),s(.09,700,1.5,.55),r(.07,210,.5,"triangle",90);break;case"reception":{let a=ee(e/9,.25,1);s(.07,1100,1,.8*a),s(.16,320,1,.9*a),r(.13,120,.7*a,"sine",55),this.noise(n+.03,.05,2600,2,.3*a);break}case"flip":s(.12,1500,.8,.16,"bandpass",3600);break;case"attrape":s(.035,1800,2,.4);break;case"grab":s(.08,900,1,.22);break;case"grind":s(.09,3400,3,.6),r(.22,1180,.12,"square",980),r(.3,2210,.08,"triangle"),s(.05,900,1,.6);break;case"manual":s(.09,1500,2,.3);break;case"revert":s(.26,1900,3,.55,"bandpass",1e3);break;case"mur":s(.12,700,1,.6);break;case"choc":s(.12,480,1,.7),r(.14,110,.6,"sine",60);break;case"chute":s(.2,500,.8,.9),r(.2,95,.9,"sine",45);for(let a=0;a<4;a++)this.noise(n+.1+a*.13+Math.random()*.04,.05,1400+Math.random()*900,3,.4-.07*a);break;case"corps":s(.12,260,.8,.6);break;case"plouf":s(.7,900,.5,.9,"lowpass",180),r(.4,190,.4,"sine",60);break;case"bank":[0,4,7,12].forEach((a,o)=>this.tone(n+o*.05,.24,523*2**(a/12),.13,"triangle"));break;case"gros":[0,4,7,11,14,19].forEach((a,o)=>this.tone(n+o*.055,.42,440*2**(a/12),.14,"sawtooth")),this.noise(n,.7,5200,.6,.12,"highpass");break;case"lost":r(.35,220,.16,"sawtooth",82);break;case"gap":[0,7,12].forEach((a,o)=>this.tone(n+o*.07,.3,659*2**(a/12),.14,"square"));break;case"but":[0,5,9,12,17].forEach((a,o)=>this.tone(n+o*.09,.5,392*2**(a/12),.17,"triangle")),s(1.1,6500,.5,.09,"highpass");break;case"special":r(.7,110,.35,"sawtooth",880),s(.8,900,1,.35,"bandpass",5200);break;case"item":r(.12,880,.2,"square"),this.tone(n+.08,.25,1320,.18,"square");break;case"casse":s(.25,900,.8,.8),r(.35,320,.3,"triangle",120),r(.2,610,.2,"square",300);break;case"ui":r(.05,720,.14,"triangle",980);break;case"non":r(.12,200,.2,"square",150);break;case"bip":r(.12,660,.25,"square");break;case"go":r(.4,1320,.28,"square");break;case"fin":for(let a=0;a<2;a++)this.tone(n+a*.35,.3,392,.3,"square"),this.tone(n+a*.35,.3,494,.25,"square");break}}frame(t){if(!this.c)return;let e=this.c.currentTime,n=(l,c)=>l.setTargetAtTime(c,e,.04),s=0,r=0,a=0,o=0;if(t){o=t.speed;let l=t.state;l==="sol"&&(s=ee(o/11,0,1)),l==="grind"&&(r=ee(Math.abs(t.gv)/9,.3,1)),(l==="air"||o>8)&&(a=ee(o/16,0,1)),l==="mur"&&(s=.6);let c=[1,.75,.8,1.6,1.2,.5,.9][t.surf||0];n(this.roll.b.frequency,220+o*45*c),n(this.roll2.b.frequency,900+o*90),n(this.roll2.g.gain,s*s*.13*c);let h=t.gr&&t.gr.type!=="ledge";n(this.gr.b.frequency,h?3300:1500),n(this.gr2.b.frequency,h?900:520),t.surf>=3&&t.surf<=4&&l==="sol"&&o>1.5&&(this.cl=(this.cl||0)+o/60,this.cl>(t.surf===3?.32:.5)&&(this.cl=0,this.noise(e,.03,t.surf===3?900:1900,3,.12)))}n(this.roll.g.gain,s*.5),n(this.gr.g.gain,r*.5),n(this.gr2.g.gain,r*.9),n(this.wind.g.gain,a*a*.16),t||n(this.roll2.g.gain,0)}music(t){this.stopMusic(),!(!this.c||t==null)&&(this.tr=ey[t],this.mus.gain.value=this.vm*.5*(this.tr.v||1),this.step=0,this.nt=this.c.currentTime+.08,this.rnd=jl(100+t),this.echo.delayTime.value=60/this.tr.bpm*.75,this.iv=setInterval(()=>{if(this.c.state==="running")for(this.nt<this.c.currentTime-.3&&(this.nt=this.c.currentTime+.05);this.nt<this.c.currentTime+.18;){this.tick(this.step,this.nt);let e=60/this.tr.bpm/4,n=this.tr.swing||0;this.nt+=this.step%2?e*(1-n):e*(1+n),this.step++}},45))}stopMusic(){clearInterval(this.iv)}hat(t,e,n){this.noise(t,n?.22:.045,8200,.8,e,"highpass",null,this.mus)}kick(t,e=1){this.tone(t,.24,150,1.1*e,"sine",42,this.mus),this.noise(t,.02,2600,1,.25*e,"bandpass",null,this.mus)}snare(t,e=1){this.noise(t,.17,1900,.7,.75*e,"bandpass",null,this.mus),this.noise(t,.1,5200,.6,.35*e,"highpass",null,this.mus),this.tone(t,.1,215,.5*e,"triangle",150,this.mus)}bass(t,e,n,s=.5,r="sawtooth",a=700){let o=this.c,l=o.createOscillator(),c=o.createOscillator();l.type=r,c.type="sine",l.frequency.value=c.frequency.value=dc(n);let h=o.createBiquadFilter();h.type="lowpass",h.Q.value=3,h.frequency.setValueAtTime(a*2.2,t),h.frequency.exponentialRampToValueAtTime(a*.6,t+e);let u=o.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(s,t+.006),u.gain.setValueAtTime(s,t+e*.75),u.gain.linearRampToValueAtTime(1e-4,t+e),l.connect(h).connect(u),c.connect(u),u.connect(this.mus);for(let d of[l,c])d.start(t),d.stop(t+e+.02)}gtr(t,e,n,s,r){let a=this.c,o=a.createGain();o.gain.setValueAtTime(s,t),r?o.gain.exponentialRampToValueAtTime(.001,t+Math.min(e,.09)):(o.gain.setValueAtTime(s*.8,t+e*.85),o.gain.linearRampToValueAtTime(1e-4,t+e)),o.connect(this.dist);for(let l of n)for(let c of[-5,6]){let h=a.createOscillator();h.type="sawtooth",h.frequency.value=dc(l),h.detune.value=c,h.connect(o),h.start(t),h.stop(t+e+.02)}}lead(t,e,n,s,r="square",a=2600,o=!0){let l=this.c,c=l.createOscillator();c.type=r,c.frequency.value=dc(n);let h=l.createOscillator(),u=l.createGain();h.frequency.value=5.6,u.gain.value=dc(n)*.006,h.connect(u).connect(c.frequency);let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=a;let p=l.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(s,t+.012),p.gain.exponentialRampToValueAtTime(s*.4,t+e*.8),p.gain.linearRampToValueAtTime(1e-4,t+e),c.connect(d).connect(p),p.connect(this.mus),o&&p.connect(this.echo),c.start(t),h.start(t),c.stop(t+e+.02),h.stop(t+e+.02)}chord(t,e,n,s,r="triangle",a=1800){for(let o of n)this.lead(t,e,o,s,r,a,!1)}tick(t,e){let n=this.tr,s=t%16,r=Math.floor(t/16),a=Math.floor(r/8)%n.form.length,o=n.form[a],l=r%8===7;n.play(this,{s:t,b:s,bar:r,F:o,last:l,t:e,q:60/n.bpm/4,ch:n.ch[o.p||0][Math.floor(r/(n.cb||1))%4],r:this.rnd})}},dc=i=>440*2**((i-69)/12),fc=(i,t,e,n,s,r,a,o,l=1.8)=>{let c=s[t.bar%s.length][t.b];if(c!=null&&c!=="."){let h=+c;i.lead(t.t,t.q*l,t.ch.r+n+e[h%e.length]+12*Math.floor(h/e.length),r,a,o)}},dn=i=>i.split(" ").map(t=>t==="."?void 0:t);var Ru=[0,3,5,7,10],ey=[{bpm:176,ch:[[{r:40},{r:43},{r:38},{r:45}],[{r:45},{r:40},{r:36},{r:38}]],form:[{g:1,l:0},{g:1,l:1},{g:2,p:1,l:0},{g:1,l:1},{g:0,p:1,l:1}],play(i,t){let{b:e,t:n,q:s,F:r,ch:a,last:o}=t;([0,6,8,10].includes(e)&&r.g!==2||r.g===2&&e%4===0)&&i.kick(n),(e===4||e===12)&&i.snare(n),o&&e>11&&i.snare(n,.7),e%2===0&&i.hat(n,e%4?.12:.2,r.g===2),e%2===0&&i.bass(n,s*1.8,a.r-(e===14?2:0),.42),r.g===1?e===0||e===6?i.gtr(n,s*(e?3:5),[a.r+12,a.r+19,a.r+24],.5):e>9&&e%2===0&&i.gtr(n,s,[a.r+12,a.r+19],.5,1):r.g===2&&e%2===0&&i.gtr(n,s,[a.r+12,a.r+19],.5,e%8!==0),r.l&&fc(i,t,Ru,36,[dn("4 . . 3 . . 2 . 3 . . . 0 . 2 ."),dn("3 . . 2 . . 0 . . . 2 . 3 . 4 ."),dn("5 . . 4 . . 3 . 4 . . . 2 . . ."),dn("3 . 2 . 0 . . . 2 . . . . . . .")],.1,"square",2400)}},{v:.72,bpm:96,swing:.14,ch:[[{r:38,c:[62,65,69,72]},{r:43,c:[59,62,65,69]},{r:36,c:[60,64,67,71]},{r:45,c:[61,64,67,70]}],[{r:46,c:[62,65,69,74]},{r:45,c:[61,64,67,70]},{r:38,c:[62,65,69,72]},{r:38,c:[62,65,69,72]}]],form:[{},{l:1},{p:1,l:2},{l:1}],play(i,t){let{b:e,t:n,q:s,F:r,ch:a,bar:o,last:l}=t;([0,7,10].includes(e)||o%2&&e===3)&&i.kick(n,1.1),(e===4||e===12)&&i.snare(n,1),l&&e===15&&i.snare(n,.5),i.hat(n,e%4===2?.2:e%2?.05:.12,e===14&&o%2);let c={0:0,3:0,6:12,7:10,10:0,11:3,14:7}[e];c!==void 0&&i.bass(n,s*1.7,a.r+c-(c>9,0),.55,"square",420),(e===2||e===5||e===10)&&i.chord(n,s*(e===10?3:1.2),a.c,.055,"sawtooth",1500),r.l&&fc(i,t,Ru,r.l===1?24:36,[dn("4 . . 5 . 4 . 3 . . 2 . 0 . . ."),dn(". . 2 3 . . 4 . . . . . . . 7 6"),dn("5 . . 4 . 3 . 2 . . 3 . . . . ."),dn(". . . . 0 2 3 . 4 . . . . . . .")],.1,"triangle",3200,2.2)}},{bpm:158,ch:[[{r:45,c:[69,72,76]},{r:41,c:[69,72,77]},{r:43,c:[67,71,74]},{r:40,c:[68,71,76]}],[{r:38,c:[69,74,77]},{r:45,c:[69,72,76]},{r:40,c:[68,71,76]},{r:45,c:[69,72,76]}]],form:[{l:0},{l:1},{l:1,p:1},{g:1,l:0},{l:1}],play(i,t){let{b:e,t:n,q:s,F:r,ch:a,last:o}=t;(e===0||e===8||e===6&&r.g)&&i.kick(n),(e===4||e===12||e===7&&!r.g)&&i.snare(n,e===7?.35:.9),o&&e>9&&e%2===0&&i.snare(n,.8),e%4===2?i.hat(n,.22,1):e%2===0&&i.hat(n,.1);let l=[0,0,7,7,12,12,7,4][e>>1];e%2===0&&i.bass(n,s*1.7,a.r+l,.45,"triangle",900),r.g?e%2===0&&i.gtr(n,s,[a.r+12,a.r+19],.45,e%4!==0):e%4===2&&i.chord(n,s*1.1,a.c,.09,"sawtooth",2600),r.l&&fc(i,t,[0,2,3,7,8],24,[dn("3 . 3 4 3 . 2 . 1 . 2 . 3 . . ."),dn("5 . 5 6 5 . 4 . 3 . . . . . . ."),dn("4 . 4 3 2 . 1 . 2 . 3 . 4 . . ."),dn("3 . 2 . 1 . 0 . 1 . . . . . . .")],.12,"sawtooth",2900,1.4)}},{bpm:170,cb:2,ch:[[{r:33,c:[57,60,64,67]},{r:41,c:[57,60,65,69]},{r:36,c:[55,60,64,67]},{r:43,c:[55,59,62,67]}],[{r:38,c:[57,62,65,69]},{r:41,c:[57,60,65,69]},{r:33,c:[57,60,64,71]},{r:40,c:[56,59,64,68]}]],form:[{},{l:1},{p:1,l:1},{h:1},{l:1}],play(i,t){let{b:e,t:n,q:s,F:r,ch:a,bar:o,last:l}=t;!r.h||o%8>3?((e===0||e===10||o%2&&e===2)&&i.kick(n,1.1),(e===4||e===12)&&i.snare(n,1),[7,9,15].includes(e)&&i.snare(n,.22),i.hat(n,e%2?.06:.15,e===14)):e===0&&i.kick(n),l&&e>7&&i.snare(n,.2+.06*(e-7)),e===0&&i.bass(n,s*5.5,a.r+12,.55,"sawtooth",300),(e===6||e===11)&&i.bass(n,s*2.4,a.r+(e===11?19:12),.5,"sawtooth",520),e===0&&o%2===0&&i.chord(n,s*30,a.c,.035,"sawtooth",1100),e%2===0&&i.lead(n,s*1.1,a.c[(e/2*3+o)%4]+12+(e%8===6?12:0),.045,"square",2e3),r.l&&fc(i,t,Ru,36,[dn("4 . . . . . 3 . . . 4 . . . 5 ."),dn(". . 4 . . . 2 . . . . . 0 . . ."),dn("3 . . . . . 4 . . . 2 . . . 3 ."),dn(". . . . 0 . 2 . . . . . . . . .")],.1,"sawtooth",2200,3)}}];var Cu=(i=0,t=0,e=0)=>new B(i,t,e),mc=class{constructor(t){let e=this.N=260;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.sz=new Float32Array(e),this.v=Array.from({length:e},()=>({x:0,y:0,z:0,l:0,L:1,s:0,g:0,gr:0})),this.i=0;let n=new be;n.setAttribute("position",new de(this.p,3)),n.setAttribute("col",new de(this.c,4)),n.setAttribute("sz",new de(this.sz,1));let s=new bn({transparent:!0,depthWrite:!1,blending:tl,blendSrc:el,blendDst:ua,uniforms:{h:{value:600}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=sz*h/-p.z;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*abs(c.a);gl_FragColor=vec4(c.rgb*a,c.a<0.?0.:a);}"});this.m=s;let r=new Zr(n,s);r.frustumCulled=!1,r.renderOrder=5,t.add(r),this.g=n,this.tr=[],this.rb=new be,this.rp=new Float32Array(240),this.rc=new Float32Array(240),this.rb.setAttribute("position",new de(this.rp,3)),this.rb.setAttribute("color",new de(this.rc,3));let a=[];for(let o=0;o<39;o++)a.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);this.rb.setIndex(a),this.ribbon=new Ut(this.rb,new Fi({vertexColors:!0,blending:Gi,transparent:!0,depthWrite:!1,side:Sn,fog:!1})),this.ribbon.frustumCulled=!1,t.add(this.ribbon)}add(t,e,n,s,r,a,o,l,c,h,u=0,d=0){let p=this.i=(this.i+1)%this.N,x=this.v[p];x.x=s,x.y=r,x.z=a,x.l=x.L=o,x.g=u,x.gr=d,x.a=h,this.p[p*3]=t,this.p[p*3+1]=e,this.p[p*3+2]=n,this.sz[p]=l,this.c[p*4]=c[0],this.c[p*4+1]=c[1],this.c[p*4+2]=c[2]}dust(t,e,n=[.7,.64,.56],s=1){for(let r=0;r<e;r++){let a=Math.random()*6.28,o=.4+Math.random()*1.5*s;this.add(t.x,t.y+.06,t.z,Math.cos(a)*o,.25+Math.random()*.6*s,Math.sin(a)*o,.45+Math.random()*.4,.18,n,.34,.1,1.1)}}spark(t,e,n){for(let s=0;s<n;s++)this.add(t.x,t.y+.02,t.z,-e.x*.35+(Math.random()-.5)*2.6,.8+Math.random()*2.4,-e.z*.35+(Math.random()-.5)*2.6,.18+Math.random()*.3,.05+Math.random()*.05,[1.6,.95+Math.random()*.4,.35],-1,9)}burst(t,e,n,s=4){for(let r=0;r<e;r++){let a=n[r%n.length],o=Math.random()*6.28,l=Math.random()*1.5;this.add(t.x,t.y,t.z,Math.cos(o)*Math.cos(l)*s,Math.sin(l)*s+1,Math.sin(o)*Math.cos(l)*s,.6+Math.random()*.5,.12,a,.95,7)}}update(t,e,n,s,r){this.m.uniforms.h.value=e;for(let o=0;o<this.N;o++){let l=this.v[o];if(l.l<=0){this.c[o*4+3]=0;continue}l.l-=t,l.y-=l.g*t,this.p[o*3]+=l.x*t,this.p[o*3+1]+=l.y*t,this.p[o*3+2]+=l.z*t,this.sz[o]+=l.gr*t,this.c[o*4+3]=l.a*Math.max(0,l.l/l.L)}for(let o in this.g.attributes)this.g.attributes[o].needsUpdate=!0;let a=this.tr;if(n?(a.unshift({p:n.clone(),w:s.clone()}),a.length>40&&a.pop()):a.length&&a.splice(-2,2),this.ribbon.visible=a.length>1,a.length>1){for(let o=0;o<40;o++){let l=a[Math.min(o,a.length-1)],c=Math.max(0,1-o/a.length),h=.16*c;for(let u of[0,1]){let d=(o*2+u)*3,p=u?h:-h;this.rp[d]=l.p.x+l.w.x*p,this.rp[d+1]=l.p.y+l.w.y*p,this.rp[d+2]=l.p.z+l.w.z*p,this.rc[d]=r[0]*c*c,this.rc[d+1]=r[1]*c*c,this.rc[d+2]=r[2]*c*c}}this.rb.attributes.position.needsUpdate=this.rb.attributes.color.needsUpdate=!0}}},fn=(i,t=.6,e=0,n)=>new Ce({color:i,roughness:t,metalness:e,emissive:n||0,emissiveIntensity:n?1.6:0}),ny={mouette(){let i=new ye,t=fn("#f7f5ef"),e=fn("#7d8791"),n=new Ut(new an(.17,14,10),t);n.scale.set(.75,.75,1.7);let s=new Ut(new an(.095,12,10),t);s.position.set(0,.1,.3);let r=new Ut(new ds(.03,.14,8),fn("#f2a21b"));r.rotation.x=Math.PI/2,r.position.set(0,.09,.43),i.add(n,s,r);for(let a of[-1,1]){let o=new ye,l=new Ut(new vn(.42,.02,.2),e);l.position.x=a*.21;let c=new Ut(new vn(.3,.016,.13),fn("#22262b"));c.position.set(a*.55,0,-.03),o.add(l,c),o.position.y=.06,i.add(o),(i.userData.w||(i.userData.w=[])).push([o,a])}return i.scale.setScalar(1.25),i},bidon(){let i=new ye,t=fn("#2b6fa3",.45,.3),e=new Ut(new Mn(.3,.3,.9,20),t);e.position.y=.45,i.add(e);for(let n of[.04,.32,.6,.88]){let s=new Ut(new ar(.3,.02,6,20),n===.32||n===.6?fn("#f4f0e6"):t);s.rotation.x=Math.PI/2,s.position.y=n,i.add(s)}return i},cloche(){let i=new ye,t=fn("#e0a733",.25,.8),e=[[0,.36],[.1,.35],[.15,.27],[.17,.1],[.24,-.06],[.27,-.12],[.24,-.12]].map(r=>new Ct(...r));i.add(new Ut(new ia(e,22),new Ce({color:"#e0a733",roughness:.25,metalness:.8,side:2})));let n=new Ut(new an(.06,10,8),t);n.position.y=-.14,i.add(n);let s=new Ut(new ar(.06,.018,6,14),t);return s.position.y=.4,i.add(s),i.scale.setScalar(1.35),i},chaise(){let i=new ye,t=fn("#2f6d57",.5,.3),e=fn("#d8b27a"),n=(s,r,a,o,l,c,h)=>{let u=new Ut(new vn(o,l,c),h);u.position.set(s,r,a),i.add(u)};for(let s of[-.2,.2])for(let r of[-.2,.2])n(s,.23,r,.03,.46,.03,t);for(let s=0;s<4;s++)n(0,.47,-.16+s*.11,.46,.03,.085,e);for(let s of[-.2,.2])n(s,.68,-.21,.03,.46,.03,t);for(let s of[.68,.82])n(0,s,-.21,.44,.09,.025,e);return i},canard(){let i=new ye,t=fn("#ffc71f",.3),e=new Ut(new an(.26,18,14),t);e.scale.set(.9,.72,1.15);let n=new Ut(new an(.17,16,12),t);n.position.set(0,.29,.14);let s=new Ut(new an(.07,10,8),fn("#ff7420",.4));s.scale.set(1,.4,1.1),s.position.set(0,.27,.32);let r=new Ut(new ds(.1,.2,10),t);r.position.set(0,.1,-.3),r.rotation.x=-.9,i.add(e,n,s,r);for(let a of[-1,1]){let o=new Ut(new an(.025,8,6),fn("#16181c",.1));o.position.set(a*.08,.34,.275),i.add(o)}return i},parasol(){let i=new ye,t=new Ut(new Mn(.03,.03,2,8),fn("#f2efe6"));t.position.y=1,i.add(t);let e=new ds(1,.42,10,1,!0).toNonIndexed(),n=[],s=new Ot("#ff5d73"),r=new Ot("#fff6e2");for(let o=0;o<e.attributes.position.count/3;o++){let l=Math.floor(o/2)%2?s:r;for(let c=0;c<3;c++)n.push(l.r,l.g,l.b)}e.setAttribute("color",new ae(n,3));let a=new Ut(e,new Ce({vertexColors:!0,side:2,roughness:.8}));return a.position.y=1.95,i.add(a),i},lanterne(){let i=new ye,t=new Ut(new an(.24,16,12),fn("#ff7b3a",.6,0,"#ff6a20"));t.scale.y=1.15,i.add(t);for(let n of[-.27,.27]){let s=new Ut(new Mn(.1,.1,.05,12),fn("#2a1a18"));s.position.y=n,i.add(s)}let e=new us(new Ui({map:xu(),color:"#ff8a3c",blending:Gi,depthWrite:!1,opacity:.7}));return e.scale.setScalar(1.7),i.add(e),i},antenne(){let i=new ye,t=fn("#b9c0c8",.35,.8),e=(s,r,a,o,l,c=0,h=0)=>{let u=new Ut(new Mn(r,r,s,7),t);u.position.set(a,o,l),u.rotation.set(h,0,c),i.add(u)};e(1.7,.028,0,.85,0),e(1.1,.018,0,1.5,0,0,Math.PI/2);for(let s=0;s<6;s++)e(.75-s*.07,.012,0,1.5,-.48+s*.19,Math.PI/2);let n=new Ut(new Mn(.2,.24,.1,12),t);return n.position.y=.05,i.add(n),i}},gc=class{constructor(t){this.sc=t,this.l=[]}load(t,e){this.clear();for(let n of t.items){let s=ny[e.kinds[n.kind]]();s.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),s.position.set(...n.p),s.rotation.y=n.p[0]*1.7,this.sc.add(s),this.l.push({o:s,k:n.kind,p:Cu(...n.p),st:0,v:Cu(),w:Cu(),name:e.kinds[n.kind]})}}reset(){for(let t of this.l)t.st=0,t.o.visible=!0,t.o.position.copy(t.p),t.o.rotation.set(0,t.p.x*1.7,0)}clear(){for(let t of this.l)this.sc.remove(t.o);this.l=[]}update(t,e,n,s){for(let r of this.l){let a=r.o;if(r.st===0){if(r.k==="c"&&(a.position.y=r.p.y+Math.sin(e*2+r.p.x)*.1,r.name!=="mouette"&&(a.rotation.y+=t*1.4),a.userData.w))for(let[o,l]of a.userData.w)o.rotation.z=l*Math.sin(e*5+r.p.z)*.35;if(n&&n.state!=="chute"){let o=n.pos.x-r.p.x,l=n.pos.z-r.p.z,c=n.pos.y+.8+(n.n.y<.5,0)-r.p.y;(r.k==="c"?o*o+l*l<2.1&&Math.abs(c)<1.6:o*o+l*l<.75&&n.pos.y-r.p.y<1.1&&n.pos.y-r.p.y>-.6)&&(r.st=1,r.t=0,r.v.set(n.vel.x*.75,r.k==="c"?3:3.2,n.vel.z*.75),r.w.set(Math.random()*8-4,Math.random()*5,Math.random()*8-4),s(r))}}else if(r.st===1)if(r.t+=t,r.k==="c")if(r.name==="mouette"){r.v.y=5,a.position.addScaledVector(r.v,t),a.rotation.y=Math.atan2(r.v.x,r.v.z);for(let[o,l]of a.userData.w)o.rotation.z=l*Math.sin(e*22)*.9;r.t>4&&(a.visible=!1)}else a.position.y+=t*3,a.rotation.y+=t*16,a.scale.multiplyScalar(1-t*2.2),r.t>.7&&(a.visible=!1,a.scale.setScalar(r.name==="cloche"?1.35:1),r.st=2);else r.v.y-=14*t,a.position.addScaledVector(r.v,t),a.position.y<r.p.y+.15&&r.v.y<0&&(a.position.y=r.p.y+.15,r.v.y*=-.35,r.v.x*=.55,r.v.z*=.55,r.w.multiplyScalar(.5),a.rotation.z=a.rotation.z>0?1.57:-1.57,r.t>1.4&&(r.st=2)),a.rotation.x+=r.w.x*t*.3,a.rotation.y+=r.w.y*t,r.st===1&&r.v.y!==0&&(a.rotation.z+=r.w.z*t)}}};var Dt=i=>document.querySelector(i),Qi=(i=0,t=0,e=0)=>new B(i,t,e),wS=Qi(0,1,0),Up=120,Kt={sk:0,bo:0,mus:.6,sfx:.9,q:"auto",aide:1,vib:1,main:0,goals:{},best:{},bestC:{},tuto:0};try{Object.assign(Kt,JSON.parse(localStorage.getItem("bitume")||"{}"))}catch{}var Sr=()=>{try{localStorage.setItem("bitume",JSON.stringify(Kt))}catch{}},Lc=()=>Object.values(Kt.goals).reduce((i,t)=>i+Object.keys(t).length,0),Ln=new Xl({canvas:Dt("#c"),antialias:!0,powerPreference:"high-performance"});Ln.toneMapping=da;Ln.shadowMap.enabled=!0;Ln.shadowMap.type=gs;var Ki=new hs,Oe=new sn(64,2,.12,420),zn=new Kl(Ln,Ki),Qn=new mc(Ki),Na=new gc(Ki),$t=new pc,fi=new uc,Fp={bas:{pr:.85,shadow:1024,shadowR:20,points:1,sky:512},moyen:{pr:1.15,shadow:2048,shadowR:28,points:3,sky:768},haut:{pr:1.6,shadow:2048,shadowR:32,points:4,sky:1024}},Dc="moyen",Ji=1,Op=()=>{if(Kt.q!=="auto")return Kt.q;let i=(()=>{try{let t=Ln.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{return""}})();return/Adreno \(TM\) [345]\d\d|Mali-[GT][35]\d|PowerVR/i.test(i)||(navigator.hardwareConcurrency||8)<6?"bas":/Adreno \(TM\) (7[3-9]\d|8\d\d)|Immortalis|Mali-G7[1-9]\d/i.test(i)?"haut":"moyen"};function Ua(){let i=innerWidth,t=innerHeight;Ln.setPixelRatio(Math.min(devicePixelRatio||1,Fp[Dc].pr)*Ji),Ln.setSize(i,t,!1),Oe.aspect=i/t,Oe.updateProjectionMatrix(),fi.layout()}addEventListener("resize",Ua);var ie="menu",mt=null,Da=null,pn=null,jn=Up,ts=!1,iy={},Tc={},Bn={},Sc=1,ji=0,xc=0,Zi=-1,Nu=0,Rs=0,Cs=0,di=Qi(),_c=Qi(),Pu=0,Ec=0,Ac=0,Fu=0,pi=!1;var As=i=>{if(Kt.vib)try{window.Android&&Android.haptic?Android.haptic(i):navigator.vibrate&&navigator.vibrate(i*9)}catch{}},Rc=(i,t="")=>{let e=document.createElement("div");for(e.className=t,e.textContent=i,Dt("#toast").append(e);Dt("#toast").children.length>3;)Dt("#toast").firstChild.remove();setTimeout(()=>e.remove(),2800)},Uu=i=>{let t=Dt("#big");t.textContent=i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")};function Cc(i,t,e,n){switch(i){case"trick":Bp();break;case"bank":{Fu=t;let s=e,r=Dt("#combo");r.classList.remove("ko"),r.classList.add("ok"),Dt("#cpts").textContent="+"+Ai(t),clearTimeout(Cc.t),Cc.t=setTimeout(()=>{r.classList.remove("ok"),mt.combo.active||(Dt("#cpts").textContent="",Dt("#clist").textContent="")},850),t>=5e3?($t.play("gros"),Uu(t>=4e4?"Monumental":t>=15e3?"\xC9norme":"Bien jou\xE9"),As(3)):t>150&&$t.play("bank"),La();break}case"lost":{let s=Dt("#combo");e!==0&&(s.classList.remove("ok"),s.classList.add("ko"),setTimeout(()=>{s.classList.remove("ko"),mt.combo.active||(Dt("#cpts").textContent="",Dt("#clist").textContent="")},950)),t>300&&$t.play("lost");break}case"gap":Rc(e+"  +"+n,""),$t.play("gap"),Bn["gap:"+t]=1,La();break;case"grindT":t&&(Bn["grind:"+t]=Math.max(Bn["grind:"+t]||0,e),sy("grind",t)||La());break;case"finManual":Bn.manual=Math.max(Bn.manual||0,t||0),La();break;case"special":$t.play("special"),Uu(t),Sc=.45,As(3);break;case"chute":$t.play("chute"),ji=.5,As(4),Qn.dust(mt.pos,12);break;case"plouf":$t.play("plouf"),Qn.burst(mt.pos,30,[[.8,.93,1],[.5,.75,.85]],5),Dt("#fade").style.opacity=1;break;case"hors":Dt("#fade").style.opacity=1;break;case"reception":$t.play(i,t),t>5&&(Qn.dust(mt.pos,Math.min(14,t|0)),ji=Math.min(.22,t*.012)),t>7&&As(2),e>1.1&&(Bn.air=Math.max(Bn.air||0,mt.maxH));break;case"ollie":$t.play(i),Qn.dust(mt.pos,4),As(1);break;case"grind":$t.play(i),Qn.spark(mt.pos,mt.vel,10),As(2);break;case"choc":$t.play(i),ji=.18;break;case"corps":$t.play(i),Qn.dust(mt.pos,3);break;default:$t.play(i)}}var sy=(i,t)=>pn.goals.every((e,n)=>e.t!==i||e.tag!==t||(Kt.goals[pn.id]||{})[n]);function Pc(i){return i.txt||(i.t==="score"?`Marquer ${Ai(i.n)} points`:i.t==="combo"?`R\xE9ussir un combo de ${Ai(i.n)}`:"")}function La(){if(ts&&!1||!mt||ie!=="jeu")return;let i=Kt.goals[pn.id]||(Kt.goals[pn.id]={});pn.goals.forEach((t,e)=>{if(i[e])return;let n=!1,s=mt.combo.score;switch(t.t){case"score":n=!ts&&s>=t.n;break;case"combo":n=Fu>=t.n;break;case"c":n=Ec>=5;break;case"s":n=Ac>=5;break;case"gap":n=!!Bn["gap:"+t.id];break;case"grind":n=(Bn["grind:"+t.tag]||0)>=t.n;break;case"manual":n=(Bn.manual||0)>=t.n;break;case"air":n=(Bn.air||0)>=t.n;break}n&&(i[e]=1,Tc[e]=1,Sr(),Rc(Pc(t),"g"),$t.play("but"),As(3))})}var Ap="";function Bp(){let i=mt.combo,t=Dt("#combo");if(!i.active)return;(t.classList.contains("ok")||t.classList.contains("ko"))&&t.classList.remove("ok","ko"),clearTimeout(Cc.t);let e=i.list.slice(-6).map(r=>r.name).join(" + "),n=`${Ai(i.pts)} <em>\xD7 ${i.mult}</em>`;n!==Ap&&(Dt("#cpts").innerHTML=Ap=n);let s=Dt("#clist");s.textContent!==e&&(s.textContent=e)}var Rp=i=>{Dt("#lb").style.width=(i*100|0)+"%"};async function zp(i,t=Fp[Dc]){zn.def===i&&zn.q===t||(Dt("#load").classList.remove("hid"),Dt("#load").style.opacity=1,Rp(.05),await new Promise(e=>setTimeout(e,40)),await zn.load(i,t,Rp),zn.q=t,Na.load(zn.kit,i),pn=i,Nc(),wr(1,!0),await Ln.compileAsync(Ki,Oe).catch(()=>{}),Ln.render(Ki,Oe),Dt("#load").style.opacity=0,setTimeout(()=>Dt("#load").classList.add("hid"),300))}function Nc(){Da&&Da.dispose(),Da=new hc(Ki,Pa[Kt.sk].b,Kt.bo),mt=new oc(zn.kit,pn,Pa[Kt.sk].st,Cc),mt.skin=Kt.sk,mt.assist=!!Kt.aide}async function wc(i,t){$t.init(),Dt("#ui").innerHTML="",await zp(i),ts=t,Nc(),mt.combo.reset(),Na.reset(),iy={},Tc={},Bn={},Ec=Ac=0,Fu=0,jn=Up,Nu=0,ie="jeu",pi=!1,fi.reset(),Dt("#hud").classList.remove("hid"),Dt("#toast").innerHTML="",Dt("#cpts").textContent=Dt("#clist").textContent="",Dt("#combo").className="",Dt("#tm").style.display=ts?"none":"",fi.layout(),wr(1,!0),$t.music(i.music),mt.go=!1,Rs=1.6,Uu(i.name),Dt("#best").textContent=Kt.best[i.id]?"Record "+Ai(Kt.best[i.id]):"",Zi=Kt.tuto?-1:0,br=0;try{window.Android&&Android.playing(!0)}catch{}}function kp(){ie="fin",$t.play("fin"),$t.frame(null);let i=mt.combo.score,t=mt.combo.best,e=pn.id,n=!ts&&i>(Kt.best[e]||0);n&&(Kt.best[e]=i),Kt.bestC[e]=Math.max(Kt.bestC[e]||0,t),Sr(),Dt("#hud").classList.add("hid"),setTimeout(()=>dy(i,t,n),500)}function Fa(){ie==="jeu"&&(pi=!pi,pi?($t.frame(null),$t.suspend(),uy()):($t.resume(),Dt("#ui").innerHTML="",fi.reset()))}Dt("#pause").addEventListener("click",Fa);fi.onstart=Fa;window.onAppPause=()=>{ie==="jeu"&&!pi?Fa():$t.suspend()};window.onAppResume=()=>{pi||$t.resume()};document.addEventListener("visibilitychange",()=>document.hidden?window.onAppPause():window.onAppResume());window.onBackKey=()=>ie==="jeu"?(Fa(),!0):Ci!=="titre"?(Ic(),!0):!1;var yc=[["La planche roule toute seule. Joystick \xE0 gauche pour tourner.",()=>Math.abs(fi.cur.x)>.5,1.2],["Maintiens Ollie pour t\u2019accroupir, rel\xE2che pour sauter.",()=>mt.state==="air",.1],["En l\u2019air, appuie sur Flip. La direction du pouce change la figure.",()=>mt.trick,.1],["En l\u2019air au-dessus d\u2019un muret ou d\u2019un rail, appuie sur Grind. Garde l\u2019\xE9quilibre avec le pouce.",()=>mt.state==="grind",.2],["Appuie sur Manual juste avant de retomber : le combo continue. \xC9quilibre de haut en bas.",()=>mt.manual,.2],["Encha\xEEne ollie, grind et manual sans poser les quatre roues : chaque figure augmente le multiplicateur.",()=>br>5.5,0]],br=0;function ry(i){let t=Dt("#hint");if(Zi<0){t.classList.remove("on");return}Rs>0||(br+=i,t.textContent=yc[Zi][0],t.classList.add("on"),yc[Zi][1]()&&(Iu+=i),(Iu>yc[Zi][2]&&br>1.5||br>16)&&(Zi++,br=0,Iu=0,Zi>=yc.length&&(Zi=-1,Kt.tuto=1,Sr(),t.classList.remove("on"))))}var Iu=0,Jn=Qi(),vr=Qi(),Ia={};function wr(i,t){let e=mt;if(!e)return;if(ie==="menu"||ie==="skateur"){let S=ie==="skateur"?e.fwd.x:0;Pu+=i*.12;let T=Math.atan2(e.fwd.x,e.fwd.z),b=ie==="skateur"?T-1.35+Math.sin(Pu*1.4)*.16:T-1+Math.sin(Pu)*.4,M=ie==="skateur"?2.75:4.3;vr.set(e.pos.x+Math.sin(b)*M,e.pos.y+(ie==="skateur"?1.25:1.15),e.pos.z+Math.cos(b)*M);let y=ie==="skateur"?.95:1.25;Jn.set(Math.cos(b),0,-Math.sin(b)).multiplyScalar(-y),di.lerp(vr,t?1:1-Math.exp(-5*i)),Oe.position.copy(di),_c.set(e.pos.x,e.pos.y+(ie==="skateur"?.98:1.05),e.pos.z).add(Jn),Oe.lookAt(_c),Oe.fov=ie==="skateur"?44:50,Oe.updateProjectionMatrix();return}let n,s=Math.hypot(e.vel.x,e.vel.z);e.vert||e.state==="sol"&&e.n.y<.6&&e.vel.y>0?n=Math.atan2(-e.n.x,-e.n.z):s>1?n=Math.atan2(e.vel.x,e.vel.z):n=Math.atan2(e.fwd.x,e.fwd.z);let r=Jl(n-Cs);Cs=t?n:Cs+r*(1-Math.exp(-(e.vert?3.2:e.state==="chute"?1:Math.abs(r)>2?3.6:4.6)*i));let a=e.speed,o=e.state==="air"?ee(e.airT*1.5,0,1):0,l=4.15+a*.05+(e.vert?.1:o*.3),c=1.75+(e.vert?.85:0)-(e.crouch||0)*.12,h=Math.sin(Cs),u=Math.cos(Cs);vr.set(e.pos.x-h*l,e.pos.y+c,e.pos.z-u*l);let d=t?1:1-Math.exp(-13*i),p=t?1:1-Math.exp(-(e.state==="air"?7:10)*i);di.x=ln(di.x,vr.x,d),di.z=ln(di.z,vr.z,d),di.y=ln(di.y,vr.y,p);let x=Qi(e.pos.x+e.n.x*.9,e.pos.y+.6+e.n.y*.6,e.pos.z+e.n.z*.9);Jn.copy(di).sub(x);let _=Jn.length();Jn.divideScalar(_);let m=di;zn.kit.col.ray(x.x,x.y,x.z,Jn.x,Jn.y,Jn.z,_+.35,Ia)&&(m=x.clone().addScaledVector(Jn,Math.max(.7,Ia.t-.35))),Oe.position.copy(m),zn.kit.col.ray(m.x,m.y+1.5,m.z,0,-1,0,1.9,Ia)&&m.y<Ia.y+.35&&(Oe.position.y=Ia.y+.35),Jn.set(e.pos.x+h*1.1,e.pos.y+.95-(e.vert?.75:0),e.pos.z+u*1.1),_c.lerp(Jn,t?1:1-Math.exp(-15*i)),Oe.lookAt(_c),ji>.004&&(ji*=Math.exp(-7*i),Oe.position.x+=(Math.random()-.5)*ji*.5,Oe.position.y+=(Math.random()-.5)*ji*.5,Oe.rotation.z+=(Math.random()-.5)*ji*.06);let g=ee(62+a*1,62,77);Oe.fov=t?g:ve(Oe.fov,g,4,i),Oe.updateProjectionMatrix()}var Cp=0,Lu=0,vc=16,Mc=0;var ay=[1,.7,.2];function Vp(i){requestAnimationFrame(Vp);let t=Math.min(.05,(i-Cp)/1e3||.016);Cp=i,!window.__manual&&Hp(t)}function oy(i){Kt.q!=="auto"||ie!=="jeu"||document.hidden||(vc=ln(vc,i*1e3,.04),++Mc>90&&(vc>21&&Ji>.6?(Ji=Math.max(.6,Ji-.12),Ua(),Mc=0):vc<17.4&&Ji<1&&Mc>600&&(Ji=Math.min(1,Ji+.08),Ua(),Mc=0)))}function Hp(i){if(fi.poll(),!mt||!zn.g)return;if(oy(i),pi){Ln.render(Ki,Oe);return}xc+=i,zn.tick(xc);let t=i;if(ie==="jeu"||ie==="fin"){if(Sc=ve(Sc,1,2.2,i),t=i*Sc,ie==="jeu"){if(Rs>0){let a=Rs;Rs-=i,Rs<=0&&(mt.go=!0,$t.play("go"))}else if(!ts){let a=Math.ceil(jn);jn-=t,jn<=10&&Math.ceil(jn)!==a&&jn>0&&$t.play("bip"),jn<=0&&(jn=0,Nu+=i,(!mt.combo.active&&mt.state==="sol"&&mt.grace<=0||Nu>12)&&kp())}}Lu+=t;let s=1/120,r=!0;for(;Lu>=s;){Lu-=s;let a=r&&ie==="jeu"&&Rs<=0?fi.take():{...fi.cur||{x:0,y:0},p:{}};ie==="fin"&&(a.x=0,a.y=0,a.ollie=!1,mt.go=!1),r=!1,mt.step(s,a),mt.fade&&(mt.fade=0,Dt("#fade").style.transition="none",Dt("#fade").style.opacity=.9,wr(1,!0),requestAnimationFrame(()=>{Dt("#fade").style.transition="opacity .45s",Dt("#fade").style.opacity=0}))}$t.frame(ie==="jeu"?mt:null),Na.update(t,xc,mt,a=>{ie==="jeu"&&(a.k==="c"?(Ec++,$t.play("item"),Rc(`${Pc(pn.goals.find(o=>o.t==="c"))} : ${Ec}/5`)):(Ac++,$t.play("casse"),Rc(`${Pc(pn.goals.find(o=>o.t==="s"))} : ${Ac}/5`)),Qn.burst(a.p,14,[[1,.8,.3],[1,1,1],[.3,.8,.75]]),mt.combo.flux=Math.min(1,mt.combo.flux+.06),La())}),mt.state==="grind"&&Math.random()<i*50&&Qn.spark(mt.pos,mt.vel,mt.gr.type==="ledge"?1:3),mt.state==="sol"&&mt.brake&&mt.speed>2&&Math.random()<i*30&&Qn.dust(mt.pos,1),mt.state==="sol"&&mt.speed>10&&Math.random()<i*8&&Qn.dust(mt.pos,1,[.6,.56,.5],.4),ry(i)}else Na.update(i,xc,null);Da.update(mt,t,ie==="menu"||ie==="skateur");let n=mt.trick&&mt.trick.spec||mt.grab&&mt.grab.spec||mt.gd&&mt.gd.spec&&mt.state==="grind"||mt.manual&&mt.manual.spec?Qi(mt.pos.x+mt.up.x*.12,mt.pos.y+mt.up.y*.12,mt.pos.z+mt.up.z*.12):null;Qn.update(t,Ln.domElement.height*.9,n,n&&Qi().crossVectors(mt.fwd,mt.up),ay),wr(i),zn.follow(mt.pos,Math.sin(Cs)*(ie==="jeu"?1:0),Math.cos(Cs)*(ie==="jeu"?1:0)),ie==="jeu"&&ly(i),Ln.render(Ki,Oe)}var Pp="",Ip="",Lp=-1,bc=0;function ly(i){let t=mt.combo;bc=Math.abs(t.score-bc)<2?t.score:ve(bc,t.score,9,i);let e=Ai(bc);e!==Pp&&(Dt("#score").textContent=Pp=e);let n=Math.ceil(jn),s=`${n/60|0}:${String(n%60).padStart(2,"0")}`;s!==Ip&&(Dt("#time").textContent=Ip=s,Dt("#tm").classList.toggle("low",n<=10));let r=Math.round(t.flux*50);if(r!==Lp){Lp=r,Dt("#fluxb").style.width=r*2+"%";let l=t.flux>=1;Dt("#flux").classList.toggle("full",l),Dt("#pad [data-k=spec]").classList.toggle("off",!l)}t.active&&Bp();let a=mt.state==="grind",o=!!mt.manual;if(Dt("#bal").classList.toggle("show",a),Dt("#balv").classList.toggle("show",o),a||o){let l=ee(mt.bal,-1,1)*.72;if(a){let c=Dt("#bald");c.setAttribute("cx",100+Math.sin(l)*124),c.setAttribute("cy",147-Math.cos(l)*124)}else{let c=Dt("#balvd");c.setAttribute("cy",100-Math.sin(l)*124),c.setAttribute("cx",147-Math.cos(l)*124)}}}var Ci="titre",es=i=>{let t=Dt("#ui");t.innerHTML=i,t.querySelectorAll("[data-a]").forEach(e=>e.addEventListener("click",()=>{$t.init(),$t.play("ui"),py[e.dataset.a](e.dataset.v)}))},Ou=(i,t)=>`<div class="go">${i.goals.map((e,n)=>`<div class="${(Kt.goals[i.id]||{})[n]?"ok":""} ${t&&t[n]?"nw":""}">${Pc(e)}</div>`).join("")}</div>`;function Ic(){Ci="titre",ie="menu",mt&&(mt.go=!1),Dt("#hud").classList.add("hid"),es('<div class="scr ttl"><div class="logo"><span>Skate</span><span>Core</span></div><div class="menu"><button class="bt p" data-a="lv">Jouer</button><div class="row"><button class="bt" data-a="sk">Skateur</button></div><div class="row"><button class="bt" data-a="how">Commandes</button><button class="bt" data-a="set">R\xE9glages</button></div></div></div>');try{window.Android&&Android.playing(!1)}catch{}}function cy(){Ci="niveaux";let i=Lc();es(`<div class="scr pan"><div class="hd"><button class="bk" data-a="ti" aria-label="Retour">\u2039</button><h2>Niveaux</h2><div class="sp"></div><div class="st">${i} / ${On.length*8} objectifs</div></div><div class="lv">${On.map((t,e)=>{let n=i<t.need;return`<button class="${n?"lk":""}" data-a="${n?"no":"pre"}" data-v="${e}" style="--im:url(img/${t.id}.webp)"><div class="tx"><b>${t.name}</b><i>${t.sub}</i><span class="g">${n?`Il faut ${t.need} objectifs`:`${Object.keys(Kt.goals[t.id]||{}).length} / 8 objectifs`}</span></div></button>`}).join("")}</div></div>`)}function hy(i){Ci="objectifs";let t=On[i];es(`<div class="scr md"><div class="card"><h2>${t.name}</h2>${Ou(t)}<div class="row"><button class="bt p" data-a="go" data-v="${i}">Session 2 min</button><button class="bt" data-a="fr" data-v="${i}">Session libre</button><button class="bt" data-a="lv">Retour</button></div></div></div>`)}function uy(){Ci="pause",es(`<div class="scr md"><div class="card"><h2>Pause</h2>${Ou(pn)}<div class="row"><button class="bt p" data-a="res">Reprendre</button><button class="bt" data-a="re">Recommencer</button>${ts?'<button class="bt" data-a="end">Terminer</button>':""}<button class="bt" data-a="quit">Quitter</button></div></div></div>`)}function dy(i,t,e){Ci="bilan";let n=On.indexOf(pn),s=On[n+1],r=Lc(),a=On.find((o,l)=>l&&r>=o.need&&r-Object.keys(Tc).length<o.need);es(`<div class="scr md"><div class="card"><h2>${e?"Nouveau record":"Session termin\xE9e"}</h2><div class="res"><b>${Ai(i)}</b><span>Meilleur combo<b>${Ai(t)}</b></span></div>${a?`<div class="st" style="color:var(--ocre);font-weight:700;font-size:21px">Niveau d\xE9bloqu\xE9 : ${a.name}</div>`:""}${Ou(pn,Tc)}<div class="row"><button class="bt p" data-a="re">Rejouer</button>${s&&r>=s.need?`<button class="bt" data-a="pre" data-v="${n+1}">${s.name}</button>`:""}<button class="bt" data-a="lv">Niveaux</button><button class="bt" data-a="quit">Menu</button></div></div></div>`)}function Du(){Ci="skateur",ie="skateur";let i=Pa[Kt.sk],t=Lc(),e=[["Vitesse",(i.st.vit-.85)/.3],["Saut",(i.st.saut-.85)/.32],["Rotation",(i.st.spin-.85)/.36],["\xC9quilibre",(i.st.equi-.8)/.46]],n=Es[Kt.bo];es(`<div class="scr sk"><div class="hd"><button class="bk" data-a="ti" aria-label="Retour">\u2039</button><div class="row">${Pa.map((s,r)=>`<button class="bt ${r===Kt.sk?"sel":""}" style="min-width:0;min-height:46px;padding:0 20px" data-a="ch" data-v="${r}">${s.n.split(" ")[0]}</button>`).join("")}</div></div><div class="in"><h3>${i.n}</h3><p>${i.d}</p><div class="bars">${e.map(([s,r])=>`${s}<s><i style="width:${ee(r,.08,1)*100}%"></i></s>`).join("")}</div><div class="bo">${Es.map((s,r)=>`<button class="${r===Kt.bo?"sel":""} ${t<(s.need||0)?"lk":""}" data-a="bo" data-v="${r}" aria-label="${s.n}"></button>`).join("")}</div><p id="bn" style="margin:8px 0 0">${n.n}</p></div></div>`),document.querySelectorAll(".bo button").forEach((s,r)=>s.append(Au(r)))}var Mr=(i,t)=>`<div class="seg">${t.map(([e,n])=>`<button data-a="opt" data-v="${i}:${e}" class="${String(Kt[i])===String(e)?"sel":""}">${n}</button>`).join("")}</div>`;function Dp(){Ci="reglages",es(`<div class="scr pan"><div class="hd"><button class="bk" data-a="ti" aria-label="Retour">\u2039</button><h2>R\xE9glages</h2></div><div class="set"><div>Musique</div>${Mr("mus",[[0,"Coup\xE9e"],[.3,"Basse"],[.6,"Normale"],[1,"Forte"]])}<div>Bruitages</div>${Mr("sfx",[[0,"Coup\xE9s"],[.45,"Bas"],[.9,"Normaux"]])}<div>Qualit\xE9 d\u2019image<small>Automatique ajuste la nettet\xE9 pour rester fluide.</small></div>${Mr("q",[["auto","Auto"],["bas","Basse"],["moyen","Moyenne"],["haut","Haute"]])}<div>Aide<small>R\xE9ceptions et \xE9quilibre plus tol\xE9rants.</small></div>${Mr("aide",[[1,"Oui"],[0,"Non"]])}<div>Vibrations</div>${Mr("vib",[[1,"Oui"],[0,"Non"]])}<div>Conseils en jeu</div>${Mr("tuto",[[0,"Revoir"],[1,"Non"]])}</div></div>`)}function fy(){Ci="commandes",es(`<div class="scr pan"><div class="hd"><button class="bk" data-a="ti" aria-label="Retour">\u2039</button><h2>Commandes</h2></div><div class="how">${[["Joystick","Tourne au sol, fait pivoter en l\u2019air. Vers le bas : freiner."],["Ollie","Maintenir puis rel\xE2cher. Plus c\u2019est long, plus \xE7a monte. Sur une rampe, rel\xE2che pr\xE8s du bord."],["Flip","En l\u2019air. Neuf directions, neuf figures. Un second appui rapide double la figure."],["Grab","En l\u2019air, maintenir. Les points montent tant que tu tiens."],["Grind","En l\u2019air, pr\xE8s d\u2019un rail, d\u2019un muret ou du bord d\u2019une rampe. La direction choisit la figure. Contre un mur : wallride."],["Manual","Juste avant ou apr\xE8s la r\xE9ception. Relie deux figures. Vers le haut : nose manual."],["Revert","Apr\xE8s une rampe, touche Grind \xE0 l\u2019instant o\xF9 tu te reposes, puis Manual : le combo survit."],["Transfert","Au bord d\u2019une rampe, pouce vers le haut en rel\xE2chant Ollie pour passer de l\u2019autre c\xF4t\xE9."],["\xC9lan","La jauge se remplit avec les combos. Pleine, elle fait appara\xEEtre un bouton : ta figure signature, en l\u2019air, avant un grind ou un manual."],["Combo","Total des points \xD7 nombre de figures. Tout est perdu en cas de chute. La m\xEAme figure rapporte de moins en moins."]].map(([i,t])=>`<div><h4>${i}</h4>${t}</div>`).join("")}</div></div>`)}var py={ti:Ic,lv(){ie!=="menu"&&Np(),cy()},sk:Du,set:Dp,how:fy,no(){$t.play("non")},pre:hy,go:i=>wc(On[i],!1),fr:i=>wc(On[i],!0),res:Fa,re(){pi=!1,$t.resume(),wc(pn,ts)},end(){pi=!1,$t.resume(),Dt("#ui").innerHTML="",mt.combo.bank(),kp()},quit(){pi=!1,$t.resume(),Np(),Ic()},ch(i){Kt.sk=+i,Sr(),Nc(),ie="skateur",Du()},bo(i){if(Lc()<(Es[i].need||0)){$t.play("non"),document.getElementById("bn").textContent=`${Es[i].n} : il faut ${Es[i].need} objectifs`;return}Kt.bo=+i,Sr(),Da.setBoard(+i),Du()},opt(i){let[t,e]=i.split(":");Kt[t]=t==="q"?e:+e,Sr(),$t.vol(Kt.mus,Kt.sfx),t==="q"&&(Dc=Op(),Ji=1,Ua()),mt&&(mt.assist=!!Kt.aide),Dp()}};function Np(){ie="menu",$t.stopMusic(),$t.frame(null),$t.music(1),Nc(),Gp(),Dt("#hud").classList.add("hid"),Na.reset()}function Gp(){let i=pn.menu||pn.spawn;mt.pos.set(i.x,i.y||0,i.z),mt.fwd.set(Math.sin(i.ry),0,Math.cos(i.ry)),mt.go=!1,wr(1,!0)}addEventListener("pointerdown",()=>{$t.c||($t.init(),$t.vol(Kt.mus,Kt.sfx),ie==="menu"&&$t.music(1))},{once:!0});(async()=>{Dc=Op(),Ua();let i=On[0];await zp(i),ie="menu",Gp(),Ic(),wr(1,!0),requestAnimationFrame(Vp)})();window.G={get S(){return mt},get mode(){return ie},start:(i,t)=>wc(On[i],t),tick:Hp,inp:fi,SV:Kt,R:Ln,cam:Oe,world:zn,A:$t,LEVELS:On,get time(){return jn},set time(i){jn=i},setMode:i=>ie=i};})();

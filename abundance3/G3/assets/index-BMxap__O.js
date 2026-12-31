(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var _e=new Set,ye=[],z=!1,V=0,i=0;function a(e,t,n=2){let r=t&&t.length,a=r?t[0]*n:e.length;_e.size&&_e.clear(),V=i=0;let l=o(e,0,a,n,!0),u=[];if(!l||l.next===l.prev)return u;let d=0,f=0,y=0;if(r&&(l=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let s=o(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);s===s.next&&_e.add(s),i.push(M(s))}i.sort(m),function(e,t){let n=Math.ceil((e+2*t)/g)+t+2;_.length<n*4&&(_=new Float64Array(n*4)),v=0}(e.length/r,t.length),x(n,n),p=!0;for(let e=0;e<i.length;e++)n=h(i[e],n);return p=!1,s(n)}(e,t,l,n)),e.length>80*n){d=e[0],f=e[1];let t=d,r=f;for(let i=n;i<a;i+=n){let n=e[i],a=e[i+1];n<d&&(d=n),a<f&&(f=a),n>t&&(t=n),a>r&&(r=a)}y=Math.max(t-d,r-f),y=y===0?0:32767/y}for(c(l,u,d,f,y);ye.length;)c(ye.pop(),u,d,f,y);return u}function o(e,t,n,r,i){let a=null,o=function(e,t,n,r){let i=e[t+1],a=0;for(let o=t,s=n-r;o<n;o+=r)a+=(e[s]-e[o])*(e[o+1]-i+(e[s+1]-i)),s=o;return a}(e,t,n,r);if(V+=i?Math.abs(o):-Math.abs(o),i===o>0)for(let i=t;i<n;i+=r)a=re(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=re(i/r|0,e[i],e[i+1],a);return a&&I(a,a.next)&&(ie(a),a=a.next),a}function s(e,t=e){let n=t===e,r=e,i;do i=!1,r!==r.next&&(_e.size===0||!_e.has(r))&&(I(r,r.next)||F(r.prev,r,r.next)===0)?((n||r===t)&&(t=r.prev),z=!0,ie(r),r=r.prev,i=!0):(n||r!==t)&&(r=r.next,i=!n);while(i||r!==t);return t}function c(e,t,n,r,a){a&&function(e,t,n,r){let i=e,a=0;do i.z=j(i.x,i.y,t,n,r),T[a++]=i,i=i.next;while(i!==e);{let e=a;if(e<=32)for(let t=1;t<e;t++){let e=T[t],n=e.z,r=t-1;for(;r>=0&&T[r].z>n;)T[r+1]=T[r],r--;T[r+1]=e}else{D.length<e&&(D=new Uint32Array(e),O=new Uint32Array(e),E=Array(e));for(let t=0;t<e;t++)D[t]=T[t].z;A(e,T,D,E,O,0),A(e,E,O,T,D,8),A(e,T,D,E,O,16),A(e,E,O,T,D,24)}}let o=null;for(let e=0;e<a;e++){let t=T[e];t.prevZ=o,o&&(o.nextZ=t),o=t}o.nextZ=null,T.fill(null,0,a),E.fill(null,0,a)}(e,n,r,a);let o=e,c=!1,p=a?function(e){let t=e;do{if(F(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==e);return!0}(e):!1,m=0;for(;e.prev!==e.next;){let i=e.prev,h=e.next,g=F(i,e,h);if(g<0&&(p||(a?u(e,n,r,a):l(e))))t.push(i.i,e.i,h.i),m-=g,ie(e),o=e=h;else if(p=!1,(e=h)===o){if(z=!1,e=s(e),z){o=e;continue}if(!c){o=e=d(e,t),c=!0;continue}f(e);break}}i+=m}function l(e){let t=e.prev,n=e.next,r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&(r!==p.x||o!==p.y)&&N(r,o,i,s,a,c,p.x,p.y)&&F(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function u(e,t,n,r){let i=e.prev,a=e.next,o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=j(f,p,t,n,r),_=j(m,h,t,n,r),v=e.prevZ;for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==a&&(o!==v.x||l!==v.y)&&N(o,l,s,u,c,d,v.x,v.y)&&F(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let y=e.nextZ;for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==a&&(o!==y.x||l!==y.y)&&N(o,l,s,u,c,d,y.x,y.y)&&F(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function d(e,t){let n=e,r=!1;do{let a=n.prev,o=n.next.next;ee(a,n,n.next,o,!1)&&L(a,o)&&L(o,a)&&(t.push(a.i,n.i,o.i),i+=Math.abs(F(a,n,o)),ie(n),ie(n.next),n=e=o,r=!0),n=n.next}while(n!==e);return r?s(n):n}function f(e){let t=e;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&P(t,e)){let n=ne(t,e);t=s(t,t.next),n=s(n,n.next),ye.push(n,t);return}e=e.next}t=t.next}while(t!==e)}var p=!1;function m(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function h(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(I(e,n))return n;for(let t=0,s=0;t<v;t++,s+=4){if(i<_[s+1]||i>_[s+3]||_[s]>r||_[s+2]<=a)continue;let c=S(t);n=C(t);do{if(I(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==c)}if(!o)return null;let s=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),d=1/0;for(let t=0,f=0;t<v;t++,f+=4){if(_[f+2]<s||_[f]>r||_[f+3]<l||_[f+1]>u)continue;let p=S(t);n=C(t);do{if(r>=n.x&&n.x>=s&&r!==n.x&&N(i<c?r:a,i,s,c,i<c?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);(L(n,e)||n.y===i&&n.next.y===i&&n.next.x>r)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&w(o,n)))&&(o=n,d=t)}n=n.next}while(n!==p)}return o}(e,t);if(!n)return t;let r=ne(n,e);x(n,r.next.next),s(r.prev,r);let i=n.prev;return F(i,n,e)===0&&(i.x-n.x)*(e.x-n.x)+(i.y-n.y)*(e.y-n.y)<0?n:s(n,n.next)}var g=16,_=new Float64Array,v=0,y=[],b=[];function x(e,t){let n=e;do{let e=v++;y[e]=n;let r=n.x,i=n.y,a=n.x,o=n.y,s=0;do{let t=n.next;n.z=e,t.x<r&&(r=t.x),t.x>a&&(a=t.x),t.y<i&&(i=t.y),t.y>o&&(o=t.y),n=t}while(++s<g&&n!==t);b[e]=n;let c=e*4;_[c]=r,_[c+1]=i,_[c+2]=a,_[c+3]=o}while(n!==t)}function S(e){let t=b[e];for(;t.prev.next!==t;)t=t.next;return b[e]=t,t}function C(e){let t=y[e];for(;t.prev.next!==t;)t=t.next;return y[e]=t,t}function w(e,t){return F(e.prev,e,t.prev)<0&&F(t.next,e,e.next)<0}var T=[],E=[],D=new Uint32Array,O=new Uint32Array,k=new Uint32Array(256);function A(e,t,n,r,i,a){k.fill(0);for(let t=0;t<e;t++)k[n[t]>>>a&255]++;let o=0;for(let e=0;e<256;e++){let t=k[e];k[e]=o,o+=t}for(let o=0;o<e;o++){let e=n[o],s=k[e>>>a&255]++;r[s]=t[o],i[s]=e}}function j(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function M(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function N(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function P(e,t){let n=I(e,t)&&F(e.prev,e,e.next)>0&&F(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||L(e,t)&&L(t,e)&&(F(e.prev,e,t.prev)!==0||F(e,t.prev,t)!==0))&&!function(e,t){let n=Math.min(e.x,t.x),r=Math.max(e.x,t.x),i=Math.min(e.y,t.y),a=Math.max(e.y,t.y),o=e;do{let s=o.next;if(o.x>r&&s.x>r||o.x<n&&s.x<n||o.y>a&&s.y>a||o.y<i&&s.y<i)o=s;else{if(o.i!==e.i&&s.i!==e.i&&o.i!==t.i&&s.i!==t.i&&ee(o,s,e,t))return!0;o=s}}while(o!==e);return!1}(e,t)&&(n||function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do{let e=n.next;n.y>a!=e.y>a&&i<(e.x-n.x)*(a-n.y)/(e.y-n.y)+n.x&&(r=!r),n=e}while(n!==e);return r}(e,t))}function F(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function I(e,t){return e.x===t.x&&e.y===t.y}function ee(e,t,n,r,i=!0){let a=F(e,t,n),o=F(e,t,r),s=F(n,r,e),c=F(n,r,t);return(a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0)?!0:i?!!(a===0&&te(e,n,t)||o===0&&te(e,r,t)||s===0&&te(n,e,r)||c===0&&te(n,t,r)):!1}function te(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function L(e,t){return F(e.prev,e,e.next)<0?F(e,t,e.next)>=0&&F(e,e.prev,t)>=0:F(e,t,e.prev)<0||F(e,e.next,t)<0}function ne(e,t){let n=ae(e.i,e.x,e.y),r=ae(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function re(e,t,n,r){let i=ae(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ie(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),p&&function(e,t){let n=e.z*4;t.x<_[n]&&(_[n]=t.x),t.y<_[n+1]&&(_[n+1]=t.y),t.x>_[n+2]&&(_[n+2]=t.x),t.y>_[n+3]&&(_[n+3]=t.y)}(e.prev,e.next)}function ae(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}var oe=(e,t)=>{let n=new Float64Array(e.length),r=0,i=0;for(let a=0;a<e.length;a+=2)n[a]=(r+=e[a])*t,n[a+1]=(i+=e[a+1])*t;return n};function se(e,t){let n=[];for(let r of e){let e=t[r<0?~r:r],i=e.length;if(r>=0)for(let t=0;t<i-2;t++)n.push(e[t]);else for(let t=i-2;t>0;t-=2)n.push(e[t],e[t+1])}return n}var ce=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r},le=60,ue=class{file;tileCount;regionCount;arcs;rings;neighbours;regionTiles;bounds;boxes;cells=new Map;constructor(e){if(e.format!==1)throw Error(`map format ${String(e.format)} is not supported`);this.file=e,this.tileCount=e.shapes.length,this.regionCount=e.regions.length,this.arcs=e.arcs.map(t=>oe(t,e.unit)),this.rings=e.shapes.map(e=>e.map(e=>e.map(e=>se(e,this.arcs)))),this.regionTiles=e.regions.map(()=>[]),e.tiles.region.forEach((e,t)=>this.regionTiles[e].push(t)),this.neighbours=e.shapes.map(()=>[]);for(let[t,n,r,i]of e.edges)this.neighbours[t].push({tile:n,km:r,river:i===1,water:!1}),this.neighbours[n].push({tile:t,km:r,river:i===1,water:!1});for(let[t,n,r]of e.crossings)this.neighbours[t].push({tile:n,km:r,river:!1,water:!0}),this.neighbours[n].push({tile:t,km:r,river:!1,water:!0});this.boxes=new Float64Array(this.tileCount*4);let t=[1/0,1/0,-1/0,-1/0];this.rings.forEach((e,n)=>{let r=[1/0,1/0,-1/0,-1/0];for(let t of e)for(let e=0;e<t[0].length;e+=2)r[0]=Math.min(r[0],t[0][e]),r[1]=Math.min(r[1],t[0][e+1]),r[2]=Math.max(r[2],t[0][e]),r[3]=Math.max(r[3],t[0][e+1]);this.boxes.set(r,n*4);for(let e=0;e<2;e++)t[e]=Math.min(t[e],r[e]),t[e+2]=Math.max(t[e+2],r[e+2]);for(let e=Math.floor(r[0]/le);e<=Math.floor(r[2]/le);e++)for(let t=Math.floor(r[1]/le);t<=Math.floor(r[3]/le);t++){let r=e*1e4+t,i=this.cells.get(r);i?i.push(n):this.cells.set(r,[n])}}),this.bounds={x0:t[0],y0:t[1],x1:t[2],y1:t[3]}}tileAt(e,t){let n=this.boxes;for(let r of this.cells.get(Math.floor(e/le)*1e4+Math.floor(t/le))??[])if(!(e<n[r*4]||t<n[r*4+1]||e>n[r*4+2]||t>n[r*4+3])){for(let n of this.rings[r])if(ce(e,t,n[0])&&!n.slice(1).some(n=>ce(e,t,n)))return r}return-1}regionAt(e,t){let n=this.tileAt(e,t);return n<0?-1:this.file.tiles.region[n]}neutralRings;onLand(e,t){if(this.tileAt(e,t)>=0)return!0;if(!this.neutralRings){let e=this.file.neutral,t=e.arcs.map(e=>oe(e,this.file.unit));this.neutralRings=e.shapes.flatMap(e=>e.map(e=>e.map(e=>se(e,t))))}return this.neutralRings.some(n=>ce(e,t,n[0])&&!n.slice(1).some(n=>ce(e,t,n)))}boxOf(e){let t={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0},n=this.boxes;for(let r of e)t.x0=Math.min(t.x0,n[r*4]),t.y0=Math.min(t.y0,n[r*4+1]),t.x1=Math.max(t.x1,n[r*4+2]),t.y1=Math.max(t.y1,n[r*4+3]);return t}mesh(){return de(this.rings)}borders(){let e=this.arcs.map(()=>[]);this.file.shapes.forEach((t,n)=>{for(let r of t)for(let t of r)for(let r of t)e[r<0?~r:r].push(n)});let t={tile:[],region:[],state:[],country:[],coast:[]},{region:n}=this.file.tiles,r=this.file.regions;return this.arcs.forEach((i,a)=>{let[o,s]=e[a];o!==void 0&&(s===void 0?t.coast.push(i):n[o]===n[s]?t.tile.push(i):r[n[o]].country===r[n[s]].country?r[n[o]].state===r[n[s]].state?t.region.push(i):t.state.push(i):t.country.push(i))}),t}extra(e){let t=this.file[e],n=t.arcs.map(e=>oe(e,this.file.unit));return{mesh:de(t.shapes.map(e=>e.map(e=>e.map(e=>se(e,n))))),lines:n}}rivers(){return this.file.rivers.map(e=>({...e,line:oe(e.line,this.file.unit)}))}links(e){let t=this.file[e],n=new Map,r=t.hub.length,i=[[],[],[]];for(let[e,i,a]of t.cross)n.set(e*r+i,Math.max(n.get(e*r+i)??0,a));for(let[e,a]of n){let n=t.hub[Math.floor(e/r)],o=t.hub[e%r];n&&o&&i[a].push(new Float64Array([n[0],n[1],o[0],o[1]]))}return i}};function de(e){let t=[],n=[],r=[];return e.forEach((e,i)=>{for(let o of e){let e=t.length/2,s=o.flat(),c=[],l=o[0].length/2;for(let e of o.slice(1))c.push(l),l+=e.length/2;for(let e of s)t.push(e);for(let e=0;e<l;e++)n.push(i);for(let t of a(s,c))r.push(e+t)}}),{position:Float32Array.from(t),owner:Float32Array.from(n),index:Uint32Array.from(r)}}function fe(e,t,n){let r=Math.PI/180,i=n*r,a=(t-e.lon0)*r,o=e.lat0*r,s=e.radiusKm*Math.sqrt(2/(1+Math.sin(o)*Math.sin(i)+Math.cos(o)*Math.cos(i)*Math.cos(a)));return[s*Math.cos(i)*Math.sin(a),s*(Math.cos(o)*Math.sin(i)-Math.sin(o)*Math.cos(i)*Math.cos(a))]}function pe(e,t,n){let r=e[t],i=function(e){let t=me.get(e);if(t)return t;let n=e.cross.length,r=e.hub.length,i=e=>2*n+e,a=2*n+r,o=Array.from({length:a},()=>[]),s=new Int32Array(a);e.cross.forEach(([e,t,,n],r)=>{o[2*r].push([2*r+1,n]),o[2*r+1].push([2*r,n]),s[2*r]=e,s[2*r+1]=t});for(let t=0;t<r;t++){s[i(t)]=t;for(let[n,r,a]of e.inner[t]){let e=n<0?i(t):n,s=r<0?i(t):r;o[e].push([s,a]),o[s].push([e,a])}}let c={adj:o,tileOf:s,hub:i,n:a};return me.set(e,c),c}(r),a=new Float64Array(r.hub.length).fill(1/0);if(!r.hub[n])return a;let{dist:o}=function(e,t,n){let{adj:r,hub:i,n:a}=e,o=new Float64Array(a).fill(1/0),s=new Int32Array(a).fill(-1),c=new Uint8Array(a),l=[],u=(e,t)=>{l.push([e,t]);for(let e=l.length-1;e>0;){let t=e-1>>1;if(l[t][0]<=l[e][0])break;[l[t],l[e]]=[l[e],l[t]],e=t}},d=()=>{let e=l[0],t=l.pop();if(l.length){l[0]=t;for(let e=0;;){let t=2*e+1,n=t+1,r=e;if(t<l.length&&l[t][0]<l[r][0]&&(r=t),n<l.length&&l[n][0]<l[r][0]&&(r=n),r===e)break;[l[r],l[e]]=[l[e],l[r]],e=r}}return e};for(o[i(t)]=0,u(0,i(t));l.length;){let[e,t]=d();if(!c[t]){c[t]=1;for(let[n,i]of r[t])e+i<o[n]&&(o[n]=e+i,s[n]=t,u(e+i,n))}}return{dist:o,prev:s}}(i,n,-1);for(let e=0;e<a.length;e++)r.hub[e]&&(a[e]=o[i.hub(e)]);return a}var me=new WeakMap,he=new URL(`na-DhAsv_DI.json`,import.meta.url).href,ge=new URL(`na.people-DahmQDiW.json`,import.meta.url).href,R=65535;function e(e){let t={};for(let n=0;n<18;n++)t[e+n]=`f64`;return t}var ve=Array.from({length:18},(e,t)=>`age${t}`),t=Array.from({length:18},(e,t)=>`die${t}`),n={region:{country:`u8`,treasury:`f64`,labour:`f64`,skilled:`f64`,professional:`f64`,owner:`f64`,dependent:`f64`,...e(`age`),birth:`f64`,...e(`die`),supplyFood:`f64`,supplyHousing:`f64`,supplyPower:`f64`,supplyHealth:`f64`,supplyGoods:`f64`,unmetFood:`f64`,unmetHousing:`f64`,unmetPower:`f64`,unmetHealth:`f64`,unmetGoods:`f64`,hardLabour:`f64`,hardSkilled:`f64`,hardProfessional:`f64`,hardOwner:`f64`,hardDependent:`f64`,jobsLabour:`f64`,jobsSkilled:`f64`,jobsProfessional:`f64`,jobsOwner:`f64`,wageLabour:`f64`,wageSkilled:`f64`,wageProfessional:`f64`,wageOwner:`f64`,baseLabour:`f64`,baseSkilled:`f64`,baseProfessional:`f64`,baseOwner:`f64`,seeking:`f64`,force:`f64`,seekBase:`f64`,qualified:`f64`,schooling:`f64`,schooled:`f64`,qualifyRate:`f64`,x:`f64`,y:`f64`,safety:`f64`,unmetBase:`f64`,arrived:`f64`,left:`f64`,govCity:`u16`,paidIncome:`f64`,paidProfit:`f64`,paidProperty:`f64`,paidSales:`f64`,paidBorder:`f64`,storm:`f64`,imports:`f64`,landed:`f64`,stranded:`f64`,importKm:`f64`,grid:`u8`,powerLoad:`f64`,powerExtra:`f64`,powerGen:`f64`,powerIn:`f64`,blackout:`f64`,dryness:`f64`,waterUse:`f64`,waterSupply:`f64`,waterStore:`f64`,waterCap:`f64`,rain:`f64`,waterStress:`f64`,waterShort:`f64`,schools:`f64`,universities:`f64`,hospitals:`f64`,schoolsCap:`f64`,police:`f64`,courts:`f64`,crime:`f64`,crimeBase:`f64`,safetyCap:`f64`,spendBase:`f64`,workBase:`f64`,importKm0:`f64`,powerBuilt:`f64`,powerDraw:`f64`,powerStore:`f64`,darkHours:`f64`,gaveShort:`f64`,boughtFood:`f64`,boughtHealth:`f64`,boughtGoods:`f64`,homesFree:`f64`,crewed:`f64`,teamed:`f64`,officers:`f64`,teachers:`f64`,officersBase:`f64`,teachersBase:`f64`,title:`f64`},mood:{region:`u16`,cls:`u8`,anger:`f64`,loyalty:`f64`,aNeeds:`f64`,aJobs:`f64`,aPay:`f64`,aSafety:`f64`,aSchools:`f64`,aTime:`f64`,lNeeds:`f64`,lJobs:`f64`,lPay:`f64`,lSafety:`f64`,lSchools:`f64`,lTime:`f64`},gov:{layer:`u8`,country:`u8`,parent:`u16`,region:`u16`,seats:`u16`,cash:`f64`,debt:`f64`,income:`f64`,spend:`f64`,rateIncome:`f64`,rateProfit:`f64`,rateProperty:`f64`,rateSales:`f64`,rateBorder:`f64`,gotIncome:`f64`,gotProfit:`f64`,gotProperty:`f64`,gotSales:`f64`,gotBorder:`f64`,lawTaxIncome:`u16`,lawTaxProfit:`u16`,lawTaxProperty:`u16`,lawTaxSales:`u16`,lawTaxBorder:`u16`,lawLabour:`u16`,lawArms:`u16`,lawMonopoly:`u16`,lawContracting:`u16`,minWage:`f64`,unions:`f64`,armsOwn:`f64`,armsSell:`f64`,monopolyCap:`f64`,contractPrivate:`f64`,target:`f64`,debtCap:`f64`,debtRate:`f64`,gotTransfer:`f64`,interest:`f64`,unpaid:`f64`,borrowed:`f64`,repaid:`f64`,pay:`f64`,staff:`f64`,funded:`f64`,corruption:`f64`,corruptBase:`f64`,capacity:`f64`,legit:`f64`,legitServices:`f64`,legitFairness:`f64`,legitOrder:`f64`,legitVote:`f64`,scoreServices:`f64`,scoreFairness:`f64`,scoreOrder:`f64`,mandate:`f64`,servedUnmet:`f64`,hardGap:`f64`,unsafe:`f64`,unrest:`f64`,peopleBase:`f64`,load:`f64`,storm:`f64`,office:`f64`,collect:`f64`,evaded:`f64`,calendar:`u8`,voteExec:`f64`,voteLeg:`f64`,voteLast:`i32`,voteNext:`i32`,leaderFirst:`u16`,leaderLast:`u16`,leaderLast2:`u16`,leaderWoman:`u8`,leaderBorn:`u16`,leaderParty:`u8`,leaderTraits:`u16`,leaderTerms:`u8`,leaderSince:`i32`,courtCases:`f64`,allCases:`f64`,courtFees:`f64`,scandal:`f64`,fined:`f64`,exempted:`f64`,lostIn:`f64`,swayExec:`f64`,swayLeg:`f64`},budget:{gov:`u16`,line:`u8`,share:`f64`,rank:`u8`,want:`f64`,spent:`f64`,condition:`f64`,upkeep:`f64`,funded:`f64`,wear:`f64`,repair:`f64`,optOut:`f64`,gift:`f64`,tied:`f64`,exempted:`f64`},brigade:{gov:`u16`,region:`u16`,readiness:`f64`,target:`f64`},gateway:{region:`u16`,tile:`u16`,kind:`u8`,weight:`f64`,cap:`f64`,open:`u8`,load:`f64`},reach:{region:`u16`,gateway:`u16`,km:`f64`},link:{a:`u16`,b:`u16`,cap:`f64`,flow:`f64`},market:{region:`u16`,good:`u16`,base:`f64`,price:`f64`,size:`f64`,shock:`f64`,made:`f64`,used:`f64`,supply:`f64`,demand:`f64`,sold:`f64`,importPrice:`f64`,exportPrice:`f64`,imported:`f64`,exported:`f64`,offer:`f64`,home:`f64`},lane:{a:`u16`,b:`u16`,km:`f64`,open:`u8`,value:`f64`},flow:{lane:`u16`,good:`u16`,qty:`f64`},edge:{a:`u16`,b:`u16`,mode:`u8`,km:`f64`,cap:`f64`,open:`u8`,trade:`f64`,ship:`f64`,shipLast:`f64`,owner:`u16`,worn:`f64`,book:`f64`},cargo:{company:`u16`,good:`u16`,qty:`f64`,toKind:`u8`,to:`u16`,toRegion:`u16`,mode:`u8`,km:`f64`,arrive:`i32`},good:{base:`f64`,spoil:`f64`,world:`f64`,need:`u8`,build:`f64`,lab:`u8`},depot:{company:`u16`,region:`u16`,cap:`f64`,book:`f64`},home:{company:`u16`,region:`u16`,beds:`f64`,used:`f64`,book:`f64`},crew:{company:`u16`,region:`u16`,size:`f64`,wage:`f64`,hired:`f64`,kind:`u8`,left:`f64`,unrest:`f64`,stage:`u8`,union:`u8`,safety:`f64`,hurt:`f64`,accident:`u8`,sick:`f64`},camp:{company:`u16`,region:`u16`,kind:`u8`,people:`f64`,book:`f64`,paid:`f64`},grant:{company:`u16`,gov:`u16`,line:`u8`,amount:`f64`,strings:`u8`,ends:`i32`,paid:`f64`},lobby:{company:`u16`,gov:`u16`,law:`u16`,spent:`f64`,due:`i32`,status:`u8`,chance:`f64`,pull:`f64`},exempt:{company:`u16`,region:`u16`,gov:`u16`,share:`f64`,years:`u8`,spent:`f64`,due:`i32`,until:`i32`,status:`u8`,chance:`f64`,pull:`f64`,lost:`f64`,total:`f64`},donor:{company:`u16`,gov:`u16`,race:`u8`,side:`u8`,spent:`f64`,vote:`i32`,status:`u8`,swayExec:`f64`,swayLeg:`f64`},official:{gov:`u16`,area:`u8`,interest:`u8`,pull:`f64`,company:`u16`,wage:`f64`,paid:`f64`,since:`i32`},evidence:{company:`u16`,gov:`u16`,kind:`u8`,year:`u16`,made:`i32`,left:`f64`,strength:`f64`,fresh:`f64`,on:`i32`},investigation:{gov:`u16`,company:`u16`,status:`u8`,why:`u8`,opened:`i32`,closed:`i32`,months:`u16`,share:`f64`,known:`f64`,suspicion:`f64`},trial:{gov:`u16`,company:`u16`,charged:`i32`,due:`i32`,status:`u8`,share:`f64`,known:`f64`,courts:`f64`,proof:`f64`,unit:`f64`,cash:`f64`,fine:`f64`,paid:`f64`,seized:`f64`,taken:`u16`,ban:`i32`,jail:`i32`},review:{gov:`u16`,company:`u16`,region:`u16`,good:`u16`,share:`f64`,opened:`i32`,closed:`i32`,progress:`f64`,status:`u8`,spun:`u16`},nation:{gov:`u16`,company:`u16`,to:`u16`,day:`i32`,value:`f64`,paid:`u8`,taken:`u16`,weight:`f64`,legit:`f64`,capacity:`f64`,title:`f64`},street:{region:`u16`,company:`u16`,heat:`f64`,target:`f64`,blame:`f64`,anger:`f64`,turn:`f64`,stage:`u8`,since:`i32`,damage:`f64`,stance:`f64`,good:`f64`,tips:`f64`},harm:{row:`u16`,company:`u16`,cause:`u8`,month:`f64`,total:`f64`},haul:{company:`u16`,gov:`u16`,ship:`f64`},invoice:{company:`u16`,region:`u16`,billed:`f64`,unpaid:`f64`,lastBilled:`f64`,lastUnpaid:`f64`,owed:`f64`,claimed:`f64`},hire:{company:`u16`,region:`u16`,kind:`u8`,size:`f64`,wage:`f64`,hired:`f64`},stock:{kind:`u8`,at:`u16`,good:`u16`,qty:`f64`,spoiled:`f64`},division:{company:`u16`,salary:`f64`,loss:`f64`,reopen:`f64`,expand:`f64`,reserve:`f64`,wage:`f64`,cursor:`u16`,reviewed:`f64`,acted:`f64`,reviewedAll:`f64`,actedAll:`f64`},bond:{company:`u16`,face:`f64`,coupon:`f64`,due:`i32`},research:{company:`u16`,tech:`u16`,points:`f64`,held:`u8`},patent:{tech:`u16`,company:`u16`,ends:`i32`,ask:`f64`},licence:{tech:`u16`,company:`u16`},founder:{growth:`f64`,green:`f64`,people:`f64`,profit:`f64`,hype:`f64`},trait:{deed:`u8`,times:`u8`,excludes:`u32`},pfx:{owner:`u8`,of:`u16`,kind:`u8`,target:`u16`,value:`f64`,ends:`i32`,days:`u16`},deed:{company:`u16`,deed:`u8`,n:`u16`},decision:{company:`u16`,kind:`u8`,day:`i32`,ref:`i32`,value:`f64`,chosen:`u8`},due:{company:`u16`,kind:`u8`,day:`i32`,sales:`f64`,value:`f64`},tender:{budget:`u16`,opened:`i32`,closes:`i32`,term:`u16`,reserve:`f64`,floor:`f64`,wPrice:`f64`,status:`u8`,winner:`u16`,price:`f64`,service:`f64`,fee:`f64`},bid:{tender:`u16`,company:`u16`,price:`f64`,service:`f64`,day:`i32`,seq:`u32`},skip:{tender:`u16`,region:`u16`},contract:{budget:`u16`,company:`u16`,tender:`u16`,price:`f64`,service:`f64`,start:`i32`,end:`i32`,effort:`f64`,paid:`f64`,cost:`f64`,score:`f64`,misses:`u8`,penalty:`f64`,status:`u8`,fee:`f64`,fees:`f64`,cut:`f64`,abuse:`f64`},island:{company:`u16`,region:`u16`,mw:`f64`,book:`f64`,blackout:`f64`,darkHours:`f64`},case:{plaintiff:`u16`,defendant:`u16`,region:`u16`,value:`f64`,merit:`f64`,filed:`i32`,due:`i32`,forum:`u8`,judge:`u16`,fee:`f64`,status:`u8`,paid:`f64`},tile:{region:`u16`,terrain:`u8`,controller:`u16`,road:`f32`},company:{cash:`f64`,founded:`i32`,taxPaid:`f64`,debt:`f64`,paidIn:`f64`,retained:`f64`,rating:`u8`,sales:`f64`,goods:`f64`,pay:`f64`,freight:`f64`,works:`f64`,tax:`f64`,interest:`f64`,wear:`f64`,spoiled:`f64`,lost:`f64`,other:`f64`,lastSales:`f64`,lastGoods:`f64`,lastPay:`f64`,lastFreight:`f64`,lastWorks:`f64`,lastTax:`f64`,lastInterest:`f64`,lastWear:`f64`,lastSpoiled:`f64`,lastLost:`f64`,lastOther:`f64`,stake:`f64`,barred:`i32`,defaults:`u8`,goodwill:`f64`,studying:`u16`,lab:`f64`,founder:`u8`,traits:`u32`,quarter:`f64`,lastQuarter:`f64`,compute:`u16`,hype:`f64`,record:`f64`,recent:`f64`,streak:`u8`,keynote:`i32`,unveiled:`u16`,arbFee:`f64`,arbiter:`u16`,jail:`i32`,arrest:`u16`,bail:`f64`,exiled:`u8`,state:`u16`},building:{type:`u16`,tile:`u16`,company:`u16`,method:`u8`,level:`u8`,condition:`f32`,made:`f64`,earned:`f64`,grade:`f64`,ran:`f64`,shut:`u8`,work:`u8`,workTo:`u8`,workStart:`i32`,workEnd:`i32`,workCost:`f64`,workDone:`f64`,pace:`f64`,crew:`f64`,crewLeft:`f64`,book:`f64`,division:`u16`,losing:`u8`},btype:{jobs:`f64`,capital:`f64`,site:`u8`,profile:`u8`,gen:`f64`,draw:`f64`,store:`f64`,autoJobs:`f64`,autoCapital:`f64`,robotJobs:`f64`,robotCapital:`f64`,nuisance:`f64`,compute:`u8`},hour:{load:`f64`},recipe:{type:`u16`,good:`u16`,qty:`f64`},deposit:{tile:`u16`,type:`u16`,grade:`f64`},tech:{era:`u8`,cost:`f64`},techneed:{tech:`u16`,need:`u16`},techfx:{tech:`u16`,kind:`u8`,target:`u16`,value:`f64`},unit:{type:`u16`,tile:`u16`,company:`u16`,strength:`f32`,supply:`f32`}},be=[`labour`,`skilled`,`professional`,`owner`,`dependent`];[...t],Object.keys(n);var B=[`food`,`housing`,`power`,`health`,`goods`],r=[`unmetFood`,`unmetHousing`,`unmetPower`,`unmetHealth`,`unmetGoods`],xe=[`hardLabour`,`hardSkilled`,`hardProfessional`,`hardOwner`,`hardDependent`],Se=[`wageLabour`,`wageSkilled`,`wageProfessional`,`wageOwner`],Ce=[{id:`needs`,anger:`aNeeds`,loyalty:`lNeeds`,text:`Needs not met`},{id:`jobs`,anger:`aJobs`,loyalty:`lJobs`,text:`More people out of work`},{id:`pay`,anger:`aPay`,loyalty:`lPay`,text:`Pay below what it was`},{id:`safety`,anger:`aSafety`,loyalty:`lSafety`,text:`Less safe than it was`},{id:`schools`,anger:`aSchools`,loyalty:`lSchools`,text:`Schools cut back`},{id:`time`,anger:`aTime`,loyalty:`lTime`,text:`Time passing: anger fades, trust returns`}],we=[`federal`,`state`,`city`],Te=[[[`currency`,`army`,`nuclear`,`foreign_policy`,`border`,`tax_border`,`tax_income`,`tax_profit`,`labour_law`,`arms_law`,`competition_law`,`federal_police`,`federal_courts`,`rail`],[`tax_sales`,`company_charters`,`mineral_rights`,`criminal_law`,`state_police`,`state_courts`,`prisons`,`emergencies`,`elections`,`universities`,`hospitals`,`power_grid`,`highways`],[`tax_property`,`city_police`,`schools`,`ports_airports`,`streets`,`water`,`zoning`]],[[`currency`,`army`,`nuclear`,`foreign_policy`,`border`,`tax_border`,`tax_income`,`tax_profit`,`tax_sales`,`labour_law`,`arms_law`,`competition_law`,`company_charters`,`mineral_rights`,`federal_police`,`federal_courts`,`elections`,`universities`,`hospitals`,`power_grid`,`highways`,`rail`,`ports_airports`],[`criminal_law`,`state_police`,`state_courts`,`prisons`,`emergencies`,`schools`],[`tax_property`,`city_police`,`streets`,`water`,`zoning`]]];function Ee(e,t,n=Te){let r=(n[e]??[]).flatMap((e,n)=>e.filter(e=>e===t).map(()=>n));if(r.length!==1)throw Error(`power ${t} is held by ${r.length} layers in country ${e}`);return r[0]}function et(e,t,n){let r=e.region.col.govCity[t];for(let t=2;t>n&&r!==65535;t--)r=e.gov.col.parent[r];return r}var tt={WAGE_SHARE:.5,ATTRACT:.8,QUIT:.03,HIRE:.06,GRAFT:.5,DRIFT:1/36},nt={EFFORT_MAX:2,CAP:1,PENALTY:5,LOSE:3,GRACE:90,CUT_MAX:.5,ABUSE_TAKE:.1,ABUSE_FAIR:.2},rt={RUNNING:0,DONE:1,LOST:2},it={FUNGIBLE:.5,MAX:2,FAIR:2,MONTHS:240},at=[{id:`transfers`,powers:null,weight:0,text:`Money passed to the governments below`},{id:`tax_office`,powers:[`tax_income`,`tax_profit`,`tax_property`,`tax_sales`,`tax_border`],weight:2,text:`Tax office`},{id:`army`,powers:[`army`],weight:10,text:`Army bases`},{id:`police`,powers:[`federal_police`,`state_police`,`city_police`],weight:10,text:`Police`},{id:`courts`,powers:[`federal_courts`,`state_courts`,`prisons`],weight:6,text:`Courts and prisons`},{id:`hospitals`,powers:[`hospitals`],weight:20,text:`Hospitals`},{id:`schools`,powers:[`schools`],weight:25,text:`Schools`},{id:`water`,powers:[`water`],weight:5,text:`Water`},{id:`grid`,powers:[`power_grid`],weight:3,text:`Power grid`},{id:`roads`,powers:[`highways`,`streets`,`rail`],weight:10,text:`Roads and rail`},{id:`universities`,powers:[`universities`],weight:6,text:`Universities`},{id:`ports`,powers:[`ports_airports`],weight:3,text:`Ports and airports`},{id:`brigades`,powers:[`army`],weight:20,text:`Brigades`}],ot={SITES:0,TRADE:1,FREIGHT:2,STORES:3},st=4,ct=new WeakMap;function lt(e,t,n,r,i){let a=ct.get(e);if(!a||r===0)return;let o=a.types+st,s=a.at.get(t);s||(s=new Float64Array(2*o),a.at.set(t,s)),s[(i?0:o)+n]+=r}var ut=(e,t)=>e.btype.end+t,dt={MAX:{road:.07,port:.02,grid:50,collect:.25},HOURS:730},ft=at.findIndex(e=>e.id===`tax_office`),pt=at.findIndex(e=>e.id===`roads`),mt=at.findIndex(e=>e.id===`ports`),ht=at.findIndex(e=>e.id===`grid`),gt=0,_t=1,vt=2,yt=3;function bt(e,t,n,r=Te){let i=e=>r[t]?.[n]?.includes(e)??!1;return e===pt?i(`highways`)||i(`rail`)?`road`:null:e===mt?i(`ports_airports`)?`port`:null:e===ht?i(`power_grid`)?`grid`:null:e===ft?`collect`:null}function xt(e,t,n){for(let r=e.region.col.govCity[n];r!==65535&&e.gov.has(r);r=e.gov.col.parent[r])if(r===t)return!0;return!1}function St(e,t,n){let r=e.contract.col.budget[t],i=e.budget.col.gov[r],a=e.gov.col,o=e.edge.col,s=bt(e.budget.col.line[r],a.country[i],a.layer[i]);if(s!==`road`&&s!==`port`)return 0;let c=o.mode[n];if(o.owner[n]!==0)return 0;let l=+!!xt(e,i,o.a[n])+ +!!xt(e,i,o.b[n]);if(!l)return 0;let u=e.contract.col.fee[t],d=Te[a.country[i]]?.[a.layer[i]]??[];return s===`road`?c===gt&&d.includes(`highways`)||c===_t&&d.includes(`rail`)?u*l*o.km[n]/2/1e3:0:c===vt||c===yt?u*l:0}function Ct(e,t,n=-1){let r=function(e,t){let n=e.contract,r=n.col,i=[];for(let a=0;a<n.end;a++)!n.alive[a]||r.status[a]!==rt.RUNNING||r.start[a]>t||r.end[a]<=t||!(r.fee[a]>0)||e.company.has(r.company[a])&&e.budget.has(r.budget[a])&&e.gov.has(e.budget.col.gov[r.budget[a]])&&i.push(a);return i}(e,t),i=e.contract.col,a=`${e.edge.end}|${n}|${r.map(e=>`${e}:${i.fee[e]}:${i.company[e]}:${i.budget[e]}`).join(`,`)}`,o=wt.get(e);if(o&&o.key===a)return o.out;let s=new Float64Array(e.edge.end),c=new Map;for(let t of r){let r=(()=>{let n=e.contract.col.budget[t],r=e.budget.col.gov[n];return bt(e.budget.col.line[n],e.gov.col.country[r],e.gov.col.layer[r])})();if(r!==`road`&&r!==`port`)continue;let i=e.contract.col.company[t]===n;for(let n=0;n<e.edge.end;n++){if(!e.edge.alive[n])continue;let r=St(e,t,n);if(!(r>0))continue;i||(s[n]+=r);let a=c.get(n);a||(a=[],c.set(n,a)),a.push([t,r])}}return wt.set(e,{key:a,out:{total:s,parts:c}}),{total:s,parts:c}}var wt=new WeakMap,Tt={COST:.005,DAYS:1},Et=[0];for(let e=1;Et.length<60;e*=8)Et.push(e);var en=new WeakMap,tn=new WeakMap;function nn(e){tn.set(e,(tn.get(e)??0)+1)}function rn(e,t){let n=en.get(e);if(!n)return;let r=lo(e,t);for(let e of n.values())t<e.room.length&&(e.room[t]=r)}var an=e=>{let t=e.edge,n=new Uint8Array(t.end);for(let e=0;e<t.end;e++)n[e]=t.alive[e]&&t.col.open[e]?1:0;return n},on=(e,t)=>{let n=e.depot,r=[];for(let e=0;e<n.end;e++)n.alive[e]&&n.col.company[e]===t&&r.push(n.col.region[e]);return r.sort((e,t)=>e-t)},sn=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0};function cn(e,t,n){let r=e.n,i={dist:new Float64Array(r).fill(1/0),via:new Int32Array(r).fill(-1),done:new Uint8Array(r),ptr:new Int32Array(r),hk:new Float64Array(r),hu:new Int32Array(r),size:0,floor:n*(1-1e-12),from:t,fresh:!0};for(let n=0;n<4;n++){let r=t*4+n;i.dist[r]=0,i.done[r]=1,i.ptr[r]=e.start[r]}return i}function ln(e,t,n,r){let{dist:i,via:a,done:o,ptr:s,hk:c,hu:l}=n,u=e.start,d=e.to,f=e.edge,p=e.w,m=n.floor;for(let e=0;e<4;e++)if(o[r*4+e])return;let h=n.size,g=(e,n)=>{for(;e<n&&(o[d[e]]===1||t!==null&&f[e]>=0&&t[f[e]]<m);)e++;return e};if(n.fresh){n.fresh=!1;for(let e=0;e<4;e++){let t=n.from*4+e,r=g(u[t],u[t+1]);if(s[t]=r,r>=u[t+1])continue;let a=i[t]+p[r],o=h++;for(;o>0;){let e=o-1>>1;if(c[e]<a||c[e]===a&&l[e]<t)break;c[o]=c[e],l[o]=l[e],o=e}c[o]=a,l[o]=t}}for(;h>0;){let e=c[0],t=l[0],n=s[t],f=d[n],m=g(n+1,u[t+1]),_,v;if(s[t]=m,m<u[t+1]?(_=i[t]+p[m],v=t):(h--,_=c[h],v=l[h]),h>0){let e=0;for(;;){let t=2*e+1;if(t>=h)break;let n=t+1,r=n<h&&(c[n]<c[t]||c[n]===c[t]&&l[n]<l[t])?n:t;if(_<c[r]||_===c[r]&&v<l[r])break;c[e]=c[r],l[e]=l[r],e=r}c[e]=_,l[e]=v}if(o[f])continue;o[f]=1,i[f]=e,a[f]=n;let y=g(u[f],u[f+1]);if(s[f]=y,y<u[f+1]){let t=e+p[y],n=h++;for(;n>0;){let e=n-1>>1;if(c[e]<t||c[e]===t&&l[e]<f)break;c[n]=c[e],l[n]=l[e],n=e}c[n]=t,l[n]=f}if((f/4|0)===r)break}n.size=h}function un(e,t,n,r){let i=-1;for(let e=0;e<4;e++){let t=r*4+e;n.done[t]&&(i<0||n.dist[t]<n.dist[i])&&(i=t)}if(i<0)return null;let a=[],o=e.edge.col,s=0,c=0,l=i%4;for(let e=i;n.via[e]>=0;){let r=n.via[e],i=t.edge[r];i>=0?(a.push(i),c+=o.km[i],l=o.mode[i]):s++,e=t.src[r]}return{edges:a.reverse(),changes:s,km:c,cost:n.dist[i],first:l}}function dn(e,t,n){let r=en.get(e);r||(r=new Map,en.set(e,r));let i=tn.get(e)??0,a=r.get(t);if(a&&a.epoch===i&&a.day===n)return a;let o=an(e),s=on(e,t),c=Ct(e,n,t).total,l=new Float64Array(e.edge.end);for(let t=0;t<l.length;t++)l[t]=lo(e,t);if(a&&sn(a.open,o)&&sn(a.depots,s)&&sn(a.tolls,c)&&e.region.end*4===a.graph.n){let e=!1;for(let t=0;t<l.length&&!e;t++)l[t]>a.room[t]&&(e=!0);return e&&a.levels.clear(),a.day=n,a.epoch=i,a.room=l,a}return a={day:n,epoch:i,graph:function(e,t,n,r){let i=e.edge,a=i.col,o=e.region.end*4,s=new Uint8Array(e.region.end);for(let e of n)e<s.length&&(s[e]=1);let c=new Uint8Array(o),l=new Int32Array(o+1),u=n=>i.alive[n]===1&&a.open[n]===1&&uo(e,t,n);for(let e=0;e<i.end;e++)u(e)&&(c[a.a[e]*4+a.mode[e]]=c[a.b[e]*4+a.mode[e]]=1);let d=(e,t,n)=>s[e]===1&&t!==n&&c[e*4+t]===1&&c[e*4+n]===1;for(let e=0;e<i.end;e++)u(e)&&(l[a.a[e]*4+a.mode[e]]++,l[a.b[e]*4+a.mode[e]]++);for(let e=0;e<s.length;e++)for(let t=0;t<4;t++)for(let n=0;n<4;n++)d(e,t,n)&&l[e*4+t]++;let f=new Int32Array(o+1);for(let e=0;e<o;e++)f[e+1]=f[e]+l[e];let p=f[o],m=f.slice(0,o),h={n:o,start:f,src:new Int32Array(p),to:new Int32Array(p),edge:new Int32Array(p),w:new Float64Array(p)},g=(e,t,n,r)=>{let i=m[e]++;h.src[i]=e,h.to[i]=t,h.edge[i]=n,h.w[i]=r};for(let e=0;e<i.end;e++){if(!u(e))continue;let t=a.mode[e],n=ao.COST[t]*a.km[e]/1e3+(e<r.length?r[e]:0);g(a.a[e]*4+t,a.b[e]*4+t,e,n),g(a.b[e]*4+t,a.a[e]*4+t,e,n)}for(let e=0;e<s.length;e++)for(let t=0;t<4;t++)for(let n=0;n<4;n++)d(e,t,n)&&g(e*4+t,e*4+n,-1,Tt.COST);let _=e=>+(e>=0&&a.owner[e]===0);for(let e=0;e<o;e++){let t=Array.from({length:f[e+1]-f[e]},(t,n)=>f[e]+n);t.sort((e,t)=>h.w[e]-h.w[t]||_(h.edge[e])-_(h.edge[t])||h.edge[e]-h.edge[t]||h.to[e]-h.to[t]);let n=t.map(e=>h.src[e]),r=t.map(e=>h.to[e]),i=t.map(e=>h.edge[e]),a=t.map(e=>h.w[e]);h.src.set(n,f[e]),h.to.set(r,f[e]),h.edge.set(i,f[e]),h.w.set(a,f[e])}return h}(e,t,s,c),open:o,depots:s,tolls:c,room:l,levels:new Map},r.set(t,a),a}function fn(e,t,n,r,i){let a=t.levels.get(i);a||(a=new Map,t.levels.set(i,a));let o=a.get(n);return o||(o=cn(t.graph,n,Et[i]),a.set(n,o)),ln(t.graph,t.room,o,r),un(e,t.graph,o,r)}var pn={route:function(e,t,n,r,i,a){let o=dn(e,t,a),s=function(e){let t=e*(1-1e-12),n=1,r=Et.length-1;for(;n<r;){let e=n+r>>1;Et[e]>t?r=e:n=e+1}return n}(i),c=Et[s]*(1-1e-12),l=fn(e,o,n,r,s);if(l&&l.edges.some(t=>lo(e,t)<c)){for(let t of l.edges)o.room[t]=lo(e,t);o.levels.get(s).delete(n),l=fn(e,o,n,r,s)}if(l)return l;let u=cn(o.graph,n,i),d=new Float64Array(e.edge.end);for(let t=0;t<d.length;t++)d[t]=lo(e,t);return ln(o.graph,d,u,r),un(e,o.graph,u,r)},anyWay:function(e,t,n,r,i){let a=dn(e,t,i),o=cn(a.graph,n,0);return ln(a.graph,null,o,r),un(e,a.graph,o,r)!==null}},mn=2036,hn=[31,28,31,30,31,30,31,31,30,31,30,31],gn=e=>e%4==0&&e%100!=0||e%400==0,_n=e=>gn(e)?366:365,vn=(e,t)=>t===2&&gn(e)?29:hn[t-1];function yn(e){let t=mn,n=e;for(;n>=_n(t);)n-=_n(t++);let r=1;for(;n>=vn(t,r);)n-=vn(t,r++);return{year:t,month:r,day:n+1}}var bn=e=>{let t=yn(e);return`${t.year}-${String(t.month).padStart(2,`0`)}-${String(t.day).padStart(2,`0`)}`},xn={FEE:.01,DAYS:180,MOST_DAYS:1800,ARB_DAYS:60,ARB_MOST:.1,KEEP:11/12,STANDING_W:.1},Sn={COURT:0,ARBITER:1},Cn={OPEN:0,WON:1,LOST:2},wn={PROVE:.5,FINE:30,BAN:1.5,BAN_DAYS:365,JAIL:2,JAIL_DAYS:365,STATUS:{WAITING:0,GUILTY:1,CLEARED:2}},Tn={BAIL:1,SUCCEED_DAYS:1825,EXILE_HYPE:-1,EXILE_MONTHS:24};function En(e,t,n,r){let i=e.trial,a=i.col,o=0;for(let e=0;e<i.end;e++)i.alive[e]&&a.company[e]===t&&a.gov[e]===n&&a.status[e]===wn.STATUS.GUILTY&&a.ban[e]>r&&a.ban[e]>o&&(o=a.ban[e]);return o}var er={DAYS:30,TERM:60,FLOOR:.8,PRICE:.6,POINT_TIE:1e-9,MAX_DAYS:365,MAX_TERM:240},tr={OPEN:0,AWARDED:1,LAPSED:2},nr=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},rr=(e,t,n)=>e.args[t]===void 0?n:nr(e,t);function ir(e,t,n){let r=e.tender,i=e.contract;for(let e=0;e<r.end;e++)if(r.alive[e]&&r.col.budget[e]===t&&r.col.status[e]===tr.OPEN)return!0;for(let e=0;e<i.end;e++)if(i.alive[e]&&i.col.budget[e]===t&&i.col.status[e]===rt.RUNNING&&i.col.end[e]>n)return!0;return!1}var ar={"contract.run":(e,t)=>{let n=e.store,r=nr(t,`contract`),i=nr(t,`effort`),a=n.contract.col;if(!n.company.has(t.actor))return`no such company`;if(!n.contract.has(r)||a.company[r]!==t.actor)return`not your contract`;if(a.status[r]!==rt.RUNNING||a.end[r]<=e.day)return`This contract has ended.`;if(!(i>=0&&i<=nt.EFFORT_MAX))return`effort must be from 0 to ${nt.EFFORT_MAX}`;a.effort[r]=i},"contract.abuse":(e,t)=>{let n=e.store,r=nr(t,`contract`),i=nr(t,`abuse`),a=n.contract.col;if(!n.company.has(t.actor))return`no such company`;if(!n.contract.has(r)||a.company[r]!==t.actor)return`not your contract`;if(a.status[r]!==rt.RUNNING||a.end[r]<=e.day)return`This contract has ended.`;if(at[n.budget.col.line[a.budget[r]]]?.id!==`tax_office`)return`Only tax collection contracts collect taxes.`;if(!(i>=0&&i<=1))return`abuse must be from 0 to 1`;a.abuse[r]=i},"contract.cut":(e,t)=>{let n=e.store,r=nr(t,`contract`),i=nr(t,`cut`),a=n.contract.col;if(!n.company.has(t.actor))return`no such company`;if(!n.contract.has(r)||a.company[r]!==t.actor)return`not your contract`;if(a.status[r]!==rt.RUNNING||a.end[r]<=e.day)return`This contract has ended.`;let o=at[n.budget.col.line[a.budget[r]]]?.id;if(o!==`schools`&&o!==`hospitals`)return`Only school and hospital contracts can close places.`;if(!(i>=0&&i<=nt.CUT_MAX))return`cut must be from 0 to ${nt.CUT_MAX}`;a.cut[r]=i},"contract.fee":(e,t)=>{let n=e.store,r=nr(t,`contract`),i=nr(t,`rate`),a=n.contract.col;if(!n.company.has(t.actor))return`no such company`;if(!n.contract.has(r)||a.company[r]!==t.actor)return`not your contract`;if(a.status[r]!==rt.RUNNING||a.end[r]<=e.day)return`This contract has ended.`;let o=n.tender.has(a.tender[r])?n.tender.col.fee[a.tender[r]]:0;if(!(o>0))return`This contract gives no right to charge tolls or fees.`;if(!(i>=0&&i<=o))return`The rate must be from 0 to ${o}, the most the contract allows.`;a.fee[r]=i,nn(n)},"tender.open":(e,t)=>{let n=e.store,r=n.gov,i=nr(t,`gov`),a=at.findIndex(e=>e.id===t.args.line);if(t.actor!==-1)return`only the game opens tenders for a government`;if(!r.has(i))return`no such government`;if(a<0)return`no such budget line`;if(a===0)return`Money passed down is not a work to put out to tender.`;let o=function(e,t,n){let r=e.budget;for(let e=0;e<r.end;e++)if(r.alive[e]&&r.col.gov[e]===t&&r.col.line[e]===n)return e;return-1}(n,i,a);if(o<0)return`this government has no such line`;let s=rr(t,`days`,er.DAYS),c=rr(t,`term`,er.TERM),l=rr(t,`floor`,er.FLOOR),u=rr(t,`price`,er.PRICE),d=rr(t,`fee`,0),f=bt(a,r.col.country[i],r.col.layer[i]);if(!(d>=0&&d<1/0))return`fee must be zero or more`;if(d>0&&f===null)return`This work takes no tolls or fees.`;if(f!==null&&d>dt.MAX[f])return`The fee may be at most ${dt.MAX[f]} for this work.`;let p=[];if(t.args.skip!==void 0&&t.args.skip!==``){if(at[a].id!==`police`&&at[a].id!==`courts`)return`Only police and courts contracts may leave regions out.`;for(let e of String(t.args.skip).split(`,`)){let t=Number(e.trim());if(!(Number.isInteger(t)&&n.region.has(t)&&xt(n,i,t)))return`Region ${e.trim()} is not in this government's area.`;if(p.includes(t))return`Region ${t} is named twice.`;p.push(t)}if(p.length>=function(e,t){let n=[];for(let r=0;r<e.region.end;r++)e.region.alive[r]&&xt(e,t,r)&&n.push(r);return n}(n,i).length)return`A contract must cover at least one region.`}let m=rr(t,`reserve`,n.budget.col.upkeep[o]*(e=>1-tt.WAGE_SHARE*(1-e))(r.col.pay[i]));if(!(Number.isInteger(s)&&s>=1&&s<=er.MAX_DAYS))return`days must be a whole number from 1 to ${er.MAX_DAYS}`;if(!(Number.isInteger(c)&&c>=1&&c<=er.MAX_TERM))return`term must be a whole number of months from 1 to ${er.MAX_TERM}`;if(!(l>=0&&l<=1))return`floor must be from 0 to 1`;if(!(u>=0&&u<=1))return`price weight must be from 0 to 1`;if(!(m>0&&m<1/0))return`The reserve must be above 0: this work has no cost yet.`;if(ir(n,o,e.day))return`This work is already out to tender or under contract.`;let h=0,g=0;for(let t=0;t<n.budget.end;t++)n.budget.alive[t]&&n.budget.col.gov[t]===i&&n.budget.col.line[t]!==0&&(h++,ir(n,t,e.day)&&g++);let _=r.col.contractPrivate[i];if(g+1>_*h+1e-9)return`The law lets private companies bid for ${Math.round(100*_)}% of this government's works, and ${g} of ${h} are out already.`;let v=n.tender.add({budget:o,opened:e.day,closes:e.day+s,term:c,reserve:m,floor:l,wPrice:u,status:tr.OPEN,winner:R,price:0,service:0,fee:d});for(let e of p.sort((e,t)=>e-t))n.skip.add({tender:v,region:e})},"tender.bid":(e,t)=>{let n=e.store,r=nr(t,`tender`),i=nr(t,`price`),a=nr(t,`service`),o=n.tender.col,s=t.actor;if(!n.company.has(s))return`no such company`;if(!n.tender.has(r))return`no such tender`;if(o.status[r]!==tr.OPEN||e.day>=o.closes[r])return`This tender has closed.`;if(ia(n,s,e.day))return`A company in default may not bid.`;let c=En(n,s,n.budget.col.gov[o.budget[r]],e.day);if(c)return`A court has barred the company from this government's tenders for ${c-e.day} more days.`;if(!(i>=0&&i<1/0))return`price must be zero or more`;if(i>o.reserve[r])return`The reserve is ${(e=>`$${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}`)(o.reserve[r])} a month: no bid above it counts.`;if(!(a>=0&&a<=1))return`service must be from 0 to 1`;if(a<o.floor[r])return`A bid must promise at least ${Math.round(100*o.floor[r])}% service.`;let l=n.bid;for(let n=0;n<l.end;n++)if(l.alive[n]&&l.col.tender[n]===r&&l.col.company[n]===s){l.col.price[n]=i,l.col.service[n]=a,l.col.day[n]=e.day,l.col.seq[n]=t.seq;return}l.add({tender:r,company:s,price:i,service:a,day:e.day,seq:t.seq})}},or={KW:[1.33,.26],MARGIN:.15,LINK:.1,ROUNDS:3,HOURS:24,LOAD:sr([.88,.84,.82,.81,.81,.84,.9,.96,1,1.02,1.04,1.06,1.07,1.08,1.09,1.11,1.14,1.18,1.19,1.17,1.13,1.07,1,.93]),SUN:sr([0,0,0,0,0,0,.05,.2,.45,.7,.88,.98,1,.98,.88,.7,.45,.2,.05,0,0,0,0,0]),WIND:sr([1.15,1.15,1.15,1.15,1.15,1.15,1,1,1,1,.85,.85,.85,.85,.85,.85,.85,1.05,1.05,1.05,1.05,1.05,1.05,1.05]),STORE_HOURS:4,STORE_EFFICIENCY:.85,ISLAND_COST:3e5};function sr(e){let t=0;for(let n of e)t+=n;return e.map(n=>n*e.length/t)}at.findIndex(e=>e.id===`grid`);function cr(e,t){let n=e.region.end,r={firm:new Float64Array(n),sun:new Float64Array(n),wind:new Float64Array(n),store:new Float64Array(n),draw:new Float64Array(n)},i=e.island.end?function(e){let t=e.region.end,n=new Int32Array(e.company.end*t).fill(-1),r=e.island,i=r.col;for(let a=0;a<r.end;a++)r.alive[a]&&i.company[a]<e.company.end&&i.region[a]<t&&(n[i.company[a]*t+i.region[a]]=a);return n}(e):null,a=e.building,o=a.col,s=e.btype,c=s.end,l=hi(e,H.OUTPUT),u=hi(e,H.INPUT);for(let d=0;d<a.end;d++){if(!a.alive[d]||!s.has(o.type[d]))continue;let f=o.type[d],p=e.tile.col.region[o.tile[d]],m=o.level[d]*o.grade[d]*o.ran[d];if(!(o.level[d]*o.grade[d]>0)||!e.region.has(p)||(i&&e.company.has(o.company[d])?i[o.company[d]*n+p]:-1)!==t||t<0&&!(m>0))continue;let h=o.company[d],g=l&&e.company.has(h)?l[h*c+f]:1,_=u&&e.company.has(h)?u[h*c+f]:1,v=s.col.profile[f],y=s.col.gen[f]*m*g;v===1?r.firm[p]+=y:v===2?r.sun[p]+=y:v===3?r.wind[p]+=y:v===4&&(r.store[p]+=s.col.store[f]*m),r.draw[p]+=s.col.draw[f]*(t>=0?o.level[d]*o.grade[d]:m)*_}return r}function lr(e,t=-1){let n=e.island,r=n.col,i=or.HOURS,{STORE_HOURS:a,STORE_EFFICIENCY:o}=or;for(let s=0;s<n.end;s++){if(!n.alive[s]||t>=0&&s!==t)continue;let c=r.region[s],l=cr(e,s),u=l.draw[c],d=l.store[c],f=d/a,p=new Float64Array(i);for(let e=0;e<i;e++)p[e]=l.firm[c]+l.sun[c]*or.SUN[e]+l.wind[c]*or.WIND[e]-u;if(d>0){let e=0;for(let t=0;t<2;t++)for(let n=0;n<i;n++){let r=p[n],i=r;if(r>0){let t=Math.min(r,f,(d-e)/o);e+=t*o,i=r-t}else if(r<0){let t=Math.min(-r,f,e);e-=t,i=r+t}t&&(p[n]=i)}}let m=0,h=0;for(let e=0;e<i;e++){let t=Math.max(p[e]<0?-p[e]:0,u-r.mw[s]);t>1e-9*Math.max(1,u)&&(m+=t,h++)}let g=u>0?m/(u*i):0;r.blackout[s]=g>1?1:g<0?0:g,r.darkHours[s]=h}}var ur=e=>typeof e==`number`?e:NaN,dr={"grid.island":(e,t)=>{let n=e.store,r=ur(t.args.region),i=ur(t.args.mw);if(!n.company.has(t.actor))return`no such company`;if(!n.region.has(r))return`no such region`;if(!(i>0&&i<1/0))return`megawatts must be above 0`;let a=i*or.ISLAND_COST;if(n.company.col.cash[t.actor]<a)return`not enough cash`;da(n,t.actor,-a);let o=n.island,s=o.col;for(let e=0;e<o.end;e++)if(o.alive[e]&&s.company[e]===t.actor&&s.region[e]===r){s.mw[e]+=i,s.book[e]+=a,lr(n,e);return}lr(n,o.add({company:t.actor,region:r,mw:i,book:a}))},"grid.join":(e,t)=>{let n=e.store,r=ur(t.args.region),i=n.island,a=i.col;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.company[e]===t.actor&&a.region[e]===r){ua(n,t.actor,`lost`,a.book[e],!1),i.remove(e);return}return`no private grid of yours there`}},fr=365/12,pr=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},mr={"works.fund":(e,t)=>{let n=e.store,r=t.actor,i=pr(t,`gov`),a=t.args.line,o=pr(t,`amount`),s=pr(t,`strings`),c=pr(t,`months`);if(!n.company.has(r))return`no such company`;if(!n.gov.has(i))return`no such government`;let l=at.findIndex(e=>e.id===a);if(l<0)return`no such budget line`;if(l===0||at[l].id===`brigades`)return`Only a public work can be funded.`;let u=function(e,t,n){let r=e.budget;for(let e=0;e<r.end;e++)if(r.alive[e]&&r.col.gov[e]===t&&r.col.line[e]===n)return e;return-1}(n,i,l);if(u<0)return`That government does not run this work.`;if(!(o>=0&&o<1/0))return`amount must be zero or more`;let d=n.grant,f=d.col;for(let e=0;e<d.end;e++)d.alive[e]&&f.company[e]===r&&f.gov[e]===i&&f.line[e]===l&&d.remove(e);if(o!==0){if(!(Number.isInteger(c)&&c>=1&&c<=it.MONTHS))return`months must be a whole number from 1 to ${it.MONTHS}`;if(s!==0&&s!==1)return`strings must be 0 or 1`;if(function(e,t){let n=new Int32Array(e.budget.end).fill(-1),r=e.contract,i=r.col;for(let e=0;e<r.end;e++)r.alive[e]&&i.status[e]===rt.RUNNING&&i.start[e]<=t&&i.end[e]>t&&i.budget[e]<n.length&&(n[i.budget[e]]=e);return n}(n,e.day)[u]>=0)return`The work is run under contract: its company is paid by the contract.`;d.add({company:r,gov:i,line:l,amount:o,strings:s,ends:e.day+Math.round(c*fr),paid:0})}}};Object.fromEntries([{id:`time`,name:`Time`,why:`What age does to a work whatever happens.`},{id:`use`,name:`Use`,why:`Wear from the people it serves, more as their number grows.`},{id:`storms`,name:`Storms`,why:`Storms that hit the regions it serves.`},{id:`trucks`,name:`Company trucks`,why:`Company loads on public roads, by each company's share of them last month.`},{id:`budget`,name:`Its budget`,why:`The government planned less than the upkeep.`},{id:`short`,name:`Out of money`,why:`The government ran out of cash and borrowing and paid less than it planned.`},{id:`exemptions`,name:`Tax exemptions`,why:`Money the line lost because companies pay less tax.`},{id:`support`,name:`Private works`,why:`Funding withheld because companies built their own and stopped asking for the public one.`},{id:`contract`,name:`Contract spending`,why:`The company running it under contract spent less than its upkeep.`}].map((e,t)=>[e.id,t])),at.findIndex(e=>e.id===`roads`),at.map(e=>({transfers:{age:0,use:0,storm:0},tax_office:{age:.002,use:.001,storm:.01},army:{age:.003,use:.001,storm:.02},police:{age:.002,use:.003,storm:.01},courts:{age:.002,use:.002,storm:.01},hospitals:{age:.002,use:.004,storm:.02},schools:{age:.002,use:.003,storm:.02},water:{age:.003,use:.004,storm:.04},grid:{age:.003,use:.004,storm:.08},roads:{age:.002,use:.004,storm:.05},universities:{age:.002,use:.002,storm:.01},ports:{age:.002,use:.003,storm:.05},brigades:{age:0,use:0,storm:0}})[e.id]);var hr=[`officers`,`teachers`],gr=[`officersBase`,`teachersBase`];at.findIndex(e=>e.id===`water`);var _r={LINE:[0,20,40,60,80],FALL:10,FOLLOW:1/3,BLAME_SHARE:.02,ANGER_FROM:20,ANGER_FULL:50,TURN_MIN:.5,PROTEST_CUT:.1,BOYCOTT_CUT:.3,RIOT_DAMAGE:.05,COOL:.75,SCORN:2.5,SCORN_FULL:1300},vr={FOLLOW:1/3,JOBS:50,GIFT:50,GIFT_FULL:10,PERMIT:20,HIRE:.5,TIP:1,SIDE:25},yr=e=>-vr.PERMIT*e/100,br={SIZE:1e3,MOST:1e3,QUIT:.25,POACH:.1,POACH_MAX:.05,HIRE:.25,RESERVE:.75},xr={SIZE:100,MOST:1e3,TRAIN:24,TUITION:2e4},Sr={PAY_FULL:.2,SAFETY_W:.5,FOLLOW:1/6,ACCIDENT:25,COMPLAIN:20,ORGANIZE:40,UNION:60,WILDCAT:80,SETTLE:30,INJURY:.027,SERIOUS:1e-4,SAFETY_COST:1500,SAFETY_MOST:2},Cr={KINDS:[`water`,`clinic`,`school`],COST:{water:1e3,clinic:2e3,school:1e4},UPKEEP:{water:300,clinic:6e3,school:5e3},FOLLOW:.25,SCHOOL_W:.5},wr={CALM:0,COMPLAIN:1,ORGANIZE:2,STRIKE:3},Tr={CREW:0,TEAM:1},Er=[{people:`labour`,held:`crewed`,wage:`wageLabour`},{people:`professional`,held:`teamed`,wage:`wageProfessional`}];function ei(e,t){let n=et(e,t,Ee(e.region.col.country[t],`labour_law`));return n>=0&&e.gov.has(n)?e.gov.col.minWage[n]:0}var ti=e=>typeof e==`number`?e:NaN;function ni(e,t,n,r){let i=e.store,a=ti(t.args.region),o=ti(t.args.wage),s=n===Tr.TEAM,c=s?`teams`:`crews`,l=s?xr.MOST:br.MOST,u=ti(t.args[c]);if(!i.company.has(t.actor))return`no such company`;if(!i.region.has(a))return`no such region`;if(!(Number.isInteger(u)&&u>=1&&u<=l))return`${c} must be a whole number from 1 to ${l}`;if(!(Number.isFinite(o)&&o>0))return`wage must be a number of dollars a year above 0`;let d=ei(i,a);if(o<d)return`The minimum wage there is $${Math.round(d)} a year.`;if(i.crew.size>=i.crew.capacity)return`too many ${c}`;i.crew.add({company:t.actor,region:a,kind:n,size:u*(s?xr.SIZE:br.SIZE),wage:o,hired:0,left:r,safety:1})}var ri={"camp.build":(e,t)=>{let n=e.store,r=ti(t.args.region),i=ti(t.args.people),a=Cr.KINDS.indexOf(t.args.kind);if(!n.company.has(t.actor))return`no such company`;if(!n.region.has(r))return`no such region`;if(a<0)return`kind must be water, clinic or school`;if(!(i>0&&i<1/0))return`people must be above 0`;let o=i*Cr.COST[Cr.KINDS[a]];if(n.company.col.cash[t.actor]<o)return`not enough cash`;da(n,t.actor,-o);let s=n.camp,c=s.col;for(let e=0;e<s.end;e++)if(s.alive[e]&&c.company[e]===t.actor&&c.region[e]===r&&c.kind[e]===a){c.people[e]+=i,c.book[e]+=o;return}s.add({company:t.actor,region:r,kind:a,people:i,book:o,paid:1})},"camp.close":(e,t)=>{let n=e.store,r=ti(t.args.region),i=Cr.KINDS.indexOf(t.args.kind),a=n.camp,o=a.col;for(let e=0;e<a.end;e++)if(a.alive[e]&&o.company[e]===t.actor&&o.region[e]===r&&o.kind[e]===i){ua(n,t.actor,`lost`,o.book[e],!1),a.remove(e);return}return`no ${typeof t.args.kind==`string`?t.args.kind:`camp`} of yours there`},"crew.hire":(e,t)=>ni(e,t,Tr.CREW,0),"team.hire":(e,t)=>ni(e,t,Tr.TEAM,0),"team.train":(e,t)=>ni(e,t,Tr.TEAM,xr.TRAIN),"crew.offer":(e,t)=>{let n=e.store,r=ti(t.args.crew),i=ti(t.args.wage);if(!n.crew.has(r)||n.crew.col.company[r]!==t.actor)return`not your crew`;if(!(Number.isFinite(i)&&i>0))return`wage must be a number of dollars a year above 0`;let a=ei(n,n.crew.col.region[r]);if(i<a)return`The minimum wage there is $${Math.round(a)} a year.`;n.crew.col.wage[r]=i},"crew.safety":(e,t)=>{let n=e.store,r=ti(t.args.crew),i=ti(t.args.level);if(!n.crew.has(r)||n.crew.col.company[r]!==t.actor)return`not your crew`;if(!(i>=0&&i<=Sr.SAFETY_MOST))return`level must be from 0 to ${Sr.SAFETY_MOST}`;n.crew.col.safety[r]=i},"crew.release":(e,t)=>{let n=e.store,r=ti(t.args.crew);if(!n.crew.has(r)||n.crew.col.company[r]!==t.actor)return`not your crew`;(function(e,t,n){if(!(n>0))return;let r=e.crew.col,i=e.region.col,a=r.region[t],o=Er[r.kind[t]];n>r.hired[t]&&(n=r.hired[t]),r.hired[t]-=n,i[o.people][a]-=n,i.dependent[a]+=n,i[o.held][a]-=n,i.seeking[a]+=n})(n,r,n.crew.col.hired[r]),n.crew.remove(r)}},H={RESEARCH:0,CAPITAL:1,OUTPUT:2,INPUT:3,RATE:4,LEND:5,CALM:6,MOOD:7,PAY:8,HYPE:9},ii=[`research`,`capital`,`output`,`input`,`rate`,`lend`,`calm`,`mood`,`pay`,`hype`],ai={FOUNDER:0,TRAIT:1,MOD:2},oi=[`met`,`broke`,`gave`,`clean`,`dc`,`stewarded`,`cornered`,`truth`,`spun`,`delivered`,`automated`,`lobbied`],si=[`growth`,`green`,`people`,`profit`,`hype`],ci={STRIKE:0,DATACENTER:1,BEAT:2,MISS:3,GIVING:4,ACQUIRE:5,KEYNOTE:6,KEPT:7,DUE:8,EXPOSE:9,RECKONING:10},li={TRAITS_MAX:5,BOARD_DAYS:90,GAP_DAYS:90,BEAT:1.06,MISS:.97,BEAT_CHANCE:.5,IDLE:18,NOISE:.4,AFFORD:.5,KEEP_DAYS:1825},ui={MIN:-3,MAX:8,MULTIPLE:7,RATE:.006,RATE_CUT:.028,KEYNOTE_DAYS:180,KEYNOTE_SHARE:.1,KEYNOTE_MIN:1e6,UNVEIL_MAX:4,PROMISE_DAYS:540,PROMISE_GROWTH:1.3,RECKON_DAYS:360,EXPOSE_DAYS:180,EXPOSE_CHANCE:.4},di=[!0,!1,!1,!1,!0,!0,!1,!0,!1,!0],fi=[!1,!0,!0,!0,!1,!1,!1,!1,!1,!1];function pi(e,t,n){let r=e.pfx.col,i=e.company.col;return r.owner[t]===ai.MOD?r.of[t]===n:r.owner[t]===ai.FOUNDER?i.founder[n]===r.of[t]+1&&!(i.jail[n]>0)&&!(i.arrest[n]>0&&!(i.bail[n]>0)):(i.traits[n]>>>r.of[t]&1)==1}function mi(e,t,n,r=R){let i=0,a=1;if(!e.company.has(t))return+!di[n];let o=e.pfx,s=o.col,c=n===H.CAPITAL||n===H.INPUT||n===H.CALM;for(let l=0;l<o.end;l++)o.alive[l]&&s.kind[l]===n&&pi(e,l,t)&&(fi[n]&&s.target[l]!==65535&&s.target[l]!==r||(di[n]?i+=s.value[l]:a*=c?1-s.value[l]:1+s.value[l]));return di[n]?i:a}function hi(e,t){let n=e.pfx,r=n.col,i=e.company,a=e.btype.end,o=null;for(let s=0;s<n.end;s++){if(!n.alive[s]||r.kind[s]!==t)continue;let c=t===H.INPUT?1-r.value[s]:1+r.value[s];for(let t=0;t<i.end;t++)if(i.alive[t]&&pi(e,s,t)){if(o??=new Float64Array(i.end*a).fill(1),r.target[s]===65535)for(let e=0;e<a;e++)o[t*a+e]*=c;else o[t*a+r.target[s]]*=c}}return o}var gi=e=>{let t=0;for(let n=e>>>0;n;n&=n-1)t++;return t};function _i(e,t,n){let r=e.company.col;if(!e.trait.has(n)||r.traits[t]>>>n&1)return;let i=(r.traits[t]&~e.trait.col.excludes[n])>>>0;for(i=(i|1<<n)>>>0;gi(i)>li.TRAITS_MAX;)for(let e=0;e<32;e++)if(e!==n&&i>>>e&1){i=(i&~(1<<e))>>>0;break}r.traits[t]=i}function vi(e,t,n,r=1){let i=e.deed,a=i.col,o=-1;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.company[e]===t&&a.deed[e]===n){o=e;break}o<0&&(o=i.add({company:t,deed:n})),a.n[o]=Math.min(65535,a.n[o]+r);let s=e.trait;for(let r=0;r<s.end;r++)s.alive[r]&&s.col.deed[r]===n&&a.n[o]>=s.col.times[r]&&_i(e,t,r)}var yi=e=>oi.indexOf(e),bi=(e,t,n,r=!1)=>({kind:e,value:t,months:n,onType:r}),xi=(e,t,n=0)=>({kind:H.HYPE,value:e,months:t,per:n,fade:!0}),Si=[{cooldown:120,urgent:!0,options:[{text:`Meet their demands`,tag:2,e:{cash:.8,wage:1,mods:[bi(H.MOOD,12,24)],deed:yi(`met`)}},{text:`Bring in new hands`,tag:3,e:{broken:!0,mods:[bi(H.MOOD,-15,24)],deed:yi(`broke`)}},{text:`Wait it out`,tag:5,e:{mods:[bi(H.MOOD,-4,12)]}}]},{cooldown:540,urgent:!1,options:[{text:`Build it its own clean power`,tag:1,e:{cash:.8,mods:[bi(H.MOOD,4,24)],deed:yi(`clean`)}},{text:`Share the town grid`,tag:3,e:{mods:[bi(H.INPUT,.1,24,!0),bi(H.MOOD,-10,24)]}},{text:`Open it to schools and hospitals`,tag:2,e:{mods:[bi(H.OUTPUT,-.1,36,!0),bi(H.MOOD,6,36)],deed:yi(`gave`)}}]},{cooldown:450,urgent:!1,options:[{text:`Raise wages everywhere`,tag:2,e:{wages:1.03,mods:[bi(H.PAY,.03,24),bi(H.MOOD,6,24)],deed:yi(`met`)}},{text:`Pay a special dividend`,tag:4,e:{cash:.5,mods:[xi(.8,12)]}},{text:`Reinvest it all`,tag:0,e:{mods:[bi(H.CAPITAL,.05,12)]}}]},{cooldown:360,urgent:!1,options:[{text:`Tell them the truth`,tag:2,e:{mods:[xi(-.5,12)],deed:yi(`truth`)}},{text:`Spin it`,tag:4,e:{deed:yi(`spun`),later:{kind:ci.EXPOSE,days:ui.EXPOSE_DAYS,carry:`value`}}},{text:`Cut costs`,tag:3,e:{mods:[bi(H.PAY,-.05,12),bi(H.MOOD,-6,12)],deed:yi(`broke`)}}]},{cooldown:1080,urgent:!1,options:[{text:`Endow a foundation with 5% of your stake`,tag:2,e:{stake:.95,mods:[bi(H.MOOD,6,60)],deed:yi(`gave`),n:2}},{text:`Build housing in your towns`,tag:2,e:{cash:4,mods:[bi(H.MOOD,10,36)],deed:yi(`gave`)}},{text:`It is for building`,tag:0,e:{mods:[bi(H.CAPITAL,.04,12)]}}]},{cooldown:0,urgent:!0,options:[{text:`Keep every job`,tag:2,e:{mods:[bi(H.PAY,.02,24),bi(H.MOOD,8,24)],deed:yi(`met`)}},{text:`Cut the overlap`,tag:3,e:{mods:[bi(H.PAY,-.06,24),bi(H.MOOD,-8,24)],deed:yi(`broke`)}}]},{cooldown:0,urgent:!0,options:[{text:`Promise the moon`,tag:4,e:{mods:[xi(1,18,.5)],later:{kind:ci.KEPT,days:ui.PROMISE_DAYS,carry:`hype`},deed:yi(`spun`)}},{text:`Show the work`,tag:0,e:{mods:[xi(.3,24,.35)]}},{text:`Talk about the people`,tag:2,e:{mods:[xi(.3,18),bi(H.MOOD,5,18)]}}]},{cooldown:0,urgent:!0,options:[{text:`Take a bow`,tag:4,e:{mods:[xi(.8,12)],deed:yi(`delivered`)}}]},{cooldown:0,urgent:!0,options:[{text:`Admit the delay`,tag:2,e:{mods:[xi(0,24,-1)],deed:yi(`truth`)}},{text:`Promise even bigger`,tag:4,e:{mods:[xi(.6,12)],later:{kind:ci.RECKONING,days:ui.RECKON_DAYS,carry:`value`},deed:yi(`spun`)}}]},{cooldown:360,urgent:!0,options:[{text:`Apologise and restate`,tag:2,e:{cash:.3,mods:[xi(-.8,12)],deed:yi(`truth`)}},{text:`Deny everything`,tag:4,e:{mods:[xi(-1.5,24),bi(H.RATE,.006,24)]}}]},{cooldown:0,urgent:!0,options:[{text:`Take the hit`,tag:5,e:{mods:[xi(0,24,-2),bi(H.RATE,.008,24)]}}]}];function Ci(e,t,n,r,i=-1,a=0){let o=e.company,s=e.decision,c=s.col,l=Si[n];if(!o.has(t)||!o.col.founder[t]||!l)return-1;for(let e=0;e<s.end;e++)if(s.alive[e]&&c.company[e]===t&&(c.kind[e]===n&&(r-c.day[e]<l.cooldown||!c.chosen[e]&&c.ref[e]===i)||!l.urgent&&!Si[c.kind[e]].urgent&&r-c.day[e]<li.GAP_DAYS))return-1;return s.size>=s.capacity?-1:s.add({company:t,kind:n,day:r,ref:i,value:a})}function wi(e,t,n){let r=Si[e.decision.col.kind[t]].options[n],i=e.company.col.lastSales[e.decision.col.company[t]];return(r.e.cash??0)*(i>0?i:0)}var Ti=(e,t,n)=>{e.company.col.hype[t]=function(e,t,n){if(!e.company.has(t))return 0;let r=e.pfx,i=r.col,a=e.company.col.record[t];for(let o=0;o<r.end;o++){if(!r.alive[o]||i.kind[o]!==H.HYPE||!pi(e,o,t))continue;let s=i.days[o]?(i.ends[o]-n)/i.days[o]:1;a+=i.value[o]*(s>1?1:s>0?s:0)}return a<ui.MIN?ui.MIN:a>ui.MAX?ui.MAX:a}(e,t,n)},Ei=e=>{let t=e*ui.RATE;return t>ui.RATE_CUT?-ui.RATE_CUT:-t},ea=e=>(ui.MULTIPLE+e)/ui.MULTIPLE,ta=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},na={"decision.choose":(e,t)=>{let n=e.store,r=ta(t,`decision`),i=ta(t,`option`),a=n.decision;if(!a.has(r))return`no such decision`;let o=a.col.company[r];if(t.actor!==-1&&t.actor!==o)return`not your decision`;if(a.col.chosen[r])return`It has been answered.`;let s=Si[a.col.kind[r]];if(!(Number.isInteger(i)&&i>=0&&i<s.options.length))return`no such option`;let c=wi(n,r,i);if(c>0&&n.company.col.cash[o]<c)return`not enough cash`;{let t=e.day,a=n.decision.col,o=a.company[r],s=Si[a.kind[r]].options[i].e;a.chosen[r]=i+1;let c=wi(n,r,i);c>0&&ua(n,o,`other`,-c);let l=0;for(let e of s.mods??[]){let i=e.onType?a.value[r]:R,s=e.value+(e.per??0)*a.value[r];(!e.onType||n.btype.has(i))&&(e.kind===H.HYPE&&!l&&(l=s),s!==0&&n.pfx.size<n.pfx.capacity&&n.pfx.add({owner:ai.MOD,of:o,kind:e.kind,target:i,value:s,ends:t+e.months*30,days:e.fade?e.months*30:0}))}s.later&&n.due.size<n.due.capacity&&n.due.add({company:o,kind:s.later.kind,day:t+s.later.days,sales:n.company.col.lastSales[o],value:s.later.carry===`hype`?l:a.value[r]});let u=n.crew,d=u.col,f=a.ref[r];if(a.kind[r]===ci.STRIKE&&u.has(f)&&d.company[f]===o){if(s.wage){let e=((e,t)=>e.region.col[Er[e.crew.col.kind[t]].wage][e.crew.col.region[t]])(n,f);d.wage[f]<e*s.wage&&(d.wage[f]=e*s.wage),d.safety[f]<1&&(d.safety[f]=1)}s.broken&&(d.unrest[f]=0,d.union[f]=0,d.stage[f]=wr.CALM)}if(s.wages)for(let e=0;e<u.end;e++)u.alive[e]&&d.company[e]===o&&(d.wage[e]*=s.wages);s.stake&&(n.company.col.stake[o]*=s.stake),s.deed!==void 0&&vi(n,o,s.deed,s.n??1),Ti(n,o,t)}},"company.keynote":(e,t)=>{let n=e.store,r=t.actor,i=n.company,a=i.col;if(!i.has(r))return`no such company`;if(!a.founder[r])return`Only a founder takes the stage.`;if(a.jail[r]>0)return`Your founder is in jail for ${a.jail[r]-e.day} more days.`;if(a.arrest[r]>0&&!(a.bail[r]>0))return`Your founder is held until the hearing. Post bail first.`;if(a.exiled[r])return`Your founder lives abroad and cannot take the stage here.`;let o=n.decision;for(let e=0;e<o.end;e++)if(o.alive[e]&&o.col.company[e]===r&&o.col.kind[e]===ci.KEYNOTE&&!o.col.chosen[e])return`Say what you will say at your last keynote first.`;if(a.keynote[r]&&e.day-(a.keynote[r]-1)<ui.KEYNOTE_DAYS)return`The next keynote can be in ${ui.KEYNOTE_DAYS-(e.day-(a.keynote[r]-1))} days.`;let s=Math.max(ui.KEYNOTE_MIN,ui.KEYNOTE_SHARE*Math.max(0,n.company.col.lastSales[r]));if(a.cash[r]<s)return`not enough cash`;let c=function(e,t){let n=e.research,r=e.building,i=new Uint8Array(e.btype.end),a=0;for(let e=0;e<n.end;e++)n.alive[e]&&n.col.company[e]===t&&n.col.held[e]&&a++;for(let e=0;e<r.end;e++)r.alive[e]&&r.col.company[e]===t&&r.col.work[e]!==yc.BUILD&&!i[r.col.type[e]]&&(i[r.col.type[e]]=1,a++);return a}(n,r),l=Math.min(ui.UNVEIL_MAX,Math.max(0,c-a.unveiled[r]));if(Ci(n,r,ci.KEYNOTE,e.day,-1,l)<0)return`There is no room for another decision.`;ua(n,r,`other`,-s),a.keynote[r]=e.day+1,a.unveiled[r]=c}},ra={TERM:.001,YEARS:30,BOND_MAX:.8,BOND_GRADE:6,DISCOUNT:.1,ISSUE_MAX:1,YEAR:365,SWAP:.5,FLOOR:.2,KEEP:.1,BAR:365,D:8},ia=(e,t,n)=>n<e.company.col.barred[t],aa=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},oa={"company.bond":(e,t)=>{let n=e.store,r=aa(t,`amount`),i=aa(t,`years`),a=n.company.col;if(!n.company.has(t.actor))return`no such company`;if(!(r>0&&r<1/0))return`amount must be above 0`;if(!(Number.isInteger(i)&&i>=1&&i<=ra.YEARS))return`years must be a whole number from 1 to ${ra.YEARS}`;if(ia(n,t.actor,e.day))return`No one buys bonds from a company in default.`;if(a.rating[t.actor]>ra.BOND_GRADE)return`No one buys bonds at ${la.GRADES[a.rating[t.actor]]}.`;let o=fa(n,t.actor);if(!(o.debt+o.bonds+r<=ra.BOND_MAX*(o.assets+r)))return`No one buys bonds that take debt over ${ra.BOND_MAX*100}% of assets.`;let s=pa(n,t.actor)+ra.TERM*i;n.bond.add({company:t.actor,face:r,coupon:s,due:e.day+i*ra.YEAR}),da(n,t.actor,r)},"company.issue":(e,t)=>{let n=e.store,r=aa(t,`amount`),i=n.company.col;if(!n.company.has(t.actor))return`no such company`;if(!(r>0&&r<1/0))return`amount must be above 0`;let a=fa(n,t.actor).equity;if(!(a>0))return`No one buys shares in a company with no equity on its books.`;if(r>ra.ISSUE_MAX*a)return`An issue can raise at most ${(e=>`$${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}`)(ra.ISSUE_MAX*a)}, the company's equity.`;let o=a*(1-ra.DISCOUNT)*ea(i.hype[t.actor]);i.stake[t.actor]*=o/(o+r),i.paidIn[t.actor]+=r,da(n,t.actor,r)}},sa=[`sales`,`goods`,`pay`,`freight`,`works`,`tax`,`interest`,`wear`,`spoiled`,`lost`,`other`],ca=new Set([`sales`,`other`]);Object.fromEntries(sa.map(e=>[e,`last${e[0].toUpperCase()}${e.slice(1)}`]));var la={WEAR:.08,BASE_RATE:.04,GRADES:[`AAA`,`AA`,`A`,`BBB`,`BB`,`B`,`CCC`,`C`,`D`],COVER:[8.5,6.5,4.25,3,2,1.25,.8],SPREAD:[.006,.008,.01,.016,.025,.04,.08,.12,.12],LEVER:[[.5,4],[.7,6],[.9,7]],LEND_MAX:.6,MIN_RATE:.01,TOLERANCE:1e-12};function ua(e,t,n,r,i=!0){if(!e.company.has(t)||r===0)return;let a=e.company.col,o=ca.has(n)?r:-r;a[n][t]+=r,a.retained[t]+=o,i&&(a.cash[t]+=o)}function da(e,t,n){e.company.has(t)&&(e.company.col.cash[t]+=n)}var fa=(e,t)=>function(e){let t=e.company,n=t.col,r=e.good.col.base,i=Array.from({length:t.end},(e,t)=>({cash:n.cash[t],stock:0,transit:0,plant:0,goodwill:n.goodwill[t],bail:n.bail[t],assets:0,debt:n.debt[t],bonds:0,paidIn:n.paidIn[t],retained:n.retained[t],equity:n.paidIn[t]+n.retained[t]})),a=e.building,o=a.col,s=e.depot,c=e.home;for(let e=0;e<a.end;e++)a.alive[e]&&t.has(o.company[e])&&(i[o.company[e]].plant+=o.book[e]);for(let e=0;e<s.end;e++)s.alive[e]&&t.has(s.col.company[e])&&(i[s.col.company[e]].plant+=s.col.book[e]);for(let e=0;e<c.end;e++)c.alive[e]&&t.has(c.col.company[e])&&(i[c.col.company[e]].plant+=c.col.book[e]);let l=e.edge,u=l.col;for(let e=0;e<l.end;e++)l.alive[e]&&u.owner[e]>0&&t.has(u.owner[e]-1)&&(i[u.owner[e]-1].plant+=u.book[e]);let d=e.island;for(let e=0;e<d.end;e++)d.alive[e]&&t.has(d.col.company[e])&&(i[d.col.company[e]].plant+=d.col.book[e]);let f=e.camp;for(let e=0;e<f.end;e++)f.alive[e]&&t.has(f.col.company[e])&&(i[f.col.company[e]].plant+=f.col.book[e]);let p=e.stock,m=p.col;for(let e=0;e<p.end;e++){if(!p.alive[e])continue;let n=m.kind[e]===0?a.has(m.at[e])?o.company[m.at[e]]:-1:m.kind[e]===1&&s.has(m.at[e])?s.col.company[m.at[e]]:-1;n>=0&&t.has(n)&&(i[n].stock+=m.qty[e]*r[m.good[e]])}let h=e.cargo,g=h.col;for(let e=0;e<h.end;e++)h.alive[e]&&t.has(g.company[e])&&(i[g.company[e]].transit+=g.qty[e]*r[g.good[e]]);let _=e.bond;for(let e=0;e<_.end;e++)_.alive[e]&&t.has(_.col.company[e])&&(i[_.col.company[e]].bonds+=_.col.face[e]);for(let e of i)e.assets=e.cash+e.stock+e.transit+e.plant+e.goodwill+e.bail;return i}(e)[t],pa=(e,t)=>{let n=la.BASE_RATE+la.SPREAD[e.company.col.rating[t]]+mi(e,t,H.RATE)+Ei(e.company.col.hype[t]);return n>la.MIN_RATE?n:la.MIN_RATE},ma=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},ha={"company.borrow":(e,t)=>{let n=e.store,r=ma(t,`amount`);if(!n.company.has(t.actor))return`no such company`;if(!(r>0&&r<1/0))return`amount must be above 0`;let i=fa(n,t.actor),a=n.company.col;if(ia(n,t.actor,e.day))return`The bank lends nothing to a company in default, until day ${a.barred[t.actor]}.`;if(a.rating[t.actor]>=6)return`The bank lends nothing at ${la.GRADES[a.rating[t.actor]]}.`;let o=((e,t)=>la.LEND_MAX+mi(e,t,H.LEND))(n,t.actor);if(!(i.debt+i.bonds+r<=o*(i.assets+r)))return`The bank lends no more than ${Math.round(o*100)}% of assets.`;a.debt[t.actor]+=r,da(n,t.actor,r)},"company.repay":(e,t)=>{let n=e.store,r=ma(t,`amount`);if(!n.company.has(t.actor))return`no such company`;if(!(r>0&&r<1/0))return`amount must be above 0`;let i=n.company.col;if(r>i.debt[t.actor]*(1+1e-12))return`That is more than the debt.`;if(r>i.cash[t.actor])return`not enough cash`;let a=r<i.debt[t.actor]?r:i.debt[t.actor];i.debt[t.actor]-=a,da(n,t.actor,-a)}},ga={TRADE:.5,LATE:.2,MERIT:.9};function _a(e,t,n){let r=e.invoice,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.company[e]===t&&i.region[e]===n)return e;return-1}var va={BUILDING_STORE:5e6,DEPOT_KEEP:.5,DEPOT_COST:.05};function ya(e,t,n){if(t===0&&e.building.has(n)){let t=e.building.col,r=t.work[n]===1||t.work[n]===6?0:va.BUILDING_STORE*t.level[n];return{region:e.tile.col.region[t.tile[n]],company:t.company[n],cap:r}}return t===1&&e.depot.has(n)?{region:e.depot.col.region[n],company:e.depot.col.company[n],cap:e.depot.col.cap[n]}:null}function ba(e,t,n,r){let i=e.stock,a=i.col;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.kind[e]===t&&a.at[e]===n&&a.good[e]===r)return e;return-1}var xa=(e,t,n,r)=>{let i=ba(e,t,n,r);return i<0?0:e.stock.col.qty[i]};function Sa(e,t,n){let r=e.stock,i=r.col,a=0;for(let o=0;o<r.end;o++)r.alive[o]&&i.kind[o]===t&&i.at[o]===n&&(a+=i.qty[o]*e.good.col.base[i.good[o]]);return a}function Ca(e,t,n,r,i){let a=ya(e,t,n);return a?e.good.has(r)?i>0&&i<1/0?e.good.col.spoil[r]>=1?`this good cannot be stored`:Sa(e,t,n)+i*e.good.col.base[r]>a.cap*(1+1e-12)?`not enough room`:``:`amount must be above 0`:`no such good`:`no such building or depot`}function wa(e,t,n,r,i){let a=Ca(e,t,n,r,i);if(a)return a;let o=ba(e,t,n,r);return o<0&&(o=e.stock.add({kind:t,at:n,good:r})),e.stock.col.qty[o]+=i,``}function Ta(e,t,n,r,i){let a=ba(e,t,n,r);if(a<0||!(i>0))return 0;let o=e.stock.col,s=i<o.qty[a]?i:o.qty[a];return o.qty[a]-=s,s}function Ea(e,t,n){let r=e.stock,i=r.col,a=[];for(let e=0;e<r.end;e++)if(r.alive[e]&&i.kind[e]===t&&i.at[e]===n){if(i.qty[e]>0)return`empty its stores first`;a.push(e)}for(let e of a)r.remove(e);return``}var eo=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},to=(e,t,n,r)=>{let i=ya(e.store,n,r);return!i||i.company!==t.actor?`not your building or depot`:i};function no(e,t,n){let{at:r,goods:i}=go(e);return n<i?r[t*i+n]:-1}var ro={"depot.build":(e,t)=>{let{company:n,region:r,depot:i}=e.store,a=eo(t,`region`),o=eo(t,`cap`);if(!n.has(t.actor))return`no such company`;if(!r.has(a))return`no such region`;if(!(o>0&&o<1/0))return`room must be above 0`;let s=o*va.DEPOT_COST;if(n.col.cash[t.actor]<s)return`not enough cash`;da(e.store,t.actor,-s),i.add({company:t.actor,region:a,cap:o,book:s}),nn(e.store)},"depot.scrap":(e,t)=>{let n=eo(t,`depot`),r=to(e,t,1,n);if(typeof r==`string`)return r;let i=Ea(e.store,1,n);if(i)return i;ua(e.store,t.actor,`lost`,e.store.depot.col.book[n],!1),e.store.depot.remove(n),nn(e.store)},"stock.put":(e,t)=>{if(t.actor!==-1)return`only the game puts goods in`;let n=e.store,r=eo(t,`kind`),i=eo(t,`at`),a=eo(t,`good`),o=eo(t,`qty`),s=wa(n,r,i,a,o);if(s)return s;ua(n,ya(n,r,i).company,`other`,o*n.good.col.base[a],!1)},"stock.move":(e,t)=>{let n=e.store,r=eo(t,`fromKind`),i=eo(t,`from`),a=eo(t,`toKind`),o=eo(t,`to`),s=eo(t,`good`),c=eo(t,`qty`),l=to(e,t,r,i),u=to(e,t,a,o);if(typeof l==`string`)return l;if(typeof u==`string`)return u;if(r===a&&i===o)return`from and to are the same`;if(l.region!==u.region)return`both must be in one region`;if(!(c>0&&c<1/0))return`amount must be above 0`;if(xa(n,r,i,s)<c)return`not that much there`;let d=Ca(n,a,o,s,c);if(d)return d;Ta(n,r,i,s,c),wa(n,a,o,s,c)},"stock.sell":(e,t)=>{let n=e.store,r=eo(t,`kind`),i=eo(t,`at`),a=eo(t,`good`),o=eo(t,`qty`),s=to(e,t,r,i);if(typeof s==`string`)return s;if(!(o>0&&o<1/0))return`amount must be above 0`;let c=no(n,s.region,a);if(c<0)return`no market for that good here`;if(xa(n,r,i,a)<o)return`not that much there`;Ta(n,r,i,a,o),n.market.col.made[c]+=o,n.market.col.offer[c]+=o,lt(n,c,ut(n,ot.STORES),o,!0),ua(n,s.company,`sales`,function(e,t,n,r,i){let a=function(e,t){let n=e.region.col.courts[t];return ga.TRADE*ga.LATE*(1-(n<1?n>0?n:0:1))}(e,n);if(!(r>0))return r;let o=ga.TRADE*r,s=r*a,c=_a(e,t,n);c<0&&(c=e.invoice.add({company:t,region:n,billed:0,unpaid:0,lastBilled:0,lastUnpaid:0,owed:0,claimed:0}));let l=e.invoice.col;return l.billed[c]+=o,l.unpaid[c]+=s,l.owed[c]+=s,r-s}(n,s.company,s.region,o*n.market.col.price[c])),ua(n,s.company,`goods`,o*n.good.col.base[a],!1)},"stock.buy":(e,t)=>{let n=e.store,r=eo(t,`kind`),i=eo(t,`at`),a=eo(t,`good`),o=eo(t,`qty`),s=to(e,t,r,i);if(typeof s==`string`)return s;if(!(o>0&&o<1/0))return`amount must be above 0`;let c=no(n,s.region,a);if(c<0)return`no market for that good here`;if(o>n.market.col.offer[c])return`not that much on sale here today`;let l=o*n.market.col.price[c];if(n.company.col.cash[s.company]<l)return`not enough cash`;let u=Ca(n,r,i,a,o);if(u)return u;wa(n,r,i,a,o),n.market.col.used[c]+=o,n.market.col.offer[c]-=o,lt(n,c,ut(n,ot.STORES),o,!1);let d=o*n.good.col.base[a];da(n,s.company,-d),ua(n,s.company,`goods`,l-d)}},io=[`road`,`rail`,`sea`,`air`],ao={ROOM:[.2,.05,.01,.002],COST:[.07,.02,.01,.7],SPEED:[700,400,600,1/0],RESERVE:.25,CONGESTION:.15},oo={KM:[1e7,4e6],MOST:4};function so(e,t,n,r){let i=e.edge,a=i.col;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.owner[e]===0&&a.mode[e]===r&&(a.a[e]===t&&a.b[e]===n||a.a[e]===n&&a.b[e]===t))return e;return-1}var co=(e,t)=>e.edge.col.cap[t]*(1-e.edge.col.worn[t]),lo=(e,t)=>{let n=e.edge.col,r=co(e,t)-n.trade[t]-n.ship[t];return n.open[t]&&r>0?r:0},uo=(e,t,n)=>e.edge.col.owner[n]===0||e.edge.col.owner[n]===t+1;function fo(e,t,n,r,i,a=-1){let o=e.edge,s=o.col,c=e.region.end,l=Array.from({length:c},()=>[]);for(let n=0;n<o.end;n++)o.alive[n]&&s.mode[n]===t&&s.open[n]&&uo(e,a,n)&&lo(e,n)>=i*(1-1e-12)&&(l[s.a[n]].push(n),l[s.b[n]].push(n));let u=new Float64Array(c).fill(1/0),d=new Int32Array(c).fill(-1),f=new Uint8Array(c);for(u[n]=0;;){let e=-1;for(let t=0;t<c;t++)!f[t]&&u[t]<1/0&&(e<0||u[t]<u[e])&&(e=t);if(e<0||e===r)break;f[e]=1;for(let t of l[e]){let n=s.a[t]===e?s.b[t]:s.a[t],r=u[e]+s.km[t];r<u[n]&&(u[n]=r,d[n]=t)}}if(!(u[r]<1/0))return null;let p=[];for(let e=r;e!==n;){let t=d[e];p.push(t),e=s.a[t]===e?s.b[t]:s.a[t]}return{edges:p.reverse(),km:u[r]}}function po(e,t){let n=e.edge.col;if(n.mode[t]!==0||!(n.cap[t]>0))return 1;let r=co(e,t),i=r>0?(n.trade[t]+n.ship[t])/r:1,a=i*i;return 1+ao.CONGESTION*a*a}var mo=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},ho={"freight.ship":(e,t)=>{let n=e.store,r=mo(t,`fromKind`),i=mo(t,`from`),a=mo(t,`toKind`),o=mo(t,`to`),s=mo(t,`good`),c=mo(t,`qty`),l=t.args.mode===void 0,u=l?-1:mo(t,`mode`),d=ya(n,r,i),f=ya(n,a,o);if(!d||d.company!==t.actor||!f||f.company!==t.actor)return`not your building or depot`;if(!l&&!(Number.isInteger(u)&&u>=0&&u<io.length))return`mode must be road, rail, sea or air`;if(d.region===f.region)return`both are in one region: move it instead`;if(!(c>0&&c<1/0))return`amount must be above 0`;if(!n.good.has(s))return`no such good`;if(xa(n,r,i,s)<c)return`not that much there`;let p=c*n.good.col.base[s],m=Ca(n,a,o,s,c);if(m)return m;if(Sa(n,a,o)+function(e,t,n){let r=e.cargo,i=r.col,a=0;for(let o=0;o<r.end;o++)r.alive[o]&&i.toKind[o]===t&&i.to[o]===n&&(a+=i.qty[o]*e.good.col.base[i.good[o]]);return a}(n,a,o)+p>f.cap*(1+1e-12))return`not enough room with what is on its way`;let h,g,_,v=0,y=u;if(l){let r=pn.route(n,t.actor,d.region,f.region,p,e.day);if(!r)return pn.anyWay(n,t.actor,d.region,f.region,e.day)?`every way there is full this month`:`no way goes there`;({edges:h,km:g,changes:v,first:y}=r),_=p*r.cost}else{let e=fo(n,u,d.region,f.region,p,t.actor);if(!e)return fo(n,u,d.region,f.region,0,t.actor)?`the ${io[u]} is full this month`:`no ${io[u]} goes there`;({edges:h,km:g}=e),_=p*ao.COST[u]*g/1e3}let b=function(e,t,n,r,i){let a=new Map,{parts:o}=Ct(e,t,n);for(let t of r)for(let[r,s]of o.get(t)??[])e.contract.col.company[r]!==n&&a.set(r,(a.get(r)??0)+s*i);return a}(n,e.day,t.actor,h,p);if(!l)for(let e of b.values())_+=e;if(!n.company.has(t.actor)||n.company.col.cash[t.actor]<_)return`not enough cash`;ua(n,t.actor,`freight`,_);for(let[e,t]of b)ua(n,n.contract.col.company[e],`sales`,t),n.contract.col.fees[e]+=t;Ta(n,r,i,s,c);let x=function(e,t,n){let r=e.edge.col,i=n*Tt.DAYS;for(let n of t)i+=r.km[n]/ao.SPEED[r.mode[n]]*po(e,n);let a=Math.ceil(i-1e-9);return a>1?a:1}(n,h,v);for(let e of h)n.edge.col.ship[e]+=p,rn(n,e);(function(e,t,n,r){let i=e.edge.col,a=e.region.col,o=e.gov,s=e.haul,c=s.col,l=null;for(let e of n)if(i.owner[e]===0&&i.mode[e]===0){if(!l){l=new Map;for(let e=0;e<s.end;e++)s.alive[e]&&c.company[e]===t&&l.set(c.gov[e],e)}for(let n of[i.a[e],i.b[e]])for(let e=a.govCity[n];e!==65535&&o.has(e);e=o.col.parent[e]){let n=l.get(e);n===void 0&&(n=s.add({company:t,gov:e}),l.set(e,n)),c.ship[n]+=r/2}}})(n,t.actor,h,p),n.cargo.add({company:t.actor,good:s,qty:c,toKind:a,to:o,toRegion:f.region,mode:y,km:g,arrive:e.day+x})},"line.build":(e,t)=>{let n=e.store,r=mo(t,`a`),i=mo(t,`b`),a=mo(t,`mode`),o=mo(t,`weight`),s=n.region;if(!n.company.has(t.actor))return`no such company`;if(!s.has(r)||!s.has(i)||r===i)return`a line joins two regions`;if(a!==0&&a!==1)return`a private line is a road or a railway`;if(!(o>0&&o<=oo.MOST))return`weight must be above 0 and at most ${oo.MOST}`;let c=so(n,r,i,a),l=so(n,r,i,+(a===0));if(c<0&&l<0)return`no public road or railway joins these regions to build along`;let u=n.edge.col.km[c>=0?c:l],d=oo.KM[a]*o*u;if(n.company.col.cash[t.actor]<d)return`not enough cash`;da(n,t.actor,-d);let f=n.edge,p=f.col,m=o*ao.ROOM[a]*function(e){let t=e.market,n=t.col,r=0;for(let e=0;e<t.end;e++)t.alive[e]&&(r+=n.size[e]*n.base[e]);return e.region.size?r/e.region.size:0}(n),h=function(e,t,n,r,i){let a=e.edge,o=a.col;for(let e=0;e<a.end;e++)if(a.alive[e]&&o.owner[e]===t+1&&o.mode[e]===i&&(o.a[e]===n&&o.b[e]===r||o.a[e]===r&&o.b[e]===n))return e;return-1}(n,t.actor,r,i,a);h>=0?(p.cap[h]+=m,p.book[h]+=d):f.add({a:r,b:i,mode:a,km:u,cap:m,open:1,owner:t.actor+1,book:d}),nn(n)},"line.scrap":(e,t)=>{let n=e.store,r=mo(t,`edge`);if(!n.edge.has(r)||n.edge.col.owner[r]!==t.actor+1||t.actor<0)return`not your line`;ua(n,t.actor,`lost`,n.edge.col.book[r],!1),n.edge.remove(r),nn(n)},"edge.open":(e,t)=>{let n=e.store,r=mo(t,`edge`),i=mo(t,`open`);if(t.actor!==-1)return`only the game opens and closes freight routes`;if(!n.edge.has(r))return`no such route`;if(n.edge.col.owner[r]!==0)return`a private line is its owner's`;if(i!==0&&i!==1)return`open must be 0 or 1`;if(n.edge.col.open[r]=i,nn(n),n.edge.col.mode[r]!==0)return;let a=n.lane,o=n.edge.col.a[r],s=n.edge.col.b[r];for(let e=0;e<a.end;e++)a.alive[e]&&(a.col.a[e]===o&&a.col.b[e]===s||a.col.a[e]===s&&a.col.b[e]===o)&&(a.col.open[e]=i)}};function go(e){let t=e.market,n=t.col,r=0;for(let e=0;e<t.end;e++)t.alive[e]&&n.good[e]+1>r&&(r=n.good[e]+1);let i=new Int32Array(e.region.end*r).fill(-1);for(let e=0;e<t.end;e++)t.alive[e]&&(i[n.region[e]*r+n.good[e]]=e);return{at:i,goods:r}}var _o={KINDS:[{id:`bribe`,real:!0,weight:.1,keep:.98},{id:`offer`,real:!0,weight:1,keep:.97},{id:`talked`,real:!0,weight:1,keep:.97},{id:`extortion`,real:!0,weight:.1,keep:.95},{id:`lobbying`,real:!1,weight:.05,keep:.9},{id:`campaign`,real:!1,weight:.05,keep:.9},{id:`exemption`,real:!1,weight:.05,keep:.9},{id:`hiring`,real:!1,weight:.05,keep:.9},{id:`seizure`,real:!0,weight:1,keep:.97},{id:`tip`,real:!1,weight:.05,keep:.9}],FLOOR:.001},vo=365;function yo(e,t,n,r,i,a=1){let o=_o.KINDS.findIndex(e=>e.id===r),s=_o.KINDS[o].weight*a;if(!(s>0)||!e.gov.has(n)||!e.company.has(t))return;let c=e.evidence,l=c.col,u=Math.floor(i/vo);for(let e=0;e<c.end;e++)if(c.alive[e]&&l.company[e]===t&&l.gov[e]===n&&l.kind[e]===o&&l.year[e]===u){l.on[e]!==i&&(l.on[e]=i,l.fresh[e]=0),l.left[e]+=s,l.strength[e]+=s,l.fresh[e]+=s;return}c.add({company:t,gov:n,kind:o,year:u,made:i,left:s,strength:s,fresh:s,on:i})}var bo=[{id:`income`,power:`tax_income`,rate:`rateIncome`,got:`gotIncome`,paid:`paidIncome`,text:`Income tax, on pay`},{id:`profit`,power:`tax_profit`,rate:`rateProfit`,got:`gotProfit`,paid:`paidProfit`,text:`Profit tax, on what companies earn`},{id:`property`,power:`tax_property`,rate:`rateProperty`,got:`gotProperty`,paid:`paidProperty`,text:`Property tax, on homes`},{id:`sales`,power:`tax_sales`,rate:`rateSales`,got:`gotSales`,paid:`paidSales`,text:`Sales tax, on what people buy`},{id:`border`,power:`tax_border`,rate:`rateBorder`,got:`gotBorder`,paid:`paidBorder`,text:`Border tax, on what comes in from abroad`}],xo={OPEN:0,ACTIVE:1,FAILED:2,ENDED:3},So={spend:[.92,.95],imported:[.11,.2],homeValue:[9e4,15e3]},Co=(e,t,n)=>et(e,t,Ee(e.region.col.country[t],bo[n].power));at.findIndex(e=>e.id===`ports`),So.imported,B.indexOf(`goods`),B.indexOf(`food`),B.indexOf(`health`);var wo={YEARS:20,YEAR:365,ASK:5e4},To={BUILDING:0,UNIT:1,OUTPUT:2,CAPITAL:3,RESEARCH:4};function Eo(e,t,n){let r=e.research,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.company[e]===t&&i.tech[e]===n)return e;return-1}var es=(e,t,n)=>{let r=Eo(e,t,n);return r>=0&&e.research.col.held[r]===1};function ts(e,t){let n=new Uint8Array(e.tech.end),r=e.research,i=r.col;for(let e=0;e<r.end;e++)r.alive[e]&&i.company[e]===t&&i.held[e]&&(n[i.tech[e]]=1);return n}function ns(e,t){let n=e.patent,r=n.col;for(let i=0;i<n.end;i++)if(n.alive[i]&&r.tech[i]===t&&e.company.has(r.company[i]))return i;return-1}function rs(e,t,n){let r=e.licence,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.company[e]===t&&i.tech[e]===n)return e;return-1}function is(e,t,n){let r=ns(e,n);return r>=0&&e.patent.col.company[r]!==t&&rs(e,t,n)<0}var as=e=>`$${String(Math.ceil(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}`;function os(e,t,n,r=0){let i=e.techfx,a=i.col;if(!i.size||!e.research.size)return 0;let o=function(e,t){let n=ts(e,t);if(!e.patent.size)return n;let r=e.patent,i=r.col;for(let a=0;a<r.end;a++)r.alive[a]&&n[i.tech[a]]&&is(e,t,i.tech[a])&&(n[i.tech[a]]=0);return n}(e,t),s=0;for(let e=0;e<i.end;e++)i.alive[e]&&a.kind[e]===n&&(n===To.RESEARCH||a.target[e]===r)&&o[a.tech[e]]&&(s+=a.value[e]);return s}function ss(e,t,n,r){let i=Eo(e,t,n);if(i<0&&(i=e.research.add({company:t,tech:n})),e.research.col.held[i]=1,e.research.col.points[i]=e.tech.col.cost[n],e.company.col.studying[t]===n+1&&(e.company.col.studying[t]=0),ns(e,n)>=0)return;let a=e.research,o=a.col;for(let r=0;r<a.end;r++)if(a.alive[r]&&o.tech[r]===n&&o.held[r]&&o.company[r]!==t&&e.company.has(o.company[r]))return;e.patent.add({tech:n,company:t,ends:r+wo.YEARS*wo.YEAR,ask:e.tech.col.cost[n]*wo.ASK})}var cs=(e,t)=>typeof e.args[t]==`number`?e.args[t]:NaN,ls={"research.study":(e,t)=>{let n=e.store,r=cs(t,`tech`),i=function(e,t,n){if(!e.company.has(t))return`no such company`;if(!(Number.isInteger(n)&&n>=0&&n<e.tech.end))return`no such technology`;let r=ts(e,t);if(r[n])return`The company already holds it.`;let i=e.techneed,a=i.col;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.tech[e]===n&&!r[a.need[e]])return`It needs another technology first.`;return``}(n,t.actor,r);if(i)return i;n.company.col.studying[t.actor]=r+1},"research.stop":(e,t)=>{if(!e.store.company.has(t.actor))return`no such company`;e.store.company.col.studying[t.actor]=0},"research.grant":(e,t)=>{let n=e.store,r=cs(t,`company`),i=cs(t,`tech`);if(t.actor!==-1)return`only the game grants technologies`;if(!n.company.has(r))return`no such company`;if(!(Number.isInteger(i)&&i>=0&&i<n.tech.end))return`no such technology`;ss(n,r,i,e.day)},"patent.ask":(e,t)=>{let n=e.store,r=cs(t,`tech`),i=cs(t,`ask`);if(!n.company.has(t.actor))return`no such company`;let a=Number.isInteger(r)&&r>=0&&r<n.tech.end?ns(n,r):-1;if(a<0||n.patent.col.company[a]!==t.actor)return`The company holds no patent on it.`;if(!(i===-1||i>=0&&i<1/0))return`ask must be 0 or more, or -1 for none`;n.patent.col.ask[a]=i},"licence.buy":(e,t)=>{let n=e.store,r=t.actor,i=cs(t,`tech`),a=cs(t,`price`);if(!n.company.has(r))return`no such company`;if(!(Number.isInteger(i)&&i>=0&&i<n.tech.end))return`no such technology`;let o=ns(n,i);if(o<0)return`No one holds a patent on it.`;let s=n.patent.col,c=s.company[o],l=s.ask[o];if(c===r)return`The company holds the patent itself.`;if(rs(n,r,i)>=0)return`The company already holds a licence.`;if(l<0)return`The patent holder licenses it to no one.`;if(!(a>=l))return`The patent holder licenses it for no less than ${as(l)}.`;if(n.company.col.cash[r]<l)return`not enough cash`;ua(n,r,`other`,-l),ua(n,c,`other`,l),n.licence.add({tech:i,company:r}),es(n,r,i)||ss(n,r,i,e.day)}},us={PAY:256},ds={NONE:0,FULL:1,SHUT:2,NO_CASH:3,CASH:4,STOCK:5,MARKET:6,POWER:7,STREET:8},fs={MAX:5,JOBS:[0,1,1.74,2.41,3.03,3.62],CAPITAL:[0,1,1.8,2.54,3.25,3.93]};function ps(e){let t=Array.from({length:e.btype.end},()=>({inputs:[],outputs:[]})),n=e.recipe,r=n.col;for(let i=0;i<n.end;i++)n.alive[i]&&e.btype.has(r.type[i])&&(r.qty[i]<0?t[r.type[i]].inputs.push([r.good[i],-r.qty[i]]):r.qty[i]>0&&t[r.type[i]].outputs.push([r.good[i],r.qty[i]]));return t}function ms(e,t,n,r){let i=function(e,t,n){let r=e.btype.col;return n===1?{jobs:r.autoJobs[t],capital:r.autoCapital[t]}:n===2?{jobs:r.robotJobs[t],capital:r.robotCapital[t]}:{jobs:r.jobs[t],capital:r.capital[t]}}(e,t,n);return{jobs:i.jobs*fs.JOBS[r],capital:i.capital*fs.CAPITAL[r]}}function hs(e,t,n){if(!e.btype.end)return{why:``,grade:1};if(!e.btype.has(n))return{why:`no such building type`,grade:0};if(!e.btype.col.site[n])return{why:``,grade:1};let r=function(e,t,n){let r=e.deposit,i=r.col,a=0;for(let e=0;e<r.end;e++)r.alive[e]&&i.tile[e]===t&&i.type[e]===n&&i.grade[e]>a&&(a=i.grade[e]);return a}(e,t,n);return r>0?{why:``,grade:r}:{why:`This tile has no deposit for it.`,grade:0}}at.findIndex(e=>e.id===`tax_office`);var gs={RACES:[`executive`,`legislature`,`media`],SIDES:[`for`,`against`],CAP:.1,HALF:20,MEDIA:.5,KEEP:365},_s={OPEN:0,COUNTED:1},vs=`SOURCES.md: US state calendars (G1.34)`,ys=`SOURCES.md: Mexico state calendars (G1.35)`,bs=`SOURCES.md: Mexico local calendars (G1.35)`,xs=(e,t)=>({share:1,from:t,gaps:[e]}),Ss=(e,t,n)=>[{share:.5,from:t,gaps:[e]},{share:.5,from:n,gaps:[e]}],Cs=(e,...t)=>({id:`lower`,text:e,groups:t}),ws=(e,...t)=>({id:`upper`,text:e,groups:t}),Ts=`AL.AK.AZ.AR.CA.CO.CT.FL.GA.HI.ID.IL.IA.KS.ME.MD.MA.MI.MN.NE.NV.NM.NY.OH.OK.OR.PA.RI.SC.SD.TN.TX.WI.WY`.split(`.`),Es=[`DE`,`IN`,`MO`,`MT`,`NC`,`ND`,`UT`,`WA`,`WV`],ec=[`AZ`,`CT`,`GA`,`ID`,`ME`,`MA`,`NH`,`NY`,`NC`,`RI`,`SD`,`VT`],tc=[`AR`,`DE`,`FL`,`HI`,`TX`],nc=e=>{let t=e===`NE`||e===`DC`?null:ec.includes(e)?[xs(2,2024)]:[`KS`,`NM`,`SC`].includes(e)?[xs(4,2024)]:[`AL`,`MD`,`MI`].includes(e)?[xs(4,2026)]:e===`LA`||e===`MS`?[xs(4,2023)]:e===`VA`?[xs(4,2027)]:e===`MN`?[{share:1,from:2022,gaps:[4,4,2]}]:e===`NJ`?[{share:1,from:2023,gaps:[4,4,2]}]:e===`IL`?[{share:1/3,from:2022,gaps:[2,4,4]},{share:1/3,from:2022,gaps:[4,2,4]},{share:1/3,from:2022,gaps:[4,4,2]}]:tc.includes(e)?[{share:.5,from:2022,gaps:[2,4,4]},{share:.5,from:2022,gaps:[4,4,2]}]:Ss(4,2024,2026),n=(e=>e===`NH`||e===`VT`?{from:2024,gaps:[2]}:Ts.includes(e)||e===`DC`?{from:2026,gaps:[4]}:Es.includes(e)?{from:2024,gaps:[4]}:e===`VA`||e===`NJ`?{from:2025,gaps:[4]}:e===`KY`||e===`LA`||e===`MS`?{from:2023,gaps:[4]}:(()=>{throw Error(`no governor calendar for US-${e}`)})())(e);return{id:`US-${e}`,rule:e===`LA`?`nov_sat3`:`nov`,exec:{text:e===`DC`?`Mayor`:`Governor`,...n},chambers:[Cs(e===`NE`?`Legislature`:e===`DC`?`Council`:`House`,...e===`NJ`||e===`VA`?[xs(2,2025)]:e===`AL`||e===`MD`?[xs(4,2026)]:e===`LA`||e===`MS`?[xs(4,2023)]:e===`ND`||e===`NE`||e===`DC`?Ss(4,2024,2026):[xs(2,2024)]),...t?[ws(`Senate`,...t)]:[]],source:vs}},rc=[...Ts,...Es,`NH`,`VT`,`VA`,`NJ`,`KY`,`LA`,`MS`,`DC`],ic={};for(let e of[`DIF`,`CHP`,`GUA`,`JAL`,`MOR`,`PUE`,`TAB`,`VER`,`YUC`])ic[e]=2024;for(let e of[`BCN`,`BCS`,`CAM`,`CHH`,`COL`,`GRO`,`MIC`,`NAY`,`NLE`,`QUE`,`SLP`,`SIN`,`SON`,`TLA`,`ZAC`])ic[e]=2021;for(let e of[`AGU`,`DUR`,`HID`,`OAX`,`ROO`,`TAM`])ic[e]=2022;for(let e of[`COA`,`MEX`])ic[e]=2023;ic.AGU=2021,ic.ROO=2021;var ac=e=>({id:`MX-${e}`,rule:`june`,exec:{text:e===`DIF`?`Head of Government`:`Governor`,from:ic[e],gaps:[6]},chambers:[Cs(`Congress`,xs(3,e===`COA`?2023:2024))],source:ys}),oc=e=>{let[t,n]=e===`VER`?[4,2025]:e===`DUR`?[3,2025]:[3,2024];return{id:`MX-${e} city`,rule:`june`,exec:{text:e===`DIF`?`Mayor of the borough`:`Municipal president`,from:n,gaps:[t]},chambers:[Cs(`Council`,xs(t,n))],source:bs}},sc=[{id:`US`,rule:`nov`,exec:{text:`President`,from:2024,gaps:[4]},chambers:[Cs(`House`,xs(2,2024)),ws(`Senate`,{share:.33,from:2024,gaps:[6]},{share:.33,from:2026,gaps:[6]},{share:.34,from:2028,gaps:[6]})],source:`SOURCES.md: US federal calendar (G1.34)`},{id:`MX`,rule:`june`,exec:{text:`President`,from:2024,gaps:[6]},chambers:[Cs(`Chamber of Deputies`,xs(3,2024)),ws(`Senate`,xs(6,2024))],source:`SOURCES.md: Mexico federal calendar (G1.35)`},{id:`US state`,rule:`nov`,exec:{text:`Governor`,from:2026,gaps:[4]},chambers:[Cs(`House`,xs(2,2024)),ws(`Senate`,...Ss(4,2024,2026))],source:vs},{id:`MX state`,rule:`june`,exec:{text:`Governor`,from:2024,gaps:[6]},chambers:[Cs(`Congress`,xs(3,2024))],source:ys},{id:`US city`,rule:`nov`,exec:{text:`Mayor`,from:2026,gaps:[4]},chambers:[Cs(`Council`,...Ss(4,2024,2026))],source:`SOURCES.md: US local default (G1.34)`},oc(`*`),...rc.map(nc),...Object.keys(ic).map(ac),...Object.keys(ic).map(oc)];function cc(e,t){let n=e.gaps.reduce((e,t)=>e+t,0),r=e.from+Math.floor((t-e.from)/n)*n;for(let n=0;r<=t;n++){if(r===t)return!0;r+=e.gaps[n%e.gaps.length]}return!1}var lc=[[{id:`commonwealth`,name:`Commonwealth Party`,share:.46},{id:`frontier`,name:`Frontier Party`,share:.46},{id:`harbor`,name:`Harbor Party`,share:.08}],[{id:`raiz`,name:`Partido Raíz`,share:.5},{id:`frente`,name:`Frente Cívico`,share:.3},{id:`norte`,name:`Fuerza Norte`,share:.2}]],uc=[{id:`honest`,name:`Honest`},{id:`corrupt`,name:`Corrupt`},{id:`bold`,name:`Bold`},{id:`cautious`,name:`Cautious`},{id:`charismatic`,name:`Charismatic`},{id:`aloof`,name:`Aloof`},{id:`reformer`,name:`Reformer`},{id:`traditionalist`,name:`Traditionalist`},{id:`frugal`,name:`Frugal`},{id:`lavish`,name:`Lavish`},{id:`hardliner`,name:`Hardliner`},{id:`conciliator`,name:`Conciliator`}],dc={LAND:25,NUISANCE:50,CROWD:2,ANGER:.5,JOBS:30,LEADER:10,REFUSE:50},fc=1<<uc.findIndex(e=>e.id===`cautious`),pc=1<<uc.findIndex(e=>e.id===`bold`);function mc(e,t){let n=e.building,r=n.col,i=0,a=0;for(let o=0;o<n.end;o++)n.alive[o]&&r.tile[o]===t&&(i++,e.btype.has(r.type[o])&&(a+=e.btype.col.nuisance[r.type[o]]*r.level[o]));return{count:i,nuisance:a}}function hc(e,t,n,r,i=-1){let a=e.tile.col.region[t],o=e.region.col,s=e.btype.has(n)?e.btype.col.nuisance[n]:0,c=e.btype.has(n)?ms(e,n,r,1).jobs:0,l=o.seeking[a],u=l>0?c/l<1?c/l:1:0,d=o.govCity[a],f=e.gov.has(d)?e.gov.col.leaderTraits[d]:0,p=i>=0?yr(function(e,t,n){let r=e.street,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.company[e]===t&&i.region[e]===n)return i.stance[e];return 0}(e,i,a))+0:0,m=[{what:`what it is`,points:dc.NUISANCE*s},{what:`plants already on this tile`,points:dc.CROWD*mc(e,t).nuisance},{what:`anger in the town`,points:dc.ANGER*function(e,t){let n=e.mood,r=n.col,i=e.region.col,a=0,o=0;for(let e=0;e<n.end;e++){if(!n.alive[e]||r.region[e]!==t)continue;let s=i[be[r.cls[e]]][t];a+=r.anger[e]*s,o+=s}return o>0?a/o:0}(e,a)},{what:`its jobs`,points:-dc.JOBS*u},{what:`a cautious mayor`,points:f&fc?dc.LEADER:0},{what:`a bold mayor`,points:f&pc?-dc.LEADER:0},{what:p>0?`the town against it`:`the town on its side`,points:p}],h=m.reduce((e,t)=>e+t.points,0);return{oppose:h<0?0:h>100?100:h,parts:m}}var gc=e=>`${e<0?`-`:`+`}${Math.round(e<0?-e:e)}`;function _c(e,t,n,r,i=-1){let a=mc(e,t);if(a.count>=dc.LAND)return`No land is left on this tile: ${a.count} buildings stand on it, and it holds ${dc.LAND}.`;let o=hc(e,t,n,r,i);if(!(Math.round(o.oppose)>dc.REFUSE))return``;let s=o.parts.filter(e=>Math.round(e.points)!==0).map(e=>`${e.what} ${gc(e.points)}`).join(`, `);return`The city refuses a permit: ${Math.round(o.oppose)}% of its people oppose it, and it refuses above ${dc.REFUSE}%. Points: ${s}.`}var vc={LEAD:7,DAYS:[[1e8,180],[1e9,365],[1e10,730],[1/0,1095]],RETOOL:.05,MOTHBALL:.01,REOPEN:.05,DEMOLISH:.05,MOTHBALL_DAYS:30,REOPEN_DAYS:90,DEMOLISH_DAYS:60,CREW:.3,CREW_LOCAL:.02,HOUSING_BED:5e4},yc={NONE:0,BUILD:1,EXPAND:2,RETOOL:3,MOTHBALL:4,REOPEN:5,DEMOLISH:6},bc=[`none`,`build`,`expand`,`retool`,`mothball`,`reopen`,`demolish`],xc=e=>({why:e,cost:0,start:0,end:0});function Sc(e,t,n){let r=e.btype.has(t)?ms(e,t,n,1).capital:0;for(let[e,t]of vc.DAYS)if(r<e)return t;return vc.DAYS[vc.DAYS.length-1][1]}var Cc=(e,t,n,r)=>e.btype.has(t)?ms(e,t,n,r).capital:0;function wc(e,t,n,r,i=!0){let a=e.store,o=a.building,s=o.col,c=e=>typeof r[e]==`number`?r[e]:NaN,l=(t,n)=>({why:``,cost:t,start:e.day+vc.LEAD,end:e.day+vc.LEAD+n});if(!a.company.has(t))return xc(`no such company`);if(n===`build`){let e=c(`type`),n=c(`tile`),s=r.method===void 0?0:c(`method`);if(!a.tile.has(n))return xc(`no such tile`);if(!Number.isInteger(e)||e<0||e>=65535)return xc(`no such building type`);if(s!==0&&s!==1&&s!==2)return xc(`no such method`);let u=hs(a,n,e);if(u.why)return xc(u.why);if(o.size>=o.capacity)return xc(`too many buildings`);let d=i?function(e,t,n){let r=e.techfx,i=r.col,a=!1,o=-1;for(let s=0;s<r.end;s++)if(r.alive[s]&&i.kind[s]===To.BUILDING&&i.target[s]===n){if(es(e,t,i.tech[s])){if(!is(e,t,i.tech[s]))return``;o=i.tech[s]}a=!0}return o>=0?function(e,t){let n=ns(e,t),r=e.patent.col,i=yn(r.ends[n]).year;return r.ask[n]<0?`Another company holds the patent until ${i} and licenses it to no one.`:`Another company holds the patent until ${i}. A licence costs ${as(r.ask[n])}.`}(e,o):a?`The company must research a technology before it can build this.`:``}(a,t,e)||_c(a,n,e,s,t):``;return d?xc(d):l(Cc(a,e,s,1)*(1-os(a,t,To.CAPITAL,e))*mi(a,t,H.CAPITAL,e),Sc(a,e,s))}let u=c(`building`);if(!o.has(u)||s.company[u]!==t)return xc(`not your building`);if(s.work[u]!==yc.NONE)return xc(`It already has work ordered: ${bc[s.work[u]]}, done on day ${s.workEnd[u]}.`);let d=s.type[u],f=s.method[u],p=s.level[u],m=Cc(a,d,f,p),h=Sc(a,d,f),g=s.shut[u]===1;switch(n){case`expand`:return g?xc(`It is mothballed. Reopen it first.`):p>=fs.MAX?xc(`It is at the largest size, level ${fs.MAX}.`):l((Cc(a,d,f,p+1)-m)*(1-os(a,t,To.CAPITAL,d))*mi(a,t,H.CAPITAL,d),Math.round(h/2));case`retool`:{let e=c(`method`);if(e!==0&&e!==1&&e!==2)return xc(`no such method`);if(e===f)return xc(`It already uses that method.`);if(g)return xc(`It is mothballed. Reopen it first.`);let t=Cc(a,d,e,p);return l((t>m?t-m:0)+vc.RETOOL*t,Math.round(h/4))}case`mothball`:return g?xc(`It is already mothballed.`):l(vc.MOTHBALL*m,vc.MOTHBALL_DAYS);case`reopen`:return g?l(vc.REOPEN*m,vc.REOPEN_DAYS):xc(`It is not mothballed.`);case`demolish`:return Sa(a,0,u)>0?xc(`empty its stores first`):l(vc.DEMOLISH*m,vc.DEMOLISH_DAYS)}return xc(`no such action`)}var Tc={build:yc.BUILD,expand:yc.EXPAND,retool:yc.RETOOL,mothball:yc.MOTHBALL,reopen:yc.REOPEN,demolish:yc.DEMOLISH};function Ec(e){return(t,n)=>{let r=wc(t,n.actor,e,n.args);if(r.why)return r.why;let i=t.store,a=i.company.col.cash[n.actor];if(r.cost>a)return`That costs $${Math.round(r.cost)}; the company has $${Math.round(a>0?a:0)}.`;da(i,n.actor,-r.cost);let o={work:Tc[e],workStart:r.start,workEnd:r.end,workCost:r.cost};if(e===`build`){let e=n.args.type,t=n.args.tile,a=typeof n.args.method==`number`?n.args.method:0;i.building.add({type:e,tile:t,company:n.actor,method:a,level:1,condition:1,grade:hs(i,t,e).grade,shut:1,...o,book:r.cost});return}let s=n.args.building,c=i.building.col;c.book[s]+=r.cost,c.work[s]=o.work,c.workStart[s]=o.workStart,c.workEnd[s]=o.workEnd,c.workCost[s]=o.workCost,c.workTo[s]=e===`retool`?n.args.method:0}}var el={"building.build":Ec(`build`),"building.upgrade":Ec(`expand`),"building.method":Ec(`retool`),"building.mothball":Ec(`mothball`),"building.reopen":Ec(`reopen`),"building.demolish":Ec(`demolish`),"building.undo":(e,t)=>{let n=e.store,r=n.building,i=r.col,a=typeof t.args.building==`number`?t.args.building:NaN;if(!r.has(a)||i.company[a]!==t.actor)return`not your building`;if(i.work[a]===yc.NONE)return`It has no work ordered.`;if(e.day>=i.workStart[a])return`The work has started. It can no longer be undone.`;if(i.work[a]===yc.BUILD){let e=Ea(n,0,a);if(e)return e}da(n,t.actor,i.workCost[a]),i.book[a]=function(e,t,n,r){let i=n-r;return i>=0?i:(ua(e,t,`other`,-i,!1),0)}(n,t.actor,i.book[a],i.workCost[a]),i.work[a]===yc.BUILD?(ua(n,t.actor,`lost`,i.book[a],!1),r.remove(a)):(i.work[a]=yc.NONE,i.workTo[a]=0,i.workStart[a]=0,i.workEnd[a]=0,i.workCost[a]=0,i.workDone[a]=0)},"housing.build":(e,t)=>{let n=e.store,r=typeof t.args.region==`number`?t.args.region:NaN,i=typeof t.args.beds==`number`?t.args.beds:NaN;if(!n.company.has(t.actor))return`no such company`;if(!n.region.has(r))return`no such region`;if(!(Number.isInteger(i)&&i>0))return`beds must be a whole number above 0`;if(n.home.size>=n.home.capacity)return`too many homes`;let a=i*vc.HOUSING_BED,o=n.company.col.cash[t.actor];if(a>o)return`That costs $${Math.round(a)}; the company has $${Math.round(o>0?o:0)}.`;da(n,t.actor,-a),n.home.add({company:t.actor,region:r,beds:i,book:a})},"housing.scrap":(e,t)=>{let n=e.store,r=typeof t.args.home==`number`?t.args.home:NaN;if(!n.home.has(r)||n.home.col.company[r]!==t.actor)return`not your housing`;ua(n,t.actor,`lost`,n.home.col.book[r],!1),n.home.remove(r)},"building.grant":(e,t)=>{let n=e.store,r=typeof t.args.company==`number`?t.args.company:NaN,i=t.args.method===void 0?0:t.args.method,a=t.args.level===void 0?1:t.args.level;if(t.actor!==-1)return`only the game grants buildings`;if(!n.company.has(r))return`no such company`;if(i!==0&&i!==1&&i!==2)return`no such method`;if(!(Number.isInteger(a)&&a>=1&&a<=fs.MAX))return`no such level`;let o=wc(e,r,`build`,t.args,!1);if(o.why)return o.why;let s=t.args.type,c=t.args.tile;n.building.add({type:s,tile:c,company:r,method:i,level:a,condition:1,grade:hs(n,c,s).grade})}},tl=[{id:`tax_income`,power:`tax_income`,law:`lawTaxIncome`,fields:{rateIncome:0},text:`Income tax`},{id:`tax_profit`,power:`tax_profit`,law:`lawTaxProfit`,fields:{rateProfit:0},text:`Profit tax`},{id:`tax_property`,power:`tax_property`,law:`lawTaxProperty`,fields:{rateProperty:0},text:`Property tax`},{id:`tax_sales`,power:`tax_sales`,law:`lawTaxSales`,fields:{rateSales:0},text:`Sales tax`},{id:`tax_border`,power:`tax_border`,law:`lawTaxBorder`,fields:{rateBorder:0},text:`Border tax`},{id:`labour`,power:`labour_law`,law:`lawLabour`,fields:{minWage:0,unions:0},text:`Labour`},{id:`arms`,power:`arms_law`,law:`lawArms`,fields:{armsOwn:0,armsSell:0},text:`Arms`},{id:`monopoly`,power:`competition_law`,law:`lawMonopoly`,fields:{monopolyCap:1},text:`Monopoly`},{id:`contracting`,power:null,law:`lawContracting`,fields:{contractPrivate:0},text:`Public contracts`}],nl=e=>tl.find(t=>t.id===e);function rl(e,t,n,r=Te){let i=nl(n);return!i||!e.gov.has(t)?!1:i.power===null||!!r[e.gov.col.country[t]]?.[e.gov.col.layer[t]]?.includes(i.power)}at.findIndex(e=>e.id===`police`),at.findIndex(e=>e.id===`courts`);var il=[`loss`,`reopen`,`expand`,`reserve`,`wage`];function al(e,t,n=ps(e)){let r=e.building.col;return ol(e,r.type[t],e.tile.col.region[r.tile[t]],r.method[t],r.level[t],r.grade[t],n)}function ol(e,t,n,r,i,a,o=ps(e),s=go(e)){if(!e.btype.has(t))return{margin:0,ret:0};let{at:c,goods:l}=s,u=e.market.col,d=e.good.col.base,f=i*a,p=ms(e,t,r,i),m=e=>{let t=e<l?c[n*l+e]:-1;return t<0?-1:u.price[t]},h=-p.jobs*us.PAY;for(let[e,n]of o[t].outputs){let t=m(e);t>0&&(h+=n*f*t)}for(let[e,n]of o[t].inputs){let t=m(e);h-=n*f*(t<0?d[e]:t)}return{margin:h,ret:p.capital>0?h*365/p.capital:0}}var sl=(e,t,n=NaN)=>{let r=e.args[t];return r===void 0?n:typeof r==`number`?r:NaN};function cl(e,t,n){let r=e.division.col,i=sl(n,`salary`,r.salary[t]);if(!(i>=0&&i<1/0))return`salary must be zero or more`;let a=il.map(e=>sl(n,e,r[e][t]));return a.some(e=>!(e>=0&&e<1/0))?`${il.join(`, `)} must each be zero or more`:!Number.isInteger(a[0])||a[0]>255?`loss is a whole number of months, 0 to 255`:(r.salary[t]=i,il.forEach((e,n)=>{r[e][t]=a[n]}),``)}var ll={"division.create":(e,t)=>{let n=e.store;if(!n.company.has(t.actor))return`no such company`;if(n.division.size>=n.division.capacity)return`too many divisions`;let r=n.division.add({company:t.actor}),i=cl(n,r,t);if(i)return n.division.remove(r),i},"division.orders":(e,t)=>{let n=e.store,r=sl(t,`division`);return!n.division.has(r)||n.division.col.company[r]!==t.actor?`not your division`:cl(n,r,t)||void 0},"division.assign":(e,t)=>{let n=e.store,r=sl(t,`division`),i=n.building,a=i.col;if(r!==-1&&(!n.division.has(r)||n.division.col.company[r]!==t.actor))return`not your division`;let o=sl(t,`building`,-1),s=sl(t,`type`,-1),c=sl(t,`region`,-1),l=sl(t,`country`,-1);if([o,s,c,l].some(e=>!Number.isInteger(e)))return`building, type, region and country are row numbers`;if(o>=0&&(!i.has(o)||a.company[o]!==t.actor))return`not your building`;let u=o<0&&s<0&&c<0&&l<0,d=0;for(let e=0;e<i.end;e++){if(!i.alive[e]||a.company[e]!==t.actor)continue;let f=n.tile.col.region[a.tile[e]];(o>=0?e!==o:u?a.division[e]!==0:s>=0&&a.type[e]!==s||c>=0&&f!==c||l>=0&&n.region.col.country[f]!==l)||(a.division[e]=r+1,a.losing[e]=0,d++)}if(!d)return`no building of yours matches`},"division.close":(e,t)=>{let n=e.store,r=sl(t,`division`),i=n.building,a=i.col;if(!n.division.has(r)||n.division.col.company[r]!==t.actor)return`not your division`;for(let e=0;e<i.end;e++)i.alive[e]&&a.division[e]===r+1&&(a.division[e]=0);n.division.remove(r)}},ul=(e,t)=>et(e,t,Ee(e.region.col.country[t],`state_courts`));function dl(e,t){let n=e.region.col.courts[t],r=n>0?Math.round(xn.DAYS/n):xn.MOST_DAYS;return r<xn.MOST_DAYS?r:xn.MOST_DAYS}var fl=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},pl={"case.file":(e,t)=>{let n=e.store,r=fl(t,`against`),i=fl(t,`region`),a=fl(t,`value`),o=fl(t,`merit`);if(!n.company.has(t.actor))return`no such company`;if(!n.company.has(r)||r===t.actor)return`no such company to claim on`;if(!n.region.has(i))return`no such region`;if(!(a>0&&a<1/0))return`value must be above 0`;if(!(o>=0&&o<=1))return`merit must be from 0 to 1`;let s=function(e,t,n){let r=e.company.col,i=r.arbiter[t]-1;return i<0||i!==r.arbiter[n]-1||i===t||i===n||!e.company.has(i)||!(r.arbFee[i]>0)?-1:i}(n,t.actor,r),c=ul(n,i),l=n.gov.col,u=a*(s>=0?n.company.col.arbFee[s]:xn.FEE);if(n.company.col.cash[t.actor]<u)return`not enough cash for the fee`;c>=0&&n.gov.has(c)&&(l.allCases[c]+=1),s>=0?(ua(n,t.actor,`other`,-u),ua(n,s,`sales`,u),n.case.add({plaintiff:t.actor,defendant:r,region:i,value:a,merit:o,filed:e.day,due:e.day+xn.ARB_DAYS,forum:Sn.ARBITER,judge:s,fee:u})):(ua(n,t.actor,`other`,-u),c>=0&&n.gov.has(c)&&(l.cash[c]+=u,l.courtCases[c]+=1,l.courtFees[c]+=u),n.case.add({plaintiff:t.actor,defendant:r,region:i,value:a,merit:o,filed:e.day,due:e.day+dl(n,i),forum:Sn.COURT,judge:c,fee:u}))},"invoice.claim":(e,t)=>{let n=e.store,r=fl(t,`region`);if(!n.company.has(t.actor))return`no such company`;if(!n.region.has(r))return`no such region`;let i=_a(n,t.actor,r),a=n.invoice.col,o=i>=0?a.owed[i]:0;if(!(o>0))return`Nothing is owed to the company there.`;let s=ul(n,r),c=n.gov.col,l=o*xn.FEE;if(n.company.col.cash[t.actor]<l)return`not enough cash for the fee`;ua(n,t.actor,`other`,-l),s>=0&&n.gov.has(s)&&(c.allCases[s]+=1,c.cash[s]+=l,c.courtCases[s]+=1,c.courtFees[s]+=l),a.owed[i]=0,a.claimed[i]+=o,n.case.add({plaintiff:t.actor,defendant:R,region:r,value:o,merit:ga.MERIT,filed:e.day,due:e.day+dl(n,r),forum:Sn.COURT,judge:s,fee:l})},"arbiter.offer":(e,t)=>{let n=e.store,r=fl(t,`fee`);if(!n.company.has(t.actor))return`no such company`;if(!(r>=0&&r<=xn.ARB_MOST))return`the fee must be from 0 to ${xn.ARB_MOST}`;n.company.col.arbFee[t.actor]=r},"arbiter.join":(e,t)=>{let n=e.store,r=fl(t,`arbiter`);if(!n.company.has(t.actor))return`no such company`;if(r===-1)n.company.col.arbiter[t.actor]=0;else{if(!n.company.has(r)||r===t.actor)return`no such arbitrator`;if(!(n.company.col.arbFee[r]>0))return`that company does not arbitrate`;n.company.col.arbiter[t.actor]=r+1}}},ml={SLOTS:4,DIG:.1,CHARGE:1,MOST:36,OPEN:.2,CLOSE:.1,COOL:365,STATUS:{OPEN:0,CHARGED:1,DROPPED:2},WHY:{NONE:0,CAPACITY:1,TIME:2,FADED:3,TRIED:4}},{OPEN:hl,CHARGED:gl,DROPPED:_l}=ml.STATUS;function vl(e,t,n){let r=e.investigation,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.gov[e]===t&&i.company[e]===n)return e;return-1}var yl={INTERESTS:[`money`,`career`,`honest`],PRICE:1e-5,CAREER:3,TAKERS:2,PULL_LO:.3,PULL_HI:.9,RISK:[.04,.01,1],MOUTHS:.01,FINE:3,SCANDAL:.1,FADE:1/12},bl=`gov.officials`;function xl(e,t,n){let r=yl.TAKERS*n;return{interest:e<r/2?0:e<r?1:2,pull:yl.PULL_LO+(yl.PULL_HI-yl.PULL_LO)*t}}function Sl(e,t,n){let r=e.official,i=r.col,a=[];for(let e=0;e<r.end;e++)r.alive[e]&&i.company[e]===t&&i.gov[e]===n&&a.push(e);return a}var Cl=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},wl={"official.bribe":(e,t)=>{let n=e.store,r=t.actor,i=Cl(t,`official`),a=Cl(t,`amount`),o=n.official.col;if(!n.company.has(r))return`no such company`;if(!n.official.has(i))return`no such official`;if(!(a>0&&a<1/0))return`amount must be more than zero`;if(o.company[i]===r)return`That official already works for you.`;if(o.company[i]!==65535)return`That official already works for another company.`;if(a>n.company.col.cash[r])return`The company does not have that much cash.`;if(o.interest[i]===2){{let t=o.gov[i],s=e.rng.get(bl),c=e.day,l=n.official.col,u=n.gov.col,d=a;a>0&&yo(n,r,t,`offer`,c);for(let e of Sl(n,r,t)){yo(n,r,t,`talked`,c),d+=l.paid[e];let i=xl(s.next(),s.next(),u.corruptBase[t]);l.interest[e]=i.interest,l.pull[e]=i.pull,l.company[e]=R,l.wage[e]=0,l.paid[e]=0,l.since[e]=-1}let f=n.company.has(r)?n.company.col.cash[r]:0,p=yl.FINE*d,m=p<f?p:f>0?f:0;m>0&&(ua(n,r,`other`,-m),u.cash[t]+=m),u.scandal[t]+=yl.SCANDAL,u.fined[t]+=m}return}let s=function(e,t){let n=e.official.col,r=n.interest[t];return r===2?1/0:yl.PRICE*12*e.gov.col.spend[n.gov[t]]*(r===1?yl.CAREER:1)}(n,i);if(a<s)return`That official wants ${Math.ceil(s)} dollars a month.`;ua(n,r,`other`,-a),o.company[i]=r,o.wage[i]=a,o.paid[i]=a,o.since[i]=e.day,yo(n,r,o.gov[i],`bribe`,e.day)},"official.drop":(e,t)=>{let n=e.store,r=Cl(t,`official`),i=n.official.col;if(!n.official.has(r)||i.company[r]!==t.actor)return`That official does not work for you.`;i.company[r]=R,i.wage[r]=0,i.paid[r]=0,i.since[r]=-1}},Tl={DAYS:180,BASE:.05,MOST:.85,HALF:.001,KEEP:365},El={OPEN:0,PASSED:1,FAILED:2},eu=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},tu={"law.lobby":(e,t)=>{let n=e.store,r=t.actor,i=eu(t,`gov`),a=eu(t,`amount`);if(!n.company.has(r))return`no such company`;if(!n.gov.has(i))return`no such government`;let o=En(n,r,i,e.day);if(o)return`A court has barred the company from lobbying this government for ${o-e.day} more days.`;let s=e.laws.findIndex(e=>e.id===t.args.law);if(s<0)return`no such law`;let c=e.laws[s],l=tl.find(e=>e.id===c.area);if(!rl(n,i,c.area))return`That government does not make ${l.text.toLowerCase()} law.`;if(n.gov.col[l.law][i]===s)return`That law is already in force there.`;if(!(a>0&&a<1/0))return`amount must be more than zero`;if(a>n.company.col.cash[r])return`The company does not have that much cash.`;ua(n,r,`other`,-a),yo(n,r,i,`lobbying`,e.day);let u=function(e,t,n,r){let i=e.lobby,a=i.col;for(let e=0;e<i.end;e++)if(i.alive[e]&&a.status[e]===El.OPEN&&a.company[e]===t&&a.gov[e]===n&&a.law[e]===r)return e;return-1}(n,r,i,s);u>=0?n.lobby.col.spent[u]+=a:n.lobby.add({company:r,gov:i,law:s,spent:a,due:e.day+Tl.DAYS,status:El.OPEN,chance:0,pull:0})}},nu={FACILITY_PREMIUM:.2,TAKEOVER_PREMIUM:.3,EARN:.12},ru=(e,t)=>t===0?e.building:t===1?e.depot:t===2?e.home:null;function iu(e,t,n){let r=ru(e,t);if(!r||!r.has(n))return{plant:0,goods:0,loads:0,owner:-1};let i=r.col.company[n],a=e.good.col.base,o=e.stock,s=e.cargo,c=0,l=0;if(t!==2){for(let e=0;e<o.end;e++)o.alive[e]&&o.col.kind[e]===t&&o.col.at[e]===n&&(c+=o.col.qty[e]*a[o.col.good[e]]);for(let e=0;e<s.end;e++)s.alive[e]&&s.col.toKind[e]===t&&s.col.to[e]===n&&s.col.company[e]===i&&(l+=s.col.qty[e]*a[s.col.good[e]])}return{plant:r.col.book[n],goods:c,loads:l,owner:i}}var au=(e,t,n)=>{let r=iu(e,t,n),i=t===0&&e.building.has(n)?Math.max(0,al(e,n).margin)*365/nu.EARN:0;return(Math.max(r.plant,i)+r.goods+r.loads)*(1+nu.FACILITY_PREMIUM)},ou=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},su=e=>`$${String(Math.ceil(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}`,cu={"facility.buy":(e,t)=>{let n=e.store,r=ou(t,`kind`),i=ou(t,`at`),a=ou(t,`price`),o=ru(n,r);if(!n.company.has(t.actor))return`no such company`;if(!o)return`kind must be a building, a depot or housing`;if(!o.has(i))return`no such facility`;if(!(a>0&&a<1/0))return`price must be above 0`;let s=iu(n,r,i),c=s.owner;if(c===t.actor)return`It is yours already.`;if(!n.company.has(c))return`It has no owner to sell it.`;let l=au(n,r,i);if(a<l)return`The owner sells for no less than ${su(l)}.`;if(n.company.col.cash[t.actor]<a)return`not enough cash`;if(da(n,c,a),ua(n,c,`other`,a-s.plant-s.goods-s.loads,!1),da(n,t.actor,-a),o.col.company[i]=t.actor,o.col.book[i]=a-s.goods-s.loads,r!==2){let e=n.cargo;for(let n=0;n<e.end;n++)e.alive[n]&&e.col.toKind[n]===r&&e.col.to[n]===i&&e.col.company[n]===c&&(e.col.company[n]=t.actor)}r===0&&(n.building.col.division[i]=0,n.building.col.losing[i]=0),r===1&&nn(n)},"company.buy":(e,t)=>{let n=e.store,r=ou(t,`company`),i=ou(t,`price`),a=n.company,o=a.col,s=t.actor;if(!a.has(s))return`no such company`;if(!a.has(r))return`no such company to buy`;if(r===s)return`A company cannot buy itself.`;if(o.state[r])return`A state company is not for sale.`;if(!(i>0&&i<1/0))return`price must be above 0`;let c=Math.max(1,fa(n,r).equity*(1+nu.TAKEOVER_PREMIUM)*ea(n.company.col.hype[r]));if(i<c)return`Its shareholders sell for no less than ${su(c)}.`;if(o.cash[s]<i)return`not enough cash`;let l=i-fa(n,r).equity;da(n,s,o.cash[r]+o.bail[r]-i),o.debt[s]+=o.debt[r],l>=0?o.goodwill[s]+=o.goodwill[r]+l:(o.goodwill[s]+=o.goodwill[r],ua(n,s,`other`,-l,!1));for(let e of[n.building,n.depot,n.home,n.crew,n.camp,n.grant,n.hire,n.official,n.exempt,n.donor,n.evidence,n.review,n.nation,n.cargo,n.division,n.unit,n.bond,n.harm,n.haul]){let t=e.col.company;for(let n=0;n<e.end;n++)e.alive[n]&&t[n]===r&&(t[n]=s)}let u=n.street,d=u.col;for(let e=0;e<u.end;e++){if(!u.alive[e]||d.company[e]!==r)continue;let t=-1;for(let n=0;n<u.end&&t<0;n++)u.alive[n]&&d.company[n]===s&&d.region[n]===d.region[e]&&(t=n);if(t<0)d.company[e]=s;else{if(d.heat[e]>d.heat[t])for(let n of[`heat`,`target`,`blame`,`anger`,`turn`])d[n][t]=d[n][e];d.stage[e]>d.stage[t]&&(d.stage[t]=d.stage[e],d.since[t]=d.since[e]),d.damage[t]+=d.damage[e],d.stance[e]<d.stance[t]&&(d.stance[t]=d.stance[e],d.good[t]=d.good[e]),d.tips[t]+=d.tips[e],u.remove(e)}}let f=n.island,p=f.col;for(let e=0;e<f.end;e++){if(!f.alive[e]||p.company[e]!==r)continue;let t=-1;for(let n=0;n<f.end&&t<0;n++)f.alive[n]&&p.company[n]===s&&p.region[n]===p.region[e]&&(t=n);t<0?p.company[e]=s:(p.mw[t]+=p.mw[e],p.book[t]+=p.book[e],f.remove(e))}for(let e=0;e<n.edge.end;e++)n.edge.alive[e]&&n.edge.col.owner[e]===r+1&&(n.edge.col.owner[e]=s+1);(function(e,t,n){let r=e.research,i=r.col;for(let a=0;a<r.end;a++){if(!r.alive[a]||i.company[a]!==t)continue;let o=Eo(e,n,i.tech[a]);o<0?i.company[a]=n:(i.points[a]>i.points[o]&&(i.points[o]=i.points[a]),i.held[a]&&(i.held[o]=1),r.remove(a))}let a=e.company.col.studying;a[n]&&es(e,n,a[n]-1)&&(a[n]=0);let o=e.patent,s=o.col,c=e.licence,l=c.col;for(let e=0;e<o.end;e++)o.alive[e]&&s.company[e]===t&&(s.company[e]=n);for(let e=0;e<c.end;e++)c.alive[e]&&l.company[e]===t&&(l.company[e]=n);for(let t=0;t<c.end;t++){if(!c.alive[t]||l.company[t]!==n)continue;let r=ns(e,l.tech[t]);(r>=0&&s.company[r]===n||rs(e,n,l.tech[t])!==t)&&c.remove(t)}e.company.col.lab[n]+=e.company.col.lab[t],e.company.col.lab[t]=0})(n,r,s),function(e,t,n,r){for(let n of[e.deed,e.decision,e.due])for(let e=0;e<n.end;e++)n.alive[e]&&n.col.company[e]===t&&n.remove(e);let i=e.pfx;for(let e=0;e<i.end;e++)i.alive[e]&&i.col.owner[e]===ai.MOD&&i.col.of[e]===t&&i.remove(e);Ci(e,n,ci.ACQUIRE,r,t)}(n,r,s,e.day),function(e,t,n){let r=e.contract,i=e.tender,a=e.bid;for(let e=0;e<r.end;e++)r.alive[e]&&r.col.company[e]===t&&(r.col.company[e]=n);for(let e=0;e<i.end;e++)i.alive[e]&&i.col.status[e]===tr.AWARDED&&i.col.winner[e]===t&&(i.col.winner[e]=n);for(let e=0;e<a.end;e++){if(!a.alive[e]||a.col.company[e]!==t)continue;let r=!1;for(let t=0;t<a.end;t++)a.alive[t]&&a.col.company[t]===n&&a.col.tender[t]===a.col.tender[e]&&(r=!0);r?a.remove(e):a.col.company[e]=n}}(n,r,s),function(e,t,n){let r=e.case,i=r.col;for(let e=0;e<r.end;e++)r.alive[e]&&(i.plaintiff[e]===t&&(i.plaintiff[e]=n),i.defendant[e]===t&&(i.defendant[e]=n),i.plaintiff[e]===i.defendant[e]&&i.status[e]===Cn.OPEN&&r.remove(e));let a=e.company;for(let e=0;e<a.end;e++)a.alive[e]&&a.col.arbiter[e]===t+1&&(a.col.arbiter[e]=0)}(n,r,s),function(e,t,n){let r=e.invoice,i=r.col;for(let a=0;a<r.end;a++){if(!r.alive[a]||i.company[a]!==t)continue;let o=_a(e,n,i.region[a]);if(o<0)i.company[a]=n;else{for(let e of[`billed`,`unpaid`,`lastBilled`,`lastUnpaid`,`owed`,`claimed`])i[e][o]+=i[e][a];r.remove(a)}}}(n,r,s),function(e,t,n){let r=e.investigation,i=r.col,a=[1,2,0];for(let o=0;o<r.end;o++){if(!r.alive[o]||i.company[o]!==t)continue;let s=vl(e,i.gov[o],n);s<0?i.company[o]=n:a[i.status[o]]>a[i.status[s]]||i.status[o]===i.status[s]&&i.known[o]>i.known[s]?(r.remove(s),i.company[o]=n):r.remove(o)}}(n,r,s),function(e,t,n){let r=e.trial,i=r.col;for(let e=0;e<r.end;e++)r.alive[e]&&i.company[e]===t&&(i.company[e]=n)}(n,r,s),function(e,t,n){let r=e.lobby,i=r.col;for(let e=0;e<r.end;e++)r.alive[e]&&i.company[e]===t&&(i.company[e]=n)}(n,r,s),a.remove(r),nn(n)}},lu={KINDS:[`police`,`teachers`],PER:{police:[.0024,.0018],teachers:[.0097,.0095]},REFILL:.06,QUIT:.25,POACH:.1,POACH_MAX:.05,MOST:1e5},uu=[`city_police`,`schools`];function du(e,t,n,r){let i=e.region.col,a=i[gr[n]][t]-i[hr[n]][t];a>0&&(i[hr[n]][t]+=r<a?r:a)}var fu=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},pu={"staff.hire":(e,t)=>{let n=e.store,r=t.actor,i=fu(t,`region`),a=lu.KINDS.indexOf(t.args.kind),o=fu(t,`people`),s=fu(t,`wage`);if(!n.company.has(r))return`no such company`;if(!n.region.has(i))return`no such region`;if(a<0)return`kind must be police or teachers`;if(!(Number.isInteger(o)&&o>=0&&o<=lu.MOST))return`people must be a whole number from 0 to ${lu.MOST}`;let c=n.hire,l=c.col,u=-1;for(let e=0;e<c.end;e++)c.alive[e]&&l.company[e]===r&&l.region[e]===i&&l.kind[e]===a&&(u=e);if(o===0)u>=0&&(du(n,i,a,l.hired[u]),c.remove(u));else{if(!(s<1/0)||!(s>=ei(n,i)))return`The offer is under the minimum wage.`;yo(n,r,et(n,i,Ee(n.region.col.country[i],uu[a])),`hiring`,e.day),u>=0?(l.hired[u]>o&&(du(n,i,a,l.hired[u]-o),l.hired[u]=o),l.size[u]=o,l.wage[u]=s):c.add({company:r,region:i,kind:a,size:o,wage:s,hired:0})}}},mu={DAYS:180,MOST_YEARS:20,KEEP:365};at.findIndex(e=>e.id===`transfers`);var hu=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},gu={"tax.exempt":(e,t)=>{let n=e.store,r=t.actor,i=hu(t,`region`),a=hu(t,`share`),o=hu(t,`years`),s=hu(t,`amount`);if(!n.company.has(r))return`no such company`;if(!n.region.has(i))return`no such region`;if(!(a>0&&a<=1))return`share must be more than 0 and at most 1`;if(!(Number.isInteger(o)&&o>=1&&o<=mu.MOST_YEARS))return`years must be a whole number from 1 to ${mu.MOST_YEARS}`;if(!(s>0&&s<1/0))return`amount must be more than zero`;if(s>n.company.col.cash[r])return`The company does not have that much cash.`;let c=function(e,t,n){let r=e.exempt,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.company[e]===t&&i.region[e]===n&&(i.status[e]===xo.OPEN||i.status[e]===xo.ACTIVE))return e;return-1}(n,r,i);if(c>=0&&n.exempt.col.status[c]===xo.ACTIVE)return`The company is already exempt there.`;ua(n,r,`other`,-s),yo(n,r,Co(n,i,1),`exemption`,e.day),c>=0?n.exempt.col.spent[c]+=s:n.exempt.add({company:r,region:i,gov:Co(n,i,1),share:a,years:o,spent:s,due:e.day+mu.DAYS,until:-1,status:xo.OPEN,chance:0,pull:0,lost:0,total:0})}},_u=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},vu={"vote.fund":(e,t)=>{let n=e.store,r=t.actor,i=_u(t,`gov`),a=_u(t,`amount`),o=gs.RACES.indexOf(t.args.race),s=gs.SIDES.indexOf(t.args.side);if(!n.company.has(r))return`no such company`;if(!n.gov.has(i))return`no such government`;if(o<0)return`race must be executive, legislature or media`;if(s<0)return`side must be for or against`;if(!(a>0&&a<1/0))return`amount must be more than zero`;if(a>n.company.col.cash[r])return`The company does not have that much cash.`;let c=function(e,t){let n=e.gov.col,r=function(e,t){let n=sc[e],r=cc(n.exec,t),i=[];for(let e of n.chambers){let n=e.groups.reduce((e,n)=>e+(cc(n,t)?n.share:0),0);n>0&&i.push({chamber:e.text,share:n})}if(!r&&!i.length)return null;let[a,o]=function(e,t){let n=(e,n)=>1+(n-function(e,t,n){return t<3&&--e,(e+Math.floor(e/4)-Math.floor(e/100)+Math.floor(e/400)+[0,3,2,5,0,3,5,1,4,6,2,4][t-1]+n)%7}(t,e,1)+7)%7;return e===`nov`?[11,n(11,1)+1]:e===`june`?[6,n(6,0)]:[11,n(11,6)+14]}(n.rule,t);return{date:[t,a,o],exec:r,seats:i}}(n.calendar[t],yn(n.voteNext[t]).year);return{exec:!!r?.exec,leg:!!r&&r.seats.length>0}}(n,i);if(o===0&&!c.exec)return`That government does not elect its leader at its next vote.`;if(o===1&&!c.leg)return`No seats of that government are up at its next vote.`;ua(n,r,`other`,-a),yo(n,r,i,`campaign`,e.day);let l=function(e,t,n,r,i){let a=e.donor,o=a.col,s=e.gov.col.voteNext[n];for(let e=0;e<a.end;e++)if(a.alive[e]&&o.status[e]===_s.OPEN&&o.company[e]===t&&o.gov[e]===n&&o.race[e]===r&&o.side[e]===i&&o.vote[e]===s)return e;return-1}(n,r,i,o,s);l>=0?n.donor.col.spent[l]+=a:n.donor.add({company:r,gov:i,race:o,side:s,spent:a,vote:n.gov.col.voteNext[i],status:_s.OPEN,swayExec:0,swayLeg:0})}},yu={SEIZE:.3,DRIFT:1/12},bu=(e,t)=>{let n=e.args[t];return typeof n==`number`?n:NaN},xu={"facility.seize":(e,t)=>{let n=e.store,r=bu(t,`kind`),i=bu(t,`at`);if(!n.company.has(t.actor))return`no such company`;if(r!==0&&r!==1&&r!==2)return`kind must be a building, a depot or housing`;let a=r===0?n.building.has(i)?n.tile.col.region[n.building.col.tile[i]]:-1:r===1?n.depot.has(i)?n.depot.col.region[i]:-1:r===2&&n.home.has(i)?n.home.col.region[i]:-1;if(a<0)return`no such facility`;let o=iu(n,r,i),s=o.owner;if(s===t.actor)return`It is yours already.`;if(!n.company.has(s))return`It has no owner to take it from.`;if(!(n.region.col.title[a]<yu.SEIZE))return`Title holds here: it stands at ${(e=>(Math.floor(e*100+1e-9)/100).toFixed(2))(n.region.col.title[a])}, and property can be taken only under ${yu.SEIZE}.`;let c=o.plant+o.goods+o.loads,l=r===0?n.building:r===1?n.depot:n.home;if(ua(n,s,`other`,-c,!1),ua(n,t.actor,`other`,c,!1),l.col.company[i]=t.actor,r!==2){let e=n.cargo;for(let n=0;n<e.end;n++)e.alive[n]&&e.col.toKind[n]===r&&e.col.to[n]===i&&e.col.company[n]===s&&(e.col.company[n]=t.actor)}r===0&&(n.building.col.division[i]=0,n.building.col.losing[i]=0),r===1&&nn(n);let u=ul(n,a);u>=0&&yo(n,t.actor,u,`seizure`,e.day)}},{WAITING:Su,GUILTY:Cu,CLEARED:wu}=wn.STATUS,Tu=(e,t)=>wn.FINE*yl.PRICE*12*e.gov.col.spend[t],Eu=e=>(Math.round(e/1e4)/100).toFixed(2),ed={"company.bail":(e,t)=>{let n=e.store,r=t.actor,i=n.company,a=i.col;if(!i.has(r))return`no such company`;if(!a.founder[r])return`Only a founder is arrested.`;if(!a.arrest[r])return`Your founder is not under arrest.`;if(a.bail[r]>0)return`Bail is posted already.`;let o=function(e,t,n){let r=function(e,t,n){let r=e.trial,i=r.col;for(let e=0;e<r.end;e++)if(r.alive[e]&&i.gov[e]===t&&i.company[e]===n&&i.status[e]===Su)return e;return-1}(e,n,t);return r<0?0:Tn.BAIL*Tu(e,n)*e.trial.col.known[r]}(n,r,a.arrest[r]-1);if(a.cash[r]<o)return`Bail is $${Eu(o)} million and you have $${Eu(a.cash[r])} million.`;{let e=n.company.col;e.cash[r]-=o,e.bail[r]+=o}},"company.exile":(e,t)=>{let n=e.store,r=t.actor,i=n.company,a=i.col;if(!i.has(r))return`no such company`;if(!a.founder[r])return`Only a founder can flee.`;if(a.exiled[r])return`Your founder is abroad already.`;let o=-1;for(let e=0;e<n.trial.end&&o<0;e++)n.trial.alive[e]&&n.trial.col.company[e]===r&&n.trial.col.status[e]===wn.STATUS.WAITING&&(o=e);if(!a.arrest[r]&&!(a.jail[r]>0)&&o<0)return`No court is after your founder.`;if(a.bail[r]>0){let e=a.arrest[r]-1;ua(n,r,`other`,-a.bail[r],!1),n.gov.has(e)&&(n.gov.col.cash[e]+=a.bail[r]),a.bail[r]=0}a.arrest[r]=0,a.jail[r]=0,a.exiled[r]=1,n.pfx.size<n.pfx.capacity&&n.pfx.add({owner:ai.MOD,of:r,kind:H.HYPE,target:R,value:Tn.EXILE_HYPE,ends:e.day+Tn.EXILE_MONTHS*30,days:Tn.EXILE_MONTHS*30}),Ti(n,r,e.day)},"company.succeed":(e,t)=>{let n=e.store,r=t.actor;if(!n.company.has(r))return`no such company`;if(!n.company.col.founder[r])return`The company has no founder to step down.`;{let t=e.day,i=n.company,a=i.col;if(i.has(r)&&a.founder[r]){a.founder[r]=0,a.jail[r]=0,a.exiled[r]=0,a.bail[r]>0||(a.arrest[r]=0);for(let e of[n.decision,n.due])for(let t=0;t<e.end;t++)e.alive[t]&&e.col.company[t]===r&&e.remove(t);Ti(n,r,t)}}}};({...el,...ri,...ro,...ho,...ha,...oa,...cu,...ll,...ls,...na,...ar,...dr,...pl,...mr,...tu,...pu,...wl,...gu,...vu,...xu,...ed}),at.findIndex(e=>e.id===`schools`),at.findIndex(e=>e.id===`universities`),at.findIndex(e=>e.id===`hospitals`),at.findIndex(e=>e.id===`tax_office`);var{OPEN:td,BROKEN:nd}={OPEN:0,BROKEN:1};B.indexOf(`housing`),B.indexOf(`food`),B.indexOf(`health`),B.indexOf(`goods`),B.indexOf(`power`),be.indexOf(`owner`),be.indexOf(`dependent`),Ce.map(e=>e.anger),Ce.map(e=>e.loyalty),Ce.length-1,[[0,0,0],[.002,.001,.01],[.003,.001,.02],[.002,.003,.01],[.002,.002,.01],[.002,.004,.02],[.002,.003,.02],[.003,.004,.04],[.003,.004,.08],[.002,.004,.05],[.002,.002,.01],[.002,.003,.05]].map(([e,t,n])=>({age:e,use:t,storm:n}));var rd=(e,t,n)=>Math.min(n,Math.max(t,e)),id=class{x=0;y=0;scale=.2;tx=0;ty=0;ts=.2;width=1;height=1;world;maxScale=6;inset={top:0,right:0,bottom:0,left:0};constructor(e){this.world=e}get minScale(){let e=this.world;return .8*Math.min(this.width/(e.x1-e.x0),this.height/(e.y1-e.y0))}get target(){return{x:this.tx,y:this.ty,scale:this.ts}}get moving(){return this.x!==this.tx||this.y!==this.ty||this.scale!==this.ts}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.limit()}toMap(e,t){return[this.x+(e-this.width/2)/this.scale,this.y-(t-this.height/2)/this.scale]}toScreen(e,t){return[(e-this.x)*this.scale+this.width/2,(this.y-t)*this.scale+this.height/2]}pan(e,t,n=!1){this.tx+=e/this.ts,this.ty-=t/this.ts,this.limit(),n&&this.jump()}zoomAt(e,t,n){let r=rd(this.ts*n,this.minScale,this.maxScale),i=e-this.width/2,a=t-this.height/2;this.tx+=i/this.ts-i/r,this.ty-=a/this.ts-a/r,this.ts=r,this.limit()}fit(e,t=.12,n=!1){let r=this.inset,i=Math.max(50,this.width-r.left-r.right),a=Math.max(50,this.height-r.top-r.bottom);this.ts=rd((1-2*t)*Math.min(i/Math.max(1,e.x1-e.x0),a/Math.max(1,e.y1-e.y0)),this.minScale,this.maxScale),this.tx=(e.x0+e.x1)/2+(r.right-r.left)/2/this.ts,this.ty=(e.y0+e.y1)/2+(r.top-r.bottom)/2/this.ts,this.limit(),n&&this.jump()}jump(){this.x=this.tx,this.y=this.ty,this.scale=this.ts}step(e){if(!this.moving)return!1;let t=1-Math.exp(-e/70),n=this.scale*(this.ts/this.scale)**+t,r=1/this.scale,i=1/this.ts,a=Math.abs(i-r)>1e-9?(1/n-r)/(i-r):t;return this.x+=(this.tx-this.x)*a,this.y+=(this.ty-this.y)*a,this.scale=n,Math.abs(this.tx-this.x)*n<.05&&Math.abs(this.ty-this.y)*n<.05&&Math.abs(Math.log(this.ts/n))<1e-4&&this.jump(),!0}limit(){this.ts=rd(this.ts,this.minScale,this.maxScale),this.tx=rd(this.tx,this.world.x0,this.world.x1),this.ty=rd(this.ty,this.world.y0,this.world.y1)}},ad=14,od=900,sd={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},cd=class{edgeScroll=!0;keys=new Map;mouse=null;down=new Map;travelled=0;cam;constructor(e,t,n){this.cam=t;let r=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]};e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.down.set(t.pointerId,r(t)),this.down.size===1&&(this.travelled=0)}),e.addEventListener(`pointermove`,e=>{let i=r(e),a=this.down.get(e.pointerId);if(!a){n.hover(...i);return}let o=[...this.down].filter(([t])=>t!==e.pointerId);if(o.length){let e=o[0][1],n=t=>Math.hypot(t[0]-e[0],t[1]-e[1]);t.zoomAt(e[0],e[1],n(i)/Math.max(1,n(a))),t.jump(),this.travelled=99}else this.travelled+=Math.hypot(i[0]-a[0],i[1]-a[1]),this.travelled>4&&t.pan(a[0]-i[0],a[1]-i[1],!0);this.down.set(e.pointerId,i),n.changed()});let i=e=>{this.down.delete(e.pointerId)&&e.type===`pointerup`&&e.button===0&&this.travelled<=4&&n.click(...r(e))};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`pointerleave`,()=>n.leave()),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoomAt(...r(e),Math.exp(-e.deltaY*(e.deltaMode===1?.05:e.ctrlKey?.01:.0016))),n.changed()},{passive:!1}),e.addEventListener(`dblclick`,()=>n.focus()),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`pointermove`,e=>{this.mouse=e.pointerType===`mouse`?[e.clientX,e.clientY]:null,n.changed()}),document.documentElement.addEventListener(`pointerleave`,()=>{this.mouse=null}),addEventListener(`blur`,()=>{this.keys.clear(),this.mouse=null}),addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)){if(sd[e.code])this.keys.has(e.code)||this.keys.set(e.code,e.timeStamp),e.preventDefault();else if(e.code===`Equal`||e.code===`NumpadAdd`)t.zoomAt(t.width/2,t.height/2,1.4);else if(e.code===`Minus`||e.code===`NumpadSubtract`)t.zoomAt(t.width/2,t.height/2,1/1.4);else if(e.code===`KeyF`)n.focus();else return;n.changed()}}),addEventListener(`keyup`,e=>{let t=this.keys.get(e.code);this.keys.delete(e.code),t!==void 0&&t>=0&&(this.move(sd[e.code][0],sd[e.code][1],Math.max(16,e.timeStamp-t)),n.changed())})}step(e){let t=0,n=0;for(let e of this.keys.keys())t+=sd[e][0],n+=sd[e][1],this.keys.set(e,-1);if(this.edgeScroll&&this.mouse&&!this.down.size&&!t&&!n){let[e,r]=this.mouse;t=e<ad?-1:+(e>=innerWidth-ad),n=r<ad?-1:+(r>=innerHeight-ad)}return!t&&!n?!1:(this.move(t,n,e),!0)}move(e,t,n){let r=od*Math.min(n,50)/1e3/Math.hypot(e,t);this.cam.pan(e*r,t*r)}},ld=1e3,ud=1001,dd=1002,fd=1003,pd=1004,md=1005,hd=1006,gd=1007,_d=1008,vd=1009,yd=1010,bd=1011,xd=1012,Sd=1013,Cd=1014,wd=1015,Td=1016,Ed=1017,ef=1018,tf=1020,nf=35902,rf=35899,af=1021,of=1022,sf=1023,cf=1026,lf=1027,uf=1028,df=1029,ff=1030,pf=1031,mf=1033,hf=33776,gf=33777,_f=33778,vf=33779,yf=35840,bf=35841,xf=35842,Sf=35843,Cf=36196,wf=37492,Tf=37496,Ef=37488,ep=37489,tp=37490,np=37491,rp=37808,ip=37809,ap=37810,op=37811,sp=37812,cp=37813,lp=37814,up=37815,dp=37816,fp=37817,pp=37818,mp=37819,hp=37820,gp=37821,_p=36492,vp=36494,yp=36495,bp=36283,xp=36284,Sp=36285,Cp=36286,wp=2300,Tp=2301,Ep=2302,em=2303,tm=2400,nm=2401,rm=2402,im=3200,am=`srgb`,om=`srgb-linear`,sm=`linear`,cm=`srgb`,lm=7680,um=35044,dm=`300 es`,fm=2e3;function pm(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mm={};function hm(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gm(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=gm(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=gm(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _m(...e){let t=e.join(` `);t in mm||(mm[t]=!0,U(...e))}var vm={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ym=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bm=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xm=Math.PI/180,Sm=180/Math.PI;function Cm(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bm[e&255]+bm[e>>8&255]+bm[e>>16&255]+bm[e>>24&255]+`-`+bm[t&255]+bm[t>>8&255]+`-`+bm[t>>16&15|64]+bm[t>>24&255]+`-`+bm[n&63|128]+bm[n>>8&255]+`-`+bm[n>>16&255]+bm[n>>24&255]+bm[r&255]+bm[r>>8&255]+bm[r>>16&255]+bm[r>>24&255]).toLowerCase()}function wm(e,t,n){return Math.max(t,Math.min(n,e))}function Tm(e,t,n){return(1-n)*e+n*t}function Em(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function eh(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var th=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wm(this.x,e.x,t.x),this.y=wm(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wm(this.x,e,t),this.y=wm(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wm(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wm(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nh=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wm(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wm(this.x,e.x,t.x),this.y=wm(this.y,e.y,t.y),this.z=wm(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wm(this.x,e,t),this.y=wm(this.y,e,t),this.z=wm(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wm(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wm(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new G,ih=new nh,K=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ah.makeScale(e,t)),this}rotate(e){return this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new K,oh=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:om,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ch(e.r),e.g=ch(e.g),e.b=ch(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lh(e.r),e.g=lh(e.g),e.b=lh(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sm:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return _m(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return _m(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[om]:{primaries:t,whitePoint:r,transfer:sm,toXYZ:oh,fromXYZ:sh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:am},outputColorSpaceConfig:{drawingBufferColorSpace:am}},[am]:{primaries:t,whitePoint:r,transfer:cm,toXYZ:oh,fromXYZ:sh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:am}}}),e}();function ch(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lh(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var uh,dh=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{uh===void 0&&(uh=pm(`canvas`)),uh.width=e.width,uh.height=e.height;let t=uh.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=uh}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pm(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ch(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ch(t[e]/255)*255):t[e]=ch(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fh=0,ph=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Cm(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mh(r[t].image)):e.push(mh(r[t]))}else e=mh(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mh(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?dh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var hh=0,gh=new G,_h=class e extends ym{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ud,i=ud,a=hd,o=_d,s=sf,c=vd,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Cm(),this.name=``,this.source=new ph(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new th(0,0),this.repeat=new th(1,1),this.center=new th(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ld:e.x-=Math.floor(e.x);break;case ud:e.x=e.x<0?0:1;break;case dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ld:e.y-=Math.floor(e.y);break;case ud:e.y=e.y<0?0:1;break;case dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_h.DEFAULT_IMAGE=null,_h.DEFAULT_MAPPING=300,_h.DEFAULT_ANISOTROPY=1;var vh=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wm(this.x,e.x,t.x),this.y=wm(this.y,e.y,t.y),this.z=wm(this.z,e.z,t.z),this.w=wm(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wm(this.x,e,t),this.y=wm(this.y,e,t),this.z=wm(this.z,e,t),this.w=wm(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wm(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends ym{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hd,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vh(0,0,e,t),this.scissorTest=!1,this.viewport=new vh(0,0,e,t),this.textures=[];let r=new _h({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hd,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ph(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},bh=class extends yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xh=class extends _h{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fd,this.minFilter=fd,this.wrapR=ud,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sh=class extends _h{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fd,this.minFilter=fd,this.wrapR=ud,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ch=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wh.setFromMatrixColumn(e,0).length(),i=1/wh.setFromMatrixColumn(e,1).length(),a=1/wh.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eh,e,eg)}lookAt(e,t,n){let r=this.elements;return rg.subVectors(e,t),rg.lengthSq()===0&&(rg.z=1),rg.normalize(),tg.crossVectors(n,rg),tg.lengthSq()===0&&(Math.abs(n.z)===1?rg.x+=1e-4:rg.z+=1e-4,rg.normalize(),tg.crossVectors(n,rg)),tg.normalize(),ng.crossVectors(rg,tg),r[0]=tg.x,r[4]=ng.x,r[8]=rg.x,r[1]=tg.y,r[5]=ng.y,r[9]=rg.y,r[2]=tg.z,r[6]=ng.z,r[10]=rg.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wh.set(r[0],r[1],r[2]).length(),o=wh.set(r[4],r[5],r[6]).length(),s=wh.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Th.copy(this);let c=1/a,l=1/o,u=1/s;return Th.elements[0]*=c,Th.elements[1]*=c,Th.elements[2]*=c,Th.elements[4]*=l,Th.elements[5]*=l,Th.elements[6]*=l,Th.elements[8]*=u,Th.elements[9]*=u,Th.elements[10]*=u,t.setFromRotationMatrix(Th),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fm,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fm,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wh=new G,Th=new Ch,Eh=new G(0,0,0),eg=new G(1,1,1),tg=new G,ng=new G,rg=new G,ig=new Ch,ag=new nh,og=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wm(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wm(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wm(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wm(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wm(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wm(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ig,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ag.setFromEuler(this),this.setFromQuaternion(ag,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};og.DEFAULT_ORDER=`XYZ`;var sg=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cg=0,lg=new G,ug=new nh,dg=new Ch,fg=new G,pg=new G,mg=new G,hg=new nh,gg=new G(1,0,0),_g=new G(0,1,0),vg=new G(0,0,1),yg={type:`added`},bg={type:`removed`},xg={type:`childadded`,child:null},Sg={type:`childremoved`,child:null},Cg=class e extends ym{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Cm(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new og,r=new nh,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ch},normalMatrix:{value:new K}}),this.matrix=new Ch,this.matrixWorld=new Ch,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ug.setFromAxisAngle(e,t),this.quaternion.multiply(ug),this}rotateOnWorldAxis(e,t){return ug.setFromAxisAngle(e,t),this.quaternion.premultiply(ug),this}rotateX(e){return this.rotateOnAxis(gg,e)}rotateY(e){return this.rotateOnAxis(_g,e)}rotateZ(e){return this.rotateOnAxis(vg,e)}translateOnAxis(e,t){return lg.copy(e).applyQuaternion(this.quaternion),this.position.add(lg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gg,e)}translateY(e){return this.translateOnAxis(_g,e)}translateZ(e){return this.translateOnAxis(vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dg.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fg.copy(e):fg.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pg.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dg.lookAt(pg,fg,this.up):dg.lookAt(fg,pg,this.up),this.quaternion.setFromRotationMatrix(dg),r&&(dg.extractRotation(r.matrixWorld),ug.setFromRotationMatrix(dg),this.quaternion.premultiply(ug.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),xg.child=e,this.dispatchEvent(xg),xg.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),Sg.child=e,this.dispatchEvent(Sg),Sg.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dg.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dg.multiply(e.parent.matrixWorld)),e.applyMatrix4(dg),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),xg.child=e,this.dispatchEvent(xg),xg.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pg,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pg,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Cg.DEFAULT_UP=new G(0,1,0),Cg.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cg.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wg=class extends Cg{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Tg={type:`move`},Eg=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wg,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wg,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wg,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wg;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},e_={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},t_={h:0,s:0,l:0},n_={h:0,s:0,l:0};function r_(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var i_=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=am){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=wm(t,0,1),n=wm(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=r_(i,r,e+1/3),this.g=r_(i,r,e),this.b=r_(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=am){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=am){let n=e_[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ch(e.r),this.g=ch(e.g),this.b=ch(e.b),this}copyLinearToSRGB(e){return this.r=lh(e.r),this.g=lh(e.g),this.b=lh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=am){return q.workingToColorSpace(a_.copy(this),e),Math.round(wm(a_.r*255,0,255))*65536+Math.round(wm(a_.g*255,0,255))*256+Math.round(wm(a_.b*255,0,255))}getHexString(e=am){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(a_.copy(this),t);let n=a_.r,r=a_.g,i=a_.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(a_.copy(this),t),e.r=a_.r,e.g=a_.g,e.b=a_.b,e}getStyle(e=am){q.workingToColorSpace(a_.copy(this),e);let t=a_.r,n=a_.g,r=a_.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(t_),this.setHSL(t_.h+e,t_.s+t,t_.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(t_),e.getHSL(n_);let n=Tm(t_.h,n_.h,t),r=Tm(t_.s,n_.s,t),i=Tm(t_.l,n_.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},a_=new i_;i_.NAMES=e_;var o_=class extends Cg{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new og,this.environmentIntensity=1,this.environmentRotation=new og,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},s_=new G,c_=new G,l_=new G,u_=new G,d_=new G,f_=new G,p_=new G,m_=new G,h_=new G,g_=new G,__=new vh,v_=new vh,y_=new vh,b_=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),s_.subVectors(e,t),r.cross(s_);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){s_.subVectors(r,t),c_.subVectors(n,t),l_.subVectors(e,t);let a=s_.dot(s_),o=s_.dot(c_),s=s_.dot(l_),c=c_.dot(c_),l=c_.dot(l_),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,u_)!==null&&u_.x>=0&&u_.y>=0&&u_.x+u_.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,u_)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,u_.x),s.addScaledVector(a,u_.y),s.addScaledVector(o,u_.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return __.setScalar(0),v_.setScalar(0),y_.setScalar(0),__.fromBufferAttribute(e,t),v_.fromBufferAttribute(e,n),y_.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(__,i.x),a.addScaledVector(v_,i.y),a.addScaledVector(y_,i.z),a}static isFrontFacing(e,t,n,r){return s_.subVectors(n,t),c_.subVectors(e,t),s_.cross(c_).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return s_.subVectors(this.c,this.b),c_.subVectors(this.a,this.b),s_.cross(c_).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;d_.subVectors(r,n),f_.subVectors(i,n),m_.subVectors(e,n);let s=d_.dot(m_),c=f_.dot(m_);if(s<=0&&c<=0)return t.copy(n);h_.subVectors(e,r);let l=d_.dot(h_),u=f_.dot(h_);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(d_,a);g_.subVectors(e,i);let f=d_.dot(g_),p=f_.dot(g_);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(f_,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return p_.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(p_,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(d_,a).addScaledVector(f_,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},x_=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(C_.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(C_.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=C_.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,C_):C_.fromBufferAttribute(r,t),C_.applyMatrix4(e.matrixWorld),this.expandByPoint(C_);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),w_.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),w_.copy(e.boundingBox)),w_.applyMatrix4(e.matrixWorld),this.union(w_)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,C_),C_.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(i1),a1.subVectors(this.max,i1),T_.subVectors(e.a,i1),E_.subVectors(e.b,i1),e1.subVectors(e.c,i1),t1.subVectors(E_,T_),n1.subVectors(e1,E_),r1.subVectors(T_,e1);let t=[0,-t1.z,t1.y,0,-n1.z,n1.y,0,-r1.z,r1.y,t1.z,0,-t1.x,n1.z,0,-n1.x,r1.z,0,-r1.x,-t1.y,t1.x,0,-n1.y,n1.x,0,-r1.y,r1.x,0];return!c1(t,T_,E_,e1,a1)||(t=[1,0,0,0,1,0,0,0,1],!c1(t,T_,E_,e1,a1))?!1:(o1.crossVectors(t1,n1),t=[o1.x,o1.y,o1.z],c1(t,T_,E_,e1,a1))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,C_).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(C_).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(S_[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),S_[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),S_[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),S_[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),S_[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),S_[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),S_[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),S_[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(S_)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},S_=[new G,new G,new G,new G,new G,new G,new G,new G],C_=new G,w_=new x_,T_=new G,E_=new G,e1=new G,t1=new G,n1=new G,r1=new G,i1=new G,a1=new G,o1=new G,s1=new G;function c1(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){s1.fromArray(e,a);let o=i.x*Math.abs(s1.x)+i.y*Math.abs(s1.y)+i.z*Math.abs(s1.z),s=t.dot(s1),c=n.dot(s1),l=r.dot(s1);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var l1=new G,u1=new th,d1=0,f1=class extends ym{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=um,this.updateRanges=[],this.gpuType=wd,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)u1.fromBufferAttribute(this,t),u1.applyMatrix3(e),this.setXY(t,u1.x,u1.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)l1.fromBufferAttribute(this,t),l1.applyMatrix3(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)l1.fromBufferAttribute(this,t),l1.applyMatrix4(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)l1.fromBufferAttribute(this,t),l1.applyNormalMatrix(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)l1.fromBufferAttribute(this,t),l1.transformDirection(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Em(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=eh(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Em(t,this.array)),t}setX(e,t){return this.normalized&&(t=eh(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Em(t,this.array)),t}setY(e,t){return this.normalized&&(t=eh(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Em(t,this.array)),t}setZ(e,t){return this.normalized&&(t=eh(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Em(t,this.array)),t}setW(e,t){return this.normalized&&(t=eh(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=eh(t,this.array),n=eh(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=eh(t,this.array),n=eh(n,this.array),r=eh(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=eh(t,this.array),n=eh(n,this.array),r=eh(r,this.array),i=eh(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},p1=class extends f1{constructor(e,t,n){super(new Uint16Array(e),t,n)}},m1=class extends f1{constructor(e,t,n){super(new Uint32Array(e),t,n)}},h1=class extends f1{constructor(e,t,n){super(new Float32Array(e),t,n)}},g1=new x_,_1=new G,v1=new G,y1=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?g1.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_1.subVectors(e,this.center);let t=_1.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_1,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(v1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_1.copy(e.center).add(v1)),this.expandByPoint(_1.copy(e.center).sub(v1)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b1=0,x1=new Ch,S1=new Cg,C1=new G,w1=new x_,T1=new x_,E1=new G,e0=class e extends ym{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Cm(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?m1:p1)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return x1.makeRotationFromQuaternion(e),this.applyMatrix4(x1),this}rotateX(e){return x1.makeRotationX(e),this.applyMatrix4(x1),this}rotateY(e){return x1.makeRotationY(e),this.applyMatrix4(x1),this}rotateZ(e){return x1.makeRotationZ(e),this.applyMatrix4(x1),this}translate(e,t,n){return x1.makeTranslation(e,t,n),this.applyMatrix4(x1),this}scale(e,t,n){return x1.makeScale(e,t,n),this.applyMatrix4(x1),this}lookAt(e){return S1.lookAt(e),S1.updateMatrix(),this.applyMatrix4(S1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(C1).negate(),this.translate(C1.x,C1.y,C1.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new h1(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new x_);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];w1.setFromBufferAttribute(n),this.morphTargetsRelative?(E1.addVectors(this.boundingBox.min,w1.min),this.boundingBox.expandByPoint(E1),E1.addVectors(this.boundingBox.max,w1.max),this.boundingBox.expandByPoint(E1)):(this.boundingBox.expandByPoint(w1.min),this.boundingBox.expandByPoint(w1.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new y1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(w1.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];T1.setFromBufferAttribute(n),this.morphTargetsRelative?(E1.addVectors(w1.min,T1.min),w1.expandByPoint(E1),E1.addVectors(w1.max,T1.max),w1.expandByPoint(E1)):(w1.expandByPoint(T1.min),w1.expandByPoint(T1.max))}w1.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)E1.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(E1));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)E1.fromBufferAttribute(a,t),o&&(C1.fromBufferAttribute(e,t),E1.add(C1)),r=Math.max(r,n.distanceToSquared(E1))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new f1(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let c=new G,l=new G,u=new G,d=new th,f=new th,p=new th,m=new G,h=new G;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new G,y=new G,b=new G,x=new G;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new f1(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)E1.fromBufferAttribute(e,t),E1.normalize(),e.setXYZ(t,E1.x,E1.y,E1.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new f1(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},t0=0,n0=class extends ym{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Cm(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i_(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lm,this.stencilZFail=lm,this.stencilZPass=lm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},r0=new G,i0=new G,a0=new G,o0=new G,s0=new G,c0=new G,l0=new G,u0=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,r0)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=r0.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(r0.copy(this.origin).addScaledVector(this.direction,t),r0.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){i0.copy(e).add(t).multiplyScalar(.5),a0.copy(t).sub(e).normalize(),o0.copy(this.origin).sub(i0);let i=e.distanceTo(t)*.5,a=-this.direction.dot(a0),o=o0.dot(this.direction),s=-o0.dot(a0),c=o0.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(i0).addScaledVector(a0,d),f}intersectSphere(e,t){r0.subVectors(e.center,this.origin);let n=r0.dot(this.direction),r=r0.dot(r0)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,r0)!==null}intersectTriangle(e,t,n,r,i){s0.subVectors(t,e),c0.subVectors(n,e),l0.crossVectors(s0,c0);let a=this.direction.dot(l0),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;o0.subVectors(this.origin,e);let s=o*this.direction.dot(c0.crossVectors(o0,c0));if(s<0)return null;let c=o*this.direction.dot(s0.cross(o0));if(c<0||s+c>a)return null;let l=-o*o0.dot(l0);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},d0=class extends n0{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new i_(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new og,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},f0=new Ch,p0=new u0,m0=new y1,h0=new G,g0=new G,_0=new G,v0=new G,y0=new G,b0=new G,x0=new G,S0=new G,C0=class extends Cg{constructor(e=new e0,t=new d0){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){b0.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(y0.fromBufferAttribute(s,e),a?b0.addScaledVector(y0,r):b0.addScaledVector(y0.sub(t),r))}t.add(b0)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),m0.copy(n.boundingSphere),m0.applyMatrix4(i),p0.copy(e.ray).recast(e.near),m0.containsPoint(p0.origin)===!1&&(p0.intersectSphere(m0,h0)===null||p0.origin.distanceToSquared(h0)>(e.far-e.near)**2)||(f0.copy(i).invert(),p0.copy(e.ray).applyMatrix4(f0),(n.boundingBox===null||p0.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,p0)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=w0(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=w0(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=w0(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=w0(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function w0(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,g0),e.getVertexPosition(c,_0),e.getVertexPosition(l,v0);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;S0.copy(s),S0.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(S0);return c<n.near||c>n.far?null:{distance:c,point:S0.clone(),object:e}}(e,t,n,r,g0,_0,v0,x0);if(u){let e=new G;b_.getBarycoord(x0,g0,_0,v0,e),i&&(u.uv=b_.getInterpolatedAttribute(i,s,c,l,e,new th)),a&&(u.uv1=b_.getInterpolatedAttribute(a,s,c,l,e,new th)),o&&(u.normal=b_.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};b_.getNormal(g0,_0,v0,t.normal),u.face=t,u.barycoord=e}return u}var T0=class extends _h{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fd,l=fd,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},E0=class extends f1{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ev=new G,tv=new G,nv=new K,rv=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ev.subVectors(n,t).cross(tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ev),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nv.getNormalMatrix(e),r=this.coplanarPoint(ev).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},iv=new y1,av=new th(.5,.5),ov=new G,sv=class{constructor(e=new rv,t=new rv,n=new rv,r=new rv,i=new rv,a=new rv){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fm,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),iv.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),iv.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(iv)}intersectsSprite(e){return iv.center.set(0,0,0),iv.radius=.7071067811865476+av.distanceTo(e.center),iv.applyMatrix4(e.matrixWorld),this.intersectsSphere(iv)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ov.x=r.normal.x>0?e.max.x:e.min.x,ov.y=r.normal.y>0?e.max.y:e.min.y,ov.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ov)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cv=class extends _h{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lv=class extends _h{constructor(e,t,n=Cd,r,i,a,o=fd,s=fd,c,l=cf,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ph(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uv=class extends lv{constructor(e,t=Cd,n=301,r,i,a=fd,o=fd,s,c=cf){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dv=class extends _h{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fv=class e extends e0{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new h1(c,3)),this.setAttribute(`normal`,new h1(l,3)),this.setAttribute(`uv`,new h1(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pv=class e extends e0{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new h1(p,3)),this.setAttribute(`normal`,new h1(m,3)),this.setAttribute(`uv`,new h1(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function mv(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gv(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gv(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hv(e){let t={};for(let n=0;n<e.length;n++){let r=mv(e[n]);for(let e in r)t[e]=r[e]}return t}function gv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _v(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var vv={clone:mv,merge:hv},yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xv=class extends n0{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mv(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sv=class extends xv{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cv=class extends n0{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wv=class extends n0{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tv(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Ev=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ey=class extends Ev{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tm,endingEnd:tm}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nm:i=e,o=2*t-n;break;case rm:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nm:a=e,s=2*n-t;break;case rm:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ty=class extends Ev{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ny=class extends Ev{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ry=class extends Ev{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},iy=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tv(t,this.TimeBufferType),this.values=Tv(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tv(e.times,Array),values:Tv(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ny(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ty(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ey(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ry(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case wp:t=this.InterpolantFactoryMethodDiscrete;break;case Tp:t=this.InterpolantFactoryMethodLinear;break;case Ep:t=this.InterpolantFactoryMethodSmooth;break;case em:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wp;case this.InterpolantFactoryMethodLinear:return Tp;case this.InterpolantFactoryMethodSmooth:return Ep;case this.InterpolantFactoryMethodBezier:return em}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ep,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};iy.prototype.ValueTypeName=``,iy.prototype.TimeBufferType=Float32Array,iy.prototype.ValueBufferType=Float32Array,iy.prototype.DefaultInterpolation=Tp;var ay=class extends iy{constructor(e,t,n){super(e,t,n)}};ay.prototype.ValueTypeName=`bool`,ay.prototype.ValueBufferType=Array,ay.prototype.DefaultInterpolation=wp,ay.prototype.InterpolantFactoryMethodLinear=void 0,ay.prototype.InterpolantFactoryMethodSmooth=void 0;var oy=class extends iy{constructor(e,t,n,r){super(e,t,n,r)}};oy.prototype.ValueTypeName=`color`;var sy=class extends iy{constructor(e,t,n,r){super(e,t,n,r)}};sy.prototype.ValueTypeName=`number`;var cy=class extends Ev{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)nh.slerpFlat(i,0,a,c-o,a,c,s);return i}},ly=class extends iy{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cy(this.times,this.values,this.getValueSize(),e)}};ly.prototype.ValueTypeName=`quaternion`,ly.prototype.InterpolantFactoryMethodSmooth=void 0;var uy=class extends iy{constructor(e,t,n){super(e,t,n)}};uy.prototype.ValueTypeName=`string`,uy.prototype.ValueBufferType=Array,uy.prototype.DefaultInterpolation=wp,uy.prototype.InterpolantFactoryMethodLinear=void 0,uy.prototype.InterpolantFactoryMethodSmooth=void 0;var dy=class extends iy{constructor(e,t,n,r){super(e,t,n,r)}};dy.prototype.ValueTypeName=`vector`;var fy=new G,py=new nh,my=new G,hy=class extends Cg{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ch,this.projectionMatrix=new Ch,this.projectionMatrixInverse=new Ch,this.coordinateSystem=fm,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fy,py,my),my.x===1&&my.y===1&&my.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fy,py,my.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(fy,py,my),my.x===1&&my.y===1&&my.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fy,py,my.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gy=new G,_y=new th,vy=new th,yy=class extends hy{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sm*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sm*2*Math.atan(Math.tan(xm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gy.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gy.x,gy.y).multiplyScalar(-e/gy.z),gy.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gy.x,gy.y).multiplyScalar(-e/gy.z)}getViewSize(e,t){return this.getViewBounds(e,_y,vy),t.subVectors(vy,_y)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xm*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},by=class extends hy{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xy=class extends e0{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Sy=-90,Cy=1,wy=class extends Cg{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yy(Sy,Cy,e,t);r.layers=this.layers,this.add(r);let i=new yy(Sy,Cy,e,t);i.layers=this.layers,this.add(i);let a=new yy(Sy,Cy,e,t);a.layers=this.layers,this.add(a);let o=new yy(Sy,Cy,e,t);o.layers=this.layers,this.add(o);let s=new yy(Sy,Cy,e,t);s.layers=this.layers,this.add(s);let c=new yy(Sy,Cy,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ty=class extends yy{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ey=RegExp(`[\\[\\]\\.:\\/]`,`g`),e2=`[^\\[\\]\\.:\\/]`,t2=`((?:WC+[\\/:])*)`.replace(`WC`,e2),n2=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,e2),r2=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,e2),i2=RegExp(`^`+t2+`([^\\[\\]:\\/]+)?`+n2+r2+`$`),a2=[`material`,`materials`,`bones`,`map`],o2=class{constructor(e,t,n){let r=n||s2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},s2=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ey,``)}static parseTrackName(e){let t=i2.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);a2.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function c2(e,t,n,r){let i=function(e){switch(e){case vd:case yd:return{byteLength:1,components:1};case xd:case bd:case Td:return{byteLength:2,components:1};case Ed:case ef:return{byteLength:2,components:4};case Cd:case Sd:case wd:return{byteLength:4,components:1};case nf:case rf:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case af:return e*t;case uf:case df:return e*t/i.components*i.byteLength;case ff:case pf:return e*t*2/i.components*i.byteLength;case of:return e*t*3/i.components*i.byteLength;case sf:case mf:return e*t*4/i.components*i.byteLength;case hf:case gf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _f:case vf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bf:case Sf:return Math.max(e,16)*Math.max(t,8)/4;case yf:case xf:return Math.max(e,8)*Math.max(t,8)/2;case Cf:case wf:case Ef:case ep:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tf:case tp:case np:case rp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ip:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ap:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case op:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case up:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _p:case vp:case yp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bp:case xp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sp:case Cp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}s2.Composite=o2,s2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},s2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},s2.prototype.GetterByBindingType=[s2.prototype._getValue_direct,s2.prototype._getValue_array,s2.prototype._getValue_arrayElement,s2.prototype._getValue_toArray],s2.prototype.SetterByBindingTypeAndVersioning=[[s2.prototype._setValue_direct,s2.prototype._setValue_direct_setNeedsUpdate,s2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[s2.prototype._setValue_array,s2.prototype._setValue_array_setNeedsUpdate,s2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[s2.prototype._setValue_arrayElement,s2.prototype._setValue_arrayElement_setNeedsUpdate,s2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[s2.prototype._setValue_fromArray,s2.prototype._setValue_fromArray_setNeedsUpdate,s2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function l2(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u2(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},Y={common:{diffuse:{value:new i_(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new th(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i_(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new i_(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new i_(0xffffff)},opacity:{value:1},center:{value:new th(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},d2={basic:{uniforms:hv([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:hv([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new i_(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:hv([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new i_(0)},specular:{value:new i_(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:hv([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new i_(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:hv([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new i_(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:hv([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:hv([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:hv([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:hv([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:hv([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:hv([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:hv([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:hv([Y.lights,Y.fog,{color:{value:new i_(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};d2.physical={uniforms:hv([d2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new th(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new i_(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new th},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new i_(0)},specularColor:{value:new i_(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new th},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var f2={r:0,b:0,g:0},p2=new Ch,m2=new K;m2.set(-1,0,0,0,1,0,0,0,1);function h2(e,t,n,r,i,a){let o=new i_(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(f2,_v(e)),n.buffers.color.setClear(f2.r,f2.g,f2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new C0(new fv(1,1,1),new xv({name:`BackgroundCubeMaterial`,uniforms:mv(d2.backgroundCube.uniforms),vertexShader:d2.backgroundCube.vertexShader,fragmentShader:d2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m2),l.material.toneMapped=q.getTransfer(i.colorSpace)!==cm,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new C0(new pv(2,2),new xv({name:`BackgroundMaterial`,uniforms:mv(d2.background.uniforms),vertexShader:d2.background.vertexShader,fragmentShader:d2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==cm,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function g2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function v2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function y2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rv,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var b2=4,x2=[.125,.215,.35,.446,.526,.582],S2=20,C2=256,w2=new by,T2=new i_,E2=null,e4=0,t4=0,n4=!1,r4=new G,i4=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=r4}=i;E2=this._renderer.getRenderTarget(),e4=this._renderer.getActiveCubeFace(),t4=this._renderer.getActiveMipmapLevel(),n4=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c4(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s4(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(E2,e4,t4),this._renderer.xr.enabled=n4,e.scissorTest=!1,o4(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),E2=this._renderer.getRenderTarget(),e4=this._renderer.getActiveCubeFace(),t4=this._renderer.getActiveMipmapLevel(),n4=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hd,minFilter:hd,generateMipmaps:!1,type:Td,format:sf,colorSpace:om,depthBuffer:!1},r=a4(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=a4(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-b2+1+x2.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-b2?s=x2[o-e+b2-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new e0;h.setAttribute(`position`,new f1(f,3)),h.setAttribute(`uv`,new f1(p,2)),h.setAttribute(`faceIndex`,new f1(m,1)),r.push(new C0(h,null)),i>b2&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(S2),i=new G(0,1,0);return new xv({name:`SphericalGaussianBlur`,defines:{n:S2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:l4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new xv({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:C2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:l4(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new C0(new e0,e);this._renderer.compile(t,w2)}_sceneToCubeUV(e,t,n,r,i){let a=new yy(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(T2),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new C0(new fv,new d0({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(T2),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;o4(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=c4()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s4());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;o4(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,w2)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-b2?n-d+b2:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,o4(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,w2),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,o4(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,w2)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&W(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):S2;m>S2&&U(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${S2}`);let h=[],g=0;for(let e=0;e<S2;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];o4(t,3*v*(r>_-b2?r-_+b2:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,w2)}};function a4(e,t,n){let r=new bh(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function o4(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function s4(){return new xv({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:l4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function c4(){return new xv({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:l4(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function l4(){return`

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
	`}var u4=class extends bh{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cv(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fv(5,5,5),i=new xv({name:`CubemapFromEquirect`,uniforms:mv(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new C0(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=hd),new wy(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function d4(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i4(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new i4(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new u4(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function f4(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_m(`WebGLRenderer: `+e+` extension not supported.`),t}}}function p4(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?m1:p1)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function m4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function h4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function g4(e,t,n){let r=new WeakMap,i=new vh;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xh(h,p,m,u);g.type=wd,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new th(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var v4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function y4(e,t,n,r,i){let a=new bh(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new lv(t,n):void 0}),o=new bh(t,n,{type:Td,depthBuffer:!1,stencilBuffer:!1}),s=new e0;s.setAttribute(`position`,new h1([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new h1([0,2,0,0,2,0],2));let c=new Sv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new C0(s,c),u=new by(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},q.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=v4[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var b4=new _h,x4=new lv(1,1),S4=new xh,C4=new Sh,w4=new cv,T4=[],E4=[],e3=new Float32Array(16),t3=new Float32Array(9),n3=new Float32Array(4);function r3(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T4[i];if(a===void 0&&(a=new Float32Array(i),T4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i3(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a3(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o3(e,t){let n=E4[t];n===void 0&&(n=new Int32Array(t),E4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i3(n,t))return;e.uniform2fv(this.addr,t),a3(n,t)}}function l3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i3(n,t))return;e.uniform3fv(this.addr,t),a3(n,t)}}function u3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i3(n,t))return;e.uniform4fv(this.addr,t),a3(n,t)}}function d3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i3(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a3(n,t)}else{if(i3(n,r))return;n3.set(r),e.uniformMatrix2fv(this.addr,!1,n3),a3(n,r)}}function f3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i3(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a3(n,t)}else{if(i3(n,r))return;t3.set(r),e.uniformMatrix3fv(this.addr,!1,t3),a3(n,r)}}function p3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i3(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a3(n,t)}else{if(i3(n,r))return;e3.set(r),e.uniformMatrix4fv(this.addr,!1,e3),a3(n,r)}}function m3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i3(n,t))return;e.uniform2iv(this.addr,t),a3(n,t)}}function g3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i3(n,t))return;e.uniform3iv(this.addr,t),a3(n,t)}}function _3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i3(n,t))return;e.uniform4iv(this.addr,t),a3(n,t)}}function v3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i3(n,t))return;e.uniform2uiv(this.addr,t),a3(n,t)}}function b3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i3(n,t))return;e.uniform3uiv(this.addr,t),a3(n,t)}}function x3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i3(n,t))return;e.uniform4uiv(this.addr,t),a3(n,t)}}function S3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(x4.compareFunction=n.isReversedDepthBuffer()?518:515,a=x4):a=b4,n.setTexture2D(t||a,i)}function C3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C4,i)}function w3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||w4,i)}function T3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S4,i)}function E3(e,t){e.uniform1fv(this.addr,t)}function e6(e,t){let n=r3(t,this.size,2);e.uniform2fv(this.addr,n)}function t6(e,t){let n=r3(t,this.size,3);e.uniform3fv(this.addr,n)}function n6(e,t){let n=r3(t,this.size,4);e.uniform4fv(this.addr,n)}function r6(e,t){let n=r3(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i6(e,t){let n=r3(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a6(e,t){let n=r3(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o6(e,t){e.uniform1iv(this.addr,t)}function s6(e,t){e.uniform2iv(this.addr,t)}function c6(e,t){e.uniform3iv(this.addr,t)}function l6(e,t){e.uniform4iv(this.addr,t)}function u6(e,t){e.uniform1uiv(this.addr,t)}function d6(e,t){e.uniform2uiv(this.addr,t)}function f6(e,t){e.uniform3uiv(this.addr,t)}function p6(e,t){e.uniform4uiv(this.addr,t)}function m6(e,t,n){let r=this.cache,i=t.length,a=o3(n,i),o;i3(r,a)||(e.uniform1iv(this.addr,a),a3(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x4:b4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h6(e,t,n){let r=this.cache,i=t.length,a=o3(n,i);i3(r,a)||(e.uniform1iv(this.addr,a),a3(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C4,a[e])}function g6(e,t,n){let r=this.cache,i=t.length,a=o3(n,i);i3(r,a)||(e.uniform1iv(this.addr,a),a3(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||w4,a[e])}function _6(e,t,n){let r=this.cache,i=t.length,a=o3(n,i);i3(r,a)||(e.uniform1iv(this.addr,a),a3(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S4,a[e])}var v6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return s3;case 35664:return c3;case 35665:return l3;case 35666:return u3;case 35674:return d3;case 35675:return f3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return h3;case 35668:case 35672:return g3;case 35669:case 35673:return _3;case 5125:return v3;case 36294:return y3;case 36295:return b3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return T3}}(t.type)}},y6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return E3;case 35664:return e6;case 35665:return t6;case 35666:return n6;case 35674:return r6;case 35675:return i6;case 35676:return a6;case 5124:case 35670:return o6;case 35667:case 35671:return s6;case 35668:case 35672:return c6;case 35669:case 35673:return l6;case 5125:return u6;case 36294:return d6;case 36295:return f6;case 36296:return p6;case 35678:case 36198:case 36298:case 36306:case 35682:return m6;case 35679:case 36299:case 36307:return h6;case 35680:case 36300:case 36308:case 36293:return g6;case 36289:case 36303:case 36311:case 36292:return _6}}(t.type)}},b6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x6=/(\w+)(\])?(\[|\.)?/g;function S6(e,t){e.seq.push(t),e.map[t.id]=t}function C6(e,t,n){let r=e.name,i=r.length;for(x6.lastIndex=0;;){let a=x6.exec(r),o=x6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S6(n,l===void 0?new v6(s,e,t):new y6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b6(s),S6(n,e)),n=e}}}var w6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E6=37297,eb=0,tb=new K;function nb(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var rb={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ib=new G;function ab(e){return e!==``}function ob(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function lb(e){return e.replace(cb,db)}var ub=new Map;function db(e,t){let n=J[t];if(n===void 0){let e=ub.get(t);if(e!==void 0)n=J[e],U(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return lb(n)}var fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pb(e){return e.replace(fb,mb)}function mb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hb(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var gb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_b={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},vb={302:`ENVMAP_MODE_REFRACTION`},yb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:_b[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:vb[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:yb[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ab).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ab).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ab).join(`
`)).length>0&&(_+=`
`)):(g=[hb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ab).join(`
`),_=[hb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rb[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){q._getMatrix(tb,q.workingColorSpace,e);let t=`mat3( ${tb.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case sm:return[t,`LinearTransferOETF`];case cm:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(q.getLuminanceCoefficients(ib),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ib.x.toFixed(4)}, ${ib.y.toFixed(4)}, ${ib.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ab).join(`
`)),o=lb(o),o=ob(o,n),o=sb(o,n),s=lb(s),s=ob(s,n),s=sb(s,n),o=pb(o),s=pb(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=T6(i,i.VERTEX_SHADER,y),S=T6(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=nb(i,x,`vertex`),n=nb(i,S,`fragment`);W(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new w6(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,E6)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eb++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var xb=0,Sb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cb(e),t.set(e,n)),n}},Cb=class{constructor(e){this.id=xb++,this.code=e,this.usedTimes=0}};function wb(e,t,n,r,i,a){let o=new sg,s=new Sb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=d2[w];O=e.vertexShader,k=e.fragmentShader}else O=i.vertexShader,k=i.fragmentShader,s.update(i),A=s.getVertexShaderID(i),j=s.getFragmentShaderID(i);let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=h.isInstancedMesh===!0,F=h.isBatchedMesh===!0,I=!!i.map,ee=!!i.matcap,te=!!S,L=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=le&&!!i.anisotropyMap,ge=ue&&!!i.clearcoatMap,R=ue&&!!i.clearcoatNormalMap,_e=ue&&!!i.clearcoatRoughnessMap,ve=fe&&!!i.iridescenceMap,ye=fe&&!!i.iridescenceThicknessMap,z=pe&&!!i.sheenColorMap,be=pe&&!!i.sheenRoughnessMap,B=!!i.specularMap,V=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=me&&!!i.transmissionMap,Ce=me&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:F,batchingColor:F&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:te,envMapMode:te&&S.mapping,envMapCubeUVHeight:C,aoMap:L,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:R,clearcoatRoughnessMap:_e,dispersion:de,iridescence:fe,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:pe,sheenColorMap:z,sheenRoughnessMap:be,specularMap:B,specularColorMap:V,specularIntensityMap:xe,transmission:me,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:I&&m(i.map.channel),aoMapUv:L&&m(i.aoMap.channel),lightMapUv:ne&&m(i.lightMap.channel),bumpMapUv:re&&m(i.bumpMap.channel),normalMapUv:ie&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:z&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(i.sheenRoughnessMap.channel),specularMapUv:B&&m(i.specularMap.channel),specularColorMapUv:V&&m(i.specularColorMap.channel),specularIntensityMapUv:xe&&m(i.specularIntensityMap.channel),transmissionMapUv:Se&&m(i.transmissionMap.channel),thicknessMapUv:Ce&&m(i.thicknessMap.channel),alphaMapUv:Te&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ie||le),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(I||Te),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=d2[t];n=vv.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new bb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Tb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Eb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e8(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t8(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Eb),r.length>1&&r.sort(t||e8),i.length>1&&i.sort(t||e8)}}}function n8(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t8,e.set(t,[i])):n>=r.length?(i=new t8,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r8(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new G,color:new i_};break;case`SpotLight`:n={position:new G,direction:new G,color:new i_,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new i_,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new i_,groundColor:new i_};break;case`RectAreaLight`:n={color:new i_,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var i8=0;function a8(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o8(e){let t=new r8,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new th};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new th,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Ch,o=new Ch;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(a8);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=i8++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function s8(e){let t=new o8(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function c8(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s8(e),t.set(n,[a])):r>=i.length?(a=new s8(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u8=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d8=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],f8=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],p8=new Ch,m8=new G,h8=new G;function g8(e,t,n){let r=new sv,i=new th,a=new th,o=new vh,s=new Cv,c=new wv,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xv({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new th},radius:{value:4}},vertexShader:l8,fragmentShader:u8}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new e0;m.setAttribute(`position`,new f1(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new C0(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new bh(i.x,i.y,{format:ff,type:Td,minFilter:hd,magFilter:hd,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lv(i.x,i.y,wd),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=cf,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fd,d.map.depthTexture.magFilter=fd}else l.isPointLight?(d.map=new u4(i.x),d.map.depthTexture=new uv(i.x,Cd)):(d.map=new bh(i.x,i.y),d.map.depthTexture=new lv(i.x,i.y,Cd)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=cf,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=hd,d.map.depthTexture.magFilter=hd):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fd,d.map.depthTexture.magFilter=fd);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m8.setFromMatrixPosition(l.matrixWorld),e.position.copy(m8),h8.copy(e.position),h8.add(d8[t]),e.up.copy(f8[t]),e.lookAt(h8),e.updateMatrixWorld(),n.makeTranslation(-m8.x,-m8.y,-m8.z),p8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(p8,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new bh(i.x,i.y,{format:ff,type:Td})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _8(e,t){let n=new function(){let t=!1,n=new vh,r=null,i=new vh(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vm[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new i_(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new vh().fromArray(F),te=new vh().fromArray(I);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new i_(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new th,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):pm(`canvas`)}function g(e,t,n){let r=1,i=oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sm:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{P(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[ld]:e.REPEAT,[ud]:e.CLAMP_TO_EDGE,[dd]:e.MIRRORED_REPEAT},k={[fd]:e.NEAREST,[pd]:e.NEAREST_MIPMAP_NEAREST,[md]:e.NEAREST_MIPMAP_LINEAR,[hd]:e.LINEAR,[gd]:e.LINEAR_MIPMAP_NEAREST,[_d]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ae(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===lf,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=c2(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=c2(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=oe(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=oe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ie(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,re(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ie(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ie(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),j(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=re(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ie(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ie(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ee(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ee(i.__webglFramebuffer[0],t,0):ee(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[],ne=[];function re(e){return Math.min(i.maxSamples,e.samples)}function ie(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ae(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=oe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ie(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=re(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ie(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(L.length=0,ne.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(L.push(l),ne.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ne)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ie,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function y8(e,t){return{convert:function(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x8=`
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

}`,S8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xv({vertexShader:b8,fragmentShader:x8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C0(new pv(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C8=class extends ym{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new S8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new th,C=null,w=new yy;w.viewport=new vh;let T=new yy;T.viewport=new vh;let E=[w,T],D=new Ty,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Eg,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Eg,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Eg,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lf:cf,a=_.stencil?tf:Cd);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bh(d.textureWidth,d.textureHeight,{format:sf,type:vd,depthTexture:new lv(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bh(f.framebufferWidth,f.framebufferHeight,{format:sf,type:vd,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new G,P=new G;function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;F(D,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?function(e,t,n){N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sm*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new l2;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new yy,o.layers.enable(n),o.viewport=new vh,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new dv,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},w8=new Ch,T8=new K;T8.set(-1,0,0,0,1,0,0,0,1);function E8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_v(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ex(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return W(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nx=null,rx=class{constructor(e={}){let{canvas:t=function(){let e=pm(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vd}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mf,pf,df]),g=new Set([vd,Cd,xd,tf,Ed,ef]),_=new Uint32Array(4),v=new Int32Array(4),y=new G,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null;this._outputColorSpace=am;let O=0,k=0,A=null,j=-1,M=null,N=new vh,P=new vh,F=null,I=new i_(0),ee=0,te=t.width,L=t.height,ne=1,re=null,ie=null,ae=new vh(0,0,te,L),oe=new vh(0,0,te,L),se=!1,ce=new sv,le=!1,ue=!1,de=new Ch,fe=new G,pe=new vh,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return A===null?ne:1}let R=n;function _e(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),R===null){let t=`webgl2`;if((R=_e(t,e))===null)throw _e(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw W(`WebGLRenderer: `+e.message),e}let ve,ye,z,be,B,V,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut;function dt(){ve=new f4(R),ve.init(),ct=new y8(R,ve),ye=new v2(R,ve,e,ct),z=new _8(R,ve),ye.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),be=new h4(R),B=new Tb,V=new v8(R,ve,z,B,ye,ct,be),xe=new d4(T),Se=new u2(R),lt=new g2(R,Se),Ce=new p4(R,Se,be,lt),we=new _4(R,Ce,Se,lt,be),at=new g4(R,ye,V),nt=new y2(B),Te=new wb(T,xe,ve,ye,lt,nt),Ee=new E8(T,B),et=new n8,tt=new c8(ve),it=new h2(T,xe,z,we,p,s),rt=new g8(T,we,ye),ut=new ex(R,be,ye,z),ot=new _2(R,ve,be),st=new m4(R,ve,be),be.programs=Te.programs,T.capabilities=ye,T.extensions=ve,T.properties=B,T.renderLists=et,T.shadowMap=rt,T.state=z,T.info=be}dt(),m!==1009&&(w=new y4(m,t.width,t.height,r,i));let ft=new C8(T,R);function pt(e){e.preventDefault(),hm(`WebGLRenderer: Context Lost.`),E=!0}function mt(){hm(`WebGLRenderer: Context Restored.`),E=!1;let e=be.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),be.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Te.releaseProgram(e)}),e.isShaderMaterial&&Te.releaseShaderCache(e))})(e),B.remove(e)}(t)}function _t(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,en(e,t,n),e.side=0,e.needsUpdate=!0,en(e,t,n),e.side=2):en(e,t,n)}this.xr=ft,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(e){e!==void 0&&(ne=e,this.setSize(te,L,!1))},this.getSize=function(e){return e.set(te,L)},this.setSize=function(e,n,r=!0){ft.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(te=e,L=n,t.width=Math.floor(e*ne),t.height=Math.floor(n*ne),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(te*ne,L*ne).floor()},this.setDrawingBufferSize=function(e,n,r){te=e,L=n,ne=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),z.viewport(N.copy(ae).multiplyScalar(ne).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),z.scissor(P.copy(oe).multiplyScalar(ne).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){z.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(A!==null){let t=A.texture.format;e=h.has(t)}if(e){let e=A.texture.type,t=g.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),it.dispose(),et.dispose(),tt.dispose(),B.dispose(),xe.dispose(),we.dispose(),lt.dispose(),ut.dispose(),Te.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,yt),ft.removeEventListener(`sessionend`,bt),xt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=me),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=xe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(le===!0&&(ue===!0||e!==M)){let t=e===M&&r.id===j;nt.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nt.numPlanes||v.numIntersection!==nt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=en(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),N=v.uniforms;if(z.useProgram(C.program)&&(O=E=w=!0),r.id!==j&&(j=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||M!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,fe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),M!==e&&(M=e,O=E=!0)}if(v.needsLights&&(b.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,V),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,V),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let P=n.morphAttributes;if((P.position!==void 0||P.normal!==void 0||P.color!==void 0)&&at.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(nx===null&&(nx=new T0(tx,16,16,ff,Td),nx.name=`DFG_LUT`,nx.minFilter=hd,nx.magFilter=hd,nx.wrapS=ud,nx.wrapT=ud,nx.generateMipmaps=!1,nx.needsUpdate=!0),nx)),E){if(k.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,O),a&&r.fog===!0&&Ee.refreshFogUniforms(N,a),Ee.refreshMaterialUniforms(N,r,ne,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;N.probesSH.value=e.texture,N.probesMin.value.copy(e.boundingBox.min),N.probesMax.value.copy(e.boundingBox.max),N.probesResolution.value.copy(e.resolution)}w6.upload(R,tn(v),N,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w6.upload(R,tn(v),N,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,C),ut.bind(n,C)}}return C}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ce.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Se.get(c),(g=st).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ge()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),x=tt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];_t(a,n,e),r.add(a)}else _t(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){B.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(){xt.stop()}function bt(){xt.start()}let xt=new l2;function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let t=we.update(e),i=e.material;i.visible&&b.push(e,t,i,n,pe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=we.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),pe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,pe.z,o)}}else i.visible&&b.push(e,t,i,n,pe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),le===!0&&nt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(N.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new bh(1,1,{generateMipmaps:!0,type:e?Td:vd,minFilter:_d,samples:Math.max(4,ye.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(I),(ee=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&it.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),le===!0&&nt.setGlobalState(T.clippingPlanes,r),Tt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(I,ee),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function en(e,t,n){t.isScene!==!0&&(t=me);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Te.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Te.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=xe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nn(e,s),d}else s.uniforms=Te.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Te.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nt.uniform),nn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}xt.setAnimationLoop(function(e){vt&&vt(e)}),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){vt=e,ft.setAnimationLoop(e),e===null?xt.stop():xt.start()},ft.addEventListener(`sessionstart`,yt),ft.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=w!==null&&(A===null||n)&&w.begin(T,A);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,A),x=tt.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(de,fm,t.reversedDepth),ue=this.localClippingEnabled,le=nt.init(this.clippingPlanes,ue),b=et.get(e,S.length),b.init(),S.push(b),ft.enabled===!0&&ft.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,T.sortObjects)}St(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(re,ie),(he=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1)&&it.addToRenderList(b,e),this.info.render.frame++,le===!0&&nt.beginShadows();let i=x.state.shadowsArray;if(rt.render(i,e,t),le===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);he&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(b,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),he&&it.render(e),Ct(b,e,t)}A!==null&&k===0&&(V.updateMultisampleRenderTarget(A),V.updateRenderTargetMipmap(A)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),lt.resetDefaultState(),j=-1,M=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),le===!0&&nt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let rn=R.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){A=e,O=t,k=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),P.copy(e.scissor),F=e.scissorTest,z.viewport(N),z.scissor(P),z.setScissorTest(F),j=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),P.copy(e.scissor),F=e.scissorTest}else N.copy(ae).multiplyScalar(ne).floor(),P.copy(oe).multiplyScalar(ne).floor(),F=se;if(n!==0&&(r=rn),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(N),z.scissor(P),z.setScissorTest(F),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}j=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),!ye.textureFormatReadable(c)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ye.textureTypeReadable(l)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=A===null?null:B.get(A).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),!ye.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ye.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0);let f=A===null?null:B.get(A).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,f);let p=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,p,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.deleteBuffer(d),R.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()};let an=R.createFramebuffer(),on=R.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,an),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,on);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){O=0,k=0,A=null,z.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fm}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},ix=`"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`,ax=`"Avenir Next", "Segoe UI", system-ui, sans-serif`,ox=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),sx=(e,t)=>{let n=Math.min(1,Math.max(0,t))*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return((e,t,n)=>[0,1,2].map(r=>e[r]+(t[r]-e[r])*n))(e[r],e[r+1],n-r)},cx=[`#456b80`,`#6a8f94`,`#3f7375`,`#7f9d96`,`#587f9b`,`#5a8579`].map(ox),lx=[`#a4683c`,`#bd8d57`,`#8f5a3d`,`#c4a06c`,`#b07848`].map(ox),ux={plain:ox(`#a9a86c`),hill:ox(`#8f8a55`),mountain:ox(`#857a72`),desert:ox(`#d3b27c`),forest:ox(`#4f7350`),marsh:ox(`#5f8f8a`),urban:ox(`#c4574b`)},dx=[`#3f6b52`,`#7d9560`,`#c4b578`,`#a67c52`,`#8a6a5c`,`#e6e2dc`].map(ox),fx=[`#8f2f2a`,`#c9803f`,`#d9c46a`,`#5d9068`].map(ox),px=[`#5f8f5c`,`#c58a3e`,`#6f8fb4`,`#b0584c`,`#8b72ab`,`#cdb653`].map(ox),mx=[`#33404a`,`#4f6670`,`#7b9289`,`#b9b48a`,`#e4d6a6`].map(ox),hx=[`#3f7fa6`,`#86b3c4`,`#c9c3a6`,`#d9925a`,`#b8483d`].map(ox),gx=[`#3b4a52`,`#d9b45f`,`#8a6fb0`,`#c96b5c`].map(ox),_x=[`#3b4a52`,`#6f6a55`,`#a3894f`,`#d0a64e`,`#f0cf72`].map(ox),vx=[`#3b4a52`,`#8a6fb0`,`#b9a26a`,`#d08a4e`,`#c4574b`].map(ox),yx=ox(`#3b4146`);function bx(e,t,n){return{legend:e.map((r,i)=>({color:t[i],text:n(r,i+1<e.length?e[i+1]:null)})),pick:n=>{let r=0;for(;r+1<e.length&&n>=e[r+1];)r++;return t[r]}}}var xx=(e,t,n)=>e<=0?`Under ${n(t)}`:t===null?`${n(e)} and over`:`${n(e)} to ${n(t)}`;function Sx(e,t={parties:[]}){let{file:n}=e,r=n.tiles,i=n.regions,a=function(e){let t=e.file.regions,n=e.file.tiles.region,r=t.map(()=>new Set);e.neighbours.forEach((e,t)=>e.forEach(e=>{n[e.tile]!==n[t]&&r[n[t]].add(n[e.tile])}));let i=t.map(()=>-1),a=t.map(()=>0);for(let e of[...t.keys()].sort((e,t)=>r[t].size-r[e].size||e-t)){let n=new Set([...r[e]].map(n=>t[n].country===t[e].country?i[n]:-1)),o=(t[e].country===`US`?cx:lx).length,s=[...Array(o).keys()].filter(e=>!n.has(e)),c=t[e].country===`US`?0:10;i[e]=(s.length?s:[0]).sort((e,t)=>a[c+e]-a[c+t]||e-t)[0],a[c+i[e]]++}return i}(e),o=r.region.map((e,t)=>((Math.imul(t+1,0x9e3779b1)>>>24)/255-.5)*12),s=(e,t)=>[e[0]+o[t],e[1]+o[t],e[2]+o[t]],c=new Set(n.ports.map(e=>e.tile)),l=new Set(n.airports.map(e=>e.tile)),u=i.map(()=>0);r.region.forEach((e,t)=>{u[e]+=r.area[t]});let d=[0,.25,.5,.75,1].map(e=>sx(fx,e)),f=e=>`${Math.round(e*100)}%`,p=bx([0,10,50,200,1e3],mx,(e,t)=>`${xx(e,t,e=>e.toLocaleString(`en-US`))} a km²`),m=bx([0,40,55,70,85],d,(e,t)=>xx(e,t,String)),h=bx([0,.4,.55,.7,.8],d,(e,t)=>xx(e,t,f)),g=bx([0,.5,.7,.8,.9],d,(e,t)=>xx(e,t,f)),_=(e,t,n)=>e&&r.region[t]<e.length?n(e[r.region[t]]):yx,v=(e,t)=>{let n=e.people,r=e.seeking[t],i=n[t*5]+n[t*5+1]+n[t*5+2]+n[t*5+3]+r;return i>0?r/i:0},y=(e,t)=>!!e.people&&!!e.seeking&&r.region[t]<e.seeking.length&&r.region[t]*5<e.people.length,b=(e,t)=>(n,r)=>n<=0?`Under ${e(r)} ${t}`:r===null?`${e(n)} ${t} or more`:`${e(n)} to ${e(r)} ${t}`,x=e=>`${+(e*100).toFixed(1)}%`,S=bx([0,.002,.005,.01,.03],mx,b(x,`of supply`)),C=bx([0,.8,.95,1.05,1.25],hx,b(f,`of base`)),w=bx([0,.1,.25,.5,.9],[...d].reverse(),b(f,`full`)),T=bx([0,.03,.05,.08,.12],[...d].reverse(),b(f,`looking`)),E=[`No company`,`Your company`,`Other companies`,`Yours and others`],D=(e,t)=>e&&r.region[t]<e.length?e[r.region[t]]:null,O=(e,t)=>e===null?null:t(e),k=[`Federal`,`State`,`City`],A=bx([0,.5,.75,.9,1],d,(e,t)=>e>=1?`Every work serves fully`:e>=.9?`90% to under 100% served`:b(f,`served`)(e,t)),j=bx([0,Number.MIN_VALUE,.05,.2,.5],_x,(e,t)=>e<=0?`None`:e<.05?`Under 5% of its works`:b(f,`of its works`)(e,t)),M=t.evidence??{open:.2,charge:1},N=[ox(`#3b4a52`),d[3],d[1],d[0]],P=bx([0,Number.MIN_VALUE,M.open,M.charge],N,(e,t)=>e<=0?`No evidence`:e<M.open?`Under ${t}, no case`:t===null?`${e} or more, can be charged`:`${e} to ${t}, a case can open`),F=bx([0,.25,.5],[vx[2],vx[3],vx[4]],b(f,`exempt`)),I=[{color:vx[0],text:`None`},{color:vx[1],text:`Asked, not decided`},...F.legend],ee=e=>e<0?vx[1]:e>0?F.pick(e):vx[0],te=(e,n)=>{let i=r.region[e],a=D(n.publicLow,e),o=n.publicLine?.[i]??-1,s=n.publicLayer?.[i]??-1;if(a===null||o<0||s<0)return null;let c=n.publicCondition?.[i],l=`${k[s]} ${(t.lines?.[o]??`Work ${o}`).toLowerCase()}`,u=c===void 0?``:`, condition ${f(c)}`;return a>=1?`All works serve fully. Nearest to failing: ${l}${u}`:`Weakest: ${l}, ${(e=>`${Math.floor(e*1e3+1e-9)/10}%`)(a)} served${u}`},L={both:ox(`#d9b45f`),port:ox(`#5b9bb0`),air:ox(`#a98bb5`),coast:ox(`#3f5a66`),none:ox(`#3b4146`)};return[{id:`regions`,name:`Regions`,key:`1`,color:e=>{let t=r.region[e];return s((i[t].country===`US`?cx:lx)[a[t]],e)},legend:[{color:cx[0],text:`United States`},{color:lx[0],text:`Mexico`}]},{id:`terrain`,name:`Terrain`,key:`2`,color:e=>s(ux[n.terrainNames[r.terrain[e]]],e),legend:n.terrainNames.map(e=>({color:ux[e],text:e[0].toUpperCase()+e.slice(1)}))},{id:`height`,name:`Height`,key:`3`,color:e=>sx(dx,Math.sqrt(Math.max(0,r.elev[e])/3e3)),legend:[0,300,1e3,2e3,3e3].map(e=>({color:sx(dx,Math.sqrt(e/3e3)),text:`${e.toLocaleString(`en-US`)} m`}))},{id:`access`,name:`Ports and airports`,key:`4`,color:e=>c.has(e)?l.has(e)?L.both:L.port:l.has(e)?L.air:r.coast[e]||r.shore[e]?L.coast:L.none,legend:[{color:L.both,text:`Port and airport`},{color:L.port,text:`Port`},{color:L.air,text:`Airport`},{color:L.coast,text:`Shore, no port`},{color:L.none,text:`Inland`}]},{id:`roads`,name:`Road wear (test data)`,key:`5`,live:!0,color:(e,t)=>sx(fx,t.road?t.road[e]:1),legend:[0,1/3,2/3,1].map(e=>({color:sx(fx,e),text:`${Math.round(e*100)}%`}))},{id:`politics`,name:`Governors' party`,key:`6`,live:!0,color:(e,t)=>_(t.party,e,e=>e>=0&&e<px.length?px[e]:yx),legend:t.parties.map((e,t)=>({color:px[t%px.length],text:e.name}))},{id:`population`,name:`Population`,key:`7`,live:!0,color:(e,t)=>t.people&&r.region[e]*5<t.people.length?p.pick(((e,t)=>e[t*5]+e[t*5+1]+e[t*5+2]+e[t*5+3]+e[t*5+4])(t.people,r.region[e])/u[r.region[e]]):yx,legend:p.legend},{id:`condition`,name:`Works condition`,key:`8`,live:!0,color:(e,t)=>_(t.condition,e,g.pick),legend:g.legend},{id:`legitimacy`,name:`Legitimacy`,key:`9`,live:!0,color:(e,t)=>_(t.legitLow,e,m.pick),legend:m.legend},{id:`capacity`,name:`State capacity`,key:`0`,live:!0,color:(e,t)=>_(t.capacityLow,e,h.pick),legend:h.legend},{id:`goods`,name:`Goods`,key:`g`,live:!0,good:!0,color:(e,t)=>_(t.goodShare,e,S.pick),legend:S.legend,value:(e,t)=>O(D(t.goodShare,e),e=>`${x(e)} of all supply`)},{id:`price`,name:`Price`,key:`p`,live:!0,good:!0,color:(e,t)=>_(t.goodPrice,e,C.pick),legend:C.legend,value:(e,t)=>O(D(t.goodPrice,e),e=>`${f(e)} of base price`)},{id:`freight`,name:`Freight`,key:`t`,live:!0,color:(e,t)=>_(t.freight,e,w.pick),legend:w.legend,value:(e,t)=>O(D(t.freight,e),e=>`Fullest route ${f(e)} full`)},{id:`ownership`,name:`Owners`,key:`o`,live:!0,color:(e,t)=>_(t.owner,e,e=>gx[e]??yx),legend:E.map((e,t)=>({color:gx[t],text:e})),value:(e,t)=>O(D(t.owner,e),e=>E[e]??``)},{id:`public`,name:`Public condition`,key:`u`,live:!0,color:(e,t)=>_(t.publicLow,e,A.pick),legend:A.legend,value:te},{id:`control`,name:`Your control`,key:`y`,live:!0,color:(e,t)=>_(t.control,e,j.pick),legend:j.legend,value:(e,t)=>O(D(t.control,e),e=>`You run or replace ${x(e)} of its works`)},{id:`evidence`,name:`Evidence`,key:`v`,live:!0,color:(e,t)=>_(t.evidence,e,P.pick),legend:P.legend,value:(e,t)=>O(D(t.evidence,e),n=>n>0?`Evidence ${n.toFixed(2)}, held by the ${k[t.evidenceLayer?.[r.region[e]]??0].toLowerCase()} government`:`No evidence against you`)},{id:`exemptions`,name:`Exemptions`,key:`x`,live:!0,color:(e,t)=>_(t.exempt,e,ee),legend:I,value:(e,t)=>O(D(t.exempt,e),e=>e<0?`Exemption asked, not decided`:e>0?`${x(e)} of profit tax exempt`:`No exemption`)},{id:`workforce`,name:`Jobs`,key:`j`,live:!0,color:(e,t)=>y(t,e)?T.pick(v(t,r.region[e])):yx,legend:T.legend,value:(e,t)=>y(t,e)?`${x(v(t,r.region[e]))} of workers looking`:null}]}var Cx={PER:5e-4,MAX:24,DRIFT:.04};function wx(e,t){if(!(e>0)||!(t>0))return 0;let n=Math.round(e/(t*Cx.PER));return n<1?1:n>Cx.MAX?Cx.MAX:n}var Tx=[{color:[244,200,94],size:[7,4]},{color:[214,120,92],size:[13,4]},{color:[140,205,230],size:[10,6]},{color:[240,240,236],size:[6,6]}],Ex=`in vec2 position; in vec4 at; in float look; uniform mat4 projectionMatrix, viewMatrix; uniform vec2 screen; uniform float dpr; uniform vec4 sizes[4];
out vec2 uv; flat out int mode;
void main() {
  mode = int(look + 0.5); vec2 hs = sizes[mode].xy * 0.5 * dpr;
  vec4 p = projectionMatrix * viewMatrix * vec4(at.xy, 0.0, 1.0), q = projectionMatrix * viewMatrix * vec4(at.xy + at.zw, 0.0, 1.0);
  vec2 d = (q.xy - p.xy) * screen; float l = length(d); vec2 dir = l > 1e-6 ? d / l : vec2(1.0, 0.0), n = vec2(-dir.y, dir.x);
  vec2 off = dir * position.x * (hs.x + dpr) + n * position.y * (hs.y + dpr);
  uv = position * (hs + dpr) / hs;
  gl_Position = vec4(p.xy + off / (screen * 0.5), 0.0, 1.0);
}`,e5=`precision highp float; in vec2 uv; flat in int mode; uniform vec3 colours[4]; out vec4 frag;
void main() { frag = vec4(max(abs(uv.x), abs(uv.y)) > 1.0 ? vec3(0.06, 0.07, 0.08) : colours[mode], 1.0); }`,t5=class{mesh;drawn;geo=new xy;mat;at=new Float32Array;look=new Float32Array;ends=new Float32Array;modes=new Uint8Array;constructor(){this.geo.setAttribute(`position`,new f1(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),this.geo.setIndex([0,1,2,0,2,3]),this.grow(256),this.geo.instanceCount=0,this.mat=new Sv({glslVersion:dm,vertexShader:Ex,fragmentShader:e5,transparent:!0,side:2,depthTest:!1,depthWrite:!1,uniforms:{screen:{value:new th(1,1)},dpr:{value:1},sizes:{value:Tx.map(e=>new vh(e.size[0],e.size[1],0,0))},colours:{value:Tx.map(e=>new G(e.color[0]/255,e.color[1]/255,e.color[2]/255))}}}),this.mesh=new C0(this.geo,this.mat),this.drawn={count:0,byEdge:new Int32Array}}setEdges(e,t){if(e.length!==t.length*4)throw Error(`four numbers for each edge`);this.ends=e,this.modes=t,this.drawn.byEdge=new Int32Array(t.length)}update(e,t,n){let r=this.modes.length,i=this.drawn.byEdge,a=0;for(let n=0;n<r;n++)i[n]=wx(n<e.length?e[n]:0,t),a+=i[n];a*4>this.at.length&&this.grow(a*2);let o=this.at,s=this.look,c=this.ends,l=n*Cx.DRIFT,u=0;for(let e=0;e<r;e++){let t=i[e];if(!t)continue;let n=c[e*4],r=c[e*4+1],a=c[e*4+2]-n,d=c[e*4+3]-r;for(let i=0;i<t;i++){let c=i%2==1,f=(i+.5)/t,p=f+l-Math.floor(f+l),m=c?1-p:p;o[u*4]=n+a*m,o[u*4+1]=r+d*m,o[u*4+2]=c?-a:a,o[u*4+3]=c?-d:d,s[u]=this.modes[e],u++}}this.drawn.count=u,this.geo.instanceCount=u,this.geo.getAttribute(`at`).needsUpdate=!0,this.geo.getAttribute(`look`).needsUpdate=!0}resize(e,t,n){this.mat.uniforms.screen.value.set(e,t),this.mat.uniforms.dpr.value=n}grow(e){this.geo.dispose(),this.at=new Float32Array(e*4),this.look=new Float32Array(e),this.geo.setAttribute(`at`,new E0(this.at,4)),this.geo.setAttribute(`look`,new E0(this.look,1))}},n5=64,r5=1516590,i5=2765368,a5=1913920,o5=`in vec2 position; in float owner; uniform mat4 projectionMatrix, viewMatrix; flat out int id;
void main() { id = int(owner + 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(position, 0.0, 1.0); }`,s5=`precision highp float; precision highp int; flat in int id; uniform sampler2D colours, states; out vec4 frag;
void main() {
  ivec2 at = ivec2(id % ${n5}, id / ${n5});
  vec3 c = texelFetch(colours, at, 0).rgb;
  vec4 s = texelFetch(states, at, 0);                     // r: hovered, g: selected, b: in the selected region
  c = mix(c, vec3(1.0, 0.96, 0.86), s.b * 0.16 + s.r * 0.16 + s.g * 0.34);
  frag = vec4(c, 1.0);
}`,c5=`in vec2 position; in vec4 seg; uniform mat4 projectionMatrix, viewMatrix; uniform vec2 screen; uniform float width; out float across;
void main() {
  vec4 a = projectionMatrix * viewMatrix * vec4(seg.xy, 0.0, 1.0), b = projectionMatrix * viewMatrix * vec4(seg.zw, 0.0, 1.0);
  vec2 pa = a.xy * screen * 0.5, pb = b.xy * screen * 0.5, d = pb - pa; float l = length(d);
  vec2 dir = l > 1e-4 ? d / l : vec2(1.0, 0.0), n = vec2(-dir.y, dir.x);
  float w = width * 0.5 + 0.7;
  vec2 p = mix(pa, pb, position.x) + dir * (position.x * 2.0 - 1.0) * width * 0.4 + n * position.y * w;
  across = position.y * w; gl_Position = vec4(p / (screen * 0.5), 0.0, 1.0);
}`,l5=`precision highp float; in float across; uniform vec3 colour; uniform float alpha, width; out vec4 frag;
void main() { frag = vec4(colour, alpha * clamp(width * 0.5 + 0.5 - abs(across), 0.0, 1.0)); }`,u5=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),d5=class{map;camera;controls;modes;mode;hovered=-1;selected=-1;timing={frame:0,gap:0,mode:0,frames:0};onHover=()=>{};onSelect=()=>{};renderer;scene=new o_;eye=new by(-1,1,1,-1,-10,10);colours=new Uint8Array(16384);states=new Uint8Array(16384);colourTex;stateTex;lines=[];vehicles=new t5;labelCanvas=document.createElement(`canvas`);labels;live={};dirty=!0;last=0;pointer=null;constructor(e,t,n){if(t.tileCount>4096)throw Error(`too many tiles for the tile texture`);this.map=t,this.modes=Sx(t,n),this.mode=this.modes[0],this.camera=new id(t.bounds),q.enabled=!1,this.renderer=new rx({antialias:!0,powerPreference:`high-performance`}),this.renderer.setClearColor(r5),this.renderer.outputColorSpace=om,this.renderer.sortObjects=!0;let r=this.renderer.domElement;r.className=`map`,this.labelCanvas.className=`labels`,e.append(r,this.labelCanvas);let i=e=>{let t=new T0(e,n5,n5,sf,vd);return t.needsUpdate=!0,t};this.colourTex=i(this.colours),this.stateTex=i(this.states),this.build(),this.labels=function(e){let{tiles:t,regions:n,cities:r,ports:i}=e.file;return{regions:n.map((n,r)=>{let i=e.regionTiles[r],a=i.reduce((e,n)=>e+t.area[n],0),o=i.reduce((e,n)=>e+t.x[n]*t.area[n],0)/a,s=i.reduce((e,n)=>e+t.y[n]*t.area[n],0)/a,c=e.tileAt(o,s),l=i.reduce((e,n)=>Math.hypot(t.x[e]-o,t.y[e]-s)<=Math.hypot(t.x[n]-o,t.y[n]-s)?e:n),u=c>=0&&t.region[c]===r,d=n.name.split(` `),f=[``];for(let e of d){let t=f.length-1;f[t]&&(f[t]+e).length>10?f.push(e):f[t]=`${f[t]} ${e}`.trim()}return{text:f,x:u?o:t.x[l],y:u?s:t.y[l],tiles:i.length,km:Math.sqrt(a)}}).sort((e,t)=>t.km-e.km),cities:[...r].sort((e,t)=>t.pop-e.pop),ports:i}}(t),this.recolour(),this.controls=new cd(r,this.camera,{hover:(e,t)=>{this.pointer=[e,t],this.point()},leave:()=>{this.pointer=null,this.setHover(-1,0,0)},click:(e,t)=>this.select(this.map.tileAt(...this.camera.toMap(e,t))),focus:()=>this.focus(),changed:()=>{this.dirty=!0}}),new ResizeObserver(()=>this.resize(e)).observe(e),this.resize(e),requestAnimationFrame(this.tick)}setMode(e){let t=this.modes.find(t=>t.id===e);if(!t)throw Error(`no map mode ${e}`);let n=performance.now();this.mode=t,this.recolour(),this.timing.mode=performance.now()-n}setLive(e){this.live=e,this.mode.live&&this.recolour()}setEdges(e,t){this.vehicles.setEdges(e,t),this.dirty=!0}setFreight(e,t,n){this.vehicles.update(e,t,n),this.dirty=!0}valueAt(e){return e>=0&&this.mode.value?this.mode.value(e,this.live):null}select(e){this.selected=e;let t=e<0?-1:this.map.file.tiles.region[e];for(let n=0;n<this.map.tileCount;n++)this.states[n*4+1]=n===e?255:0,this.states[n*4+2]=t>=0&&this.map.file.tiles.region[n]===t?255:0;this.stateTex.needsUpdate=!0,this.dirty=!0,this.onSelect(e)}focus(){this.dirty=!0,this.selected<0?this.home():this.camera.fit(this.map.boxOf(this.map.regionTiles[this.map.file.tiles.region[this.selected]]))}home(e=!1){let t=this.map.file.regions;this.camera.fit(this.map.boxOf(this.map.file.tiles.region.flatMap((e,n)=>t[e].state===`US-AK`||t[e].state===`US-HI`?[]:[n])),.02,e),this.dirty=!0}redraw(){this.dirty=!0}drawNow(){let e=performance.now(),t=this.renderer.getContext();return this.draw(),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-e}point(){this.pointer&&this.setHover(this.map.tileAt(...this.camera.toMap(...this.pointer)),...this.pointer)}setHover(e,t,n){e!==this.hovered&&(this.hovered>=0&&(this.states[this.hovered*4]=0),e>=0&&(this.states[e*4]=255),this.hovered=e,this.stateTex.needsUpdate=!0,this.dirty=!0),this.onHover(e,t,n)}recolour(){for(let e=0;e<this.map.tileCount;e++){let t=this.mode.color(e,this.live);for(let n=0;n<3;n++)this.colours[e*4+n]=Math.min(255,Math.max(0,t[n]));this.colours[e*4+3]=255}this.colourTex.needsUpdate=!0,this.dirty=!0}build(){let{map:e}=this,t=e.extra(`neutral`),n=e.extra(`lakes`),r=e.borders(),i=e=>new d0({color:e,side:2,depthTest:!1,depthWrite:!1}),a=new Sv({glslVersion:dm,vertexShader:o5,fragmentShader:s5,side:2,depthTest:!1,depthWrite:!1,uniforms:{colours:{value:this.colourTex},states:{value:this.stateTex}}}),o=[...r.coast,...t.lines];this.addLines(o,1847099,1,e=>({width:10+14*u5(e,.1,1),alpha:1})),this.addLines(o,2310222,2,e=>({width:4+6*u5(e,.1,1),alpha:1})),this.addMesh(t.mesh,i(i5),3),this.addMesh(e.mesh(),a,4),this.addMesh(n.mesh,i(a5),5);let s=e.rivers(),c=(e,t)=>s.filter(n=>n.rank>=e&&n.rank<=t).map(e=>e.line);this.addLines(c(0,5),2904419,6,e=>({width:.8+1.4*u5(e,.2,2),alpha:.75})),this.addLines(c(6,8),2904419,6,e=>({width:.7+.9*u5(e,.4,2),alpha:.7*u5(e,.25,.5)}));let l=e.links(`rail`),u=e.links(`roads`);this.addLines(l[1],1905424,6,e=>({width:1.2+1*u5(e,.3,2),alpha:.7*u5(e,.2,.45)})),this.addLines(u[1],0xd8c9a8,6,e=>({width:.7+.8*u5(e,.3,2),alpha:.45*u5(e,.3,.6)})),this.addLines(u[2],0xf4c85e,6,e=>({width:1.3+1.5*u5(e,.2,2),alpha:.45+.45*u5(e,.12,.5)})),this.addLines(r.tile,1055007,7,e=>({width:.7+.5*u5(e,.3,2),alpha:.12+.43*u5(e,.12,.6)})),this.addLines(r.region,0xe9dfc6,8,e=>({width:.9+.9*u5(e,.12,1),alpha:.5+.25*u5(e,.12,.6)})),this.addLines(r.state,0xf0e6cf,9,e=>({width:1.2+1.4*u5(e,.12,1),alpha:.85})),this.addLines(r.coast,989214,9,e=>({width:.9+.6*u5(e,.2,1),alpha:.8})),this.addLines(r.country,1314829,10,e=>({width:4+3*u5(e,.12,1),alpha:.9})),this.addLines(r.country,0xffd98a,11,e=>({width:1.8+1.4*u5(e,.12,1),alpha:1})),this.add(this.vehicles.mesh,12)}addMesh(e,t,n){let r=new e0,i=new Float32Array(e.position.length/2*3),a=t instanceof Sv;for(let t=0;t<e.position.length/2;t++)i[t*3]=e.position[t*2],i[t*3+1]=e.position[t*2+1];r.setAttribute(`position`,a?new f1(e.position,2):new f1(i,3)),a&&r.setAttribute(`owner`,new f1(e.owner,1)),r.setIndex(new f1(e.index,1)),this.add(new C0(r,t),n)}addLines(e,t,n,r){let i=e.reduce((e,t)=>e+t.length/2-1,0),a=new Float32Array(i*4),o=0;for(let t of e)for(let e=0;e+3<t.length;e+=2)a[o++]=t[e],a[o++]=t[e+1],a[o++]=t[e+2],a[o++]=t[e+3];let s=new xy;s.setAttribute(`position`,new f1(new Float32Array([0,-1,1,-1,1,1,0,1]),2)),s.setAttribute(`seg`,new E0(a,4)),s.setIndex([0,1,2,0,2,3]),s.instanceCount=i;let c=new i_(t),l=new Sv({glslVersion:dm,vertexShader:c5,fragmentShader:l5,transparent:!0,side:2,depthTest:!1,depthWrite:!1,uniforms:{colour:{value:new G(c.r,c.g,c.b)},alpha:{value:1},width:{value:1},screen:{value:new th(1,1)}}}),u=new C0(s,l);this.lines.push({mesh:u,mat:l,style:r}),this.add(u,n)}add(e,t){e.material.transparent=!0,e.geometry.boundingSphere=new y1(void 0,1/0),e.renderOrder=t,e.frustumCulled=!1,this.scene.add(e)}resize(e){let t=e.clientWidth,n=e.clientHeight,r=Math.min(2,devicePixelRatio||1);t&&n&&(this.renderer.setPixelRatio(r),this.renderer.setSize(t,n),this.labelCanvas.width=Math.round(t*r),this.labelCanvas.height=Math.round(n*r),this.labelCanvas.style.width=`${t}px`,this.labelCanvas.style.height=`${n}px`,this.camera.resize(t,n),this.dirty=!0)}tick=e=>{requestAnimationFrame(this.tick);let t=Math.min(100,e-this.last||16);this.timing.gap=e-this.last,this.last=e;let n=this.controls.step(t),r=this.camera.step(t);(n||r)&&this.point(),(n||r||this.dirty)&&this.draw()};draw(){let e=performance.now(),t=this.camera,n=this.renderer.getPixelRatio(),r=t.width/2/t.scale,i=t.height/2/t.scale;this.eye.left=t.x-r,this.eye.right=t.x+r,this.eye.top=t.y+i,this.eye.bottom=t.y-i,this.eye.updateProjectionMatrix();for(let e of this.lines){let r=e.style(t.scale),i=e.mat.uniforms;e.mesh.visible=r.alpha>.01,i.alpha.value=r.alpha,i.width.value=r.width*n,i.screen.value.set(t.width*n,t.height*n)}this.vehicles.resize(t.width*n,t.height*n,n),this.renderer.render(this.scene,this.eye),function(e,t,n,r){e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,n.width,n.height),e.lineJoin=`round`;let i=[],a=n.scale,o=(e,t,r,a)=>r<0||a<0||e>n.width||t>n.height||i.some(n=>e<n[2]&&r>n[0]&&t<n[3]&&a>n[1])?!1:(i.push([e,t,r,a]),!0),s=(t,n,r,i,a,o)=>{e.strokeStyle=a,e.lineWidth=o,e.strokeText(t,n,r),e.fillStyle=i,e.fillText(t,n,r)};e.textBaseline=`middle`;let c=a<.16?6e6:a<.3?25e5:a<.5?9e5:a<.9?25e4:a<1.6?6e4:0,l=t=>{let[r,i]=n.toScreen(t.x,t.y);if(r<-20||i<-20||r>n.width+20||i>n.height+20)return;let a=t.pop>3e6?13:t.pop>5e5?12:11,c=t.pop>3e6?3.6:t.pop>5e5?2.8:2;e.font=`500 ${a}px ${ax}`;let l=e.measureText(t.name).width;o(r-c-1,i-a/2-2,r+c+l+6,i+a/2+2)&&(e.beginPath(),t.capital?e.rect(r-c,i-c,2*c,2*c):e.arc(r,i,c,0,7),e.fillStyle=`#fbf3df`,e.strokeStyle=`#141b20`,e.lineWidth=1.4,e.fill(),e.stroke(),s(t.name,r+c+4,i+.5,`#fffaf0`,`rgba(14,20,25,.8)`,3))},u=Math.max(c,15e5),d=t.cities.filter(e=>e.pop>=c||e.capital>0&&a>.45);e.textAlign=`left`;for(let e of d)e.pop>=u&&l(e);e.textAlign=`center`;for(let r of t.regions){let t=r.km*a,i=Math.min(26,Math.max(10,t/9.5));if(t<62)continue;let[c,l]=n.toScreen(r.x,r.y);if(c<-200||l<-100||c>n.width+200||l>n.height+100)continue;e.font=`600 ${i}px ${ix}`,e.letterSpacing=`${i*.08}px`;let u=Math.max(...r.text.map(t=>e.measureText(t.toUpperCase()).width)),d=r.text.length*i*1.12;if(u>t*1.25)continue;let f=[0,-.7,.7,-1.2,1.2].find(e=>o(c-u/2-2,l-d/2+e*d,c+u/2+2,l+d/2+e*d));if(f===void 0)continue;let p=l-d/2+f*d;r.text.forEach((e,t)=>s(e.toUpperCase(),c,p+i*1.12*(t+.5),`rgba(250,244,230,.93)`,`rgba(14,20,25,.55)`,3))}e.letterSpacing=`0px`,e.textAlign=`left`;for(let e of d)e.pop<u&&l(e)}(this.labelCanvas.getContext(`2d`),this.labels,t,n),this.dirty=!1,this.timing.frame=performance.now()-e,this.timing.frames++}},f5=[`Labour`,`Skilled`,`Professional`,`Owners`,`Dependents`],p5=[`food`,`housing`,`power`,`health`,`goods`],m5=(e,t)=>be.reduce((n,r)=>n+e.region.col[r][t],0);function h5(e,t,n){let r=m5(e,t);return r>0?be.reduce((r,i,a)=>r+e.region.col[i][t]*n(a),0)/r:0}function g5(e,t,n){let r=e.mood,i=new Float64Array(5);for(let e=0;e<r.end;e++)r.alive[e]&&r.col.region[e]===t&&(i[r.col.cls[e]]=r.col[n][e]);return h5(e,t,e=>i[e])}var _5=[{id:`people`,name:`People`,group:`People`,unit:`people`,read:m5},...be.map((e,t)=>({id:`people.${e}`,name:f5[t],group:`People`,unit:`people`,read:(t,n)=>t.region.col[e][n]})),{id:`seeking`,name:`Looking for work`,group:`People`,unit:`share`,read:(e,t)=>{let n=e.region.col,r=be.slice(0,4).reduce((e,r)=>e+n[r][t],0)+n.seeking[t];return r>0?n.seeking[t]/r:0}},{id:`qualified`,name:`Qualified adults`,group:`People`,unit:`share`,read:(e,t)=>{let n=function(e,t){let n=0,r=0,i=0;for(let a=0;a<18;a++){let o=e.region.col[ve[a]][t];a<3?n+=o:a<=12?r+=o:i+=o}return{young:n,adult:r,old:i}}(e,t),r=n.adult+n.old;return r>0?e.region.col.qualified[t]/r:0}},...Se.map((e,t)=>({id:`pay.${be[t]}`,name:`${f5[t]} pay a year`,group:`Pay`,unit:`dollars`,read:(t,n)=>t.region.col[e][n]})),{id:`hardship`,name:`Hardship`,group:`Needs`,unit:`score`,read:(e,t)=>h5(e,t,n=>e.region.col[xe[n]][t])},...r.map((e,t)=>({id:`unmet.${p5[t]}`,name:`Short of ${p5[t]}`,group:`Needs`,unit:`share`,read:(t,n)=>t.region.col[e][n]})),{id:`anger`,name:`Anger`,group:`Mood`,unit:`score`,read:(e,t)=>g5(e,t,`anger`)},{id:`loyalty`,name:`Loyalty`,group:`Mood`,unit:`score`,read:(e,t)=>g5(e,t,`loyalty`)},{id:`taxes`,name:`Taxes paid last month`,group:`Money`,unit:`dollars`,read:(e,t)=>bo.reduce((n,r)=>n+e.region.col[r.paid][t],0)},...bo.map(e=>({id:`tax.${e.id}`,name:e.text.split(`,`)[0],group:`Money`,unit:`dollars`,read:(t,n)=>t.region.col[e.paid][n]})),{id:`imports`,name:`Imports last month`,group:`Money`,unit:`dollars`,read:(e,t)=>e.region.col.imports[t]},{id:`legit`,name:`Lowest legitimacy`,group:`Government`,unit:`score`,read:(e,t,n)=>n.legit[t]},{id:`capacity`,name:`Lowest capacity`,group:`Government`,unit:`share`,read:(e,t,n)=>n.capacity[t]},{id:`condition`,name:`Works condition`,group:`Works`,unit:`share`,read:(e,t,n)=>n.condition[t]},{id:`blackout`,name:`Power not served`,group:`Works`,unit:`share`,read:(e,t)=>e.region.col.blackout[t]},{id:`waterShort`,name:`Water not given`,group:`Works`,unit:`share`,read:(e,t)=>e.region.col.waterShort[t]},{id:`waterStress`,name:`Water store drawn down`,group:`Works`,unit:`share`,read:(e,t)=>e.region.col.waterStress[t]},{id:`crime`,name:`Crime a year per 100,000`,group:`Order`,unit:`rate`,read:(e,t)=>e.region.col.crime[t]},{id:`safety`,name:`Safety`,group:`Order`,unit:`share`,read:(e,t)=>e.region.col.safety[t]}],v5=e=>Math.round(e).toLocaleString(`en-US`);function y5(e,t){let n=Math.abs(t),r=t<0?`-`:``;return e===`share`?`${(100*t).toFixed(1)}%`:e===`score`?t.toFixed(1):e===`rate`?v5(t):e===`people`?n>=1e6?`${(t/1e6).toFixed(2)} million`:v5(t):n>=1e12?`${r}$${(n/1e12).toFixed(2)} trillion`:n>=1e9?`${r}$${(n/1e9).toFixed(2)} billion`:n>=1e6?`${r}$${(n/1e6).toFixed(2)} million`:`${r}$${v5(n)}`}var b5=`http://www.w3.org/2000/svg`,x5={width:560,height:240,left:86,right:16,top:14,bottom:30},S5=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},C5=(e,t={},n=``)=>{let r=document.createElementNS(b5,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,String(n));return n&&(r.textContent=n),r},w5=[{id:`election`,text:`Elections`,when:`a government holds a vote`},{id:`storm`,text:`Storms`,when:`a storm hits a region`},{id:`blackout`,text:`Blackouts`,when:`a region loses 1% or more of its power`},{id:`water`,text:`Water shortages`,when:`a region goes 1% or more short of water`},{id:`unrest`,text:`Unrest`,when:`a class in a region passes anger 50, the riot line`},{id:`budget`,text:`Budgets short`,when:`a government's works get under 90% of what they want`},{id:`works`,text:`Works failing`,when:`a work of a government wears past its slack and starts to serve less`},{id:`legitimacy`,text:`Legitimacy`,when:`a government falls under 50 legitimacy`},{id:`complaints`,text:`Crew complaints`,when:`a company crew or team starts to complain about pay or safety`},{id:`organizing`,text:`Crews organizing`,when:`a company crew or team starts to organize`},{id:`strike`,text:`Strikes`,when:`a company crew or team goes on strike`},{id:`unease`,text:`Talk of protest`,when:`people in a region start to talk of protest against a company`},{id:`protest`,text:`Protests`,when:`people in a region protest at a company's gates`},{id:`boycott`,text:`Boycotts`,when:`people in a region stop buying from a company`},{id:`riot`,text:`Riots`,when:`people in a region riot against a company`}],T5={election:`show`,storm:`off`,blackout:`pause`,water:`pause`,unrest:`pause`,budget:`show`,works:`show`,legitimacy:`pause`,complaints:`show`,organizing:`show`,strike:`pause`,unease:`show`,protest:`show`,boycott:`pause`,riot:`pause`},E5=(e,t)=>e>=0&&e===t.player?`your company`:`company ${e+1}`;function e7(e,t){if(e.layer===0)return`the ${t.country[e.country]} federal government`;let n=e.region>=0?e.region:0;return e.layer===2?`the city government of ${t.region[n]}`:`the ${t.state[n]} state government`}var t7=(e,t=3)=>e.length<=t?e.join(`, `):`${e.slice(0,t).join(`, `)} and ${e.length-t} more`;function n7(e,t){let n=t7(e.regions.map(e=>t.region[e])),r=t7(e.govs.map(e=>e7(e,t))),i=e=>e[0].toUpperCase()+e.slice(1);switch(e.kind){case`election`:return`Votes held for ${we.map((t,n)=>({layer:t,n:e.govs.filter(e=>e.layer===n).length})).filter(e=>e.n).map(e=>`${e.n} ${e.layer} government${e.n>1?`s`:``}`).join(`, `)}: ${t7(e.govs.map(e=>e7(e,t)),2)}.`;case`storm`:return`A storm hit ${n}.`;case`blackout`:return`Blackout in ${n}.`;case`water`:return`Water is short in ${n}.`;case`unrest`:return`Anger passed the riot line in ${n}.`;case`budget`:return`${i(r)} cannot pay for all its works.`;case`works`:return`Works of ${r} are wearing out and serve less.`;case`legitimacy`:return`${i(r)} fell under 50 legitimacy.`;case`complaints`:return`Company crews in ${n} are complaining.`;case`organizing`:return`Company crews in ${n} are organizing.`;case`strike`:return`Company crews in ${n} are on strike.`;case`unease`:case`protest`:case`boycott`:case`riot`:{let n=t7(e.regions.map((n,r)=>`${t.region[n]} against ${E5(e.companies?.[r]??-1,t)}`)),r=_r.LINE;return e.kind===`unease`?`People talk of protest in ${n}. A protest starts at heat ${r[2]}.`:e.kind===`protest`?`People protest in ${n}; its plants there run slower. A boycott starts at heat ${r[3]}.`:e.kind===`boycott`?`People boycott in ${n}; its sales there fall. A riot starts at heat ${r[4]}.`:`People riot in ${n}; its plants there stop and are damaged.`}}}var r7=[{days:1,text:`1 day a second`},{days:5,text:`5 days a second`},{days:30,text:`A month a second`},{days:365,text:`A year a second`}],i7=`a3.alerts`,a7=[{id:`off`,text:`Off`},{id:`show`,text:`Show`},{id:`pause`,text:`Show and pause`}],o7=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},s7={goods:JSON.parse(`[{"id":"iron_ore","name":"Iron ore","unit":"t","tier":"raw","basePrice":120.57,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, iron ore cfr spot 2023, $120.57 a dry tonne, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","icon":"good_iron_ore"},{"id":"copper_ore","name":"Copper ore","unit":"t","tier":"raw","basePrice":1800,"source":"derived: World Bank Pink Sheet copper 2023, $8,490 a tonne (checked, read 2026-12-29), times 25% copper in concentrate and 85% paid for after smelting charges (both guesses), about $1,800 a tonne of concentrate","icon":"good_copper_ore"},{"id":"bauxite","name":"Bauxite","unit":"t","tier":"raw","basePrice":30,"source":"checked: USGS Mineral Commodity Summaries 2024, bauxite, average unit value of imports f.a.s., 2023 estimate, $30 a dry tonne, https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-bauxite-alumina.pdf, read 2026-12-29","icon":"good_bauxite"},{"id":"lithium","name":"Lithium","unit":"t","tier":"raw","basePrice":46000,"source":"checked: USGS Mineral Commodity Summaries 2024, lithium, annual average battery-grade lithium carbonate, 2023 estimate, $46,000 a tonne, https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-lithium.pdf, read 2026-12-29","icon":"good_lithium"},{"id":"rare_earths","name":"Rare earths","unit":"t","tier":"raw","basePrice":17000,"source":"derived: USGS Mineral Commodity Summaries 2024, rare earths, 2023 estimate, neodymium oxide $80 a kg and cerium and lanthanum oxide $1 a kg (checked, read 2026-12-29), mixed as 20% neodymium and 80% cerium and lanthanum (a guess), about $17 a kg","icon":"good_rare_earths"},{"id":"silica","name":"Silica","unit":"t","tier":"raw","basePrice":50,"source":"memory, unchecked: USGS Mineral Commodity Summaries, silica (industrial sand and gravel), average value about $50 a tonne in the early 2020s","icon":"good_silica"},{"id":"stone","name":"Stone","unit":"t","tier":"raw","basePrice":15.6,"source":"checked: USGS Mineral Commodity Summaries 2024, stone (crushed), average unit value, 2023 estimate, $15.60 a tonne, https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-stone-crushed.pdf, read 2026-12-29","icon":"good_stone"},{"id":"coal","name":"Coal","unit":"t","tier":"raw","basePrice":45,"source":"memory, unchecked: EIA Annual Coal Report 2022, average US mine sales price about $41 a short ton, $45 a tonne","icon":"good_coal"},{"id":"crude","name":"Crude","unit":"bbl","tier":"raw","basePrice":77.67,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, crude oil WTI 2023, $77.67 a barrel, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","icon":"good_crude"},{"id":"gas","name":"Gas","unit":"MWh","tier":"raw","basePrice":8.67,"source":"derived: World Bank Pink Sheet natural gas US (Henry Hub) 2023, $2.54 a million Btu (checked, read 2026-12-29), at 3.412 million Btu a MWh","icon":"good_gas"},{"id":"uranium","name":"Uranium","unit":"kg","tier":"raw","basePrice":96.6,"source":"memory, unchecked: EIA Uranium Marketing Annual Report 2023, weighted average price paid by US owners and operators about $43.80 a pound of U3O8, $96.60 a kg","icon":"good_uranium"},{"id":"crops","name":"Crops","unit":"t","tier":"raw","basePrice":252.66,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, maize, the largest US crop by tonnage, standing in for all crops 2023, $252.66 a tonne, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","spoil":0.03,"icon":"good_crops"},{"id":"timber","name":"Timber","unit":"t","tier":"raw","basePrice":30,"source":"memory, unchecked: TimberMart-South, delivered pine sawtimber in the US South about $30 a ton in 2023","spoil":0.01,"icon":"good_timber"},{"id":"scrap","name":"Scrap","unit":"t","tier":"raw","basePrice":313,"source":"checked: USGS Mineral Commodity Summaries 2024, iron and steel scrap, No. 1 heavy melting composite, delivered, 2023 estimate, $313 a tonne, https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-iron-steel-scrap.pdf, read 2026-12-29","icon":"good_scrap"},{"id":"steel","name":"Steel","unit":"t","tier":"refined","basePrice":1000,"source":"memory, unchecked: US hot-rolled coil averaged about $900 a short ton in 2023 (CRU index as reported in the trade press), about $1,000 a tonne","icon":"good_steel"},{"id":"copper","name":"Copper","unit":"t","tier":"refined","basePrice":8490.29,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, copper 2023, $8,490.29 a tonne, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","icon":"good_copper"},{"id":"aluminium","name":"Aluminium","unit":"t","tier":"refined","basePrice":2255.74,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, aluminum 2023, $2,255.74 a tonne, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","icon":"good_aluminium"},{"id":"magnets","name":"Magnets","unit":"t","tier":"refined","basePrice":55000,"source":"guess: sintered neodymium magnets at about $55 a kg, a little under the neodymium oxide in them times the share of other metals and work","icon":"good_magnets"},{"id":"wafers","name":"Wafers","unit":"thousand","tier":"refined","basePrice":120000,"source":"memory, unchecked: a 300 mm prime polished silicon wafer sold for about $120 in 2023 (SEMI and wafer makers' results as reported), $120,000 a thousand","icon":"good_wafers"},{"id":"fuel","name":"Fuel","unit":"bbl","tier":"refined","basePrice":118,"source":"memory, unchecked: EIA, US Gulf Coast ultra-low sulfur diesel spot about $2.80 a gallon in 2023, $118 a barrel of 42 gallons","icon":"good_fuel"},{"id":"chemicals","name":"Chemicals","unit":"t","tier":"refined","basePrice":1000,"source":"guess: a basket of bulk chemicals (ethylene, propylene, chlorine, caustic soda) at about $1,000 a tonne","icon":"good_chemicals"},{"id":"fertilizer","name":"Fertilizer","unit":"t","tier":"refined","basePrice":358,"source":"checked: World Bank Commodity Price Data (Pink Sheet), annual nominal, urea, standing in for all fertilizer 2023, $358.00 a tonne, https://thedocs.worldbank.org/en/doc/5d903e848db1d1b83e0ec8f744e55570-0350012021/related/CMO-Historical-Data-Annual.xlsx, read 2026-12-29","icon":"good_fertilizer"},{"id":"cement","name":"Cement","unit":"t","tier":"refined","basePrice":150,"source":"checked: USGS Mineral Commodity Summaries 2024, cement, average mill unit value, 2023 estimate, $150 a tonne, https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-cement.pdf, read 2026-12-29","spoil":0.01,"icon":"good_cement"},{"id":"food","name":"Food","unit":"t","tier":"refined","basePrice":2000,"source":"guess: processed food at about $2 a kg at the factory gate","spoil":0.05,"icon":"good_food"},{"id":"cathode","name":"Cathode","unit":"t","tier":"refined","basePrice":30000,"source":"memory, unchecked: NMC cathode material about $30 a kg in 2023 (BNEF battery price survey, as reported)","icon":"good_cathode"},{"id":"reactor_fuel","name":"Reactor fuel","unit":"t","tier":"refined","basePrice":1700000,"source":"memory, unchecked: World Nuclear Association, Economics of Nuclear Power, its 2017 figure, about $1,700 a kg of uranium as UO2 fuel, ore, conversion, enrichment and fabrication counted","icon":"good_reactor_fuel"},{"id":"chips","name":"Chips","unit":"thousand","tier":"component","basePrice":50000,"source":"guess: an average processor or memory chip at about $50, $50,000 a thousand","icon":"good_chips"},{"id":"accelerators","name":"Accelerators","unit":"thousand","tier":"component","basePrice":25000000,"source":"memory, unchecked: a datacenter AI accelerator sold for about $25,000 in 2023 to 2024 (press reports of Nvidia H100 prices), $25 million a thousand","icon":"good_accelerators"},{"id":"power_electronics","name":"Power electronics","unit":"thousand","tier":"component","basePrice":200000,"source":"guess: an inverter or converter module at about $200, $200,000 a thousand","icon":"good_power_electronics"},{"id":"batteries","name":"Batteries","unit":"MWh","tier":"component","basePrice":139000,"source":"memory, unchecked: BloombergNEF battery price survey, December 2023, lithium-ion pack average $139 a kWh, $139,000 a MWh","icon":"good_batteries"},{"id":"motors","name":"Motors","unit":"thousand","tier":"component","basePrice":800000,"source":"guess: an electric traction or industrial motor at about $800, $800,000 a thousand","icon":"good_motors"},{"id":"castings","name":"Castings","unit":"t","tier":"component","basePrice":2500,"source":"guess: iron and steel castings at about $2.50 a kg","icon":"good_castings"},{"id":"machinery","name":"Machinery","unit":"set","tier":"component","basePrice":500000,"source":"guess: one set of production machinery at about $500,000","icon":"good_machinery"},{"id":"sensors","name":"Sensors","unit":"thousand","tier":"component","basePrice":20000,"source":"guess: an industrial sensor at about $20, $20,000 a thousand","icon":"good_sensors"},{"id":"engines","name":"Engines","unit":"thousand","tier":"component","basePrice":4000000,"source":"guess: a vehicle engine at about $4,000, $4 million a thousand","icon":"good_engines"},{"id":"consumer_goods","name":"Consumer goods","unit":"t","tier":"finished","basePrice":5000,"source":"guess: household goods at about $5 a kg wholesale","icon":"good_consumer_goods"},{"id":"medicine","name":"Medicine","unit":"t","tier":"finished","basePrice":100000,"source":"guess: medicines at about $100 a kg at the factory gate, generics and branded together","spoil":0.01,"icon":"good_medicine"},{"id":"devices","name":"Devices","unit":"thousand","tier":"finished","basePrice":430000,"source":"memory, unchecked: smartphone average selling price about $430 in 2023 (IDC, as reported), $430,000 a thousand","icon":"good_devices"},{"id":"vehicles","name":"Vehicles","unit":"thousand","tier":"finished","basePrice":48000000,"source":"memory, unchecked: average new vehicle transaction price in the US about $48,000 in 2023 (Kelley Blue Book), $48 million a thousand","icon":"good_vehicles"},{"id":"heavy_vehicles","name":"Heavy vehicles","unit":"hundred","tier":"finished","basePrice":18000000,"source":"memory, unchecked: a new Class 8 truck tractor about $180,000 in 2023 (trade press), $18 million a hundred","icon":"good_heavy_vehicles"},{"id":"humanoids","name":"Humanoids","unit":"thousand","tier":"finished","basePrice":100000000,"source":"guess: a working humanoid robot at about $100,000, $100 million a thousand","icon":"good_humanoids"},{"id":"grid_equipment","name":"Grid equipment","unit":"set","tier":"finished","basePrice":2000000,"source":"guess: one set of grid equipment (a large transformer and its switchgear) at about $2 million","icon":"good_grid_equipment"},{"id":"building_modules","name":"Building modules","unit":"set","tier":"finished","basePrice":100000,"source":"guess: one factory-built building module at about $100,000","icon":"good_building_modules"},{"id":"small_arms","name":"Small arms","unit":"thousand","tier":"arms","basePrice":1000000,"source":"guess: a service rifle at about $1,000, $1 million a thousand","icon":"good_small_arms"},{"id":"munitions","name":"Munitions","unit":"t","tier":"arms","basePrice":50000,"source":"guess: munitions at about $50 a kg, small arms rounds and shells together","icon":"good_munitions"},{"id":"drones","name":"Drones","unit":"thousand","tier":"arms","basePrice":20000000,"source":"guess: a military drone at about $20,000, $20 million a thousand","icon":"good_drones"},{"id":"armoured_vehicles","name":"Armoured vehicles","unit":"hundred","tier":"arms","basePrice":400000000,"source":"guess: an armoured fighting vehicle at about $4 million, $400 million a hundred","icon":"good_armoured_vehicles"},{"id":"artillery","name":"Artillery","unit":"hundred","tier":"arms","basePrice":300000000,"source":"guess: a modern howitzer at about $3 million, $300 million a hundred","icon":"good_artillery"},{"id":"missiles","name":"Missiles","unit":"hundred","tier":"arms","basePrice":100000000,"source":"guess: a guided missile at about $1 million on average, $100 million a hundred","icon":"good_missiles"},{"id":"radar_and_jammers","name":"Radar and jammers","unit":"set","tier":"arms","basePrice":10000000,"source":"guess: one radar or jamming set at about $10 million","icon":"good_radar_and_jammers"},{"id":"power","name":"Power","unit":"MWh","tier":"power_compute","basePrice":126.8,"source":"memory, unchecked: EIA Electric Power Monthly, US average retail price of electricity, all sectors, about 12.7 cents a kWh in 2023, $126.80 a MWh","spoil":1,"icon":"good_power"},{"id":"stored_power","name":"Stored power","unit":"MWh","tier":"power_compute","basePrice":150,"source":"guess: power from storage, sold at peak, at about a fifth over the average retail price","spoil":0.02,"icon":"good_stored_power"},{"id":"compute","name":"Compute","unit":"PFLOP day","tier":"power_compute","basePrice":60,"source":"derived: one datacenter accelerator does about 1 PFLOP a second in 16-bit (a guess at H100 class), rented at about $2.50 an hour (memory, unchecked, cloud list prices in 2024), so a PFLOP day is about $60","spoil":1,"icon":"good_compute"},{"id":"ai_models","name":"AI models","unit":"release","tier":"power_compute","basePrice":100000000,"source":"guess: one frontier model release at about $100 million","icon":"good_ai_models"},{"id":"research","name":"Research","unit":"project","tier":"power_compute","basePrice":1000000,"source":"guess: one research project at about $1 million","icon":"good_research"}]`),buildings:JSON.parse(`[{"id":"iron_mine","name":"Iron Mine","tier":"raw","inputs":[],"outputs":[{"good":"iron_ore","qty":13700}],"jobs":700,"capital":2700000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: a 5 million tonne a year pellet mine, like the larger Minnesota taconite mines; capital set so it earns about 12% a year at base prices","icon":"building_iron_mine"},{"id":"copper_mine","name":"Copper Mine","tier":"raw","inputs":[],"outputs":[{"good":"copper_ore","qty":1100}],"jobs":1500,"capital":2900000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: about 100,000 tonnes of copper a year as 25% concentrate; capital set so it earns about 12% a year at base prices","icon":"building_copper_mine"},{"id":"bauxite_mine","name":"Bauxite Mine","tier":"raw","inputs":[],"outputs":[{"good":"bauxite","qty":11000}],"jobs":400,"capital":460000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: about 4 million tonnes a year; capital set so it earns about 10% a year at base prices","icon":"building_bauxite_mine"},{"id":"lithium_field","name":"Lithium Field","tier":"raw","inputs":[],"outputs":[{"good":"lithium","qty":55}],"jobs":500,"capital":3800000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: about 20,000 tonnes of carbonate a year; capital set so it earns about 15% a year at base prices","icon":"building_lithium_field"},{"id":"rare_earth_mine","name":"Rare Earth Mine","tier":"raw","inputs":[],"outputs":[{"good":"rare_earths","qty":110}],"jobs":800,"capital":3000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: about 40,000 tonnes of mixed oxide a year, the size of Mountain Pass; capital set so it earns about 12% a year at base prices","icon":"building_rare_earth_mine"},{"id":"silica_quarry","name":"Silica Quarry","tier":"raw","inputs":[],"outputs":[{"good":"silica","qty":2700},{"good":"stone","qty":5500}],"jobs":150,"capital":370000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1 million tonnes of silica sand and 2 million of crushed stone a year; capital set so it earns about 10% a year at base prices","icon":"building_silica_quarry"},{"id":"coal_mine","name":"Coal Mine","tier":"raw","inputs":[],"outputs":[{"good":"coal","qty":27000}],"jobs":900,"capital":2000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: a 10 million tonne a year surface mine; capital set so it earns about 10% a year at base prices","icon":"building_coal_mine"},{"id":"oil_and_gas_field","name":"Oil and Gas Field","tier":"raw","inputs":[],"outputs":[{"good":"crude","qty":50000},{"good":"gas","qty":30000}],"jobs":600,"capital":7300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 50,000 barrels and about 100 million cubic feet of gas a day (about 0.3 MWh a thousand cubic feet); capital set so it earns about 12% a year at base prices","icon":"building_oil_and_gas_field"},{"id":"uranium_mine","name":"Uranium Mine","tier":"raw","inputs":[],"outputs":[{"good":"uranium","qty":1200}],"jobs":150,"capital":160000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: an in-situ mine of about a million pounds a year; capital set so it earns about 10% a year at base prices","icon":"building_uranium_mine"},{"id":"farm","name":"Farm","tier":"raw","inputs":[{"good":"fertilizer","qty":4},{"good":"water","qty":55}],"outputs":[{"good":"crops","qty":120}],"jobs":20,"capital":62000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 4,000 hectares at 11 tonnes of maize a hectare, 0.37 tonnes of urea a hectare, 5,000 cubic metres of water a hectare a year (water in thousand cubic metres); capital set so it earns about 6% a year at base prices","icon":"building_farm"},{"id":"forestry","name":"Forestry","tier":"raw","inputs":[],"outputs":[{"good":"timber","qty":2700}],"jobs":80,"capital":140000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1 million tonnes a year; capital set so it earns about 8% a year at base prices","icon":"building_forestry"},{"id":"recycler","name":"Recycler","tier":"raw","inputs":[],"outputs":[{"good":"scrap","qty":1400}],"jobs":800,"capital":470000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 500,000 tonnes a year; its crews stand for buying and sorting scrap; capital set so it earns about 10% a year at base prices","icon":"building_recycler"},{"id":"steel_mill","name":"Steel Mill","tier":"refined","inputs":[{"good":"iron_ore","qty":6000},{"good":"coal","qty":2700},{"good":"scrap","qty":2200}],"outputs":[{"good":"steel","qty":5500}],"jobs":2500,"capital":6100000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 2 million tonnes a year; per tonne 1.1 t iron ore, 0.5 t coal, 0.4 t scrap; capital set so it earns about 12% a year at base prices","icon":"building_steel_mill"},{"id":"copper_smelter","name":"Copper Smelter","tier":"refined","inputs":[{"good":"copper_ore","qty":3300}],"outputs":[{"good":"copper","qty":820}],"jobs":1000,"capital":1400000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 300,000 tonnes a year; 4 t of 25% concentrate a tonne; capital set so it earns about 12% a year at base prices","icon":"building_copper_smelter"},{"id":"aluminium_smelter","name":"Aluminium Smelter","tier":"refined","inputs":[{"good":"bauxite","qty":3100},{"good":"power","qty":9000}],"outputs":[{"good":"aluminium","qty":690}],"jobs":400,"capital":450000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 250,000 tonnes a year; 4.5 t bauxite and 13 MWh a tonne; capital set so it earns about 10% a year at base prices","icon":"building_aluminium_smelter"},{"id":"magnet_plant","name":"Magnet Plant","tier":"refined","inputs":[{"good":"rare_earths","qty":17}],"outputs":[{"good":"magnets","qty":14}],"jobs":500,"capital":560000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 5,000 tonnes a year; 1.2 t mixed oxide a tonne (a magnet is about 30% rare earth, a fifth of the oxide is neodymium and praseodymium); capital set so it earns about 15% a year at base prices","icon":"building_magnet_plant"},{"id":"silicon_plant","name":"Silicon Plant","tier":"refined","inputs":[{"good":"silica","qty":33},{"good":"power","qty":1300}],"outputs":[{"good":"wafers","qty":33}],"jobs":1500,"capital":5400000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: a million 300 mm wafers a month; per thousand wafers 1 t silica and 40 MWh; capital set so it earns about 15% a year at base prices","icon":"building_silicon_plant"},{"id":"refinery","name":"Refinery","tier":"refined","inputs":[{"good":"crude","qty":27500}],"outputs":[{"good":"fuel","qty":25000}],"jobs":150,"capital":1375000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 25,000 barrels a day of fuel at level 1, a small refinery (G2.8: a large one of 200,000 would be most of a region's crude market; size comes from levels, G2.13); 1.1 barrels of crude a barrel of fuel; capital set so it earns about 12% a year at base prices","icon":"building_refinery"},{"id":"chemical_plant","name":"Chemical Plant","tier":"refined","inputs":[{"good":"crude","qty":1550},{"good":"gas","qty":20500}],"outputs":[{"good":"chemicals","qty":1025}],"jobs":200,"capital":1225000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 375,000 tonnes a year at level 1 (G2.8: a 1.5 million tonne complex would be most of a region's gas market; size comes from levels, G2.13); per tonne 1.5 barrels of crude and 20 MWh of gas; capital set so it earns about 12% a year at base prices","icon":"building_chemical_plant"},{"id":"fertilizer_plant","name":"Fertilizer Plant","tier":"refined","inputs":[{"good":"gas","qty":25000}],"outputs":[{"good":"fertilizer","qty":3600}],"jobs":300,"capital":1800000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1.3 million tonnes of urea a year; 7 MWh of gas a tonne; capital set so it earns about 12% a year at base prices","icon":"building_fertilizer_plant"},{"id":"cement_works","name":"Cement Works","tier":"refined","inputs":[{"good":"stone","qty":6600},{"good":"coal","qty":410}],"outputs":[{"good":"cement","qty":4100}],"jobs":200,"capital":810000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1.5 million tonnes a year; 1.6 t stone and 0.1 t coal a tonne; capital set so it earns about 12% a year at base prices","icon":"building_cement_works"},{"id":"food_plant","name":"Food Plant","tier":"refined","inputs":[{"good":"crops","qty":2050}],"outputs":[{"good":"food","qty":820}],"jobs":1500,"capital":1300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 300,000 tonnes a year; 2.5 t crops a tonne, with feed for meat; capital set so it earns about 12% a year at base prices","icon":"building_food_plant"},{"id":"battery_materials_plant","name":"Battery Materials Plant","tier":"refined","inputs":[{"good":"lithium","qty":33},{"good":"chemicals","qty":123}],"outputs":[{"good":"cathode","qty":82}],"jobs":600,"capital":1100000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 30,000 tonnes a year; per tonne 0.4 t lithium carbonate and 1.5 t chemicals for the metal salts; capital set so it earns about 15% a year at base prices","icon":"building_battery_materials_plant"},{"id":"nuclear_fuel_plant","name":"Nuclear Fuel Plant","tier":"refined","inputs":[{"good":"uranium","qty":30000}],"outputs":[{"good":"reactor_fuel","qty":2.7}],"jobs":1200,"capital":2800000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1,000 tonnes of fuel a year; about 11 t of uranium oxide a tonne of 4.5% fuel; capital set so it earns about 10% a year at base prices","icon":"building_nuclear_fuel_plant"},{"id":"chip_fab","name":"Chip Fab","tier":"component","inputs":[{"good":"wafers","qty":1.65},{"good":"chemicals","qty":7},{"good":"water","qty":10}],"outputs":[{"good":"chips","qty":330}],"jobs":3000,"capital":22000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 50,000 wafers a month at 200 chips a wafer; 10,000 cubic metres of water a day (thousand cubic metres); capital set so it earns about 18% a year at base prices","icon":"building_chip_fab"},{"id":"accelerator_fab","name":"Accelerator Fab","tier":"component","inputs":[{"good":"wafers","qty":0.04},{"good":"chips","qty":50}],"outputs":[{"good":"accelerators","qty":1}],"jobs":4000,"capital":28000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 1,000 accelerators a day; per accelerator 1/25 of a wafer and memory worth 50 average chips; capital set so it earns about 20% a year at base prices","icon":"building_accelerator_fab"},{"id":"power_electronics_plant","name":"Power Electronics Plant","tier":"component","inputs":[{"good":"copper","qty":25},{"good":"wafers","qty":0.05}],"outputs":[{"good":"power_electronics","qty":5}],"jobs":1000,"capital":830000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 5,000 modules a day; per module 5 kg copper and 1/100 of a wafer; capital set so it earns about 15% a year at base prices","icon":"building_power_electronics_plant"},{"id":"battery_plant","name":"Battery Plant","tier":"component","inputs":[{"good":"cathode","qty":163},{"good":"copper","qty":96}],"outputs":[{"good":"batteries","qty":96}],"jobs":7000,"capital":9300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 35 GWh a year; per MWh 1.7 t cathode and 1 t copper; capital set so it earns about 15% a year at base prices","icon":"building_battery_plant"},{"id":"motor_plant","name":"Motor Plant","tier":"component","inputs":[{"good":"magnets","qty":3},{"good":"copper","qty":16},{"good":"steel","qty":80}],"outputs":[{"good":"motors","qty":2}],"jobs":1500,"capital":1300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 2,000 motors a day; per motor 1.5 kg magnets, 8 kg copper, 40 kg steel; capital set so it earns about 15% a year at base prices","icon":"building_motor_plant"},{"id":"foundry","name":"Foundry","tier":"component","inputs":[{"good":"aluminium","qty":81},{"good":"steel","qty":216}],"outputs":[{"good":"castings","qty":270}],"jobs":400,"capital":320000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 100,000 tonnes a year; per tonne 0.3 t aluminium and 0.8 t steel; capital set so it earns about 12% a year at base prices","icon":"building_foundry"},{"id":"machine_works","name":"Machine Works","tier":"component","inputs":[{"good":"steel","qty":150},{"good":"motors","qty":0.1},{"good":"chips","qty":2}],"outputs":[{"good":"machinery","qty":10}],"jobs":4000,"capital":5800000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 10 sets a day; per set 15 t steel, 10 motors, 200 chips; capital set so it earns about 15% a year at base prices","icon":"building_machine_works"},{"id":"sensor_plant","name":"Sensor Plant","tier":"component","inputs":[{"good":"chips","qty":10},{"good":"wafers","qty":0.2}],"outputs":[{"good":"sensors","qty":100}],"jobs":1500,"capital":1700000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 100,000 sensors a day; per thousand 100 chips and 2 wafers; capital set so it earns about 15% a year at base prices","icon":"building_sensor_plant"},{"id":"engine_plant","name":"Engine Plant","tier":"component","inputs":[{"good":"castings","qty":500},{"good":"machinery","qty":3}],"outputs":[{"good":"engines","qty":2}],"jobs":5000,"capital":6300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 2,000 engines a day; per engine 250 kg castings and wear of 1.5 machinery sets a thousand engines; capital set so it earns about 15% a year at base prices","icon":"building_engine_plant"},{"id":"consumer_goods_plant","name":"Consumer Goods Plant","tier":"finished","inputs":[{"good":"chemicals","qty":270},{"good":"timber","qty":270}],"outputs":[{"good":"consumer_goods","qty":270}],"jobs":2000,"capital":1000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 100,000 tonnes a year; per tonne 1 t chemicals and 1 t timber; capital set so it earns about 12% a year at base prices","icon":"building_consumer_goods_plant"},{"id":"pharma_plant","name":"Pharma Plant","tier":"finished","inputs":[{"good":"chemicals","qty":400}],"outputs":[{"good":"medicine","qty":20}],"jobs":2000,"capital":1700000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 7,300 tonnes a year; 20 t of chemicals a tonne of medicine; capital set so it earns about 15% a year at base prices","icon":"building_pharma_plant"},{"id":"device_plant","name":"Device Plant","tier":"finished","inputs":[{"good":"chips","qty":250},{"good":"batteries","qty":0.75}],"outputs":[{"good":"devices","qty":50}],"jobs":20000,"capital":6900000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 50,000 devices a day; per device 5 chips and a 15 Wh battery; capital set so it earns about 14% a year at base prices, and about 26% at level 5 with the others (G2.38)","icon":"building_device_plant"},{"id":"vehicle_works","name":"Vehicle Works","tier":"finished","inputs":[{"good":"castings","qty":1500},{"good":"motors","qty":2},{"good":"batteries","qty":75},{"good":"chips","qty":60}],"outputs":[{"good":"vehicles","qty":1}],"jobs":36500,"capital":32000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1,000 vehicles a day; per vehicle 1.5 t castings for every metal part, 2 motors, 75 kWh, 60 chips; 36,500 jobs, about the US motor vehicle and parts workforce per vehicle made, so the crews stand for the suppliers; capital set so it earns about 15% a year at base prices","icon":"building_vehicle_works"},{"id":"truck_and_heavy_works","name":"Truck and Heavy Works","tier":"finished","inputs":[{"good":"steel","qty":1000},{"good":"engines","qty":0.1},{"good":"machinery","qty":5}],"outputs":[{"good":"heavy_vehicles","qty":1}],"jobs":8000,"capital":19000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 100 heavy vehicles a day; per vehicle 10 t steel, one engine, wear of 0.05 machinery sets; capital set so it earns about 15% a year at base prices","icon":"building_truck_and_heavy_works"},{"id":"humanoid_works","name":"Humanoid Works","tier":"finished","inputs":[{"good":"motors","qty":4},{"good":"batteries","qty":0.2},{"good":"sensors","qty":5},{"good":"accelerators","qty":0.1}],"outputs":[{"good":"humanoids","qty":0.1}],"jobs":2000,"capital":4800000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 100 humanoids a day; per robot 40 motors, 2 kWh, 50 sensors and one accelerator; capital set so it earns about 20% a year at base prices","icon":"building_humanoid_works"},{"id":"grid_equipment_plant","name":"Grid Equipment Plant","tier":"finished","inputs":[{"good":"copper","qty":60},{"good":"steel","qty":200},{"good":"power_electronics","qty":1}],"outputs":[{"good":"grid_equipment","qty":2}],"jobs":1500,"capital":4300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 2 sets a day; per set 30 t copper, 100 t steel and 500 modules; capital set so it earns about 15% a year at base prices","icon":"building_grid_equipment_plant"},{"id":"prefab_yard","name":"Prefab Yard","tier":"finished","inputs":[{"good":"cement","qty":400},{"good":"steel","qty":100},{"good":"timber","qty":200}],"outputs":[{"good":"building_modules","qty":20}],"jobs":600,"capital":3100000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 20 modules a day; per module 20 t cement, 5 t steel, 10 t timber; capital set so it earns about 12% a year at base prices","icon":"building_prefab_yard"},{"id":"small_arms_plant","name":"Small Arms Plant","tier":"arms","inputs":[{"good":"steel","qty":5},{"good":"machinery","qty":0.2}],"outputs":[{"good":"small_arms","qty":1}],"jobs":500,"capital":1100000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 1,000 rifles a day; per rifle 5 kg steel, wear of 0.2 machinery sets a thousand; capital set so it earns about 18% a year at base prices","icon":"building_small_arms_plant"},{"id":"munitions_plant","name":"Munitions Plant","tier":"arms","inputs":[{"good":"chemicals","qty":150},{"good":"steel","qty":200}],"outputs":[{"good":"munitions","qty":100}],"jobs":1500,"capital":6000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 100 tonnes a day; per tonne 1.5 t chemicals and 2 t steel; capital set so it earns about 18% a year at base prices","icon":"building_munitions_plant"},{"id":"drone_works","name":"Drone Works","tier":"arms","inputs":[{"good":"motors","qty":2},{"good":"batteries","qty":5},{"good":"sensors","qty":5},{"good":"chips","qty":10}],"outputs":[{"good":"drones","qty":0.5}],"jobs":2000,"capital":8600000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 500 drones a day; per drone 4 motors, 10 kWh, 10 sensors and 20 chips; capital set so it earns about 20% a year at base prices","icon":"building_drone_works"},{"id":"armour_works","name":"Armour Works","tier":"arms","inputs":[{"good":"steel","qty":200},{"good":"heavy_vehicles","qty":0.05},{"good":"sensors","qty":1}],"outputs":[{"good":"armoured_vehicles","qty":0.05}],"jobs":2000,"capital":26000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 5 vehicles a day; per vehicle 40 t armour steel, a heavy vehicle chassis and 200 sensors; capital set so it earns about 18% a year at base prices","icon":"building_armour_works"},{"id":"gun_works","name":"Gun Works","tier":"arms","inputs":[{"good":"steel","qty":150},{"good":"machinery","qty":2}],"outputs":[{"good":"artillery","qty":0.05}],"jobs":1500,"capital":19000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 5 guns a day; per gun 30 t steel and wear of 0.4 machinery sets; capital set so it earns about 18% a year at base prices","icon":"building_gun_works"},{"id":"missile_plant","name":"Missile Plant","tier":"arms","inputs":[{"good":"chemicals","qty":20},{"good":"sensors","qty":2},{"good":"chips","qty":5}],"outputs":[{"good":"missiles","qty":0.2}],"jobs":2000,"capital":25000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: 20 missiles a day; per missile 1 t propellant and explosive, 100 sensors, 250 chips; capital set so it earns about 20% a year at base prices","icon":"building_missile_plant"},{"id":"radar_and_jammer_plant","name":"Radar and Jammer Plant","tier":"arms","inputs":[{"good":"power_electronics","qty":2},{"good":"sensors","qty":5},{"good":"chips","qty":10}],"outputs":[{"good":"radar_and_jammers","qty":1}],"jobs":2000,"capital":11000000000,"methods":["manual","automated","robotic"],"start":false,"source":"guess: one set a day; per set 2,000 modules, 5,000 sensors, 10,000 chips; capital set so it earns about 20% a year at base prices","icon":"building_radar_and_jammer_plant"},{"id":"solar_field","name":"Solar Field","tier":"power_compute","inputs":[],"outputs":[{"good":"power","qty":1200}],"jobs":5,"capital":340000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 200 MW at a 25% capacity factor; capital set so it earns about 8% a year at base prices","icon":"building_solar_field"},{"id":"wind_farm","name":"Wind Farm","tier":"power_compute","inputs":[],"outputs":[{"good":"power","qty":1700}],"jobs":10,"capital":490000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 200 MW at a 35% capacity factor; capital set so it earns about 8% a year at base prices","icon":"building_wind_farm"},{"id":"gas_plant","name":"Gas Plant","tier":"power_compute","inputs":[{"good":"gas","qty":24000}],"outputs":[{"good":"power","qty":12000}],"jobs":40,"capital":3000000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1,000 MW at 50%; 2 MWh of gas a MWh of power (50% efficient); capital set so it earns about 8% a year at base prices","icon":"building_gas_plant"},{"id":"coal_plant","name":"Coal Plant","tier":"power_compute","inputs":[{"good":"coal","qty":6000}],"outputs":[{"good":"power","qty":14000}],"jobs":150,"capital":3300000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1,000 MW at 60%; 0.43 t coal a MWh (about 20 MMBtu a tonne, 33% efficient); capital set so it earns about 8% a year at base prices","icon":"building_coal_plant"},{"id":"reactor","name":"Reactor","tier":"power_compute","inputs":[{"good":"reactor_fuel","qty":0.07}],"outputs":[{"good":"power","qty":22000}],"jobs":500,"capital":5800000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 1,000 MW at 92%; about 25 t of fuel a year; capital set so it earns about 8% a year at base prices","icon":"building_reactor"},{"id":"grid_battery_site","name":"Grid Battery Site","tier":"power_compute","inputs":[{"good":"batteries","qty":0.2}],"outputs":[{"good":"stored_power","qty":800}],"jobs":10,"capital":200000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 200 MW, 800 MWh, one cycle a day; batteries wear out over 4,000 cycles; capital set so it earns about 8% a year at base prices","icon":"building_grid_battery_site"},{"id":"datacenter","name":"Datacenter","tier":"power_compute","inputs":[{"good":"accelerators","qty":0.0274},{"good":"power","qty":2400},{"good":"water","qty":2}],"outputs":[{"good":"compute","qty":86400}],"jobs":100,"capital":6600000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: 100,000 accelerators at about 1 PFLOP each (86,400 PFLOP days a day), worn out in 10 years, 100 MW, 2,000 cubic metres of water a day (thousand cubic metres); capital set so it earns about 15% a year at base prices","icon":"building_datacenter"},{"id":"model_lab","name":"Model Lab","tier":"power_compute","inputs":[{"good":"compute","qty":12000}],"outputs":[{"good":"ai_models","qty":0.01}],"jobs":500,"capital":263000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: about 4 frontier releases a year; per release 1.2 million PFLOP days, about 1e26 operations; capital set so it earns about 15% a year at base prices, and about 26% at level 5 with the others (G2.38)","icon":"building_model_lab"},{"id":"research_campus","name":"Research Campus","tier":"power_compute","inputs":[{"good":"devices","qty":1},{"good":"machinery","qty":0.2}],"outputs":[{"good":"research","qty":1}],"jobs":800,"capital":480000000,"methods":["manual","automated","robotic"],"start":true,"source":"guess: one project a day; per project 1,000 devices and 0.2 machinery sets; capital set so it earns about 12% a year at base prices","icon":"building_research_campus"}]`),methods:[{id:`manual`,name:`Manual`,step:0,jobs:1,capitalPerJob:0,source:`derived: the building's own jobs and capital in buildings.json`},{id:`automated`,name:`Automated`,step:1,jobs:.4,capitalPerJob:35e4,source:`guess: machines and controls for each manual job removed cost a little under four years of its pay ($93,000 a year at $256 a day), so automating pays at base prices in most buildings`},{id:`robotic`,name:`Robotic`,step:2,jobs:.08,capitalPerJob:8e5,source:`guess: robots that do nearly all the work cost over eight years of pay for each manual job removed, so at base prices they earn less than automating and pay only where pay is high or robots get cheaper`}],levels:[{id:`level_1`,level:1,output:1,jobs:1,capital:1,source:`derived: the building's own recipe, jobs and capital in buildings.json`},{id:`level_2`,level:2,output:2,jobs:1.74,capital:1.8,source:`guess: jobs as size to the power 0.8 and capital to the power 0.85, milder than the six-tenths rule for process plants (memory, unchecked), since a level is more lines and halls, not one larger vessel`},{id:`level_3`,level:3,output:3,jobs:2.41,capital:2.54,source:`guess: as level 2; a level 3 chip fab is 150,000 wafers a month, about the size of the largest fabs (memory, unchecked)`},{id:`level_4`,level:4,output:4,jobs:3.03,capital:3.25,source:`guess: as level 2, jobs as size to the power 0.8 and capital to the power 0.85`},{id:`level_5`,level:5,output:5,jobs:3.62,capital:3.93,source:`guess: as level 2; five levels as in A2, whose plants stopped at level 5`}],units:[{id:`line_1`,name:`Guards`,role:`line`,generation:1,crew:500,icon:`unit_line_1`},{id:`line_2`,name:`Contract infantry`,role:`line`,generation:2,crew:500,icon:`unit_line_2`},{id:`line_3`,name:`Infantry with robot squads`,role:`line`,generation:3,crew:150,icon:`unit_line_3`},{id:`line_4`,name:`Humanoid infantry`,role:`line`,generation:4,crew:20,icon:`unit_line_4`},{id:`heavy_1`,name:`Armoured trucks`,role:`heavy`,generation:1,crew:500,icon:`unit_heavy_1`},{id:`heavy_2`,name:`Troop carriers`,role:`heavy`,generation:2,crew:500,icon:`unit_heavy_2`},{id:`heavy_3`,name:`Tanks with active defence`,role:`heavy`,generation:3,crew:150,icon:`unit_heavy_3`},{id:`heavy_4`,name:`Uncrewed armour`,role:`heavy`,generation:4,crew:20,icon:`unit_heavy_4`},{id:`fast_1`,name:`Pickups`,role:`fast`,generation:1,crew:500,icon:`unit_fast_1`},{id:`fast_2`,name:`Armoured scouts`,role:`fast`,generation:2,crew:500,icon:`unit_fast_2`},{id:`fast_3`,name:`Uncrewed buggies`,role:`fast`,generation:3,crew:150,icon:`unit_fast_3`},{id:`fast_4`,name:`Raider packs`,role:`fast`,generation:4,crew:20,icon:`unit_fast_4`},{id:`artillery_2`,name:`Mortars`,role:`artillery`,generation:2,crew:500,icon:`unit_artillery_2`},{id:`artillery_3`,name:`Howitzers and rockets`,role:`artillery`,generation:3,crew:150,icon:`unit_artillery_3`},{id:`artillery_4`,name:`Self-targeting missiles`,role:`artillery`,generation:4,crew:20,icon:`unit_artillery_4`},{id:`air_1`,name:`Camera drones`,role:`air`,generation:1,crew:500,icon:`unit_air_1`},{id:`air_2`,name:`Radio strike drones`,role:`air`,generation:2,crew:500,icon:`unit_air_2`},{id:`air_3`,name:`Jam-proof drones`,role:`air`,generation:3,crew:150,icon:`unit_air_3`},{id:`air_4`,name:`Swarms`,role:`air`,generation:4,crew:20,icon:`unit_air_4`},{id:`air_defence_1`,name:`Nets and shotguns`,role:`air_defence`,generation:1,crew:500,icon:`unit_air_defence_1`},{id:`air_defence_2`,name:`Guns`,role:`air_defence`,generation:2,crew:500,icon:`unit_air_defence_2`},{id:`air_defence_3`,name:`Interceptor drones`,role:`air_defence`,generation:3,crew:150,icon:`unit_air_defence_3`},{id:`air_defence_4`,name:`Lasers and interceptor swarms`,role:`air_defence`,generation:4,crew:20,icon:`unit_air_defence_4`},{id:`signals_1`,name:`Radios`,role:`signals`,generation:1,crew:500,icon:`unit_signals_1`},{id:`signals_2`,name:`Jammers`,role:`signals`,generation:2,crew:500,icon:`unit_signals_2`},{id:`signals_3`,name:`Mesh networks and decoys`,role:`signals`,generation:3,crew:150,icon:`unit_signals_3`},{id:`signals_4`,name:`Battle AI`,role:`signals`,generation:4,crew:20,icon:`unit_signals_4`},{id:`support_1`,name:`Trucks`,role:`support`,generation:1,crew:500,icon:`unit_support_1`},{id:`support_2`,name:`Engineers`,role:`support`,generation:2,crew:500,icon:`unit_support_2`},{id:`support_3`,name:`Supply robots`,role:`support`,generation:3,crew:150,icon:`unit_support_3`},{id:`support_4`,name:`Automated depots`,role:`support`,generation:4,crew:20,icon:`unit_support_4`}],works:[{id:`roads_rail`,name:`Roads and rail`,wear:[`company_truck_traffic`,`unpaid_upkeep`,`sabotage`],services:[`delivery_speed`,`army_supply`],responses:[{kind:`fund`,text:`Pay for road repair`},{kind:`contract`,text:`Run road and rail upkeep under contract`},{kind:`replace`,text:`Build a private toll road or shift freight to your own rail`},{kind:`let_fail`,text:`Leave the roads to wear out`}],supplies:[]},{id:`ports_airports`,name:`Ports and airports`,wear:[`overuse`,`strikes`,`smuggling`],services:[`imports`,`exports`],responses:[{kind:`fund`,text:`Pay for new berths and runways`},{kind:`contract`,text:`Lease and run a terminal`},{kind:`replace`,text:`Build your own port or airfield`},{kind:`let_fail`,text:`Leave the port to clog`}],supplies:[]},{id:`grid`,name:`Power grid`,wear:[`datacenter_load`,`storms`,`attacks`],services:[`plant_output`],responses:[{kind:`fund`,text:`Pay for lines and substations`},{kind:`contract`,text:`Run the grid under contract`},{kind:`replace`,text:`Build plants and batteries and run a private grid`},{kind:`let_fail`,text:`Leave the grid to brown out`}],supplies:[]},{id:`water`,name:`Water`,wear:[`mine_use`,`fab_use`,`drought`],services:[`fab_water`,`farm_water`,`health`],responses:[{kind:`fund`,text:`Pay for mains and treatment`},{kind:`contract`,text:`Run the water system under contract`},{kind:`replace`,text:`Recycle, desalinate or buy water rights`},{kind:`let_fail`,text:`Leave the supply to run down`}],supplies:[`water`]},{id:`schools_universities`,name:`Schools and universities`,wear:[`tax_cuts`,`company_poaching_staff`],services:[`skilled_crews`,`scientists`],responses:[{kind:`fund`,text:`Pay for scholarships and staff`},{kind:`contract`,text:`Run public schools under contract`},{kind:`replace`,text:`Open company schools`},{kind:`let_fail`,text:`Leave the schools to shrink`}],supplies:[]},{id:`hospitals`,name:`Hospitals`,wear:[`tax_cuts`,`pollution`,`war`],services:[`crews_fit_to_work`],responses:[{kind:`fund`,text:`Pay for beds and staff`},{kind:`contract`,text:`Run public hospitals under contract`},{kind:`replace`,text:`Open company clinics`},{kind:`let_fail`,text:`Leave the hospitals to close`}],supplies:[]},{id:`police`,name:`Police`,wear:[`company_hiring_officers`,`low_pay`,`bribes`],services:[`theft_control`,`raid_control`],responses:[{kind:`fund`,text:`Pay for officers`},{kind:`contract`,text:`Win the policing contract`},{kind:`replace`,text:`Guard your own sites`},{kind:`let_fail`,text:`Leave the streets unpoliced`}],supplies:[]},{id:`courts_prisons`,name:`Courts and prisons`,wear:[`bribery`,`backlog`,`private_arbitration`],services:[`contract_enforcement`,`property_title`],responses:[{kind:`fund`,text:`Pay for judges and clerks`},{kind:`contract`,text:`Run courts and prisons under contract`},{kind:`replace`,text:`Settle disputes by private arbitration or force`},{kind:`let_fail`,text:`Leave the backlog to grow`}],supplies:[]},{id:`army`,name:`Army`,wear:[`unpaid_troops`,`lost_legitimacy`],services:[`border_control`,`militia_protection`],responses:[{kind:`fund`,text:`Pay the troops`},{kind:`contract`,text:`Supply and run bases under contract`},{kind:`replace`,text:`Hire defectors and raise your own force`},{kind:`let_fail`,text:`Leave the army unpaid`}],supplies:[]},{id:`tax_office`,name:`Tax office`,wear:[`company_exemptions`,`automation`,`flight`],services:[`public_income`],responses:[{kind:`fund`,text:`Pay your taxes in full`},{kind:`contract`,text:`Collect taxes under contract`},{kind:`replace`,text:`Charge your own fees where you rule`},{kind:`let_fail`,text:`Leave the tax rolls to shrink`}],supplies:[]}],laws:[{id:`income_tax_none`,name:`No income tax`,area:`tax_income`,text:`Pay is not taxed.`,effects:[{target:`gov.rateIncome`,op:`set`,value:0}],start:[]},{id:`income_tax_12`,name:`Income tax at 12%`,area:`tax_income`,text:`Workers pay 12% of their pay.`,effects:[{target:`gov.rateIncome`,op:`set`,value:.12}],start:[`MX`]},{id:`income_tax_20`,name:`Income tax at 20%`,area:`tax_income`,text:`Workers pay 20% of their pay.`,effects:[{target:`gov.rateIncome`,op:`set`,value:.2}],start:[`US`]},{id:`income_tax_30`,name:`Income tax at 30%`,area:`tax_income`,text:`Workers pay 30% of their pay.`,effects:[{target:`gov.rateIncome`,op:`set`,value:.3}],start:[]},{id:`profit_tax_none`,name:`No profit tax`,area:`tax_profit`,text:`What companies earn is not taxed.`,effects:[{target:`gov.rateProfit`,op:`set`,value:0}],start:[]},{id:`profit_tax_21`,name:`Profit tax at 21%`,area:`tax_profit`,text:`Companies pay 21% of what they earn.`,effects:[{target:`gov.rateProfit`,op:`set`,value:.21}],start:[`US`]},{id:`profit_tax_30`,name:`Profit tax at 30%`,area:`tax_profit`,text:`Companies pay 30% of what they earn.`,effects:[{target:`gov.rateProfit`,op:`set`,value:.3}],start:[`MX`]},{id:`property_tax_none`,name:`No property tax`,area:`tax_property`,text:`Homes are not taxed.`,effects:[{target:`gov.rateProperty`,op:`set`,value:0}],start:[]},{id:`property_tax_low`,name:`Property tax at 0.2% a year`,area:`tax_property`,text:`Owners pay 0.2% of what their homes are worth each year.`,effects:[{target:`gov.rateProperty`,op:`set`,value:.002}],start:[`MX`]},{id:`property_tax_11`,name:`Property tax at 1.1% a year`,area:`tax_property`,text:`Owners pay 1.1% of what their homes are worth each year.`,effects:[{target:`gov.rateProperty`,op:`set`,value:.011}],start:[`US`]},{id:`property_tax_2`,name:`Property tax at 2% a year`,area:`tax_property`,text:`Owners pay 2% of what their homes are worth each year.`,effects:[{target:`gov.rateProperty`,op:`set`,value:.02}],start:[]},{id:`sales_tax_none`,name:`No sales tax`,area:`tax_sales`,text:`What people buy is not taxed.`,effects:[{target:`gov.rateSales`,op:`set`,value:0}],start:[]},{id:`sales_tax_7`,name:`Sales tax at 7%`,area:`tax_sales`,text:`Shops add 7% to what people buy.`,effects:[{target:`gov.rateSales`,op:`set`,value:.07}],start:[`US`]},{id:`sales_tax_16`,name:`Sales tax at 16%`,area:`tax_sales`,text:`Shops add 16% to what people buy.`,effects:[{target:`gov.rateSales`,op:`set`,value:.16}],start:[`MX`]},{id:`free_trade`,name:`Free trade`,area:`tax_border`,text:`Goods from abroad come in untaxed.`,effects:[{target:`gov.rateBorder`,op:`set`,value:0}],start:[]},{id:`border_tax_low`,name:`Border tax at 0.5%`,area:`tax_border`,text:`Goods from abroad pay 0.5% of their value at the border.`,effects:[{target:`gov.rateBorder`,op:`set`,value:.005}],start:[`MX`]},{id:`border_tax_28`,name:`Border tax at 2.8%`,area:`tax_border`,text:`Goods from abroad pay 2.8% of their value at the border.`,effects:[{target:`gov.rateBorder`,op:`set`,value:.028}],start:[`US`]},{id:`border_tax_25`,name:`Border tax at 25%`,area:`tax_border`,text:`Goods from abroad pay a quarter of their value at the border.`,effects:[{target:`gov.rateBorder`,op:`set`,value:.25}],start:[]},{id:`labour_none`,name:`No labour law`,area:`labour`,text:`No minimum wage. Unions have no protection.`,effects:[{target:`gov.minWage`,op:`set`,value:0},{target:`gov.unions`,op:`set`,value:0}],start:[]},{id:`labour_us`,name:`Minimum wage of $7.25 an hour`,area:`labour`,text:`No one may be paid under $7.25 an hour. Workers may form unions.`,effects:[{target:`gov.minWage`,op:`set`,value:15080},{target:`gov.unions`,op:`set`,value:1}],start:[`US`]},{id:`labour_mx`,name:`Minimum wage of 207 pesos a day`,area:`labour`,text:`No one may be paid under 207 pesos a day. Workers may form unions.`,effects:[{target:`gov.minWage`,op:`set`,value:4049},{target:`gov.unions`,op:`set`,value:1}],start:[`MX`]},{id:`labour_high`,name:`Minimum wage of $15 an hour`,area:`labour`,text:`No one may be paid under $15 an hour. Workers may form unions.`,effects:[{target:`gov.minWage`,op:`set`,value:31200},{target:`gov.unions`,op:`set`,value:1}],start:[]},{id:`arms_open`,name:`Guns for most adults`,area:`arms`,text:`Most adults may own guns. Licensed shops may sell them.`,effects:[{target:`gov.armsOwn`,op:`set`,value:1},{target:`gov.armsSell`,op:`set`,value:1}],start:[`US`]},{id:`arms_permit`,name:`Guns by army permit`,area:`arms`,text:`Owning a gun takes an army permit. Only the army may sell guns.`,effects:[{target:`gov.armsOwn`,op:`set`,value:.2},{target:`gov.armsSell`,op:`set`,value:0}],start:[`MX`]},{id:`arms_ban`,name:`No private guns`,area:`arms`,text:`Only the police and the army may hold guns.`,effects:[{target:`gov.armsOwn`,op:`set`,value:0},{target:`gov.armsSell`,op:`set`,value:0}],start:[]},{id:`monopoly_none`,name:`No monopoly law`,area:`monopoly`,text:`A company may own as much of a market as it can win.`,effects:[{target:`gov.monopolyCap`,op:`set`,value:1}],start:[]},{id:`monopoly_review`,name:`Mergers reviewed`,area:`monopoly`,text:`No company may hold more than half of a market.`,effects:[{target:`gov.monopolyCap`,op:`set`,value:.5}],start:[`US`,`MX`]},{id:`monopoly_strict`,name:`Strict monopoly law`,area:`monopoly`,text:`No company may hold more than 30% of a market.`,effects:[{target:`gov.monopolyCap`,op:`set`,value:.3}],start:[]},{id:`contracting_open`,name:`Open bidding`,area:`contracting`,text:`Private companies may bid for any public works.`,effects:[{target:`gov.contractPrivate`,op:`set`,value:1}],start:[`US`,`MX`]},{id:`contracting_mixed`,name:`Public staff first`,area:`contracting`,text:`Private companies may bid for half of public works.`,effects:[{target:`gov.contractPrivate`,op:`set`,value:.5}],start:[]},{id:`contracting_public`,name:`Public staff only`,area:`contracting`,text:`Public works are done by public staff.`,effects:[{target:`gov.contractPrivate`,op:`set`,value:0}],start:[]}],events:[],demand:{households:[`food`,`consumer_goods`,`medicine`,`devices`,`vehicles`,`water`,`power`],construction:[`building_modules`,`machinery`,`grid_equipment`,`stored_power`],military:[`small_arms`,`munitions`,`drones`,`armoured_vehicles`,`artillery`,`missiles`,`radar_and_jammers`,`humanoids`,`ai_models`,`fuel`,`heavy_vehicles`],technology:[`research`]},bases:[{id:`fayetteville_nc`,name:`Fayetteville, North Carolina`,country:`US`,lon:-79,lat:35.14,brigades:3},{id:`clarksville_ky`,name:`Fort Campbell area, Kentucky`,country:`US`,lon:-87.47,lat:36.66,brigades:3},{id:`killeen_tx`,name:`Killeen, Texas`,country:`US`,lon:-97.76,lat:31.13,brigades:4},{id:`el_paso_tx`,name:`El Paso, Texas`,country:`US`,lon:-106.4,lat:31.81,brigades:3},{id:`colorado_springs_co`,name:`Colorado Springs, Colorado`,country:`US`,lon:-104.78,lat:38.74,brigades:3},{id:`hinesville_ga`,name:`Hinesville, Georgia`,country:`US`,lon:-81.6,lat:31.87,brigades:2},{id:`junction_city_ks`,name:`Junction City, Kansas`,country:`US`,lon:-96.81,lat:39.11,brigades:2},{id:`watertown_ny`,name:`Watertown, New York`,country:`US`,lon:-75.76,lat:44.05,brigades:2},{id:`tacoma_wa`,name:`Tacoma, Washington`,country:`US`,lon:-122.58,lat:47.1,brigades:2},{id:`leesville_la`,name:`Leesville, Louisiana`,country:`US`,lon:-93.21,lat:31.05,brigades:1},{id:`honolulu_hi`,name:`Oahu, Hawaii`,country:`US`,lon:-158.06,lat:21.5,brigades:2},{id:`anchorage_ak`,name:`Anchorage, Alaska`,country:`US`,lon:-149.81,lat:61.25,brigades:1},{id:`fairbanks_ak`,name:`Fairbanks, Alaska`,country:`US`,lon:-147.6,lat:64.83,brigades:1},{id:`mexico_city`,name:`Mexico City (I Military Region)`,country:`MX`,lon:-99.13,lat:19.43,brigades:1},{id:`mexicali`,name:`Mexicali (II Military Region)`,country:`MX`,lon:-115.47,lat:32.62,brigades:1},{id:`mazatlan`,name:`Mazatlan (III Military Region)`,country:`MX`,lon:-106.41,lat:23.24,brigades:1},{id:`monterrey`,name:`Monterrey (IV Military Region)`,country:`MX`,lon:-100.31,lat:25.67,brigades:1},{id:`zapopan`,name:`Zapopan (V Military Region)`,country:`MX`,lon:-103.39,lat:20.72,brigades:1},{id:`veracruz`,name:`Veracruz (VI Military Region)`,country:`MX`,lon:-96.13,lat:19.17,brigades:1},{id:`tuxtla_gutierrez`,name:`Tuxtla Gutierrez (VII Military Region)`,country:`MX`,lon:-93.12,lat:16.75,brigades:1},{id:`oaxaca`,name:`Oaxaca (VIII Military Region)`,country:`MX`,lon:-96.72,lat:17.06,brigades:1},{id:`acapulco`,name:`Acapulco (IX Military Region)`,country:`MX`,lon:-99.89,lat:16.86,brigades:1},{id:`merida`,name:`Merida (X Military Region)`,country:`MX`,lon:-89.62,lat:20.97,brigades:1},{id:`torreon`,name:`Torreon (XI Military Region)`,country:`MX`,lon:-103.42,lat:25.54,brigades:1},{id:`irapuato`,name:`Irapuato (XII Military Region)`,country:`MX`,lon:-101.35,lat:20.67,brigades:1}],deposits:JSON.parse(`[{"id":"permian","name":"Permian Basin","building":"oil_and_gas_field","country":"US","lon":-102.6,"lat":31.9,"radiusKm":220,"grade":1.2,"source":"memory, unchecked: EIA, the Permian of West Texas and southeast New Mexico is the largest US oil basin, near 6 million barrels a day in 2023; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"delaware_basin","name":"Delaware Basin","building":"oil_and_gas_field","country":"US","lon":-103.9,"lat":32.2,"radiusKm":100,"grade":1.2,"source":"memory, unchecked: EIA, the western Permian in Lea and Eddy counties, New Mexico, and Loving and Reeves counties, Texas, makes New Mexico the second US oil state; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"eagle_ford","name":"Eagle Ford","building":"oil_and_gas_field","country":"US","lon":-98.4,"lat":28.6,"radiusKm":130,"grade":1.0,"source":"memory, unchecked: EIA, the Eagle Ford shale of South Texas, about 1 million barrels a day; grade a guess"},{"id":"bakken","name":"Bakken","building":"oil_and_gas_field","country":"US","lon":-103.2,"lat":47.9,"radiusKm":150,"grade":1.0,"source":"memory, unchecked: EIA, the Bakken of western North Dakota and eastern Montana, about 1.2 million barrels a day; grade a guess"},{"id":"anadarko","name":"Anadarko Basin","building":"oil_and_gas_field","country":"US","lon":-98.3,"lat":35.6,"radiusKm":150,"grade":0.8,"source":"memory, unchecked: EIA, the Anadarko of western Oklahoma; grade a guess"},{"id":"dj_basin","name":"Denver-Julesburg Basin","building":"oil_and_gas_field","country":"US","lon":-104.6,"lat":40.4,"radiusKm":90,"grade":0.8,"source":"memory, unchecked: EIA, Weld County, Colorado, the core of the Niobrara play; grade a guess"},{"id":"marcellus","name":"Marcellus and Utica","building":"oil_and_gas_field","country":"US","lon":-80.4,"lat":40.4,"radiusKm":170,"grade":0.8,"source":"memory, unchecked: EIA, the largest US gas field, southwest Pennsylvania, West Virginia and eastern Ohio; grade a guess, low for oil"},{"id":"haynesville","name":"Haynesville","building":"oil_and_gas_field","country":"US","lon":-93.8,"lat":32.2,"radiusKm":110,"grade":0.7,"source":"memory, unchecked: EIA, gas of northwest Louisiana and east Texas; grade a guess"},{"id":"gulf_coast_shelf","name":"Louisiana Gulf Coast","building":"oil_and_gas_field","country":"US","lon":-90.6,"lat":29.4,"radiusKm":120,"grade":1.0,"source":"memory, unchecked: EIA, Gulf of Mexico federal offshore, about 1.9 million barrels a day landed on the Louisiana coast; grade a guess"},{"id":"north_slope","name":"North Slope","building":"oil_and_gas_field","country":"US","lon":-148.6,"lat":70.2,"radiusKm":180,"grade":1.0,"source":"memory, unchecked: EIA, Prudhoe Bay and the North Slope of Alaska; grade a guess"},{"id":"san_joaquin","name":"San Joaquin Basin","building":"oil_and_gas_field","country":"US","lon":-119.3,"lat":35.4,"radiusKm":70,"grade":0.6,"source":"memory, unchecked: California Geologic Energy Management Division, Kern County holds most California oil; grade a guess"},{"id":"campeche","name":"Bay of Campeche","building":"oil_and_gas_field","country":"MX","lon":-91.8,"lat":18.6,"radiusKm":130,"grade":1.2,"source":"memory, unchecked: Pemex, Cantarell and Ku-Maloob-Zaap offshore of Campeche, most of Mexico's oil; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"tabasco","name":"Tabasco fields","building":"oil_and_gas_field","country":"MX","lon":-93.0,"lat":18.0,"radiusKm":110,"grade":0.6,"source":"memory, unchecked: Pemex, the onshore and shallow water fields of Tabasco; grade a guess, below Campeche, since most Mexican oil comes from offshore Campeche"},{"id":"burgos","name":"Burgos Basin","building":"oil_and_gas_field","country":"MX","lon":-98.6,"lat":26.0,"radiusKm":120,"grade":0.6,"source":"memory, unchecked: Pemex, gas of the Burgos Basin in Tamaulipas and Nuevo Leon; grade a guess"},{"id":"veracruz_poza_rica","name":"Poza Rica and Chicontepec","building":"oil_and_gas_field","country":"MX","lon":-97.5,"lat":20.6,"radiusKm":90,"grade":0.5,"source":"memory, unchecked: Pemex, northern Veracruz, an old field; grade a guess"},{"id":"powder_river","name":"Powder River Basin","building":"coal_mine","country":"US","lon":-105.5,"lat":44.0,"radiusKm":130,"grade":1.2,"source":"memory, unchecked: EIA, Campbell County, Wyoming mines about two fifths of US coal; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"illinois_basin","name":"Illinois Basin","building":"coal_mine","country":"US","lon":-88.2,"lat":37.9,"radiusKm":150,"grade":0.9,"source":"memory, unchecked: EIA, southern Illinois, Indiana and western Kentucky; grade a guess"},{"id":"central_appalachia","name":"Central Appalachia","building":"coal_mine","country":"US","lon":-81.7,"lat":37.7,"radiusKm":140,"grade":0.8,"source":"memory, unchecked: EIA, southern West Virginia, eastern Kentucky and southwest Virginia; grade a guess"},{"id":"northern_appalachia","name":"Northern Appalachia","building":"coal_mine","country":"US","lon":-80.2,"lat":39.8,"radiusKm":100,"grade":0.9,"source":"memory, unchecked: EIA, southwest Pennsylvania and northern West Virginia; grade a guess"},{"id":"uinta_coal","name":"Utah and western Colorado coal","building":"coal_mine","country":"US","lon":-110.9,"lat":39.6,"radiusKm":90,"grade":0.6,"source":"memory, unchecked: EIA, Carbon and Emery counties, Utah; grade a guess"},{"id":"texas_lignite","name":"Texas lignite","building":"coal_mine","country":"US","lon":-96.3,"lat":31.4,"radiusKm":110,"grade":0.5,"source":"memory, unchecked: EIA, east central Texas lignite mines; grade a guess, low for lignite"},{"id":"sabinas","name":"Sabinas Basin","building":"coal_mine","country":"MX","lon":-101.2,"lat":27.9,"radiusKm":90,"grade":0.8,"source":"memory, unchecked: Servicio Geologico Mexicano, Coahuila holds nearly all Mexican coal; grade a guess"},{"id":"mesabi","name":"Mesabi Range","building":"iron_mine","country":"US","lon":-92.9,"lat":47.4,"radiusKm":90,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Minnesota and Michigan mines give nearly all US iron ore; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"marquette","name":"Marquette Range","building":"iron_mine","country":"US","lon":-87.7,"lat":46.5,"radiusKm":50,"grade":0.8,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, the Tilden mine at Ishpeming, Michigan; grade a guess"},{"id":"pena_colorada","name":"Pena Colorada","building":"iron_mine","country":"MX","lon":-104.1,"lat":19.4,"radiusKm":60,"grade":1.0,"source":"memory, unchecked: Servicio Geologico Mexicano, Colima, Mexico's largest iron mine; grade a guess"},{"id":"las_truchas","name":"Las Truchas","building":"iron_mine","country":"MX","lon":-102.3,"lat":18.1,"radiusKm":60,"grade":0.8,"source":"memory, unchecked: Servicio Geologico Mexicano, Michoacan near Lazaro Cardenas; grade a guess"},{"id":"coahuila_iron","name":"Coahuila iron","building":"iron_mine","country":"MX","lon":-101.4,"lat":27.0,"radiusKm":90,"grade":0.6,"source":"memory, unchecked: Servicio Geologico Mexicano, central Coahuila, feeding the Monclova steelworks; grade a guess"},{"id":"cananea","name":"Cananea","building":"copper_mine","country":"MX","lon":-110.3,"lat":31.0,"radiusKm":60,"grade":1.2,"source":"memory, unchecked: Servicio Geologico Mexicano, Buenavista del Cobre at Cananea, Sonora, one of the largest copper mines in the world; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"la_caridad","name":"La Caridad","building":"copper_mine","country":"MX","lon":-109.6,"lat":30.3,"radiusKm":50,"grade":1.2,"source":"memory, unchecked: Servicio Geologico Mexicano, La Caridad at Nacozari, Sonora; grade a guess"},{"id":"morenci","name":"Morenci","building":"copper_mine","country":"US","lon":-109.3,"lat":33.1,"radiusKm":70,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Arizona gives about 70% of US mined copper, Morenci the largest; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"arizona_copper","name":"Arizona copper belt","building":"copper_mine","country":"US","lon":-111.1,"lat":32.7,"radiusKm":130,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Ray, Globe-Miami, Sierrita and Bagdad; grade a guess"},{"id":"bingham","name":"Bingham Canyon","building":"copper_mine","country":"US","lon":-112.15,"lat":40.52,"radiusKm":50,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Utah is second in US copper, from Bingham Canyon; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"chino","name":"Chino","building":"copper_mine","country":"US","lon":-108.1,"lat":32.8,"radiusKm":40,"grade":0.8,"source":"memory, unchecked: USGS, the Chino mine at Santa Rita, New Mexico; grade a guess"},{"id":"butte","name":"Butte","building":"copper_mine","country":"US","lon":-112.5,"lat":46.0,"radiusKm":40,"grade":0.6,"source":"memory, unchecked: USGS, the Continental mine at Butte, Montana; grade a guess"},{"id":"nevada_copper","name":"Robinson","building":"copper_mine","country":"US","lon":-115.0,"lat":39.3,"radiusKm":40,"grade":0.6,"source":"memory, unchecked: USGS, the Robinson mine at Ely, Nevada; grade a guess"},{"id":"arkansas_bauxite","name":"Arkansas bauxite","building":"bauxite_mine","country":"US","lon":-92.5,"lat":34.55,"radiusKm":40,"grade":0.4,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, the United States mines almost no bauxite, the old field is Saline County, Arkansas; grade a guess, low"},{"id":"clayton_valley","name":"Clayton Valley","building":"lithium_field","country":"US","lon":-117.6,"lat":37.75,"radiusKm":50,"grade":1.0,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Silver Peak, Nevada, the one US lithium brine operation; grade a guess"},{"id":"thacker_pass","name":"Thacker Pass","building":"lithium_field","country":"US","lon":-118.0,"lat":41.7,"radiusKm":50,"grade":1.2,"source":"memory, unchecked: USGS, a lithium clay deposit in Humboldt County, Nevada; grade a guess"},{"id":"smackover","name":"Smackover brines","building":"lithium_field","country":"US","lon":-93.2,"lat":33.2,"radiusKm":80,"grade":0.8,"source":"memory, unchecked: USGS, lithium in oilfield brines of southern Arkansas; grade a guess"},{"id":"salton_sea","name":"Salton Sea","building":"lithium_field","country":"US","lon":-115.6,"lat":33.2,"radiusKm":40,"grade":0.8,"source":"memory, unchecked: USGS, lithium in geothermal brines, Imperial County, California; grade a guess"},{"id":"bacadehuachi","name":"Bacadehuachi","building":"lithium_field","country":"MX","lon":-109.1,"lat":29.8,"radiusKm":50,"grade":1.0,"source":"memory, unchecked: Servicio Geologico Mexicano, the Sonora lithium clay project; grade a guess"},{"id":"mountain_pass","name":"Mountain Pass","building":"rare_earth_mine","country":"US","lon":-115.53,"lat":35.48,"radiusKm":40,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Mountain Pass, California, the one US rare earth mine; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"bear_lodge","name":"Bear Lodge","building":"rare_earth_mine","country":"US","lon":-104.4,"lat":44.6,"radiusKm":30,"grade":0.5,"source":"memory, unchecked: USGS, an undeveloped deposit in Crook County, Wyoming; grade a guess"},{"id":"round_top","name":"Round Top","building":"rare_earth_mine","country":"US","lon":-105.5,"lat":31.3,"radiusKm":30,"grade":0.4,"source":"memory, unchecked: USGS, an undeveloped deposit in Hudspeth County, Texas; grade a guess"},{"id":"wisconsin_sand","name":"Wisconsin frac sand","building":"silica_quarry","country":"US","lon":-91.5,"lat":44.5,"radiusKm":120,"grade":1.2,"source":"memory, unchecked: USGS Mineral Commodity Summaries 2024, Wisconsin, Illinois and Texas lead US industrial sand; grade a guess"},{"id":"ottawa_sand","name":"Ottawa sand","building":"silica_quarry","country":"US","lon":-88.85,"lat":41.35,"radiusKm":50,"grade":1.0,"source":"memory, unchecked: USGS, the St. Peter sandstone at Ottawa, Illinois; grade a guess"},{"id":"spruce_pine","name":"Spruce Pine","building":"silica_quarry","country":"US","lon":-82.06,"lat":35.91,"radiusKm":40,"grade":1.2,"source":"memory, unchecked: USGS, high-purity quartz of Mitchell County, North Carolina, used for silicon crucibles; grade a guess; grade held to 1.2 so no one field outearns the rest (G2.38)"},{"id":"west_texas_sand","name":"West Texas sand","building":"silica_quarry","country":"US","lon":-103.1,"lat":31.85,"radiusKm":80,"grade":1.0,"source":"memory, unchecked: USGS, sand mines in Winkler County, Texas, inside the Permian; grade a guess"},{"id":"jalisco_silica","name":"Jalisco silica","building":"silica_quarry","country":"MX","lon":-103.4,"lat":20.7,"radiusKm":80,"grade":0.7,"source":"memory, unchecked: Servicio Geologico Mexicano, Jalisco is a leading Mexican producer of silica sand; grade a guess"},{"id":"grants","name":"Grants mineral belt","building":"uranium_mine","country":"US","lon":-107.9,"lat":35.2,"radiusKm":80,"grade":1.0,"source":"memory, unchecked: EIA Uranium Marketing Annual Report, the Grants belt of New Mexico is the largest US uranium resource; grade a guess"},{"id":"wyoming_uranium","name":"Wyoming basins","building":"uranium_mine","country":"US","lon":-105.7,"lat":43.1,"radiusKm":110,"grade":1.0,"source":"memory, unchecked: EIA, in-situ mines of the Powder River and Shirley basins, Wyoming; grade a guess"},{"id":"colorado_plateau","name":"Colorado Plateau","building":"uranium_mine","country":"US","lon":-109.4,"lat":37.8,"radiusKm":120,"grade":0.8,"source":"memory, unchecked: EIA, southeast Utah and western Colorado, milled at White Mesa; grade a guess"},{"id":"south_texas_uranium","name":"South Texas uranium","building":"uranium_mine","country":"US","lon":-97.9,"lat":28.5,"radiusKm":60,"grade":0.7,"source":"memory, unchecked: EIA, in-situ mines of the South Texas coastal plain; grade a guess"},{"id":"pena_blanca","name":"Pena Blanca","building":"uranium_mine","country":"MX","lon":-106.2,"lat":29.1,"radiusKm":40,"grade":0.4,"source":"memory, unchecked: Servicio Geologico Mexicano, uranium near Aldama, Chihuahua, not mined; grade a guess"}]`),techs:JSON.parse(`[{"id":"perovskite_cells","name":"Perovskite Cells","era":1,"area":"energy","cost":200,"requires":[],"effects":[{"kind":"capital","target":"solar_field","value":0.1}],"text":"Cheaper solar cells make solar fields cheaper to build.","icon":"tech_perovskite_cells"},{"id":"turbine_blades","name":"Long Turbine Blades","era":1,"area":"energy","cost":200,"requires":[],"effects":[{"kind":"capital","target":"wind_farm","value":0.1}],"text":"Longer blades catch more wind for each tower.","icon":"tech_turbine_blades"},{"id":"grid_storage_chemistry","name":"Grid Storage Chemistry","era":1,"area":"energy","cost":250,"requires":[],"effects":[{"kind":"capital","target":"grid_battery_site","value":0.1}],"text":"Iron phosphate cells make grid batteries cheaper.","icon":"tech_grid_storage_chemistry"},{"id":"core_sampling","name":"Automated Core Sampling","era":1,"area":"extraction","cost":150,"requires":[],"effects":[{"kind":"output","target":"iron_mine","value":0.05},{"kind":"output","target":"copper_mine","value":0.05}],"text":"Better samples put the digging where the ore is.","icon":"tech_core_sampling"},{"id":"precision_farming","name":"Precision Farming","era":1,"area":"extraction","cost":150,"requires":[],"effects":[{"kind":"output","target":"farm","value":0.08}],"text":"Sensors and satellites set water and fertilizer field by field.","icon":"tech_precision_farming"},{"id":"process_control","name":"Digital Process Control","era":1,"area":"industry","cost":200,"requires":[],"effects":[{"kind":"capital","target":"steel_mill","value":0.05},{"kind":"capital","target":"chemical_plant","value":0.05}],"text":"Software runs the furnaces and reactors, so plants need less spare kit.","icon":"tech_process_control"},{"id":"research_methods","name":"Research Management","era":1,"area":"science","cost":150,"requires":[],"effects":[{"kind":"research","value":0.05}],"text":"Shared tools and records let teams build on each other's work.","icon":"tech_research_methods"},{"id":"parallel_computing","name":"Parallel Computing","era":1,"area":"compute","cost":250,"requires":[],"effects":[{"kind":"output","target":"datacenter","value":0.08}],"text":"Better scheduling gets more work out of every rack.","icon":"tech_parallel_computing"},{"id":"heap_leaching","name":"Heap Leaching","era":1,"area":"extraction","cost":300,"requires":["core_sampling"],"effects":[{"kind":"output","target":"copper_mine","value":0.1}],"text":"Acid drawn through piles of low grade ore recovers copper once thrown away.","icon":"tech_heap_leaching"},{"id":"brine_extraction","name":"Direct Lithium Extraction","era":1,"area":"extraction","cost":300,"requires":["core_sampling"],"effects":[{"kind":"output","target":"lithium_field","value":0.1}],"text":"Lithium is pulled straight from brine instead of drying it in ponds.","icon":"tech_brine_extraction"},{"id":"rare_earth_separation","name":"Rare Earth Separation","era":1,"area":"materials","cost":350,"requires":["core_sampling"],"effects":[{"kind":"output","target":"rare_earth_mine","value":0.05},{"kind":"output","target":"magnet_plant","value":0.05}],"text":"Cleaner separation of the oxides wastes less of each one.","icon":"tech_rare_earth_separation"},{"id":"electric_arc_steel","name":"Electric Arc Steel","era":1,"area":"materials","cost":350,"requires":["process_control"],"effects":[{"kind":"output","target":"steel_mill","value":0.08}],"text":"Arc furnaces melt more of the scrap and pellets they are fed.","icon":"tech_electric_arc_steel"},{"id":"high_nickel_cathodes","name":"High Nickel Cathodes","era":1,"area":"materials","cost":350,"requires":["grid_storage_chemistry"],"effects":[{"kind":"output","target":"battery_materials_plant","value":0.08}],"text":"More energy in each tonne of cathode.","icon":"tech_high_nickel_cathodes"},{"id":"dry_electrode_cells","name":"Dry Electrode Cells","era":1,"area":"industry","cost":450,"requires":["high_nickel_cathodes"],"effects":[{"kind":"capital","target":"battery_plant","value":0.1}],"text":"No drying ovens: battery lines get shorter and cheaper.","icon":"tech_dry_electrode_cells"},{"id":"wide_bandgap_power","name":"Wide Bandgap Power Chips","era":1,"area":"industry","cost":400,"requires":["perovskite_cells"],"effects":[{"kind":"output","target":"power_electronics_plant","value":0.08}],"text":"Silicon carbide switches waste less and run hotter.","icon":"tech_wide_bandgap_power"},{"id":"advanced_packaging","name":"Advanced Chip Packaging","era":1,"area":"compute","cost":450,"requires":["parallel_computing"],"effects":[{"kind":"output","target":"chip_fab","value":0.05}],"text":"Stacking dies gets more good chips from each wafer.","icon":"tech_advanced_packaging"},{"id":"accelerator_design","name":"Accelerator Design","era":1,"area":"compute","cost":600,"requires":["advanced_packaging"],"effects":[{"kind":"unlock_building","target":"accelerator_fab"}],"text":"Lets the company build accelerator fabs.","icon":"tech_accelerator_design"},{"id":"model_training","name":"Model Training","era":1,"area":"compute","cost":450,"requires":["parallel_computing","research_methods"],"effects":[{"kind":"output","target":"model_lab","value":0.1}],"text":"Better training recipes get more from the same compute.","icon":"tech_model_training"},{"id":"lab_automation","name":"Lab Automation","era":1,"area":"science","cost":400,"requires":["research_methods"],"effects":[{"kind":"research","value":0.05},{"kind":"output","target":"research_campus","value":0.05}],"text":"Robot benches run experiments through the night.","icon":"tech_lab_automation"},{"id":"modular_construction","name":"Modular Construction","era":1,"area":"industry","cost":300,"requires":["process_control"],"effects":[{"kind":"capital","target":"prefab_yard","value":0.1},{"kind":"output","target":"prefab_yard","value":0.05}],"text":"Standard modules from a jig, not one-off builds.","icon":"tech_modular_construction"},{"id":"cnc_machining","name":"Five Axis Machining","era":1,"area":"industry","cost":350,"requires":["process_control"],"effects":[{"kind":"output","target":"machine_works","value":0.08}],"text":"One machine cuts what took three.","icon":"tech_cnc_machining"},{"id":"lightweight_castings","name":"Lightweight Castings","era":1,"area":"materials","cost":350,"requires":["cnc_machining"],"effects":[{"kind":"output","target":"foundry","value":0.08}],"text":"New alloys and moulds waste less metal.","icon":"tech_lightweight_castings"},{"id":"small_arms_production","name":"Small Arms Production","era":1,"area":"defence","cost":300,"requires":["cnc_machining"],"effects":[{"kind":"unlock_building","target":"small_arms_plant"},{"kind":"unlock_unit","target":"line_2"}],"text":"Lets the company build small arms plants and field contract infantry.","icon":"tech_small_arms_production"},{"id":"energetics","name":"Energetics","era":1,"area":"defence","cost":400,"requires":["process_control"],"effects":[{"kind":"unlock_building","target":"munitions_plant"},{"kind":"unlock_unit","target":"artillery_2"}],"text":"Lets the company make explosives and propellant, and field mortars.","icon":"tech_energetics"},{"id":"small_drones","name":"Small Drones","era":1,"area":"defence","cost":500,"requires":["wide_bandgap_power"],"effects":[{"kind":"unlock_building","target":"drone_works"},{"kind":"unlock_unit","target":"air_2"}],"text":"Lets the company build drone works and field radio strike drones.","icon":"tech_small_drones"},{"id":"vehicle_armour","name":"Vehicle Armour","era":1,"area":"defence","cost":400,"requires":["electric_arc_steel"],"effects":[{"kind":"unlock_unit","target":"heavy_2"},{"kind":"unlock_unit","target":"fast_2"}],"text":"Lets the company field troop carriers and armoured scouts.","icon":"tech_vehicle_armour"},{"id":"radio_jamming","name":"Radio Jamming","era":1,"area":"defence","cost":450,"requires":["wide_bandgap_power"],"effects":[{"kind":"unlock_unit","target":"signals_2"},{"kind":"unlock_unit","target":"air_defence_2"}],"text":"Lets the company field jammers and air defence guns.","icon":"tech_radio_jamming"},{"id":"field_engineering","name":"Field Engineering","era":1,"area":"defence","cost":300,"requires":["modular_construction"],"effects":[{"kind":"unlock_unit","target":"support_2"}],"text":"Lets the company field engineers.","icon":"tech_field_engineering"},{"id":"drug_screening","name":"Computed Drug Screening","era":1,"area":"industry","cost":450,"requires":["model_training"],"effects":[{"kind":"output","target":"pharma_plant","value":0.08}],"text":"Models pick which molecules are worth making.","icon":"tech_drug_screening"},{"id":"smart_grid_gear","name":"Smart Grid Gear","era":1,"area":"energy","cost":400,"requires":["grid_storage_chemistry","wide_bandgap_power"],"effects":[{"kind":"output","target":"grid_equipment_plant","value":0.08}],"text":"Transformers and switchgear with their own controls.","icon":"tech_smart_grid_gear"},{"id":"industrial_ai","name":"Industrial AI","era":2,"area":"science","cost":1200,"requires":["model_training","cnc_machining","lab_automation"],"effects":[{"kind":"research","value":0.05}],"text":"Models that run plants open the age of automation.","icon":"tech_industrial_ai"},{"id":"robotic_assembly","name":"Robotic Assembly","era":2,"area":"robotics","cost":1000,"requires":["industrial_ai"],"effects":[{"kind":"capital","target":"vehicle_works","value":0.08}],"text":"Robot cells that retrain in a day instead of a year.","icon":"tech_robotic_assembly"},{"id":"humanoid_platforms","name":"Humanoid Platforms","era":2,"area":"robotics","cost":2000,"requires":["robotic_assembly","accelerator_design"],"effects":[{"kind":"unlock_building","target":"humanoid_works"}],"text":"Lets the company build humanoid works.","icon":"tech_humanoid_platforms"},{"id":"dexterous_hands","name":"Dexterous Hands","era":2,"area":"robotics","cost":1800,"requires":["humanoid_platforms"],"effects":[{"kind":"output","target":"humanoid_works","value":0.1}],"text":"Hands that can pick up a screw or an egg.","icon":"tech_dexterous_hands"},{"id":"machine_vision","name":"Machine Vision","era":2,"area":"robotics","cost":1000,"requires":["industrial_ai"],"effects":[{"kind":"output","target":"sensor_plant","value":0.1}],"text":"Cameras that understand what they see.","icon":"tech_machine_vision"},{"id":"autonomous_mining","name":"Autonomous Mining","era":2,"area":"extraction","cost":1200,"requires":["machine_vision","heap_leaching"],"effects":[{"kind":"output","target":"iron_mine","value":0.05},{"kind":"output","target":"coal_mine","value":0.05}],"text":"Drills and shovels that run every shift.","icon":"tech_autonomous_mining"},{"id":"autonomous_haulage","name":"Autonomous Haulage","era":2,"area":"extraction","cost":1200,"requires":["autonomous_mining"],"effects":[{"kind":"output","target":"bauxite_mine","value":0.08},{"kind":"output","target":"silica_quarry","value":0.08}],"text":"Driverless haul trucks keep the pit moving.","icon":"tech_autonomous_haulage"},{"id":"deep_drilling","name":"Deep Directional Drilling","era":2,"area":"extraction","cost":1000,"requires":["industrial_ai"],"effects":[{"kind":"output","target":"oil_and_gas_field","value":0.08}],"text":"Longer laterals reach more of each field.","icon":"tech_deep_drilling"},{"id":"in_situ_uranium","name":"In Situ Uranium Recovery","era":2,"area":"extraction","cost":1100,"requires":["deep_drilling"],"effects":[{"kind":"output","target":"uranium_mine","value":0.1}],"text":"Uranium dissolved and pumped up without a pit.","icon":"tech_in_situ_uranium"},{"id":"small_modular_reactors","name":"Small Modular Reactors","era":2,"area":"energy","cost":2200,"requires":["industrial_ai","process_control"],"effects":[{"kind":"capital","target":"reactor","value":0.15}],"text":"Reactor parts built in a factory, not on site.","icon":"tech_small_modular_reactors"},{"id":"accident_tolerant_fuel","name":"Accident Tolerant Fuel","era":2,"area":"energy","cost":1500,"requires":["small_modular_reactors"],"effects":[{"kind":"output","target":"nuclear_fuel_plant","value":0.08}],"text":"Tougher fuel rods that waste less uranium.","icon":"tech_accident_tolerant_fuel"},{"id":"tandem_solar","name":"Tandem Solar","era":2,"area":"energy","cost":1200,"requires":["perovskite_cells","industrial_ai"],"effects":[{"kind":"capital","target":"solar_field","value":0.1}],"text":"Two layers of cell on one panel.","icon":"tech_tandem_solar"},{"id":"floating_wind","name":"Floating Wind","era":2,"area":"energy","cost":1200,"requires":["turbine_blades","industrial_ai"],"effects":[{"kind":"capital","target":"wind_farm","value":0.1}],"text":"Turbines on moored floats reach steadier wind.","icon":"tech_floating_wind"},{"id":"sodium_ion_storage","name":"Sodium Ion Storage","era":2,"area":"energy","cost":1300,"requires":["high_nickel_cathodes","industrial_ai"],"effects":[{"kind":"capital","target":"grid_battery_site","value":0.1}],"text":"Grid batteries made from salt instead of lithium.","icon":"tech_sodium_ion_storage"},{"id":"high_na_lithography","name":"High Aperture Lithography","era":2,"area":"compute","cost":2400,"requires":["advanced_packaging","industrial_ai"],"effects":[{"kind":"output","target":"chip_fab","value":0.08}],"text":"Finer lines put more chips on each wafer.","icon":"tech_high_na_lithography"},{"id":"chiplet_accelerators","name":"Chiplet Accelerators","era":2,"area":"compute","cost":2200,"requires":["high_na_lithography","accelerator_design"],"effects":[{"kind":"output","target":"accelerator_fab","value":0.1}],"text":"Small dies joined into one big accelerator.","icon":"tech_chiplet_accelerators"},{"id":"liquid_cooling","name":"Liquid Cooling","era":2,"area":"compute","cost":900,"requires":["industrial_ai","parallel_computing"],"effects":[{"kind":"capital","target":"datacenter","value":0.1}],"text":"Water on the chips packs racks closer.","icon":"tech_liquid_cooling"},{"id":"foundation_models","name":"Foundation Models","era":2,"area":"compute","cost":2000,"requires":["model_training","industrial_ai"],"effects":[{"kind":"output","target":"model_lab","value":0.1},{"kind":"research","value":0.05}],"text":"One model that serves a thousand tasks.","icon":"tech_foundation_models"},{"id":"gigacasting","name":"Large Single Castings","era":2,"area":"industry","cost":1600,"requires":["lightweight_castings","robotic_assembly"],"effects":[{"kind":"output","target":"vehicle_works","value":0.08}],"text":"A car body cast in one piece instead of seventy.","icon":"tech_gigacasting"},{"id":"additive_manufacturing","name":"Metal Printing","era":2,"area":"industry","cost":1300,"requires":["robotic_assembly"],"effects":[{"kind":"output","target":"machine_works","value":0.05},{"kind":"output","target":"engine_plant","value":0.05}],"text":"Printed parts with no tooling to make first.","icon":"tech_additive_manufacturing"},{"id":"continuous_pharma","name":"Continuous Drug Making","era":2,"area":"industry","cost":1400,"requires":["drug_screening","industrial_ai"],"effects":[{"kind":"output","target":"pharma_plant","value":0.08}],"text":"Medicine made in a stream, not in batches.","icon":"tech_continuous_pharma"},{"id":"precision_fermentation","name":"Precision Fermentation","era":2,"area":"industry","cost":1100,"requires":["precision_farming","industrial_ai"],"effects":[{"kind":"output","target":"food_plant","value":0.08}],"text":"Yeasts that make proteins and fats from sugar.","icon":"tech_precision_fermentation"},{"id":"electric_heavy_trucks","name":"Electric Heavy Trucks","era":2,"area":"industry","cost":1400,"requires":["dry_electrode_cells","robotic_assembly"],"effects":[{"kind":"output","target":"truck_and_heavy_works","value":0.08}],"text":"Fewer parts in each heavy vehicle.","icon":"tech_electric_heavy_trucks"},{"id":"armour_plate","name":"Composite Armour","era":2,"area":"defence","cost":1500,"requires":["vehicle_armour","industrial_ai"],"effects":[{"kind":"unlock_building","target":"armour_works"}],"text":"Lets the company build armour works.","icon":"tech_armour_plate"},{"id":"artillery_production","name":"Artillery Production","era":2,"area":"defence","cost":1500,"requires":["energetics","industrial_ai"],"effects":[{"kind":"unlock_building","target":"gun_works"}],"text":"Lets the company build gun works.","icon":"tech_artillery_production"},{"id":"phased_array_radar","name":"Phased Array Radar","era":2,"area":"defence","cost":2000,"requires":["radio_jamming","machine_vision"],"effects":[{"kind":"unlock_building","target":"radar_and_jammer_plant"},{"kind":"unlock_unit","target":"air_defence_3"}],"text":"Lets the company build radar and jammer plants and field interceptor drones.","icon":"tech_phased_array_radar"},{"id":"guided_missiles","name":"Guided Missiles","era":2,"area":"defence","cost":2500,"requires":["phased_array_radar","energetics"],"effects":[{"kind":"unlock_building","target":"missile_plant"},{"kind":"unlock_unit","target":"artillery_3"}],"text":"Lets the company build missile plants and field howitzers and rockets.","icon":"tech_guided_missiles"},{"id":"robot_squads","name":"Robot Squads","era":2,"area":"defence","cost":1800,"requires":["humanoid_platforms","small_arms_production"],"effects":[{"kind":"unlock_unit","target":"line_3"}],"text":"Lets the company field infantry with robot squads.","icon":"tech_robot_squads"},{"id":"fibre_guided_drones","name":"Fibre Guided Drones","era":2,"area":"defence","cost":1600,"requires":["small_drones","machine_vision"],"effects":[{"kind":"unlock_unit","target":"air_3"},{"kind":"output","target":"drone_works","value":0.08}],"text":"Drones on a thin cable or their own sight ignore jammers.","icon":"tech_fibre_guided_drones"},{"id":"mesh_networks","name":"Mesh Networks","era":2,"area":"defence","cost":1300,"requires":["radio_jamming","industrial_ai"],"effects":[{"kind":"unlock_unit","target":"signals_3"}],"text":"Lets the company field mesh networks and decoys.","icon":"tech_mesh_networks"},{"id":"machine_reasoning","name":"Machine Reasoning","era":3,"area":"science","cost":3500,"requires":["foundation_models","humanoid_platforms","high_na_lithography"],"effects":[{"kind":"research","value":0.1}],"text":"Machines that plan as well as they see open the machine age.","icon":"tech_machine_reasoning"},{"id":"lights_out_factories","name":"Lights Out Factories","era":3,"area":"robotics","cost":3000,"requires":["machine_reasoning","robotic_assembly"],"effects":[{"kind":"capital","target":"machine_works","value":0.1},{"kind":"capital","target":"motor_plant","value":0.1}],"text":"Plants that run in the dark need no space for people.","icon":"tech_lights_out_factories"},{"id":"humanoid_mass_production","name":"Humanoid Mass Production","era":3,"area":"robotics","cost":4000,"requires":["machine_reasoning","dexterous_hands"],"effects":[{"kind":"capital","target":"humanoid_works","value":0.15}],"text":"Humanoids built on lines like cars.","icon":"tech_humanoid_mass_production"},{"id":"robot_maintenance","name":"Robots That Fix Robots","era":3,"area":"robotics","cost":3500,"requires":["humanoid_mass_production"],"effects":[{"kind":"output","target":"humanoid_works","value":0.1}],"text":"Repairs without a technician on the floor.","icon":"tech_robot_maintenance"},{"id":"swarm_robotics","name":"Swarm Robotics","era":3,"area":"robotics","cost":3000,"requires":["machine_reasoning","machine_vision"],"effects":[{"kind":"output","target":"sensor_plant","value":0.05},{"kind":"output","target":"drone_works","value":0.05}],"text":"Many small machines working as one.","icon":"tech_swarm_robotics"},{"id":"seabed_nodules","name":"Seabed Nodule Harvesting","era":3,"area":"extraction","cost":3500,"requires":["machine_reasoning","deep_drilling"],"effects":[{"kind":"output","target":"copper_mine","value":0.08},{"kind":"output","target":"rare_earth_mine","value":0.05}],"text":"Metal-rich lumps gathered from the ocean floor.","icon":"tech_seabed_nodules"},{"id":"bioleaching","name":"Bioleaching","era":3,"area":"extraction","cost":2800,"requires":["machine_reasoning","heap_leaching"],"effects":[{"kind":"output","target":"copper_mine","value":0.05},{"kind":"output","target":"uranium_mine","value":0.05}],"text":"Bacteria free metal from ore too poor to smelt.","icon":"tech_bioleaching"},{"id":"urban_mining","name":"Urban Mining","era":3,"area":"extraction","cost":2600,"requires":["machine_reasoning"],"effects":[{"kind":"output","target":"recycler","value":0.15}],"text":"Robots sort scrap down to the element.","icon":"tech_urban_mining"},{"id":"grid_forming_inverters","name":"Grid Forming Inverters","era":3,"area":"energy","cost":3000,"requires":["machine_reasoning","wide_bandgap_power"],"effects":[{"kind":"output","target":"grid_equipment_plant","value":0.1},{"kind":"output","target":"power_electronics_plant","value":0.05}],"text":"Inverters that hold the grid steady without spinning machines.","icon":"tech_grid_forming_inverters"},{"id":"solid_state_batteries","name":"Solid State Batteries","era":3,"area":"energy","cost":4500,"requires":["machine_reasoning","sodium_ion_storage"],"effects":[{"kind":"output","target":"battery_plant","value":0.1}],"text":"No liquid inside: denser and safer cells.","icon":"tech_solid_state_batteries"},{"id":"advanced_reactors","name":"Advanced Reactors","era":3,"area":"energy","cost":5000,"requires":["machine_reasoning","small_modular_reactors"],"effects":[{"kind":"capital","target":"reactor","value":0.1}],"text":"Reactors that cool themselves need fewer safety systems.","icon":"tech_advanced_reactors"},{"id":"carbon_capture_gas","name":"Gas Plants With Capture","era":3,"area":"energy","cost":2500,"requires":["machine_reasoning"],"effects":[{"kind":"capital","target":"gas_plant","value":0.1}],"text":"Standard capture units bolted onto gas plants.","icon":"tech_carbon_capture_gas"},{"id":"coal_gasification","name":"Coal Gasification","era":3,"area":"energy","cost":2500,"requires":["carbon_capture_gas"],"effects":[{"kind":"capital","target":"coal_plant","value":0.05}],"text":"Coal turned to gas before it burns.","icon":"tech_coal_gasification"},{"id":"green_steel","name":"Hydrogen Steel","era":3,"area":"materials","cost":3500,"requires":["machine_reasoning","electric_arc_steel"],"effects":[{"kind":"output","target":"steel_mill","value":0.08}],"text":"Iron reduced with hydrogen instead of coke.","icon":"tech_green_steel"},{"id":"inert_anode_aluminium","name":"Inert Anode Aluminium","era":3,"area":"materials","cost":3500,"requires":["machine_reasoning"],"effects":[{"kind":"output","target":"aluminium_smelter","value":0.1}],"text":"Anodes that do not burn away keep cells running.","icon":"tech_inert_anode_aluminium"},{"id":"rare_earth_free_magnets","name":"Rare Earth Free Magnets","era":3,"area":"materials","cost":4000,"requires":["machine_reasoning","rare_earth_separation"],"effects":[{"kind":"output","target":"magnet_plant","value":0.1}],"text":"Iron nitride magnets stretch each tonne of oxide.","icon":"tech_rare_earth_free_magnets"},{"id":"low_carbon_cement","name":"Low Clinker Cement","era":3,"area":"materials","cost":2600,"requires":["machine_reasoning","modular_construction"],"effects":[{"kind":"output","target":"cement_works","value":0.1}],"text":"Clay and limestone blends stretch each kiln.","icon":"tech_low_carbon_cement"},{"id":"engineered_timber","name":"Engineered Timber","era":3,"area":"materials","cost":2500,"requires":["machine_reasoning"],"effects":[{"kind":"output","target":"forestry","value":0.08}],"text":"Small logs glued into beams use more of each tree.","icon":"tech_engineered_timber"},{"id":"bio_based_chemicals","name":"Bio Based Chemicals","era":3,"area":"materials","cost":3000,"requires":["machine_reasoning","precision_fermentation"],"effects":[{"kind":"output","target":"chemical_plant","value":0.08},{"kind":"output","target":"fertilizer_plant","value":0.05}],"text":"Microbes make the base chemicals oil once gave.","icon":"tech_bio_based_chemicals"},{"id":"optical_interconnects","name":"Optical Interconnects","era":3,"area":"compute","cost":5000,"requires":["machine_reasoning","chiplet_accelerators"],"effects":[{"kind":"output","target":"accelerator_fab","value":0.1}],"text":"Light between chips instead of copper.","icon":"tech_optical_interconnects"},{"id":"neuromorphic_chips","name":"Neuromorphic Chips","era":3,"area":"compute","cost":6000,"requires":["optical_interconnects"],"effects":[{"kind":"output","target":"chip_fab","value":0.08}],"text":"Chips wired like nerves for low power sensing.","icon":"tech_neuromorphic_chips"},{"id":"automated_science","name":"Automated Science","era":3,"area":"science","cost":5000,"requires":["machine_reasoning","lab_automation"],"effects":[{"kind":"research","value":0.1},{"kind":"output","target":"research_campus","value":0.1}],"text":"Models that propose, run and read their own experiments.","icon":"tech_automated_science"},{"id":"world_models","name":"World Models","era":3,"area":"compute","cost":5500,"requires":["machine_reasoning","foundation_models"],"effects":[{"kind":"output","target":"model_lab","value":0.1}],"text":"Models that predict what happens next in the physical world.","icon":"tech_world_models"},{"id":"uncrewed_buggies","name":"Uncrewed Ground Vehicles","era":3,"area":"defence","cost":3000,"requires":["machine_reasoning","electric_heavy_trucks"],"effects":[{"kind":"unlock_unit","target":"fast_3"}],"text":"Lets the company field uncrewed buggies.","icon":"tech_uncrewed_buggies"},{"id":"active_protection","name":"Active Protection","era":3,"area":"defence","cost":4000,"requires":["phased_array_radar","armour_plate","machine_reasoning"],"effects":[{"kind":"unlock_unit","target":"heavy_3"},{"kind":"output","target":"armour_works","value":0.05}],"text":"Lets the company field tanks that shoot down what is fired at them.","icon":"tech_active_protection"},{"id":"supply_robots","name":"Supply Robots","era":3,"area":"defence","cost":3000,"requires":["machine_reasoning","autonomous_haulage"],"effects":[{"kind":"unlock_unit","target":"support_3"}],"text":"Lets the company field supply robots.","icon":"tech_supply_robots"},{"id":"interceptor_drones","name":"Interceptor Drones","era":3,"area":"defence","cost":3500,"requires":["swarm_robotics","fibre_guided_drones"],"effects":[{"kind":"output","target":"drone_works","value":0.08},{"kind":"output","target":"missile_plant","value":0.05}],"text":"Drones built to hunt other drones.","icon":"tech_interceptor_drones"},{"id":"long_range_fires","name":"Long Range Fires","era":3,"area":"defence","cost":4500,"requires":["guided_missiles","machine_reasoning"],"effects":[{"kind":"output","target":"missile_plant","value":0.08},{"kind":"output","target":"gun_works","value":0.05}],"text":"Rockets and shells that steer to a point hundreds of km away.","icon":"tech_long_range_fires"},{"id":"custom_manufacturing","name":"Made to Order Goods","era":3,"area":"industry","cost":2800,"requires":["machine_reasoning","additive_manufacturing"],"effects":[{"kind":"output","target":"consumer_goods_plant","value":0.08}],"text":"Goods made for each buyer, with nothing left on shelves.","icon":"tech_custom_manufacturing"},{"id":"wearable_computing","name":"Wearable Computing","era":3,"area":"industry","cost":3000,"requires":["machine_reasoning"],"effects":[{"kind":"output","target":"device_plant","value":0.08}],"text":"Devices small enough to wear all day.","icon":"tech_wearable_computing"},{"id":"autonomous_enterprise","name":"Autonomous Enterprise","era":4,"area":"science","cost":9000,"requires":["world_models","humanoid_mass_production","automated_science"],"effects":[{"kind":"research","value":0.1}],"text":"Machines that run whole firms open the age of autonomy.","icon":"tech_autonomous_enterprise"},{"id":"self_building_factories","name":"Self Building Factories","era":4,"area":"robotics","cost":15000,"requires":["autonomous_enterprise","lights_out_factories"],"effects":[{"kind":"capital","target":"machine_works","value":0.1},{"kind":"capital","target":"foundry","value":0.1}],"text":"Factories whose robots build the next factory.","icon":"tech_self_building_factories"},{"id":"general_purpose_robots","name":"General Purpose Robots","era":4,"area":"robotics","cost":14000,"requires":["autonomous_enterprise","robot_maintenance"],"effects":[{"kind":"output","target":"humanoid_works","value":0.15}],"text":"One robot body that learns any job.","icon":"tech_general_purpose_robots"},{"id":"humanoid_infantry","name":"Humanoid Infantry","era":4,"area":"defence","cost":12000,"requires":["general_purpose_robots","robot_squads"],"effects":[{"kind":"unlock_unit","target":"line_4"}],"text":"Lets the company field humanoid infantry.","icon":"tech_humanoid_infantry"},{"id":"uncrewed_armour","name":"Uncrewed Armour","era":4,"area":"defence","cost":12000,"requires":["autonomous_enterprise","active_protection"],"effects":[{"kind":"unlock_unit","target":"heavy_4"}],"text":"Lets the company field uncrewed armour.","icon":"tech_uncrewed_armour"},{"id":"raider_packs","name":"Raider Packs","era":4,"area":"defence","cost":10000,"requires":["autonomous_enterprise","uncrewed_buggies"],"effects":[{"kind":"unlock_unit","target":"fast_4"}],"text":"Lets the company field raider packs.","icon":"tech_raider_packs"},{"id":"self_targeting_missiles","name":"Self Targeting Missiles","era":4,"area":"defence","cost":13000,"requires":["autonomous_enterprise","long_range_fires"],"effects":[{"kind":"unlock_unit","target":"artillery_4"}],"text":"Lets the company field missiles that find their own targets.","icon":"tech_self_targeting_missiles"},{"id":"drone_swarms","name":"Drone Swarms","era":4,"area":"defence","cost":13000,"requires":["autonomous_enterprise","interceptor_drones"],"effects":[{"kind":"unlock_unit","target":"air_4"}],"text":"Lets the company field swarms.","icon":"tech_drone_swarms"},{"id":"directed_energy","name":"Directed Energy","era":4,"area":"defence","cost":15000,"requires":["autonomous_enterprise","grid_forming_inverters"],"effects":[{"kind":"unlock_unit","target":"air_defence_4"}],"text":"Lets the company field lasers and interceptor swarms.","icon":"tech_directed_energy"},{"id":"battle_ai","name":"Battle AI","era":4,"area":"defence","cost":16000,"requires":["autonomous_enterprise","world_models","mesh_networks"],"effects":[{"kind":"unlock_unit","target":"signals_4"}],"text":"Lets the company field a battle AI.","icon":"tech_battle_ai"},{"id":"automated_depots","name":"Automated Depots","era":4,"area":"defence","cost":10000,"requires":["autonomous_enterprise","supply_robots"],"effects":[{"kind":"unlock_unit","target":"support_4"}],"text":"Lets the company field automated depots.","icon":"tech_automated_depots"},{"id":"molten_salt_reactors","name":"Molten Salt Reactors","era":4,"area":"energy","cost":16000,"requires":["autonomous_enterprise","advanced_reactors"],"effects":[{"kind":"capital","target":"reactor","value":0.1}],"text":"Fuel dissolved in salt runs at low pressure.","icon":"tech_molten_salt_reactors"},{"id":"solar_robots","name":"Robot Built Solar","era":4,"area":"energy","cost":9000,"requires":["autonomous_enterprise","tandem_solar"],"effects":[{"kind":"capital","target":"solar_field","value":0.15}],"text":"Robots lay and clean the panels.","icon":"tech_solar_robots"},{"id":"superconducting_cables","name":"Superconducting Cables","era":4,"area":"energy","cost":14000,"requires":["autonomous_enterprise","grid_forming_inverters"],"effects":[{"kind":"output","target":"grid_equipment_plant","value":0.1}],"text":"Cables that carry power with almost no loss.","icon":"tech_superconducting_cables"},{"id":"long_duration_storage","name":"Long Duration Storage","era":4,"area":"energy","cost":12000,"requires":["autonomous_enterprise","solid_state_batteries"],"effects":[{"kind":"capital","target":"grid_battery_site","value":0.15}],"text":"Storage that holds a week of power, not four hours.","icon":"tech_long_duration_storage"},{"id":"autonomous_farms","name":"Autonomous Farms","era":4,"area":"extraction","cost":8000,"requires":["autonomous_enterprise","precision_farming"],"effects":[{"kind":"output","target":"farm","value":0.15}],"text":"Fields planted, tended and picked by machines.","icon":"tech_autonomous_farms"},{"id":"robotic_forestry","name":"Robotic Forestry","era":4,"area":"extraction","cost":7000,"requires":["autonomous_enterprise","engineered_timber"],"effects":[{"kind":"output","target":"forestry","value":0.1}],"text":"Machines thin and replant each stand tree by tree.","icon":"tech_robotic_forestry"},{"id":"deep_mining_robots","name":"Deep Mining Robots","era":4,"area":"extraction","cost":12000,"requires":["autonomous_enterprise","seabed_nodules"],"effects":[{"kind":"output","target":"rare_earth_mine","value":0.1},{"kind":"output","target":"lithium_field","value":0.1}],"text":"Robots work seams too deep and hot for people.","icon":"tech_deep_mining_robots"},{"id":"closed_loop_recycling","name":"Closed Loop Recycling","era":4,"area":"extraction","cost":9000,"requires":["autonomous_enterprise","urban_mining"],"effects":[{"kind":"output","target":"recycler","value":0.15}],"text":"Products designed to come apart back into feedstock.","icon":"tech_closed_loop_recycling"},{"id":"molecular_design","name":"Molecular Design","era":4,"area":"materials","cost":15000,"requires":["autonomous_enterprise","bio_based_chemicals"],"effects":[{"kind":"output","target":"chemical_plant","value":0.1},{"kind":"output","target":"pharma_plant","value":0.1}],"text":"Molecules designed by model and made by enzyme.","icon":"tech_molecular_design"},{"id":"designer_alloys","name":"Designer Alloys","era":4,"area":"materials","cost":13000,"requires":["autonomous_enterprise","green_steel","inert_anode_aluminium"],"effects":[{"kind":"output","target":"steel_mill","value":0.05},{"kind":"output","target":"aluminium_smelter","value":0.05},{"kind":"output","target":"copper_smelter","value":0.05}],"text":"Alloys picked by model for each part.","icon":"tech_designer_alloys"},{"id":"wafer_scale_compute","name":"Wafer Scale Compute","era":4,"area":"compute","cost":18000,"requires":["autonomous_enterprise","neuromorphic_chips"],"effects":[{"kind":"output","target":"accelerator_fab","value":0.1},{"kind":"output","target":"chip_fab","value":0.05}],"text":"A whole wafer used as one chip.","icon":"tech_wafer_scale_compute"},{"id":"photonic_datacenters","name":"Photonic Datacenters","era":4,"area":"compute","cost":16000,"requires":["autonomous_enterprise","optical_interconnects"],"effects":[{"kind":"output","target":"datacenter","value":0.1},{"kind":"capital","target":"datacenter","value":0.1}],"text":"Light carries the work between racks.","icon":"tech_photonic_datacenters"},{"id":"machine_scientists","name":"Machine Scientists","era":4,"area":"science","cost":20000,"requires":["autonomous_enterprise","automated_science"],"effects":[{"kind":"research","value":0.15}],"text":"Machines that choose what to study next.","icon":"tech_machine_scientists"},{"id":"recursive_improvement","name":"Self Improving Models","era":4,"area":"compute","cost":20000,"requires":["machine_scientists","world_models"],"effects":[{"kind":"output","target":"model_lab","value":0.15},{"kind":"research","value":0.1}],"text":"Models that train their own successors.","icon":"tech_recursive_improvement"},{"id":"self_driving_fleets","name":"Self Driving Fleets","era":4,"area":"industry","cost":12000,"requires":["autonomous_enterprise","gigacasting"],"effects":[{"kind":"output","target":"vehicle_works","value":0.08},{"kind":"output","target":"truck_and_heavy_works","value":0.08}],"text":"Vehicles built to drive themselves from the first day.","icon":"tech_self_driving_fleets"},{"id":"printed_buildings","name":"Printed Buildings","era":4,"area":"industry","cost":9000,"requires":["autonomous_enterprise","low_carbon_cement"],"effects":[{"kind":"output","target":"prefab_yard","value":0.1},{"kind":"output","target":"cement_works","value":0.05}],"text":"Walls printed in place by gantry robots.","icon":"tech_printed_buildings"},{"id":"personal_medicine","name":"Personal Medicine","era":4,"area":"industry","cost":14000,"requires":["molecular_design"],"effects":[{"kind":"output","target":"pharma_plant","value":0.1}],"text":"Drugs made for one patient's genes.","icon":"tech_personal_medicine"},{"id":"ambient_devices","name":"Ambient Devices","era":4,"area":"industry","cost":10000,"requires":["autonomous_enterprise","wearable_computing"],"effects":[{"kind":"output","target":"device_plant","value":0.1},{"kind":"output","target":"consumer_goods_plant","value":0.05}],"text":"Computing built into rooms and things.","icon":"tech_ambient_devices"},{"id":"autonomous_refining","name":"Autonomous Refining","era":4,"area":"materials","cost":11000,"requires":["autonomous_enterprise","bio_based_chemicals"],"effects":[{"kind":"output","target":"refinery","value":0.08},{"kind":"output","target":"food_plant","value":0.05},{"kind":"output","target":"silicon_plant","value":0.05}],"text":"Process plants tuned by machines every minute.","icon":"tech_autonomous_refining"}]`),founders:[{id:`engineer`,name:`Ana Lindqvist`,title:`The Engineer`,ability:{name:`First Principles`,text:`Research costs 15% less.`,effects:[{kind:`research`,value:.176}]},unique:{building:`battery_plant`,name:`Lindqvist Cell Works`,text:`Battery plants make 30% more.`,effects:[{kind:`output`,target:`battery_plant`,value:.3}]},agenda:{growth:1,green:.6,people:.4,profit:.5,hype:.3},icon:`founder_engineer`},{id:`organizer`,name:`Rosa Duarte`,title:`The Organizer`,ability:{name:`Shared Abundance`,text:`Your crews are 6 points calmer, and half as quick to anger.`,effects:[{kind:`mood`,value:6},{kind:`calm`,value:.5}]},unique:{building:`humanoid_works`,name:`Cooperative Works`,text:`Humanoid works make 15% more.`,effects:[{kind:`output`,target:`humanoid_works`,value:.15}]},agenda:{growth:.4,green:.6,people:1.2,profit:.3,hype:.2},icon:`founder_organizer`},{id:`financier`,name:`Marcus Haddad`,title:`The Financier`,ability:{name:`Cheap Money`,text:`Interest 1 point lower. The bank lends up to 75% of assets, not 60%. Hype 0.5 higher.`,effects:[{kind:`rate`,value:-.01},{kind:`lend`,value:.15},{kind:`hype`,value:.5}]},unique:{building:`vehicle_works`,name:`Haddad Fleet`,text:`Vehicle works make 25% more.`,effects:[{kind:`output`,target:`vehicle_works`,value:.25}]},agenda:{growth:.6,green:.2,people:.2,profit:1.1,hype:.8},icon:`founder_financier`},{id:`gridmaster`,name:`Imani Osei`,title:`The Gridmaster`,ability:{name:`Base Load`,text:`Solar fields and wind farms make 15% more.`,effects:[{kind:`output`,target:`solar_field`,value:.15},{kind:`output`,target:`wind_farm`,value:.15}]},unique:{building:`solar_field`,name:`Osei Sunfield`,text:`Solar fields make 35% more on top.`,effects:[{kind:`output`,target:`solar_field`,value:.35}]},agenda:{growth:.6,green:1.2,people:.6,profit:.4,hype:.2},icon:`founder_gridmaster`},{id:`tycoon`,name:`Walt Pryce`,title:`The Tycoon`,ability:{name:`Move Fast`,text:`Building costs 10% less. Your crews are 4 points angrier.`,effects:[{kind:`capital`,value:.1},{kind:`mood`,value:-4}]},unique:{building:`iron_mine`,name:`Pryce Deep Mine`,text:`Iron mines dig 30% more.`,effects:[{kind:`output`,target:`iron_mine`,value:.3}]},agenda:{growth:1,green:0,people:-.2,profit:1.2,hype:.5},icon:`founder_tycoon`},{id:`futurist`,name:`Priya Nakamura`,title:`The Futurist`,ability:{name:`Scaling Laws`,text:`Datacenters and model labs need 10% less of every input.`,effects:[{kind:`input`,target:`datacenter`,value:.1},{kind:`input`,target:`model_lab`,value:.1}]},unique:{building:`datacenter`,name:`Nakamura Neural Cloud`,text:`Datacenters make 30% more compute.`,effects:[{kind:`output`,target:`datacenter`,value:.3}]},agenda:{growth:1,green:.3,people:.4,profit:.6,hype:.9},icon:`founder_futurist`}],traits:[{id:`labor`,name:`Friend of Labor`,text:`Your crews are 4 points calmer and 40% slower to anger. Building pay 2% more.`,deed:`met`,times:2,excludes:[`iron`],effects:[{kind:`mood`,value:4},{kind:`calm`,value:.4},{kind:`pay`,value:.02}]},{id:`iron`,name:`Iron Fist`,text:`Building pay 4% less. Your crews are 6 points angrier.`,deed:`broke`,times:2,excludes:[`labor`],effects:[{kind:`pay`,value:-.04},{kind:`mood`,value:-6}]},{id:`giver`,name:`Philanthropist`,text:`Your crews are 4 points calmer. Hype 0.3 higher.`,deed:`gave`,times:2,excludes:[],effects:[{kind:`mood`,value:4},{kind:`hype`,value:.3}]},{id:`green`,name:`Green Builder`,text:`Solar fields and wind farms make 10% more. Your crews are 2 points calmer.`,deed:`clean`,times:2,excludes:[],effects:[{kind:`output`,target:`solar_field`,value:.1},{kind:`output`,target:`wind_farm`,value:.1},{kind:`mood`,value:2}]},{id:`cloud`,name:`Cloud Baron`,text:`Research costs 10% less. Datacenters and model labs make 10% more.`,deed:`dc`,times:3,excludes:[],effects:[{kind:`research`,value:.111},{kind:`output`,target:`datacenter`,value:.1},{kind:`output`,target:`model_lab`,value:.1}]},{id:`steward`,name:`Market Steward`,text:`Hype 0.3 higher. Interest 0.3 points lower. Your crews are 1 point calmer.`,deed:`stewarded`,times:1,excludes:[`breaker`],effects:[{kind:`rate`,value:-.003},{kind:`mood`,value:1},{kind:`hype`,value:.3}]},{id:`breaker`,name:`Market Breaker`,text:`Building costs 6% less. Hype 0.5 higher. Interest 0.4 points higher. Your crews are 3 points angrier.`,deed:`cornered`,times:1,excludes:[`steward`],effects:[{kind:`capital`,value:.06},{kind:`rate`,value:.004},{kind:`mood`,value:-3},{kind:`hype`,value:.5}]},{id:`candid`,name:`Straight Talker`,text:`Hype 0.4 higher. Interest 0.4 points lower.`,deed:`truth`,times:2,excludes:[`showman`],effects:[{kind:`rate`,value:-.004},{kind:`hype`,value:.4}]},{id:`showman`,name:`Showman`,text:`Hype 0.8 higher. Interest 0.3 points higher.`,deed:`spun`,times:2,excludes:[`candid`],effects:[{kind:`rate`,value:.003},{kind:`hype`,value:.8}]},{id:`visionary`,name:`Visionary`,text:`Hype 1 higher. Research costs 5% less.`,deed:`delivered`,times:1,excludes:[],effects:[{kind:`research`,value:.053},{kind:`hype`,value:1}]},{id:`automator`,name:`Automator`,text:`Your crews are 4 points angrier.`,deed:`automated`,times:2,excludes:[],effects:[{kind:`mood`,value:-4}]},{id:`political`,name:`Political Operator`,text:`Interest 0.4 points lower. Your crews are 2 points angrier.`,deed:`lobbied`,times:1,excludes:[],effects:[{kind:`rate`,value:-.004},{kind:`mood`,value:-2}]}]},c7=e=>Math.round(e).toLocaleString(`en-US`);function X(e){let t=Math.abs(e),n=e<0?`-`:``;return t>=1e12?`${n}$${(t/1e12).toFixed(2)} trillion`:t>=1e9?`${n}$${(t/1e9).toFixed(1)} billion`:t>=1e6?`${n}$${(t/1e6).toFixed(1)} million`:`${n}$${c7(t)}`}var l7=[`manual`,`automated`,`robotic`],u7=[`Cash`,`Building`,`Depot`,`Housing`,`Stock`,`Load`,`Goodwill`,`Bank loan`,`Bond`,`Account`];_o.KINDS.map(e=>e.keep);var d7={open:ml.OPEN,charge:ml.CHARGE,prove:wn.PROVE,ban:wn.BAN,jail:wn.JAIL},f7=[`time`,`use`];function p7(e,t=3){return e.causes.filter(e=>!f7.includes(e.id)&&e.share>=.001).slice(0,t)}var Z=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},m7=e=>`${Math.round(100*e)}%`,h7=e=>e===0?`0`:Math.abs(e)>=1e6?`${(e/1e6).toFixed(2)} million`:Math.abs(e)>=100?Math.round(e).toLocaleString(`en-US`):Math.abs(e)>=1?e.toFixed(1):e.toPrecision(2),g7=[`Buildings`,`Goods`,`Ledger`,`Build`,`Case file`,`Damage`];function _7(e,t,n=``){let r=Z(`table`,n),i=Z(`tr`);e.forEach((e,n)=>i.append(Z(`th`,t.length&&typeof t[0][n]==`number`?`n`:``,e))),r.append(i);for(let e of t){let t=Z(`tr`);for(let n of e)t.append(Z(`td`,typeof n==`number`?`n`:``,typeof n==`number`?h7(n):n));r.append(t)}return r}function v7(e,t,n){let r=Z(`li`,e.why?`no`:`yes`);r.dataset.type=String(e.type);let i=Z(`div`,`row`);if(i.append(Z(`b`,``,e.name),Z(`span`,`dim`,e.tier)),r.append(i),e.why)r.append(Z(`p`,`why`,e.why),Z(`p`,`fix`,`Fix: ${function(e,t){return e.map(e=>{switch(e.kind){case`research`:return`Research ${e.techs.map(e=>s7.techs[e]?.name??`technology ${e}`).join(`, then `)}.`;case`licence`:return`Buy a licence for ${s7.techs[e.tech]?.name??`it`} from the patent holder, for ${X(e.price)}.`;case`wait`:return`Wait for the patent to end in ${e.until}, or buy the company that holds it.`;case`method`:return`Build it ${l7[e.method]} here: its jobs win the town over.`;case`tile`:return`Build it on ${e.tiles.map(t).join(`, or `)}.`;case`cash`:return e.borrow>=e.amount?`Raise ${X(e.amount)}: the bank would lend it, up to ${X(e.borrow)} now.`:`Raise ${X(e.amount)}: the bank lends ${e.borrow>0?`only ${X(e.borrow)}`:`nothing more`} now, so issue bonds or shares, or sell goods.`}return``}).join(` `)||`Nothing the company can do today lets it.`}(e.fix,t.tile)}`));else{let t=Z(`button`,`go`,`Build`);t.addEventListener(`click`,n),i.append(Z(`span`,`n`,`${X(e.cost)}, ${e.days} days`),t)}return r}var y7=[{key:`kind`,name:`Kind`,num:!1},{key:`name`,name:`Name`,num:!1},{key:`region`,name:`Region`,num:!1},{key:`value`,name:`Value`,num:!0},{key:`income`,name:`This month`,num:!0},{key:`detail`,name:`Detail`,num:!1}],b7=class{root=Z(`div`,`ledger`);rows=[];shown=[];sortBy=`value`;down=!0;kind=Z(`select`,`kind`);words=Z(`input`,`words`);head=Z(`div`,`thead`);scroller=Z(`div`,`tbody`);spacer=Z(`div`,`spacer`);view=Z(`div`,`rows`);foot=Z(`p`,`foot`);regionText=[];names;constructor(e){this.names=e,this.kind.setAttribute(`aria-label`,`Kind`);for(let e of[`All`,...u7]){let t=Z(`option`,``,e===`All`?`All kinds`:e);t.value=e,this.kind.append(t)}this.words.type=`search`,this.words.placeholder=`Filter`,this.words.setAttribute(`aria-label`,`Filter`),this.kind.addEventListener(`change`,()=>this.apply()),this.words.addEventListener(`input`,()=>this.apply());for(let e of y7){let t=Z(`button`,`col ${e.key}${e.num?` n`:``}`,e.name);t.dataset.col=e.key,t.addEventListener(`click`,()=>this.sort(e.key)),this.head.append(t)}this.head.setAttribute(`role`,`row`),this.scroller.append(this.spacer,this.view),this.scroller.addEventListener(`scroll`,()=>this.draw());let t=Z(`div`,`row`);t.append(this.kind,this.words),this.root.append(t,this.head,this.scroller,this.foot),this.mark()}setRows(e){this.rows=e,this.regionText=[],this.apply()}sort(e){e===this.sortBy?this.down=!this.down:(this.sortBy=e,this.down=y7.find(t=>t.key===e).num),this.mark(),this.order(),this.draw()}get count(){return this.shown.length}get first(){return this.shown[0]}get visible(){return this.shown}region(e){return e<0?``:this.regionText[e]??=this.names.region(e)}mark(){for(let e of this.head.querySelectorAll(`button`))e.setAttribute(`aria-sort`,e.dataset.col===this.sortBy?this.down?`descending`:`ascending`:`none`)}apply(){let e=this.kind.value,t=this.words.value.trim().toLowerCase();this.shown=this.rows.filter(n=>(e===`All`||n.kind===e)&&(!t||`${n.kind} ${n.name} ${this.region(n.region)} ${n.detail}`.toLowerCase().includes(t))),this.order(),this.draw()}order(){let e=this.sortBy,t=this.down?-1:1;if(e===`value`||e===`income`)this.shown.sort((n,r)=>t*(n[e]-r[e])||n.name.localeCompare(r.name));else if(e===`region`){let e=new Map(this.shown.map(e=>[e,this.region(e.region)]));this.shown.sort((n,r)=>t*e.get(n).localeCompare(e.get(r))||r.value-n.value)}else this.shown.sort((n,r)=>t*n[e].localeCompare(r[e])||r.value-n.value)}draw(){let e=this.shown.length,t=this.scroller.clientHeight||400,n=this.scroller.scrollTop;this.spacer.style.height=`${e*24}px`;let r=Math.max(0,Math.floor(n/24)-5),i=Math.min(e,Math.ceil((n+t)/24)+5);this.view.style.transform=`translateY(${r*24}px)`;let a=[];for(let e=r;e<i;e++){let t=this.shown[e],n=Z(`div`,`tr`);n.setAttribute(`role`,`row`),n.append(Z(`span`,`kind`,t.kind),Z(`span`,`name`,t.name),Z(`span`,`region`,this.region(t.region)),Z(`span`,`value n${t.value<0?` neg`:``}`,t.value?X(t.value):``),Z(`span`,`income n${t.income<0?` neg`:``}`,t.income?X(t.income):``),Z(`span`,`detail`,t.detail)),a.push(n)}this.view.replaceChildren(...a);let o=0,s=0;for(let e of this.shown)e.value>0?o+=e.value:s+=e.value;this.foot.textContent=`${e.toLocaleString(`en-US`)} of ${this.rows.length.toLocaleString(`en-US`)} rows. Assets ${X(o)}, debts ${X(-s)}.`}},x7={bribe:`Pay to an official`,offer:`Money offered to an honest official, reported`,talked:`An official who talked`,extortion:`Collectors taking more than is owed`,seizure:`A facility taken by force`,lobbying:`Lobbying`,campaign:`Money in a vote`,exemption:`Asking for a tax exemption`,hiring:`Hiring public staff away`},S7=[`United States`,`Mexico`],C7=e=>e.toFixed(2),w7=e=>e>=10?e.toFixed(0):e>=1?e.toFixed(1):e.toFixed(2),Q=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},T7=e=>`${Math.round(100*e)}%`,E7=[`United States`,`Mexico`],e9=[`State`,`Tenders`];function t9(e){return e.months===0?`serving less now`:e.months>0?`under its line on ${e.date}`:e.storm?`one storm away`:`not within 5 years`}var n9=e=>{let t=Q(`dl`,`terms`);for(let n of e){let e=Q(`dt`,``,n.label),r=Q(`dd`,``,n.text);e.dataset.term=n.id,r.dataset.term=n.id,t.append(e,r)}return t};function r9(e,t){let n=Q(`section`,`tender`);if(n.dataset.tender=String(e.tender),n.append(Q(`h4`,``,`${e.work}: bids close ${e.closesOn}`),n9(e.terms)),e.mine?n.append(Q(`p`,`yourbid`,`Your bid: ${X(e.mine.price)} a month for ${T7(e.mine.service)} service, ${e.mine.points.toFixed(1)} points. ${e.bids} bid${e.bids===1?``:`s`} in.`)):n.append(Q(`p`,`dim`,`${e.bids} bid${e.bids===1?``:`s`} in, sealed.`)),t.player()<0)return n.append(Q(`p`,`wait`,`Found a company to bid.`)),n;let r=Q(`input`,`price`),i=Q(`input`,`service`),a=Q(`p`,`points`),o=Q(`button`,`bid`);r.type=`number`,r.min=`0`,r.max=String(Math.floor(e.reserve)),r.step=`1`,r.value=String(e.mine?e.mine.price:Math.round(.8*e.reserve)),i.type=`number`,i.min=String(Math.ceil(100*e.floor)),i.max=`100`,i.step=`1`,i.value=String(Math.round(100*(e.mine?e.mine.service:e.floor))),r.setAttribute(`aria-label`,`Price a month in dollars`),i.setAttribute(`aria-label`,`Service promised in percent`);let s=()=>{let t=Number(r.value),n=Number(i.value)/100,s=t>=0&&t<=e.reserve&&n>=e.floor&&n<=1;a.textContent=s?`${function(e,t,n,r){return 100*(t*(1-n/e)+(1-t)*r)}(e.reserve,e.wPrice,t,n).toFixed(1)} points by the published rules. Signing binds you to every term above.`:`A bid must be at most ${X(e.reserve)} a month and promise ${T7(e.floor)} to 100% service.`,o.disabled=!s,o.textContent=s?`Bid ${X(t)} a month for ${T7(n)} service`:`Bid`};r.addEventListener(`input`,s),i.addEventListener(`input`,s),o.addEventListener(`click`,()=>{let n=Number(r.value),a=Number(i.value)/100;t.send({type:`command`,actor:t.player(),name:`tender.bid`,args:{tender:e.tender,price:n,service:a}}),t.note(`Bid sent: ${X(n)} a month for ${T7(a)} service on ${e.work}. It counts from the next day.`)}),s();let c=Q(`div`,`bidrow`),l=Q(`label`,``,`Price a month $`),u=Q(`label`,``,`Service %`);return l.append(r),u.append(i),c.append(l,u,o),n.append(c,a),n}function i9(e,t){let n=Q(`section`,`contract${e.mine?` mine`:``}`);if(n.dataset.contract=String(e.contract),n.append(Q(`h4`,``,`${e.work}: ${e.mine?`yours`:`company ${e.company+1}`}, to ${e.endsOn}`),n9(e.terms)),n.append(Q(`p`,`state`,`Last 1st: service ${T7(e.score)} against ${T7(e.service)} promised, ${e.misses} month${e.misses===1?``:`s`} short in a row, ${X(e.penalty)} withheld, ${X(e.paid)} paid; effort ${e.effort.toFixed(2)}, ${X(e.cost)} spent.`+(e.feeCap>0?` Rate ${e.kind===`grid`?X(e.fee)+` a MWh`:T7(e.fee)} of ${e.kind===`grid`?X(e.feeCap):T7(e.feeCap)} allowed, ${X(e.fees)} taken.`:``)+(e.cut>0?` ${T7(e.cut)} of places closed.`:``)+(e.abuse>0?` Collectors squeeze at ${T7(e.abuse)}.`:``))),!e.mine)return n;let r=(n,r,a,o,s,c,l)=>{let u=Q(`input`,r),d=Q(`button`,`set-${r}`,`Set ${a}`),f=Q(`label`,``,`${a[0].toUpperCase()}${a.slice(1)} ${l}`);u.type=`number`,u.min=`0`,u.max=String(s*c),u.step=c===1&&s<=2?`0.1`:`any`,u.value=String(Math.round(o*c*1e3)/1e3),d.addEventListener(`click`,()=>{let i=Number(u.value)/c;t.send({type:`command`,actor:t.player(),name:n,args:{contract:e.contract,[r===`effort`?`effort`:r===`fee`?`rate`:r]:i}}),t.note(`${a[0].toUpperCase()}${a.slice(1)} set from the next day.`)}),f.append(u),i.append(f,d)},i=Q(`div`,`bidrow`);return r(`contract.run`,`effort`,`effort`,e.effort,2,1,`(0 to 2)`),e.feeCap>0&&r(`contract.fee`,`fee`,`rate`,e.fee,e.feeCap,e.kind===`grid`?1:100,e.kind===`grid`?`$ a MWh`:`%`),(e.line===`schools`||e.line===`hospitals`)&&r(`contract.cut`,`cut`,`places closed`,e.cut,.5,100,`%`),e.line===`tax_office`&&r(`contract.abuse`,`abuse`,`squeeze`,e.abuse,1,100,`%`),n.append(i),n}var a9={FARM_MIN:.25,FOREST_SECOND:.5,RECYCLE_CITY:1e5,RECYCLE_PER:1e6,RECYCLE_LOW:.25,RECYCLE_HIGH:1};function o9(e){let t=e.tiles,n=new ue(e),r=t.region.length,i=e=>s7.buildings.findIndex(t=>t.id===e),a=new Map,o=(e,t,n,i)=>{let o=e*r+t;n>(a.get(o)?.[0]??0)&&a.set(o,[n,i])},s=n=>e.regions[t.region[n]].country;for(let a of s7.deposits){let c=i(a.building),[l,u]=fe(e.projection,a.lon,a.lat),d=n.tileAt(l,u);if(d<0||s(d)!==a.country){let e=1/0;for(let n=0;n<r;n++){if(s(n)!==a.country)continue;let r=Math.hypot(t.x[n]-l,t.y[n]-u);r<e&&(e=r,d=n)}}o(c,d,a.grade,a.name);for(let e=0;e<r;e++)s(e)===a.country&&Math.hypot(t.x[e]-l,t.y[e]-u)<=a.radiusKm&&o(c,e,a.grade,a.name)}let c=n=>e.terrainNames[t.terrain[n]],l=i(`farm`),u=i(`forestry`),d=i(`recycler`);for(let n=0;n<r;n++){let r=(t.arid[n]+t.steppe[n]/2)/100;(c(n)===`plain`||c(n)===`hill`)&&e.regions[t.region[n]].state!==`US-AK`&&1-r>=a9.FARM_MIN&&o(l,n,s9(1-r),`Farmland: plain or hill, less where dry`),c(n)===`forest`?o(u,n,1,`Forest`):t.terrain2[n]>=0&&e.terrainNames[t.terrain2[n]]===`forest`&&t.share2[n]>=25&&o(u,n,a9.FOREST_SECOND,`Partly forest`)}let f=new Float64Array(r);for(let t of e.cities)t.pop>=a9.RECYCLE_CITY&&t.tile>=0&&(f[t.tile]+=t.pop);for(let e=0;e<r;e++)f[e]>0&&o(d,e,s9(Math.min(a9.RECYCLE_HIGH,Math.max(a9.RECYCLE_LOW,f[e]/a9.RECYCLE_PER))),`Scrap from its cities`);return[...a].map(([e,[t,n]])=>({type:Math.floor(e/r),tile:e%r,grade:t,from:n})).sort((e,t)=>e.type-t.type||e.tile-t.tile)}var s9=e=>Math.round(e*1e3)/1e3,c9={raw:.5,refined:.6,component:.3,finished:.3,arms:.6,power_compute:.3},l9={farm:.1,forestry:.2,recycler:.4,coal_mine:.7,uranium_mine:.7,oil_and_gas_field:.6,refinery:.7,chemical_plant:.7,nuclear_fuel_plant:.8,munitions_plant:.8,missile_plant:.7,solar_field:.1,wind_farm:.3,gas_plant:.4,coal_plant:.7,reactor:.9,grid_battery_site:.2,model_lab:.1,research_campus:.05},u9={solar_field:2,wind_farm:3,grid_battery_site:4},d9={building_modules:.25,machinery:.25};function f9(e,t){let n=e.tiles,r=e.regions[t],i=r.cityTile;if(!e.roads.hub[i]){let a=1/0;for(let o=0;o<n.region.length;o++){if(n.region[o]!==t||!e.roads.hub[o])continue;let s=Math.hypot(n.x[o]-n.x[r.cityTile],n.y[o]-n.y[r.cityTile]);s<a&&(a=s,i=o)}}return i}function p9(e){let t=e.tiles,n=e.regions.length,r=new Set,i=[];for(let[a,o]of e.roads.cross){let s=t.region[a],c=t.region[o];s!==c&&e.regions[s].country===e.regions[c].country&&(s>c&&([s,c]=[c,s]),r.has(s*n+c)||(r.add(s*n+c),i.push([s,c])))}i.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let a=new Map,o=[];for(let[t,n]of i){a.has(t)||a.set(t,pe(e,`roads`,f9(e,t)));let r=a.get(t)[f9(e,n)];Number.isFinite(r)&&r>0&&o.push([t,n,Math.round(r*10)/10])}return o}function m9(e,t,n){let r=Array(t).fill(-1),i=Array(t).fill(0),a=Array(t).fill(0);for(let t of e)t.kind===n&&(a[t.region]+=t.weight,t.weight>i[t.region]&&(i[t.region]=t.weight,r[t.region]=t.tile));return{tile:r,top:i,sum:a}}function h9(e,t){let n=e.tiles,r=e.regions[t];if(e.rail.hub[r.cityTile])return r.cityTile;let i=r.cityTile,a=1/0;for(let o=0;o<n.region.length;o++){if(n.region[o]!==t||!e.rail.hub[o])continue;let s=Math.hypot(n.x[o]-n.x[r.cityTile],n.y[o]-n.y[r.cityTile]);s<a&&(a=s,i=o)}return i}var g9=[`eastern`,`western`,`ercot`,`alaska`,`hawaii`,`mexico`,`baja_sur`],_9=[`US-AZ`,`US-CA`,`US-CO`,`US-ID`,`US-NV`,`US-NM`,`US-OR`,`US-UT`,`US-WA`,`US-WY`,`MX-BCN`];function v9(e){return _9.includes(e.state)||e.name===`Western Montana`?g9.indexOf(`western`):e.state===`US-TX`?g9.indexOf(e.name===`Texas Panhandle`?`eastern`:`ercot`):e.state===`US-AK`?g9.indexOf(`alaska`):e.state===`US-HI`?g9.indexOf(`hawaii`):e.state===`MX-BCS`?g9.indexOf(`baja_sur`):g9.indexOf(e.country===`MX`?`mexico`:`eastern`)}var $=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},y9=e=>e.toLocaleString(`en-US`);(async function(){let e=document.querySelector(`#app`),t=$(`p`,`loading`,`Loading the map`);e.append(t);let[n,r]=await Promise.all([fetch(he),fetch(ge)]);if(!n.ok&&n.status!==0)throw Error(`the map file did not load (${n.status})`);if(!r.ok&&r.status!==0)throw Error(`the people file did not load (${r.status})`);let i=new ue(await n.json()),a=new d5(e,i,{parties:lc.flat(),lines:at.map(e=>e.text),evidence:{open:ml.OPEN,charge:ml.CHARGE}}),o=i.file,s=o.tiles,c=function(e,t){if(t.regions.length!==e.regions.length||t.regions.some((t,n)=>t.region!==e.regions[n].name))throw Error(`the people file does not match the map`);let n=function(e){let t=e.tiles,n=new Map,r=[],i=(e,i,a)=>{let o=`${e}:${i}`,s=n.get(o);if(s){s.weight+=a;return}let c={region:t.region[e],tile:e,kind:i,weight:a};n.set(o,c),r.push(c)};for(let t of e.ports)i(t.tile,0,t.rank);for(let t of e.airports)t.military||i(t.tile,1,t.major?4:1);let a=n=>e.regions[t.region[n]].country;for(let[t,n,r]of e.roads.cross)a(t)!==a(n)&&(i(t,2,r===2?2:1),i(n,2,r===2?2:1));for(let[t,n]of e.rail.cross)a(t)!==a(n)&&(i(t,2,1),i(n,2,1));for(let n=0;n<t.region.length;n++)t.foreign[n]>0&&e.roads.hub[n]&&i(n,2,e.roads.km[n][1]>0?2:1);return r}(e),r=function(e,t){let n=e.tiles;return e.regions.map((r,i)=>{let a=pe(e,`roads`,f9(e,i)),o=e=>Math.hypot(n.x[e]-n.x[r.cityTile],n.y[e]-n.y[r.cityTile]),s=[];return t.forEach((t,n)=>{if(e.regions[t.region].country!==r.country)return;let c=Number.isFinite(a[t.tile])?a[t.tile]:t.region===i?o(t.tile):1/0;Number.isFinite(c)&&s.push([n,Math.round(c*10)/10])}),s.length||t.forEach((t,n)=>{e.regions[t.region].country===r.country&&s.push([n,Math.round(o(t.tile)*10)/10])}),s.sort((e,t)=>e[1]-t[1]||e[0]-t[0]).slice(0,8)})}(e,n),i=function(e){let t=e.tiles,n=Array(e.regions.length).fill(0),r=Array(e.regions.length).fill(0);for(let e=0;e<t.region.length;e++)n[t.region[e]]+=t.area[e],r[t.region[e]]+=t.area[e]*(t.arid[e]+t.steppe[e]/2)/100;return r.map((e,t)=>n[t]>0?Math.round(1e3*e/n[t])/1e3:0)}(e);return{regions:e.regions.map((n,a)=>({country:n.country===`US`?0:1,people:t.regions[a].people,ages:t.regions[a].ages,vital:t.regions[a].vital,short:t.regions[a].short,seeking:t.regions[a].seeking,qualified:t.regions[a].qualified,wages:t.regions[a].wages,x:e.tiles.x[n.cityTile],y:e.tiles.y[n.cityTile],state:n.state,reach:r[a],grid:v9(n),dryness:i[a]})),gateways:n,links:function(e){let t=e.tiles,n=new Set,r=[],i=e.regions.length,a=(a,o)=>{let s=t.region[a],c=t.region[o];s!==c&&v9(e.regions[s])===v9(e.regions[c])&&(s>c&&([s,c]=[c,s]),n.has(s*i+c)||(n.add(s*i+c),r.push([s,c])))};for(let[t,n]of e.edges)a(t,n);for(let[t,n]of e.crossings)a(t,n);return r.sort((e,t)=>e[0]-t[0]||e[1]-t[1])}(e),lanes:p9(e),freight:function(e,t){let n=e.tiles,r=e.regions.length,i=[],a=new ue(e),o=p9(e),s=new Map,c=new Map,l=(t,i)=>{let a=n.region[t],o=n.region[i];return a===o||e.regions[a].country!==e.regions[o].country?-1:a<o?a*r+o:o*r+a};for(let[t,n,r]of e.roads.cross){let e=l(t,n);e>=0&&s.set(e,(s.get(e)??0)+(r===2?1:.25))}for(let[t,n]of e.rail.cross){let e=l(t,n);e>=0&&c.set(e,(c.get(e)??0)+1)}for(let[e,t,n]of o)i.push([e,t,0,n,s.get(e*r+t)]);let u=new Map;for(let t of[...c.keys()].sort((e,t)=>e-t)){let n=Math.floor(t/r),a=t%r;u.has(n)||u.set(n,pe(e,`rail`,h9(e,n)));let o=u.get(n)[h9(e,a)];Number.isFinite(o)&&o>0&&i.push([n,a,1,Math.round(o*10)/10,c.get(t)])}let d=e=>m9(t,r,e),f=(e,t)=>Math.hypot(n.x[e]-n.x[t],n.y[e]-n.y[t]),p=(e,t)=>{let r=0,i=0;for(let o=5;o<=35;o++,i++)a.onLand(n.x[e]+(n.x[t]-n.x[e])*o/40,n.y[e]+(n.y[t]-n.y[e])*o/40)&&r++;return r/i},m=new Set,h=(e,t,n,a,o)=>{let s=e<t?e:t,c=e<t?t:e,l=(s*r+c)*4+n;m.has(l)||(m.add(l),i.push([s,c,n,Math.round(a*10)/10,o]))},g=d(0),_=[...Array(r).keys()].filter(e=>g.tile[e]>=0);for(let t of _){let n=_.filter(n=>n!==t&&e.regions[n].country===e.regions[t].country&&p(g.tile[t],g.tile[n])<=.3).sort((e,n)=>f(g.tile[t],g.tile[e])-f(g.tile[t],g.tile[n])||e-n).slice(0,3);for(let e of n)h(t,e,2,Math.max(1,1.2*f(g.tile[t],g.tile[e])),Math.min(g.sum[t],g.sum[e]))}let v=d(1),y=[...Array(r).keys()].filter(e=>v.tile[e]>=0),b=y.filter(e=>v.top[e]>=4);for(let t of b)for(let n of b)t<n&&e.regions[t].country===e.regions[n].country&&h(t,n,3,Math.max(1,1.05*f(v.tile[t],v.tile[n])),Math.min(v.sum[t],v.sum[n]));for(let t of y){if(v.top[t]>=4)continue;let n=b.filter(n=>e.regions[n].country===e.regions[t].country).sort((e,n)=>f(v.tile[t],v.tile[e])-f(v.tile[t],v.tile[n])||e-n)[0];n!==void 0&&h(t,n,3,Math.max(1,1.05*f(v.tile[t],v.tile[n])),Math.min(v.sum[t],v.sum[n]))}return i.sort((e,t)=>e[2]-t[2]||e[0]-t[0]||e[1]-t[1])}(e,n),tiles:e.tiles.region.map((t,n)=>({region:t,terrain:e.tiles.terrain[n]})),laws:s7.laws.map(e=>({id:e.id,area:e.area,effects:e.effects,start:e.start.map(e=>e===`US`?0:1)})),bases:function(e){let t=new ue(e),n=e.tiles;return s7.bases.map(r=>{let[i,a]=fe(e.projection,r.lon,r.lat),o=t.tileAt(i,a);if(o<0||e.regions[n.region[o]].country!==r.country){let t=1/0;for(let s=0;s<n.x.length;s++){if(e.regions[n.region[s]].country!==r.country)continue;let c=Math.hypot(n.x[s]-i,n.y[s]-a);c<t&&(t=c,o=s)}}return{region:n.region[o],brigades:r.brigades}})}(e),goods:s7.goods.map(e=>({basePrice:e.basePrice,spoil:e.spoil??0,need:function(e){if(s7.demand.households.includes(e)&&e!==`water`&&e!==`power`)return B.indexOf(e===`food`?`food`:e===`medicine`?`health`:`goods`)}(e.id),build:d9[e.id]??0,lab:e.id===`research`})),buildings:function(){let e=new Map(s7.goods.map((e,t)=>[e.id,t])),t=t=>t.filter(e=>e.good!==`water`).map(t=>{let n=e.get(t.good);if(n===void 0)throw Error(`a recipe names ${t.good}, which is not a good`);return[n,t.qty]}),n=[...s7.methods].sort((e,t)=>e.step-t.step);return s7.buildings.map(e=>({jobs:e.jobs,capital:e.capital,site:e.tier===`raw`,inputs:t(e.inputs),outputs:t(e.outputs),...function(e){let t=(e,t)=>e.filter(e=>e.good===t).reduce((e,t)=>e+t.qty,0),n=t(e.outputs,`power`),r=t(e.outputs,`stored_power`),i=u9[e.id]??+(n>0);return{profile:i,gen:i===4?0:n/24,draw:t(e.inputs,`power`)/24,store:i===4?r:0}}(e),methods:n.map(t=>function(e,t){return t?{jobs:e.jobs*t.jobs,capital:e.capital+e.jobs*(1-t.jobs)*t.capitalPerJob}:{jobs:e.jobs,capital:e.capital}}(e,t)),nuisance:l9[e.id]??c9[e.tier]??0,compute:e.id===`datacenter`}))}(),deposits:o9(e).map(e=>({tile:e.tile,type:e.type,grade:e.grade})),hourlyLoad:or.LOAD,techs:function(){let e=(e,t,n)=>{let r=e.findIndex(e=>e.id===t);if(r<0)throw Error(`no ${n} ${t}`);return r},t={unlock_building:To.BUILDING,unlock_unit:To.UNIT,output:To.OUTPUT,capital:To.CAPITAL,research:To.RESEARCH};return s7.techs.map(n=>({era:n.era,cost:n.cost,requires:n.requires.map(t=>e(s7.techs,t,`technology`)),effects:n.effects.map(n=>({kind:t[n.kind],...`target`in n?{target:n.kind===`unlock_unit`?e(s7.units,n.target,`unit`):e(s7.buildings,n.target,`building`)}:{},...`value`in n?{value:n.value}:{}}))}))}(),...function(){let e=(e,t,n)=>{let r=e.findIndex(e=>e.id===t);if(r<0)throw Error(`no ${n} ${t}`);return r},t=t=>t.map(t=>({kind:ii.indexOf(t.kind),value:t.value,...t.target===void 0?{}:{target:e(s7.buildings,t.target,`building`)}}));return{founders:s7.founders.map(e=>({agenda:si.map(t=>e.agenda[t]),effects:[...t(e.ability.effects),...t(e.unique.effects)]})),traits:s7.traits.map(n=>({deed:oi.indexOf(n.deed),times:n.times,excludes:n.excludes.map(t=>e(s7.traits,t,`trait`)),effects:t(n.effects)}))}}()}}(o,await r.json()),l=o9(o);t.remove();let u=$(`nav`,`modes`),d=$(`div`,`legend`),f=$(`ul`),p=$(`select`,`pick`);p.setAttribute(`aria-label`,`Good shown`),s7.goods.forEach((e,t)=>{let n=$(`option`,``,e.name);n.value=String(t),p.append(n)}),p.addEventListener(`change`,()=>I({type:`mapGood`,good:Number(p.value)})),u.setAttribute(`aria-label`,`Map modes`);let m=e=>{a.setMode(e);for(let t of u.querySelectorAll(`button`))t.setAttribute(`aria-pressed`,String(t.dataset.mode===e));f.replaceChildren(...a.mode.legend.map(e=>{let t=$(`li`,``,e.text),n=$(`i`);return n.style.background=(e=>`rgb(${e.map(Math.round).join()})`)(e.color),t.prepend(n),t})),d.replaceChildren(...a.mode.good?[p]:[],f)};for(let e of a.modes){let t=$(`button`,``,e.name);t.dataset.mode=e.id,t.title=`Key ${e.key.toUpperCase()}`,t.append($(`kbd`,``,e.key.toUpperCase())),t.addEventListener(`click`,()=>m(e.id)),u.append(t)}addEventListener(`keydown`,e=>{let t=a.modes.find(t=>t.key===e.key);!t||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.ctrlKey||e.metaKey||m(t.id)});let h=$(`div`,`tip`),g=$(`aside`,`card`);h.hidden=g.hidden=!0,a.onHover=(e,t,n)=>{if(h.hidden=e<0,e<0)return;let r=a.valueAt(e);h.replaceChildren($(`b`,``,s.name[e]),$(`span`,``,`${o.regions[s.region[e]].name}, ${o.terrainNames[s.terrain[e]]+(s.terrain2[e]>=0?`, ${s.share2[e]}% ${o.terrainNames[s.terrain2[e]]}`:``)}`),...r?[$(`span`,`value`,r)]:[]),h.style.transform=`translate(${Math.min(t+16,innerWidth-240)}px, ${Math.min(n+18,innerHeight-60)}px)`};let _={region:-1,month:``},v=e=>{let t=$(`span`,`traced`,e.text);t.tabIndex=0,t.dataset.key=e.key,e.layer&&(t.dataset.layer=e.layer);let n=()=>{M=e.key,P(t,[e.head,e.lines])},r=()=>{M===e.key&&(M=null,N.hidden=!0)};return t.addEventListener(`mouseenter`,n),t.addEventListener(`focus`,n),t.addEventListener(`mouseleave`,r),t.addEventListener(`blur`,r),t},y=(e,t,n,...r)=>({key:e,text:t,head:n,lines:r}),b=e=>{let t=$(`dl`);for(let n of e){let e=$(`dd`);e.append(...n.parts.map(e=>typeof e==`string`?e:v(e))),t.append($(`dt`,``,n.label),e)}return t},x=(e,t)=>{let n=$(`div`,`choices`),r=$(`p`,`note`,``);for(let i of e){if(n.append(b([i])),i.contract)continue;let e=$(`button`,`fund`,`Fund it`),a=$(`button`,`fund strings`,`Fund with strings`),o=$(`button`,`fail`,`Let it fail`),s=(e,n,a)=>{I({type:`command`,actor:t,name:`works.fund`,args:{gov:i.gov,line:i.line,amount:e,months:24,strings:n}}),r.textContent=a};e.addEventListener(`click`,()=>s(i.amount,0,`${i.label}: paid from the first of next month for two years, no strings.`)),a.addEventListener(`click`,()=>s(i.amount,1,`${i.label}: paid from the first of next month for two years, with strings.`)),o.addEventListener(`click`,()=>{i.yours>0?s(0,0,`${i.label}: your money stops.`):r.textContent=`${i.label}: left to its government.`});let c=$(`div`,`buttons`);c.append(e,a,o),n.append(c)}return n.append(r),n},S=!1,C=e=>s7.laws.find(t=>t.id===e)?.name??e,w=(e,t)=>{let n=$(`details`,`lobby`),r=$(`p`,`note`,``);n.open=S,n.addEventListener(`toggle`,()=>{S=n.open}),n.append($(`summary`,``,`Lobby`),$(`p`,`note`,`Money buys odds, never certainty. Each sum is decided ${Tl.DAYS} days after its first dollar. An official on your payroll carries a share of the decision until someone talks.`));for(let i of e){let e=$(`div`,`area`),a=$(`p`);a.append($(`strong`,``,`${i.area} (${i.layer}). `),i.inForce?`${C(i.inForce)} in force.`:`No law.`),e.append(a),i.last&&e.append($(`p`,`dim`,`Your last campaign: ${C(i.last.law)} ${i.last.passed?`passed`:`failed`} at ${Math.round(100*i.last.chance)}%.`));for(let t of i.options)t.spent>0&&e.append($(`p`,`dim campaign`,`Your campaign for ${C(t.law)}: ${X(t.spent)} in, ${Math.round(100*t.now)}% now, decided ${t.due}.`));let o=$(`div`,`buttons`),s=i.official;if(s){let n=`carries ${Math.round(100*s.pull)}% of a decision`;if(e.append($(`p`,`dim official`,s.interest===`honest`?`The official ${n}, is honest and reports any offer.`:s.wage>0?`Your official ${n}, paid ${X(s.wage)} a month, with a ${(100*s.risk).toFixed(1)}% chance a month of talking.`:s.wage<0?`The official ${n} and works for another company.`:`The official ${n}, wants ${s.interest===`money`?`money`:`a career`}: ${X(s.price)} a month, with a ${(100*s.risk).toFixed(1)}% chance a month of talking.`)),s.interest!==`honest`&&s.wage>=0){let e=$(`button`,s.wage>0?`fail`:`bribe`,s.wage>0?`Stop paying`:`Bribe for ${X(Math.ceil(s.price))} a month`);e.addEventListener(`click`,()=>{I({type:`command`,actor:t,name:s.wage>0?`official.drop`:`official.bribe`,args:{official:s.row,amount:Math.ceil(s.price)}}),r.textContent=s.wage>0?`The official is let go, quietly.`:`The ${i.layer} official over ${i.area.toLowerCase()} is on your payroll.`}),o.append(e)}}for(let e of i.options){let n=$(`button`,`lobby-for`,`${C(e.law)}: ${X(e.amount)} for ${Math.round(100*e.odds)}%`);n.dataset.law=e.law,n.addEventListener(`click`,()=>{I({type:`command`,actor:t,name:`law.lobby`,args:{gov:i.gov,law:e.law,amount:e.amount}}),r.textContent=`${X(e.amount)} paid to lobby the ${i.layer} government for ${C(e.law)}.`}),o.append(n)}e.append(o),n.append(e)}return n.append(r),n},T=!1,E=(e,t,n)=>{let r=$(`details`,`exempt`),i=$(`p`,`note`,``);r.open=T,r.addEventListener(`toggle`,()=>{T=r.open}),r.append($(`summary`,``,`Tax exemption`),$(`p`,`note`,`The ${e.layer} government collects profit tax here. An exemption is lobbied for like a law and decided ${Tl.DAYS} days after its first dollar.`));let a=`${Math.round(100*e.odds)}%`;if(e.status===`open`&&r.append($(`p`,`dim`,`Your request: ${X(e.spent)} in, decided ${e.when}.`)),e.status===`failed`&&r.append($(`p`,`dim`,`Your request was refused on ${e.when}.`)),e.status===`ended`&&r.append($(`p`,`dim`,`Your exemption ran out on ${e.when}.`)),(e.status===`active`||e.status===`ended`)&&(r.append($(`p`,`exempted`,`${e.status===`active`?`Exempt from ${Math.round(100*e.share)}% of profit tax here until ${e.when}.`:``} It cost the ${e.layer} government ${X(e.lost)} last month, ${X(e.total)} in all.`)),e.costs.length)){let t=$(`ul`,`costs`);for(let n of e.costs)t.append($(`li`,``,`${n.line} (${n.layer}): ${X(n.dollars)} less`));r.append($(`p`,`dim`,`Last month that money came out of:`),t)}if(e.status!==`active`){let o=$(`button`,`exempt-ask`,`${e.status===`open`?`Add`:`Ask`} ${X(e.amount)}: full exemption for ${e.years} years at ${a}`);o.addEventListener(`click`,()=>{I({type:`command`,actor:n,name:`tax.exempt`,args:{region:t,share:1,years:e.years,amount:e.amount}}),i.textContent=`${X(e.amount)} paid to ask for an exemption.`});let s=$(`div`,`buttons`);s.append(o),r.append(s)}return r.append(i),r},D=!1,O=(e,t)=>{let n=$(`details`,`votes`),r=$(`p`,`note`,``),i=e=>`${e>=0?`+`:`-`}${Math.abs(100*e).toFixed(1)} points`;n.open=D,n.addEventListener(`toggle`,()=>{D=n.open}),n.append($(`summary`,``,`Campaigns and media`),$(`p`,`note`,`Money for or against the party in office at the next vote. However much is spent, it moves a race by less than 10 points; media reaches every race at half its value.`));for(let a of e){let e=$(`div`,`area`);e.append($(`p`,``,`${a.layer[0].toUpperCase()}${a.layer.slice(1)} vote on ${a.next}: ${a.offices.join(`, `)}.`)),(a.lastExec!==0||a.lastLeg!==0)&&e.append($(`p`,`dim moved`,`Company money moved the last vote: leader ${i(a.lastExec)}, legislature ${i(a.lastLeg)}.`));for(let n of a.races){(n.mineFor>0||n.mineAgainst>0)&&e.append($(`p`,`dim`,`Your ${n.race} money: ${X(n.mineFor)} for, ${X(n.mineAgainst)} against; all money there now ${i(n.now)}.`));let o=$(`div`,`buttons`);for(let e of[`for`,`against`]){let s=$(`button`,`fund-vote`,`${n.race[0].toUpperCase()}${n.race.slice(1)} ${e}: ${X(a.amount)}, ${i(e===`for`?n.more:n.less)}`);s.dataset.race=n.race,s.dataset.side=e,s.addEventListener(`click`,()=>{I({type:`command`,actor:t,name:`vote.fund`,args:{gov:a.gov,race:n.race,side:e,amount:a.amount}}),r.textContent=`${X(a.amount)} given ${e} the ${a.layer} government in ${n.race}.`}),o.append(s)}e.append(o)}n.append(e)}return n.append(r),n},k=(e,t,n)=>{let r=$(`div`,`choices staff`),i=$(`p`,`note`,``);for(let a of e){let e=a.kind===`police`?`officers`:`teachers`,o=Math.round(1.5*a.pay);r.append($(`p`,``,a.wanted>0?`You have ${Math.round(a.hired).toLocaleString(`en-US`)} of ${Math.round(a.wanted).toLocaleString(`en-US`)} ${e} wanted, at ${X(a.wage)} a year.`:`Public ${e} earn ${X(a.pay)} a year here.`));let s=$(`button`,`hire`,`Hire 1,000 ${e} at ${X(o)}`),c=$(`button`,`fail`,`Let your ${e} go`);s.dataset.kind=a.kind,s.addEventListener(`click`,()=>{I({type:`command`,actor:n,name:`staff.hire`,args:{region:t,kind:a.kind,people:Math.round(a.wanted)+1e3,wage:Math.max(o,a.wage)}}),i.textContent=`Hiring ${e} away from the first of next month.`}),c.addEventListener(`click`,()=>{I({type:`command`,actor:n,name:`staff.hire`,args:{region:t,kind:a.kind,people:0,wage:0}}),i.textContent=`Your ${e} go back to their posts.`});let l=$(`div`,`buttons`);l.append(s,...a.wanted>0?[c]:[]),r.append(l)}return r.append(i),r},A=()=>{let e=a.selected;if(e<0)return;let t=s.region[e],n=o.regions[t],r=i.regionTiles[t],c=i.neighbours[e],u=j?.report?.region===t?j.report:null,d=g.scrollTop,f=$(`dl`),p=(e,t)=>{t&&f.append($(`dt`,``,e),$(`dd`,`name`,t))};p(`State`,n.stateName),p(`Main city`,n.city);let m=[f];if(u)for(let e of u.sections){if(m.push($(`h2`,``,e.title),b(e.rows)),e.title===`Money`&&j){let e=$(`div`,`buttons govs-open`);[`Federal`,`State`,`City`].forEach((n,r)=>{let i=j.govs[t*3+r];if(i<0)return;let a=$(`button`,`gov-open`,`${n} government`);a.dataset.gov=String(i),a.dataset.layer=String(r),a.addEventListener(`click`,()=>ne.open(i)),e.append(a)}),m.push(e)}e.title===`Works`&&u.choices.length&&j&&m.push($(`h2`,``,`Fund or let fail`),x(u.choices,j.player)),e.title===`Works`&&u.staff.length&&j&&m.push($(`h2`,``,`Hire away public staff`),k(u.staff,t,j.player))}u?.lobbies.length&&j?m.push(w(u.lobbies,j.player)):m.push($(`p`,`wait`,`Waiting for the sim`)),u?.exempt&&j&&m.push(E(u.exempt,t,j.player)),u?.votes.length&&j&&m.push(O(u.votes,j.player));let h=r.reduce((e,t)=>e+s.area[t],0),v=n.country===`MX`?`Mexican municipality shapes (geoBoundaries)`:`US county shapes (Census Bureau)`,S=[{label:`Region`,parts:[y(`tiles`,y9(r.length),`${y9(r.length)} tiles`,`Tiles are built from ${v}`),` tiles, `,y(`km2`,`${y9(h)} km²`,`${y9(h)} km² of land`,`The sum of its tiles' land`)]},{label:`This tile`,parts:[y(`tilekm2`,`${y9(s.area[e])} km²`,`${y9(s.area[e])} km² of land`,`From ${v}`),`, ${o.terrainNames[s.terrain[e]]}, `,...s.terrain2[e]>=0?[y(`share2`,`${s.share2[e]}% ${o.terrainNames[s.terrain2[e]]}`,`${s.share2[e]}% of the tile is ${o.terrainNames[s.terrain2[e]]}`,`The rest is ${o.terrainNames[s.terrain[e]]}`,`From land cover (CEC 2013), climate zones (Beck et al. 2023), wetlands (GLWD v2) and height, by the rules in DESIGN.md section 5`),`, `]:[],y(`elev`,`${y9(s.elev[e])} m`,`${y9(s.elev[e])} m above the sea`,`The mean height of its land on ETOPO 2022`)]},{label:`Neighbours`,parts:[y(`near`,y9(c.length),`${y9(c.length)} tiles touch this one`,`${c.filter(e=>e.river).length} across a river`,`${c.filter(e=>e.water).length} by water`)]}],C=l.filter(t=>t.tile===e);C.length&&S.push({label:`Deposits`,parts:C.flatMap((e,t)=>{let n=s7.buildings[e.type];return[...t?[`, `]:[],y(`site${e.type}`,`${n.name} ${y9(Math.round(e.grade*100))}%`,`${n.name} built here makes ${y9(Math.round(e.grade*100))}% of its recipe`,`From ${e.from}`,`Raw buildings stand only on a deposit for them`)]})}),s.coast[e]?S.push({label:`Coast`,parts:[y(`coast`,`${y9(s.coast[e])} km`,`${y9(s.coast[e])} km of sea coast`,`Measured along its shape where it meets the sea`)]}):s.shore[e]&&S.push({label:`Coast`,parts:[y(`shore`,`${y9(s.shore[e])} km`,`${y9(s.shore[e])} km of lake shore`,`Measured along its shape`),` of lake shore`]});let T=$(`dl`);for(let[t,n]of[[`Cities`,o.cities.filter(t=>t.tile===e).slice(0,5).map(e=>e.name).join(`, `)],[`Ports`,o.ports.filter(t=>t.tile===e).map(e=>e.name).join(`, `)],[`Airports`,o.airports.filter(t=>t.tile===e).map(e=>e.code||e.name).join(`, `)]])n&&T.append($(`dt`,``,t),$(`dd`,`name`,n));let D=$(`button`,`close`,`Close`),A=$(`button`,``,`Zoom to region`),P=$(`button`,`charts`,`Charts`),F=$(`button`,`build`,`Build here`);P.addEventListener(`click`,()=>re.open(t)),F.addEventListener(`click`,()=>L.openBuild(e)),D.addEventListener(`click`,()=>a.select(-1)),A.addEventListener(`click`,()=>a.focus()),g.replaceChildren($(`h1`,``,n.name),$(`p`,``,s.name[e]),...m,$(`h2`,``,`Map`),b(S),T,A,P,F,D),g.scrollTop=d,_={region:u?t:-1,month:j?.hashDate??``};let I=M?g.querySelector(`.traced[data-key="${M}"]`):null;I?I.dispatchEvent(new Event(`mouseenter`)):(M=null,N.hidden=!0)};a.onSelect=e=>{g.hidden=e<0,I({type:`watch`,region:e<0?-1:s.region[e]}),e<0?(M=null,N.hidden=!0):(re.panel.hidden||re.open(s.region[e]),g.scrollTop=0,A())};let j=null,M=null,N=$(`div`,`tip why`);N.hidden=!0,N.setAttribute(`role`,`tooltip`);let P=(e,[t,n])=>{N.replaceChildren($(`b`,``,t),...n.map(e=>$(`span`,``,e))),N.hidden=!1;let r=e.getBoundingClientRect(),i=g.getBoundingClientRect(),a=N.offsetWidth,o=N.offsetHeight,s=i.left-a-8>=8?i.left-a-8:Math.max(8,Math.min(r.left,innerWidth-a-8)),c=i.left-a-8>=8?Math.max(56,Math.min(r.top-8,innerHeight-o-8)):Math.min(r.bottom+6,innerHeight-o-8);N.style.transform=`translate(${s}px, ${c}px)`};a.setEdges(function(e,t,n){let r=e.tiles,i=e.regions.length,a=new Float32Array(t.length*4),o=m9(n,i,0).tile,s=m9(n,i,1).tile,c=(t,n)=>n===1?h9(e,t):n===2&&o[t]>=0?o[t]:n===3&&s[t]>=0?s[t]:e.regions[t].cityTile;return t.forEach(([e,t,n],i)=>{let o=c(e,n),s=c(t,n);a.set([r.x[o],r.y[o],r.x[s],r.y[s]],i*4)}),a}(o,c.freight??[],c.gateways??[]),Uint8Array.from(c.freight??[],e=>e[2]));let F=new Worker(new URL(new URL(`simWorker-B05JHsZD.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),I=e=>F.postMessage(e),ee=e=>I({type:`start`,seed:e,world:c,names:o.regions.map(e=>e.name)}),te=function(e,t,n){let r=document.createElement(`section`);r.className=`dev`,r.hidden=!0,r.setAttribute(`aria-label`,`Developer panel`),r.innerHTML=`<h2>Developer panel</h2>
    <form data-f="seed"><label>Seed <input name="seed" type="number" min="0" max="4294967295" value="1"></label><button>Restart</button></form>
    <label>Speed <select name="speed"><option value="0">Paused</option><option value="1">1 day a second</option><option value="5">5</option><option value="30">30</option><option value="365">365</option><option value="100000">As fast as it goes</option></select></label>
    <form data-f="jump"><label>Date <input name="date" type="date" min="2036-01-01" max="2100-12-31" value="2040-01-01"></label><button>Jump</button></form>
    <dl><dt>Today</dt><dd data-o="date"></dd><dt>Hash</dt><dd data-o="hash"></dd><dt>Tick</dt><dd data-o="tick"></dd><dt>Frame</dt><dd data-o="frame"></dd><dt>Map mode</dt><dd data-o="mode"></dd><dt>Draws</dt><dd data-o="gpu"></dd></dl>
    <button data-b="bench" type="button">Time 60 full redraws</button><p data-o="error" role="alert"></p>`,document.body.append(r);let i=e=>r.querySelector(e),a=(e,t)=>{i(`[data-o=${e}]`).textContent=t};return i(`[data-f=seed]`).addEventListener(`submit`,e=>{e.preventDefault(),n(Number(i(`[name=seed]`).value)>>>0)}),i(`[data-f=jump]`).addEventListener(`submit`,e=>{e.preventDefault();let[n,r,a]=i(`[name=date]`).value.split(`-`).map(Number);n&&t({type:`jump`,year:n,month:r,day:a})}),i(`[name=speed]`).addEventListener(`change`,e=>t({type:`speed`,daysPerSecond:Number(e.target.value)})),i(`[data-b=bench]`).addEventListener(`click`,()=>{let t=0;for(let n=0;n<60;n++)t+=e.drawNow();a(`error`,`${(t/60).toFixed(1)} ms a redraw, graphics included`)}),addEventListener(`keydown`,e=>{e.code===`Backquote`&&!e.ctrlKey&&!e.metaKey&&(e.preventDefault(),r.hidden=!r.hidden)}),setInterval(()=>{if(r.hidden)return;let t=e.renderer.info.render;a(`frame`,`${e.timing.frame.toFixed(1)} ms work, ${e.timing.gap.toFixed(1)} ms apart`),a(`mode`,`${e.timing.mode.toFixed(2)} ms to switch`),a(`gpu`,`${t.calls} calls, ${t.triangles.toLocaleString(`en-US`)} triangles`)},250),e=>{a(`date`,e.date),a(`hash`,`${e.hash} (${e.hashDate})`),a(`tick`,`${e.tickMs.toFixed(3)} ms a day`),i(`[name=seed]`).value=String(e.seed)}}(a,I,ee),L=function(e,t,n){let r=Z(`aside`,`company`),i=Z(`button`,`company-open`,`Company`),a=Z(`div`,`row`),o=Z(`h1`,``,`Company`),s=Z(`p`,`cash`),c=Z(`nav`,`tabs`),l=Z(`div`,`body`),u=Z(`button`,`close`,`Close`),d=Z(`p`,`refused`);r.hidden=!0,r.setAttribute(`aria-label`,`Company`),c.setAttribute(`role`,`tablist`),a.append(o,c,u),r.append(a,s,d,l);let f=-1,p=`month`,m=`Buildings`,h=-1,g=-1,_=0,v=-1,y=0,b=null,x=new b7(t),S=()=>r.hidden||h<0?null:m===`Buildings`?{kind:`building`,company:h,building:g}:m===`Goods`?{kind:`goods`,good:_}:m===`Ledger`?{kind:`ledger`,company:h}:m===`Case file`?{kind:`case`,company:h}:m===`Damage`?{kind:`damage`,company:h,period:p}:v>=0?{kind:`build`,company:h,tile:v,method:y}:null,C=()=>e({type:`screen`,ask:S()}),w=``,T=0,E=e=>{let t=S(),n=t?JSON.stringify(t):``;return e.key!==n||e.kind!==`build`&&e.key===w&&performance.now()-T<1e3?!1:(w=e.key,T=performance.now(),!0)};for(let e of g7){let t=Z(`button`,``,e);t.setAttribute(`role`,`tab`),t.dataset.tab=e,t.addEventListener(`click`,()=>D(e)),c.append(t)}let D=e=>{m=e,r.hidden=!1;for(let t of c.querySelectorAll(`button`))t.setAttribute(`aria-selected`,String(t.dataset.tab===e));l.replaceChildren(Z(`p`,`wait`,`Waiting for the sim`)),k=``,w=``,C(),b&&A(b)};i.addEventListener(`click`,()=>r.hidden?D(m):O());let O=()=>{r.hidden=!0,C()};u.addEventListener(`click`,O),addEventListener(`keydown`,e=>{e.key!==`c`||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.ctrlKey||e.metaKey||(r.hidden?D(m):O())});let k=``,A=n=>{if(b=n,n.refused.length?d.textContent=`Refused: ${n.refused.at(-1)}`:n.day!==f&&d.textContent&&!d.textContent.startsWith(`Refused`)&&(d.textContent=``),f=n.day,n.player!==h&&(h=n.player,r.hidden||C()),s.textContent=h>=0?`Cash ${X(n.cash)}, ${n.date}`:``,r.hidden)return;if(h<0){if(k===`found`)return;k=`found`;let t=Z(`button`,`found`,`Found a company with ${X(1e10)}`);t.addEventListener(`click`,()=>{e({type:`command`,actor:-1,name:`company.found`,args:{cash:1e10}}),d.textContent=`Founded when the next day runs.`}),l.replaceChildren(Z(`p`,``,`You have no company yet.`),t);return}if(m===`Build`&&v<0){k!==`pick`&&(k=`pick`,l.replaceChildren(Z(`p`,`wait`,`Select a tile on the map, then press Build here on its card.`)));return}let i=n.screen;if(i&&E(i)){if(i.kind===`building`&&m===`Buildings`)j(i);else if(i.kind===`goods`&&m===`Goods`)N(i.view);else if(i.kind===`ledger`&&m===`Ledger`)k!==`ledger`&&(k=`ledger`,l.replaceChildren(x.root)),x.setRows(i.rows);else if(i.kind===`build`&&m===`Build`)ee(i);else if(i.kind===`case`&&m===`Case file`){let e=l.scrollTop;l.replaceChildren(function(e,t){let n=Z(`div`,`casefile`);if(!e)return n.append(Z(`p`,`wait`,`No company.`)),n;let r=d7;n.append(Z(`p`,`dim`,`What governments could hold against you, from your own acts and what their courts make public. Investigators keep their cases to themselves: you learn of one when it is charged. A town against you may tip them off, and its tips are not shown here.`)),n.append(Z(`p`,`totals`,`True evidence ${C7(e.real)}, suspicion ${C7(e.suspicion)} in all.${e.jailUntil?` Your head is in jail until ${e.jailUntil}.`:``}`)),n.append(Z(`p`,`dim`,`The rules: investigators look into companies they suspect at ${r.open} or more and charge a case once they can prove ${r.charge}. A court convicts at proof ${r.prove}, bars you from that government's tenders and lobbying from ${r.ban}, and jails your head from ${r.jail}. Only crimes are true evidence; legal acts that look like crimes leave suspicion that fades in months.`)),e.govs.length||n.append(Z(`p`,`wait`,`Nothing: your company has left no trace with any government.`));for(let i of e.govs){let e=i.layer===`federal`?`${S7[i.country]??``} federal government`:i.layer===`state`?`${t.state?.(i.region)??t.region(i.region)} state government`:`${t.region(i.region)} city government`,a=Z(`section`,`gov`);if(a.dataset.gov=String(i.gov),a.append(Z(`h3`,``,e),Z(`p`,``,`True evidence ${C7(i.real)}, suspicion ${C7(i.suspicion)}.${i.bannedUntil?` Barred from its tenders and lobbying until ${i.bannedUntil}.`:``}`)),i.traces.length){let e=Z(`table`,`traces`),t=Z(`tr`);for(let e of[`What you did`,`Kind`,`Strength now`,`Left in all`,`Since`])t.append(Z(`th`,e.startsWith(`Strength`)||e.startsWith(`Left`)?`num`:``,e));e.append(t);for(let t of i.traces){let n=Z(`tr`);n.dataset.kind=t.kind,n.append(Z(`td`,``,x7[t.kind]??t.kind),Z(`td`,``,t.real?`evidence`:`suspicion`),Z(`td`,`num`,C7(t.strength)),Z(`td`,`num`,C7(t.left)),Z(`td`,``,`year ${Math.floor(t.first/365)+2036}`)),e.append(n)}a.append(e)}for(let e of i.trials){let t=Z(`p`,`trial ${e.status}`);t.dataset.trial=String(e.trial),t.textContent=e.status===`waiting`?`Charged ${e.charged}, heard ${e.due}. They found ${m7(e.share)} of the evidence, enough to prove ${C7(e.known)} then; courts at ${m7(e.courts)}. Heard on its day with no new crimes, the proof would be ${C7(e.proof)}: ${e.proof>=r.prove?`guilty, a fine of ${X(e.fine)}${e.fine>e.paid?`, ${X(e.fine-e.paid)} of it taken in facilities`:``}${e.banDays?`, barred ${e.banDays} days`:``}${e.jail?`, ${e.jail} days in jail`:``}`:`cleared`}.`:`Charged ${e.charged}, heard ${e.due}: proof ${C7(e.proof)}, ${e.status===`guilty`?`guilty, fined ${X(e.fine)}, ${X(e.paid)} paid${e.taken?`, ${e.taken} facilities worth ${X(e.seized)} taken`:``}${e.banDays?`, barred ${e.banDays} days`:``}${e.jail?`, ${e.jail} days in jail`:``}`:`cleared`}.`,a.append(t)}n.append(a)}return n}(i.file,t)),l.scrollTop=e,k=`case`}else if(i.kind===`damage`&&m===`Damage`){let e=l.scrollTop;l.replaceChildren(function(e,t,n,r){let i=Z(`div`,`damage`);if(!e)return i.append(Z(`p`,`wait`,`No company.`)),i;let a=Z(`select`,`period`);a.setAttribute(`aria-label`,`Period`);for(let[e,t]of[[`month`,`Last month`],[`total`,`Since the start`]]){let n=Z(`option`,``,t);n.value=e,a.append(n)}a.value=n,a.addEventListener(`change`,()=>r(a.value)),i.append(a),i.append(Z(`p`,`dim`,`Damage is the condition public works lose: what wear took, and the repair full upkeep would have made but the money did not. A work serving many regions counts in each of them. Shares are of each region's damage and add to 100%.`)),i.append(Z(`p`,`totals`,e.points>0?`Every public work lost ${w7(e.points)} points of condition ${n===`month`?`last month`:`since the start`}. You caused ${(100*e.yours).toFixed(1)}% of it.`:`No damage recorded yet. It is counted on each 1st.`));let o=e.regions.filter(e=>e.yours>0),s=o.length?o.slice(0,12):e.regions.slice(0,12);e.points>0&&!o.length&&i.append(Z(`p`,`wait`,`You caused none of it. The most damaged regions:`));for(let e of s){let n=Z(`section`,`region`);n.dataset.region=String(e.region),n.append(Z(`h3`,``,t.region(e.region)));let[r,a,o]=e.whoShown;n.append(Z(`p`,`who`,`${w7(e.points)} points over ${e.works} works. You ${r}%, other companies ${a}%, no one ${o}%.`));let s=p7(e);if(s.length){let e=Z(`p`,`fall`,`Why its works fall: ${s.map(e=>`${e.name.toLowerCase()} ${e.shown}%`).join(`, `)}.`);e.title=`The largest causes of its damage but time and use: full upkeep repairs what they take, so they cannot take a work below where its upkeep holds it.`,n.append(e)}let c=Z(`table`,`causes`),l=Z(`tr`);for(let e of[`Cause`,`Share`,`Yours`,`Others`,`Most from`])l.append(Z(`th`,e===`Cause`||e===`Most from`?``:`num`,e));c.append(l);for(let t of e.causes){let e=Z(`tr`);e.dataset.cause=t.id,e.title=t.why,e.append(Z(`td`,``,t.name),Z(`td`,`num share`,`${t.shown}%`),Z(`td`,`num yours`,t.yours>0?`${t.yoursShown}%`:``),Z(`td`,`num others`,t.others>0?`${t.othersShown}%`:``),Z(`td`,`dim`,t.lines.join(`, `))),c.append(e)}let u=t=>(e.causes.reduce((e,n)=>e+Math.round(Number(t(n))*10),0)/10).toFixed(1),d=Z(`tr`,`all`);d.append(Z(`td`,``,`All causes`),Z(`td`,`num share`,`${u(e=>e.shown)}%`),Z(`td`,`num`,`${u(e=>e.yoursShown)}%`),Z(`td`,`num`,`${u(e=>e.othersShown)}%`),Z(`td`,``)),c.append(d),n.append(c),i.append(n)}return e.regions.length>s.length&&i.append(Z(`p`,`dim`,`${e.regions.length-s.length} more regions with damage are not shown.`)),i}(i.view,t,p,e=>{p=e,w=``,C()})),l.scrollTop=e,k=`damage`}}},j=e=>{let r=`b:${e.list.length}:${g}`,i=l.querySelector(`.list`)?.scrollTop??0,a=Z(`ul`,`list`);e.list.length||a.append(Z(`li`,`wait`,`No buildings yet. Use Build to place one.`));for(let n of e.list){let e=Z(`li`),r=Z(`button`,n.building===g?`on`:``,`${n.name}, level ${n.level}`);r.dataset.building=String(n.building),r.append(Z(`span`,`ran ${n.ran>=1?`full`:n.ran>0?`part`:`none`}`,n.why===ds.SHUT?`shut`:`ran ${m7(n.ran)}`)),r.title=t.region(n.region),r.addEventListener(`click`,()=>{g=n.building,w=``,C()}),e.append(r),a.append(e)}let o=e.view?function(e,t,n){let r=Z(`section`,`building`);r.dataset.why=String(e.limit.why);let i=Z(`button`,`where`,t.tile(e.tile));i.addEventListener(`click`,()=>n(e.tile));let a=Z(`p`,`dim`,`Level ${e.level} of 5, ${e.method}${e.grade<1?`, deposit grade ${m7(e.grade)}`:``}. `);a.append(i);let o=Z(`div`,`limit why${e.limit.why}`);o.append(Z(`b`,``,e.limit.text),Z(`span`,``,e.limit.fix)),r.append(Z(`h2`,``,e.name),a,o),e.work&&r.append(Z(`p`,`work`,e.work)),e.inputs.length&&r.append(Z(`h3`,``,`Inputs a day`),_7([`Good`,`In full`,`Yesterday`,`In store`,`Price`,`Cost`],e.inputs.map(e=>[e.name,e.full,e.day,e.stock,X(e.price),X(e.value)]))),r.append(Z(`h3`,``,`Outputs a day`),_7([`Good`,`In full`,`Yesterday`,`Price`,`Sales`],e.outputs.map(e=>[e.name,e.full,e.day,X(e.price),X(e.value)])));let s=e.profit,c=Z(`dl`,`profit`);for(let[e,t]of[[`Sales a day`,s.sales],[`Inputs a day`,-s.inputs],[`Pay a day`,-s.pay],[`Profit a day`,s.day],[`Profit since the last tax day`,s.sinceTax],[`Sales since it was built`,s.madeAll]])c.append(Z(`dt`,``,e),Z(`dd`,t<0?`neg`:``,X(t)));return r.append(Z(`h3`,``,`Profit, at the share it ran yesterday`),c),r}(e.view,t,n):Z(`p`,`wait`,e.list.length?`Pick a building.`:``);l.replaceChildren(Z(`div`,`split`,``)),l.firstElementChild.append(a,o),a.scrollTop=i,k=r},M=Z(`select`,`good`);M.setAttribute(`aria-label`,`Good`),s7.goods.forEach((e,t)=>{let n=Z(`option`,``,e.name);n.value=String(t),M.append(n)}),M.addEventListener(`change`,()=>{_=Number(M.value),w=``,C()});let N=e=>{M.value=String(_),l.replaceChildren(M,e?function(e,t){let n=Z(`section`,`goods`),r=e.total,i=Z(`dl`);for(let[t,n]of[[`Price`,`${X(r.price)} a unit, base ${X(e.base)}`],[`Yesterday`,`${h7(e.dayMade)} made, ${h7(e.dayUsed)} used`],[`This month`,`${h7(r.made)} made, ${h7(r.used)} used; on offer today ${h7(r.offer)}`],[`Last month`,`supply ${h7(r.supply)}, demand ${h7(r.demand)}, sold ${h7(r.sold)}, households ${h7(r.home)}`],[`World`,`imports ${h7(r.imported)}, exports ${h7(r.exported)}`],[`Flow`,`${h7(e.traded)} on trade lanes this month, ${h7(e.onTheWay)} on its way in loads`]])i.append(Z(`dt`,``,t),Z(`dd`,``,n));n.dataset.made=String(e.dayMade),n.dataset.used=String(e.dayUsed),n.append(Z(`h2`,``,`${e.name}`),Z(`p`,`dim`,`Amounts and prices are in units of ${e.unit}.`),i);let a=e.day.filter(e=>e.made),o=e.day.filter(e=>e.used);n.append(Z(`h3`,``,`Made yesterday by`),a.length?_7([`Who`,`Made`],a.map(e=>[e.source,e.made])):Z(`p`,`dim`,`No one`)),n.append(Z(`h3`,``,`Used yesterday by`),o.length?_7([`Who`,`Used`],o.map(e=>[e.source,e.used])):Z(`p`,`dim`,`No one`)),n.append(Z(`p`,`dim`,`Made by ${e.makers.join(`, `)||`no building`}. Used by ${e.users.join(`, `)||`no building`}.`));let s=[...e.regions].sort((e,t)=>Number(t.made+t.used>0)-Number(e.made+e.used>0)||t.sold-e.sold);return n.append(Z(`h3`,``,`Regions: where companies trade it first, then by sales last month`),_7([`Region`,`Price`,`Made this month`,`Used this month`,`Sold last month`],s.slice(0,12).map(e=>[t.region(e.region),X(e.price),e.made,e.used,e.sold]))),n}(e,t):Z(`p`,`wait`,`No such good`)),k=`goods`},P=Z(`select`,`method`);P.setAttribute(`aria-label`,`Method`),l7.forEach((e,t)=>{let n=Z(`option`,``,`${e[0].toUpperCase()}${e.slice(1)}`);n.value=String(t),P.append(n)}),P.addEventListener(`change`,()=>{y=Number(P.value),w=``,l.querySelector(`.options`)?.replaceChildren(Z(`p`,`wait`,`Working it out`)),C()});let F=Z(`select`,`show`);F.setAttribute(`aria-label`,`Show`);for(let[e,t]of[[`all`,`All types`],[`can`,`Can build`],[`cannot`,`Cannot build`]]){let n=Z(`option`,``,t);n.value=e,F.append(n)}let I=null;F.addEventListener(`change`,()=>{I&&ee(I)});let ee=n=>{I=n,P.value=String(n.method);let r=n.options.filter(e=>F.value===`all`||F.value===`can`==!e.why),i=Z(`ul`,`options`);for(let a of r)i.append(v7(a,t,()=>{e({type:`command`,actor:h,name:`building.build`,args:{type:a.type,tile:n.tile,method:n.method}}),d.textContent=`${a.name} ordered: it goes through when the next day runs.`}));let a=Z(`div`,`row`);a.append(P,F);let o=n.options.filter(e=>!e.why).length;l.replaceChildren(Z(`h2`,``,`Build on ${t.tile(n.tile)}`),Z(`p`,`dim`,`${o} of ${n.options.length} types can be built here now.`),a,i),k=`build`};return{panel:r,button:i,onStatus:A,openBuild:e=>{v=e,D(`Build`)},open:D,ledger:x}}(I,{tile:e=>`${s.name[e]}, ${o.regions[s.region[e]].name}`,region:e=>o.regions[e]?.name??``,state:e=>o.regions[e]?.stateName??``},e=>{a.select(e),a.focus()}),ne=function(e,t){let n=Q(`aside`,`govs`),r=Q(`div`,`row`),i=Q(`h1`,``,`Government`),a=Q(`nav`,`tabs`),o=Q(`button`,`close`,`Close`),s=Q(`div`,`body`);n.hidden=!0,n.setAttribute(`aria-label`,`Government`),a.setAttribute(`role`,`tablist`),r.append(i,a,o),n.append(r,s);let c=-1,l=`State`,u=0,d=``,f=-1,p=Q(`p`,`said`),m={send:e,player:()=>f,note:e=>{p.textContent=e}},h=()=>n.hidden||c<0?null:{gov:c,tab:l},g=()=>e({type:`gov`,ask:h()});for(let e of e9){let t=Q(`button`,``,e);t.setAttribute(`role`,`tab`),t.dataset.tab=e,t.addEventListener(`click`,()=>_(c,e)),a.append(t)}let _=(e,t=l)=>{c=e,l=t,n.hidden=!1,d=``;for(let e of a.querySelectorAll(`button`))e.setAttribute(`aria-selected`,String(e.dataset.tab===t));s.replaceChildren(Q(`p`,`wait`,`Waiting for the sim`)),g()};o.addEventListener(`click`,()=>{n.hidden=!0,g()});let v=null,y=0,b=()=>{let e=v,t=h();if(!e||!t||e.key!==JSON.stringify(t))return;let r=e.key===d?1e3-(performance.now()-u):0;r>0?(clearTimeout(y),y=setTimeout(b,r)):n.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement||(v=null,d=e.key,u=performance.now(),S(e))};n.addEventListener(`focusout`,()=>setTimeout(b,0));let x=e=>{f=e.player,e.gov&&(v=e.gov,b())},S=e=>{if(!e.state){i.textContent=`Government`,s.replaceChildren(Q(`p`,`wait`,`No such government.`));return}let r=e.state,a=n.scrollTop;i.textContent=function(e,t){return e.layer===`federal`?`${E7[e.country]??`Federal`} federal government`:e.layer===`state`?`${t.state(e.region)} state government`:`${t.region(e.region)} city government`}(r,t),l===`Tenders`&&e.tenders?s.replaceChildren(...function(e,t,n){let r=[Q(`p`,`facts`,`The law lets companies run ${T7(e.contractPrivate)} of its works; ${e.out} of ${e.works} are out to tender or under contract.`)];r.push(Q(`h3`,``,`Open tenders`)),e.tenders.length||r.push(Q(`p`,`wait`,`No tender is open.`));for(let n of e.tenders)r.push(r9(n,t));r.push(Q(`h3`,``,`Contracts running its works`)),e.contracts.length||r.push(Q(`p`,`wait`,`None of its works runs under contract.`));for(let n of e.contracts)r.push(i9(n,t));return r}(e.tenders,m,t),p):s.replaceChildren(...function(e){let t=Q(`p`,`facts`,`Cash ${X(e.cash)}, debt ${X(e.debt)}; it may owe at most ${e.debtCap.toFixed(1)} years of income. It plans to spend ${T7(e.target)} of its income. Capacity ${T7(e.capacity)}.`),n=Q(`p`,`next${e.next?``:` none`}`,function(e){let t=e.next,n=e.works.filter(e=>e.months===0).length,r=n?` ${n} of its ${e.works.length} works serve less already.`:``;if(!t)return`Nothing else is expected to fail.${r}`;let i=`about ${Math.max(1,Math.round(t.expect))} months`,a=t.months>0?`the forecast has it under its line on ${t.date}`:t.storm?`one storm on its region would take it under its line`:`storms wear it down`;return`${t.text} fails next, in ${i}: ${a}.${r}`}(e)),r=(e,t,n)=>{let r=Q(`table`,`money`),i=Q(`tbody`);for(let n of e){let e=Q(`tr`);e.append(Q(`td`,``,n.text),Q(`td`,`num`,X(n.dollars)),Q(`td`,`num dim`,t>0?T7(n.dollars/t):``)),i.append(e)}let a=Q(`tr`,`total`);return a.append(Q(`td`,``,n),Q(`td`,`num`,X(t)),Q(`td`)),i.append(a),r.append(i),r},i=Q(`table`,`works`),a=Q(`thead`),o=Q(`tbody`),s=Q(`tr`);for(let e of[`Work`,`Condition`,`Serves less under`,`Paid of upkeep`,`Fails`])s.append(Q(`th`,e===`Work`||e===`Fails`?``:`num`,e));a.append(s);for(let t of e.works){let n=Q(`tr`,t.months===0?`failing`:t===e.next?`nextrow`:``);n.dataset.line=t.id,n.append(Q(`td`,``,t.text+(t.contract?` (under contract)`:``)),Q(`td`,`num`,T7(t.condition)),Q(`td`,`num`,T7(t.failsAt)),Q(`td`,`num`,T7(t.funded)),Q(`td`,``,t9(t))),o.append(n)}return i.append(a,o),[t,Q(`h3`,``,`What fails next`),n,Q(`h3`,``,`Money in last month`),r(e.moneyIn,e.totalIn,`All in`),Q(`h3`,``,`Money out last month`),r(e.moneyOut,e.totalOut,`All out`),Q(`h3`,``,`Works`),i,Q(`p`,`note`,`Fails: the forecast plays its works forward with storms at their usual rate and today's spending, so it cannot know the storms to come or changes to budgets. Next is the work with the fewest months to failure expected, counting the chance of a storm.`)]}(r)),n.scrollTop=a};return{panel:n,open:_,onStatus:x}}(I,{region:e=>o.regions[e]?.name??``,state:e=>o.regions[e]?.stateName??``}),re=function(e,t){let n=S5(`aside`,`chart`),r=S5(`h1`),i=S5(`select`),a=S5(`div`,`plot`),o=S5(`p`,`readout`),s=S5(`p`,`note`),c=S5(`button`,`export`,`Export CSV`),l=S5(`button`,`close`,`Close`);n.hidden=!0,i.setAttribute(`aria-label`,`Series`);let u=new Map;_5.forEach((e,t)=>{if(!u.has(e.group)){let t=document.createElement(`optgroup`);t.label=e.group,u.set(e.group,t),i.append(t)}let n=S5(`option`,``,e.name);n.value=String(t),u.get(e.group).append(n)});let d=S5(`div`,`row`);d.append(i,c,l),n.append(r,d,a,o,s);let f=-1,p=null,m=()=>{r.textContent=f>=0?`${e(f)}: charts`:`Charts`,o.textContent=``;let t=p&&p.region===f?p:null;if(c.disabled=!t||!t.days.length,!t||!t.days.length){a.replaceChildren(),s.textContent=`Numbers are kept once a month. Play a month to see the first.`;return}let n=Number(i.value),l=_5[n],u=t.values[n],d=function(e){let t=1/0,n=-1/0;for(let r=0;r<e.length;r++)t=Math.min(t,e[r]),n=Math.max(n,e[r]);t===1/0&&(t=0,n=1);let{width:r,height:i,left:a,right:o,top:s,bottom:c}=x5,l=r-a-o,u=i-s-c,d=Math.max(1,e.length-1);return{lo:t,hi:n,x:t=>a+(e.length>1?l*t/d:l/2),y:e=>s+(n>t?u*(n-e)/(n-t):u/2)}}(u),{width:m,height:h,left:g,right:_,top:v,bottom:y}=x5,b=C5(`svg`,{viewBox:`0 0 ${m} ${h}`,width:m,height:h,role:`img`,"aria-label":`${l.name}, ${e(f)}`,"data-series":l.id,"data-lo":d.lo,"data-hi":d.hi});b.append(C5(`line`,{class:`axis`,x1:g,x2:m-_,y1:h-y,y2:h-y}),C5(`line`,{class:`axis`,x1:g,x2:g,y1:v,y2:h-y}),C5(`text`,{class:`hi`,x:g-6,y:v+4,"text-anchor":`end`},y5(l.unit,d.hi)),C5(`text`,{class:`lo`,x:g-6,y:h-y,"text-anchor":`end`},y5(l.unit,d.lo)),C5(`text`,{class:`from`,x:g,y:h-10,"text-anchor":`start`},bn(t.days[0])),C5(`text`,{class:`to`,x:m-_,y:h-10,"text-anchor":`end`},bn(t.days.at(-1))));let x=Array.from(u,(e,t)=>`${d.x(t).toFixed(2)},${d.y(e).toFixed(2)}`).join(` `);b.append(u.length>1?C5(`polyline`,{class:`line`,points:x}):C5(`circle`,{class:`line`,cx:d.x(0),cy:d.y(u[0]),r:3}));let S=C5(`line`,{class:`mark`,y1:v,y2:h-y,visibility:`hidden`});b.append(S),b.addEventListener(`mousemove`,e=>{let n=b.getBoundingClientRect(),r=(e.clientX-n.left)*m/n.width,i=Math.max(0,Math.min(u.length-1,Math.round((r-g)/(m-g-_)*(u.length-1))));S.setAttribute(`x1`,String(d.x(i))),S.setAttribute(`x2`,String(d.x(i))),S.setAttribute(`visibility`,`visible`),o.dataset.n=String(i),o.textContent=`${bn(t.days[i])}: ${y5(l.unit,u[i])}`}),b.addEventListener(`mouseleave`,()=>{S.setAttribute(`visibility`,`hidden`),o.textContent=``,delete o.dataset.n}),a.replaceChildren(b),s.textContent=`${t.days.length} months. The export holds every series for this region.`};return i.addEventListener(`change`,m),l.addEventListener(`click`,()=>{n.hidden=!0,t(-1)}),c.addEventListener(`click`,()=>{if(!p||p.region!==f)return;let t=S5(`a`),n=URL.createObjectURL(new Blob([function(e){let t=[[`Date`,..._5.map(e=>(e=>/[",]/.test(e)?`"${e.replace(/"/g,`""`)}"`:e)(e.name))].join(`,`)];return e.days.forEach((n,r)=>t.push([bn(n),...e.values.map(e=>String(e[r]))].join(`,`))),t.join(`
`)+`
`}(p)],{type:`text/csv`}));t.href=n,t.download=`${e(f).replace(/[^\w-]+/g,`_`)}_${bn(p.days.at(-1))}.csv`,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}),{panel:n,open:e=>{f=e,n.hidden=!1,t(e),m()},onHistory:e=>{p=e,!n.hidden&&e.region===f&&m()}}}(e=>o.regions[e].name,e=>I({type:`chart`,region:e})),ie=function(e,t,n){let r=function(e){let t={...T5},n=null;try{n=e?JSON.parse(e):null}catch{n=null}if(n&&typeof n==`object`)for(let e of w5){let r=n[e.id];a7.some(e=>e.id===r)&&(t[e.id]=r)}return t}(localStorage.getItem(i7)),i=1,a=0,o=0,s=[],c=o7(`div`,`time`),l=o7(`button`,`play`,`Play`),u=o7(`button`,``,`−`),d=o7(`button`,``,`+`),f=o7(`span`,`rate`,r7[i].text),p=o7(`div`,`date`,`2036-01-01`),m=o7(`button`,`msgs`,`Messages`);l.title=`Space`,u.title=`Slower, key -`,d.title=`Faster, key +`,m.title=`Key M`,u.setAttribute(`aria-label`,`Slower`),d.setAttribute(`aria-label`,`Faster`),c.append(l,u,f,d,p,m);let h=t=>e({type:`speed`,daysPerSecond:t}),g=()=>h(a>0?0:r7[i].days),_=e=>{i=Math.max(0,Math.min(r7.length-1,i+e)),f.textContent=r7[i].text,a>0&&h(r7[i].days)};l.addEventListener(`click`,g),u.addEventListener(`click`,()=>_(-1)),d.addEventListener(`click`,()=>_(1));let v=o7(`div`,`toast`);v.hidden=!0,v.setAttribute(`role`,`status`);let y=0,b=(e,t)=>{v.textContent=e,v.hidden=!1,clearTimeout(y),t||(y=window.setTimeout(()=>{v.hidden=!0},6e3))},x=o7(`aside`,`messages`),S=o7(`ol`,`log`),C=o7(`table`,`settings`);x.hidden=!0,x.setAttribute(`aria-label`,`Messages`);let w=o7(`button`,`close`,`Close`);w.addEventListener(`click`,()=>{x.hidden=!0});for(let e of w5){let t=o7(`tr`),n=o7(`select`);n.name=e.id,n.setAttribute(`aria-label`,e.text);for(let e of a7){let t=o7(`option`,``,e.text);t.value=e.id,n.append(t)}n.value=r[e.id],n.addEventListener(`change`,()=>{r[e.id]=n.value,T()});let i=o7(`th`,``,e.text),a=o7(`td`,`when`,`When ${e.when}`),o=o7(`td`);o.append(n),t.append(i,o,a),C.append(t)}let T=()=>{localStorage.setItem(i7,JSON.stringify(r)),e({type:`alerts`,pause:w5.filter(e=>r[e.id]===`pause`).map(e=>e.id)})};x.append(o7(`h1`,``,`Messages`),S,o7(`h2`,``,`What each alert does`),C,w);let E=()=>{S.replaceChildren(...s.length?s.map(({a:e,text:t,date:r})=>{let i=o7(`li`),a=e.regions[0]??e.govs.find(e=>e.region>=0)?.region??-1;if(i.dataset.kind=e.kind,i.append(o7(`time`,``,r),` `,o7(`span`,``,t)),a>=0){let e=o7(`button`,`go`,`Show`);e.addEventListener(`click`,()=>n(a)),i.append(` `,e)}return i}):[o7(`li`,`none`,`Nothing yet`)]),o=0,m.textContent=`Messages`};return m.addEventListener(`click`,()=>{x.hidden=!x.hidden,x.hidden||E()}),addEventListener(`keydown`,e=>{let t=e.target;e.ctrlKey||e.metaKey||e.altKey||t.closest(`input, select, textarea, button`)||(e.code===`Space`?(e.preventDefault(),g()):e.key===`+`||e.key===`=`?_(1):e.key===`-`?_(-1):(e.key===`m`||e.key===`M`)&&m.click())}),T(),{bar:c,panel:x,toast:v,onStatus:e=>{p.textContent=e.date,a=e.speed,l.textContent=a>0?`Pause`:`Play`,l.setAttribute(`aria-pressed`,String(a===0));let n=r7.findIndex(e=>e.days===a);n>=0&&(i=n),f.textContent=a>0&&n<0?`${a.toLocaleString(`en-US`)} days a second`:r7[i].text;let c=0,u={...t,player:e.player};for(let t of e.alerts){if(r[t.kind]===`off`)continue;let n=n7(t,u);s.unshift({a:t,text:n,date:bn(t.day)}),c++,e.stopped||b(n,!1)}s.length>50&&(s.length=50),e.stopped?b(`Paused: ${n7(e.stopped,u)}`,!0):a>0&&v.textContent?.startsWith(`Paused`)&&(v.hidden=!0),c&&(x.hidden?(o+=c,m.textContent=`Messages (${o})`):E())}}}(I,{region:o.regions.map(e=>e.name),state:o.regions.map(e=>e.stateName),country:[`United States`,`Mexico`]},e=>{a.select(o.regions[e].cityTile),a.focus()});F.addEventListener(`message`,e=>{if(e.data.type===`error`){document.querySelector(`.dev [data-o=error]`).textContent=e.data.text;return}ie.onStatus(e.data),L.onStatus(e.data),ne.onStatus(e.data),e.data.history&&re.onHistory(e.data.history);let t=j?.hashDate!==e.data.hashDate||_.month!==e.data.hashDate;j=e.data,!g.hidden&&a.selected>=0&&(t||j.report&&j.report.region!==_.region)&&A();let n=e.data,r=n.economy;a.setLive({road:n.road,people:n.people,party:n.party,legitLow:n.legitLow,capacityLow:n.capacityLow,condition:n.condition,seeking:n.seeking,goodShare:r.goodShare,goodPrice:r.goodPrice,freight:r.freight,owner:r.owner,publicLow:n.public.worst,publicCondition:n.public.worstCondition,publicLine:n.public.worstLine,publicLayer:n.public.worstLayer,control:n.public.control,evidence:n.public.evidence,evidenceLayer:n.public.evidenceLayer,exempt:n.public.exempt}),a.setFreight(r.edgeLoad,r.unit,n.day),te(e.data),Object.assign(se,{status:e.data},e.data.stopped?{stopped:e.data.stopped}:{})});let ae=$(`header`,`top`);ae.append($(`strong`,``,`Abundance III`),$(`span`,`gap`),L.button,ie.bar);let oe=$(`p`,`credit`,`Data, changed: municipalities of Mexico, geoBoundaries (Runfola et al. 2020) from World Bank; land cover, CEC 2013; climate zones, Beck et al. 2023; wetlands, GLWD v2, Lehner et al. 2025. All CC BY 4.0. People: US Census Bureau ACS 2017-2021 and 2019 estimates; CDC NCHS; INEGI, Censo 2020, ENOE 2023, natalidad and defunciones 2019.`);document.body.append(ae,u,ie.toast,d,oe,h,g,re.panel,L.panel,ne.panel,ie.panel,N),a.camera.inset={top:48,right:0,bottom:0,left:0},a.home(!0),m(`regions`);let se={view:a,map:i,send:I,setMode:m,restart:ee,company:L,govs:ne,buildingIds:s7.buildings.map(e=>e.id)};Object.assign(window,{a3:se}),ee(1),document.body.dataset.ready=`yes`})().catch(e=>{document.querySelector(`#app`).replaceChildren($(`p`,`loading`,`Abundance III could not start: ${e instanceof Error?e.message:String(e)}`)),console.error(e)});
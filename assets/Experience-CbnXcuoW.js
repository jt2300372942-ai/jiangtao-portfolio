import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as ee,_ as E,a as D,b as O,c as te,d as k,et as A,f as j,g as M,h as N,i as P,j as ne,k as re,l as ie,m as F,n as ae,nt as oe,o as se,p as ce,q as I,r as le,s as ue,t as de,tt as fe,u as pe,v as me,w as L,x as he,y as ge,z as _e}from"./three-BZVVPNcE.js";import{n as R,t as ve}from"./animation-BZVPcu9T.js";import{n as ye,t as be}from"./index-DZ3BQJm2.js";var xe=class{renderer;progress;draco=new ue().setDecoderPath(`/jiangtao-portfolio/assets/libs/draco/`).setWorkerLimit(2);ktx;attributes;geometries=new Map;textures=new Map;completed=0;requested=0;constructor(e,t){this.renderer=e,this.progress=t;let n=navigator.hardwareConcurrency>=8&&(navigator.deviceMemory??8)>4;this.ktx=new se().setTranscoderPath(`/jiangtao-portfolio/assets/libs/basis/`).setWorkerLimit(n?4:2).detectSupport(e),this.draco.preload(),this.ktx.init().catch(()=>{}),this.attributes=fetch(`/jiangtao-portfolio/assets/geometry-attributes.json`).then(e=>{if(!e.ok)throw Error(`Could not load the geometry manifest.`);return e.json()})}track(e){return this.requested++,e.then(e=>(this.progress(++this.completed/Math.max(this.requested,1)),e))}geometry(e){return this.geometries.has(e)||this.geometries.set(e,this.track((async()=>{let[t,n]=await Promise.all([this.attributes,fetch(`/jiangtao-portfolio/assets/geometries/${e}`)]);if(!n.ok)throw Error(`Could not load model: ${e}`);let r=await n.arrayBuffer(),i=t[e]??t[`geometries/${e}`],a=i?Object.fromEntries(Object.keys(i).map(e=>[e,`Float32Array`])):void 0;return new Promise((e,t)=>{this.draco.decodeDracoFile(r,t=>{t.computeBoundingBox(),t.getAttribute(`normal`)||t.computeVertexNormals(),e(t)},i,a,ne,t).catch(t)})})())),this.geometries.get(e)}texture(e,n=!0,r=!1){let i=`${e}:${n}:${r}`;return this.textures.has(i)||this.textures.set(i,this.track(this.ktx.loadAsync(`/jiangtao-portfolio/assets/images/${e}`).then(e=>(e.colorSpace=n?d:``,r&&(e.wrapS=e.wrapT=s),e.anisotropy=4,e instanceof me&&(e.minFilter=e.magFilter=t,e.needsUpdate=!0),this.renderer.initTexture(e),e)))),this.textures.get(i)}async environment(e){let t=new f(e);try{let e=this.track(new D().loadAsync(`/jiangtao-portfolio/assets/images/cubes_env.exr`));t.compileEquirectangularShader();let n=await e;try{return t.fromEquirectangular(n)}finally{n.dispose()}}finally{t.dispose()}}dispose(){this.draco.dispose(),this.ktx.dispose(),this.geometries.forEach(e=>e.then(e=>e.dispose()).catch(()=>{})),this.textures.forEach(e=>e.then(e=>e.dispose()).catch(()=>{}))}};function Se(e){let t=new Map,n=new Set,r=[];e.traverse(e=>{let t=e;t.isMesh&&r.push([t,t.material])});for(let[e,i]of r){let r=e.name,a=r.startsWith(`Ear`)?1:r.startsWith(`Muzzle`)?2:r.startsWith(`Eye`)?3:r.startsWith(`Brow`)?4:r.startsWith(`Scarf`)?5:r.startsWith(`Head`)?6:0,o=i.uuid+`/`+a,s=t.get(o);if(s){e.material=s;continue}let c=n.has(i)?i.clone():i;t.set(o,c),n.add(i),e.material=c,c.roughness!==.4&&(c.color.setScalar(1),c.customProgramCacheKey=()=>`pipi-door-v3`,c.onBeforeCompile=e=>{e.uniforms.ppPart={value:a},e.vertexShader=`varying vec3 ppLocal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 ppLocal = position;`),e.fragmentShader=`varying vec3 ppLocal; uniform float ppPart;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
#include <color_fragment>
vec3 pp = diffuseColor.rgb;
vec3 coat = pow(max(pp * vec3(1.85,2.05,2.24), vec3(.0001)), vec3(.74));
float s = abs(ppLocal.x);
float h = ppLocal.y;
if (ppPart == 3.) {
  coat = vec3(.195,.122,.115);
  totalEmissiveRadiance += vec3(.112,.091,.094);
} else if (ppPart == 4.) {
  coat = vec3(.26,.16,.138);
  totalEmissiveRadiance += vec3(.075,.054,.052);
} else if (ppPart == 5.) {
  if (pp.b > pp.r) coat *= vec3(.79,.88,.96) * (1.0 - .28*smoothstep(-.25,.03,h));
} else if (ppPart == 2. && roughness < .5) {
  coat = vec3(.33,.162,.124);
  totalEmissiveRadiance += vec3(.045,.03,.027);
} else if (ppPart == 2. && pp.r < .1) {
  coat = vec3(.15,.074,.052);
} else {
  vec2 uv = vec2(ppLocal.x,h);
  if (ppPart == 1.) {
    coat *= vec3(.71,.71,.54);
    totalEmissiveRadiance += vec3(.044,.029,.02);
    uv = vec2(s+h,s-h*.88);
  } else if (ppPart == 2.) {
    coat *= vec3(.785,.732,.62);
  } else {
    coat *= vec3(.835,.99,.765);
    uv.y += (s*s) * (.34 - .26*h);
  }
  vec2 cell = uv * vec2(34.,118.);
  float fade = 1. - smoothstep(.96,3.4,fwidth(cell.y));
  vec2 f = fract(cell); f *= f*(3.-2.*f);
  vec2 id = floor(cell);
  vec4 ix = id.x + vec4(0.,1.,0.,1.);
  vec4 iy = id.y + vec4(0.,0.,1.,1.);
  vec4 hash = fract(ix*.1031 + iy*.1317);
  hash = fract(hash * (hash + 31.7) * (hash + 13.71));
  float strand = mix(mix(hash.x,hash.y,f.x),mix(hash.z,hash.w,f.x),f.y);
  coat *= 1. + (strand-.5)*fade*.165;
}
diffuseColor.rgb = coat;
`)},c.needsUpdate=!0)}}var Ce=e=>p.clamp(e,-1,1),z=p.smootherstep;function B(e,t,n,r){return z(e,t,n)-z(e,n,r)}var we=[1.84,5.9,6.21,10.97,14.08,19.32,22.06];function Te(e){for(let t of we){if(e<t)break;if(e<t+.21)return z(e,t,t+.073)-z(e,t+.092,t+.21)}return 0}var Ee=class{node;p;q;s;e=new he;constructor(e){this.node=e,this.p=e.position.clone(),this.q=e.quaternion.clone(),this.s=e.scale.clone()}turn(e,t,n){let r=p.DEG2RAD;this.node.quaternion.setFromEuler(this.e.set(e*r,t*r,n*r,`YXZ`)).multiply(this.q)}reset(){this.node.position.copy(this.p),this.node.quaternion.copy(this.q),this.node.scale.copy(this.s)}},De=class{root;joints=[];body;head;tail;ears;eyes;brows;lights=[];age=0;hello=1/0;near=!1;away=1;still=!1;lookX=0;lookY=0;followX=0;followY=0;aimX=0;aimY=0;earLag=0;disposed=!1;attend(e,t){this.aimX=Ce(e),this.aimY=Ce(t)}constructor(e){this.root=e;let t=t=>{let n=e.getObjectByName(t);if(!n||n===e)return;let r=new Ee(n);return this.joints.push(r),r};this.body=t(`Body`),this.head=t(`Head`),this.tail=t(`Tail`),this.ears=[t(`EarR`),t(`EarL`)],this.eyes=[t(`EyeR`),t(`EyeL`)],this.brows=[t(`BrowR`),t(`BrowL`)];for(let e of this.eyes)e?.node.traverse(t=>{let n=t.material;t!==e.node&&t.visible&&(n?.emissive?.r??0)>.5&&this.lights.push(t)})}reset(){for(let e of this.joints)e.reset();for(let e of this.lights)e.visible=!0}peek(){this.still||this.disposed||(this.age=0,this.hello=1/0)}greet(){!this.still&&!this.disposed&&this.hello>=1.65&&(this.hello=0)}update(e,t,n,r,i,a=!1){if(this.disposed)return;if(i){this.still||(this.reset(),this.still=!0,this.age=2.3,this.hello=1/0,this.lookX=this.lookY=this.followX=this.followY=this.earLag=0),this.near=a;return}this.still=!1;let o=Number.isFinite(t)?p.clamp(t,0,.075):0;a&&!this.near&&this.away>.45&&this.age>.85&&this.greet(),this.near=a,this.away=a?0:this.away+o,this.age+=o,this.hello+=o;let s=this.age,c=this.hello,l=z(s,.34,1.15)*(1-.83*B(c,.01,.21,.82)),u=1-Math.exp(-23*o),d=1-Math.exp(-6.9*o);this.lookX+=(this.aimX*l-this.lookX)*u,this.lookY+=(this.aimY*l-this.lookY)*u,this.followX+=(this.lookX-this.followX)*d,this.followY+=(this.lookY-this.followY)*d,this.earLag+=(this.followX-this.earLag)*(1-Math.exp(-5*o));let f=this.followX-this.earLag,m=Math.sin(s*1.93+.23*Math.sin(s*.91));this.body&&(this.body.node.position.y=this.body.p.y+.009*m);let h=B(s,.215,.76,1.98),g=B(c,.17,.45,.81)-.34*B(c,.68,.94,1.32);this.head?.turn(-.48*m-2.1*h+5.1*g-13.8*this.followY,-5.6*h+23.5*this.followX,-2.4*this.followX+3.4*B(s,.39,.94,1.93)-4.3*B(c,.27,.73,1.42)),this.tail?.turn(0,6*this.earLag,11*f+(c<1.38?8*Math.sin(14*c)*B(c,.1,.5,1.38):0));let _=Math.max(Te(s%25.6),.89*B(c,.337,.42,.554));for(let e of this.lights)e.visible=_<.58;let v=-.013*B(s,.084,.225,.72)+.031*this.lookX+.025*(this.lookX-this.followX);for(let e=0;e<2;e++){let t=e?1:-1,n=s-.067*e,r=c-.056*e,i=4.3*B(n,0,.149,.38)-1.16*B(n,.29,.46,.76)+3.2*B(r,.015,.165,.405)-1.45*B(r,.38,.56,.87);this.ears[e]?.turn(-.38*i-2.2*g+1.3*B(r,.55,.78,1.07),0,t*i-6.2*f+1.9*t*this.followY-1.15*B(n,.27,.56,.93)+.65*B(n,.72,.95,1.23));let a=this.eyes[e];a&&(a.node.scale.y=a.s.y*(1-.935*_),a.node.position.set(a.p.x+v,a.p.y+.022*this.lookY-.004*_,a.p.z-.2*v));let o=this.brows[e];o&&(o.node.position.y=o.p.y+(e?.014:.024)*B(n,.08,.31,.82)+.021*B(r,.035,.2,.51)-.012*_)}}dispose(){this.disposed||this.reset(),this.disposed=!0}},V=p.smootherstep,H=(e,t,n,r,i)=>V(e,t,n)-V(e,r,i);function Oe(){let e=new L;e.name=`P07Treat`;let t=new o({color:16773838,roughness:.58}),n=new w(1,16,10);for(let[r,i,a,o]of[[-.36,0,.37,.066],[.002,.053,.09,.08],[.002,-.053,.09,.08]]){let s=new m(n,t);s.scale.set(a,o,o),s.position.set(r,i,0),e.add(s)}let r=[[.53,0],[.55,.09],[.62,.12],[.74,.145],[.89,.207],[1.05,.259],[1.17,.275],[1.26,.262],[1.34,.225],[1.41,.158],[1.45,.079],[1.46,0]],a=[];for(let e=1;e<r.length;e++){let[t,n]=r[e-1],[i,o]=r[e],s=Math.ceil((i-t)/.017);for(let e=0;e<s;e++)a.push(new _(n+(o-n)*e/s,t+(i-t)*e/s))}a.push(new _(0,1.46));let s=new i(a,28),c=s.attributes.position,l=[],u=new M(9516037),d=new M(16757295),f=new M(7348998);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=n+.52*t,a=(1-V(Math.min(...[.97,1.135,1.3].map(e=>Math.abs(e-i))),.009,.032))*V(t,-.068,.05)*V(r,.02,.15),o=u.clone().lerp(d,.18+.75*V(t,-.21,.2)).lerp(f,a);l.push(o.r,o.g,o.b),c.setXYZ(e,t*(1-.065*a)+.03*Math.sin(3*n),n,r*(1-.065*a))}s.setAttribute(`color`,new y(l,3)),s.computeVertexNormals(),s.rotateZ(Math.PI/2);let p=new o({vertexColors:!0,roughness:.55,emissive:10179589,emissiveIntensity:.52});return e.add(new m(s,p)),{prop:e,release(){e.removeFromParent(),s.dispose(),n.dispose(),t.dispose(),p.dispose()}}}var ke=class extends De{parts;paw;face;snout;glance;brow;origin;baseHead=new c;baseEyes=[new e,new e];baseBrow=0;rot=new c;angles=new he;bite=new e;elapsed=-1;cooldown=0;armed=!1;queued=!1;off=!1;ended=!1;constructor(e){super(e);let t=t=>e.getObjectByName(t);this.paw=t(`ArmR`),this.origin=this.paw?.quaternion.clone(),this.face=t(`Head`),this.snout=t(`Muzzle`),this.glance=[t(`EyeR`),t(`EyeL`)],this.brow=t(`BrowR`)}greet(){this.off||this.ended||this.elapsed>=0||this.queued||this.cooldown>0||(super.greet(),this.cooldown=1.66)}tap(){this.off||this.ended||this.elapsed>=0||this.queued||(!this.armed||!this.paw||!this.face||!this.snout?(this.armed=!0,this.greet()):(this.armed=!1,this.queued=!0))}cancel(){if(this.armed=this.queued=!1,this.elapsed>=0&&this.parts){this.face?.quaternion.copy(this.baseHead);for(let e=0;e<2;e++)this.glance[e]?.position.copy(this.baseEyes[e]);this.brow&&(this.brow.position.y=this.baseBrow),this.paw&&this.origin&&this.paw.quaternion.copy(this.origin),this.parts.prop.visible=!1}this.elapsed=-1}peek(){this.cancel(),this.cooldown=0,super.peek()}update(e,t,n,r,i,a=!1){if(this.ended)return;let o=Number.isFinite(t)?p.clamp(t,0,.075):0;this.cooldown=Math.max(0,this.cooldown-o),this.off=i||n>=.67,this.off&&(this.cancel(),i&&(this.cooldown=0)),this.queued&&!this.cooldown&&(this.queued=!1,this.elapsed=0),this.elapsed>=0&&(this.elapsed+=o)>=2.72&&this.cancel(),super.update(e,t,n,r,i,a);let s=this.elapsed,c=this.paw,l=this.face,u=this.snout;if(s<0||!c?.parent||!l||!u||!this.origin)return;this.parts||(this.parts=Oe(),c.parent.add(this.parts.prop));let d=this.parts.prop,f=H(s,0,.2,.86,1.23)+H(s,1.8,1.97,2.37,2.68),m=H(s,.23,.79,.93,1.24)+H(s,1.62,1.94,2.09,2.58),h=H(s,.12,.74,.94,1.29)+H(s,1.69,1.96,2.12,2.66),g=H(s,1.14,1.32,1.66,1.93),_=H(s,1.31,1.43,1.44,1.59),v=H(s,.08,.57,2.13,2.67);this.baseHead.copy(l.quaternion),this.baseBrow=this.brow?.position.y??0,l.quaternion.slerp(this.rot.setFromEuler(this.angles.set(.217*h-.07*g+.048*_,-.02*h-.09*v,.055*h-.13*g,`YXZ`)),v);for(let e=0;e<2;e++){let t=this.glance[e];t&&(this.baseEyes[e].copy(t.position),t.position.x+=-.025*f+.014*g,t.position.y+=-.014*f+.009*g)}this.brow&&(this.brow.position.y+=.046*g),c.quaternion.setFromEuler(this.angles.set(-1.16*m,0,-.12*v*(1-m))).multiply(this.origin);let y=H(s,.18,.49,2.35,2.65),b=H(s,.66,.81,1.94,2.09);d.visible=y>0,d.scale.setScalar(y);let x=H(s,.96,1.28,1.63,1.94),S=.17+.43*(1-m)*(1-b)+.045*x+.09*_;d.quaternion.setFromEuler(this.angles.set(0,-.22+.34*x+.16*(1-m)*(1-b),S,`YXZ`)),d.position.set(-.06,-.56,.55).applyQuaternion(c.quaternion).add(c.position),d.position.z+=.024+.19*y,d.position.add(this.bite.set(.7*y,0,0).applyQuaternion(d.quaternion)),this.bite.set(.06,-.036,.348).add(u.position).applyQuaternion(l.quaternion).add(l.position),d.position.lerp(this.bite,b)}dispose(){this.cancel(),this.ended=!0,this.parts?.release(),this.parts=void 0,super.dispose()}},U=p.smootherstep,Ae=class{neutral;pivot=new L;shadow=new m(new n(2.15,1.55),new T({vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){float r=dot(v,v);gl_FragColor=vec4(.018,.027,.055,exp(-r*18.)*.46+exp(-r*73.)*.48);}`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));motion;key=new O(16773341,2.15);pixel=new e;size=new e;elapsed=0;last=-1;near=!1;async init(e){let{scene:t}=await new le().loadAsync(`/jiangtao-portfolio/night/hero/pipi.glb`),n=new j().setFromObject(t,!0),r=1.47/(n.max.y-n.min.y);t.scale.setScalar(r),t.position.y=-n.min.y*r;let i=new Set;t.traverse(e=>{if(!(e instanceof m)||i.has(e.material))return;let t=e.material;i.add(t),t.roughness>.5&&(t.color.setRGB(1.85,2.05,2.24),t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 diffuseColor.rgb=pow(max(diffuseColor.rgb,vec3(.0001)),vec3(.74));`)})}),Se(t),this.pivot.add(t),this.neutral=t,this.motion=new ke(t),this.key.position.set(-4,5,7);let o=new O(16767923,4.5);o.position.set(4,3,-6),this.shadow.rotation.x=-Math.PI/2,e.add(this.pivot,this.shadow,this.key,o,new a(15070207,15917010,2.4))}hit(e,t){let n=(e-this.pixel.x)*innerWidth/innerHeight,r=t-this.pixel.y;return this.pivot.visible&&this.size.y>0&&n*n+r*r*.8<this.size.y**2}greet(){this.motion?.tap()}leave(){this.motion?.cancel(),this.near=!1}get screen(){return this.pixel}update(e,t,n,r,i,a,o,s,c){if(!this.motion)return;this.elapsed+=t;let l=i?4:this.elapsed,u=U(l,.62,2.32),d=U(n,.08,.56),f=Math.abs(Math.sin(u*2*Math.PI))*.057,p=-.17-.55*u-.44*d,m=2.74+1.49*u+.36*d,h=-.535-.016*u;this.pivot.visible=l>.58&&o>.42;let g=U(Math.max(0,o-.355)**1.64*119-Math.hypot(p,m),.62,1.62)*U(o,.42,.55);if(this.shadow.visible=this.pivot.visible&&g>0,this.shadow.scale.setScalar(g),!this.pivot.visible)return;this.pivot.scale.setScalar(U(o,.42,.55)),this.pivot.position.set(p,h+f,m),this.pivot.rotation.y=-.25-.66*u-.49*d,this.pivot.rotation.z=.045*Math.sin(u*2*Math.PI),this.shadow.position.set(p+.03,h+.018,m-.025),this.key.intensity=1.7+u*.85-d*.68,a.updateMatrixWorld(),this.pixel.set(p,h+.82,m).project(a),this.size.set(p,h+1.59,m).project(a),this.size.y=Math.abs(this.size.y-this.pixel.y),this.near=this.hit(r.x,r.y),this.last>=0&&this.last<.16&&n>=.16&&!i&&this.motion.greet(),this.last=n;let _=(s.x-this.pixel.x)*a.aspect,v=s.y-this.pixel.y-this.size.y*.46,y=c*(1-U(n,.11,.27))*U(u,.78,1);this.motion.attend(Math.tanh(_*1.62)*y,Math.tanh(v*2.5)*y),this.motion.update(e,t,n,r,i,this.near)}dispose(){this.motion?.dispose()}},W=[44,45,23,56],G=`http://www.w3.org/2000/svg`,je=class{svg=document.createElementNS(G,`svg`);path=document.createElementNS(G,`path`);caption=document.createElementNS(G,`g`);thread=document.createElementNS(G,`path`);name=document.createElementNS(G,`text`);since=0;visible=-1;heat=[0,0,0,0];centers=W.map(()=>new e);dots=W.map((e,t)=>{let n=document.createElementNS(G,`g`),r=document.createElementNS(G,`path`);r.setAttribute(`d`,`M-2.7 0H2.7M0 -2.7V2.7`),r.setAttribute(`stroke`,`white`),r.setAttribute(`stroke-width`,`1.3`);let i=document.createElementNS(G,`text`);return i.setAttribute(`x`,t%2?`5`:`-5`),i.setAttribute(`y`,`-5`),i.setAttribute(`text-anchor`,t%2?`start`:`end`),i.setAttribute(`fill`,`white`),i.textContent=`0`+(t+1),n.append(r,i),n});point=new e;phases=[0,0,0,0];shown=!1;focus=-1;enabled=!1;targets=W.map(()=>new _);radius=0;source=new A;get selected(){return this.focus}target(){return this.targets[this.focus]}hit(e,t){return this.enabled?this.targets.findIndex((n,r)=>(e-n.x)**2+(t-n.y)**2<=(this.radius+(this.focus===r?7:0))**2):-1}highlight(e){e!==this.focus&&(this.focus!==-1&&(this.dots[this.focus].style.filter=``),e!==-1&&(this.dots[e].style.filter=`drop-shadow(0 1px 2px #142847) drop-shadow(0 0 2px #cfeaff)`),this.focus=e,this.since=0,this.visible=-1,this.caption.style.display=`none`,delete this.svg.dataset.work)}offsets=W.map(()=>new A(0,0,0,0));attach(e,t){let n=e.getAttribute(`centr`),r=e.getAttribute(`batchId`),i=e.getAttribute(`rand`),a=new Set(W);for(let e=0;e<r.count&&a.size;e++){let t=r.getX(e);if(!a.delete(t))continue;let o=W.indexOf(t);this.centers[o].fromBufferAttribute(n,e),this.phases[o]=i.getX(e)*7}a.size||(this.svg.setAttribute(`aria-hidden`,`true`),this.svg.setAttribute(`class`,`brick-notes`),this.svg.style.cssText=`pointer-events:none;position:absolute;inset:0;width:100%;height:100%;display:none;font:500 11px "IBM Plex Mono",monospace;text-shadow:0 1px 2px #18324c`,this.path.setAttribute(`stroke`,`#f6fbff`),this.path.setAttribute(`stroke-opacity`,`.48`),this.path.setAttribute(`fill`,`none`),this.path.setAttribute(`stroke-width`,`.94`),this.path.style.filter=`drop-shadow(0 1px .8px #1b304e88)`,this.path.setAttribute(`stroke-dasharray`,`1.65 2.3`),this.thread.setAttribute(`stroke`,`#e5f5ff`),this.thread.setAttribute(`stroke-width`,`.9`),this.thread.setAttribute(`fill`,`none`),this.thread.setAttribute(`pathLength`,`1`),this.thread.setAttribute(`stroke-dasharray`,`1`),this.name.setAttribute(`fill`,`#f4fbff`),this.name.style.cssText=`font:500 13px system-ui,sans-serif;letter-spacing:.055em;text-shadow:0 1px 3px #112945,0 0 7px #153353`,this.caption.style.cssText=`display:none;filter:drop-shadow(0 1px 1px #182e4890)`,this.caption.append(this.thread,this.name),this.svg.append(this.path,...this.dots,this.caption),t.append(this.svg))}hide(){this.shown&&(this.svg.style.display=`none`),this.enabled=!1,this.highlight(-1),this.shown=!1}update(e,t,n,r,i,a,o,s){if(!o&&n<.004){for(let e of this.offsets)e.set(0,0,0,0);this.heat.fill(0),this.hide();return}if(this.since+=a,this.focus>=0){let e=this.centers[this.focus];this.source.set(e.x,e.y,e.z,this.since)}this.path.style.display=o?`none`:``,e.updateMatrixWorld();let c=``,l=Math.min(1.6,Math.max(.72,innerHeight/830));this.radius=o?23:Math.max(17,22*l),this.enabled=o||n>.65;for(let u=0;u<4;u++){let d=this.phases[u],f=u%2?1:-1,m=Math.sin(t*.82+d),h=this.heat[u]+=(+(u===this.focus)-this.heat[u])*(1-Math.exp(-a*9)),g=(u<2?.22:.13)+m*.038+i*.062+h*.048,_=(u<2?.205+f*.29:-.24+f*.18)+r*.13+f*.024*h,v=(u<2?1.02:.89)+.085*Math.cos(t*.75+d)+.23*h,y=this.offsets[u].set((_-v)*.707,g,(_+v)*.707,.26+.084*m+.155*h).multiplyScalar(n);this.point.copy(this.centers[u]);let b=(1-p.smoothstep(Math.hypot(this.point.x+1.3,this.point.y-1.6,this.point.z-.6),1.1,3.2))*.16*n,x=s?0:((Math.sin(t*.65+d)*.5+.5)*.052+b)*(1-n);this.point.multiplyScalar(1+x*p.smoothstep(this.point.y,.25,1.7)),this.point.x+=y.x,this.point.y+=y.y,this.point.z+=y.z,this.point.project(e);let S=((1+this.point.x)*innerWidth/2).toFixed(1),C=((1-this.point.y)*innerHeight/2).toFixed(1);if(this.targets[u].set(Number(S)+f*9*l,Number(C)-6*l),this.dots[u].setAttribute(`transform`,`translate(${S} ${C}) scale(${l})`),u===this.focus&&this.since>.145&&n>.65&&!o){let e=p.smoothstep(this.since,.145,.4);if(this.visible!==u){let e=(f<0?Number(S):innerWidth-Number(S))/l,t=Math.min(u===3?190:168,e-106),n=Math.max(32,t),r=u===3?74:42;this.thread.setAttribute(`d`,`M`+f*24+` -10l`+f*(r-10)+` `+(10-r)+`H`+f*n),this.name.setAttribute(`x`,String(f*(n+9))),this.name.setAttribute(`y`,String(4-r)),this.name.setAttribute(`text-anchor`,f>0?`start`:`end`),this.name.textContent=ye[u].name,this.svg.dataset.work=ye[u].name,this.caption.style.display=``,this.visible=u}this.caption.setAttribute(`transform`,`translate(`+S+` `+C+`) scale(`+l+`)`),this.thread.setAttribute(`stroke-dashoffset`,String(1-e)),this.name.style.opacity=String(p.smoothstep(e,.38,1))}c+=(u===0?`M`:`L`)+S+` `+C}this.path.setAttribute(`d`,c),this.svg.style.opacity=o?`.88`:p.smoothstep(n,.18,.79).toFixed(3),this.shown||(this.svg.style.display=`block`),this.shown=!0}dispose(){this.svg.remove()}},Me=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,K=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+1.0), f.x), f.y);
}
float fbm(vec2 p) { return noise(p)*0.55 + noise(p*2.03)*0.28 + noise(p*4.01)*0.12 + noise(p*8.1)*0.05; }
`,Ne=`
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform sampler2D uFrost;
uniform float uProgress;
uniform float uAspect;
uniform float uTime;
uniform float uIntro;
uniform float uReduced;
precision highp sampler3D;
uniform sampler3D uLutHero;
uniform sampler3D uLutGallery;
uniform float uLutHeroSize;
uniform float uLutGallerySize;
uniform float uFromScene;
uniform float uToScene;
varying vec2 vUv;
${K}
vec3 grade(vec3 color, float scene) {
  if(scene>1.5) return color;
  vec3 srgb=mix(color*12.92,1.055*pow(max(color,0.0),vec3(1.0/2.4))-0.055,step(vec3(0.0031308),color));
  float size=scene<0.5?uLutHeroSize:uLutGallerySize;
  vec3 coords=(clamp(srgb,0.0,1.0)*(size-1.0)+0.5)/size;
  vec3 result=scene<0.5?texture(uLutHero,coords).rgb:texture(uLutGallery,coords).rgb;
  return mix(result/12.92,pow((result+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),result));
}
void main() {
  vec2 uv = vUv;
  float p = clamp(uProgress,0.0,1.0);
  vec3 color;
  if (p < 0.001) color = grade(texture2D(uFrom, uv).rgb,uFromScene);
  else if (p > 0.999) color = grade(texture2D(uTo, uv).rgb,uToScene);
  else if(uReduced>.5) {
    color=mix(grade(texture2D(uFrom,uv).rgb,uFromScene),grade(texture2D(uTo,uv).rgb,uToScene),p);
  }
  else if(uFromScene<.5) {
    // A single refracting front opens out from the lamp. The two scenes never
    // share a horizon. Use the existing frost field and post pass.
    vec2 d=uv-.5;
    vec2 q=d*vec2(uAspect,1.);
    float r=length(q);
    float extent=.5*length(vec2(uAspect,1.));
    float wave=smoothstep(.0,.44,p)*(1.-smoothstep(.50,1.,p));
    float ice=texture2D(uFrost,uv*.94).r-.5;
    float grain=noise(q*31.+ice*.6)-.5;
    float face=r+(.085*ice+.042*grain)*wave;
    float lip=face-mix(-.31,extent+.34,p);
    float halo=exp(-abs(lip)*6.)*wave;
    float flash=wave*(.38+.62*exp(-r*r*3.));
    vec2 shift=d*(.13*halo+.17*flash)+(.012*halo)*vec2(ice,grain);
    vec3 a=grade(texture2D(uFrom,uv-shift).rgb,0.);
    vec3 b=grade(texture2D(uTo,uv+shift*.41).rgb,1.);
    float iris=1.-smoothstep(-.27,.27,lip);
    color=mix(a,b,mix(iris,smoothstep(.26,.68,p),.62)*(smoothstep(.05,.37,p)));
    float fog=wave*(.69+.11*ice+.08*grain);
    color=mix(color,vec3(.31,.385,.50)+.09*ice,fog);
    vec2 flake=q*36./(1.+p*.66);
    vec2 cell=floor(flake);
    float point=hash(cell);
    vec2 dust=fract(flake)-vec2(.2+.6*point,.22+.5*fract(point*71.));
    color+=vec3(.62,.84,1.)*wave*step(.926,point)*(1.-smoothstep(.01,.074,length(dust)));
    color+=mix(vec3(1.,.65,.32),vec3(.54,.77,1.),smoothstep(.1,.53,p))
           *(flash*.20+halo*(.24+.23*grain)+exp(-r*5.)*wave*.21);
  }
  else {
    // The last exhibit has already lifted away. Only its background
    // dissolves into the descending chamber, with no screen-space wipe.
    float frost=texture2D(uFrost,uv*.91).r-.5;
    float drift=p*(1.-p)*4.;
    vec2 d=uv-.5;
    vec2 pivot=d*vec2(uAspect,1.);
    float r=length(pivot);
    vec2 refraction=drift*(.027*frost+.012)*d;
    vec3 a=grade(texture2D(uFrom,uv-refraction).rgb,1.);
    vec3 b=texture2D(uTo,uv+refraction).rgb;
    color=mix(a,b,smoothstep(.08,.97,p));
    color+=vec3(.055,.095,.16)*drift*exp(-4.*r*r)*(.86+.38*frost);
  }
  float vignette = smoothstep(0.95,0.22,distance(uv,vec2(0.56,0.57)));
  color *= mix(0.87,1.0,vignette);
  float grainStrength=uToScene>1.5?mix(.012,.003,uFromScene>1.5?1.:p):.012;
  color += (hash(gl_FragCoord.xy+floor(uTime*24.0))-0.5)*grainStrength;
  color = mix(vec3(0.34,0.37,0.42),color,uIntro);
  gl_FragColor=vec4(color,1.0);
}
`,Pe=`
varying vec2 vUv;
varying vec3 vWorld;
varying float vDepth;
void main() {
  vUv=uv; vWorld=(modelMatrix*vec4(position,1.0)).xyz;
  vec4 mv=modelViewMatrix*vec4(position,1.0); vDepth=-mv.z;
  gl_Position=projectionMatrix*mv;
}
`,Fe=`
uniform sampler2D uMap;
uniform float uFog,uNight,uBuild,uHome;
uniform float uEdge;
uniform float uTime;
uniform float uGround;
varying vec2 vUv;
varying vec3 vWorld;
varying float vDepth;
${K}
void main() {
  vec3 color=texture2D(uMap,vUv).rgb;
  float depth=smoothstep(14.,98.,vDepth);
  float valley=1.-smoothstep(-2.,8.,vWorld.y);
  float haze=clamp(.079*uFog+depth*.58+valley*smoothstep(18.,39.,vDepth)*.24,0.,.87);
  vec3 snow=mix(color,vec3(dot(color,vec3(.25,.62,.13))),.58);
  snow=snow*vec3(.88,.87,.865)+vec3(.045,.045,.052);
  vec3 air=mix(vec3(.45,.47,.53),vec3(.54,.56,.616),valley);
  snow*=.85+.15*uGround;
  if(uGround>.5) {
    float wind=noise(vWorld.xz*vec2(.34,1.3)+vec2(uTime*.16,-uTime*.09));
    snow+=.029*wind*wind;
    vec2 delta=vWorld.xz-vec2(-.4,.45);
    float r2=dot(delta,delta);
    snow*=1.049+.066*smoothstep(-4.,4.,vWorld.x+.54*vWorld.z);
    float pool=exp2(-.172*r2);
    snow+=vec3(.238,.28,.344)*uEdge*pool;
    snow-=vec3(.069,.066,.059)*pool;
  } else {
    float east=smoothstep(-.08,.31,(vWorld.x+vWorld.z)/max(1.,vDepth));
    air+=vec3(.216,.219,.235)*east*(1.-.78*valley);
    haze+=.15*east*(1.-haze);
  }
  if(uHome>.001){
    // Wind-polished snow collects on shelves and in the lee of ridges.
    // World derivatives give the same slope on each rotated ground copy.
    vec3 normal=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    float shelf=smoothstep(.23,.97,abs(normal.y));
    float ripple=noise(vWorld.xz*vec2(.44,1.04)+vWorld.y*.55);
    float veil=smoothstep(.26,.87,.60*shelf+.40*ripple-.16*normal.x);
    float distanceFade=smoothstep(13.,40.,vDepth);
    float frost=(.053+.17*veil+.078*distanceFade)*uHome;
    float shade=clamp(dot(snow,vec3(.22,.64,.14)),.08,.76);
    vec3 powder=mix(vec3(.196,.259,.366),vec3(.70,.748,.79),smoothstep(.10,.52,shade+.087*shelf));
    snow=mix(snow,powder,frost);
    snow+=uHome*vec3(.008,.019,.034)*(.4+veil)*(.52+.48*distanceFade);
    air+=vec3(-.013,.008,.043)*uHome;
    haze+=uHome*(1.-haze)*distanceFade*(.094+.104*valley);
    if(uGround>.5){
      vec2 shelfDelta=vWorld.xz-vec2(-2.07,.94);
      float beam=exp(-dot(shelfDelta,shelfDelta)*.30);
      float stria=.66+.34*smoothstep(.14,.83,ripple+.22*normal.x);
      snow+=vec3(.048,.092,.14)*uEdge*beam*stria;
      snow+=vec3(.066,.041,.014)*exp(-.74*dot(vWorld.xz-vec2(-.45,3.65),vWorld.xz-vec2(-.45,3.65)));
    }
  }
  vec3 moon=snow*vec3(.37,.41,.50)+vec3(.083,.10,.13);
  color=mix(mix(snow,air,haze),mix(moon,vec3(.189,.235,.31),haze),uNight);



  if(uBuild<.91){
    float d=length(vWorld.xz);
    float radius=pow(max(0.,uBuild-.355),1.64)*119.;
    float contour=d+noise(vWorld.xz*1.64)*.86-radius;
    float front=(1.-smoothstep(-.46,.55,contour))*smoothstep(.355,.407,uBuild);
    float reveal=max(front,smoothstep(.64,.91,uBuild));
    color=mix(vec3(.514,.55,.627),color,reveal);
    color+=vec3(.35,.49,.63)*exp(-abs(contour)*5.6)*smoothstep(.36,.46,uBuild)*(1.-smoothstep(.51,.75,uBuild));
  }
  vec2 doorstep=vWorld.xz-vec2(-.24,3.25);
  color+=vec3(.145,.062,.012)*exp(-dot(doorstep,doorstep)*.75)*uGround*smoothstep(.35,.54,uBuild);
  gl_FragColor=vec4(color,1.0);
}
`,Ie=`
varying vec3 vIceNormal,vIceCoord;
varying float vTile;
varying vec3 vTransfer;
uniform vec4 uHand,uSource;
uniform float uHome;
attribute vec3 centr;
attribute vec3 rand;
attribute float emission;
uniform float uTime;
uniform float uReveal;
uniform float uExplode;
uniform float uMotion;
attribute float batchId;
uniform vec4 uBricks[4];
uniform float uEdge;
varying vec2 vUv;
varying float vEmission;
varying float vDisplacement;
varying vec3 vWorld;
mat3 rotateY(float a) { float s=sin(a),c=cos(a); return mat3(c,0,-s,0,1,0,s,0,c); }
mat3 rotateZ(float a) { float s=sin(a),c=cos(a); return mat3(c,s,0,-s,c,0,0,0,1); }
void main() {
  vUv=uv; vEmission=emission; vIceCoord=position;
  float high=smoothstep(0.25,1.7,centr.y);
  vec4 tile=batchId==44.?uBricks[0]:batchId==45.?uBricks[1]:batchId==23.?uBricks[2]:batchId==56.?uBricks[3]:vec4(0.);
  float chosen=step(.001,tile.w);
  vTile=chosen*uEdge;
  float hover=(1.-smoothstep(1.1,3.2,distance(centr,vec3(-1.3,1.6,.6))))*.16*uEdge;
  float idle=(sin(uTime*0.65+rand.x*7.0)*0.5+0.5)*0.052*uMotion;
  float displacement=((hover+idle)*(1.-chosen*uEdge)+uExplode*0.7)*high;
  vDisplacement=displacement+tile.w;
  vec3 local=position-centr;
  float mid=batchId==34.?1.:batchId==4.?-1.:0.;
  float crown=batchId==63.?-1.:batchId==64.?1.:0.;
  float tilt=mid*.41+crown*.25;
  mat3 turn=rotateY(vDisplacement*(rand.z-.5)-mid*.48*uEdge)*rotateZ(vDisplacement*(rand.x-.5)+tilt*uEdge);
  local=turn*local;
  vIceNormal=mat3(modelMatrix)*turn*normal;
  vec3 pos=local+centr*(1.0+displacement)+tile.xyz;
  pos+=vec3(mid*.69+crown*.1,crown*crown*.1,mid*.69+crown*.1)*uEdge;
  // Every vertex of a brick receives the same travelling signal, based on
  // its original layer and its projected, displaced centre.
  vec3 middle=centr*(1.+displacement)+tile.xyz+
    vec3(mid*.69+crown*.1,crown*crown*.1,mid*.69+crown*.1)*uEdge;
  vec4 projected=projectionMatrix*modelViewMatrix*vec4(middle,1.);
  vec2 diff=(projected.xy/projected.w-uHand.xy)*vec2(uHand.w,1.);
  float nearSide=smoothstep(-.5,1.6,centr.z-centr.x);
  float localHit=exp(-32.*dot(diff,diff))*nearSide*uHand.z;
  float travel=distance(centr,uSource.xyz);
  float delay=abs(centr.y-uSource.y)*.069+travel*.094;
  float relay=uSource.w<0.?0.:smoothstep(.0,.19,uSource.w-delay)*(1.-smoothstep(.27,.86,uSource.w-delay));
  float push=uSource.w<0.?0.:step(travel,.025)*smoothstep(.0,.22,uSource.w);
  vTransfer=vec3(localHit,relay*uEdge,push*uEdge);
  vWorld=(modelMatrix*vec4(pos,1.0)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
}
`,Le=`
uniform sampler2D uMap;
uniform sampler2D uExplodedMap;
uniform float uEdge;
uniform float uNight;
varying vec3 vIceNormal,vIceCoord;
varying float vTile;
varying vec3 vTransfer;
uniform vec4 uHand,uSource;
uniform float uHome;
uniform float uBuild;
uniform float uReveal;
uniform float uTime;
varying vec2 vUv;
varying float vEmission;
varying float vDisplacement;
varying vec3 vWorld;
void main() {
  vec3 color=mix(texture2D(uMap,vUv).rgb,texture2D(uExplodedMap,vUv).rgb,clamp(vDisplacement*5.0,0.0,1.0));
  vec3 N=normalize(vIceNormal);
  vec3 V=normalize(cameraPosition-vWorld);
  float lit=smoothstep(-.13,.92,dot(N,vec3(.83,.55,.07)));
  float rim=1.-clamp(abs(dot(N,V)),0.,1.);
  float wash=.5+.5*sin(dot(vIceCoord,vec3(1.3,3.5,1.8))+sin(vIceCoord.x*3.));
  float shell=smoothstep(.1,.99,vEmission);
  float high=smoothstep(-.3,1.34,vIceCoord.y);
  float gap=smoothstep(.04,.29,vDisplacement);
  vec3 ice=color*vec3(.82,.798,.785)*(.9+.22*lit)/(1.+.44*color.g);
  ice+=vec3(.062,.060,.064)*(.68+.32*wash)+vec3(.087,.091,.097)*lit;
  ice*=1.034-.043*high;
  ice+=vec3(.12,.14,.16)*rim*rim*(.12+.88*lit);
  ice+=vec3(.046,.045,.052)*(.98-.32*high);
  float inside=1.-smoothstep(-.14,1.02,dot(N,vIceCoord-vec3(0.,1.,0.)));
  float light=shell*shell*(.003+.176*high+.175*lit);
  float port=smoothstep(1.78,2.6,vIceCoord.z)*(1.-smoothstep(1.35,1.95,vIceCoord.y));
  float core=1.-smoothstep(.55,2.74,abs(vIceCoord.x+vIceCoord.z+.5));
  float pulse=uEdge*(1.-.84*port);
  ice+=vec3(.52,.58,.665)*light;
  ice+=vec3(.143,.163,.218)*inside*core*high;
  ice+=vec3(.042,.043,.046)*lit;
  ice+=pulse*(vec3(.035,.045,.06)*(1.-.69*high)+vec3(.19,.24,.36)*max(inside,shell*shell)*(.17+.38*high+.35*gap)*(.15+.93*core));
  ice+=vec3(.031,.034,.039)*pulse*(1.-high);
  ice+=vec3(.060,.074,.098)*vTile;
  ice+=vec3(.082,.088,.099)*uNight;
  ice/=1.+(.68+.22*uEdge)*max(0.,ice.g-.62);
  color=mix(ice,ice*vec3(.64,.69,.79)+vec3(.033,.064,.091)*shell,uNight);




  if(uHome>.001){
    // Treat the concave interior and the convex outside differently.
    // The ice picks up the cold roof opening, warmer doorway and snow below.
    vec3 radius=vIceCoord-vec3(0.,.61,-.72);
    float facing=dot(N,normalize(radius));
    float back=(1.-smoothstep(-.83,-.18,facing))*(1.-port);
    float level=clamp(vIceCoord.y*.28+.11,0.,1.);
    vec3 R=reflect(-V,N);
    vec3 T=refract(-V,N,.764);
    float leak=dot(R,vec3(-.44,.84,.31));
    float sky=.5+.5*R.y;
    float band=exp(-abs(leak-.68)*8.);
    float snowLight=smoothstep(.16,.92,-R.y);
    float thin=smoothstep(.41,1.03,vEmission);
    float fleck=clamp(dot(color,vec3(.32,.55,.13)),0.,1.);
    float rough=.54+.46*wash;
    float edge=pow(rim,2.)*(.19+.81*smoothstep(.0,.83,sky+.24*R.x));
    float glint=smoothstep(.45,.97,leak)*edge;
    float hot=.54*vTransfer.x+.33*vTransfer.y+.42*vTransfer.z;
    vec3 cold=vec3(.49,.784,1.);
    vec3 peach=vec3(1.,.73,.49);
    vec3 outer=ice*vec3(.991,1.04,1.085);
    outer*=1.-.15*thin*(1.-lit)*(.7+.3*high);
    outer+=vec3(.005,.018,.031)*(.35+.65*high)*(.48+.52*wash);
    outer+=cold*(.078*band*rough+.23*glint+.046*edge)*(.33+.67*thin);
    outer+=mix(peach,cold,.56)*snowLight*(.043+.112*gap)*(.45+.55*rough);
    outer+=peach*lit*(.032+.046*port)*(.38+.62*wash);
    // Internal parallax is evaluated in the volume, not along the seams.
    vec3 q=vIceCoord+T*(.38+.34*thin);
    float streak=sin(dot(q,vec3(3.4,2.25,2.6))+.56*sin(q.y*6.+q.x));
    float strata=.5+.5*streak;
    float arch=exp(-.60*(q.y-1.65)*(q.y-1.65)-.39*(q.x+q.z+.12)*(q.x+q.z+.12));
    float aperture=exp(-.66*dot(q-vec3(1.52,1.60,-1.47),q-vec3(1.52,1.60,-1.47)));
    float caustic=.5+.5*sin(4.4*q.y-3.6*q.x+.72*sin(q.z*4.));
    vec3 inner=vec3(.122,.154,.218)+vec3(.27,.315,.377)*fleck;
    inner+=vec3(.10,.155,.21)*(.29+.71*arch)*(.39+.61*strata);
    inner+=cold*(.085*thin+.08*edge+.069*band+.071*caustic*rough);
    inner+=pulse*(vec3(.34,.42,.54)*aperture+vec3(.17,.248,.303)*arch*(.36+.64*level));
    inner+=peach*.129*(1.-level)*(.4+caustic*.6);
    // A soft occlusion lobe breaks up the high albedo of the far wall.
    // Cool light falls through the upper gap, grazing a few courses only.
    float slot=dot(q,vec3(.68,.42,.68))-.52+.05*streak;
    float shaft=exp(-slot*slot*3.7)*smoothstep(.28,1.87,q.y);
    float echo=exp(-abs(slot+.77)*10.)*(.33+.67*rough);
    float grain=.37+.63*smoothstep(.13,.75,fleck);
    inner*=vec3(.39,.47,.57)*(.6+.24*thin+.12*strata+.14*caustic);
    inner+=vec3(.307,.342,.375)*(shaft+.35*echo)*(.58+.42*rough);
    inner+=vec3(.058,.082,.102)*grain*(.52+.48*shaft);
    outer*=1.-pulse*(.19*gap+.14*thin+.049*high);
    outer+=vec3(.033,.060,.090)*gap*(.28+.72*strata)*smoothstep(.14,.65,abs(R.y));
    vec3 iceBody=mix(outer,inner,back*mix(.39,1.,uEdge));
    iceBody+=cold*gap*(.018+.083*rough*strata+.094*edge)*thin;
    iceBody+=vec3(.52,.825,1.)*hot*(.042+.055*strata+.056*band+.074*edge+.067*thin*caustic);
    iceBody+=vec3(.054,.071,.098)*vTransfer.y*back;
    float sideDepth=smoothstep(.33,.9,abs(N.y))*(1.-back);
    float bounce=.4+.6*strata;
    iceBody*=1.-.31*sideDepth*pulse*(1.-.71*bounce);
    // Broad faces keep their midtones while light reaches the bevel first.
    iceBody+=cold*hot*(.094*edge+.056*band+.062*thin*thin*strata);
    iceBody-=vec3(.038,.037,.031)*pulse*gap*(1.-back)*(.6+.4*wash);
    iceBody*=1.-.078*port;
    // A soft shoulder keeps blue channels and texture in exposed facets.
    vec3 white=max(iceBody-.48,vec3(0.));
    iceBody=min(iceBody,vec3(.48))+white/(1.+1.81*white);
    color=mix(color,iceBody,uHome);
  }

  if(uBuild<.59){
    float face=4.7-(uBuild-.226)*16.6;
    float brush=vWorld.y-face+.17*sin(3.*vWorld.z+vWorld.x)+.27*shell;
    // One-pixel isolines of the actual baked seam and curved brick normals.
    float turn=dot(N,V);
    float contour=1.-smoothstep(.06,.86,abs(turn-.41)/max(.001,fwidth(turn)));
    float seam=1.-smoothstep(.08,.82,abs(vEmission-.925)/max(.0001,fwidth(vEmission)));
    float dash=fract(dot(vIceCoord,vec3(3.4,2.7,2.8)));
    float pen=uBuild*11.-.43*length(vIceCoord.xz)-.14*(4.-vIceCoord.y)-.43;
    if(pen<0.)discard;
    float ink=(.39*contour+.47*seam)*(.38+.62*smoothstep(.1,.27,dash));
    vec3 chalk=vec3(.514,.55,.627)+vec3(.94,.98,1.)*ink*smoothstep(.0,.18,pen);
    color=mix(chalk,color,smoothstep(-.10,.12,brush));
    color+=vec3(.76,.9,1.)*exp(-abs(brush)*9.)*(.74+.56*rim);
  }
  vec3 door=vWorld-vec3(0.,.52,2.77);
  color+=vec3(.36,.14,.022)*exp(-dot(door,door)*.92)*(.4+.6*shell)*smoothstep(.42,.55,uBuild);
  gl_FragColor=vec4(color,1.0);
}
`;function Re(e,t=!1){let n=new m(new w(700,16,12),new T({uniforms:{uBuild:{value:1},uDark:{value:+!!t}},vertexShader:`varying vec3 vPos; void main(){ vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vPos; uniform float uDark,uBuild; void main(){ float f=clamp(vPos.y/600.0+0.35+vPos.x/1800.0,0.0,1.0); vec3 color=mix(vec3(0.31,0.34,0.40),vec3(0.66,0.70,0.77),f); color=mix(color,${t?`mix(vec3(.001,.003,.011),vec3(.016,.036,.09),1.-f)`:`mix(vec3(.089,.117,.174),vec3(.223,.267,.342),1.-smoothstep(.01,.27,normalize(vPos).y))`},uDark);
 vec2 grid=normalize(vPos).xy*130.;
 vec2 id=floor(grid);float h=fract(sin(dot(id,vec2(12.93,78.23)))*43758.54);
 vec2 d=fract(grid)-vec2(.2+.6*fract(h*12.),.2+.6*fract(h*37.));
 color+=vec3(.65,.8,1.)*uDark*step(.895,h)*(1.-smoothstep(.0,.12,length(d))); gl_FragColor=vec4(mix(vec3(.514,.55,.627),color,smoothstep(.66,.91,uBuild)),1.0); }`,side:1,depthWrite:!1}));return n.renderOrder=-10,e.add(n),n}function ze(e,t,n){let r=new N,i=new Float32Array(e*3),a=new Float32Array(e);for(let r=0;r<e;r++)i.set([(Math.random()-.5)*t,Math.random()*n,(Math.random()-.5)*t],r*3),a[r]=Math.random();r.setAttribute(`position`,new F(i,3)),r.setAttribute(`aSeed`,new F(a,1));let o=new T({uniforms:{uTime:{value:0},uExtent:{value:t},uHeight:{value:n},uAlpha:{value:.45},uSize:{value:2.4},uMotion:{value:1}},vertexShader:`attribute float aSeed; uniform float uTime,uExtent,uHeight,uSize,uMotion; varying float vAlpha; void main(){ vec3 p=position; float t=uTime*uMotion; p.x=mod(p.x+t*(0.45+aSeed),uExtent)-uExtent*0.5; p.y=mod(p.y-t*(0.3+aSeed*0.35),uHeight); p.z+=sin(t*0.3+aSeed*40.0)*0.4; vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(uSize*15.0/-mv.z,0.7,4.5); vAlpha=0.35+aSeed*0.65; }`,fragmentShader:`uniform float uAlpha; varying float vAlpha; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.1,d)*uAlpha*vAlpha; gl_FragColor=vec4(0.82,0.9,1.0,a); }`,transparent:!0,depthWrite:!1});return new S(r,o)}function Be(e,t,r=.2){return new m(new n(e,t),new T({uniforms:{uTime:{value:0},uOpacity:{value:r}},vertexShader:`varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUv; uniform float uTime,uOpacity; ${K} void main(){float n=fbm(vUv*vec2(6.,2.)+vec2(uTime*0.07,0.)); float a=pow(n,2.)*sin(vUv.x*3.14159)*sin(vUv.y*3.14159)*uOpacity;gl_FragColor=vec4(0.7,0.77,0.86,a);}`,transparent:!0,depthWrite:!1}))}function Ve(e){e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())})}var q=(e,t,n)=>p.smoothstep(n,e,t),He=class{scene=new I;camera=new v(30,1,.1,900);guide=new Ae;igloo;snow=ze(1800,48,18);mist=[Be(28,4,.5),Be(24,3,.45)];dome=Re(this.scene);materials=[];spill={value:0};eased=0;air={value:0};hand=new A;touch=matchMedia(`(hover: none), (pointer: coarse)`);stillFor=0;look=new _;previous=new _;physical=new _;brickAt(e,t){return!this.tracking||this.guide.hit(e,t)?-1:this.notes.hit((1+e)*innerWidth/2,(1-t)*innerHeight/2)}notes=new je;arc=new e(0,1,0);tracking=!1;cameraTarget=new e(0,1.1,0);reveal={value:0};horizon;landing=new e;wire;build={value:0};finishIntro(){this.build.value=this.reveal.value=1}startTime=0;async init(e,t){let[n,r,i,a,o,s,c,l]=await Promise.all([e.geometry(`ground.drc`),e.geometry(`mountain.drc`),e.geometry(`igloo.drc`),e.texture(`igloo/ground_color.ktx2`),e.texture(`igloo/ground_sansigloo_color.ktx2`),e.texture(`igloo/mountain_color.ktx2`),e.texture(`igloo/igloo_color.ktx2`),e.texture(`igloo/igloo_exploded_color.ktx2`),this.guide.init(this.scene)]),u=(e,t,n)=>{let r=new T({uniforms:{uHome:this.air,uMap:{value:e},uNight:{value:0},uBuild:this.build,uFog:{value:t},uEdge:this.spill,uTime:{value:0},uGround:{value:n}},vertexShader:Pe,fragmentShader:Fe});return this.materials.push(r),r};this.horizon=Ue(this.scene,n,this.build),this.scene.add(new m(n,u(a,.25,1)));let d=u(o,.55,1);for(let e of[{p:[-3.76,-.58,12.5],s:[.6,.6,.6],r:[-5.1,0,0]},{p:[-17.63,-.01,2],s:[1,1,1],r:[2.7,.8,0]},{p:[3.12,-.75,-1.02],s:[1.5,.66,1.5],r:[0,0,0]},{p:[6,.16,15.78],s:[1,1,1],r:[1.1,0,7]},{p:[16.06,.34,4],s:[1,1,1],r:[0,0,0]}]){let t=new m(n,d);t.position.fromArray(e.p),t.scale.fromArray(e.s),t.rotation.set(...e.r.map(p.degToRad)),this.scene.add(t)}let f=u(s,1.4,0);for(let e of[{p:[59.53,-1,-11.84],s:[4,3.14,4],r:[4.1,-42.8,5]},{p:[1,-2.21,-23],s:[2,2,2],r:[3.5,30,0]},{p:[75,0,-90],s:[8,8,8],r:[3.2,-16.7,-2.6]},{p:[250,11.33,-133],s:[10,10,10],r:[13.2,20,5]},{p:[-25.22,-1.59,-53.05],s:[2.5,2.5,2.5],r:[3.5,25,0]}]){let t=new m(r,f);t.position.fromArray(e.p),t.scale.fromArray(e.s),t.rotation.set(...e.r.map(p.degToRad)),this.scene.add(t)}this.igloo=new m(i,new T({uniforms:{uHome:this.air,uHand:{value:this.hand},uSource:{value:this.notes.source},uMap:{value:c},uExplodedMap:{value:l},uNight:this.dome.material.uniforms.uDark,uEdge:this.spill,uTime:{value:0},uBuild:this.build,uReveal:this.reveal,uExplode:{value:0},uMotion:{value:1},uBricks:{value:this.notes.offsets}},vertexShader:Ie,fragmentShader:Le})),this.igloo.frustumCulled=!1,this.scene.add(this.igloo),this.wire=new m(i,new T({uniforms:this.igloo.material.uniforms,vertexShader:Ie,fragmentShader:`uniform float uBuild; varying vec3 vWorld,vIceCoord,vIceNormal;
        void main(){
          float d=length(vIceCoord.xz);
          float t=uBuild*13.-.42*d-.10*(4.-vIceCoord.y)-.36;
          float pen=smoothstep(-.03,.11,t)*(1.-smoothstep(.10,1.86,t));
          float dash=fract(dot(vIceCoord,vec3(2.1,3.4,1.8)));
          float facing=abs(dot(normalize(cameraPosition-vWorld),normalize(vIceNormal)));
          gl_FragColor=vec4(.79,.84,.92,pen*(.035+.085*step(.67,dash))*(.65+.35*facing));
        }`,wireframe:!0,transparent:!0,depthWrite:!1})),this.scene.add(this.wire),this.notes.attach(i,t),this.scene.add(this.snow),this.mist[0].position.set(-4,1.3,-8),this.mist[1].position.set(10,.9,-3),this.mist[1].rotation.y=-.4,this.scene.add(...this.mist),this.resize(innerWidth/innerHeight)}enter(e){this.startTime=performance.now()/1e3,(e||location.hash||scrollY>0)&&this.finishIntro()}update(e,t,n,r,i){let a=+!i;(i||n>.001)&&this.finishIntro();let o=this.build.value=Math.max(this.build.value,Math.min(1,(e-this.startTime)/3.12));this.reveal.value=p.smootherstep(o,.14,1),this.snow.material.uniforms.uAlpha.value=.45*p.smoothstep(o,.53,.87),this.mist.forEach(e=>e.visible=o>.65);let s=p.smoothstep(n,.08,.9);this.dome.material.uniforms.uDark.value=s,this.dome.material.uniforms.uBuild.value=o,this.materials.forEach(t=>{t.uniforms.uTime.value=e*a,t.uniforms.uNight.value=s}),this.igloo.material.uniforms.uTime.value=e*a,this.igloo.material.uniforms.uMotion.value=a,this.igloo.material.uniforms.uExplode.value=n**2*.9*a*(1-p.smoothstep(n,.43,.72)),this.air.value=p.smoothstep(o,.71,.97)*(1-p.smoothstep(n,.24,.62));let c=(1-this.reveal.value)*a,l=1-p.smoothstep(n,.04,.84),u=this.physical.x*this.camera.aspect+.105,d=this.physical.y-.04,f=this.tracking&&!i&&!this.touch.matches&&this.camera.aspect>.8&&this.reveal.value>.97&&!this.guide.hit(this.physical.x,this.physical.y),m=f&&(Math.hypot(u/.503,d/.454)<1||this.brickAt(this.physical.x,this.physical.y)>=0);this.eased+=(+!!m-this.eased)*(1-Math.exp(-t*(m?5:9))),(i||n>.38||this.eased<.001)&&(this.eased=0);let h=this.spill.value=this.eased*(1-p.smoothstep(n,0,.38));this.camera.position.set(-13.25-n*2+r.x*.45*a,3.7-1.22*l+c*16.2+n*3-r.y*.25*a,13.25+n*3),this.cameraTarget.set(0,1.1+l*.12+n*2.5,0),this.camera.position.z+=c*4.6,this.camera.position.applyAxisAngle(this.arc,h*(.061+.073*p.clamp(r.x*this.camera.aspect+.105,-.45,.45))),this.camera.position.multiplyScalar(1+h*.033),this.cameraTarget.y-=h*.16;let g=1-p.smoothstep(this.camera.aspect,.48,.85);this.cameraTarget.z+=g*.72;let _=n*.24,v=a*p.smoothstep(_,.061,.163),y=a*p.smoothstep(_,.092,.222);this.camera.position.x*=1-.44*v,this.camera.position.y+=(2.34-this.camera.position.y)*p.smoothstep(_,.07,.193)*a,this.camera.position.z+=(11.6-this.camera.position.z)*y,this.cameraTarget.lerp(this.landing.set(0,1.25,1.84),a*p.smoothstep(_,.068,.184)),this.camera.lookAt(this.cameraTarget),this.horizon(o);let b=(this.touch.matches||this.camera.aspect<=.8||i)&&o>.986&&n<.17;this.notes.update(this.camera,e,h,r.x,r.y,t,b,i),this.hand.set(r.x,r.y,h,this.camera.aspect),this.notes.selected<0&&(this.notes.source.w=-1);let x=this.notes.target();this.physical.distanceToSquared(this.previous)>14e-6?(this.previous.copy(this.physical),this.stillFor=0):this.stillFor+=t;let S=f&&n<.27&&o>.94?m?1:1-p.smoothstep(this.stillFor,1.25,2.3):0;this.look.copy(this.physical),x&&this.look.set(x.x*2/innerWidth-1,1-x.y*2/innerHeight),this.guide.update(e,t,n,r,i,this.camera,o,this.look,S),this.snow.material.uniforms.uTime.value=e,this.snow.material.uniforms.uMotion.value=a,this.mist.forEach(t=>t.material.uniforms.uTime.value=e*a),this.wire.visible=o<.36}resize(e){this.camera.aspect=e,this.camera.zoom=Math.min(.97,e*1.28),this.camera.updateProjectionMatrix()}dispose(){this.notes.dispose(),this.guide.dispose(),Ve(this.scene)}};function Ue(t,n,r){let i=n.getAttribute(`position`),a=n.index,o=3207,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=[],l=[],u=new e,d=new e,f=new Set,p=a?.count??i.count;for(let e=0;e<p;e+=3)if(!(s()>.46))for(let t=0;t<3;t++){let n=e+t,r=e+(t+1)%3,o=a?a.getX(n):n,p=a?a.getX(r):r,m=Math.min(o,p)*i.count+Math.max(o,p);if(f.has(m))continue;f.add(m),u.fromBufferAttribute(i,o),d.fromBufferAttribute(i,p);let h=u.distanceTo(d);if(h<.26||h>2.38||Math.hypot(u.x,u.z)<2.74||s()>.72)continue;let g=s()**2,_=s();c.push(u.x,u.y,u.z,d.x,d.y,d.z),l.push(0,g,_,1,g,_)}let m=new N;m.setAttribute(`position`,new y(c,3)),m.setAttribute(`pen`,new y(l,3));let h=new re(m,new T({uniforms:{uBuild:r},transparent:!0,depthWrite:!1,vertexShader:`uniform float uBuild; attribute vec3 pen;
      varying vec3 p; varying float r;
      void main(){
        p=pen;
        vec3 v=position;
        r=length(v.xz);
        v.y+=(1.-smoothstep(.17,.72,uBuild))*(.76+.47*sin(v.x*1.61+v.z*.86)+.31*cos(v.z*1.47));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
      }`,fragmentShader:`uniform float uBuild;varying vec3 p;varying float r;
      void main(){
        float lead=52.*uBuild-r-1.4-2.8*p.z;
        float pen=lead-p.x*.86;
        float fade=smoothstep(0.,.11,pen)*(1.-smoothstep(.37,.73,uBuild));
        fade*=1.-smoothstep(7.+p.z*5.,18.+p.z*6.,lead);
        float point=1.-smoothstep(.0,.065,min(p.x,1.-p.x));
        float dash=step(.39,fract(p.x*14.+p.z));
        float ink=(.12+.55*p.y)*mix(dash,1.,step(.48,p.z))+.4*point+.62*(1.-smoothstep(.06,.42,pen));
        gl_FragColor=vec4(.93,.975,1.,min(1.,ink*fade));
      }`}));return h.frustumCulled=!1,t.add(h),e=>{h.visible=e<.73}}function We(t){let n=t.getObjectByName(`Pipi`);if(!n)return;let r=n.clone();r.position.setScalar(0),r.scale.setScalar(1),r.rotation.set(0,0,0),r.updateMatrixWorld(!0);let i=r.getObjectByName(`Head`),a=r.getObjectByName(`ArmL`);if(!i||!a)return;let s=[r,i,a],c=[[],[],[]];if(r.traverse(t=>{if(!(t instanceof m)||t.material.transparent||!t.geometry.attributes.color)return;let n=t;for(;n.parent&&!s.includes(n);)n=n.parent;let r=s.indexOf(n),i=new e().setFromMatrixPosition(n.matrixWorld),a=t.geometry.clone().applyMatrix4(t.matrixWorld).translate(-i.x,-i.y,-i.z);if(t.parent?.name===`Scarf`&&t.material.emissive?.r>.1){a.computeBoundingBox();let t=a.boundingBox.getCenter(new e);a.translate(-t.x,-t.y,0).scale(1.27,1.27,1).translate(t.x,t.y,.031);let n=a.attributes.color;for(let e=0;e<n.count;e++){let t=n.getZ(e)<.5;n.setXYZ(e,t?.92:.73,t?.43:.76,t?.045:.81)}}c[r].push(a)}),c.some(e=>!e.length)){c.flat().forEach(e=>e.dispose());return}let l=new L,u=new o({vertexColors:!0,roughness:.63,metalness:.04,envMapIntensity:.68});u.color.setRGB(1.42,1.36,1.31),u.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.29;`)};let d=c.map((e,t)=>{let n=new m(P(e),u);return n.position.setFromMatrixPosition(s[t].matrixWorld),l.add(n),e.forEach(e=>e.dispose()),n});return{root:l,height:new j().setFromObject(l).getSize(new e).y,update(e,t){let n=t?.73:(.5+.5*Math.cos(1.58*e))**2;d[1].rotation.z=-.025-.19*n,d[1].rotation.y=-.13+.11*n,d[2].rotation.z=.17+n*(1.77+(t?0:.32*Math.sin(e*8)))},dispose(){d.forEach(e=>e.geometry.dispose()),u.dispose()}}}var J=Math.PI,Y=11258083,X=16758378,Ge=2443888,Ke=16774107;function Z(e,t=.68,n=.26){let r=[];function i(e,n,i=0,a=0,o=0){let s=e.index?e.toNonIndexed():e,c=new M(n).multiplyScalar(t<.4?.49:.83),l=s.attributes.position.count,u=new Float32Array(l*3);for(let e=0;e<l;e++)c.toArray(u,e*3);s.setAttribute(`color`,new F(u,3)),r.push(s.translate(i,a,o)),s!==e&&e.dispose()}function a(){let i=P(r);r.forEach(e=>e.dispose());let a=new m(i,new o({vertexColors:!0,metalness:t,roughness:n,envMapIntensity:.83}));return e.add(a),a}return{add:i,finish:a}}var Q=(e,t)=>new ee(e,t,10,64),qe=e=>new w(e,20,14),$=(e,t,n,r=.018)=>new ae(e,t,n,2,r);function Je(e){let t=Z(e);t.add(Q(.685,.034),Y);for(let e of[-.61,.61])t.add(new E(.073,.073,.14,24),X,0,e);t.finish();let n=new L;e.add(n);let r=Z(n);r.add(Q(.555,.026),X),r.add(new E(.034,.034,1.16,24),Y);for(let e=0;e<3;e++){let t=2*J*e/3+.27;r.add(qe(.074),Ke,.554*Math.cos(t),.554*Math.sin(t))}r.finish();let a=Z(n,.74,.21);a.add(new i([[0,-.39],[.062,-.35],[.082,-.21],[.19,-.145],[.37,-.1],[.4,-.07],[.4,.07],[.37,.1],[.19,.145],[.082,.21],[.062,.35],[0,.39]].map(([e,t])=>new _(e,t)),64),Y),a.add(new E(.405,.405,.088,64),Ge);for(let e=0;e<12;e++){let t=e*J/6;a.add(new ce(e%3?.016:.045,.064,.012).rotateY(t),X,.406*Math.sin(t),0,.406*Math.cos(t))}for(let e of[-.154,.154])a.add(Q(.18,.019).rotateX(J/2),X,0,e);let o=a.finish();return t=>{e.rotation.set(.32+.15*Math.sin(.7*t),.42+.16*Math.cos(.45*t),-.48+.09*Math.sin(.92*t),`ZXY`),n.rotation.y=-.98+.52*Math.sin(.76*t),o.rotation.y=2.2*t}}function Ye(e){let t=[3505059,16763531,13759743].map((t,n)=>{let r=Z(e,.32,.35);r.add($(1.07,.048,.71),t),r.add($(.32,.046,.17,.022),t,(n-1)*.34,0,-.402),r.add($(.93,.018,.575,.007),Ke,0,.029,.012);for(let e=0;e<4;e++){let t=[.29,.685,.56,.61][e];r.add(new ce(t,.006,e?.025:.046),e?6455452:Ge,t*.5-.388,.04,e*.1-.16)}return r.add($(.15,.02,.16,.009),X,.354,.05,-.179),r.finish()});return e.rotation.set(.29,-.45,-.08,`ZXY`),e=>t.forEach((t,n)=>{let r=.5-.5*Math.cos(1.25*e+.3*n+1.35);t.position.set((n-1)*.05,(n-1)*(.285+.115*r),n===1?.2*r:0),t.rotation.y=(n-1)*.085*r})}function Xe(e,t){let n=Z(e,.56,.29);for(let e of[-.415,.415]){for(let t of[-.055,.055])n.add($(1.34,.045,.085),Y,0,e+t);for(let t=-6;t<=6;t++)n.add(new ce(.047,.085,.08),Y,t*.106,e)}for(let e of[-.645,.645])n.add($(.059,.8,.082),X,e);let r=n.finish(),i=r.geometry.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e);i.setZ(e,i.getZ(e)+.44*t*t-.11)}if(r.geometry.computeVertexNormals(),t)r.scale.set(.81,1.37,1),r.position.y=.02,t.root.scale.multiplyScalar(.85/t.height),t.root.position.set(.015,-.467,.045),e.add(t.root);else{let t=Z(e);t.add($(.59,.29,.31,.047),Ge,-.07,-.117),t.add(new E(.16,.083,.18,32).rotateZ(-J/2),X,.31,-.116),t.add(new E(.138,.138,.017,32).rotateZ(-J/2),1124416,.404,-.116),t.add(Q(.117,.009).rotateY(J/2),Y,.415,-.116),t.add(qe(.097).scale(.41,1,1),4294818,.412,-.116),t.add($(.48,.223,.023),4748957,-.07,-.116,.16),t.add($(.136,.041,.026),X,-.152,-.067,.17);for(let e=0;e<4;e++)t.add($(.015,.104,.015,.005),Y,.016+e*.033,-.12,.18);t.add($(.255,.065,.17),Y,-.076,-.29),t.finish();let n=[-.232,.094].map(t=>{let n=Z(e);n.add(Q(.133,.022),Ke),n.add(Q(.133,.017),X,0,0,-.096),n.add(new E(.05,.05,.078,24).rotateX(J/2),X);for(let e=0;e<3;e++)n.add(new ce(.265,.018,.035).rotateZ(e*J/3),Y);let r=n.finish();return r.position.set(t,.178,.056),r});return t=>{e.rotation.set(.05,-.41+.15*Math.sin(.64*t),.18),n.forEach(e=>e.rotation.z=-.9*t)}}return t=>e.rotation.set(.05,.18+.13*Math.sin(.64*t),.14)}function Ze(e){let t=new g({color:15588077,metalness:.65,roughness:.2,iridescence:1,iridescenceIOR:1.95,iridescenceThicknessRange:[190,420],clearcoat:.68,clearcoatRoughness:.12});t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float mu=abs(dot(normalize(vNormal), normalize(vViewPosition)));
      float phase=7.5*mu+1.8*vViewPosition.y;
      diffuseColor.rgb*=.74+.26*cos(phase+vec3(0.,2.094,4.188));
    `)};let n=Array.from({length:49},(e,t)=>{let n=J*t/48;return new _(.399*Math.sin(n)*(1+.43*Math.cos(n))*(1-.34*n/J),-.5*Math.cos(n)+.22*(n/J)**8)}),r=new m(new i(n,64),t);r.position.y=.062,e.add(r);let a=Array.from({length:3},(t,n)=>{let r=new m(new E(.55-.069*n,.55-.069*n,.034,6),new g({color:[6600894,12224723,16691320][n],metalness:.58,roughness:.26,iridescence:1,iridescenceIOR:1.7,iridescenceThicknessRange:[180,280+n*120]}));return e.add(r),r});return e.rotation.set(.18,-.18,-.29,`ZXY`),e=>{let n=.5+.5*Math.sin(.89*e);r.position.y=.074+.059*n,t.iridescenceThicknessRange[1]=315+135*n,a.forEach((e,t)=>{e.position.y=-.477-t*(.061+.049*n),e.rotation.y=.23*t+.34*n})}}function Qe(e,t){let n=new L;n.name=[`gyroscope`,`version-stack`,`film-gate`,`nacre`][e];let r=t?.root.position.clone(),i=t?.root.scale.clone(),a=[Je,Ye,Xe,Ze][e](n,t);n.scale.setScalar([.87,.91,t?1.01:.86,.94][e]),n.position.x=e%2==0?-.055:.015;let o=(n,r)=>{a(r?0:n),e===2&&t?.update?.(r?0:n,r)};return o(0,!0),{root:n,update:o,dispose(){e===2&&t&&i&&(n.remove(t.root),t.root.scale.copy(i),t.root.position.copy(r),t.dispose?.()),n.traverse(e=>{e instanceof m&&(e.geometry.dispose(),e.material.dispose())}),n.removeFromParent()}}}var $e=`
varying vec3 crystalP;
float grainAt(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float vein(vec2 p) {
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(grainAt(i),grainAt(i+vec2(1.,0.)),f.x),
             mix(grainAt(i+vec2(0.,1.)),grainAt(i+1.),f.x),f.y);
}
`;function et(t,n,r,i){let a=new m(n,new T({side:1,blending:2,depthWrite:!1,vertexShader:`varying vec3 crystalP;varying vec3 n;
    void main(){crystalP=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${$e}varying vec3 n;
    void main(){
      vec2 p=crystalP.xy+crystalP.z*vec2(.41,-.31);
      float cloud=vein(p*4.)*.65+vein(p*15.)*.35;
      float edge=1.-abs(normalize(n).z);
      float light=(.009+.065*edge+.052*cloud)*(.66+.34*(1.-smoothstep(-.8,.3,crystalP.y)));
      gl_FragColor=vec4(vec3(.62,.82,1.)*light,1.);
    }`}));a.renderOrder=-5,t.add(a);let o={value:1},s={value:new e};r.ior=1.307,r.clearcoat=.3,r.clearcoatRoughness=.155,r.normalScale.setScalar(.55),r.customProgramCacheKey=()=>`crystal-v3`,r.onBeforeCompile=e=>{e.uniforms.scan=o,e.uniforms.uContact=s,e.uniforms.uPearl={value:+(i===3)},e.uniforms.isActor={value:+(i===2)},e.vertexShader=`varying vec3 crystalP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 crystalP=position;`);let t=u.transmission_fragment.replace(`material.thickness = thickness;`,`
        material.thickness = thickness * mix(.81,1.39,iceMist) * (1.-.58*clearFace) * (1.-.21*lens);
        material.roughness = mix(material.roughness+.185*iceMist,.026,clearFace);
        material.transmission = mix(material.transmission,.986,max(clearFace,lens*.76));
      `).replace(`inverseTransformDirection( normal, viewMatrix )`,`inverseTransformDirection( wetNormal, viewMatrix )`);e.fragmentShader=$e+`uniform vec3 uContact;uniform float uPearl,isActor,scan;
`+e.fragmentShader.replace(`#include <transmission_fragment>`,`
        vec2 slab=crystalP.xy+crystalP.z*vec2(.19,-.18);
        float rind=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float veinField=vein(slab*5.)*.66+vein(slab*18.)*.34;
        float grain=grainAt(floor(slab*167.));
        float lip=smoothstep(.25,1.1,length(crystalP.xy*vec2(1.3,.98)));
        float frost=smoothstep(.29,.90,veinField+lip*.24-.13*crystalP.y+.34*rind);
        float clearFace=isActor*(1.-smoothstep(.25,.54,length(crystalP.xy*vec2(1.,.82)-vec2(.035,.0))));
        float iceMist=clamp(.075+.42*frost+.275*lip+.24*rind,0.,1.)*(1.-clearFace);
        // View-space distance from the real surface to the contact ray.
        // Distort only the volume lookup. Ease off on the face and pearl.
        vec2 delta=-vViewPosition.xy-vViewPosition.z*uContact.xy;
        vec2 facet=delta+vec2(veinField-.48,frost-.52)*.068;
        float dist=dot(facet,facet);
        float nacre=uPearl*(1.-smoothstep(.18,.59,length(crystalP.xy*vec2(1.,.76))));
        float shield=1.-.96*clearFace-.79*nacre;
        float lens=uContact.z*shield*(1.-smoothstep(.004,.21,dist));
        vec3 wetNormal=normalize(normal+vec3(facet*.46+vec2(.062,-.034)*(veinField-.5),0.)*lens);
        iceMist*=1.-.76*lens;
        ${t}
        float facetLine=abs(dot(facet,vec2(.82,.572))+.21*dist+.048*(veinField-.5));
        float strip=exp(-facetLine*39.)*(.32+.34*veinField+.23*rind);
        float rimLight=exp(-abs(dist-.084)*79.)*(.03+.23*rind+.15*frost)*smoothstep(-.28,.22,facet.y-facet.x);
        float sparkle=smoothstep(.925,.997,grain)*(.27+.38*rind);
        totalDiffuse+=vec3(.49,.81,1.1)*lens*(.049+strip+rimLight+sparkle);
        totalDiffuse+=vec3(.04,.1,.16)*uContact.z*rind*rind*(.5+.5*frost);

        float fleck=smoothstep(.84,.99,grain);
        float cursor=abs(crystalP.y+crystalP.x*.31+.13*veinField-mix(1.99,-1.99,scan));
        float glint=(1.-smoothstep(.008,.18,cursor))*(.09+.24*fleck+.24*rind);
        totalDiffuse+=vec3(.62,.82,1.)*glint;
        float scatter=.012+.042*frost*frost+fleck*.128;
        totalDiffuse*=1.-.14*iceMist;
        totalDiffuse+=vec3(.63,.81,1.)*iceMist*scatter;
      `)};let c=n.attributes.position,l=[],d=[],f=new e,p=new e,g=-1/0;for(let e=0;e<c.count;e++){let t=-c.getX(e)-2.6*Math.abs(c.getY(e)-.49)+.25*c.getZ(e);t>g&&(g=t,f.fromBufferAttribute(c,e))}for(let t of[-1,1]){let n=t<0?-.38:.29,r=new e,i=-1/0;for(let e=0;e<c.count;e++){let a=t*c.getX(e)-2.4*Math.abs(c.getY(e)-n)+.16*c.getZ(e);a>i&&(i=a,r.fromBufferAttribute(c,e))}t>0&&p.copy(r);function a(e,n,i,a,o){l.push(r.x+e*t,r.y+n*t,r.z+.02,r.x+i*t,r.y+a*t,r.z+.02),d.push(o*.8,o*.92,o,o*.8,o*.92,o)}a(0,0,.105,.061,.32),a(.13,.076,.21,.122,.39),a(.21,.122,.152,.284,.3),a(.14,.318,.093,.45,.2),a(.185,.122,.235,.122,.95),a(.21,.095,.21,.149,.95),a(.085,.45,.101,.45,.75),a(.093,.45,.31,.32,.24),a(.31,.32,.21,.122,.26),a(.31,.32,.48,.57,.19),a(.48,.57,.093,.45,.16),a(.31,.32,.5,.205,.14),a(.3,.32,.32,.32,1.8),a(.31,.31,.31,.33,1.8),a(.47,.57,.49,.57,1.5)}let _=new N;_.setAttribute(`position`,new y(l,3)),_.setAttribute(`color`,new y(d,3));let v=new re(_,new h({vertexColors:!0,transparent:!0,opacity:.46,blending:2,depthWrite:!1}));return t.add(v),{anchor:f,opposite:p,draw(e,t,n){s.value.set(t.x,t.y,n),o.value=e,v.visible=e>.03,v.material.opacity=.52+.45*Math.sin(e*Math.PI)+.4*n,_.setDrawRange(0,2*Math.ceil(l.length/6*Math.min(1,e*1.72)))}}}function tt(t){let n={value:0},r={value:new e},i=new m(new w(600,24,16),new T({uniforms:{shift:n,breeze:r},side:1,depthWrite:!1,vertexShader:`varying vec3 ray;
    void main(){ ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 ray; uniform float shift; uniform vec3 breeze; ${K}
    void main(){
      vec2 uv=normalize(ray).xy;
      vec2 p=uv+vec2(0.,shift*.022)+breeze.xy;
      float band=p.y-p.x*.42+.11;
      float dust=noise(p*vec2(5.,9.))*.7+noise(p*vec2(10.,18.))*.3;
      float filaments=noise(p*vec2(18.,36.)+dust*.4);
      float glow=exp(-dot(uv,uv)*12.);
      float cloud=exp(-36.*pow(abs(band+.11*dust),2.))*(.4+.6*dust);
      vec3 col=vec3(.139,.17,.215)+vec3(.103,.123,.152)*cloud+vec3(.114,.130,.157)*glow+vec3(.06,.069,.076)*(1.-smoothstep(-.27,.19,uv.y));
      col+=vec3(.028,.032,.042)*cloud*(filaments-.45);
      vec2 arc=uv-breeze.xy*2.;
      float scatter=exp(-12.*dot(arc,arc))*(.45+.55*cloud);
      col+=vec3(.019,.044,.072)*scatter*breeze.z;
      gl_FragColor=vec4(col,1.);
    }`}));i.renderOrder=-20;let a=4218,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,s=[],c=[];for(let e=0;e<1320;e++)s.push((o()-.5)*26,(o()-.5)*20,-5-9*o()),c.push(o()**3);let l=new N;l.setAttribute(`position`,new y(s,3)),l.setAttribute(`weight`,new y(c,1));let u=new S(l,new T({depthWrite:!1,vertexShader:`attribute float weight; varying float w;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float nearStar=smoothstep(-14.,-5.,position.z);
        vec2 p=abs(gl_Position.xy/gl_Position.w);
        w=(.17+.68*weight)*(.44+.56*smoothstep(.18,.78,p.x));
        gl_PointSize=1.45+.92*weight+nearStar*(.32+3.8*weight*weight);
      }`,fragmentShader:`varying float w;
      void main(){
        float r=length(gl_PointCoord-.5);
        float f=.64*exp(-34.*r*r)+.36*(1.-smoothstep(.0,.5,r));
        gl_FragColor=vec4(.8,.91,1.,w*f);
      }`,blending:2,transparent:!0}));return t.add(i,u),(e,t,i,a,o)=>{n.value=e,r.value.set(i*.017,a*.014,o),u.position.y=e*1.4-a*.18+.042*Math.sin(t*.3),u.position.x=.065*Math.sin(t*.14)-i*.23}}var nt=class{scene=new I;camera=new v(38,1,.1,900);groups=[];travel=0;approach=0;depart=0;selected=0;rims=[];paint;probe=new rt;resume=-1;skyUpdate=tt(this.scene);exhibits=[];actor;environment;detail={value:0};ice=[];configureIce;async init(t,n){this.scene.add(new a(15003135,3883864,1.42));let r=new O(16774117,2.42);r.position.set(3,5,4),this.scene.add(r);let i=new O(11193343,2);i.position.set(-4,0,-2),this.scene.add(i);let o=t.environment(n).then(e=>{this.environment=e,this.scene.environment=e.texture}),s=new Map,c=Promise.all(ye.slice(0,4).map(async(n,r)=>{let[i,a,o]=await Promise.all([t.geometry(`cubes/${n.cube}.drc`),t.texture(`cubes/${n.cube}_normal.ktx2`,!1),t.texture(`cubes/${n.cube}_roughness.ktx2`,!1)]),c=s.get(n.cube);if(!c){c=i.clone(),c.computeBoundingBox();let t=c.boundingBox.getCenter(new e),r=c.boundingBox.getSize(new e);c.translate(-t.x,-t.y,-t.z);let a=2.65/Math.max(r.x,r.y,r.z);c.scale(a,a,a),s.set(n.cube,c)}let l=new g({color:13360103,roughness:.176,metalness:.02,transmission:.92,thickness:r%2?.34:.49,ior:1.28,envMapIntensity:1.24,normalMap:a,normalScale:new _(.41,.41),roughnessMap:o,attenuationColor:new M(12111839),attenuationDistance:3,clearcoat:.24,clearcoatRoughness:.21});this.configureIce?.(l,r),l.userData.baseRoughness=l.roughness,this.ice[r]=l;let u=new L,d=new m(c,l);d.name=`project-${r}`,u.add(d);let f=Qe(r,r===2?this.actor:void 0);this.exhibits[r]=f,u.add(f.root),this.rims[r]=et(u,c,l,r),this.groups[r]=u,this.scene.add(u)}));await Promise.all([o,c]),this.resize(innerWidth/innerHeight)}setActor(e){e&&e!==this.actor&&(this.exhibits[2]||this.actor?.dispose?.(),this.actor=e,this.exhibits[2]&&(this.exhibits[2].dispose(),this.exhibits[2]=Qe(2,e),this.groups[2].add(this.exhibits[2].root)))}setDetail(e,t){this.resume=!e&&!this.paint&&this.detail.value>0?this.selected:-1,R.to(this.detail,{value:+!!e,duration:t?0:e?.28:.41,ease:`power2.out`,overwrite:!0})}update(e,t,n,r,i){let a=+!i,o=this.travel,s=this.probe,c=Math.abs(o-this.selected)>.013||this.approach>.05||this.depart>0||this.detail.value>.17;this.camera.position.set(r.x*.25*a,-r.y*.15*a,6.4-this.detail.value*.49),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(),s.update(t,this.camera,this.groups[this.selected],this.selected,i,c);let l=Math.max(6.2,2.5/this.camera.zoom+2.38);this.groups.forEach((t,n)=>{let c=n-o,u=Math.min(1,Math.abs(c)*1.75+this.approach);t.position.set(c*.51,-c*l-this.approach*3.46/this.camera.zoom,-u*.88);let d=n===this.selected?s.strength:0;if(this.rims[n].draw(1-Math.sqrt(u),s.ray,d),t.rotation.set(.08+Math.sin(e*.22)*.05*a,(n%2==0?-.25:.19)+Math.sin(e*.16)*(n%2?.075:.115)*a+r.x*.095*a,-.1+r.y*.05*a),t.rotation.y+=.43*this.approach+.53*c,t.rotation.z+=.13*c-.1*this.approach,n===this.selected){let e=n===2?.54:n===3?.8:1;t.rotation.y+=s.tilt.x*.235*e,t.rotation.x-=s.tilt.y*.16*e,t.rotation.z-=s.tilt.x*.039*e}t.scale.setScalar(1+this.detail.value*.074+d*.031),this.depart>0&&(t.position.y+=this.depart*4.68/this.camera.zoom,t.position.z-=this.depart*.96,t.rotation.y-=.66*this.depart),t.visible=Math.abs(n-o)<.97,t.visible&&this.exhibits[n].update(e,i),this.ice[n].roughness=this.ice[n].userData.baseRoughness+this.detail.value*.24}),this.skyUpdate(n-this.approach*.48,e*a,s.drift.x,s.drift.y,s.strength),this.paint?.(t,i)}label(t){let n=this.probe,r=n.mount(t),i=t.querySelector(`.object-label`),a=i.querySelector(`path`),o=i.querySelector(`circle`),s,c=``,l=0,u=-1,d=!1,f=``,m=this.resume===this.selected;this.resume=-1;let h=t.querySelectorAll(`.cipher`),g=t.querySelector(`.depth-type`),_=t.querySelector(`.leader`),v=_.querySelector(`path`),y=_.querySelector(`circle`),b=new e,x,S=``,C=0,w=-1,T=1,ee=-1,E=new ResizeObserver(()=>{x=s=void 0});E.observe(t),E.observe(i),E.observe(t.querySelector(`.project-heading`));let D=p.smoothstep,O=(e,r)=>{let p=this.selected;w!==p&&(T=Math.sign(p-this.travel)||1,C=w<0&&m?1:0,w=p,u=-1,d=!1,delete t.dataset.inspect,c=f=``,ee=-1,S=``);let E=Math.abs(p-this.travel),O=Math.max(this.approach*(1-D(C,.1,.5)),E);C+=e;let te=r?1:Math.min(1,C/.685,1-D(O,0,.6)),k=Math.round(te*40);if(k!==ee){ee=k;let e=k/40,n=D(e,.23,.98);if(t.style.setProperty(`--labels`,String(D(e,0,.23))),t.style.setProperty(`--title`,String(D(e,.2,.56))),t.style.setProperty(`--question`,String(D(e,.35,.75))),v.style.strokeDashoffset=String(1-n),y.style.opacity=String(D(e,.84,1)),g.hidden=r,!g.hidden){let t=Math.min(1,C/.75);g.style.transform=`translate3d(0,`+(t-.45)*-21*T+`vh,0) scale(`+(1+t*.23)+`)`,g.style.opacity=String(.43*D(C,0,.14)*(1-.71*D(e,.42,1)))}h.forEach((t,n)=>{let r=n?`JT / COLLECTION`:ye[p].code,i=D(e,n?.28:.13,n?.96:.72);if(i>=1){t.removeAttribute(`data-read`);return}let a=Math.floor(C*18),o=r.replace(/[^A-Z0-9]/g,``)+ye[p].code.slice(0,2);t.dataset.read=r.split(``).map((e,t)=>e===` `||e===`/`||t<i*r.length?e:o[(a*3+t*7+p)%o.length]).join(``)})}if(k===40&&!r){g.hidden&&(g.hidden=!1,f=``);let e=Math.round(-n.drift.x*37),t=Math.round(n.drift.y*26),r=Math.round(14+n.strength*8),i=e+`/`+t+`/`+r;f!==i&&(f=i,g.style.transform=`translate3d(`+e+`px,`+t+`px,0)`,g.style.opacity=String(r/100))}let A=!r&&k===40&&n.active;if(d!==A&&(d=A,A?t.dataset.inspect=`true`:delete t.dataset.inspect,u=-1,l=0),k===40){if(r)g.hidden=!0,h[1].removeAttribute(`data-read`);else if(A){l+=e;let t=Math.min(6,Math.floor(l*23));if(t!==u){u=t;let e=this.exhibits[p].root.name.toUpperCase(),n=e.split(``).map((n,r)=>r<e.length*t/6?n:e[(r*3+t)%e.length]);h[1].dataset.read=`JT / `+n.join(``)}}else h[1].hasAttribute(`data-read`)&&h[1].removeAttribute(`data-read`)}if(te<.22||r&&S&&x||(x??=_.getBoundingClientRect(),!x.width))return;let j=this.groups[p];j.updateMatrixWorld(),this.camera.updateMatrixWorld(),b.copy(this.rims[p].anchor).applyMatrix4(j.matrixWorld).project(this.camera);let M=Math.round((1+b.x)*innerWidth/2-x.left),N=Math.round((1-b.y)*innerHeight/2-x.top);if(!r&&n.strength>.015){s??=i.getBoundingClientRect(),b.copy(this.rims[p].opposite).applyMatrix4(j.matrixWorld).project(this.camera);let e=Math.round((1+b.x)*innerWidth/2-s.left),t=Math.round((1-b.y)*innerHeight/2-s.bottom-6),n=e+`,`+t;c!==n&&(a.setAttribute(`d`,`M32 0H`+Math.min(-12,e+Math.abs(t))+`L`+n),o.setAttribute(`cx`,String(e)),o.setAttribute(`cy`,String(t)),c=n)}let P=M+`,`+N;if(P===S)return;S=P;let ne=Math.round(Math.max(20,M-Math.max(36,Math.abs(N)*1.28)));v.setAttribute(`d`,`M0 0H`+ne+`L`+P),y.setAttribute(`cx`,String(M)),y.setAttribute(`cy`,String(N))};return this.paint=O,O(0,matchMedia(`(prefers-reduced-motion: reduce)`).matches),{destroy:()=>{r(),E.disconnect(),this.paint===O&&(this.paint=void 0)}}}resize(e){this.camera.aspect=e,this.camera.zoom=Math.min(1,e*1.4),this.camera.updateProjectionMatrix()}dispose(){R.killTweensOf(this.detail),this.environment?.dispose(),this.exhibits[2]||this.actor?.dispose?.(),this.exhibits.forEach(e=>e.dispose()),Ve(this.scene)}},rt=class{ray=new _;tilt=new _;drift=new _;active=!1;strength=0;pick=new C;hits=[];pointer=new _;mode=`none`;selected=-1;dirty=!1;mounted=!1;mount(e){let t=new AbortController,n={passive:!0,signal:t.signal};this.mounted=!0;let r=()=>{this.mode=`none`},i=e=>{if(!e.isPrimary||e.pointerType===`touch`&&!e.buttons)return;let t=e.target;if(!(t instanceof Element))return r();this.pointer.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),this.mode=t.closest(`.project-open`)?`button`:t.closest(`.project-hit-area,.world canvas`)?`point`:`none`,this.dirty=!0};return window.addEventListener(`pointermove`,i,n),window.addEventListener(`pointerdown`,i,n),window.addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&r()},n),window.addEventListener(`pointercancel`,r,n),window.addEventListener(`pointerout`,e=>{e.relatedTarget||r()},n),window.addEventListener(`blur`,r,n),window.addEventListener(`resize`,r,n),e.addEventListener(`focusin`,e=>{e.target instanceof Element&&e.target.matches(`:is(.project-hit-area,.project-open):focus-visible`)&&(this.mode=`button`,this.pointer.set(.38,-.32))},n),e.addEventListener(`focusout`,r,n),()=>{t.abort(),r(),this.mounted=!1}}update(e,t,n,r,i,a){if((i||this.selected!==r)&&(this.strength=0,this.active=!1,this.tilt.set(0,0),this.drift.set(0,0),this.selected=r,this.dirty=!0,i))return;let o=this.mounted?this.mode:`none`,s=o===`button`,c=s?.087:this.pointer.x/t.projectionMatrix.elements[0],l=s?-.072:this.pointer.y/t.projectionMatrix.elements[5];a||o===`none`?(this.active=!1,this.dirty=!0):s?this.active=!0:this.dirty&&(this.dirty=!1,this.active=!1,Math.abs(c)<.31&&Math.abs(l)<.31&&(this.pick.setFromCamera(this.pointer,t),this.hits.length=0,this.pick.intersectObject(n.children[0],!1,this.hits),this.active=this.hits.length>0));let u=p.clamp,d=t=>1-Math.exp(-e*t);if(this.active){let e=this.strength<.03?1:d(27);this.ray.x+=(c-this.ray.x)*e,this.ray.y+=(l-this.ray.y)*e}this.strength+=(+!!this.active-this.strength)*d(this.active?16:8),this.strength<.001&&(this.strength=0);let f=d(this.active?9:6);this.tilt.x+=((this.active?u(c*6.6+.115,-1,1):0)-this.tilt.x)*f,this.tilt.y+=((this.active?u(l*6.6,-1,1):0)-this.tilt.y)*f;let m=o===`none`?0:2.2;this.drift.x+=(u(this.pointer.x*m,-1,1)-this.drift.x)*d(6),this.drift.y+=(u(this.pointer.y*m,-1,1)-this.drift.y)*d(6)}};function it(e,t){let n=document.createElement(`canvas`);n.width=n.height=512;let i=n.getContext(`2d`);i.drawImage(e,0,0,512,512);let a=i.getImageData(0,0,512,512).data,o=[];for(let e=0;e<262144;e++)a[e*4+3]>155&&o.push(e);let s=new Float32Array(t*t*3),c=new Float32Array(t*t*4),l=new M,u=()=>p.seededRandom();for(let e=0;e<t*t;e++){let t=o[Math.floor(u()*o.length)],n=(t%512+u())/512,r=(Math.floor(t/512)+u())/512,i=(e,t,i,a)=>Math.sqrt(Math.max(0,1-((n-e)/i)**2-((r-t)/a)**2)),f=Math.max(.82*i(.51,.44,.44,.3),.47*i(.51,.79,.24,.245),.32*i(.29,.22,.13,.22),.32*i(.7,.22,.14,.21))+.17*i(.58,.51,.15,.115);c.set([(n-.5)*3.09,1.63+(.5-r)*3.09+.115*f,f-.34+.035*u(),.9],4*e),l.setRGB(a[t*4]/255,a[t*4+1]/255,a[t*4+2]/255,d),l.multiplyScalar(1.28).toArray(s,e*3)}let f=new ge(c,t,t,x,r);return f.needsUpdate=!0,{target:f,colors:s}}var at=`
uniform float uDelta;
uniform float uReduced;
uniform sampler2D uTarget;
void main() {
  vec2 uv=gl_FragCoord.xy/resolution.xy;
  vec4 p=texture2D(texturePosition,uv);
  vec3 velocity=texture2D(textureVelocity,uv).xyz;
  vec4 target=texture2D(uTarget,uv);
  p.xyz=mix(p.xyz+velocity*uDelta,target.xyz,uReduced);
  p.w=mix(p.w,target.w,0.1);
  gl_FragColor=p;
}
`,ot=`
uniform float uDelta,uTime,uMorph,uBurst;
uniform sampler2D uTargetA,uTargetB;
uniform vec3 uPointer;
uniform float uPointerActive;
void main() {
  vec2 uv=gl_FragCoord.xy/resolution.xy;
  vec4 p=texture2D(texturePosition,uv);
  vec3 v=texture2D(textureVelocity,uv).xyz;
  vec3 target=mix(texture2D(uTargetA,uv).xyz,texture2D(uTargetB,uv).xyz,uMorph);
  vec3 noise=vec3(sin(p.y*4.0+uTime*0.7+p.w*9.0),cos(p.z*5.0-uTime*0.6),sin(p.x*3.0+uTime*0.9));
  vec3 force=(target-p.xyz)*19.0+noise*0.22;
  vec3 away=p.xyz-uPointer;
  float d=length(away);
  force+=normalize(away+0.0001)*exp(-d*d*3.8)*23.0*uPointerActive;
  force+=vec3(-p.z,p.y*0.25,p.x)*uBurst*16.0;
  v=(v+force*uDelta)*pow(0.86,uDelta*60.0);
  gl_FragColor=vec4(v,1.0);
}
`,st=class{points;reflection;count;compute;position;velocity;targets;current=0;morph={value:1};burst={value:0};disposed=!1;static async sampleTargets(e,t){let n=t?128:256,r=it(e,n),i=[r.target];for(let e of[`JT`,`✧`,`CV`])await new Promise(e=>setTimeout(e,0)),i.push(this.sampleVolume(e,n));return{targets:i,colors:r.colors}}constructor(t,n,r){let i=n?128:256;this.count=i*i,this.compute=new de(i,i,t),this.compute.setDataType(b),this.targets=r.targets;let a=this.compute.createTexture(),o=this.compute.createTexture(),s=a.image.data,c=this.targets[0].image.data;for(let e=0;e<this.count;e++)s[e*4]=c[e*4]*1.1,s[e*4+1]=c[e*4+1],s[e*4+2]=c[e*4+2]*1.1,s[e*4+3]=c[e*4+3];this.position=this.compute.addVariable(`texturePosition`,at,a),this.velocity=this.compute.addVariable(`textureVelocity`,ot,o),this.compute.setVariableDependencies(this.position,[this.position,this.velocity]),this.compute.setVariableDependencies(this.velocity,[this.position,this.velocity]),Object.assign(this.position.material.uniforms,{uDelta:{value:1/60},uReduced:{value:0},uTarget:{value:this.targets[0]}}),Object.assign(this.velocity.material.uniforms,{uDelta:{value:1/60},uTime:{value:0},uMorph:this.morph,uBurst:this.burst,uTargetA:{value:this.targets[0]},uTargetB:{value:this.targets[0]},uPointer:{value:new e(20,20,20)},uPointerActive:{value:0}});let l=this.compute.init();if(l)throw Error(`Particle simulation: ${l}`);let u=new N,d=new Float32Array(this.count*2),f=new Float32Array(this.count);for(let e=0;e<this.count;e++)d[e*2]=(e%i+.5)/i,d[e*2+1]=(Math.floor(e/i)+.5)/i,f[e]=Math.random();u.setAttribute(`position`,new F(new Float32Array(this.count*3),3)),u.setAttribute(`aLookup`,new F(d,2)),u.setAttribute(`aPortrait`,new F(r.colors,3)),u.setAttribute(`aRandom`,new F(f,1)),this.points=new S(u,new T({uniforms:{uGather:{value:1},uCoil:{value:0},uPitch:{value:0},uCloud:{value:1},uPortrait:{value:1},uPositions:{value:null},uVelocities:{value:null},uSize:{value:n?48:42},uPixelRatio:{value:t.getPixelRatio()},uOpacity:{value:1}},vertexShader:`
        attribute vec3 aPortrait;attribute vec2 aLookup; attribute float aRandom;
        uniform sampler2D uPositions,uVelocities; uniform float uSize,uPixelRatio;
        uniform float uGather,uPitch,uCoil,uCloud;
        varying float warmth,alpha;
        uniform float uPortrait;varying vec3 vColor;varying float vRandom,vSpeed,vLight; varying vec3 vPosition;
        void main(){
          vColor=aPortrait;vec4 pos=texture2D(uPositions,aLookup); vec3 p=pos.xyz; vPosition=p; vLight=pos.w;
          vSpeed=length(texture2D(uVelocities,aLookup).xyz); vRandom=aRandom;
          float size=uSize;
          warmth=1.;
          alpha=1.;
          #ifdef REFLECTION
            // A sparse mirrored draw shares the live simulation. Only the
            // lower part is caught in the rough ice under the figure.
            if(p.y>1.06 || aRandom>.36){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
            alpha=.054*(1.-smoothstep(.23,1.06,p.y));
            p.y=.081-.74*p.y;
            p.x+=.065*sin(76.*p.y+uCoil)+.089*(fract(aRandom*400.)-.5);
            size*=1.27;
          #else
            if(uGather<1.){
              float rank=fract(aRandom*389.72+aLookup.x*7.);
              float lock=smoothstep(rank*.285,.54+rank*.46,uGather);
              float spread=fract(aRandom*45.18+aLookup.y*21.);
              float population=.082+.918*lock;
              if(spread>population){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
              float y=aRandom*2.-1.;
              float r=sqrt(max(0.,1.-y*y));
              float theta=aLookup.x*231.8+uCoil*(.4+.85*rank)+3.9*lock;
              float radius=(.09+.63*pow(rank,1.4))*(.54+.46*uCloud);
              radius+=.52*sin(lock*3.14159);
              vec3 seed=radius*vec3(r*cos(theta),y,r*sin(theta));
              seed.y+=.13*sin(3.*theta+seed.z)*r;
              vec3 pos=mix(seed,p-vec3(0.,1.58,0.),lock);
              float tilt=-uPitch*(1.-smoothstep(.42,1.,uGather));
              pos.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*pos.yz;
              p=pos+vec3(0.,1.58,0.);
              warmth=smoothstep(.13,.77,lock);
              size*=mix(.51+.38*rank,1.,lock);
              alpha=uCloud*mix(.56+.41*rank,1.,lock)*(1.-.75*(1.-warmth)*smoothstep(.27,.64,uGather));
            }
          #endif
          vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(size*uPixelRatio*(0.6+aRandom*0.6)/-mv.z,1.0,9.0);
        }
      `,fragmentShader:`
        varying float warmth,alpha;
        uniform float uPortrait;varying vec3 vColor;varying float vRandom,vSpeed,vLight; varying vec3 vPosition; uniform float uOpacity;
        void main(){
          vec2 xy=gl_PointCoord*2.0-1.0; float r=dot(xy,xy); if(r>1.0)discard;
          vec3 normal=vec3(xy,sqrt(1.0-r));
          float light=max(0.0,dot(normal,normalize(vec3(-0.6,0.8,1.2))));
          float depth=0.28+vLight*0.72;
          vec3 color=mix(vec3(0.12,0.15,0.20),vec3(0.58,0.65,0.74),light)*depth;
          color*=0.8+vRandom*0.3; color+=vec3(0.19,0.35,0.51)*min(vSpeed,2.0)*0.18;
          color=mix(color,vColor*(.63+.48*light)+vec3(.015,.027,.06)*vRandom,uPortrait);
          float edge=1.-smoothstep(-.30,.10,vPosition.z);
          color+=vec3(.108,.215,.39)*edge*(.37+.63*vRandom);
          vec3 frost=vec3(.38,.70,1.)*(.48+.72*light+vRandom*.81);
          color=mix(frost,color,warmth);
          gl_FragColor=vec4(color,(1.-smoothstep(.61,1.,r))*uOpacity*alpha);
        }
      `,transparent:!0,depthWrite:!0})),this.points.frustumCulled=!1,this.points.renderOrder=4;let p=this.points.material;this.reflection=new S(u,new T({defines:{REFLECTION:1},uniforms:p.uniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,depthWrite:!1,depthTest:!1,transparent:!0,blending:2})),this.reflection.frustumCulled=!1,this.reflection.renderOrder=2}arrive(e,t,n,r){let i=this.points.material.uniforms;i.uGather.value=p.clamp((e-.739)/.076,0,1),i.uCloud.value=p.smoothstep(e,.657,.712),i.uCoil.value=t*.47+e*33,i.uPitch.value=n,this.points.visible=i.uCloud.value>0,this.reflection.visible=r>.7,this.reflection.rotation.copy(this.points.rotation)}get simulationMaterials(){return[this.position.material,this.velocity.material]}static sampleVolume(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let i=n.getContext(`2d`);i.font=`bold 154px Arial, Segoe UI Symbol`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,128,138,232);let a=i.getImageData(0,0,256,256).data,o=[];for(let e=0;e<65536;e++)a[e*4+3]>100&&o.push(e);let s=new Float32Array(t*t*4);for(let e=0;e<s.length;e+=4){let t=o[Math.floor(Math.random()*o.length)];s[e]=(t%256+Math.random()-128)*.014,s[e+1]=1.55+(128-Math.floor(t/256))*.014,s[e+2]=(Math.random()-.5)*.46,s[e+3]=.68+Math.random()*.32}let c=new ge(s,t,t,x,r);return c.needsUpdate=!0,c}setShape(e,t){if(e===this.current)return;R.killTweensOf(this.morph),R.killTweensOf(this.burst);let n=this.velocity.material.uniforms;n.uTargetA.value=this.targets[this.current],n.uTargetB.value=this.targets[e],this.position.material.uniforms.uTarget.value=this.targets[e],R.to(this.points.material.uniforms.uPortrait,{value:+(e===0),duration:t?0:1.05,overwrite:!0}),this.current=e,this.morph.value=+!!t,this.burst.value=+!t,R.to(this.morph,{value:1,duration:t?0:1.5,ease:`power2.inOut`}),R.to(this.burst,{value:0,duration:t?0:1.8,ease:`power2.out`})}update(e,t,n,r,i){if(this.disposed)return;let a=this.velocity.material.uniforms,o=this.position.material.uniforms;a.uTime.value=e,a.uDelta.value=o.uDelta.value=Math.min(t,1/30),o.uReduced.value=+!!i,a.uPointer.value.copy(n),a.uPointerActive.value=r&&!i?1:0,this.compute.compute(),this.points.material.uniforms.uPositions.value=this.compute.getCurrentRenderTarget(this.position).texture,this.points.material.uniforms.uVelocities.value=this.compute.getCurrentRenderTarget(this.velocity).texture}dispose(){this.disposed=!0,R.killTweensOf(this.morph),R.killTweensOf(this.burst),R.killTweensOf(this.points.material.uniforms.uPortrait),this.compute.dispose(),this.targets.forEach(e=>e.dispose()),this.position.material.dispose(),this.velocity.material.dispose()}};function ct(e,t){let r=new L,i={surface:{value:t},lift:{value:0},ignition:{value:0},fade:{value:1},roll:{value:0}},a=new m(e,new T({uniforms:i,transparent:!0,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec3 centr,rand;
      uniform float lift;
      varying vec2 tex;
      varying vec3 n,eye;
      varying float radius,sector;
      mat2 spin(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
      void main(){
        vec2 dir=normalize(centr.xy);
        vec3 pivot=vec3(dir*.337,.051);
        vec3 q=position-pivot;
        vec3 norm=normal;
        float s=lift*(.43+.69*rand.x);
        mat2 a=spin(s*(rand.y-.43)*1.94),b=spin(s*(rand.z-.5)*2.1);
        q.xz=a*q.xz;norm.xz=a*norm.xz;
        q.yz=b*q.yz;norm.yz=b*norm.yz;
        vec3 v=q+vec3(pivot.xy+dir*(.004+.103*s),.37*s*(rand.z-.49));
        v.z*=.79;norm.z/=.79;
        vec4 mv=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*mv;
        n=normalMatrix*norm;eye=-mv.xyz;tex=uv;
        radius=length(position.xy);sector=rand.x;
      }`,fragmentShader:`
      uniform sampler2D surface;uniform float ignition,fade,roll;
      varying vec2 tex;varying vec3 n,eye;varying float radius,sector;
      void main(){
        vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
        vec3 V=normalize(eye);
        float edge=pow(1.-abs(dot(V,N)),2.);
        vec3 L=normalize(vec3(-.54,.8,.58));
        float key=max(dot(N,L),0.);
        vec3 stone=texture2D(surface,tex).rgb;
        float vein=dot(stone,vec3(.21,.66,.13));
        vec3 col=stone*vec3(.40,.66,1.02)*(.22+.87*key+.09*sector);
        col+=vec3(.013,.032,.063)*(.55+key);
        col+=vec3(.26,.51,.84)*(edge*.46+pow(max(0.,dot(normalize(V+L),N)),26.)*.29);
        float wall=1.-smoothstep(.28,.335,radius);
        float lip=1.-smoothstep(.282,.294,radius);
        float outer=smoothstep(.393,.401,radius);
        float lamp=ignition*(.75+.25*sin(roll+sector*15.));
        col+=vec3(.29,.55,.93)*((.12+.58*lamp)*wall+.18*outer)*(.38+vein);
        col+=vec3(.54,.78,1.)*(lip*lamp*1.93+edge*.13);
        gl_FragColor=vec4(col,fade);
      }`}));a.frustumCulled=!1,r.add(a);let o=new m(new n(1.03,1.03),new T({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float ignition,fade,roll;
    void main(){
      float d=length(q);if(d<.108||d>.498)discard;
      vec2 v=q/d;
      float band=abs(d-.277);
      float fan=.67+.15*sin(v.x*71.+v.y*19.+roll)+.18*sin(v.y*47.-v.x*84.);
      float glow=exp(-band*26.)*fan*.51+exp(-band*91.)*.55;
      float ridge=1.-smoothstep(.001,.004,band);
      float f=(glow*.76+ridge*.85)*ignition*fade*smoothstep(.108,.19,d);
      gl_FragColor=vec4(vec3(.43,.70,1.)*f,1.);
    }`}));return o.position.z=.067,o.renderOrder=3,r.add(o),{group:r,u:i}}function lt(e,t){let n={value:0},r=new m(e,new T({uniforms:{surface:{value:t},enter:n},transparent:!0,vertexShader:`varying vec2 tex;varying vec3 w,n;
      void main(){tex=uv;vec4 world=modelMatrix*vec4(position,1.);w=world.xyz;n=normal;
      gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`uniform sampler2D surface;uniform float enter;varying vec2 tex;varying vec3 w,n;
    ${K}
    void main(){
      vec2 d=w.xz;float r=length(d);
      float t=dot(texture2D(surface,tex).rgb,vec3(.3,.54,.16));
      float stone=clamp(t*.58+.44,.31,1.08);
      float scuff=noise(d*32.+noise(d*9.)*.81);
      float back=1.-smoothstep(-3.5,2.5,w.z);
      float top=abs(normalize(n).y);
      float rim=pow(1.-top,1.7);
      vec3 col=vec3(.016,.04,.081)*stone*(.55+back*.9+scuff*.26);
      col+=vec3(.035,.066,.11)*(rim*.67+.46*back)*stone;
      float arc=exp(-abs(r-1.07)*33.)+.63*exp(-abs(r-2.59)*27.);
      float fillet=exp(-abs(r-1.08)*122.)+.56*exp(-abs(r-2.59)*94.)+.19*exp(-abs(r-3.13)*62.);
      float shimmer=.42+.58*abs(d.x)/(r+.01);
      col+=vec3(.26,.55,.95)*shimmer*(arc*.22+fillet*.69)*(.56+.44*stone);
      col+=vec3(.08,.17,.32)*exp(-abs(r-1.12)*2.8)*back*(.4+.68*scuff);
      float caustic=exp(-abs(d.x+.21*sin(d.y*2.4)+.13*(scuff-.5))*1.5);
      col+=vec3(.035,.064,.106)*caustic*(.27+.73*back)*top;
      col*=1.-.76*exp(-dot(d,d)*2.2);
      float fall=1.-smoothstep(3.4,5.14,r);
      gl_FragColor=vec4(col,enter*fall);
    }`}));return r.scale.setScalar(2.91),r.position.y=-.167,r.renderOrder=1,{platform:r,enter:n}}function ut(){let e={value:0},t={value:0},n={value:0},r=new m(new w(410,28,18),new T({uniforms:{focus:e,clock:t,power:n},side:1,depthWrite:!1,vertexShader:`varying vec3 look,ray;
    void main(){
      ray=position;look=(viewMatrix*vec4(position,0.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 look,ray;uniform float focus,clock,power;
    ${K}
    void main(){
      vec3 view=normalize(look);
      vec2 q=view.xy;
      vec3 direction=normalize(ray);
      float dust=noise(direction.xy*7.4+direction.z*2.2+vec2(.018*clock,0.));
      float cloud=noise(q*vec2(14.,24.)+dust);
      float r=length(q);
      vec3 col=vec3(.002,.005,.016)+vec3(.004,.011,.03)*dust;
      float pool=exp(-dot(q,q)*11.);
      float bank=q.y+.116+.046*(dust-.5)+.019*(cloud-.5);
      float haze=exp(-bank*bank*87.)*(.42+.6*dust+.21*cloud);
      float height=1.-smoothstep(.03,.36,q.y);
      col+=vec3(.043,.084,.15)*pool*(.59+.47*cloud)*(.56+power);
      col+=focus*vec3(.039,.071,.116)*haze*pool;
      float beam=exp(-pow(abs(q.x*4.85)/(1.2-q.y),3.4));
      col+=vec3(.025,.059,.113)*beam*(.32+.67*dust)*focus*(.78+.44*height);
      vec2 coord=direction.xy/(1.-direction.z)*269.;
      vec2 cell=floor(coord);
      float seed=hash(cell);
      vec2 point=fract(coord)-vec2(.18+.64*seed,.2+.6*fract(seed*107.));
      float star=(1.-smoothstep(.005,.125,length(point)))*step(.919,seed);
      col+=vec3(.48,.75,1.)*star*(.31+.59*fract(seed*42.));
      gl_FragColor=vec4(col,1.);
    }`}));return r.renderOrder=-30,{sky:r,focus:e,clock:t,power:n}}function dt(e){let t=e?800:1850,n={value:0},r={value:0},i=new N,a=new Float32Array(t*3),o=737,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<t;e++){let t=s()*Math.PI*2,n=1.28+s()**2*3.12;a.set([n*Math.sin(t),s()*5,n*Math.cos(t)],3*e)}i.setAttribute(`position`,new F(a,3));let c=new S(i,new T({uniforms:{clock:n,enter:r},depthWrite:!1,transparent:!0,blending:2,vertexShader:`uniform float clock,enter;varying float br;
    void main(){
      vec3 p=position;
      float seed=fract(sin(dot(p,vec3(11.,18.,71.)))*173.);
      p.y=mod(p.y+clock*(.033+.063*seed),5.);
      p.x+=.10*sin(clock*.28+seed*17.+p.y);
      float fade=smoothstep(.05,.74,p.y)*(1.-smoothstep(3.5,5.,p.y));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      br=(.11+seed*seed*.76)*fade*(.69+.31*sin(clock+seed*42.));
      br*=mix(.39,1.,enter)*smoothstep(.18,.90,abs(p.x)+.3*abs(p.y-1.68));
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((9.+17.*seed)/-mv.z,1.35,4.5);
    }`,fragmentShader:`varying float br; void main(){float f=1.-smoothstep(.0,.49,length(gl_PointCoord-.5));
      gl_FragColor=vec4(.46,.78,1.,f*br);}`}));return c.renderOrder=5,{flecks:c,clock:n,enter:r}}var ft=class{scene=new I;camera=new v(35,1,.1,900);sculpture;sky=ut();dust;floor;axis=new L;rings=[];cursor=new e;ray=new C;plane=new _e(new e(0,0,1),0);pointerActive=!1;async init(e,t){let n=new Image;n.src=`/jiangtao-portfolio/assets/pipi-core.png`;let r=innerWidth<700||navigator.hardwareConcurrency<=4,i=n.decode().then(()=>st.sampleTargets(n,r)),[a,o,s,c,l]=await Promise.all([e.geometry(`floor.drc`),e.texture(`floor_color.ktx2`),e.geometry(`shattered_ring2.drc`),e.texture(`shattered_ring2_color.ktx2`),i]);this.floor=lt(a,o),this.dust=dt(r),this.scene.add(this.sky.sky,this.axis,this.floor.platform,this.dust.flecks);for(let e=0;e<3;e++){let e=ct(s,c);this.axis.add(e.group),this.rings.push(e)}this.sculpture=new st(t,r,l),this.scene.add(this.sculpture.points,this.sculpture.reflection),this.resize(innerWidth/innerHeight)}update(e,t,n,r,i){let a=i?1:n,o=+!i,s=e*o,c=q(.709,.817,a),l=p.lerp(1.14,.149,c),u=p.lerp(13.9,8.93,q(.599,.798,a)),d=1.58;this.camera.position.set(r.x*.24*o,d+u*Math.sin(l),u*Math.cos(l)),this.camera.lookAt(0,d,0),this.camera.updateMatrixWorld(),this.axis.position.y=d,this.axis.rotation.x=-l;let f=p.clamp(this.camera.aspect/this.camera.zoom,.55,1),m=q(.578,.655,a),h=0;this.rings.forEach(({group:e,u:t},n)=>{let r=n%2?-1:1,i=q(.605+n*.022,.661+n*.023,a),o=q(.662+n*.034,.717+n*.034,a),c=q(.631+n*.031,.666+n*.031,a),l=1-q(.21,.98,o),u=(1-i)*r;if(e.visible=l>.001,!e.visible)return;e.position.set((.48-n*.45)*u,-(1-m)*4.95/this.camera.zoom+(n-1)*.62*u,1.45-1.52*n+o*.74),e.rotation.set(.62*u-.045*r,.43*u+.12*(1-o)*r,r*(.08*s+1.1*i+.61*o)+n*2.19);let d=(2.76-n*.65)*(.85+.15*m)*(1+o*1.23)*f;e.scale.setScalar(d/.4),t.lift.value=(1-i)*1.19+o*.61,t.fade.value=l,t.ignition.value=c*(1-q(.12,.91,o)),t.roll.value=s*.68+n,h=Math.max(h,t.ignition.value)});let g=q(.742,.807,a);this.floor.enter.value=g,this.floor.platform.visible=g>0,this.sky.focus.value=c,this.sky.power.value=h*.45,this.dust.enter.value=g,this.sky.clock.value=this.dust.clock.value=s,this.ray.setFromCamera(r,this.camera),this.ray.ray.intersectPlane(this.plane,this.cursor),this.sculpture.points.rotation.y=o*(.09*Math.sin(e*.48)+r.x*.15),this.sculpture.points.worldToLocal(this.cursor),this.sculpture.arrive(a,s,l,g),this.sculpture.update(e,t,this.cursor,this.pointerActive&&a>=.813,i)}resize(e){this.camera.aspect=e,this.camera.zoom=Math.min(1,e*1.3),this.camera.updateProjectionMatrix()}dispose(){this.sculpture?.dispose(),Ve(this.scene)}};R.registerPlugin(ve);var pt=class{options;renderer;assets;hero=new He;gallery=new nt;chamber=new ft;worlds=[this.hero,this.gallery,this.chamber];targetA;targetB;composer;material;postScene=new I;postCamera=new l(-1,1,1,-1,0,1);scroll={value:0};fraction=0;inside=!1;turnAt=0;gate=0;crossing(e,t){let n=this.fraction;this.inside?(this.turnAt=Math.max(this.turnAt,n),(n<=.18||n<.197&&this.turnAt-n>.011)&&(this.inside=!1,this.turnAt=n)):(this.turnAt=Math.min(this.turnAt,n),(n>=.207||n>.19&&n-this.turnAt>.011)&&(this.inside=!0,this.turnAt=n));let r=.149,i=.233;if(e<=r||e>=i)return this.gate=+(e>=i),e;let a=(e-r)/.08400000000000002;return this.reduced?this.gate=Number(this.inside):this.inside?(this.gate=Math.min(1,this.gate+t/.418),n>=i&&(this.gate=Math.max(this.gate,a))):(this.gate=Math.max(0,this.gate-t/.418),n<=r&&(this.gate=Math.min(this.gate,a))),p.lerp(r,i,this.gate)}restoreFrame=0;restorePending=!1;stopRestore=()=>{cancelAnimationFrame(this.restoreFrame),this.restorePending=!1};settleLayout=()=>{if(!this.ready||this.disposed)return;this.restorePending=!0,cancelAnimationFrame(this.restoreFrame);let e=this.fraction;this.restoreFrame=requestAnimationFrame(()=>{this.restoreFrame=requestAnimationFrame(()=>{if(!this.restorePending||this.disposed)return;let t=Math.max(1,document.documentElement.scrollHeight-innerHeight);this.extent=t,ve.refresh(),window.scrollTo({top:Math.round(e*t),behavior:`instant`}),ve.update();let n=this.trigger?.getTween();n&&typeof n.progress==`function`&&n.progress(1),this.scrollTween?.progress(e),this.dirty=!0,this.restorePending=!1})})};observeScroll=()=>{!this.restorePending&&this.extent&&this.viewW===innerWidth&&this.viewH===innerHeight&&Math.abs(this.extent-document.documentElement.scrollHeight+innerHeight)<2&&(this.fraction=p.clamp(scrollY/this.extent,0,1))};extent=0;viewW=0;viewH=0;galleryPose=-1;lastGallery=-1;velocity=0;travel=0;skipIntro=()=>{if(!this.ready)return;this.options.host.classList.remove(`drawing`),this.hero.finishIntro();let e=this.material.uniforms.uIntro;e.value<1&&(R.killTweensOf(e),e.value=1)};trigger;scrollTween;pointer=new _;pointerTarget=new _;reduced;ready=!1;disposed=!1;lastTime=0;frame=0;lastState=``;resizeObserver;motionQuery=matchMedia(`(prefers-reduced-motion: reduce)`);pixelRatio;frameTimes=[];detailOpen=!1;idleSince=0;low=navigator.hardwareConcurrency<=4||(navigator.deviceMemory??8)<=4;lastRender=-1;dirty=!0;visibility=!0;loading;constructor(e){this.options=e,this.reduced=e.reduced,this.pixelRatio=Math.min(devicePixelRatio,this.low?1:innerWidth<700?1.45:1.3,Math.sqrt(28e5/(innerWidth*innerHeight))),this.renderer=new oe({antialias:!1,powerPreference:this.low?`low-power`:`default`,alpha:!1}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(innerWidth,innerHeight),this.renderer.outputColorSpace=d,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.95,this.renderer.domElement.setAttribute(`aria-hidden`,`true`),this.renderer.domElement.dataset.ready=`false`,e.host.append(this.renderer.domElement),this.assets=new xe(this.renderer,e.onProgress);let r={type:b,depthBuffer:!0,minFilter:t,magFilter:t};this.targetA=new fe(innerWidth*this.pixelRatio,innerHeight*this.pixelRatio,r),this.targetB=this.targetA.clone(),this.material=new T({uniforms:{uFrom:{value:this.targetA.texture},uTo:{value:this.targetB.texture},uFrost:{value:null},uProgress:{value:0},uTime:{value:0},uIntro:{value:0},uReduced:{value:+!!this.reduced},uLutHero:{value:null},uLutGallery:{value:null},uLutHeroSize:{value:1},uLutGallerySize:{value:1},uAspect:{value:1},uFromScene:{value:0},uToScene:{value:0}},vertexShader:Me,fragmentShader:Ne,depthTest:!1,depthWrite:!1}),this.postScene.add(new m(new n(2,2),this.material)),this.composer=new k(this.renderer),this.composer.addPass(new pe(this.postScene,this.postCamera)),this.low||this.composer.addPass(new ie(new _(innerWidth,innerHeight),.36,.75,.83)),this.composer.addPass(new te),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.host),window.addEventListener(`resize`,this.settleLayout),window.addEventListener(`pointerdown`,this.skipIntro),window.addEventListener(`keydown`,this.skipIntro),window.addEventListener(`scroll`,this.skipIntro),window.addEventListener(`wheel`,this.stopRestore,{passive:!0}),window.addEventListener(`pointerdown`,this.stopRestore,{passive:!0}),window.addEventListener(`scroll`,this.observeScroll,{passive:!0}),window.addEventListener(`pointermove`,this.onPointerMove,{passive:!0}),window.addEventListener(`click`,this.onClick),window.addEventListener(`pointerup`,this.onPointerUp),window.addEventListener(`pointercancel`,this.onPointerUp),window.addEventListener(`pointerout`,this.onPointerOut),document.addEventListener(`visibilitychange`,this.onVisibility),this.motionQuery.addEventListener(`change`,this.onMotionChange),this.renderer.domElement.addEventListener(`webglcontextlost`,this.onContextLost),this.loading=this.init()}prepare(e,t,n=!1){let r=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(n?null:this.targetA);let r=this.renderer.info.programs??[],i=r.length,a=this.renderer.compileAsync(e,t),o=r.slice(i);return a.then(async()=>{let e=performance.now();for(let t of o){if(this.disposed)return;t.usedTimes>0&&t.getUniforms(),performance.now()-e>5&&(await new Promise(e=>setTimeout(e,0)),e=performance.now())}})}finally{this.renderer.setRenderTarget(r)}}preparePasses(e,t=!1){let n=new I,r=this.postScene.children[0].geometry;for(let t of e)n.add(new m(r,t));return this.prepare(n,this.postCamera,t)}async preparePost(){let e=[this.material],t=[];for(let n of this.composer.passes)n instanceof ie&&e.push(n.materialHighPassFilter,...n.separableBlurMaterials,n.compositeMaterial,n.blendMaterial),n instanceof te&&(n.material.defines={SRGB_TRANSFER:``,ACES_FILMIC_TONE_MAPPING:``},t.push(this.preparePasses([n.material],!0)));t.push(this.preparePasses(e)),await Promise.all(t)}async init(){try{let e=this.hero.init(this.assets,this.options.host);this.renderer.setRenderTarget(this.targetA);let t=this.gallery.init(this.assets,this.renderer);this.renderer.setRenderTarget(null);let n=this.chamber.init(this.assets,this.renderer),r=[this.preparePost(),e.then(()=>this.prepare(this.hero.scene,this.hero.camera)),n.then(()=>Promise.all([this.prepare(this.chamber.scene,this.chamber.camera),this.preparePasses(this.chamber.sculpture.simulationMaterials)])),Promise.all([e,t]).then(()=>{let e=this.hero.guide.neutral;return e&&this.gallery.setActor(We(e)),this.prepare(this.gallery.scene,this.gallery.camera)})],[i,a,o,s]=await Promise.all([this.assets.texture(`frost-datatexture.ktx2`,!1,!0),this.assets.texture(`igloo/igloo_scene.ktx2`,!1),this.assets.texture(`cubes/cube_scene.ktx2`,!1),Promise.allSettled(r)]);if(this.disposed)return;for(let e of s)if(e.status===`rejected`)throw e.reason;this.material.uniforms.uFrost.value=i,this.material.uniforms.uLutHero.value=a,this.material.uniforms.uLutGallery.value=o,this.material.uniforms.uLutHeroSize.value=a.image.width,this.material.uniforms.uLutGallerySize.value=o.image.width,this.resize(),this.scrollTween=R.to(this.scroll,{value:1,ease:`none`,scrollTrigger:{trigger:this.options.journey,start:`top top`,end:`bottom bottom`,scrub:this.reduced?!0:.85,invalidateOnRefresh:!0}}),this.trigger=this.scrollTween.scrollTrigger,this.ready=!0,this.renderer.domElement.dataset.ready=`true`,this.renderer.domElement.dataset.particleCount=String(this.chamber.sculpture.count),this.observeScroll(),this.hero.enter(this.reduced),this.options.host.classList.toggle(`drawing`,!this.reduced&&!location.hash&&scrollY===0&&!this.detailOpen),this.detailOpen&&this.skipIntro(),R.to(this.material.uniforms.uIntro,{value:1,duration:this.reduced||location.hash||scrollY?0:.56,ease:`power2.out`}),this.lastTime=performance.now()/1e3,this.renderer.setAnimationLoop(this.render),this.options.onReady()}catch(e){this.disposed||this.options.onError(e instanceof Error?e:Error(String(e)))}}render=()=>{if(!this.ready||this.disposed||!this.visibility)return;let e=performance.now()/1e3;if(this.detailOpen&&e-this.idleSince>1.1&&!this.dirty&&this.lastRender===this.scroll.value||this.reduced&&this.lastRender===this.scroll.value&&!this.dirty&&this.frame>2||!this.dirty&&!this.reduced&&e-this.lastTime<(this.low?1/32:1/65))return;this.dirty=!1,this.lastRender=this.scroll.value;let t=Math.min(e-this.lastTime,.05);this.lastTime=e,this.pointer.lerp(this.pointerTarget,1-Math.exp(-t*8));let n=this.crossing(this.scroll.value,t),r=n<.315?0:n<.41?1:n<.505?2:3;if(n>=.16&&(this.hero.guide.leave(),this.hero.notes.hide()),this.reduced||this.galleryPose<0||n<.222||n>.58)this.travel=r,this.velocity=0;else{let e=this.travel-r,n=Math.exp(-11*t),i=(this.velocity+11*e)*t;this.travel=r+(e+i)*n,this.velocity=(this.velocity-11*i)*n,Math.abs(this.travel-r)<65e-5&&Math.abs(this.velocity)<.01&&(this.travel=r,this.velocity=0)}let i=Math.min(2,Math.floor(this.travel));this.galleryPose=p.lerp(be[i],be[i+1],this.travel-i),this.gallery.travel=this.travel,this.gallery.approach=this.reduced?0:1-q(.189,.228,n),this.gallery.selected=r,this.gallery.depart=this.reduced?0:q(.577,.635,n),this.lastGallery!==this.galleryPose&&(this.renderer.domElement.dataset.dock=this.galleryPose.toFixed(4),this.lastGallery=this.galleryPose);let a=0,o=0,s=0;n<.161?a=o=0:n<.229?(a=0,o=1,s=q(.161,.229,n)):n<(this.reduced?.61:.581)?a=o=1:!this.reduced&&n<.637?(a=1,o=2,s=q(.581,.637,n)):a=o=2;let c=[Math.min(1,n/.24),p.clamp((this.galleryPose-.24)/.34,0,1),n],l=(n,r)=>{let i=this.worlds[n];i.update(e,t,c[n],this.pointer,this.reduced),this.renderer.setRenderTarget(r),this.renderer.clear(),this.renderer.render(i.scene,i.camera)};l(a,this.targetA),o!==a&&l(o,this.targetB),this.material.uniforms.uProgress.value=s,this.material.uniforms.uFromScene.value=a,this.material.uniforms.uToScene.value=o,this.material.uniforms.uTime.value=this.reduced?0:e,this.options.host.classList.toggle(`twilight`,n>.088),this.renderer.domElement.dataset.guide=n<.16&&this.hero.guide.near?`near`:`away`;let u=n<.08&&!this.detailOpen&&!this.reduced?this.hero.brickAt(this.hero.physical.x,this.hero.physical.y):-1;this.hero.notes.highlight(u),this.renderer.domElement.style.cursor=n<.16&&this.hero.guide.near||u>=0?`pointer`:``,this.renderer.setRenderTarget(null),this.composer.render();let d={chapter:n<.2?`igloo`:n<(this.reduced?.61:.625)?`portfolio`:`connect`,project:r,progress:n,transition:n>.15&&n<.223||!this.reduced&&n>.575&&n<.813},f=`${d.chapter}:${d.project}:${d.transition}`;if(f!==this.lastState&&(this.lastState=f,this.options.onState(d)),this.frame++%8==0||this.reduced){if(n<.16){let e=this.hero.guide.screen;this.renderer.domElement.dataset.guideCenter=Math.round((1+e.x)*innerWidth/2)+`,`+Math.round((1-e.y)*innerHeight/2)}this.renderer.domElement.dataset.chapter=d.chapter,this.renderer.domElement.dataset.progress=n.toFixed(3)}this.frame>55&&this.frame<900&&this.frame%6==0&&!this.reduced&&!this.detailOpen&&(this.frameTimes.push(t),this.frameTimes.length===12&&(this.frameTimes.reduce((e,t)=>e+t,0)/12>.036&&this.pixelRatio>.85&&(this.pixelRatio=Math.max(.8,this.pixelRatio-.15),this.resize()),this.frameTimes.length=0))};navigate(e){this.stopRestore();let t=this.options.journey.offsetHeight-innerHeight;window.scrollTo({top:t*e,behavior:this.reduced?`instant`:`smooth`})}setShape(e){this.dirty=!0,this.chamber.sculpture?.setShape(e,this.reduced)}setDetail(e){this.dirty=!0,this.idleSince=performance.now()/1e3,this.chamber.pointerActive=!1,this.detailOpen=e,this.gallery.setDetail(e,this.reduced)}onPointerMove=e=>{this.detailOpen||this.reduced||!e.isPrimary||(this.hero.tracking=e.pointerType!==`touch`&&e.target===this.renderer.domElement,this.pointerTarget.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),this.hero.physical.copy(this.pointerTarget),this.chamber.pointerActive=e.pointerType!==`touch`||e.buttons>0)};label(e){return this.gallery.label(e)}greet(){this.skipIntro(),this.hero.guide.greet()}onClick=e=>{if(this.scroll.value>.16||this.detailOpen||e.target!==this.renderer.domElement)return;let t=e.clientX/innerWidth*2-1,n=1-e.clientY/innerHeight*2;if(this.hero.guide.hit(t,n)){this.greet();return}if(this.scroll.value>=.08||!e.detail||e.button!==0)return;let r=this.hero.notes.hit(e.clientX,e.clientY);r>=0&&this.navigate(be[r])};onPointerUp=e=>{e.pointerType!==`mouse`&&(this.hero.tracking=!1,this.pointerTarget.set(0,0),this.chamber.pointerActive=!1)};onPointerOut=e=>{e.relatedTarget||(this.hero.tracking=!1,this.pointerTarget.set(0,0),this.chamber.pointerActive=!1)};onVisibility=()=>{this.visibility=!document.hidden,this.dirty=!0,this.lastTime=performance.now()/1e3,this.ready&&!this.disposed&&this.renderer.setAnimationLoop(this.visibility?this.render:null)};onMotionChange=e=>{e.matches&&this.skipIntro(),this.dirty=!0,this.reduced=e.matches,this.pointerTarget.set(0,0),this.material.uniforms.uReduced.value=+!!this.reduced;let t=this.trigger?.getTween();t&&typeof t.duration==`function`&&t.duration(this.reduced?0:.85)};onContextLost=e=>{e.preventDefault(),this.options.onError(Error(`The graphics connection was interrupted. Reload to return to the experience.`))};resize(){if(this.disposed)return;this.dirty=!0;let e=this.options.host.clientWidth||innerWidth,t=this.options.host.clientHeight||innerHeight;this.material.uniforms.uAspect.value=e/t;let n=Math.max(1,this.options.journey.offsetHeight-innerHeight),r=this.extent>0&&(e!==this.viewW||t!==this.viewH)&&Math.abs(n-this.extent)>1;this.extent=n,this.viewW=e,this.viewH=t,r&&this.settleLayout(),this.ready||this.observeScroll(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t),this.targetA.setSize(e*this.pixelRatio,t*this.pixelRatio),this.targetB.setSize(e*this.pixelRatio,t*this.pixelRatio),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(e,t),this.worlds.forEach(n=>n.resize(e/t))}dispose(){this.disposed||(this.disposed=!0,this.options.host.classList.remove(`drawing`),this.renderer.setAnimationLoop(null),this.scrollTween?.kill(),this.trigger?.kill(),R.killTweensOf(this.material.uniforms.uIntro),this.resizeObserver.disconnect(),this.stopRestore(),window.removeEventListener(`resize`,this.settleLayout),window.removeEventListener(`pointerdown`,this.skipIntro),window.removeEventListener(`keydown`,this.skipIntro),window.removeEventListener(`scroll`,this.skipIntro),window.removeEventListener(`wheel`,this.stopRestore),window.removeEventListener(`pointerdown`,this.stopRestore),window.removeEventListener(`scroll`,this.observeScroll),window.removeEventListener(`click`,this.onClick),window.removeEventListener(`pointerup`,this.onPointerUp),window.removeEventListener(`pointercancel`,this.onPointerUp),window.removeEventListener(`pointermove`,this.onPointerMove),window.removeEventListener(`pointerout`,this.onPointerOut),document.removeEventListener(`visibilitychange`,this.onVisibility),this.motionQuery.removeEventListener(`change`,this.onMotionChange),this.renderer.domElement.removeEventListener(`webglcontextlost`,this.onContextLost),this.loading.finally(()=>{this.worlds.forEach(e=>e.dispose()),this.assets.dispose(),this.targetA.dispose(),this.targetB.dispose(),this.composer.passes.forEach(e=>e.dispose()),this.composer.dispose(),this.postScene.traverse(e=>{e instanceof m&&e.geometry.dispose()}),this.material.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}))}};export{pt as Experience};
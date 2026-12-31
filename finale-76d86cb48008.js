import {Gaze} from './gaze.js';
import {Mechanism} from './mechanism-76d86cb48008.js?perf=46319';
const smooth = (a, b, x) => {
  let v = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return v * v * (3 - 2 * v);
};
const names = [
  "多智能体协作",
  "原料工作台",
  "产品研究与交互可视化",
  "屁屁的 AI 工作室",
  "谦语千讯",
  "下一部作品",
  "我的收集",
  "关于我",
];
const copy = [
  "两道题都问暗沉，一道问全脸，一道问眼下。我核对原题后，分开画了两张图。",
  "同事只记得成分名，也能搜到文件正文，再按产品打包取件。",
  "用神经酰胺 NP 的功效曲线查每个时间点，转动光源看珠光水的反光。",
  "《重庆日落》里，先看见玻璃上的屁屁，列车驶出隧道，江面才亮起来。",
  "在公司视频号里，我们拍下油水混合的过程，也把神经酰胺拆成系列短片。",
  "",
  "我把收藏的案例和自己的改稿记录放在一起。选片时能找回喜欢的镜头，给 AI 布置任务时也能说清上次为什么改。",
  "我是江涛。开头说的「另一个我」，就是 AI。\n我们一起搭了座冰屋，造了你眼前这片银河。",
];
const shader = `
varying vec2 uv0;
uniform float aspect,t,focus,scale0,fade;
uniform vec2 orb; uniform float current;
uniform float radius;uniform vec2 beacon;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
void main(){
vec2 p=uv0*vec2(aspect,1.)-vec2(0.,beacon.y);
vec3 col=vec3(.002,.004,.013);
vec2 q=mat2(.966,-.259,.259,.966)*p/scale0;
q.y*=2.22;
float d=length(q),a=atan(q.y,q.x+.0001);
float arm=cos(3.*a-d*16.+t*.08);
vec2 z=vec2(cos(a-d*4.),sin(a-d*4.))*d;
float clouds=noise(z*17.)*.53+noise(z*43.)*.28+noise(z*98.)*.19;
float dust=exp(-d*5.)*(.64+.36*arm)*pow(clouds*1.7,3.);
col+=vec3(.19,.36,.71)*dust+vec3(.78,.79,1.)*exp(-d*21.)+vec3(2.,1.8,1.45)*exp(-d*75.);
for(int i=0;i<3;i++){
 float k=float(i);
 vec2 cell=p*(90.+k*108.)+vec2(t*.12*k,0.);
 float rnd=hash(floor(cell));
 float r=length(fract(cell)-vec2(rnd,hash(floor(cell)+52.)));
 col+=vec3(.63,.81,1.)*smoothstep(.982-.16*dust,.999,rnd)*exp(-r*r*110.)*(.32+dust*2.);
}
float arc=0.;
for(int j=0;j<5;j++){
 float angle=float(j)*1.04719755-.38+t*.025+.55*beacon.x;
 vec2 src=vec2(.72*min(1.,aspect*1.04)*cos(angle),.376*sin(angle));
 float delta=abs(beacon.x-(.484+.048*float(j)));
 float lead=1.-smoothstep(.014,.043,delta);
 float halo=max(.55*lead,1.-step(.25,abs(current-float(j))));
 
 vec2 path=orb-src;
 float f=clamp(dot(p-src,path)/max(dot(path,path),.001),0.,1.);
 vec2 bend=vec2(-path.y,path.x)*(.105*sin(3.14159*f));
 float dist=length(p-src-path*f-bend);
 arc+=(.15+1.6*exp(-pow(abs(f-focus)*6.,2.)))*(exp(-dist*320.)+.15*exp(-dist*50.));
}
col+=arc*sin(focus*3.14159)*vec3(.88,.65,.32);
float ring=length(p/vec2(.72*min(1.,aspect*1.04),.376));

vec3 baseSky=col;
vec2 v=(p-orb)/radius;
float b=length(v);
vec3 gold=vec3(.91,.61,.32);
col+=gold*(.08+.18*focus)*exp(-abs(b-1.)*2.);
if(b<1.){
 float h=sqrt(1.-b*b);
 float silk=sin(16.*v.y+8.*v.x+9.*h+noise(v*4.+t*.11)*6.-t);
 col=mix(vec3(.1,.17,.29),gold,.35+.32*silk)+vec3(.96,.88,.72)*(pow(b,9.)*2.+exp(-length(v+vec2(.32,-.35))*5.)*2.+.18)+gold*pow(abs(silk),12.)*.65;
}
col=mix(col,baseSky,smoothstep(.897,.924,beacon.x));
gl_FragColor=vec4(col*fade,1.);
}`;
export class Finale {
  constructor(
    engine,
    { Scene, Camera, Group, Mesh, Plane, Shader, Light, Sun, Box, Vec },
  ) {
    this.e = engine;
    // A denser ellipsoid replaces only the cornea during the macro shot.
    const shell=this.shell=new Plane(1,1,96,64);
    const {position,normal,uv}=shell.attributes;
    for(let i=0;i<position.count;i++){
      const lon=uv.getX(i)*Math.PI*2, lat=(uv.getY(i)-.5)*Math.PI;
      const x=Math.cos(lat)*Math.sin(lon), y=Math.sin(lat), z=Math.cos(lat)*Math.cos(lon);
      position.setXYZ(i,x*.090,y*.0905,z*.0575);
      const q=Math.hypot(x,y,z*1.57);
      normal.setXYZ(i,x/q,y/q,z*1.57/q);
    }
    this.p=-1;
    this.time = 0;
    this.laps = 0;
    this.pick = -1;
    this.active = -1;
    const scene = (this.scene = new Scene()),
      cam = (this.camera = new Camera(40, 1, 0.01, 100));
    cam.position.z = 2.748;
    scene.environment = engine.gallery.scene.environment;
    const sun = new Sun(0xe1efff, 3);
    sun.position.set(2, 4, 5);
    scene.add(sun, new Light(0xf3f8ff, 0x6f82af, 2));
    this.u = Object.fromEntries(
      ["aspect", "t", "focus", "scale0", "fade", "orb", "radius"].map((k) => [
        k,
        { value: 0 },
      ]),
    );
    this.u.orb.value = [0, 0];
    this.u.current={value:6};
    this.u.beacon = { value: [0, 0] };
    this.sky = new Mesh(
      new Plane(2, 2),
      new Shader({
        uniforms: this.u,
        depthWrite: false,
        depthTest: false,
        vertexShader:
          "varying vec2 uv0;void main(){uv0=position.xy;gl_Position=vec4(uv0,0.,1.);}",
        fragmentShader: shader,
      }),
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    scene.add(this.sky);
    this.v = new Vec();
    this.other = new Vec();
    this.box = new Box();
    this.mech=new Mechanism(engine.gallery);
    const ui = (this.ui = document.createElement("section"));
    ui.id = "orbit";
    ui.hidden = true;
    ui.innerHTML =
      '<div class="oc"><small></small><button></button><p></p></div>';
    document.body.append(ui);
    this.label = ui.querySelector("button");

    // Only deliberate actions pause the orbit. A pointer at rest may be over
    // the core or crossed by every hit target without changing the clock.
    this.elapsed=0;
    this.phase=-.40;
    this.paused=false;
    this.lastTick=null;
    this.visibility=()=>{this.lastTick=null;if(document.hidden && this.flight)this.flight.queued=false};
    for(const name of ["visibilitychange","freeze","resume"])document.addEventListener(name,this.visibility);
    window.addEventListener("pageshow",this.visibility);
    const nav=this.nav=document.createElement("div");
    nav.className="orbit-nav";
    nav.innerHTML='<button>打开星图 ↗</button><button class="toggle" aria-pressed="false">暂停</button>';
    ui.append(nav);
    nav.firstChild.onclick=()=>this.open(6);
    this.toggle=nav.lastChild;
    this.toggle.ariaLabel='暂停环绕';
    this.toggle.onclick=()=>this.pause(!this.paused);
    this.buttons=names.slice(0,7).map((name,i)=>{
      const b=document.createElement("button");
      b.className="hit";
      b.ariaLabel=name;
      ui.append(b);
      b.onfocus=()=>{
        if(this.tabFocus && b.matches(':focus-visible')){
          this.pick=i;
          this.pause(true);
        }
      };
      b.onclick=ev=>{
        if(ev.pointerType==="touch" && i<5 && this.pick!==i){
          this.pick=i;
          this.pause(true);
          return;
        }
        this.open(i);
      };
      return b;
    });
    this.label.onclick=()=>{if(this.active!==5)this.open(this.active)};
    this.label.onfocus=()=>{if(this.tabFocus && this.p<.70)this.pause(true)};
    this.label.nextSibling.onpointerdown=e=>{
      if(e.pointerType==='mouse' && this.p<.7)this.pause(true);
    };
    this.down=()=>{this.tabFocus=false};
    window.addEventListener("pointerdown",this.down,true);
    this.key = (ev) => {
      if (
        engine.detailOpen ||
        engine.reduced ||
        scrollY < 3.465*engine.extent/8.2 ||
        ev.metaKey ||
        ev.altKey ||
        ev.ctrlKey
      )
        return;
      this.tabFocus=ev.key==="Tab";
      const dir = { ArrowLeft: -1, ArrowRight: 1, PageDown: 1, PageUp: -1 }[
        ev.key
      ];
      if (!dir) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if(this.onStage && ev.key.startsWith("Arrow")){
        this.pick=((this.active<5?this.active:dir>0?-1:0)+dir+5)%5;
        this.pause(true);
        this.buttons[this.pick].focus({preventScroll:true});
        return;
      }
      if(ev.repeat)return;
      
      this.step(dir,scrollY/(engine.extent/8.2));
    };
    window.addEventListener("keydown", this.key, true);
    this.back = (ev) => {
      if(!engine.reduced && !engine.detailOpen && ev.cancelable && !ev.ctrlKey &&
         !ev.metaKey && !ev.shiftKey && Math.abs(ev.deltaY)>Math.abs(ev.deltaX) && this.wheel(ev))return;
      if(ev.deltaY>0 && performance.now()<this.holdUntil && !engine.detailOpen){
        ev.preventDefault();return;
      }
      if (
        this.laps &&
        scrollY === 0 &&
        ev.deltaY < 0 &&
        !engine.detailOpen &&
        !engine.reduced
      ) {
        ev.preventDefault();
        this.jump(.998);
        this.laps--;
        this.holdUntil=0;
      }
    };
    this.touch=ev=>{
      this.fling=null;
      this.swipe=ev.touches.length===1 && !engine.reduced && !engine.detailOpen ?
        {y:scrollY,x:ev.touches[0].clientX,finger:ev.touches[0].clientY,t:ev.timeStamp}:null;
      this.start=scrollY===0 ? ev.touches[0].clientY:null;
    };
    // A vertical gesture chooses a shot, never a partial camera pose.
    this.drag=ev=>{
      const s=this.swipe;
      if(!s || engine.detailOpen || engine.reduced || !ev.cancelable ||
         ev.touches.length!==1 || window.visualViewport?.scale>1.01)return;
      const dy=s.finger-ev.touches[0].clientY,dx=s.x-ev.touches[0].clientX;
      const pos=s.y/engine.extent*8.2;
      if((pos>0 || dy>0) && Math.abs(dy)>Math.max(3,Math.abs(dx)*1.1)){
        ev.preventDefault();s.final=true;
        // Commit once the original direction and displacement thresholds are met.
        if(!s.sent && Math.abs(dy)>=18){
          s.sent=true;this.step(Math.sign(dy),pos,true);
        }
      }
    };
    this.cancel=()=>{this.swipe=null;this.start=null};
    this.reverse=ev=>{
      if(!this.swipe?.sent && this.start!==null && ev.changedTouches[0].clientY-this.start>48)
        this.back({deltaY:-1,preventDefault(){}});
      const s=this.swipe;this.cancel();
      if(!s || s.sent || engine.detailOpen || engine.reduced || window.visualViewport?.scale>1.01)return;
      const dy=s.finger-ev.changedTouches[0].clientY,dx=s.x-ev.changedTouches[0].clientX;
      if(Math.abs(dy)<=Math.max(18,Math.abs(dx)*1.1))return;
      if(s.final || (s.y>0 || dy>0)){
        if(ev.cancelable)ev.preventDefault();
        this.step(Math.sign(dy),s.y/engine.extent*8.2,true);
      }else if(dy>0 && s.y<3.465*engine.extent/8.2){
        this.fling={until:performance.now()+1000};
      }
    };
    this.brake=()=>{
      if(!this.fling || engine.detailOpen || engine.reduced || performance.now()>this.fling.until)return;
      if(scrollY>=engine.extent*3.465/8.2){
        this.fling=null;this.advance(1,3.24);
      }
    };
    window.addEventListener('touchcancel',this.cancel,{passive:true});
    window.addEventListener("touchmove",this.drag,{passive:false});
    window.addEventListener('scroll',this.brake,{passive:true});
    window.addEventListener("touchstart", this.touch, { passive: true });
    window.addEventListener("touchend", this.reverse, { passive: false });
    window.addEventListener("wheel", this.back, { passive: false });
  }
  startDemo(){
    if(this.e.reduced || location.hash)return;
    const params=new URLSearchParams(location.search);
    if(params.get("answer")==="1"){
      this.jump(this.e.route(.951,true));this.e.skipIntro();
    }else if(params.get("atlas")==="1" || params.get("orbit")==="1"){
      this.jump(this.e.route(.585,true));
      this.e.travel=5;this.e.velocity=0;this.e.skipIntro();
    }
  }
  pause(stop){
    if(stop&&!this.paused)this.heldPointer=this.e.pointer.clone();
    if(!stop)this.heldPointer=null;
    this.paused=stop;
    if(!stop)this.pick=-1;
    this.lastTick=null;
    this.toggle.textContent=stop?'继续':'暂停';
    this.toggle.setAttribute('aria-pressed',String(stop));
    this.toggle.ariaLabel=stop?'继续环绕':'暂停环绕';
  }
  move(y){
    this.e.stopRestore();
    scrollTo({top:Math.round(y),behavior:'instant'});
  }
  // The post-ice galaxy is a shot in the transition, never a stop.
  // Keep a single readable landing before the portrait. Reverse is symmetric.
  advance(dir,pos,returnTo){
    const e=this.e;
    const about=e.route(.951,true)*8.2, near=e.route(.585,true)*8.2;
    const target=returnTo!=null ? returnTo*8.2 : dir>0 ? (pos<3.465 ? near : pos<about-.035 ? about : 8.2)
                       : (pos>about+.035 ? about : pos>near+.04 ? near : e.route(.515,true)*8.2);
    const start=scrollY/e.extent, end=target/8.2;
    const span=Math.abs(end-start)*8.2;
    const duration=Math.min(target===8.2?540:1260,280+span*395);
    const flight=this.beginShot(dir,start,end,duration);
    this.fling=null;
    e.stopRestore();
    const step=now=>{
      if(this.flight!==flight)return;
      if(e.disposed||e.detailOpen||e.reduced){this.flight=null;return}
      const t=this.shotTime(flight,now);
      const blend=smooth(0,1,t);
      this.move((start+(end-start)*blend)*e.extent);
      if(t<1)requestAnimationFrame(step);
      else this.land(flight);
    };
    requestAnimationFrame(step);
    return true;
  }
  beginShot(dir,start,to,ms){
    // Keep the logical pair of stops when reversing a half-finished shot.
    const origin=this.flight?.dir===-dir ? this.flight.to : start;
    return this.flight={dir,origin,to,ms,started:performance.now()};
  }
  shotTime(shot,now){
    const elapsed=Math.max(0,now-shot.started);
    return Math.min(1,(elapsed+Math.max(0,elapsed-(shot.cut??Infinity))*(shot.extra||0))/shot.ms);
  }
  land(shot){
    if(!shot.queued){this.flight=null;return}
    const e=this.e, near=e.route(.585,true), about=e.route(.951,true);
    const until=performance.now()+650;
    const resume=()=>{
      if(this.flight!==shot)return;
      if(!shot.queued || e.disposed || e.reduced || e.detailOpen || document.hidden){this.flight=null;return}
      // Allow the damped camera to reach the ice dial or the portrait label.
      if(performance.now()<until && ((Math.abs(shot.to-near)<.001 && !this.onStage) ||
          (Math.abs(shot.to-about)<.001 && this.active!==7))){
        requestAnimationFrame(resume);return;
      }
      this.flight=null;
      this.step(shot.dir,shot.to*8.2);
    };
    requestAnimationFrame(resume);
  }
  // Only a new touch sequence can reserve the next stop. Never queue a wheel tail.
  step(dir,pos,touch=false){
    const e=this.e, shot=this.flight;
    if(shot?.dir===dir){
      if(touch && !shot.queued && shot.to>0 && shot.to<1){
        shot.queued=true;
        shot.cut=Math.max(0,performance.now()-shot.started);
        const tail=shot.ms>1000?410:105;
        shot.extra=Math.max(0,(shot.ms-shot.cut)/tail-1);
      }
      return true;
    }
    if(shot){
      if(Math.max(shot.to,shot.origin)*8.2>=3.465)return this.advance(dir,pos,shot.origin);
      return this.glide(shot.origin,dir,true);
    }
    if(pos>=3.465 || (dir>0 && pos>=3.025))return this.advance(dir,pos);
    const stops=[0,.235,.305,.375,.445,.515,.585].map(x=>e.route(x,true));
    const q=pos/8.2;
    const dest=dir>0?stops.find(t=>t>q+.008):stops.reverse().find(t=>t<q-.008);
    return this.glide(dest??0,dir);
  }
  glide(dest,dir,explicit=false){
    const e=this.e;
    if(!explicit && this.flight?.dir===dir)return true;
    const start=scrollY/e.extent;
    const opening=Math.min(start,dest)<e.route(.20,true);
    const ms=opening?Math.max(360,Math.min(1510,Math.abs(dest-start)*8670)):375;
    const shot=this.beginShot(dir,start,dest,ms);
    this.fling=null;
    e.skipIntro();
    e.stopRestore();
    const tick=now=>{
      if(this.flight!==shot)return;
      if(e.detailOpen||e.disposed||e.reduced){this.flight=null;return}
      const t=this.shotTime(shot,now);
      const k=opening?(t*t*(3-2*t)*.27+t*.73):1-(1-t)**3;
      const x=start+(dest-start)*k;
      this.move(x*e.extent);
      e.observeScroll();
      e.trigger.update();
      e.trigger.getTween()?.progress(1);
      e.scrollTween.progress(x);
      if(t>=1)e.dirty=true;
      if(t<1)requestAnimationFrame(tick);
      else this.land(shot);
    }
    requestAnimationFrame(tick);
    return true;
  }
  wheel(ev){
    const h=this.e.extent/8.2;
    const d=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?h:1);
    const now=ev.timeStamp, dir=Math.sign(d);
    const gap=now-this.lastWheel, amount=Math.abs(d);
    // A busy event loop can split a decaying trackpad tail across the normal 165 ms gap.
    // Require an established decline. Equal notches and renewed impulses remain fresh.
    const tail=ev.deltaMode===0 && gap<850 && this.consumed &&
      this.lastAmount<this.wheelPeak && amount<this.lastAmount && amount<=this.wheelPeak*.55;
    const fresh=dir!==this.wheelDir || !(gap<165 || tail);
    this.wheelPeak=fresh?amount:Math.max(this.wheelPeak,amount);
    this.lastAmount=amount;
    this.lastWheel=now;
    this.wheelDir=dir;
    const y=scrollY, lo=3.465*h;
    if(fresh){this.intent=0;this.fling=null;this.consumed=false}
    if(this.consumed){ev.preventDefault();return true}
    if(y<lo && (dir>0 || y>0 || this.flight)){
      ev.preventDefault();
      this.intent=(this.intent||0)+Math.abs(d);
      if(this.intent>=4){this.consumed=true;this.step(dir,y/h)}
      return true;
    }
    // A fresh swipe on the projector should arrive at the close-up too.
    if(fresh)this.fromFifth=dir>0 && y>=3.025*h && y<lo;
    if(y>=lo || this.flight || this.fromFifth){
      ev.preventDefault();
      this.intent=(this.intent||0)+Math.abs(d);
      if(this.intent>=3){
        this.consumed=true;
        this.step(dir,y/h);
      }
      return true;
    }
    if(dir>0 && y<lo && y+d>=lo){
      ev.preventDefault();
      this.consumed=true;
      this.advance(1,y/h);
      return true;
    }
    return false;
  }
  async prime(){
    // Compile the transmission and portrait variants while the initial loader is present.
    const e=this.e,gal=e.gallery,r=e.renderer,prev=r.getRenderTarget(),guide=e.hero.guide;
    const visible=gal.groups.map(g=>g.visible);
    const pivot=guide.pivot.visible;
    try{
      this.mech.group.visible=this.mech.plate.visible=this.mech.halo.root.visible=true;
      const programs=Promise.all([e.prepare(gal.scene,gal.camera),e.prepare(this.scene,this.camera)]);
      this.gaze=new Gaze(this,guide.motion);
      guide.pivot.visible=true;
      for(const pair of this.gaze.pairs){pair.mesh.material=pair.glass;pair.mesh.geometry=pair.shell}
      for(const [m,,coat] of this.gaze.head)m.material=coat;
      await Promise.all([programs,e.prepare(e.hero.scene,e.hero.camera)]);
      if(e.disposed)return;
      r.setRenderTarget(e.targetA);r.render(this.scene,this.camera);
      gal.camera.position.z=6.4;
      gal.groups.forEach(g=>g.visible=true);
      r.render(gal.scene,gal.camera);
      if(!e.disposed){r.setRenderTarget(e.targetB);r.clear();r.render(e.hero.scene,e.hero.camera)}
    }finally{
      guide.pivot.visible=pivot;
      if(this.gaze){
        for(const pair of this.gaze.pairs){
          pair.mesh.material=pair.original;pair.mesh.geometry=pair.geo;
          pair.upper.visible=pair.lower.visible=false;
        }
        for(const [m,base] of this.gaze.head)m.material=base;
      }
      this.mech.reset();gal.groups.forEach((g,i)=>g.visible=visible[i]);r.setRenderTarget(prev);
    }
  }
  open(i) {
    if(i!==5){
      this.returnTo=document.activeElement.closest('#orbit')?document.activeElement:this.label;
      this.lastTick=null;
    }
    if (i === 5) return;
    else
      document.dispatchEvent(
        new CustomEvent("orbit-open", {
          detail: i === 7 ? 9 : i === 6 ? 7 : i + 2,
        }),
      );
  }
  jump(x) {
    this.flight=null;
    this.skipPace=true;
    const e = this.e;
    e.stopRestore();
    window.scrollTo({ top: x * e.extent, behavior: "instant" });
    e.observeScroll();
    e.trigger.update();
    e.trigger.getTween()?.progress(1);
    e.scrollTween.progress(x);
    e.dirty = true;
  }
  // Advance in real time through the blink. A wheel notch may cross the
  // whole interval, or land in it. Neither should strand a half-open lid.
  pace(goal,dt,reduce){
    const prev=this.p;
    if(reduce || prev<.82 || goal<.81 || this.skipPace){
      this.skipPace=false;
      this.blinkTime=2;this.shut=0;
      return goal;
    }
    let next=goal;
    if(Math.max(prev,goal)>.915){
      const speed=prev<.919?.29:prev<.956?.103:prev<.971?.081:
          .034-.012*smooth(.979,.984,prev)*(1-smooth(.987,.992,prev));
      next=prev+Math.max(-dt*speed,Math.min(goal-prev,dt*speed));
    }
    if(this.blinkTime>.71 && ((prev<.959 && next>=.959) || (prev>.972 && next<=.972))){
      this.blinkTime=0;
    }
    const t=this.blinkTime+=dt;
    this.shut=smooth(.044,.147,t)-smooth(.201,.436,t);
    if(t<.604)next=Math.min(.972,Math.max(.958,next));
    return next;
  }
  frame(n, dt, reduce) {
    const p = (this.p = this.pace((n - 0.581) / 0.419,dt,reduce)),
      e = this.e;
    const atlas=!reduce && e.gallery.selected===5 && n>=.517;
    const onStage=this.onStage=atlas && p<.092 && e.gallery.travel>4.7;
    this.arrival=atlas?smooth(4.62,4.98,e.gallery.travel):0;
    if(!atlas && this.wasAtlas===false && this.wasReduced===reduce){
      if(!reduce && !this.paused)this.time+=dt;
      return false;
    }
    this.wasAtlas=atlas;this.wasReduced=reduce;
    this.nav.hidden=!onStage;
    this.nav.style.opacity=this.arrival*(1-smooth(-.045,.09,p));
    this.ui.hidden=!atlas;
    this.ui.classList.toggle('atlas-shot',p<.744);
    this.ui.style.visibility=e.detailOpen?'hidden':'';
    if(!onStage && this.paused)this.pause(false);
    const now=performance.now();
    if(!onStage || this.paused || e.detailOpen || document.hidden){
      this.lastTick=null;
    }else{
      if(this.lastTick!=null)this.elapsed+=(now-this.lastTick)/1000;
      this.lastTick=now;
    }
    this.phase=this.elapsed/4.6-.40;
    if(e.detailOpen)return atlas;
    document.body.classList.toggle("in-orbit",atlas);
    if(!reduce && !this.paused)this.time+=dt;
    if(!atlas){this.mech.reset();return false;}

    if (p >= 0.999 && scrollY >= e.extent - 1 && !e.detailOpen) {
      this.laps++;
      this.holdUntil=performance.now()+360;
      window.dispatchEvent(new Event("orbit-reset"));
      this.jump(0);
    }
    return true;
  }
  portrait(target, now, dt) {
    const {hero,renderer,targetA}=this.e, c=hero.camera, p=this.p;
    const rig=hero.guide.motion;
    hero.guide.elapsed=Math.max(4,hero.guide.elapsed);
    hero.update(now,dt,0,this.e.pointer,false);
    if(p<.991) hero.notes.hide();
    this.gaze??=new Gaze(this,rig);
    this.gaze.render(target,now,dt);
  }
  draw(target, now, dt, ice=false) {
    const e = this.e,
      p = this.p,
      t = this.time,
      renderer = e.renderer,
      A = innerWidth / innerHeight,
      u = this.u;
    if(!ice){renderer.setRenderTarget(target);renderer.clear();}
    this.ui.firstChild.inert = p > .914 || (!this.onStage && p<.85);
    this.ui.firstChild.style.opacity =
      this.arrival*(1-smooth(-.045,.09,p)+smooth(.833,.86,p))*(1-smooth(.893,.915,p));
    const cam = this.camera;
    cam.aspect = A;
    cam.updateProjectionMatrix();
    const focus = smooth(.779, .824, p),
      w = Math.min(1, A * 1.04),
      arrive = smooth(0, 0.17, p);
    const about=smooth(.817,.856,p)*(1-smooth(.898,.921,p));
    this.ui.style.setProperty('--about',smooth(.817,.856,p));
    const nearest=Math.round(this.phase);
    const selected=p<.71?(nearest+5)%5:p<.833?5:7;
    const active=this.pick>=0?this.pick:selected;
    if(!this.paused && this.pick<0 && this.onStage){
      // Fade before the handoff as well as after it.
      this.ui.firstChild.style.opacity*=1-.98*smooth(.419,.50,Math.abs(this.phase-nearest));
    }
    if(active!==this.active){
      this.active = active;
      this.label.textContent =
        active === 5 ? "" : names[active] + "  ↗";
      this.label.previousSibling.textContent =
        active === 5
          ? ""
          : active === 7
            ? "ANOTHER ME"
            : active === 6
              ? "06  /  ATLAS"
              : "回看作品 0" + (active + 1);
      this.label.nextSibling.textContent = copy[active];
    }
    const lift=(innerHeight<=560?.15:.034)*smooth(.02,.14,p)*(1-smooth(.765,.84,p));
    u.current.value=active;
    u.beacon.value[1]=lift;
    u.beacon.value[0] = p;
    u.aspect.value = A;
    u.t.value = t;
    u.focus.value = focus;
    u.scale0.value =
      w * (1.1 + 0.39 * Math.sin(smooth(0.25, 0.47, p) * Math.PI));
    const dive=smooth(.899,.927,p);
    u.scale0.value=u.scale0.value*(1-dive)+dive*(1.6-1.35*smooth(.93,.961,p))*Math.min(1,A*1.6);
    u.fade.value = 1;
    if(this.buttonsShown!==this.onStage){
      this.buttonsShown=this.onStage;
      this.buttons.forEach((b,i)=>b.hidden=i===5||!this.onStage);
    }
    if(ice)return;
    u.beacon.value[1]=0;
    u.scale0.value+=2.7*(1-smooth(.754,.81,p));
    u.orb.value[0]=about*(A>.93?.38*A:0);
    u.orb.value[1]=focus*(.09+about*(A>.93?-.09:.14))*(1-dive);
    u.radius.value=w*(.001+focus*.25+smooth(.893,.927,p)*.62);
    renderer.render(this.scene, cam);
  }
  dispose() {
    this.flight=null;
    window.removeEventListener("pointerdown",this.down,true);
    for(const name of ["visibilitychange","freeze","resume"])document.removeEventListener(name,this.visibility);
    window.removeEventListener("pageshow",this.visibility);
    window.removeEventListener("scroll",this.brake);
    window.removeEventListener("touchmove",this.drag);
    window.removeEventListener("touchstart", this.touch);
    window.removeEventListener("touchend", this.reverse);
    window.removeEventListener("keydown", this.key, true);
    this.ui.remove();
    window.removeEventListener("wheel", this.back);
    this.mech.halo.dispose();
    window.removeEventListener("touchcancel",this.cancel);
    this.shell.dispose();
    this.gaze?.dispose();
    this.sky.geometry.dispose();
    this.sky.material.dispose();
    document.body.classList.remove("in-orbit");
  }
}



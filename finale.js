import {Gaze} from './gaze.js';
import {Mechanism} from './mechanism.js';
const smooth = (a, b, x) => {
  let v = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return v * v * (3 - 2 * v);
};
const names = [
  "多智能体协作",
  "原料工作台",
  "自媒体工作台",
  "珠光研究",
  "屁屁放映室",
  "下一部作品",
  "知识星图",
  "关于我",
];
const copy = [
  "调研提案先试排封面、数据页和品牌页。我看过这三页，再让 AI 排完整份。",
  "同事只记得成分名，也能搜到文件正文，再按产品打包取件。",
  "我会同时选几段素材，把想借用的动作、光线和机位写进同一份创作简报。",
  "我把珠光亮度和析出分开打分，留给技术部决定下一轮先调哪项。",
  "《重庆日落》里，先看见玻璃上的屁屁，列车驶出隧道，江面才亮起来。",
  "",
  "我把收藏的案例和自己的改稿记录放在一起。选片时能找回喜欢的镜头，给 AI 布置任务时也能说清上次为什么改。",
  "我是江涛。新工具可以暂时不会用，但我想每天都知道，AI 今天已经能做到什么。",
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
    this.visibility=()=>{this.lastTick=null};
    for(const name of ["visibilitychange","freeze","resume"])document.addEventListener(name,this.visibility);
    window.addEventListener("pageshow",this.visibility);
    const nav=this.nav=document.createElement("div");
    nav.className="orbit-nav";
    nav.innerHTML='<button>知识星图 ↗</button><button class="toggle" aria-pressed="false">暂停</button>';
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
    this.label.onclick=()=>this.open(this.active);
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
        this.p < 0.07 ||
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
      if(this.p>=.12 && this.p<.70 && ev.key.startsWith("Arrow")){
        this.pick=((this.active<5?this.active:dir>0?-1:0)+dir+5)%5;
        this.pause(true);
        this.buttons[this.pick].focus({preventScroll:true});
        return;
      }
      const stops = [
        .585,.781,.908,.933,.948,.981,.986,.992,1,
      ];
      if(this.p>=.12 && this.p<.70){
        engine.navigate(dir>0?.908:.585);
        return;
      }
      const x = engine.route(engine.fraction);
      engine.navigate(
        dir > 0
          ? (stops.find((v) => v > x + 0.004) ?? 1)
          : (stops.reverse().find((v) => v < x - 0.004) ?? 0.585),
      );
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
    // In the approach, follow the finger through the existing camera scrub.
    // Limit only the release velocity of vertical swipes, leaving taps,
    // horizontal gestures, pinch zoom and scrolling in details to the browser.
    this.drag=ev=>{
      const touch=this.swipe;
      if(!touch || engine.detailOpen || engine.reduced || !ev.cancelable ||
         ev.touches.length!==1 || window.visualViewport?.scale>1.01)return;
      const h=engine.extent/8.2,pos=touch.y/h;
      const dy=touch.finger-ev.touches[0].clientY;
      const dx=touch.x-ev.touches[0].clientX;
      if(!touch.drag && (pos<3.83 || pos>5.87 ||
        (dy<0 && pos<4.70) || (dy>0 && pos>5.06) ||
        Math.abs(dy)<Math.max(3,Math.abs(dx)*1.1)))return;
      ev.preventDefault();
      touch.drag=true;
      touch.velocity=(dy-(touch.dy||0))/Math.max(8,ev.timeStamp-touch.t);
      touch.t=ev.timeStamp;
      touch.dy=dy;
      let target=touch.y+dy;
      if(pos<4.7)target=Math.min(target,4.95*h);
      else if(pos>5.06)target=Math.max(target,4.82*h);
      this.move(target);
    };
    this.reverse=ev=>{
      if(this.start!==null && ev.changedTouches[0].clientY-this.start>48)
        this.back({deltaY:-1,preventDefault(){}});
      this.start=null;
      const touch=this.swipe;
      this.swipe=null;
      if(!touch || engine.detailOpen || engine.reduced)return;
      const dy=touch.finger-ev.changedTouches[0].clientY;
      const dx=touch.x-ev.changedTouches[0].clientX;
      if(Math.abs(dy)<=Math.max(28,Math.abs(dx)*1.15))return;
      const h=engine.extent/8.2,pos=touch.y/h;
      if(touch.drag){
        if(ev.cancelable)ev.preventDefault();
        if(pos>=4.70 && pos<=5.06){
          this.move((dy>0?5.05:4.72)*h+Math.sign(dy)*Math.min(.83*h,Math.max(.105*h,Math.abs(dy))));
          return;
        }
        const coast=ev.timeStamp-touch.t<85?Math.max(-.39*h,Math.min(.39*h,touch.velocity*110)):0;
        const next=(touch.y+dy+coast)/h;
        this.move(h*(pos<4.70?Math.min(next,4.92):Math.max(next,4.85)));
      }else if((pos<4.70 && dy>0)||(pos>5.06 && dy<0)){
        this.fling={dir:Math.sign(dy),until:performance.now()+1200};
      }
    };
    this.brake=()=>{
      const f=this.fling;
      if(!f || engine.detailOpen || engine.reduced || performance.now()>f.until)return;
      const h=engine.extent/8.2;
      if((scrollY/h-4.93)*f.dir>=.035){
        this.fling=null;
        scrollTo({top:Math.round(4.885*h),behavior:"smooth"});
      }
    };
    window.addEventListener("touchmove",this.drag,{passive:false});

    window.addEventListener('scroll',this.brake,{passive:true});
    window.addEventListener("touchstart", this.touch, { passive: true });
    window.addEventListener("touchend", this.reverse, { passive: false });
    window.addEventListener("wheel", this.back, { passive: false });
  }
  startDemo(){
    if(!this.e.reduced && !location.hash && new URLSearchParams(location.search).get("orbit")==="1"){
      this.jump(4.885/8.2);
      this.e.skipIntro();
    }
  }
  pause(stop){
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
  wheel(ev){
    const h=this.e.extent/8.2;
    const d=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?h:1);
    const now=performance.now(), dir=Math.sign(d);
    const fresh=!(now-this.lastWheel<165 && dir===this.wheelDir);
    this.lastWheel=now;
    this.wheelDir=dir;
    const y=scrollY, lo=4.72*h, hi=5.05*h;
    if(fresh){
      this.damping=0;
      this.fling=null;
      this.intent=y>=lo && y<=hi?0:null;
    }
    if(this.intent!=null)this.intent+=Math.abs(d);
    // Compress just the tail of an arriving gesture. No timer scrolls the
    // page and the next gesture may leave immediately in either direction.
    const enter=dir>0 ? y<lo && y+d>=lo : y>hi && y+d<=hi;
    if(enter){
      this.intent=null;
      this.damping=now+410;
      ev.preventDefault();
      const edge=dir>0?lo:hi;
      this.move(edge+dir*Math.min(.15*h,Math.max(.034*h,Math.abs(y+d-edge)*.42)));
      return true;
    }
    if(y>=lo && y<=hi){
      if(this.intent>=3){
        this.intent=null;
        ev.preventDefault();
        this.move((dir>0?hi:lo)+dir*Math.min(.36*h,Math.max(.061*h,Math.abs(d))));
        return true;
      }
      if(now<this.damping){
        ev.preventDefault();
        this.move(y+dir*Math.min(.012*h,Math.abs(d)*.07));
        return true;
      }
    }
    return false;
  }
  async prime(){
    // Compile the transmission and portrait variants while the initial loader is present.
    const e=this.e,gal=e.gallery,r=e.renderer,prev=r.getRenderTarget(),guide=e.hero.guide;
    const visible=gal.groups.map(g=>g.visible);
    const pivot=guide.pivot.visible;
    try{
      gal.groups.forEach((g,i)=>g.visible=i===5);
      // At the join the atlas is visible before the orbit light is added.
      // Warm that two-light variant too, while the loader is still up.
      this.mech.group.visible=this.mech.plate.visible=false;
      await e.prepare(gal.scene,gal.camera);
      if(e.disposed)return;
      r.setRenderTarget(e.targetA);r.clear();r.render(gal.scene,gal.camera);
      this.mech.group.visible=this.mech.plate.visible=true;
      await Promise.all([e.prepare(gal.scene,gal.camera),e.prepare(this.scene,this.camera)]);
      if(e.disposed)return;
      r.setRenderTarget(e.targetA);r.clear();r.render(gal.scene,gal.camera);
      r.clear();r.render(this.scene,this.camera);
      this.gaze=new Gaze(this,guide.motion);
      guide.pivot.visible=true;
      for(const pair of this.gaze.pairs){pair.mesh.material=pair.glass;pair.mesh.geometry=pair.shell}
      for(const [m,,coat] of this.gaze.head)m.material=coat;
      await e.prepare(e.hero.scene,e.hero.camera);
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
    if (i === 5) this.e.navigate(0.951);
    else
      document.dispatchEvent(
        new CustomEvent("orbit-open", {
          detail: i === 7 ? 9 : i === 6 ? 7 : i + 2,
        }),
      );
  }
  jump(x) {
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
    const onStage=!reduce && p>=.115 && p<.70;
    this.nav.hidden=!onStage;
    this.nav.style.opacity=smooth(.115,.16,p)*(1-smooth(.695,.70,p));
    this.ui.hidden = reduce || p < 0.08;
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
    if(e.detailOpen) return p>=0 && !reduce;
    document.body.classList.toggle("in-orbit", !reduce && p > 0.08);
    if(reduce || p<0){this.mech.reset();return false;}
    if(!this.paused)this.time+=dt;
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
    this.ui.firstChild.inert = p > 0.914 || p < 0.11 || (p>.72&&p<.80);
    this.ui.firstChild.style.opacity =
      smooth(0.085, 0.16, p) * (1-smooth(.699,.71,p)+smooth(.794,.819,p)) * (1 - smooth(0.893, 0.915, p));
    const cam = this.camera;
    cam.aspect = A;
    cam.updateProjectionMatrix();
    const focus = smooth(.779, .824, p),
      w = Math.min(1, A * 1.04),
      arrive = smooth(0, 0.17, p);
    const about=smooth(.817,.856,p)*(1-smooth(.898,.921,p));
    this.ui.style.setProperty('--about',smooth(.817,.856,p));
    const nearest=Math.round(this.phase);
    const selected=p<.115?6:p<.71?(nearest+5)%5:p<.833?5:7;
    const active=this.pick>=0?this.pick:selected;
    if(!this.paused && this.pick<0 && p>=.115 && p<.70){
      // Fade before the handoff as well as after it.
      this.ui.firstChild.style.opacity*=1-.98*smooth(.419,.50,Math.abs(this.phase-nearest));
    }
    if(active!==this.active){
      this.active = active;
      this.label.textContent =
        active === 5 ? "关于我  ↓" : names[active] + "  ↗";
      this.label.previousSibling.textContent =
        active === 5
          ? "FUTURE"
          : active === 7
            ? "ANOTHER ME"
            : active === 6
              ? "06  /  ATLAS"
              : "0" + (active + 1) + "  /  05";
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
    this.buttons.forEach((b,i)=>b.hidden=i===5||p>.7||p<.12);
    if(ice)return;
    u.beacon.value[1]=0;
    u.scale0.value+=2.7*(1-smooth(.754,.81,p));
    u.orb.value[0]=about*(A>.93?.38*A:0);
    u.orb.value[1]=focus*(.09+about*(A>.93?-.09:.14))*(1-dive);
    u.radius.value=w*(.001+focus*.25+smooth(.893,.927,p)*.62);
    renderer.render(this.scene, cam);
  }
  dispose() {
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
    this.shell.dispose();
    this.gaze?.dispose();
    this.sky.geometry.dispose();
    this.sky.material.dispose();
    document.body.classList.remove("in-orbit");
  }
}



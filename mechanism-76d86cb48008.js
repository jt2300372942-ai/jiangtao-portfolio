import {E as Group,I as Mesh,G as Plane,at as Torus,it as Ball,n as Round,R as Physical,nt as Shader,ct as Vec,f as Box,h as Geometry,w as Attr,K as Points,q as Dust,x as Sun} from './assets/three-557da1b8b4.js';
const pi=Math.PI,TAU=pi*2;
const ease=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const metal=(color,roughness=.24,m=.8)=>new Physical({color,roughness,metalness:m,clearcoat:.38,envMapIntensity:.84});
function put(g,geo,mat,x=0,y=0,z=0){const obj=new Mesh(geo,mat);obj.position.set(x,y,z);g.add(obj);return obj}
function grain(m){
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 brush;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n brush=position;');
  s.fragmentShader='varying vec3 brush;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float grit=fract(sin(dot(floor(brush*vec3(240.,1820.,1320.)),vec3(12.53,78.71,61.2)))*4518.7);
   roughnessFactor+=.09*(grit-.5); diffuseColor.rgb*=.89+.20*grit;`);
 };return m
}
// A stellar point has finite energy even when its parent crosses the near plane.
function soften(m){
 m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <logdepthbuf_vertex>',`
   gl_PointSize=clamp(gl_PointSize*1.38,1.75,5.2);
   #include <logdepthbuf_vertex>`);
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 d=2.*gl_PointCoord-1.;
   float r2=dot(d,d);
   diffuseColor.a*=1.-smoothstep(.22,1.,r2); outgoingLight*=(1.45*exp(-6.8*r2)+.22*exp(-2.7*r2))*(1.-smoothstep(.55,1.,r2));
   #include <opaque_fragment>`);
 };m.needsUpdate=true;return m;
}
function pearls(star){
 const cluster=star.children[1].children;
 soften(cluster[1].material);
 const moon=new Shader({
  vertexShader:`varying vec3 N;varying vec3 V;
   void main(){vec4 v=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;V=-v.xyz;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec3 N;varying vec3 V;
   void main(){
    vec3 n=normalize(N),v=normalize(V);
    vec3 l=normalize(vec3(-.65,.81,.46));
    float key=dot(n,l),edge=1.-clamp(dot(v,n),0.,1.);
    float cloud=sin(n.y*23.+n.x*6.+sin(7.*n.z))*.021;
    float gloss=max(0.,dot(n,normalize(l+v)));
    vec3 c=mix(vec3(.156,.106,.081),vec3(1.48,.79,.246),smoothstep(-.62,1.,key+cloud));
    c+=vec3(.32,.37,.52)*pow(edge,3.)+vec3(.51,.39,.2)*pow(gloss,9.);
    c+=vec3(1.6,1.54,1.32)*pow(gloss,85.)+vec3(.32,.13,.028)*max(0.,-n.y);
    gl_FragColor=vec4(c,1.);
   }`
 });
 const orb=new Ball(.029,48,32);
 for(const sat of cluster.slice(4,8)){sat.material=moon;sat.geometry=orb}
}
// Roll off studio highlights and cool distant pieces against the night sky.
function finish(holder,i){
 const fog={value:0},light={value:0};
 holder.userData.mist=fog;holder.userData.key=light;
 const set=new Set();
 holder.traverse(obj=>{
  const m=obj.material;if(!m?.isMeshStandardMaterial||set.has(m))return;set.add(m);
  const base=m.onBeforeCompile,key=base.toString();
  m.customProgramCacheKey=()=>key+'finish-'+i;
  if(!m.transmission){m.transparent=true;m.depthWrite=true}
  m.onBeforeCompile=(s,r)=>{
   base.call(m,s,r);s.uniforms.mist=fog;s.uniforms.leading=light;
   s.fragmentShader='uniform float mist,leading;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 nv=normalize(normal),toEye=normalize(vViewPosition);
    vec3 mirrorRay=reflect(-toEye,nv);
    float edge=pow(1.-abs(dot(nv,toEye)),3.);
    float stripLight=exp(-pow(abs(mirrorRay.x+.52+.21*mirrorRay.y)*6.,2.))*smoothstep(-.5,.38,mirrorRay.z);
    float fill=exp(-pow(abs(mirrorRay.y-.47)*4.,2.));
    vec3 cards=vec3(1.,.68,.41)*stripLight+vec3(.65,.78,1.)*fill;
    outgoingLight=outgoingLight*(.85+.16*leading);
    outgoingLight+=vec3(.024,.034,.056)+cards*(.08+.27*metalnessFactor)+edge*vec3(.101,.08,.056);
    outgoingLight=outgoingLight/(1.+`+([.72,.86,1.24,.76,.62][i])+`*outgoingLight);
    outgoingLight=mix(outgoingLight,vec3(.07,.102,.173),mist*.68);
    #include <opaque_fragment>`);
   // Only the rear arc sees this cool bounce. Keep it on the actual surfaces,
   // so the perforations stay open and ice still occludes the passing work.
   if(i===2 || (i===1 && (m.roughness===.34 || m.roughness===.73))){
    const paper=i===1 && m.roughness===.73;
    if(paper){
      s.vertexShader='varying float leafY;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nleafY=position.y;');
      s.fragmentShader='varying float leafY;\n'+s.fragmentShader;
    }
    const response=i===2?`
      float rail=smoothstep(.276,.345,rim);
      float bevel=exp(-pow(abs(rim-.46)*21.,2.));
      float emulsion=smoothstep(.03,.34,landscape.b);
      float slope=.68+.32*smoothstep(-.71,.74,mirrorRay.x+.35*mirrorRay.y);
      float band=mix(.037+.111*emulsion,.275+.092*bevel,rail)+.061*smoothstep(.411,.50,abs(strip.x-.5));
      vec3 bounce=vec3(.66,.82,1.)*band*slope*1.44;
    `:paper?`
      float stepped=smoothstep(.236,.359,leafY);
      float slope=.62+.38*smoothstep(-.55,.89,mirrorRay.x+.6*nv.y);
      vec3 bounce=vec3(.95,.9,.87)*(.075+.182*stepped)*slope*1.2;
    `:`
      float crown=smoothstep(.112,.308,brush.y);
      float sheen=exp(-pow(abs(bank+.08)*3.,2.));
      float slope=.58+.42*smoothstep(-.75,.82,mirrorRay.y-.45*mirrorRay.x);
      vec3 bounce=vec3(.55,.74,1.)*(.038+.109*crown+.054*sheen+.068*rim)*slope*1.08;
    `;
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',response+`
      float rear=smoothstep(.27,.57,mist);
      outgoingLight+=rear*bounce/(1.+2.1*max(outgoingLight.b,outgoingLight.r));
      #include <opaque_fragment>`);
   }

  };
 });
}




function band(){
 const geo=new Torus(.33,.04,24,112),attr=geo.attributes.position;
 for(let i=0;i<attr.count;i++){
  const a=geo.attributes.uv.getX(i)*TAU,b=geo.attributes.uv.getY(i)*TAU;
  const beam=x=>Math.sign(x)*Math.pow(Math.abs(x),.49);
  const radius=.33+.032*beam(Math.cos(b));
  attr.setXYZ(i,Math.cos(a)*radius,Math.sin(a)*radius,.062*beam(Math.sin(b)));
 }
 geo.computeVertexNormals();return geo;
}
function film(g){
 const geo=new Plane(1,1,96,12),a=geo.attributes.position;
 for(let i=0;i<a.count;i++){
  const t=a.getX(i),h=a.getY(i);
  a.setXYZ(i,1.48*t,.255*Math.sin(t*5.3)+h*.456,.32*Math.cos(5.7*t)+h*.18*Math.sin(t*4));
 }
 geo.computeVertexNormals();
 const cell=new Physical({color:0x99aebf,metalness:.48,roughness:.39,clearcoat:.28,side:2,transparent:true,opacity:.92,depthWrite:true});
 cell.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 strip;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n strip=uv;');
  s.fragmentShader='varying vec2 strip;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 frame=vec2(fract(strip.x*5.),strip.y);
  float rim=abs(frame.y-.5);
  if(rim>.334 && rim<.439 && abs(fract(strip.x*26.)-.5)<.29) discard;
  float ridge=.47+.13*sin(strip.x*55.)+.065*cos(strip.x*111.)+.021*sin(strip.x*309.);
  ridge+=.026*sin(strip.x*228.+2.*sin(strip.x*109.))+.014*cos(strip.x*320.);
  float alpha=step(.03,frame.x)*step(frame.x,.97)*step(rim,.30);
  vec3 landscape=mix(vec3(.023,.056,.089),vec3(.19,.266,.32),smoothstep(ridge,ridge+.025,strip.y));
  float ridge2=.34+.12*sin(strip.x*36.+2.51)+.053*cos(strip.x*107.);
  float clouds=sin(strip.x*64.+strip.y*4.)*sin(strip.y*37.-strip.x*55.);
  landscape*=.94+.09*clouds;
  landscape+=vec3(.13,.139,.154)*exp(-abs(strip.y-ridge)*67.);
  landscape*=.56+.44*smoothstep(ridge2,ridge2+.012,strip.y);
  diffuseColor.rgb=mix(vec3(.39,.32,.243),landscape,alpha);
  diffuseColor.a*=mix(.95,.93,alpha);`);
 };
 put(g,geo,cell);
}
function works(i,gal){
 const g=new Group();
 if(i===0){
  for(let j of [-1,1]){
   const hoop=new Group();g.add(hoop);hoop.position.x=j*.212;hoop.rotation.set(j*.79,.34,-.58);
   put(hoop,band(),grain(metal(0x9e9b9a,.22)));
   for(let s of [-1,1])put(hoop,new Torus(.352,.0065,10,112),metal(0xf4ca86),0,0,s*.058);
  }
 }else if(i===1){
  const frost=grain(new Physical({color:0x61829e,roughness:.34,metalness:.33,clearcoat:.46,transparent:true,opacity:.74,side:0}));
  const finishFrost=frost.onBeforeCompile;
  frost.onBeforeCompile=s=>{
   finishFrost(s);
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float bank=dot(brush.xy,vec2(.6,-.82));
    float rim=smoothstep(.35,.57,abs(brush.x))+.56*smoothstep(.24,.344,abs(brush.y));
    float softbox=exp(-pow(abs(bank+.18)*4.,2.));
    float fleck=fract(sin(dot(floor(brush.xy*382.),vec2(7.3,109.24)))*12541.);
    outgoingLight=outgoingLight*.54+vec3(.077,.158,.258)*(.2+softbox+.95*rim)*(.74+.52*fleck);
    diffuseColor.a*=.68+.24*softbox+.29*rim;
    #include <opaque_fragment>`);
  };
  put(g,new Round(1.16,.75,.045,3,.022),frost,0,0,-.13);
  put(g,new Round(.46,.228,.045,3,.022),frost,-.29,.417,-.13);
  for(let j=0;j<4;j++)put(g,new Round(1.065,.71,.016,2,.007),metal(j%2?0xb18750:0xd2b283,.73,.09),j*.012,.062-j*.023,-.086+j*.045).rotation.z=.035-j*.022;
  put(g,new Round(1.16,.66,.048,3,.02),frost,0,-.056,.133).rotation.x=.11;
  put(g,new Round(1.16,.062,.275,3,.03),frost,0,-.36,.006);
  put(g,new Round(1.115,.022,.024,2,.009),metal(0xb6cbdf,.32,.44),0,.27,.177);
  put(g,new Round(.27,.054,.016,2,.007),metal(0xf5cf88),.32,.118,.181).rotation.x=.11;
 }else if(i===2)film(g);
 else if(i===3){
  const drop=gal.exhibits[2].root.children[0].clone();drop.position.set(0,0,0);
  drop.material=drop.material.clone();drop.material.metalness=.21;drop.material.clearcoat=1;drop.material.transmission=.72;drop.material.ior=1.42;drop.material.thickness=.58;drop.material.roughness=.127;
  drop.material.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 R=reflect(-normalize(vViewPosition),normal);
    float phase=5.2*R.y+3.1*R.x+sin(R.x*4.+R.z*2.);
    vec3 iridescence=.55+.45*cos(phase+vec3(0.,2.094,4.188));
    float sheet=pow(.5+.5*sin(phase*.97+R.z*2.),3.);
    outgoingLight=outgoingLight*.34+vec3(.012,.037,.078)+iridescence*sheet*.39;
    outgoingLight+=vec3(.52,.41,.29)*exp(-abs(phase+1.73)*4.)+vec3(.94,.69,.36)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    #include <opaque_fragment>`);
  };g.add(drop);
 }else{
  const machine=gal.exhibits[4].root.clone(true);machine.position.set(0,0,0);machine.rotation.set(-.12,-.79,.045);g.add(machine);
  for(let j=0;j<4;j++)put(machine,new Torus(.139,.007,8,40),metal(j%2?0xeac387:0x465567),.46+j*.026,-.148,0).rotation.y=pi/2;
  g.userData.reels=machine.children.slice(1,3);
  const dark=grain(metal(0x363841,.32)),gold=grain(metal(0xbf7541,.29));
  for(let i=0;i<5;i++)put(machine,new Torus(.154,.0054,8,48),i===4?gold:dark,.402+.019*i,-.148,0).rotation.y=pi/2;
  put(machine,new Round(.67,.027,.37,3,.012),gold,-.09,-.475,0);
  for(const reel of g.userData.reels){
   for(let j=0;j<5;j++){
    const a=j*TAU/5;
    put(reel,new Torus(.06,.005,8,32),gold,.135*Math.cos(a),.135*Math.sin(a),.123);
   }
   put(reel,new Torus(.199,.005,8,64),gold,0,0,.127);
   put(reel,new Torus(.052,.009,8,40),dark,0,0,.148);
   put(reel,new Ball(.025,12,8),gold,0,0,.151);
  }
  machine.children[3].visible=false;
  for(const z of [.58,.606,.628])put(machine,new Torus(.133,.014,10,56),z===.606?gold:dark,z,-.148,0).rotation.y=pi/2;
  const lens=metal(0x476488,.104,.44);
  lens.emissive.setHex(0x231718);lens.clearcoat=1;
  lens.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 p=normal.xy;
    float spec=exp(-32.*dot(p-vec2(.21,.14),p-vec2(.21,.14)));
    float bounce=exp(-13.*dot(p-vec2(.52,-.24),p-vec2(.52,-.24)));
    outgoingLight=outgoingLight*.18+vec3(.34,.68,1.)*spec+vec3(1.53,.6,.16)*bounce;
    #include <opaque_fragment>`);
  };
  put(machine,new Ball(.122,36,24).scale(.38,1,1),lens,.621,-.148,0);
  for(const x of [-.42,.24])for(const y of [-.308,-.052])put(machine,new Ball(.014,8,6),gold,x,y,.278);
  for(const obj of machine.children.slice(0,3)){
   const m=obj.material.clone();obj.material=grain(m);
   m.envMapIntensity=.69;m.metalness=.73;m.roughness=.31;
   const brushFinish=m.onBeforeCompile;
   m.onBeforeCompile=s=>{
    brushFinish(s);
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      float shade=smoothstep(-.22,.31,brush.y-.61*brush.x+.13*brush.z);
      float highlight=exp(-pow(abs(brush.y-.43*brush.x-.078)*7.,2.));
      float copper=smoothstep(.125,.26,diffuseColor.r-diffuseColor.b);
      outgoingLight*=mix(vec3(.71,.69,.62),vec3(1.08,.69,.43),copper)*(.51+.53*shade);
      outgoingLight+=vec3(.27,.16,.083)*highlight*(.19+.81*copper);
      #include <opaque_fragment>`);
   };
  }
 }
 g.updateWorldMatrix(false,true);
 const box=new Box().setFromObject(g,true),size=Math.max(...box.getSize(new Vec()).toArray());
 const holder=new Group();holder.add(g);g.position.sub(box.getCenter(new Vec()));holder.userData.size=size;
 return holder
}
// An inset five-star dial and a single travelling glint, all driven by the
// same phase. The glint follows a quadratic through the projected live star.
// Geometry is depth-tested so a foreground exhibit always occludes the light.
class Relay {
 constructor(parent,plate){
  this.pins=new Group();plate.add(this.pins);
  const m=metal(0xf6c579,.22,.68);
  this.stars=Array.from({length:5},(_,i)=>{
   const a=-2.66-i*TAU/5;
   return put(this.pins,new Ball(.021,14,10),m,.538*Math.cos(a),.538*Math.sin(a),.042);
  });
  const u=this.u={};
  for(const key of ['from','via','to'])u[key]={value:new Vec()};
  for(const key of ['head','light','spark','echo'])u[key]={value:0};
  const shader=(geo,vs,fs)=>{
   const obj=put(parent,geo,new Shader({uniforms:u,depthWrite:false,transparent:true,
    blending:2,side:2,vertexShader:vs,fragmentShader:fs}));
   obj.frustumCulled=false;
   obj.renderOrder=11;
   obj.material.forceSinglePass=true;
   return obj;
  };
  const vs=`
    uniform vec3 from,via,to;
    uniform float head;
    varying vec2 v;
    vec3 curve(float s){
      return mix(from,to,s)+4.*s*(1.-s)*(via-.5*(from+to));
    }`;
  this.arc=shader(new Plane(1,1,72,1),vs+`
   void main(){
    v=uv;
    vec3 p=curve(uv.x);
    vec2 d=(curve(uv.x+.001)-p).xy;
    p.xy+=normalize(vec2(-d.y,d.x)+vec2(.000001))*.073*(uv.y-.5);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,`
   varying vec2 v;
   uniform float light,head;
   void main(){
    float age=head-v.x;
    float tail=smoothstep(-.048,.018,age)*(1.-smoothstep(.01,.79,age));
    float d=(v.y-.5)*2.;
    float trail=(.48+.52*tail)*smoothstep(.0,.14,v.x)*(1.-smoothstep(.87,1.,v.x));
    vec3 tint=mix(vec3(1.,.44,.11),vec3(1.,.82,.48),tail);
    gl_FragColor=vec4(tint*(1.67*exp(-42.*d*d)+.30*exp(-5.5*d*d)),light*trail);
   }`);
  const flareFs=`
    varying vec2 v;
    uniform float spark,light,echo;
    void main(){
      vec2 st=2.*v-1.;
      float r2=dot(st,st);
      float ray=(exp(-abs(st.x)*84.-abs(st.y)*5.8)+exp(-abs(st.y)*84.-abs(st.x)*6.2));
      float haze=.43*exp(-r2*5.2)+.57*exp(-r2*36.);
      float hot=2.3*exp(-r2*191.)+.62*ray;
      vec3 tint=vec3(1.,.49,.092)*haze+vec3(1.,.89,.6)*hot;
      gl_FragColor=vec4(tint*(1.-smoothstep(.55,1.,r2)),INTENSITY);
    }`;
  this.glow=['spark','light','echo'].map((k,i)=>shader(new Plane(1,1),vs+`
    void main(){
      v=uv;
      vec4 p=modelViewMatrix*vec4(${['via','curve(clamp(head,0.,1.))','to'][i]},1.);
      p.xy+=position.xy*${['.47','.34','.86'][i]};
      gl_Position=projectionMatrix*p;
    }`,flareFs.replace('INTENSITY',k)));
  this.glow[2].renderOrder=12;
 }
 update(f,star,camera,hold){
  const u=this.u,phase=f.phase,id=Math.round(phase),s=phase-id;
  const time=(s+.409)/.433;
  const link=.77*hold*f.arrival;
  const light=u.light.value=link*ease(.01,.20,time)*(1-ease(.88,1.08,time));
  const echo=u.echo.value=link*ease(.73,1.03,time)*(1-ease(1.07,1.54,time));
  const spark=u.spark.value=link*ease(.21,.47,time)*(1-ease(.73,1.12,time));
  u.head.value=ease(.09,1.,time);
  this.pins.rotation.z=phase*TAU/5;
  this.pins.scale.setScalar(hold);
  star.children[1].children[3].scale.multiplyScalar(1+.19*echo);
  // The original dial keeps its live rotation throughout the pullback.
  star.children[1].children[1].rotation.z=-phase*TAU/5*.52;
  const index=(id+5)%5;
  for(let i=0;i<5;i++)this.stars[i].scale.setScalar(1+(i===index?.65*spark:0));
  this.arc.visible=light>.0001;
  this.glow[0].visible=spark>.0001;
  this.glow[1].visible=this.arc.visible;
  this.glow[2].visible=echo>.0001;
  if(!this.arc.visible && !this.glow[0].visible && !this.glow[2].visible)return;
  const obj=f.mech.items[index],origin=u.from.value.copy(obj.position);
  origin.y+=obj.scale.x*obj.userData.size*.19;
  origin.x+=obj.scale.x*obj.userData.size*.09;
  const project=(obj,out)=>{
    obj.getWorldPosition(out);
    // Refracted glints appear on the near ice facet at the same bearing.
    out.lerp(camera.position,(1.13-out.z)/(camera.position.z-out.z));
  };
  project(this.stars[index],u.via.value);
  project(star.children[1].children[3],u.to.value);
 }
}



// One continuous orbit in world space. The back arc goes behind the ice;
// the five filaments run from their moving objects to the projected star.
class Halo {
 constructor(scene){
  const root=this.root=new Group(); scene.add(root);
  this.links=Array.from({length:5},()=>new Vec());
  const u=this.u={
    clock:{value:0},level:{value:0},wide:{value:0},tilt:{value:.226},phase:{value:0},centre:{value:new Vec()},
    orbit:{value:new Vec()},nucleus:{value:new Vec()},sources:{value:this.links}
  };
  // One indexed strip batch for the orbit and five thinner light paths.
  const N=176, vertices=[],meta=[],indices=[];
  for(let lane=0;lane<6;lane++){
   for(let j=0;j<=N;j++){
    const i=vertices.length/3;
    for(let sign of [-1,1]){vertices.push(0,0,0);meta.push(j/N,sign,lane)}
    if(j<N)indices.push(i,i+1,i+2,i+1,i+3,i+2);
   }
  }
  const geo=new Geometry();
  geo.setIndex(indices);
  geo.setAttribute("position",new Attr(vertices,3));
  geo.setAttribute("param",new Attr(meta,3));
  const material=new Shader({
   uniforms:u,transparent:true,depthWrite:false,depthTest:true,side:2,blending:2,
   vertexShader:`
    uniform vec3 orbit,centre,nucleus,sources[5];
    uniform float clock,wide,tilt;
    attribute vec3 param;
    varying vec4 v;
    vec3 point(float t,float lane){
      if(lane<.5){
        float a=t*6.2831853;
        float x=orbit.x*sin(a);
        return centre+vec3(x,tilt*x-orbit.y*cos(a),orbit.z*cos(a));
      }
      vec3 start=sources[int(lane)-1];
      vec3 delta=nucleus-start;
      vec3 side=vec3(-delta.y,delta.x,0.);
      return start+delta*t+sin(t*3.14159265)*(.103*side+vec3(0.,0.,.38));
    }
    void main(){
      float lane=param.z, t=param.x;
      vec3 pos=point(t,lane);
      vec3 next=point(t+.0009,lane);
      vec4 eye=modelViewMatrix*vec4(pos,1.);
      vec4 b=modelViewMatrix*vec4(next,1.);
      vec2 tangent=eye.xy*b.z-b.xy*eye.z;
      vec2 normal=normalize(vec2(-tangent.y,tangent.x)+vec2(1e-7));
      eye.xy+=normal*param.y*(-eye.z)*(lane<.5?.0135:.0095)/projectionMatrix[1][1];
      v=vec4(param,pos.z);
      gl_Position=projectionMatrix*eye;
    }`,
   fragmentShader:`
    uniform float clock,wide,level,phase;
    varying vec4 v;
    float bell(float k,float x){return exp(-k*x*x);}
    void main(){
      float t=v.x, lane=v.z, d=v.y;
      float depth=smoothstep(-1.85,1.55,v.w);
      float fine=max(.055,.49*fwidth(d));
      float line=bell(1./(fine*fine),d)*min(1.,.10/fine);
      float halo=bell(8.,d);
      vec3 rgb;
      if(lane<.5){
        float a=6.2831853*t-clock*.245;
        float hot=pow(.5+.5*cos(3.*a+.34*sin(2.*a)),14.);
        float ripple=.5+.5*sin(5.*a+1.27);
        float satellite=pow(.5+.5*cos(a*2.+clock*.15),480.);
        float dust=pow(.5+.5*cos(238.*a+clock*57.9),6.);
        float rim=line*(.34+.46*hot)+bell(100.,d-.27)*(.016+.061*ripple);
        float radiance=(rim+.038*halo+.085*hot*halo+.24*satellite*bell(15.,d)+.14*dust*bell(44.,d));
        vec3 tint=mix(vec3(.45,.68,1.),vec3(1.,.72,.34),.43+.34*depth+.22*hot);
        float pin=pow(.5+.5*cos(5.*(6.2831853*t-phase)),770.);
        float notch=pow(.5+.5*cos(5.*(6.2831853*t-phase)),6.);
        float rays=pin*(.76*bell(8.,d)+1.87*bell(54.,d));
        rgb=tint*radiance*(.67+.52*depth)*(.70+.4*ripple)*(1.-.95*notch*wide);
        rgb+=mix(tint,vec3(1.,.85,.49),.74)*rays*(1.-smoothstep(.07,.66,wide));
      }else{
        float travel=fract(.152*clock+.382*lane);
        float glimmer=bell(92.,travel-t);
        float ends=smoothstep(.0,.10,t)*(1.-smoothstep(.76,1.,t));
        float flow=.53+.19*cos(5.4*t-clock*.86+lane*2.2)+.43*glimmer;
        vec3 hue=mix(vec3(.51,.71,1.),vec3(1.,.70,.35),.27+.50*t+.17*glimmer);
        rgb=hue*ends*flow*(.46*line+.052*halo+.065*glimmer*bell(23.,d))*(.6+.4*depth)*(.94+.06*wide);
      }
      gl_FragColor=vec4(rgb,level);
    }`
  });
  material.forceSinglePass=true;
  const strip=put(root,geo,material);strip.frustumCulled=false;strip.renderOrder=9;
  this.root.visible=false;
 }
 update(f,block,star,cam,radius,Y,Z,arrive,level,angle,tilt,lift){
  const u=this.u;
  this.root.visible=level>.001;
  if(!this.root.visible)return;
  u.level.value=level;u.tilt.value=tilt;u.phase.value=angle;u.wide.value=arrive;u.clock.value=f.time;
  u.orbit.value.set(radius,Y,Z);
  u.centre.value.copy(block.position);u.centre.value.y+=lift;
  const core=u.nucleus.value;
  star.children[1].children[3].getWorldPosition(core);
  core.lerp(cam.position,(1.04-core.z)/(cam.position.z-core.z));
  for(let i=0;i<5;i++){
    const a=angle-i*TAU/5,k=Math.cos(a),x=radius*Math.sin(a);
    this.links[i].set(x,tilt*x-Y*k,Z*k).add(u.centre.value);
  }
 }
 dispose(){const strip=this.root.children[0];strip.material.dispose();strip.geometry.dispose();this.root.removeFromParent()}
}
export class Mechanism{
 constructor(gal){
  this.gal=gal;this.group=new Group();this.group.visible=false;gal.scene.add(this.group);
  this.items=Array.from({length:5},(_,i)=>works([0,1,3,2,4][i],gal));this.group.add(...this.items);
  this.items.forEach((item,i)=>finish(item,[0,1,3,2,4][i]));pearls(gal.exhibits[5].root);
  this.sun=new Sun(0xffd6a2,1.85);this.group.add(this.sun);
  const plate=this.plate=new Group();gal.exhibits[5].root.add(plate);
  const brass=grain(metal(0xc99751,.26)),edge=metal(0xf0bf78,.19);
  for(const r of [.625,.664])put(plate,new Torus(r,.006,8,128),edge,0,0,.018);
  put(plate,new Torus(.645,.023,16,144),brass);
  for(let i=0;i<4;i++){
   const a=i*pi/2;
   put(plate,new Ball(.04,22,14),brass,.646*Math.cos(a),.646*Math.sin(a),.024);
   put(plate,new Ball(.018,16,12),edge,.646*Math.cos(a),.646*Math.sin(a),.054);
  }
  this.relay=new Relay(this.group,plate);
  this.sweep={value:0};
  const ice=gal.groups[5].getObjectByName('project-5');
  this.ice=ice;this.rim=gal.groups[5].children.find(v=>v.geometry===ice.geometry&&v!==ice);
  const m=ice.material, hook=m.onBeforeCompile;
  m.customProgramCacheKey=()=> 'atlas-open';
  m.onBeforeCompile=(s,r)=>{
   hook.call(m,s,r);s.uniforms.openIce=this.sweep;
   s.fragmentShader='uniform float openIce;\n'+s.fragmentShader.replace('void main() {',`void main() {
     float edgeDistance=length(crystalP.xy*vec2(1.,.82))+.09*vein(crystalP.xy*8.)+.045*vein(crystalP.xy*26.);
     if(edgeDistance<openIce*1.98)discard;`);
  };m.needsUpdate=true;
  this.halo=new Halo(gal.scene);
  this.v=new Vec();this.reset()
 }
 reset(){
  this.gal.exhibits[5].root.children[1].children[1].rotation.z=0;
  this.gal.exhibits[5].root.children[2].rotation.x=0;
  this.group.visible=this.plate.visible=this.halo.root.visible=false;
  this.sweep.value=0;if(this.rim)this.rim.visible=true;this.ice.visible=true
 }
 // Keep the same camera and the live gallery pose on both sides of the cut.
 update(f,dt){
  const {gal,items,group,plate}=this,p=f.p,t=f.time,cam=gal.camera,block=gal.groups[5],star=gal.exhibits[5].root;
  // Orbit in the gallery itself. Keep the live camera and the original
  // crystal silhouette until the visitor moves through the dial.
  const A=cam.aspect,open=ease(.075,.723,p),pass=ease(.626,.792,p);
  const hold=1-ease(-.021,.39,p),reveal=ease(4.36,4.87,gal.travel);
  const phase=f.phase;
  const angle=(phase-.088*Math.sin(TAU*phase))*TAU/5;
  const compact=Math.min(1,A/.99),narrow=1-ease(.58,1.16,A);
  const portrait=1-ease(.51,.77,A);
  const tilt=.216+.099*narrow;
  const radius=Math.min(2.89,(1.53+.14*narrow)*A/cam.zoom);
  // Lift the far side in portrait while reserving room below the near arc
  // for the caption. The projected star stays in the middle of the ice.
  const Y=.847+.656*portrait,Z=1.78;
  const rise=.134+.11*narrow+.292*portrait+.09*(1-ease(580,840,innerHeight));
  const frontRoom=innerHeight<720 && A<1.3?.085:0;
  const lift=(rise+frontRoom)*reveal;
  group.visible=plate.visible=gal.selected===5 && reveal>.001;
  if(!group.visible){this.halo.root.visible=false;return}
  const r=block.rotation;
  block.scale.setScalar(block.scale.x*(1-.2*open));
  r.set(r.x*(1-open),r.y*(1-open),r.z*(1-open));
  const sr=star.rotation;
  sr.set(sr.x*(1-open),sr.y*(1-open),sr.z*(1-open),'ZXY');
  star.position.x=.015*(1-open);
  const offset=block.position.y+lift;
  cam.position.set(cam.position.x*(1-open),cam.position.y*(1-open),cam.position.z-pass*6.57);
  cam.lookAt(0,0,-pass);cam.updateMatrixWorld();
  this.halo.update(f,block,star,cam,radius,Y,Z,reveal,hold*reveal,angle,tilt,lift);
  const cross=star.children[2];
  cross.rotation.z*=1-open;
  cross.rotation.x=-1.14*open;
  this.sweep.value=open;this.ice.visible=open<.999;
  if(this.rim)this.rim.visible=open<.02;
  star.children[1].children[3].scale.multiplyScalar(1-ease(.06,.47,pass));
  plate.scale.setScalar(1);
  this.sun.position.set(3.3*Math.sin(t*.34+angle*.35),2.6,4.2);
  this.sun.intensity=.74*reveal*(1-open);
  const buttons=f.buttons;
  for(let i=0;i<5;i++){
   const a=angle-i*TAU/5,k=Math.cos(a),obj=items[i],x=radius*Math.sin(a);
   const h=f.pick>=0?+(f.active===i):ease(.76,.98,k),gain=obj.userData.gain=(obj.userData.gain||0)+(h-(obj.userData.gain||0))*(1-Math.exp(-dt*12));
   obj.position.set(x+block.position.x,offset-Y*k+tilt*x,Z*k+block.position.z);
   obj.userData.mist.value=.84*(1-ease(-1,.59,k));
   obj.userData.key.value=gain;
   obj.rotation.set([.12,.24,-.16,.1,.01][i]+.19*Math.sin(a+.6*i),
     [.08,-.61,.03,-.1,-.06][i]-.48*Math.sin(a)+.106*Math.sin(t*.35+i),
     [.26,.11,-.58,-.15,-.14][i]+.20*Math.sin(a+.8*i));
   const diameter=(.516+.158*gain+.039*k)*(.54+.46*compact);
   obj.scale.setScalar(reveal*hold*diameter/obj.userData.size);
   obj.visible=reveal*hold>.001;
   obj.children[0].userData.reels?.forEach(r=>r.rotation.z=-.34*t);
   this.v.copy(obj.position).project(cam);
   const b=buttons[i];b.style.left=50*(1+this.v.x)+'%';b.style.top=50*(1-this.v.y)+'%';b.style.zIndex=String(3+Math.round(2*k));
   const size=Math.max(44,Math.min(164,innerHeight*cam.zoom*diameter/(4.41*(1-Z*k/6.4))));
   b.style.width=size+'px';
   b.style.pointerEvents=k<0 && Math.abs(x)<.69?'none':'auto';
  }
  this.relay.update(f,star,cam,hold);
  this.v.copy(block.position).project(cam);buttons[6].style.left='50%';buttons[6].style.top=50*(1-this.v.y)+'%';buttons[6].style.zIndex=2;
 }
}


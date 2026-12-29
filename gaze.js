import {I as Mesh,G as Plane,nt as Shader,ct as Vec} from './assets/three-557da1b8b4.js';
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// Shared head coordinates keep the coat continuous across both lid hinges.
const fiber=`
float fh(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float fn(vec2 p){vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(k),fh(k+vec2(1.,0.)),f.x),mix(fh(k+vec2(0.,1.)),fh(k+1.),f.x),f.y);}
vec2 center(float side){return mix(vec2(-.22135,.5958),vec2(.55925,.6054),side);}
float pile(vec2 q,float side){
 q.x*=side*2.-1.;
 // Short tufts comb down and out over the cheeks, rising gently over the socket.
 vec2 a=vec2(q.x,q.y+.36*q.x+.12*length(q+vec2(.07,.05))-.021*exp(-110.*dot(q,q)));
 float fade=1.-smoothstep(.0006,.0044,length(fwidth(q)));
 float coarse=fn(a*vec2(86.,309.))-.5;
 a.y+=.0017*(fn(a*vec2(132.,286.))-.5);
 float mid=fn(a*vec2(212.,945.))-.5;
 float fine=fn(vec2(a.x*294.,a.y*1640.+a.x*260.))-.5;
 return (.31*coarse+.59*mid+.55*fine)*fade+.13*coarse;
}
vec3 russet(vec2 q,float side,float blink){
 float r=length(q*vec2(1.+.055*side,1.));
 float grove=fn(q*vec2(47.,82.))-.5;
 float key=1.+q.y*.93+q.x*.29+.045*side;
 float f=pile(q,side);
 float socket=exp(-pow(abs(r-.086)*47.,2.))*(1.-smoothstep(.0,.55,blink));
 vec3 coat=vec3(.741,.219,.066)*key*(1.+.58*f+.069*grove);
 coat*=1.+.057*exp(-pow(abs(r-.117)*46.,2.))*(1.-blink);
 coat*=1.-socket*(.29+.74*q.y);
 return coat;
}
`;
function lidMesh(top,side,amount){
 const g=new Plane(1,1,80,32);
 const mat=new Shader({side:2,uniforms:{top:{value:top},sideEye:{value:side},closeEye:amount},
 vertexShader:`
 uniform float top,sideEye,closeEye;
 varying vec3 localP;varying vec3 fold;
 void main(){
  float x=sin((uv.x-.5)*3.1415926),span=sqrt(max(0.,1.-x*x));
  float seam=-.263*span-.022*sideEye*x;
  float lead=mix(top*1.07,seam-.019*top,closeEye);
  lead-=top*.64*x*x*closeEye*(1.-closeEye);
  float phi=mix(lead,top*2.22,uv.y);
  float dist=abs(phi-lead)*span;
  float roll=sin(min(1.,dist*4.8)*3.14159);
  float thick=.0035+.003*roll;
  vec3 v=vec3(.095*x,.092*span*sin(phi),.059*span*cos(phi));
  v.z+=thick+.0025*span;
  float a=sideEye*.26;
  v.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*v.xz;
  localP=v;fold=vec3(dist,span,x);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
 }`,
 fragmentShader:fiber+`
 varying vec3 localP;varying vec3 fold; uniform float top,sideEye,closeEye;
 void main(){
  vec2 q=localP.xy;
  float d=fold.x+.016*pile(q,sideEye);
  float w=smoothstep(.25,.89,fold.y)*(.36+.64*smoothstep(.0,.29,closeEye));
  float seam=(1.-smoothstep(.002,.048+.017*closeEye,d))*w;
  float shadow=exp(-max(d,0.)*8.);
  float ridge=exp(-pow(abs(d-.17)*7.,2.));
  vec3 skin=russet(q,sideEye,closeEye);
  skin*=1.+w*(.124*top*ridge-(.46-.13*top)*shadow);
  skin*=1.-.64*seam*smoothstep(.04,.74,closeEye);
  gl_FragColor=vec4(skin,1.);
 }`});
 const obj=new Mesh(g,mat);obj.frustumCulled=false;return obj;
}
function hair(mesh,amount){
 const mat=mesh.material.clone(),base=mesh.material.onBeforeCompile;
 mat.customProgramCacheKey=()=> 'pipi-coat-8';
 mat.onBeforeCompile=(s,r)=>{
  base.call(mat,s,r);s.uniforms.lidAmt=amount;
  s.fragmentShader='uniform float lidAmt;\n'+fiber+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 st=ppLocal.xy;
    float side=step(.17,st.x);
    vec2 q=st-center(side);
    float r=length(q);
    float area=(1.-smoothstep(.21,.59,r))*smoothstep(.22,.69,ppLocal.z);
    vec3 soft=outgoingLight*vec3(1.02,.93,.90)*(1.+.51*pile(q,side));
    // Use the same mantle on the moving lids and the surrounding face.
    vec3 chestnut=mix(russet(q,side,lidAmt),soft,smoothstep(.106,.204,r));
    outgoingLight=mix(outgoingLight,chestnut,area);
    #include <opaque_fragment>`);
 };return mat
}
function glass(sky,amount,blink,look,side){
 return new Shader({uniforms:{skyMap:{value:sky},strength:amount,lid:blink,look,sideEye:{value:side}},
 vertexShader:`varying vec3 N;varying vec3 loc;void main(){N=normalMatrix*normal;loc=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:fiber+`varying vec3 N;varying vec3 loc;uniform sampler2D skyMap;uniform float strength,lid,look,sideEye;
 void main(){
  float a=-.26*sideEye;
  vec2 q=vec2(cos(a)*loc.x+sin(a)*loc.z,loc.y)/vec2(.09,.0905);
  float r=length(q);
  vec3 n=normalize(N);
  float span=sqrt(max(0.,1.-q.x*q.x));
  float edge=span*mix(.92,-.26*span,lid)-q.y;
  float shelter=smoothstep(-.044,.38,edge);
  vec2 gaze=vec2(.07*look,.033*look-.07*lid);
  vec3 base=vec3(.184,.120,.087)+vec3(.022,.042,.086)*smoothstep(-.12,.67,n.y);
  vec2 ray=mat2(.98,-.18,.18,.98)*(q-gaze-vec2(.0,.03))*(.97+.64*r*r);
  vec3 galaxy=texture2D(skyMap,clamp(.5+ray,.001,.999)).rgb;
  vec2 b=(n.xy-gaze*.53-vec2(.123,.264))*vec2(.79,1.28);
  b.y+=.21*b.x+.73*b.x*b.x;
  float windowLight=1.-smoothstep(.035,.084,pow(pow(abs(b.y),4.)+pow(.58*abs(b.x),4.),.25));
  float hazy=exp(-dot(b,b)*42.);
  vec3 sky=vec3(.30,.54,.995)*(.56*windowLight+.14*hazy);
  sky+=vec3(.23,.38,.59)*exp(-1650.*dot(b+vec2(.133,-.012),b+vec2(.133,-.012)));
  base+=vec3(.06,.07,.087)*exp(-dot(b,b)*6.)+sky*shelter+vec3(.043,.056,.077)*pow(r,3.);
  base+=vec3(.027,.015,.009)*exp(-12.*dot(q-vec2(.1,-.5),q-vec2(.1,-.5)));
  base+=galaxy*strength*(1.-smoothstep(.39,.87,r))*(.34+.66*shelter);
  base*=(1.-.60*smoothstep(.72,1.,r))*(.66+.34*shelter);
  vec2 coat=loc.xy;
  // Break the silhouette only at the scale of a few individual fibres.
  float fuzz=pile(coat,sideEye);
  float margin=max(r,abs(q.y)*1.14+.44*q.x*q.x);
  float fringe=smoothstep(.92,1.025,margin+.044*fuzz);
  base=mix(base,russet(coat,sideEye,lid)*.85,fringe*(1.-smoothstep(.035,.41,lid)));
  if(lid>.985)discard;
  gl_FragColor=vec4(base,1.);
 }`})
}


function velvet(mesh,isBrow){
 const mat=mesh.material.clone(),base=mesh.material.onBeforeCompile;
 mat.customProgramCacheKey=()=>isBrow?'brow-pile':'muzzle-pile';
 mat.onBeforeCompile=(s,r)=>{
   base.call(mat,s,r);
   s.fragmentShader=fiber+s.fragmentShader.replace('#include <opaque_fragment>',isBrow?
   `outgoingLight*=vec3(.88,.71,.65)*(1.+.51*pile(ppLocal.xy,1.));
     #include <opaque_fragment>`:
   `outgoingLight*=1.+.45*pile(ppLocal.xy,step(.0,ppLocal.x));
     #include <opaque_fragment>`);
 };return mat;
}
export class Gaze{
 constructor(f,rig){
  this.f=f;this.rig=rig;this.amount={value:0};this.ref={value:1};this.look={value:0};this.head=[];
  for(const mesh of rig.head.node.children){
   if(mesh.isMesh && mesh.name.startsWith('Head'))this.head.push([mesh,mesh.material,hair(mesh,this.amount)]);
  }
  for(const brow of rig.brows)this.head.push([brow.node,brow.node.material,velvet(brow.node,true)]);
  for(const m of rig.snout?.children||[])if(m.isMesh&&m.material.roughness>=.5)this.head.push([m,m.material,velvet(m,false)]);
  this.pairs=rig.eyes.map((joint,i)=>{
    const node=joint.node,mesh=node.isMesh?node:node.getObjectByProperty('isMesh',true);
    const upper=lidMesh(1,i,this.amount),lower=lidMesh(-1,i,this.amount);
    node.add(upper,lower);
    const shell=f.shell.clone();
    if(i)shell.rotateY(.26);
    return {node,mesh,upper,lower,shell,glass:glass(f.e.targetA.texture,this.ref,this.amount,this.look,i),extra:node.children.filter(o=>o.isMesh&&o!==mesh&&o!==upper&&o!==lower),original:mesh.material,geo:mesh.geometry,anchor:new Vec()};
  });
 }
 render(target,now,dt){
  const {rig,f}=this,{hero,renderer}=f.e,c=hero.camera,p=f.p;
  const blink=this.amount.value=f.shut;
  const tilt=smooth(.976,.983,p)-smooth(.988,.996,p);
  const live=p<.9955;
  this.ref.value=1.06*(1-smooth(.926,.943,p))+.51*(1-smooth(.943,.96,p))+.065;
  this.look.value=.51*smooth(.935,.953,p)-.58*smooth(.954,.959,p)+.45*blink+.20*tilt+.08*Math.sin(now*2.7);
  if(live){
    rig.head.turn(-1.3*tilt-.9*blink,1.2*tilt,-10.8*tilt);
    rig.brows.forEach((b,i)=>b.node.position.y=b.p.y-.023*blink+(i?.021:-.008)*tilt);
    if(rig.snout){this.cheek??=rig.snout.position.y;rig.snout.position.y=this.cheek+.013*blink}
    for(const [m,base,coat] of this.head)m.material=coat;
    for(const l of rig.lights)l.visible=false;
    c.updateMatrixWorld();
    this.pairs.forEach(({mesh,node,upper,lower,shell,glass,anchor},i)=>{
     const joint=rig.eyes[i];
     node.scale.copy(joint.s);node.position.copy(joint.p);
     mesh.geometry=shell;mesh.material=glass;
     upper.visible=lower.visible=true;this.pairs[i].extra.forEach(o=>o.visible=false);
     node.updateWorldMatrix(true,true);anchor.setFromMatrixPosition(node.matrixWorld).project(c);
    });
    const [right,left]=this.pairs;
    const v=right.anchor.lerp(left.anchor,.5*smooth(.945,.958,p));
    const width=innerWidth,height=innerHeight,A=width/height;
    const twin=Math.min(16.7,23.5*A),near=87*Math.min(1,A*1.42);
    const z=Math.exp(Math.log(near)+(Math.log(twin/near))*smooth(.931,.958,p)+Math.log(5.8/twin)*smooth(.972,.981,p)-Math.log(5.8)*smooth(.985,.996,p));
    v.y-=.022*smooth(.943,.959,p);
    const follow=1-smooth(.985,.996,p);
    c.setViewOffset(width,height,width*(1-1/z+v.x*(1-(1-follow)/z))*.5,height*(1-1/z-v.y*(1-(1-follow)/z))*.5,width/z,height/z);
  }
  renderer.setRenderTarget(target);renderer.clear();renderer.render(hero.scene,c);
  if(live){
   for(const {mesh,upper,lower,original,geo,extra} of this.pairs){extra.forEach(o=>o.visible=true);mesh.material=original;mesh.geometry=geo;upper.visible=lower.visible=false}
   for(const [m,base] of this.head)m.material=base;
   if(rig.snout)rig.snout.position.y=this.cheek;
   c.clearViewOffset();
  }
 }
 dispose(){
  for(const {upper,lower,shell,glass} of this.pairs){
   for(const o of [upper,lower]){o.removeFromParent();o.material.dispose();o.geometry.dispose()}
   shell.dispose();glass.dispose()
  }
  for(const [,,m] of this.head)m.dispose()
 }
}

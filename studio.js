(()=>{
const $=s=>document.querySelector(s),root=$('#exhibit'),works=$('#works'),motion=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-aspect-ratio: 1/1)')
const names=['原料工作台','珠光水','AI 工作流','自媒体工作台']
// Keep camera zoom available in exploration. Allow ordinary scrolling through the opening.
const sky=$('#graph-3d')
sky.addEventListener('wheel',e=>{if(!$('#hero').classList.contains('immersive')&&!e.ctrlKey)e.stopImmediatePropagation()},{capture:true,passive:true})
let current=-1,version=1,memo='下次补齐应用说明',angle=35,focus=-1,feedback=0
const maps=[]
function texture(i){
 if(!maps[i]){
  const img=new Image();img.src='material'+i+'.png'
  maps[i]=img.decode().then(()=>img)
 }
 return maps[i]
}
function layer(parent,map,x,y,w,h,path='',className=''){
 let el=document.createElement('canvas');el.width=w;el.height=h;el.className=className
 parent.append(el)
 let c=el.getContext('2d');c.translate(-x,-y)
 if(path)c.clip(new Path2D(path))
 texture(map).then(img=>{if(el.isConnected)c.drawImage(img,x,y,w,h,x,y,w,h)})
 return el
}
function skyDust(){
 const c=$('.dust').getContext('2d')
 let seed=78,r=()=> (seed=seed*16807%2147483647)/2147483647
 c.globalCompositeOperation='lighter'
 for(let i=0;i<21000;i++){
  let y=r()*941,x=i<16000?323+y*.92+(r()+r()+r()-1.5)*(120+350*r()):r()*1672
  let a=(1-y/1400)*r()**4,s=.3+1.35*r()
  c.fillStyle='rgba(173,212,255,'+a+')';c.fillRect(x,y,s,s)
  if(i%23===0){
   let d=i%161===0?21:7,g=c.createRadialGradient(x,y,0,x,y,d)
   g.addColorStop(0,'rgba(120,183,255,'+a*.55+')');g.addColorStop(1,'transparent')
   c.fillStyle=g;c.fillRect(x-d,y-d,d*2,d*2)
  }
 }
}
function cover(){
 root.insertAdjacentHTML('beforeend',`<canvas class=dust width=1672 height=941></canvas>
 <div class=copy><small>01　/　04　　 SELECTED WORKS</small><h2>原料工作台<br>与企业知识库</h2><p>三项公司实践与一项个人创作工具</p><a class=enter href="#case-1">从取件开始 ↗</a></div>
 <a class=folder href="#case-1" aria-label="打开原料档案夹"><span></span></a>
 <div class=tabs>${names.map((n,i)=>`<a href="#case-${i+1}">0${i+1}　${n}</a>`).join('')}</div>`)
 skyDust()
 let f=$('.folder')
 // Base, translucent inserts and hinged lid move separately.
 layer(f,0,482,78,1140,760,'M498 772L746 355L1319 204L1612 370L1610 398L1493 834L510 794Z','base')
 layer(f,0,482,78,1140,760,'M562 677L677 399L741 393L753 355L762 358L766 345L832 365L855 303L922 319L929 300L1038 321L1062 258L1145 280L1362 216L1341 297L1424 280L1420 317L1465 307L1462 342L1493 333L1487 365L1511 359L1498 414L1515 412L1502 487L1516 484L1493 590L1472 595L1454 693L1435 693L1424 751L806 775L821 742L608 768L646 674Z','papers')
 layer(f,0,482,78,1140,760,'M488 361L536 280L1040 151L1046 138L1142 112L1157 128L1318 84Q1341 83 1360 105L1609 346L1616 378L1582 358L1359 222L1279 205L495 365Z','lid')
 f.onpointermove=e=>{
  if(motion.matches||e.pointerType!='mouse')return
  let b=f.getBoundingClientRect();f.style.setProperty('--rx',3-6*(e.clientY-b.top)/b.height+'deg');f.style.setProperty('--ry',8*(e.clientX-b.left)/b.width-4+'deg')
 }
}
const items=[
 [31,255,285,290,'M32 363L71 338Q95 405 152 348L107 336Q140 295 148 256L197 284L178 324L208 346L286 320L315 335L259 350L246 360L282 367L250 431L289 427L266 482L184 498L155 543L91 522L102 516L48 464L95 446L76 447L90 412Q48 409 32 363Z'],
 [341,397,227,148,'M344 453C337 384 561 377 565 440L562 500C550 550 358 553 347 501Z'],
 [628,188,387,392,'M630 547L630 281Q634 252 661 247L925 188L936 197L958 192L960 202L979 198L981 211L998 208L998 227L1013 227L1005 408L1014 412L1014 494L944 516L930 511L922 523L778 579Z'],
 [1107,336,147,217,'M1110 430C1093 356 1224 290 1238 378Q1238 406 1215 426L1234 444Q1259 440 1248 469L1219 476L1220 498L1242 508L1241 535Q1181 568 1119 536L1119 510Q1134 491 1201 491L1200 449Q1128 477 1110 430Z'],
 [1330,381,296,184,'M1331 425L1446 382L1514 401L1624 433L1621 508L1503 564L1334 498Z'],
 [1100,170,175,132,'M1101 300L1109 178L1274 170L1265 275L1233 297Z']]
const labels=['批次接收','清洗审核','产品主档','检索定位','打包交付','业务备注','使用反馈']
const info=['登记来源和接收批次，保留原件。','区分重复文件和修订版，有冲突时人工核对。','资料换版，业务备注保留。','从 INCI 或正文命中位置回到整套产品资料。','核对六类资料。发现缺件，可反馈给审核人。','备注跟随产品，独立于每次更新的文件包。','应用说明缺失。将补件请求送回清洗审核。']
function flow(){
 root.insertAdjacentHTML('beforeend',`<div class=question><small>01　 /　 MATERIAL ARCHIVE</small><h2>一份资料，如何到达同事手中？</h2></div><a class=back href="#case-1">← 回到取件</a>
 <div class=rail><div class=table><div class=floor></div>
 <svg viewBox="0 0 1672 941" class=wires fill=none stroke="#bfe6ff" stroke-width="1.6">
 <defs><marker id=arrow viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="17" markerHeight="17" orient="auto"><path d="M0 0L12 6 0 12 4 6Z" fill="#dcf6ff"/></marker></defs>
 ${[159,459,835,1190,1506].map((x,i)=>`<circle cx="${x}" cy="618" r="5"/>`+(i<4?`<path d="M${x+6} 618 Q${x+116} 642 ${[387,759,1123,1444][i]} 614" marker-end="url(#arrow)"/>`:'')).join('')}
 <path stroke="#89efed" class=loop stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" d="M1506 630Q1506 735 1120 735H960M865 735Q460 747 460 635" marker-end="url(#arrow)"/>
 <path stroke="#ffc96b" d="M969 340C1054 331 1027 253 1108 241"/><circle cx=1108 cy=241 r=4 fill=white stroke=orange/></svg>
 ${items.map(([x,y,w,h],i)=>`<button class="obj o${i}" style="left:${x/16.72}%;top:${y/9.41}%;width:${w/16.72}%;height:${h/9.41}%" aria-label="${labels[i]}"><span>${labels[i]}</span></button>`).join('')}
 <button class="obj feed"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30"/><path d="M20 44l3-5a17 13 0 1 1 6 3z"/><path stroke-width="4" stroke-linecap="round" d="M25 29h.1m7 0h.1m7 0h.1"/></svg>使用反馈</button></div></div>
 <div class=steps>${labels.map((n,i)=>`<button data-i=${i}>${n}</button>`).join('')}</div>
 <div class=inspector><div class=summary aria-live=polite></div><div class=actions><button class=rev>模拟换版　⟳</button><button class=photo>查看实图 ↗</button></div><div class=details hidden><label>业务备注　<input maxlength=60></label><button class=send></button><button class=reset>回全图 ×</button></div></div>
 <dialog><form method=dialog><button>关闭 ×</button>产品主档　/　脱敏界面</form><img src="lab/wb02-overview.png" alt="已脱敏的产品主档与资料卡"></dialog>`)
 items.forEach((p,i)=>layer($('.o'+i),1,...p))
 const nodes=[...root.querySelectorAll('.obj')],rail=$('.rail'),details=$('.details')
 $('.details input').value=memo;$('.details input').oninput=e=>memo=e.target.value
 function select(i){
  focus=i;root.classList.toggle('focused',i>=0);details.hidden=i<0
  nodes.forEach((n,k)=>n.setAttribute('aria-pressed',k===i))
  let k=i<0?2:i
  $('.summary').innerHTML=`<b>0${k+1}　${labels[k]}</b><span>${i===1&&feedback?'已收到补件请求，待复验。':info[k]}</span>`+(i>=0||version>1?`<em>主档 V${version}${version>1?' · V'+(version-1)+' 已归档':''}</em>`:'')
  $('.send').textContent=i===6?'送回审核 ↶':i===1&&feedback?'复验完成 ✓':'使用反馈 ↶'
  let n=nodes[k]
  rail.scrollTo({left:n.offsetLeft+(n.offsetWidth-rail.clientWidth)/2,behavior:motion.matches||i<0?'instant':'smooth'})
 }
 nodes.forEach((n,i)=>n.onclick=()=>select(i===focus?-1:i))
 root.querySelectorAll('.steps button').forEach((n,i)=>n.onclick=()=>select(i))
 $('.reset').onclick=()=>select(-1)
 $('.send').onclick=()=>{if(focus===6){feedback=1;select(1)}else if(focus===1&&feedback){feedback=0;select(2);$('.summary span').textContent='补件已复验，回到产品主档。'}else select(6)}
 $('.rev').onclick=()=>{version++;select(2);if(!motion.matches)$('.o2 canvas').animate([{transform:'rotateY(0)'},{transform:'perspective(700px) rotateY(-62deg) translateY(-8%)',filter:'brightness(1.8)'},{transform:'rotateY(0)'}],620)}
 $('.photo').onclick=()=>$('dialog').showModal()
 $('dialog img').onclick=e=>e.target.classList.toggle('zoom')
 select(-1)
}

function pearl(){
 root.insertAdjacentHTML('beforeend',`<div class=beamLight></div><div class=ground></div>
 <div class=copy><small>02　 /　 MATERIAL STUDY</small><h2>珠光水<br>与配方评价</h2><p>在相同光位下，比较两份样品的光带。</p><a class=concept href="#case-2">概念演示</a></div>
 <div class=samples><svg class=arc viewBox="0 0 670 100"><path d="M136 89Q353 -79 592 89" stroke="#eee2d3" stroke-dasharray="3 6" fill=none /></svg><i></i><div class=jar role=img aria-label="样品 A，连续光带"></div><div class=jar role=img aria-label="样品 B，颗粒光带"></div></div>
 <label class=light>拖动光源<br><input aria-label="光源角度" type=range min=-90 max=90 step=1><output></output></label>
 <div class=jump><a href="#case-2">←　回到地图</a><a href="#case-3">下一项目　→</a></div>`)
 mountLight(root)
}
function mountLight(host){
 const $=s=>host.querySelector(s)
 let angle=35
 const r=$('.light input'),renders=[]
 r.value=angle
 // A curved wall, a brushed cap and two different orientation fields for the flakes.
 for(let j=0;j<2;j++){
  const jar=host.querySelectorAll('.jar')[j],x=j?1092:702
  let c=document.createElement('canvas');c.width=276;c.height=652;jar.append(c)
  const ctx=c.getContext('2d')
  const edge=new Path2D('M15 19Q18 -3 138 2Q255 1 261 19V103L250 111V127Q273 133 274 157L275 627Q275 652 137 650Q1 652 2 628L4 157Q5 135 29 128V111L15 103Z')
  ctx.clip(edge)
  texture(2).then(img=>{
   if(!jar.isConnected)return
   ctx.drawImage(img,x,182,276,652,0,0,276,652)
   let src=ctx.getImageData(0,0,276,652).data,out=ctx.createImageData(276,652),dst=out.data
   const normals=new Float32Array(276*652),wall=new Float32Array(276)
   for(let x=0;x<276;x++){
    wall[x]=Math.asin((x-138)/138)
    for(let y=0;y<652;y++){
     let u=x/276,v=y/652
     normals[y*276+x]=Math.sin(13*v+u*2.5+j*.65)*.85+wall[x]*.55+(j?.35*Math.sin(38*v+u*5)+.19*Math.cos(71*v+u*8):.12*Math.cos(23*v+u*6))
    }
   }
   renders.push(()=>{
    let a=angle*Math.PI/180,d=Math.abs(angle-35)/125
    for(let x=0;x<276;x++){
     let h=wall[x]-a*.7,spec=1/(1+1200*h*h),cap=1/(1+39*h*h)
     for(let y=0;y<652;y++){
      let k=y*276+x,p=k*4,delta=normals[k]-a*.81
      let liquid=y>190&&y<610&&x>10&&x<268
      let edge=Math.min(1,(y-190)/20,(610-y)/19,(x-10)/21,(268-x)/21);let lobe=liquid?edge/(1+delta*delta*(j?48:19)):0
      let gain=1-d*.51+(.05+d*.71)*lobe,gloss=(y<101?cap*54:spec*36)+lobe*(9+88*d)
      dst[p]=src[p]*gain+gloss;dst[p+1]=src[p+1]*gain+gloss*.94;dst[p+2]=src[p+2]*gain+gloss;dst[p+3]=src[p+3]
     }
    }
    ctx.putImageData(out,0,0)
   })
   renders.at(-1)()
  })
 }
 let frame
 function light(){
  angle=Number(r.value);$('.light output').value=angle+'°'
  let t=(angle+90)/180
  $('.samples i').style.cssText='left:'+(20+68*t)+'%;top:'+(1+38*(t-.5)**2)+'%'
  host.style.setProperty('--az',Math.sin(angle*Math.PI/180)*58+'deg');host.style.setProperty('--lamp',62+Math.sin(angle*Math.PI/180)*65+'%')
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>renders.forEach(fn=>fn()))
 }
 r.oninput=light;light()
 const box=$('.samples')
 function drag(e){let b=box.getBoundingClientRect();r.value=((e.clientX-b.left)/b.width-.55)*265;light()}
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);drag(e)}
 box.onpointermove=e=>{if(box.hasPointerCapture(e.pointerId))drag(e)}
}
mountLight($('.mini'))
function show(n){
 current=n;focus=-1
 root.className='scene s'+n
 root.innerHTML=`<div class=mast><a href="/jiangtao-portfolio/#return" class=word aria-label="返回冰屋主线">← 冰屋</a><a href="#hero">星海</a><a href="#works">作品</a><a href="#film">视频</a><a href="#about">关于</a></div><div class=marks aria-hidden=true></div>`
 if(!n)cover()
 else if(n===1)flow()
 else if(n===2)pearl()
}
function topbar(){
 const b=works.getBoundingClientRect()
 document.body.classList.toggle('viewing',b.top<40&&b.bottom>54)
}
addEventListener('scroll',topbar,{passive:true})
const dest=()=>Number(location.hash.match(/^#demo-([12])$/)?.[1]||0)
function route(initial=false){
 let n=dest(),to=location.hash==='#works'||n
 let update=()=>{
  if(current!==n&&(to||current>=0))show(n)
  if(to)works.scrollIntoView({behavior:initial||n||motion.matches?'instant':'smooth'})
  topbar()
 }
 if(!initial&&to&&current>=0&&current!==n&&!motion.matches&&document.startViewTransition){
  works.scrollIntoView({behavior:'instant'});document.startViewTransition(async()=>{if(n<3)await texture(n);update();await Promise.resolve()})
 }else update()
}
document.addEventListener('click',e=>{
 let link=e.target.closest('a')
 if(!link||e.ctrlKey||e.metaKey||!/^#(demo-[12]|works)$/.test(link.hash))return
 e.preventDefault()
 if(link.hash==='#works'&&history.state?.fromWorks){history.back();return}
 if(current===0&&link.closest('#exhibit')&&link.hash.startsWith('#demo')&&location.hash!=='#works')history.replaceState(null,'','#works')
 if(location.hash!==link.hash)history.pushState({fromWorks:link.hash!=='#works'&&(location.hash==='#works'||history.state?.fromWorks)&&current===0},'',link.hash)
 route()
})
addEventListener('popstate',()=>route())
addEventListener('keydown',e=>{
 if(e.key!=='Escape'||$('dialog[open]')||!document.body.classList.contains('viewing'))return
 if(focus>=0)$('.reset').click()
 else root.querySelector('.back,.jump a,.returnLab')?.click()
})
function resize(){
 let w=works.clientWidth,h=works.clientHeight
 root.style.setProperty('--u',Math.min(w/1672,h/941)+'px')
 if(current===1&&small.matches){let rail=$('.rail'),n=$('.o2');rail.scrollLeft=n.offsetLeft+(n.offsetWidth-rail.clientWidth)/2}
 topbar()
}
new ResizeObserver(resize).observe(works)
resize()
if(dest()||location.hash==='#works')route(true)
else new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){if(current<0)show(0);obs.disconnect()}},{rootMargin:'300px'}).observe(works)
})()




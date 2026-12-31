const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const pin=document.createElement('aside')
pin.id='pipi-intro'
pin.innerHTML='<svg aria-hidden="true"><path pathLength="1"/><circle r="4" fill="#fff" stroke="#163650"/></svg><div><span>这是我家小狗屁屁，我的创作搭子。</span></div>'
document.body.append(pin)
const tag=pin.querySelector('div'),line=pin.querySelector('path'),dot=pin.querySelector('circle')
let dogX,dogY,hitRadius,hover=false
let last='',seen=0,expire,showUntil=0
function hide(){if(pin.getAttribute('aria-hidden')==='true')return;pin.classList.remove('on');pin.setAttribute('aria-hidden','true')}
hide()
function show(){
  showUntil=performance.now()+7500
  pin.classList.add('on');pin.removeAttribute('aria-hidden')
  clearTimeout(expire);expire=setTimeout(hide,7500)
}
window.pipiPin=(px,py,r,progress,step,light,still)=>{
 if(progress>.044||light<.8||step<.78||document.querySelector('dialog[open]')){hide();return}
 const w=innerWidth,h=innerHeight,rad=r*h/2,x=(px+1)*w/2,y=(1-py)*h/2
 if(x<0||x>w||y>h||rad<5)return hide()
 dogX=x;dogY=y;hitRadius=rad
 if(!seen){seen=1;show()}
 if(performance.now()>showUntil)return
 const tw=tag.offsetWidth,th=tag.offsetHeight
 const small=w-x<tw+rad+36
 const ax=Math.round(x+rad*.57),ay=Math.round(y-rad*.85)
 const left=small?Math.max(14,Math.min(w-tw-21,Math.round(ax+65-tw))):Math.round(Math.min(w-tw-32,ax+Math.min(w*.067,115)))
 const top=Math.max(65,Math.round(small?ay-rad*2.5-th-48:ay-rad*.75-th-18))
 const bx=small?left+tw:left-10,by=top+th+3
 const key=[ax,ay,left,top,bx,by].join(',')
 if(last===key)return
 last=key
 dot.setAttribute('cx',ax);dot.setAttribute('cy',ay)
 line.setAttribute('d',small?'M'+ax+' '+ay+' L'+bx+' '+(ay-22)+' V'+by+' H'+left:'M'+ax+' '+ay+' L'+bx+' '+by+' H'+(left+tw))
 tag.style.transform='translate('+left+'px,'+top+'px)'
}
document.addEventListener('pointerdown',e=>{
 if(!document.querySelector('dialog[open]')&&Math.hypot(e.clientX-dogX,e.clientY-dogY)<hitRadius*1.25&&scrollY<40&&seen)show()
},{passive:true})
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!seen||scrollY>40||document.querySelector('dialog[open]'))return
 const near=Math.hypot(e.clientX-dogX,e.clientY-dogY)<hitRadius
 if(near&&!hover&&performance.now()>showUntil)show()
 hover=near
},{passive:true})
document.addEventListener('focusin',e=>{if(e.target.matches('.hello'))show()})
window.addEventListener('scroll',()=>{if(scrollY>innerHeight*.42)hide()},{passive:true})

// Counterflowing binary rows over a fixed field of ice.
;(()=>{
const canvas=()=>document.createElement('canvas')
const wave=canvas(),sky=canvas(),atlas=canvas(),fixed=canvas()
wave.className='matrix-wave'
wave.setAttribute('aria-hidden','true')
const c=wave.getContext('2d'),cloud=sky.getContext('2d'),a=atlas.getContext('2d'),base=fixed.getContext('2d')
const {sin,cos,sqrt,abs,exp,min,max,floor,PI}=Math
const clamp=x=>max(0,min(x,1)),smooth=x=>x*x*(3-2*x)
let w,h,dpr,narrow,mode,book,dialog,seed,particles=[],raf=0,baseTint,radius
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const glyphs='01'
atlas.width=64;atlas.height=32
a.textAlign='center';a.textBaseline='middle';a.font='500 21px Consolas,monospace'
a.fillStyle='#c8e7ff'
for(let i=0;i<2;i++)a.fillText(glyphs[i],i*32+16,16)
// Cache a turbulent bank of windblown snow. Warp the noise by altitude.
let snowField,figures=[]
function clouds(){
 const W=min(416,Math.ceil(w*.41)),H=min(288,Math.ceil(h*.4))
 const key=W+':'+H+':'+narrow
 if(snowField?.key===key){
   const {out,neutral}=snowField,d=out.data
   for(let j=0;j<d.length;j+=4){
     const y=neutral[j>>2]
     d[j]=y+baseTint[0];d[j+1]=y+baseTint[1];d[j+2]=y+baseTint[2]
   }
   cloud.putImageData(out,0,0)
   return
 }
 sky.width=W;sky.height=H
 const grid=Float32Array.from({length:65536},random)
 function noise(x,y){
  const i=floor(x),j=floor(y),s=smooth(x-i),t=smooth(y-j),k=(i+j*256)&65535
  return (grid[k]*(1-s)+grid[(k+1)&65535]*s)*(1-t)+(grid[(k+256)&65535]*(1-s)+grid[(k+257)&65535]*s)*t
 }
 const neutral=new Uint8Array(W*H)
 const out=cloud.createImageData(W,H),data=out.data
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=i/W,y=j/H,b=4*(x-.53)**2
  const v=y-track(x),f=noise(x*4,v*6)-.5
  const z=v+f*.068+.018*sin(15*x+v*6)+.01*noise(x*19,v*22)
  let n=0
  for(let k=1;k<=32;k*=2)n+=(noise(x*4*k+63,z*24*k+40)-.49)/sqrt(k)
  const ice=exp(-abs(z)*15)*(.38+max(0,n)*1.5)+exp(-abs(z-.075)*7)*(.16+max(0,n)*.65)
  const air=exp(-((y-.39)**2)*8)*(.24+max(0,f+.08)*.62+max(0,n)*.19)
  const p=(j*W+i)*4
  neutral[p>>2]=Math.round(min(1,ice)*22);for(let m=0;m<3;m++)data[p+m]=baseTint[m]+neutral[p>>2]
  data[p+3]=(ice*48+air*65)*(.4+.6*min(1,b*2+x*.64))
 }
 snowField={key,out,neutral};cloud.putImageData(out,0,0)
}
function track(x){
 return (narrow?.645:.665)-(narrow?.21:.32)*4*(x-.53)**2-.055*sin(8*x+2)
}
let snowJob
function prepareSnow(){
 if(snowField || snowJob || document.hidden || !window.Worker || !window.OffscreenCanvas)return
 const source=[
  'let w,h,narrow,seed=8719,baseTint=[114,161,210],snowField;const sky=new OffscreenCanvas(1,1),cloud=sky.getContext("2d");',
  'const {sin,cos,sqrt,abs,exp,min,max,floor,PI}=Math;',
  'const smooth='+smooth.toString()+',random='+random.toString()+';',
  clouds.toString(),track.toString(),
  'onmessage=({data})=>{[w,h]=data;narrow=w<760;clouds();postMessage(snowField,[snowField.out.data.buffer,snowField.neutral.buffer]);close()}'
 ].join('\n')
 const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
 try{
   const job=snowJob=new Worker(url)
   job.onerror=()=>{job.terminate();snowJob=null}
   job.onmessage=({data})=>{
     if(!snowField){snowField=data;sky.width=data.out.width;sky.height=data.out.height}
     job.terminate();snowJob=null
   }
   job.postMessage([innerWidth,innerHeight])
 }catch{}finally{URL.revokeObjectURL(url)}
}
addEventListener('pagehide',()=>{snowJob?.terminate();snowJob=null})
const seenReady=new MutationObserver(()=>{
 if(!document.querySelector('canvas[data-ready=true]'))return
 seenReady.disconnect()
 setTimeout(()=>{(window.requestIdleCallback||setTimeout)(prepareSnow)},1200)
})
seenReady.observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:['data-ready']})
function layout(){
 seed=8719
 w=innerWidth;h=innerHeight;narrow=w<760
 if(mode===7){figures=[];particles=[];return}
 dpr=min(narrow?1.2:1.45,devicePixelRatio,sqrt(1800000/(w*h)))
 for(const panel of [wave,fixed]){
  if(panel.width!==Math.ceil(w*dpr))panel.width=Math.ceil(w*dpr);if(panel.height!==Math.ceil(h*dpr))panel.height=Math.ceil(h*dpr)
  panel.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
 }
 particles=[]
 baseTint=({4:[102,170,181],5:[146,151,203],6:[165,164,184]})[mode]||[114,161,210]
 clouds()
 radius=narrow?54:86
 const pitch=narrow?9.25:11,cols=Math.ceil(w/pitch)
 for(let i=0;i<=cols;i++){
  const x=w*.5+(i-floor(cols/2))*pitch,f=x/w
  const ridge=track(f),edge=smooth(clamp((abs(f-.5)-.34)*6))
  const strength=(narrow?.72:.46+.5*max(edge,smooth(clamp((f-.34)*4))))*(mode===2?1:.57)
  for(let j=-Math.ceil(h/pitch)-4;j<=Math.ceil(h/pitch)+4;j++){
   const t=j*pitch/h
   const y=h*(ridge+t*(.95+.055*cos(f*6))+.017*sin(9*f+t*9)*sin(t*6))
   if(y< -35||y>h+35)continue
   const band=exp(-abs(t)*9)
   const glyph=j%4===0&&i%2===0
   const g=glyph?((i>>1)^(i>>2)^(j>>2))&1:-1
   const alpha=(glyph?.137+.314*band:.142+.38*band)*strength*(.78+.22*cos(j*.46+f*11))
   particles.push({x,y,alpha,g,col:i/2,size:glyph?(narrow?14:16):(i%4===0&&j%4===2?1.68:1.12)})
  }
 }
 figures=particles.filter(p=>p.g>=0);maskDirty=true
}
const shade=canvas(),veil=shade.getContext('2d')
let maskNodes=null,maskBoxes=null
let maskDirty=true
function protect(){
 const s=.25
 if(shade.width!==Math.ceil(w*s)||shade.height!==Math.ceil(h*s)){
  shade.width=Math.ceil(w*s);shade.height=Math.ceil(h*s)
 }
 veil.clearRect(0,0,shade.width,shade.height)
 veil.filter='blur('+(narrow?3.5:6)+'px)'
 veil.fillStyle='white'
 if(!maskNodes)maskNodes=book.querySelectorAll('p,h1,h2,h3,h4,figcaption,dt,dd,summary,li>a,.kicker,.choices-list,.agents-art canvas')
 const top=dialog.scrollTop
 if(!maskBoxes){
  maskBoxes=[]
  for(const e of maskNodes){
   if(e.checkVisibility&&!e.checkVisibility({contentVisibilityAuto:true}))continue
   const r=e.getBoundingClientRect()
   if(!r.width)continue
   maskBoxes.push([r.left,r.top+top,r.width,r.height,e.tagName==='CANVAS'?.48:1])
  }
 }
 const pad=narrow?11:23
 for(const [x,y,width,height,alpha] of maskBoxes){
  const local=y-top
  if(local+height<-50||local>h+50)continue
  veil.globalAlpha=alpha
  veil.fillRect((x-pad)*s,(local-pad*.6)*s,(width+pad*2)*s,(height+pad*1.2)*s)
 }
 maskDirty=false
}
function glyph(ctx,p,x,y,amount=0){
 ctx.globalAlpha=p.alpha+amount*.065
 if(p.g<0)ctx.fillRect(x-p.size*.5,y-p.size*.5,p.size,p.size)
 else ctx.drawImage(atlas,p.g*32,0,32,32,x-p.size*.5,y-p.size*.5,p.size,p.size)
}
function background(ctx){
 ctx.globalAlpha=mode===2?1:.68
 ctx.drawImage(sky,0,0,w,h)
 ctx.fillStyle='#c5e8ff'
}
function bake(){
 base.clearRect(0,0,fixed.width/dpr,fixed.height/dpr)
 background(base)
 for(const p of particles)if(p.g<0)glyph(base,p,p.x,p.y)
 base.globalAlpha=1
}
let lastPaint=0,activeUntil=0,paintMs=0
let px,py,at=0,force=0,vx=0,vy=0
function paint(now){
 raf=0
 if(document.hidden||!dialog.open||mode===7)return
 const fast=now<activeUntil && paintMs<10
 if(now-lastPaint<(maskDirty?14:fast?(narrow?15:10):narrow?41:32)&&now-at>410&&!reduced.matches){raf=requestAnimationFrame(paint);return}
 const work=performance.now()
 lastPaint=now
 if(maskDirty)protect()
 const elapsed=clamp((now-at)/365)
 const k=reduced.matches?0:force*(1-smooth(elapsed))
 c.globalAlpha=1
 c.clearRect(0,0,wave.width/dpr,wave.height/dpr)
 c.drawImage(fixed,0,0,wave.width/dpr,wave.height/dpr)
 if(k){
  const r=radius+12
  const left=floor((px-r)*dpr)/dpr,top=floor((py-r)*dpr)/dpr,side=Math.ceil(2*r*dpr)/dpr
  c.save()
  c.beginPath();c.rect(left,top,side,side);c.clip()
  c.clearRect(left,top,side,side)
  background(c)
  for(const p of particles){
   const dx=p.x-px,dy=p.y-py
   if(p.g>=0||abs(dx)>r+12||abs(dy)>r+12)continue
   const q=max(0,1-(dx*dx+dy*dy)/(radius*radius)),weight=q*q*k
   glyph(c,p,p.x+weight*vx,p.y+weight*vy,weight)
  }
  c.restore()
 }
 // Odd and even columns rise and fall in opposite directions.
 const time=reduced.matches?0:now*.001
 const travel=narrow?12:19
 for(const p of figures){
  const phase=p.col*.43+time*.94+p.y*.002
  const step=sin(phase)*(p.col%2===0?1:-1)
  const x=p.x,y=p.y+travel*step
  const dx=x-px,dy=y-py
  const q=k?max(0,1-(dx*dx+dy*dy)/(radius*radius)):0
  const weight=q*q*k
  const glint=(.5+.5*cos(p.col*3.17+p.y*.019+(p.col%2===0?1:-1)*time*1.8))**7
  glyph(c,p,x+weight*vx,y+weight*vy,weight+glint*p.alpha*11)
 }
 c.globalCompositeOperation='destination-out';c.globalAlpha=.79
 c.drawImage(shade,0,0,w,h)
 c.globalCompositeOperation='source-over';c.globalAlpha=1
 paintMs=paintMs*.8+(performance.now()-work)*.2
 if(!reduced.matches)raf=requestAnimationFrame(paint)
}
function draw(){
 if(wave.isConnected&&!raf&&dialog.open&&mode!==7&&!document.hidden)raf=requestAnimationFrame(paint)
}
function move(e){
 if(!dialog.open||mode===7||reduced.matches||!e.isPrimary)return
 const x=e.clientX,y=e.clientY,dx=px===undefined?e.movementX:x-px,dy=py===undefined?e.movementY:y-py
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||(!dx&&!dy)||e.target.closest?.('button,a,input,select,summary,video,.backline'))return
 px=x;py=y
 const len=Math.hypot(dx,dy),range=narrow?1.8:3.4
 vx=range*dx/len;vy=range*dy/len
 at=performance.now()
 force=min(1,.28+len*.09)
 draw()
}
function reset(){
 px=py=undefined;force=0
}
function sync(){
 cancelAnimationFrame(raf);raf=0;reset();maskNodes=null;maskBoxes=null
 if(!dialog.open){wave.remove();figures=[];particles=[];return}
 hide()
 mode=Number(book.dataset.caseId);activeUntil=performance.now()+1400;paintMs=0
 if(mode===7){wave.remove();particles=[];figures=[];return}
 if(!wave.isConnected)dialog.prepend(wave)
 if(sync.last===mode && w===innerWidth && h===innerHeight && particles.length){maskDirty=true;draw();return}
 sync.last=mode
 layout();if(mode!==7)bake();draw()
}
function bind(){
 dialog=document.querySelector('dialog.project-dialog')
 book=dialog?.querySelector('.book')
 if(!book)return requestAnimationFrame(bind)
 // Give the article its first paint before baking the decorative background.
 // Invalidate pending work on close or if another article replaces this one.
 let serial=0
 const watch=new MutationObserver(()=>{
  const token=++serial
  if(!dialog.open || !['2','3','4','5'].includes(book.dataset.caseId))return sync()
  cancelAnimationFrame(raf);raf=0;reset()
  wave.remove()
  requestAnimationFrame(()=>setTimeout(()=>{if(token===serial && dialog.open)sync()},0))
 })
 watch.observe(dialog,{attributes:true,attributeFilter:['open']})
 watch.observe(book,{attributes:true,attributeFilter:['data-case-id']})
 window.addEventListener('pointermove',move,{passive:true,capture:true})
 window.addEventListener('pointerdown',e=>{reset();px=e.clientX;py=e.clientY},{passive:true,capture:true})
 window.addEventListener('pointerout',e=>{if(!e.relatedTarget){reset();draw()}})
 window.addEventListener('resize',()=>{if(dialog.open)sync()})
 document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;reset();draw()})
 reduced.addEventListener('change',()=>{reset();draw()})
 const refresh=()=>{maskBoxes=null;maskDirty=true;draw()}
 book.addEventListener('contentvisibilityautostatechange',refresh,true)
 book.addEventListener('toggle',refresh,true)
 book.addEventListener('transitionend',refresh,true)
 book.addEventListener('animationend',refresh,true)
 book.addEventListener('load',refresh,true)
 new ResizeObserver(refresh).observe(book)
 new MutationObserver(()=>{maskNodes=null;refresh()}).observe(book,{childList:true,subtree:true})
 dialog.addEventListener('scroll',()=>{maskDirty=true;activeUntil=performance.now()+760;draw()},{passive:true})
 sync()
}
bind()
})()

// Bind the moving hairline to the selected tab, including keyboard and swipe changes.
;(()=>{
 const groupSelector='.proof-tabs,.route-select,.sky-topics'
 const lastSelection=new WeakMap()
 const timing={duration:325,easing:'cubic-bezier(.18,.76,.2,1)'}
 const reveal=el=>el?.animate([{opacity:.47,translate:'0 3px'},{opacity:1,translate:'0 0'}],timing)
 function place(group){
  const tab=group.querySelector('[aria-pressed=true]')
  if(!tab?.offsetWidth||reduced.matches){group.classList.remove('tracked');return}
  const style=getComputedStyle(tab)
  const color=group.matches('.sky-topics')?'#ffdbad':style.getPropertyValue(group.matches('.route-select')?'--tint':'--lit').trim()||'#c4e6ff'
  const x=tab.offsetLeft+'px',y=(tab.offsetTop+tab.offsetHeight-1)+'px',width=tab.offsetWidth+'px'
  const multi=group.firstElementChild.offsetTop!==group.lastElementChild.offsetTop
  group.style.setProperty('--rule-x',x)
  group.style.setProperty('--rule-y',y)
  group.style.setProperty('--rule-w',width)
  group.style.setProperty('--rule-color',color)
  group.classList.toggle('multirow',multi)
  group.classList.add('tracked')
 }
 const sizing=new ResizeObserver(entries=>entries.forEach(({target})=>place(target)))
 function update(group){
  const next=group.querySelector('[aria-pressed=true]')
  if(!group.isConnected)return
  if(!next){lastSelection.delete(group);group.classList.remove('tracked');return}
  const before=lastSelection.get(group)
  if(before===next)return
  lastSelection.set(group,next)
  if(!before)sizing.observe(group)
  else place(group)
  if(!before||reduced.matches)return
  if(group.matches('.route-select'))reveal(group.closest('.drawing-board')?.querySelector('.plan-pages'))
  if(group.matches('.sky-topics'))reveal(group.parentNode.querySelector('.sky-notes'))
 }
 reduced.addEventListener('change',()=>document.querySelectorAll(groupSelector).forEach(place))
 const observe=()=>{
  const page=document.querySelector('.book')
  if(!page)return requestAnimationFrame(observe)
  page.querySelectorAll(groupSelector).forEach(update)
  const observer=new MutationObserver(records=>{
   const groups=new Set()
   for(const rec of records){
    if(rec.type==='attributes'){
     const el=rec.target
     if(el.parentNode?.matches?.(groupSelector))groups.add(el.parentNode)
     if(el.hasAttribute('data-film')&&el.getAttribute('aria-pressed')==='true'&&!reduced.matches)
      reveal(page.querySelector('.cinemascope'))
    }else{
     if(rec.target.matches(groupSelector))groups.add(rec.target)
     for(const el of rec.removedNodes)if(el.nodeType===1){
      if(el.matches(groupSelector))sizing.unobserve(el)
      el.querySelectorAll(groupSelector).forEach(g=>sizing.unobserve(g))
     }
     for(const el of rec.addedNodes)if(el.nodeType===1){
      if(el.matches(groupSelector))groups.add(el)
      el.querySelectorAll(groupSelector).forEach(g=>groups.add(g))
     }
    }
   }
   groups.forEach(update)
  })
  observer.observe(page,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']})
 }
 observe()
})()
window.addEventListener('orbit-reset',()=>{seen=1;showUntil=0;hide()})

;(()=>{
'use strict'
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const labels=['多智能体协作','原料工作台','产品研究与交互可视化','屁屁的 AI 工作室','谦语千讯','我的收集']
if(document.getElementById('app')){
  const nav=document.createElement('nav')
  nav.className='floe-map'
  nav.setAttribute('aria-label','切换作品')
  labels.forEach((label,i)=>{
    let button=document.createElement('button')
    button.setAttribute('aria-label','前往'+label)
    button.innerHTML='<i aria-hidden="true"></i><span aria-hidden="true">'+label+'</span>'
    button.addEventListener('click',()=>{
      if(button.hasAttribute('aria-current'))return
      document.dispatchEvent(new CustomEvent('floe-jump',{detail:i}))
    })
    nav.append(button)
  })
  document.body.append(nav)
  const update=()=>{
    const active=Number(document.body.dataset.exhibit)
    nav.hidden=!active
    Array.from(nav.children).forEach((btn,i)=>{
      if(i===active-1)btn.setAttribute('aria-current','step')
      else btn.removeAttribute('aria-current')
    })
  }
  new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-exhibit']})
  update()
}
const tap='button:not(.project-hit-area,.hit), a[href], [role=button], [role=tab], summary'
let press=null
function clear(){
 if(press)press.el.classList.remove('floe-down')
 press=null
}
document.addEventListener('pointerdown',e=>{
 clear()
 const el=e.target.closest(tap)
 if(!e.isPrimary||!el||e.button!==0||el.disabled)return
 press={el,x:e.clientX,y:e.clientY}
 el.classList.add('floe-down')
},{capture:true,passive:true})
document.addEventListener('pointermove',e=>{
 if(press && Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)clear()
},{capture:true,passive:true})
for(const event of ['pointerup','pointercancel','blur','pagehide'])window.addEventListener(event,clear,true)
document.addEventListener('click',ev=>{
 const el=ev.target.closest(tap)
 if(!el||motion.matches||el.closest('[data-zoom-view]'))return
 const r=el.getBoundingClientRect()
 if(!r.width || !r.height)return
 const spark=document.createElement('div')
 spark.className='floe-ping'
 spark.style.left=(ev.detail?ev.clientX:r.left+r.width/2)+'px'
 spark.style.top=(ev.detail?ev.clientY:r.top+r.height/2)+'px'
 const dlg=el.closest('dialog[open]')
 ;(dlg||document.body).append(spark)
 setTimeout(()=>spark.remove(),520)
},true)
const watch=()=>{
 const book=document.querySelector('.project-dialog .book,dialog .book')
 if(!book)return
 const show=()=>{
   if(motion.matches||!book.firstElementChild)return
   const head=book.querySelector('h1,h2,.case-head')
   if(head)head.animate([{opacity:.22,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'cubic-bezier(.16,.76,.2,1)'})
 }
 new MutationObserver(show).observe(book,{childList:true})
}
if(document.readyState==='complete')watch();else window.addEventListener('load',watch,{once:true})
})()

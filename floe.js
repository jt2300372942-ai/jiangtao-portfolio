(()=>{
'use strict'
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const labels=['多智能体协作','原料工作台','产品研究与交互可视化','屁屁的 AI 工作室','谦语千讯','知识星图']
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
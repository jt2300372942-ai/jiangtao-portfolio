(()=>{
const pairs={
 '2025-08-22 反胶束·油水透明融合':'work-1',
 '2025-12-31 乔迁正片':'work-3',
 '2026-12-07 全新双肽':'peptides',
 '2026-02-09 无人机穿越':'work-6',
 '2026-06-09 三亚团建':'work-7',
 '2026-01-19 江南大学校友会':'work-8',
 '2026-02-06 久谦年会':'work-9',
 '2026-06-11 神经酰胺第一集':'barrier',
 '2026-05-11 向美未来宣传片':'work-11',
 '2025-12-29 配方大赛':'work-12',
 '2025-11-03 轻颜新护油研讨会':'work-13',
 '2025-10-27 贵州团建':'work-14',
 '2026-03-02 护肤巴士预热':'work-15',
 '2026-03-10 14周年':'work-17',
 '2026-10-08 桃花笑':'work-18',
 '2026-04-21 4月柔肤研讨会':'work-19',
 '2026-03-12 护肤危机':'work-20',
 '2026-03-08 妇女节':'work-21',
 '2026-03-25 PCHi回顾':'work-23',
 '2026-11-27 11月联合技术研讨会':'work-24',
 '2026-08-21 陶俑·古法与生物智造':'work-25',
 '2026-06-18 神经酰胺第二集':'origin',
 '2026-07-17 神经酰胺·换季泛红':'work-29',
 '2026-08-11 轻妆御夏':'work-30',
 '2026-09-07 陶俑·修护':'work-31',
 '2026-09-24 净滩':'work-32',
 '2026-10-26 多重乳液':'emulsion',
 '2026-09-30 陶俑·重返展柜':'work-34',
 '2026-05-15 细胞外基质':'work-35',
 '2026-09-21 陶俑·重返博物馆':'work-36',
 '2026-11-27 一滴油脂':'work-37',
 '2026-05-29 AC研讨会回顾':'work-38',
 '2026-09-15 陶俑·防晒':'work-39',
 '2026-05-25 AC ExoEternol':'work-40',
 '2026-05-27 AC菌丝':'work-41',
 '2026-05-26 AC ExoRoot':'work-42',
 '2026-05-22 AC研讨会英文预告':'work-43'
}
const rows=Object.entries(pairs).map(([id,key])=>{
const date=id.slice(0,10),title=id.slice(11)
return {date,title,key,series:title.match(/^(陶俑|神经酰胺)/)?.[1]}
}).sort((a,b)=>b.date.localeCompare(a.date))
const watchable=rows.filter(x=>x.key)
const film=document.querySelector('#film')
const path=(x,type)=>'film-media/'+x.key+'-'+type+'.png'
const stats=x=>`<time datetime="${x.date}">${x.date}</time>`
const watch=x=>x.key?`<button data-watch="${x.key}" aria-label="扫码观看${x.title}">扫码观看</button>`:''
function related(x){
 if(!x.series)return ''
 const seq=rows.filter(y=>y.series===x.series).sort((a,b)=>a.date.localeCompare(b.date))
 const i=seq.indexOf(x),next=seq[(i+1)%seq.length]
 return `<a href="#video-${rows.indexOf(next)}">${i===seq.length-1?'回到首篇':'下一篇'} · ${next.title.replace(/^陶俑·/,'')}</a>`
}
const top=rows.slice(0,3)
film.innerHTML=`<div class="film-inner">
<small>视频号「谦语千讯」 · 由我发布</small>
<h2 id="film-title">企业传播与技术视频</h2>
<h3>近期发布</h3>
<div class="highlights">
${top.map(x=>`<button class="hit poster" data-watch="${x.key}">
<img loading="lazy" decoding="async" src="${path(x,'cover')}" alt="">
<strong>${x.title}</strong>${stats(x)}<span class="action">扫码观看 ↗</span></button>`).join('')}
</div>
<div class="film-caption"><h3>全部视频（${rows.length}）</h3><span>按发布日期排列 · 发布记录不代表独立制作</span></div>
<div class="film-line labels"><span>作品</span><span>发布日期</span></div>
<ol>${rows.map((x,i)=>`<li id="video-${i}" class="film-line" tabindex="-1"><div><strong>${x.title}</strong>${related(x)}</div>${stats(x)}${watch(x)}</li>`).join('')}</ol>
<a href="#film">回到近期发布 ↑</a></div>`
film.addEventListener('click',e=>{
 if(e.target.closest('a'))return
 const button=e.target.closest('[data-watch]')||e.target.closest('li')?.querySelector('[data-watch]')
 if(!button)return
 let i=watchable.findIndex(x=>x.key===button.dataset.watch)
 let code=!button.classList.contains('poster')
 const dlg=document.createElement('dialog')
 dlg.className='viewer'
 dlg.setAttribute('aria-labelledby','viewer-title')
 document.body.append(dlg)
 dlg.innerHTML=`<div class="vbar"><button class="vclose" autofocus>← 返回列表</button><span></span><button class="vprev" aria-label="上一条">←</button><button class="vnext" aria-label="下一条">→</button></div>
 <div class="vbody"><img class="vcover" alt=""><div class="vinfo"><small>谦语千讯</small><h2 id="viewer-title" aria-live="polite"></h2><img class="vcode" alt=""><p>微信扫码观看 · 手机可保存后在微信中识别</p><a class="save">保存观看码 ↓</a><button class="vswitch"></button></div></div>`
 const q=s=>dlg.querySelector(s)
 function draw(){
  const x=watchable[i]
  q('.vbar span').textContent=(i+1)+' / '+watchable.length
  q('h2').textContent=x.title
  q('.vcover').src=path(x,'cover')
  q('.vcover').alt=x.title+'封面'
  q('.vcode').src=q('.save').href=path(x,'code')
  q('.vcode').alt=x.title+'微信观看码'
  q('.save').download=x.title+'-微信观看码.png'
  dlg.classList.toggle('code',code)
  q('.vswitch').textContent=code?'查看大封面':'查看微信观看码'
  dlg.scrollTop=0
 }
 function step(d){i=(i+d+watchable.length)%watchable.length;draw()}
 q('.vclose').onclick=()=>dlg.close()
 q('.vprev').onclick=()=>step(-1)
 q('.vnext').onclick=()=>step(1)
 q('.vswitch').onclick=()=>{code=!code;draw()}
 dlg.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
 dlg.onclose=()=>{dlg.remove();button.focus({preventScroll:true})}
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 draw();dlg.showModal()
})
})()


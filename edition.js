const noMotion = matchMedia('(prefers-reduced-motion: reduce)')
const fmt = n => n.toLocaleString('en-US')
const plays = r => r.key==='work-1'?'约 1 万':fmt(r.play)
const queryTimes=['15m','1h','3h','24h','7d','14d','28d']
export function paintReadings(panel, data, metric, conc, time, select) {
  const raw=panel.querySelector('.raw-read')
  const [key, name, values]=data.m[metric]
  const row=values[conc]; fullTable(panel,data,metric,conc,time)
  if(raw.dataset.row!==key+'-'+conc){
    raw.dataset.row=key+'-'+conc
    raw.innerHTML=`<header><span>原表摘录 · ${name} / ${data.c[conc]}</span><span>相对使用前 / %</span></header>
    <div role="group" aria-label="原表读数">${row.map((v,i)=>`<button type="button" ${v===null?'disabled':''} aria-label="${data.t[i]}，${v===null?'无报告值':v.toFixed(2)+'%'}"><small>${queryTimes[i]}</small><b>${v===null?'':v.toFixed(2)}</b></button>`).join('')}</div>`
    raw.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>select(j))
    if(!noMotion.matches) panel.querySelectorAll('.read-chart path[stroke]').forEach(p=>{
      const n=p.getTotalLength()
      p.animate([{strokeDasharray:n+' '+n,strokeDashoffset:n},{strokeDasharray:n+' '+n,strokeDashoffset:0}],{duration:520,easing:'ease-out'})
    })
  }
  raw.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===time))


}

export function channelReport(el) {
  const rows=window.channelWorks
  const get=k=>rows.find(r=>r.key===k)
  const sum=(key,list=rows)=>list.reduce((n,r)=>n+r[key],0)
  const href=r=>'films.html#video-'+r.i
  const start=rows.at(-1).date,end=rows[0].date
  const months=[]
  for(let date=new Date(start.slice(0,7)+'-01');date<=new Date(end);date.setUTCMonth(date.getUTCMonth()+1)){
    const month=date.toISOString().slice(0,7)
    months.push([month,rows.filter(r=>r.month===month)])
  }
  const examples=[
    ['work-1','反胶束','拍下油和水混合的过程，让客户直接看到外观变化。'],
    ['barrier','神经酰胺第一集','屏障、来源、换季泛红，我们把这些问题分成几集讲。'],
    ['work-31','陶俑 · 修护','让同一个角色走进不同场景，分别讲修护和防晒。']
  ]
  let month='', order='play'
  el.innerHTML=`<p class="annual-growth">我参与运营的一年里，账号粉丝数增长了 <strong>约 70%</strong></p>
  <small>公司视频目录　/　截至 2026.12.27</small>
  <div class="report-stats catalogue-totals">
    <div><strong>${rows.length}</strong><span>作品 / 条</span></div>
    <div><strong>约 ${(sum('play')/10000).toFixed(2)} 万</strong><span>累计播放 / 次</span></div>
    <div><strong>${fmt(sum('share'))}</strong><span>累计分享 / 次</span></div>
  </div>
  <p class="scope">目录最早一条发布于 ${start.replaceAll('-','.') }。单条最高播放显示为 1.0 万，累计播放为近似值。</p>
  <div class="channel-features">${examples.map(([k,title,text])=>{
    const r=get(k)
    return `<a href="${href(r)}"><img src="film-media/${k}-cover.png" alt="${r.title}封面"><div><small>${r.date.replaceAll('-','.')}　↗</small><h3>${title}</h3><p>${text}</p><span>${plays(r)} 播放　·　${fmt(r.share)} 分享</span></div></a>`
  }).join('')}</div>
  <section class="credits"><h3>我参与的第四集</h3><p>神经酰胺系列的第四集，我参与了脚本和插画分镜。那一季（2026 年第三季度），团队共发布 8 条视频，含 5 条 AI 动画、2 条活动回顾和 1 条彩蛋。</p></section>
  <section data-part="months" class="month-view"><small>05.1　/　发布节奏</small>
  <h3>每个月，我们发了什么？</h3>
  <p>点月份看当月作品，或按播放和分享排序。每条作品都能打开微信观看码。</p>
  <div class="month-lines">${[...new Set(months.map(([m])=>m.slice(0,4)))].map(year=>`
    <div><strong>${year}</strong><div>${months.filter(([m])=>m.startsWith(year)).map(([m,list])=>`
      <button data-month="${m}" aria-label="${m}，${list.length} 条" style="--count:${list.length}" ${list.length?'':'disabled'}><b>${list.length}</b><i></i><span>${m.slice(-2)}月</span></button>`).join('')}</div></div>`).join('')}</div>
  </section>
  <section data-part="ranking" class="ranking"><header><h3 aria-live="polite"></h3>
    <div><button data-all>全部月份</button><button data-order="play">按播放</button><button data-order="share">按分享</button></div></header>
    <div class="ranked"></div></section>
  <a class="creator-exit" href="films.html#library">按系列查找公司视频　↗</a>`
  const render=()=>{
    const list=rows.filter(r=>!month||r.month===month).sort((a,b)=>b[order]-a[order])
    el.querySelector('.ranking h3').textContent=month?month.replace('-','.')+' · '+list.length+' 条作品':'全期前五名'
    el.querySelector('[data-all]').setAttribute('aria-pressed',!month)
    el.querySelectorAll('[data-month]').forEach(b=>b.setAttribute('aria-pressed',month===b.dataset.month))
    el.querySelectorAll('[data-order]').forEach(b=>b.setAttribute('aria-pressed',order===b.dataset.order))
    el.querySelector('.ranked').innerHTML=list.slice(0,month?list.length:5).map((r,i)=>`
      <a href="${href(r)}" style="--ratio:${r[order]*100/list[0][order]}%"><b>${String(i+1).padStart(2,'0')}</b>
      <img loading="lazy" src="film-media/${r.key}-cover.png" alt="">
      <span>${r.title}<small>${r.date.replaceAll('-','.')}</small></span>
      <span>${order==='play'?plays(r)+' 播放':fmt(r.share)+' 分享'}<small>${order==='play'?fmt(r.share)+' 分享':plays(r)+' 播放'}</small></span><b>↗</b></a>`).join('')
  }
  el.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{
    month=b.dataset.month;render()
    const view=el.querySelector('.ranking')
    view.scrollIntoView({block:'start',behavior:'instant'})
    view.querySelector('button').focus({preventScroll:true})
  })
  el.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>{order=b.dataset.order;render()})
  el.querySelector('[data-all]').onclick=()=>{month='';render()}
  el.snapshot=()=>[month,order]
  el.restore=values=>{[month,order]=values;render()}
  render()
}



function fullTable(panel,data,metric,conc,time){
  const [key,name,rows]=data.m[metric]
  let sheet=panel.querySelector('.np-sheet')
  if(!sheet){
    sheet=document.createElement('details')
    sheet.className='np-sheet np-more'
    sheet.innerHTML='<summary>展开当前指标的浓度与时间表</summary><div></div>'
    panel.append(sheet)
    sheet.addEventListener('click',e=>{
      const b=e.target.closest('button[data-reading]')
      if(!b)return
      const [c,t]=b.dataset.reading.split(',').map(Number)
      const field=panel.querySelector('[data-conc]')
      field.value=c
      field.dispatchEvent(new Event('change',{bubbles:true}))
      const point=panel.querySelectorAll('.np-times button')[t]
      point.click()
      point.focus({preventScroll:true})
      panel.scrollIntoView({block:'start',behavior:'instant'})
    })
  }
  if(sheet.dataset.key!==key){
    sheet.dataset.key=key
    sheet.querySelector('div').innerHTML=`<table><caption>${name} · 相对使用前的变化率（%）<br>选一个读数，回到对应的曲线。空格为无报告值。</caption>
      <thead><tr><th scope="col">浓度</th>${data.t.map((t,i)=>`<th scope="col" aria-label="${t}">${queryTimes[i]}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((series,c)=>`<tr><th scope="row">${data.c[c]}</th>${series.map((v,t)=>v===null?'<td aria-label="无报告值"></td>':`<td><button type="button" data-reading="${c},${t}" aria-label="${data.c[c]}，${data.t[t]}，变化率 ${v.toFixed(2)}%">${v.toFixed(2)}</button></td>`).join('')}</tr>`).join('')}</tbody></table>`
  }
  sheet.querySelector('[aria-current]')?.removeAttribute('aria-current')
  sheet.querySelector('[data-reading="'+conc+','+time+'"]')?.setAttribute('aria-current','true')
}


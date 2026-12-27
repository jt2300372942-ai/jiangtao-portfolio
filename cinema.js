const $=s=>document.querySelector(s)
const metrics=[[10000,325],[4305,79],[3409,85],[3400,37],[3243,38],[2854,19],[2607,17],[2470,66],[2395,27],[2225,12],[1884,16],[1805,19],[1639,33],[1240,7],[1178,6],[1169,14],[1150,36],[1097,18],[1038,27],[1031,5],[1014,14],[972,29],[834,10],[769,5],[749,9],[719,7],[696,23],[627,3],[610,21],[588,6],[562,2],[554,9],[429,0],[281,5],[274,2],[243,1],[238,0]]
const keys=Object.values(pairs)
const backlink=$('.bar a')
try{
 const id=JSON.parse(sessionStorage.curationReturn||'null')?.id
 if(id===0)backlink.textContent='← 返回目录'
 else if(id===6)backlink.textContent='← 返回放映室'
}catch{}
rows.forEach((r,i)=>{const [play,share]=metrics[keys.indexOf(r.key)];Object.assign(r,{play,share,i,month:r.date.slice(0,7)})})
const fmt=n=>n.toLocaleString('en-US')
const views=r=>r.key==='work-1'?'1.0 万':fmt(r.play)
function totals(list){
 const n=list.reduce((n,r)=>n+r.play,0)
 const agg=list.some(r=>r.key==='work-1')?'约 '+(n/10000).toFixed(2)+' 万':fmt(n)
 return `<span>${list.length} <small>条</small></span><span>${agg} <small>播放</small></span><span>${fmt(list.reduce((n,r)=>n+r.share,0))} <small>分享</small></span>`
}
$('#totals').innerHTML=totals(rows)
const poster=(r,s='')=>`<img ${s} decoding="async" src="film-media/${r.key}-cover.png" alt="">`
const button=r=>`<button data-watch="${r.i}" aria-label="查看${r.title}观看码">
 <span class="negative">${poster(r,'loading=lazy')}<b aria-hidden="true">观看码　↗</b></span>
 <time datetime="${r.date}">${r.date.replaceAll('-','.')}</time>
 <strong>${r.title}</strong><small>${views(r)} 播放　${r.share} 分享</small></button>`
const picks=['work-1','barrier','peptides'].map(k=>rows.find(r=>r.key===k))
$('#feature').innerHTML=`<div id=pick></div><nav>${['反胶束','神经酰胺','全新双肽'].map((s,i)=>`<button data-pick="${i}">${s}</button>`).join('')}</nav>`
function pick(i){
 const r=picks[i]
 $('#pick').setAttribute('aria-live','polite')
 $('#pick').innerHTML=`<button data-watch="${r.i}" aria-label="查看${r.title}观看码">
 <span class="gate" aria-hidden="true"><i></i><i></i><i></i><i></i>
 <span class="photo-plate">${poster(picks[(i+2)%3])}</span><span class="photo-plate">${poster(picks[(i+1)%3])}</span><span class="photo-plate">${poster(r)}</span></span>
 <span class="movie-info"><time>${r.date.replaceAll('-','.')}</time><strong>${r.title.replace("反胶束·油水透明融合","反胶束<span>油水透明融合</span>")}</strong><small>${views(r)} 播放　${r.share} 分享</small><b>微信观看码　↗</b></span></button>`
 document.querySelectorAll('[data-pick]').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.onclick=()=>pick(j)})
}
pick(0)
let date=rows.at(-1).month,months=[]
while(date<=rows[0].month){months.push(date);const d=new Date(date+'-01');d.setUTCMonth(d.getUTCMonth()+1);date=d.toISOString().slice(0,7)}
const amounts=months.map(m=>rows.filter(r=>r.month===m).length)
$('#spanText').textContent=rows.at(-1).date+' 至 '+rows[0].date+'，共 '+amounts.filter(Boolean).length+' 个月有发布。'
$('#months').innerHTML=months.map((m,i)=>`<button aria-label="${m}，${amounts[i]} 条" title="${m} · ${amounts[i]} 条" style="--h:${amounts[i]*9}px">${i===0||m.endsWith('-01')?'<em>'+m.slice(0,4)+'</em>':''}${amounts[i]}<i></i><small>${m.slice(5)}</small></button>`).join('')
const series=$('#series'),month=$('#month'),sort=$('#sort')
months.forEach(m=>month.add(new Option(m,m)))
function filter(){
 const list=rows.filter(r=>(!series.value||(r.series||'其他')===series.value)&&(!month.value||r.month===month.value))
 if(sort.value!=='date')list.sort((a,b)=>b[sort.value]-a[sort.value])
 $('#count').innerHTML=totals(list)
 $('#grid').innerHTML=list.map(button).join('')||'<p>这个月没有匹配的作品。可切换系列或重置筛选。</p>'
 document.querySelectorAll('#months button').forEach((b,i)=>{b.setAttribute('aria-pressed',months[i]===month.value);b.onclick=()=>{month.value=months[i];series.value='';filter();$('#library').scrollIntoView()}})
 history.replaceState({...history.state,f:[series.value,month.value,sort.value]},'')
}
;[series.value,month.value,sort.value]=history.state?.f||['','','date']
series.onchange=month.onchange=sort.onchange=filter
$('#reset').onclick=()=>{series.value=month.value='';sort.value='date';filter()}
filter()
const modal=$('dialog')
function sync(){
 const r=rows[location.hash.match(/^#video-(\d+)$/)?.[1]]
 if(!r)return modal.close()
 $('#watch').innerHTML=`<small>谦语千讯　/　${r.date}</small><h2 id=title>${r.title}</h2><p>${views(r)} 播放　${r.share} 分享</p><img src="film-media/${r.key}-code.png" alt="${r.title} 微信视频号观看码"><p>微信扫码观看</p>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-watch]');if(b){history.pushState({...history.state,watch:true},'','#video-'+b.dataset.watch);sync()}})
$('#close').onclick=()=>{if(history.state?.watch)history.back();else{history.replaceState(history.state,'',location.pathname);sync()}}
modal.oncancel=e=>{e.preventDefault();$('#close').click()}
window.addEventListener('hashchange',sync)
sync()

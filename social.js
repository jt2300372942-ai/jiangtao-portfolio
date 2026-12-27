customElements.define('creator-links',class extends HTMLElement{
 connectedCallback(){
 const root=this.shadowRoot||this.attachShadow({mode:'open'})
 root.innerHTML=`<style>:host{display:block;color:#edf6ff;margin:26px 0;font:400 16px/1.7 system-ui}p{margin:8px 0;color:#bccfe0}a{color:#b5e4ff;text-underline-offset:5px;text-decoration-color:#628cac}strong{font-size:21px;font-weight:500}div{display:grid;align-items:center;grid-template-columns:1fr auto auto;gap:0 18px;border-top:1px solid #385167;padding:9px 0}button{background:none;border:0;color:#bfddf6;font:inherit;font-size:14px;cursor:pointer;margin-left:auto;padding:10px 0}span{font:14px monospace;user-select:all}small{display:block;color:#abc3db;font:13px/1.7 system-ui;white-space:nowrap}time{display:block;color:#abc3db;font-size:13px;margin-top:14px}button{min-height:44px}@media(max-width:440px){div{gap:0 10px;grid-template-columns:1fr auto}div>section{grid-column:1;grid-row:1}div>span{grid-column:1;grid-row:2;margin-top:3px}button{grid-column:2;grid-row:1/3}}</style>
 <strong>屁屁的AI工作室</strong><p>屁屁是艺术总监，我负责把它的想法拍出来。</p>
 <p><a href="https://www.douyin.com/video/7722847357468953875" target="_blank" rel="noopener noreferrer">看《屁屁大战扫地机器人》 ↗</a></p>
 <time datetime="2026-12-27">截至 2026.12.27</time>
 ${[['小红书','143 次赞与收藏','5093779295','www.xiaohongshu.com/user/profile/63d6ae4000000000260079cc'],['抖音','80 次获赞','55645384639','www.douyin.com/user/MS4wLjABAAAA1FVikjdsXBsCnh7ID6FVGpiUQ1HFqqjpPFARbk9qSF7-1fDhfmnnGbC93crVJNDR']].map(([app,metric,id,url])=>`<div><section><a href="https://${url}" target="_blank" rel="noopener noreferrer">${app} ↗</a><small>${metric}</small></section><span>${id}</span><button aria-label="复制${app}号" aria-live="polite">复制号</button></div>`).join('')}`
 root.querySelectorAll('button').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);b.textContent='已复制'}catch{b.textContent='请长按号码复制'}setTimeout(()=>b.textContent='复制号',2500)})
 }
})

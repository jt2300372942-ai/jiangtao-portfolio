const $=s=>document.querySelector(s),arts=[...document.querySelectorAll('.art')],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const chapters=[
['','ANOTHER<br>ME','如果另一个我，拥有我积累的<span style="white-space:nowrap">知识与经验？</span>',''],
['01　/　CONSTELLATION','知识星海','一次选图、一条复验意见，下一次还找得到吗？跟着屁屁，从星图回到用过它们的项目。','探索星海'],
['02　/　ORCA','哪些任务值得<br>做两遍？','批量整理，我先看成本。设计方向还没定，我让两个模型各做一版，自己选。','看我怎样分工'],
['03　/　ARCHIVE','换一版资料，<br>留下同事的备注。','客户问起一种原料，同事得从几个文件夹里凑齐资料。我把取件入口改成了产品名。','试一次换版'],
['04　/　DIRECTION','这一镜，<br>向哪部作品借什么？','在工作台上挑参考，一段管动作，另一段管光。到了下一镜，还得让人认得出同一座洞。','看两次选图'],
['05　/　PEARL','珠光更亮，<br>该多加哪一种？','增加神经酰胺 NP，珠光并不总会增强。我把观察、推断和下一轮要做的对照分开记录。','看配方与技术表达'],
['06　/　ABOUT','江涛','中国药科大学药学硕士。<br>我做化妆品原料产品研究与技术表达，<br>也用 AI 搭建团队协作和个人创作流程。','返回星空']]
const cases=[
'',
'',
`<small>个人实践　 /　 使用平台 Orca</small><h2>什么时候多花一份成本？</h2><p>最先让我分心的是来回切换窗口。我把任务留在 Orca 的不同岗位里，让每个岗位接着自己的上下文做事。总控只在需要时查看进度、核验结果和协调交接，省下每轮重读全部材料的成本。</p><aside><small>调度示意　 /　 点击切换</small><button>批量整理 ⇄ 探索方案</button><div></div></aside><h3>先看任务有没有明确的验收条件</h3><p>资料迁移可以分段查验。我把预检和复制交给 ds1214，中间切换工作台，之后再改绑、归档。这是我设计的交接顺序，整项迁移仍待最终确认。</p><h3>方向不定，先把两个答案分开</h3><p>同一份设计说明，我常让 Codex 和 Antigravity 各出一版，再看哪一版值得继续。涉及 Blender 制作，我用 Codex 试镜头，自己看小样、定材质。</p><button data-case="4">看实际创作中的三方选图 →</button>`,
`<small>企业项目　 /　 需求梳理、流程设计与上线</small><h2>备注跟着产品走</h2><p>同事记得成分名，未必记得文件名。我让检索先命中文件正文，再沿产品主档找到整套资料，一次打包。</p><img src="lab/wb02-overview.png" alt="产品主档脱敏界面"><aside><small>换版模拟　 /　 产品 A</small><div></div>业务备注　·　下次寄样附上应用说明<button>切换资料版本 ↔</button></aside><h3>收发、清洗关联、回投，各管一段</h3><p>收发模块保留批次和原件。清洗时先去重、关联到产品，有版本冲突就留给人复核。发行的资料只读，同事填报的备注另库存放。发现缺件，从取件处送回审核，补齐后再复验回投。</p><p>据我的使用记录，约 20 位同事用过工作台。没有测过提速倍数。</p><a href="archive.html#demo-1">进入工作台操作演示 ↗</a><a href="archive.html#case-1">查看脱敏界面与取件过程 ↗</a>`,
`<small>个人创作　 /　 《黑风山》</small><h2>先定光，再定洞口</h2><p>我把参考做成能按画面挑选的素材袋。导演 Skill 平时只给少量规则，允许自由写。用到动作时看动作参考，换机位时才查接戏规则。知识库按镜头自动调取素材，是我想做的下一步。</p><img src="lab/wb03-stitch.png" alt="个人工作台素材袋脱敏示意"><aside><small>构图示意　 /　 非原片</small><svg viewBox="0 0 400 160" width="100%"><defs><radialGradient id="light"><stop stop-color="#fff5d2"/><stop offset="1" stop-color="#b45626"/></radialGradient></defs><rect width="400" height="160" fill="url(#light)"/><path fill="#98c8eb" d="M132 160V90Q200 -40 268 90V160Z"/><path id="arch" fill="#191922" fill-rule="evenodd" d="M0 0H400V160H0Z M82 160L95 62L142 23L221 14L302 44L332 160Z"/></svg><div></div><button>切换光色与空间 ↔</button></aside><h3>两次选择，解决两个问题</h3><p>第一轮我选 Gemini 的《铃响》，留下洞内暖灯、洞口冷光和角色配色。第二轮，导演、Gemini 和即梦拿到相同的场景说明和参考。我选了导演版的岩壁拱门，作为前三集共用的母图。</p><h3>另一项制作　 /　 Blender 冰屋开场</h3><p>我让 Codex 在 Blender 里先做静帧，再看试片里的材质变化。我确认材质后才投入完整渲染。该项目与《黑风山》分别制作，本页冰屋为网页概念图。</p><a href="archive.html#case-4">试用审片、退回与定版流程 ↗</a>`,
`<small>企业项目　 /　 原料研究与技术转译</small><h2>先看光带，再问成分</h2><p>转动样品，看亮带是否跟随光位移动。静置后，再看背景发白、沉积和团聚。成分表只能告诉我哪些成分同时出现。</p><aside><small>移动光位　 /　 光带示意，非实测</small><div style="height:112px;margin:20px 0"></div><input aria-label="光位" type="range"></aside><h3>从观察到复验</h3><p>市售样品里有神经酰胺 NP，也有长链脂肪酸和乳化体系。专利里还有不含神经酰胺也出现珠光的组合。我把同时改变多项的打样结果用于筛选，再建议固定脂质背景与冷却条件，单独改变 NP，比较亮度、析出和回温后的保持。</p><a href="archive.html#case-2">比较市售样品、专利路线与打样记录 ↗</a><h3>同一种原料，客户先看什么？</h3><p>做神经酰胺 NP 功效页时，我把检测报告里的时间、浓度和指标放进交互图表。客户可以先比较趋势，再回查具体时间点的数值。功效资料和上面的珠光观察分别回答两个问题。</p><a href="https://ceramide.modistobio.com/" target="_blank" rel="noopener">打开神经酰胺 NP 功效原作 ↗</a><a href="archive.html#case-3">看我如何判断品牌应用证据 ↗</a><a href="archive.html#film">谦语千讯　 /　 我发布的 37 条企业视频 ↗</a>`
]
const menu=chapters.slice(2,6).map((x,i)=>'<button data-case="'+(i+2)+'">'+x[0]+'　　 '+x[1].replace('<br>','')+'　↗</button>').join('')+'<a href="archive.html#works">作品档案夹 ↗</a><a href="archive.html#film">企业视频目录 ↗</a>'
cases[0]='<small>SELECTED WORKS</small><h2>四件作品</h2>'+menu
cases[6]='<h2>江涛</h2><p>药学硕士 · 原料产品经理</p><h3>教育</h3>中国药科大学　药学硕士　2025 年毕业<h3>工作</h3>上海久谦化工有限公司　市场部<p>化妆品原料研究、客户与竞品调研、技术资料转译与市场传播。主导原料资料工作台从需求到上线，参与珠光水开发与配方评价，制作神经酰胺 NP 功效展示页。</p><h3>个人实践</h3>用 Orca 组织模型分工，搭建选材、审片和发布前核对工作台。<h3>代表项目</h3>'+menu+'<button onclick="print()">打印简历</button>'
let active=-1,pos=0,raf,points=[],stars=[],dx=0,dy=0
const dlg=$('dialog'),pad=$('section'),ice=$('#ice'),winter=$('#winter'),copy=$('article'),space=$('#space'),ctx=space.getContext('2d')
function show(i){
 if(i===1){location.href='archive.html#hero';return}
 
 pad.innerHTML=cases[i];if(!dlg.open)dlg.showModal();dlg.scrollTop=0
 pad.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>show(+b.dataset.case))
 const box=$('aside div')
 if(!box)return
 if(i===5){let r=$('aside input');(r.oninput=()=>box.style.background='linear-gradient(110deg,#49617c,#ecfeff '+r.value+'%,#7f8ca7,#ccb2a7)')();return}
 let toggle=true
 ;($('aside button').onclick=()=>{toggle=!toggle;box.innerHTML=({2:['规则明确　 /　 优先控制成本<br>ds1214 预检与复制 → 切换工作台 → 改绑归档','探索方向　 /　 按能力比选<br>同一需求 → Codex 方案 A ＋ Antigravity 方案 B → 我定方向'],3:['只读资料　V1　·　已发行','只读资料　V2　·　旧版归档'],4:['01　《铃响》　冷光入洞，暖灯留在洞内','02　岩壁拱门　固定前三集的空间轮廓']})[i][+toggle];if(i===4)$('#arch').style.opacity=toggle?1:.1;if(!reduce)box.animate([{opacity:0,transform:'translateY(10px)'},{}],420)})()
}
$('#list').onclick=()=>show(0);$('#cv').onclick=()=>show(6);$('#close').onclick=()=>dlg.close()
const go=i=>scrollTo({top:i*innerHeight,behavior:reduce?'instant':'smooth'})
chapters.forEach((x,i)=>{let b=document.createElement('button');b.ariaLabel=x[1].replace('<br>',' ');b.onclick=()=>go(i);$('#dots').append(b)})
$('#next').onclick=()=>go(active===6?0:active+1)
const clamp=x=>Math.max(0,Math.min(1,x))
function draw(){
 raf=0;let w=innerWidth,h=innerHeight,m=w<=h,p=scrollY/h
 if(reduce)p=Math.round(p)
 const k=Math.min(6,Math.round(p)),t=clamp(p/.95)
 if(k!==active){
 active=k;sessionStorage.originScene='#s'+k;history.replaceState(null,'','#s'+k)
 const [tag,title,line,cta]=chapters[k]
 copy.innerHTML=k?'<small>'+tag+'</small><h2>'+title+'</h2><p>'+line+'</p><button>'+cta+'　↗</button>':'<h1>'+title+'</h1><p>'+line+'</p>'
 if(k)copy.querySelector('button').onclick=()=>k===6?go(1):show(k)
 $('main').className=k?'':'light';$('#step').textContent='0'+k+' / 06';$('#next').textContent=k===6?'回到冰屋 ↑':'向下滚动 ↓'
 ;[...$('#dots').children].forEach((b,i)=>b.className=k===i?'on':'')
 }
 let fade=clamp(1-Math.abs(p-k)*2)
 copy.style.opacity=k===1&&p<1?clamp((p-.81)/.19):k?fade:clamp(1-t*4)
 winter.style.opacity=clamp(1-(t-.45)*2.5);winter.style.visibility=t>=.86?'hidden':'visible'
 let iw=m?w*1.64:Math.min(w*.85,h*1.4)
 ice.style.transform='translate('+((w*(m?0:-.02)-iw*.12)*clamp(t*2.3)+dx*8)+'px,calc(-50% + '+((h*(m?-.07:0)-iw*.034)*clamp(t*2.3)+dy*6)+'px)) scale('+Math.pow(18,t*t*1.8)+')'
 arts.forEach((a,i)=>{let diff=p-i-1;a.style.opacity=clamp(1-Math.abs(diff)*1.55)*(i?1:clamp((p-.55)*3));a.style.transform='translate(calc(-50% + '+dx*12+'px),calc(-50% + '+dy*9+'px)) scale('+(.99+diff*.43)+')'})
 ctx.clearRect(0,0,w,h)
 if(p>.35){
 for(let [x,y,r] of stars){let z=1+((r*.5+p*.36)%1)**3*3,xx=(x-.5)*z*w+w*.5+dx*r*12,yy=(y-.5)*z*h+h*.5+dy*r*12;ctx.fillStyle='rgba(225,240,255,'+(.16+r*.36)+')';ctx.fillRect(xx,yy,r,r)}
 if(p>5){let a=clamp(p-5),l=Math.min(w*(m?.68:.38),h*(m?.36:.63));ctx.globalAlpha=a
 for(let [x,y,c,s] of points){ctx.fillStyle=c;let z=1+(1-a)*s*4;ctx.fillRect(w*(m?.5:.69)+(x-.5)*l*z,h*(m?.66:.5)+(y-.5)*l*z,l/104,l/104)}
 ctx.globalAlpha=1}
 }
}
function queue(){if(!raf)raf=requestAnimationFrame(draw)}
function resize(){
 let w=innerWidth,h=innerHeight,c=$('#range'),g=c.getContext('2d')
 c.width=space.width=w;c.height=space.height=h;stars=Array.from({length:1900},()=>[Math.random(),Math.random(),Math.random()*1.8+.3])

 let seed=123,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const noise=Float32Array.from({length:65536},rand)
 function n(x,z){let a=Math.floor(x),b=Math.floor(z),u=x-a,v=z-b,i=(a+257*b)&65535;return (noise[i]*(1-u)+noise[(i+1)&65535]*u)*(1-v)+(noise[(i+257)&65535]*(1-u)+noise[(i+258)&65535]*u)*v}
 const img=g.createImageData(w,h),data=img.data,prev=new Float32Array(w).fill(h)
 for(let j=0;j<Math.min(h,500);j++){
 let z=j/Math.min(h,500),last=0
 for(let x=0;x<w;x++){
 let u=x/w,v=0
 for(let f=3;f<1200;f*=2)v+=(Math.abs(n((u+z*.83)*f,z*f)-.5)-.25)*Math.pow(3/f,.92)
 let y=h*(1.1-z*.75+(v*.24-Math.abs(u-.5)*.33)*(.15+z)),slope=(y-last)*w/h
 let tone=Math.max(132,Math.min(246,206+slope*25+(rand()-.5)*16)),fog=.18+.55*z
 for(let l=Math.max(0,y|0);l<prev[x];l++){let i=(l*w+x)*4,b=tone*(1-fog)+222*fog;data[i]=b-8;data[i+1]=b;data[i+2]=b+9;data[i+3]=255}
 prev[x]=Math.min(prev[x],y|0);last=y
 }}
 g.putImageData(img,0,0)
  queue()
}
const dog=$('#gem img')
function sample(){let c=document.createElement('canvas');c.width=c.height=112;let g=c.getContext('2d');g.drawImage(dog,0,0,112,112);let d=g.getImageData(0,0,112,112).data
 for(let i=0;i<d.length;i+=4)if(d[i+3]>90)points.push([i/4%112/112,Math.floor(i/448)/112,'rgb('+(d[i]+38)+','+(d[i+1]+28)+','+(d[i+2]+25)+')',Math.random()]);queue()}
dog.decode().then(sample)
onresize=resize;onscroll=queue;onpointermove=e=>{if(!reduce&&e.pointerType==='mouse'){dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5;queue()}}
function route(){
 const hash=location.hash.slice(1)
 if(/^s[0-6]$/.test(hash))scrollTo(0,+hash[1]*innerHeight)
 else if(/^(works|film|hero|about|case-[1-4]|demo-[12]|public-site|video-\d+)$/.test(hash))location.replace('archive.html#'+hash)
 else if(hash==='resume')show(6)
}
history.scrollRestoration='manual';onhashchange=route;resize();route()



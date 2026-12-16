(()=>{
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
let en=/^\/en(?:\.html)?\/?$/.test(location.pathname)?true:params.has('lang')?params.get('lang')==='en':localStorage.getItem('atlas-lang')==='en'
const names={ask:'Ask Atlas',overview:'Market overview',profiles:'Company & country profiles',explore:'Interactive atlas',analysis:'Supply & cost lab',assets:'Global asset map',companies:'Company output & shares',trade:'Trade flows',supply:'Supply & capacity',projects:'Mines & brines',refineries:'Lithium refineries',mapping:'Ownership & offtake',models:'Trading models',pricing:'Price methodology',sources:'Sources & methods'}
const notes={
overview:'Global supply is a full-year forecast. Chinese production and imports cover January–October 2026. The map shows located assets only; rankings include all records.',
profiles:'Compare up to five companies or countries. Name matches indicate connections, not control. Do not add group totals, equity shares and project output.',
explore:'Trade lines connect countries, not individual suppliers. Shares use the reporting country’s total for the same product and period. The timeline tracks announcements, not historical operating status.',
assets:'Select a marker to inspect capacity, production, ownership and contracts. Positions without verified coordinates appear only in the list.',
companies:'Output and sales are separate metrics. Annual guidance is not actual production. A supplier’s global sales do not establish its share of Chinese imports.',
supply:'Compare mine output in lithium content or carbonate equivalent. Forecasts, survey estimates and actuals use distinct reporting periods.',
projects:'Select an asset for its developer, resource type, operating stage and original disclosures.',
refineries:'Compare feedstock, products and plant status. Design capacity is not actual production.',
trade:'Read each flow from origin to destination. Use the same reporting period, unit and denominator when comparing routes. Missing quantities do not mean zero.',
mapping:'Equity is ownership. Offtake is a purchase commitment. Neither establishes actual deliveries. Integrated operations can include both a mine and a refinery.',
analysis:'Annual capacity × operating months / 12 × utilisation gives incremental output. The baseline excludes the project. The cost curve uses two Western Australian mines, not the global market.',
models:'Spot purchases cover individual cargoes. Term agreements define delivery schedules and pricing windows. Tolling separates feedstock ownership from conversion fees. Check grade, moisture, payment and delivery terms.',
pricing:'Match the exact benchmark, grade, location, tax basis and quotation period before applying a premium or discount. The examples below are not mandatory SMM contract terms.',
sources:'A = actual, E = estimate, F = forecast or target. Check the original publication and reporting period before citing a number.'}
const dict=Object.fromEntries(`全球锂产业知识库|Lithium research
概览 / Overview|Overview
市场 / Market|Market
资产 / Assets|Assets
学习工具 / Learning|Learning
资料来源|Sources
全球锂市场概览|Global lithium overview
全球矿端产量|Global mine output
中国碳酸锂产量|China · carbonate output
中国碳酸锂进口|China · carbonate imports
中国碳酸锂全球份额|China · carbonate share
万吨 LCE|× 10⁴ t LCE
万吨|× 10⁴ t
2026 全年预测|2026 forecast
1–10 月 · 调查统计|Jan–Oct 2026 · survey
1–10 月 · 海关转引|Jan–Oct 2026 · customs
全球资产分布|Global assets
联动图谱|Explore
国家资产分布|Assets by country
按收录资产数 · 含未定位样本|Includes assets without coordinates
全部国家|All countries
全部企业|All companies
全部产品|All products
全部状态|All stages
全部类型|All types
全部地区|All regions
全部期间|All periods
全部指标|All metrics
全部|All
矿山|Mines
卤水|Brines
冶炼|Refining
一体化|Integrated
复位|Reset
企业研究|Companies
企业对比|Compare
区域研究精选|Recent updates
查看档案|Profile
查看贸易|Trade
全球供需与项目状态|Supply, demand & project status
全部研究与学习工具|Research & learning tools
指标来源与口径|Sources & definitions
关于本知识库|About this atlas
查看资料来源|View sources
企业与国家研究|Companies & countries
企业|Company
国家与地区|Countries & regions
清除对比|Clear comparison
添加对比（最多 5 项）|Compare up to 5
移除|Remove
对比对象|Selection
矿山 / 选矿|Mining
已定位 / 样本|Mapped / total
关联资产|Assets
已定位|Mapped
合作记录|Links
产销记录|Reports
地图与贸易|Map & trade
项目时间线|Timeline
资产结构|Asset mix
项目阶段|Stage
所在国家或地区|Geography
关联企业（按原披露）|Related entities
产销披露 · 千吨|Output & sales · kt
暂无匹配的分项披露|No matching disclosure
海关统计|Customs reports
全球锂产业图谱|Interactive lithium atlas
完整资产图层|Detailed map
资产分布|Assets
贸易叠加|Trade overlay
国家或地区|Country / region
全球|World
贸易产品|Trade product
申报口径|Reporter
统计期间|Period
进口|Imports
出口|Exports
资产类型|Asset type
清空筛选|Reset filters
复位地图|Reset map
项目公告|Announcements
查看贸易分析|Trade analysis
国家档案|Country profile
企业档案|Company profile
全球锂产业资产地图|Global lithium asset map
全球矿山与盐湖项目数据库|Mines & brines
全球锂盐冶炼厂数据库|Lithium refineries
产能、产量与供应|Capacity, production & supply
全球贸易流向|Trade flows
头部企业产量与市场份额|Company output & market shares
谁在供应全球的锂？|Who supplies the world’s lithium?
进口来源与供应商|Origins & suppliers
股权、包销与矿冶一体化 Mapping|Ownership & offtake
贸易商商业模式|Trading models
常见交易结构|Common trade structures
从报价到成交|From quote to settlement
常用术语|Glossary
SMM 锂产品价格方法论|SMM lithium price methodology
已核实价格标的|Benchmark specifications
商务问法|Commercial questions
供应与成本实验室|Supply & cost lab
供应冲击|Supply impact
项目进度|Project pipeline
矿山成本曲线|Mine cost curve
更多计算工具|More calculators
新增产能能转化为多少供应？|How much supply will a project add?
目标规模来源|Project
自定义情景|Custom scenario
年产能 · 吨 LCE|Capacity · t LCE / year
计划投产月|Start month
延期月数|Delay · months
运行期平均利用率 %|Utilisation %
不含项目的年供应 · 吨 LCE|Baseline · t LCE
当年运行月数|Months online
新增吨 LCE|Added t LCE
相当于基准|Vs. baseline
延期少供吨数|Lost tonnes
潜在供应 · 项目进度|Project pipeline
代入规模|Model
查看公告时间线|Timeline
锂辉石精矿成本曲线 · 西澳双矿样本|SC6 cost curve · Western Australia
资料来源与口径说明|Sources & methods
打开联动图谱|Interactive atlas
全部供需数据|Supply data
产品|Product
国家|Country
产量|Output
销量|Sales
生产|Producing
运营|Operating
开发|Development
建设/扩建|Construction
建设 / 扩建|Construction
重启/爬坡|Ramp-up
爬坡 / 调试|Ramp-up
暂停|Suspended
停产 / 暂停|Suspended
待复核|Under review
锂精矿|Lithium concentrate
盐湖卤水|Salar brine
锂辉石|Spodumene
锂云母|Lepidolite
锂盐|Lithium salts
股权|Ownership
包销|Offtake
技术合作|Technology
原料供应|Feedstock
国家 / 地区|Country / region
项目|Project
来源|Source
状态|Stage
设计产能|Design capacity
实际产量|Actual output
中国|China
核查|Checked
2025全年|Full year 2025
2026年1–10月|Jan–Oct 2026
2026年10月|Oct 2026
2026年9月|Sep 2026
2026年11月|Nov 2026
2026年1–9月实际|Jan–Sep 2026 actual
2026全年指引|2026 guidance
2026上半年实际|H1 2026 actual
赣锋|Ganfeng
紫金|Zijin
天齐|Tianqi
盐湖股份|Salt Lake
藏格|Zangge`.split('\n').map(x=>x.split('|')))
for(const [a,b] of Object.entries(CN3))if(!dict[b])dict[b]=a
for(const [a,b] of Object.values(P3))dict[a]=b
for(const [a,b] of [...views3.map(x=>x.slice(1)),...Object.values(mode3).map((x,i)=>[x,['Import sources','Export destinations','Global share','Local processing'][i]])])dict[a]=b
Object.assign(dict,{'2026F 全球供应规模占比（仅供量级比较）':'2026F · Scale vs. forecast global supply','中国进口来源国占比':'China imports by origin','全球碳酸锂主要进口市场 · 2025全年':'Major lithium carbonate importers · 2025','芬兰':'Finland','塞尔维亚':'Serbia','加纳':'Ghana','纳米比亚':'Namibia','南美':'South America','非洲':'Africa','其他来源':'Other origins','出口来源':'Origin','进口目的地':'Destination','统计证据':'Evidence','记录数':'Records','企业 / 项目观察':'Companies & projects','锂产品 LCE':'Lithium products · LCE','锂精矿 (SC6)':'Concentrate (SC6)','实物吨':'Physical tonnes','项目名称':'Project name','其他锂化学品 LCE':'Other lithium chemicals · LCE','资料与口径':'Methodology','数据状态说明':'Data status','项目状态分布 · 数据库样本':'Project stages · sample','全球供需与项目状态':'Supply, demand & project status','项目状态变化':'Milestones','展开供需数据库':'Supply database','查询项目数据库':'Browse projects','最新数据索引':'Latest figures','质量':'Quality','市场基本盘':'Key figures','查看完整证据':'View evidence','国家 / 企业':'Country / company','集团披露':'Group reporting','权益':'Attributable','分部':'Division','项目100%':'100% project basis','中国碳酸锂进口来源国占比':'Chinese lithium carbonate imports by origin'})
const translate=t=>t.includes(' → ')&&t.split(' → ').every(x=>Object.hasOwn(dict,x))?t.split(' → ').map(x=>dict[x]).join(' → '):Object.hasOwn(dict,t)?dict[t]:t.replace(/^(.+?)(进口|出口)总量：/,(_,c,k)=>(dict[c]||c)+(k==='进口'?' total imports: ':' total exports: ')).replace(/^项目检索 · (\d+) 条/,'Projects · $1').replace(/数据核查|区域核查/g,'Reviewed').replace(/(\d+) 个已定位 \/ (\d+) 个样本/,'$1 mapped / $2 assets').replace(/共 (\d+) 个国家或地区 · 非产量排名/,'$1 markets · not output').replace(/(\d+) 个定位资产/,'$1 mapped assets').replace(/(\d+) 条路线/,'$1 routes').replace(/双边记录|资产清单|资产明细|股权与合作|近期里程碑/g,x=>({'双边记录':'Trade records','资产清单':'Asset list','资产明细':'Asset details','股权与合作':'Partnerships','近期里程碑':'Milestones'})[x]).replace(/^● (.+)$/,(_,x)=>'● '+(dict[x]||x)).replace(/^来源：/,'Source: ').replace(/核查 2026/g,'Checked 2026')
function english(root){
 if(!en||!root)return
 if(root.nodeType===3){const t=root.data.trim();if(!t||!/[\u4e00-\u9fff]/.test(t))return
 let p=root.parentElement;if(!p||p.closest('script,style,svg,textarea,#tools54'))return
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.textContent
 let s=p.closest('#nav button')?names[p.closest('button').dataset.page]:p.id==='crumb'?names[page]:translate(t)
 if(s&&s!==t)root.data=root.data.replace(t,()=>s);return}
 if(root.nodeType===1){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode())english(w.currentNode)}
}
const states={explore:e52,profiles:e52,trade:F3,assets:F4,companies:c45state}
function snapshot(){
 if(page==='ask')return {question:window.atlasQuestion||''}
 const obj=states[page]||dbState[page]||{}
 const out=page==='profiles'?{firm:e52.firm,ids:e52.ids}:page==='analysis'?Object.fromEntries([...document.querySelectorAll('#shock53 input,#cost53 input,#pick53')].map(el=>[el.id,el.value])):{...obj}
 if(page==='assets')out.relations=[...F4.relations]
 if(page==='overview')out.mode=mode5;if(page==='explore'){delete out.ids;delete out.firm}
 return out
}
function link(lang=en){
 const u=new URL(location.origin+(lang?'/en.html':'/'));u.searchParams.set('lang',lang?'en':'zh');u.searchParams.set('view',JSON.stringify(snapshot()));u.hash=page;return u.href
}
const okstr=v=>typeof v==='string'&&v.length<180&&!/[<>"'\\`&]/.test(v)
const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
function restore(){
 let x;try{x=JSON.parse(params.get('view'))}catch{return}
 if(!x||typeof x!=='object'||Array.isArray(x))return
 if(page==='overview'&&valid(x.mode,5))mode5=x.mode
 if(page==='profiles'&&Array.isArray(x.ids)&&x.ids.length&&x.ids.length<=5&&x.ids.every(i=>valid(i,x.firm?firms5.length:countries5.length))){e52.firm=!!x.firm;e52.ids=x.ids}
 if(page==='explore'&&Object.hasOwn(P3,x.product)&&okstr(x.product)&&okstr(x.period)&&okstr(x.country)&&['in','out'].includes(x.dir)&&valid(x.company+1,firms5.length+1)&&Number.isInteger(x.company)&&valid(x.layer,3)&&valid(x.month,13)&&valid(x.kind,5)&&Number.isInteger(x.route))for(const k of ['product','period','country','company','layer','month','kind','route','dir'])e52[k]=x[k]
 if(page==='trade'&&Object.hasOwn(P3,x.p)&&Object.hasOwn(mode3,x.mode)&&Object.hasOwn(unit3,x.unit)&&views3.some(v=>v[0]===x.view)&&[0,5,10].includes(x.top)&&[x.p,x.t,x.mode,x.country,x.unit].every(okstr))for(const k of ['p','t','mode','country','unit','top','view'])F3[k]=x[k]
 if(page==='assets'){
 for(const k of ['country','region','type','product','status','q','size'])if(okstr(x[k]))F4[k]=x[k]
 if(Array.isArray(x.relations))F4.relations=new Set(x.relations.filter(k=>Object.hasOwn(relcolors4,k)))
 if(assets4.some(a=>a.id===x.selected))F4.selected=x.selected
 fit4()
 }
 if(page==='companies')for(const k of Object.keys(c45state))if(typeof x[k]===typeof c45state[k]&&(okstr(x[k])||typeof x[k]==='boolean'))c45state[k]=x[k]
 if(['projects','refineries','mapping'].includes(page)){dbState[page]={};for(const k of ['country','status','type','q'])if(okstr(x[k]))dbState[page][k]=x[k]}
 if(page==='analysis'){for(const el of document.querySelectorAll('#shock53 input,#cost53 input,#pick53'))if(okstr(x[el.id])&&Number.isFinite(+x[el.id]))el.value=x[el.id];calc53();return}
 render()
}
const L=(zh,eng)=>en?eng:zh
document.documentElement.lang=en?'en':'zh-CN'
const bar=document.createElement('div');bar.id='tools54'
bar.innerHTML=`<button id="lang54">${en?'中文':'EN'}</button><button id="share54">${L('分享','Share')}</button><button id="export54">${L('导出','Export')}</button>`
document.querySelector('.top').append(bar)
const dialog=document.createElement('dialog');dialog.id='modal54';document.body.append(dialog)
function modal(title,body){dialog.innerHTML='<div class="line5"><h2>'+title+'</h2><button id="close54">'+L('关闭','Close')+'</button></div>'+body;$('close54').onclick=()=>dialog.close();dialog.showModal()}
$('lang54').onclick=()=>{localStorage.setItem('atlas-lang',en?'zh':'en');location.assign(link(!en))}
$('share54').onclick=()=>{
 modal(L('分享当前视图','Share this view'),`<p>${L('链接包含当前模块和支持的筛选项。分享前请检查搜索词。','Link includes this module and supported filters. Review search terms before sharing.')}</p><select id="dest54"><option value="zh">Chinese</option><option value="en">English</option></select><input id="url54" readonly aria-label="URL"><button id="copy54">${L('复制链接','Copy link')}</button>`)
 const dest=$('dest54'),box=$('url54');dest.value=en?'en':'zh';dest.onchange=()=>{box.value=link(dest.value==='en');$('copy54').textContent=L('复制链接','Copy link')};dest.onchange()
 $('copy54').onclick=async()=>{try{await navigator.clipboard.writeText(box.value);$('copy54').textContent=L('已复制','Copied')}catch{box.select();$('copy54').textContent=L('请按 Ctrl / ⌘ + C','Press Ctrl / ⌘ + C')}}
}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Lithium-Atlas-'+page+'-'+name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
const titleOf=(el,i)=>el.closest('section,article,.panel,.ocean52')?.querySelector('h2,h3')?.textContent||names[page]+' '+(i+1)
function csv(el,i){
 const quote=x=>'"'+(/^[=+@\-]/.test(x.trim())?"'":'')+x.replaceAll('"','""')+'"'
 const rows=[...el.rows].filter(r=>!r.hidden&&r.style.display!=='none').map(r=>[...r.cells].map(c=>c.innerText.trim()))
 rows.push([],['Global Lithium Atlas','2026-12-16',link()])
 save(new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'table-'+(i+1)+'.csv')
}
function bars(el,i){
 const rr=[...el.querySelectorAll(':scope > .co-bar,:scope > .barrow')],c=document.createElement('canvas');c.width=1600;c.height=225+rr.length*80
 const ctx=c.getContext('2d');ctx.fillStyle='#f6faf8';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#103b32';ctx.font='bold 34px sans-serif'
 ctx.fillText('Global Lithium Atlas   /   '+titleOf(el,i),48,60,1500)
 ctx.font='24px sans-serif';ctx.fillText(el.closest('section,.panel,.co-inlinechart')?.querySelector('h3')?.textContent||names[page],48,104,1500)
 rr.forEach((r,k)=>{const y=150+k*80;ctx.fillStyle='#123c33';ctx.fillText(r.firstElementChild.innerText,48,y+24,490);ctx.fillText(r.lastElementChild.innerText,1220,y+24,330);let w=parseFloat(r.querySelector('.co-track div,.barfill')?.style.width)||0;ctx.fillStyle='#e0eee8';ctx.fillRect(560,y,630,28);ctx.fillStyle='#237760';ctx.fillRect(560,y,6.3*w,28)})
 ctx.fillStyle='#42645a';ctx.fillText('Atlas  ·  2026-12-16  ·  '+location.origin+(en?'/en.html#':'/#')+page,48,c.height-36,1490);c.toBlob(b=>save(b,'bars-'+i+'.png'))
}
function png(el,i){
 if(!echarts.getInstanceByDom(el))return bars(el,i)

 const ch=echarts.getInstanceByDom(el),im=new Image(),dark=el.closest('.map5,.ocean52,.mini52')||el.id==='a4map'
 im.onload=()=>{const c=document.createElement('canvas');c.width=Math.max(1250,im.width);c.height=im.height+228;const ctx=c.getContext('2d');ctx.fillStyle=dark?'#10382f':'#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,(c.width-im.width)/2,100);ctx.fillStyle=dark?'#e7fff2':'#163c33';ctx.font='bold 32px sans-serif';ctx.fillText('Global Lithium Atlas    /    '+titleOf(el,i),34,62,c.width-68)
 const label=page==='explore'?[...content.querySelectorAll('.controls52 select')].map(x=>x.selectedOptions[0]?.textContent).join(' · '):page==='trade'?[P3[F3.p][en?1:0],F3.t,F3.country,F3.mode,F3.unit].join(' · '):page==='profiles'?list52()[e52.ids[i]]:page==='overview'?(en?translate(cats5[mode5]):cats5[mode5]):[F4.country,F4.product,F4.status].join(' · ')
 ctx.font='26px sans-serif';ctx.fillText(en?names[page]:label||names[page],34,c.height-77,c.width-68);ctx.font='22px sans-serif';ctx.fillText('Atlas   ·   2026-12-16   ·   '+location.origin+(en?'/en.html#':'/#')+page,34,c.height-28,c.width-68);c.toBlob(b=>save(b,'chart-'+(i+1)+'.png'))}
 im.src=ch.getDataURL({pixelRatio:3,excludeComponents:['toolbox','tooltip']})
}
$('export54').onclick=()=>{
 const charts=[...new Set([...content.querySelectorAll('[_echarts_instance_],.co-bar,.barrow')].filter(x=>x.offsetWidth).map(x=>echarts.getInstanceByDom(x)?x:x.parentElement))],tables=[...content.querySelectorAll('table')].filter(t=>t.offsetWidth)
 modal(L('导出研究资料','Export research'),'<p>'+L('仅列出已展开的图表和表格。其他内容可通过打印保存 PDF。','Only open charts and tables are listed. Print to save the page as PDF.')+'</p><button id="print54">'+L('打印 / 保存 PDF','Print / Save PDF')+'</button>'+[charts,tables].map((xs,n)=>xs.map((el,i)=>'<button data-file="'+n+':'+i+'">'+(n?'CSV':'PNG')+' · '+(i+1)+' · '+esc(titleOf(el,i))+'</button>').join('')).join(''))
 $('print54').onclick=()=>{dialog.close();window.print()}
 dialog.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{const [n,i]=b.dataset.file.split(':').map(Number);n?csv(tables[i],i):png(charts[i],i)})
}
const before=render
function refresh(){if(!en)return
 if(!by5('reader54'))content.insertAdjacentHTML('afterbegin','<div id="reader54"><strong>'+esc(names[page])+'</strong> · '+esc(notes[page])+'<small>English reading edition · Some records, annotations and source titles remain in their original language.</small></div>')
 english(content);for(const el of content.querySelectorAll('input[placeholder]'))el.placeholder='Search…';$('crumb').textContent=names[page]
}
render=function(){before();refresh()}
if(en){$('lang54').textContent="ZH";start55(names,dict,restore);return}
restore()
if(en){
 $('globalSearch').placeholder='Search companies or projects'
 document.querySelector('footer').textContent='Independent public-source research · Not an official SMM product. Verify original disclosures before citing.'
 english(document.body);refresh()
 new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData')english(m.target);else m.addedNodes.forEach(english)});if(!$('reader54')&&content.children.length)refresh()}).observe(content,{subtree:true,childList:true,characterData:true})
}
})()

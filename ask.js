(()=>{
const en=document.documentElement.lang==='en',L=(z,e)=>en?e:z
const $=id=>document.getElementById(id),norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9一-鿿]/g,'')
const t=s=>en?ENG.name(s):s,company=s=>en?ENG.co(s):s
const cite=(k,db)=>en?ENG.ref(k,db):db?c45src(k):source(k)
const button=(caption,action)=>btn52(caption,action),link=(p,label)=>button(label,"go('"+p+"')")
const examples=[
 ['力拓在阿根廷有哪些项目？','Which projects is Rio Tinto involved in in Argentina?'],
 ['中国碳酸锂进口来自哪里？','Where does China import lithium carbonate from?'],
 ['SQM 和力拓的产销量如何？','Compare SQM and Rio Tinto output and sales'],
 ['Greenbushes 与哪些企业合作？','Who are the partners at Greenbushes?'],
 ['新增10万吨年产能意味着什么？','How significant is 100,000 t/y of new capacity?'],
 ['什么是 SC6？','What does SC6 mean?']
].map(a=>L(...a))
examples[0]=L(examples[0],'Which Rio Tinto projects are in Argentina?')
const defs=[
 [/\bsc6\b|sc6锂|6%精矿/i,'SC6','按干基含 6% 氧化锂（Li₂O）标准化的锂辉石精矿。比较价格时还要确认水分、品位、交付地及计价期。','Spodumene concentrate normalised to 6% Li₂O on a dry basis. Compare moisture, grade adjustments, delivery terms and pricing windows before comparing quotes.','sc','pricing'],
 [/lce|碳酸锂当量/i,'LCE','碳酸锂当量是按锂含量折算的统一单位，不代表实际生产了碳酸锂。1 吨锂金属含量约等于 5.32 吨 LCE。','Lithium carbonate equivalent expresses lithium content on a common basis. One tonne of contained lithium is about 5.32 tonnes LCE, not necessarily physical carbonate output.','usgs','analysis'],
 [/offtake|包销|承购/i,L('包销协议','Offtake agreement'),'承购方约定购买一定数量或比例的产品。合同量不等于当期实际发运量，也不能据此推算持股比例。','A buyer commits to purchase a specified volume or share of production. Contracted volumes are not evidence of shipments or equity ownership.','offtake','mapping'],
 [/DLE|直接提锂/i,'DLE','直接提锂从卤水中选择性提取锂。试验结果、商业运行和项目达产是不同阶段。','Direct lithium extraction selectively recovers lithium from brine. Pilot results do not establish commercial production or nameplate performance.','lake','projects'],
 [/CIF|FOB|到岸价|离岸价/i,'FOB / CIF','FOB 与 CIF 通常都在装运港装船时转移货物风险。CIF 下卖方还负责安排至目的港的运费和保险。','Under both terms, risk normally transfers when goods are on board at the port of shipment. Under CIF the seller also arranges freight and insurance to the named destination port.','','models']]
const firms= firms5.map((f,i)=>[f,...(aliases5[i]||'').split('|'),...(['','','','赣锋锂业','天齐锂业','紫金矿业','Pilbara','浦项','埃赫曼','','','', '','','','Zangge'][i]||'').split('|')].filter(Boolean).map(norm))
const cn=Object.fromEntries(Object.entries(CN3).map(([e,z])=>[z,e]))
const countrySet=[...new Set([...countries5,...G3.map(g=>g.c)])]
const englishCountries={'芬兰':'Finland','塞尔维亚':'Serbia','加纳':'Ghana','乌克兰':'Ukraine','罗马尼亚':'Romania','韩国':'South Korea','美国':'United States'}
const countriesQ=countrySet.map(c=>[c,englishCountries[c]||cn[c],c==='澳大利亚'?'澳洲':'',c==='美国'?'USA':''].filter(Boolean).map(norm))
const qprod=[['lc',/碳酸锂|lithium carbonate|li2co3/i],['lh',/氢氧化锂|hydroxide|lioh/i],['sulfate',/硫酸锂|sulfate|sulphate/i],['chloride',/氯化锂|chloride|licl/i],['conc',/精矿|concentrate/i],['oreall',/锂辉石|spodumene/i]]
const note=s=>'<p class="anote">'+s+'</p>',head=s=>'<h2>'+esc(s)+'</h2>',num=n=>n==null?'—':n.toLocaleString('en-US',{maximumFractionDigits:3}),pct=(n,d)=>d>0&&n!=null?(100*n/d).toFixed(2)+'%':'—'
const empty=()=>head(L('没有找到可核实的答案','No verified match'))+note(L('试试企业名、项目名、国家，或指定产品与进出口方向。没有记录不代表数值为零。','Try a company, project, country or product and trade direction. Missing records do not imply zero.'))+link('sources',L('查阅资料','Browse sources'))
function answer(input){
 const q=norm(input),has=a=>a.some(x=>x.length>=2&&q.includes(x)),fi=firms.map((a,i)=>has(a)?i:-1).filter(i=>i>=0),cs=countrySet.filter((c,i)=>has(countriesQ[i]))
 const prod=qprod.find(x=>x[1].test(input))?.[0],trade=/进口|出口|import|export/i.test(input)
 const knownYear=input.match(/\b(20\d{2})\b|20\d{2}年/)?.[0].slice(0,4)
 const exact=assets4.filter(a=>[a.name,...a.records.map(x=>x.row[0])].some(x=>[x,x.split(/[（(]/)[0],x.match(/[一-鿿]{2,}/)?.[0],x.match(/[A-Za-zÀ-ž][A-Za-zÀ-ž -]{3,}/)?.[0]].some(v=>v&&norm(v).length>=3&&q.includes(norm(v)))))
 const def=defs.find(d=>d[0].test(input))
 if(def&&!trade&&(!fi.length&&!exact.length&&!cs.length||/什么是|what (is|does)/i.test(input)))return head(def[1])+note(L(def[2],def[3]))+cite(def[4])+link(def[5],L('深入阅读','Read more'))
 if(trade){
 const exp=/出口|export/i.test(input)&&!/进口|import/i.test(input),d=exp?'out':'in',p=prod||'lc'
 const uns=fi.length||/企业|供应商|哪家|supplier|compan|producer|importer/i.test(input)
 let out=uns?head(L('无法核实企业级贸易份额','Company-level trade shares are not verified'))+note(L('公开汇总数据只能核算国家间份额。下表不是企业出货量。','Customs aggregates support country-level shares, not shipments attributable to individual companies.'))+link('companies',L('企业披露','Company disclosures')):''
 const month=input.match(/(1[012]|[1-9])月/),monthly=month&&!/[–—\-至]/.test(input)?2026+'年'+month[1]+'月':/october/i.test(input)?oct:/september/i.test(input)?sep:null
 let groups=G3.filter(g=>g.p===p&&g.d===d&&(!cs.length?g.c==='中国':cs.includes(g.c)||g.rows.some(r=>cs.includes(r.partner)))&&(!knownYear||g.t.includes(knownYear))&&(!monthly||g.t===monthly))
 if(cs.some(c=>groups.some(g=>g.c===c)))groups=groups.filter(g=>cs.includes(g.c))
 const g=groups.find(x=>x.t===ytd)||groups[0]
 if(!g)return out+empty()
 let rows=g.rows.filter(r=>cs.length<2||cs.includes(r.partner))
 return out+head(t(g.c)+' · '+P3[p][en?1:0]+' · '+(exp?L('出口','exports'):L('进口','imports')))+note((en?ENG.period(g.t):g.t)+' · '+L('申报总量','Reported total')+' '+num(g.total.t)+' t')+tbl([L('贸易伙伴','Partner'),L('实物吨','Tonnes'),L('占申报总量','Share of total')],rows.map(r=>[t(r.partner),num(r.t),pct(r.t,g.total.t)]))+cite(g.s)+button(L('查看流向图','View trade map'),'AskAtlas.flow('+G3.indexOf(g)+')')
 }
 const cap=input.match(/([\d,.]+)\s*(万|k)?\s*(?:吨|t\b|tonnes)/i)
 if(cap&&/新增|产能|capacity|new supply/i.test(input)){
 const n=Number(cap[1].replaceAll(',',''))*(cap[2]==='万'?10000:cap[2]?1000:1)
 if(n>0&&n<=1e8)return head(num(n)+' t LCE/y · '+pct(n,1716000))+note(L('假设输入为 LCE 年产能，满产规模相当于 2026 年全球矿端预测量 171.6 万吨 LCE 的上述比例。仅作规模比较，不是实际新增供应或市场份额。','Assuming annual capacity in LCE, this compares nameplate capacity with projected 2026 global mine output of 1.716 Mt LCE. It is not incremental production or market share.'))+cite('au26')+button(L('代入供应模拟器','Model this capacity'),'AskAtlas.model('+n+')')
 }
 const obs=C45.filter(r=>fi.some(i=>test52(i,r[0]))&&(!prod||qprod.find(x=>x[0]===prod)[1].test(r[2]))&&(!cs.length||cs.some(c=>r[1].includes(c))))
 const rows=assets4.filter(a=>(!cs.length||cs.includes(a.country))&&(!fi.length||fi.some(i=>test52(i,a.company)))&&(!exact.length||exact.includes(a))&&(!prod||qprod.find(x=>x[0]===prod)[1].test(a.feed+a.products))&&(/冶炼厂|炼厂|refiner/i.test(input)?a.records.some(x=>x.kind==='冶炼端'):true))
 if(!cs.length&&!fi.length&&!exact.length&&!prod){
 if(/全球|global|world/i.test(input)&&/供应|产量|production|supply/i.test(input))return head(L('全球矿端产量 · 2026 年预测','Global mine production · 2026 forecast'))+note('1,716,000 t LCE')+cite('au26')+link('supply',L('供应数据','Supply data'))
 return empty()}
 let out=''
 if(obs.length&&(!exact.length||/产量|销量|output|sales|production/i.test(input)))out=head(L('企业披露 · 千吨','Company disclosures · kt'))+note(L('权益、集团和项目全量可能重叠，不可相加。','Attributable, group and 100% project figures may overlap. Do not add them.'))+tbl([L('主体','Entity'),L('产品','Product'),L('指标','Metric'),L('口径','Basis'),'2025 FY','2026 H1','2026 9M',L('2026 指引','2026 guidance'),L('来源','Source')],obs.map(r=>[company(r[0]),t(r[2]),t(r[3]),t(r[4]),num(r[8]),num(r[7]),num(r[6]),c45f(r),cite(r[10],S45)]),true)
 if(rows.length){
 out+=head(L('相关资产','Matching assets')+' · '+rows.length)+note(L('按名称或合作主体匹配，不代表控股。点击项目查看原始依据。','Matches include partners, not just owners. Select an asset to review the evidence.'))+tbl([L('资产','Asset'),L('所在国','Country'),L('关联主体','Related companies'),L('阶段','Stage'),L('产能或目标','Capacity or target')],rows.map(a=>[button(t(a.name),'AskAtlas.asset('+assets4.indexOf(a)+')'),t(a.country),company(a.company),t(a.status),en?capacity55[a.capacity]||'—':esc(a.capacity)]),true)
 const rel=rel52(rows);if(rel.length&&(exact.length||/合作|关系|股权|包销|partner|ownership|offtake/i.test(input)))out+=head(L('关联关系','Relationships'))+tbl([L('资产','Asset'),L('对方','Counterparty'),L('关系','Type'),L('依据','Source')],rel.map(r=>[t(r[0]),company(r[1]),t(r[2]),cite(r[4])]),true)
 }
 if(fi.length)out+=button(L('查看企业档案','Company profiles'),'profile52(1,'+fi[0]+','+(fi[1]??-1)+')')
 if(cs.length&&countries5.includes(cs[0]))out+=button(L('国家档案','Country profile'),'profile52(0,'+countries5.indexOf(cs[0])+')')
 return out||empty()
}
modules.push(['ask','Ask Atlas','Ask Atlas'])
nav.querySelector('[data-page="overview"]').insertAdjacentHTML('afterend',`<button data-page="ask" onclick="go('ask')"><svg viewBox="0 0 24 24"><path d="M3 4H21V17H10L4 21V17H3Z M8 9H16 M8 12H13"/></svg>Ask Atlas</button>`)
window.AskAtlas={run(q){window.atlasQuestion=String(q).trim().slice(0,200);go('ask')},example(i){this.run(examples[i])},asset:i=>en?ENG.detail(i):asset5(assets4[i].id),flow:k=>{let g=G3[k];Object.assign(F3,{p:g.p,t:g.t,country:g.c,mode:g.d,unit:'t',view:'map',selected:null});go('trade')},model:n=>{go('analysis');$('l53cap').value=n;calc53()}}
const prev=render
function panel(home){
const h=L('查询企业、项目或贸易流向','Search companies, projects or trade flows')
return `<section class="askpanel"><form onsubmit="AskAtlas.run(this.elements.q.value);return false"><strong>Ask Atlas</strong><input type="search" name="q" maxlength="200" aria-label="${h}" placeholder="${h}"><button>${L('检索','Search')} →</button></form><div>${examples.slice(0,home?3:6).map((s,i)=>'<button onclick="AskAtlas.example('+i+')">'+s+'</button>').join('')}</div></section>`
}
render=function(){
if(page!=='ask'){prev();if(page==='overview')(content.querySelector('.hd5')||content).insertAdjacentHTML(content.querySelector('.hd5')?'afterend':'afterbegin',panel(true));return}
document.body.dataset.page=page;$('crumb').textContent='Ask Atlas'
nav.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page))
let q=window.atlasQuestion||''
content.innerHTML=panel(false)+'<p class="anote">'+L('仅检索站内已收录资料，不联网生成答案。请以各记录的统计期为准。','Searches published Atlas records only. No live web search or generative AI. Check each reporting period.')+'</p><section class="askout"></section>'
content.querySelector('.askpanel input').value=q
if(q)content.querySelector('.askout').innerHTML=answer(q)
}
if(location.hash==='#ask'){page='ask';try{let obj=JSON.parse(new URLSearchParams(location.search).get('view'));if(typeof obj?.question==='string')window.atlasQuestion=obj.question.slice(0,200)}catch{}}
if(page==='overview'||page==='ask')render()
})()

/* V4.4 public learning edition — presentation only, underlying research retained. */
const P44=[
 ['supply','产能与供应','Supply & capacity','了解全球产量、中国占比与新增产能的影响。'],
 ['trade','全球贸易流向','Trade flows','按产品、国家及年份追踪贸易量和真实份额。'],
 ['assets','全球资产地图','Asset map','查看矿山、盐湖、锂盐厂与合作网络。'],
 ['projects','矿山与盐湖','Mines & brines','检索全球项目、资源类型、阶段和产能。'],
 ['refineries','锂盐冶炼厂','Refineries','了解原料、产品、产能与运行状态。'],
 ['mapping','股权与包销','Ownership & offtake','区分股权、供应关系、包销和实际贸易。'],
 ['models','贸易商业模式','Trading models','理解现货、长协、代加工与风险管理。'],
 ['pricing','价格方法论','Price methodology','理解 SMM 公开价格评估的指标与口径。'],
 ['analysis','市场分析与计算器','Market tools','模拟产能冲击和矿石转化成本。']
];
const path44=Object.fromEntries([...nav.querySelectorAll('button[data-page]')].map(b=>[b.dataset.page,b.querySelector('svg')?.outerHTML||'']));
const navGroups44=[['概览 / Overview',[['overview','首页','Home']]],['市场 / Market',P44.slice(0,2)],['资产 / Assets',P44.slice(2,6)],['学习工具 / Learning',P44.slice(6)]];
nav.innerHTML=navGroups44.map(([name,items])=>'<div class="navgroup"><div class="navheading">'+esc(name)+'</div>'+items.map(([k,t,en])=>'<button data-page="'+k+'" onclick="go(\''+k+'\')">'+(path44[k]||'')+'<span>'+esc(t)+'<small>'+esc(en)+'</small></span></button>').join('')+'</div>').join('');
function nodes44(html){const t=document.createElement('template');t.innerHTML=html;return [...t.content.children]}
function title44(el){return el.querySelector(':scope > h2, :scope > h1, :scope > summary')?.textContent||''}
function fold44(title,html,desc=''){return '<details class="public-disclosure"><summary><span><b>'+esc(title)+'</b>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</span><span class="fold-icon" aria-hidden="true"></span></summary><div class="disclosure-body">'+html+'</div></details>'}
function btn44(k,label,cls='secondary'){return '<button class="'+cls+'" onclick="go(\''+k+'\')">'+label+'</button>'}
const overviewLegacy44=overview;
overview=function(){
 const old=nodes44(overviewLegacy44());
 const find=(pattern)=>old.find(el=>pattern.test(title44(el)));
 const metrics=old.find(el=>el.classList.contains('metrics'))?.outerHTML||'';
 const plots=old.find(el=>el.classList.contains('panels'))?.outerHTML||'';
 const latest=find(/^2026 近期项目状态变化/);
 const data=find(/^最新数据索引/);
 const eu=find(/^欧洲国家项目索引/), audit=find(/^非洲与南美/), regional=find(/^北美与欧洲供给/);
 const regionalIntro=old.find(el=>el.classList.contains('a4entry')&&el.textContent.includes('北美与欧洲区域扩展'));
 const update='<div class="news-grid">'+[
   ['南美','POSCO · Sal de Oro 二期','2026-10，规划年产2.3万吨碳酸锂，上游工序完工；完整产能仍需后续转化环节。','posco43','Sal de Oro'],
   ['阿根廷','Mariana · 氯化锂','2026上半年实际产量1,920.59吨；许可年产20,000吨。','mariana43','Mariana'],
   ['非洲','南非、尼日利亚贸易复核','进口申报来源与本土矿山产量不可混用。','mOre43','']
 ].map(([region,title,detail,sk,query])=>'<article class="news-card"><span class="news-region">'+region+'</span><h3>'+title+'</h3><p>'+detail+'</p><div class="news-bottom">'+(query?'<button class="text-button" onclick="jumpSearch(\''+query+'\')">查看档案</button>':btn44('trade','查看贸易'))+'<span>'+src(sk)+'</span></div></article>').join('')+'</div>';
 const learnCards=P44.map(([k,t,en,desc])=>'<button class="learn-card" onclick="go(\''+k+'\')"><div class="learn-icon">'+(path44[k]||'')+'</div><div><h3>'+t+'</h3><span class="learn-en">'+en+'</span><p>'+desc+'</p></div></button>').join('');
 const hero='<section class="public-hero"><div class="hero-content"><p class="hero-kicker">GLOBAL LITHIUM ATLAS</p><h1>从资源到锂盐<br>读懂全球锂产业。</h1><p class="hero-en">Explore the global lithium supply chain.</p><p class="hero-desc">一个独立的公开资料学习与研究工具，连接矿山、盐湖、贸易流向和锂盐工厂。用数据认识市场，用地图理解产业格局。</p><div class="hero-actions">'+btn44('assets','探索全球资产地图','public-primary')+btn44('supply','查看市场基本盘','public-outline')+'</div><div class="hero-meta">中文为主 · English terminology · 内容核查至 2026.12.16</div></div><div class="hero-map"><div class="hero-map-top"><div><b>全球资产分布</b><small> 已核实位置的项目样本</small></div><span>'+count4()+' 个点位</span></div><div id="publicMiniMap" aria-label="全球锂资源与加工项目已核查位置地图"></div><div class="hero-map-footer"><span><i></i> 矿端 / 冶炼资产代表点</span><button class="text-button" onclick="goAsset4(\'全部类型\')">查看完整地图</button></div></div></section>';
 return '<div class="public-home">'+hero+
 '<section class="home-section"><div class="section-heading"><div><h2>市场基本盘</h2><p>2026 Market snapshot</p></div>'+btn44('supply','全部供需数据')+'</div>'+metrics+'<div class="quality-strip"><span><b>A</b> 实际</span><span><b>E</b> 估算 / 调查</span><span><b>F</b> 预测 / 目标</span><small>年度预测并非实际产量；统计口径不同不可直接合并。'+btn44('sources','资料与口径')+'</small></div></section>'+
 '<section class="home-section"><div class="section-heading"><div><h2>探索知识库</h2><p>Market, assets & learning tools</p></div><span class="sample-count">'+projects.length+' 矿端 · '+refineries.length+' 冶炼记录</span></div><div class="learn-grid">'+learnCards+'</div></section>'+
 '<section class="home-section"><div class="section-heading"><div><h2>区域研究精选</h2><p>Regional highlights · 2026.12.16</p></div></div>'+update+
 fold44('区域研究详情', [audit,eu,regionalIntro,regional].filter(Boolean).map(x=>x.outerHTML).join(''),'非洲 / 南美 / 北美 / 欧洲')+(latest?fold44('2026 项目状态变化',latest.outerHTML,'企业公告与里程碑'):'')+'</section>'+
 '<section class="home-section"><div class="section-heading"><div><h2>全球供需与项目状态</h2><p>Supply outlook & project status</p></div></div>'+plots+(data?fold44('最新数据索引',data.outerHTML,'完整统计期、来源和属性'):'')+'</section>'+
 '<section class="public-method"><div><h2>关于本知识库</h2><p>基于可公开查阅的政府、企业公告、海关及行业研究资料独立整理。收录样本不代表全球全集，未披露的数据不估造。不提供实时价格、投资建议或 SMM 官方产品；引用时请回溯原始资料。</p></div>'+btn44('sources','查看资料来源')+'</section></div>';
};
// Keep all original panels, expose charts and database first; contextual panels collapse.
function move44(html,kind){
 const nodes=nodes44(html);const head=nodes.find(e=>e.classList.contains('pagehead'));
 let before=[],after=[],defer=[];
 for(const n of nodes){if(n===head)continue;const title=title44(n),s=n.outerHTML;
  if(kind==='trade'&&(/粗制碳酸锂 \/ 氯化锂|北美与欧洲 · 海关|非洲与南美|口径与数据覆盖/.test(title)))defer.push(fold44(title,s,'展开专题数据及证据'));
  else if(kind==='assets'&&(/非洲与南美|欧洲国家项目索引|数据口径/.test(title)||n.querySelector('#euList42')))defer.push(fold44(title||'欧洲资产速查',s,'区域细节 / 资料来源'));
  else if(kind==='assets'&&n.classList.contains('r41regional'))before.push(s);
  else if(kind==='db'&&n.classList.contains('a4entry'))before.push(s);
  else if(kind==='db'&&(/企业数据观察|数据状态说明/.test(title)))defer.push(fold44(title,s,'查看完整证据'));
  else if(kind==='mapping'&&(/北美与欧洲企业档案|三条典型跨国链|粗制碳酸锂 \/ 氯化锂/.test(title)))defer.push(fold44(title,s,'展开企业及链路'));
  else after.push(s);
 }
 return (head?.outerHTML||'')+before.join('')+after.join('')+defer.join('');
}
const tradeLegacy44=tradePage;tradePage=()=>move44(tradeLegacy44(),'trade');
const assetLegacy44=assetPage4;assetPage4=()=>move44(assetLegacy44(),'assets');
const dbLegacy44=db;db=(k)=>move44(dbLegacy44(k),'db');
const mappingLegacy44=mapping;mapping=()=>move44(mappingLegacy44(),'mapping');
const sourceLegacy44=sourcePage;sourcePage=()=>sourceLegacy44().replace('<div class="tablewrap','<div class="toolbar"><input id="publicSourceQ" placeholder="检索来源 / 机构 / 日期" aria-label="检索资料来源" oninput="filterSources44(this.value)"><span id="publicSourceCount" class="count"></span></div><div class="tablewrap');
function filterSources44(q){let rows=document.querySelectorAll('#content table tbody tr'),shown=0;rows.forEach(r=>{r.hidden=!r.textContent.toLowerCase().includes(q.trim().toLowerCase());if(!r.hidden)shown++});document.getElementById('publicSourceCount').textContent=shown+' / '+rows.length+' 项';}
let mini44=null;
function miniMap44(){let el=document.getElementById('publicMiniMap');if(!el)return;echarts.registerMap('public44world',worldGeo3);mini44=echarts.init(el,null,{renderer:'canvas'});
 const points=assets4.filter(a=>a.geo).map(a=>({name:a.name,value:[a.geo.lon,a.geo.lat],itemStyle:{color:a.kind==='冶炼厂'?'#acdcba':'#e7c27d'}}));
 mini44.setOption({animation:false,tooltip:{show:false},geo:{map:'public44world',roam:false,center:[10,15],zoom:1.55,layoutCenter:['50%','50%'],layoutSize:'100%',silent:true,itemStyle:{areaColor:'#2e544d',borderColor:'#476b60',borderWidth:.6},emphasis:{disabled:true},regions:[{name:'Antarctica',itemStyle:{areaColor:'transparent',borderColor:'transparent'}}]},series:[{type:'scatter',coordinateSystem:'geo',symbolSize:5,data:points,silent:true,itemStyle:{opacity:.85}}]});
}
const renderLegacy44=render;
render=function(){if(mini44){mini44.dispose();mini44=null}renderLegacy44();document.body.dataset.page=page;nav.querySelectorAll('button[data-page]').forEach(b=>{if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});if(page==='overview')miniMap44();if(page==='sources')filterSources44('')};
window.addEventListener('resize',()=>mini44?.resize());
render();

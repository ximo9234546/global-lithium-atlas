/* V4.5 Company intelligence: add-only module, original pages retained. */
modules.push(['companies','头部企业产量与份额','Company output & shares']);
P44.splice(2,0,['companies','头部企业产量与份额','Company output & shares','按产品查企业实际产量、全年指引、市场份额与进口商证据。']);
path44.companies='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V4M4 21h17M8 17v-5h3v5M13 17V8h3v9M18 17V4h3v13"/></svg>';
nav.querySelector('[data-page="trade"]').insertAdjacentHTML('afterend','<button data-page="companies" onclick="go(\'companies\')">'+path44.companies+'<span>头部企业产量与份额<small>Company output & shares</small></span></button>');
const c45state={product:'全部产品',metric:'全部指标',period:'全部期间',query:'',quarters:false,impProduct:'碳酸锂',impPeriod:'2026年1–10月',share:'2026F'};
const cn45den=[97100,84000,106000,109600,113300,113900,108100,113505,118692].reduce((a,b)=>a+b,0)/1000;
const c45color=['#267b59','#75a889','#c29b50','#5e87ad','#a782af','#b9c4bd'];
const c45src=keys=>keys.split(',').map(k=>{
 const s=S45[k]||sources[k];return s?'<a href="'+esc(s[2])+'" target="_blank" rel="noopener noreferrer">'+esc(s[0])+' · '+esc(s[1])+'</a>':'';
}).join('<span class="co-sep"> | </span>');
const c45val=(v,d=2)=>v==null?'—':fmt(v,d);
const c45ton=v=>v==null?'—':fmt(v,2)+' kt';
const c45f=r=>r[9]?(r[9][0]===r[9][1]?fmt(r[9][0],2):fmt(r[9][0],2)+'–'+fmt(r[9][1],2)):'—';
const c45pct=x=>fmt(x,2)+'%';
const c45code=(t,cls)=>'<span class="co-code '+(cls||'')+'">'+esc(t)+'</span>';
const c45opts=(vals,value)=>vals.map(v=>'<option '+(v===value?'selected':'')+' value="'+esc(v)+'">'+esc(v)+'</option>').join('');
const c45products=['全部产品','锂产品 LCE','锂精矿','锂精矿 (SC6)','碳酸锂','氢氧化锂','氯化锂','其他锂化学品 LCE'];
const c45sources=k=>'<div class="co-source">资料：'+c45src(k)+' · 核查 2026-12-16</div>';
function c45bar(label, val, max, str,color){
 return '<div class="co-bar"><span class="co-barname">'+esc(label)+'</span><div class="co-track" role="img" aria-label="'+esc(label+' '+str)+'"><div style="width:'+Math.max(0,Math.min(100,val/max*100))+'%;background:'+color+'"></div></div><b>'+esc(str)+'</b></div>';
}
function c45share(){
 let mode=c45state.share;
 let controls='<div class="co-tabs" role="group" aria-label="份额口径">'+[['2025','2025 全球锂化学品'],['2026F','2026F 全球供应规模'],['china','2026 中国碳酸锂']].map(([k,t])=>'<button class="'+(mode===k?'selected':'')+'" aria-pressed="'+(mode===k)+'" onclick="c45state.share=\''+k+'\';co45updateShare()">'+t+'</button>').join('')+'</div>';
 if(mode==='2025'){
 const rows=chemShare45;
 return controls+'<h3>2025 全球锂化学品销售份额 <span class="co-code est">E</span></h3><p class="co-muted">SQM 2025 Form 20-F 披露的市场估计。分母为全球锂化学品销量，不是矿端生产、碳酸锂单品或对华进口。</p><div class="co-sharegrid">'+c45donut(rows.map(([n,v])=>[n,v]),100,'2025E','全球销售份额',true)+'<div>'+rows.map(([n,v],i)=>c45bar(n,v,100,c45pct(v),c45color[i])).join('')+'</div></div>'+c45sources('sqm25');
 }
 if(mode==='china'){
  const rows=C45.filter(r=>r[12]==='china'&&r[6]!=null);
  return controls+'<h3>2026年1–9月中国碳酸锂产量占比（估算） '+c45code('E','est')+'</h3><p class="co-muted">分母：'+fmt(cn45den,3)+' kt 中国碳酸锂产量，海证期货11月供需表1–9月加总。分子为企业公布实际产量；麻米错为项目100%，与集团股权口径有重叠，独立对比、不加总。 </p>'+rows.map(r=>c45bar(r[0],r[6]/cn45den*100,100,c45pct(r[6]/cn45den*100)+' · '+fmt(r[6],2)+' kt','#267b59')).join('')+c45sources('cn,salt,zg');
 }
 const rows=C45.filter(r=>r[12]==='world'&&r[9]).sort((a,b)=>b[9][1]-a[9][1]);
 return controls+'<h3>2026F 全球供应规模占比（仅供量级比较） '+c45code('F','forecast')+'</h3><p class="co-muted">澳大利亚 DISR 2026年9月版 REQ 全球生产预测：1,716 kt LCE。分子均为同自然年企业产量指引；运营100%与权益口径并存，不是实际市占率，也不可加总。</p>'+rows.map(r=>{let lo=r[9][0]/1716*100,hi=r[9][1]/1716*100;return c45bar(r[0],hi,100,c45pct(lo)+(lo===hi?'':'–'+c45pct(hi))+' · '+c45f(r)+' kt','#b68c41')}).join('')+c45sources('world,sqmp,rio,zj1,lar,eraf')+'<div class="co-divider"></div><h3>Greenbushes 矿端专项份额预测 '+c45code('F','forecast')+'</h3><p class="co-muted">天齐半年报援引 Project Blue 2026 Q2：同一矿山的全球硬岩锂矿与全部锂资源两个独立分母；不是集团锂盐市场份额。</p>'+c45bar('全球硬岩锂矿',18,100,'18.0%','#b68c41')+c45bar('全球全部锂资源',12.2,100,'12.2%','#b68c41')+c45sources('tqshare');
}
function c45donut(rows,total,headline,sub,colors=false){
 let sofar=0;let segments=rows.map((r,i)=>{let from=sofar/total*100;sofar+=r[1];let to=sofar/total*100;return c45color[i%c45color.length]+' '+from+'% '+to+'%'}).join(',');
 return '<div class="co-donut-wrap"><div class="co-donut" style="background:conic-gradient('+segments+')" role="img" aria-label="'+esc(rows.map(([n,v])=>n+' '+c45pct(v/total*100)).join('，'))+'"><div><strong>'+esc(headline)+'</strong><small>'+esc(sub)+'</small></div></div></div>';
}
function co45updateShare(){let el=document.querySelector('#co45share');if(el)el.innerHTML=c45share()}
function c45table(){
 let q=c45state.query.toLowerCase().trim(),p=c45state.product,m=c45state.metric,period=c45state.period,show=c45state.quarters||period==='2026 Q3实际';
 let rs=C45.filter(r=>(!q||r.slice(0,5).join(' ').toLowerCase().includes(q))&&(p==='全部产品'||r[2]===p)&&(m==='全部指标'||m===r[3])&&(period==='全部期间'||(period==='2026年1–9月实际'&&r[6]!=null)||(period==='2026上半年实际'&&r[7]!=null)||(period==='2026全年指引'&&r[9])||(period==='2025全年实际'&&r[8]!=null)||(period==='2026 Q3实际'&&r[5][2]!=null)));
 if(p!=='全部产品')rs.sort((a,b)=>a[3].localeCompare(b[3])||((b[6]??-1)-(a[6]??-1)));
 let h=['企业 / 资产','产品 · 指标 · 口径','2025全年 A','2026年1–9月 A','2026 H1 A',...(show?['Q1 A','Q2 A','Q3 A']:[]),'2026全年 F','份额 / 口径','资料与说明'];
 let rows=rs.map(r=>[
 '<b>'+esc(r[0])+'</b><small class="co-sub">'+esc(r[1])+'</small>',esc(r[2])+'<small class="co-sub">'+(r[3]==='产量'?c45code('产量'):c45code('销量','sale'))+' '+esc(r[4])+'</small>',
 c45val(r[8],3),'<b class="co-number">'+c45val(r[6],3)+'</b>'+((r[6]!=null&&r[13]!=null)?'<small class="co-sub">2025同期 '+c45val(r[13],3)+'</small>':''),
 c45val(r[7],3),...(show?r[5].map(x=>c45val(x,3)):[]),c45f(r),
 r[12]==='world'&&r[9]?'<b>'+c45pct(r[9][0]/1716*100)+(r[9][1]!==r[9][0]?'–'+c45pct(r[9][1]/1716*100):'')+'</b><small class="co-sub">全球供应规模 F</small>':r[12]==='china'&&r[6]!=null?'<b>'+c45pct(r[6]/cn45den*100)+'</b><small class="co-sub">中国LC产量 E</small>':'<span class="co-muted">未有可比份额</span>',
 '<details class="co-detail"><summary>来源 / 备注</summary><p>'+esc(r[11])+'</p>'+c45sources(r[10])+'</details>'
 ]);
 let chart='';
 if(p!=='全部产品'&&m!=='全部指标'){
 let valid=rs.filter(r=>r[6]!=null);
 if(valid.length){let max=Math.max(...valid.map(r=>r[6]));chart='<div class="co-inlinechart"><h3>'+esc(p)+' · 2026年1–9月'+esc(m)+'（样本对比）</h3><p class="co-muted">仅显示有累计实际数据的记录；不同权益和品级仅作规模对比，不加总、不构造份额。</p>'+valid.slice().sort((a,b)=>b[6]-a[6]).map(r=>c45bar(r[0],r[6],max,c45ton(r[6])+' · '+r[4],m==='产量'?'#267b59':'#688bae')).join('')+'</div>'}
 }
 document.getElementById('co45count').textContent=rs.length+' / '+C45.length+' 条披露记录';
 document.getElementById('co45rows').innerHTML=chart+(rows.length?tbl(h,rows,true):'<div class="co-empty">没有符合条件的已核实记录。请调整筛选。</div>');
}
function c45imports(){
 let p=c45state.impProduct, periods=import45.filter(x=>x.p===p).map(x=>x.per);
 if(!periods.includes(c45state.impPeriod))c45state.impPeriod=periods[0];
 let d=import45.find(x=>x.p===p&&x.per===c45state.impPeriod);
 let vv=d.vals;
 // Source rounding may leave a few kg difference; derive displayed "other" from total.
 let known=vv.filter(v=>v[0]!=='其他来源'),remain=d.total-known.reduce((a,x)=>a+x[1],0);
 let vals=remain>0.01?[...known,['其他来源',remain]]:known;
 let firms=tradeFirms45.filter(r=>r[2].includes(p));
 return '<div class="co-filter co-imp-filter"><label>进口产品<select aria-label="进口产品" onchange="c45state.impProduct=this.value;co45updateImports()">'+c45opts(['碳酸锂','氢氧化锂','硫酸锂'],p)+'</select></label><label>统计期间<select aria-label="进口统计期间" onchange="c45state.impPeriod=this.value;co45updateImports()">'+c45opts(periods,c45state.impPeriod)+'</select></label></div><div class="co-sharegrid">'+c45donut(vals,d.total,fmt(d.total/10000,2)+'万t','中国进口 · '+d.per)+'<div><h3>中国进口来源国占比 '+c45code('A')+'</h3>'+vals.map(([n,v],i)=>c45bar(n,v,d.total,fmt(v,2)+' t · '+c45pct(v/d.total*100),c45color[i%c45color.length])).join('')+'</div></div><p class="co-muted">'+esc(d.note)+' 占比＝来源国数量 / 中国进口总量；“其他”按差额计算。</p>'+c45sources(d.src)+'<div class="co-divider"></div><h3>'+esc(p)+' · 企业供应证据（非进口份额）</h3><div class="co-notice"><b>企业进口份额：暂无同期间完整公开报关明细。</b> 海关公开汇总按来源国和HS编码统计，不能将国家来源份额直接归给某家企业（例如智利份额不能全归SQM，阿根廷份额不能全归力拓或赣锋）。下表仅列可追溯生产商和销售线索，未确认数量不画饼图。</div>'+(firms.length?tbl(['产地','企业 / 项目','主要产品','披露证据（非对华进口量）','对华进口量 / 份额'],firms.map(r=>[esc(r[0]),'<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3])+'<div class="co-source">'+c45src(r[4])+'</div>','<span class="co-muted">'+esc(r[5])+'</span>']),true):'<p class="co-muted">该产品暂无可核实的企业级对华数量披露。请查看贸易流向模块的国家级数据。</p>');
}
function co45updateImports(){document.querySelector('#co45import').innerHTML=c45imports()}
const co45entry='<section class="co-entry"><div><b>头部企业产量与市场份额</b><p>企业级累计实际、全年指引、历史全球锂化学品份额及中国进口来源。</p></div><button class="secondary" onclick="go(\'companies\')">查看企业看板</button></section>';
const supply45prev=supply;supply=()=>{let a=nodes44(supply45prev());return a[0].outerHTML+co45entry+a.slice(1).map(n=>n.outerHTML).join('')};
const trade45prev=tradePage;tradePage=()=>{let a=nodes44(trade45prev());return a[0].outerHTML+co45entry+a.slice(1).map(n=>n.outerHTML).join('')};
function company45Page(){
 let globals=[['中国',2332.297,242969],['韩国',337.733,null],['美国',162.898,15853.3],['日本',156.757,14622.5],['欧盟',107.181,8142.03]];
 return '<div class="co-page">'+pagehead('头部企业产量与市场份额','Company output & market shares · 自然年为主；实际产量与销量分开，份额注明分母。')+
 '<div class="co-hero"><div><div class="co-kicker">2026 最新披露</div><h2>谁在供应全球的锂？</h2><p>覆盖主要锂企、关键矿山与锂盐工厂；从生产规模到销售结构，再到中国进口来源。核查至 2026.12.16。</p></div><div class="co-hero-stats"><div><small>记录数</small><b>'+C45.length+'</b><span>企业 / 项目观察</span></div><div><small>2026全球生产预测</small><b>171.6<span>万t LCE</span></b><span>DISR · F</span></div><div><small>中国碳酸锂进口</small><b>29.65<span>万t</span></b><span>2026 1–10月 · A</span></div></div></div>'+
 '<div class="co-jumps"><button class="secondary" onclick="document.getElementById(\'co45share\').scrollIntoView({block:\'start\'})">市场份额</button><button class="secondary" onclick="document.getElementById(\'co45database\').scrollIntoView({block:\'start\'})">企业产量数据库</button><button class="secondary" onclick="document.getElementById(\'co45import\').scrollIntoView({block:\'start\'})">进口来源与供应商</button></div>'+'<div class="co-key"><span>'+c45code('A')+' 已披露实际</span><span>'+c45code('E','est')+' 调查 / 估算</span><span>'+c45code('F','forecast')+' 企业指引 / 预测</span><span>kt = 千吨；LCE = 碳酸锂当量</span></div>'+
 '<div class="co-section-title"><h2>市场集中度</h2><p>Market share & supply scale</p></div><section class="panel co-panel" id="co45share">'+c45share()+'</section>'+
 '<div class="co-section-title" id="co45database"><h2>企业年度与季度数据库</h2><p>Production & sales database</p></div><section class="panel co-panel"><div class="co-filter"><label>企业 / 项目搜索<input type="search" id="co45q" placeholder="SQM、力拓、赣锋…" value="'+esc(c45state.query)+'" oninput="c45state.query=this.value;c45table()"></label><label>产品<select aria-label="企业产品" onchange="c45state.product=this.value;c45table()">'+c45opts(c45products,c45state.product)+'</select></label><label>指标<select aria-label="指标" onchange="c45state.metric=this.value;c45table()">'+c45opts(['全部指标','产量','销量'],c45state.metric)+'</select></label><label>统计期间<select aria-label="企业统计期间" onchange="c45state.period=this.value;c45table()">'+c45opts(['全部期间','2026年1–9月实际','2026 Q3实际','2026上半年实际','2026全年指引','2025全年实际'],c45state.period)+'</select></label></div><div class="co-tablehead"><span id="co45count"></span><label><input type="checkbox" '+(c45state.quarters?'checked':'')+' onchange="c45state.quarters=this.checked;c45table()"> 显示季度明细</label><button class="secondary" onclick="Object.assign(c45state,{query:\'\',product:\'全部产品\',metric:\'全部指标\',period:\'全部期间\',quarters:false});render()">重置筛选</button></div><p class="co-muted">表格数字单位 kt（千吨，按原报告品类）；— 表示未核实。全年实际待年报；各资产与集团有交叉，不能相加。可按单一产品和指标筛选，显示9M规模柱图。</p><div id="co45rows"></div></section>'+
 fold44('澳洲财年 FY26 历史实产（不同于自然年）',tbl(['公司 / 项目','产品','2025.07–2026.06 实际 kt','依据'],FY45.map(r=>[esc(r[0]),esc(r[1]),fmt(r[2],3),esc(r[4])+'<p class="co-source">'+c45src(r[3])+'</p>'])),'FY26比较 · 仅在财年口径使用')+
 '<div class="co-section-title"><h2>谁向中国供应锂盐？</h2><p>Import origins & company evidence</p></div><section class="panel co-panel" id="co45import">'+c45imports()+'</section>'+
 '<section class="panel co-panel"><h2>全球碳酸锂主要进口市场 · 2025全年</h2><p class="co-muted">WITS / UN Comtrade HS283691；2026全球全年统计尚未齐备。图按进口金额排列，不使用不完整全球吨数当分母；欧盟为区域汇总，与成员国不能重复计入。</p>'+globals.map(x=>c45bar(x[0],x[1],globals[0][1],fmt(x[1],1)+' 百万美元'+(x[2]==null?' · 吨数未列':' · '+fmt(x[2]/1000,2)+' kt'),'#5e87ad')).join('')+c45sources('witsw')+'</section>'+
 fold44('方法与尚待补充的数据','<div class="co-notice"><b>市场份额要求同统计期、同产品、同单位、同边界。</b> 销售份额≠生产份额≠出口份额；权益产量与项目全口径不能叠加。2026全球9M按产品的完整分母、企业级进口报关数据尚未核实；不估造。赣锋、天齐等完整集团锂盐产量的分项仍有缺口，已有项目数据保留。粗碳和硫酸锂企业级生产量分拆、韩国/欧美逐企进口量缺乏可靠公开披露，保留原贸易图谱中的已核实国家级信息。<br>2026全年F是公司公布计划或预测，并非基于前三季度简单年化。全部来源可追溯，核查日期2026-12-16。</div>','数据解释与后续跟踪')+'</div>'
}
const render45prev=render;
render=function(){
 if(page!=='companies'){render45prev();return}
 if(mini44){mini44.dispose();mini44=null} if(chart4){chart4.dispose();chart4=null}dispose3();
 document.body.dataset.page='companies';document.getElementById('crumb').textContent='头部企业产量与份额';
 nav.querySelectorAll('button[data-page]').forEach(b=>{b.classList.toggle('active',b.dataset.page==='companies');if(b.dataset.page==='companies')b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 content.innerHTML=company45Page();c45table();
};
if(location.hash==='#companies')page='companies';
render();

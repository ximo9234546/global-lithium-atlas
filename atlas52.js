const orig52=firms5.length
for(const c of [...companies41.values()].map(x=>x.name).sort()){
 if(c.length>=3&&!firms5.includes(c)&&assets4.some(a=>a.company.toLowerCase().includes(c.toLowerCase())))firms5.push(c)
}
const test52=(i,t)=>i<orig52?firm5(i,t):t.toLowerCase().includes(firms5[i].toLowerCase())
const E52={firm:false,ids:[countries5.indexOf('阿根廷')],product:'lc',period:ytd,dir:'in',country:'',company:-1,layer:0,month:12,route:-1,kind:0}
const e52=E52
let chart52
const list52=()=>e52.firm?firms5:countries5
const unique52=a=>[...new Set(a)]
const assets52=(i,firm=e52.firm)=>assets4.filter(a=>firm?test52(i,a.company):a.country===countries5[i])
const region52=a=>a.geo?.region||reg41meta[a.name]?.region||''
const events52=[...milestone26,['2026-10-14','Sal de Oro 二期 · POSCO','上游完工','上游工序完成，规划年产 2.3 万吨碳酸锂，不等于全线达产。','posco43','Sal de Oro'],['2026-08-27','Mariana · 赣锋','产量披露','上半年 1,920.59 吨氯化锂，按项目链口径计一次。','mariana43','Mariana']].sort((a,b)=>b[0].localeCompare(a[0])).map(m=>({m,a:assets4.find(a=>a.name.includes(m[5]))||assets4.find(a=>a.company.includes(m[5]))}))
const mapRows52=()=>assets4.filter(a=>(!e52.country||a.country===e52.country)&&(e52.company<0||test52(e52.company,a.company))&&(!e52.kind||group5(a)===e52.kind))
const options52=(xs,v)=>xs.map(([k,t])=>`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(t)}</option>`).join('')
const btn52=(t,f,on=false)=>`<button class="b52 ${on?'sel52':''}" onclick="${f}">${esc(t)}</button>`
function open52(i=-1,c='',layer=0){Object.assign(e52,{country:c,company:i,layer,route:-1,kind:0,month:12});go('explore')}
function profile52(t,i,j=-1){e52.firm=!!t;e52.ids=j<0?[i]:[i,j];go('profiles')}
profile5=(t=0,i=t?0:countries5.indexOf('阿根廷'),j=-1)=>profile52(t,i,j)
function replace52(pos,k){if(k<0)e52.ids.splice(pos,1);else e52.ids[pos]=k;profiles52()}
function reset52(){e52.ids=e52.ids.slice(0,1);profiles52()}
function rel52(rows){return rel4.filter(r=>rows.includes(idx4[r[0]])||rows.includes(idx4[r[1]]))}
function obs52(i){return C45.filter(r=>e52.firm?test52(i,r[0]):r[1].includes(countries5[i]))}
function event52({m,a}){return `<article class="event52"><small>${m[0]} · ${esc(m[2])}</small><h3>${esc(m[1])}</h3>${esc(m[3])}<div>${source(m[4])}</div>${a?btn52('项目档案',"asset5('"+a.id+"')"):''}</article>`}
function roll52(arr,f){const d={};arr.forEach(a=>{const s=f(a);d[s]=(d[s]||0)+1});return Object.entries(d).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<div class="bar52"><span>${esc(t)}</span><i><b style="width:${100*n/arr.length}%"></b></i>${n}</div>`).join('')}
function item52(a){return `<button class="item5" onclick="asset5('${a.id}')"><b>${esc(a.name)}</b><small>${esc([a.country,region52(a),a.company].filter(Boolean).join(' · '))}</small>${esc(a.status+' · '+a.products)}<small>产能或指引：${esc(a.capacity||'待核实')} · ${a.geo?'已定位':'坐标待核'}</small></button>`}
function column52(i,pos){
 const t=list52()[i],rows=assets52(i),obs=obs52(i),rel=rel52(rows),ev=events52.filter(x=>rows.includes(x.a)),regs=unique52(rows.map(a=>a.country)),f=e52.firm
 const routes=G3.filter(g=>g.c===t||g.rows.some(r=>r.partner===t))
 const choose=layer=>`open52(${f?i:-1},${f?"''":'countries5['+i+']'},${layer})`
 return `<article class="card52"><div class="line5"><h2>${esc(t)}</h2>${pos?btn52('移除','replace52('+pos+',-1)'):''}</div>
 <div class="numbers52">${[[rows.length,'关联资产'],[rows.filter(a=>a.geo).length,'已定位'],[rel.length,'合作记录'],[obs.length,'产销记录']].map(([n,k])=>'<span><strong>'+n+'</strong>'+k+'</span>').join('')}</div>
 <div class="line5">${btn52('地图与贸易',choose(0),true)}${btn52('项目时间线',choose(2))}</div>
 <div class="mini52" aria-label="已定位资产分布"></div><div class="duo52"><section><h3>资产结构</h3>${roll52(rows,a=>cats5[group5(a)])||'无匹配'}</section><section><h3>项目阶段</h3>${roll52(rows,a=>status4(a.status))}</section></div>
 <h3>${f?'所在国家或地区':'关联企业（按原披露）'}</h3>
 ${f?regs.map(c=>btn52(c,'profile52(0,'+countries5.indexOf(c)+')')).join(' '):unique52(rows.map(a=>a.company)).map(c=>esc(c)).join('；')}
 <h3>产销披露 · 千吨</h3>
 ${obs.map(r=>`<details><summary>${esc(r[2]+r[3])} · ${r[6]!=null?'前三季 '+r[6]:r[7]!=null?'上半年 '+r[7]:r[5][2]!=null?'Q3 '+r[5][2]:'全年指引 '+c45f(r)}<small>${esc(r[0]+' · '+r[1]+' · '+r[4])}</small></summary>2025 全年：${r[8]??'—'}<br>2026 Q1 / Q2 / Q3：${r[5].map(x=>x??'—').join(' / ')}<br>全年指引：${c45f(r)}<p>${esc(r[11])}</p>${c45sources(r[10])}</details>`).join('')||'暂无匹配的分项披露'}
 ${f?'':'<h3>海关统计</h3>'+routes.slice(0,5).map(g=>btn52(P3[g.p][0]+' · '+g.t+' · '+(g.d==='in'?'进口':'出口')+'申报','trade52('+G3.indexOf(g)+','+i+')')).join(' ')+(routes.length?'':'暂无双边样本')}
 <details ${pos===0&&e52.ids.length===1?'open':''}><summary>资产明细 · ${rows.length}</summary>${rows.map(item52).join('')}</details>
 <details><summary>股权与合作 · ${rel.length}</summary>${rel.map(r=>'<p><b>'+esc(r.slice(0,3).join(' · '))+'</b><br>'+esc(r[3])+'<br>'+source(r[4])+'</p>').join('')||'未收录可核实关系'}</details>
 <details><summary>近期里程碑 · ${ev.length}</summary>${ev.map(event52).join('')||'暂无匹配公告'}</details></article>`
}
function trade52(k,i){let g=G3[k];Object.assign(e52,{product:g.p,period:g.t,dir:g.d});open52(-1,countries5[i],1)}
let minis52=[]
function clearMini52(){minis52.forEach(c=>c.dispose());minis52=[]}
function profiles52(){
 clearMini52()
 const ids=e52.ids,arr=list52(),opts=arr.map((v,k)=>[k,v])
 content.innerHTML=`<div class="work52"><div class="line5"><h1>企业与国家研究</h1><div>${btn52('企业','profile52(1,0)',e52.firm)} ${btn52('国家与地区',"profile5()",!e52.firm)}</div></div>
 <div class="controls52"><input type="search" placeholder="筛选档案名称…" aria-label="筛选档案名称" oninput="for(const o of this.parentNode.querySelectorAll('option'))o.hidden=!!o.value&&!o.textContent.toLowerCase().includes(this.value.trim().toLowerCase())"><select aria-label="主档案" onchange="replace52(0,+this.value)">${options52(opts.filter(([k])=>!ids.slice(1).includes(k)),ids[0])}</select>
 ${ids.length<5?'<select aria-label="添加对比" onchange="if(this.value)replace52('+ids.length+',+this.value)"><option value="">添加对比（最多 5 项）</option>'+options52(opts.filter(([k])=>!ids.includes(k)),-1)+'</select>':''}${ids.length>1?btn52('清除对比','reset52()'):''}</div>
 <p>2026 年 · 按披露名称及别名匹配，关联不等于控股。项目全量、权益量、集团产销分别展示，不可直接相加。</p>
 ${ids.length>1?tbl(['对比对象','矿山 / 选矿','卤水','冶炼','一体化','已定位 / 样本'],ids.map(i=>{let a=assets52(i);return [esc(arr[i]),...[1,2,3,4].map(n=>a.filter(x=>group5(x)===n).length),a.filter(x=>x.geo).length+' / '+a.length]}),true):''}
 <div class="cards52" style="--num:${ids.length}">${ids.map(column52).join('')}</div></div>`
 echarts.registerMap('world52',worldGeo3)
 document.querySelectorAll('.mini52').forEach((el,n)=>{
 const pts=assets52(ids[n]).filter(a=>a.geo)
 if(!pts.length){el.textContent='暂无已核实位置';el.style.height='auto';return}
 const ch=echarts.init(el);minis52.push(ch)
 ch.setOption({animation:false,tooltip:{confine:true,formatter:p=>esc(p.name)},geo:{map:'world52',silent:true,center:[9,14],layoutCenter:['50%','50%'],layoutSize:Math.min(ch.getWidth()*.97,420),itemStyle:{areaColor:'#3f7269',borderColor:'#72978b',borderWidth:.45}},series:[{type:'scatter',coordinateSystem:'geo',symbolSize:8,data:pts.map(a=>({name:a.name,id:a.id,value:[a.geo.lon,a.geo.lat],itemStyle:{opacity:1,color:inks5[group5(a)],borderColor:'#12352e',borderWidth:1}}))}]})
 ch.on('click',p=>asset5(p.data.id))
 })
}
function change52(k,v){e52[k]=v;if(k!=='route')e52.route=-1;if(k==='layer')e52.kind=0;explore52()}
function select52(label,k,opts,num=false){return `<label>${label}<select onchange="change52('${k}',${num?'+':''}this.value)">${options52(opts,e52[k])}</select></label>`}
function explore52(){
 chart52?.dispose()
 const e=e52,rows=mapRows52(),places=unique52(rows.map(a=>a.country)),ev=events52.filter(x=>(rows.includes(x.a)||(!x.a&&!e.country&&e.company<0&&!e.kind))&&+x.m[0].slice(5,7)<=e.month)
 const groups=G3.filter(g=>g.p===e.product&&g.d===e.dir),periods=unique52(groups.map(g=>g.t));if(!periods.includes(e.period))e.period=periods[0]||''
 const trades=groups.filter(g=>g.t===e.period).flatMap(g=>g.rows.map(r=>({g,from:g.d==='in'?r.partner:g.c,to:g.d==='in'?g.c:r.partner,n:r.t,p:r.t!=null&&g.total.t>0?pct3(r.t/g.total.t):'—'}))).filter(x=>(!e.country||[x.from,x.to].includes(e.country))&&(e.company<0||places.some(c=>[x.from,x.to].includes(c)))).sort((a,b)=>b.n-a.n)
 const route=trades[e.route],lines=(route?[route]:trades).filter(x=>xy3[x.from]&&xy3[x.to]&&x.n!=null).slice(0,10)
 const pts=rows.filter(a=>a.geo&&(e.layer!==2||ev.some(x=>x.a===a))&&(!route||[route.from,route.to].includes(a.country)))
 const allC=unique52([...countries5,...G3.flatMap(g=>[g.c,...g.rows.map(r=>r.partner)])]).sort((a,b)=>a.localeCompare(b,'zh'))
 const trade=e.layer===1,time=e.layer===2
 content.innerHTML=`<div class="work52"><div class="line5"><h1>全球锂产业图谱</h1>${btn52('完整资产图层',"goAsset4('全部类型')")}</div>
 <div class="controls52">${['资产分布','贸易叠加','项目时间线'].map((x,i)=>btn52(x,"change52('layer',"+i+")",e.layer===i)).join('')}</div>
 <div class="controls52">${select52('国家或地区','country',[['','全球'],...allC.map(c=>[c,c])])}${select52('企业','company',[[-1,'全部企业'],...firms5.map((x,i)=>[i,x])],true)}
 ${trade?select52('贸易产品','product',Object.keys(P3).filter(k=>G3.some(g=>g.p===k)).map(k=>[k,P3[k][0]]))+select52('申报口径','dir',[['in','进口'],['out','出口']])+select52('统计期间','period',periods.length?periods.map(p=>[p,p]):[['','无匹配期间']]):select52('资产类型','kind',cats5.map((c,i)=>[i,c]),true)}
 ${btn52('清空筛选',"Object.assign(e52,{product:'lc',period:ytd,dir:'in'});open52(-1,'',e52.layer)")}</div>
 ${time?`<label class="slide52">2026 年 1–${e.month} 月 · ${ev.length} 条公告<input aria-label="公告截至月份" type="range" min="1" max="12" value="${e.month}" onchange="change52('month',+this.value)"></label>`:''}
 <p>${trade?'路线按国家申报，非企业发货。企业筛选仅限关联国家，资产点不代表该产品供应商。占比按申报方同期同品类总量计算。':time?'按已收录公告日期累计，点位代表有事件记录的资产，不还原历史产量或状态。':'点选资产查看项目档案。矿山含选矿厂，一体化项目按主资产计一次。'}</p>
 <div class="split52"><div class="ocean52"><div class="line5">${pts.length} 个定位资产 ${trade?' · '+lines.length+' 条路线':''}${btn52('复位地图',"chart52.dispatchAction({type:'restore'})")}</div><div id="geo52"></div><div class="legend52">${cats5.slice(1).map((c,i)=>'<span style="color:'+inks5[i+1]+'">● '+c+'</span>').join('　')}</div></div>
 <section class="rail52"><h2>${trade?'双边记录 · '+trades.length:time?'项目公告':'资产清单 · '+rows.length}</h2>
 ${trade?trades.map((x,i)=>`<article class="event52">${btn52(x.from+' → '+x.to,"change52('route',"+(i===e.route?-1:i)+")",i===e.route)}<h3>${value3(x.n,'t')} · ${x.p}</h3><small>${esc(x.g.c)}${e.dir==='in'?'进口':'出口'}总量：${value3(x.g.total.t,'t')}</small>${source(x.g.s)}</article>`).join('')||'该组合未收录双边数据，并非零贸易。':time?ev.map(event52).join('')||'该期间暂无匹配公告':rows.map(item52).join('')||'暂无关联资产'}</section></div>
 <div class="controls52">${e.company>=0?btn52('企业档案','profile52(1,e52.company)'):''}${countries5.includes(e.country)?btn52('国家档案','profile52(0,countries5.indexOf(e52.country))'):''}${trade?btn52('查看贸易分析',"Object.assign(F3,{p:e52.product,t:e52.period,country:e52.country||'全部国家',mode:e52.dir,unit:'t',view:'map',selected:null});go('trade')"):''}</div>
 ${trade?'<p>底图使用国家代表点，仅画有吨数和两端坐标的前十条记录。选择路线可单独查看，再次点击取消。</p>':''}
 </div>`
 echarts.registerMap('world52',worldGeo3);chart52=echarts.init(by5('geo52'))
 const focus=!trade&&(e.country||e.company>=0)&&pts.length,xx=pts.map(a=>a.geo.lon),yy=pts.map(a=>a.geo.lat),mid=v=>(Math.max(...v)+Math.min(...v))/2
 chart52.setOption({animation:false,tooltip:{confine:true,formatter:p=>p.data?.asset?esc(p.data.asset.name)+'<br>'+esc(p.data.asset.company):esc(p.data?.name||'')},geo:{map:'world52',roam:true,scaleLimit:{min:.6,max:70},center:focus?[mid(xx),mid(yy)]:[9,14],zoom:focus?Math.max(1,Math.min(10,180/Math.max(1,Math.max(...xx)-Math.min(...xx),2*(Math.max(...yy)-Math.min(...yy))))):1,layoutCenter:['50%','50%'],layoutSize:Math.min(chart52.getHeight()*1.75,chart52.getWidth()*.96),itemStyle:{areaColor:'#32645d',borderColor:'#669087',borderWidth:.65},emphasis:{itemStyle:{areaColor:'#487b70'}}},series:[{type:'scatter',coordinateSystem:'geo',symbolSize:9,data:pts.map(a=>({asset:a,value:[a.geo.lon,a.geo.lat],itemStyle:{color:inks5[group5(a)],opacity:1,borderWidth:1,borderColor:'#103c32'}}))},{type:'lines',coordinateSystem:'geo',symbol:['circle','arrow'],symbolSize:[5,10],lineStyle:{color:'#fff1b8',width:2.3,opacity:.9,curveness:.22},data:trade?lines.map((x,index)=>({lineStyle:{curveness:index%2?-.15:.22},coords:[xy3[x.from],xy3[x.to]],name:x.from+' → '+x.to+' · '+value3(x.n,'t')+' · '+x.p,i:trades.indexOf(x),label:{show:lines.length<=2,position:'middle',color:'#fff',backgroundColor:'#0a302aea',padding:4,formatter:value3(x.n,'t',true)+' · '+x.p}})):[]}]})
 chart52.on('click',p=>{if(p.data?.asset)asset5(p.data.asset.id);else if(p.data?.i!=null)change52('route',p.data.i===e.route?-1:p.data.i)})
}
window.addEventListener('resize',()=>{chart52?.resize();minis52.forEach(c=>c.resize())})
const prev52=render
modules.push(['profiles','企业与国家研究'],['explore','全球锂产业图谱'])
nav.querySelector('[onclick="profile5(1)"]').outerHTML=`<button data-page="profiles" onclick="profile5(1)">${path44.mapping}企业与国家档案</button><button data-page="explore" onclick="go('explore')">${path44.assets}全球联动图谱</button>`
render=function(){
 clearMini52();chart52?.dispose();chart52=null
 if(!['profiles','explore'].includes(page)){
 prev52()
 if(page==='overview')by5('chips5').parentElement.querySelector('button').outerHTML=btn52('联动图谱',"open52(-1,'',0)")
 if(page==='trade'||page==='assets')content.querySelector('.pagehead')?.insertAdjacentHTML('afterend',btn52('打开联动图谱',page==='trade'?"Object.assign(e52,{product:F3.p,period:F3.t,dir:dir3()});open52(-1,F3.country==='全部国家'?'':F3.country,1)":"open52(-1,F4.country==='全部国家'?'':F4.country,0)"))
 return}
 mini44?.dispose();mini44=null;chart4?.dispose();chart4=null;dispose3()
 document.body.dataset.page=page;by5('crumb').textContent=modules.find(m=>m[0]===page)[1]
 nav.querySelectorAll('button').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);b.setAttribute('aria-current',b.dataset.page===page?'page':'false')})
 if(page==='profiles')profiles52();else explore52()
}
if(['#profiles','#explore'].includes(location.hash))page=location.hash.slice(1)
render()

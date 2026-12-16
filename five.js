const by5=id=>document.getElementById(id),countries5=[...new Set(assets4.map(a=>a.country))].sort((a,b)=>a.localeCompare(b,'zh')),firms5=['SQM','Rio Tinto','Albemarle','赣锋','天齐','紫金','PLS','POSCO','Eramet','Lithium Argentina','Mineral Resources','Liontown','Elevra','Sigma','盐湖股份','藏格','Talison','IGO'],aliases5=['SQM|Novandino','Rio Tinto|力拓|Arcadium','Albemarle|雅保','赣锋|Ganfeng','天齐|Tianqi','紫金|Zijin','PLS|Pilbara Minerals','POSCO','Eramet','Lithium Argentina','Mineral Resources|MinRes']
const firm5=(i,t)=>new RegExp(aliases5[i]||firms5[i],'i').test(t)
const old5=overview
let mode5=0
const cats5=['全部','矿山','卤水','冶炼','一体化'],inks5=['','#ffc067','#49d7e4','#95ecaa','#c7afff'],group5=a=>a.kind==='一体化'?4:a.kind==='冶炼厂'?3:/盐湖|卤水/.test(a.kind)?2:1
const chips5=()=>cats5.map((x,i)=>`<button aria-pressed="${mode5===i}" onclick="mode5=${i};plot5()">${i?'<i style="background:'+inks5[i]+'"></i>':''}${x}</button>`).join('')
const k5=[
['全球矿端产量','171.6','万吨 LCE','2026 全年预测','supply'],
['中国碳酸锂产量','107.86','万吨','1–10 月 · 调查统计','supply'],
['中国碳酸锂进口','29.65','万吨','1–10 月 · 海关转引','imports'],
['中国碳酸锂全球份额','62','%','2026 全年预测','companies']]
function import5(){c45state.impProduct='碳酸锂';c45state.impPeriod='2026年1–10月';go('companies');by5('co45import').scrollIntoView({block:'center'})}
overview=()=>{
 const root=nodes44(old5())[0],s=root.querySelectorAll('.home-section')
 return `<div class="public-home"><div class="hd5"><h1>全球锂市场概览</h1><span>数据核查 · 2026.12.16</span></div>
 <div class="k5">${k5.map(([t,v,u,l,p],i)=>`<button onclick="${p==='imports'?'import5()':"go('"+p+"')"}"><span>${t}</span><strong>${v} <small>${u}</small></strong><em>${l}</em></button>`).join('')}</div>
 <div class="grid5"><section class="map5"><div class="line5"><h2>全球资产分布</h2><button onclick="goAsset4('全部类型')">完整地图</button></div><div id="chips5"></div><div id="publicMiniMap"></div><div class="line5"><span id="count5"></span><div><button aria-label="放大" onclick="zoom5(1.4)">＋</button> <button aria-label="缩小" onclick="zoom5(.72)">−</button> <button onclick="plot5()">复位</button></div></div></section>
 <section class="rank5"><div class="line5"><h2>国家资产分布</h2><button onclick="profile5()">全部国家</button></div><div id="ranks5"></div></section></div>
 <div class="line5 strip5"><b>企业研究</b>${firms5.slice(0,6).map((x,i)=>`<button onclick="profile5(1,${i})">${x}</button>`).join('')}<button onclick="profile5(1,0,1)">企业对比</button></div>
 ${s[2].outerHTML+s[3].outerHTML}
 ${fold44('全部研究与学习工具',s[1].outerHTML)}${fold44('指标来源与口径',s[0].outerHTML+c45sources('lc'),'首页进口按 Mysteel 转引精度；SMM 转引为约 29.6 万吨')}
 ${root.querySelector('.public-method').outerHTML}</div>`
}
function zoom5(zoom){mini44.dispatchAction({type:'geoRoam',componentType:'geo',geoIndex:0,zoom,originX:mini44.getWidth()/2,originY:mini44.getHeight()/2})}
function asset5(id){const a=assets4.find(x=>x.id===id);by5('d5').close();goAsset4('全部类型');choose4(id,true);by5('a4detail').scrollIntoView({block:'center'})}
function plot5(){
 let list=assets4.filter(a=>!mode5||group5(a)===mode5),pts=list.filter(a=>a.geo),rank=countries5.map((c,i)=>[c,i,list.filter(a=>a.country===c).length]).filter(x=>x[2]).sort((a,b)=>b[2]-a[2])
 by5('chips5').innerHTML=chips5()
 by5('count5').textContent=pts.length+' 个已定位 / '+list.length+' 个样本'
 by5('ranks5').innerHTML='<p>按收录资产数 · 含未定位样本</p>'+rank.slice(0,7).map(([c,i,n])=>`<button onclick="profile5(0,${i})"><span>${esc(c)}</span><i><b style="width:${100*n/rank[0][2]}%"></b></i><strong>${n}</strong></button>`).join('')+'<p>共 '+rank.length+' 个国家或地区 · 非产量排名</p>'
 mini44.setOption({animation:false,tooltip:{confine:true,formatter:p=>esc(p.name)+'<br>'+esc(p.data.a.company)+' · '+esc(p.data.a.status)},geo:{map:'public44world',roam:true,scaleLimit:{min:.7,max:25},center:[9,14],layoutCenter:['50%','50%'],layoutSize:Math.min(mini44.getWidth()*.99,mini44.getHeight()*1.81),itemStyle:{areaColor:'#36685e',borderColor:'#679387',borderWidth:.65},emphasis:{itemStyle:{areaColor:'#46796e'}}},series:[{type:'scatter',coordinateSystem:'geo',symbolSize:7,data:pts.map(a=>({name:a.name,a,value:[a.geo.lon,a.geo.lat],itemStyle:{color:inks5[group5(a)],opacity:1,borderColor:'#143e37',borderWidth:.75,shadowBlur:2,shadowColor:inks5[group5(a)]}}))}]},true)
}
miniMap44=()=>{echarts.registerMap('public44world',worldGeo3);mini44=echarts.init(by5('publicMiniMap'));plot5();mini44.on('click',p=>{if(p.data?.a)asset5(p.data.a.id)})}
document.body.insertAdjacentHTML('beforeend','<dialog id="d5" aria-label="研究档案"></dialog>')
nav.querySelector('[data-page="companies"]').insertAdjacentHTML('afterend',`<button onclick="profile5(1)">${path44.mapping}<span>企业与国家档案<small>Profiles & comparison</small></span></button>`)
function profile5(type=0,i=0,j=-1){
 const d=by5('d5'),arr=type?firms5:countries5
 const pick=(v,second)=>`<select aria-label="${second?'对比对象':'主档案'}" onchange="profile5(${type},${second?i+',+this.value':'+this.value,'+j})">${second?'<option value="-1">添加对比</option>':''}${arr.map((x,k)=>`<option value="${k}" ${v===k?'selected':''} ${k===(second?i:j)?'disabled':''}>${esc(x)}</option>`).join('')}</select>`
 function col(k){
 let rows=assets4.filter(a=>type?firm5(k,a.company):a.country===arr[k]),obs=C45.filter(r=>type?firm5(k,r[0]):r[1].includes(arr[k]))
 return `<section><h2>${esc(arr[k])}</h2><p>${rows.length} 个关联资产 · ${rows.filter(a=>a.geo).length} 个已定位</p>
 ${[1,2,3,4].map(n=>cats5[n]+' '+rows.filter(a=>group5(a)===n).length).join('　')}
 <h3>产销披露 · 千吨</h3>${obs.map(r=>`<details><summary>${esc(r[2]+r[3])} · ${r[6]!=null?'前三季 '+r[6]:r[7]!=null?'上半年 '+r[7]:r[5][2]!=null?'Q3 '+r[5][2]:'全年指引 '+c45f(r)}<small>${esc(r[0]+' · '+r[1]+' · '+r[4])}</small></summary>2025 全年：${r[8]??'—'}<br>2026 Q1 / Q2 / Q3：${r[5].map(x=>x??'—').join(' / ')}<br>2026 指引：${c45f(r)}<p>${esc(r[11])}</p>${c45sources(r[10])}</details>`).join('')||'暂无匹配披露'}
 <h3>关联项目与工厂</h3>${rows.map(a=>`<button class="item5" onclick="asset5('${a.id}')"><b>${esc(a.name)}</b><small>${esc(a.country+' · '+a.company+' · '+a.status)}</small>${esc(a.products)}</button>`).join('')||'暂无匹配资产'}</section>`
 }
 d.innerHTML=`<div class="line5"><div><button onclick="profile5(1)" aria-pressed="${!!type}">企业档案</button> <button onclick="profile5()" aria-pressed="${!type}">国家档案</button></div><button onclick="by5('d5').close()">关闭</button></div><div class="cols5">${pick(i,false)+pick(j,true)}</div><p>2026 年 · 按企业名称、别名或披露地区匹配。关联不代表控股，集团与项目数据不可相加。</p><div class="${j<0?'':'cols5'}">${col(i)+(j<0?'':col(j))}</div>`
 d.showModal();d.scrollTop=0
}
const baseRender5=render
render=function(){baseRender5();if(['companies','assets','projects','refineries','mapping','supply'].includes(page))content.querySelector('.pagehead')?.insertAdjacentHTML('afterend','<div class="quick5"><button onclick="profile5(1)">企业档案</button> <button onclick="profile5()">国家档案</button> <button onclick="profile5(1,0,1)">企业对比</button></div>')}
render()
window.addEventListener("resize",()=>{if(page==="overview"&&mini44)mini44.setOption({geo:{layoutSize:Math.min(mini44.getWidth()*.99,mini44.getHeight()*1.81)}})})

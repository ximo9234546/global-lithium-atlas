const regionNA41=new Set(['美国','加拿大']),regionEU41=new Set(['芬兰','瑞典','挪威','英国','德国','法国','葡萄牙','西班牙','奥地利','捷克','塞尔维亚','意大利','波兰','荷兰','比利时','瑞士','爱尔兰','罗马尼亚','丹麦','匈牙利','斯洛伐克','格陵兰','乌克兰']);
const zoneName41=c=>regionNA41.has(c)?'北美':regionEU41.has(c)?'欧洲':'其他';
const reg41meta={},reg41sourceKeys=new Map();let seq41=0;
function registerSource41(o){if(!o?.url||!/^https?:\/\//.test(o.url))return '';const id=o.url+'|'+o.date;if(reg41sourceKeys.has(id))return reg41sourceKeys.get(id);let k='reg41_'+seq41++;sources[k]=[o.title||'原始披露',o.date||'未标注',o.url];reg41sourceKeys.set(id,k);return k}
const countrySource41=registerSource41({title:'USGS Mineral Commodity Summaries 2026 · Lithium',date:'2026-02',url:'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf'});
const euroSource41=registerSource41({title:'Eurostat · International trade in critical raw materials',date:'2026-06-15',url:'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=International_trade_in_critical_raw_materials'});
const crmaSource41=registerSource41({title:'European Commission · CRMA selected strategic projects',date:'2026-12-08（名单更新）',url:'https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials/strategic-projects-under-crma/selected-projects_en'});
const caSource41=registerSource41({title:'Natural Resources Canada · Lithium facts',date:'网页未标注；2024统计',url:'https://natural-resources.canada.ca/minerals-mining/mining-data-statistics-analysis/minerals-metals-facts/lithium-facts'});
const reg41added={NA:0,EU:0,updated:0,trade:0,groups:0};
const normalize41=s=>s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g,'');
for(const o of regionalRecords41){
 if(!o?.name||!o.source?.url||!['矿端','冶炼端'].includes(o.kind))continue;
 const arr=o.kind==='矿端'?projects:refineries;
 let existing=arr.find(r=>r[2]===o.country&&normalize41(r[0])===normalize41(o.name));
 const name=existing?.[0]||o.name, sk=registerSource41(o.source);if(!sk)continue;
 const keys=[...new Set([sk,...(existing?.[8]||'').split(',').filter(Boolean)])].join(',');
 const note=[o.note,o.region?'地点：'+o.region:'',o.resource?'资源/储量（技术披露，非产量）：'+o.resource:'',o.actual?'实产或披露观察（原始期间/口径）：'+o.actual:''].filter(Boolean).join(' · ');
 const row=o.kind==='矿端'?[name,o.company,o.country,o.feed,o.status,o.capacity||'未披露',o.product,note,keys]:[name,o.company,o.country,o.feed,o.product,o.status,o.capacity||'未披露',note,keys];
 if(existing){arr.splice(arr.indexOf(existing),1,row);reg41added.updated++}else{arr.push(row);reg41added[zoneName41(o.country)==='北美'?'NA':'EU']++}
 reg41meta[name]={...o,name,sk};
 if(o.overviewOnly){delete G4[name];delete cap4[name];}
 if(o.geo&&Number.isFinite(o.geo.lat)&&Number.isFinite(o.geo.lon)&&Math.abs(o.geo.lat)<=90&&Math.abs(o.geo.lon)<=180&&o.geo.url){const gk=registerSource41(o.geo);G4[name]={lat:o.geo.lat,lon:o.geo.lon,region:o.region||o.country,precision:o.geo.precision||'项目代表点',k:gk};}
 if(o.lce&&Number.isFinite(o.lce.value)&&o.lce.value>0)cap4[name]=[o.lce.value,o.lce.note||'设计口径，非实产'];
 for(const rel of o.relations||[]){const rk=registerSource41(rel);if(!rk||!rel.target||!['股权','包销','原料供应','技术合作'].includes(rel.type))continue;
   if(!relationships.some(r=>r[0]===name&&r[1]===rel.target&&r[2]===rel.type&&r[4]===rel.note))relationships.push([name,rel.target,rel.type,'参见披露说明',rel.note,rk]);
   if(!rel4.some(r=>r[0]===name&&r[1]===rel.target&&r[2]===rel.type&&r[3]===rel.note))rel4.push([name,rel.target,rel.type,rel.note,rk]);
 }
}
Object.assign(CN3,{'European Union':'欧盟','Czech Republic':'捷克','Czechia':'捷克','Slovak Republic':'斯洛伐克','Serbia':'塞尔维亚','Portugal':'葡萄牙','Norway':'挪威','Ireland':'爱尔兰','Romania':'罗马尼亚','Hungary':'匈牙利','Russian Federation':'俄罗斯','United Arab Emirates':'阿联酋','Viet Nam':'越南','Mexico':'墨西哥','Israel':'以色列','Thailand':'泰国','Malaysia':'马来西亚','Morocco':'摩洛哥','Ukraine':'乌克兰','Turkey':'土耳其'});
Object.assign(xy3,{'捷克':[15.4,49.8],'斯洛伐克':[19.5,48.7],'塞尔维亚':[21,44],'葡萄牙':[-8,39.5],'挪威':[12,64],'爱尔兰':[-8,53],'罗马尼亚':[25,46],'匈牙利':[19,47],'俄罗斯':[90,60],'阿联酋':[54,24],'越南':[108,16],'墨西哥':[-102,23],'以色列':[35,31],'泰国':[101,15],'马来西亚':[102,4],'摩洛哥':[-6,31],'乌克兰':[31,49]});
for(const b of regionalTrade41){
 if(!b.rows?.length||!b.url)continue;
 const [report,dir,hs]=b.rows[0],p=hs==='283691'?'lc':hs==='282520'?'lhmix':null,c=country3(report),d=dir==='Import'?'in':'out',t=b.period;
 if(!p||!t)continue;
 let top=b.rows.find(r=>r[3]==='World'), rows=b.rows.filter(r=>r[3]!=='World').map(r=>[country3(r[3]),r[4],r[5]]);if(!top)continue;
 let sk=registerSource41({title:b.title||(b.url.includes('specialelement')?'SpecialElement · 转引 Census / Eurostat（四舍五入）':'WITS / UN Comtrade · 海关申报'),date:b.date,url:b.url});if(!periods3.includes(t))periods3.push(t);
 if(G3.some(g=>g.p===p&&g.t===t&&g.d===d&&g.c===c))continue;
 let note=(b.note||(t.includes('滚动')?'A · 滚动12个月（跨年），二手转引官方海关申报，展示值四舍五入，仅Top8；非2026年累计。':'A · 海关申报实际值；物理吨和美元，缺失值不估算。'))+(p==='lhmix'?' HS282520 含氧化锂与氢氧化锂，不等同纯氢氧化锂。':' HS283691 碳酸锂。')+(c==='欧盟'?' 欧盟汇总及成员国统计范围不同，不可叠加。':'');
 g3(p,t,d,c,{t:top[4],usd:top[5]},rows.filter(r=>r[0]!==c&&!/not specified|Unspecified|World/i.test(r[0])),sk,note,{regional41:true});reg41added.trade+=rows.length;reg41added.groups++;
 for(const [unit,val] of [['t',top[4]],['usd',top[5]]])if(val!=null)B3.push([c,t,p,d==='in'?'海关进口':'海关出口',val,unit,'A',sk,note]);
}

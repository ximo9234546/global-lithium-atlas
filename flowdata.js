/* Verified customs reporter groups. All physical quantities in tonnes, money in USD unless AUD specified. */
const fs3={
mOre:["Mysteel · 海关锂辉石进口快讯","2026-11-20","https://list1.mysteel.com/zhishi/zglhsjk.html"],
mLC:["Mysteel · 海关总署碳酸锂进口","2026-12-03","https://xny.mysteel.com/a/26120311/421E449E55503278.html"],
mLCex:["Mysteel · 海关总署碳酸锂出口","2026-12-03（资讯汇总页）","https://m.mysteel.com/hot/1590781.html"],
mLH:["Mysteel · 海关总署氢氧化锂进口","2026-12-03","https://xny.mysteel.com/a/26120311/6CBA5E4C80235F90.html"],
mLHex:["Mysteel · 海关总署氢氧化锂出口","2026-12-03","https://xny.mysteel.com/a/26120311/5A3959D6CF09399A.html"],
chinaValue:["ChinaData · 海关总署锂辉石进口额（HS25309092）","2026-11-10","https://chinadata.live/insights/china-spodumene-imports/"],
indec:["INDEC · 阿根廷矿业工业生产指数 2026年10月","2026-12（12月报告）","https://www.indec.gob.ar/uploads/informesdeprensa/ipi_minero_12_2667EFB253D6.pdf#page=19"],
auMarket:["DISR / ABS · 2026年9月REQ表16.7","2026-10","https://www.industry.gov.au/sites/default/files/2026-10/resources-and-energy-quarterly-september-2026.pdf#page=137"],
auGeo:["Geoscience Australia · 2026 Preliminary Tables 表8","2026-10（网页）","https://www.ga.gov.au/scientific-topics/minerals/aimr/2026-preliminary-tables"],
chloride:["全球铁合金网 · 2026年10月中国氯化锂进口部分公开记录","2026-11-20","https://www.qqthj.com/news/202611203691338.html"],
hsChina:["HTS Hub · 2026中国税则查询","2026-01-18（版次）","https://www.htshub.com/cn-hs/search/lithium"],
hsAustralia:["Energy Transition Partnership · Lithium feedstock codes 表2.20","2025-02（报告）","https://www.energytransitionpartnership.org/wp-content/uploads/2025/07/20250201_Comprehensive-Report-final.pdf#page=54"],
hsABS:["ABS · AHECC出口商品分类","2022版（持续维护）","https://www.abs.gov.au/statistics/classifications/australian-harmonized-export-commodity-classification-ahecc"],
hsUN:["UN Comtrade · HS商品分类及贸易统计","持续维护","https://comtrade.un.org/en"],
geoBase:["Natural Earth / world-atlas v2.0.2 · 1:110m国家边界","v2.0.2","https://github.com/topojson/world-atlas"]
};
Object.assign(sources,fs3);
const CN3={"China":"中国","Chile":"智利","Argentina":"阿根廷","Australia":"澳大利亚","Korea, Rep.":"韩国","South Korea":"韩国","Japan":"日本","United States":"美国","Indonesia":"印度尼西亚","Mali":"马里","Zimbabwe":"津巴布韦","Nigeria":"尼日利亚","South Africa":"南非","Canada":"加拿大","Brazil":"巴西","Bolivia":"玻利维亚","Belgium":"比利时","Germany":"德国","Netherlands":"荷兰","Poland":"波兰","India":"印度","United Kingdom":"英国","France":"法国","Italy":"意大利","Spain":"西班牙","Singapore":"新加坡","Sweden":"瑞典","Switzerland":"瑞士","Austria":"奥地利","Denmark":"丹麦","Finland":"芬兰","Namibia":"纳米比亚","Turkey":"土耳其","Thailand":"泰国","Vietnam":"越南","Malaysia":"马来西亚","Hong Kong, China":"中国香港","European Union":"欧盟","Portugal":"葡萄牙","Czech Republic":"捷克","Slovak Republic":"斯洛伐克","Lithuania":"立陶宛","Hungary":"匈牙利","Croatia":"克罗地亚","Ireland":"爱尔兰","Estonia":"爱沙尼亚","Slovenia":"斯洛文尼亚","New Zealand":"新西兰","Norway":"挪威","Greece":"希腊","Mexico":"墨西哥","Russia":"俄罗斯","Russian Federation":"俄罗斯","Other Asia, nes":"其他亚洲地区","Peru":"秘鲁","Colombia":"哥伦比亚","Philippines":"菲律宾","Israel":"以色列","World":"全球","Other":"其他 / 未分列"};
const country3=n=>CN3[n]||n;
const xy3={"中国":[104,35],"智利":[-71,-30],"阿根廷":[-64,-36],"澳大利亚":[134,-25],"韩国":[127.8,36.2],"日本":[138,37],"美国":[-99,39],"印度尼西亚":[117,-3],"马里":[-3,17],"津巴布韦":[29,-19],"尼日利亚":[8,9],"南非":[24,-29],"加拿大":[-105,57],"巴西":[-53,-12],"玻利维亚":[-64,-17],"比利时":[4.5,50.7],"德国":[10,51],"荷兰":[5.2,52.3],"波兰":[19,52],"印度":[79,22],"英国":[-2,54],"法国":[2,47],"意大利":[12,42],"西班牙":[-4,40],"新加坡":[103.8,1.35],"瑞典":[16,62],"瑞士":[8,47],"奥地利":[14,47],"丹麦":[10,56],"芬兰":[26,63],"纳米比亚":[17,-22],"土耳其":[35,39],"泰国":[101,15],"越南":[108,16],"马来西亚":[102,4],"中国香港":[114.17,22.3],"葡萄牙":[-8,39],"捷克":[15.5,49.8],"斯洛伐克":[19.5,48.7],"立陶宛":[24,55],"匈牙利":[19,47],"克罗地亚":[16,45],"爱尔兰":[-8,53],"爱沙尼亚":[25,59],"斯洛文尼亚":[15,46],"新西兰":[174,-41],"挪威":[10,64],"希腊":[22,39],"墨西哥":[-102,23],"俄罗斯":[95,60],"秘鲁":[-75,-10],"哥伦比亚":[-74,4],"菲律宾":[122,12],"以色列":[35,31]};
const P3={"oreall":["锂辉石原矿+精矿","Spodumene ore & concentrate","HS25309092 中国细分品类；原矿/精矿分拆以行业海关整理为准","#d59945"],"ore":["锂辉石原矿","Spodumene raw ore","HS25309092 下的原矿分拆；不能等同全部锂矿","#d59945"],"conc":["锂辉石精矿","Spodumene concentrate","澳洲 AHECC 25309011；中国原矿/精矿分拆由SMM提供","#cc8241"],"sulfate":["硫酸锂","Lithium sulfate","HS 283329为其他硫酸盐大类，不能直接作为硫酸锂专属量；使用SMM细分数据","#a27bd5"],"chloride":["氯化锂","Lithium chloride","中国细分28273910；国际HS6 282739为其他氯化物大类","#b071b9"],"crude":["粗制碳酸锂","Crude lithium carbonate","HS283691包含未细分品级，粗制单列量缺失，不将总量冒充粗制","#a9a66b"],"lc":["碳酸锂","Lithium carbonate","HS283691；不单列电池级/工业级，纯度未披露","#34bca0"],"lh":["氢氧化锂","Lithium hydroxide","中国细分28252010统计；不等于全球HS282520合并类别","#4c93e6"],"lhmix":["氧化锂及氢氧化锂（合并）","Lithium oxide and hydroxide","HS282520（WITS 2025口径）；不作单一氢氧化锂换算","#4c93e6"],"au":["澳洲锂出口（不含氢氧化锂）","Australian lithium exports excl. hydroxide","DISR Table 16.7，金额AUD，不能当作精矿实物吨","#c8a85e"]};
const periods3=["2026年1–10月","2026年11月","2026年10月","2026年9月","2025全年","FY2025–26"];
const G3=[], W3=[];
function g3(p,t,d,c,total,rows,s,note="",extra={}){G3.push({p,t,d,c,total,rows:rows.map(r=>({partner:r[0],t:r[1]??null,usd:r[2]??null,aud:r[3]??null,lce:r[4]??null})),s,note,...extra})}
const oct="2026年10月", ytd="2026年1–10月", nov="2026年11月", sep="2026年9月";
g3("oreall",ytd,"in","中国",{t:8055000,usd:9940167960},[["澳大利亚",3377000,6301959519],["南非",1395000,418061555],["津巴布韦",844000,1090334145],["尼日利亚",1236000,811259155],["马里",503000,806263806]],"mOre,chinaValue","吨数与金额分别来自Mysteel及ChinaData转引海关，均为原矿+精矿；吨数为四舍五入的公开值，非精矿纯品。");
g3("oreall",oct,"in","中国",{t:1004300,usd:1208633894,lce:80200},[["澳大利亚",null,557254274],["津巴布韦",null,219015581],["马里",null,153456671],["尼日利亚",199000,122282141],["南非",null,63058605]],"ore26,mOre,chinaValue","SMM合计100.43万吨，折LCE约8.02万吨E；分国金额为混合品类，不与精矿吨数配对。");
g3("oreall",sep,"in","中国",{t:970100,lce:81300},[["澳大利亚",446200],["尼日利亚",189800],["津巴布韦",136500],["南非",112400],["巴西",81200]],"smmTrade,mOre","合并原矿/精矿，LCE为SMM估算总量，未获得分国含锂量。");
g3("ore",oct,"in","中国",{t:331200},[["南非",168000]],"ore26,mOre","原矿分国仅核实南非，其余不详。");
g3("conc",oct,"in","中国",{t:673100},[["澳大利亚",303400],["津巴布韦",137900],["马里",95700],["尼日利亚",92800],["加拿大",27200]],"ore26","不同精矿品位未披露，不能按SC6假定实际LCE。");
g3("lc",ytd,"in","中国",{t:296500},[["智利",185200],["阿根廷",90800]],"mLC","Mysteel 12月3日海关更新29.65万吨；SMM此前29.6万为约数。");
g3("lc",ytd,"out","中国",{t:3869.35},[["韩国",2139.40],["日本",733.05]],"mLCex","海关转引，其他目的地未逐一列示。");
g3("lc",oct,"in","中国",{t:31183},[["智利",21341],["阿根廷",8255]],"oct26","");
g3("lc",oct,"out","中国",{t:824.31},[["韩国",563.55],["日本",88.25]],"mLCex","海关转引；SMM约824吨。");
g3("lc",nov,"out","智利",{t:29779},[["中国",16201],["韩国",10187],["日本",1851]],"chile26","智利出口方申报；不等于目的地同月到港。");
g3("sulfate",oct,"in","中国",{t:18218},[["智利",16100],["津巴布韦",2118]],"oct26","按硫酸锂物理吨，不知道水合/溶液和纯度，不能转换为实际LCE。");
g3("sulfate",nov,"out","智利",{},[["中国",14657]],"chile26","公开文本仅核实至中国数量，总出口分母未单列；不推定100%。");
g3("sulfate",ytd,"in","中国",{t:141900},[],"oct26","累计总量已披露，分国累计尚未核实；10月可查分国。");
g3("lh",oct,"in","中国",{t:4547.41},[["澳大利亚",2104.72],["印度尼西亚",1737.24],["韩国",585.41]],"mLH","氢氧化锂海关物理量，不确定具体水合与纯度。");
g3("lh",oct,"out","中国",{t:6347.85},[["韩国",4412],["日本",1794.80]],"mLHex","");
g3("lh",ytd,"in","中国",{t:57045.67},[["印度尼西亚",20600],["韩国",15500],["澳大利亚",9900]],"oct26,mLH","总量精确，分国为万吨约数。");
g3("lh",ytd,"out","中国",{t:50302.63},[["韩国",35200],["日本",9700]],"oct26,mLHex","总量精确，分国为万吨约数；不强行填满。");
g3("lh",sep,"in","中国",{t:7406.8},[["印度尼西亚",4713.52]],"oct26","9月比较数据。");
g3("lh",sep,"out","中国",{t:10007.17},[["韩国",6434.58]],"oct26","9月比较数据。");
g3("chloride",oct,"in","中国",{},[["日本",0.1,4308]],"chloride","公开部分仅披露一行，主体全文付费；无可靠总量，百分比空缺。");
g3("au","FY2025–26","out","澳大利亚",{aud:8374000000},[["中国",null,null,7698000000],["韩国",null,null,167000000],["比利时",null,null,22000000],["美国",null,null,3000000]],"auMarket","澳元；表16.7分项与总量未完全对应，未分列差额含保密/其他。不同于表14.1全品类出口，且不含氢氧化锂。");
wits3.forEach((table,i)=>{
 const sk="wits3_"+i; sources[sk]=["WITS / UN Comtrade · "+table.rows[0][2]+" "+(i<8?country3(table.rows[0][0]):"各申报方")+" "+table.rows[0][1],"2025数据；刷新 "+table.date,table.url];
 const p=table.rows[0][2]==="283691"?"lc":"lhmix",d=table.rows[0][1]==="Import"?"in":"out";
 if(i<8){const r=table.rows.find(r=>r[3]==="World");g3(p,"2025全年",d,country3(r[0]),{t:r[4],usd:r[5]},table.rows.filter(x=>x[3]!=="World").map(x=>[country3(x[3]),x[4],x[5]]),sk,"WITS国家申报；原币美元，重量kg换成吨；保留缺失值。地区或自进口不在地理地图画线。");}
 else W3.push({p,d,s:sk,rows:table.rows.filter(r=>r[0]!=="European Union").map(r=>({c:country3(r[0]),t:r[4],usd:r[5]}))});
});
// Known national observations, kept separate from bilateral routes. No inferred domestic processing.
const B3=[
["澳大利亚","FY2025–26","oreall","矿端精矿产量",486000,"lce","E","au26","政府财年估计"],
["澳大利亚","FY2025–26","oreall","矿及精矿出口",488000,"lce","E","au26","出口超过矿端产量；库存/进口等未明"],
["澳大利亚","FY2025–26","lh","精炼氢氧化锂出口",20000,"lce","E","au26","政府财年估计；非产量"],
["澳大利亚","FY2025–26","oreall","全部锂产品出口",509000,"lce","E","au26","含精矿及锂盐，四舍五入；不等于矿端生产"],
["澳大利亚","2025全年","oreall","矿及精矿出口",4137000,"t","A","auGeo","2025自然年；不是2026财年"],
["澳大利亚","2025全年","lhmix","精炼锂产品出口",21000,"t","A","auGeo","精炼产品合计，不指定纯氢氧化锂"],
["澳大利亚","2026年9月","lh","Kwinana Q3产量（7–9月）",918,"t","A","igoQ3","季度指标，不能当作9月单月，工厂100%口径"],
["阿根廷","2026年10月","lc","国内碳酸锂处理产量",12058.1,"t","A","indec","INDEC：同比+12.6%，1–10月同比+32.4%"],
["中国","2026年1–10月","lc","国内碳酸锂产量",sum26(0,10),"t","E","ea26","东亚期货统计月值加总，调查"],
["中国","2026年10月","lc","国内碳酸锂产量",119350,"t","E","ea26","调查已公布月度值"],
["中国","2026年11月","lc","国内碳酸锂产量",124030,"t","E","ea26","11月预估，非实绩"],
["中国","2025全年","lc","国内碳酸锂产量",976000,"t","A","cn","协会统计"],
["中国","2025全年","lh","国内氢氧化锂产量",356000,"t","A","cn","协会统计"],
["中国","2026年10月","oreall","原矿进口",331200,"t","A","ore26","33.0%原矿与67.0%精矿是进口形态结构，不是本地加工比例"],
["中国","2026年10月","oreall","精矿进口",673100,"t","A","ore26","形态结构"]
];
const process3={
"澳大利亚":[["锂辉石资源 → 选矿 → 精矿","Greenbushes、Pilgangoora、Kathleen Valley；矿端持续生产。","igoQ3,plsQ3,lionQ3"],["精矿 → 本地氢氧化锂","Kwinana Q3 918吨氢氧化锂；Kemerton 12月宣布不重启。本地投料/来源份额未披露。","igoQ3,kemerton"],["精矿 → 韩国转换","PLS / POSCO光阳合资与包销，不等于实际货量。","posco"],["矿区中游加工","PLS 6月启用示范中间品设施；无规模化实际投入数据。","plsMid"]],
"中国":[["进口精矿/原矿 → 转化盐厂","精矿经焙烧、酸化、浸出等工序；硫酸锂通常是过程料。单国原料去向和损耗未披露。","ore26"],["硫酸锂 → 碳酸锂","进口中间品来自智利、津巴布韦；加工去向不能仅根据海关判断。","oct26"],["锂盐 → 国内 / 出口","2026 1–10月碳酸锂净进口，氢氧化锂亦净进口；不可反推原矿最终目的地。","oct26,mLC,mLH"]],
"智利":[["卤水 → 碳酸锂、氢氧化锂/硫酸锂","SQM与Albemarle当地转换；产品出口见申报数据，投料与丢失量未披露。","sqmQ3,lanegra,chile26"]],
"阿根廷":[["盐湖 → 碳酸锂","Cauchari-Olaroz、Eramet等盐湖项目；10月国家产量与中国到港量不能直接相减。","larQ3,eramet,indec"]],
"津巴布韦":[["硬岩 → 精矿 → 硫酸锂","Arcadia已投产硫酸锂项目；出口配额及本地化政策影响，矿区实际转换比例未核。","huayou,zimDec,oct26"]],
"马里":[["锂辉石矿 → 精矿出口","Goulamina等项目；中国10月精矿进口记录。未核本地化学转化量。","goulamina,ore26"]],
"韩国":[["进口矿/锂盐 → 本地转化","光阳合资氢氧化锂厂；加工投入、国内消耗及再出口去向未全面披露。","posco,priceKorea"]],
"日本":[["进口锂盐 → 本地使用或加工","2025碳酸锂进口申报；本地产量与消费分配未核。","priceKorea"]],
"印度尼西亚":[["海外原料 → 氢氧化锂转化","中国进口来源之一；无法凭到港推断本地加工量。","mLH,shengxin"]]
};

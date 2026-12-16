const audit43Rows=[
['尼日利亚','2026年1–10月：中国进口来源123.6万吨，占15.34%；10月精矿9.28万吨（SMM）。','有真实矿石加工项目；历史与新建处理能力非产量；不得按来源地倒推开采量。','mOre43,smmOct43,ngaAvatar,ngaDiamond'],
['南非','2026年1–10月：中国进口来源139.5万吨，占17.32%；10月原矿约16.8万吨。','贸易申报真实；本土Blesberg存在，但USGS未提供可靠产量。转口比例及逐矿来源未核。','mOre43,zaUSGS,bles43'],
['POSCO Sal de Oro','阿根廷一期25,000 t/a LiOH；二期23,000 t/a LC（2026年10月竣工，2027爬坡）。','一期过程料为磷酸锂；二期LC目标供韩国Yulchon →25,000 t/a LiOH（2027计划）。不能把上下游重复计入供应。','posco43,poscoGov43,poscoEpc43'],
['紫金 3Q','2025实际5,800 t LCE；一期已投产，技改30kt/a与二期40kt/a是计划。','2023年粗制碳酸锂系统首批340kg，不等于2026粗碳商业产量；集团2026H1 43,596 t LCE不是3Q单矿。','zijin43,zijinCrude43,zijinH43'],
['赣锋 Mariana','2026 H1 实际1,920.59吨氯化锂（Q1 600.59，Q2 1,320）；许可20,000 t/a LiCl。','盐湖浓缩卤水→General Güemes化工厂；实际跨境分国吨数未核。','mariana43'],
['Galan HMW','2026 Q3爬坡；4kt/a LCE初期目标，5.2kt/a扩建。','6% Li氯化锂浓缩液目标；Q4首销是指引，Authium协议45kt LCE/6–12年并非实际交付。','galan43,galanOff43'],
['Rio Tinto Fénix / Güemes','Güemes 4kt/a LCE氯化锂能力，含于Fénix目标40kt/a。','氯化锂可供锂金属生产；不是4kt实物LiCl。Olaroz工业级LC供Naraha历史链路，Naraha目前暂停。','rioCl43,rioClHistory43,naraha43'],
['智利 / 玻利维亚','Nova Andino承继SQM许可；YLB 2025实际2,462.1t LC，2026目标3,600t。','合资不是新增矿山；目标不是实际。','nova43,novaGov43,ylb43']
];
function audit43Panel(full=false){return panel('非洲与南美 · 2026-12-16 核查','<p>项目产量、矿石处理量、海关申报来源和产品纯度分别统计。新增项目已并入项目库、冶炼厂、资产地图、关系与贸易模块。</p><div class="r41actions">'+['尼日利亚','南非','阿根廷','智利','玻利维亚'].map(c=>'<button class="secondary" onclick="auditMap43('+esc(JSON.stringify(c))+')">'+c+' · 资产</button>').join('')+'</div>'+(full?tbl(['重点','最新核实数据/期间','口径及风险','来源'],audit43Rows.map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),source(r[3])])):'<p class="tiny">关键更正：南非进口来源≠本土矿产量；POSCO Sal de Oro二期；紫金3Q；赣锋Mariana；Galan HMW；Nova Andino。</p>'))}
function auditMap43(c){F4.zone='';F4.country=c;F4.region='全部地区';F4.type='全部类型';F4.status='全部状态';F4.product='全部产品';F4.q='';F4.selected=null;fit4();go('assets')}
function intermediate43(){return panel('粗制碳酸锂 / 氯化锂 · 产品链路与证据','<div class="note">粗制碳酸锂 Crude LC ≠ 所有工业级碳酸锂 Technical-grade LC。HS283691未按纯度拆分；不得从国家总量计算粗碳占比。氯化锂 LiCl 的实物量、溶液与LCE不是同一单位；国际HS282739为混合品类。</div><div class="r41actions"><button class="secondary" onclick="quick3(\'chloride\',\'2026年10月\',\'in\',\'t\',\'中国\')">氯化锂 · 中国海关</button><button class="secondary" onclick="quick3(\'chloride\',\'2025全年\',\'in\',\'t\',\'巴西\')">氯化锂 · 巴西历史进口</button><button class="secondary" onclick="quick3(\'crude\',\'2026年10月\',\'in\',\'t\',\'阿根廷\')">粗碳 · 单列数据缺口</button></div>'+tbl(['项目或贸易','产品/量','数据属性及期间','依据'],[
['紫金3Q','粗制碳酸锂首批340kg','A · 2023历史试产；300吨系统','zijinCrude43'],
['赣锋Mariana','氯化锂1,920.59吨','A · 2026H1项目产量；非出口','mariana43'],
['Galan HMW','氯化锂浓缩液6% Li目标','F · 2026Q3报告；4kt LCE目标','galan43'],
['Fénix → Güemes','4kt LCE/a氯化锂','设计能力；计入Fénix','rioCl43'],
['Olaroz → Naraha','技术级碳酸锂→电池级LiOH','历史链路；当前停运；非粗碳量','naraha43'],
['巴西氯化锂进口','0.318吨','A · 2025全年；NCM28273960；来源国缺失','brCl43'],
['阿根廷氯化锂产量','4,541吨','A · 2024全年历史全国数据','arCl43'],
['中国进口锂盐','0.1吨氯化锂，日本','A · 2026-10公开一行；不代表总进口','chloride']
].map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),source(r[3])]))+'<p class="tiny">未披露双边吨数不绘制有宽度的物流线，不填比例；已证实的项目供应关系在资产关系层及加工转化视图中显示。</p>')}
const oldOv43=overview;overview=function(){return audit43Panel()+oldOv43().replace('市场概览 · V4.2','市场概览 · V4.3').replace('物质流向图谱 V4.2','物质流向图谱 V4.3')};
const oldTr43=tradePage;tradePage=function(){return intermediate43()+oldTr43()+audit43Panel(true)};
const oldSup43=supply;supply=function(){return oldSup43()+audit43Panel(true)};
const oldAss43=assetPage4;assetPage4=function(){return audit43Panel()+oldAss43()};
const oldMap43=mapping;mapping=function(){return oldMap43()+intermediate43()};
render();

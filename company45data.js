/* Public-source company observations. kt = thousand metric tonnes; null = unavailable, not zero.
   Rows are distinct reporting scopes, never a summable global total. */
const S45={
 sqm:['SQM · Q3 2026 earnings release','2026-11-17','https://ir.sqm.com/system/files-encrypted/nasdaq_kms/news/2026/11/17/19-03-32/6-K_3Q2026%20Earnings%20release_eng_VF.pdf#page=3'],
 sqmp:['SQM · Q3 2026 results presentation','2026-11-17','https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/11/17/19-17-40/3Q2026_results%20presentation_short.pdf#page=5'],
 sqm25:['SQM · 2025 Form 20-F, Lithium: Competition','2026（2025年报）','https://ir.sqm.com/static-files/ea38d208-65e2-4e5a-a636-afc2e2794c27#page=56'],
 rio:['Rio Tinto · Q3 2026 operations review','2026-10','https://www.riotinto.com/en/news/releases/2026/rio-tinto-releases-third-quarter-2026-production-results'],
 riot:['Rio Tinto · Q3 production table p.10','2026-10','https://www.marketindex.com.au/data-api/api/v1/announcements/XASX%3ARIO%3A3A704011/pdf/inline/rio-tinto-releases-third-quarter-2026-production-results#page=10'],
 alb:['Albemarle · Q3 2026 results, sales table p.22','2026-11','https://s201.q4cdn.com/960975307/files/doc_earnings/2026/q3/presentation/Q32026_presentation.pdf#page=22'],
 zj:['紫金矿业 · 2026三季报','2026-10-23','https://www.zijinmining.com/upload/file/2026/10/23/064a5e4ea6744257958ea250d150aa82.pdf#page=9'],
 zj1:['紫金矿业 · 2026一季报','2026-04-27','https://www.zijinmining.com/upload/file/2026/04/21/8159c3353d9842b4b03209a7d410695f.pdf#page=7'],
 pls:['PLS · 2026 September quarterly activities','2026-10-28','https://announcements.asx.com.au/asxpdf/20261028/pdf/075vy4hpd7cv63.pdf'],
 plsm:['PLS · 2026 March quarterly activities','2026-04-24','https://www.marketindex.com.au/data-api/api/v1/announcements/XASX%3APLS%3A6A1321822/pdf/inline/march-2026-quarterly-activities-report'],
 plsj:['PLS · June 2026 quarterly activities report','2026-07-30','https://financialfilings.com/filings/pls-group-limited/interim-quarterly-report/2026/49737842/'],
 min1:['MinRes · March 2026 activities report','2026-04-30','https://www.marketindex.com.au/data-api/api/v1/announcements/XASX%3AMIN%3A6A1322978/pdf/inline/quarterly-activity-report-q3-fy26#page=6'],
 min2:['MinRes · June 2026 activities report','2026-07','https://www.mineralresources.com.au/news/company-updates/q4-fy26-quarterly-activity-report/'],
 min3:['MinRes · September 2026 activities report','2026-10','https://clients3.weblink.com.au/pdf/MIN/03151908.pdf#page=5'],
 ppls:['PLS · POSCO-Pilbara Lithium Solution Q3','2026-10-28','https://announcements.asx.com.au/asxpdf/20261028/pdf/075vy4hpd7cv63.pdf#page=5'],
 igo:['IGO · September 2026 activities report, Appendix 4','2026-10-29','https://financialfilings.com/filings/igo-limited/interim-quarterly-report/2026/74877272/'],
 igom:['IGO · March 2026 Appendix 4','2026-04','https://www.igo.com.au/site/PDF/dc4f0f43-c5fc-4422-a75f-9c84dc120b6c/March2026QuarterlyActivitiesReport#page=13'],
 tqshare:['天齐锂业 · 2026半年报转引 Project Blue Q2预测','2026-08-28','https://disc.static.szse.cn/disc/disk03/finalpage/2026-08-28/8e2a0f8d-1d4e-4676-b8a4-ac57c06021ef.PDF#page=26'],
 tq:['天齐锂业 · 2026半年报','2026-08-28','https://static.cninfo.com.cn/finalpage/2026-08-28/1225522276.PDF#page=14'],
 lar:['Lithium Argentina · Q3 2026 MD&A','2026-11','https://investors.lithium-argentina.com/static-files/416fb6fd-fb64-4ed6-af2d-b98d04dcfd60#page=5'],
 era:['Eramet · Q3 2026 operational update','2026-10-29','https://www.eramet.com/en/news/eramet-solid-operational-momentum-in-q3-and-progress-on-the-funding-plan/'],
 erat:['Eramet · Q3 2026 detailed production / sales','2026-10-29','https://markets.ft.markitdigital.com/data/announce/detail?dockey=1330-1001280553en-4J983LJPL8UDENB38VR1UT00QK'],
 eraf:['Eramet · March 2026 guidance','2026-03-26','https://www.eramet.com/wp-content/uploads/2026/03/2026-03-26-Eramet-Singapore-Australia-roadshow-March-2026.pdf#page=33'],
 salt:['盐湖股份 · 2026三季报','2026-10-30','https://static.cninfo.com.cn/finalpage/2026-10-30/1225642395.PDF#page=6'],
 zg:['藏格矿业 · 2026三季报','2026-10-17','https://static.cninfo.com.cn/finalpage/2026-10-17/1225608840.PDF#page=7'],
 gf:['赣锋锂业 · 2026半年报摘要','2026-08-29','https://disc.static.szse.cn/download/disc/disk03/finalpage/2026-08-29/213b0118-53cd-4d66-bcf8-6173dea8af66.PDF#page=5'],
 lion1:['Liontown · March 2026 quarterly results','2026-04-29','https://www.liontown.com/latest-news/march-2026-quarterly-activities-results/'],
 lion2:['Liontown · June 2026 quarterly results','2026-07-29','https://www.liontown.com/latest-news/june-2026-quarterly-results/'],
 lion3:['Liontown · September 2026 quarterly results','2026-10-28','https://www.liontown.com/latest-news/september-2026-quarterly-results/'],
 lionfy:['Liontown · FY26 full-year results','2026-08-31','https://www.liontown.com/latest-news/fy26-full-year-results/'],
 elev:['Elevra · September 2026 quarterly report, SEC exhibit','2026-10-27','https://www.sec.gov/Archives/edgar/data/1739016/000114036126041227/ef20084595_ex99-2.htm'],
 sigma:['Sigma Lithium · 3Q26 production report p.3','2026-11','https://www.marketindex.com.au/data-api/api/v1/announcements/XASX%3ASAU%3A6A1355037/pdf/inline/3q26-results#page=3'],
 world:['澳大利亚 DISR · REQ Sep 2026 表14.1','2026-10','https://www.industry.gov.au/sites/default/files/2026-10/resources-and-energy-quarterly-september-2026.pdf#page=126'],
 cn:['海证期货 · 2026年11月碳酸锂月报，供需平衡表','2026-11-27','https://notice.10jqka.com.cn/api/original/e90b75d6c2d04e3.pdf#page=28'],
 lc:['中国海关数据 / Mysteel · 2026年10月碳酸锂进口','2026-12-03','https://xny.mysteel.com/a/26120311/421E449E55503278.html'],
 lh:['中国海关数据 / Mysteel · 2026年10月氢氧化锂进口','2026-12-03','https://xny.mysteel.com/a/26120311/6CBA5E4C80235F90.html'],
 smm:['中国海关数据 / SMM · 碳酸锂、硫酸锂10月贸易','2026-11-20','https://news.smm.cn/live/detail/P2KJPA54F222UV3KUYCB4K6ZI3H7VS6LU7VF57A'],
 smm9:['中国海关数据 / SMM · 碳酸锂9月贸易','2026-10-20','https://news.smm.cn/news/104168555'],
 wits:['World Bank WITS / UN Comtrade · 中国HS283691进口','2025统计年（查询2026-12-16）','https://wits.worldbank.org/trade/comtrade/en/country/CHN/year/2025/tradeflow/Imports/partner/ALL/product/283691'],
 witsw:['World Bank WITS / UN Comtrade · 全球HS283691进口排名','2025统计年（查询2026-12-16）','https://wits.worldbank.org/trade/comtrade/en/country/ALL/year/2025/tradeflow/Imports/partner/WLD/product/283691'],
 chile:['智利 SUBREI · 第4期锂贸易研究','2026（含2025全年与2026年1–4月）','https://www.subrei.gob.cl/estudios-y-documentos/documentos/detalle-otras-fichas-y-reportes/4--informe-sobre-el-mercado-del-litio--una-perspectiva-desde-el-comercio-internacional']
};
Object.entries(S45).forEach(([k,v])=>sources['co45_'+k]=[v[0],v[1]+' · 核查 2026-12-16',v[2]]);
// company, scope, product, metric, basis, [Q1,Q2,Q3], 9M, H1, CY25, CY26 forecast [low,high], references, notes, denominator key, 9M25
const C45=[
['SQM','集团 / 全球','锂产品 LCE','销量','集团披露',[null,null,78.9],232.3,153.4,257.9,null,'sqm,sqm25','含International Lithium锂精矿折LCE；销量不等于产量或出口中国量。',null,181],
['SQM / Novandino Litio','智利 / Atacama','锂产品 LCE','销量','分部',[62.4,75.8,73.3],211.5,138.2,233.1,null,'sqm,sqmp,sqm25','分部销售，与集团销量重叠；2025年锂化学品市场份额约14%为公司估计。',null,167],
['SQM / Novandino Litio','智利 / Atacama','锂产品 LCE','产量','分部',[null,null,null],null,null,null,[280,290],'sqmp','全年产量指导；尚未核实同期实际产量。','world',null],
['SQM 国际锂业务','澳大利亚等','锂精矿 (SC6)','产量','权益',[null,null,null],null,null,null,[175,185],'sqmp','公司2026年11月产量指引，不能与锂盐量相加。',null,null],
['SQM 国际锂业务','澳大利亚等','锂精矿 (SC6)','销量','权益',[null,null,28.5],114.6,null,null,null,'sqm','以三季报正表为准；权益口径，非项目100%。',null,89.2],
['Albemarle 雅保','Energy Storage / 全球','锂产品 LCE','销量','合并业务',[53,65,56],174,118,235,null,'alb','盐及精矿合计折LCE；2025、9M按季度加总（四舍五入）。',null,172],
['Rio Tinto 力拓','集团 / 全球','锂产品 LCE','产量','权益',[null,null,13],40.3,27.3,null,[61,64],'rio,riot','Q3预计处于全年指引低端。2025比较期为3月收购Arcadium后，不是完整9个月。','world',30.4],
['Rio Tinto 力拓','集团 / 全球','碳酸锂','产量','权益',[null,null,12.2],38.4,26.2,null,null,'riot','一体化链条，不能与氢氧化锂、其他产品及集团LCE相加。',null,26.7],
['Rio Tinto 力拓','集团 / 全球','氢氧化锂','产量','权益',[null,null,5.8],16.6,10.8,null,null,'riot','同一集团权益产量；不可与集团LCE相加。',null,13.3],
['Rio Tinto 力拓','集团 / 全球','其他锂化学品 LCE','产量','权益',[null,null,1.2],3,1.8,null,null,'riot','包含其他特种锂产品（LCE）；非单独LiCl销量。',null,3.4],
['紫金矿业 Zijin','集团 / 全球','锂产品 LCE','产量','集团披露',[16.229,27.366,35.549],79.145,null,25.459,[120,120],'zj,zj1','矿产锂当量；Q1按一季报原值，与累报相差1吨为报告差异；2025全年由2025 9M与Q4加总。','world',12.205],
['Talison / 天齐 / IGO / 雅保','Greenbushes / 澳大利亚','锂精矿','产量','项目100%',[350.575,387.123,435.151],1172.849,737.698,null,null,'igo,igom,tq','矿山全部产量；天齐、IGO、雅保股东不得重复计入。',null,null],
['Mineral Resources (MinRes)','Wodgina / Mt Marion / Bald Hill · 澳大利亚','锂精矿 (SC6)','产量','权益',[127,142,166],435,269,null,null,'min1,min2,min3','SC6标准化干吨；Q2 Bald Hill重启，非各矿100%产量。',null,null],
['PLS (Pilbara Minerals)','Pilgangoora / 澳大利亚','锂精矿','产量','项目100%',[232.4,214.3,267.6],714.3,446.7,null,null,'pls,plsm','自然年季度加总；原品级实物吨，不是SC6或LCE。',null,null],
['Liontown','Kathleen Valley / 澳大利亚','锂精矿','产量','项目100%',[96,103,77.982],276.982,199,null,null,'lion1,lion2,lion3','Q1/Q2企业简报约数，9M约277 kt；干吨，不同精矿品位。',null,null],
['Elevra Lithium','North American Lithium / 加拿大','锂精矿','产量','项目100%',[null,null,54.907],null,null,null,null,'elev','Q3实际干吨；累计未在本表核实。',null,null],
['Sigma Lithium','Grota do Cirilo / 巴西','锂精矿','产量','集团披露',[null,null,7.3],66.3,59,null,null,'sigma','高品位精矿实产；未将中间品或低品位库存加入。',null,null],
['Lithium Argentina / 赣锋','Cauchari-Olaroz / 阿根廷','碳酸锂','产量','项目100%',[null,null,9.55],28.49,18.94,null,[35,40],'lar','三季报正文28,490吨（表格28.6kt为舍入/差异）；不把双方股权重复计入。','world',null],
['Eramet','Centenario-Ratones / 阿根廷','碳酸锂','产量','项目100%',[null,null,4.26],12.7,8.44,6.7,[17,20],'era,erat,eraf','全年指引为2026年3月披露；10月达到名义月产能。','world',2.79],
['Eramet','Centenario-Ratones / 阿根廷','碳酸锂','销量','项目100%',[null,4.4,4.62],12.94,8.32,null,null,'erat','Q3销量主要面向中国客户，但未披露具体中国到岸吨数。',null,1.52],
['盐湖股份','青海 / 中国','碳酸锂','产量','集团披露',[null,null,null],79.6,null,null,null,'salt','集团含蓝科锂业、五矿盐湖等；并表变更须注意同期可比性。','china',null],
['藏格矿业','察尔汗 / 中国','碳酸锂','产量','集团披露',[1.765,3.635,4.619],10.019,5.4,null,null,'zg','累计实际，公司三季报；不含另列麻米错参股项目。','china',6.021],
['藏格矿业 / 麻米错','麻米错 / 中国','碳酸锂','产量','项目100%',[null,null,10.5],10.5,null,null,null,'zg','8月投料到9月底实际累计，独立项目，注意与紫金集团统计潜在重叠。','china',null],
['POSCO / PLS','Gwangyang / 韩国','氢氧化锂','产量','项目100%',[2.73,3.561,3.558],9.849,6.291,null,null,'plsm,plsj,ppls','自然年三季度实际加总；项目100%，POSCO 82%、PLS 18%。',null,null],
['天齐锂业 / IGO','Kwinana / 澳大利亚','氢氧化锂','产量','项目100%',[3.047,.897,.918],4.862,3.944,null,null,'igo,igom','TLEA工厂100%产量；不是Covalent Kwinana工厂。',null,null],
['赣锋锂业 Ganfeng','Mariana / 阿根廷','氯化锂','产量','项目100%',[.60059,1.32,null],null,1.92059,null,null,'mariana43,gf','政府披露H1实产；盐湖—工业园一体化，不重复计数。',null,null]
];
const FY45=[
['PLS · Pilgangoora','锂精矿',879.5,'pls,plsm','FY26=2025年7月–2026年6月，前三财季665.2+Q4 214.3'],
['Talison · Greenbushes','锂精矿',1409.535,'igo,igom','FY26=2025年7月–2026年6月，前三财季1022.413+Q4 387.123'],
['Liontown · Kathleen Valley','锂精矿',391.992,'lionfy','FY26=2025年7月–2026年6月，平均5.1% Li₂O']
];
const chemShare45=[['SQM / Novandino',14],['Albemarle 雅保',12],['赣锋锂业',6],['天齐锂业',5],['Rio Tinto 力拓',4],['其他企业（差额）',59]];
const import45=[
{p:'碳酸锂',per:'2026年1–10月',total:296500,vals:[['智利',185200],['阿根廷',90800],['其他来源',20500]],src:'lc',note:'原始公告以万吨发布；主要来源与差额均为约数。同比+50.6%。'},
{p:'碳酸锂',per:'2026年10月',total:31183,vals:[['智利',21341],['阿根廷',8255],['其他来源',1587]],src:'smm',note:'海关当月实物吨；进口国为中国。'},
{p:'碳酸锂',per:'2026年9月',total:28826,vals:[['智利',18521],['阿根廷',7607],['其他来源',2698]],src:'smm9',note:'海关当月实物吨。另1–9月累计约265,000吨；未用月度占比倒推累计。'},
{p:'碳酸锂',per:'2025全年',total:242969,vals:[['智利',152551],['阿根廷',73239.7],['韩国',7419.59],['印度尼西亚',7410.13],['玻利维亚',1960.22],['其他来源',388.36]],src:'wits',note:'WITS / UN Comtrade HS283691，报告国中国（年度值可能回修）。'},
{p:'氢氧化锂',per:'2026年1–10月',total:57000,vals:[['印度尼西亚',20600],['韩国',15500],['澳大利亚',9900],['其他来源',11000]],src:'lh',note:'原始公告以万吨发布；中国进口，同比+378%。HS 282520口径，含氧化锂及氢氧化锂。'},
{p:'氢氧化锂',per:'2026年10月',total:4547.41,vals:[['澳大利亚',2104.72],['印度尼西亚',1737.24],['韩国',585.41],['其他来源',120.04]],src:'lh',note:'HS282520，以公布的实物吨计。'},
{p:'硫酸锂',per:'2026年10月',total:18218,vals:[['智利',16100],['津巴布韦',2118]],src:'smm',note:'2026年1–10月累计141,900吨；仅10月已核实来源国拆分，不用月数据外推累计。'}
];
const tradeFirms45=[
['智利','SQM / Novandino','碳酸锂、氢氧化锂','9M全球分部锂产品销量 211,500 t；2025年亚洲及其他地区收入占95%。','sqm,sqm25','未披露2026年中国分品类报关吨数'],
['智利','Albemarle 雅保','碳酸锂','全球Energy Storage 9M销量约174,000 t LCE，包含精矿及其他锂盐。','alb','未披露中国LC进口吨数'],
['阿根廷','Rio Tinto 力拓','碳酸锂、氯化锂','9M集团碳酸锂权益产量38,400 t，含全球业务。','riot','未披露对华LC到岸吨数'],
['阿根廷','Lithium Argentina / 赣锋','碳酸锂','Cauchari-Olaroz 9M项目产量28,490 t（100%）。','lar,gf','实际赴华出口量未核实'],
['阿根廷','Eramet','碳酸锂','Q3全球销量4,620 t，公告说明主要售往中国客户。','erat','中国专属数量未披露；并非全部4,620 t'],
['韩国','POSCO / PLS','氢氧化锂','Q3全球销量3,376 t，目的地包括中国、欧洲、韩国及日本。','ppls','未披露中国专属吨数'],
['阿根廷','赣锋 / Mariana','氯化锂','H1项目产量1,920.59 t；并不证明全部出口中国。','mariana43','跨境数量未核实']
];

/* V4: site/tenement coordinates, independent from commercial data. WGS84 display. */
const G4={};let g4seq=0;
function geo4(n,lat,lon,region,precision,url,date,issuer){let k='assetgeo'+g4seq++;sources[k]=[issuer+' · '+n+' 地理位置',date,url];G4[n]={lat,lon,region,precision,k};}
const ml4=(country,name)=>'https://minerallink.org/explore?country='+country+'&mine='+name;
geo4('Greenbushes',-33.856,116.067,'西澳州','矿区代表点',ml4('AUS','greenbushes-lithium-mine'),'2026-10-02','MineralLink / Geoscience Australia');
geo4('Pilgangoora',-21.072,118.895,'西澳州 · Pilbara','矿区代表点',ml4('AUS','pilgangoora-lithium-tantalum-operation'),'未标注','MineralLink / Geoscience Australia');
geo4('Kathleen Valley',-27.469,120.558,'西澳州','矿区代表点',ml4('AUS','kathleen-valley-lithium-operation'),'未标注','MineralLink / Geoscience Australia');
geo4('Mt Marion',-31.0738,121.4611,'西澳州','矿区近似点','https://en.wikipedia.org/wiki/Lithium_mining_in_Australia','未标注','公开矿业地理目录（次级）');
geo4('Wodgina',-21.1903,118.6736,'西澳州 · Pilbara','矿区坐标，DMS转换','https://www.sec.gov/Archives/edgar/data/915913/000091591323000025/alb-20211231.htm','2023','Albemarle / SEC');
geo4('Bald Hill',-31.52028,122.18028,'西澳州','矿区近似点','https://www.mindat.org/feature-8237408.html','未标注','Mindat 地质目录');
geo4('Finniss',-12.6667,130.7775,'北领地','矿区近似点','https://en.wikipedia.org/wiki/Lithium_mining_in_Australia','未标注','公开矿业地理目录（次级）');
geo4('Colina',-16.1167,-42.1167,'Minas Gerais','项目代表点','https://api.investi.com.au/api/announcements/lrs/3ee6ea8c-3f2.pdf#page=13','2023-09-28','Latin Resources PEA');
geo4('Grota do Cirilo',-16.736,-41.905,'Minas Gerais','矿区代表点',ml4('BRA','grota-do-cirilo-lithium-mine'),'未标注','MineralLink');
geo4('Mibra',-21.085,-44.59,'Minas Gerais','矿区代表点','https://sistemas.meioambiente.mg.gov.br/consulta-intervencao/uploads/102023/19459_rWxUkyeIb4_iTZ8n3MyE.pdf#page=6','2023','Minas Gerais 环境文件');
geo4('Salar de Atacama',-23.496314,-68.298028,'Antofagasta','SQM 矿区营地，非整个盐湖中心','https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2025/04/08/1-15-16/MEMORIA%20SQM%202024_eng.pdf#page=115','2025-04-08','SQM 年报');
geo4('Kachi',-26.455833,-67.55,'Catamarca','矿床代表点','https://repositorio.segemar.gob.ar/bitstream/handle/308849217/4556/Base%20de%20datos%20de%20yacimientos%20de%20la%20Rep%C3%BAblica%20Argentina.%20Informe%20anual%202024.pdf?isAllowed=y&sequence=1#page=72','2024年报告','SEGEMAR');
geo4('Olaroz',-23.47194,-66.7275,'Jujuy','矿床代表点','https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp24372.html','2026-07-13','SEGEMAR');
geo4('Fénix',-25.45138,-67.08361,'Catamarca','矿床代表点','https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp11290.html','2026-07-13','SEGEMAR');
geo4('Sal de Vida',-25.40936,-66.912425,'Catamarca','项目代表点','https://minedocs.com/27/Sal-de-Vida-TRS-11152023_compressed.pdf#page=55','2023-11-15','项目技术报告');
geo4('Rincón',-24.07611,-67.09583,'Salta','矿床代表点','https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp24576.html','2026-12-09','SEGEMAR');
geo4('Cauchari-Olaroz',-23.6917,-66.7083,'Jujuy','20-F 矿权范围中点，非厂界','https://www.sec.gov/Archives/edgar/data/1440972/000119312526118478/lar-20251231.htm','2026','Lithium Argentina / SEC');
geo4('Centenario-Ratones',-25.08194,-66.80666,'Salta','项目营地代表点','https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp25895.html','2026-07-13','SEGEMAR');
geo4('Bikita',-19.955,31.431,'Masvingo','矿区近似点',ml4('ZWE','zwe-bikita'),'未标注','MineralLink');
geo4('Arcadia',-17.776,31.409,'Mashonaland East','矿区代表点',ml4('ZWE','zwe-arcadia'),'未标注','MineralLink');
geo4('Sabi Star 萨比星',-19.1984,31.96572,'Manicaland','矿区近似点','https://mapcarta.com/W1265094926','未标注','OpenStreetMap / Mapcarta');
geo4('Kamativi 卡玛蒂维',-18.3156,27.0573,'Matabeleland North','矿区近似点','https://africamining.chinaglobalsouth.com/projects/kamativi-lithium','未标注','Africa Mining database');
geo4('Goulamina',11.34949,-7.9723,'Bougouni','矿区近似点','https://mapcarta.com/W1293081288','未标注','OpenStreetMap / Mapcarta');
geo4('Ewoyaa',5.240,-1.053,'Central Region','项目近似点',ml4('GHA','ewoyaa-lithium-project'),'未标注','MineralLink');
geo4('Whabouchi',51.680,-75.853,'Québec','矿区代表点（技术报告换算）',ml4('CAN','whabouchi-lithium-project'),'未标注','MineralLink / SEC 技术报告');
geo4('Thacker Pass',41.69794,-118.06485,'Nevada','矿区代表点','https://sec.nv.gov/uploads/Appeal-Lithium-Nevada-0622/Exhibit_6_-_Process_Fluid_Management_Plan_-_February_2021_Update_D2.pdf#page=6','2021-02','Nevada 政府许可文件');
geo4('South West Arkansas',33.2843,-93.5135,'Arkansas','项目代表点','https://www.costmine.com/wp-content/uploads/2023/11/South-West-Lithium-Project.pdf#page=31','2023-11','项目 PEA');
geo4('枧下窝 Jianxiawo',28.6131,114.9667,'江西 · 宜春','环评矿权坐标范围中点','https://finance.sina.com.cn/cj/2026-10-30/doc-iniwzazv4598854.shtml','2026-10-30','环评批复公开转载');
geo4('察尔汗 Qarhan',36,96,'青海','盐湖矿区粗略代表点（整度精度，不是厂址）',ml4('CHN','qarhan-salt-lake-lithium'),'未标注','MineralLink / USGS');
geo4('一里坪 Yiliping',37.98083,93.17889,'青海','盐湖矿床点','https://www.mindat.org/maps.php?id=262055','未标注','Mindat 地质目录');
geo4('扎布耶 Zabuye',31.399,84.134,'西藏','盐湖范围中心','https://www.mdpi.com/2297-8739/12/2/54','2025','地学论文');
geo4('Galaxy / James Bay',52.24,-77.07,'Québec','项目代表点','https://gq.mines.gouv.qc.ca/documents/EXAMINE/GM71028/GM71028RAP001.pdf#page=9','2018','Québec 政府地质报告');
geo4('North American Lithium（NAL）',48.40667,-77.83056,'Québec','矿区代表点','https://www.sec.gov/Archives/edgar/data/1739016/000114036126036060/ef20081740_ex99-1.htm','2026-08-14','SEC 技术报告');
geo4('PPG（Pozuelos–Pastos Grandes）',-24.578889,-66.707222,'Salta','合并项目代表点','https://www.sec.gov/Archives/edgar/data/1440972/000119312526118478/lar-20251231.htm','2026','Lithium Argentina / SEC');
geo4('SQM Lithium Chemical Plant',-23.6414,-70.2593,'Antofagasta · Salar del Carmen','厂区近似点',ml4('CHL','sqm-salar-del-carmen-lithium-plant'),'未标注','MineralLink / USGS');
geo4('Kwinana',-32.21468,115.77858,'西澳州 · Kwinana','天齐厂区近似点','https://commons.wikimedia.org/wiki/Category%3AKwinana_Lithium_Plant','未标注','Wikimedia 厂区位置');
geo4('Kemerton',-33.204714,115.764511,'西澳州 · Kemerton','厂区位置','https://www.albemarle.com/sites/default/files/2026-02/albemarle-cdp-corporate-questionnaires-2025.pdf#page=185','2026-02','Albemarle CDP');
geo4('Bécancour',46.358699,-72.393629,'Québec','拟建厂区环境报告点','https://nemaskalithium.com/wp-content/uploads/2025/05/nli-ees-vol-3-annexes-a-b-c-et-d-ed-oct-2023.pdf#page=122','2023-10','Nemaska 环评');
geo4('La Negra',-23.75564,-70.31026,'Antofagasta','厂区坐标','https://www.sec.gov/Archives/edgar/data/915913/000091591326000053/albemarlecorp_10kx2026xars.pdf#page=46','2026','Albemarle / SEC');
function news4(k,name,date,url){sources[k]=[name,date,url]}
news4('covalent4','Covalent Lithium · Our Business','未标注','https://www.covalentlithium.com/about/our-business');
news4('covalentPerm4','WA EPA · Covalent refinery','2026-08-23','https://www.epa.wa.gov.au/proposals/covalent-lithium-hydroxide-refinery');
news4('silver4','US BLM · Silver Peak expansion','2026-02-27','https://edit.blm.gov/press-release/blm-approves-silver-peak-lithium-mine-expansion');
news4('albAt4','Albemarle · SEC Annual report','2026','https://www.sec.gov/Archives/edgar/data/915913/000091591326000053/albemarlecorp_10kx2026xars.pdf#page=46');
news4('keliber4','Finland Government · Keliber ramp-up','2026-05-04','https://valtioneuvosto.fi/en/-/state-to-inject-eur-40-million-in-capital-into-finnish-minerals-group-for-ramp-up-of-keliber-lithium-project?languageId=en_US');
news4('keliberH4','Sibanye-Stillwater · H1 2026 results','2026-09-01','https://thevault.exchange/?get_group_doc=245%2F1788250073-ssw-H12026-results-presentation-2026-sep-01.pdf#page=24');
news4('swa4','Standard Lithium · SW Arkansas project','未标注','https://www.standardlithium.com/projects/smackover/arkansas/');
news4('tlea4','Austrade · Critical Minerals Prospectus','2026-03','https://international.austrade.gov.au/content/dam/austrade-assets/international/documents/reports/critical-minerals/australian-critical-minerals-prospectus-march-2026.pdf#page=73');
projects.push(['Mount Holland','Covalent Lithium / Wesfarmers / SQM','澳大利亚','锂辉石','生产','—','锂精矿','Covalent 一体化链；Kwinana化工厂2025年首次生产氢氧化锂。单矿2026产量未披露。','covalent4']);
projects.push(['Silver Peak','Albemarle','美国','盐湖卤水','生产','—','锂盐','2026-02-27 BLM 批准扩建；未将许可规模视为实际产量。','silver4']);
projects.push(['Salar de Atacama · Albemarle','Albemarle','智利','盐湖卤水','生产','—','浓缩锂卤水','与SQM矿区为不同运营资产；原料加工于La Negra。','albAt4']);
refineries.push(['Covalent Kwinana','Covalent Lithium / Wesfarmers / SQM','澳大利亚','Mount Holland精矿','氢氧化锂','重启/爬坡','5万吨/年（设计）','2025年首产；2026年环保许可资料；未披露单厂实际年产量。','covalent4,covalentPerm4']);
refineries.push(['Keliber Kokkola','Keliber / Sibanye-Stillwater','芬兰','锂辉石精矿','氢氧化锂','重启/爬坡','1.5万吨/年（设计）','2026政府资金支持爬坡；商业产量待核。','keliber4,keliberH4']);
geo4('Mount Holland',-32.10194,119.76833,'西澳州 · Goldfields','矿区坐标','https://www.sec.gov/Archives/edgar/data/909037/000090903725000012/exhibit965-technicalrepo.htm','2025','Wesfarmers/SQM 技术报告 SEC');
geo4('Silver Peak',37.767,-117.583,'Nevada','矿区代表点',ml4('USA','silver-peak-lithium-operation'),'未标注','MineralLink / USGS');
geo4('Salar de Atacama · Albemarle',-23.64209,-68.32509,'Antofagasta','Albemarle 项目坐标','https://www.sec.gov/Archives/edgar/data/915913/000091591326000053/albemarlecorp_10kx2026xars.pdf#page=46','2026','Albemarle / SEC');
geo4('Covalent Kwinana',-32.22,115.77,'西澳州 · Kwinana','SQM 报告厂区近似点（两位小数）','https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2025/06/12/2-37-42/MEMORIA%20SQM%202024_eng.pdf#page=116','2025-06-12','SQM 年报');
function utm4(e,n,z){const a=6378137,ec=.00669438,k=.9996,x=e-500000,M=n/k,mu=M/(a*(1-ec/4-3*ec**2/64-5*ec**3/256)),e1=(1-Math.sqrt(1-ec))/(1+Math.sqrt(1-ec)),s=Math.sin,c=Math.cos,t=Math.tan,phi=mu+(3*e1/2-27*e1**3/32)*s(2*mu)+(21*e1**2/16-55*e1**4/32)*s(4*mu)+151*e1**3/96*s(6*mu)+1097*e1**4/512*s(8*mu),ep=ec/(1-ec),N=a/Math.sqrt(1-ec*s(phi)**2),T=t(phi)**2,C=ep*c(phi)**2,R=a*(1-ec)/(1-ec*s(phi)**2)**1.5,D=x/(N*k),lat=phi-N*t(phi)/R*(D**2/2-(5+3*T+10*C-4*C*C-9*ep)*D**4/24+(61+90*T+298*C+45*T*T-252*ep-3*C*C)*D**6/720),lon=z*6-183+(D-(1+2*T+C)*D**3/6+(5-2*C+28*T-3*C*C+8*ep+24*T*T)*D**5/120)/c(phi)*180/Math.PI;return [lat*180/Math.PI,lon]}
const kelTR4='https://www.sec.gov/Archives/edgar/data/1786909/000178690924000016/exhibit968-technicalrepo.htm';
geo4('Keliber',...utm4(341875,7063218,35),'Central Ostrobothnia · Syväjärvi','矿区代表点（ETRS-TM35FIN 转换）',kelTR4,'2024','Sibanye-Stillwater SEC 技术报告');
geo4('Keliber Kokkola',...utm4(306020,7086600,35),'Central Ostrobothnia · Kokkola','厂区代表点（ETRS-TM35FIN 转换）',kelTR4,'2024','Sibanye-Stillwater SEC 技术报告');
geo4('Lionheart / Upper Rhine',...utm4(435916,5448130,32),'Rhineland-Palatinate · Landau','Landau South 矿权代表点（UTM转换）','https://www.marketindex.com.au/data-api/api/v1/announcements/XASX%3AVUL%3A6A1171152/pdf/inline/update-of-zero-carbon-lithium-project-resources#page=36','2023','Vulcan 资源公告');
upP('Keliber','重启/爬坡',null,'2026 H1企业报告：矿端开始爬坡，首批精矿进展见9月披露；实际全年产量待核。','keliberH4,keliber4');
upP('South West Arkansas','开发','22,500吨/年 电池级碳酸锂（规划）','FEED/DFS完成；Standard 55%、Equinor 45%；未投产。','standard,swa4');
upR('Kwinana','生产','24,000吨/年 氢氧化锂（设计）','2026 Q3 实际918吨，100%工厂口径；产能非实际。','igoQ3,tlea4');
const cap4={'Kachi':[25000,'F · 一期目标'],'Sal de Vida':[15000,'F · 一期目标'],'Cauchari-Olaroz':[40000,'设计 · 一期'],'Centenario-Ratones':[24000,'设计 · 碳酸锂'],'Thacker Pass':[40000,'F · 一期碳酸锂'],'South West Arkansas':[22500,'F · 碳酸锂'],'PPG（Pozuelos–Pastos Grandes）':[150000,'F · 三期目标'],'SQM Lithium Chemical Plant':[210000,'历史设计 · 碳酸锂'],'Kathleen Valley':[780000*.054*2.473,'F/E · FY30 SC5.4理论LCE，非回收产量']};
const pair4={'Fénix':'Fénix','Sal de Vida':'Sal de Vida','Olaroz':'Olaroz','Centenario-Ratones':'Centenario-Ratones','Cauchari-Olaroz':'Cauchari-Olaroz','Kachi plant':'Kachi','Arcadia ATZ':'Arcadia','Pilgangoora mid-stream demonstration':'Pilgangoora','扎布耶二期':'扎布耶 Zabuye'};
const rel4=[
['Greenbushes','Kwinana','股权','TLEA 持 Talison 51%，Kwinana 为TLEA旗下工厂；共同股权主体，非资产间直接持股','talison,igoQ3'],
['Greenbushes','Kwinana','原料供应','精矿供应/矿冶一体化；不代表已核实期间吨数','talison,igo'],
['Greenbushes','Kemerton','股权','Albemarle 持 Talison 49%；Kemerton 为其工厂；不是资产间直接持股','talison,kemerton'],
['Greenbushes','Kemerton','原料供应','原设计精矿来源；工厂暂停，不代表当前发运','kemerton,talison'],
['Pilgangoora','光阳 Gwangyang','股权','PLS持合资工厂18%（2024披露）','posco'],
['Pilgangoora','光阳 Gwangyang','包销','合资安排及长协供应，精确实际流量未披露','posco'],
['Pilgangoora','Ronbay 容百科技','包销','中试中间品包销，非商业大规模流量','plsMid'],
['Kathleen Valley','Canmax 天华新能','包销','2027及2028年各15万湿吨/年（未来约定）','offtake'],
['Kachi','Lilac Solutions','技术合作','DLE技术合作；非厂区间物流','lake3'],
['Kachi','Lilac Solutions','股权','Lilac 20%、Lake 80%（企业披露）','lake3'],
['Whabouchi','Bécancour','原料供应','规划精矿至氢氧化锂工厂，未等同实际发运','nemaska'],
['Whabouchi','Bécancour','股权','Nemaska 共同项目（Rio 53.9%、Québec 46.1%）','nemaska'],
['Mibra','Bitterfeld','股权','AMG集团布局；不表示实际物理物流','amg,amgcap'],
['Bikita','江西中矿锂业','原料供应','集团原料保障；未确认逐批发运量','sinomine'],
['Arcadia','Arcadia ATZ','原料供应','同一矿区本地硫酸锂化学转化；共用地图代表点','huayou'],
['Kamativi 卡玛蒂维','雅化锂业基地','原料供应','历史企业披露精矿主要供自有工厂；最新逐厂流量未披露','yahua'],
['Mount Holland','Covalent Kwinana','原料供应','Covalent一体化采选与化工转化，同集团矿至厂链路','covalent4'],
['Mount Holland','Covalent Kwinana','股权','Wesfarmers / SQM共同合资布局，不表示资产间直接持股','covalent4'],
['Salar de Atacama','SQM Lithium Chemical Plant','原料供应','卤水浓缩液进入Salar del Carmen化工厂','sqm'],
['Salar de Atacama · Albemarle','La Negra','原料供应','Albemarle卤水至La Negra加工','albAt4'],
['Keliber','Keliber Kokkola','原料供应','Keliber矿至氢氧化锂厂项目规划；实际流量待核','keliber4,keliberH4'],
['South West Arkansas','Equinor','股权','Standard 55% / Equinor 45% 项目合作','swa4'],
];
news4('kwPermit4','Western Australia DWER · Tianqi Train 1 许可证','2026-03-03','https://www.der.wa.gov.au/component/k2/item/download/20520_04f8914b079370e340a12801a85185b7#page=1');
geo4('Kwinana',...utm4((384700.88576+385141.82450)/2,(6435278.93170+6434777.71003)/2-10000000,50),'西澳州 · Kwinana','政府许可厂界范围中点（GDA2020 MGA50转换）','https://www.der.wa.gov.au/component/k2/item/download/20520_04f8914b079370e340a12801a85185b7#page=23','2026-03-03','Western Australia DWER');
upR('Kwinana','生产','24,000干吨/年 电池级氢氧化锂一水合物（Train 1许可设计）','2026-03-03政府许可设计24,000干吨/年；2026 Q3 实际918吨，100%厂区口径；产能非实际。','igoQ3,kwPermit4,tlea4');
cap4.Kwinana=[24000*0.8804,'E · 许可设计 LiOH·H₂O × 0.8804 换算LCE'];
geo4('Bitterfeld',51.625,12.306,'Saxony-Anhalt · Bitterfeld-Wolfen','化工园区代表点（厂界坐标尚待核）',ml4('DEU','amg-lithium-bitterfeld'),'2026-10-02（坐标核查日）','MineralLink / 化工园区地理目录');
news4('amgISO4','AMG Lithium · ISO14001 厂址及电池级产品范围','2026','https://amglithium.com/fileadmin/lithium/downloads/Certificate_DE016037V2_14001_AMG_EN.pdf#page=2');
upR('Bitterfeld','重启/爬坡','2万吨/年（一期模块，电池级氢氧化锂）','厂址 Liebigstraße 10, Bitterfeld；2026证书确认电池级锂产品制造；合格产品及商业产量需区分。','amg,amgcap,amgISO4');
news4('poscoISO4','POSCO-Pilbara Lithium Solution · ISO9001 厂址','2024-07-28','https://www.poscolithium.com/img_up/shop_pds/appkorea247/contents/myboard/myboard2/iso9001.pdf#page=1');
upR('光阳 Gwangyang','重启/爬坡',null,'2024年两线竣工；实际厂址 55 Yulchon poscomirae-ro, Gwangyang；独立坐标及最新单厂产量待核。','posco,poscoISO4');

const pipeline53=['Sal de Vida','Thacker Pass','Kachi','South West Arkansas'].map(n=>assets4.find(a=>a.name===n)).filter(Boolean)
const base53=analysis
nav.querySelector('[data-page="analysis"] span').textContent='供应与成本实验室'
const cost53=[['Wodgina',317,738],['Mt Marion',242,847]]
const param53=(id,title,v,min,max,step=1)=>`<label>${title}<input type="number" id="l53${id}" value="${v}" min="${min}" max="${max}" step="${step}" oninput="calc53()"></label>`
function lab53(){return `<div class="work52 lab53"><h1>供应与成本实验室</h1>
<div class="controls52">${btn52('供应冲击',"by5('shock53').scrollIntoView()",true)}${btn52('项目进度',"by5('pipe53').scrollIntoView()")}${btn52('矿山成本曲线',"by5('cost53').scrollIntoView()")}${btn52('更多计算工具',"by5('old53').scrollIntoView()")}</div>
<section class="panel" id="shock53"><h2>新增产能能转化为多少供应？</h2><p>以目标年为一个自然年。选择项目会带入目标规模，月份、利用率和基准均为可调整假设，不代表企业指引。</p>
<div class="controls52"><label>目标规模来源<select id="pick53" onchange="preset53(this.value)"><option value="-1">自定义情景</option>${pipeline53.map((a,i)=>'<option value="'+i+'">'+esc(a.name)+'</option>').join('')}</select></label>
${param53('cap','年产能 · 吨 LCE',100000,0,1e8)}${param53('start','计划投产月',7,1,12)}${param53('delay','延期月数',0,0,60)}${param53('rate','运行期平均利用率 %',60,0,100,0.1)}${param53('base','不含项目的年供应 · 吨 LCE',1800000,1,1e9)}</div>
<div id="out53" aria-live="polite"></div><p>当年贡献＝年产能 × 当年运行月数 ÷ 12 × 利用率。按月初投产，延期跨年则当年为零。占比以不含项目的基准为分母，不等于市场份额。</p></section>
<section class="panel" id="pipe53"><div class="line5"><h2>潜在供应 · 项目进度</h2>${btn52('查看公告时间线',"open52(-1,'',2)")}</div><p>选取有明确目标规模的项目。爬坡、建设与开发阶段分列，目标规模并非当年增量，不合计为全球新增供应。</p>
${tbl(['项目 / 国家','最新已知阶段','目标吨 LCE / 年','进展与依据','情景分析'],pipeline53.map((a,i)=>[btn52(a.name,"asset5('"+a.id+"')")+'<br>'+esc(a.country),tag(a.status),fmt(cap4[a.name][0],0)+'<br>'+esc(cap4[a.name][1]),esc(a.note)+'<br>'+source(a.src),btn52('代入规模',"preset53("+i+");by5('shock53').scrollIntoView()")]),true)}</section>
<section class="panel" id="cost53"><h2>锂辉石精矿成本曲线 · 西澳双矿样本</h2><p>MinRes FY26（截至 2026 年 6 月）实际披露 · 高度为 FOB 成本，宽度为 MinRes 权益销量，均按 SC6 折算。不是全球成本曲线。</p>
<div class="curve53">${cost53.map(([name,v,c],i)=>`<div style="width:${100*v/559}%;height:${100*c/1000}%;background:${i?'#1b7965':'#10463d'}"><b>${name}</b><strong>A$ ${c}</strong>千干吨销量 · ${v}</div>`).join('')}<i id="line53"></i></div>
<div class="line5"><span>0</span><span>累计销量 · 千干吨 SC6</span><span>559</span></div>
<div class="controls52">${param53('price','假设 FOB 售价 · 澳元 / 干吨 SC6',800,0,1000)}</div><div id="spread53"></div>
<p>价差＝假设同口径售价减 FOB 成本，不是净利润。销量加权成本约 A$ ${fmt((317*738+242*847)/559,1)} / 干吨。<a href="https://www.mineralresources.com.au/news/company-updates/q4-fy26-quarterly-activity-report/" target="_blank" rel="noopener">MinRes 季报 · 2026-07-29</a> · 核查 2026-12-16</p></section>
<div id="old53"></div></div>`}
function preset53(i){by5('pick53').value=i;by5('l53cap').value=i<0?100000:cap4[pipeline53[i].name][0];calc53()}
function calc53(){
const get=k=>by5('l53'+k),p=get('price').valueAsNumber
by5('line53').style.bottom=(p>=0&&p<=1000?p/10:0)+'%'
by5('spread53').textContent=p>=0&&p<=1000?cost53.map(([n,v,c])=>n+'：'+(p>c?'+':'')+fmt(p-c,1)+' 澳元 / 干吨').join('　'):'请输入 0–1000 澳元的图内价格'
let fields=['cap','start','delay','rate','base'].map(get),out=by5('out53')
if(fields.some(x=>!x.value||!x.validity.valid)){out.textContent='请检查输入：投产月 1–12，延期 0–60 个月，利用率 0–100%，基准须大于零。';return}
let [cap,start,delay,rate,base]=fields.map(x=>x.valueAsNumber),months=Math.max(0,13-start-delay),q=cap*months/12*rate/100
out.innerHTML='<div class="numbers52">'+[[months,'当年运行月数'],[fmt(q,0),'新增吨 LCE'],[fmt(q/base*100,3)+'%','相当于基准'],[fmt(cap*rate/100*(13-start)/12-q,0),'延期少供吨数']].map(([n,t])=>'<span><strong>'+n+'</strong>'+t+'</span>').join('')+'</div><h3>运行期利用率敏感性 · 吨 LCE</h3>'+[-15,0,15].map(d=>{let r=Math.max(0,Math.min(100,rate+d));return '<div class="bar52"><span>'+['低','基准','高'][d/15+1]+' · '+fmt(r,1)+'%</span><i><b style="width:'+months*r/12+'%"></b></i>'+fmt(cap*months*r/1200,0)+'</div>'}).join('')
}
analysis=()=>lab53()+base53()
const render53=render
render=function(){render53();if(page==='analysis'){by5('crumb').textContent='供应与成本实验室';by5('l53cap').addEventListener('input',()=>by5('pick53').value=-1);calc53()}}
document.head.insertAdjacentHTML('beforeend',`<style>.lab53 section,#old53{scroll-margin-top:88px}.lab53 input{width:165px;border:1px solid #cadcd6;border-radius:7px;font:inherit;font-size:16px;padding:8px;color:#113f35}.lab53 .bar52{grid-template-columns:8em 1fr 6em}.curve53{height:260px;background:repeating-linear-gradient(#edf3ef 0 1px,transparent 1px 20%);position:relative;display:flex;align-items:end;margin-top:20px}.curve53 div{display:flex;flex-direction:column;justify-content:end;padding:18px;color:white;font-size:14px}.curve53 strong{font-size:26px}.curve53 i{position:absolute;width:100%;border-top:3px dashed #edae55}.lab53 .numbers52 strong{overflow-wrap:anywhere}@media(max-width:720px){.lab53 .numbers52{grid-template-columns:1fr 1fr}.lab53 input{width:100%}.curve53 div{padding:8px;font-size:12px}.curve53 strong{font-size:18px}.lab53 .bar52{font-size:13px}}</style>`)
if(page==='analysis')render()

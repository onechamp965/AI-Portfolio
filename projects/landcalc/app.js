const $ = id => document.getElementById(id);
const fields = ['name','price','buyCost','repair','deposit','rent','vacancy','upkeep','tax','loan','rate','term'];
const storageKey = 'landcalc-v1';
const number = id => Math.max(0, Number($(id).value) || 0);
const money = value => {
  if (!Number.isFinite(value)) return '—';
  const sign = value < 0 ? '−' : '';
  const absolute = Math.abs(value);
  if (absolute >= 10000) return `${sign}${(absolute / 10000).toFixed(2)}억`;
  return `${sign}${Math.round(absolute).toLocaleString('ko-KR')}만`;
};
const pct = value => Number.isFinite(value) ? `${value.toFixed(2)}%` : '—';

function readForm() {
  const data=Object.fromEntries(fields.map(id => [id, id === 'name' ? $(id).value.trim() : number(id)]));
  data.vacancy=Math.min(100,data.vacancy);
  data.rate=Math.min(30,data.rate);
  data.term=Math.min(50,Math.max(1,data.term));
  return data;
}
function calculate(deal, overrides = {}) {
  const x = {...deal, ...overrides};
  const totalCost = x.price + x.buyCost + x.repair;
  const equity = totalCost - x.loan - x.deposit;
  const grossRent = x.rent * 12;
  const effectiveRent = grossRent * (1 - x.vacancy / 100);
  const operatingCost = x.upkeep * 12 + x.tax;
  const noi = effectiveRent - operatingCost;
  const months = Math.max(1, x.term * 12);
  const monthlyRate = x.rate / 1200;
  const payment = x.loan <= 0 ? 0 : monthlyRate === 0 ? x.loan / months : x.loan * monthlyRate * (1 + monthlyRate) ** months / ((1 + monthlyRate) ** months - 1);
  const annualDebt = payment * 12;
  const monthlyCash = noi / 12 - payment;
  return {equity,totalCost,noi,payment,annualDebt,monthlyCash,cashYield:equity>0?monthlyCash*12/equity*100:NaN,capRate:totalCost>0?noi/totalCost*100:NaN,dscr:annualDebt>0?noi/annualDebt:NaN,breakEven:grossRent>0?1-operatingCost/grossRent-annualDebt/grossRent:NaN};
}
function storeDraft() {
  try { localStorage.setItem(storageKey, JSON.stringify({draft:readForm(),saved:JSON.parse(localStorage.getItem(storageKey)||'{}').saved||[]})); } catch {}
}
function render() {
  const d = readForm(), m = calculate(d);
  $('resultName').textContent = d.name || '이름 없는 매물';
  $('equity').textContent = money(m.equity);
  $('cashflow').textContent = `${money(m.monthlyCash)} / 월`;
  $('cashflow').classList.toggle('negative',m.monthlyCash<0);
  $('cashYield').textContent = pct(m.cashYield);
  $('cashYield').classList.toggle('negative',m.cashYield<0);
  $('capRate').textContent = pct(m.capRate);
  $('dscr').textContent = Number.isFinite(m.dscr) ? `${m.dscr.toFixed(2)}x` : '대출 없음';
  $('breakEven').textContent = pct(m.breakEven*100);
  const cases = [
    ['금리 +1%p',calculate(d,{rate:d.rate+1})],
    ['금리 −1%p',calculate(d,{rate:Math.max(0,d.rate-1)})],
    ['월세 −10%',calculate(d,{rent:d.rent*.9})],
    ['공실률 +5%p',calculate(d,{vacancy:Math.min(100,d.vacancy+5)})],
  ];
  $('scenarios').replaceChildren(...cases.map(([label,result])=>{
    const row=document.createElement('div');row.className='scenario-row';
    const title=document.createElement('span');title.textContent=label;
    const value=document.createElement('strong');value.textContent=`${money(result.monthlyCash)} / 월`;
    value.className=result.monthlyCash<0?'negative':'';row.append(title,value);return row;
  }));
  storeDraft();
}
function getSaved(){try{return JSON.parse(localStorage.getItem(storageKey)||'{}').saved||[]}catch{return[]}}
function setSaved(saved){localStorage.setItem(storageKey,JSON.stringify({draft:readForm(),saved}));renderSaved()}
function renderSaved(){
  const saved=getSaved();$('savedCount').textContent=saved.length;
  const list=$('savedDeals');list.replaceChildren();
  if(!saved.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='분석을 저장하면 여기서 조건을 비교할 수 있어요.';list.append(empty);return}
  for(const [index,deal] of saved.entries()){
    const result=calculate(deal),row=document.createElement('article');row.className='saved-row';
    const info=document.createElement('div'),name=document.createElement('strong'),summary=document.createElement('small');
    name.textContent=deal.name||'이름 없는 매물';summary.textContent=`자기자본 ${money(result.equity)} · 월 ${money(result.monthlyCash)} · 수익률 ${pct(result.cashYield)}`;
    info.append(name,summary);
    const actions=document.createElement('div');actions.className='saved-actions';
    const load=document.createElement('button');load.textContent='불러오기';load.onclick=()=>{for(const id of fields)$(id).value=deal[id]??'';render();window.scrollTo({top:0,behavior:'smooth'})};
    const remove=document.createElement('button');remove.textContent='삭제';remove.setAttribute('aria-label',`${deal.name} 삭제`);remove.onclick=()=>setSaved(getSaved().filter((_,i)=>i!==index));
    actions.append(load,remove);row.append(info,actions);list.append(row);
  }
}
$('dealForm').addEventListener('input',render);
$('dealForm').addEventListener('submit',event=>{
  event.preventDefault();const deal=readForm();if(!deal.name)deal.name='이름 없는 매물';
  const saved=getSaved();saved.unshift(deal);setSaved(saved.slice(0,20));
});
$('reset').onclick=()=>{
  $('dealForm').reset();
  for(const id of fields) if(id==='name') $(id).value='새 매물';
  render();
};
$('export').onclick=()=>{
  const rows=[['매물','매매가(만원)','취득비용(만원)','초기수리(만원)','보증금(만원)','월세(만원)','공실률(%)','관리비(만원/월)','보유세(만원/년)','대출(만원)','금리(%)','기간(년)','자기자본(만원)','월 순현금흐름(만원)','현금수익률(%)','Cap rate(%)','DSCR']];
  for(const deal of getSaved()){const c=calculate(deal);rows.push([deal.name,deal.price,deal.buyCost,deal.repair,deal.deposit,deal.rent,deal.vacancy,deal.upkeep,deal.tax,deal.loan,deal.rate,deal.term,Math.round(c.equity),Math.round(c.monthlyCash),c.cashYield.toFixed(2),c.capRate.toFixed(2),Number.isFinite(c.dscr)?c.dscr.toFixed(2):''])}
  const csv='\ufeff'+rows.map(row=>row.map(value=>`"${String(value??'').replaceAll('"','""')}"`).join(',')).join('\r\n');
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));link.download='집값표-매물분석.csv';link.click();URL.revokeObjectURL(link.href);
};
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');if(saved.draft)for(const id of fields)$(id).value=saved.draft[id]??$(id).value}catch{}
render();renderSaved();

// Lead forms open WhatsApp with the details filled in. To save leads to a CRM, post the same data inside this handler.
document.querySelectorAll('form[data-lead]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const t=[f.dataset.lead];new FormData(f).forEach((v,k)=>{if(v)t.push(k+': '+v)});
  const u='https://wa.me/917496962203?text='+encodeURIComponent(t.join('\n'));
  const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.click();
  f.querySelector('.note').textContent='WhatsApp should now be open with your details. If it is not, call +91 74969 62203.'}));
// Load and backup calculator
const C=document.getElementById('calc');
if(C){const A=[['LED light',10,8],['Ceiling fan',75,4],['Refrigerator',200,1],['Television',120,1],['Wi-Fi router',12,1],['1.5 ton inverter AC',1500,0],['1 HP water pump',750,0],['Washing machine',500,0],['Laptop',65,0],['Microwave',1200,0]];
const b=C.querySelector('tbody'),q=s=>document.querySelector(s);
A.forEach((a,i)=>{const r=b.insertRow();r.innerHTML=`<td><label for="w${i}">${a[0]}</label></td><td><input id="w${i}" type="number" min="0" inputmode="numeric" value="${a[1]}" aria-label="${a[0]} watts"></td><td><input id="n${i}" type="number" min="0" inputmode="numeric" value="${a[2]}" aria-label="${a[0]} quantity"></td>`});
const inv=[[3,'VOLT TITAN-3K1P','volt-titan-3k1p'],[5,'VOLT TITAN-5K1P','volt-titan-5k1p'],[6,'VOLT TITAN-6K1P','volt-titan-6k1p'],[8,'VOLT TITAN-8K1P','volt-titan-8k1p'],[10,'VOLT TITAN-10K1P','volt-titan-10k1p'],[12,'VOLT TITAN-12K1P','volt-titan-12k1p']];
const bat=[[2.56,'VOLT-LV 50','volt-lv-50'],[5.12,'VOLT-LVW 16S Ultra','volt-lvw-16s-ultra'],[10.24,'VOLT-LV200','volt-lv200'],[16.07,'VOLT-LV314','volt-lv314']];
const base=C.dataset.base,ext=C.dataset.ext;
const lk=(d,s,n)=>`<a href="${base}${d}/${s}${ext}">${n}</a>`;
function run(){let w=0;A.forEach((_,i)=>w+=(+q('#w'+i).value||0)*(+q('#n'+i).value||0));
 const h=+q('#hrs').value,need=w*1.25/1000,k=w*h/1000/.9;const I=inv.find(x=>x[0]>=need);
 let B=bat.find(x=>x[0]>=k),n=1;if(!B){B=bat[3];n=Math.ceil(k/16.07)}
 q('#o1').textContent=(w/1000).toFixed(2)+' kW';q('#o2').innerHTML=!w?'–':I?I[0]+' kW':'Above 12 kW';q('#o3').textContent=k.toFixed(1)+' kWh';
 q('#o4').innerHTML=!w?'Add at least one appliance.':'Suggested start: '+(I?lk('hybrid-inverters',I[2],I[1]):'<a href="'+base+'hybrid-inverters/three-phase'+ext+'">a three phase hybrid inverter</a>')+' with '+(n>1?n+' × ':'')+lk('lithium-batteries',B[2],B[1])+'.'}
document.addEventListener('input',run);run()}

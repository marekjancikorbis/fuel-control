import { watchData, saveFleet, saveRecord, removeRecord } from './db.js';
import { createWorker } from 'tesseract.js';


// Data lives in Firestore (db.js); these fill in when the first snapshot arrives.
let drivers=[], vehicles=[], records=[];
const vehicleTypes=["Autobus","Kamion","Osobní automobil","Dodávka","Nezařazeno"];
// drivers were plain name strings before; records still reference a driver by name
const normalizeDrivers=list=>list.map(d=>typeof d==="string"?{name:d,phone:"",license:"",note:"",active:true}:{name:String(d.name||""),phone:d.phone||"",license:d.license||"",note:d.note||"",active:d.active!==false});
// optional nickname from the vehicle form; falls back to make/model
const vehicleLabel=v=>v.name||v.model;
const normalizeVehicles=list=>list.map(v=>({...v,type:vehicleTypes.includes(v.type)?v.type:"Nezařazeno",capacity:v.capacity??null}));
const save=()=>saveFleet({drivers,vehicles});
const fmt=n=>Number(n).toLocaleString("cs-CZ",{maximumFractionDigits:2});
const money=n=>fmt(n)+" Kč";
const dateFmt=s=>s?new Date(s+"T12:00:00").toLocaleDateString("cs-CZ"):"";
const monthName=s=>s?new Date(s+"T12:00:00").toLocaleDateString("cs-CZ",{month:"long",year:"numeric"}):"";
let toastTimer;function toast(t){let x=document.getElementById("toast");x.textContent=t;x.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>x.classList.remove("show"),2600)}
const navTrail=[{id:"dashboard",filters:null}];let navIndex=0;
function captureNav(){return {id:document.querySelector(".page.active").id,filters:Object.fromEntries([...historyFilterIds,"vehicleYear","vehicleTypeFilter"].map(k=>[k,document.getElementById(k).value]))}}
function updateNav(){document.getElementById("navBack").disabled=navIndex===0;document.getElementById("navForward").disabled=navIndex===navTrail.length-1;}
function navigateStep(step){const next=navIndex+step;if(next<0||next>=navTrail.length)return;navTrail[navIndex]=captureNav();navIndex=next;const state=navTrail[navIndex];showPage(state.id,true);if(state.filters){for(const [k,v] of Object.entries(state.filters))if(k!=="historyVehicle")document.getElementById(k).value=v;fillVehicleFilter("historyVehicle","historyType");document.getElementById("historyVehicle").value=state.filters.historyVehicle||"";render();}updateNav();}
const formParent={driverForm:"drivers",vehicleForm:"vehicles"};
function showPage(id,replay=false){if(!replay&&!formParent[id]){const current=captureNav();if(!formParent[current.id])navTrail[navIndex]=current;if(navTrail[navIndex]?.id!==id){navTrail.splice(navIndex+1);navTrail.push({id,filters:null});navIndex++;}}document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".navbtn").forEach(b=>b.classList.toggle("active",b.dataset.page===(formParent[id]||id)));let titles={dashboard:"Přehled",new:"Nové tankování",history:"Historie tankování",drivers:"Řidiči",vehicles:"Vozidla",export:"Export dat",driverForm:"Řidiči",vehicleForm:"Vozidla"};document.getElementById("pageTitle").textContent=titles[id];render();window.scrollTo(0,0);updateNav();syncBarTitle()}
function syncBarTitle(){document.querySelector(".topbar").classList.toggle("show-title",scrollY>64||!document.querySelector(".page.active .welcome"))}
addEventListener("scroll",syncBarTitle,{passive:true});
document.querySelectorAll(".navbtn").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function typeOf(plate){return vehicles.find(v=>v.plate===plate)?.type||"Nezařazeno";}
function matchesType(plate,id){const t=document.getElementById(id).value;return !t||typeOf(plate)===t;}
function fillVehicleFilter(id,typeId,empty="Všechna vozidla"){const e=document.getElementById(id),old=e.value;const vs=vehicles.filter(v=>matchesType(v.plate,typeId));e.innerHTML=`<option value="">${empty}</option>`+vs.map(v=>`<option value="${safeText(v.plate)}">${safeText(vehicleLabel(v))} · ${safeText(v.plate)}</option>`).join("");e.value=vs.some(v=>v.plate===old)?old:"";}
function fillSelects(){fillVehicleFilter('car','newType','Vyberte SPZ');const d=document.getElementById('driver'),old=d.value;d.innerHTML='<option value="">Vyberte řidiče</option>'+drivers.filter(d=>d.active).map(d=>`<option>${safeText(d.name)}</option>`).join('');d.value=old;}
function todayISO(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function consumption(plate, source=records, period=""){
 const rs=source.filter(r=>r.plate===plate&&r.date<=todayISO()).sort((a,b)=>a.date.localeCompare(b.date)||Number(a.km)-Number(b.km)||a.id-b.id);
 const day=d=>Date.parse(d+'T00:00:00Z');
 const annual=period.length===4; const lo=period?day(period+(annual?'-01-01':'-01')):-Infinity, hi=period?Date.UTC(Number(period.slice(0,4))+(annual?1:0),annual?0:Number(period.slice(5,7)),1):Infinity;
 let start=null,prev=null,liters=0,km=0,sum=0,last=null,valid=true,estimated=false,covered=0;
 for(const r of rs){
  const k=r.km===null||String(r.km??'').trim()===''?NaN:Number(r.km),l=Number(r.liters),d=day(r.date);
  if(start!==null){liters+=l;if(!Number.isFinite(k)||!Number.isFinite(l)||l<=0||k<prev||!Number.isFinite(d))valid=false;}
  if(r.full==='Ano'){
   if(start!==null&&valid&&k>start.k&&d>=start.d){
    const duration=d-start.d;
    const share=!period?1:duration===0?(d>=lo&&d<hi?1:0):Math.max(0,Math.min(d,hi)-Math.max(start.d,lo))/duration;
    if(share>0){if(period)covered+=Math.max(0,Math.min(d,hi)-Math.max(start.d,lo));km+=(k-start.k)*share;sum+=liters*share;estimated ||= share<1;last={rate:100*liters/(k-start.k),date:r.date};}
   }
   start=Number.isFinite(k)&&Number.isFinite(d)?{k,d}:null;liters=0;valid=true;
  }
  prev=k;
 }
 return {average:km>0?100*sum/km:null,last,km,liters:sum,estimated,covered};
}
function editVehicleType(i,type){if(!vehicles[i]||!vehicleTypes.includes(type))return;vehicles[i].type=type;save();render();toast("Typ vozidla uložen.");}
const safeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rateClass=n=>n===null?'':n>15?'rate-high':n>10?'rate-warn':'';
const rateFmt=n=>Number(n).toLocaleString('cs-CZ',{minimumFractionDigits:1,maximumFractionDigits:1});
const sectionModes={};try{Object.assign(sectionModes,JSON.parse(localStorage.getItem('fuelcontrol_section_views')||'{}'))}catch(e){}
function modeFor(id){return sectionModes[id]||(['stats','consumptionSummary'].includes(id)?'cards':'list')}
function setSectionMode(id,mode){sectionModes[id]=mode;try{localStorage.setItem('fuelcontrol_section_views',JSON.stringify(sectionModes))}catch(e){}applySectionModes()}
const sectionIds=['overviewMonthly','consumptionSummary','consumptionCompare','monthlyChart','recentRows','historyRows','driverRows','vehicleRows'];
function switchMarkup(id){return `<div class="local-switch" role="group" aria-label="Zobrazení sekce"><button type="button" onclick="setSectionMode('${id}','cards')" aria-pressed="${modeFor(id)==='cards'}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>Karty</button><button type="button" onclick="setSectionMode('${id}','list')" aria-pressed="${modeFor(id)==='list'}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>Seznam</button></div>`}
function applySectionModes(){
 document.getElementById('statsSwitch').innerHTML=switchMarkup('stats');document.querySelector('.stats').classList.toggle('compact-stats',modeFor('stats')==='list');
 for(const id of sectionIds){const el=document.getElementById(id);if(!el)continue;const target=el.tagName==='TBODY'?el.closest('.tablewrap'):el;let host=document.getElementById('switch-'+id);if(!host){host=document.createElement('div');host.id='switch-'+id;host.className='section-switch';target.before(host)}host.innerHTML=switchMarkup(id);if(id==='consumptionSummary'){target.classList.toggle('local-list',modeFor(id)==='list');continue}if(id==='consumptionCompare'){target.classList.toggle('compare-cards',modeFor(id)==='cards');host.hidden=target.hidden;continue}const table=target.querySelector('table');if(!table)continue;table.classList.toggle('as-cards',modeFor(id)==='cards');const heads=[...table.querySelectorAll('thead th')].map(x=>x.textContent);for(const row of table.querySelectorAll('tbody tr'))for(const [i,cell] of [...row.cells].entries())cell.dataset.label=heads[i]||'';}
}
function yearOptions(id,all=true,extra=''){
 const e=document.getElementById(id),old=e.value,years=[...new Set([String(new Date().getFullYear()),...records.map(r=>r.date.slice(0,4)),old,extra].filter(Boolean))].sort().reverse();
 e.innerHTML=(all?'<option value="">Všechny roky</option>':'')+years.map(y=>`<option>${y}</option>`).join('');e.value=old||(!all?extra||String(new Date().getFullYear()):'');
}
function syncMonthYear(mid,yid){const m=document.getElementById(mid).value;if(m){yearOptions(yid,yid!=='closureYear',m.slice(0,4));document.getElementById(yid).value=m.slice(0,4);}}
function syncVehicleFilters(){const y=el('vehicleYear').value,t=el('vehicleTypeFilter').value;
 el('consType').value=t;el('consMonth').value='';el('consYear').value=y;}
// month stepper on the dashboard closure card; never past the current month
function stepClosureMonth(d){const e=el('closureMonth'),[y,m]=(e.value||todayISO().slice(0,7)).split('-').map(Number),v=new Date(Date.UTC(y,m-1+d,1)).toISOString().slice(0,7);if(v>todayISO().slice(0,7))return;e.value=v;renderClosure();}
function changeClosureYear(){const e=document.getElementById('closureMonth');e.value=document.getElementById('closureYear').value+'-'+(e.value.slice(5,7)||'01');renderClosure();}
function renderConsumption(){
 yearOptions('consYear');
 const period=document.getElementById('consMonth').value;
 fillVehicleFilter('consVehicle','consType');const sel=document.getElementById('consVehicle');
 const chosen=vehicles.filter(v=>matchesType(v.plate,'consType')&&(!sel.value||v.plate===sel.value));
 const selectedYear=document.getElementById('consYear').value; const data=chosen.map(v=>({v,c:consumption(v.plate,records,period||selectedYear)}));
 const year=period.slice(0,4)||selectedYear||String(new Date().getFullYear());
 const months=Array.from({length:12},(_,i)=>year+'-'+String(i+1).padStart(2,'0'));
 const series=chosen.map(v=>({v,values:months.map(m=>consumption(v.plate,records,m).average), estimates:months.map(m=>consumption(v.plate,records,m).estimated)}));
 const activeMonths=months.filter((m,i)=>series.some(x=>x.values[i]!==null)||records.some(r=>r.date.startsWith(m)&&chosen.some(v=>v.plate===r.plate))||m===period);
 const peak=Math.max(1,...series.flatMap(x=>x.values.filter(v=>v!==null)));
 document.getElementById('monthlyChart').innerHTML=`<h4>Měsíční přehled spotřeby ${year} · l/100 km</h4><p class="muted">≈ Odhad při rozdělení intervalu podle dní. Zobrazeny pouze uzavřené intervaly; nepokrytá část měsíce není započtena.</p><div class="tablewrap"><table class="mini-months"><thead><tr><th>Vozidlo</th>${activeMonths.map(m=>`<th>${monthName(m+'-01')}</th>`).join('')}</tr></thead><tbody>${series.map(({v,values,estimates})=>`<tr><td><b>${safeText(vehicleLabel(v))}</b><small>${safeText(v.plate)}</small></td>${activeMonths.map(m=>{const n=values[months.indexOf(m)];return `<td class="${m===period?'selected-month':''} ${rateClass(n)}"><b>${n===null?'—':(estimates[months.indexOf(m)]?'≈ ':'')+rateFmt(n)}</b><small>${n===null?'Čeká na data':estimates[months.indexOf(m)]?'Odhad':'Vypočítáno'}</small></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
 document.getElementById('consumptionSummary').innerHTML=data.map(({v,c})=>`<article class="cons-card ${rateClass(c.average)}"><div class="cons-top"><div class="cons-car"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16v-5l2-5h12l2 5v5M3 11h18M4 16h16M6 16v3M18 16v3M7 13h2m6 0h2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><div class="cons-model">${safeText(vehicleLabel(v))}</div><div class="cons-plate">${safeText(v.plate)}</div></div></div><div class="cons-number ${c.average===null?'missing':''}">${c.average===null?'—':(c.estimated?'≈ ':'')+rateFmt(c.average)} <small>l/100 km</small></div><div class="cons-status ${c.average===null?'wait':''}">${c.average===null?'Čeká na uzavřený interval':(c.estimated?'Odhad · ':'Vypočítáno · ')+(c.average>15?'Vysoká spotřeba':c.average>10?'Zvýšená spotřeba':'Uzavřené intervaly')}</div><div class="cons-meta"><div><small>Vyhodnoceno</small><b>${c.estimated?'≈ ':''}${fmt(c.km)} km</b></div><div><small>Objem nádrže</small><b>${v.capacity?fmt(v.capacity)+' l':'—'}</b></div><div><small>Poslední spotřeba</small><b>${c.last?rateFmt(c.last.rate)+' l/100 km':'—'}</b></div><div><small>Poslední výpočet</small><b>${c.last?dateFmt(c.last.date):'—'}</b></div></div></article>`).join('')||'<p class="muted">Zatím žádná vozidla.</p>';
 document.getElementById('consumptionSummary').insertAdjacentHTML('beforeend',`<div class="tablewrap"><table class="cons-list"><thead><tr><th>Vozidlo / SPZ</th><th>Spotřeba</th><th>Vyhodnoceno</th><th>Nádrž</th><th>Poslední výpočet</th></tr></thead><tbody>${data.map(({v,c})=>`<tr><td><b>${safeText(vehicleLabel(v))}</b><br><small>${safeText(v.plate)}</small></td><td class="${rateClass(c.average)}"><b class="cons-table-value ${rateClass(c.average)}">${c.average===null?'—':(c.estimated?'≈ ':'')+rateFmt(c.average)+' l/100 km'}</b></td><td>${c.estimated?'≈ ':''}${fmt(c.km)} km</td><td>${v.capacity?fmt(v.capacity)+' l':'—'}</td><td>${c.last?dateFmt(c.last.date):'—'}</td></tr>`).join('')}</tbody></table></div>`);
 const valid=data.filter(x=>x.c.average!==null).sort((a,b)=>a.c.average-b.c.average), max=Math.max(1,...valid.map(x=>x.c.average));
 const el=document.getElementById('consumptionCompare');el.hidden=valid.length<2;el.innerHTML=valid.length<2?'':`<h4>Porovnání spotřeby · l/100 km</h4>${valid.map(({v,c})=>`<div class="cons-compare-row ${rateClass(c.average)}"><span>${safeText(v.plate)}</span><b>${c.estimated?'≈ ':''}${rateFmt(c.average)}</b></div>`).join('')}`;
 applySectionModes();
}
function overviewScope(){const p=document.getElementById('overviewVehicle').value,y=document.getElementById('overviewYear').value;return records.filter(r=>r.date<=todayISO()&&matchesType(r.plate,"overviewType")&&(!p||r.plate===p)&&(!y||r.date.startsWith(y+'-')));}
function overviewPeriod(){const m=document.getElementById('overviewMonth').value,y=document.getElementById('overviewYear').value,p=document.getElementById('overviewVehicle').value;return (m?monthName(m+'-01'):y?'Rok '+y:'Celá historie')+(p?' · '+p:' · '+(document.getElementById('overviewType').value||'Všechna vozidla'));}
function openStat(kind){
 const m=document.getElementById('overviewMonth').value;
 if(kind==='cars'){showPage('vehicles');document.getElementById('vehicleTypeFilter').value=document.getElementById('overviewType').value;render();return;}
 if(kind==='count'){showPage('history');historyFilterIds.forEach(id=>document.getElementById(id).value='');const mf=document.getElementById('monthFilter');if(m&&!Array.from(mf.options).some(o=>o.value===m))mf.add(new Option(monthName(m+'-01'),m));mf.value=m;document.getElementById('historyType').value=document.getElementById('overviewType').value;fillVehicleFilter('historyVehicle','historyType');document.getElementById('historyVehicle').value=document.getElementById('overviewVehicle').value;document.getElementById('historyYear').value=document.getElementById('overviewYear').value;render();return;}
 const rs=overviewScope().filter(r=>!m||r.date.slice(0,7)===m), t=overviewTotals(rs), isCost=kind==='cost';
 const plates=[...new Set([...vehicles.map(v=>v.plate),...rs.map(r=>r.plate)])].filter(p=>matchesType(p,"overviewType")&&(!document.getElementById("overviewVehicle").value||p===document.getElementById("overviewVehicle").value));
 const rows=plates.map(plate=>({plate,model:(v=>v?vehicleLabel(v):'')(vehicles.find(v=>v.plate===plate)),...overviewTotals(rs.filter(r=>r.plate===plate))})).sort((a,b)=>b[kind]-a[kind]);
 document.getElementById('statDetailTitle').textContent=isCost?'Celkové náklady':'Natankováno celkem';
 document.getElementById('statDetailPeriod').textContent=overviewPeriod()+' · '+(isCost?money(t.cost):fmt(t.liters)+' l');
 document.getElementById('statDetailBody').innerHTML=`<table><thead><tr><th>Vozidlo</th><th>SPZ</th><th>Tankování</th><th>Litry</th><th>Náklady</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${safeText(r.model)}</td><td>${safeText(r.plate)}</td><td>${r.count}</td><td>${fmt(r.liters)} l</td><td>${money(r.cost)}</td></tr>`).join('')}</tbody></table>`;
 document.getElementById('statDetail').showModal();
}
function overviewTotals(rs){return {count:rs.length,liters:rs.reduce((a,r)=>a+Number(r.liters),0),cost:rs.reduce((a,r)=>a+Number(r.total),0)};}
function renderClosure(){
 const input=document.getElementById('closureMonth'), year=document.getElementById('closureYear'), all=document.getElementById('closureAll').checked, host=document.getElementById('closureChart');
 input.disabled=year.disabled=el('closurePrev').disabled=el('closureNext').disabled=all;
 if(!all){renderClosureMonth();return;}
 const selected=input.value||todayISO().slice(0,7), current=todayISO().slice(0,7);
 const dates=records.filter(r=>r.date<=todayISO()).map(r=>r.date.slice(0,7)).sort();
 const months=[]; if(dates.length){let d=new Date(dates[0]+'-01T00:00:00Z');while(d.toISOString().slice(0,7)<=current){months.push(d.toISOString().slice(0,7));d.setUTCMonth(d.getUTCMonth()+1);}}
 const parts=[];for(const m of months.reverse()){input.value=m;renderClosureMonth();parts.push('<section class="closure-month">'+host.innerHTML+'</section>');}
 input.value=selected;syncMonthYear('closureMonth','closureYear');host.innerHTML=parts.join('')||'<p class="muted">Zatím žádné tankování.</p>';el('closureNext').disabled=el('closurePrev').disabled=true;
}
function renderClosureMonth(){
 const input=document.getElementById('closureMonth'),host=document.getElementById('closureChart');
 if(!input.value)input.value=todayISO().slice(0,7);
 syncMonthYear('closureMonth','closureYear'); const m=input.value,lo=Date.parse(m+'-01T00:00:00Z'),hi=Date.UTC(+m.slice(0,4),+m.slice(5,7),1),days=(hi-lo)/86400000;
 const today=Date.parse(todayISO()+"T00:00:00Z"), elapsed=Math.max(0,Math.min(days,(today-lo)/86400000)), future=days-elapsed, finished=today>=hi;
 const labels=['Uzavřeno','Uzavřeno s odhadem','Částečně uzavřeno','Neuzavřeno'],colors=['var(--green)','var(--blue)','var(--amber)','var(--red)'];
 fillVehicleFilter('closureVehicle','closureType');const filter=document.getElementById('closureVehicle');el('closureNext').disabled=m>=todayISO().slice(0,7);
 const descriptions=['HOTOVO – celý měsíc bez odhadovaného rozdělení.','HOTOVO S ODHADEM – celý měsíc pokrytý, část rozdělena mezi měsíce.','ČÁSTEČNĚ HOTOVO – část spotřeby známe, zbytek zatím chybí.','NEHOTOVO – zatím nemáme žádný vypočitatelný interval v měsíci.'];
 const data=vehicles.filter(v=>matchesType(v.plate,"closureType")&&(!filter.value||v.plate===filter.value)).map(v=>{const c=consumption(v.plate,records,m),pct=Math.min(100,100*c.covered/(hi-lo)),status=finished&&pct>=99.999?(c.estimated?1:0):c.average!==null?2:3;return {v,c,pct,status};});
 const counts=labels.map((_,i)=>data.filter(x=>x.status===i).length),closed=counts[0]+counts[1],n=data.length;
 const phase=finished?'Ukončený měsíc':lo>today?'Budoucí měsíc':'Probíhající měsíc', C=2*Math.PI*26, elapsedPct=100*elapsed/days;
 const ring=(pct,status)=>`<span class="ring" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="ring-track" cx="32" cy="32" r="26"/><circle class="ring-gap" cx="32" cy="32" r="26" style="--c:${C};--off:${C*(1-elapsedPct/100)}"/><circle class="ring-val" cx="32" cy="32" r="26" style="--c:${C};--off:${C*(1-pct/100)};stroke:${colors[status]}"/></svg><span class="ring-pct">${Math.round(pct)}<small>%</small></span></span>`;
 host.innerHTML=`<div class="closure-summary"><div class="closure-score"><span class="closure-num">${closed}<small>/${n}</small></span><span>vozidel má měsíc uzavřený · ${n?Math.round(100*closed/n):0} %</span></div><div class="closure-meta"><b class="closure-title">${monthName(m+'-01')}</b><span>${phase} · stav k ${dateFmt(todayISO())}</span></div></div><div class="closure-stack" aria-hidden="true">${counts.map((k,i)=>k?`<span title="${labels[i]}: ${k}" style="flex:${k};background:${colors[i]}"></span>`:'').join('')}</div><ul class="closure-legend">${['Hotovo','Hotovo s odhadem','Čeká – částečně','Čeká – bez dat'].map((l,i)=>`<li title="${descriptions[i]}"><i style="background:${colors[i]}"></i>${l} <b>${counts[i]}</b></li>`).join('')}</ul><div class="closure-tiles">${data.map(({v,c,pct,status})=>`<article class="closure-tile">${ring(pct,status)}<div class="tile-body"><b class="tile-name">${safeText(vehicleLabel(v))}</b><span class="tile-plate">${safeText(v.plate)}</span><span class="tile-status"><i style="background:${colors[status]}"></i>${labels[status]}</span><span class="tile-rate">${c.average===null?'Bez výpočtu':(c.estimated?'≈ ':'')+rateFmt(c.average)+' l/100 km'}</span><span class="tile-days">${fmt(c.covered/86400000)} z ${days} dní pokryto · ${fmt(c.km)} km</span></div></article>`).join('')||'<p class="muted">Žádná vozidla pro zvolený filtr.</p>'}</div><details class="closure-help"><summary>Jak číst kruhy?</summary><ul>${descriptions.map((d,i)=>`<li><i style="background:${colors[i]}"></i>${d}</li>`).join('')}</ul><p>Barevný oblouk = dny pokryté vypočitatelnou spotřebou. Šedý oblouk = uplynulé nepokryté dny. Světlá stopa = dosud neuplynulé dny (včetně dneška). Dnešek se počítá až po jeho skončení. Další plná nádrž může zpětně uzavřít měsíc. Pokrytí dní není skutečný denní nájezd.</p></details>`;
}
function renderOverview(){renderClosure();
 fillVehicleFilter('overviewVehicle','overviewType');
 yearOptions('overviewYear');
 const m=document.getElementById('overviewMonth').value;
 const filtered=overviewScope().filter(r=>!m||r.date.slice(0,7)===m), t=overviewTotals(filtered);
 document.getElementById('statCount').textContent=t.count;
 document.getElementById('statLiters').textContent=fmt(t.liters)+' l';
 document.getElementById('statCost').textContent=money(t.cost);
 document.getElementById('statCars').textContent=vehicles.filter(v=>matchesType(v.plate,"overviewType")&&(!document.getElementById("overviewVehicle").value||v.plate===document.getElementById("overviewVehicle").value)).length;
 document.getElementById('overviewLabel').textContent=overviewPeriod();
 const months=[...new Set([...overviewScope().map(r=>r.date.slice(0,7)),...(m?[m]:[])])].sort().reverse();
 const rows=months.map(k=>({k,...overviewTotals(overviewScope().filter(r=>r.date.slice(0,7)===k))}));
 const peak=Math.max(1,...rows.map(r=>r.cost));
 document.getElementById('overviewMonthly').innerHTML=`<table class="mini-months"><thead><tr><th>Měsíc</th><th>Tankování</th><th>Natankováno</th><th>Náklady</th><th title="Celkové náklady / natankované litry">Průměrná cena PHM</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.k===m?'selected-month':''}"><td><button class="btn secondary" onclick="document.getElementById('overviewMonth').value='${r.k}';renderOverview()">${monthName(r.k+'-01')}</button></td><td>${r.count}</td><td>${fmt(r.liters)} l</td><td><b>${money(r.cost)}</b></td><td><b>${r.liters>0&&Number.isFinite(r.cost)?(r.cost/r.liters).toLocaleString("cs-CZ",{minimumFractionDigits:2,maximumFractionDigits:2})+" Kč/l":"—"}</b></td></tr>`).join('')}</tbody></table>`;
 document.getElementById("recentRows").innerHTML=overviewScope().filter(r=>!document.getElementById("overviewMonth").value||r.date.slice(0,7)===document.getElementById("overviewMonth").value).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(r=>`<tr><td>${dateFmt(r.date)}</td><td><b>${safeText(r.plate)}</b></td><td>${safeText(r.driver)}</td><td>${fmt(r.liters)} l</td><td>${money(r.total)}</td></tr>`).join("")||'<tr><td colspan="5" class="empty">Zatím žádné záznamy.</td></tr>';

 applySectionModes();
}
function render(){
 el('todayLabel').textContent=new Date().toLocaleDateString('cs-CZ',{weekday:'long',day:'numeric',month:'long'});
 document.getElementById("date").max=todayISO();
 fillSelects();
 renderConsumption();
 renderOverview();
 const row=r=>`<tr><td>${dateFmt(r.date)}</td><td><b>${safeText(r.plate)}</b></td><td>${safeText(r.driver)}</td><td>${fmt(r.liters)} l</td><td>${fmt(r.km)} km</td><td>${r.full==="Ano"||r.full==="Ne"?r.full:"Neuvedeno"}</td><td>${money(r.total/r.liters)}</td><td>${money(r.total)}</td><td><span class="tag ${r.uta==="Ano"?"":"no"}">${safeText(r.uta)}</span></td><td>${safeText(r.country)}</td><td>${safeText(r.station||"Neuvedeno")}</td><td>${safeText(r.note||"—")}</td><td><button type="button" class="btn danger" onclick="deleteFueling(${Number(r.id)})">Smazat</button></td></tr>`;

 const q=(document.getElementById("search")?.value||"").toLocaleLowerCase("cs"),m=document.getElementById("monthFilter")?.value||"";
 const hf=id=>document.getElementById(id).value;
 for(const [id,label,values] of [['historyYear','Všechny roky',[...new Set([String(new Date().getFullYear()),...records.map(r=>r.date.slice(0,4))])].sort().reverse()],['historyVehicle','Všechna vozidla',vehicles.filter(v=>matchesType(v.plate,'historyType')).map(v=>v.plate)],['historyDriver','Všichni řidiči',[...new Set([...drivers.map(d=>d.name),...records.map(r=>r.driver)])]],['historyCountry','Všechny státy',[...new Set(records.map(r=>r.country).filter(Boolean))]]]){const e=document.getElementById(id),old=e.value;e.innerHTML='<option value="">'+label+'</option>'+values.map(v=>`<option value="${safeText(v)}">${safeText(v)}</option>`).join('');e.value=values.includes(old)?old:'';}
 const match=(value,filter)=>!filter||(filter==='unknown'?!['Ano','Ne'].includes(value):value===filter);
 let filtered=records.filter(r=>r.date<=todayISO()&&(!hf('historyYear')||r.date.startsWith(hf('historyYear')+'-'))&&matchesType(r.plate,'historyType')&&match(r.plate,hf('historyVehicle'))&&match(r.driver,hf('historyDriver'))&&match(r.full,hf('historyFull'))&&match(r.uta,hf('historyUta'))&&match(r.country,hf('historyCountry'))&&(!q||(r.plate+" "+r.driver).toLocaleLowerCase("cs").includes(q))&&(!m||r.date.slice(0,7)===m)).sort((a,b)=>b.date.localeCompare(a.date));
 const ht=overviewTotals(filtered);document.getElementById('historyTotals').innerHTML=`<div class="hint">Celkové náklady podle filtrů</div><div class="stat-value">${money(ht.cost)}</div><div class="hint">${ht.count} tankování · ${fmt(ht.liters)} l</div>`;
 document.getElementById("historyRows").innerHTML=filtered.map(row).join("")||'<tr><td colspan="13" class="empty">Žádné záznamy neodpovídají filtru.</td></tr>';
 let months=[...new Set([...records.map(r=>r.date.slice(0,7)),...(m?[m]:[])])].sort().reverse();let mf=document.getElementById("monthFilter"),old=mf.value;mf.innerHTML='<option value="">Všechny měsíce</option>'+months.map(x=>`<option value="${x}">${monthName(x+"-01")}</option>`).join("");mf.value=old;
 document.getElementById("driverRows").innerHTML=drivers.length?drivers.map((d,i)=>`<tr><td><b>${safeText(d.name)}</b></td><td>${safeText(d.phone||"—")}</td><td>${safeText(d.license||"—")}</td><td>${records.filter(r=>r.driver===d.name).length}</td><td><span class="tag ${d.active?"":"no"}">${d.active?"Aktivní":"Neaktivní"}</span></td><td><button class="btn secondary" onclick="openDriverForm(${i})">Upravit</button></td></tr>`).join(""):'<tr><td colspan="6" class="muted">Zatím žádní řidiči. Přidejte prvního tlačítkem nahoře.</td></tr>';
 yearOptions("vehicleYear");yearOptions("exportYear");fillVehicleFilter("exportVehicle","exportType");
 document.getElementById("vehicleRows").innerHTML=vehicles.map((v,i)=>{const filter=document.getElementById("vehicleTypeFilter").value;if(filter&&v.type!==filter)return "";const c=consumption(v.plate,records,document.getElementById("vehicleYear").value);return `<tr><td><b>${safeText(v.plate)}</b></td><td>${v.name?`<b>${safeText(v.name)}</b><br><small class="muted">${safeText(v.model)}</small>`:safeText(v.model)}</td><td><select aria-label="Typ vozidla ${safeText(v.plate)}" onchange="editVehicleType(${i},this.value)">${vehicleTypes.map(t=>`<option ${t===v.type?"selected":""}>${t}</option>`).join("")}</select></td><td>${v.capacity?fmt(v.capacity)+' l':'Neuvedeno'} <button class="btn secondary" onclick="openVehicleForm(${i})">Upravit</button></td><td>${c.average===null?'<span class="muted">Nedostatek dat</span>':'<span class="cons-table-value '+rateClass(c.average)+'">'+rateFmt(c.average)+' <small>l/100 km</small></span>'}</td><td>${c.last?fmt(c.last.rate)+' l/100 km · '+dateFmt(c.last.date):'—'}</td><td><span class="tag">Aktivní</span></td><td><button class="btn secondary" onclick="openVehicleHistory(${i})">Historie tankování</button></td></tr>`;}).join("")||'<tr><td colspan="8" class="empty">Žádná vozidla tohoto typu.</td></tr>';
 applySectionModes();
}
document.getElementById("search").addEventListener("input",render);document.getElementById("monthFilter").addEventListener("change",render);
const historyFilterIds=['search','monthFilter','historyYear','historyType','historyVehicle','historyDriver','historyFull','historyUta','historyCountry'];
function openVehicleHistory(i){const v=vehicles[i];if(!v)return;const year=document.getElementById("vehicleYear").value;showPage("history");historyFilterIds.forEach(id=>document.getElementById(id).value="");document.getElementById("historyVehicle").value=v.plate;document.getElementById("historyYear").value=year;render();}
function clearHistoryFilters(){historyFilterIds.forEach(id=>document.getElementById(id).value='');render()}
historyFilterIds.slice(2).forEach(id=>document.getElementById(id).addEventListener('change',()=>{if(id==='historyYear')document.getElementById('monthFilter').value='';render()}));
function calc(){let l=Number(document.getElementById("liters").value),t=Number(document.getElementById("total").value);document.getElementById("unitPrice").value=l>0&&t>0?fmt(t/l)+" Kč/l":""}
document.getElementById("liters").addEventListener("input",calc);document.getElementById("total").addEventListener("input",calc);
const el=id=>document.getElementById(id);
let receiptURL=null, scanGeneration=0, scanning=false;
function resetScan(){scanGeneration++;if(receiptURL)URL.revokeObjectURL(receiptURL);receiptURL=null;el('receiptPreview').style.display='none';el('receiptPreview').removeAttribute('src');el('receiptFile').value='';el('receiptText').value='';el('scanReview').textContent='';el('scanStatus').textContent='';el('scanBtn').disabled=true;}
function parseReceipt(t){
 const out={}; const num=x=>Number(x.replace(/\s/g,'').replace(',','.'));
 const d=t.match(/\b(\d{1,2})[.\/-](\d{1,2})[.\/-](20\d{2})\b/);if(d){const iso=d[3]+'-'+d[2].padStart(2,'0')+'-'+d[1].padStart(2,'0');const dt=new Date(iso+'T00:00:00Z');if(!isNaN(dt)&&dt.toISOString().slice(0,10)===iso)out.date=iso;}
 const l=t.match(/(?:litry|množství|objem|quantity)\s*[:=]?\s*(\d+[,.]\d+)\s*(?:l|ltr)?\b/i)||t.match(/\b(\d+[,.]\d+)\s*(?:l|ltr|litres|liter|1(?=\/))\b/i);if(l&&num(l[1])>0)out.liters=num(l[1]);
 const c=t.match(/(?:celkem(?:\s+k\s+úhradě)?|k\s+úhradě|total)\s*[:=]?\s*(\d[\d ]*(?:[,.]\d{2})?)\s*(?:Kč|Kc|CZK)(?![A-Za-z])/i);if(c&&num(c[1])>0)out.total=num(c[1]);
 const k=t.match(/(?:stav\s+tachometru\s*km|tachometr|odometer|stav\s*km|kilometerstand|stav\s+tachometru\s*km)\s*[:=]?\s*(\d[\d ]*)/i);if(k)out.km=num(k[1]);
 const norm=x=>x.toUpperCase().replace(/[^A-Z0-9]/g,'');const plate=t.match(/(?:SPZ|RZ|registrační značka|kennzeichen)\s*[:=]?\s*([0-9A-Z]{3}\s?[0-9A-Z]{4})\b/i);if(plate){const v=vehicles.find(v=>norm(v.plate)===norm(plate[1]));if(v)out.car=v.plate;}
 if(/\bUTA\b/i.test(t))out.uta='Ano';
 if(/Česká republika|Czech Republic|Czechia|CZE[- ]/i.test(t))out.country='Česká republika';
 if(/plná nádrž\s*[:=]\s*ano|^\s*pln[áa]\s*$/im.test(t))out.full='Ano';else if(/plná nádrž\s*[:=]\s*ne\b/i.test(t))out.full='Ne';
 const compact=norm(t); if(!out.car){const matches=vehicles.filter(v=>compact.includes(norm(v.plate)));if(matches.length===1)out.car=matches[0].plate;}
 const names=drivers.filter(d=>d.active&&t.toLocaleLowerCase("cs").includes(d.name.toLocaleLowerCase("cs")));if(names.length===1)out.driver=names[0].name;
 return out;
}
function applyReceipt(t){applyData(parseReceipt(t));}
function applyData(data){if(data.car&&!matchesType(data.car,"newType")){document.getElementById("newType").value="";fillSelects();}const fields={driver:"Řidič",car:'SPZ',date:'Datum',liters:'Litry',km:'Tachometr',total:'Cena v Kč',country:'Stát',uta:'UTA',full:'Plná nádrž'};for(const id of Object.keys(fields))el(id).value=data[id]??(['full','uta'].includes(id)?'Neznámé':'');calc();el('scanReview').replaceChildren();for(const [id,label] of Object.entries(fields)){const row=document.createElement('div');row.style.color=data[id]!==undefined?'#23845b':'#b45309';row.textContent=label+': '+(data[id]!==undefined?'nalezen návrh – '+data[id]:'nenalezeno, doplňte podle potřeby');el('scanReview').append(row);}const v=vehicles.find(v=>v.plate===data.car);if(v?.capacity && data.liters>v.capacity){const w=document.createElement('div');w.style.color='#b45309';w.textContent='Pozor: množství překračuje kapacitu nádrže '+v.capacity+' l.';el('scanReview').append(w);}el('scanStatus').textContent='Zkontrolujte návrhy a doplňte chybějící údaje. Výsledek není automaticky uložen.';}
el('receiptFile').addEventListener('change',e=>{scanGeneration++;if(receiptURL)URL.revokeObjectURL(receiptURL);const f=e.target.files[0];el('fileName').textContent=f?'Přiloženo: '+f.name:'';el('receiptText').value='';el('scanReview').textContent='';el('scanStatus').textContent='';el('receiptPreview').style.display=f?'block':'none';receiptURL=f?URL.createObjectURL(f):null;if(f)el('receiptPreview').src=receiptURL;el('scanBtn').disabled=!f||scanning;});
el('parseBtn').onclick=()=>{scanGeneration++;applyReceipt(el('receiptText').value);};
// Free in-browser OCR (Tesseract); files are self-hosted by scripts/copy-tesseract.mjs.
let ocrWorker, ocrLog=()=>{};
const getOcr=()=>ocrWorker??=createWorker('ces+eng',1,{workerPath:'/tesseract/worker.min.js',corePath:'/tesseract/core',langPath:'/tesseract/lang',logger:m=>ocrLog(m)}).catch(e=>{ocrWorker=null;throw e;});
el('scanBtn').onclick=async()=>{const f=el('receiptFile').files[0];if(!f||scanning)return;const gen=++scanGeneration;scanning=true;el('scanBtn').disabled=true;el('scanStatus').textContent='Načítám OCR…';ocrLog=m=>{if(gen===scanGeneration)el('scanStatus').textContent='Rozpoznávání: '+m.status+' '+Math.round((m.progress||0)*100)+' %';};try{const result=await (await getOcr()).recognize(f);if(gen===scanGeneration){el('receiptText').value=result.data.text;applyReceipt(result.data.text);}}catch(e){console.error(e);if(gen===scanGeneration)el('scanStatus').textContent='Rozpoznání selhalo. Zkuste jinou fotografii nebo vložte text ručně.';}finally{scanning=false;el('scanBtn').disabled=!el('receiptFile').files[0];}};
// --- Drivers CRUD and vehicle form: form pages instead of prompt() dialogs ---
let editingDriver=-1;
function openDriverForm(i=-1){editingDriver=i;const d=drivers[i]||{name:"",phone:"",license:"",note:"",active:true};
 el("driverFormTitle").textContent=i<0?"Nový řidič":"Upravit řidiče";
 el("drvName").value=d.name;el("drvPhone").value=d.phone;el("drvLicense").value=d.license;el("drvNote").value=d.note;el("drvActive").checked=d.active;
 el("drvDelete").hidden=i<0;el("drvStats").textContent=i<0?"":"Počet tankování: "+records.filter(r=>r.driver===d.name).length;
 showPage("driverForm");el("drvName").focus();}
el("driverEditForm").addEventListener("submit",e=>{e.preventDefault();
 const d={name:el("drvName").value.trim().replace(/\s+/g," "),phone:el("drvPhone").value.trim(),license:el("drvLicense").value.trim(),note:el("drvNote").value.trim(),active:el("drvActive").checked};
 if(!d.name)return toast("Zadejte jméno řidiče.");
 if(drivers.some((x,j)=>j!==editingDriver&&x.name.toLocaleLowerCase("cs")===d.name.toLocaleLowerCase("cs")))return toast("Řidič s tímto jménem už existuje.");
 if(editingDriver<0)drivers.push(d);else{const old=drivers[editingDriver].name;drivers[editingDriver]=d;
  // records store the driver's name, so carry a rename over to the fill-up history
  if(old!==d.name)records.filter(r=>r.driver===old).forEach(r=>{r.driver=d.name;saveRecord(r);});}
 save();toast(editingDriver<0?"Řidič přidán.":"Řidič uložen.");showPage("drivers");});
el("drvDelete").onclick=()=>{const d=drivers[editingDriver];if(!d)return;const n=records.filter(r=>r.driver===d.name).length;
 if(!confirm("Smazat řidiče "+d.name+"?"+(n?" Jeho tankování ("+n+") zůstanou v historii.":"")))return;
 drivers.splice(editingDriver,1);save();toast("Řidič smazán.");showPage("drivers");};
let editingVehicle=-1;
el("vehDelete").onclick=()=>{const v=vehicles[editingVehicle];if(!v)return;const n=records.filter(r=>r.plate===v.plate).length;
 if(!confirm("Smazat vozidlo "+v.plate+(v.name?" ("+v.name+")":"")+"?"+(n?" Jeho tankování ("+n+") zůstanou v historii.":"")))return;
 vehicles.splice(editingVehicle,1);save();toast("Vozidlo smazáno.");showPage("vehicles");};
function openVehicleForm(i=-1){editingVehicle=i;const v=vehicles[i]||{plate:"",model:"",type:"Nezařazeno",capacity:null};
 el("vehicleFormTitle").textContent=i<0?"Nové vozidlo":"Upravit vozidlo";
 el("vehPlate").value=v.plate;el("vehPlate").readOnly=i>=0;el("vehPlateHint").hidden=i<0;
 el("vehName").value=v.name||"";el("vehModel").value=v.model==="Neuvedeno"?"":v.model;el("vehDelete").hidden=i<0;el("vehType").value=v.type;el("vehCapacity").value=v.capacity??"";
 showPage("vehicleForm");el(i<0?"vehPlate":"vehModel").focus();}
el("vehicleEditForm").addEventListener("submit",e=>{e.preventDefault();
 const plate=el("vehPlate").value.trim().toUpperCase().replace(/\s+/g," "),raw=el("vehCapacity").value,capacity=raw===""?null:Number(raw);
 if(!plate)return toast("Zadejte SPZ.");
 if(editingVehicle<0&&vehicles.some(v=>v.plate===plate))return toast("Tato SPZ už existuje.");
 if(capacity!==null&&!(capacity>0))return toast("Zadejte kladný objem nádrže.");
 const v={plate,name:el("vehName").value.trim(),model:el("vehModel").value.trim()||"Neuvedeno",type:el("vehType").value,capacity};
 if(editingVehicle<0)vehicles.push(v);else vehicles[editingVehicle]=v;
 save();toast(editingVehicle<0?"Vozidlo přidáno.":"Vozidlo uloženo.");showPage("vehicles");});
function deleteFueling(id){const r=records.find(x=>x.id===id);if(!r)return;
 if(!confirm("Smazat tankování "+r.plate+" z "+dateFmt(r.date)+" ("+fmt(r.liters)+" l, "+money(r.total)+")? Tuto akci nelze vrátit."))return;
 records=records.filter(x=>x.id!==id);removeRecord(id);render();toast("Tankování smazáno.");}
document.getElementById("fuelForm").addEventListener("submit",e=>{e.preventDefault();let r={id:Date.now(),plate:car.value,driver:driver.value,date:date.value,liters:Number(liters.value),km:Number(km.value),full:full.value,total:Number(total.value),uta:uta.value,country:country.value,station:el("station").value.trim(),note:note.value};if(!r.date||r.date>todayISO()){toast("Datum tankování nesmí být v budoucnosti.");return}if(!vehicles.some(v=>v.plate===r.plate)){toast("SPZ není v seznamu vozidel.");return}if(!drivers.some(d=>d.name===r.driver&&d.active)){toast("Řidič není v seznamu aktivních řidičů.");return}const v=vehicles.find(v=>v.plate===r.plate);if(v.capacity&&r.liters>v.capacity&&!confirm("Natankované množství překračuje objem nádrže. Přesto uložit?"))return;if(records.some(x=>x.plate===r.plate&&x.date===r.date&&x.km===r.km&&x.liters===r.liters&&x.total===r.total)&&!confirm("Možná duplicitní účtenka. Přesto uložit?"))return;records.push(r);saveRecord(r);e.target.reset();resetScan();document.getElementById("fileName").textContent="";document.getElementById("unitPrice").value="";toast("Tankování bylo uloženo.");showPage("history")});
function exportCSV(){let headers=["SPZ","Typ vozidla","Jméno řidiče","Datum","Litry","Stav km","Plná nádrž","Celková cena Kč","Cena za litr Kč","Měsíc","UTA karta","Stát","Místo tankování","Poznámka"];let rows=records.filter(r=>r.date<=todayISO()&&matchesType(r.plate,"exportType")&&(!document.getElementById("exportVehicle").value||r.plate===document.getElementById("exportVehicle").value)&&(!document.getElementById("exportYear").value||r.date.startsWith(document.getElementById("exportYear").value+"-"))).map(r=>[r.plate,typeOf(r.plate),r.driver,r.date,r.liters,r.km,r.full,r.total,(r.total/r.liters).toFixed(2),monthName(r.date),r.uta,r.country,r.station||"",r.note||""]);let csv=[headers,...rows].map(a=>a.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(";")).join("\r\n");let blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="fuelcontrol-evidence.csv";a.click();URL.revokeObjectURL(url);toast("CSV export připraven.")}
// date default today
document.getElementById("date").value=todayISO();
document.getElementById("date").max=todayISO();
render();
for(const id of ["overviewYear","consYear","historyYear","vehicleYear","exportYear"])document.getElementById(id).value=String(new Date().getFullYear());
render();
applySectionModes();
watchData({
 initial:()=>({drivers:[],vehicles:[],records:[]}),
 // dates end up in HTML attributes/onclick strings, so drop anything that isn't YYYY-MM-DD
 onData:d=>{drivers=normalizeDrivers(d.drivers);vehicles=normalizeVehicles(d.vehicles);records=d.records.filter(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.date));render();}
});
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js');
// "Přidat na plochu": Chrome/Edge/Android offer a real install prompt; iPhone Safari has none, so show the steps instead.
{const btn=el('installBtn'),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);let deferred;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;btn.hidden=false;});
 addEventListener('appinstalled',()=>{btn.hidden=true;toast('Aplikace je na ploše.');});
 if(ios&&!standalone)btn.hidden=false;
 btn.onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;btn.hidden=true;}else if(ios)el('iosInstall').showModal();};}
// Installed app (PWA) only: no pinch or double-tap zoom. The website in a normal browser keeps zoom for accessibility.
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){document.querySelector('meta[name=viewport]').content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';document.documentElement.classList.add('standalone');addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});}
let lastCalendarDay=todayISO();setInterval(()=>{if(todayISO()!==lastCalendarDay){lastCalendarDay=todayISO();render();}},30000);

// inline onclick handlers in the markup need these on window (ES modules don't leak globals)
Object.assign(window, { deleteFueling, stepClosureMonth, syncVehicleFilters, openStat, navigateStep, showPage, renderOverview, syncMonthYear, renderClosure, changeClosureYear, renderConsumption, fillSelects, clearHistoryFilters, openDriverForm, openVehicleForm, render, fillVehicleFilter, exportCSV, setSectionMode, editVehicleType, openVehicleHistory });

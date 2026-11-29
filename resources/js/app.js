import { watchData, saveFleet, saveRecord } from './db.js';

const seedDrivers=["Jan Novák","Petra Svobodová","Tomáš Dvořák"];
const seedVehicles=[{plate:"2AB 1234",model:"Škoda Octavia",capacity:50},{plate:"3CD 5678",model:"Ford Transit",capacity:80},{plate:"4EF 9012",model:"Volkswagen Crafter",capacity:75},{"plate": "5GH 3456", "model": "Mercedes-Benz Sprinter", "capacity": 75},{"plate": "6IJ 7890", "model": "Iveco Daily", "capacity": 100}];
const seedRecords=[
 {
  "id": 100,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-08-01",
  "liters": 30,
  "km": 120000,
  "full": "Ano",
  "total": 1157.4,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 101,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-08-06",
  "liters": 10,
  "km": 120300,
  "full": "Neznámé",
  "total": 385.8,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 102,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-08-12",
  "liters": 26,
  "km": 120600,
  "full": "Ano",
  "total": 1003.08,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 103,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-08-19",
  "liters": 8,
  "km": 120900,
  "full": "Ne",
  "total": 308.64,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 104,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-08-26",
  "liters": 30,
  "km": 121200,
  "full": "Ano",
  "total": 1157.4,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 105,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-09-06",
  "liters": 10,
  "km": 121500,
  "full": "Neznámé",
  "total": 387.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 106,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-09-12",
  "liters": 29,
  "km": 121800,
  "full": "Ano",
  "total": 1122.3,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 107,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-09-19",
  "liters": 8,
  "km": 122100,
  "full": "Ne",
  "total": 309.6,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 108,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-10-01",
  "liters": 33,
  "km": 122400,
  "full": "Ano",
  "total": 1277.1,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 109,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-10-06",
  "liters": 10,
  "km": 122700,
  "full": "Neznámé",
  "total": 388.2,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 110,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-10-12",
  "liters": 24,
  "km": 123000,
  "full": "Ano",
  "total": 931.68,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 111,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-10-19",
  "liters": 8,
  "km": 123300,
  "full": "Ne",
  "total": 310.56,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 112,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-10-26",
  "liters": 28,
  "km": 123600,
  "full": "Ano",
  "total": 1086.96,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 113,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-08-01",
  "liters": 30,
  "km": 93000,
  "full": "Ano",
  "total": 1181.4,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 114,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-08-06",
  "liters": 10,
  "km": 93325,
  "full": "Neznámé",
  "total": 393.8,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 115,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-08-12",
  "liters": 48,
  "km": 93650,
  "full": "Ano",
  "total": 1890.24,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 116,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-08-19",
  "liters": 8,
  "km": 93975,
  "full": "Ne",
  "total": 315.04,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 117,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-08-26",
  "liters": 52,
  "km": 94300,
  "full": "Ano",
  "total": 2047.76,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 118,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-09-06",
  "liters": 10,
  "km": 94625,
  "full": "Neznámé",
  "total": 395.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 119,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-09-12",
  "liters": 52,
  "km": 94950,
  "full": "Ano",
  "total": 2054.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 120,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-09-19",
  "liters": 8,
  "km": 95275,
  "full": "Ne",
  "total": 316.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 121,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-09-26",
  "liters": 56,
  "km": 95600,
  "full": "Ano",
  "total": 2212.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 122,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-10-06",
  "liters": 10,
  "km": 95925,
  "full": "Neznámé",
  "total": 396.2,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 123,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-10-12",
  "liters": 46,
  "km": 96250,
  "full": "Ano",
  "total": 1822.52,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 124,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-10-19",
  "liters": 8,
  "km": 96575,
  "full": "Ne",
  "total": 316.96,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 125,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-10-26",
  "liters": 50,
  "km": 96900,
  "full": "Ano",
  "total": 1981.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 126,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-01",
  "liters": 30,
  "km": 204000,
  "full": "Ano",
  "total": 1205.4,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 127,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-06",
  "liters": 10,
  "km": 204275,
  "full": "Neznámé",
  "total": 401.8,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 128,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-12",
  "liters": 50,
  "km": 204550,
  "full": "Ano",
  "total": 20010.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 129,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-19",
  "liters": 8,
  "km": 204825,
  "full": "Ne",
  "total": 321.44,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 130,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-26",
  "liters": 54,
  "km": 205100,
  "full": "Ano",
  "total": 2169.72,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 131,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-09-06",
  "liters": 10,
  "km": 205375,
  "full": "Neznámé",
  "total": 403.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 132,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-09-12",
  "liters": 47,
  "km": 205650,
  "full": "Ano",
  "total": 1894.1,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 133,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-09-19",
  "liters": 8,
  "km": 205925,
  "full": "Ne",
  "total": 322.4,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 134,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-09-26",
  "liters": 51,
  "km": 206200,
  "full": "Ano",
  "total": 2055.3,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 135,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-10-06",
  "liters": 10,
  "km": 206475,
  "full": "Neznámé",
  "total": 404.2,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 136,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-10-12",
  "liters": 53,
  "km": 206750,
  "full": "Ano",
  "total": 2142.26,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 137,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-10-19",
  "liters": 8,
  "km": 207025,
  "full": "Ne",
  "total": 323.36,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 138,
  "plate": "4EF 9012",
  "driver": "Tomáš Dvořák",
  "date": "2026-10-26",
  "liters": 57,
  "km": 207300,
  "full": "Ano",
  "total": 2303.94,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 200,
  "plate": "5GH 3456",
  "driver": "Jan Novák",
  "date": "2026-08-01",
  "liters": 30,
  "km": 150000,
  "full": "Ano",
  "total": 1155.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 201,
  "plate": "5GH 3456",
  "driver": "Jan Novák",
  "date": "2026-08-25",
  "liters": 60,
  "km": 150500,
  "full": "Ano",
  "total": 2310.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 202,
  "plate": "5GH 3456",
  "driver": "Jan Novák",
  "date": "2026-09-25",
  "liters": 60,
  "km": 151000,
  "full": "Ano",
  "total": 2310.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 203,
  "plate": "5GH 3456",
  "driver": "Jan Novák",
  "date": "2026-10-25",
  "liters": 60,
  "km": 151500,
  "full": "Ano",
  "total": 2310.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 210,
  "plate": "6IJ 7890",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-01",
  "liters": 30,
  "km": 200000,
  "full": "Ano",
  "total": 1155.0,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 211,
  "plate": "6IJ 7890",
  "driver": "Tomáš Dvořák",
  "date": "2026-08-25",
  "liters": 85,
  "km": 200500,
  "full": "Ano",
  "total": 3272.5,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 212,
  "plate": "6IJ 7890",
  "driver": "Tomáš Dvořák",
  "date": "2026-09-25",
  "liters": 85,
  "km": 201000,
  "full": "Ano",
  "total": 3272.5,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 213,
  "plate": "6IJ 7890",
  "driver": "Tomáš Dvořák",
  "date": "2026-10-25",
  "liters": 85,
  "km": 201500,
  "full": "Ne",
  "total": 3272.5,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 347,
  "plate": "2AB 1234",
  "driver": "Jan Novák",
  "date": "2026-11-01",
  "liters": 18,
  "km": 123900,
  "full": "Ano",
  "total": 702,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 },
 {
  "id": 348,
  "plate": "3CD 5678",
  "driver": "Petra Svobodová",
  "date": "2026-11-04",
  "liters": 32,
  "km": 97225,
  "full": "Ano",
  "total": 1248,
  "uta": "Ano",
  "country": "Česká republika",
  "note": "Fiktivní testovací záznam"
 }
];
// Data lives in Firestore (db.js); these fill in when the first snapshot arrives.
let drivers=[], vehicles=[], records=[];
// Old builds kept data in localStorage; used once to fill an empty database.
const legacy=(key,fallback)=>{try{return JSON.parse(localStorage.getItem("fuelcontrol_v8_demo_"+key))??fallback}catch{return fallback}};
const vehicleTypes=["Autobus","Kamion","Osobní automobil","Dodávka","Nezařazeno"];
const demoTypes={"2AB 1234":"Osobní automobil","3CD 5678":"Dodávka","4EF 9012":"Dodávka","5GH 3456":"Dodávka","6IJ 7890":"Dodávka"};
const normalizeVehicles=list=>list.map(v=>({...v,type:vehicleTypes.includes(v.type)?v.type:(seedVehicles.some(x=>x.plate===v.plate&&x.model===v.model)?demoTypes[v.plate]:"Nezařazeno"),capacity:v.capacity??seedVehicles.find(x=>x.plate===v.plate)?.capacity??null}));
const save=()=>saveFleet({drivers,vehicles});
const fmt=n=>Number(n).toLocaleString("cs-CZ",{maximumFractionDigits:2});
const money=n=>fmt(n)+" Kč";
const dateFmt=s=>s?new Date(s+"T12:00:00").toLocaleDateString("cs-CZ"):"";
const monthName=s=>s?new Date(s+"T12:00:00").toLocaleDateString("cs-CZ",{month:"long",year:"numeric"}):"";
function toast(t){let x=document.getElementById("toast");x.textContent=t;x.style.display="block";setTimeout(()=>x.style.display="none",2600)}
const navTrail=[{id:"dashboard",filters:null}];let navIndex=0;
function captureNav(){return {id:document.querySelector(".page.active").id,filters:Object.fromEntries([...historyFilterIds,"vehicleYear","vehicleTypeFilter"].map(k=>[k,document.getElementById(k).value]))}}
function updateNav(){document.getElementById("navBack").disabled=navIndex===0;document.getElementById("navForward").disabled=navIndex===navTrail.length-1;}
function navigateStep(step){const next=navIndex+step;if(next<0||next>=navTrail.length)return;navTrail[navIndex]=captureNav();navIndex=next;const state=navTrail[navIndex];showPage(state.id,true);if(state.filters){for(const [k,v] of Object.entries(state.filters))if(k!=="historyVehicle")document.getElementById(k).value=v;fillVehicleFilter("historyVehicle","historyType");document.getElementById("historyVehicle").value=state.filters.historyVehicle||"";render();}updateNav();}
function showPage(id,replay=false){if(!replay){const current=captureNav();navTrail[navIndex]=current;if(current.id!==id){navTrail.splice(navIndex+1);navTrail.push({id,filters:null});navIndex++;}}document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".navbtn").forEach(b=>b.classList.toggle("active",b.dataset.page===id));let titles={dashboard:"Přehled",new:"Nové tankování",history:"Historie tankování",drivers:"Řidiči",vehicles:"Vozidla",export:"Export dat"};document.getElementById("pageTitle").textContent=titles[id];render();window.scrollTo(0,0);updateNav()}
document.querySelectorAll(".navbtn").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function typeOf(plate){return vehicles.find(v=>v.plate===plate)?.type||"Nezařazeno";}
function matchesType(plate,id){const t=document.getElementById(id).value;return !t||typeOf(plate)===t;}
function fillVehicleFilter(id,typeId,empty="Všechna vozidla"){const e=document.getElementById(id),old=e.value;const vs=vehicles.filter(v=>matchesType(v.plate,typeId));e.innerHTML=`<option value="">${empty}</option>`+vs.map(v=>`<option value="${safeText(v.plate)}">${safeText(v.model)} · ${safeText(v.plate)}</option>`).join("");e.value=vs.some(v=>v.plate===old)?old:"";}
function fillSelects(){fillVehicleFilter('car','newType','Vyberte SPZ');const d=document.getElementById('driver'),old=d.value;d.innerHTML='<option value="">Vyberte řidiče</option>'+drivers.map(v=>`<option>${safeText(v)}</option>`).join('');d.value=old;}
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
function editCapacity(i){const v=vehicles[i],raw=prompt('Objem nádrže v litrech:',v.capacity??'');if(raw===null)return;const n=Number(raw.replace(',','.'));if(!Number.isFinite(n)||n<=0)return toast('Zadejte kladný objem nádrže.');v.capacity=n;save();render();}
const safeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rateClass=n=>n===null?'':n>15?'rate-high':n>10?'rate-warn':'';
const rateFmt=n=>Number(n).toLocaleString('cs-CZ',{minimumFractionDigits:1,maximumFractionDigits:1});
const sectionModes={};try{Object.assign(sectionModes,JSON.parse(localStorage.getItem('fuelcontrol_section_views')||'{}'))}catch(e){}
function modeFor(id){return sectionModes[id]||(['stats','consumptionSummary'].includes(id)?'cards':'list')}
function setSectionMode(id,mode){sectionModes[id]=mode;try{localStorage.setItem('fuelcontrol_section_views',JSON.stringify(sectionModes))}catch(e){}applySectionModes()}
const sectionIds=['overviewMonthly','consumptionSummary','consumptionCompare','monthlyChart','recentRows','historyRows','driverRows','vehicleRows'];
function switchMarkup(id){return `<div class="local-switch" role="group" aria-label="Zobrazení sekce"><button type="button" onclick="setSectionMode('${id}','cards')" aria-pressed="${modeFor(id)==='cards'}">▦ Karty</button><button type="button" onclick="setSectionMode('${id}','list')" aria-pressed="${modeFor(id)==='list'}">☰ Seznam</button></div>`}
function applySectionModes(){
 document.getElementById('statsSwitch').innerHTML=switchMarkup('stats');document.querySelector('.stats').classList.toggle('compact-stats',modeFor('stats')==='list');
 for(const id of sectionIds){const el=document.getElementById(id);if(!el)continue;const target=el.tagName==='TBODY'?el.closest('.tablewrap'):el;let host=document.getElementById('switch-'+id);if(!host){host=document.createElement('div');host.id='switch-'+id;host.className='section-switch';target.before(host)}host.innerHTML=switchMarkup(id);if(id==='consumptionSummary'){target.classList.toggle('local-list',modeFor(id)==='list');continue}if(id==='consumptionCompare'){target.classList.toggle('compare-cards',modeFor(id)==='cards');host.hidden=target.hidden;continue}const table=target.querySelector('table');if(!table)continue;table.classList.toggle('as-cards',modeFor(id)==='cards');const heads=[...table.querySelectorAll('thead th')].map(x=>x.textContent);for(const row of table.querySelectorAll('tbody tr'))for(const [i,cell] of [...row.cells].entries())cell.dataset.label=heads[i]||'';}
}
function yearOptions(id,all=true,extra=''){
 const e=document.getElementById(id),old=e.value,years=[...new Set([String(new Date().getFullYear()),...records.map(r=>r.date.slice(0,4)),old,extra].filter(Boolean))].sort().reverse();
 e.innerHTML=(all?'<option value="">Všechny roky</option>':'')+years.map(y=>`<option>${y}</option>`).join('');e.value=old||(!all?extra||String(new Date().getFullYear()):'');
}
function syncMonthYear(mid,yid){const m=document.getElementById(mid).value;if(m){yearOptions(yid,yid!=='closureYear',m.slice(0,4));document.getElementById(yid).value=m.slice(0,4);}}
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
 document.getElementById('monthlyChart').innerHTML=`<h4>Měsíční přehled spotřeby ${year} · l/100 km</h4><p class="muted">≈ Odhad při rozdělení intervalu podle dní. Zobrazeny pouze uzavřené intervaly; nepokrytá část měsíce není započtena.</p><div class="tablewrap"><table class="mini-months"><thead><tr><th>Vozidlo</th>${activeMonths.map(m=>`<th>${monthName(m+'-01')}</th>`).join('')}</tr></thead><tbody>${series.map(({v,values,estimates})=>`<tr><td><b>${safeText(v.model)}</b><small>${safeText(v.plate)}</small></td>${activeMonths.map(m=>{const n=values[months.indexOf(m)];return `<td class="${m===period?'selected-month':''} ${rateClass(n)}"><b>${n===null?'—':(estimates[months.indexOf(m)]?'≈ ':'')+rateFmt(n)}</b><small>${n===null?'Čeká na data':estimates[months.indexOf(m)]?'Odhad':'Vypočítáno'}</small></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
 document.getElementById('consumptionSummary').innerHTML=data.map(({v,c})=>`<article class="cons-card ${rateClass(c.average)}"><div class="cons-top"><div class="cons-car"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16v-5l2-5h12l2 5v5M3 11h18M4 16h16M6 16v3M18 16v3M7 13h2m6 0h2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><div class="cons-model">${safeText(v.model)}</div><div class="cons-plate">${safeText(v.plate)}</div></div></div><div class="cons-number ${c.average===null?'missing':''}">${c.average===null?'—':(c.estimated?'≈ ':'')+rateFmt(c.average)} <small>l/100 km</small></div><div class="cons-status ${c.average===null?'wait':''}">${c.average===null?'Čeká na uzavřený interval':(c.estimated?'Odhad · ':'Vypočítáno · ')+(c.average>15?'Vysoká spotřeba':c.average>10?'Zvýšená spotřeba':'Uzavřené intervaly')}</div><div class="cons-meta"><div><small>Vyhodnoceno</small><b>${c.estimated?'≈ ':''}${fmt(c.km)} km</b></div><div><small>Objem nádrže</small><b>${v.capacity?fmt(v.capacity)+' l':'—'}</b></div><div><small>Poslední spotřeba</small><b>${c.last?rateFmt(c.last.rate)+' l/100 km':'—'}</b></div><div><small>Poslední výpočet</small><b>${c.last?dateFmt(c.last.date):'—'}</b></div></div></article>`).join('')||'<p class="muted">Zatím žádná vozidla.</p>';
 document.getElementById('consumptionSummary').insertAdjacentHTML('beforeend',`<div class="tablewrap"><table class="cons-list"><thead><tr><th>Vozidlo / SPZ</th><th>Spotřeba</th><th>Vyhodnoceno</th><th>Nádrž</th><th>Poslední výpočet</th></tr></thead><tbody>${data.map(({v,c})=>`<tr><td><b>${safeText(v.model)}</b><br><small>${safeText(v.plate)}</small></td><td class="${rateClass(c.average)}"><b class="cons-table-value ${rateClass(c.average)}">${c.average===null?'—':(c.estimated?'≈ ':'')+rateFmt(c.average)+' l/100 km'}</b></td><td>${c.estimated?'≈ ':''}${fmt(c.km)} km</td><td>${v.capacity?fmt(v.capacity)+' l':'—'}</td><td>${c.last?dateFmt(c.last.date):'—'}</td></tr>`).join('')}</tbody></table></div>`);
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
 const rows=plates.map(plate=>({plate,model:vehicles.find(v=>v.plate===plate)?.model||'',...overviewTotals(rs.filter(r=>r.plate===plate))})).sort((a,b)=>b[kind]-a[kind]);
 document.getElementById('statDetailTitle').textContent=isCost?'Celkové náklady':'Natankováno celkem';
 document.getElementById('statDetailPeriod').textContent=overviewPeriod()+' · '+(isCost?money(t.cost):fmt(t.liters)+' l');
 document.getElementById('statDetailBody').innerHTML=`<table><thead><tr><th>Vozidlo</th><th>SPZ</th><th>Tankování</th><th>Litry</th><th>Náklady</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${safeText(r.model)}</td><td>${safeText(r.plate)}</td><td>${r.count}</td><td>${fmt(r.liters)} l</td><td>${money(r.cost)}</td></tr>`).join('')}</tbody></table>`;
 document.getElementById('statDetail').showModal();
}
function overviewTotals(rs){return {count:rs.length,liters:rs.reduce((a,r)=>a+Number(r.liters),0),cost:rs.reduce((a,r)=>a+Number(r.total),0)};}
function renderClosure(){
 const input=document.getElementById('closureMonth'), year=document.getElementById('closureYear'), all=document.getElementById('closureAll').checked, host=document.getElementById('closureChart');
 input.disabled=year.disabled=all;
 if(!all){renderClosureMonth();return;}
 const selected=input.value||todayISO().slice(0,7), current=todayISO().slice(0,7);
 const dates=records.filter(r=>r.date<=todayISO()).map(r=>r.date.slice(0,7)).sort();
 const months=[]; if(dates.length){let d=new Date(dates[0]+'-01T00:00:00Z');while(d.toISOString().slice(0,7)<=current){months.push(d.toISOString().slice(0,7));d.setUTCMonth(d.getUTCMonth()+1);}}
 const parts=[];for(const m of months.reverse()){input.value=m;renderClosureMonth();parts.push('<section style="margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid #cbd5e1">'+host.innerHTML+'</section>');}
 input.value=selected;syncMonthYear('closureMonth','closureYear');host.innerHTML=parts.join('')||'<p class="muted">Zatím žádné tankování.</p>';
}
function renderClosureMonth(){
 const input=document.getElementById('closureMonth'),host=document.getElementById('closureChart');
 if(!input.value)input.value=todayISO().slice(0,7);
 syncMonthYear('closureMonth','closureYear'); const m=input.value,lo=Date.parse(m+'-01T00:00:00Z'),hi=Date.UTC(+m.slice(0,4),+m.slice(5,7),1),days=(hi-lo)/86400000;
 const today=Date.parse(todayISO()+"T00:00:00Z"), elapsed=Math.max(0,Math.min(days,(today-lo)/86400000)), future=days-elapsed, finished=today>=hi;
 const labels=['Uzavřeno','Uzavřeno s odhadem','Částečně uzavřeno','Neuzavřeno'],colors=['#16a34a','#2563eb','#d97706','#dc2626'];
 fillVehicleFilter('closureVehicle','closureType');const filter=document.getElementById('closureVehicle');
 const descriptions=['HOTOVO – celý měsíc bez odhadovaného rozdělení.','HOTOVO S ODHADEM – celý měsíc pokrytý, část rozdělena mezi měsíce.','ČÁSTEČNĚ HOTOVO – část spotřeby známe, zbytek zatím chybí.','NEHOTOVO – zatím nemáme žádný vypočitatelný interval v měsíci.'];
 const data=vehicles.filter(v=>matchesType(v.plate,"closureType")&&(!filter.value||v.plate===filter.value)).map(v=>{const c=consumption(v.plate,records,m),pct=Math.min(100,100*c.covered/(hi-lo)),status=finished&&pct>=99.999?(c.estimated?1:0):c.average!==null?2:3;return {v,c,pct,status};});
 const counts=labels.map((_,i)=>data.filter(x=>x.status===i).length),closed=counts[0]+counts[1],n=data.length;
 host.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px"><b>${monthName(m+'-01')} · ${finished?'Ukončený měsíc':lo>today?'Budoucí měsíc':'Probíhající měsíc'} </b><span class="muted">K ${dateFmt(todayISO())}</span><span class="muted">${closed} / ${n} uzavřeno · ${n?Math.round(100*closed/n):0} %</span></div><div style="display:flex;width:min(100%,240px);height:6px;border-radius:4px;overflow:hidden;background:#e2e8f0">${counts.map((k,i)=>k?`<div title="${labels[i]}: ${k}" style="flex:${k};background:${colors[i]}"></div>`:'').join('')}</div><div style="display:flex;gap:6px 14px;flex-wrap:wrap;margin:10px 0;font-size:12px;color:#64748b">${['Hotovo','Hotovo s odhadem','Čeká – částečně','Čeká – bez dat'].map((l,i)=>`<span title="${descriptions[i]}"><span style="color:${colors[i]}">●</span> ${l} (${counts[i]})</span>`).join('')}</div>${data.map(({v,c,pct,status})=>`<div style="display:flex;align-items:center;gap:10px 20px;flex-wrap:wrap;padding:9px 0;border-top:1px solid #e2e8f0;font-size:12px"><div style="flex:1;min-width:145px"><b>${safeText(v.model)}</b><div class="muted">${safeText(v.plate)}</div></div><div style="width:155px;max-width:100%"><div><span style="color:${colors[status]}">●</span> ${labels[status]} · ${fmt(pct)} %</div><div style="height:5px;width:120px;max-width:100%;background:#e2e8f0;border-radius:4px;overflow:hidden;margin-top:5px;display:flex"><div style="height:100%;width:${pct}%;background:${colors[status]}"></div><div style="width:${Math.max(0,100*elapsed/days-pct)}%;background:#cbd5e1"></div><div style="width:${100*future/days}%;background:#f1f5f9"></div></div></div><div style="min-width:115px"><b>${c.average===null?'—':(c.estimated?'≈ ':'')+rateFmt(c.average)+' l/100 km'}</b><div class="muted">${fmt(c.covered/86400000)} / ${days} dní${finished?'':` · ${future} dní dosud neuplynulo`}</div></div><div class="muted" style="min-width:110px">${fmt(c.km)} km · ${fmt(c.liters)} l<div>${status>=2?'Čeká na údaje':'Hotovo'}</div></div></div>`).join('')||'<p class="muted">Žádná vozidla.</p>'}<details style="font-size:12px;color:#64748b;margin-top:8px"><summary style="cursor:pointer">Jak číst graf?</summary>${descriptions.map((d,i)=>`<div style="margin-top:5px"><span style="color:${colors[i]}">●</span> ${d}</div>`).join('')}<p>Šedá část = uplynulé nepokryté dny. Světle šedá = dosud neuplynulé dny (včetně dneška). Dnešek se počítá až po jeho skončení. Další plná nádrž může zpětně uzavřít měsíc. Pokrytí dní není skutečný denní nájezd.</p></details>`;
}
function renderOverview(){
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

 renderClosure();
 applySectionModes();
}
function render(){
 document.getElementById("date").max=todayISO();
 fillSelects();
 renderConsumption();
 renderOverview();
 const row=r=>`<tr><td>${dateFmt(r.date)}</td><td><b>${r.plate}</b></td><td>${r.driver}</td><td>${fmt(r.liters)} l</td><td>${fmt(r.km)} km</td><td>${r.full==="Ano"||r.full==="Ne"?r.full:"Neuvedeno"}</td><td>${money(r.total/r.liters)}</td><td>${money(r.total)}</td><td><span class="tag ${r.uta==="Ano"?"":"no"}">${r.uta}</span></td><td>${safeText(r.country)}</td><td>${safeText(r.station||"Neuvedeno")}</td><td>${safeText(r.note||"—")}</td></tr>`;

 const q=(document.getElementById("search")?.value||"").toLocaleLowerCase("cs"),m=document.getElementById("monthFilter")?.value||"";
 const hf=id=>document.getElementById(id).value;
 for(const [id,label,values] of [['historyYear','Všechny roky',[...new Set([String(new Date().getFullYear()),...records.map(r=>r.date.slice(0,4))])].sort().reverse()],['historyVehicle','Všechna vozidla',vehicles.filter(v=>matchesType(v.plate,'historyType')).map(v=>v.plate)],['historyDriver','Všichni řidiči',drivers],['historyCountry','Všechny státy',[...new Set(records.map(r=>r.country).filter(Boolean))]]]){const e=document.getElementById(id),old=e.value;e.innerHTML='<option value="">'+label+'</option>'+values.map(v=>`<option value="${safeText(v)}">${safeText(v)}</option>`).join('');e.value=values.includes(old)?old:'';}
 const match=(value,filter)=>!filter||(filter==='unknown'?!['Ano','Ne'].includes(value):value===filter);
 let filtered=records.filter(r=>r.date<=todayISO()&&(!hf('historyYear')||r.date.startsWith(hf('historyYear')+'-'))&&matchesType(r.plate,'historyType')&&match(r.plate,hf('historyVehicle'))&&match(r.driver,hf('historyDriver'))&&match(r.full,hf('historyFull'))&&match(r.uta,hf('historyUta'))&&match(r.country,hf('historyCountry'))&&(!q||(r.plate+" "+r.driver).toLocaleLowerCase("cs").includes(q))&&(!m||r.date.slice(0,7)===m)).sort((a,b)=>b.date.localeCompare(a.date));
 const ht=overviewTotals(filtered);document.getElementById('historyTotals').innerHTML=`<div class="hint">Celkové náklady podle filtrů</div><div class="stat-value">${money(ht.cost)}</div><div class="hint">${ht.count} tankování · ${fmt(ht.liters)} l</div>`;
 document.getElementById("historyRows").innerHTML=filtered.map(row).join("")||'<tr><td colspan="12" class="empty">Žádné záznamy neodpovídají filtru.</td></tr>';
 let months=[...new Set([...records.map(r=>r.date.slice(0,7)),...(m?[m]:[])])].sort().reverse();let mf=document.getElementById("monthFilter"),old=mf.value;mf.innerHTML='<option value="">Všechny měsíce</option>'+months.map(x=>`<option value="${x}">${monthName(x+"-01")}</option>`).join("");mf.value=old;
 document.getElementById("driverRows").innerHTML=drivers.map(d=>`<tr><td>${d}</td><td><span class="tag">Aktivní</span></td></tr>`).join("");
 yearOptions("vehicleYear");yearOptions("exportYear");fillVehicleFilter("exportVehicle","exportType");
 document.getElementById("vehicleRows").innerHTML=vehicles.map((v,i)=>{const filter=document.getElementById("vehicleTypeFilter").value;if(filter&&v.type!==filter)return "";const c=consumption(v.plate,records,document.getElementById("vehicleYear").value);return `<tr><td><b>${safeText(v.plate)}</b></td><td>${safeText(v.model)}</td><td><select aria-label="Typ vozidla ${safeText(v.plate)}" onchange="editVehicleType(${i},this.value)">${vehicleTypes.map(t=>`<option ${t===v.type?"selected":""}>${t}</option>`).join("")}</select></td><td>${v.capacity?fmt(v.capacity)+' l':'Neuvedeno'} <button class="btn secondary" onclick="editCapacity(${i})">Upravit</button></td><td>${c.average===null?'<span class="muted">Nedostatek dat</span>':'<span class="cons-table-value '+rateClass(c.average)+'">'+rateFmt(c.average)+' <small>l/100 km</small></span>'}</td><td>${c.last?fmt(c.last.rate)+' l/100 km · '+dateFmt(c.last.date):'—'}</td><td><span class="tag">Aktivní</span></td><td><button class="btn secondary" onclick="openVehicleHistory(${i})">Historie tankování</button></td></tr>`;}).join("")||'<tr><td colspan="8" class="empty">Žádná vozidla tohoto typu.</td></tr>';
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
 const l=t.match(/(?:litry|množství|objem|quantity)\s*[:=]?\s*(\d+[,.]\d+)\s*(?:l|ltr)?\b/i)||t.match(/\b(\d+[,.]\d+)\s*(?:l|ltr|litres|liter)\b/i);if(l&&num(l[1])>0)out.liters=num(l[1]);
 const c=t.match(/(?:celkem(?:\s+k\s+úhradě)?|k\s+úhradě|total)\s*[:=]?\s*(\d[\d ]*(?:[,.]\d{2})?)\s*(?:Kč|Kc|CZK)(?![A-Za-z])/i);if(c&&num(c[1])>0)out.total=num(c[1]);
 const k=t.match(/(?:stav\s+tachometru\s*km|tachometr|odometer|stav\s*km|kilometerstand|stav\s+tachometru\s*km)\s*[:=]?\s*(\d[\d ]*)/i);if(k)out.km=num(k[1]);
 const norm=x=>x.toUpperCase().replace(/[^A-Z0-9]/g,'');const plate=t.match(/(?:SPZ|RZ|registrační značka|kennzeichen)\s*[:=]?\s*([0-9A-Z]{3}\s?[0-9A-Z]{4})\b/i);if(plate){const v=vehicles.find(v=>norm(v.plate)===norm(plate[1]));if(v)out.car=v.plate;}
 if(/\bUTA\b/i.test(t))out.uta='Ano';
 if(/Česká republika|Czech Republic|Czechia|CZE[- ]/i.test(t))out.country='Česká republika';
 if(/plná nádrž\s*[:=]\s*ano|^\s*plná\s*$/im.test(t))out.full='Ano';else if(/plná nádrž\s*[:=]\s*ne\b/i.test(t))out.full='Ne';
 const compact=norm(t); if(!out.car){const matches=vehicles.filter(v=>compact.includes(norm(v.plate)));if(matches.length===1)out.car=matches[0].plate;}
 const names=drivers.filter(d=>t.toLocaleLowerCase("cs").includes(d.toLocaleLowerCase("cs")));if(names.length===1)out.driver=names[0];
 return out;
}
function applyReceipt(t){applyData(parseReceipt(t));}
function applyData(data){if(data.car&&!matchesType(data.car,"newType")){document.getElementById("newType").value="";fillSelects();}const fields={driver:"Řidič",car:'SPZ',date:'Datum',liters:'Litry',km:'Tachometr',total:'Cena v Kč',country:'Stát',uta:'UTA',full:'Plná nádrž'};for(const id of Object.keys(fields))el(id).value=data[id]??(['full','uta'].includes(id)?'Neznámé':'');calc();el('scanReview').replaceChildren();for(const [id,label] of Object.entries(fields)){const row=document.createElement('div');row.style.color=data[id]!==undefined?'#23845b':'#b45309';row.textContent=label+': '+(data[id]!==undefined?'nalezen návrh – '+data[id]:'nenalezeno, doplňte podle potřeby');el('scanReview').append(row);}const v=vehicles.find(v=>v.plate===data.car);if(v?.capacity && data.liters>v.capacity){const w=document.createElement('div');w.style.color='#b45309';w.textContent='Pozor: množství překračuje kapacitu nádrže '+v.capacity+' l.';el('scanReview').append(w);}el('scanStatus').textContent='Zkontrolujte návrhy a doplňte chybějící údaje. Výsledek není automaticky uložen.';}
el('receiptFile').addEventListener('change',e=>{scanGeneration++;if(receiptURL)URL.revokeObjectURL(receiptURL);const f=e.target.files[0];el('fileName').textContent=f?'Přiloženo: '+f.name:'';el('receiptText').value='';el('scanReview').textContent='';el('scanStatus').textContent='';el('receiptPreview').style.display=f?'block':'none';receiptURL=f?URL.createObjectURL(f):null;if(f)el('receiptPreview').src=receiptURL;el('scanBtn').disabled=!f||scanning;});
el('parseBtn').onclick=()=>{scanGeneration++;applyReceipt(el('receiptText').value);};
el('sampleBtn').onclick=()=>{resetScan();el('fileName').textContent='Ukázka – ručně ověřený přepis dodané účtenky (nejde o živé AI)';el('receiptText').value='Jan Novák\nCZE-76312 Vizovice\nUTA\n2AB 1234\nDatum,cas: 04.09.2026 11:44:37\n236,06 l/ks/mnoz.\nCelkem 10504,70 Kc\nStav tachometru km: 84144\nPLNÁ';applyReceipt(el('receiptText').value);};
let ocrLoad;function loadOCR(){if(window.Tesseract)return Promise.resolve();if(!ocrLoad)ocrLoad=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';script.onload=resolve;script.onerror=()=>{ocrLoad=null;reject(Error('Knihovnu OCR nelze načíst'));};document.head.append(script);});return ocrLoad;}
el('ocrBtn').onclick=async()=>{const f=el('receiptFile').files[0];if(!f||scanning)return;const gen=++scanGeneration;scanning=true;el('scanBtn').disabled=true;el('scanStatus').textContent='Načítám OCR…';try{await loadOCR();const result=await Tesseract.recognize(f,'ces+eng',{logger:m=>{if(gen===scanGeneration)el('scanStatus').textContent='Rozpoznávání: '+m.status+' '+Math.round((m.progress||0)*100)+' %';}});if(gen===scanGeneration){el('receiptText').value=result.data.text;applyReceipt(result.data.text);}}catch(e){if(gen===scanGeneration)el('scanStatus').textContent='Rozpoznání selhalo. Zkuste jinou fotografii nebo vložte text ručně.';}finally{scanning=false;el('scanBtn').disabled=!el('receiptFile').files[0];}};
el('scanBtn').onclick=async()=>{const f=el('receiptFile').files[0];if(!f||scanning)return;if(location.protocol==='file:'){el('scanStatus').textContent='AI vyžaduje spuštění server.py podle návodu. Můžete použít záložní OCR.';return;}const gen=++scanGeneration;scanning=true;el('scanBtn').disabled=true;el('scanStatus').textContent='AI analyzuje fotografii…';try{const res=await fetch('/api/receipt',{method:'POST',headers:{'Content-Type':f.type},body:f});const d=await res.json();if(!res.ok)throw Error(d.error);if(gen!==scanGeneration)return;const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');const data={...d,car:vehicles.find(v=>norm(v.plate)===norm(d.plate))?.plate,driver:drivers.find(v=>norm(v)===norm(d.driver))};if(d.currency!=='CZK')delete data.total;for(const k of Object.keys(data))if(data[k]===null)delete data[k];applyData(data);if(d.plate&&!data.car)el('scanStatus').textContent+=' Nerozpoznaná SPZ v seznamu: '+d.plate;if(d.currency!=='CZK')el('scanStatus').textContent+=' Měna není potvrzena jako CZK; cenu doplňte ručně.';}catch(e){if(gen===scanGeneration)el('scanStatus').textContent='AI: '+e.message;}finally{scanning=false;el('scanBtn').disabled=!el('receiptFile').files[0];}};
document.getElementById("fuelForm").addEventListener("submit",e=>{e.preventDefault();let r={id:Date.now(),plate:car.value,driver:driver.value,date:date.value,liters:Number(liters.value),km:Number(km.value),full:full.value,total:Number(total.value),uta:uta.value,country:country.value,station:el("station").value.trim(),note:note.value};if(!r.date||r.date>todayISO()){toast("Datum tankování nesmí být v budoucnosti.");return}if(!vehicles.some(v=>v.plate===r.plate)){toast("SPZ není v seznamu vozidel.");return}if(!drivers.includes(r.driver)){toast("Řidič není v seznamu.");return}const v=vehicles.find(v=>v.plate===r.plate);if(v.capacity&&r.liters>v.capacity&&!confirm("Natankované množství překračuje objem nádrže. Přesto uložit?"))return;if(records.some(x=>x.plate===r.plate&&x.date===r.date&&x.km===r.km&&x.liters===r.liters&&x.total===r.total)&&!confirm("Možná duplicitní účtenka. Přesto uložit?"))return;records.push(r);saveRecord(r);e.target.reset();resetScan();document.getElementById("fileName").textContent="";document.getElementById("unitPrice").value="";toast("Tankování bylo uloženo.");showPage("history")});
function addDriver(){let n=prompt("Zadejte jméno a příjmení řidiče:");if(n&&n.trim()){if(drivers.includes(n.trim()))return toast("Tento řidič už existuje.");drivers.push(n.trim());save();render();toast("Řidič přidán.")}}
function addVehicle(){let p=prompt("Zadejte SPZ vozidla:");if(!p||!p.trim())return;let model=prompt("Značka a model vozidla:")||"Neuvedeno";p=p.trim().toUpperCase();if(vehicles.some(v=>v.plate===p))return toast("Tato SPZ už existuje.");let raw=prompt("Objem nádrže v litrech (nepovinné):");let capacity=raw?Number(raw.replace(",",".")):null;if(raw&&(!Number.isFinite(capacity)||capacity<=0))return toast("Neplatný objem nádrže.");let choice=prompt("Typ vozidla: 1 – Autobus, 2 – Kamion, 3 – Osobní automobil, 4 – Dodávka, 5 – Nezařazeno","5");if(choice===null)return;let type=vehicleTypes[Number(choice)-1];if(!type)return toast("Neplatný typ vozidla.");vehicles.push({plate:p,model,capacity,type});save();render();toast("Vozidlo přidáno.")}
function exportCSV(){let headers=["SPZ","Typ vozidla","Jméno řidiče","Datum","Litry","Stav km","Plná nádrž","Celková cena Kč","Cena za litr Kč","Měsíc","UTA karta","Stát","Místo tankování","Poznámka"];let rows=records.filter(r=>r.date<=todayISO()&&matchesType(r.plate,"exportType")&&(!document.getElementById("exportVehicle").value||r.plate===document.getElementById("exportVehicle").value)&&(!document.getElementById("exportYear").value||r.date.startsWith(document.getElementById("exportYear").value+"-"))).map(r=>[r.plate,typeOf(r.plate),r.driver,r.date,r.liters,r.km,r.full,r.total,(r.total/r.liters).toFixed(2),monthName(r.date),r.uta,r.country,r.station||"",r.note||""]);let csv=[headers,...rows].map(a=>a.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(";")).join("\r\n");let blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="fuelcontrol-evidence.csv";a.click();URL.revokeObjectURL(url);toast("CSV export připraven.")}
// date default today
document.getElementById("date").value=todayISO();
document.getElementById("date").max=todayISO();
render();
for(const id of ["overviewYear","consYear","historyYear","vehicleYear","exportYear"])document.getElementById(id).value=String(new Date().getFullYear());
render();
applySectionModes();
watchData({
 initial:()=>({drivers:legacy("drivers",seedDrivers),vehicles:normalizeVehicles(legacy("vehicles",seedVehicles)),records:legacy("records",seedRecords)}),
 onData:d=>{drivers=d.drivers;vehicles=normalizeVehicles(d.vehicles);records=d.records;render();}
});
let lastCalendarDay=todayISO();setInterval(()=>{if(todayISO()!==lastCalendarDay){lastCalendarDay=todayISO();render();}},30000);

// inline onclick handlers in the markup need these on window (ES modules don't leak globals)
Object.assign(window, { openStat, navigateStep, showPage, renderOverview, syncMonthYear, renderClosure, changeClosureYear, renderConsumption, fillSelects, clearHistoryFilters, addDriver, addVehicle, render, fillVehicleFilter, exportCSV, setSectionMode, editVehicleType, editCapacity, openVehicleHistory });

<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#18222e">
<title>JANCIK transport | FuelControl</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/icon-180.png">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<meta name="apple-mobile-web-app-title" content="FuelControl">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="mobile-web-app-capable" content="yes">
@vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
@verbatim
<div id="authGate" class="auth-gate"><div class="auth-card"><h1>FuelControl</h1><p id="authMsg">Načítám…</p>
<div id="authForms" hidden>
 <div class="segmented" role="tablist" aria-label="Přihlášení nebo registrace"><button type="button" role="tab" id="tabLogin" aria-selected="true">Přihlášení</button><button type="button" role="tab" id="tabRegister" aria-selected="false">Registrace</button></div>
 <form id="authForm" class="auth-form" novalidate>
  <div class="field"><label for="authUser" id="authUserLabel">Uživatelské jméno nebo e-mail</label><input id="authUser" autocomplete="username" autocapitalize="none" spellcheck="false" required></div>
  <div class="field" id="authNameField" hidden><label for="authDisplay">Jméno a příjmení (nepovinné)</label><input id="authDisplay" autocomplete="name" maxlength="60"></div>
  <div class="field"><label for="authPass">Heslo</label><input id="authPass" type="password" autocomplete="current-password" required></div>
  <div class="field" id="authPass2Field" hidden><label for="authPass2">Heslo znovu</label><input id="authPass2" type="password" autocomplete="new-password"></div>
  <p id="authError" class="auth-error" role="alert"></p>
  <button type="submit" class="btn" id="authSubmit">Přihlásit</button>
 </form>
 <div class="auth-or"><span>nebo</span></div>
 <button type="button" id="authBtn" class="btn secondary">Přihlásit přes Google</button>
</div>
<div id="authPending" class="auth-pending" hidden>
 <div class="code-box"><span class="code-label">Váš kód</span><code id="authCode"></code><button type="button" class="btn secondary" id="authCopy">Kopírovat kód</button></div>
 <ol class="auth-steps"><li>Pošlete tento kód správci aplikace.</li><li>Správce vás schválí: ve Firestore přidá do kolekce <b>allowed</b> dokument s tímto kódem.</li><li>Potom klikněte na Zkontrolovat přístup.</li></ol>
 <button type="button" class="btn" id="authRetry">Zkontrolovat přístup</button>
</div>
<button type="button" id="authOut" class="btn ghost" hidden>Odhlásit</button></div></div>
<dialog id="statDetail" class="stat-detail"><div class="cardhead"><h2 id="statDetailTitle"></h2><button class="btn secondary" onclick="document.getElementById('statDetail').close()">Zavřít ×</button></div><p id="statDetailPeriod" class="hint"></p><div id="statDetailBody" class="tablewrap"></div><button class="btn" style="margin-top:16px" onclick="document.getElementById('statDetail').close();openStat('count')">Zobrazit jednotlivá tankování</button></dialog>
<div class="shell">
<aside>
 <div class="brand"><div class="brandmark"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg></div><div><strong>JANCIK <span>transport</span></strong><small>FuelControl</small></div></div>
 <nav>
  <button class="navbtn active" data-page="dashboard"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span>Přehled</span></button>
  <button class="navbtn nav-new" data-page="new"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg><span class="long">Nové tankování</span><span class="short">Tankovat</span></button>
  <button class="navbtn" data-page="history"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.6-6.4M3 4v4h4M12 7v5l3 2"/></svg><span class="long">Historie tankování</span><span class="short">Historie</span></button>
  <button class="navbtn" data-page="drivers"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>Řidiči</span></button>
  <button class="navbtn" data-page="vehicles"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg><span>Vozidla</span></button>
  <button class="navbtn" data-page="export"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>Export dat</span></button>
 </nav>
</aside>
<main>
 <header class="topbar"><div class="nav-heading"><div class="header-brand"><span class="brandmark"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg></span><span>JANCIK <b>transport</b></span></div><div class="nav-arrows"><button type="button" id="navBack" onclick="navigateStep(-1)" title="Zpět" aria-label="Zpět" disabled><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" id="navForward" onclick="navigateStep(1)" title="Vpřed" aria-label="Vpřed" disabled><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div><div class="company-heading"><span class="crumb">FuelControl</span><h1 id="pageTitle">Přehled</h1></div></div><div class="top-right"><button type="button" id="installBtn" class="btn ghost install" hidden aria-label="Přidat aplikaci na plochu"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>Přidat na plochu</span></button><span class="today" id="todayLabel"></span><div class="userpill"><div class="avatar" id="userInitial" aria-hidden="true"></div><span id="userName"></span></div><button type="button" id="signOutBtn" class="btn ghost signout" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/></svg><span>Odhlásit</span></button></div></header>
 <div class="content">
  <section class="page active" id="dashboard">
   <div class="welcome"><div><h2>Přehled</h2><p>Souhrn tankování, nákladů a spotřeby vozového parku.</p></div><button class="btn" onclick="showPage('new')"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Přidat tankování</span></button></div>
   <button type="button" class="period-toggle" aria-expanded="false" aria-controls="overviewPeriod" onclick="const o=this.getAttribute('aria-expanded')!=='true';this.setAttribute('aria-expanded',o);document.getElementById('overviewPeriod').classList.toggle('open',o)"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg><span>Filtr období</span><svg class="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="period-bar" id="overviewPeriod" role="group" aria-label="Období přehledu"><label>Typ vozidla <select id="overviewType" aria-label="Typ vozidla" onchange="renderOverview()"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></label><label>Vozidlo <select id="overviewVehicle" onchange="renderOverview()"></select></label><label>Měsíc a rok <input type="month" id="overviewMonth" onchange="syncMonthYear('overviewMonth','overviewYear');renderOverview()"></label><label>Celý rok <select id="overviewYear" onchange="document.getElementById('overviewMonth').value='';renderOverview()"></select></label><button class="btn secondary" onclick="document.getElementById('overviewMonth').value='';document.getElementById('overviewYear').value='';document.getElementById('overviewVehicle').value='';document.getElementById('overviewType').value='';renderOverview()">Vymazat filtry</button><span id="overviewLabel" class="hint"></span></div>
      <div class="section-heading"><h3>Souhrn provozu</h3><span id="statsSwitch"></span></div><div class="stats">
    <div class="card stat-link" role="button" tabindex="0" onclick="openStat('count')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStat('count')}"><span class="stat-icon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.6-6.4M3 4v4h4M12 7v5l3 2"/></svg></span><div class="stat-label">Celkem tankování</div><div class="stat-value" id="statCount">3</div><div class="stat-sub">V evidenci</div><span class="stat-arrow" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span></div>
    <div class="card stat-link" role="button" tabindex="0" onclick="openStat('liters')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStat('liters')}"><span class="stat-icon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg></span><div class="stat-label">Natankováno celkem</div><div class="stat-value" id="statLiters">139,8 l</div><div class="stat-sub">Součet litrů</div><span class="stat-arrow" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span></div>
    <div class="card stat-link" role="button" tabindex="0" onclick="openStat('cost')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStat('cost')}"><span class="stat-icon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/></svg></span><div class="stat-label">Celkové náklady</div><div class="stat-value" id="statCost">5 348,60 Kč</div><div class="stat-sub">Součet účtenek</div><span class="stat-arrow" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span></div>
    <div class="card stat-link" role="button" tabindex="0" onclick="openStat('cars')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStat('cars')}"><span class="stat-icon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg></span><div class="stat-label">Vozidla v evidenci</div><div class="stat-value" id="statCars">3</div><div class="stat-sub">Vozový park</div><span class="stat-arrow" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span></div>
   </div>
   <div class="card closure-card">
    <div class="closure-toolbar"><div><h3>Uzavřenost spotřeby</h3><p class="hint">Kolik dní měsíce už pokrývá vypočitatelná spotřeba.</p></div>
     <div class="closure-controls"><div class="month-stepper" role="group" aria-label="Měsíc uzavřenosti"><button type="button" id="closurePrev" onclick="stepClosureMonth(-1)" aria-label="Předchozí měsíc"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><input type="month" id="closureMonth" aria-label="Měsíc" onchange="syncMonthYear('closureMonth','closureYear');renderClosure()"><button type="button" id="closureNext" onclick="stepClosureMonth(1)" aria-label="Další měsíc"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div><label class="closure-filter">Typ vozidla<select id="closureType" onchange="renderClosure()"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></label><label class="closure-filter">Vozidlo<select id="closureVehicle" onchange="renderClosure()"></select></label>
     <label class="switch"><input type="checkbox" id="closureAll" role="switch" onchange="renderClosure()"><span>Všechny měsíce</span></label></div></div>
    <div hidden><select id="closureYear" onchange="changeClosureYear()"></select></div>
    <div id="closureChart" aria-live="polite"></div>
   </div>
   <div class="card" style="margin-bottom:17px"><div class="cardhead"><h3>Měsíční souhrn tankování a nákladů</h3></div><div id="overviewMonthly" class="tablewrap"></div></div>
      <div class="grid2">
    <div class="card"><div class="cardhead"><h3>Poslední tankování</h3><button class="btn secondary" onclick="showPage('history')">Zobrazit vše</button></div><div class="tablewrap"><table><thead><tr><th>Datum</th><th>SPZ</th><th>Řidič</th><th>Litry</th><th>Celkem</th></tr></thead><tbody id="recentRows"></tbody></table></div></div>
    <div class="card"><div class="cardhead"><h3>Rychlý přístup</h3></div><div class="quick">
     <button type="button" class="quickitem" onclick="showPage('new')"><span class="quickicon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg></span><span><strong>Zaevidovat tankování</strong><small>Přidat nový záznam do evidence</small></span></button>
     <button type="button" class="quickitem" onclick="showPage('drivers')"><span class="quickicon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></span><span><strong>Spravovat řidiče</strong><small>Upravit seznam řidičů</small></span></button>
     <button type="button" class="quickitem" onclick="showPage('export')"><span class="quickicon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg></span><span><strong>Stáhnout přehled</strong><small>Exportovat data do CSV</small></span></button>
    </div></div>
   </div>
  </section>
  <section class="page" id="new">
   <div class="welcome"><div><h2>Nové tankování</h2><p>Přidejte záznam. Cena za litr a měsíc se dopočítají automaticky.</p></div></div>
   <div class="card">
    <div class="upload"><span class="upload-icon"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span><b>Automatické čtení účtenky</b><div class="hint">Nahrajte fotografii účtenky a spusťte rozpoznání. Text se čte přímo v prohlížeči (OCR), nic se nikam neodesílá. Údaje vždy zkontrolujte.</div><input id="receiptFile" type="file" accept="image/*"><div id="fileName" class="hint"></div><img id="receiptPreview" alt="Náhled účtenky" style="display:none;max-height:240px;max-width:100%;margin:12px auto"><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0"><button type="button" class="btn" id="scanBtn" disabled>Rozpoznat účtenku</button></div><div id="scanStatus" role="status" class="hint"></div><details style="text-align:left;margin-top:10px"><summary>Rozpoznaný text / ruční vložení textu</summary><textarea id="receiptText" rows="7" style="width:100%;margin:8px 0" placeholder="Text účtenky"></textarea><button type="button" class="btn light" id="parseBtn">Vyplnit z textu</button></details><div id="scanReview" style="text-align:left;margin-top:10px"></div></div>
    <form id="fuelForm" style="margin-top:20px">
     <div class="formgrid">
      <div class="field"><label for="newType">Typ vozidla (filtr SPZ)</label><select id="newType" aria-label="Typ vozidla" onchange="fillSelects()"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></div><div class="field"><label for="car">SPZ vozidla *</label><select id="car" required></select></div>
      <div class="field"><label for="driver">Jméno řidiče *</label><select id="driver" required></select></div>
      <div class="field"><label for="date">Datum tankování *</label><input id="date" type="date" required></div>
      <div class="field"><label for="liters">Natankováno (l) *</label><input id="liters" type="number" min="0.01" step="0.01" placeholder="Např. 52,40" required></div>
      <div class="field"><label for="km">Stav tachometru (km) *</label><input id="km" type="number" min="0" step="1" placeholder="Např. 125430" required></div>
      <div class="field"><label for="full">Plná nádrž? (nepovinné)</label><select id="full"><option value="Neznámé">Neuvedeno</option><option>Ano</option><option>Ne</option></select></div>
      <div class="field"><label for="total">Celková cena (Kč) *</label><input id="total" type="number" min="0.01" step="0.01" placeholder="Např. 2000" required></div>
      <div class="field"><label>Cena za litr (automaticky)</label><input id="unitPrice" disabled placeholder="Dopočítá se z ceny a litrů"></div>
      <div class="field"><label for="uta">UTA karta?</label><select id="uta"><option>Neznámé</option><option>Ano</option><option>Ne</option></select></div>
      <div class="field"><label for="country">Stát tankování *</label><select id="country" required><option value="">Vyberte stát</option><option>Česká republika</option><option>Slovensko</option><option>Rakousko</option><option>Německo</option><option>Polsko</option><option>Maďarsko</option><option>Jiný / neuvedeno</option></select></div>
      <div class="field span2"><label for="station">Místo tankování / čerpací stanice (nepovinné)</label><input id="station" placeholder="Např. Brno – čerpací stanice"></div><div class="field span2"><label for="note">Poznámka (nepovinné)</label><input id="note" placeholder="Např. číslo účtenky nebo doplňující informace"></div>
     </div>
     <div class="formactions"><button type="button" class="btn secondary" onclick="showPage('dashboard')">Zrušit</button><button type="submit" class="btn">Uložit tankování</button></div>
    </form>
   </div>
  </section>
  <section class="page" id="history">
   <div class="welcome"><div><h2>Historie tankování</h2><p>Vyhledávejte a kontrolujte uložené záznamy.</p></div><button class="btn" onclick="showPage('new')"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Přidat tankování</span></button></div>
   <div class="card"><details class="filter-panel" open><summary>Filtry tankování</summary><div class="filters"><input id="search" placeholder="Hledat SPZ nebo řidiče…"><select id="monthFilter"><option value="">Všechny měsíce</option></select><select id="historyYear" aria-label="Rok"></select><select id="historyType" aria-label="Typ vozidla"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select><select id="historyVehicle" aria-label="Vozidlo"></select><select id="historyDriver" aria-label="Řidič"></select><select id="historyFull" aria-label="Plná nádrž"><option value="">Plná nádrž: vše</option><option>Ano</option><option>Ne</option><option value="unknown">Neuvedeno</option></select><select id="historyUta" aria-label="UTA"><option value="">UTA: vše</option><option>Ano</option><option>Ne</option><option value="unknown">Neuvedeno</option></select><select id="historyCountry" aria-label="Stát"></select><button class="btn secondary" onclick="clearHistoryFilters()">Vymazat filtry</button></div></details><div id="historyTotals" class="card" style="margin:12px 0;background:#edf5ff"></div><div class="tablewrap"><table><thead><tr><th>Datum</th><th>SPZ</th><th>Řidič</th><th>Litry</th><th>Stav km</th><th>Plná</th><th>Cena/l</th><th>Celkem</th><th>UTA</th><th>Stát</th><th>Místo / stanice</th><th>Poznámka</th><th>Akce</th></tr></thead><tbody id="historyRows"></tbody></table></div></div>
  </section>
  <section class="page" id="drivers">
   <div class="welcome"><div><h2>Řidiči</h2><p>Seznam zaměstnanců.</p></div></div>
   <div class="card"><div class="cardhead"><h3>Seznam řidičů</h3><button class="btn" onclick="openDriverForm()"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Přidat řidiče</span></button></div><div class="tablewrap"><table><thead><tr><th>Jméno a příjmení</th><th>Telefon</th><th>Řidičský průkaz</th><th>Tankování</th><th>Stav</th><th></th></tr></thead><tbody id="driverRows"></tbody></table></div></div>
  </section>
  <section class="page" id="vehicles">
   <div class="welcome"><div><h2>Vozidla</h2><p>Spotřeba se aktualizuje mezi potvrzenými plnými nádržemi. Zahrnuje i tankování bez údaje o plné nádrži. Kapacity lze upravit.</p></div><button class="btn" onclick="openVehicleForm()"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Přidat vozidlo</span></button></div>
   <div class="period-bar" role="group" aria-label="Období a typ vozidel"><label>Rok <select id="vehicleYear" onchange="syncVehicleFilters();render()"></select></label><label>Typ vozidla <select id="vehicleTypeFilter" onchange="syncVehicleFilters();render()"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></label></div>
   <div class="card"><div class="cardhead"><h3>Vozový park</h3></div><div class="tablewrap"><table><thead><tr><th>SPZ</th><th>Značka / model</th><th>Typ vozidla</th><th>Nádrž</th><th>Průměrná spotřeba</th><th>Poslední interval</th><th>Stav</th><th>Historie</th></tr></thead><tbody id="vehicleRows"></tbody></table></div></div>
   <div class="card" ><div class="cardhead"><h3>Průměrná spotřeba vozidel</h3></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0"><label>Období <input type="month" id="consMonth" onchange="syncMonthYear('consMonth','consYear');renderConsumption()"></label><label hidden>Rok <select id="consYear" onchange="document.getElementById('consMonth').value='';renderConsumption()"></select></label><button class="btn secondary" onclick="document.getElementById('consMonth').value='';document.getElementById('consYear').value='';renderConsumption()">Celá historie</button><label hidden>Typ vozidla <select id="consType" aria-label="Typ vozidla" onchange="renderConsumption()"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></label><label>Vozidlo <select id="consVehicle" onchange="renderConsumption()"></select></label></div><div id="consumptionSummary" class="cons-grid"></div><div id="monthlyChart" class="cons-compare"></div><div id="consumptionCompare" class="cons-compare"></div><p class="hint">Interval přes hranici měsíce se rozděluje odhadem podle dní. Nepokryté období není započteno.</p></div>
   
  </section>
  <section class="page" id="driverForm">
   <div class="card"><div class="cardhead"><h3 id="driverFormTitle">Nový řidič</h3><span id="drvStats" class="hint"></span></div>
    <form id="driverEditForm">
     <div class="formgrid">
      <div class="field"><label for="drvName">Jméno a příjmení *</label><input id="drvName" required maxlength="100" autocomplete="off"></div>
      <div class="field"><label for="drvPhone">Telefon (nepovinné)</label><input id="drvPhone" type="tel" maxlength="30" placeholder="Např. +420 777 123 456" autocomplete="off"></div>
      <div class="field"><label for="drvLicense">Číslo řidičského průkazu (nepovinné)</label><input id="drvLicense" maxlength="30" autocomplete="off"></div>
      <div class="field"><span class="field-label">Stav</span><label class="check"><input id="drvActive" type="checkbox" checked> Aktivní – lze vybrat u nového tankování</label></div>
      <div class="field span2"><label for="drvNote">Poznámka (nepovinné)</label><input id="drvNote" maxlength="200" autocomplete="off"></div>
     </div>
     <div class="formactions"><button type="button" class="btn danger" id="drvDelete" hidden>Smazat řidiče</button><button type="button" class="btn secondary" onclick="showPage('drivers')">Zrušit</button><button type="submit" class="btn">Uložit řidiče</button></div>
    </form>
   </div>
  </section>
  <section class="page" id="vehicleForm">
   <div class="card"><div class="cardhead"><h3 id="vehicleFormTitle">Nové vozidlo</h3></div>
    <form id="vehicleEditForm">
     <div class="formgrid">
      <div class="field"><label for="vehPlate">SPZ *</label><input id="vehPlate" required maxlength="12" autocomplete="off" placeholder="Např. 1AB 2345"><span id="vehPlateHint" class="hint" hidden>SPZ nelze změnit – odkazují na ni záznamy tankování.</span></div>
      <div class="field"><label for="vehName">Jméno (nepovinné)</label><input id="vehName" maxlength="40" autocomplete="off" placeholder="Např. Bílá dodávka, Autobus 2"></div>
      <div class="field"><label for="vehModel">Značka a model (nepovinné)</label><input id="vehModel" maxlength="60" autocomplete="off" placeholder="Např. Ford Transit"></div>
      <div class="field"><label for="vehType">Typ vozidla</label><select id="vehType"><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></div>
      <div class="field"><label for="vehCapacity">Objem nádrže v litrech (nepovinné)</label><input id="vehCapacity" type="number" min="1" step="0.1" placeholder="Např. 80"></div>
     </div>
     <div class="formactions"><button type="button" class="btn danger" id="vehDelete" hidden>Smazat vozidlo</button><button type="button" class="btn secondary" onclick="showPage('vehicles')">Zrušit</button><button type="submit" class="btn">Uložit vozidlo</button></div>
    </form>
   </div>
  </section>
  <section class="page" id="export">
   <div class="welcome"><div><h2>Export dat</h2><p>Stáhněte evidenci pro další zpracování.</p></div></div>
   <div class="card"><h3>Export evidence tankování</h3><p class="muted">Export zahrne záznamy vybraného roku (nebo všechny roky) včetně automaticky vypočítané ceny za litr a měsíce.</p><div class="filters export-row"><label>Rok <select id="exportYear"></select></label> <label>Typ vozidla <select id="exportType" aria-label="Typ vozidla" onchange="fillVehicleFilter('exportVehicle','exportType')"><option value="">Všechny typy</option><option>Autobus</option><option>Kamion</option><option>Osobní automobil</option><option>Dodávka</option><option>Nezařazeno</option></select></label> <label>Vozidlo <select id="exportVehicle"></select></label> <button class="btn" onclick="exportCSV()"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>Stáhnout CSV pro Excel</span></button></div></div>
  </section>
 </div>
</main>
</div><dialog id="iosInstall" class="stat-detail ios-install"><h2>Přidat na plochu</h2><ol class="auth-steps"><li>Dole v Safari klepněte na <b>Sdílet</b> (čtverec se šipkou nahoru).</li><li>Zvolte <b>Přidat na plochu</b>.</li><li>Potvrďte <b>Přidat</b>. Ikona FuelControl se objeví na ploše.</li></ol><button type="button" class="btn" onclick="this.closest('dialog').close()">Rozumím</button></dialog><div class="toast" id="toast" role="status" aria-live="polite"></div>
@endverbatim
</body>
</html>

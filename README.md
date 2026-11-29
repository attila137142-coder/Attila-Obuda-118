FIX  42  2026.11.29   Vasárnap  13.58-kor
FIX 42   2026.11.29   Vasárnap   13.58
<!DOCTYPE html>
<html lang="hu">
<head>
<meta charset="UTF-8">

<meta
  name="viewport"
  content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover"
>

<meta name="theme-color" content="#071018">

<title>ATTILA KÖZLEKEDÉS – FIX42 · JÁRMŰPANEL JAVÍTÁSOK · WIN10 / IPHONE XR</title>

<link
  rel="stylesheet"
  href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
>

<style>

:root{
  --bg:#071018;
  --panel:#0d1720;
  --panel2:#111f2a;
  --line:#263744;
  --text:#e9f2f7;
  --muted:#8fa5b3;
  --green:#39d98a;
  --red:#ff5b61;
  --blue:#55aaff;
  --yellow:#ffd166;
  --cyan:#5ee7ff;
}

*{
  box-sizing:border-box;
}

html,
body{
  width:100%;
  height:100%;
  margin:0;
  background:var(--bg);
  color:var(--text);
  font-family:Arial,Helvetica,sans-serif;
  overflow:hidden;
}

button,
input,
select{
  font:inherit;
}

button{
  border:1px solid #35505f;
  background:#142530;
  color:#eef7fb;
  border-radius:8px;
  padding:8px 10px;
  cursor:pointer;
}

button:hover{
  background:#1a3442;
}

button:active{
  transform:translateY(1px);
}

input,
select{
  background:#e9eef2;
  color:#eef7fb;
  border:1px solid #35505f;
  border-radius:7px;
  padding:8px 9px;
  outline:none;
}

input:focus,
select:focus{
  border-color:#5ee7ff;
}

#header{
  position:fixed;
  z-index:1000;
  top:0;
  left:0;
  right:0;
  min-height:64px;
  padding:7px 9px;
  background:#08131c;
  border-bottom:1px solid #263744;
  display:flex;
  align-items:center;
  gap:7px;
  flex-wrap:wrap;
}

.title{
  font-size:18px;
  font-weight:800;
  margin-right:auto;
  white-space:nowrap;
}

.badge{
  border:1px solid #35505f;
  border-radius:999px;
  padding:6px 9px;
  font-size:12px;
  background:#0e1c25;
  white-space:nowrap;
}

.badge.ok{
  border-color:#246b4b;
  color:#75efad;
}

.badge.err{
  border-color:#7d3137;
  color:#ff858a;
}

.badge.warn{
  border-color:#705c27;
  color:#ffe08a;
}

#apiKey{
  width:180px;
}

#map{
  position:fixed;
  top:64px;
  left:0;
  right:410px;
  bottom:0;
  background:#09141c;
}

#side{
  position:fixed;
  top:64px;
  right:0;
  bottom:0;
  width:410px;
  overflow:auto;
  background:var(--panel);
  border-left:1px solid #263744;
  padding:8px;
}

.panel{
  background:var(--panel2);
  border:1px solid var(--line);
  border-radius:10px;
  margin-bottom:8px;
  overflow:hidden;
}

.panel h3{
  margin:0;
  padding:9px 10px;
  font-size:14px;
  background:#0a151d;
  border-bottom:1px solid var(--line);
}

.panelBody{
  padding:9px;
}

.row{
  display:flex;
  justify-content:space-between;
  gap:10px;
  padding:4px 0;
  border-bottom:1px dotted #253640;
}

.row:last-child{
  border-bottom:0;
}

.k{
  color:var(--muted);
}

.v{
  text-align:right;
  word-break:break-word;
}

.controls{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:6px;
}

.controls .wide{
  grid-column:1/-1;
}

.searchGrid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:6px;
}

.searchGrid .wide{
  grid-column:1/-1;
}

.regionalTable{width:100%;border-collapse:collapse;font-size:12px}
.regionalTable th,.regionalTable td{border-bottom:1px solid #263744;padding:5px 4px;text-align:left;vertical-align:top}
.regionalTable th{color:#8fa5b3;position:sticky;top:0;background:#111f2a}
.regionalTable .rtProvider{font-weight:800;white-space:nowrap}
.regionalTable .rtDelay{font-weight:800;white-space:nowrap}
.regionalTable .rtBkk{color:#55aaff}.regionalTable .rtVolan{color:#ffd166}.regionalTable .rtMav{color:#c98cff}.regionalTable .rtHev{color:#39d98a}
.regionalWrap{max-height:360px;overflow:auto;border:1px solid #263744;border-radius:7px}
.radiusGrid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:5px;
  margin-top:6px;
}

.regionModeBtn.active{background:#14527a!important;border-color:#55c5ff!important;box-shadow:0 0 0 2px #55c5ff33}
.radiusGrid button.active{
  border-color:#5ee7ff;
  box-shadow:0 0 0 1px #5ee7ff inset;
}

.small{
  font-size:11px;
  color:var(--muted);
}

.vehicleCard{
  border:1px solid #2b414f;
  border-radius:9px;
  padding:9px;
  margin-top:7px;
  background:#0b1821;
  cursor:pointer;
}

.vehicleCard:hover{
  border-color:#4c7183;
}

.vehicleTop{
  display:flex;
  justify-content:space-between;
  gap:8px;
  align-items:center;
  margin-bottom:6px;
}

.vehicleTitle{
  font-size:15px;
  font-weight:800;
}

.sourceTag{
  font-size:10px;
  border:1px solid #3b5968;
  border-radius:999px;
  padding:3px 6px;
  color:#b9d8e5;
}

.field{
  display:flex;
  gap:8px;
  padding:3px 0;
  border-bottom:1px dotted #22333d;
}

.field:last-child{
  border-bottom:0;
}

.field b{
  min-width:108px;
  color:#8fa5b3;
}

.field span{
  flex:1;
  word-break:break-word;
}

.delay-red{
  color:#ff646b;
  font-weight:800;
}

.delay-blue{
  color:#66b5ff;
  font-weight:800;
}

.delay-green{
  color:#58e59a;
  font-weight:800;
}

.log{
  max-height:180px;
  overflow:auto;
  font-family:Consolas,monospace;
  font-size:11px;
  line-height:1.35;
  white-space:pre-wrap;
}

#vehicleCount{
  font-size:18px;
  font-weight:800;
  color:#5ee7ff;
}

.leaflet-popup-content-wrapper{
  background:#f7fbfd!important;
  color:#101820!important;
}

.leaflet-popup-content{
  color:#101820!important;
  margin:12px 14px!important;
}

.leaflet-popup-tip{
  background:#f7fbfd!important;
}

.popup{
  min-width:270px;
  color:#101820;
}

.popup .pf{
  display:flex;
  gap:8px;
  border-bottom:1px solid #d4dde2;
  padding:4px 0;
}

.popup .pf b{
  min-width:105px;
}

.popup .pdelay{
  font-weight:800;
}

@media(max-width:900px){

  html,
  body{
    overflow:auto;
  }

  #header{
    position:sticky;
    top:0;
    min-height:74px;
  }

  #map{
    position:relative;
    top:auto;
    left:auto;
    right:auto;
    bottom:auto;
    width:100%;
    height:58vh;
    min-height:360px;
  }

  #side{
    position:relative;
    top:auto;
    right:auto;
    bottom:auto;
    width:100%;
    border-left:0;
    padding:7px;
  }

  #apiKey{
    width:150px;
  }

  .title{
    font-size:16px;
  }

}


.wmLink{
  display:inline-block;
  margin:2px 5px 2px 0;
  padding:4px 7px;
  border:1px solid #3d6677;
  border-radius:6px;
  background:#102b38;
  color:#79e8ff;
  text-decoration:none;
  font-weight:700;
  font-size:11px;
}
.wmLink:hover{
  background:#174355;
  color:#ffffff;
}

/* FŐNÖK – részletes adatút diagnosztika */
#fonokPanel{border:2px solid #7d6cff;}
#fonokPanel h3{color:#d8d1ff;}
.fonokWrap{overflow:auto;max-height:42vh;}
.fonokTable{width:100%;border-collapse:collapse;font-size:12px;}
.fonokTable th,.fonokTable td{border-bottom:1px solid var(--line);padding:6px 5px;text-align:right;vertical-align:top;}
.fonokTable th:first-child,.fonokTable td:first-child{text-align:left;}
.fonokTable th{position:sticky;top:0;background:var(--panel2);z-index:1;}
.fok{color:var(--green);font-weight:700;}
.ferr{color:var(--red);font-weight:700;}
.fwarn{color:var(--yellow);font-weight:700;}
.fmuted{color:var(--muted);}
#fonokSummary{margin-top:8px;padding:8px;border-radius:8px;background:#09131b;line-height:1.45;}
.fonokTop5{margin-top:14px;padding-top:10px;border-top:1px solid var(--line);}
.fonokTop5 h4{margin:10px 0 6px;color:#d8d1ff;font-size:14px;}
.fonokTop5 p{margin:4px 0 8px;font-size:12px;line-height:1.4;}
.fonokTop5 .fonokWrap{max-height:32vh;}
.fonokTop5 .fonokTable th,.fonokTop5 .fonokTable td{text-align:left;}
.fonokTop5 .fonokTable td:nth-child(1),.fonokTop5 .fonokTable td:nth-child(4){white-space:nowrap;}
.fonokScore{font-weight:800;color:var(--green);}
.fonokFields{font-size:11px;line-height:1.45;min-width:160px;}


/* ATTILA 16:9 DESKTOP + VALOS NAPTAR / ISO HET PANEL */
#attilaCalendarPanel{background:linear-gradient(145deg,#06140f,#071018 72%);border:1px solid #1e9b68;border-radius:12px;padding:12px;margin:0 0 10px;box-shadow:0 4px 18px #0005;color:#effff7}
#attilaCalendarPanel h3{margin:0 0 10px;color:#43ed9b;font-size:15px;letter-spacing:.3px}
.atcal-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.atcal-box{background:#0b211a;border:1px solid #1c6548;border-radius:9px;padding:9px;text-align:center;min-width:0}
.atcal-label{font-size:11px;color:#8de6b9;font-weight:800;text-transform:uppercase}
.atcal-num{font-size:clamp(22px,2vw,32px);font-weight:900;color:#4bf0a0;line-height:1.25;margin:3px 0}
.atcal-pct{font-size:13px;color:#d4f8e4;font-weight:700}
.atcal-bar{height:10px;background:#263d36;border-radius:99px;overflow:hidden;margin-top:9px}
#atcalProgress{height:100%;width:0;background:linear-gradient(90deg,#12b76a,#54f0a6);border-radius:99px;transition:width .3s}
.atcal-week{display:flex;justify-content:space-between;gap:8px;margin-top:9px;border-top:1px solid #24523f;padding-top:8px;font-size:12px}
.atcal-week strong{color:#fff;font-size:18px}
#atcalClock{font-size:clamp(21px,2vw,29px);font-weight:900;letter-spacing:.5px;color:#fff;margin-top:4px}
#atcalDate{font-weight:800;font-size:14px;margin-top:3px}
#atcalYearPct{font-size:25px;font-weight:900;color:#4bf0a0}
#attilaUniversalBack{position:fixed;left:14px;bottom:14px;z-index:5000;padding:12px 18px;border:2px solid #39d98a;border-radius:12px;background:#09291d;color:#fff;font-size:15px;font-weight:900;box-shadow:0 3px 16px #0009}
#attilaUniversalBack:focus{outline:3px solid #8fffc3;outline-offset:2px}
@media(min-width:1100px){
  #map{right:390px!important}
  #side{width:390px!important}
  #header{min-height:64px}
}
@media(max-width:900px){#attilaCalendarPanel{order:-1}#attilaUniversalBack{left:10px;bottom:10px;font-size:13px;padding:10px 14px}}

</style>

<style>
.mobile-data-note{padding:10px;margin:8px 0;border:1px solid #777;border-radius:10px;font-size:13px;line-height:1.35;background:#111;color:#fff;}
@media (max-width:700px){
  #vehicleList{contain:content;}
  .vehicle-card{content-visibility:auto;contain:layout paint style;}
}
</style>

<style>
/* FIX39 – TELEFONOS KINÉZET + VÍZSZINTES GÖRGETÉS + MÁTRIX ÉJSZAKA
   Csak megjelenítés: adatforrás-logikát nem módosít. */
:root{
  --night-red:rgba(150,0,0,.075);
  --night-green:#63e6a5;
  --night-blue:#72b7ff;
  --night-purple:#c79cff;
  --night-redtext:#ff6d73;
}
#modeToggle{font-weight:800;min-width:118px;}
body.night-mode{
  background:#070708;
  --bg:#070708;
  --panel:#0d0b0d;
  --panel2:#120d10;
  --line:#3a2027;
  --text:#e8e0e4;
  --muted:#a78f98;
  /* FIX39: erősebb, de nem rikító rubinvörös MÁTRIX-fény */
  --matrix-red:rgba(205,18,38,.23);
  --matrix-red-soft:rgba(255,35,55,.10);
}
body.night-mode #header{
  background:linear-gradient(90deg,rgba(150,0,18,.24),#0b080a 52%,rgba(65,0,85,.12));
  border-bottom-color:#6a2630;
  box-shadow:0 2px 22px rgba(205,18,38,.20), inset 0 -1px 0 rgba(255,35,55,.10);
}
body.night-mode #side,
body.night-mode .panel,
body.night-mode .vehicleCard{
  background:linear-gradient(180deg,rgba(155,0,22,.075),rgba(0,0,0,.10));
}
body.night-mode #side{
  box-shadow:inset 5px 0 24px rgba(205,18,38,.16), inset -3px 0 18px rgba(205,18,38,.07);
}
body.night-mode .panel{
  box-shadow:0 0 14px rgba(205,18,38,.055);
}
body.night-mode .vehicleCard{
  box-shadow:0 0 12px rgba(205,18,38,.065);
}
body.night-mode .panel h3{background:rgba(90,0,0,.10);}
body.night-mode .vehicleTitle,
body.night-mode .field b{color:var(--night-green);}
body.night-mode .vehicleCard .field span{color:var(--night-blue);}
body.night-mode .vehicleCard .sourceTag{color:var(--night-purple);border-color:#553c68;}
body.night-mode .vehicleCard .delay-red{color:var(--night-redtext)!important;}
body.night-mode .vehicleCard .delay-blue{color:var(--night-blue)!important;}
body.night-mode .vehicleCard .delay-green{color:var(--night-green)!important;}
body.night-mode #vehicleCount,
body.night-mode #shownCount{color:var(--night-blue);}
body.night-mode button{background:#171015;border-color:#4b2730;}
body.night-mode button:hover{background:#21141b;}
body.night-mode input,body.night-mode select{background:#151116;color:#eee;border-color:#4b2730;}
body.night-mode .badge{background:#120d10;border-color:#4b2730;}
body.night-mode .badge.ok{color:var(--night-green);}
body.night-mode .badge.err{color:var(--night-redtext);}
body.night-mode .badge.warn{color:#e2c57e;}
body.night-mode #map{filter:saturate(.88) brightness(.78);}
body.night-mode .regionalTable .rtBkk{color:var(--night-blue)}
body.night-mode .regionalTable .rtMav{color:var(--night-purple)}
body.night-mode .regionalTable .rtHev{color:var(--night-green)}
body.night-mode .regionalTable .rtVolan{color:#d8b875}

@media (max-width:700px){
  html{overflow-x:hidden;overflow-y:auto;}
  body{overflow-x:hidden;overflow-y:auto;min-width:100%;}
  /* FIX39: a széles mobilpanelek saját vízszintes görgetést kapnak,
     így a jobb oldal nem vágódik le és nem tűnik el a teljes oldalról. */
  #side{overflow-x:auto!important;overflow-y:visible!important;-webkit-overflow-scrolling:touch;scrollbar-width:thin;}
  #side > *{width:max-content;max-width:none;}
  #header{position:sticky;min-height:0;padding:9px;gap:7px;align-items:center;}
  .title{font-size:18px;white-space:normal;line-height:1.15;width:100%;margin-right:0;}
  #header .badge{font-size:13px;padding:7px 9px;}
  #header button{font-size:15px;font-weight:800;padding:10px 12px;}
  #apiKey{width:210px;min-width:210px;font-size:15px;}
  #map{height:42vh;min-height:300px;position:relative;top:auto;left:auto;right:auto;width:100%;}
  #side{width:100%;position:relative;top:auto;right:auto;bottom:auto;border-left:0;padding:8px;overflow:visible;}
  .panel{margin-bottom:10px;border-radius:12px;}
  .panel h3{font-size:18px;padding:12px 13px;line-height:1.15;}
  .panelBody{padding:12px;}
  .row{font-size:16px;padding:7px 0;gap:14px;min-width:520px;}
  .k{font-size:16px;}
  .v{font-size:17px;font-weight:700;}
  .searchGrid{min-width:650px;}
  .searchGrid input,.searchGrid button,.controls button,.radiusGrid button{font-size:16px;min-height:44px;}
  .controls{min-width:650px;}
  .radiusGrid{min-width:650px;grid-template-columns:repeat(7,minmax(88px,1fr));}
  #vehicleList{contain:content;min-width:700px;width:max-content;}
  .vehicleCard{font-size:17px;padding:12px;margin-top:10px;border-radius:12px;}
  .vehicleTop{font-size:18px;margin-bottom:9px;}
  .vehicleTitle{font-size:20px;line-height:1.2;}
  .sourceTag{font-size:12px;padding:5px 7px;}
  .field{font-size:17px;gap:12px;padding:7px 0;min-width:680px;}
  .field b{min-width:145px;font-size:17px;}
  .field span{font-size:18px;line-height:1.25;}
  .delay-red,.delay-blue,.delay-green{font-size:20px!important;}
  .regionalWrap{min-width:900px;max-height:420px;font-size:15px;}
  .regionalTable{font-size:15px;}
  .regionalTable th,.regionalTable td{padding:8px 7px;}
  .log{font-size:13px;max-height:260px;min-width:650px;}
  .small{font-size:14px;line-height:1.4;}
  #githubPdfList,#pdfList{font-size:15px;min-width:650px;}
}

/* MÁV vasúti térkép – a szelvény/vonali km jelölések és MÁV adatok legyenek jól olvashatók. */
.mavRailLabel{font-weight:1000;font-size:16px;line-height:1.2;letter-spacing:.2px;-webkit-text-stroke:.25px currentColor;text-shadow:0 0 2px #fff,0 0 4px #fff,1px 1px 0 #fff,-1px -1px 0 #fff;}
.mavRailKm{font-weight:1000;font-size:16px;-webkit-text-stroke:.25px currentColor;text-shadow:0 0 3px #fff,0 0 5px #fff;}
/* OpenRailwayMap alaprétege raszteres: a felirat betűvastagsága nem CSS-ből szerkeszthető,
   ezért a térképcsempe kontrasztját növeljük, hogy a meglévő szelvény/km-jelölések jobban látszódjanak. */
.leaflet-tile-pane{filter:contrast(1.28) saturate(1.08) brightness(1.035);}
.leaflet-tile-pane .mavRailTileLayer{opacity:1!important}
/* A saját, DOM-alapú MÁV km/szelvény feliratok vastagabbak és kontrasztosabbak. */
.mavRailLabel,.mavRailKm{font-weight:900!important;-webkit-text-stroke:.35px currentColor!important;text-shadow:0 0 3px #fff,0 0 5px #fff,1px 1px 0 #fff,-1px -1px 0 #fff!important;}
</style>
<style id="attila-weather-and-performance-css">
#attilaWeatherPanel[hidden]{display:none!important}
#attilaWeatherPanel{position:fixed;z-index:20000;top:88px;right:12px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 105px);overflow:auto;padding:15px;border:2px solid #4c93b4;border-radius:15px;background:#0b1721;color:#eef7fb;box-shadow:0 12px 40px #000b;-webkit-overflow-scrolling:touch}
.attila-weather-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border-bottom:1px solid #2d4655;padding-bottom:10px}
.attila-weather-head h2{font-size:19px;line-height:1.2;margin:0 0 5px;font-weight:900}
.attila-weather-muted{font-size:12px;color:#a9c0cd;line-height:1.4}
.attila-weather-status{font-size:13px;padding:9px 0;color:#8de6b4}
.attila-weather-status.error{color:#ff858a}
.attila-weather-main{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.attila-weather-tile{border:1px solid #294554;border-radius:10px;padding:10px;background:#10232e;min-width:0}
.attila-weather-tile strong{display:block;font-size:23px;line-height:1.2;color:#72caff;margin-top:4px;overflow-wrap:anywhere}
.attila-weather-tile span{font-size:12px;color:#a9c0cd}
.attila-weather-summary{font-size:15px;font-weight:800;margin:8px 0 10px;color:#d9f2ff}
.attila-weather-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px;border-top:1px solid #2d4655;padding-top:10px}
#attilaWeatherPanel button{min-height:40px;font-weight:800}
@media(max-width:700px){
 #attilaWeatherPanel{position:fixed!important;display:block;inset:0!important;width:100vw!important;max-width:none!important;height:100dvh!important;min-height:100dvh!important;max-height:100dvh!important;border-radius:0!important;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))!important;box-sizing:border-box!important;z-index:20000!important;overscroll-behavior:contain;touch-action:pan-y}
 .attila-weather-head h2{font-size:21px}
 .attila-weather-tile strong{font-size:25px}
 #attilaWeatherPanel .attila-weather-muted{font-size:14px}
 #attilaWeatherPanel button{font-size:15px;min-height:46px}
}
</style>

<!-- FIX23: iPhone/Windows panel-olvashatóság és valódi adatforrás-státusz -->
<style id="attila-fix23-mobile-and-status">
/* A térkép és a kártyák ne fedjék egymást kis kijelzőn. */
#map{min-width:0;}
#vehiclesPanel,#vehiclePanel,#fonokPanel,#logPanel,#attilaWeatherPanel,
#attiMavRealtimePanel,#commonStopPanel,#pdfPanel{
  max-width:100vw;
  min-width:0;
  overflow-wrap:anywhere;
}
#vehiclesPanel *,#vehiclePanel *,#fonokPanel *,#logPanel *,
#attiMavRealtimePanel *,#commonStopPanel *,#pdfPanel *{box-sizing:border-box;}
@media (max-width: 760px){
  html,body{height:100%;min-height:100%;overflow:auto!important;-webkit-text-size-adjust:100%;}
  #header{position:sticky!important;top:0;left:auto;right:auto;min-height:0;gap:7px;padding:calc(8px + env(safe-area-inset-top)) 8px 8px;}
  .title{white-space:normal!important;width:100%;font-size:17px;line-height:1.25;}
  #header button{min-height:42px;font-size:14px;padding:9px 10px;}
  #apiKey{width:min(100%,240px);min-height:42px;color:#071018;}
  #map{position:relative!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;width:100%!important;height:44vh!important;min-height:260px;}
  #side,#rightPanel,#vehiclesPanel,#vehiclePanel,#fonokPanel,#logPanel{
    position:relative!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;
    overflow:visible!important;border-radius:0!important;
  }
  #vehiclesPanel,#vehiclePanel,#fonokPanel,#logPanel{padding:12px!important;}
  #vehiclesPanel button,#vehiclePanel button,#fonokPanel button,#logPanel button{min-height:42px;font-size:14px;}
  .vehicleCard,.vehicle-card,.atti-mav-row{overflow-wrap:anywhere;word-break:break-word;}
  table{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;}
  #attilaWeatherPanel{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-height:100dvh!important;overflow:auto!important;z-index:20000!important;overscroll-behavior:contain;touch-action:pan-y;}
}
@media (min-width:761px){
  #map{max-width:calc(100vw - 410px);}
}
</style>
<script id="attila-fix23-data-readiness">
(function(){
  'use strict';
  function noteDataReadiness(){
    const status=document.getElementById('attiMavRealtimeStatus');
    if(status && location.protocol==='file:' && !status.dataset.fix23LocalNote){
      status.dataset.fix23LocalNote='1';
      status.title='Az élő MÁVPlusz/EMMA kérés a telepített Vercel /api/mav-realtime végpontot igényli; helyi fájlból ez a végpont nem létezik.';
    }
    const common=document.getElementById('commonStopStatus');
    if(common && !common.dataset.fix23Hint){
      common.dataset.fix23Hint='1';
      common.title='A GTFS ZIP menetrendet és megállókat ad, önmagában nem biztosít élő járműpozíciót. Élő jármű csak elérhető, engedélyezett realtime forrásból jeleníthető meg.';
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',noteDataReadiness,{once:true});
  else noteDataReadiness();
})();
</script>


<style id="attila-fix30-matrix-balhe-fonok-css">
/* FIX30 – külön MÁTRIX kapcsoló, négy egyeztetett megjelenítési mód */
#attilaMatrixBar{position:relative;z-index:9000;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#030a07;border-bottom:1px solid #1f8c58;color:#dcffe9;font:700 13px/1.35 Consolas,monospace}
#attilaMatrixBar strong{color:#79ffae;letter-spacing:.5px}
#attilaMatrixPower{min-height:40px;padding:8px 13px;border:2px solid #43e990;border-radius:9px;background:#082717;color:#a8ffc8;font-weight:900}
#attilaMatrixPower[aria-pressed="false"]{border-color:#66736b;background:#171c19;color:#c3ccc6}
#attilaMatrixMode{min-height:40px;min-width:235px;max-width:100%;border:1px solid #39845a;border-radius:8px;background:#07130c;color:#e3ffed;padding:8px}
#attilaMatrixStatus{color:#b8d7c4;font-weight:600}
body.attila-matrix-eco{--a30:#53e88e;--a30glow:0 0 4px rgba(55,255,135,.16);background:#020704!important;color:#bfe9cd!important}
body.attila-matrix-eco #header,body.attila-matrix-eco #side,body.attila-matrix-eco .panel{filter:saturate(.78);box-shadow:var(--a30glow)}
body.attila-matrix-full{--a30:#54ff83;--a30glow:0 0 7px rgba(55,255,115,.52),0 0 18px rgba(30,255,100,.22);background:#000!important;color:#aaffbd!important}
body.attila-matrix-full #header,body.attila-matrix-full #side,body.attila-matrix-full .panel{box-shadow:var(--a30glow)!important;border-color:#38ee78!important}
body.attila-matrix-full h1,body.attila-matrix-full h2,body.attila-matrix-full h3,body.attila-matrix-full .title{color:#65ff95!important;text-shadow:var(--a30glow)}
body.attila-matrix-amber{--a30:#ffc45d;--a30glow:0 0 7px rgba(255,170,55,.4),0 0 16px rgba(255,140,30,.16);background:#090602!important;color:#ffe0a8!important}
body.attila-matrix-amber #header,body.attila-matrix-amber #side,body.attila-matrix-amber .panel{box-shadow:var(--a30glow)!important;border-color:#a96a24!important}
body.attila-matrix-amber h1,body.attila-matrix-amber h2,body.attila-matrix-amber h3,body.attila-matrix-amber .title{color:#ffca70!important;text-shadow:var(--a30glow)}
body.attila-matrix-eco #attilaMatrixBar,body.attila-matrix-full #attilaMatrixBar,body.attila-matrix-amber #attilaMatrixBar{box-shadow:var(--a30glow)}
@media(max-width:700px){#attilaMatrixBar{padding:8px;gap:6px}#attilaMatrixMode{flex:1 1 100%;min-width:0}#attilaMatrixPower{flex:1 1 140px}}
/* Négy szolgáltatói BALHÉ panel – esemény csak valódi feedből kerülhet ide. */
#balheDashboard{margin:10px 0;border:1px solid #416c55;border-radius:12px;padding:12px;background:linear-gradient(145deg,#07140c,#071018);color:#e5f7ea}
#balheDashboard>h3{margin:0 0 7px;color:#9cffba;font-size:17px}
.balheIntro{font-size:12px;color:#abc9b5;margin:0 0 10px;line-height:1.45}
.balheGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.balheCard{min-width:0;border:1px solid #345b45;border-radius:10px;padding:10px;background:#06110b}
.balheCard[data-provider="BKK"]{border-color:#288bd0}.balheCard[data-provider="VOLAN"]{border-color:#c77b24}.balheCard[data-provider="MAV"]{border-color:#9b7b55}.balheCard[data-provider="GYERMEKVASUT"]{border-color:#3bba75}
.balheHead{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap;margin-bottom:8px}
.balheHead strong{font-size:14px}.balheSwitch{min-height:36px;padding:7px 9px;border-radius:8px;font-size:12px;font-weight:900}
.balheState{font-size:12px;padding:7px 8px;border-radius:7px;background:#111b14;color:#e2e9e3;margin:6px 0;overflow-wrap:anywhere}
.balheEvents{display:grid;gap:7px}.balheEvent{border:1px solid #334d3a;border-radius:8px;padding:8px;background:#020804;font-size:12px;line-height:1.4}
.balheEvent dl{display:grid;grid-template-columns:86px minmax(0,1fr);gap:3px 7px;margin:0}.balheEvent dt{color:#9bc8a8;font-weight:800}.balheEvent dd{margin:0;color:#effff2;overflow-wrap:anywhere}
.balheSource{display:inline-block;margin-top:7px;color:#9ed6ff;text-decoration:underline;overflow-wrap:anywhere}
.balheActions{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}.balheActions button,.balheActions a{font-size:12px;padding:7px 9px;border:1px solid #42634c;border-radius:7px;background:#112719;color:#d8ffe3;text-decoration:none}
@media(max-width:700px){.balheGrid{grid-template-columns:1fr}.balheEvent dl{grid-template-columns:80px minmax(0,1fr)}}
/* FŐNÖK – a megadott neon diagnosztikai mintához igazított telefonos nézet */
#fonokPhoneOverlay[hidden]{display:none!important}
#fonokPhoneOverlay{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:10px;background:radial-gradient(ellipse at center,#170506 0,#050404 64%,#000 100%);color:#eaffef;overflow:auto}
#fonokPhoneShell{width:min(760px,100%);max-height:calc(100dvh - 20px);overflow:auto;border:2px solid #ff3434;border-radius:26px;padding:clamp(12px,3vw,24px);background:linear-gradient(180deg,rgba(0,0,0,.98),rgba(1,5,2,.98));box-shadow:0 0 14px #ff2828,0 0 36px #b00000,inset 0 0 24px rgba(255,0,0,.12);-webkit-overflow-scrolling:touch}
#fonokPhoneShell:before{content:"";display:block;height:3px;width:36%;margin:-4px auto 12px;border-radius:9px;background:linear-gradient(90deg,transparent,#ff4d4d,#fff,transparent);box-shadow:0 0 12px #ff3030}
#fonokPhoneTop{text-align:center;margin-bottom:12px}#fonokPhoneTop h2{font-size:clamp(23px,5vw,38px);margin:0;color:#29ff84;text-shadow:0 0 12px #00a94d}#fonokPhoneTop p{margin:3px 0;color:#57ff9b;font-style:italic}
.fonokPhoneBox{border:2px solid #45f36f;border-radius:18px;padding:11px 13px;margin:9px 0;background:rgba(0,12,4,.7);box-shadow:0 0 12px rgba(0,255,90,.13)}
#fonokPhoneResult{border-color:#ffdf00;box-shadow:0 0 15px rgba(255,210,0,.23)}#fonokPhoneResultLabel{font-size:clamp(19px,4vw,28px);font-weight:900;color:#ffe900}
#fonokPhonePercent{font-size:clamp(58px,14vw,112px);line-height:1;font-weight:1000;letter-spacing:-3px;color:#ffe000;text-shadow:0 0 18px rgba(255,215,0,.7);display:inline-block}
#fonokPhoneCheck{font-size:clamp(46px,11vw,82px);color:#ffe000;margin-left:12px;vertical-align:middle;text-shadow:0 0 14px #ffcf00}
#fonokPhoneVerdict{font-size:clamp(18px,4vw,28px);font-weight:900;color:#38ff70;text-align:center}
.fonokPhoneLine{display:flex;gap:14px;align-items:center;font-size:clamp(16px,3.7vw,24px);line-height:1.35}.fonokPhoneIcon{font-size:30px;color:#30ff72;min-width:38px;text-align:center}
#fonokPhoneUrls a{display:block;color:#e4ffed;text-decoration:none;overflow-wrap:anywhere;margin:4px 0 4px 52px;font-size:clamp(14px,3vw,20px)}
#fonokPhoneLog{border-color:#ffe000}#fonokPhoneDetails{max-height:34vh;overflow:auto;font-size:12px;color:#ffe15b}#fonokPhoneDetails table{min-width:620px;width:100%;border-collapse:collapse}#fonokPhoneDetails td,#fonokPhoneDetails th{padding:5px;border-bottom:1px solid #4a4512;text-align:left}
#fonokPhoneDone{width:100%;padding:12px;border:2px solid #42f06b;border-radius:13px;background:#001507;color:#49ff80;font-size:20px;font-weight:900;margin-top:6px}
#fonokPhoneClose{float:right;background:#311010;border:1px solid #ff6a6a;color:#fff;padding:8px 12px;border-radius:9px;font-weight:900}
@media(max-width:520px){#fonokPhoneOverlay{padding:0}#fonokPhoneShell{border-radius:0;border-width:1px;max-height:100dvh;min-height:100dvh;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}#fonokPhoneDetails{max-height:28vh}}
/* iPhone ZIP-betöltési folyamatjelző */
#gtfsImportProgress{display:none;margin:8px 0;padding:9px;border:1px solid #39835b;border-radius:8px;background:#06140b;color:#caffd9;font-size:13px;overflow-wrap:anywhere}
#gtfsImportProgress.active{display:block}#gtfsImportProgress progress{width:100%;height:14px;accent-color:#2eea79}
</style>


<style id="fix31-stop-url-library-css">
#fix31StopLinkToggle{border:1px solid #52d9ff!important;background:#092b38!important;color:#dff8ff!important;font-weight:900!important;box-shadow:0 0 10px rgba(55,190,255,.18)}
#fix31StopLinksOverlay[hidden]{display:none!important}
#fix31StopLinksOverlay{position:fixed;inset:0;z-index:2147483500;background:rgba(0,5,10,.96);display:flex;align-items:center;justify-content:center;padding:clamp(6px,2vw,18px);}
#fix31StopLinksPanel{width:min(1120px,100%);height:min(94dvh,1000px);overflow:auto;-webkit-overflow-scrolling:touch;border:2px solid #3296c5;border-radius:15px;background:linear-gradient(180deg,#071722,#03090d);box-shadow:0 0 28px rgba(20,150,230,.24);padding:clamp(10px,2vw,18px);color:#e7f7ff}
#fix31StopLinksHead{position:sticky;top:-1px;z-index:2;background:rgba(5,17,25,.97);padding:5px 0 10px;border-bottom:1px solid #27536b;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center}
#fix31StopLinksHead h2{margin:0;color:#9de5ff;font-size:clamp(17px,3.8vw,25px)}
#fix31StopLinksSearch{grid-column:1/-1;width:100%;min-height:43px;padding:10px;border-radius:9px;border:1px solid #3d7b9b;background:#07131a;color:#fff;font-size:16px}
#fix31StopLinksClose{min-height:40px;padding:8px 12px;border:1px solid #d76c6c;border-radius:8px;background:#321313;color:#fff;font-weight:900}
#fix31StopLinksCount{font-size:12px;color:#9dc7da;margin:7px 0}
#fix31StopLinksGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
.fix31StopLink{display:flex;flex-direction:column;gap:4px;min-width:0;padding:11px;border:1px solid #2a617b;border-radius:9px;background:linear-gradient(120deg,#0b1d28,#07121a);color:#e5f7ff;text-decoration:none;min-height:72px}
.fix31StopLink:active{background:#15354a}.fix31StopLink strong{font-size:14px;line-height:1.3}.fix31StopLink span{font-size:12px;color:#9ed5ed;overflow-wrap:anywhere}.fix31StopLink em{font-size:11px;color:#b9d5e2;font-style:normal}
#fix31StopLinksEmpty{padding:15px;border:1px dashed #4c7080;border-radius:9px;color:#c9d9e0;text-align:center;display:none}
#fix31StopLinksNote{color:#9bb9c8;font-size:11px;line-height:1.45;margin-top:10px}
@media(max-width:650px){#fix31StopLinksPanel{height:100dvh;border-radius:0;border-width:1px;padding:calc(8px + env(safe-area-inset-top)) 9px calc(8px + env(safe-area-inset-bottom))}#fix31StopLinksGrid{grid-template-columns:1fr;gap:7px}.fix31StopLink{min-height:62px;padding:9px}#fix31StopLinksHead{top:-1px}}
</style>

<script src="https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js" defer></script>

<style id="fix35-provider-search-gps-styles">
#fix35QuickNav{position:sticky!important;top:0!important;z-index:120!important;display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important;padding:9px!important;margin:0 0 10px!important;border:1px solid #3b7957!important;border-radius:10px!important;background:rgba(5,20,12,.98)!important;box-shadow:0 4px 14px #0008!important}
#fix35QuickNav strong{color:#ffe477;font-size:12px;margin-right:4px}
#fix35QuickNav a{display:inline-block;padding:7px 9px;border:1px solid #34734d;border-radius:7px;color:#baffd0;background:#0a2515;text-decoration:none;font-size:11px;font-weight:800}
#fix35QuickNav a:focus,#fix35QuickNav a:hover{outline:2px solid #65ff98;background:#123b22}
.fix35Panel{position:relative!important;display:block!important;float:none!important;clear:both!important;width:100%!important;max-width:100%!important;min-width:0!important;margin:0 0 12px!important;overflow:visible!important;scroll-margin-top:15px!important;box-sizing:border-box!important}
.fix35ProviderBlock{margin:10px 0;padding:11px;border:1px solid #356e4d;border-radius:10px;background:linear-gradient(135deg,#07170e,#0a2115)}
.fix35ProviderBlock h4{margin:0 0 9px;color:#ffdc76;font-size:15px}
.fix35ProviderBlock label{display:block;margin:9px 0 4px;color:#b6d8c1;font-size:11px;font-weight:900;letter-spacing:.04em}
.fix35SearchRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;min-width:0}
.fix35SearchRow input{width:100%;min-width:0;max-width:100%;min-height:43px;background:#f1f6f2!important;color:#112418!important}
.fix35SearchRow button{min-height:43px;white-space:nowrap}
.fix35SearchResults{padding:8px;margin-top:6px;min-height:34px;border:1px dashed #326647;border-radius:7px;color:#c8f6d6;font-size:12px;line-height:1.45;overflow-wrap:anywhere}
.fix35SearchResults .fix35Pick{display:block;width:100%;margin:5px 0;padding:9px;text-align:left;white-space:normal;background:#0b2b19;border:1px solid #397951;color:#e6ffed}
.fix35GpsActions{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.fix35GpsGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.fix35GpsGrid>div{display:flex;flex-direction:column;gap:4px;min-width:0;padding:9px;border:1px solid #315e45;border-radius:8px;background:#06150c}
.fix35GpsGrid b{font-size:10px;color:#91bca0;letter-spacing:.04em}
.fix35GpsGrid span{font-size:13px;font-weight:800;color:#c7ffda;overflow-wrap:anywhere}
.fix35GpsGrid .wide{grid-column:1/-1}
#fix35GpsHint{margin-top:8px;padding:7px;border-left:3px solid #55aaff;background:#0b1720}
@media(max-width:760px){#fix35QuickNav{position:relative!important;top:auto!important}#fix35QuickNav a{flex:1 1 calc(50% - 6px);text-align:center}.fix35SearchRow{grid-template-columns:1fr}.fix35SearchRow button{width:100%}.fix35GpsGrid{grid-template-columns:1fr 1fr}.fix35Panel{padding:10px!important}}
</style>


<style id="fix36-volan-terminal-panels-css">
.fix36TerminalSection{margin:16px 0;padding:14px;border:1px solid #bd762e;border-radius:12px;background:linear-gradient(180deg,rgba(14,25,18,.97),rgba(3,10,6,.98));box-shadow:0 0 14px rgba(232,139,45,.12);clear:both;position:relative;width:100%;max-width:100%;box-sizing:border-box}
.fix36TerminalSection h3{margin:0 0 8px;color:#ffc16a;font-size:clamp(17px,2.4vw,23px)}
.fix36TerminalLead{color:#d3e7d5;font-size:13px;line-height:1.5;margin:5px 0 12px}
.fix36TerminalToolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
.fix36TerminalToolbar input{flex:1 1 230px;min-width:180px;max-width:100%}
.fix36TerminalToolbar button{min-height:40px}
.fix36TerminalStatus{padding:9px 11px;margin:8px 0;border:1px solid #49634e;border-radius:8px;background:#08130c;color:#d8f0dc;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}
.fix36TerminalStatus.good{border-color:#31b86a;color:#aaffc5}
.fix36TerminalStatus.bad{border-color:#dd5656;color:#ffc4c4}
.fix36CardsViewport{width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;padding:3px 2px 12px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.fix36CardsTrack{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(290px, min(340px,82vw));gap:10px;align-items:stretch;width:max-content;min-width:100%}
.fix36TripCard{scroll-snap-align:start;min-width:0;box-sizing:border-box;border:1px solid #a9682e;border-radius:10px;padding:11px;background:linear-gradient(150deg,#172117,#080d09 68%);color:#e9f4e9;box-shadow:inset 0 0 12px rgba(247,159,73,.06)}
.fix36TripCard .top{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #70502f;padding-bottom:8px;margin-bottom:8px}
.fix36TripCard .time{font-size:27px;line-height:1.1;font-weight:1000;color:#fff18a;text-shadow:0 0 8px rgba(255,216,73,.42);white-space:nowrap}
.fix36TripCard .minutes{font-size:12px;color:#ffc278;font-weight:900;text-align:right}
.fix36TripCard .route{font-size:21px;font-weight:1000;color:#a8ffc0;overflow-wrap:anywhere}
.fix36TripCard .field{display:grid;grid-template-columns:116px minmax(0,1fr);gap:8px;padding:4px 0;border-bottom:1px dotted #314235;font-size:12px;line-height:1.35}
.fix36TripCard .field b{color:#ffc982;font-weight:800}
.fix36TripCard .field span{color:#e2eee4;overflow-wrap:anywhere}
.fix36TripCard .liveTag{display:inline-block;margin-top:8px;border:1px solid #338b57;border-radius:6px;padding:4px 7px;color:#9effbb;font-size:11px;font-weight:900}
.fix36TripCard .scheduleTag{display:inline-block;margin-top:8px;border:1px solid #8b6a37;border-radius:6px;padding:4px 7px;color:#ffdda0;font-size:11px;font-weight:900}
.fix36NoData{padding:16px;border:1px dashed #80643f;border-radius:9px;color:#e6d5bb;text-align:center;line-height:1.5}
.fix36TerminalsGrid{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.fix36TermPanel{min-width:0;border:1px solid #875c31;border-radius:10px;padding:12px;background:rgba(4,12,7,.82)}
.fix36TermPanel h4{margin:0 0 6px;color:#ffd18d;font-size:17px}
.fix36TermPanel .hint{font-size:12px;color:#b8cbbd;margin:4px 0 9px}
.fix36Count{color:#baf8c9;font-size:12px;font-weight:800}
@media(max-width:600px){.fix36TerminalSection{padding:9px}.fix36TermPanel{padding:9px}.fix36TripCard .field{grid-template-columns:105px minmax(0,1fr)}.fix36TerminalToolbar input{flex-basis:100%;min-width:0}.fix36CardsTrack{grid-auto-columns:minmax(275px,84vw)}}
</style>

</head>

<body>
<!-- ATTILA KÖZLEKEDÉS – külön gombos időjárás és számolási kisokos -->
<style>
#attilaUtilityBar{position:sticky;top:0;z-index:9998;display:flex;gap:8px;flex-wrap:wrap;padding:9px;background:#071018;border-bottom:2px solid #2c5268;box-shadow:0 3px 12px #0008}
#attilaUtilityBar button{flex:1 1 145px;min-height:46px;border:2px solid #5b8196;border-radius:10px;background:#123044;color:#fff;font-size:16px;font-weight:900;padding:10px;cursor:pointer}
#attilaUtilityBar button[data-open-tool="weather"]{background:#075985;border-color:#38bdf8}
#attilaUtilityBar button[data-open-tool="calc"]{background:#14532d;border-color:#4ade80}
#attilaToolOverlay{display:none;position:fixed;inset:0;z-index:10000;background:#02070bf2;padding:0}
#attilaToolTop{height:54px;display:flex;gap:8px;align-items:center;padding:6px 10px;background:#0b1b27;border-bottom:1px solid #557082;box-sizing:border-box}
#attilaToolTitle{flex:1;color:white;font:900 16px Arial,sans-serif}
#attilaToolBack{min-height:40px;padding:7px 12px;border:2px solid #70a4b8;border-radius:8px;background:#173b4b;color:white;font-weight:900}
#attilaToolFrame{display:block;width:100%;height:calc(100% - 54px);border:0;background:#0b0f14}
@media(max-width:520px){#attilaUtilityBar button{flex:1 1 100%;font-size:17px}#attilaToolTitle{font-size:14px}}
</style>
<nav id="attilaUtilityBar" aria-label="Külön segédprogramok">
 <button type="button" data-open-tool="weather">🌦️ IDŐJÁRÁS – HELYI + ORSZÁGOS</button>
 <button type="button" id="attilaOldCalcDisabled" disabled title="A részletes számítások a felső SZÁMÍTÁSOK gombon érhetők el">🧮 SZÁMÍTÁSOK – ÚJ PANEL</button>
</nav>
<div id="attilaToolOverlay" role="dialog" aria-modal="true" aria-label="Attila segédprogram">
 <div id="attilaToolTop"><div id="attilaToolTitle">ATTILA SEGÉDPROGRAM</div><button id="attilaToolBack" type="button">↩ VISSZA A KÖZLEKEDÉSHEZ</button></div>
 <iframe id="attilaToolFrame" title="Attila segédprogram" allow="geolocation" referrerpolicy="no-referrer"></iframe>
</div>
<script>
(function(){
 const pages={weather:"PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9Imh1Ij4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9IlVURi04Ij4KCjxtZXRhCiAgbmFtZT0idmlld3BvcnQiCiAgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEsIG1heGltdW0tc2NhbGU9NSwgdXNlci1zY2FsYWJsZT15ZXMsIHZpZXdwb3J0LWZpdD1jb3ZlciIKPgoKPG1ldGEgbmFtZT0idGhlbWUtY29sb3IiIGNvbnRlbnQ9IiMwNzEwMTgiPgoKPHRpdGxlPkFUVElMQSBLw5ZaTEVLRUTDiVMg4oCTIEZJWDEyIEbFkE7DlksgVE9QNSBFR1lTw4lHRVMgU1rDgU1Mw4FMw5M8L3RpdGxlPgoKPGxpbmsKICByZWw9InN0eWxlc2hlZXQiCiAgaHJlZj0iaHR0cHM6Ly91bnBrZy5jb20vbGVhZmxldEAxLjkuNC9kaXN0L2xlYWZsZXQuY3NzIgo+Cgo8c3R5bGU+Cgo6cm9vdHsKICAtLWJnOiMwNzEwMTg7CiAgLS1wYW5lbDojMGQxNzIwOwogIC0tcGFuZWwyOiMxMTFmMmE7CiAgLS1saW5lOiMyNjM3NDQ7CiAgLS10ZXh0OiNlOWYyZjc7CiAgLS1tdXRlZDojOGZhNWIzOwogIC0tZ3JlZW46IzM5ZDk4YTsKICAtLXJlZDojZmY1YjYxOwogIC0tYmx1ZTojNTVhYWZmOwogIC0teWVsbG93OiNmZmQxNjY7CiAgLS1jeWFuOiM1ZWU3ZmY7Cn0KCip7CiAgYm94LXNpemluZzpib3JkZXItYm94Owp9CgpodG1sLApib2R5ewogIHdpZHRoOjEwMCU7CiAgaGVpZ2h0OjEwMCU7CiAgbWFyZ2luOjA7CiAgYmFja2dyb3VuZDp2YXIoLS1iZyk7CiAgY29sb3I6dmFyKC0tdGV4dCk7CiAgZm9udC1mYW1pbHk6QXJpYWwsSGVsdmV0aWNhLHNhbnMtc2VyaWY7CiAgb3ZlcmZsb3c6aGlkZGVuOwp9CgpidXR0b24sCmlucHV0LApzZWxlY3R7CiAgZm9udDppbmhlcml0Owp9CgpidXR0b257CiAgYm9yZGVyOjFweCBzb2xpZCAjMzU1MDVmOwogIGJhY2tncm91bmQ6IzE0MjUzMDsKICBjb2xvcjojZWVmN2ZiOwogIGJvcmRlci1yYWRpdXM6OHB4OwogIHBhZGRpbmc6OHB4IDEwcHg7CiAgY3Vyc29yOnBvaW50ZXI7Cn0KCmJ1dHRvbjpob3ZlcnsKICBiYWNrZ3JvdW5kOiMxYTM0NDI7Cn0KCmJ1dHRvbjphY3RpdmV7CiAgdHJhbnNmb3JtOnRyYW5zbGF0ZVkoMXB4KTsKfQoKaW5wdXQsCnNlbGVjdHsKICBiYWNrZ3JvdW5kOiNlOWVlZjI7CiAgY29sb3I6I2VlZjdmYjsKICBib3JkZXI6MXB4IHNvbGlkICMzNTUwNWY7CiAgYm9yZGVyLXJhZGl1czo3cHg7CiAgcGFkZGluZzo4cHggOXB4OwogIG91dGxpbmU6bm9uZTsKfQoKaW5wdXQ6Zm9jdXMsCnNlbGVjdDpmb2N1c3sKICBib3JkZXItY29sb3I6IzVlZTdmZjsKfQoKI2hlYWRlcnsKICBwb3NpdGlvbjpmaXhlZDsKICB6LWluZGV4OjEwMDA7CiAgdG9wOjA7CiAgbGVmdDowOwogIHJpZ2h0OjA7CiAgbWluLWhlaWdodDo2NHB4OwogIHBhZGRpbmc6N3B4IDlweDsKICBiYWNrZ3JvdW5kOiMwODEzMWM7CiAgYm9yZGVyLWJvdHRvbToxcHggc29saWQgIzI2Mzc0NDsKICBkaXNwbGF5OmZsZXg7CiAgYWxpZ24taXRlbXM6Y2VudGVyOwogIGdhcDo3cHg7CiAgZmxleC13cmFwOndyYXA7Cn0KCi50aXRsZXsKICBmb250LXNpemU6MThweDsKICBmb250LXdlaWdodDo4MDA7CiAgbWFyZ2luLXJpZ2h0OmF1dG87CiAgd2hpdGUtc3BhY2U6bm93cmFwOwp9CgouYmFkZ2V7CiAgYm9yZGVyOjFweCBzb2xpZCAjMzU1MDVmOwogIGJvcmRlci1yYWRpdXM6OTk5cHg7CiAgcGFkZGluZzo2cHggOXB4OwogIGZvbnQtc2l6ZToxMnB4OwogIGJhY2tncm91bmQ6IzBlMWMyNTsKICB3aGl0ZS1zcGFjZTpub3dyYXA7Cn0KCi5iYWRnZS5va3sKICBib3JkZXItY29sb3I6IzI0NmI0YjsKICBjb2xvcjojNzVlZmFkOwp9CgouYmFkZ2UuZXJyewogIGJvcmRlci1jb2xvcjojN2QzMTM3OwogIGNvbG9yOiNmZjg1OGE7Cn0KCi5iYWRnZS53YXJuewogIGJvcmRlci1jb2xvcjojNzA1YzI3OwogIGNvbG9yOiNmZmUwOGE7Cn0KCiNhcGlLZXl7CiAgd2lkdGg6MTgwcHg7Cn0KCiNtYXB7CiAgcG9zaXRpb246Zml4ZWQ7CiAgdG9wOjY0cHg7CiAgbGVmdDowOwogIHJpZ2h0OjQxMHB4OwogIGJvdHRvbTowOwogIGJhY2tncm91bmQ6IzA5MTQxYzsKfQoKI3NpZGV7CiAgcG9zaXRpb246Zml4ZWQ7CiAgdG9wOjY0cHg7CiAgcmlnaHQ6MDsKICBib3R0b206MDsKICB3aWR0aDo0MTBweDsKICBvdmVyZmxvdzphdXRvOwogIGJhY2tncm91bmQ6dmFyKC0tcGFuZWwpOwogIGJvcmRlci1sZWZ0OjFweCBzb2xpZCAjMjYzNzQ0OwogIHBhZGRpbmc6OHB4Owp9CgoucGFuZWx7CiAgYmFja2dyb3VuZDp2YXIoLS1wYW5lbDIpOwogIGJvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7CiAgYm9yZGVyLXJhZGl1czoxMHB4OwogIG1hcmdpbi1ib3R0b206OHB4OwogIG92ZXJmbG93OmhpZGRlbjsKfQoKLnBhbmVsIGgzewogIG1hcmdpbjowOwogIHBhZGRpbmc6OXB4IDEwcHg7CiAgZm9udC1zaXplOjE0cHg7CiAgYmFja2dyb3VuZDojMGExNTFkOwogIGJvcmRlci1ib3R0b206MXB4IHNvbGlkIHZhcigtLWxpbmUpOwp9CgoucGFuZWxCb2R5ewogIHBhZGRpbmc6OXB4Owp9Cgoucm93ewogIGRpc3BsYXk6ZmxleDsKICBqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjsKICBnYXA6MTBweDsKICBwYWRkaW5nOjRweCAwOwogIGJvcmRlci1ib3R0b206MXB4IGRvdHRlZCAjMjUzNjQwOwp9Cgoucm93Omxhc3QtY2hpbGR7CiAgYm9yZGVyLWJvdHRvbTowOwp9Cgoua3sKICBjb2xvcjp2YXIoLS1tdXRlZCk7Cn0KCi52ewogIHRleHQtYWxpZ246cmlnaHQ7CiAgd29yZC1icmVhazpicmVhay13b3JkOwp9CgouY29udHJvbHN7CiAgZGlzcGxheTpncmlkOwogIGdyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyOwogIGdhcDo2cHg7Cn0KCi5jb250cm9scyAud2lkZXsKICBncmlkLWNvbHVtbjoxLy0xOwp9Cgouc2VhcmNoR3JpZHsKICBkaXNwbGF5OmdyaWQ7CiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmciAxZnI7CiAgZ2FwOjZweDsKfQoKLnNlYXJjaEdyaWQgLndpZGV7CiAgZ3JpZC1jb2x1bW46MS8tMTsKfQoKLnJlZ2lvbmFsVGFibGV7d2lkdGg6MTAwJTtib3JkZXItY29sbGFwc2U6Y29sbGFwc2U7Zm9udC1zaXplOjEycHh9Ci5yZWdpb25hbFRhYmxlIHRoLC5yZWdpb25hbFRhYmxlIHRke2JvcmRlci1ib3R0b206MXB4IHNvbGlkICMyNjM3NDQ7cGFkZGluZzo1cHggNHB4O3RleHQtYWxpZ246bGVmdDt2ZXJ0aWNhbC1hbGlnbjp0b3B9Ci5yZWdpb25hbFRhYmxlIHRoe2NvbG9yOiM4ZmE1YjM7cG9zaXRpb246c3RpY2t5O3RvcDowO2JhY2tncm91bmQ6IzExMWYyYX0KLnJlZ2lvbmFsVGFibGUgLnJ0UHJvdmlkZXJ7Zm9udC13ZWlnaHQ6ODAwO3doaXRlLXNwYWNlOm5vd3JhcH0KLnJlZ2lvbmFsVGFibGUgLnJ0RGVsYXl7Zm9udC13ZWlnaHQ6ODAwO3doaXRlLXNwYWNlOm5vd3JhcH0KLnJlZ2lvbmFsVGFibGUgLnJ0Qmtre2NvbG9yOiM1NWFhZmZ9LnJlZ2lvbmFsVGFibGUgLnJ0Vm9sYW57Y29sb3I6I2ZmZDE2Nn0ucmVnaW9uYWxUYWJsZSAucnRNYXZ7Y29sb3I6I2M5OGNmZn0ucmVnaW9uYWxUYWJsZSAucnRIZXZ7Y29sb3I6IzM5ZDk4YX0KLnJlZ2lvbmFsV3JhcHttYXgtaGVpZ2h0OjM2MHB4O292ZXJmbG93OmF1dG87Ym9yZGVyOjFweCBzb2xpZCAjMjYzNzQ0O2JvcmRlci1yYWRpdXM6N3B4fQoucmFkaXVzR3JpZHsKICBkaXNwbGF5OmdyaWQ7CiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdCg0LDFmcik7CiAgZ2FwOjVweDsKICBtYXJnaW4tdG9wOjZweDsKfQoKLnJlZ2lvbk1vZGVCdG4uYWN0aXZle2JhY2tncm91bmQ6IzE0NTI3YSFpbXBvcnRhbnQ7Ym9yZGVyLWNvbG9yOiM1NWM1ZmYhaW1wb3J0YW50O2JveC1zaGFkb3c6MCAwIDAgMnB4ICM1NWM1ZmYzM30KLnJhZGl1c0dyaWQgYnV0dG9uLmFjdGl2ZXsKICBib3JkZXItY29sb3I6IzVlZTdmZjsKICBib3gtc2hhZG93OjAgMCAwIDFweCAjNWVlN2ZmIGluc2V0Owp9Cgouc21hbGx7CiAgZm9udC1zaXplOjExcHg7CiAgY29sb3I6dmFyKC0tbXV0ZWQpOwp9CgoudmVoaWNsZUNhcmR7CiAgYm9yZGVyOjFweCBzb2xpZCAjMmI0MTRmOwogIGJvcmRlci1yYWRpdXM6OXB4OwogIHBhZGRpbmc6OXB4OwogIG1hcmdpbi10b3A6N3B4OwogIGJhY2tncm91bmQ6IzBiMTgyMTsKICBjdXJzb3I6cG9pbnRlcjsKfQoKLnZlaGljbGVDYXJkOmhvdmVyewogIGJvcmRlci1jb2xvcjojNGM3MTgzOwp9CgoudmVoaWNsZVRvcHsKICBkaXNwbGF5OmZsZXg7CiAganVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47CiAgZ2FwOjhweDsKICBhbGlnbi1pdGVtczpjZW50ZXI7CiAgbWFyZ2luLWJvdHRvbTo2cHg7Cn0KCi52ZWhpY2xlVGl0bGV7CiAgZm9udC1zaXplOjE1cHg7CiAgZm9udC13ZWlnaHQ6ODAwOwp9Cgouc291cmNlVGFnewogIGZvbnQtc2l6ZToxMHB4OwogIGJvcmRlcjoxcHggc29saWQgIzNiNTk2ODsKICBib3JkZXItcmFkaXVzOjk5OXB4OwogIHBhZGRpbmc6M3B4IDZweDsKICBjb2xvcjojYjlkOGU1Owp9CgouZmllbGR7CiAgZGlzcGxheTpmbGV4OwogIGdhcDo4cHg7CiAgcGFkZGluZzozcHggMDsKICBib3JkZXItYm90dG9tOjFweCBkb3R0ZWQgIzIyMzMzZDsKfQoKLmZpZWxkOmxhc3QtY2hpbGR7CiAgYm9yZGVyLWJvdHRvbTowOwp9CgouZmllbGQgYnsKICBtaW4td2lkdGg6MTA4cHg7CiAgY29sb3I6IzhmYTViMzsKfQoKLmZpZWxkIHNwYW57CiAgZmxleDoxOwogIHdvcmQtYnJlYWs6YnJlYWstd29yZDsKfQoKLmRlbGF5LXJlZHsKICBjb2xvcjojZmY2NDZiOwogIGZvbnQtd2VpZ2h0OjgwMDsKfQoKLmRlbGF5LWJsdWV7CiAgY29sb3I6IzY2YjVmZjsKICBmb250LXdlaWdodDo4MDA7Cn0KCi5kZWxheS1ncmVlbnsKICBjb2xvcjojNThlNTlhOwogIGZvbnQtd2VpZ2h0OjgwMDsKfQoKLmxvZ3sKICBtYXgtaGVpZ2h0OjE4MHB4OwogIG92ZXJmbG93OmF1dG87CiAgZm9udC1mYW1pbHk6Q29uc29sYXMsbW9ub3NwYWNlOwogIGZvbnQtc2l6ZToxMXB4OwogIGxpbmUtaGVpZ2h0OjEuMzU7CiAgd2hpdGUtc3BhY2U6cHJlLXdyYXA7Cn0KCiN2ZWhpY2xlQ291bnR7CiAgZm9udC1zaXplOjE4cHg7CiAgZm9udC13ZWlnaHQ6ODAwOwogIGNvbG9yOiM1ZWU3ZmY7Cn0KCi5sZWFmbGV0LXBvcHVwLWNvbnRlbnQtd3JhcHBlcnsKICBiYWNrZ3JvdW5kOiNmN2ZiZmQhaW1wb3J0YW50OwogIGNvbG9yOiMxMDE4MjAhaW1wb3J0YW50Owp9CgoubGVhZmxldC1wb3B1cC1jb250ZW50ewogIGNvbG9yOiMxMDE4MjAhaW1wb3J0YW50OwogIG1hcmdpbjoxMnB4IDE0cHghaW1wb3J0YW50Owp9CgoubGVhZmxldC1wb3B1cC10aXB7CiAgYmFja2dyb3VuZDojZjdmYmZkIWltcG9ydGFudDsKfQoKLnBvcHVwewogIG1pbi13aWR0aDoyNzBweDsKICBjb2xvcjojMTAxODIwOwp9CgoucG9wdXAgLnBmewogIGRpc3BsYXk6ZmxleDsKICBnYXA6OHB4OwogIGJvcmRlci1ib3R0b206MXB4IHNvbGlkICNkNGRkZTI7CiAgcGFkZGluZzo0cHggMDsKfQoKLnBvcHVwIC5wZiBiewogIG1pbi13aWR0aDoxMDVweDsKfQoKLnBvcHVwIC5wZGVsYXl7CiAgZm9udC13ZWlnaHQ6ODAwOwp9CgpAbWVkaWEobWF4LXdpZHRoOjkwMHB4KXsKCiAgaHRtbCwKICBib2R5ewogICAgb3ZlcmZsb3c6YXV0bzsKICB9CgogICNoZWFkZXJ7CiAgICBwb3NpdGlvbjpzdGlja3k7CiAgICB0b3A6MDsKICAgIG1pbi1oZWlnaHQ6NzRweDsKICB9CgogICNtYXB7CiAgICBwb3NpdGlvbjpyZWxhdGl2ZTsKICAgIHRvcDphdXRvOwogICAgbGVmdDphdXRvOwogICAgcmlnaHQ6YXV0bzsKICAgIGJvdHRvbTphdXRvOwogICAgd2lkdGg6MTAwJTsKICAgIGhlaWdodDo1OHZoOwogICAgbWluLWhlaWdodDozNjBweDsKICB9CgogICNzaWRlewogICAgcG9zaXRpb246cmVsYXRpdmU7CiAgICB0b3A6YXV0bzsKICAgIHJpZ2h0OmF1dG87CiAgICBib3R0b206YXV0bzsKICAgIHdpZHRoOjEwMCU7CiAgICBib3JkZXItbGVmdDowOwogICAgcGFkZGluZzo3cHg7CiAgfQoKICAjYXBpS2V5ewogICAgd2lkdGg6MTUwcHg7CiAgfQoKICAudGl0bGV7CiAgICBmb250LXNpemU6MTZweDsKICB9Cgp9CgoKLndtTGlua3sKICBkaXNwbGF5OmlubGluZS1ibG9jazsKICBtYXJnaW46MnB4IDVweCAycHggMDsKICBwYWRkaW5nOjRweCA3cHg7CiAgYm9yZGVyOjFweCBzb2xpZCAjM2Q2Njc3OwogIGJvcmRlci1yYWRpdXM6NnB4OwogIGJhY2tncm91bmQ6IzEwMmIzODsKICBjb2xvcjojNzllOGZmOwogIHRleHQtZGVjb3JhdGlvbjpub25lOwogIGZvbnQtd2VpZ2h0OjcwMDsKICBmb250LXNpemU6MTFweDsKfQoud21MaW5rOmhvdmVyewogIGJhY2tncm91bmQ6IzE3NDM1NTsKICBjb2xvcjojZmZmZmZmOwp9CgovKiBGxZBOw5ZLIOKAkyByw6lzemxldGVzIGFkYXTDunQgZGlhZ25vc3p0aWthICovCiNmb25va1BhbmVse2JvcmRlcjoycHggc29saWQgIzdkNmNmZjt9CiNmb25va1BhbmVsIGgze2NvbG9yOiNkOGQxZmY7fQouZm9ub2tXcmFwe292ZXJmbG93OmF1dG87bWF4LWhlaWdodDo0MnZoO30KLmZvbm9rVGFibGV7d2lkdGg6MTAwJTtib3JkZXItY29sbGFwc2U6Y29sbGFwc2U7Zm9udC1zaXplOjEycHg7fQouZm9ub2tUYWJsZSB0aCwuZm9ub2tUYWJsZSB0ZHtib3JkZXItYm90dG9tOjFweCBzb2xpZCB2YXIoLS1saW5lKTtwYWRkaW5nOjZweCA1cHg7dGV4dC1hbGlnbjpyaWdodDt2ZXJ0aWNhbC1hbGlnbjp0b3A7fQouZm9ub2tUYWJsZSB0aDpmaXJzdC1jaGlsZCwuZm9ub2tUYWJsZSB0ZDpmaXJzdC1jaGlsZHt0ZXh0LWFsaWduOmxlZnQ7fQouZm9ub2tUYWJsZSB0aHtwb3NpdGlvbjpzdGlja3k7dG9wOjA7YmFja2dyb3VuZDp2YXIoLS1wYW5lbDIpO3otaW5kZXg6MTt9Ci5mb2t7Y29sb3I6dmFyKC0tZ3JlZW4pO2ZvbnQtd2VpZ2h0OjcwMDt9Ci5mZXJye2NvbG9yOnZhcigtLXJlZCk7Zm9udC13ZWlnaHQ6NzAwO30KLmZ3YXJue2NvbG9yOnZhcigtLXllbGxvdyk7Zm9udC13ZWlnaHQ6NzAwO30KLmZtdXRlZHtjb2xvcjp2YXIoLS1tdXRlZCk7fQojZm9ub2tTdW1tYXJ5e21hcmdpbi10b3A6OHB4O3BhZGRpbmc6OHB4O2JvcmRlci1yYWRpdXM6OHB4O2JhY2tncm91bmQ6IzA5MTMxYjtsaW5lLWhlaWdodDoxLjQ1O30KLmZvbm9rVG9wNXttYXJnaW4tdG9wOjE0cHg7cGFkZGluZy10b3A6MTBweDtib3JkZXItdG9wOjFweCBzb2xpZCB2YXIoLS1saW5lKTt9Ci5mb25va1RvcDUgaDR7bWFyZ2luOjEwcHggMCA2cHg7Y29sb3I6I2Q4ZDFmZjtmb250LXNpemU6MTRweDt9Ci5mb25va1RvcDUgcHttYXJnaW46NHB4IDAgOHB4O2ZvbnQtc2l6ZToxMnB4O2xpbmUtaGVpZ2h0OjEuNDt9Ci5mb25va1RvcDUgLmZvbm9rV3JhcHttYXgtaGVpZ2h0OjMydmg7fQouZm9ub2tUb3A1IC5mb25va1RhYmxlIHRoLC5mb25va1RvcDUgLmZvbm9rVGFibGUgdGR7dGV4dC1hbGlnbjpsZWZ0O30KLmZvbm9rVG9wNSAuZm9ub2tUYWJsZSB0ZDpudGgtY2hpbGQoMSksLmZvbm9rVG9wNSAuZm9ub2tUYWJsZSB0ZDpudGgtY2hpbGQoNCl7d2hpdGUtc3BhY2U6bm93cmFwO30KLmZvbm9rU2NvcmV7Zm9udC13ZWlnaHQ6ODAwO2NvbG9yOnZhcigtLWdyZWVuKTt9Ci5mb25va0ZpZWxkc3tmb250LXNpemU6MTFweDtsaW5lLWhlaWdodDoxLjQ1O21pbi13aWR0aDoxNjBweDt9Cjwvc3R5bGU+Cgo8c3R5bGU+Ci5tb2JpbGUtZGF0YS1ub3Rle3BhZGRpbmc6MTBweDttYXJnaW46OHB4IDA7Ym9yZGVyOjFweCBzb2xpZCAjNzc3O2JvcmRlci1yYWRpdXM6MTBweDtmb250LXNpemU6MTNweDtsaW5lLWhlaWdodDoxLjM1O2JhY2tncm91bmQ6IzExMTtjb2xvcjojZmZmO30KQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpewogICN2ZWhpY2xlTGlzdHtjb250YWluOmNvbnRlbnQ7fQogIC52ZWhpY2xlLWNhcmR7Y29udGVudC12aXNpYmlsaXR5OmF1dG87Y29udGFpbjpsYXlvdXQgcGFpbnQgc3R5bGU7fQp9Cjwvc3R5bGU+Cgo8c3R5bGU+Ci8qIEZJWDM5IOKAkyBURUxFRk9OT1MgS0lOw4laRVQgKyBWw41aU1pJTlRFUyBHw5ZSR0VUw4lTICsgTcOBVFJJWCDDiUpTWkFLQQogICBDc2FrIG1lZ2plbGVuw610w6lzOiBhZGF0Zm9ycsOhcy1sb2dpa8OhdCBuZW0gbcOzZG9zw610LiAqLwo6cm9vdHsKICAtLW5pZ2h0LXJlZDpyZ2JhKDE1MCwwLDAsLjA3NSk7CiAgLS1uaWdodC1ncmVlbjojNjNlNmE1OwogIC0tbmlnaHQtYmx1ZTojNzJiN2ZmOwogIC0tbmlnaHQtcHVycGxlOiNjNzljZmY7CiAgLS1uaWdodC1yZWR0ZXh0OiNmZjZkNzM7Cn0KI21vZGVUb2dnbGV7Zm9udC13ZWlnaHQ6ODAwO21pbi13aWR0aDoxMThweDt9CmJvZHkubmlnaHQtbW9kZXsKICBiYWNrZ3JvdW5kOiMwNzA3MDg7CiAgLS1iZzojMDcwNzA4OwogIC0tcGFuZWw6IzBkMGIwZDsKICAtLXBhbmVsMjojMTIwZDEwOwogIC0tbGluZTojM2EyMDI3OwogIC0tdGV4dDojZThlMGU0OwogIC0tbXV0ZWQ6I2E3OGY5ODsKICAvKiBGSVgzOTogZXLFkXNlYmIsIGRlIG5lbSByaWvDrXTDsyBydWJpbnbDtnLDtnMgTcOBVFJJWC1mw6lueSAqLwogIC0tbWF0cml4LXJlZDpyZ2JhKDIwNSwxOCwzOCwuMjMpOwogIC0tbWF0cml4LXJlZC1zb2Z0OnJnYmEoMjU1LDM1LDU1LC4xMCk7Cn0KYm9keS5uaWdodC1tb2RlICNoZWFkZXJ7CiAgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoOTBkZWcscmdiYSgxNTAsMCwxOCwuMjQpLCMwYjA4MGEgNTIlLHJnYmEoNjUsMCw4NSwuMTIpKTsKICBib3JkZXItYm90dG9tLWNvbG9yOiM2YTI2MzA7CiAgYm94LXNoYWRvdzowIDJweCAyMnB4IHJnYmEoMjA1LDE4LDM4LC4yMCksIGluc2V0IDAgLTFweCAwIHJnYmEoMjU1LDM1LDU1LC4xMCk7Cn0KYm9keS5uaWdodC1tb2RlICNzaWRlLApib2R5Lm5pZ2h0LW1vZGUgLnBhbmVsLApib2R5Lm5pZ2h0LW1vZGUgLnZlaGljbGVDYXJkewogIGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZyxyZ2JhKDE1NSwwLDIyLC4wNzUpLHJnYmEoMCwwLDAsLjEwKSk7Cn0KYm9keS5uaWdodC1tb2RlICNzaWRlewogIGJveC1zaGFkb3c6aW5zZXQgNXB4IDAgMjRweCByZ2JhKDIwNSwxOCwzOCwuMTYpLCBpbnNldCAtM3B4IDAgMThweCByZ2JhKDIwNSwxOCwzOCwuMDcpOwp9CmJvZHkubmlnaHQtbW9kZSAucGFuZWx7CiAgYm94LXNoYWRvdzowIDAgMTRweCByZ2JhKDIwNSwxOCwzOCwuMDU1KTsKfQpib2R5Lm5pZ2h0LW1vZGUgLnZlaGljbGVDYXJkewogIGJveC1zaGFkb3c6MCAwIDEycHggcmdiYSgyMDUsMTgsMzgsLjA2NSk7Cn0KYm9keS5uaWdodC1tb2RlIC5wYW5lbCBoM3tiYWNrZ3JvdW5kOnJnYmEoOTAsMCwwLC4xMCk7fQpib2R5Lm5pZ2h0LW1vZGUgLnZlaGljbGVUaXRsZSwKYm9keS5uaWdodC1tb2RlIC5maWVsZCBie2NvbG9yOnZhcigtLW5pZ2h0LWdyZWVuKTt9CmJvZHkubmlnaHQtbW9kZSAudmVoaWNsZUNhcmQgLmZpZWxkIHNwYW57Y29sb3I6dmFyKC0tbmlnaHQtYmx1ZSk7fQpib2R5Lm5pZ2h0LW1vZGUgLnZlaGljbGVDYXJkIC5zb3VyY2VUYWd7Y29sb3I6dmFyKC0tbmlnaHQtcHVycGxlKTtib3JkZXItY29sb3I6IzU1M2M2ODt9CmJvZHkubmlnaHQtbW9kZSAudmVoaWNsZUNhcmQgLmRlbGF5LXJlZHtjb2xvcjp2YXIoLS1uaWdodC1yZWR0ZXh0KSFpbXBvcnRhbnQ7fQpib2R5Lm5pZ2h0LW1vZGUgLnZlaGljbGVDYXJkIC5kZWxheS1ibHVle2NvbG9yOnZhcigtLW5pZ2h0LWJsdWUpIWltcG9ydGFudDt9CmJvZHkubmlnaHQtbW9kZSAudmVoaWNsZUNhcmQgLmRlbGF5LWdyZWVue2NvbG9yOnZhcigtLW5pZ2h0LWdyZWVuKSFpbXBvcnRhbnQ7fQpib2R5Lm5pZ2h0LW1vZGUgI3ZlaGljbGVDb3VudCwKYm9keS5uaWdodC1tb2RlICNzaG93bkNvdW50e2NvbG9yOnZhcigtLW5pZ2h0LWJsdWUpO30KYm9keS5uaWdodC1tb2RlIGJ1dHRvbntiYWNrZ3JvdW5kOiMxNzEwMTU7Ym9yZGVyLWNvbG9yOiM0YjI3MzA7fQpib2R5Lm5pZ2h0LW1vZGUgYnV0dG9uOmhvdmVye2JhY2tncm91bmQ6IzIxMTQxYjt9CmJvZHkubmlnaHQtbW9kZSBpbnB1dCxib2R5Lm5pZ2h0LW1vZGUgc2VsZWN0e2JhY2tncm91bmQ6IzE1MTExNjtjb2xvcjojZWVlO2JvcmRlci1jb2xvcjojNGIyNzMwO30KYm9keS5uaWdodC1tb2RlIC5iYWRnZXtiYWNrZ3JvdW5kOiMxMjBkMTA7Ym9yZGVyLWNvbG9yOiM0YjI3MzA7fQpib2R5Lm5pZ2h0LW1vZGUgLmJhZGdlLm9re2NvbG9yOnZhcigtLW5pZ2h0LWdyZWVuKTt9CmJvZHkubmlnaHQtbW9kZSAuYmFkZ2UuZXJye2NvbG9yOnZhcigtLW5pZ2h0LXJlZHRleHQpO30KYm9keS5uaWdodC1tb2RlIC5iYWRnZS53YXJue2NvbG9yOiNlMmM1N2U7fQpib2R5Lm5pZ2h0LW1vZGUgI21hcHtmaWx0ZXI6c2F0dXJhdGUoLjg4KSBicmlnaHRuZXNzKC43OCk7fQpib2R5Lm5pZ2h0LW1vZGUgLnJlZ2lvbmFsVGFibGUgLnJ0Qmtre2NvbG9yOnZhcigtLW5pZ2h0LWJsdWUpfQpib2R5Lm5pZ2h0LW1vZGUgLnJlZ2lvbmFsVGFibGUgLnJ0TWF2e2NvbG9yOnZhcigtLW5pZ2h0LXB1cnBsZSl9CmJvZHkubmlnaHQtbW9kZSAucmVnaW9uYWxUYWJsZSAucnRIZXZ7Y29sb3I6dmFyKC0tbmlnaHQtZ3JlZW4pfQpib2R5Lm5pZ2h0LW1vZGUgLnJlZ2lvbmFsVGFibGUgLnJ0Vm9sYW57Y29sb3I6I2Q4Yjg3NX0KCkBtZWRpYSAobWF4LXdpZHRoOjcwMHB4KXsKICBodG1se292ZXJmbG93LXg6aGlkZGVuO292ZXJmbG93LXk6YXV0bzt9CiAgYm9keXtvdmVyZmxvdy14OmhpZGRlbjtvdmVyZmxvdy15OmF1dG87bWluLXdpZHRoOjEwMCU7fQogIC8qIEZJWDM5OiBhIHN6w6lsZXMgbW9iaWxwYW5lbGVrIHNhasOhdCB2w616c3ppbnRlcyBnw7ZyZ2V0w6lzdCBrYXBuYWssCiAgICAgw61neSBhIGpvYmIgb2xkYWwgbmVtIHbDoWfDs2RpayBsZSDDqXMgbmVtIHTFsW5payBlbCBhIHRlbGplcyBvbGRhbHLDs2wuICovCiAgI3NpZGV7b3ZlcmZsb3cteDphdXRvIWltcG9ydGFudDtvdmVyZmxvdy15OnZpc2libGUhaW1wb3J0YW50Oy13ZWJraXQtb3ZlcmZsb3ctc2Nyb2xsaW5nOnRvdWNoO3Njcm9sbGJhci13aWR0aDp0aGluO30KICAjc2lkZSA+ICp7d2lkdGg6bWF4LWNvbnRlbnQ7bWF4LXdpZHRoOm5vbmU7fQogICNoZWFkZXJ7cG9zaXRpb246c3RpY2t5O21pbi1oZWlnaHQ6MDtwYWRkaW5nOjlweDtnYXA6N3B4O2FsaWduLWl0ZW1zOmNlbnRlcjt9CiAgLnRpdGxle2ZvbnQtc2l6ZToxOHB4O3doaXRlLXNwYWNlOm5vcm1hbDtsaW5lLWhlaWdodDoxLjE1O3dpZHRoOjEwMCU7bWFyZ2luLXJpZ2h0OjA7fQogICNoZWFkZXIgLmJhZGdle2ZvbnQtc2l6ZToxM3B4O3BhZGRpbmc6N3B4IDlweDt9CiAgI2hlYWRlciBidXR0b257Zm9udC1zaXplOjE1cHg7Zm9udC13ZWlnaHQ6ODAwO3BhZGRpbmc6MTBweCAxMnB4O30KICAjYXBpS2V5e3dpZHRoOjIxMHB4O21pbi13aWR0aDoyMTBweDtmb250LXNpemU6MTVweDt9CiAgI21hcHtoZWlnaHQ6NDJ2aDttaW4taGVpZ2h0OjMwMHB4O3Bvc2l0aW9uOnJlbGF0aXZlO3RvcDphdXRvO2xlZnQ6YXV0bztyaWdodDphdXRvO3dpZHRoOjEwMCU7fQogICNzaWRle3dpZHRoOjEwMCU7cG9zaXRpb246cmVsYXRpdmU7dG9wOmF1dG87cmlnaHQ6YXV0bztib3R0b206YXV0bztib3JkZXItbGVmdDowO3BhZGRpbmc6OHB4O292ZXJmbG93OnZpc2libGU7fQogIC5wYW5lbHttYXJnaW4tYm90dG9tOjEwcHg7Ym9yZGVyLXJhZGl1czoxMnB4O30KICAucGFuZWwgaDN7Zm9udC1zaXplOjE4cHg7cGFkZGluZzoxMnB4IDEzcHg7bGluZS1oZWlnaHQ6MS4xNTt9CiAgLnBhbmVsQm9keXtwYWRkaW5nOjEycHg7fQogIC5yb3d7Zm9udC1zaXplOjE2cHg7cGFkZGluZzo3cHggMDtnYXA6MTRweDttaW4td2lkdGg6NTIwcHg7fQogIC5re2ZvbnQtc2l6ZToxNnB4O30KICAudntmb250LXNpemU6MTdweDtmb250LXdlaWdodDo3MDA7fQogIC5zZWFyY2hHcmlke21pbi13aWR0aDo2NTBweDt9CiAgLnNlYXJjaEdyaWQgaW5wdXQsLnNlYXJjaEdyaWQgYnV0dG9uLC5jb250cm9scyBidXR0b24sLnJhZGl1c0dyaWQgYnV0dG9ue2ZvbnQtc2l6ZToxNnB4O21pbi1oZWlnaHQ6NDRweDt9CiAgLmNvbnRyb2xze21pbi13aWR0aDo2NTBweDt9CiAgLnJhZGl1c0dyaWR7bWluLXdpZHRoOjY1MHB4O2dyaWQtdGVtcGxhdGUtY29sdW1uczpyZXBlYXQoNyxtaW5tYXgoODhweCwxZnIpKTt9CiAgI3ZlaGljbGVMaXN0e2NvbnRhaW46Y29udGVudDttaW4td2lkdGg6NzAwcHg7d2lkdGg6bWF4LWNvbnRlbnQ7fQogIC52ZWhpY2xlQ2FyZHtmb250LXNpemU6MTdweDtwYWRkaW5nOjEycHg7bWFyZ2luLXRvcDoxMHB4O2JvcmRlci1yYWRpdXM6MTJweDt9CiAgLnZlaGljbGVUb3B7Zm9udC1zaXplOjE4cHg7bWFyZ2luLWJvdHRvbTo5cHg7fQogIC52ZWhpY2xlVGl0bGV7Zm9udC1zaXplOjIwcHg7bGluZS1oZWlnaHQ6MS4yO30KICAuc291cmNlVGFne2ZvbnQtc2l6ZToxMnB4O3BhZGRpbmc6NXB4IDdweDt9CiAgLmZpZWxke2ZvbnQtc2l6ZToxN3B4O2dhcDoxMnB4O3BhZGRpbmc6N3B4IDA7bWluLXdpZHRoOjY4MHB4O30KICAuZmllbGQgYnttaW4td2lkdGg6MTQ1cHg7Zm9udC1zaXplOjE3cHg7fQogIC5maWVsZCBzcGFue2ZvbnQtc2l6ZToxOHB4O2xpbmUtaGVpZ2h0OjEuMjU7fQogIC5kZWxheS1yZWQsLmRlbGF5LWJsdWUsLmRlbGF5LWdyZWVue2ZvbnQtc2l6ZToyMHB4IWltcG9ydGFudDt9CiAgLnJlZ2lvbmFsV3JhcHttaW4td2lkdGg6OTAwcHg7bWF4LWhlaWdodDo0MjBweDtmb250LXNpemU6MTVweDt9CiAgLnJlZ2lvbmFsVGFibGV7Zm9udC1zaXplOjE1cHg7fQogIC5yZWdpb25hbFRhYmxlIHRoLC5yZWdpb25hbFRhYmxlIHRke3BhZGRpbmc6OHB4IDdweDt9CiAgLmxvZ3tmb250LXNpemU6MTNweDttYXgtaGVpZ2h0OjI2MHB4O21pbi13aWR0aDo2NTBweDt9CiAgLnNtYWxse2ZvbnQtc2l6ZToxNHB4O2xpbmUtaGVpZ2h0OjEuNDt9CiAgI2dpdGh1YlBkZkxpc3QsI3BkZkxpc3R7Zm9udC1zaXplOjE1cHg7bWluLXdpZHRoOjY1MHB4O30KfQoKLyogTcOBViB2YXPDunRpIHTDqXJrw6lwIOKAkyBhIHN6ZWx2w6lueS92b25hbGkga20gamVsw7Zsw6lzZWsgw6lzIE3DgVYgYWRhdG9rIGxlZ3llbmVrIGrDs2wgb2x2YXNoYXTDs2suICovCi5tYXZSYWlsTGFiZWx7Zm9udC13ZWlnaHQ6MTAwMDtmb250LXNpemU6MTZweDtsaW5lLWhlaWdodDoxLjI7bGV0dGVyLXNwYWNpbmc6LjJweDstd2Via2l0LXRleHQtc3Ryb2tlOi4yNXB4IGN1cnJlbnRDb2xvcjt0ZXh0LXNoYWRvdzowIDAgMnB4ICNmZmYsMCAwIDRweCAjZmZmLDFweCAxcHggMCAjZmZmLC0xcHggLTFweCAwICNmZmY7fQoubWF2UmFpbEtte2ZvbnQtd2VpZ2h0OjEwMDA7Zm9udC1zaXplOjE2cHg7LXdlYmtpdC10ZXh0LXN0cm9rZTouMjVweCBjdXJyZW50Q29sb3I7dGV4dC1zaGFkb3c6MCAwIDNweCAjZmZmLDAgMCA1cHggI2ZmZjt9Ci8qIE9wZW5SYWlsd2F5TWFwIGFsYXByw6l0ZWdlIHJhc3p0ZXJlczogYSBmZWxpcmF0IGJldMWxdmFzdGFnc8OhZ2EgbmVtIENTUy1ixZFsIHN6ZXJrZXN6dGhldMWRLAogICBlesOpcnQgYSB0w6lya8OpcGNzZW1wZSBrb250cmFzenRqw6F0IG7DtnZlbGrDvGssIGhvZ3kgYSBtZWdsw6l2xZEgc3plbHbDqW55L2ttLWplbMO2bMOpc2VrIGpvYmJhbiBsw6F0c3rDs2RqYW5hay4gKi8KLmxlYWZsZXQtdGlsZS1wYW5le2ZpbHRlcjpjb250cmFzdCgxLjI4KSBzYXR1cmF0ZSgxLjA4KSBicmlnaHRuZXNzKDEuMDM1KTt9Ci5sZWFmbGV0LXRpbGUtcGFuZSAubWF2UmFpbFRpbGVMYXllcntvcGFjaXR5OjEhaW1wb3J0YW50fQovKiBBIHNhasOhdCwgRE9NLWFsYXDDuiBNw4FWIGttL3N6ZWx2w6lueSBmZWxpcmF0b2sgdmFzdGFnYWJiYWsgw6lzIGtvbnRyYXN6dG9zYWJiYWsuICovCi5tYXZSYWlsTGFiZWwsLm1hdlJhaWxLbXtmb250LXdlaWdodDo5MDAhaW1wb3J0YW50Oy13ZWJraXQtdGV4dC1zdHJva2U6LjM1cHggY3VycmVudENvbG9yIWltcG9ydGFudDt0ZXh0LXNoYWRvdzowIDAgM3B4ICNmZmYsMCAwIDVweCAjZmZmLDFweCAxcHggMCAjZmZmLC0xcHggLTFweCAwICNmZmYhaW1wb3J0YW50O30KPC9zdHlsZT4KPHN0eWxlIGlkPSJhdHRpbGEtd2VhdGhlci1hbmQtcGVyZm9ybWFuY2UtY3NzIj4KI2F0dGlsYVdlYXRoZXJQYW5lbFtoaWRkZW5de2Rpc3BsYXk6bm9uZSFpbXBvcnRhbnR9CiNhdHRpbGFXZWF0aGVyUGFuZWx7cG9zaXRpb246Zml4ZWQ7ei1pbmRleDo3MDAwO3RvcDo4OHB4O3JpZ2h0OjEycHg7d2lkdGg6bWluKDQ0MHB4LGNhbGMoMTAwdncgLSAyNHB4KSk7bWF4LWhlaWdodDpjYWxjKDEwMGR2aCAtIDEwNXB4KTtvdmVyZmxvdzphdXRvO3BhZGRpbmc6MTVweDtib3JkZXI6MnB4IHNvbGlkICM0YzkzYjQ7Ym9yZGVyLXJhZGl1czoxNXB4O2JhY2tncm91bmQ6IzBiMTcyMTtjb2xvcjojZWVmN2ZiO2JveC1zaGFkb3c6MCAxMnB4IDQwcHggIzAwMGI7LXdlYmtpdC1vdmVyZmxvdy1zY3JvbGxpbmc6dG91Y2h9Ci5hdHRpbGEtd2VhdGhlci1oZWFke2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjthbGlnbi1pdGVtczpmbGV4LXN0YXJ0O2dhcDoxMHB4O2JvcmRlci1ib3R0b206MXB4IHNvbGlkICMyZDQ2NTU7cGFkZGluZy1ib3R0b206MTBweH0KLmF0dGlsYS13ZWF0aGVyLWhlYWQgaDJ7Zm9udC1zaXplOjE5cHg7bGluZS1oZWlnaHQ6MS4yO21hcmdpbjowIDAgNXB4O2ZvbnQtd2VpZ2h0OjkwMH0KLmF0dGlsYS13ZWF0aGVyLW11dGVke2ZvbnQtc2l6ZToxMnB4O2NvbG9yOiNhOWMwY2Q7bGluZS1oZWlnaHQ6MS40fQouYXR0aWxhLXdlYXRoZXItc3RhdHVze2ZvbnQtc2l6ZToxM3B4O3BhZGRpbmc6OXB4IDA7Y29sb3I6IzhkZTZiNH0KLmF0dGlsYS13ZWF0aGVyLXN0YXR1cy5lcnJvcntjb2xvcjojZmY4NThhfQouYXR0aWxhLXdlYXRoZXItbWFpbntkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmciAxZnI7Z2FwOjhweH0KLmF0dGlsYS13ZWF0aGVyLXRpbGV7Ym9yZGVyOjFweCBzb2xpZCAjMjk0NTU0O2JvcmRlci1yYWRpdXM6MTBweDtwYWRkaW5nOjEwcHg7YmFja2dyb3VuZDojMTAyMzJlO21pbi13aWR0aDowfQouYXR0aWxhLXdlYXRoZXItdGlsZSBzdHJvbmd7ZGlzcGxheTpibG9jaztmb250LXNpemU6MjNweDtsaW5lLWhlaWdodDoxLjI7Y29sb3I6IzcyY2FmZjttYXJnaW4tdG9wOjRweDtvdmVyZmxvdy13cmFwOmFueXdoZXJlfQouYXR0aWxhLXdlYXRoZXItdGlsZSBzcGFue2ZvbnQtc2l6ZToxMnB4O2NvbG9yOiNhOWMwY2R9Ci5hdHRpbGEtd2VhdGhlci1zdW1tYXJ5e2ZvbnQtc2l6ZToxNXB4O2ZvbnQtd2VpZ2h0OjgwMDttYXJnaW46OHB4IDAgMTBweDtjb2xvcjojZDlmMmZmfQouYXR0aWxhLXdlYXRoZXItYWN0aW9uc3tkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2dhcDo4cHg7ZmxleC13cmFwOndyYXA7bWFyZ2luLXRvcDoxMnB4O2JvcmRlci10b3A6MXB4IHNvbGlkICMyZDQ2NTU7cGFkZGluZy10b3A6MTBweH0KI2F0dGlsYVdlYXRoZXJQYW5lbCBidXR0b257bWluLWhlaWdodDo0MHB4O2ZvbnQtd2VpZ2h0OjgwMH0KQG1lZGlhKG1heC13aWR0aDo3MDBweCl7CiAjYXR0aWxhV2VhdGhlclBhbmVse2luc2V0OjAhaW1wb3J0YW50O3dpZHRoOjEwMHZ3IWltcG9ydGFudDttYXgtd2lkdGg6bm9uZSFpbXBvcnRhbnQ7aGVpZ2h0OjEwMGR2aCFpbXBvcnRhbnQ7bWF4LWhlaWdodDoxMDBkdmghaW1wb3J0YW50O2JvcmRlci1yYWRpdXM6MCFpbXBvcnRhbnQ7cGFkZGluZzpjYWxjKDEycHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCkpIDEycHggY2FsYygxMnB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKSFpbXBvcnRhbnQ7Ym94LXNpemluZzpib3JkZXItYm94IWltcG9ydGFudDt6LWluZGV4OjgwMDAhaW1wb3J0YW50fQogLmF0dGlsYS13ZWF0aGVyLWhlYWQgaDJ7Zm9udC1zaXplOjIxcHh9CiAuYXR0aWxhLXdlYXRoZXItdGlsZSBzdHJvbmd7Zm9udC1zaXplOjI1cHh9CiAjYXR0aWxhV2VhdGhlclBhbmVsIC5hdHRpbGEtd2VhdGhlci1tdXRlZHtmb250LXNpemU6MTRweH0KICNhdHRpbGFXZWF0aGVyUGFuZWwgYnV0dG9ue2ZvbnQtc2l6ZToxNXB4O21pbi1oZWlnaHQ6NDZweH0KfQo8L3N0eWxlPgo8L2hlYWQ+Cgo8Ym9keT4KCjxkaXYgaWQ9ImhlYWRlciI+CgogIDxkaXYgY2xhc3M9InRpdGxlIj4KICAgIPCfmo0gQVRUSUxBIEvDllpMRUtFRMOJUyDigJMgRklYMTMgwrcgSUlJLiBLRVLDnExFVCBUw4lSU8OJR0kgSsOBUk3FsEtFUkVTw4lTIC8gR1BTIC8gTcOBViAvIDQgUEFORUwKICA8L2Rpdj4KCiAgPGRpdiBpZD0iZmVlZEJhZGdlIiBjbGFzcz0iYmFkZ2Ugd2FybiI+CiAgICBCS0s6IElORFVMw4FTLi4uCiAgPC9kaXY+CgogIDxkaXYgaWQ9ImZ1dGFyQmFkZ2UiIGNsYXNzPSJiYWRnZSB3YXJuIj4KICAgIEZVVMOBUjogSU5EVUzDgVMuLi4KICA8L2Rpdj4KCiAgPGRpdiBpZD0iZ3BzQmFkZ2UiIGNsYXNzPSJiYWRnZSB3YXJuIj4KICAgIEdQUzogTklOQ1MKICA8L2Rpdj4KCiAgPGlucHV0CiAgICBpZD0iYXBpS2V5IgogICAgdHlwZT0icGFzc3dvcmQiCiAgICBhdXRvY29tcGxldGU9Im9mZiIKICAgIHBsYWNlaG9sZGVyPSJCS0sgQVBJLWt1bGNzIgogID4KCiAgPGJ1dHRvbiBpZD0ic2F2ZUtleSI+CiAgICBNRU5Uw4lTCiAgPC9idXR0b24+CgogIDxidXR0b24gaWQ9ImZlZWRUZXN0Ij4KICAgIEZFRUQgVEVTWlQKICA8L2J1dHRvbj4KCiAgPGJ1dHRvbiBpZD0iZm9ub2tCdG4iIHR5cGU9ImJ1dHRvbiI+8J+RkSBGxZBOw5ZLPC9idXR0b24+CgogIDxidXR0b24gaWQ9Imdwc0J0biI+CiAgICBHUFMKICA8L2J1dHRvbj4KCiAgPGJ1dHRvbiBpZD0iYXV0b0J0biI+CiAgICBBVVRPCiAgPC9idXR0b24+CgogIDxidXR0b24gaWQ9Im1vZGVUb2dnbGUiIHR5cGU9ImJ1dHRvbiIgYXJpYS1wcmVzc2VkPSJmYWxzZSI+4piA77iPIE5BUFBBTEk8L2J1dHRvbj4KICA8YnV0dG9uIGlkPSJhdHRpbGFXZWF0aGVyVG9nZ2xlIiB0eXBlPSJidXR0b24iIGFyaWEtZXhwYW5kZWQ9ImZhbHNlIiBhcmlhLWNvbnRyb2xzPSJhdHRpbGFXZWF0aGVyUGFuZWwiPvCfjKYgSUTFkErDgVLDgVM8L2J1dHRvbj4KICA8YnV0dG9uIGlkPSJhdXRvRml4QmFja0J0biIgdHlwZT0iYnV0dG9uIiB0aXRsZT0iVmlzc3phIGF6IGVsxZF6xZEgb2xkYWxyYSIgc3R5bGU9ImRpc3BsYXk6aW5saW5lLWJsb2NrIWltcG9ydGFudDt2aXNpYmlsaXR5OnZpc2libGUhaW1wb3J0YW50O29wYWNpdHk6MSFpbXBvcnRhbnQ7cG9zaXRpb246cmVsYXRpdmU7ei1pbmRleDoxMDAwIj7irIUgVklTU1pBPC9idXR0b24+CiAgPGJ1dHRvbiBpZD0iYXV0b0ZpeFJ1bkJ0biIgdHlwZT0iYnV0dG9uIiB0aXRsZT0iSGliYWtlcmVzw6lzIMOpcyBiaXp0b25zw6Fnb3MgYXV0b21hdGlrdXMgamF2w610w6FzIj7wn5ugIE1JTkRFTlQgS0lKQVbDjVQ8L2J1dHRvbj4KCjwvZGl2PgoKPHNlY3Rpb24gaWQ9ImF0dGlsYVdlYXRoZXJQYW5lbCIgcm9sZT0iZGlhbG9nIiBhcmlhLW1vZGFsPSJ0cnVlIiBhcmlhLWxhYmVsbGVkYnk9ImF0dGlsYVdlYXRoZXJUaXRsZSIgaGlkZGVuPgogIDxkaXYgY2xhc3M9ImF0dGlsYS13ZWF0aGVyLWhlYWQiPgogICAgPGRpdj48aDIgaWQ9ImF0dGlsYVdlYXRoZXJUaXRsZSI+8J+MpiBIRUxZSSBJRMWQSsOBUsOBUzwvaDI+PGRpdiBpZD0iYXR0aWxhV2VhdGhlckxvY2F0aW9uIiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItbXV0ZWQiPkhlbHlhZGF0IGJldMO2bHTDqXNl4oCmPC9kaXY+PC9kaXY+CiAgICA8YnV0dG9uIGlkPSJhdHRpbGFXZWF0aGVyQ2xvc2UiIHR5cGU9ImJ1dHRvbiIgYXJpYS1sYWJlbD0iSWTFkWrDoXLDoXMgYmV6w6Fyw6FzYSI+4pyVIEJFWsOBUjwvYnV0dG9uPgogIDwvZGl2PgogIDxkaXYgaWQ9ImF0dGlsYVdlYXRoZXJTdGF0dXMiIGNsYXNzPSJhdHRpbGEtd2VhdGhlci1zdGF0dXMiPkF6IGlkxZFqw6Fyw6FzaSBhZGF0b2sgbGVrw6lyw6lzZSBtw6lnIG5lbSBpbmR1bHQgZWwuPC9kaXY+CiAgPGRpdiBpZD0iYXR0aWxhV2VhdGhlckNvbnRlbnQiIGNsYXNzPSJhdHRpbGEtd2VhdGhlci1jb250ZW50Ij48ZGl2IGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tdXRlZCI+TnlvbWQgbWVnIGF6IElExZBKw4FSw4FTIGdvbWJvdCBheiBha3R1w6FsaXMgYWRhdG9rIGxla8OpcsOpc8OpaGV6LjwvZGl2PjwvZGl2PgogIDxkaXYgY2xhc3M9ImF0dGlsYS13ZWF0aGVyLWFjdGlvbnMiPjxidXR0b24gaWQ9ImF0dGlsYVdlYXRoZXJSZWZyZXNoIiB0eXBlPSJidXR0b24iPuKGuyBGUklTU8ONVMOJUzwvYnV0dG9uPjxzcGFuIGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tdXRlZCI+Rm9ycsOhczogT3Blbi1NZXRlbyDCtyB2YWzDs2RpIGlkxZFqw6Fyw6FzaSBhZGF0b2s8L3NwYW4+PC9kaXY+Cjwvc2VjdGlvbj4KCjxuYXYgaWQ9ImF0dGlsYUV4dGVybmFsUXVpY2tMaW5rcyIgYXJpYS1sYWJlbD0iS8O8bHPFkSBrw7Z6bGVrZWTDqXNpIG9sZGFsYWsiIHN0eWxlPSJkaXNwbGF5OmZsZXg7ZmxleC13cmFwOndyYXA7Z2FwOjdweDtwYWRkaW5nOjhweCAxMHB4O2JhY2tncm91bmQ6IzBkMTcyMDtib3JkZXItYm90dG9tOjFweCBzb2xpZCAjMzQ0NDU0O3Bvc2l0aW9uOnJlbGF0aXZlO3otaW5kZXg6NTAwIj4KICA8c3Ryb25nIHN0eWxlPSJhbGlnbi1zZWxmOmNlbnRlcjtjb2xvcjojZDllOGY0Ij5Lw5xMU8WQIE9MREFMQUs6PC9zdHJvbmc+CiAgPGEgaHJlZj0iaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL3ZlaGljbGVzP21vcmVfaW5mbz0yIiB0YXJnZXQ9Il9zZWxmIiByZWw9Im5vb3BlbmVyIG5vcmVmZXJyZXIiIHN0eWxlPSJkaXNwbGF5OmlubGluZS1ibG9jaztwYWRkaW5nOjdweCAxMHB4O2JvcmRlcjoxcHggc29saWQgIzUyNjU3OTtib3JkZXItcmFkaXVzOjhweDtjb2xvcjojZDlmMGZmIj5GVVTDgVIgSsOBUk3FsFTDgUJMQSDihpc8L2E+CiAgPGEgaHJlZj0iaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMiIHRhcmdldD0iX3NlbGYiIHJlbD0ibm9vcGVuZXIgbm9yZWZlcnJlciIgc3R5bGU9ImRpc3BsYXk6aW5saW5lLWJsb2NrO3BhZGRpbmc6N3B4IDEwcHg7Ym9yZGVyOjFweCBzb2xpZCAjNTI2NTc5O2JvcmRlci1yYWRpdXM6OHB4O2NvbG9yOiNkOWYwZmYiPkZVVMOBUiBUw5ZSVMOJTkVUSSBWT05BTEFLIOKGlzwvYT4KICA8YSBocmVmPSJodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvIiB0YXJnZXQ9Il9zZWxmIiByZWw9Im5vb3BlbmVyIG5vcmVmZXJyZXIiIHN0eWxlPSJkaXNwbGF5OmlubGluZS1ibG9jaztwYWRkaW5nOjdweCAxMHB4O2JvcmRlcjoxcHggc29saWQgIzUyNjU3OTtib3JkZXItcmFkaXVzOjhweDtjb2xvcjojZDlmMGZmIj5XSU5NRU5FVFJFTkQg4oaXPC9hPgogIDxhIGhyZWY9Imh0dHBzOi8vYmtrLmh1LyIgdGFyZ2V0PSJfc2VsZiIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtYmxvY2s7cGFkZGluZzo3cHggMTBweDtib3JkZXI6MXB4IHNvbGlkICM1MjY1Nzk7Ym9yZGVyLXJhZGl1czo4cHg7Y29sb3I6I2Q5ZjBmZiI+QktLIOKGlzwvYT4KICA8YSBocmVmPSJodHRwczovL2dvLmJray5odS8iIHRhcmdldD0iX3NlbGYiIHJlbD0ibm9vcGVuZXIgbm9yZWZlcnJlciIgc3R5bGU9ImRpc3BsYXk6aW5saW5lLWJsb2NrO3BhZGRpbmc6N3B4IDEwcHg7Ym9yZGVyOjFweCBzb2xpZCAjNTI2NTc5O2JvcmRlci1yYWRpdXM6OHB4O2NvbG9yOiNkOWYwZmYiPkJLSyBHTyDihpc8L2E+CiAgPGEgaHJlZj0iaHR0cHM6Ly9ob2xhdm9uYXQuaXMvIiB0YXJnZXQ9Il9ibGFuayIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtYmxvY2s7cGFkZGluZzo3cHggMTBweDtib3JkZXI6MXB4IHNvbGlkICNjOThjZmY7Ym9yZGVyLXJhZGl1czo4cHg7Y29sb3I6I2YwZGNmZiI+SE9MIEEgVk9OQVQ/IOKGlzwvYT4KICA8YSBocmVmPSJodHRwczovL3ZvbmF0aW5mby5rb3psZWtlZGVzaWtsdWIuaHUvIiB0YXJnZXQ9Il9ibGFuayIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtYmxvY2s7cGFkZGluZzo3cHggMTBweDtib3JkZXI6MXB4IHNvbGlkICNjOThjZmY7Ym9yZGVyLXJhZGl1czo4cHg7Y29sb3I6I2YwZGNmZiI+Vk9OQVRJTkZPIOKGlzwvYT4KICA8YSBocmVmPSJodHRwczovL3V0YXMuaHUvP21hcD05LzQ3LjgyMDQ1LzE4LjkxNzcyIiB0YXJnZXQ9Il9ibGFuayIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtYmxvY2s7cGFkZGluZzo3cHggMTBweDtib3JkZXI6MXB4IHNvbGlkICNjOThjZmY7Ym9yZGVyLXJhZGl1czo4cHg7Y29sb3I6I2YwZGNmZiI+VVRBUyBUw4lSS8OJUCDihpc8L2E+CiAgPGEgaHJlZj0iaHR0cHM6Ly9mdXRhci5ia2suaHUvP21hcD0xNS80Ny41OTkwOS8xOS4wNTA2NCIgdGFyZ2V0PSJfYmxhbmsiIHJlbD0ibm9vcGVuZXIgbm9yZWZlcnJlciIgc3R5bGU9ImRpc3BsYXk6aW5saW5lLWJsb2NrO3BhZGRpbmc6N3B4IDEwcHg7Ym9yZGVyOjFweCBzb2xpZCAjNTVhYWZmO2JvcmRlci1yYWRpdXM6OHB4O2NvbG9yOiNkOWYwZmYiPkJLSyBGVVTDgVIg4oaXPC9hPgo8L25hdj4KCjxkaXYgaWQ9Im1hcCI+PC9kaXY+Cgo8YXNpZGUgaWQ9InNpZGUiPgoKCiAgPHNlY3Rpb24gY2xhc3M9InBhbmVsIiBpZD0iZm9ub2tQYW5lbCI+CiAgICA8aDM+8J+RkSBGxZBOw5ZLIOKAkyBURUxKRVMgQURBVMOaVCBESUFHTk9TWlRJS0E8L2gzPgogICAgPGRpdiBjbGFzcz0icGFuZWxCb2R5Ij4KICAgICAgPGRpdiBjbGFzcz0iZm11dGVkIj5BIEbFkE7DlksgY3NhayBvbHZhcyDDqXMgc3rDoW1vbC4gQSBrdWxjcyDDqXJ0w6lrw6l0IHNvaGEgbmVtIMOtcmphIGtpLjwvZGl2PgogICAgICA8ZGl2IGlkPSJmb25va1N1bW1hcnkiPk3DqWcgbmVtIGZ1dG90dCBsZSBhIGRpYWdub3N6dGlrYS48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iZm9ub2tXcmFwIj4KICAgICAgICA8dGFibGUgY2xhc3M9ImZvbm9rVGFibGUiPgogICAgICAgICAgPHRoZWFkPjx0cj48dGg+QURBVMOaVDwvdGg+PHRoPkJFSsOWVFQ8L3RoPjx0aD5UT1bDgUJCTUVOVDwvdGg+PHRoPvCflLQgRUxUxbBOVDwvdGg+PHRoPk9LIC8gSElCQTwvdGg+PC90cj48L3RoZWFkPgogICAgICAgICAgPHRib2R5IGlkPSJmb25va0JvZHkiPjwvdGJvZHk+CiAgICAgICAgPC90YWJsZT4KICAgICAgPC9kaXY+CiAgICAgIDxzZWN0aW9uIGlkPSJmb25va1RvcDUiIGNsYXNzPSJmb25va1RvcDUiPgogICAgICAgIDxoND7wn4+GIFRPUCA1IOKAkyBMRUdUw5ZCQiBWQUzDk0RJIFBBTkVMQURBVE9UIEFEw5MgSsOBUk3FsDwvaDQ+CiAgICAgICAgPHAgY2xhc3M9ImZtdXRlZCI+QSBsaXN0YSBhIGplbGVubGVnaSBqw6FybcWxb2JqZWt0dW1va2LDs2wga8Opc3rDvGwuIENzYWsgdMOpbnlsZWdlcyDDqXJ0w6lrIHN6w6Ftw610OyBhIGhpw6FueXrDsyBhZGF0IG5lbSBrYXAgcG9udG90LjwvcD4KICAgICAgICA8ZGl2IGNsYXNzPSJmb25va1dyYXAiPjx0YWJsZSBjbGFzcz0iZm9ub2tUYWJsZSI+PHRoZWFkPjx0cj48dGg+IzwvdGg+PHRoPlZPTkFMPC90aD48dGg+UkVORFNaw4FNIC8gSsOBUk3FsEFaT05PU8ONVMOTPC90aD48dGg+QURBVEZPUlLDgVM8L3RoPjx0aD5WQUzDk0RJIE1FWsWQSzwvdGg+PHRoPk1FR0rDllRUIE1FWsWQSzwvdGg+PC90cj48L3RoZWFkPjx0Ym9keSBpZD0iZm9ub2tUb3BWZWhpY2xlcyI+PHRyPjx0ZCBjb2xzcGFuPSI2Ij5BIEbFkE7DlksgZnV0dGF0w6FzYSB1dMOhbiBqZWxlbmlrIG1lZy48L3RkPjwvdHI+PC90Ym9keT48L3RhYmxlPjwvZGl2PgogICAgICAgIDxoND7wn5qMIFRPUCA1IOKAkyBMRUdKT0JCIEFEQVRLSVTDlkxUw5ZUVFPDiUfFsCBWT05BTDwvaDQ+CiAgICAgICAgPHAgY2xhc3M9ImZtdXRlZCI+QSB2b25hbGFrIHJhbmdzb3JhIGEgdml6c2fDoWx0IGrDoXJtxbF2ZWsgbsOpZ3kgbWV6xZFqw6luZWsgw6F0bGFnb3Mga2l0w7ZsdMO2dHRzw6lnaSBhcsOhbnnDoW4gYWxhcHVsOyBhIHZpenNnw6FsdCBqw6FybcWxdmVrIHN6w6Ftw6F0IGlzIG11dGF0amEuPC9wPgogICAgICAgIDxkaXYgY2xhc3M9ImZvbm9rV3JhcCI+PHRhYmxlIGNsYXNzPSJmb25va1RhYmxlIj48dGhlYWQ+PHRyPjx0aD4jPC90aD48dGg+Vk9OQUw8L3RoPjx0aD5Kw4FSTcWwPC90aD48dGg+TUVaxZBLSVTDlkxUw5ZUVFPDiUc8L3RoPjx0aD5FTFTDiVLDiVMgLyBUw41QVVMgLyBBTEFDU09OWVBBREzDk1MgLyBGT1JHQUxNSTwvdGg+PC90cj48L3RoZWFkPjx0Ym9keSBpZD0iZm9ub2tUb3BSb3V0ZXMiPjx0cj48dGQgY29sc3Bhbj0iNSI+QSBGxZBOw5ZLIGZ1dHRhdMOhc2EgdXTDoW4gamVsZW5payBtZWcuPC90ZD48L3RyPjwvdGJvZHk+PC90YWJsZT48L2Rpdj4KICAgICAgPC9zZWN0aW9uPgogICAgPC9kaXY+CiAgPC9zZWN0aW9uPgoKICA8c2VjdGlvbiBjbGFzcz0icGFuZWwiPgoKICAgIDxoMz4KICAgICAg8J+ToSBCS0sgR1RGUy1SVCAvIFZlaGljbGVQb3NpdGlvbnMKICAgIDwvaDM+CgogICAgPGRpdiBjbGFzcz0icGFuZWxCb2R5Ij4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkZlZWQ8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJmZWVkTmFtZSI+CiAgICAgICAgICBWZWhpY2xlUG9zaXRpb25zLnBiCiAgICAgICAgPC9zcGFuPgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkhUVFA8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJmZWVkSHR0cCI+CiAgICAgICAgICBOSU5DUyBBREFUCiAgICAgICAgPC9zcGFuPgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkJ5dGU8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJmZWVkQnl0ZXMiPgogICAgICAgICAgTklOQ1MgQURBVAogICAgICAgIDwvc3Bhbj4KICAgICAgPC9kaXY+CgogICAgICA8ZGl2IGNsYXNzPSJyb3ciPgogICAgICAgIDxzcGFuIGNsYXNzPSJrIj5VdG9sc8OzIGxla8OpcsOpczwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9ImZlZWRUaW1lIj4KICAgICAgICAgIE5JTkNTIEFEQVQKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+SsOhcm3FsXZlazwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9InZlaGljbGVDb3VudCI+CiAgICAgICAgICAwCiAgICAgICAgPC9zcGFuPgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkdURlM8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJndGZzU3RhdHVzIj4KICAgICAgICAgIEJFVMOWTFTDiVMuLi4KICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+R1RGUyBtZWfDoWxsw7M8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJndGZzU3RvcENvdW50Ij4KICAgICAgICAgIDAKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+R1RGUyB2b25hbDwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9Imd0ZnNSb3V0ZUNvdW50Ij4KICAgICAgICAgIDAKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgIDwvZGl2PgoKICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCI+CgogICAgPGgzPgogICAgICDwn5uw77iPIEZVVMOBUiAvIEJ1ZGFwZXN0R08gasOhcm3FsWFkYXQKICAgIDwvaDM+CgogICAgPGRpdiBjbGFzcz0icGFuZWxCb2R5Ij4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkZvcnLDoXM8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiPgogICAgICAgICAgQktLIEZVVMOBUiBBUEkKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+SFRUUDwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9ImZ1dGFySHR0cCI+CiAgICAgICAgICBOSU5DUyBBREFUCiAgICAgICAgPC9zcGFuPgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPkrDoXJtxbF2ZWs8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJmdXRhckNvdW50Ij4KICAgICAgICAgIDAKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+SWxsZXN6dHZlPC9zcGFuPgogICAgICAgIDxzcGFuIGNsYXNzPSJ2IiBpZD0iZnV0YXJNYXRjaGVkIj4KICAgICAgICAgIDAKICAgICAgICA8L3NwYW4+CiAgICAgIDwvZGl2PgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+VXRvbHPDsyBsZWvDqXLDqXM8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJmdXRhclRpbWUiPgogICAgICAgICAgTklOQ1MgQURBVAogICAgICAgIDwvc3Bhbj4KICAgICAgPC9kaXY+CgogICAgICA8ZGl2CiAgICAgICAgY2xhc3M9InNtYWxsIgogICAgICAgIGlkPSJmdXRhck5vdGUiCiAgICAgICAgc3R5bGU9Im1hcmdpbi10b3A6NnB4IgogICAgICA+CiAgICAgICAgQSBGVVTDgVIgcsOpdGVnIGNzYWsgYSB2YWzDs2JhbiB2aXNzemFrYXBvdHQgasOhcm3FsWFkYXRva2F0IGhhc3puw6FsamEuCiAgICAgIDwvZGl2PgoKICAgIDwvZGl2PgoKICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCI+CgogICAgPGgzPgogICAgICDwn5ONIEdQUwogICAgPC9oMz4KCiAgICA8ZGl2IGNsYXNzPSJwYW5lbEJvZHkiPgoKICAgICAgPGRpdiBjbGFzcz0icm93Ij4KICAgICAgICA8c3BhbiBjbGFzcz0iayI+U3rDqWxlc3PDqWc8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJncHNMYXQiPgogICAgICAgICAgTklOQ1MgQURBVAogICAgICAgIDwvc3Bhbj4KICAgICAgPC9kaXY+CgogICAgICA8ZGl2IGNsYXNzPSJyb3ciPgogICAgICAgIDxzcGFuIGNsYXNzPSJrIj5Ib3NzesO6c8OhZzwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9Imdwc0xvbiI+CiAgICAgICAgICBOSU5DUyBBREFUCiAgICAgICAgPC9zcGFuPgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CiAgICAgICAgPHNwYW4gY2xhc3M9ImsiPlBvbnRvc3PDoWc8L3NwYW4+CiAgICAgICAgPHNwYW4gY2xhc3M9InYiIGlkPSJncHNBY2MiPgogICAgICAgICAgTklOQ1MgQURBVAogICAgICAgIDwvc3Bhbj4KICAgICAgPC9kaXY+CgogICAgICA8ZGl2IGNsYXNzPSJyb3ciPgogICAgICAgIDxzcGFuIGNsYXNzPSJrIj5MZWdrw7Z6ZWxlYmJpIG1lZ8OhbGzDszwvc3Bhbj4KICAgICAgICA8c3BhbiBjbGFzcz0idiIgaWQ9Imdwc05lYXJlc3QiPgogICAgICAgICAgTklOQ1MgQURBVAogICAgICAgIDwvc3Bhbj4KICAgICAgPC9kaXY+CgogICAgPC9kaXY+CgogIDwvc2VjdGlvbj4KCiAgPHNlY3Rpb24gY2xhc3M9InBhbmVsIiBpZD0iY29tbW9uU3RvcFBhbmVsIj4KICAgIDxoMz4KICAgICAg8J+ajCBLw5Zaw5ZTIEvDllpMRUtFRMOJU0kgTUVHw4FMTMOTS0VSRVPFkAogICAgPC9oMz4KICAgIDxkaXYgY2xhc3M9InBhbmVsQm9keSI+CiAgICAgIDxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo4cHgiPgogICAgICAgIEJLVi9CS0sgKyBWT0zDgU4gKyBNw4FWIG1lZ8OhbGzDs2sga2VyZXPDqXNlLiBBIHRhbMOhbGF0b2sgY3NhayBhIHTDqW55bGVnZXNlbiBiZXTDtmx0w7Z0dCBHVEZTLWFkYXRva2LDs2wgamVsZW5uZWsgbWVnLgogICAgICA8L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0ic2VhcmNoR3JpZCI+CiAgICAgICAgPGlucHV0IGlkPSJjb21tb25TdG9wU2VhcmNoIiBjbGFzcz0id2lkZSIgcGxhY2Vob2xkZXI9Ik1lZ8OhbGzDsyBuw6l2IC8gR1RGUyBzdG9wX2lkIC8gc3RvcF9jb2RlIj4KICAgICAgICA8YnV0dG9uIGlkPSJjb21tb25TdG9wU2VhcmNoQnRuIiB0eXBlPSJidXR0b24iPktFUkVTw4lTPC9idXR0b24+CiAgICAgICAgPGxhYmVsIGNsYXNzPSJzbWFsbCIgc3R5bGU9ImRpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjZweCI+CiAgICAgICAgICBWT0zDgU4gR1RGUyBaSVAgPGlucHV0IGlkPSJ2b2xhbkd0ZnNGaWxlIiB0eXBlPSJmaWxlIiBhY2NlcHQ9Ii56aXAiPgogICAgICAgIDwvbGFiZWw+CiAgICAgICAgPGxhYmVsIGNsYXNzPSJzbWFsbCIgc3R5bGU9ImRpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjZweCI+CiAgICAgICAgICBNw4FWIEdURlMgWklQIDxpbnB1dCBpZD0ibWF2R3Rmc0ZpbGUiIHR5cGU9ImZpbGUiIGFjY2VwdD0iLnppcCI+CiAgICAgICAgPC9sYWJlbD4KICAgICAgPC9kaXY+CiAgICAgIDxkaXYgaWQ9ImNvbW1vblN0b3BTdGF0dXMiIGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbi10b3A6OHB4Ij5CS1YvQktLOiBiZXTDtmx0w6lzIGFsYXR0IOKAoiBWT0zDgU46IG5pbmNzIGJldMO2bHTDtnR0IEdURlMg4oCiIE3DgVY6IG5pbmNzIGJldMO2bHTDtnR0IEdURlM8L2Rpdj4KICAgICAgPGRpdiBpZD0ibmVhcmVzdENvbW1vblN0b3BzIiBzdHlsZT0ibWFyZ2luLXRvcDoxMHB4Ij48L2Rpdj4KICAgICAgPGRpdiBpZD0iY29tbW9uU3RvcFJlc3VsdHMiIHN0eWxlPSJtYXJnaW4tdG9wOjEwcHgiPjwvZGl2PgogICAgICA8ZGl2IGlkPSJjb21tb25TdG9wRGVwYXJ0dXJlcyIgc3R5bGU9Im1hcmdpbi10b3A6MTJweCI+PC9kaXY+CiAgICA8L2Rpdj4KICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCIgaWQ9InVzZXJOZWFyZXN0U3RvcHNQYW5lbCI+CiAgICA8aDM+CiAgICAgIPCfk40gSEVMWVpFVEVNSEVaIExFR0vDllpFTEVCQkkgTUVHw4FMTMOTSwogICAgPC9oMz4KICAgIDxkaXYgY2xhc3M9InBhbmVsQm9keSI+CiAgICAgIDxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo4cHgiPgogICAgICAgIEEgc2Fqw6F0IEdQUy1oZWx5emV0aGV6IHN6b2xnw6FsdGF0w7Nua8OpbnQgYSAxMCBsZWdrw7Z6ZWxlYmJpIEJLVi9CS0ssIFZPTMOBTiDDqXMgTcOBViBtZWfDoWxsw7N0IG11dGF0amEsIGzDqWd2b25hbGJlbGkgdMOhdm9sc8OhZyBzemVyaW50IG7DtnZla3bFkSBzb3JyZW5kYmVuLiBDc2FrIGJldMO2bHTDtnR0LCB2YWzDs2RpIG1lZ8OhbGzDs2FkYXQgc3plcmVwZWxoZXQuCiAgICAgIDwvZGl2PgogICAgICA8ZGl2IGlkPSJ1c2VyTmVhcmVzdFN0b3BzIiBjbGFzcz0ic21hbGwiPkdQUy1oZWx5emV0IHN6w7xrc8OpZ2VzLjwvZGl2PgogICAgPC9kaXY+CiAgPC9zZWN0aW9uPgoKICA8c2VjdGlvbiBjbGFzcz0icGFuZWwiIGlkPSJwZGZMaWJyYXJ5UGFuZWwiPgogICAgPGgzPvCfk5ogS8OWWsOWUyBUw4FSIOKAkyBGT1JHQUxNSSAvIElORMONVMOBU0kgUERGLUVLPC9oMz4KICAgIDxkaXYgY2xhc3M9InBhbmVsQm9keSI+CiAgICAgIDxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo3cHgiPgogICAgICAgIEEgR2l0SHVib24gbMOpdsWRIFBERi1la2V0IGF1dG9tYXRpa3VzYW4gbWVna2VyZXNpLiBXaW5kb3dzIDEwLWVuIGEgaGVseWkgR2l0SHViLW1hcHDDoWJhIGJlbcOhc29sb2QgYSBQREYtZXQsIEdpdEh1YiBEZXNrdG9wYmFuIGZlbHTDtmx0w7ZkLCDDqXMgYXogaVBob25lIFhSLWVuIGlzIHVneWFuaW5uZW4gbWVnbnlpdGhhdMOzLgogICAgICA8L2Rpdj4KICAgICAgPGRpdiBzdHlsZT0iZGlzcGxheTpmbGV4O2dhcDo2cHg7ZmxleC13cmFwOndyYXA7bWFyZ2luLWJvdHRvbTo4cHgiPgogICAgICAgIDxidXR0b24gaWQ9ImxvYWRHaXRodWJQZGZMaWJyYXJ5QnRuIiB0eXBlPSJidXR0b24iPvCfk5ogS8OWWsOWUyBUw4FSIEZSSVNTw41Uw4lTRTwvYnV0dG9uPgogICAgICAgIDxhIGlkPSJvcGVuR2l0aHViUGRmRm9sZGVyQnRuIiBocmVmPSJodHRwczovL2dpdGh1Yi5jb20vYXR0aWxhMTM3MTQyLWNvZGVyL0F0dGlsYS1PYnVkYS0xMTgvdHJlZS9tYWluL0tPWk9TX1RBUkhFTFkiIHRhcmdldD0iX2JsYW5rIiByZWw9Im5vb3BlbmVyIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtwYWRkaW5nOjhweCAxMXB4O2JvcmRlcjoxcHggc29saWQgIzUzNmI3YTtib3JkZXItcmFkaXVzOjhweDtiYWNrZ3JvdW5kOiMxODI0MmM7Y29sb3I6I2ZmZjt0ZXh0LWRlY29yYXRpb246bm9uZSI+R0lUSFVCIE1BUFDDgUs8L2E+CiAgICAgIDwvZGl2PgogICAgICA8ZGl2IGlkPSJnaXRodWJQZGZMaXN0IiBzdHlsZT0ibWFyZ2luLXRvcDo4cHgiPjwvZGl2PgogICAgICA8ZGl2IGlkPSJnaXRodWJQZGZTdGF0dXMiIGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbi10b3A6N3B4Ij5Lw7Z6w7ZzIHTDoXI6IG3DqWcgbmluY3MgZnJpc3PDrXR2ZS48L2Rpdj4KICAgICAgPGhyIHN0eWxlPSJtYXJnaW46MTJweCAwO2JvcmRlcjowO2JvcmRlci10b3A6MXB4IHNvbGlkICMyNjM3NDQiPgogICAgICA8ZGV0YWlscz4KICAgICAgICA8c3VtbWFyeSBzdHlsZT0iY3Vyc29yOnBvaW50ZXI7Zm9udC13ZWlnaHQ6NzAwIj7wn5OxIEhFTFlJIFBERi1Uw4FSIEVaRU4gQSBLw4lTWsOcTMOJS0VOPC9zdW1tYXJ5PgogICAgICAgIDxkaXYgc3R5bGU9Im1hcmdpbi10b3A6OHB4Ij4KICAgICAgICAgIDxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo3cHgiPgogICAgICAgICAgICBFemVrIGNzYWsgZXplbiBheiBlc3prw7Z6w7ZuIHTDoXJvbMOzZG5hazsgYSBHaXRIdWIta8O2esO2cyB0w6FyaG96IG5lbSBrZXLDvGxuZWsgZmVsIGF1dG9tYXRpa3VzYW4uCiAgICAgICAgICA8L2Rpdj4KICAgICAgICAgIDxpbnB1dCBpZD0icGRmSW5wdXQiIHR5cGU9ImZpbGUiIGFjY2VwdD0iYXBwbGljYXRpb24vcGRmLC5wZGYiIG11bHRpcGxlPgogICAgICAgICAgPGRpdiBpZD0icGRmTGlzdCIgc3R5bGU9Im1hcmdpbi10b3A6OHB4Ij48L2Rpdj4KICAgICAgICAgIDxkaXYgc3R5bGU9Im1hcmdpbi10b3A6OXB4O2Rpc3BsYXk6ZmxleDtnYXA6NnB4O2ZsZXgtd3JhcDp3cmFwIj4KICAgICAgICAgICAgPGJ1dHRvbiBpZD0iZXhwb3J0TGlicmFyeUJ0biIgdHlwZT0iYnV0dG9uIj5Uw4FSIEVYUE9SVDwvYnV0dG9uPgogICAgICAgICAgICA8YnV0dG9uIGlkPSJjbGVhckxpYnJhcnlCdG4iIHR5cGU9ImJ1dHRvbiI+SEVMWUkgVMOBUiBUw5ZSTMOJU0U8L2J1dHRvbj4KICAgICAgICAgIDwvZGl2PgogICAgICAgIDwvZGl2PgogICAgICA8L2RldGFpbHM+CiAgICA8L2Rpdj4KICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCI+CgogICAgPGgzPgogICAgICDwn5SOIErDgVJNxbAgS0VSRVPDiVMgLyBTWsWwUsOJUwogICAgPC9oMz4KCiAgICA8ZGl2IGNsYXNzPSJwYW5lbEJvZHkiPgoKICAgICAgPGRpdiBjbGFzcz0ic2VhcmNoR3JpZCI+CgogICAgICAgIDxpbnB1dAogICAgICAgICAgaWQ9InVuaXZlcnNhbFNlYXJjaCIKICAgICAgICAgIGNsYXNzPSJ3aWRlIgogICAgICAgICAgcGxhY2Vob2xkZXI9IlVuaXZlcnrDoWxpcyBrZXJlc8WROiBqw6FyYXQsIElELCBsYWJlbCwgcmVuZHN6w6FtLi4uIgogICAgICAgID4KCiAgICAgICAgPGlucHV0CiAgICAgICAgICBpZD0icm91dGVTZWFyY2giCiAgICAgICAgICBwbGFjZWhvbGRlcj0iSsOhcmF0IC8gR1RGUyByb3V0ZUlkIgogICAgICAgID4KCiAgICAgICAgPGlucHV0CiAgICAgICAgICBpZD0icGxhdGVTZWFyY2giCiAgICAgICAgICBwbGFjZWhvbGRlcj0iUmVuZHN6w6FtIC8gZm9yZ2FsbWkiCiAgICAgICAgPgoKICAgICAgICA8YnV0dG9uIGlkPSJyb3V0ZUFsbEJ0biI+CiAgICAgICAgICBWT05BTCDDllNTWkVTIErDgVJNxbBWRQogICAgICAgIDwvYnV0dG9uPgoKICAgICAgICA8YnV0dG9uIGlkPSJjbGVhclNlYXJjaEJ0biI+CiAgICAgICAgICBTWsWwUsOJUyBUw5ZSTMOJU0UKICAgICAgICA8L2J1dHRvbj4KCiAgICAgIDwvZGl2PgoKICAgICAgPGRpdgogICAgICAgIGNsYXNzPSJzbWFsbCIKICAgICAgICBzdHlsZT0ibWFyZ2luLXRvcDo3cHgiCiAgICAgID4KICAgICAgICBTYWrDoXQgR1BTLXTFkWwgbcOpcnQgc3Vnw6FyOgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJhZGl1c0dyaWQiPgoKICAgICAgICA8YnV0dG9uIGRhdGEtcmFkaXVzPSIwLjEiPgogICAgICAgICAgMTAwIG0KICAgICAgICA8L2J1dHRvbj4KCiAgICAgICAgPGJ1dHRvbiBkYXRhLXJhZGl1cz0iMC4yIj4KICAgICAgICAgIDIwMCBtCiAgICAgICAgPC9idXR0b24+CgogICAgICAgIDxidXR0b24gZGF0YS1yYWRpdXM9IjEiPgogICAgICAgICAgMSBrbQogICAgICAgIDwvYnV0dG9uPgoKICAgICAgICA8YnV0dG9uIGRhdGEtcmFkaXVzPSIyLjUiPgogICAgICAgICAgMiw1IGttCiAgICAgICAgPC9idXR0b24+CgogICAgICAgIDxidXR0b24gZGF0YS1yYWRpdXM9IjUiPgogICAgICAgICAgNSwwIGttCiAgICAgICAgPC9idXR0b24+CgogICAgICAgIDxidXR0b24gZGF0YS1yYWRpdXM9IjEwIj4KICAgICAgICAgIDEwLDAga20KICAgICAgICA8L2J1dHRvbj4KCiAgICAgICAgPGJ1dHRvbgogICAgICAgICAgZGF0YS1yYWRpdXM9ImFsbCIKICAgICAgICAgIGNsYXNzPSJhY3RpdmUiCiAgICAgICAgPgogICAgICAgICAgw5ZTU1pFUwogICAgICAgIDwvYnV0dG9uPgoKICAgICAgPC9kaXY+CgogICAgICA8ZGl2IGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbi10b3A6MTJweDtmb250LXdlaWdodDo4MDAiPkvDnEzDlk4gVEVSw5xMRVRJIEtFUkVTw4lTPC9kaXY+CiAgICAgIDxkaXYgc3R5bGU9ImRpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwO21hcmdpbi10b3A6NnB4Ij4KICAgICAgICA8YnV0dG9uIGlkPSJvYnVkYVJlZ2lvbkJ0biIgY2xhc3M9InJlZ2lvbk1vZGVCdG4iIHR5cGU9ImJ1dHRvbiIgc3R5bGU9ImJvcmRlcjoxcHggc29saWQgIzQzYjVmZjtiYWNrZ3JvdW5kOiMxMDI1MzY7Y29sb3I6I2U0ZjVmZjtib3JkZXItcmFkaXVzOjhweDtwYWRkaW5nOjlweCAxMnB4O2ZvbnQtd2VpZ2h0OjgwMCI+SUlJLiBLRVLDnExFVCBUw4lSU8OJR0U8L2J1dHRvbj4KICAgICAgICA8YnV0dG9uIGlkPSJhbGxCdWRhcGVzdFJlZ2lvbkJ0biIgY2xhc3M9InJlZ2lvbk1vZGVCdG4iIHR5cGU9ImJ1dHRvbiIgc3R5bGU9ImJvcmRlcjoxcHggc29saWQgIzUyNjU3OTtiYWNrZ3JvdW5kOiMxODI0MmM7Y29sb3I6I2ZmZjtib3JkZXItcmFkaXVzOjhweDtwYWRkaW5nOjlweCAxMnB4Ij5URUxKRVMgRkVFRDwvYnV0dG9uPgogICAgICA8L2Rpdj4KICAgICAgPGRpdiBpZD0icmVnaW9uU2VhcmNoTm90ZSIgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLXRvcDo2cHgiPkEgdGVyw7xsZXRpIG3Ds2QgYSBHUFMtc3Vnw6FydMOzbCBmw7xnZ2V0bGVuLiBBIElJSS4ga2Vyw7xsZXRpIHTDqXJzw6lnIGVsc8WRIGvDtnJiZW4gZWd5IDcga20tZXMsIMOTYnVkYSBrw7Z6cG9udMO6IGxlZmVkxZEga8O2cjsgZXogc3rDoW5kw6lrb3NhbiB0w6FnYWJiIGEgcG9udG9zIGvDtnppZ2F6Z2F0w6FzaSBoYXTDoXJuw6FsLjwvZGl2PgoKICAgICAgPGRpdgogICAgICAgIGNsYXNzPSJzbWFsbCIKICAgICAgICBzdHlsZT0ibWFyZ2luLXRvcDo3cHgiCiAgICAgID4KICAgICAgICBLb21iaW7DoWxoYXTDszogdW5pdmVyesOhbGlzICsgasOhcmF0ICsgcmVuZHN6w6FtL2ZvcmdhbG1pICsgR1BTLXN1Z8Ohci4gQSB0ZXLDvGxldGkgbcOzZCBrw7xsw7ZuIHN6xbFyxZEuCiAgICAgIDwvZGl2PgoKICAgIDwvZGl2PgoKICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCI+CgogICAgPGgzPgogICAgICDwn5qG8J+ajCBWT0zDgU4gLyBNw4FWIOKAkyBFTMWQVsOBUk9TSSBSRUFMVElNRQogICAgPC9oMz4KCiAgICA8ZGl2IGNsYXNzPSJwYW5lbEJvZHkiPgogICAgICA8ZGl2IGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbi1ib3R0b206N3B4Ij4KICAgICAgICBBeiDDqWzFkSBWT0zDgU4vTcOBViBqw6FybcWxdmVraGV6IG9sdmFzaGF0w7MsIGVuZ2Vkw6lseWV6ZXR0IHJlYWx0aW1lIGFkYXRmb3Jyw6FzIGlzIHN6w7xrc8OpZ2VzLiBBIEdURlMgWklQIMO2bm1hZ8OhYmFuIG1lZ8OhbGzDs2thdCDDqXMgbWVuZXRyZW5kaSBhZGF0b2thdCBhZCwgbmVtIMOpbMWRIGrDoXJtxbFwb3rDrWNpw7N0LiBIYSBhIHJlYWx0aW1lIGZvcnLDoXMgbmVtIMOpcmhldMWRIGVsLCBhIHTDoWJsYSBOSU5DUyBBREFUIMOpcnTDqWtldCBtdXRhdDsgbmVtIGd5w6FydHVuayBqw6FybcWxYWRhdG90LgogICAgICA8L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icmVnaW9uYWxXcmFwIj4KICAgICAgICA8dGFibGUgY2xhc3M9InJlZ2lvbmFsVGFibGUiPgogICAgICAgICAgPHRoZWFkPjx0cj48dGg+Rk9SUsOBUzwvdGg+PHRoPkrDgVJBVDwvdGg+PHRoPlJFTkRTWsOBTTwvdGg+PHRoPkZPUkdBTE1JPC90aD48dGg+SsOBUk3FsFTDjVBVUzwvdGg+PHRoPk1FTkVUPC90aD48dGg+TUVHw4FMTMOTPC90aD48L3RyPjwvdGhlYWQ+CiAgICAgICAgICA8dGJvZHkgaWQ9InJlZ2lvbmFsUmVhbHRpbWVCb2R5Ij48dHI+PHRkIGNvbHNwYW49IjciPk5JTkNTIEFEQVQ8L3RkPjwvdHI+PC90Ym9keT4KICAgICAgICA8L3RhYmxlPgogICAgICA8L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0ic21hbGwiIGlkPSJyZWdpb25hbFJlYWx0aW1lU3RhdHVzIiBzdHlsZT0ibWFyZ2luLXRvcDo3cHgiPk5JTkNTIEFEQVQ8L2Rpdj4KICAgIDwvZGl2PgoKICA8L3NlY3Rpb24+CgogIDxzZWN0aW9uIGNsYXNzPSJwYW5lbCI+CgogICAgPGgzPgogICAgICDwn5qNIEvDllpMRUtFRMOJU0kgSsOBUk3FsFBBTkVMCiAgICA8L2gzPgoKICAgIDxkaXYgY2xhc3M9InBhbmVsQm9keSI+CgogICAgICA8ZGl2IGNsYXNzPSJtb2JpbGUtZGF0YS1ub3RlIiBzdHlsZT0iZm9udC1zaXplOjE1cHg7bGluZS1oZWlnaHQ6MS40NSI+CiAgICAgICAgPGI+NCBraWVtZWx0IHZhbMOzZGkgYWRhdGZvcnLDoXM6PC9iPiBTSUVUw4lTL0vDiVPDiVMg4oCiIEZPUkdBTE1JIFNaw4FNIOKAoiBCTE9LSy9GT1JEQS9Kw4FSTcWwIyDigKIgQUxBQ1NPTllQQURMw5NTLjxicj4KICAgICAgICBDc2FrIHZhbMOzZGkgZm9ycsOhc2LDs2wgdMO2bHRqw7xrOyBoacOhbnl6w7MgYWRhdCA9IDxiPk5JTkNTIEFEQVQ8L2I+LgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgY2xhc3M9InJvdyI+CgogICAgICAgIDxzcGFuIGNsYXNzPSJrIj4KICAgICAgICAgIE1lZ2plbGVuw610dmUKICAgICAgICA8L3NwYW4+CgogICAgICAgIDxzcGFuCiAgICAgICAgICBjbGFzcz0idiIKICAgICAgICAgIGlkPSJzaG93bkNvdW50IgogICAgICAgID4KICAgICAgICAgIDAKICAgICAgICA8L3NwYW4+CgogICAgICA8L2Rpdj4KCiAgICAgIDxkaXYgaWQ9InZlaGljbGVMaXN0Ij48L2Rpdj4KCiAgICA8L2Rpdj4KCiAgPC9zZWN0aW9uPgoKICA8c2VjdGlvbiBjbGFzcz0icGFuZWwiPgoKICAgIDxoMz4KICAgICAg8J+nviBOQVBMw5MKICAgIDwvaDM+CgogICAgPGRpdiBjbGFzcz0icGFuZWxCb2R5Ij4KCiAgICAgIDxkaXYKICAgICAgICBpZD0ibG9nIgogICAgICAgIGNsYXNzPSJsb2ciCiAgICAgID48L2Rpdj4KCiAgICA8L2Rpdj4KCiAgPC9zZWN0aW9uPgoKPC9hc2lkZT4KCjxzY3JpcHQgc3JjPSJodHRwczovL3VucGtnLmNvbS9sZWFmbGV0QDEuOS40L2Rpc3QvbGVhZmxldC5qcyI+PC9zY3JpcHQ+CjxzY3JpcHQgc3JjPSJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL3Byb3RvYnVmanMvZGlzdC9wcm90b2J1Zi5taW4uanMiPjwvc2NyaXB0Pgo8c2NyaXB0IHNyYz0iaHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9qc3ppcEAzLjEwLjEvZGlzdC9qc3ppcC5taW4uanMiPjwvc2NyaXB0PgoKPHNjcmlwdD4KCiJ1c2Ugc3RyaWN0IjsKCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgQVRUSUxBIEvDllpMRUtFRMOJUyDigJMgQktLIFZBRMOBU1oKICAgUkVBTCBEQVRBIEZJWAoKICAgRk9OVE9TOgogICAtIG5pbmNzIGRlbW8gLyBtb2NrIGrDoXJtxbEKICAgLSBuaW5jcyBraXRhbMOhbHQgZm9yZ2FsbWkKICAgLSBuaW5jcyBraXRhbMOhbHQgZm9yZGEKICAgLSBuaW5jcyBraXRhbMOhbHQgasOhcm3FsXTDrXB1cwogICAtIGhpw6FueXrDsyBhZGF0ID0gTklOQ1MgQURBVAogICAtIGvDqXPDqXMgY3NhayB2YWzDs2RpIFRyaXBVcGRhdGUgYWxhcGrDoW4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgoKY29uc3QgVkVISUNMRV9VUkwgPQoiaHR0cHM6Ly9nby5ia2suaHUvYXBpL3F1ZXJ5L3YxL3dzL2d0ZnMtcnQvZnVsbC9WZWhpY2xlUG9zaXRpb25zLnBiIjsKCgpjb25zdCBUUklQX1VQREFURVNfVVJMID0KImh0dHBzOi8vZ28uYmtrLmh1L2FwaS9xdWVyeS92MS93cy9ndGZzLXJ0L2Z1bGwvVHJpcFVwZGF0ZXMucGIiOwoKCmNvbnN0IFBST1RPX1VSTCA9CiJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vZ29vZ2xlL3RyYW5zaXQvbWFzdGVyL2d0ZnMtcmVhbHRpbWUvcHJvdG8vZ3Rmcy1yZWFsdGltZS5wcm90byI7CgoKY29uc3QgR1RGU19VUkwgPQoiaHR0cHM6Ly9nby5ia2suaHUvYXBpL3N0YXRpYy92MS9wdWJsaWMtZ3Rmcy9idWRhcGVzdF9ndGZzLnppcCI7CgoKY29uc3QgRlVUQVJfVVJMID0KImh0dHBzOi8vZ28uYmtrLmh1L2FwaS9xdWVyeS92MS93cy9vdHAvYXBpL3doZXJlL3ZlaGljbGVzLWZvci1sb2NhdGlvbi5qc29uIjsKCgpsZXQgbWFwID0gbnVsbDsKbGV0IHZlaGljbGVMYXllciA9IG51bGw7CmxldCBteU1hcmtlciA9IG51bGw7CmxldCBteUdwc1JhZGl1c0NpcmNsZSA9IG51bGw7CmxldCBtYXZSYWlsTGF5ZXIgPSBudWxsOwpsZXQgbXlQb3MgPSBudWxsOwpsZXQgZ3BzV2F0Y2hJZCA9IG51bGw7CmxldCBhdXRvVGltZXIgPSBudWxsOwpsZXQgYXV0b1J1bm5pbmcgPSBmYWxzZTsgbGV0IGZlZWRCdXN5ID0gZmFsc2U7CmxldCBwcm90b1Jvb3QgPSBudWxsOwoKCnZhciB2ZWhpY2xlRGF0YSA9IFtdOwoKbGV0IGd0ZnNTdG9wcyA9IFtdOwpsZXQgZ3Rmc1N0b3BzQnlJZCA9IG5ldyBNYXAoKTsKbGV0IGd0ZnNSb3V0ZXMgPSBuZXcgTWFwKCk7CmxldCBndGZzTG9hZGVkID0gZmFsc2U7CgpsZXQgZnV0YXJWZWhpY2xlQ2FjaGUgPSBuZXcgTWFwKCk7IGxldCBmdXRhclJvdXRlTWV0YUNhY2hlID0gbmV3IE1hcCgpOyBsZXQgZnV0YXJSb3V0ZU1ldGFUaW1lID0gbmV3IE1hcCgpOwpsZXQgd2luUmVhbHRpbWVDYWNoZSA9IG5ldyBNYXAoKTsKdmFyIHdpblJlYWx0aW1lUm93cyA9IFtdOwpsZXQgd2luUmVhbHRpbWVMYXN0RmV0Y2ggPSAwOwpsZXQgdHJpcERlbGF5VmVoaWNsZU1hcCA9IG5ldyBNYXAoKTsKbGV0IHRyaXBEZWxheVZlaGljbGVTZXFNYXAgPSBuZXcgTWFwKCk7CmxldCByZWdpb25hbFJlYWx0aW1lUm93cyA9IFtdOwoKbGV0IHRyaXBEZWxheU1hcCA9IG5ldyBNYXAoKTsKbGV0IHRyaXBEZWxheVNlcU1hcCA9IG5ldyBNYXAoKTsKbGV0IHRyaXBEZWxheVRyaXBNYXAgPSBuZXcgTWFwKCk7CgpsZXQgcmFkaXVzTW9kZSA9IEluZmluaXR5OwovLyBBIElJSS4ga2Vyw7xsZXRpIHTDqXJzw6lnIGvDvGzDtm4gc3rFsXLFkWplIG5lbSBmw7xnZyBhIGZlbGhhc3puw6Fsw7MgR1BTLcOpdMWRbC4KbGV0IHJlZ2lvbk1vZGUgPSAiYWxsIjsKbGV0IG9idWRhQ292ZXJhZ2VDaXJjbGUgPSBudWxsOwpjb25zdCBPQlVEQV9SRUdJT05fQ0VOVEVSID0ge2xhdDo0Ny41NzAwLCBsb246MTkuMDQwMH07CmNvbnN0IE9CVURBX0NPVkVSQUdFX1JBRElVU19LTSA9IDc7IC8vIGxlZmVkxZEga8O2ciwgbmVtIHBvbnRvcyBrw7Z6aWdhemdhdMOhc2kgaGF0w6FyCgpsZXQgbGFzdFZlaGljbGVGZXRjaE9LID0gZmFsc2U7CmxldCBsYXN0RnV0YXJGZXRjaE9LID0gZmFsc2U7CmxldCBsYXN0VHJpcEZldGNoT0sgPSBmYWxzZTsKCgpjb25zdCAkID0gaWQgPT4KZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpOwoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBTRUfDiURGw5xHR1bDiU5ZRUsKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBub3dUZXh0KCl7CgogIHJldHVybiBuZXcgRGF0ZSgpCiAgICAudG9Mb2NhbGVTdHJpbmcoImh1LUhVIik7Cgp9CgoKZnVuY3Rpb24gbG9nTGluZShtc2cpewoKICBjb25zdCBlbCA9ICQoImxvZyIpOwoKICBjb25zdCBsaW5lID0KICAgICJbIiArCiAgICBuZXcgRGF0ZSgpLnRvTG9jYWxlVGltZVN0cmluZygiaHUtSFUiKSArCiAgICAiXSAiICsKICAgIG1zZzsKCiAgZWwudGV4dENvbnRlbnQgKz0gbGluZSArICJcbiI7CgogIGVsLnNjcm9sbFRvcCA9CiAgICBlbC5zY3JvbGxIZWlnaHQ7Cgp9CgoKZnVuY3Rpb24gZXNjYXBlSHRtbCh2YWx1ZSl7CgogIHJldHVybiBTdHJpbmcodmFsdWUgPz8gIiIpCiAgICAucmVwbGFjZUFsbCgiJiIsIiZhbXA7IikKICAgIC5yZXBsYWNlQWxsKCI8IiwiJmx0OyIpCiAgICAucmVwbGFjZUFsbCgiPiIsIiZndDsiKQogICAgLnJlcGxhY2VBbGwoJyInLCImcXVvdDsiKQogICAgLnJlcGxhY2VBbGwoIiciLCImIzAzOTsiKTsKCn0KCgpmdW5jdGlvbiB2YWwodmFsdWUpewoKICByZXR1cm4gKAogICAgdmFsdWUgPT09IG51bGwgfHwKICAgIHZhbHVlID09PSB1bmRlZmluZWQgfHwKICAgIHZhbHVlID09PSAiIgogICkKICA/CiAgIk5JTkNTIEFEQVQiCiAgOgogIFN0cmluZyh2YWx1ZSk7Cgp9CgoKZnVuY3Rpb24gbnVtKHZhbHVlKXsKCiAgaWYoCiAgICB2YWx1ZSA9PT0gbnVsbCB8fAogICAgdmFsdWUgPT09IHVuZGVmaW5lZCB8fAogICAgdmFsdWUgPT09ICIiCiAgKXsKICAgIHJldHVybiBudWxsOwogIH0KCiAgY29uc3QgbiA9CiAgICBOdW1iZXIodmFsdWUpOwoKICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pCiAgICA/CiAgICBuCiAgICA6CiAgICBudWxsOwoKfQoKCmZ1bmN0aW9uIG5vcm1hbGl6ZSh2YWx1ZSl7CgogIHJldHVybiBTdHJpbmcodmFsdWUgPz8gIiIpCiAgICAudHJpbSgpCiAgICAudG9Mb3dlckNhc2UoKTsKCn0KCgpmdW5jdGlvbiBrbVRleHQoa20pewoKICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKGttKQogICAgPwogICAga20udG9GaXhlZCgyKSArICIga20iCiAgICA6CiAgICAiTklOQ1MgQURBVCI7Cgp9CgoKZnVuY3Rpb24gbVRleHQobSl7CgogIHJldHVybiBOdW1iZXIuaXNGaW5pdGUobSkKICAgID8KICAgIE1hdGgucm91bmQobSkgKyAiIG0iCiAgICA6CiAgICAiTklOQ1MgQURBVCI7Cgp9CgoKZnVuY3Rpb24gc3BlZWRUZXh0KGttaCl7CgogIHJldHVybiBOdW1iZXIuaXNGaW5pdGUoa21oKQogICAgPwogICAga21oLnRvRml4ZWQoMSkgKyAiIGttL2giCiAgICA6CiAgICAiTklOQ1MgQURBVCI7Cgp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEvDiVPDiVMgLyBTSUVUw4lTCgogICBGT05UT1M6CiAgIG51bGwgLyB1bmRlZmluZWQgPSBOSU5DUyBBREFUCiAgIDAgPSB2YWzDs2RpIFRyaXBVcGRhdGUgMAogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIGRlbGF5SFRNTChkZWxheSl7CgogIGlmKAogICAgZGVsYXkgPT09IG51bGwgfHwKICAgIGRlbGF5ID09PSB1bmRlZmluZWQgfHwKICAgICFOdW1iZXIuaXNGaW5pdGUoCiAgICAgIE51bWJlcihkZWxheSkKICAgICkKICApewoKICAgIHJldHVybiAiTklOQ1MgQURBVCI7CgogIH0KCgogIGRlbGF5ID0KICAgIE51bWJlcihkZWxheSk7CgoKICBjb25zdCBzZWMgPQogICAgTWF0aC5hYnMoCiAgICAgIE1hdGgucm91bmQoZGVsYXkpCiAgICApOwoKCiAgY29uc3QgbWluID0KICAgIE1hdGguZmxvb3IoCiAgICAgIHNlYyAvIDYwCiAgICApOwoKCiAgY29uc3QgcyA9CiAgICBTdHJpbmcoCiAgICAgIHNlYyAlIDYwCiAgICApLnBhZFN0YXJ0KAogICAgICAyLAogICAgICAiMCIKICAgICk7CgoKICBpZihkZWxheSA8IDApewoKICAgIHJldHVybiBgCiAgICAgIDxzcGFuIGNsYXNzPSJkZWxheS1yZWQiPgogICAgICAgIPCflLQgU0lFVMOJUyDiiJIke21pbn06JHtzfQogICAgICA8L3NwYW4+CiAgICBgOwoKICB9CgoKICBpZihkZWxheSA+IDApewoKICAgIHJldHVybiBgCiAgICAgIDxzcGFuIGNsYXNzPSJkZWxheS1ibHVlIj4KICAgICAgICDwn5S1IEvDiVPDiVMgKyR7bWlufToke3N9CiAgICAgIDwvc3Bhbj4KICAgIGA7CgogIH0KCgogIHJldHVybiBgCiAgICA8c3BhbiBjbGFzcz0iZGVsYXktZ3JlZW4iPgogICAgICDwn5+iIDA6MDAKICAgIDwvc3Bhbj4KICBgOwoKfQoKCmZ1bmN0aW9uIG5vcm1hbGl6ZUlkKHZhbHVlKXsKCiAgcmV0dXJuIFN0cmluZyh2YWx1ZSA/PyAiIikKICAgIC50cmltKCk7Cgp9CgoKZnVuY3Rpb24gc2FtZUlkKGEsYil7CgogIGNvbnN0IGFhID0KICAgIG5vcm1hbGl6ZUlkKGEpOwoKICBjb25zdCBiYiA9CiAgICBub3JtYWxpemVJZChiKTsKCgogIGlmKCFhYSB8fCAhYmIpewogICAgcmV0dXJuIGZhbHNlOwogIH0KCgogIGlmKGFhID09PSBiYil7CiAgICByZXR1cm4gdHJ1ZTsKICB9CgoKICBjb25zdCBhYWEgPQogICAgYWEucmVwbGFjZSgKICAgICAgL15CS0tfL2ksCiAgICAgICIiCiAgICApOwoKCiAgY29uc3QgYmJiID0KICAgIGJiLnJlcGxhY2UoCiAgICAgIC9eQktLXy9pLAogICAgICAiIgogICAgKTsKCgogIHJldHVybiBhYWEgPT09IGJiYjsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgVMOJUkvDiVAKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBpbml0TWFwKCl7CgogIG1hcCA9CiAgICBMLm1hcCgKICAgICAgIm1hcCIsCiAgICAgIHsKICAgICAgICB6b29tQ29udHJvbDp0cnVlLAogICAgICAgIHByZWZlckNhbnZhczp0cnVlCiAgICAgIH0KICAgICkKICAgIC5zZXRWaWV3KAogICAgICBbCiAgICAgICAgNDcuNDk3OSwKICAgICAgICAxOS4wNDAyCiAgICAgIF0sCiAgICAgIDExCiAgICApOwoKCiAgY29uc3Qgb3NtPUwudGlsZUxheWVyKAogICAgImh0dHBzOi8ve3N9LnRpbGUub3BlbnN0cmVldG1hcC5vcmcve3p9L3t4fS97eX0ucG5nIiwKICAgIHttYXhab29tOjE5LGF0dHJpYnV0aW9uOiLCqSBPcGVuU3RyZWV0TWFwIix1cGRhdGVXaGVuSWRsZTp0cnVlLHVwZGF0ZVdoZW5ab29taW5nOmZhbHNlLGtlZXBCdWZmZXI6MX0KICApLmFkZFRvKG1hcCk7CgogIC8qIE3DgVYgLyB2YXPDunRpIGluZnJhc3RydWt0w7pyYSByw6l0ZWcuIEEgcmFzenRlcmVzIHLDqXRlZyBuZW0gZ3nDoXJ0IHN6ZWx2w6lueXN6w6Ftb3Q7CiAgICAgY3NhayBhIHTDqW55bGVnZXMgdMOpcmvDqXBpIHZhc8O6dGkgamVsw7Zsw6lzZWtldCBtdXRhdGphLiBBIGvDvGzDtm4gTcOBViByZWFsdGltZSBhZGF0b2sKICAgICB0b3bDoWJicmEgaXMga2l6w6Fyw7NsYWcgdmFsw7NkaSBmb3Jyw6FzYsOzbCBrZXLDvGxoZXRuZWsgYSBrw6FydHnDoWtyYS9wb3B1cG9rcmEuICovCiAgdHJ5ewogICAgbWF2UmFpbExheWVyPUwudGlsZUxheWVyKCJodHRwczovL3tzfS50aWxlcy5vcGVucmFpbHdheW1hcC5vcmcvc3RhbmRhcmQve3p9L3t4fS97eX0ucG5nIix7CiAgICAgIG1heFpvb206MTksb3BhY2l0eTowLjg4LGNsYXNzTmFtZToibWF2UmFpbFRpbGVMYXllciIsYXR0cmlidXRpb246IsKpIE9wZW5SYWlsd2F5TWFwIC8gT3BlblN0cmVldE1hcCIsdXBkYXRlV2hlbklkbGU6dHJ1ZSx1cGRhdGVXaGVuWm9vbWluZzpmYWxzZSxrZWVwQnVmZmVyOjEKICAgIH0pLmFkZFRvKG1hcCk7CiAgfWNhdGNoKGUpe30KICBsZXQgbWFwRmFsbGJhY2tVc2VkPWZhbHNlOwogIG9zbS5vbigidGlsZWVycm9yIixmdW5jdGlvbigpewogICAgaWYobWFwRmFsbGJhY2tVc2VkKSByZXR1cm47CiAgICBtYXBGYWxsYmFja1VzZWQ9dHJ1ZTsKICAgIHRyeXsKICAgICAgTC50aWxlTGF5ZXIoImh0dHBzOi8ve3N9LmJhc2VtYXBzLmNhcnRvY2RuLmNvbS9saWdodF9hbGwve3p9L3t4fS97eX17cn0ucG5nIix7CiAgICAgICAgbWF4Wm9vbToxOSxhdHRyaWJ1dGlvbjoiwqkgT3BlblN0cmVldE1hcCDCqSBDQVJUTyIKICAgICAgfSkuYWRkVG8obWFwKTsKICAgICAgaWYodHlwZW9mIGxvZ0xpbmU9PT0iZnVuY3Rpb24iKSBsb2dMaW5lKCJPU00gY3NlbXBlaGliYTogdmlsw6Fnb3MgdMOpcmvDqXBpIHRhcnRhbMOpayByw6l0ZWcgYWt0aXbDoWx2YS4iKTsKICAgIH1jYXRjaChlKXt9CiAgfSk7CgoKICB2ZWhpY2xlTGF5ZXIgPQogICAgTC5sYXllckdyb3VwKCkKICAgICAgLmFkZFRvKG1hcCk7CgoKICBsb2dMaW5lKAogICAgIkxlYWZsZXQgdMOpcmvDqXAgaW5pY2lhbGl6w6FsdmEuIgogICk7Cgp9CgoKZnVuY3Rpb24gc2V0TWFwVmVoaWNsZShpdGVtKXsKCiAgaWYoCiAgICAhbWFwIHx8CiAgICAhdmVoaWNsZUxheWVyCiAgKXsKICAgIHJldHVybjsKICB9CgoKICBpZihpdGVtLm1hcmtlcil7CgogICAgdHJ5ewoKICAgICAgdmVoaWNsZUxheWVyCiAgICAgICAgLnJlbW92ZUxheWVyKAogICAgICAgICAgaXRlbS5tYXJrZXIKICAgICAgICApOwoKICAgIH1jYXRjaChlKXt9CgogICAgaXRlbS5tYXJrZXIgPSBudWxsOwoKICB9CgoKICBpZigKICAgICFOdW1iZXIuaXNGaW5pdGUoaXRlbS5sYXQpIHx8CiAgICAhTnVtYmVyLmlzRmluaXRlKGl0ZW0ubG9uKQogICl7CiAgICByZXR1cm47CiAgfQoKCiAgY29uc3QgbWFya2VyID0KICAgIEwuY2lyY2xlTWFya2VyKAogICAgICBbCiAgICAgICAgaXRlbS5sYXQsCiAgICAgICAgaXRlbS5sb24KICAgICAgXSwKICAgICAgewogICAgICAgIHJhZGl1czp3aW5kb3cuaW5uZXJXaWR0aDw9NzAwPzU6OCwKICAgICAgICB3ZWlnaHQ6d2luZG93LmlubmVyV2lkdGg8PTcwMD8xOjIsCiAgICAgICAgY29sb3I6IiNmZmZmZmYiLAogICAgICAgIGZpbGxDb2xvcjoiIzE3OGNmZiIsCiAgICAgICAgZmlsbE9wYWNpdHk6MC45NQogICAgICB9CiAgICApOwoKCiAgbWFya2VyLmJpbmRQb3B1cCgKICAgIGJ1aWxkUG9wdXAoaXRlbSksCiAgICB7CiAgICAgIG1heFdpZHRoOjQyMAogICAgfQogICk7CgoKICBtYXJrZXIub24oCiAgICAiY2xpY2siLAogICAgYXN5bmMgKCk9PnsKCiAgICAgIG1hcmtlci5zZXRQb3B1cENvbnRlbnQoCiAgICAgICAgYnVpbGRQb3B1cChpdGVtKQogICAgICApOwoKICAgICAgLyogQSBtZWdueWl0b3R0IGrDoXJtxbF2ZXQgbmVtIGtlbGwgbWVndsOhcmF0bmkgYSBrw7ZyZm9yZ8OzIGJhdGNoLWNzZWwuCiAgICAgICAgIFBvbnRvc2FuIGV6dCBhIHJlbmRzesOhbW90IGvDqXJqw7xrIGxlIGF6b25uYWwuICovCiAgICAgIGlmKHR5cGVvZiB3aW5kb3cuZml4MzVFbnJpY2hWZWhpY2xlPT09J2Z1bmN0aW9uJyAmJiBpdGVtLmxpY2Vuc2VQbGF0ZSl7CiAgICAgICAgY29uc3QgY2hhbmdlZD1hd2FpdCB3aW5kb3cuZml4MzVFbnJpY2hWZWhpY2xlKGl0ZW0pOwogICAgICAgIGlmKGNoYW5nZWQpewogICAgICAgICAgbWFya2VyLnNldFBvcHVwQ29udGVudChidWlsZFBvcHVwKGl0ZW0pKTsKICAgICAgICAgIHRyeXsKICAgICAgICAgICAgY29uc3QgYWN0aXZlPWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5sZWFmbGV0LXBvcHVwLWNvbnRlbnQnKTsKICAgICAgICAgICAgaWYoYWN0aXZlKSBhY3RpdmUuaW5uZXJIVE1MPWJ1aWxkUG9wdXAoaXRlbSk7CiAgICAgICAgICB9Y2F0Y2goZSl7fQogICAgICAgICAgdHJ5ewogICAgICAgICAgICBjb25zdCBjYXJkSWQ9aXRlbS5fY2FyZElkOwogICAgICAgICAgICBpZihjYXJkSWQpeyBjb25zdCBlbD1kb2N1bWVudC5nZXRFbGVtZW50QnlJZChjYXJkSWQpOyBpZihlbCkgZWwub3V0ZXJIVE1MPWJ1aWxkVmVoaWNsZUNhcmQoaXRlbSk7IH0KICAgICAgICAgIH1jYXRjaChlKXt9CiAgICAgICAgfQogICAgICB9CgogICAgfQogICk7CgoKICBtYXJrZXIuYWRkVG8oCiAgICB2ZWhpY2xlTGF5ZXIKICApOwoKCiAgaXRlbS5tYXJrZXIgPQogICAgbWFya2VyOwoKfQoKCmZ1bmN0aW9uIHJlZnJlc2hNYXJrZXJzKCl7CgogIGlmKCF2ZWhpY2xlTGF5ZXIpIHJldHVybjsKCiAgdmVoaWNsZUxheWVyLmNsZWFyTGF5ZXJzKCk7CiAgY29uc3QgbW9iaWxlID0gd2luZG93LmlubmVyV2lkdGggPD0gNzAwOwogIGNvbnN0IG1heE1hcmtlcnMgPSBtb2JpbGUgPyA2NSA6IDEwMDA7CiAgbGV0IG49MDsKCiAgZm9yKGNvbnN0IGl0ZW0gb2YgdmVoaWNsZURhdGEpewogICAgaXRlbS5tYXJrZXI9bnVsbDsKICAgIGlmKCFpdGVtLl92aXNpYmxlKSBjb250aW51ZTsKICAgIGlmKG4+PW1heE1hcmtlcnMpIGJyZWFrOwogICAgc2V0TWFwVmVoaWNsZShpdGVtKTsKICAgIG4rKzsKICB9Cn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgQVBJIEtVTENTCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gbG9hZFNhdmVkS2V5KCl7CgogIGNvbnN0IGtleSA9CiAgICBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgKICAgICAgImF0dGlsYV9ia2tfYXBpX2tleSIKICAgICkgfHwgIiI7CgoKICAkKCJhcGlLZXkiKS52YWx1ZSA9CiAgICBrZXk7Cgp9CgoKZnVuY3Rpb24gc2F2ZUtleSgpewoKICBjb25zdCBrZXkgPQogICAgJCgiYXBpS2V5IikKICAgICAgLnZhbHVlCiAgICAgIC50cmltKCk7CgoKICBpZigha2V5KXsKCiAgICBsb2dMaW5lKAogICAgICAiQVBJLWt1bGNzIMO8cmVzLiIKICAgICk7CgogICAgcmV0dXJuOwoKICB9CgoKICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgKICAgICJhdHRpbGFfYmtrX2FwaV9rZXkiLAogICAga2V5CiAgKTsKCgogIGxvZ0xpbmUoCiAgICAiQktLIEFQSS1rdWxjcyBlbG1lbnR2ZS4iCiAgKTsKCn0KCgpmdW5jdGlvbiBnZXRLZXkoKXsKCiAgcmV0dXJuICQoImFwaUtleSIpCiAgICAudmFsdWUKICAgIC50cmltKCk7Cgp9CgoKZnVuY3Rpb24gc2V0QmFkZ2UoCiAgaWQsCiAgdGV4dCwKICBraW5kCil7CgogIGNvbnN0IGVsID0KICAgICQoaWQpOwoKCiAgZWwudGV4dENvbnRlbnQgPQogICAgdGV4dDsKCgogIGVsLmNsYXNzTmFtZSA9CiAgICAiYmFkZ2UgIiArCiAgICAoCiAgICAgIGtpbmQgfHwKICAgICAgIndhcm4iCiAgICApOwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBQUk9UT0JVRgogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmFzeW5jIGZ1bmN0aW9uIGxvYWRQcm90bygpewoKICBpZihwcm90b1Jvb3QpewogICAgcmV0dXJuIHByb3RvUm9vdDsKICB9CgoKICBsb2dMaW5lKAogICAgIkdURlMtUlQgcHJvdG9idWYgZGVmaW7DrWNpw7MgYmV0w7ZsdMOpc2UuLi4iCiAgKTsKCgogIGNvbnN0IHJlcyA9CiAgICBhd2FpdCBmZXRjaCgKICAgICAgUFJPVE9fVVJMLAogICAgICB7CiAgICAgICAgY2FjaGU6Im5vLXN0b3JlIgogICAgICB9CiAgICApOwoKCiAgaWYoIXJlcy5vayl7CgogICAgdGhyb3cgbmV3IEVycm9yKAogICAgICAiUFJPVE8gSFRUUCAiICsKICAgICAgcmVzLnN0YXR1cwogICAgKTsKCiAgfQoKCiAgY29uc3QgdGV4dCA9CiAgICBhd2FpdCByZXMudGV4dCgpOwoKCiAgcHJvdG9Sb290ID0KICAgIHByb3RvYnVmCiAgICAgIC5wYXJzZSh0ZXh0KQogICAgICAucm9vdDsKCgogIGxvZ0xpbmUoCiAgICAiR1RGUy1SVCBwcm90b2J1ZiBkZWZpbsOtY2nDsyBPSy4iCiAgKTsKCgogIHJldHVybiBwcm90b1Jvb3Q7Cgp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIFTDgVZPTFPDgUcKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBkaXN0YW5jZUttKGEsYil7CgogIGlmKCFhIHx8ICFiKXsKICAgIHJldHVybiBOYU47CiAgfQoKCiAgY29uc3QgbGF0MSA9CiAgICBOdW1iZXIoYS5sYXQpOwoKICBjb25zdCBsb24xID0KICAgIE51bWJlcihhLmxvbik7CgogIGNvbnN0IGxhdDIgPQogICAgTnVtYmVyKGIubGF0KTsKCiAgY29uc3QgbG9uMiA9CiAgICBOdW1iZXIoYi5sb24pOwoKCiAgaWYoCiAgICAhWwogICAgICBsYXQxLAogICAgICBsb24xLAogICAgICBsYXQyLAogICAgICBsb24yCiAgICBdLmV2ZXJ5KAogICAgICBOdW1iZXIuaXNGaW5pdGUKICAgICkKICApewogICAgcmV0dXJuIE5hTjsKICB9CgoKICBjb25zdCBSID0gNjM3MTsKCgogIGNvbnN0IGRMYXQgPQogICAgKGxhdDItbGF0MSkgKgogICAgTWF0aC5QSS8xODA7CgoKICBjb25zdCBkTG9uID0KICAgIChsb24yLWxvbjEpICoKICAgIE1hdGguUEkvMTgwOwoKCiAgY29uc3QgcDEgPQogICAgbGF0MSAqCiAgICBNYXRoLlBJLzE4MDsKCgogIGNvbnN0IHAyID0KICAgIGxhdDIgKgogICAgTWF0aC5QSS8xODA7CgoKICBjb25zdCBoID0KICAgIE1hdGguc2luKGRMYXQvMikqKjIgKwogICAgTWF0aC5jb3MocDEpICoKICAgIE1hdGguY29zKHAyKSAqCiAgICBNYXRoLnNpbihkTG9uLzIpKioyOwoKCiAgcmV0dXJuICgKICAgIDIgKgogICAgUiAqCiAgICBNYXRoLmFzaW4oCiAgICAgIE1hdGguc3FydChoKQogICAgKQogICk7Cgp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIENTVgogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIHBhcnNlQ3N2KHRleHQpewoKICBjb25zdCByb3dzID0gW107CgogIGxldCByb3cgPSBbXTsKICBsZXQgY2VsbCA9ICIiOwogIGxldCBxdW90ZWQgPSBmYWxzZTsKCgogIGZvcigKICAgIGxldCBpPTA7CiAgICBpPHRleHQubGVuZ3RoOwogICAgaSsrCiAgKXsKCiAgICBjb25zdCBjID0KICAgICAgdGV4dFtpXTsKCgogICAgaWYoYyA9PT0gJyInKXsKCiAgICAgIGlmKAogICAgICAgIHF1b3RlZCAmJgogICAgICAgIHRleHRbaSsxXSA9PT0gJyInCiAgICAgICl7CgogICAgICAgIGNlbGwgKz0gJyInOwoKICAgICAgICBpKys7CgogICAgICB9ZWxzZXsKCiAgICAgICAgcXVvdGVkID0KICAgICAgICAgICFxdW90ZWQ7CgogICAgICB9CgogICAgfWVsc2UgaWYoCiAgICAgIGMgPT09ICIsIiAmJgogICAgICAhcXVvdGVkCiAgICApewoKICAgICAgcm93LnB1c2goY2VsbCk7CgogICAgICBjZWxsID0gIiI7CgogICAgfWVsc2UgaWYoCiAgICAgICgKICAgICAgICBjID09PSAiXG4iIHx8CiAgICAgICAgYyA9PT0gIlxyIgogICAgICApICYmCiAgICAgICFxdW90ZWQKICAgICl7CgogICAgICBpZigKICAgICAgICBjID09PSAiXHIiICYmCiAgICAgICAgdGV4dFtpKzFdID09PSAiXG4iCiAgICAgICl7CiAgICAgICAgaSsrOwogICAgICB9CgogICAgICByb3cucHVzaChjZWxsKTsKCiAgICAgIHJvd3MucHVzaChyb3cpOwoKICAgICAgcm93ID0gW107CgogICAgICBjZWxsID0gIiI7CgogICAgfWVsc2V7CgogICAgICBjZWxsICs9IGM7CgogICAgfQoKICB9CgoKICBpZigKICAgIGNlbGwgIT09ICIiIHx8CiAgICByb3cubGVuZ3RoCiAgKXsKCiAgICByb3cucHVzaChjZWxsKTsKCiAgICByb3dzLnB1c2gocm93KTsKCiAgfQoKCiAgaWYoIXJvd3MubGVuZ3RoKXsKICAgIHJldHVybiBbXTsKICB9CgoKICBjb25zdCBoZWFkZXJzID0KICAgIHJvd3NbMF0ubWFwKAogICAgICB4ID0+CiAgICAgIHgKICAgICAgICAudHJpbSgpCiAgICAgICAgLnJlcGxhY2UoCiAgICAgICAgICAvXlx1RkVGRi8sCiAgICAgICAgICAiIgogICAgICAgICkKICAgICk7CgoKICByZXR1cm4gcm93cwogICAgLnNsaWNlKDEpCiAgICAuZmlsdGVyKAogICAgICByID0+CiAgICAgIHIuc29tZSgKICAgICAgICB4ID0+CiAgICAgICAgU3RyaW5nKHgpLnRyaW0oKSAhPT0gIiIKICAgICAgKQogICAgKQogICAgLm1hcCgKICAgICAgcj0+ewoKICAgICAgICBjb25zdCBvID0ge307CgoKICAgICAgICBoZWFkZXJzLmZvckVhY2goCiAgICAgICAgICAoaCxpKT0+ewoKICAgICAgICAgICAgb1toXSA9CiAgICAgICAgICAgICAgcltpXSA/PyAiIjsKCiAgICAgICAgICB9CiAgICAgICAgKTsKCgogICAgICAgIHJldHVybiBvOwoKICAgICAgfQogICAgKTsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgQktLIEdURlMKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgphc3luYyBmdW5jdGlvbiBsb2FkQmtrR3RmcygpewoKICB0cnl7CgogICAgJCgiZ3Rmc1N0YXR1cyIpLnRleHRDb250ZW50ID0KICAgICAgIkJFVMOWTFTDiVMuLi4iOwoKCiAgICBsb2dMaW5lKAogICAgICAiQktLIHN0YXRpYyBHVEZTIFpJUCBiZXTDtmx0w6lzZS4uLiIKICAgICk7CgoKICAgIGNvbnN0IHJlcyA9CiAgICAgIGF3YWl0IGZldGNoKAogICAgICAgIEdURlNfVVJMLAogICAgICAgIHsKICAgICAgICAgIGNhY2hlOiJuby1zdG9yZSIKICAgICAgICB9CiAgICAgICk7CgoKICAgIGlmKCFyZXMub2spewoKICAgICAgdGhyb3cgbmV3IEVycm9yKAogICAgICAgICJHVEZTIEhUVFAgIiArCiAgICAgICAgcmVzLnN0YXR1cwogICAgICApOwoKICAgIH0KCgogICAgY29uc3QgYnVmID0KICAgICAgYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7CgoKICAgIGNvbnN0IHppcCA9CiAgICAgIGF3YWl0IEpTWmlwLmxvYWRBc3luYygKICAgICAgICBidWYKICAgICAgKTsKCiAgICAvLyBGSVg5OiBhIG3DoXIgbGV0w7ZsdMO2dHQgaGl2YXRhbG9zIEdURlMgWklQIHJlZmVyZW5jacOhasOhdCBtZWfFkXJpenrDvGsuCiAgICAvLyBOZW0gYm9udGp1ayBraSBhdXRvbWF0aWt1c2FuIGEgbmFneSBzdG9wX3RpbWVzLnR4dCBmw6FqbHQsIG1lcnQgYXoKICAgIC8vIHRlbGVmb25vbiBtZW3Ds3JpYS0gw6lzIGZhZ3nDoXN2ZXN6w6lseWVzIGxlaGV0LgogICAgd2luZG93Ll9fQVRUSUxBX0JLS19HVEZTX1pJUF9fID0gemlwOwoKICAgIGd0ZnNTdG9wcyA9IFtdOwoKICAgIGd0ZnNTdG9wc0J5SWQgPQogICAgICBuZXcgTWFwKCk7CgogICAgZ3Rmc1JvdXRlcyA9CiAgICAgIG5ldyBNYXAoKTsKCgogICAgaWYoemlwLmZpbGUoInN0b3BzLnR4dCIpKXsKCiAgICAgIGNvbnN0IHRleHQgPQogICAgICAgIGF3YWl0IHppcAogICAgICAgICAgLmZpbGUoInN0b3BzLnR4dCIpCiAgICAgICAgICAuYXN5bmMoInRleHQiKTsKCgogICAgICBjb25zdCByb3dzID0KICAgICAgICBwYXJzZUNzdih0ZXh0KTsKCgogICAgICBmb3IoCiAgICAgICAgY29uc3QgciBvZiByb3dzCiAgICAgICl7CgogICAgICAgIGNvbnN0IGxhdCA9CiAgICAgICAgICBwYXJzZUZsb2F0KAogICAgICAgICAgICByLnN0b3BfbGF0CiAgICAgICAgICApOwoKCiAgICAgICAgY29uc3QgbG9uID0KICAgICAgICAgIHBhcnNlRmxvYXQoCiAgICAgICAgICAgIHIuc3RvcF9sb24KICAgICAgICAgICk7CgoKICAgICAgICBpZigKICAgICAgICAgICFOdW1iZXIuaXNGaW5pdGUobGF0KSB8fAogICAgICAgICAgIU51bWJlci5pc0Zpbml0ZShsb24pCiAgICAgICAgKXsKICAgICAgICAgIGNvbnRpbnVlOwogICAgICAgIH0KCgogICAgICAgIGNvbnN0IHN0b3AgPSB7CgogICAgICAgICAgaWQ6CiAgICAgICAgICAgIFN0cmluZygKICAgICAgICAgICAgICByLnN0b3BfaWQgfHwgIiIKICAgICAgICAgICAgKSwKCiAgICAgICAgICBuYW1lOgogICAgICAgICAgICBTdHJpbmcoCiAgICAgICAgICAgICAgci5zdG9wX25hbWUgfHwgIiIKICAgICAgICAgICAgKSwKCiAgICAgICAgICBsYXQsCgogICAgICAgICAgbG9uLAoKICAgICAgICAgIGNvZGU6CiAgICAgICAgICAgIFN0cmluZygKICAgICAgICAgICAgICByLnN0b3BfY29kZSB8fCAiIgogICAgICAgICAgICApLAoKICAgICAgICAgIHBhcmVudElkOiBTdHJpbmcoci5wYXJlbnRfc3RhdGlvbiB8fCAiIiksCiAgICAgICAgICBsb2NhdGlvblR5cGU6IFN0cmluZyhyLmxvY2F0aW9uX3R5cGUgfHwgIiIpLAoKICAgICAgICAgIGRlc2M6CiAgICAgICAgICAgIFN0cmluZygKICAgICAgICAgICAgICByLnN0b3BfZGVzYyB8fCAiIgogICAgICAgICAgICApCgogICAgICAgIH07CgoKICAgICAgICBndGZzU3RvcHMucHVzaCgKICAgICAgICAgIHN0b3AKICAgICAgICApOwoKCiAgICAgICAgZ3Rmc1N0b3BzQnlJZC5zZXQoCiAgICAgICAgICBzdG9wLmlkLAogICAgICAgICAgc3RvcAogICAgICAgICk7CgogICAgICB9CgogICAgfQoKCiAgICBpZih6aXAuZmlsZSgicm91dGVzLnR4dCIpKXsKCiAgICAgIGNvbnN0IHRleHQgPQogICAgICAgIGF3YWl0IHppcAogICAgICAgICAgLmZpbGUoInJvdXRlcy50eHQiKQogICAgICAgICAgLmFzeW5jKCJ0ZXh0Iik7CgoKICAgICAgY29uc3Qgcm93cyA9CiAgICAgICAgcGFyc2VDc3YodGV4dCk7CgoKICAgICAgZm9yKAogICAgICAgIGNvbnN0IHIgb2Ygcm93cwogICAgICApewoKICAgICAgICBjb25zdCBpZCA9CiAgICAgICAgICBTdHJpbmcoCiAgICAgICAgICAgIHIucm91dGVfaWQgfHwgIiIKICAgICAgICAgICk7CgoKICAgICAgICBjb25zdCBzaG9ydE5hbWUgPQogICAgICAgICAgU3RyaW5nKAogICAgICAgICAgICByLnJvdXRlX3Nob3J0X25hbWUgfHwgIiIKICAgICAgICAgICk7CgoKICAgICAgICBpZihpZCl7CgogICAgICAgICAgZ3Rmc1JvdXRlcy5zZXQoCiAgICAgICAgICAgIGlkLAogICAgICAgICAgICBzaG9ydE5hbWUKICAgICAgICAgICk7CgogICAgICAgIH0KCiAgICAgIH0KCiAgICB9CgoKICAgIGd0ZnNMb2FkZWQgPQogICAgICB0cnVlOwoKCiAgICAkKCJndGZzU3RhdHVzIikudGV4dENvbnRlbnQgPQogICAgICAiT0siOwoKCiAgICAkKCJndGZzU3RvcENvdW50IikudGV4dENvbnRlbnQgPQogICAgICBndGZzU3RvcHMubGVuZ3RoCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgImh1LUhVIgogICAgICAgICk7CgoKICAgICQoImd0ZnNSb3V0ZUNvdW50IikudGV4dENvbnRlbnQgPQogICAgICBndGZzUm91dGVzLnNpemUKICAgICAgICAudG9Mb2NhbGVTdHJpbmcoCiAgICAgICAgICAiaHUtSFUiCiAgICAgICAgKTsKCgogICAgbG9nTGluZSgKICAgICAgIkJLSyBHVEZTIE9LOiAiICsKICAgICAgZ3Rmc1N0b3BzLmxlbmd0aAogICAgICAgIC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSArCiAgICAgICIgbWVnw6FsbMOzLCAiICsKICAgICAgZ3Rmc1JvdXRlcy5zaXplCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpICsKICAgICAgIiB2b25hbC4iCiAgICApOwoKCiAgICBzYWZlUmVuZGVyQWxsKCJCS0sgR1RGUyIpOwoKCiAgfWNhdGNoKGVycil7CgogICAgZ3Rmc0xvYWRlZCA9CiAgICAgIGZhbHNlOwoKCiAgICAkKCJndGZzU3RhdHVzIikudGV4dENvbnRlbnQgPQogICAgICAiSElCQSI7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJCS0sgR1RGUyBISUJBOiAiICsKICAgICAgZXJyLm1lc3NhZ2UKICAgICk7CgogIH0KCn0KCgpmdW5jdGlvbiBmaW5kU3RvcEJ5SWQoc3RvcElkKXsKCiAgaWYoCiAgICAhc3RvcElkIHx8CiAgICAhZ3Rmc0xvYWRlZAogICl7CiAgICByZXR1cm4gbnVsbDsKICB9CgoKICByZXR1cm4gKAogICAgZ3Rmc1N0b3BzQnlJZC5nZXQoCiAgICAgIFN0cmluZyhzdG9wSWQpCiAgICApIHx8CiAgICBudWxsCiAgKTsKCn0KCgpmdW5jdGlvbiBmaW5kTmVhcmVzdFN0b3AoCiAgbGF0LAogIGxvbgopewoKICBpZigKICAgICFndGZzTG9hZGVkIHx8CiAgICAhZ3Rmc1N0b3BzLmxlbmd0aAogICl7CiAgICByZXR1cm4gbnVsbDsKICB9CgoKICBpZigKICAgICFOdW1iZXIuaXNGaW5pdGUobGF0KSB8fAogICAgIU51bWJlci5pc0Zpbml0ZShsb24pCiAgKXsKICAgIHJldHVybiBudWxsOwogIH0KCgogIGxldCBiZXN0ID0gbnVsbDsKCiAgbGV0IGJlc3RLbSA9CiAgICBJbmZpbml0eTsKCgogIGZvcigKICAgIGNvbnN0IHMgb2YgZ3Rmc1N0b3BzCiAgKXsKCiAgICBjb25zdCBkID0KICAgICAgZGlzdGFuY2VLbSgKICAgICAgICB7CiAgICAgICAgICBsYXQsCiAgICAgICAgICBsb24KICAgICAgICB9LAogICAgICAgIHMKICAgICAgKTsKCgogICAgaWYoCiAgICAgIE51bWJlci5pc0Zpbml0ZShkKSAmJgogICAgICBkIDwgYmVzdEttCiAgICApewoKICAgICAgYmVzdEttID0KICAgICAgICBkOwoKICAgICAgYmVzdCA9CiAgICAgICAgczsKCiAgICB9CgogIH0KCgogIGlmKCFiZXN0KXsKICAgIHJldHVybiBudWxsOwogIH0KCgogIHJldHVybiB7CgogICAgaWQ6CiAgICAgIGJlc3QuaWQsCgogICAgbmFtZToKICAgICAgYmVzdC5uYW1lLAoKICAgIGxhdDoKICAgICAgYmVzdC5sYXQsCgogICAgbG9uOgogICAgICBiZXN0LmxvbiwKCiAgICBjb2RlOgogICAgICBiZXN0LmNvZGUsCgogICAgZGlzdGFuY2VNOgogICAgICBiZXN0S20gKiAxMDAwCgogIH07Cgp9CgoKZnVuY3Rpb24gcmVmcmVzaFN0YXRpY1ZlaGljbGVGaWVsZHMoKXsKCiAgZm9yKAogICAgY29uc3QgaXRlbSBvZiB2ZWhpY2xlRGF0YQogICl7CgogICAgaWYoaXRlbS5yb3V0ZUlkKXsKCiAgICAgIGl0ZW0ucm91dGVTaG9ydE5hbWUgPQogICAgICAgIGd0ZnNSb3V0ZXMuZ2V0KAogICAgICAgICAgU3RyaW5nKAogICAgICAgICAgICBpdGVtLnJvdXRlSWQKICAgICAgICAgICkKICAgICAgICApIHx8CiAgICAgICAgaXRlbS5yb3V0ZVNob3J0TmFtZSB8fAogICAgICAgICIiOwoKICAgIH0KCgogICAgbGV0IHN0b3AgPQogICAgICBmaW5kU3RvcEJ5SWQoCiAgICAgICAgaXRlbS5zdG9wSWQKICAgICAgKTsKCgogICAgaWYoCiAgICAgIHN0b3AgJiYKICAgICAgTnVtYmVyLmlzRmluaXRlKGl0ZW0ubGF0KSAmJgogICAgICBOdW1iZXIuaXNGaW5pdGUoaXRlbS5sb24pCiAgICApewoKICAgICAgaXRlbS5uZWFyZXN0U3RvcCA9IHsKCiAgICAgICAgaWQ6CiAgICAgICAgICBzdG9wLmlkLAoKICAgICAgICBuYW1lOgogICAgICAgICAgc3RvcC5uYW1lLAoKICAgICAgICBsYXQ6CiAgICAgICAgICBzdG9wLmxhdCwKCiAgICAgICAgbG9uOgogICAgICAgICAgc3RvcC5sb24sCgogICAgICAgIGNvZGU6CiAgICAgICAgICBzdG9wLmNvZGUsCgogICAgICAgIGRpc3RhbmNlTToKICAgICAgICAgIGRpc3RhbmNlS20oCiAgICAgICAgICAgIHsKICAgICAgICAgICAgICBsYXQ6aXRlbS5sYXQsCiAgICAgICAgICAgICAgbG9uOml0ZW0ubG9uCiAgICAgICAgICAgIH0sCiAgICAgICAgICAgIHN0b3AKICAgICAgICAgICkgKiAxMDAwCgogICAgICB9OwoKICAgIH1lbHNlIGlmKAoKICAgICAgTnVtYmVyLmlzRmluaXRlKGl0ZW0ubGF0KSAmJgogICAgICBOdW1iZXIuaXNGaW5pdGUoaXRlbS5sb24pCgogICAgKXsKCiAgICAgIGl0ZW0ubmVhcmVzdFN0b3AgPQogICAgICAgIGZpbmROZWFyZXN0U3RvcCgKICAgICAgICAgIGl0ZW0ubGF0LAogICAgICAgICAgaXRlbS5sb24KICAgICAgICApOwoKICAgIH0KCiAgfQoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBUUklQIFVQREFURVMKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBub3JtYWxpemVUcmlwS2V5KHZhbHVlKXsKCiAgcmV0dXJuIFN0cmluZyh2YWx1ZSA/PyAiIikKICAgIC50cmltKCkKICAgIC5yZXBsYWNlKC9ccysvZywgIiIpOwoKfQoKLy8gRklYODogR1RGUy1SVC1iZW4gZWzFkWZvcmR1bCwgaG9neSBkZWxheSBoZWx5ZXR0IGNzYWsgdmFsw7NzIGFycml2YWwvZGVwYXJ0dXJlLnRpbWUgdmFuLgovLyBJbHllbmtvciBheiBha3TDrXYgdHJpcF9pZC1rIG1lbmV0cmVuZGkgc3RvcF90aW1lcyByZWtvcmRqw6F2YWwgc3rDoW1vbGp1ayBheiBlbHTDqXLDqXN0LgovLyBBIG5hZ3kgQ1NWLXQgbmVtIGFsYWvDrXRqdWsgdMO2YmIgc3rDoXplemVyIG9iamVrdHVtbcOhOiBjc2FrIGF6IMOpcHBlbiBha3TDrXYgdHJpcC1la2V0IHRhcnRqdWsgbWVnLgpmdW5jdGlvbiBhdHRpbGFDc3ZMaW5lKGxpbmUpewogIGNvbnN0IG91dD1bXTsgbGV0IGNlbGw9IiI7IGxldCBxdW90ZWQ9ZmFsc2U7CiAgZm9yKGxldCBpPTA7aTxsaW5lLmxlbmd0aDtpKyspewogICAgY29uc3QgY2g9bGluZVtpXTsKICAgIGlmKGNoPT09JyInKXsKICAgICAgaWYocXVvdGVkICYmIGxpbmVbaSsxXT09PSciJyl7Y2VsbCs9JyInO2krKzt9CiAgICAgIGVsc2UgcXVvdGVkPSFxdW90ZWQ7CiAgICB9ZWxzZSBpZihjaD09PScsJyAmJiAhcXVvdGVkKXtvdXQucHVzaChjZWxsKTtjZWxsPSIiO30KICAgIGVsc2UgY2VsbCs9Y2g7CiAgfQogIG91dC5wdXNoKGNlbGwucmVwbGFjZSgvXHIkLywiIikpOwogIHJldHVybiBvdXQ7Cn0KCmZ1bmN0aW9uIGF0dGlsYUd0ZnNUaW1lU2Vjb25kcyh2YWx1ZSl7CiAgY29uc3QgbT1TdHJpbmcodmFsdWV8fCIiKS50cmltKCkubWF0Y2goL14oXGR7MSwzfSk6KFxkezJ9KTooXGR7Mn0pJC8pOwogIGlmKCFtKSByZXR1cm4gbnVsbDsKICBjb25zdCBoPU51bWJlcihtWzFdKSwgbWk9TnVtYmVyKG1bMl0pLCBzZT1OdW1iZXIobVszXSk7CiAgaWYobWk+NTl8fHNlPjU5KSByZXR1cm4gbnVsbDsKICByZXR1cm4gaCozNjAwK21pKjYwK3NlOwp9Cgphc3luYyBmdW5jdGlvbiBhdHRpbGFMb2FkQWN0aXZlU2NoZWR1bGUoYWN0aXZlVHJpcElkcyl7CiAgY29uc3Qgb2xkPXdpbmRvdy5fX0FUVElMQV9BQ1RJVkVfR1RGU19TQ0hFRFVMRV9fOwogIGNvbnN0IG5vdz1EYXRlLm5vdygpOwogIGNvbnN0IHdhbnRlZD1uZXcgU2V0KFsuLi4oYWN0aXZlVHJpcElkcyBpbnN0YW5jZW9mIFNldCA/IGFjdGl2ZVRyaXBJZHMgOiAoYWN0aXZlVHJpcElkc3x8W10pKV0ubWFwKG5vcm1hbGl6ZVRyaXBLZXkpLmZpbHRlcihCb29sZWFuKSk7CiAgY29uc3QgZnJlc2g9b2xkICYmIG9sZC5tYXAgaW5zdGFuY2VvZiBNYXAgJiYgbm93LU51bWJlcihvbGQuYXR8fDApPDYwMDAwMDsKICBjb25zdCBjb3ZlcmVkPWZyZXNoID8gbmV3IFNldChvbGQudHJpcElkcyBpbnN0YW5jZW9mIFNldCA/IG9sZC50cmlwSWRzIDogW10pIDogbmV3IFNldCgpOwogIGNvbnN0IG1pc3Npbmc9ZnJlc2ggPyBuZXcgU2V0KFsuLi53YW50ZWRdLmZpbHRlcihpZD0+IWNvdmVyZWQuaGFzKGlkKSkpIDogd2FudGVkOwogIGlmKGZyZXNoICYmIG1pc3Npbmcuc2l6ZT09PTApIHJldHVybiBvbGQubWFwOwogIC8qIEEgVHJpcFVwZGF0ZXMgYWt0w612IHRyaXAtamVpIGZyaXNzw610w6lzZW5rw6ludCB2w6FsdG96bmFrLiBOZSBhZGp1ayB2aXNzemEKICAgICB2YWtvbiBhIGtvcsOhYmJpIG1lbmV0cmVuZHTDqXJrw6lwZXQ6IGF6IMO6aiB0cmlwLWVrIGhpw6FueW96bsOhbmFrIGJlbMWRbGUuCiAgICAgQSB0ZWxqZXMgc3RvcF90aW1lcyDDumpyYW9sdmFzw6Fzw6F0IGxlZ2ZlbGplYmIgMiBwZXJjZW5rw6ludCBlbmdlZGrDvGssCiAgICAgaG9neSBhIHRlbGVmb25vcyBmZWzDvGxldCBuZSBmYWd5am9uIGxlIGEgZ3lha29yaSBmcmlzc8OtdMOpc2VrdMWRbC4gKi8KICBpZihmcmVzaCAmJiBtaXNzaW5nLnNpemU+MCAmJiBub3ctTnVtYmVyKG9sZC5sYXN0RXh0ZW5kQXR8fG9sZC5hdHx8MCk8MTIwMDAwKXsKICAgIGlmKCFvbGQubWlzc2luZ0xvZ0F0IHx8IG5vdy1vbGQubWlzc2luZ0xvZ0F0PjEyMDAwMCl7CiAgICAgIGxvZ0xpbmUoIkVMVMOJUsOJUyBtZW5ldHJlbmQtY2FjaGU6ICIrbWlzc2luZy5zaXplKyIgw7pqIGFrdMOtdiB0cmlwIG3DqWcgbmluY3MgYSBneW9yc8OtdMOzdMOhcmJhbjsgYml6dG9uc8OhZ29zIMO6anJhb2x2YXPDoXMgMiBwZXJjZXMga29ybMOhdHRhbC4iKTsKICAgICAgb2xkLm1pc3NpbmdMb2dBdD1ub3c7CiAgICB9CiAgICByZXR1cm4gb2xkLm1hcDsKICB9CiAgY29uc3QgemlwPXdpbmRvdy5fX0FUVElMQV9CS0tfR1RGU19aSVBfXzsKICBjb25zdCBmaWxlPXppcCAmJiB0eXBlb2YgemlwLmZpbGU9PT0iZnVuY3Rpb24iID8gemlwLmZpbGUoInN0b3BfdGltZXMudHh0IikgOiBudWxsOwogIGlmKCFmaWxlKXtsb2dMaW5lKCJFTFTDiVLDiVM6IGEgaGl2YXRhbG9zIEdURlMgc3RvcF90aW1lcy50eHQgbcOpZyBuZW0gZWzDqXJoZXTFkTsgbWVuZXRyZW5kaSDDtnNzemV2ZXTDqXMgbmVtIHbDqWdlemhldMWRLiIpO3JldHVybiBmcmVzaCA/IG9sZC5tYXAgOiBudWxsO30KICB0cnl7CiAgICBsb2dMaW5lKCJFTFTDiVLDiVM6IHZhbMOzZGkgVHJpcFVwZGF0ZXMgaWTFkXBvbnRvayDDtnNzemV2ZXTDqXNlIGEgR1RGUyBzdG9wX3RpbWVzIG1lbmV0cmVuZGRlbCBpbmR1bC4uLiIpOwogICAgY29uc3QgdGV4dD1hd2FpdCBmaWxlLmFzeW5jKCJ0ZXh0Iik7CiAgICBjb25zdCBmaXJzdEVuZD10ZXh0LmluZGV4T2YoIlxuIik7CiAgICBpZihmaXJzdEVuZDwwKSByZXR1cm4gZnJlc2ggPyBvbGQubWFwIDogbnVsbDsKICAgIGNvbnN0IGhlYWRzPWF0dGlsYUNzdkxpbmUodGV4dC5zbGljZSgwLGZpcnN0RW5kKS5yZXBsYWNlKC9eXHVGRUZGLywiIikpOwogICAgY29uc3QgaWR4PXt0cmlwOmhlYWRzLmluZGV4T2YoInRyaXBfaWQiKSxzZXE6aGVhZHMuaW5kZXhPZigic3RvcF9zZXF1ZW5jZSIpLHN0b3A6aGVhZHMuaW5kZXhPZigic3RvcF9pZCIpLGFycjpoZWFkcy5pbmRleE9mKCJhcnJpdmFsX3RpbWUiKSxkZXA6aGVhZHMuaW5kZXhPZigiZGVwYXJ0dXJlX3RpbWUiKX07CiAgICBpZihpZHgudHJpcDwwIHx8IGlkeC5zZXE8MCB8fCBpZHguc3RvcDwwIHx8IGlkeC5hcnI8MCB8fCBpZHguZGVwPDApe2xvZ0xpbmUoIkVMVMOJUsOJUzogc3RvcF90aW1lcy50eHQgZmVqbMOpYyBuZW0gdGFydGFsbWF6emEgYSBzesO8a3PDqWdlcyBHVEZTIG1lesWRa2V0LiIpO3JldHVybiBmcmVzaCA/IG9sZC5tYXAgOiBudWxsO30KICAgIGNvbnN0IHRhcmdldD1mcmVzaCA/IG1pc3NpbmcgOiB3YW50ZWQ7CiAgICBjb25zdCBtYXA9ZnJlc2ggPyBuZXcgTWFwKG9sZC5tYXApIDogbmV3IE1hcCgpOwogICAgY29uc3QgZm91bmRUcmlwcz1uZXcgU2V0KCk7IGxldCBwb3M9Zmlyc3RFbmQrMSwgc2Nhbm5lZD0wLCBrZXB0PTA7CiAgICB3aGlsZShwb3M8dGV4dC5sZW5ndGgpewogICAgICBsZXQgZW5kPXRleHQuaW5kZXhPZigiXG4iLHBvcyk7IGlmKGVuZDwwKSBlbmQ9dGV4dC5sZW5ndGg7CiAgICAgIGNvbnN0IGxpbmU9dGV4dC5zbGljZShwb3MsZW5kKTsgcG9zPWVuZCsxOyBzY2FubmVkKys7CiAgICAgIGlmKGxpbmUpewogICAgICAgIGNvbnN0IGM9YXR0aWxhQ3N2TGluZShsaW5lKTsgY29uc3QgdHJpcD1ub3JtYWxpemVUcmlwS2V5KGNbaWR4LnRyaXBdKTsKICAgICAgICBpZih0cmlwICYmIHRhcmdldC5oYXModHJpcCkpewogICAgICAgICAgY29uc3Qgc2VxPVN0cmluZyhjW2lkeC5zZXFdfHwiIikudHJpbSgpLCBzdG9wPVN0cmluZyhjW2lkeC5zdG9wXXx8IiIpLnRyaW0oKTsKICAgICAgICAgIGNvbnN0IHJvdz17YXJyaXZhbDphdHRpbGFHdGZzVGltZVNlY29uZHMoY1tpZHguYXJyXSksZGVwYXJ0dXJlOmF0dGlsYUd0ZnNUaW1lU2Vjb25kcyhjW2lkeC5kZXBdKSxzdG9wSWQ6c3RvcCxzZXF9OwogICAgICAgICAgaWYoc2VxKSBtYXAuc2V0KHRyaXArInxzZXF8IitzZXEscm93KTsKICAgICAgICAgIGlmKHN0b3ApIG1hcC5zZXQodHJpcCsifHN0b3B8IitzdG9wLHJvdyk7CiAgICAgICAgICBmb3VuZFRyaXBzLmFkZCh0cmlwKTsga2VwdCsrOwogICAgICAgIH0KICAgICAgfQogICAgICBpZihzY2FubmVkJTIwMDAwPT09MCkgYXdhaXQgbmV3IFByb21pc2UocmVzb2x2ZT0+c2V0VGltZW91dChyZXNvbHZlLDApKTsKICAgIH0KICAgIGNvbnN0IGFsbENvdmVyZWQ9ZnJlc2ggPyBuZXcgU2V0KFsuLi5jb3ZlcmVkLC4uLmZvdW5kVHJpcHNdKSA6IGZvdW5kVHJpcHM7CiAgICB3aW5kb3cuX19BVFRJTEFfQUNUSVZFX0dURlNfU0NIRURVTEVfXz17bWFwLGF0Om5vdyxsYXN0RXh0ZW5kQXQ6bm93LHRyaXBJZHM6YWxsQ292ZXJlZCxtaXNzaW5nTG9nQXQ6MH07CiAgICBsb2dMaW5lKCJFTFTDiVLDiVMgbWVuZXRyZW5kaSBmb3Jyw6FzOiAiK3NjYW5uZWQudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikrIiBzdG9wX3RpbWVzIHNvciDDoXR2aXpzZ8OhbHZhOyAiK2tlcHQudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikrIiBha3TDrXYgdHJpcC1zdG9wIHJla29yZCBlZ3llemV0dDsgIitmb3VuZFRyaXBzLnNpemUrIiB0cmlwIG1lbmV0cmVuZGplIGtlcsO8bHQgYSBjYWNoZS1iZS4iKTsKICAgIHJldHVybiBtYXA7CiAgfWNhdGNoKGUpe2xvZ0xpbmUoIkVMVMOJUsOJUyBtZW5ldHJlbmRpIMO2c3N6ZXZldMOpcyBoaWJhOiAiKyhlPy5tZXNzYWdlfHxlKSk7cmV0dXJuIGZyZXNoID8gb2xkLm1hcCA6IG51bGw7fQp9CgpmdW5jdGlvbiBhdHRpbGFTZXJ2aWNlRGF0ZUVwb2NoKHN0YXJ0RGF0ZSwgc2Vjb25kcyl7CiAgY29uc3QgZD1TdHJpbmcoc3RhcnREYXRlfHwiIikudHJpbSgpOwogIGlmKCEvXlxkezh9JC8udGVzdChkKSB8fCAhTnVtYmVyLmlzRmluaXRlKHNlY29uZHMpKSByZXR1cm4gbnVsbDsKICBjb25zdCB5PU51bWJlcihkLnNsaWNlKDAsNCkpLCBtPU51bWJlcihkLnNsaWNlKDQsNikpLCBkYXk9TnVtYmVyKGQuc2xpY2UoNiw4KSk7CiAgY29uc3QgbWlkbmlnaHQ9bmV3IERhdGUoeSxtLTEsZGF5LDAsMCwwLDApLmdldFRpbWUoKTsKICBpZighTnVtYmVyLmlzRmluaXRlKG1pZG5pZ2h0KSkgcmV0dXJuIG51bGw7CiAgcmV0dXJuIE1hdGguZmxvb3IobWlkbmlnaHQvMTAwMCkrc2Vjb25kczsKfQoKYXN5bmMgZnVuY3Rpb24gZmV0Y2hUcmlwVXBkYXRlcygpewogIGlmKCFnZXRLZXkoKSl7CiAgICBsYXN0VHJpcEZldGNoT0s9ZmFsc2U7CiAgICByZXR1cm4gZmFsc2U7CiAgfQoKICB0cnl7CiAgICBjb25zdCBmdWxsVXJsPVRSSVBfVVBEQVRFU19VUkwrIj9rZXk9IitlbmNvZGVVUklDb21wb25lbnQoZ2V0S2V5KCkpOwogICAgY29uc3QgcmVzPWF3YWl0IGZldGNoKGZ1bGxVcmwse2NhY2hlOiJuby1zdG9yZSJ9KTsKICAgIGlmKCFyZXMub2spIHRocm93IG5ldyBFcnJvcigiSFRUUCAiK3Jlcy5zdGF0dXMpOwoKICAgIGNvbnN0IGJ1ZmZlcj1hd2FpdCByZXMuYXJyYXlCdWZmZXIoKTsKICAgIGlmKCFidWZmZXIuYnl0ZUxlbmd0aCkgdGhyb3cgbmV3IEVycm9yKCLDvHJlcyBUcmlwVXBkYXRlcyB2w6FsYXN6Iik7CgogICAgYXdhaXQgbG9hZFByb3RvKCk7CiAgICBjb25zdCBGZWVkTWVzc2FnZT1wcm90b1Jvb3QubG9va3VwVHlwZSgidHJhbnNpdF9yZWFsdGltZS5GZWVkTWVzc2FnZSIpOwogICAgY29uc3QgZmVlZD1GZWVkTWVzc2FnZS5kZWNvZGUobmV3IFVpbnQ4QXJyYXkoYnVmZmVyKSk7CgogICAgY29uc3QgbWFwRGVsYXk9bmV3IE1hcCgpOwogICAgY29uc3Qgc2VxRGVsYXk9bmV3IE1hcCgpOwogICAgY29uc3QgdHJpcERlbGF5PW5ldyBNYXAoKTsKICAgIGNvbnN0IHZlaGljbGVEZWxheT1uZXcgTWFwKCk7CiAgICBjb25zdCB2ZWhpY2xlU2VxRGVsYXk9bmV3IE1hcCgpOwogICAgbGV0IHVwZGF0ZUNvdW50PTA7CiAgICBsZXQgZGVsYXlWYWx1ZUNvdW50PTA7CiAgICBsZXQgZGVyaXZlZERlbGF5Q291bnQ9MDsKICAgIGNvbnN0IGFjdGl2ZVRyaXBJZHM9bmV3IFNldCgpOwogICAgY29uc3QgcGVuZGluZ1RpbWVFdmVudHM9W107CgogICAgZm9yKGNvbnN0IGVudGl0eSBvZiAoZmVlZC5lbnRpdHl8fFtdKSl7CiAgICAgIGNvbnN0IHR1PWVudGl0eS50cmlwVXBkYXRlOwogICAgICBpZighdHUgfHwgIXR1LnRyaXApIGNvbnRpbnVlOwoKICAgICAgY29uc3QgdHJpcElkPW5vcm1hbGl6ZVRyaXBLZXkodHUudHJpcC50cmlwSWQpOwogICAgICBpZighdHJpcElkKSBjb250aW51ZTsKICAgICAgYWN0aXZlVHJpcElkcy5hZGQodHJpcElkKTsKICAgICAgdXBkYXRlQ291bnQrKzsKICAgICAgY29uc3QgdHJpcFN0YXJ0RGF0ZT1TdHJpbmcodHUudHJpcC5zdGFydERhdGV8fCIiKS50cmltKCk7CgogICAgICBjb25zdCB0dVZlaGljbGVJZD1TdHJpbmcodHUudmVoaWNsZT8uaWQ/PyIiKS50cmltKCk7CiAgICAgIGNvbnN0IHR1VmVoaWNsZUxhYmVsPVN0cmluZyh0dS52ZWhpY2xlPy5sYWJlbD8/IiIpLnRyaW0oKTsKICAgICAgY29uc3QgdHVQbGF0ZT1TdHJpbmcodHUudmVoaWNsZT8ubGljZW5zZVBsYXRlPz8iIikudHJpbSgpOwogICAgICBjb25zdCB2ZWhpY2xlS2V5cz1bXTsKICAgICAgaWYodHVWZWhpY2xlSWQpIHZlaGljbGVLZXlzLnB1c2goImlkfCIrbm9ybWFsaXplSWQodHVWZWhpY2xlSWQpKTsKICAgICAgaWYodHVWZWhpY2xlTGFiZWwpIHZlaGljbGVLZXlzLnB1c2goImxhYmVsfCIrbm9ybWFsaXplSWQodHVWZWhpY2xlTGFiZWwpKTsKICAgICAgaWYodHVQbGF0ZSkgdmVoaWNsZUtleXMucHVzaCgicGxhdGV8Iitub3JtYWxpemVJZCh0dVBsYXRlKSk7CgogICAgICBmb3IoY29uc3Qgc3R1IG9mICh0dS5zdG9wVGltZVVwZGF0ZXx8W10pKXsKICAgICAgICAvKgogICAgICAgICAgRklYMzcg4oCTIEtSSVRJS1VTOiBwcm90b2J1ZmpzLW7DoWwgYSBkZWxheSBza2Fsw6FyIG1lesWRIGhpw6FueWEKICAgICAgICAgIG5lbSBiaXpvbnnDrXRqYSwgaG9neSB2YWzDs2RpIDAgw6lya2V6ZXR0LiBBIHLDqWdpIGvDs2QgZXrDqXJ0IHNvawogICAgICAgICAgb2x5YW4gU3RvcFRpbWVVcGRhdGUtb3QgaXMgMC1uYWsgdmV0dCwgYWhvbCBhIGZlZWQgdmFsw7Nqw6FiYW4KICAgICAgICAgIG5lbSBrw7xsZMO2dHQga8Opc8Opc2FkYXRvdC4KCiAgICAgICAgICBDc2FrIGFra29yIGZvZ2FkdW5rIGVsIGRlbGF5LXQsIGhhIGEgcHJvdG9idWZiYW4gYSBtZXrFkQogICAgICAgICAgdMOpbnlsZWdlc2VuIGplbGVuIHZhbiBheiBhZG90dCBhcnJpdmFsL2RlcGFydHVyZSBvYmpla3R1bWJhbi4KICAgICAgICAqLwogICAgICAgIGNvbnN0IHJlYWRSZWFsRGVsYXkgPSAocGFydCkgPT4gewogICAgICAgICAgaWYoIXBhcnQgfHwgdHlwZW9mIHBhcnQgIT09ICJvYmplY3QiKSByZXR1cm4gbnVsbDsKICAgICAgICAgIGNvbnN0IGNhbmRpZGF0ZXM9W3BhcnQuZGVsYXkscGFydC5EZWxheSxwYXJ0WyJkZWxheSJdLHBhcnRbImRlbGF5U2Vjb25kcyJdLHBhcnRbImRlbGF5X3NlY29uZHMiXV07CiAgICAgICAgICBmb3IoY29uc3QgcmF3IG9mIGNhbmRpZGF0ZXMpewogICAgICAgICAgICBpZihyYXc9PT11bmRlZmluZWQgfHwgcmF3PT09bnVsbCkgY29udGludWU7CiAgICAgICAgICAgIGNvbnN0IG49TnVtYmVyKHJhdyk7CiAgICAgICAgICAgIGlmKE51bWJlci5pc0Zpbml0ZShuKSkgcmV0dXJuIG47CiAgICAgICAgICB9CiAgICAgICAgICByZXR1cm4gbnVsbDsKICAgICAgICB9OwoKICAgICAgICBsZXQgZGVsYXk9cmVhZFJlYWxEZWxheShzdHUuZGVwYXJ0dXJlKTsKICAgICAgICBpZihkZWxheT09PW51bGwpIGRlbGF5PXJlYWRSZWFsRGVsYXkoc3R1LmFycml2YWwpOwoKICAgICAgICBjb25zdCBzZXE9KHN0dS5zdG9wU2VxdWVuY2UhPT1udWxsICYmIHN0dS5zdG9wU2VxdWVuY2UhPT11bmRlZmluZWQpID8gTnVtYmVyKHN0dS5zdG9wU2VxdWVuY2UpIDogbnVsbDsKICAgICAgICBjb25zdCBzZXFLZXk9TnVtYmVyLmlzRmluaXRlKHNlcSk/U3RyaW5nKHNlcSk6IiI7CiAgICAgICAgY29uc3Qgc3RvcElkPVN0cmluZyhzdHUuc3RvcElkfHwiIikudHJpbSgpOwogICAgICAgIGlmKGRlbGF5PT09bnVsbCl7CiAgICAgICAgICBjb25zdCByZWFkRXZlbnRUaW1lPXBhcnQ9PnsKICAgICAgICAgICAgaWYoIXBhcnQgfHwgcGFydC50aW1lPT09dW5kZWZpbmVkIHx8IHBhcnQudGltZT09PW51bGwpIHJldHVybiBudWxsOwogICAgICAgICAgICBjb25zdCBuPU51bWJlcihwYXJ0LnRpbWUpOwogICAgICAgICAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pJiZuPjA/bjpudWxsOwogICAgICAgICAgfTsKICAgICAgICAgIGxldCBldmVudFRpbWU9cmVhZEV2ZW50VGltZShzdHUuZGVwYXJ0dXJlKSwgZXZlbnRLaW5kPSJkZXBhcnR1cmUiOwogICAgICAgICAgaWYoZXZlbnRUaW1lPT09bnVsbCl7ZXZlbnRUaW1lPXJlYWRFdmVudFRpbWUoc3R1LmFycml2YWwpO2V2ZW50S2luZD0iYXJyaXZhbCI7fQogICAgICAgICAgaWYoZXZlbnRUaW1lIT09bnVsbCkgcGVuZGluZ1RpbWVFdmVudHMucHVzaCh7dHJpcElkLHN0YXJ0RGF0ZTp0cmlwU3RhcnREYXRlLHNlcTpzZXFLZXksc3RvcElkLGV2ZW50VGltZSxldmVudEtpbmQsdmVoaWNsZUtleXN9KTsKICAgICAgICAgIGNvbnRpbnVlOwogICAgICAgIH0KICAgICAgICBkZWxheVZhbHVlQ291bnQrKzsKCiAgICAgICAgaWYoc2VxS2V5KXsKICAgICAgICAgIG1hcERlbGF5LnNldCh0cmlwSWQrInxzZXF8IitzZXFLZXksZGVsYXkpOwogICAgICAgICAgaWYoIXNlcURlbGF5Lmhhcyh0cmlwSWQpKSBzZXFEZWxheS5zZXQodHJpcElkLFtdKTsKICAgICAgICAgIHNlcURlbGF5LmdldCh0cmlwSWQpLnB1c2goe3NlcSxzdG9wSWQsZGVsYXl9KTsKICAgICAgICB9CiAgICAgICAgaWYoc3RvcElkKSBtYXBEZWxheS5zZXQodHJpcElkKyJ8c3RvcHwiK3N0b3BJZCxkZWxheSk7CgogICAgICAgIGlmKCF0cmlwRGVsYXkuaGFzKHRyaXBJZCkpIHRyaXBEZWxheS5zZXQodHJpcElkLFtdKTsKICAgICAgICB0cmlwRGVsYXkuZ2V0KHRyaXBJZCkucHVzaCh7c2VxLHN0b3BJZCxkZWxheX0pOwoKICAgICAgICBmb3IoY29uc3Qga2V5IG9mIHZlaGljbGVLZXlzKXsKICAgICAgICAgIGlmKCF2ZWhpY2xlRGVsYXkuaGFzKGtleSkpIHZlaGljbGVEZWxheS5zZXQoa2V5LFtdKTsKICAgICAgICAgIHZlaGljbGVEZWxheS5nZXQoa2V5KS5wdXNoKHt0cmlwSWQsc2VxLHN0b3BJZCxkZWxheX0pOwogICAgICAgICAgaWYoTnVtYmVyLmlzRmluaXRlKHNlcSkpIHZlaGljbGVTZXFEZWxheS5zZXQoa2V5KyJ8c2VxfCIrU3RyaW5nKHNlcSksZGVsYXkpOwogICAgICAgIH0KICAgICAgfQogICAgfQoKICAgIGlmKHBlbmRpbmdUaW1lRXZlbnRzLmxlbmd0aCl7CiAgICAgIGNvbnN0IHNjaGVkdWxlPWF3YWl0IGF0dGlsYUxvYWRBY3RpdmVTY2hlZHVsZShhY3RpdmVUcmlwSWRzKTsKICAgICAgaWYoc2NoZWR1bGUpewogICAgICAgIGZvcihjb25zdCBldiBvZiBwZW5kaW5nVGltZUV2ZW50cyl7CiAgICAgICAgICBjb25zdCBzY2hlZD0oZXYuc2VxICYmIHNjaGVkdWxlLmdldChldi50cmlwSWQrInxzZXF8Iitldi5zZXEpKSB8fCAoZXYuc3RvcElkICYmIHNjaGVkdWxlLmdldChldi50cmlwSWQrInxzdG9wfCIrZXYuc3RvcElkKSk7CiAgICAgICAgICBpZighc2NoZWQpIGNvbnRpbnVlOwogICAgICAgICAgY29uc3Qgc2NoZWR1bGVkU2Vjb25kcz1zY2hlZFtldi5ldmVudEtpbmRdOwogICAgICAgICAgY29uc3Qgc2NoZWR1bGVkRXBvY2g9YXR0aWxhU2VydmljZURhdGVFcG9jaChldi5zdGFydERhdGUsc2NoZWR1bGVkU2Vjb25kcyk7CiAgICAgICAgICBpZihzY2hlZHVsZWRFcG9jaD09PW51bGwpIGNvbnRpbnVlOwogICAgICAgICAgY29uc3QgZGVyaXZlZD1NYXRoLnJvdW5kKGV2LmV2ZW50VGltZS1zY2hlZHVsZWRFcG9jaCk7CiAgICAgICAgICBpZighTnVtYmVyLmlzRmluaXRlKGRlcml2ZWQpKSBjb250aW51ZTsKICAgICAgICAgIGRlcml2ZWREZWxheUNvdW50Kys7CiAgICAgICAgICBjb25zdCBzZXFOdW09ZXYuc2VxIT09IiI/TnVtYmVyKGV2LnNlcSk6bnVsbDsKICAgICAgICAgIGlmKGV2LnNlcSkgbWFwRGVsYXkuc2V0KGV2LnRyaXBJZCsifHNlcXwiK2V2LnNlcSxkZXJpdmVkKTsKICAgICAgICAgIGlmKGV2LnN0b3BJZCkgbWFwRGVsYXkuc2V0KGV2LnRyaXBJZCsifHN0b3B8Iitldi5zdG9wSWQsZGVyaXZlZCk7CiAgICAgICAgICBpZighdHJpcERlbGF5Lmhhcyhldi50cmlwSWQpKSB0cmlwRGVsYXkuc2V0KGV2LnRyaXBJZCxbXSk7CiAgICAgICAgICB0cmlwRGVsYXkuZ2V0KGV2LnRyaXBJZCkucHVzaCh7c2VxOnNlcU51bSxzdG9wSWQ6ZXYuc3RvcElkLGRlbGF5OmRlcml2ZWR9KTsKICAgICAgICAgIGlmKGV2LnNlcSl7aWYoIXNlcURlbGF5Lmhhcyhldi50cmlwSWQpKXNlcURlbGF5LnNldChldi50cmlwSWQsW10pO3NlcURlbGF5LmdldChldi50cmlwSWQpLnB1c2goe3NlcTpzZXFOdW0sc3RvcElkOmV2LnN0b3BJZCxkZWxheTpkZXJpdmVkfSk7fQogICAgICAgICAgZm9yKGNvbnN0IGtleSBvZiBldi52ZWhpY2xlS2V5cyl7CiAgICAgICAgICAgIGlmKCF2ZWhpY2xlRGVsYXkuaGFzKGtleSkpdmVoaWNsZURlbGF5LnNldChrZXksW10pOwogICAgICAgICAgICB2ZWhpY2xlRGVsYXkuZ2V0KGtleSkucHVzaCh7dHJpcElkOmV2LnRyaXBJZCxzZXE6c2VxTnVtLHN0b3BJZDpldi5zdG9wSWQsZGVsYXk6ZGVyaXZlZH0pOwogICAgICAgICAgICBpZihldi5zZXEpIHZlaGljbGVTZXFEZWxheS5zZXQoa2V5KyJ8c2VxfCIrZXYuc2VxLGRlcml2ZWQpOwogICAgICAgICAgfQogICAgICAgIH0KICAgICAgfQogICAgfQoKICAgIGZvcihjb25zdCBhcnIgb2Ygc2VxRGVsYXkudmFsdWVzKCkpIGFyci5zb3J0KChhLGIpPT5hLnNlcS1iLnNlcSk7CiAgICBmb3IoY29uc3QgYXJyIG9mIHRyaXBEZWxheS52YWx1ZXMoKSkgYXJyLnNvcnQoKGEsYik9PihOdW1iZXIuaXNGaW5pdGUoYS5zZXEpP2Euc2VxOjFlMTUpLShOdW1iZXIuaXNGaW5pdGUoYi5zZXEpP2Iuc2VxOjFlMTUpKTsKICAgIGZvcihjb25zdCBhcnIgb2YgdmVoaWNsZURlbGF5LnZhbHVlcygpKSBhcnIuc29ydCgoYSxiKT0+KE51bWJlci5pc0Zpbml0ZShhLnNlcSk/YS5zZXE6MWUxNSktKE51bWJlci5pc0Zpbml0ZShiLnNlcSk/Yi5zZXE6MWUxNSkpOwoKICAgIHRyaXBEZWxheU1hcD1tYXBEZWxheTsKICAgIHRyaXBEZWxheVNlcU1hcD1zZXFEZWxheTsKICAgIHRyaXBEZWxheVRyaXBNYXA9dHJpcERlbGF5OwogICAgdHJpcERlbGF5VmVoaWNsZU1hcD12ZWhpY2xlRGVsYXk7CiAgICB0cmlwRGVsYXlWZWhpY2xlU2VxTWFwPXZlaGljbGVTZXFEZWxheTsKICAgIGxhc3RUcmlwRmV0Y2hPSz10cnVlOwoKICAgIGxldCBhc3NpZ25lZD0wOwogICAgZm9yKGNvbnN0IGl0ZW0gb2YgdmVoaWNsZURhdGEpewogICAgICBpdGVtLmRlbGF5U2Vjb25kcz1yZXNvbHZlVmVoaWNsZURlbGF5KGl0ZW0pOwogICAgICBpZihOdW1iZXIuaXNGaW5pdGUoaXRlbS5kZWxheVNlY29uZHMpKSBhc3NpZ25lZCsrOwogICAgfQoKICAgIGxvZ0xpbmUoIlRyaXBVcGRhdGVzIE9LOiAiK3VwZGF0ZUNvdW50LnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKwogICAgICAiIHRyaXAgZnJpc3PDrXTDqXMsICIrbWFwRGVsYXkuc2l6ZS50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsKICAgICAgIiBzdG9wLWlkxZEgaWxsZXN6dMOpcywgIitkZWxheVZhbHVlQ291bnQudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikrCiAgICAgICIgdmFsw7NkaSBkZWxheSBtZXrFkSwgIitkZXJpdmVkRGVsYXlDb3VudC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsKICAgICAgIiBtZW5ldHJlbmQgw6lzIHZhbMOzcyBldmVudC50aW1lIGFsYXBqw6FuIHN6w6Ftw610b3R0IGVsdMOpcsOpcy4iKTsKICAgIGxvZ0xpbmUoIkvDiVPDiVMvU0lFVMOJUyBob3p6w6FyZW5kZWx2ZTogIithc3NpZ25lZC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiIGrDoXJtxbEuIik7CiAgICByZXR1cm4gdHJ1ZTsKICB9Y2F0Y2goZXJyKXsKICAgIGxhc3RUcmlwRmV0Y2hPSz1mYWxzZTsKICAgIGxvZ0xpbmUoIlRyaXBVcGRhdGVzIEhJQkE6ICIrKGVycj8ubWVzc2FnZXx8ImlzbWVyZXRsZW4iKSk7CiAgICByZXR1cm4gZmFsc2U7CiAgfQp9CgpmdW5jdGlvbiByZXNvbHZlVmVoaWNsZURlbGF5KGl0ZW0pewogIGNvbnN0IHRyaXBJZD1ub3JtYWxpemVUcmlwS2V5KGl0ZW0udHJpcElkKTsKICBjb25zdCBpdGVtU2VxPU51bWJlci5pc0Zpbml0ZShpdGVtLnN0b3BTZXF1ZW5jZSk/TnVtYmVyKGl0ZW0uc3RvcFNlcXVlbmNlKTpudWxsOwogIGNvbnN0IGl0ZW1TdG9wPVN0cmluZyhpdGVtLnN0b3BJZHx8IiIpLnRyaW0oKTsKCiAgLyogQ3NhayB0w6lueWxlZ2VzIFRyaXBVcGRhdGVzIGRlbGF5IMOpcnTDqWsuIEhpw6FueXrDsyBhZGF0ID0gbnVsbC4gKi8KICBpZih0cmlwSWQgJiYgaXRlbVNlcSE9PW51bGwpewogICAgY29uc3QgZXhhY3Q9dHJpcERlbGF5TWFwLmdldCh0cmlwSWQrInxzZXF8IitTdHJpbmcoaXRlbVNlcSkpOwogICAgaWYoTnVtYmVyLmlzRmluaXRlKGV4YWN0KSkgcmV0dXJuIGV4YWN0OwogIH0KICBpZih0cmlwSWQgJiYgaXRlbVN0b3ApewogICAgY29uc3QgZXhhY3Q9dHJpcERlbGF5TWFwLmdldCh0cmlwSWQrInxzdG9wfCIraXRlbVN0b3ApOwogICAgaWYoTnVtYmVyLmlzRmluaXRlKGV4YWN0KSkgcmV0dXJuIGV4YWN0OwogIH0KCiAgaWYodHJpcElkICYmIGl0ZW1TZXEhPT1udWxsKXsKICAgIGNvbnN0IGFycj10cmlwRGVsYXlTZXFNYXAuZ2V0KHRyaXBJZCk7CiAgICBpZihBcnJheS5pc0FycmF5KGFycikmJmFyci5sZW5ndGgpewogICAgICBsZXQgYmVzdD1udWxsLGJlc3REaWZmPUluZmluaXR5OwogICAgICBmb3IoY29uc3QgeCBvZiBhcnIpewogICAgICAgIGlmKCFOdW1iZXIuaXNGaW5pdGUoeC5zZXEpKSBjb250aW51ZTsKICAgICAgICBjb25zdCBkaWZmPU1hdGguYWJzKHguc2VxLWl0ZW1TZXEpOwogICAgICAgIGlmKGRpZmY8YmVzdERpZmYpe2Jlc3REaWZmPWRpZmY7YmVzdD14O30KICAgICAgfQogICAgICBpZihiZXN0JiZiZXN0RGlmZjw9MyYmTnVtYmVyLmlzRmluaXRlKGJlc3QuZGVsYXkpKSByZXR1cm4gYmVzdC5kZWxheTsKICAgIH0KICB9CgogIGNvbnN0IGRpcmVjdEtleXM9W107CiAgaWYoaXRlbS52ZWhpY2xlSWQpIGRpcmVjdEtleXMucHVzaCgiaWR8Iitub3JtYWxpemVJZChpdGVtLnZlaGljbGVJZCkpOwogIGlmKGl0ZW0ubGFiZWwpIGRpcmVjdEtleXMucHVzaCgibGFiZWx8Iitub3JtYWxpemVJZChpdGVtLmxhYmVsKSk7CiAgaWYoaXRlbS5saWNlbnNlUGxhdGUpIGRpcmVjdEtleXMucHVzaCgicGxhdGV8Iitub3JtYWxpemVJZChpdGVtLmxpY2Vuc2VQbGF0ZSkpOwoKICBmb3IoY29uc3Qga2V5IG9mIGRpcmVjdEtleXMpewogICAgaWYoaXRlbVNlcSE9PW51bGwpewogICAgICBjb25zdCBieVNlcT10cmlwRGVsYXlWZWhpY2xlU2VxTWFwLmdldChrZXkrInxzZXF8IitTdHJpbmcoaXRlbVNlcSkpOwogICAgICBpZihOdW1iZXIuaXNGaW5pdGUoYnlTZXEpKSByZXR1cm4gYnlTZXE7CiAgICB9CiAgICBjb25zdCBhcnI9dHJpcERlbGF5VmVoaWNsZU1hcC5nZXQoa2V5KTsKICAgIGlmKCFBcnJheS5pc0FycmF5KGFycil8fCFhcnIubGVuZ3RoKSBjb250aW51ZTsKCiAgICBpZihpdGVtU3RvcCl7CiAgICAgIGNvbnN0IGJ5U3RvcD1hcnIuZmluZCh4PT54LnN0b3BJZD09PWl0ZW1TdG9wJiZOdW1iZXIuaXNGaW5pdGUoeC5kZWxheSkpOwogICAgICBpZihieVN0b3ApIHJldHVybiBieVN0b3AuZGVsYXk7CiAgICB9CiAgICBpZihpdGVtU2VxIT09bnVsbCl7CiAgICAgIGxldCBiZXN0PW51bGwsYmVzdERpZmY9SW5maW5pdHk7CiAgICAgIGZvcihjb25zdCB4IG9mIGFycil7CiAgICAgICAgaWYoIU51bWJlci5pc0Zpbml0ZSh4LnNlcSkpIGNvbnRpbnVlOwogICAgICAgIGNvbnN0IGRpZmY9TWF0aC5hYnMoeC5zZXEtaXRlbVNlcSk7CiAgICAgICAgaWYoZGlmZjxiZXN0RGlmZil7YmVzdERpZmY9ZGlmZjtiZXN0PXg7fQogICAgICB9CiAgICAgIGlmKGJlc3QmJmJlc3REaWZmPD0zJiZOdW1iZXIuaXNGaW5pdGUoYmVzdC5kZWxheSkpIHJldHVybiBiZXN0LmRlbGF5OwogICAgfQogIH0KCiAgaWYodHJpcElkKXsKICAgIGNvbnN0IGFycj10cmlwRGVsYXlUcmlwTWFwLmdldCh0cmlwSWQpOwogICAgaWYoQXJyYXkuaXNBcnJheShhcnIpJiZhcnIubGVuZ3RoKXsKICAgICAgaWYoaXRlbVN0b3ApewogICAgICAgIGNvbnN0IGJ5U3RvcD1hcnIuZmluZCh4PT54LnN0b3BJZD09PWl0ZW1TdG9wJiZOdW1iZXIuaXNGaW5pdGUoeC5kZWxheSkpOwogICAgICAgIGlmKGJ5U3RvcCkgcmV0dXJuIGJ5U3RvcC5kZWxheTsKICAgICAgfQogICAgICBpZihpdGVtU2VxIT09bnVsbCl7CiAgICAgICAgbGV0IGJlc3Q9bnVsbCxiZXN0RGlmZj1JbmZpbml0eTsKICAgICAgICBmb3IoY29uc3QgeCBvZiBhcnIpewogICAgICAgICAgaWYoIU51bWJlci5pc0Zpbml0ZSh4LnNlcSkpIGNvbnRpbnVlOwogICAgICAgICAgY29uc3QgZGlmZj1NYXRoLmFicyh4LnNlcS1pdGVtU2VxKTsKICAgICAgICAgIGlmKGRpZmY8YmVzdERpZmYpe2Jlc3REaWZmPWRpZmY7YmVzdD14O30KICAgICAgICB9CiAgICAgICAgaWYoYmVzdCYmYmVzdERpZmY8PTMmJk51bWJlci5pc0Zpbml0ZShiZXN0LmRlbGF5KSkgcmV0dXJuIGJlc3QuZGVsYXk7CiAgICAgIH0KICAgIH0KICB9CiAgcmV0dXJuIG51bGw7Cn0KCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBWRUhJQ0xFUE9TSVRJT05TCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gcGFyc2VWZWhpY2xlRmVlZChidWZmZXIpewoKICBpZighcHJvdG9Sb290KXsKCiAgICB0aHJvdyBuZXcgRXJyb3IoCiAgICAgICJwcm90b2J1ZiBuaW5jcyBiZXTDtmx0dmUiCiAgICApOwoKICB9CgoKICBjb25zdCBGZWVkTWVzc2FnZSA9CiAgICBwcm90b1Jvb3QubG9va3VwVHlwZSgKICAgICAgInRyYW5zaXRfcmVhbHRpbWUuRmVlZE1lc3NhZ2UiCiAgICApOwoKCiAgY29uc3QgZmVlZCA9CiAgICBGZWVkTWVzc2FnZS5kZWNvZGUoCiAgICAgIG5ldyBVaW50OEFycmF5KGJ1ZmZlcikKICAgICk7CgoKICBjb25zdCBvdXQgPSBbXTsKCgogIGZvcigKICAgIGNvbnN0IGVudGl0eSBvZgogICAgKGZlZWQuZW50aXR5IHx8IFtdKQogICl7CgogICAgY29uc3QgdiA9CiAgICAgIGVudGl0eS52ZWhpY2xlOwoKCiAgICBpZighdil7CiAgICAgIGNvbnRpbnVlOwogICAgfQoKCiAgICBjb25zdCBwb3MgPQogICAgICB2LnBvc2l0aW9uOwoKCiAgICBjb25zdCB0cmlwID0KICAgICAgdi50cmlwOwoKCiAgICBjb25zdCB2ZWhpY2xlID0KICAgICAgdi52ZWhpY2xlOwoKCiAgICBjb25zdCBsYXQgPQogICAgICBudW0oCiAgICAgICAgcG9zPy5sYXRpdHVkZQogICAgICApOwoKCiAgICBjb25zdCBsb24gPQogICAgICBudW0oCiAgICAgICAgcG9zPy5sb25naXR1ZGUKICAgICAgKTsKCgogICAgaWYoCiAgICAgICFOdW1iZXIuaXNGaW5pdGUobGF0KSB8fAogICAgICAhTnVtYmVyLmlzRmluaXRlKGxvbikKICAgICl7CiAgICAgIGNvbnRpbnVlOwogICAgfQoKCiAgICBjb25zdCBzcGVlZE1zID0KICAgICAgbnVtKAogICAgICAgIHBvcz8uc3BlZWQKICAgICAgKTsKCgogICAgY29uc3Qgc3BlZWRLbWggPQogICAgICBOdW1iZXIuaXNGaW5pdGUoCiAgICAgICAgc3BlZWRNcwogICAgICApCiAgICAgICAgPwogICAgICAgIHNwZWVkTXMgKiAzLjYKICAgICAgICA6CiAgICAgICAgbnVsbDsKCgogICAgY29uc3Qgcm91dGVJZCA9CiAgICAgIFN0cmluZygKICAgICAgICB0cmlwPy5yb3V0ZUlkIHx8ICIiCiAgICAgICk7CgoKICAgIGNvbnN0IHN0b3BJZCA9CiAgICAgIFN0cmluZygKICAgICAgICB2LnN0b3BJZCB8fCAiIgogICAgICApOwoKCiAgICBjb25zdCBzdG9wU2VxdWVuY2UgPQogICAgICB2LmN1cnJlbnRTdG9wU2VxdWVuY2UgIT09CiAgICAgIG51bGwgJiYKICAgICAgdi5jdXJyZW50U3RvcFNlcXVlbmNlICE9PQogICAgICB1bmRlZmluZWQKICAgICAgICA/CiAgICAgICAgTnVtYmVyKAogICAgICAgICAgdi5jdXJyZW50U3RvcFNlcXVlbmNlCiAgICAgICAgKQogICAgICAgIDoKICAgICAgICBudWxsOwoKCiAgICBjb25zdCBpdGVtID0gewoKICAgICAgc291cmNlOgogICAgICAgICJCS0sgR1RGUy1SVCIsCgogICAgICBwcm92aWRlcjoKICAgICAgICAiQktLIiwKCiAgICAgIHZlaGljbGVJZDoKICAgICAgICBTdHJpbmcoCiAgICAgICAgICB2ZWhpY2xlPy5pZCB8fCAiIgogICAgICAgICksCgogICAgICBsYWJlbDoKICAgICAgICBTdHJpbmcoCiAgICAgICAgICB2ZWhpY2xlPy5sYWJlbCB8fCAiIgogICAgICAgICksCgogICAgICBsaWNlbnNlUGxhdGU6CiAgICAgICAgU3RyaW5nKAogICAgICAgICAgdmVoaWNsZT8ubGljZW5zZVBsYXRlIHx8ICIiCiAgICAgICAgKSwKCiAgICAgIHJvdXRlSWQsCgogICAgICByb3V0ZVNob3J0TmFtZToKICAgICAgICBndGZzUm91dGVzLmdldCgKICAgICAgICAgIHJvdXRlSWQKICAgICAgICApIHx8ICIiLAoKICAgICAgdHJpcElkOgogICAgICAgIFN0cmluZygKICAgICAgICAgIHRyaXA/LnRyaXBJZCB8fCAiIgogICAgICAgICksCgogICAgICBkaXJlY3Rpb25JZDoKICAgICAgICB0cmlwPy5kaXJlY3Rpb25JZCAhPT0KICAgICAgICBudWxsICYmCiAgICAgICAgdHJpcD8uZGlyZWN0aW9uSWQgIT09CiAgICAgICAgdW5kZWZpbmVkCiAgICAgICAgICA/CiAgICAgICAgICBTdHJpbmcoCiAgICAgICAgICAgIHRyaXAuZGlyZWN0aW9uSWQKICAgICAgICAgICkKICAgICAgICAgIDoKICAgICAgICAgICIiLAoKICAgICAgc3RvcElkLAoKICAgICAgc3RvcFNlcXVlbmNlLAoKICAgICAgbGF0LAoKICAgICAgbG9uLAoKICAgICAgc3BlZWRLbWgsCgogICAgICBiZWFyaW5nOgogICAgICAgIG51bSgKICAgICAgICAgIHBvcz8uYmVhcmluZwogICAgICAgICksCgogICAgICBkZWxheVNlY29uZHM6CiAgICAgICAgbnVsbCwKCiAgICAgIC8qCiAgICAgICAgQSBCS0sgR1RGUy1SVCBWZWhpY2xlUG9zaXRpb25zCiAgICAgICAgw7ZubWFnw6FiYW4gbmVtIGFkIGhpdmF0YWxvcwogICAgICAgIEZPUkdBTE1JIG1lesWRdC4KICAgICAgKi8KCiAgICAgIGZvcmdhbG1pOgogICAgICAgIG51bGwsCgogICAgICAvKgogICAgICAgIEJLSy1uw6FsIG5pbmNzIEZPUkRBLgogICAgICAqLwoKICAgICAgZm9yZGE6CiAgICAgICAgbnVsbCwKCiAgICAgIC8qCiAgICAgICAgVmVoaWNsZVBvc2l0aW9uc2LFkWwgbmVtCiAgICAgICAgbmV2ZXrDvG5rIMOhdCBtw6FzIG1lesWRdCB0w61wdXNuYWsuCiAgICAgICovCgogICAgICB2ZWhpY2xlVHlwZToKICAgICAgICBudWxsLAoKICAgICAgZnV0YXJNYXRjaGVkOgogICAgICAgIGZhbHNlLAoKICAgICAgbmVhcmVzdFN0b3A6CiAgICAgICAgbnVsbCwKCiAgICAgIGdwc0Rpc3RhbmNlS206CiAgICAgICAgbXlQb3MKICAgICAgICAgID8KICAgICAgICAgIGRpc3RhbmNlS20oCiAgICAgICAgICAgIG15UG9zLAogICAgICAgICAgICB7CiAgICAgICAgICAgICAgbGF0LAogICAgICAgICAgICAgIGxvbgogICAgICAgICAgICB9CiAgICAgICAgICApCiAgICAgICAgICA6CiAgICAgICAgICBudWxsLAoKICAgICAgbWFya2VyOgogICAgICAgIG51bGwKCiAgICB9OwoKCiAgICBjb25zdCBleGFjdFN0b3AgPQogICAgICBmaW5kU3RvcEJ5SWQoCiAgICAgICAgc3RvcElkCiAgICAgICk7CgoKICAgIGlmKGV4YWN0U3RvcCl7CgogICAgICBpdGVtLm5lYXJlc3RTdG9wID0gewoKICAgICAgICBpZDoKICAgICAgICAgIGV4YWN0U3RvcC5pZCwKCiAgICAgICAgbmFtZToKICAgICAgICAgIGV4YWN0U3RvcC5uYW1lLAoKICAgICAgICBsYXQ6CiAgICAgICAgICBleGFjdFN0b3AubGF0LAoKICAgICAgICBsb246CiAgICAgICAgICBleGFjdFN0b3AubG9uLAoKICAgICAgICBjb2RlOgogICAgICAgICAgZXhhY3RTdG9wLmNvZGUsCgogICAgICAgIGRpc3RhbmNlTToKICAgICAgICAgIGRpc3RhbmNlS20oCiAgICAgICAgICAgIHsKICAgICAgICAgICAgICBsYXQsCiAgICAgICAgICAgICAgbG9uCiAgICAgICAgICAgIH0sCiAgICAgICAgICAgIGV4YWN0U3RvcAogICAgICAgICAgKSAqIDEwMDAKCiAgICAgIH07CgogICAgfWVsc2V7CgogICAgICBpdGVtLm5lYXJlc3RTdG9wID0KICAgICAgICBmaW5kTmVhcmVzdFN0b3AoCiAgICAgICAgICBsYXQsCiAgICAgICAgICBsb24KICAgICAgICApOwoKICAgIH0KCgogICAgb3V0LnB1c2goCiAgICAgIGl0ZW0KICAgICk7CgogIH0KCgogIHJldHVybiBvdXQ7Cgp9CgoKZnVuY3Rpb24gYnVpbGRCa2tVcmwodXJsKXsKICBjb25zdCBrZXkgPSBnZXRLZXkoKTsKICBpZigha2V5KSB0aHJvdyBuZXcgRXJyb3IoIkFQSS1LVUxDUyBOSU5DUyBNRUdBRFZBIik7CiAgY29uc3QgdSA9IG5ldyBVUkwodXJsLCB3aW5kb3cubG9jYXRpb24uaHJlZik7CiAgdS5zZWFyY2hQYXJhbXMuc2V0KCJrZXkiLCBrZXkpOwogIHJldHVybiB1LnRvU3RyaW5nKCk7Cn0KCmZ1bmN0aW9uIGxvZ0Jra0tleURpYWdub3N0aWNzKCl7CiAgY29uc3QgaW5wdXQgPSBTdHJpbmcoJCgiYXBpS2V5Iik/LnZhbHVlIHx8ICIiKS50cmltKCk7CiAgbGV0IHN0b3JlZCA9ICIiOwogIHRyeXsgc3RvcmVkID0gU3RyaW5nKGxvY2FsU3RvcmFnZS5nZXRJdGVtKEJLS19BUElfS0VZX1NUT1JBR0UpIHx8ICIiKS50cmltKCk7IH1jYXRjaChlKXt9CiAgY29uc3QgYWN0aXZlID0gZ2V0S2V5KCk7CiAgbG9nTGluZSgKICAgICJCS0sgS1VMQ1MgRElBRzogbWV6xZE9IiArIChpbnB1dCA/ICJJR0VOICgiK2lucHV0Lmxlbmd0aCsiKSIgOiAiTkVNIikgKwogICAgIiB8IGxvY2FsU3RvcmFnZT0iICsgKHN0b3JlZCA/ICJJR0VOICgiK3N0b3JlZC5sZW5ndGgrIikiIDogIk5FTSIpICsKICAgICIgfCBhem9ub3M9IiArIChpbnB1dCAmJiBzdG9yZWQgPyAoaW5wdXQgPT09IHN0b3JlZCA/ICJJR0VOIiA6ICJORU0iKSA6ICJOL0EiKSArCiAgICAiIHwgZ2V0S2V5PSIgKyAoYWN0aXZlID8gIklHRU4gKCIrYWN0aXZlLmxlbmd0aCsiKSIgOiAiTkVNIikKICApOwp9Cgphc3luYyBmdW5jdGlvbiBmZXRjaEJpbmFyeSh1cmwpewogIGNvbnN0IHJlcXVlc3RVcmwgPSBidWlsZEJra1VybCh1cmwpOwogIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKHJlcXVlc3RVcmwse2NhY2hlOiJuby1zdG9yZSJ9KTsKICBjb25zdCBjdCA9IFN0cmluZyhyZXMuaGVhZGVycy5nZXQoImNvbnRlbnQtdHlwZSIpIHx8ICIiKS50b0xvd2VyQ2FzZSgpOwogIGNvbnN0IGJ1ZmZlciA9IGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpOwogIGxldCBwcmV2aWV3ID0gIiI7CiAgdHJ5eyBwcmV2aWV3ID0gbmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJ1ZmZlci5zbGljZSgwLDUwMCkpOyB9Y2F0Y2goZSl7fQoKICBpZighcmVzLm9rKXsKICAgIHRocm93IG5ldyBFcnJvcigKICAgICAgIkhUVFAgIiArIHJlcy5zdGF0dXMgKwogICAgICAiIHwgIiArIGN0ICsKICAgICAgKHByZXZpZXcgPyAiIHwgIiArIHByZXZpZXcucmVwbGFjZSgvXHMrL2csIiAiKS5zbGljZSgwLDI1MCkgOiAiIikKICAgICk7CiAgfQoKICBpZighYnVmZmVyLmJ5dGVMZW5ndGgpIHRocm93IG5ldyBFcnJvcigiw7xyZXMgdsOhbGFzeiIpOwogIGlmKGN0LmluY2x1ZGVzKCJqc29uIikgfHwgY3QuaW5jbHVkZXMoImh0bWwiKSB8fCBjdC5pbmNsdWRlcygidGV4dC9wbGFpbiIpKXsKICAgIHRocm93IG5ldyBFcnJvcigibmVtIHByb3RvYnVmIHbDoWxhc3ogfCAiICsgY3QgKyAocHJldmlldyA/ICIgfCAiICsgcHJldmlldy5yZXBsYWNlKC9ccysvZywiICIpLnNsaWNlKDAsMjUwKSA6ICIiKSk7CiAgfQoKICByZXR1cm4ge3JlcyxidWZmZXJ9Owp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEZVVMOBUiBKw4FSQVQtU1pJTlTFsCBWQUzDk1MgSsOBUk3FsEFEQVQg4oCTIEZJWDkKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBjb2xsZWN0RnV0YXJWZWhpY2xlT2JqZWN0cyhub2RlLCBvdXQ9W10pewoKICBpZihub2RlID09PSBudWxsIHx8IG5vZGUgPT09IHVuZGVmaW5lZCl7CiAgICByZXR1cm4gb3V0OwogIH0KCiAgaWYoQXJyYXkuaXNBcnJheShub2RlKSl7CiAgICBmb3IoY29uc3QgeCBvZiBub2RlKXsKICAgICAgY29sbGVjdEZ1dGFyVmVoaWNsZU9iamVjdHMoeCxvdXQpOwogICAgfQogICAgcmV0dXJuIG91dDsKICB9CgogIGlmKHR5cGVvZiBub2RlICE9PSAib2JqZWN0Iil7CiAgICByZXR1cm4gb3V0OwogIH0KCiAgY29uc3QgaGFzVmVoaWNsZUZpZWxkcyA9CiAgICAhISgKICAgICAgbm9kZS52ZWhpY2xlSWQgfHwKICAgICAgbm9kZS5saWNlbnNlUGxhdGUgfHwKICAgICAgbm9kZS52ZWhpY2xlPy52ZWhpY2xlSWQgfHwKICAgICAgbm9kZS52ZWhpY2xlPy5saWNlbnNlUGxhdGUKICAgICk7CgogIGlmKGhhc1ZlaGljbGVGaWVsZHMpewogICAgb3V0LnB1c2gobm9kZSk7CiAgfQoKICBmb3IoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKG5vZGUpKXsKICAgIGlmKGtleSA9PT0gInJlZmVyZW5jZXMiIHx8IGtleSA9PT0gInJvdXRlcyIgfHwga2V5ID09PSAic3RvcHMiKXsKICAgICAgY29udGludWU7CiAgICB9CgogICAgY29uc3QgdmFsdWUgPSBub2RlW2tleV07CgogICAgaWYodmFsdWUgJiYgdHlwZW9mIHZhbHVlID09PSAib2JqZWN0Iil7CiAgICAgIGNvbGxlY3RGdXRhclZlaGljbGVPYmplY3RzKHZhbHVlLG91dCk7CiAgICB9CiAgfQoKICByZXR1cm4gb3V0Owp9CgoKZnVuY3Rpb24gbWVyZ2VGdXRhclJvdXRlTWV0YShub3JtYWxpemVkKXsKCiAgbGV0IG1hdGNoZWQgPSAwOwoKICBmb3IoY29uc3QgZnYgb2Ygbm9ybWFsaXplZCl7CgogICAgY29uc3QgdGFyZ2V0ID0gbWF0Y2hGdXRhclRvVmVoaWNsZShmdik7CgogICAgaWYoIXRhcmdldCl7CiAgICAgIGNvbnRpbnVlOwogICAgfQoKICAgIHRhcmdldC5mdXRhck1hdGNoZWQgPSB0cnVlOwoKICAgIGlmKGZ2LmxpY2Vuc2VQbGF0ZSAmJiAhdGFyZ2V0LmxpY2Vuc2VQbGF0ZSl7CiAgICAgIHRhcmdldC5saWNlbnNlUGxhdGUgPSBmdi5saWNlbnNlUGxhdGU7CiAgICB9CgogICAgLyogRk9SR0FMTUk6IGNzYWsgZXhwbGljaXQgdmFsw7NkaSBGVVTDgVIgbWV6xZFixZFsLiAqLwogICAgaWYoZnYuZm9yZ2FsbWkpewogICAgICB0YXJnZXQuZm9yZ2FsbWkgPSBmdi5mb3JnYWxtaTsKICAgIH0KCiAgICAvKiBKw4FSTcWwVMONUFVTOiBjc2FrIGV4cGxpY2l0IHZhbMOzZGkgRlVUw4FSIG1lesWRYsWRbC4gKi8KICAgIGlmKGZ2LnZlaGljbGVUeXBlKXsKICAgICAgdGFyZ2V0LnZlaGljbGVUeXBlID0gZnYudmVoaWNsZVR5cGU7CiAgICB9CgogICAgaWYoZnYuYmxvY2tJZCl7CiAgICAgIHRhcmdldC5ibG9ja0lkID0gZnYuYmxvY2tJZDsKICAgIH0KCiAgICBpZihmdi5ibG9ja1ZlaGljbGVOdW1iZXIpewogICAgICB0YXJnZXQuYmxvY2tWZWhpY2xlTnVtYmVyID0gZnYuYmxvY2tWZWhpY2xlTnVtYmVyOwogICAgfQoKICAgIGlmKGZ2Lmxvd0Zsb29yICE9PSBudWxsICYmIGZ2Lmxvd0Zsb29yICE9PSB1bmRlZmluZWQpewogICAgICB0YXJnZXQubG93Rmxvb3IgPSBmdi5sb3dGbG9vcjsKICAgIH0KCiAgICBtYXRjaGVkKys7CiAgfQoKICByZXR1cm4gbWF0Y2hlZDsKfQoKCmFzeW5jIGZ1bmN0aW9uIGxvYWRGdXRhclJvdXRlVmVoaWNsZXMocm91dGVUZXh0KXsKCiAgY29uc3Qgcm91dGUgPQogICAgU3RyaW5nKHJvdXRlVGV4dCB8fCAiIikudHJpbSgpOwoKICBpZighcm91dGUgfHwgIWdldEtleSgpKXsKICAgIHJldHVybiBmYWxzZTsKICB9CgogIC8qCiAgICAyNDMgLT4gR1RGUyByb3V0ZUlkIDI0MzAsIGhhIGEgYmV0w7ZsdMO2dHQgR1RGUyBlenQKICAgIGVnecOpcnRlbG3FsWVuIG1lZ2FkamEuIEVnecOpYmvDqW50IGEgYmXDrXJ0IMOpcnTDqWtldCBoYXN6bsOhbGp1ay4KICAqLwogIGxldCByb3V0ZUlkcyA9IFtdOwoKICBjb25zdCB3YW50ZWQgPSBub3JtYWxpemUocm91dGUpOwoKICBmb3IoY29uc3QgW2lkLGluZm9dIG9mIGd0ZnNSb3V0ZXMpewoKICAgIGNvbnN0IHJpZCA9IG5vcm1hbGl6ZShpZCk7CiAgICBjb25zdCBzaG9ydCA9IG5vcm1hbGl6ZShpbmZvPy5zaG9ydE5hbWUpOwoKICAgIGlmKHJpZCA9PT0gd2FudGVkIHx8IHNob3J0ID09PSB3YW50ZWQpewogICAgICByb3V0ZUlkcy5wdXNoKFN0cmluZyhpZCkpOwogICAgfQogIH0KCiAgaWYoIXJvdXRlSWRzLmxlbmd0aCl7CiAgICByb3V0ZUlkcyA9IFtyb3V0ZV07CiAgfQoKICBsZXQgdG90YWxNYXRjaGVkID0gMDsKCiAgZm9yKGNvbnN0IHJvdXRlSWQgb2Ygcm91dGVJZHMpewoKICAgIGNvbnN0IGNhY2hlS2V5ID0gbm9ybWFsaXplKHJvdXRlSWQpOwogICAgY29uc3QgcHJldmlvdXMgPQogICAgICBOdW1iZXIoZnV0YXJSb3V0ZU1ldGFUaW1lLmdldChjYWNoZUtleSkgfHwgMCk7CgogICAgLyogRWd5IGtpdsOhbGFzenRvdHQgasOhcmF0b3Qgc2VtIGvDqXLDvG5rIGxlIHBlcmNlbmvDqW50IHTDtmJic3rDtnIuICovCiAgICBpZihEYXRlLm5vdygpIC0gcHJldmlvdXMgPCA2MDAwMCl7CiAgICAgIGNvbnRpbnVlOwogICAgfQoKICAgIGNvbnN0IHVybCA9CiAgICAgIEZVVEFSX1VSTAogICAgICAgIC5yZXBsYWNlKAogICAgICAgICAgIi92ZWhpY2xlcy1mb3ItbG9jYXRpb24uanNvbiIsCiAgICAgICAgICAiL3ZlaGljbGVzLWZvci1yb3V0ZS5qc29uIgogICAgICAgICkgKwogICAgICAiP2tleT0iICsgZW5jb2RlVVJJQ29tcG9uZW50KGdldEtleSgpKSArCiAgICAgICImdmVyc2lvbj0zIiArCiAgICAgICImYXBwVmVyc2lvbj0iICsKICAgICAgICBlbmNvZGVVUklDb21wb25lbnQoIkF0dGlsYUtvemxla2VkZXMtVmFkYXN6IikgKwogICAgICAiJnJvdXRlSWQ9IiArIGVuY29kZVVSSUNvbXBvbmVudChyb3V0ZUlkKTsKCiAgICB0cnl7CgogICAgICBjb25zdCByZXMgPQogICAgICAgIGF3YWl0IGZldGNoKAogICAgICAgICAgdXJsLAogICAgICAgICAgewogICAgICAgICAgICBjYWNoZToibm8tc3RvcmUiCiAgICAgICAgICB9CiAgICAgICAgKTsKCiAgICAgIGlmKCFyZXMub2spewogICAgICAgIHRocm93IG5ldyBFcnJvcigiSFRUUCAiICsgcmVzLnN0YXR1cyk7CiAgICAgIH0KCiAgICAgIGNvbnN0IGpzb24gPSBhd2FpdCByZXMuanNvbigpOwoKICAgICAgY29uc3QgcmF3ID0KICAgICAgICBjb2xsZWN0RnV0YXJWZWhpY2xlT2JqZWN0cyhqc29uLFtdKTsKCiAgICAgIGNvbnN0IHNlZW4gPSBuZXcgU2V0KCk7CiAgICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSBbXTsKCiAgICAgIGZvcihjb25zdCBvYmogb2YgcmF3KXsKCiAgICAgICAgY29uc3QgZnYgPQogICAgICAgICAgbm9ybWFsaXplRnV0YXJWZWhpY2xlKG9iaik7CgogICAgICAgIGNvbnN0IGtleSA9CiAgICAgICAgICBbCiAgICAgICAgICAgIGZ2LnZlaGljbGVJZCwKICAgICAgICAgICAgZnYubGljZW5zZVBsYXRlLAogICAgICAgICAgICBmdi50cmlwSWQKICAgICAgICAgIF0KICAgICAgICAgIC5maWx0ZXIoQm9vbGVhbikKICAgICAgICAgIC5qb2luKCJ8Iik7CgogICAgICAgIGlmKCFrZXkgfHwgc2Vlbi5oYXMoa2V5KSl7CiAgICAgICAgICBjb250aW51ZTsKICAgICAgICB9CgogICAgICAgIHNlZW4uYWRkKGtleSk7CiAgICAgICAgbm9ybWFsaXplZC5wdXNoKGZ2KTsKICAgICAgfQoKICAgICAgY29uc3QgbWF0Y2hlZCA9CiAgICAgICAgbWVyZ2VGdXRhclJvdXRlTWV0YShub3JtYWxpemVkKTsKCiAgICAgIGZ1dGFyUm91dGVNZXRhVGltZS5zZXQoCiAgICAgICAgY2FjaGVLZXksCiAgICAgICAgRGF0ZS5ub3coKQogICAgICApOwoKICAgICAgZnV0YXJSb3V0ZU1ldGFDYWNoZS5zZXQoCiAgICAgICAgY2FjaGVLZXksCiAgICAgICAgbm9ybWFsaXplZAogICAgICApOwoKICAgICAgdG90YWxNYXRjaGVkICs9IG1hdGNoZWQ7CgogICAgICBsb2dMaW5lKAogICAgICAgICJGVVTDgVIgasOhcmF0LWFkYXQ6ICIgKwogICAgICAgIHJvdXRlSWQgKwogICAgICAgICIg4oaSICIgKwogICAgICAgIG5vcm1hbGl6ZWQubGVuZ3RoICsKICAgICAgICAiIHJla29yZCwgIiArCiAgICAgICAgbWF0Y2hlZCArCiAgICAgICAgIiBpbGxlc3p0w6lzLiIKICAgICAgKTsKCiAgICB9Y2F0Y2goZXJyKXsKCiAgICAgIGxvZ0xpbmUoCiAgICAgICAgIkZVVMOBUiBqw6FyYXQtYWRhdCBISUJBICIgKwogICAgICAgIHJvdXRlSWQgKwogICAgICAgICI6ICIgKwogICAgICAgIChlcnI/Lm1lc3NhZ2UgfHwgZXJyKQogICAgICApOwoKICAgIH0KICB9CgogIGlmKHRvdGFsTWF0Y2hlZCl7CiAgICByZW5kZXJWZWhpY2xlcygpOwogICAgcmVmcmVzaE1hcmtlcnMoKTsKICB9CgogIHJldHVybiB0cnVlOwp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEJLSyBGRUVEIFRFU1pUCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKCgovKiBGSVgyMyDigJMgVUkgcmVuZGVyZWzDqXNpIGhpYsOhayBuZW0gbWluxZFzw610aGV0aWsgaGliw6FzbmFrIGEgdmFsw7NkaSBmZWVkZXQuICovCmxldCByZW5kZXJJblByb2dyZXNzID0gZmFsc2U7CmxldCByZW5kZXJRdWV1ZWQgPSBmYWxzZTsKCmZ1bmN0aW9uIHNhZmVSZW5kZXJBbGwoY29udGV4dCl7CiAgaWYocmVuZGVySW5Qcm9ncmVzcyl7CiAgICByZW5kZXJRdWV1ZWQgPSB0cnVlOwogICAgcmV0dXJuOwogIH0KCiAgcmVuZGVySW5Qcm9ncmVzcyA9IHRydWU7CiAgdHJ5ewogICAgdHJ5eyByZWZyZXNoU3RhdGljVmVoaWNsZUZpZWxkcygpOyB9Y2F0Y2goZSl7IGxvZ0xpbmUoY29udGV4dCsiIOKAkyBzdGF0aWt1cyBtZXrFkWsgSElCQTogIisoZT8ubWVzc2FnZXx8ZSkpOyB9CiAgICB0cnl7IHVwZGF0ZVZlaGljbGVEaXN0YW5jZXMoKTsgfWNhdGNoKGUpeyBsb2dMaW5lKGNvbnRleHQrIiDigJMgR1BTLXTDoXZvbHPDoWcgSElCQTogIisoZT8ubWVzc2FnZXx8ZSkpOyB9CiAgICB0cnl7IHJlbmRlclZlaGljbGVzKCk7IH1jYXRjaChlKXsgbG9nTGluZShjb250ZXh0KyIg4oCTIGrDoXJtxbFsaXN0YSBISUJBOiAiKyhlPy5tZXNzYWdlfHxlKSk7IH0KICAgIHRyeXsgcmVmcmVzaE1hcmtlcnMoKTsgfWNhdGNoKGUpeyBsb2dMaW5lKGNvbnRleHQrIiDigJMgdMOpcmvDqXBlcyBtYXJrZXIgSElCQTogIisoZT8ubWVzc2FnZXx8ZSkpOyB9CiAgfWZpbmFsbHl7CiAgICByZW5kZXJJblByb2dyZXNzID0gZmFsc2U7CiAgICBpZihyZW5kZXJRdWV1ZWQpewogICAgICByZW5kZXJRdWV1ZWQgPSBmYWxzZTsKICAgICAgc2V0VGltZW91dCgoKT0+c2FmZVJlbmRlckFsbChjb250ZXh0KyIg4oCTIHF1ZXVlZCIpLDApOwogICAgfQogIH0KfQoKYXN5bmMgZnVuY3Rpb24gdGVzdEZlZWQoKXsKCiAgaWYoZmVlZEJ1c3kpewoKICAgIGxvZ0xpbmUoCiAgICAgICJBVVRPOiBlbMWResWRIGZyaXNzw610w6lzIG3DqWcgZnV0LCBheiDDoXRmZWTFkSBsZWvDqXLDqXMga2loYWd5dmEuIgogICAgKTsKCiAgICByZXR1cm47CiAgfQoKICBmZWVkQnVzeSA9IHRydWU7CgogIGxvZ0Jra0tleURpYWdub3N0aWNzKCk7CgogIGlmKCFnZXRLZXkoKSl7CgogICAgc2V0QmFkZ2UoCiAgICAgICJmZWVkQmFkZ2UiLAogICAgICAiQktLOiBBUEktS1VMQ1MgS0VMTCIsCiAgICAgICJlcnIiCiAgICApOwoKCiAgICBsb2dMaW5lKAogICAgICAiQktLIGZlZWQ6IG5pbmNzIEFQSS1rdWxjcy4iCiAgICApOwoKCiAgICAvKiBBVVRPLUZJWDogYSBmZWVkQnVzeSB6w6FyIG5lIG1hcmFkam9uIGJlcmFnYWR2YSBoacOhbnl6w7Mga3VsY3MgZXNldMOpbi4gKi8KICAgIGZlZWRCdXN5ID0gZmFsc2U7CiAgICByZXR1cm47CgogIH0KCgogIHRyeXsKCiAgICBzZXRCYWRnZSgKICAgICAgImZlZWRCYWRnZSIsCiAgICAgICJCS0s6IExFS8OJUsOJUy4uLiIsCiAgICAgICJ3YXJuIgogICAgKTsKCgogICAgYXdhaXQgbG9hZFByb3RvKCk7CgoKICAgIGNvbnN0IHJlc3VsdCA9CiAgICAgIGF3YWl0IGZldGNoQmluYXJ5KAogICAgICAgIFZFSElDTEVfVVJMCiAgICAgICk7CgoKICAgIGNvbnN0IHBhcnNlZCA9CiAgICAgIHBhcnNlVmVoaWNsZUZlZWQoCiAgICAgICAgcmVzdWx0LmJ1ZmZlcgogICAgICApOwoKCiAgICAvKgogICAgICBDc2FrIHNpa2VyZXMgZGVjb2RlIHV0w6FuCiAgICAgIGNzZXLDqWxqw7xrIGxlIGEgdmFsw7NkaSBhZGF0b3QuCiAgICAqLwoKICAgIHZlaGljbGVEYXRhID0KICAgICAgcGFyc2VkOwoKCiAgICBsYXN0VmVoaWNsZUZldGNoT0sgPQogICAgICB0cnVlOwoKCiAgICAkKCJmZWVkSHR0cCIpLnRleHRDb250ZW50ID0KICAgICAgcmVzdWx0LnJlcy5zdGF0dXM7CgoKICAgICQoImZlZWRCeXRlcyIpLnRleHRDb250ZW50ID0KICAgICAgcmVzdWx0LmJ1ZmZlci5ieXRlTGVuZ3RoCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgImh1LUhVIgogICAgICAgICk7CgoKICAgICQoImZlZWRUaW1lIikudGV4dENvbnRlbnQgPQogICAgICBub3dUZXh0KCk7CgoKICAgICQoInZlaGljbGVDb3VudCIpLnRleHRDb250ZW50ID0KICAgICAgdmVoaWNsZURhdGEubGVuZ3RoCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgImh1LUhVIgogICAgICAgICk7CgoKICAgIHNldEJhZGdlKAogICAgICAiZmVlZEJhZGdlIiwKICAgICAgIkJLSzogT0sgKCIgKwogICAgICB2ZWhpY2xlRGF0YS5sZW5ndGggKwogICAgICAiKSIsCiAgICAgICJvayIKICAgICk7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJWZWhpY2xlUG9zaXRpb25zIE9LOiAiICsKICAgICAgdmVoaWNsZURhdGEubGVuZ3RoCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgImh1LUhVIgogICAgICAgICkgKwogICAgICAiIHZhbMOzcyBqw6FybcWxLiIKICAgICk7CgoKICAgIGlmKG15UG9zKXsKCiAgICAgIHVwZGF0ZVZlaGljbGVEaXN0YW5jZXMoKTsKCiAgICB9CgoKICAgIHNhZmVSZW5kZXJBbGwoIkJLSyBWZWhpY2xlUG9zaXRpb25zIik7CgoKICAgIC8qCiAgICAgIEZPTlRPUyBGSVgyMToKICAgICAgQSBCS0sgR1RGUy1SVCBzaWtlcsOpdCBuZW0gc3phYmFkIGZlbMO8bMOtcm5pYQogICAgICBlZ3kga8O8bMO2biBGVVTDgVIgLyBXaW5NZW5ldHJlbmQgLyBUcmlwVXBkYXRlcyBoaWLDoW5hay4KICAgICAgQSBCS0sgYmFkZ2UgaXR0IG3DoXIgT0ssIGV6w6lydCBheiB1dMOhbmEga8O2dmV0a2V6xZEKICAgICAga2llZ8Opc3rDrXTFkSBhZGF0Zm9ycsOhc29rYXQga8O8bMO2bi1rw7xsw7ZuIGtlemVsasO8ay4KICAgICovCgogICAgdHJ5ewogICAgICBhd2FpdCBsb2FkRnV0YXJWZWhpY2xlcygpOwogICAgfWNhdGNoKGUpewogICAgICBsb2dMaW5lKCJGVVTDgVIga2llZ8Opc3rDrXTFkSBhZGF0IEhJQkE6ICIgKyAoZT8ubWVzc2FnZSB8fCBlKSk7CiAgICB9CgogICAgdHJ5ewogICAgICBhd2FpdCB1cGRhdGVXaW5SZWFsdGltZSgpOwogICAgfWNhdGNoKGUpewogICAgICBsb2dMaW5lKCJXaW5NZW5ldHJlbmQgaWxsZXN6dMOpcyBISUJBOiAiICsgKGU/Lm1lc3NhZ2UgfHwgZSkpOwogICAgfQoKICAgIGZvcihjb25zdCBpdGVtIG9mIHZlaGljbGVEYXRhKXsKICAgICAgaXRlbS5kZWxheVNlY29uZHMgPSBudWxsOwogICAgfQoKICAgIHRyeXsKICAgICAgYXdhaXQgZmV0Y2hUcmlwVXBkYXRlcygpOwogICAgICBsb2dMaW5lKCJUcmlwVXBkYXRlcyBrYXBjc29sYXQ6ICIgKyAobGFzdFRyaXBGZXRjaE9LID8gIk9LIiA6ICJOSU5DUyBBREFUIikgKyAiLiIpOwogICAgfWNhdGNoKGUpewogICAgICBsYXN0VHJpcEZldGNoT0sgPSBmYWxzZTsKICAgICAgbG9nTGluZSgiVHJpcFVwZGF0ZXMgSElCQTogIiArIChlPy5tZXNzYWdlIHx8IGUpKTsKICAgIH0KCiAgICAvKiBGSVgyOTogYSBUcmlwVXBkYXRlcyB1dMOhbiDDumpyYSBsZWZ1dHRhdGp1ayBhIGPDqWx6b3R0IFdpbk1lbmV0cmVuZC1pbGxlc3p0w6lzdCwKICAgICAgIMOtZ3kgYSB2w6lnc8WRIGrDoXJtxbFrw6FydHlhIG3DoXIgYSBrw6lzw6lzICsgZm9yZ2FsbWkgKyB0w61wdXMgYWRhdG9ra2FsIGvDqXN6w7xsLiAqLwogICAgdHJ5ewogICAgICB3aW5SZWFsdGltZUxhc3RGZXRjaD0wOwogICAgICBhd2FpdCB1cGRhdGVXaW5SZWFsdGltZSgpOwogICAgfWNhdGNoKGUpewogICAgICBsb2dMaW5lKCJGSVgyOSBXaW5NZW5ldHJlbmQgbcOhc29kaWsgaWxsZXN6dMOpcyBISUJBOiAiICsgKGU/Lm1lc3NhZ2UgfHwgZSkpOwogICAgfQoKICAgIC8qIEEgQktLIGJhZGdlIGl0dCBpcyBtZWdtYXJhZCBPSyDDoWxsYXBvdGJhbiwgaGEgYSBmZWVkIGRla8OzZG9sw6FzYSBzaWtlcsO8bHQuICovCiAgICBzZXRCYWRnZSgKICAgICAgImZlZWRCYWRnZSIsCiAgICAgICJCS0s6IE9LICgiICsgdmVoaWNsZURhdGEubGVuZ3RoICsgIikiLAogICAgICAib2siCiAgICApOwogICAgJCgidmVoaWNsZUNvdW50IikudGV4dENvbnRlbnQgPSB2ZWhpY2xlRGF0YS5sZW5ndGgudG9Mb2NhbGVTdHJpbmcoImh1LUhVIik7CiAgICBzYWZlUmVuZGVyQWxsKCJCS0sga2llZ8Opc3rDrXTFkSBmZWxkb2xnb3rDoXMiKTsKCgogIH1jYXRjaChlcnIpewoKICAgIC8qIEZJWCBUQUtBUsONVMOBUyAxOiBhIGxlZ3V0w7NiYmkgVmVoaWNsZVBvc2l0aW9ucyBoaWJhIG1pbmRpZyBISUJBLgogICAgICAgQSBtZW3Ds3Jpw6FiYW4gbWFyYWR0IHLDqWdpIGrDoXJtxbFsaXN0YSBuZW0gYml6b255w610IMO6aiBCS0stc2lrZXJ0LiAqLwogICAgbGFzdFZlaGljbGVGZXRjaE9LID0gZmFsc2U7CiAgICBzZXRCYWRnZSgKICAgICAgImZlZWRCYWRnZSIsCiAgICAgICJCS0s6IEhJQkEiLAogICAgICAiZXJyIgogICAgKTsKCiAgICAkKCJmZWVkSHR0cCIpLnRleHRDb250ZW50ID0gIkhJQkEiOwogICAgJCgiZmVlZFRpbWUiKS50ZXh0Q29udGVudCA9IG5vd1RleHQoKTsKCiAgICBsb2dMaW5lKAogICAgICAiVmVoaWNsZVBvc2l0aW9ucyBISUJBOiAiICsKICAgICAgKGVycj8ubWVzc2FnZSB8fCBlcnIpCiAgICApOwoKCiAgICAvKgogICAgICBIYSBhIEdURlMtUlQgZmVlZCBuZW0gbWVudCwKICAgICAgbWVncHLDs2LDoWxqdWsgYSB2YWzDs2RpIEZVVMOBUiBhZGF0b3QuCiAgICAqLwoKICAgIHRyeXsKCiAgICAgIGF3YWl0IGxvYWRGdXRhclZlaGljbGVzKAogICAgICAgIHRydWUKICAgICAgKTsKCiAgICAgIGF3YWl0IHVwZGF0ZVdpblJlYWx0aW1lKCk7CgogICAgICBhd2FpdCBmZXRjaFRyaXBVcGRhdGVzKCk7CgoKICAgICAgcmVuZGVyVmVoaWNsZXMoKTsKCiAgICAgIHJlZnJlc2hNYXJrZXJzKCk7CgogICAgICBzZXRCYWRnZSgiZmVlZEJhZGdlIiwiQktLOiBISUJBIiwiZXJyIik7CiAgICAgIGxhc3RWZWhpY2xlRmV0Y2hPSyA9IGZhbHNlOwoKICAgIH1jYXRjaChlKXsKCiAgICAgIGxvZ0xpbmUoCiAgICAgICAgIkZVVMOBUiBmYWxsYmFjayBISUJBOiAiICsKICAgICAgICBlLm1lc3NhZ2UKICAgICAgKTsKIAogICAgfQoKICB9ZmluYWxseXsKCiAgICBmZWVkQnVzeSA9IGZhbHNlOwoKICB9Cgp9CgoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBGVVTDgVIKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBnZXRHcHNRdWVyeUNlbnRlcigpewoKICBpZihteVBvcyl7CgogICAgcmV0dXJuIHsKCiAgICAgIGxhdDoKICAgICAgICBteVBvcy5sYXQsCgogICAgICBsb246CiAgICAgICAgbXlQb3MubG9uLAoKICAgICAgbGF0U3BhbjoKICAgICAgICAwLjQ1LAoKICAgICAgbG9uU3BhbjoKICAgICAgICAwLjcwCgogICAgfTsKCiAgfQoKCiAgcmV0dXJuIHsKCiAgICBsYXQ6CiAgICAgIDQ3LjQ5NzksCgogICAgbG9uOgogICAgICAxOS4wNDAyLAoKICAgIGxhdFNwYW46CiAgICAgIDAuNTUsCgogICAgbG9uU3BhbjoKICAgICAgMC44NQoKICB9OwoKfQoKCmZ1bmN0aW9uIGZpbmRDYW5kaWRhdGVWZWhpY2xlQXJyYXlzKGpzb24pewoKICBjb25zdCBjYW5kaWRhdGVzID0gW107CgoKICBjb25zdCBkaXJlY3QgPSBbCgogICAganNvbj8uZGF0YT8ubGlzdCwKICAgIGpzb24/LmRhdGE/LmVudHJ5LAogICAganNvbj8ubGlzdCwKICAgIGpzb24/LmVudHJ5LAogICAganNvbj8uZGF0YT8udmVoaWNsZXMsCiAgICBqc29uPy52ZWhpY2xlcwoKICBdOwoKCiAgZm9yKAogICAgY29uc3QgeCBvZiBkaXJlY3QKICApewoKICAgIGlmKAogICAgICBBcnJheS5pc0FycmF5KHgpCiAgICApewoKICAgICAgY2FuZGlkYXRlcy5wdXNoKAogICAgICAgIHgKICAgICAgKTsKCiAgICB9CgogIH0KCgogIHJldHVybiBjYW5kaWRhdGVzOwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBGVVTDgVIgUkVLT1JEIEtFUkVTw4lTCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gZXh0cmFjdEZ1dGFyVmVoaWNsZXMoanNvbil7CgogIGNvbnN0IG91dCA9IFtdOwoKICBjb25zdCBzZWVuID0KICAgIG5ldyBTZXQoKTsKCgogIGNvbnN0IHB1c2hJZlZlaGljbGUgPQogICAgb2JqPT57CgogICAgICBpZigKICAgICAgICAhb2JqIHx8CiAgICAgICAgdHlwZW9mIG9iaiAhPT0KICAgICAgICAib2JqZWN0IgogICAgICApewogICAgICAgIHJldHVybjsKICAgICAgfQoKCiAgICAgIGNvbnN0IGlkID0KICAgICAgICBvYmoudmVoaWNsZUlkID8/CiAgICAgICAgb2JqLnZlaGljbGU/LmlkID8/CiAgICAgICAgb2JqLmlkID8/CiAgICAgICAgbnVsbDsKCgogICAgICBjb25zdCBsb2MgPQogICAgICAgIG9iai5sb2NhdGlvbiA/PwogICAgICAgIG9iai5wb3NpdGlvbiA/PwogICAgICAgIG9iai52ZWhpY2xlPy5sb2NhdGlvbiA/PwogICAgICAgIG9iai52ZWhpY2xlPy5wb3NpdGlvbiA/PwogICAgICAgIG51bGw7CgoKICAgICAgY29uc3QgbGF0ID0KICAgICAgICBudW0oCiAgICAgICAgICBsb2M/LmxhdCA/PwogICAgICAgICAgbG9jPy5sYXRpdHVkZQogICAgICAgICk7CgoKICAgICAgY29uc3QgbG9uID0KICAgICAgICBudW0oCiAgICAgICAgICBsb2M/LmxvbiA/PwogICAgICAgICAgbG9jPy5sb25naXR1ZGUKICAgICAgICApOwoKCiAgICAgIGNvbnN0IHJvdXRlSWQgPQogICAgICAgIG9iai5yb3V0ZUlkID8/CiAgICAgICAgb2JqLnRyaXA/LnJvdXRlSWQgPz8KICAgICAgICBvYmoudmVoaWNsZT8ucm91dGVJZCA/PwogICAgICAgICIiOwoKCiAgICAgIGNvbnN0IHRyaXBJZCA9CiAgICAgICAgb2JqLnRyaXBJZCA/PwogICAgICAgIG9iai50cmlwPy50cmlwSWQgPz8KICAgICAgICBvYmoudmVoaWNsZT8udHJpcElkID8/CiAgICAgICAgIiI7CgoKICAgICAgaWYoCiAgICAgICAgIWlkICYmCiAgICAgICAgISgKICAgICAgICAgIE51bWJlci5pc0Zpbml0ZShsYXQpICYmCiAgICAgICAgICBOdW1iZXIuaXNGaW5pdGUobG9uKSAmJgogICAgICAgICAgKAogICAgICAgICAgICByb3V0ZUlkIHx8CiAgICAgICAgICAgIHRyaXBJZAogICAgICAgICAgKQogICAgICAgICkKICAgICAgKXsKICAgICAgICByZXR1cm47CiAgICAgIH0KCgogICAgICBjb25zdCBrZXkgPQogICAgICAgIFN0cmluZyhpZCB8fCAiIikgKwogICAgICAgICJ8IiArCiAgICAgICAgU3RyaW5nKHRyaXBJZCB8fCAiIikgKwogICAgICAgICJ8IiArCiAgICAgICAgU3RyaW5nKHJvdXRlSWQgfHwgIiIpICsKICAgICAgICAifCIgKwogICAgICAgIFN0cmluZyhsYXQpICsKICAgICAgICAifCIgKwogICAgICAgIFN0cmluZyhsb24pOwoKCiAgICAgIGlmKAogICAgICAgIHNlZW4uaGFzKGtleSkKICAgICAgKXsKICAgICAgICByZXR1cm47CiAgICAgIH0KCgogICAgICBzZWVuLmFkZChrZXkpOwoKICAgICAgb3V0LnB1c2gob2JqKTsKCiAgICB9OwoKCiAgZm9yKAogICAgY29uc3QgYXJyIG9mCiAgICBmaW5kQ2FuZGlkYXRlVmVoaWNsZUFycmF5cygKICAgICAganNvbgogICAgKQogICl7CgogICAgZm9yKAogICAgICBjb25zdCB4IG9mIGFycgogICAgKXsKCiAgICAgIHB1c2hJZlZlaGljbGUoeCk7CgogICAgfQoKICB9CgoKICAvKgogICAgTcOpbHllYmIga2VyZXPDqXMuCiAgKi8KCiAgaWYoIW91dC5sZW5ndGgpewoKICAgIGNvbnN0IHdhbGsgPQogICAgICAoeCxkZXB0aD0wKT0+ewoKICAgICAgICBpZigKICAgICAgICAgIGRlcHRoID4gNyB8fAogICAgICAgICAgeCA9PSBudWxsCiAgICAgICAgKXsKICAgICAgICAgIHJldHVybjsKICAgICAgICB9CgoKICAgICAgICBpZigKICAgICAgICAgIEFycmF5LmlzQXJyYXkoeCkKICAgICAgICApewoKICAgICAgICAgIGZvcigKICAgICAgICAgICAgY29uc3QgeSBvZiB4CiAgICAgICAgICApewoKICAgICAgICAgICAgd2FsaygKICAgICAgICAgICAgICB5LAogICAgICAgICAgICAgIGRlcHRoKzEKICAgICAgICAgICAgKTsKCiAgICAgICAgICB9CgogICAgICAgICAgcmV0dXJuOwoKICAgICAgICB9CgoKICAgICAgICBpZigKICAgICAgICAgIHR5cGVvZiB4ICE9PQogICAgICAgICAgIm9iamVjdCIKICAgICAgICApewogICAgICAgICAgcmV0dXJuOwogICAgICAgIH0KCgogICAgICAgIHB1c2hJZlZlaGljbGUoeCk7CgoKICAgICAgICBmb3IoCiAgICAgICAgICBjb25zdCBrZXkgb2YKICAgICAgICAgIE9iamVjdC5rZXlzKHgpCiAgICAgICAgKXsKCiAgICAgICAgICAvKgogICAgICAgICAgICBBIEZVVMOBUiB2w6FsYXN6IHJlZmVyZW5jZXMgcsOpc3plIGlzIHRhcnRhbG1hemhhdAogICAgICAgICAgICB2YWzDs2RpIGrDoXJtxbEtbWV0YWFkYXRvdC4gTmVtIGhhZ3lqdWsga2kuCiAgICAgICAgICAgIEEgcHVzaElmVmVoaWNsZSArIHNlZW4gdsOpZGkgYSBkdXBsaWvDoWNpw7N0LgogICAgICAgICAgKi8KCgogICAgICAgICAgY29uc3QgY2hpbGQgPQogICAgICAgICAgICB4W2tleV07CgoKICAgICAgICAgIGlmKAogICAgICAgICAgICBjaGlsZCAmJgogICAgICAgICAgICB0eXBlb2YgY2hpbGQgPT09CiAgICAgICAgICAgICJvYmplY3QiCiAgICAgICAgICApewoKICAgICAgICAgICAgd2FsaygKICAgICAgICAgICAgICBjaGlsZCwKICAgICAgICAgICAgICBkZXB0aCsxCiAgICAgICAgICAgICk7CgogICAgICAgICAgfQoKICAgICAgICB9CgogICAgICB9OwoKCiAgICB3YWxrKGpzb24pOwoKICB9CgoKICByZXR1cm4gb3V0OwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBWQUzDk0RJIE1FWsWQIEtFUkVTw4lTRQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIGV4cGxpY2l0RmllbGQoCiAgb2JqLAogIG5hbWVzCil7CgogIGlmKAogICAgIW9iaiB8fAogICAgdHlwZW9mIG9iaiAhPT0KICAgICJvYmplY3QiCiAgKXsKICAgIHJldHVybiBudWxsOwogIH0KCgogIGZvcigKICAgIGNvbnN0IG5hbWUgb2YgbmFtZXMKICApewoKICAgIGlmKAogICAgICBvYmpbbmFtZV0gIT09CiAgICAgIHVuZGVmaW5lZCAmJgogICAgICBvYmpbbmFtZV0gIT09CiAgICAgIG51bGwgJiYKICAgICAgU3RyaW5nKAogICAgICAgIG9ialtuYW1lXQogICAgICApLnRyaW0oKSAhPT0gIiIKICAgICl7CgogICAgICByZXR1cm4gb2JqW25hbWVdOwoKICAgIH0KCgogICAgaWYoCiAgICAgIG9iai52ZWhpY2xlICYmCiAgICAgIG9iai52ZWhpY2xlW25hbWVdICE9PQogICAgICB1bmRlZmluZWQgJiYKICAgICAgb2JqLnZlaGljbGVbbmFtZV0gIT09CiAgICAgIG51bGwgJiYKICAgICAgU3RyaW5nKAogICAgICAgIG9iai52ZWhpY2xlW25hbWVdCiAgICAgICkudHJpbSgpICE9PSAiIgogICAgKXsKCiAgICAgIHJldHVybiBvYmoudmVoaWNsZVtuYW1lXTsKCiAgICB9CgogIH0KCgogIHJldHVybiBudWxsOwoKfQoKCi8qCiAgRXhwbGljaXQgbWV6xZEga2VyZXPDqXMuCgogIEZPTlRPUzoKICBBIEZPUkdBTE1JIC8gVMONUFVTIG5lbSBhIExBQkVMLWLFkWwsCiAgbmVtIGF6IElELWLFkWwgw6lzIG5lbSBtw6FzIGhhc29ubMOzCiAgbWV6xZFixZFsIGvDqXN6w7xsLgoqLwoKZnVuY3Rpb24gZXhwbGljaXREZWVwRmllbGQoCiAgb2JqLAogIG5hbWVzLAogIGRlcHRoPTAKKXsKCiAgaWYoCiAgICAhb2JqIHx8CiAgICB0eXBlb2Ygb2JqICE9PQogICAgIm9iamVjdCIgfHwKICAgIGRlcHRoID4gNQogICl7CiAgICByZXR1cm4gbnVsbDsKICB9CgoKICBjb25zdCBkaXJlY3QgPQogICAgZXhwbGljaXRGaWVsZCgKICAgICAgb2JqLAogICAgICBuYW1lcwogICAgKTsKCgogIGlmKAogICAgZGlyZWN0ICE9PSBudWxsCiAgKXsKICAgIHJldHVybiBkaXJlY3Q7CiAgfQoKCiAgZm9yKAogICAgY29uc3Qga2V5IG9mCiAgICBPYmplY3Qua2V5cyhvYmopCiAgKXsKCiAgICBpZigKICAgICAga2V5ID09PSAicmVmZXJlbmNlcyIKICAgICl7CiAgICAgIGNvbnRpbnVlOwogICAgfQoKCiAgICBjb25zdCBjaGlsZCA9CiAgICAgIG9ialtrZXldOwoKCiAgICBpZigKICAgICAgY2hpbGQgJiYKICAgICAgdHlwZW9mIGNoaWxkID09PQogICAgICAib2JqZWN0IgogICAgKXsKCiAgICAgIGNvbnN0IGZvdW5kID0KICAgICAgICBleHBsaWNpdERlZXBGaWVsZCgKICAgICAgICAgIGNoaWxkLAogICAgICAgICAgbmFtZXMsCiAgICAgICAgICBkZXB0aCsxCiAgICAgICAgKTsKCgogICAgICBpZigKICAgICAgICBmb3VuZCAhPT0gbnVsbAogICAgICApewoKICAgICAgICByZXR1cm4gZm91bmQ7CgogICAgICB9CgogICAgfQoKICB9CgoKICByZXR1cm4gbnVsbDsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgRlVUw4FSIE5PUk1BTElaw4FMw4FTCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gbm9ybWFsaXplRnV0YXJWZWhpY2xlKG9iail7CgogIGNvbnN0IGxvYyA9CiAgICBvYmoubG9jYXRpb24gPz8KICAgIG9iai5wb3NpdGlvbiA/PwogICAgb2JqLnZlaGljbGU/LmxvY2F0aW9uID8/CiAgICBvYmoudmVoaWNsZT8ucG9zaXRpb24gPz8KICAgIHt9OwoKCiAgY29uc3QgbGF0ID0KICAgIG51bSgKICAgICAgbG9jLmxhdCA/PwogICAgICBsb2MubGF0aXR1ZGUKICAgICk7CgoKICBjb25zdCBsb24gPQogICAgbnVtKAogICAgICBsb2MubG9uID8/CiAgICAgIGxvYy5sb25naXR1ZGUKICAgICk7CgoKICBjb25zdCByb3V0ZUlkID0KICAgIFN0cmluZygKICAgICAgZXhwbGljaXREZWVwRmllbGQoCiAgICAgICAgb2JqLAogICAgICAgIFsKICAgICAgICAgICJyb3V0ZUlkIgogICAgICAgIF0KICAgICAgKSA/PwogICAgICBvYmoudHJpcD8ucm91dGVJZCA/PwogICAgICAiIgogICAgKTsKCgogIGNvbnN0IHRyaXBJZCA9CiAgICBTdHJpbmcoCiAgICAgIGV4cGxpY2l0RGVlcEZpZWxkKAogICAgICAgIG9iaiwKICAgICAgICBbCiAgICAgICAgICAidHJpcElkIgogICAgICAgIF0KICAgICAgKSA/PwogICAgICBvYmoudHJpcD8udHJpcElkID8/CiAgICAgICIiCiAgICApOwoKCiAgY29uc3QgdmVoaWNsZUlkID0KICAgIFN0cmluZygKICAgICAgZXhwbGljaXREZWVwRmllbGQoCiAgICAgICAgb2JqLAogICAgICAgIFsKICAgICAgICAgICJ2ZWhpY2xlSWQiCiAgICAgICAgXQogICAgICApID8/CiAgICAgIG9iai5pZCA/PwogICAgICAiIgogICAgKTsKCgogIGNvbnN0IGxpY2Vuc2VQbGF0ZSA9CiAgICBleHBsaWNpdERlZXBGaWVsZCgKICAgICAgb2JqLAogICAgICBbCiAgICAgICAgImxpY2Vuc2VQbGF0ZSIsCiAgICAgICAgImxpY2VuY2VQbGF0ZSIsCiAgICAgICAgInBsYXRlIgogICAgICBdCiAgICApOwoKCiAgY29uc3QgbGFiZWwgPQogICAgZXhwbGljaXREZWVwRmllbGQoCiAgICAgIG9iaiwKICAgICAgWwogICAgICAgICJsYWJlbCIKICAgICAgXQogICAgKTsKCgogIC8qCiAgICBGT1JHQUxNSToKCiAgICBDc2FrIHTDqW55bGVnZXNlbiBpbHllbiBuZXbFsQogICAgZXhwbGljaXQgbWV6xZF0IGZvZ2FkdW5rIGVsLgoKICAgIEEgTEFCRUwgTkVNIEZPUkdBTE1JLgogICAgQSB2ZWhpY2xlSWQgTkVNIEZPUkdBTE1JLgogICAgQSByZW5kc3rDoW0gTkVNIEZPUkdBTE1JLgogICovCgogIGNvbnN0IGZvcmdhbG1pID0KICAgIGV4cGxpY2l0RGVlcEZpZWxkKAogICAgICBvYmosCiAgICAgIFsKICAgICAgICAiZm9yZ2FsbWkiLAogICAgICAgICJmb3JnYWxtaVN6YW0iLAogICAgICAgICJmb3JnYWxtaV9zemFtIiwKICAgICAgICAiZm9yZ2FsbWlOdW1iZXIiLAogICAgICAgICJmb3JnYWxtaV9udW1iZXIiLAogICAgICAgICJ0cmFmZmljTnVtYmVyIiwKICAgICAgICAidHJhZmZpY19udW1iZXIiLAogICAgICAgICJmbGVldE51bWJlciIsCiAgICAgICAgImZsZWV0Tm8iLAogICAgICAgICJmbGVldF9udW1iZXIiLAogICAgICAgICJ2ZWhpY2xlTnVtYmVyIiwKICAgICAgICAidmVoaWNsZV9udW1iZXIiLAogICAgICAgICJpbnRlcm5hbE51bWJlciIsCiAgICAgICAgImludGVybmFsX251bWJlciIsCiAgICAgICAgImZsZWV0SWQiLAogICAgICAgICJmbGVldF9pZCIKICAgICAgXQogICAgKTsKCgogIC8qCiAgICBGT1JEQToKCiAgICBCS0sgRlVUw4FSIGVzZXTDqW4gbmluY3MgYWRhdC4KICAqLwoKICBjb25zdCBmb3JkYSA9CiAgICBudWxsOwoKCiAgLyoKICAgIErDgVJNxbBUw41QVVM6CgogICAgQ3NhayBleHBsaWNpdCB2ZWhpY2xlVHlwZSAvCiAgICB2ZWhpY2xlX3R5cGUgLyBtb2RlbCBtZXrFkS4KCiAgICBBeiDDoWx0YWzDoW5vcyAidHlwZSIgbWV6xZF0CiAgICBzesOhbmTDqWtvc2FuIG5lbSBoYXN6bsOhbGp1aywKICAgIG1lcnQgYXogQVBJIG3DoXMgb2JqZWt0dW3DoW5hawogICAgdMOtcHVzYSBpcyBsZWhldC4KICAqLwoKICBjb25zdCB2ZWhpY2xlVHlwZSA9CiAgICBleHBsaWNpdERlZXBGaWVsZCgKICAgICAgb2JqLAogICAgICBbCiAgICAgICAgInZlaGljbGVUeXBlIiwKICAgICAgICAidmVoaWNsZV90eXBlIiwKICAgICAgICAidmVoaWNsZVR5cGVOYW1lIiwKICAgICAgICAidmVoaWNsZV90eXBlX25hbWUiLAogICAgICAgICJ2ZWhpY2xlTW9kZWwiLAogICAgICAgICJ2ZWhpY2xlX21vZGVsIiwKICAgICAgICAidmVoaWNsZU1vZGVsTmFtZSIsCiAgICAgICAgInZlaGljbGVfbW9kZWxfbmFtZSIsCiAgICAgICAgInZlaGljbGVUeXBlRGVzY3JpcHRpb24iLAogICAgICAgICJ2ZWhpY2xlX3R5cGVfZGVzY3JpcHRpb24iLAogICAgICAgICJ2ZWhpY2xlVHlwZVRleHQiLAogICAgICAgICJ2ZWhpY2xlX3R5cGVfdGV4dCIsCiAgICAgICAgInR5cGVOYW1lIiwKICAgICAgICAidHlwZV9uYW1lIiwKICAgICAgICAibW9kZWxOYW1lIiwKICAgICAgICAibW9kZWxfbmFtZSIsCiAgICAgICAgIm1vZGVsIgogICAgICBdCiAgICApOwoKCiAgLyoKICAgIFdJTk1FTkVUUkVORCAvIEJMT0tLIEFEQVRPSzoKICAgIGNzYWsgZXhwbGljaXQgZm9ycsOhc21lesWRYsWRbCBmb2dhZGp1ayBlbC4KICAgIE5lbSBzesOhbW9sdW5rIGtpIGJsb2trYXpvbm9zw610w7N0IGEgcmVuZHN6w6FtYsOzbCB2YWd5IGEgdmVoaWNsZUlkLWLDs2wuCiAgKi8KCiAgY29uc3QgYmxvY2tJZCA9CiAgICBleHBsaWNpdERlZXBGaWVsZCgKICAgICAgb2JqLAogICAgICBbCiAgICAgICAgImJsb2NrSWQiLAogICAgICAgICJibG9ja19pZCIsCiAgICAgICAgImJsb2NrSWRlbnRpZmllciIsCiAgICAgICAgImJsb2NrX2lkZW50aWZpZXIiLAogICAgICAgICJibG9ja051bWJlciIsCiAgICAgICAgImJsb2NrX251bWJlciIsCiAgICAgICAgImJsb2trQXpvbm9zaXRvIiwKICAgICAgICAiYmxva2tfYXpvbm9zaXRvIiwKICAgICAgICAiYmxva2tJZCIsCiAgICAgICAgImJsb2trX2lkIgogICAgICBdCiAgICApOwoKCiAgY29uc3QgYmxvY2tWZWhpY2xlTnVtYmVyID0KICAgIGV4cGxpY2l0RGVlcEZpZWxkKAogICAgICBvYmosCiAgICAgIFsKICAgICAgICAiYmxvY2tWZWhpY2xlTnVtYmVyIiwKICAgICAgICAiYmxvY2tfdmVoaWNsZV9udW1iZXIiLAogICAgICAgICJ2ZWhpY2xlTnVtYmVySW5CbG9jayIsCiAgICAgICAgInZlaGljbGVfbnVtYmVyX2luX2Jsb2NrIiwKICAgICAgICAiamFybXVOdW1iZXIiLAogICAgICAgICJqYXJtdV9udW1iZXIiLAogICAgICAgICJqYXJtdU5vIiwKICAgICAgICAiamFybXVfbm8iCiAgICAgIF0KICAgICk7CgoKICBjb25zdCBsb3dGbG9vciA9CiAgICBleHBsaWNpdERlZXBGaWVsZCgKICAgICAgb2JqLAogICAgICBbCiAgICAgICAgImxvd0Zsb29yIiwKICAgICAgICAibG93X2Zsb29yIiwKICAgICAgICAibG93Zmxvb3IiLAogICAgICAgICJpc0xvd0Zsb29yIiwKICAgICAgICAiaXNfbG93X2Zsb29yIiwKICAgICAgICAibG93Rmxvb3JGbGFnIiwKICAgICAgICAibG93X2Zsb29yX2ZsYWciLAogICAgICAgICJsb3dGbG9vclZlaGljbGUiLAogICAgICAgICJsb3dfZmxvb3JfdmVoaWNsZSIsCiAgICAgICAgImFsYWNzb255cGFkbG9zIiwKICAgICAgICAiYWxhY3NvbnlwYWRsw7NzIiwKICAgICAgICAiYWxhY3NvbnlwYWRsb3NFIiwKICAgICAgICAiYWxhY3NvbnlwYWRsb3NfZSIKICAgICAgXQogICAgKTsKCgogIGxldCBzcGVlZEttaCA9CiAgICBudWxsOwoKCiAgY29uc3QgcmF3U3BlZWQgPQogICAgZXhwbGljaXREZWVwRmllbGQoCiAgICAgIG9iaiwKICAgICAgWwogICAgICAgICJzcGVlZCIKICAgICAgXQogICAgKTsKCgogIGlmKAogICAgcmF3U3BlZWQgIT09CiAgICBudWxsCiAgKXsKCiAgICBjb25zdCBuID0KICAgICAgTnVtYmVyKAogICAgICAgIHJhd1NwZWVkCiAgICAgICk7CgoKICAgIGlmKAogICAgICBOdW1iZXIuaXNGaW5pdGUobikKICAgICl7CgogICAgICBzcGVlZEttaCA9CiAgICAgICAgbjsKCiAgICB9CgogIH0KCgogIC8qCiAgICBIYSBwb3NpdGlvbi5zcGVlZCwKICAgIGFra29yIEdURlMtUlQgc3plcmludCBtL3MuCiAgKi8KCiAgY29uc3QgbmVzdGVkU3BlZWQgPQogICAgbnVtKAogICAgICBvYmoucG9zaXRpb24/LnNwZWVkID8/CiAgICAgIG9iai52ZWhpY2xlPy5wb3NpdGlvbj8uc3BlZWQKICAgICk7CgoKICBpZigKICAgIE51bWJlci5pc0Zpbml0ZSgKICAgICAgbmVzdGVkU3BlZWQKICAgICkKICApewoKICAgIHNwZWVkS21oID0KICAgICAgbmVzdGVkU3BlZWQgKiAzLjY7CgogIH0KCgogIGNvbnN0IGJlYXJpbmcgPQogICAgbnVtKAogICAgICBvYmouYmVhcmluZyA/PwogICAgICBvYmoucG9zaXRpb24/LmJlYXJpbmcgPz8KICAgICAgb2JqLnZlaGljbGU/LmJlYXJpbmcKICAgICk7CgoKICBjb25zdCBzdG9wSWQgPQogICAgU3RyaW5nKAogICAgICBvYmouc3RvcElkID8/CiAgICAgIG9iai52ZWhpY2xlPy5zdG9wSWQgPz8KICAgICAgIiIKICAgICk7CgoKICBjb25zdCByYXdTZXF1ZW5jZSA9CiAgICBvYmouc3RvcFNlcXVlbmNlID8/CiAgICBvYmoudmVoaWNsZT8uc3RvcFNlcXVlbmNlID8/CiAgICBudWxsOwoKCiAgY29uc3Qgc3RvcFNlcXVlbmNlID0KICAgIHJhd1NlcXVlbmNlICE9PSBudWxsCiAgICAgID8KICAgICAgTnVtYmVyKAogICAgICAgIHJhd1NlcXVlbmNlCiAgICAgICkKICAgICAgOgogICAgICBudWxsOwoKCiAgcmV0dXJuIHsKCiAgICB2ZWhpY2xlSWQsCgogICAgbGFiZWw6CiAgICAgIGxhYmVsID09PSBudWxsCiAgICAgICAgPwogICAgICAgICIiCiAgICAgICAgOgogICAgICAgIFN0cmluZygKICAgICAgICAgIGxhYmVsCiAgICAgICAgKSwKCiAgICBsaWNlbnNlUGxhdGU6CiAgICAgIGxpY2Vuc2VQbGF0ZSA9PT0gbnVsbAogICAgICAgID8KICAgICAgICAiIgogICAgICAgIDoKICAgICAgICBTdHJpbmcoCiAgICAgICAgICBsaWNlbnNlUGxhdGUKICAgICAgICApLAoKICAgIGZvcmdhbG1pOgogICAgICBmb3JnYWxtaSA9PT0gbnVsbAogICAgICAgID8KICAgICAgICBudWxsCiAgICAgICAgOgogICAgICAgIFN0cmluZygKICAgICAgICAgIGZvcmdhbG1pCiAgICAgICAgKSwKCiAgICBmb3JkYSwKCiAgICB2ZWhpY2xlVHlwZToKICAgICAgdmVoaWNsZVR5cGUgPT09IG51bGwKICAgICAgICA/CiAgICAgICAgbnVsbAogICAgICAgIDoKICAgICAgICBTdHJpbmcoCiAgICAgICAgICB2ZWhpY2xlVHlwZQogICAgICAgICksCgogICAgYmxvY2tJZDoKICAgICAgYmxvY2tJZCA9PT0gbnVsbAogICAgICAgID8KICAgICAgICBudWxsCiAgICAgICAgOgogICAgICAgIFN0cmluZygKICAgICAgICAgIGJsb2NrSWQKICAgICAgICApLAoKICAgIGJsb2NrVmVoaWNsZU51bWJlcjoKICAgICAgYmxvY2tWZWhpY2xlTnVtYmVyID09PSBudWxsCiAgICAgICAgPwogICAgICAgIG51bGwKICAgICAgICA6CiAgICAgICAgU3RyaW5nKAogICAgICAgICAgYmxvY2tWZWhpY2xlTnVtYmVyCiAgICAgICAgKSwKCiAgICBsb3dGbG9vcjoKICAgICAgbG93Rmxvb3IgPT09IG51bGwgfHwgbG93Rmxvb3IgPT09IHVuZGVmaW5lZAogICAgICAgID8gbnVsbAogICAgICAgIDogcnRQYXJzZUxvd0Zsb29yKGxvd0Zsb29yKSwKCiAgICByb3V0ZUlkLAoKICAgIHRyaXBJZCwKCiAgICBsYXQsCgogICAgbG9uLAoKICAgIHNwZWVkS21oLAoKICAgIGJlYXJpbmcsCgogICAgc3RvcElkLAoKICAgIHN0b3BTZXF1ZW5jZQoKICB9OwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBGVVTDgVIg4oaSIEJLSyBJTExFU1pUw4lTCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gbWF0Y2hGdXRhclRvVmVoaWNsZSgKICBmdgopewogIC8qIEZJWDE4KzYg4oCTIFNaSUdPUsOaLCBERSBST0JVU1pUVVMgSsOBUk3FsEFaT05PU8ONVMOBUwogICAgIDEuIHJlbmRzesOhbQogICAgIDIuIHZlaGljbGVJZAogICAgIDMuIFRSSVAKICAgICA0LiByb3V0ZUlkICsgVFJJUCBlZ3nDvHR0LCBoYSBhIFRSSVAgw7ZubWFnw6FiYW4gbmVtIGVsw6lnCiAgICAgU29oYSBuZW0gcMOhcm9zw610dW5rIHB1c3p0w6FuIGrDoXJhdCBhbGFwasOhbi4gKi8KCiAgY29uc3QgcGxhdGVLZXkgPSB2ID0+IFN0cmluZyh2ID8/ICIiKS50b1VwcGVyQ2FzZSgpCiAgICAucmVwbGFjZSgvW1xzLV0vZywgIiIpLnRyaW0oKTsKICBjb25zdCBpZEtleSA9IHYgPT4gU3RyaW5nKHYgPz8gIiIpLnRyaW0oKS5yZXBsYWNlKC9eQktLXy9pLCAiIik7CgogIGlmKGZ2LmxpY2Vuc2VQbGF0ZSl7CiAgICBjb25zdCBrPXBsYXRlS2V5KGZ2LmxpY2Vuc2VQbGF0ZSk7CiAgICBjb25zdCBoaXQ9dmVoaWNsZURhdGEuZmluZCh2PT5wbGF0ZUtleSh2LmxpY2Vuc2VQbGF0ZSk9PT1rKTsKICAgIGlmKGhpdCkgcmV0dXJuIGhpdDsKICB9CgogIGlmKGZ2LnZlaGljbGVJZCl7CiAgICBjb25zdCBrPWlkS2V5KGZ2LnZlaGljbGVJZCk7CiAgICBjb25zdCBoaXQ9dmVoaWNsZURhdGEuZmluZCh2PT5pZEtleSh2LnZlaGljbGVJZCk9PT1rKTsKICAgIGlmKGhpdCkgcmV0dXJuIGhpdDsKICB9CgogIGlmKGZ2LnRyaXBJZCl7CiAgICBjb25zdCBrPWlkS2V5KGZ2LnRyaXBJZCk7CiAgICBjb25zdCBoaXRzPXZlaGljbGVEYXRhLmZpbHRlcih2PT5pZEtleSh2LnRyaXBJZCk9PT1rKTsKICAgIGlmKGhpdHMubGVuZ3RoPT09MSkgcmV0dXJuIGhpdHNbMF07CiAgICBpZihoaXRzLmxlbmd0aD4xICYmIGZ2LnJvdXRlSWQpewogICAgICBjb25zdCByaz1pZEtleShmdi5yb3V0ZUlkKTsKICAgICAgY29uc3QgYnlSb3V0ZT1oaXRzLmZpbmQodj0+aWRLZXkodi5yb3V0ZUlkKT09PXJrKTsKICAgICAgaWYoYnlSb3V0ZSkgcmV0dXJuIGJ5Um91dGU7CiAgICB9CiAgfQoKICByZXR1cm4gbnVsbDsKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBGVVTDgVIgTEVLw4lSw4lTIOKAkyBMSU1JVC0gw4lTIFDDgVJIVVpBTU9TIEvDiVLDiVNWw4lERUxFTQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8Kd2luZG93Ll9fQVRUSUxBX0ZVVEFSX0JVU1lfXyA9IHdpbmRvdy5fX0FUVElMQV9GVVRBUl9CVVNZX18gfHwgZmFsc2U7CndpbmRvdy5fX0FUVElMQV9GVVRBUl9CTE9DS0VEX1VOVElMX18gPSB3aW5kb3cuX19BVFRJTEFfRlVUQVJfQkxPQ0tFRF9VTlRJTF9fIHx8IDA7CndpbmRvdy5fX0FUVElMQV9GVVRBUl9MSU1JVF9MT0dHRURfXyA9IHdpbmRvdy5fX0FUVElMQV9GVVRBUl9MSU1JVF9MT0dHRURfXyB8fCBmYWxzZTsKCmFzeW5jIGZ1bmN0aW9uIGxvYWRGdXRhclZlaGljbGVzKAogIGZhbGxiYWNrTW9kZT1mYWxzZQopewogIGNvbnN0IG5vdyA9IERhdGUubm93KCk7CiAgaWYobm93IDwgTnVtYmVyKHdpbmRvdy5fX0FUVElMQV9GVVRBUl9CTE9DS0VEX1VOVElMX18gfHwgMCkpewogICAgY29uc3QgcmVtYWluID0gTWF0aC5jZWlsKChOdW1iZXIod2luZG93Ll9fQVRUSUxBX0ZVVEFSX0JMT0NLRURfVU5USUxfXykgLSBub3cpIC8gNjAwMDApOwogICAgY29uc3QgaHR0cEVsID0gJCgiZnV0YXJIdHRwIik7CiAgICBpZihodHRwRWwpIGh0dHBFbC50ZXh0Q29udGVudCA9ICJMSU1JVF9FWENFRURFRCDigJMgdsOhcmFrb3rDoXMgKCIgKyByZW1haW4gKyAiIHBlcmMpIjsKICAgIGlmKCF3aW5kb3cuX19BVFRJTEFfRlVUQVJfTElNSVRfTE9HR0VEX18pewogICAgICBsb2dMaW5lKCJGVVTDgVI6IGEga29yw6FiYmkgQVBJLWxpbWl0IG1pYXR0IGEgbGVrw6lyw6lzIHN6w7xuZXRlbC4gTmVtIGvDvGxkw7xuayDDumphYmIga8OpcsOpc3Q7IHbDoXJha296w6FzIGEgdGlsdMOhcyBsZWrDoXJ0w6FpZy4iKTsKICAgICAgd2luZG93Ll9fQVRUSUxBX0ZVVEFSX0xJTUlUX0xPR0dFRF9fID0gdHJ1ZTsKICAgIH0KICAgIHJldHVybiBmYWxzZTsKICB9CiAgaWYod2luZG93Ll9fQVRUSUxBX0ZVVEFSX0JVU1lfXyl7CiAgICBsb2dMaW5lKCJGVVTDgVI6IHDDoXJodXphbW9zIGxla8OpcsOpcyBraWhhZ3l2YSDigJMgbcOhciBmdXQgZWd5IGvDqXLDqXMuIik7CiAgICByZXR1cm4gZmFsc2U7CiAgfQogIGlmKCFnZXRLZXkoKSl7CgogICAgJCgiZnV0YXJIdHRwIikudGV4dENvbnRlbnQgPQogICAgICAiQVBJLUtVTENTIEtFTEwiOwoKCiAgICByZXR1cm4gZmFsc2U7CgogIH0KCgogIHdpbmRvdy5fX0FUVElMQV9GVVRBUl9CVVNZX18gPSB0cnVlOwogIHRyeXsKCiAgICBjb25zdCBjZW50ZXIgPQogICAgICBnZXRHcHNRdWVyeUNlbnRlcigpOwoKCiAgICBjb25zdCB1cmwgPQogICAgICBGVVRBUl9VUkwgKwogICAgICAiP2tleT0iICsKICAgICAgZW5jb2RlVVJJQ29tcG9uZW50KAogICAgICAgIGdldEtleSgpCiAgICAgICkgKwogICAgICAiJnZlcnNpb249MyIgKwogICAgICAiJmFwcFZlcnNpb249IiArCiAgICAgIGVuY29kZVVSSUNvbXBvbmVudCgKICAgICAgICAiQXR0aWxhS296bGVrZWRlcy1WYWRhc3oiCiAgICAgICkgKwogICAgICAiJmxhdD0iICsKICAgICAgZW5jb2RlVVJJQ29tcG9uZW50KAogICAgICAgIGNlbnRlci5sYXQKICAgICAgKSArCiAgICAgICImbG9uPSIgKwogICAgICBlbmNvZGVVUklDb21wb25lbnQoCiAgICAgICAgY2VudGVyLmxvbgogICAgICApICsKICAgICAgIiZsYXRTcGFuPSIgKwogICAgICBlbmNvZGVVUklDb21wb25lbnQoCiAgICAgICAgY2VudGVyLmxhdFNwYW4KICAgICAgKSArCiAgICAgICImbG9uU3Bhbj0iICsKICAgICAgZW5jb2RlVVJJQ29tcG9uZW50KAogICAgICAgIGNlbnRlci5sb25TcGFuCiAgICAgICkgKwogICAgICAiJmluY2x1ZGVSZWZlcmVuY2VzPXRydWUiOwoKCiAgICBzZXRCYWRnZSgKICAgICAgImZ1dGFyQmFkZ2UiLAogICAgICAiRlVUw4FSOiBMRUvDiVLDiVMuLi4iLAogICAgICAid2FybiIKICAgICk7CgoKICAgIGNvbnN0IHJlcyA9CiAgICAgIGF3YWl0IGZldGNoKAogICAgICAgIHVybCwKICAgICAgICB7CiAgICAgICAgICBjYWNoZToibm8tc3RvcmUiCiAgICAgICAgfQogICAgICApOwoKCiAgICBjb25zdCB0ZXh0ID0KICAgICAgYXdhaXQgcmVzLnRleHQoKTsKCgogICAgJCgiZnV0YXJIdHRwIikudGV4dENvbnRlbnQgPQogICAgICByZXMuc3RhdHVzOwoKCiAgICAkKCJmdXRhclRpbWUiKS50ZXh0Q29udGVudCA9CiAgICAgIG5vd1RleHQoKTsKCgogICAgaWYoIXJlcy5vayl7CgogICAgICB0aHJvdyBuZXcgRXJyb3IoCiAgICAgICAgIkhUVFAgIiArCiAgICAgICAgcmVzLnN0YXR1cyArCiAgICAgICAgIiAiICsKICAgICAgICB0ZXh0LnNsaWNlKAogICAgICAgICAgMCwKICAgICAgICAgIDE4MAogICAgICAgICkKICAgICAgKTsKCiAgICB9CgoKICAgIGxldCBqc29uOwoKCiAgICB0cnl7CgogICAgICBqc29uID0KICAgICAgICBKU09OLnBhcnNlKHRleHQpOwoKICAgIH1jYXRjaChlKXsKCiAgICAgIHRocm93IG5ldyBFcnJvcigKICAgICAgICAibmVtIEpTT04gdsOhbGFzeiIKICAgICAgKTsKCiAgICB9CgoKICAgIC8qCiAgICAgIEEgbcOhc29kaWsgRklYIG92ZXJsYXkgcm9idXN6dHVzIEZVVMOBUi1leHRyYWN0b3J0IGlzIHRhcnRhbG1hei4KICAgICAgSGEgYXogZWzDqXJoZXTFkSwgZXp0IGhhc3puw6FsanVrLCBtZXJ0IGtlemVsaSBhIGRhdGEvZmVhdHVyZXMsCiAgICAgIGdlb21ldHJ5L2Nvb3JkaW5hdGVzIMOpcyB0w7ZiYiBiZcOhZ3lhem90dCB2YWzDs2RpIGrDoXJtxbFzdHJ1a3TDunLDoXQgaXMuCiAgICAqLwogICAgY29uc3QgcmF3VmVoaWNsZXMgPQogICAgICAodHlwZW9mIHdpbmRvdy5leHRyYWN0RnV0YXJWZWhpY2xlcyA9PT0gImZ1bmN0aW9uIikKICAgICAgICA/IHdpbmRvdy5leHRyYWN0RnV0YXJWZWhpY2xlcyhqc29uKQogICAgICAgIDogZXh0cmFjdEZ1dGFyVmVoaWNsZXMoanNvbik7CgoKICAgIGNvbnN0IG5vcm1hbGl6ZWQgPQogICAgICByYXdWZWhpY2xlcwogICAgICAgIC5tYXAoCiAgICAgICAgICBub3JtYWxpemVGdXRhclZlaGljbGUKICAgICAgICApCiAgICAgICAgLmZpbHRlcigKICAgICAgICAgIHYgPT4KICAgICAgICAgIHYudmVoaWNsZUlkIHx8CiAgICAgICAgICAoCiAgICAgICAgICAgIE51bWJlci5pc0Zpbml0ZSgKICAgICAgICAgICAgICB2LmxhdAogICAgICAgICAgICApICYmCiAgICAgICAgICAgIE51bWJlci5pc0Zpbml0ZSgKICAgICAgICAgICAgICB2LmxvbgogICAgICAgICAgICApCiAgICAgICAgICApCiAgICAgICAgKTsKCiAgICAvKiBBIDIwMC1hcyB2w6FsYXN6IMO2bm1hZ8OhYmFuIG5lbSBqZWxlbnQgw6lydGVsbWV6aGV0xZEgasOhcm3FsXJla29yZG90LiAqLwogICAgbG9nTGluZSgKICAgICAgIkZVVMOBUiBwYXJzZXI6ICIgKwogICAgICBub3JtYWxpemVkLmxlbmd0aC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSArCiAgICAgICIgdmFsw7NkaSByZWtvcmQuIgogICAgKTsKCgogICAgZnV0YXJWZWhpY2xlQ2FjaGUgPQogICAgICBuZXcgTWFwKCk7CgoKICAgIGZvcigKICAgICAgY29uc3QgZnYgb2Ygbm9ybWFsaXplZAogICAgKXsKCiAgICAgIGNvbnN0IGtleSA9CiAgICAgICAgZnYudmVoaWNsZUlkIHx8CiAgICAgICAgKAogICAgICAgICAgZnYudHJpcElkICsKICAgICAgICAgICJ8IiArCiAgICAgICAgICBmdi5yb3V0ZUlkCiAgICAgICAgKTsKCgogICAgICBpZihrZXkpewoKICAgICAgICBmdXRhclZlaGljbGVDYWNoZS5zZXQoCiAgICAgICAgICBrZXksCiAgICAgICAgICBmdgogICAgICAgICk7CgogICAgICB9CgogICAgfQoKCiAgICBsZXQgbWF0Y2hlZCA9CiAgICAgIDA7CgoKICAgIGZvcigKICAgICAgY29uc3QgZnYgb2Ygbm9ybWFsaXplZAogICAgKXsKCiAgICAgIGNvbnN0IHRhcmdldCA9CiAgICAgICAgbWF0Y2hGdXRhclRvVmVoaWNsZSgKICAgICAgICAgIGZ2CiAgICAgICAgKTsKCgogICAgICBpZighdGFyZ2V0KXsKICAgICAgICBjb250aW51ZTsKICAgICAgfQoKCiAgICAgIHRhcmdldC5mdXRhck1hdGNoZWQgPQogICAgICAgIHRydWU7CgoKICAgICAgdGFyZ2V0LmZ1dGFyTGFiZWwgPQogICAgICAgIGZ2LmxhYmVsIHx8CiAgICAgICAgbnVsbDsKCgogICAgICBpZigKICAgICAgICBmdi5saWNlbnNlUGxhdGUKICAgICAgKXsKCiAgICAgICAgdGFyZ2V0LmxpY2Vuc2VQbGF0ZSA9CiAgICAgICAgICBmdi5saWNlbnNlUGxhdGU7CgogICAgICB9CgoKICAgICAgLyoKICAgICAgICBGT1JHQUxNSSBjc2FrIGV4cGxpY2l0CiAgICAgICAgdmFsw7NkaSBtZXrFkWLFkWwuCiAgICAgICovCgogICAgICBpZigKICAgICAgICBmdi5mb3JnYWxtaQogICAgICApewoKICAgICAgICB0YXJnZXQuZm9yZ2FsbWkgPQogICAgICAgICAgZnYuZm9yZ2FsbWk7CgogICAgICB9CgoKICAgICAgLyoKICAgICAgICBCS0sgRk9SREEgPSBOSU5DUyBBREFULgogICAgICAqLwoKICAgICAgdGFyZ2V0LmZvcmRhID0KICAgICAgICBudWxsOwoKCiAgICAgIGlmKAogICAgICAgIGZ2LnZlaGljbGVUeXBlCiAgICAgICl7CgogICAgICAgIHRhcmdldC52ZWhpY2xlVHlwZSA9CiAgICAgICAgICBmdi52ZWhpY2xlVHlwZTsKCiAgICAgIH0KCgogICAgICBpZigKICAgICAgICBmdi5ibG9ja0lkCiAgICAgICl7CgogICAgICAgIHRhcmdldC5ibG9ja0lkID0KICAgICAgICAgIGZ2LmJsb2NrSWQ7CgogICAgICB9CgoKICAgICAgaWYoCiAgICAgICAgZnYuYmxvY2tWZWhpY2xlTnVtYmVyCiAgICAgICl7CgogICAgICAgIHRhcmdldC5ibG9ja1ZlaGljbGVOdW1iZXIgPQogICAgICAgICAgZnYuYmxvY2tWZWhpY2xlTnVtYmVyOwoKICAgICAgfQoKCiAgICAgIGlmKAogICAgICAgIGZ2Lmxvd0Zsb29yICE9PSBudWxsICYmCiAgICAgICAgZnYubG93Rmxvb3IgIT09IHVuZGVmaW5lZAogICAgICApewoKICAgICAgICB0YXJnZXQubG93Rmxvb3IgPQogICAgICAgICAgZnYubG93Rmxvb3I7CgogICAgICB9CgoKICAgICAgaWYoCiAgICAgICAgIU51bWJlci5pc0Zpbml0ZSgKICAgICAgICAgIHRhcmdldC5sYXQKICAgICAgICApICYmCiAgICAgICAgTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgZnYubGF0CiAgICAgICAgKSAmJgogICAgICAgIE51bWJlci5pc0Zpbml0ZSgKICAgICAgICAgIGZ2LmxvbgogICAgICAgICkKICAgICAgKXsKCiAgICAgICAgdGFyZ2V0LmxhdCA9CiAgICAgICAgICBmdi5sYXQ7CgogICAgICAgIHRhcmdldC5sb24gPQogICAgICAgICAgZnYubG9uOwoKICAgICAgfQoKCiAgICAgIGlmKAogICAgICAgICFOdW1iZXIuaXNGaW5pdGUoCiAgICAgICAgICB0YXJnZXQuc3BlZWRLbWgKICAgICAgICApICYmCiAgICAgICAgTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgZnYuc3BlZWRLbWgKICAgICAgICApCiAgICAgICl7CgogICAgICAgIHRhcmdldC5zcGVlZEttaCA9CiAgICAgICAgICBmdi5zcGVlZEttaDsKCiAgICAgIH0KCgogICAgICBpZigKICAgICAgICAhTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgdGFyZ2V0LmJlYXJpbmcKICAgICAgICApICYmCiAgICAgICAgTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgZnYuYmVhcmluZwogICAgICAgICkKICAgICAgKXsKCiAgICAgICAgdGFyZ2V0LmJlYXJpbmcgPQogICAgICAgICAgZnYuYmVhcmluZzsKCiAgICAgIH0KCgogICAgICBpZigKICAgICAgICAhdGFyZ2V0LnN0b3BJZCAmJgogICAgICAgIGZ2LnN0b3BJZAogICAgICApewoKICAgICAgICB0YXJnZXQuc3RvcElkID0KICAgICAgICAgIGZ2LnN0b3BJZDsKCiAgICAgIH0KCgogICAgICBpZigKICAgICAgICAhTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgdGFyZ2V0LnN0b3BTZXF1ZW5jZQogICAgICAgICkgJiYKICAgICAgICBOdW1iZXIuaXNGaW5pdGUoCiAgICAgICAgICBmdi5zdG9wU2VxdWVuY2UKICAgICAgICApCiAgICAgICl7CgogICAgICAgIHRhcmdldC5zdG9wU2VxdWVuY2UgPQogICAgICAgICAgZnYuc3RvcFNlcXVlbmNlOwoKICAgICAgfQoKCiAgICAgIGlmKHRhcmdldC5yb3V0ZUlkKXsKCiAgICAgICAgdGFyZ2V0LnJvdXRlU2hvcnROYW1lID0KICAgICAgICAgIGd0ZnNSb3V0ZXMuZ2V0KAogICAgICAgICAgICBTdHJpbmcoCiAgICAgICAgICAgICAgdGFyZ2V0LnJvdXRlSWQKICAgICAgICAgICAgKQogICAgICAgICAgKSB8fAogICAgICAgICAgdGFyZ2V0LnJvdXRlU2hvcnROYW1lIHx8CiAgICAgICAgICAiIjsKCiAgICAgIH0KCgogICAgICBtYXRjaGVkKys7CgogICAgfQoKCiAgICAkKCJmdXRhckNvdW50IikudGV4dENvbnRlbnQgPQogICAgICBub3JtYWxpemVkLmxlbmd0aAogICAgICAgIC50b0xvY2FsZVN0cmluZygKICAgICAgICAgICJodS1IVSIKICAgICAgICApOwoKCiAgICAkKCJmdXRhck1hdGNoZWQiKS50ZXh0Q29udGVudCA9CiAgICAgIG1hdGNoZWQKICAgICAgICAudG9Mb2NhbGVTdHJpbmcoCiAgICAgICAgICAiaHUtSFUiCiAgICAgICAgKTsKCgogICAgc2V0QmFkZ2UoCiAgICAgICJmdXRhckJhZGdlIiwKICAgICAgIkZVVMOBUjogT0sgKCIgKwogICAgICBub3JtYWxpemVkLmxlbmd0aCArCiAgICAgICIpIiwKICAgICAgIm9rIgogICAgKTsKCgogICAgbGFzdEZ1dGFyRmV0Y2hPSyA9CiAgICAgIHRydWU7CgoKICAgIC8qCiAgICAgIEZVVMOBUiBmYWxsYmFjayBjc2FrIGFra29yCiAgICAgIGhveiBsw6l0cmUgw7pqIHJla29yZG90LAogICAgICBoYSBhIEdURlMtUlQgbmVtIG3FsWvDtmRpay4KCiAgICAgIEV6ZWsgaXMgdmFsw7NkaSBGVVTDgVIgcmVrb3Jkb2suCiAgICAqLwoKICAgIGlmKAogICAgICBmYWxsYmFja01vZGUgJiYKICAgICAgIWxhc3RWZWhpY2xlRmV0Y2hPSwogICAgKXsKCiAgICAgIGNvbnN0IGtub3duID0KICAgICAgICBuZXcgU2V0KAogICAgICAgICAgdmVoaWNsZURhdGEubWFwKAogICAgICAgICAgICB2ID0+CiAgICAgICAgICAgIG5vcm1hbGl6ZUlkKAogICAgICAgICAgICAgIHYudmVoaWNsZUlkCiAgICAgICAgICAgICkKICAgICAgICAgICkKICAgICAgICApOwoKCiAgICAgIGZvcigKICAgICAgICBjb25zdCBmdiBvZiBub3JtYWxpemVkCiAgICAgICl7CgogICAgICAgIGlmKAogICAgICAgICAgIU51bWJlci5pc0Zpbml0ZSgKICAgICAgICAgICAgZnYubGF0CiAgICAgICAgICApIHx8CiAgICAgICAgICAhTnVtYmVyLmlzRmluaXRlKAogICAgICAgICAgICBmdi5sb24KICAgICAgICAgICkKICAgICAgICApewogICAgICAgICAgY29udGludWU7CiAgICAgICAgfQoKCiAgICAgICAgaWYoCiAgICAgICAgICBmdi52ZWhpY2xlSWQgJiYKICAgICAgICAgIGtub3duLmhhcygKICAgICAgICAgICAgbm9ybWFsaXplSWQoCiAgICAgICAgICAgICAgZnYudmVoaWNsZUlkCiAgICAgICAgICAgICkKICAgICAgICAgICkKICAgICAgICApewogICAgICAgICAgY29udGludWU7CiAgICAgICAgfQoKCiAgICAgICAgY29uc3QgaXRlbSA9IHsKCiAgICAgICAgICBzb3VyY2U6CiAgICAgICAgICAgICJCS0sgRlVUw4FSIiwKCiAgICAgICAgICBwcm92aWRlcjoKICAgICAgICAgICAgIkJLSyIsCgogICAgICAgICAgdmVoaWNsZUlkOgogICAgICAgICAgICBmdi52ZWhpY2xlSWQsCgogICAgICAgICAgbGFiZWw6CiAgICAgICAgICAgIGZ2LmxhYmVsLAoKICAgICAgICAgIGxpY2Vuc2VQbGF0ZToKICAgICAgICAgICAgZnYubGljZW5zZVBsYXRlLAoKICAgICAgICAgIHJvdXRlSWQ6CiAgICAgICAgICAgIGZ2LnJvdXRlSWQsCgogICAgICAgICAgcm91dGVTaG9ydE5hbWU6CiAgICAgICAgICAgIGd0ZnNSb3V0ZXMuZ2V0KAogICAgICAgICAgICAgIFN0cmluZygKICAgICAgICAgICAgICAgIGZ2LnJvdXRlSWQKICAgICAgICAgICAgICApCiAgICAgICAgICAgICkgfHwgIiIsCgogICAgICAgICAgdHJpcElkOgogICAgICAgICAgICBmdi50cmlwSWQsCgogICAgICAgICAgZGlyZWN0aW9uSWQ6CiAgICAgICAgICAgICIiLAoKICAgICAgICAgIHN0b3BJZDoKICAgICAgICAgICAgZnYuc3RvcElkLAoKICAgICAgICAgIHN0b3BTZXF1ZW5jZToKICAgICAgICAgICAgZnYuc3RvcFNlcXVlbmNlLAoKICAgICAgICAgIGxhdDoKICAgICAgICAgICAgZnYubGF0LAoKICAgICAgICAgIGxvbjoKICAgICAgICAgICAgZnYubG9uLAoKICAgICAgICAgIHNwZWVkS21oOgogICAgICAgICAgICBmdi5zcGVlZEttaCwKCiAgICAgICAgICBiZWFyaW5nOgogICAgICAgICAgICBmdi5iZWFyaW5nLAoKICAgICAgICAgIGRlbGF5U2Vjb25kczoKICAgICAgICAgICAgbnVsbCwKCiAgICAgICAgICBmb3JnYWxtaToKICAgICAgICAgICAgZnYuZm9yZ2FsbWksCgogICAgICAgICAgZm9yZGE6CiAgICAgICAgICAgIG51bGwsCgogICAgICAgICAgdmVoaWNsZVR5cGU6CiAgICAgICAgICAgIGZ2LnZlaGljbGVUeXBlLAoKICAgICAgICAgIGZ1dGFyTWF0Y2hlZDoKICAgICAgICAgICAgdHJ1ZSwKCiAgICAgICAgICBmdXRhckxhYmVsOgogICAgICAgICAgICBmdi5sYWJlbCB8fAogICAgICAgICAgICBudWxsLAoKICAgICAgICAgIG5lYXJlc3RTdG9wOgogICAgICAgICAgICBudWxsLAoKICAgICAgICAgIGdwc0Rpc3RhbmNlS206CiAgICAgICAgICAgIG51bGwsCgogICAgICAgICAgbWFya2VyOgogICAgICAgICAgICBudWxsCgogICAgICAgIH07CgoKICAgICAgICBpdGVtLm5lYXJlc3RTdG9wID0KICAgICAgICAgIGZpbmRTdG9wQnlJZCgKICAgICAgICAgICAgaXRlbS5zdG9wSWQKICAgICAgICAgICkgfHwKICAgICAgICAgIGZpbmROZWFyZXN0U3RvcCgKICAgICAgICAgICAgaXRlbS5sYXQsCiAgICAgICAgICAgIGl0ZW0ubG9uCiAgICAgICAgICApOwoKCiAgICAgICAgaXRlbS5ncHNEaXN0YW5jZUttID0KICAgICAgICAgIG15UG9zCiAgICAgICAgICAgID8KICAgICAgICAgICAgZGlzdGFuY2VLbSgKICAgICAgICAgICAgICBteVBvcywKICAgICAgICAgICAgICBpdGVtCiAgICAgICAgICAgICkKICAgICAgICAgICAgOgogICAgICAgICAgICBudWxsOwoKCiAgICAgICAgdmVoaWNsZURhdGEucHVzaCgKICAgICAgICAgIGl0ZW0KICAgICAgICApOwoKCiAgICAgICAgaWYoCiAgICAgICAgICBpdGVtLnZlaGljbGVJZAogICAgICAgICl7CgogICAgICAgICAga25vd24uYWRkKAogICAgICAgICAgICBub3JtYWxpemVJZCgKICAgICAgICAgICAgICBpdGVtLnZlaGljbGVJZAogICAgICAgICAgICApCiAgICAgICAgICApOwoKICAgICAgICB9CgogICAgICB9CgoKICAgICAgJCgidmVoaWNsZUNvdW50IikudGV4dENvbnRlbnQgPQogICAgICAgIHZlaGljbGVEYXRhLmxlbmd0aAogICAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgICAiaHUtSFUiCiAgICAgICAgICApOwoKICAgIH0KCgogICAgbG9nTGluZSgKICAgICAgIkZVVMOBUiBqw6FybcWxIEFQSSBPSzogIiArCiAgICAgIG5vcm1hbGl6ZWQubGVuZ3RoCiAgICAgICAgLnRvTG9jYWxlU3RyaW5nKAogICAgICAgICAgImh1LUhVIgogICAgICAgICkgKwogICAgICAiIHJla29yZCwgIiArCiAgICAgIG1hdGNoZWQKICAgICAgICAudG9Mb2NhbGVTdHJpbmcoCiAgICAgICAgICAiaHUtSFUiCiAgICAgICAgKSArCiAgICAgICIgaWxsZXN6dMOpcy4iCiAgICApOwoKCiAgICBzYWZlUmVuZGVyQWxsKCJGVVTDgVIiKTsKICAgIHdpbmRvdy5fX0FUVElMQV9GVVRBUl9CVVNZX18gPSBmYWxzZTsKICAgIHdpbmRvdy5fX0FUVElMQV9GVVRBUl9MSU1JVF9MT0dHRURfXyA9IGZhbHNlOwogICAgd2luZG93Ll9fQVRUSUxBX0ZVVEFSX0JMT0NLRURfVU5USUxfXyA9IDA7CiAgICByZXR1cm4gdHJ1ZTsKCgogIH1jYXRjaChlcnIpewogICAgd2luZG93Ll9fQVRUSUxBX0ZVVEFSX0JVU1lfXyA9IGZhbHNlOwogICAgY29uc3QgZnV0YXJFcnJvclRleHQgPSBTdHJpbmcoZXJyPy5tZXNzYWdlIHx8IGVyciB8fCAiIik7CiAgICBpZigvTElNSVRfRVhDRUVERUR8QVBJIGxpbWl0IGV4Y2VlZGVkfEhUVFBccyo0MDAvaS50ZXN0KGZ1dGFyRXJyb3JUZXh0KSl7CiAgICAgIC8vIEEgc3plcnZlciBsaW1pdGplIHV0w6FuIDE1IHBlcmNpZyBuZW0gcHLDs2LDoWxrb3p1bmsgw7pqcmEuCiAgICAgIHdpbmRvdy5fX0FUVElMQV9GVVRBUl9CTE9DS0VEX1VOVElMX18gPSBEYXRlLm5vdygpICsgMTUgKiA2MCAqIDEwMDA7CiAgICAgIHdpbmRvdy5fX0FUVElMQV9GVVRBUl9MSU1JVF9MT0dHRURfXyA9IGZhbHNlOwogICAgICBjb25zdCBodHRwRWwgPSAkKCJmdXRhckh0dHAiKTsKICAgICAgaWYoaHR0cEVsKSBodHRwRWwudGV4dENvbnRlbnQgPSAiTElNSVRfRVhDRUVERUQg4oCTIDE1IHBlcmMgc3rDvG5ldCI7CiAgICAgIGxvZ0xpbmUoIkZVVMOBUiBBUEktbGltaXQgw6lzemxlbHZlIChIVFRQIDQwMC9MSU1JVF9FWENFRURFRCkuIEF1dG9tYXRpa3VzIMO6anJhcHLDs2LDoWzDoXMgdGlsdHZhIDE1IHBlcmNyZS4iKTsKICAgIH0KICAgIGxhc3RGdXRhckZldGNoT0sgPQogICAgICBmYWxzZTsKCgogICAgc2V0QmFkZ2UoCiAgICAgICJmdXRhckJhZGdlIiwKICAgICAgIkZVVMOBUjogSElCQSIsCiAgICAgICJlcnIiCiAgICApOwoKCiAgICAkKCJmdXRhckh0dHAiKS50ZXh0Q29udGVudCA9CiAgICAgICJISUJBIjsKCgogICAgbG9nTGluZSgKICAgICAgIkZVVMOBUiBBUEkgSElCQTogIiArCiAgICAgICgKICAgICAgICBlcnI/Lm1lc3NhZ2UgfHwKICAgICAgICBlcnIKICAgICAgKQogICAgKTsKCgogICAgcmV0dXJuIGZhbHNlOwoKICB9Cgp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEdQUwogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIHN0YXJ0R1BTKCl7CgogIGlmKAogICAgIW5hdmlnYXRvci5nZW9sb2NhdGlvbgogICl7CgogICAgc2V0QmFkZ2UoCiAgICAgICJncHNCYWRnZSIsCiAgICAgICJHUFM6IE5FTSBUw4FNT0dBVE9UVCIsCiAgICAgICJlcnIiCiAgICApOwoKCiAgICBsb2dMaW5lKAogICAgICAiQSBiw7ZuZ8Opc3rFkSBuZW0gdMOhbW9nYXQgZ2VvbG9jYXRpb250LiIKICAgICk7CgoKICAgIHJldHVybjsKCiAgfQoKCiAgaWYoCiAgICBncHNXYXRjaElkICE9PSBudWxsCiAgKXsKCiAgICBuYXZpZ2F0b3IuZ2VvbG9jYXRpb24KICAgICAgLmNsZWFyV2F0Y2goCiAgICAgICAgZ3BzV2F0Y2hJZAogICAgICApOwoKICB9CgoKICBzZXRCYWRnZSgKICAgICJncHNCYWRnZSIsCiAgICAiR1BTOiBLRVJFU8OJUy4uLiIsCiAgICAid2FybiIKICApOwoKCiAgZ3BzV2F0Y2hJZCA9CiAgICBuYXZpZ2F0b3IuZ2VvbG9jYXRpb24KICAgICAgLndhdGNoUG9zaXRpb24oCgogICAgICAgIHVwZGF0ZUdQUywKCiAgICAgICAgZXJyPT57CgogICAgICAgICAgc2V0QmFkZ2UoCiAgICAgICAgICAgICJncHNCYWRnZSIsCiAgICAgICAgICAgICJHUFM6IEhJQkEiLAogICAgICAgICAgICAiZXJyIgogICAgICAgICAgKTsKCgogICAgICAgICAgY29uc3QgZ3BzUmVhc29uID0KICAgICAgICAgICAgZXJyPy5jb2RlID09PSAxCiAgICAgICAgICAgICAgPyAiR1BTLWhvenrDoWbDqXLDqXMgbWVndGFnYWR2YSAvIGEgZG9rdW1lbnR1bSBuZW0ga2Fwb3R0IGdlb2xvY2F0aW9uIGVuZ2Vkw6lseXQuIgogICAgICAgICAgICAgIDogZXJyPy5jb2RlID09PSAyCiAgICAgICAgICAgICAgICA/ICJHUFMtaGVseXpldCBuZW0gw6FsbCByZW5kZWxrZXrDqXNyZS4iCiAgICAgICAgICAgICAgICA6IGVycj8uY29kZSA9PT0gMwogICAgICAgICAgICAgICAgICA/ICJHUFMtaWTFkXTDumxsw6lww6lzLiIKICAgICAgICAgICAgICAgICAgOiAoZXJyPy5tZXNzYWdlIHx8ICJpc21lcmV0bGVuIik7CgogICAgICAgICAgbG9nTGluZSgKICAgICAgICAgICAgIkdQUyBISUJBOiAiICsKICAgICAgICAgICAgZ3BzUmVhc29uCiAgICAgICAgICApOwoKICAgICAgICB9LAoKICAgICAgICB7CgogICAgICAgICAgZW5hYmxlSGlnaEFjY3VyYWN5OgogICAgICAgICAgICB0cnVlLAoKICAgICAgICAgIG1heGltdW1BZ2U6CiAgICAgICAgICAgIDUwMDAsCgogICAgICAgICAgdGltZW91dDoKICAgICAgICAgICAgMTUwMDAKCiAgICAgICAgfQoKICAgICAgKTsKCgogIGxvZ0xpbmUoCiAgICAiR1BTIGZpZ3llbMOpcyBlbGluZMOtdHZhLiIKICApOwoKfQoKCmZ1bmN0aW9uIHVwZGF0ZUdQUygKICBwb3NpdGlvbgopewoKICBjb25zdCBjID0KICAgIHBvc2l0aW9uLmNvb3JkczsKCgogIG15UG9zID0gewoKICAgIGxhdDoKICAgICAgTnVtYmVyKAogICAgICAgIGMubGF0aXR1ZGUKICAgICAgKSwKCiAgICBsb246CiAgICAgIE51bWJlcigKICAgICAgICBjLmxvbmdpdHVkZQogICAgICApLAoKICAgIGFjY3VyYWN5OgogICAgICBOdW1iZXIoCiAgICAgICAgYy5hY2N1cmFjeQogICAgICApCgogIH07CgoKICAkKCJncHNMYXQiKS50ZXh0Q29udGVudCA9CiAgICBteVBvcy5sYXQudG9GaXhlZCg4KTsKCgogICQoImdwc0xvbiIpLnRleHRDb250ZW50ID0KICAgIG15UG9zLmxvbi50b0ZpeGVkKDgpOwoKCiAgJCgiZ3BzQWNjIikudGV4dENvbnRlbnQgPQogICAgTnVtYmVyLmlzRmluaXRlKAogICAgICBteVBvcy5hY2N1cmFjeQogICAgKQogICAgICA/CiAgICAgIE1hdGgucm91bmQoCiAgICAgICAgbXlQb3MuYWNjdXJhY3kKICAgICAgKSArCiAgICAgICIgbSIKICAgICAgOgogICAgICAiTklOQ1MgQURBVCI7CgoKICBzZXRCYWRnZSgKICAgICJncHNCYWRnZSIsCiAgICAiR1BTOiBPSyIsCiAgICAib2siCiAgKTsKCgogIGlmKCFteUdwc1JhZGl1c0NpcmNsZSl7CiAgICBteUdwc1JhZGl1c0NpcmNsZT1MLmNpcmNsZShbbXlQb3MubGF0LG15UG9zLmxvbl0sewogICAgICByYWRpdXM6MjAwMCwKICAgICAgY29sb3I6IiM1NWFhZmYiLAogICAgICB3ZWlnaHQ6MiwKICAgICAgZGFzaEFycmF5OiI4IDciLAogICAgICBmaWxsQ29sb3I6IiM1NWFhZmYiLAogICAgICBmaWxsT3BhY2l0eTowLjAzNSwKICAgICAgaW50ZXJhY3RpdmU6ZmFsc2UKICAgIH0pLmFkZFRvKG1hcCk7CiAgfWVsc2V7CiAgICBteUdwc1JhZGl1c0NpcmNsZS5zZXRMYXRMbmcoW215UG9zLmxhdCxteVBvcy5sb25dKTsKICB9CgogIC8qIEVsc8WRIHZhbMOzZGkgR1BTLWZpeG7DqWwgYXpvbm5hbCBhIGhlbHl6ZXRyZSBueWl0anVrIGEgdMOpcmvDqXBldCwgMiBrbS1lcyBrw7ZycmVsLiAqLwogIGlmKCF3aW5kb3cuX2F0dGlsYUdwc01hcENlbnRlcmVkKXsKICAgIHdpbmRvdy5fYXR0aWxhR3BzTWFwQ2VudGVyZWQ9dHJ1ZTsKICAgIG1hcC5zZXRWaWV3KFtteVBvcy5sYXQsbXlQb3MubG9uXSwxMyx7YW5pbWF0ZTpmYWxzZX0pOwogICAgdHJ5eyBtYXAuZml0Qm91bmRzKG15R3BzUmFkaXVzQ2lyY2xlLmdldEJvdW5kcygpLHtwYWRkaW5nOlsyMCwyMF0sYW5pbWF0ZTpmYWxzZX0pOyB9Y2F0Y2goZSl7fQogIH0KCiAgaWYoIW15TWFya2VyKXsKCiAgICBteU1hcmtlciA9CiAgICAgIEwuY2lyY2xlTWFya2VyKAogICAgICAgIFsKICAgICAgICAgIG15UG9zLmxhdCwKICAgICAgICAgIG15UG9zLmxvbgogICAgICAgIF0sCiAgICAgICAgewoKICAgICAgICAgIHJhZGl1czo4LAoKICAgICAgICAgIGNvbG9yOiIjZmZmZmZmIiwKCiAgICAgICAgICB3ZWlnaHQ6MiwKCiAgICAgICAgICBmaWxsQ29sb3I6IiMwMGQ0ZmYiLAoKICAgICAgICAgIGZpbGxPcGFjaXR5OjAuOTUKCiAgICAgICAgfQogICAgICApCiAgICAgIC5hZGRUbyhtYXApOwoKCiAgICBteU1hcmtlci5iaW5kUG9wdXAoCiAgICAgICJTQUrDgVQgR1BTIgogICAgKTsKCgogIH1lbHNlewoKICAgIG15TWFya2VyLnNldExhdExuZygKICAgICAgWwogICAgICAgIG15UG9zLmxhdCwKICAgICAgICBteVBvcy5sb24KICAgICAgXQogICAgKTsKCiAgfQoKCiAgY29uc3QgbmVhcmVzdCA9CiAgICBmaW5kTmVhcmVzdFN0b3AoCiAgICAgIG15UG9zLmxhdCwKICAgICAgbXlQb3MubG9uCiAgICApOwoKCiAgJCgiZ3BzTmVhcmVzdCIpLnRleHRDb250ZW50ID0KICAgIG5lYXJlc3QKICAgICAgPwogICAgICBuZWFyZXN0Lm5hbWUgKwogICAgICAiICgiICsKICAgICAgbVRleHQoCiAgICAgICAgbmVhcmVzdC5kaXN0YW5jZU0KICAgICAgKSArCiAgICAgICIpIgogICAgICA6CiAgICAgICJOSU5DUyBBREFUIjsKCgogIHVwZGF0ZVZlaGljbGVEaXN0YW5jZXMoKTsKCiAgcmVuZGVyVmVoaWNsZXMoKTsKCiAgcmVmcmVzaE1hcmtlcnMoKTsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgSsOBUk3FsCBUw4FWT0xTw4FHT0sKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiB1cGRhdGVWZWhpY2xlRGlzdGFuY2VzKCl7CgogIGZvcigKICAgIGNvbnN0IGl0ZW0gb2YgdmVoaWNsZURhdGEKICApewoKICAgIGl0ZW0uZ3BzRGlzdGFuY2VLbSA9CiAgICAgIG15UG9zCiAgICAgICAgPwogICAgICAgIGRpc3RhbmNlS20oCiAgICAgICAgICBteVBvcywKICAgICAgICAgIGl0ZW0KICAgICAgICApCiAgICAgICAgOgogICAgICAgIG51bGw7CgoKICAgIGlmKAogICAgICBpdGVtLm5lYXJlc3RTdG9wICYmCiAgICAgIE51bWJlci5pc0Zpbml0ZShpdGVtLmxhdCkgJiYKICAgICAgTnVtYmVyLmlzRmluaXRlKGl0ZW0ubG9uKQogICAgKXsKCiAgICAgIGl0ZW0ubmVhcmVzdFN0b3AuZGlzdGFuY2VNID0KICAgICAgICBkaXN0YW5jZUttKAogICAgICAgICAgewogICAgICAgICAgICBsYXQ6aXRlbS5sYXQsCiAgICAgICAgICAgIGxvbjppdGVtLmxvbgogICAgICAgICAgfSwKICAgICAgICAgIGl0ZW0ubmVhcmVzdFN0b3AKICAgICAgICApICogMTAwMDsKCiAgICB9CgogIH0KCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgU1rFsFLDiVMKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiB2ZWhpY2xlU2VhcmNoVGV4dCgKICBpdGVtCil7CgogIHJldHVybiBbCgogICAgaXRlbS5yb3V0ZUlkLAoKICAgIGl0ZW0ucm91dGVTaG9ydE5hbWUsCgogICAgaXRlbS5sYWJlbCwKCiAgICBpdGVtLmZvcmRhLAoKICAgIGl0ZW0ubGljZW5zZVBsYXRlLAoKICAgIGl0ZW0uZm9yZ2FsbWksCgogICAgaXRlbS52ZWhpY2xlVHlwZSwKCiAgICBpdGVtLnZlaGljbGVJZCwKCiAgICBpdGVtLnRyaXBJZCwKCiAgICBpdGVtLnN0b3BJZCwKCiAgICBpdGVtLm5lYXJlc3RTdG9wPy5uYW1lLAoKICAgIGl0ZW0uc291cmNlLAoKICAgIGl0ZW0ucHJvdmlkZXIsCgogICAgaXRlbS5mdXRhckxhYmVsCgogIF0KICAuZmlsdGVyKAogICAgeCA9PgogICAgeCAhPT0gbnVsbCAmJgogICAgeCAhPT0gdW5kZWZpbmVkCiAgKQogIC5qb2luKCIgIikKICAudG9Mb3dlckNhc2UoKTsKCn0KCgpmdW5jdGlvbiBtYXRjaGVzRmlsdGVycygKICBpdGVtCil7CgogIGNvbnN0IHVuaXZlcnNhbCA9CiAgICBub3JtYWxpemUoCiAgICAgICQoInVuaXZlcnNhbFNlYXJjaCIpCiAgICAgICAgLnZhbHVlCiAgICApOwoKCiAgY29uc3Qgcm91dGUgPQogICAgbm9ybWFsaXplKAogICAgICAkKCJyb3V0ZVNlYXJjaCIpCiAgICAgICAgLnZhbHVlCiAgICApOwoKCiAgY29uc3QgcGxhdGUgPQogICAgbm9ybWFsaXplKAogICAgICAkKCJwbGF0ZVNlYXJjaCIpCiAgICAgICAgLnZhbHVlCiAgICApOwoKCiAgaWYodW5pdmVyc2FsKXsKCiAgICBpZigKICAgICAgIXZlaGljbGVTZWFyY2hUZXh0KAogICAgICAgIGl0ZW0KICAgICAgKS5pbmNsdWRlcygKICAgICAgICB1bml2ZXJzYWwKICAgICAgKQogICAgKXsKCiAgICAgIHJldHVybiBmYWxzZTsKCiAgICB9CgogIH0KCgogIGlmKHJvdXRlKXsKCiAgICBjb25zdCByMSA9CiAgICAgIG5vcm1hbGl6ZSgKICAgICAgICBpdGVtLnJvdXRlSWQKICAgICAgKTsKCgogICAgY29uc3QgcjIgPQogICAgICBub3JtYWxpemUoCiAgICAgICAgaXRlbS5yb3V0ZVNob3J0TmFtZQogICAgICApOwoKCiAgICBpZigKICAgICAgIXIxLmluY2x1ZGVzKHJvdXRlKSAmJgogICAgICAhcjIuaW5jbHVkZXMocm91dGUpCiAgICApewoKICAgICAgcmV0dXJuIGZhbHNlOwoKICAgIH0KCiAgfQoKCiAgaWYocGxhdGUpewoKICAgIGNvbnN0IHAxID0KICAgICAgbm9ybWFsaXplKAogICAgICAgIGl0ZW0ubGljZW5zZVBsYXRlCiAgICAgICk7CgoKICAgIGNvbnN0IHAyID0KICAgICAgbm9ybWFsaXplKAogICAgICAgIGl0ZW0uZm9yZ2FsbWkKICAgICAgKTsKCgogICAgaWYoCiAgICAgICFwMS5pbmNsdWRlcyhwbGF0ZSkgJiYKICAgICAgIXAyLmluY2x1ZGVzKHBsYXRlKQogICAgKXsKCiAgICAgIHJldHVybiBmYWxzZTsKCiAgICB9CgogIH0KCgogIGlmKHJlZ2lvbk1vZGUgPT09ICJvYnVkYSIpIHsKICAgIGNvbnN0IGxhdCA9IE51bWJlcihpdGVtLmxhdCk7CiAgICBjb25zdCBsb24gPSBOdW1iZXIoaXRlbS5sb24pOwogICAgaWYoIU51bWJlci5pc0Zpbml0ZShsYXQpIHx8ICFOdW1iZXIuaXNGaW5pdGUobG9uKSkgcmV0dXJuIGZhbHNlOwogICAgY29uc3QgZCA9IGRpc3RhbmNlS20oe2xhdCxsb259LHtsYXQ6T0JVREFfUkVHSU9OX0NFTlRFUi5sYXQsbG9uOk9CVURBX1JFR0lPTl9DRU5URVIubG9ufSk7CiAgICBpZighTnVtYmVyLmlzRmluaXRlKGQpIHx8IGQgPiBPQlVEQV9DT1ZFUkFHRV9SQURJVVNfS00pIHJldHVybiBmYWxzZTsKICB9CgogIGlmKAogICAgcmVnaW9uTW9kZSAhPT0gIm9idWRhIiAmJgogICAgTnVtYmVyLmlzRmluaXRlKAogICAgICByYWRpdXNNb2RlCiAgICApCiAgKXsKCiAgICBpZigKICAgICAgIU51bWJlci5pc0Zpbml0ZSgKICAgICAgICBpdGVtLmdwc0Rpc3RhbmNlS20KICAgICAgKQogICAgKXsKCiAgICAgIHJldHVybiBmYWxzZTsKCiAgICB9CgoKICAgIGlmKAogICAgICBpdGVtLmdwc0Rpc3RhbmNlS20gPgogICAgICByYWRpdXNNb2RlCiAgICApewoKICAgICAgcmV0dXJuIGZhbHNlOwoKICAgIH0KCiAgfQoKCiAgcmV0dXJuIHRydWU7Cgp9CgoKZnVuY3Rpb24gYXBwbHlGaWx0ZXJzKCl7CgogIGZvcigKICAgIGNvbnN0IGl0ZW0gb2YgdmVoaWNsZURhdGEKICApewoKICAgIGl0ZW0uX3Zpc2libGUgPQogICAgICBtYXRjaGVzRmlsdGVycygKICAgICAgICBpdGVtCiAgICAgICk7CgogIH0KCgogIHJlbmRlclZlaGljbGVzKCk7CgogIHJlZnJlc2hNYXJrZXJzKCk7Cgp9CgoKZnVuY3Rpb24gc2V0VmVoaWNsZVJlZ2lvbihtb2RlKXsKICByZWdpb25Nb2RlID0gbW9kZSA9PT0gIm9idWRhIiA/ICJvYnVkYSIgOiAiYWxsIjsKICBjb25zdCBvYnVkYUJ0biA9ICQoIm9idWRhUmVnaW9uQnRuIik7CiAgY29uc3QgYWxsQnRuID0gJCgiYWxsQnVkYXBlc3RSZWdpb25CdG4iKTsKICBpZihvYnVkYUJ0bikgb2J1ZGFCdG4uY2xhc3NMaXN0LnRvZ2dsZSgiYWN0aXZlIiwgcmVnaW9uTW9kZSA9PT0gIm9idWRhIik7CiAgaWYoYWxsQnRuKSBhbGxCdG4uY2xhc3NMaXN0LnRvZ2dsZSgiYWN0aXZlIiwgcmVnaW9uTW9kZSA9PT0gImFsbCIpOwogIGlmKG1hcCAmJiByZWdpb25Nb2RlID09PSAib2J1ZGEiKSB7CiAgICBtYXAuc2V0VmlldyhbT0JVREFfUkVHSU9OX0NFTlRFUi5sYXQsIE9CVURBX1JFR0lPTl9DRU5URVIubG9uXSwgMTIsIHthbmltYXRlOnRydWV9KTsKICAgIGlmKCFvYnVkYUNvdmVyYWdlQ2lyY2xlKSB7CiAgICAgIG9idWRhQ292ZXJhZ2VDaXJjbGUgPSBMLmNpcmNsZShbT0JVREFfUkVHSU9OX0NFTlRFUi5sYXQsIE9CVURBX1JFR0lPTl9DRU5URVIubG9uXSwgewogICAgICAgIHJhZGl1czogT0JVREFfQ09WRVJBR0VfUkFESVVTX0tNICogMTAwMCwgY29sb3I6IiMzNmI3ZmYiLCB3ZWlnaHQ6MiwgZGFzaEFycmF5OiI3IDYiLCBmaWxsQ29sb3I6IiMzNmI3ZmYiLCBmaWxsT3BhY2l0eTowLjA2LCBpbnRlcmFjdGl2ZTpmYWxzZQogICAgICB9KS5hZGRUbyhtYXApOwogICAgfSBlbHNlIHsgb2J1ZGFDb3ZlcmFnZUNpcmNsZS5hZGRUbyhtYXApOyB9CiAgICBjb25zdCBub3RlID0gJCgicmVnaW9uU2VhcmNoTm90ZSIpOwogICAgaWYobm90ZSkgbm90ZS50ZXh0Q29udGVudCA9ICJJSUkuIGtlcsO8bGV0IHTDqXJzw6lnaSBrZXJlc8OpcyBha3TDrXY6IGEgR1BTLXTFkWwgZsO8Z2dldGxlbiwgNyBrbS1lcyDDk2J1ZGEta8O2enBvbnTDuiBsZWZlZMWRIGvDtnJiZW4gbMOpdsWRIGrDoXJtxbF2ZWsuIEEga8O2ciBhIHRlbGplcyBrZXLDvGxldCBsZWZlZMOpc8OpcmUgc3pvbGfDoWzDsyBrw7Z6ZWzDrXTDqXMsIGEga2Vyw7xsZXRoYXTDoXJvbiBrw612w7xsaSBqw6FybcWxdmVrZXQgaXMgdGFydGFsbWF6aGF0LiI7CiAgfSBlbHNlIHsKICAgIGlmKG9idWRhQ292ZXJhZ2VDaXJjbGUgJiYgbWFwKSBtYXAucmVtb3ZlTGF5ZXIob2J1ZGFDb3ZlcmFnZUNpcmNsZSk7CiAgICBjb25zdCBub3RlID0gJCgicmVnaW9uU2VhcmNoTm90ZSIpOwogICAgaWYobm90ZSkgbm90ZS50ZXh0Q29udGVudCA9ICJUZWxqZXMgZmVlZCBtw7NkOiBhIHRlcsO8bGV0aSBzesWxcsWRIGtpa2FwY3NvbHZhLiBBIGrDoXJtxbF2ZWsgbWVnamVsZW7DrXTDqXPDqXQgYSB0w7ZiYmkga2VyZXPDqXNpIGZlbHTDqXRlbCDDqXMgYSBHUFMtc3Vnw6FyIHN6xbFyaGV0aS4iOwogIH0KICBhcHBseUZpbHRlcnMoKTsKfQoKZnVuY3Rpb24gc2V0UmFkaXVzKAogIG1vZGUKKXsKICBpZihyZWdpb25Nb2RlID09PSAib2J1ZGEiKSBzZXRWZWhpY2xlUmVnaW9uKCJhbGwiKTsKCiAgcmFkaXVzTW9kZSA9CiAgICBtb2RlOwoKCiAgaWYoJCgib2J1ZGFSZWdpb25CdG4iKSkgJCgib2J1ZGFSZWdpb25CdG4iKS5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsICgpPT5zZXRWZWhpY2xlUmVnaW9uKCJvYnVkYSIpKTsKICBpZigkKCJhbGxCdWRhcGVzdFJlZ2lvbkJ0biIpKSAkKCJhbGxCdWRhcGVzdFJlZ2lvbkJ0biIpLmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIiwgKCk9PnNldFZlaGljbGVSZWdpb24oImFsbCIpKTsKCiAgZG9jdW1lbnQKICAgIC5xdWVyeVNlbGVjdG9yQWxsKAogICAgICAiLnJhZGl1c0dyaWQgYnV0dG9uIgogICAgKQogICAgLmZvckVhY2goCiAgICAgIGJ0bj0+ewoKICAgICAgICBjb25zdCB2ID0KICAgICAgICAgIGJ0bi5kYXRhc2V0LnJhZGl1czsKCgogICAgICAgIGNvbnN0IGFjdGl2ZSA9CiAgICAgICAgICAoCiAgICAgICAgICAgIHYgPT09ICJhbGwiICYmCiAgICAgICAgICAgIG1vZGUgPT09IEluZmluaXR5CiAgICAgICAgICApIHx8CiAgICAgICAgICBOdW1iZXIodikgPT09IG1vZGU7CgoKICAgICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgKICAgICAgICAgICJhY3RpdmUiLAogICAgICAgICAgYWN0aXZlCiAgICAgICAgKTsKCiAgICAgIH0KICAgICk7CgoKICBpZigKICAgIE51bWJlci5pc0Zpbml0ZShtb2RlKSAmJgogICAgIW15UG9zCiAgKXsKCiAgICBsb2dMaW5lKAogICAgICAiQSAiICsKICAgICAgbW9kZSArCiAgICAgICIga20tZXMgR1BTLXN6xbFyw6lzaGV6IGVsxZFiYiBHUFMtaGVseXpldCBzesO8a3PDqWdlcy4iCiAgICApOwoKICB9CgoKICBhcHBseUZpbHRlcnMoKTsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgSsOBUkFUIE1FR0pFTEVOw41Uw4lTCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gcm91dGVEaXNwbGF5KAogIGl0ZW0KKXsKCiAgY29uc3QgZ3RmcyA9CiAgICB2YWwoCiAgICAgIGl0ZW0ucm91dGVJZAogICAgKTsKCgogIGNvbnN0IHBhc3NlbmdlciA9CiAgICB2YWwoCiAgICAgIGl0ZW0ucm91dGVTaG9ydE5hbWUKICAgICk7CgoKICByZXR1cm4gKAogICAgIkdURlM6ICIgKwogICAgZ3RmcyArCiAgICAiIHwgVVRBUzogIiArCiAgICBwYXNzZW5nZXIKICApOwoKfQoKCmZ1bmN0aW9uIHN0b3BEaXNwbGF5KAogIGl0ZW0KKXsKCiAgaWYoCiAgICAhaXRlbS5uZWFyZXN0U3RvcAogICl7CgogICAgcmV0dXJuICJOSU5DUyBBREFUIjsKCiAgfQoKCiAgcmV0dXJuICgKCiAgICB2YWwoCiAgICAgIGl0ZW0ubmVhcmVzdFN0b3AubmFtZQogICAgKSArCgogICAgIiB8IEdURlM6ICIgKwoKICAgIHZhbCgKICAgICAgaXRlbS5uZWFyZXN0U3RvcC5pZAogICAgKSArCgogICAgIiB8ICIgKwoKICAgIG1UZXh0KAogICAgICBpdGVtLm5lYXJlc3RTdG9wLmRpc3RhbmNlTQogICAgKQoKICApOwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBGT1JEQQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIGZvcmREaXNwbGF5KAogIGl0ZW0KKXsKCiAgLyoKICAgIEZPUkRBIGNzYWsgSMOJViAvIE3DgVYgZXNldMOpbi4KCiAgICBBIGplbGVubGVnaSBidWlsZCBCS0stb25seSwKICAgIGV6w6lydCBCS0sgPSBOSU5DUyBBREFULgogICovCgogIGlmKAogICAgaXRlbS5wcm92aWRlciAhPT0gIkhFViIgJiYKICAgIGl0ZW0ucHJvdmlkZXIgIT09ICJNw4FWIiAmJgogICAgaXRlbS5wcm92aWRlciAhPT0gIk1BViIKICApewoKICAgIHJldHVybiAiTklOQ1MgQURBVCI7CgogIH0KCgogIHJldHVybiB2YWwoCiAgICBpdGVtLmZvcmRhCiAgKTsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgRk9SUsOBUwogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIHNvdXJjZUxhYmVsKAogIGl0ZW0KKXsKCiAgaWYoCiAgICBpdGVtLnNvdXJjZSA9PT0KICAgICJCS0sgRlVUw4FSIgogICl7CgogICAgcmV0dXJuICJCS0sgRlVUw4FSIjsKCiAgfQoKCiAgaWYoCiAgICBpdGVtLnByb3ZpZGVyID09PQogICAgIkhFViIKICApewoKICAgIHJldHVybiAiTcOBVi1Iw4lWIjsKCiAgfQoKCiAgaWYoCiAgICBpdGVtLnByb3ZpZGVyID09PQogICAgIk3DgVYiCiAgKXsKCiAgICByZXR1cm4gIk3DgVYiOwoKICB9CgoKICBpZigKICAgIGl0ZW0ucHJvdmlkZXIgPT09CiAgICAiVk9Mw4FOIgogICl7CgogICAgcmV0dXJuICJWT0zDgU4iOwoKICB9CgoKICByZXR1cm4gIkJLSyBHVEZTLVJUIjsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgUE9QVVAKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBidWlsZFBvcHVwKGl0ZW0pewogIGNvbnN0IGRlbGF5PWRlbGF5SFRNTChpdGVtLmRlbGF5U2Vjb25kcyk7CiAgY29uc3QgbG93Rmxvb3IgPSBpdGVtLmxvd0Zsb29yID09PSBudWxsIHx8IGl0ZW0ubG93Rmxvb3IgPT09IHVuZGVmaW5lZAogICAgPyAiTklOQ1MgQURBVCIKICAgIDogKGl0ZW0ubG93Rmxvb3IgPT09IHRydWUgfHwgU3RyaW5nKGl0ZW0ubG93Rmxvb3IpLnRvTG93ZXJDYXNlKCk9PT0idHJ1ZSIgfHwgU3RyaW5nKGl0ZW0ubG93Rmxvb3IpPT09IjEiID8gIklHRU4iIDogIk5FTSIpOwogIHJldHVybiBgCiAgICA8ZGl2IGNsYXNzPSJwb3B1cCI+CiAgICAgIDxkaXYgY2xhc3M9InBmIj48Yj5Kw4FSQVQ8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHJvdXRlRGlzcGxheShpdGVtKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+TEFCRUw8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLmxhYmVsKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+TUVHw4FMTMOTPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChzdG9wRGlzcGxheShpdGVtKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+U1RPUCBJRDwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0uc3RvcElkKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+U1RPUCBTT1JSRU5EPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbCh2YWwoaXRlbS5zdG9wU2VxdWVuY2UpKX08L3NwYW4+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9InBmIj48Yj5FTFTDiVLDiVM8L2I+PHNwYW4gY2xhc3M9InBkZWxheSI+JHtkZWxheX08L3NwYW4+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9InBmIj48Yj5Kw4FSTcWwVMONUFVTPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbCh2YWwoaXRlbS52ZWhpY2xlVHlwZSkpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPkFMQUNTT05ZUEFETMOTUzwvYj48c3Bhbj4ke2VzY2FwZUh0bWwobG93Rmxvb3IpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPlJFTkRTWsOBTTwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0ubGljZW5zZVBsYXRlKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+Rk9SR0FMTUk8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLmZvcmdhbG1pKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+U0VCRVNTw4lHPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChzcGVlZFRleHQoaXRlbS5zcGVlZEttaCkpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPlNBSsOBVCBHUFM8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKGttVGV4dChpdGVtLmdwc0Rpc3RhbmNlS20pKX08L3NwYW4+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9InBmIj48Yj5UUklQPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbCh2YWwoaXRlbS50cmlwSWQpKX08L3NwYW4+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9InBmIj48Yj5CTE9LSyBBWk9OT1PDjVTDkzwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0uYmxvY2tJZCkpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPkZPUkRBPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChmb3JkRGlzcGxheShpdGVtKSl9PC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJwZiI+PGI+SsOBUk3FsCM8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLmJsb2NrVmVoaWNsZU51bWJlcikpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPkrDgVJNxbAgSUQ8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLnZlaGljbGVJZCkpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPkdQUzwvYj48c3Bhbj4ke2VzY2FwZUh0bWwoTnVtYmVyLmlzRmluaXRlKGl0ZW0ubGF0KSYmTnVtYmVyLmlzRmluaXRlKGl0ZW0ubG9uKT9pdGVtLmxhdC50b0ZpeGVkKDgpKyIsICIraXRlbS5sb24udG9GaXhlZCg4KToiTklOQ1MgQURBVCIpfTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0icGYiPjxiPkZPUlLDgVM8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHNvdXJjZUxhYmVsKGl0ZW0pKX08L3NwYW4+PC9kaXY+CiAgICA8L2Rpdj5gOwp9CgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgV0lOTUVORVRSRU5EIOKAkyBPTkxJTkUgUkVBTFRJTUUgS0lFR8OJU1rDjVTDiVMKCiAgIEEgbnlpbHbDoW5vcyBPbmxpbmUgasOhcm3FsXZlayBvbGRhbCB2YWzDs2RpIEZVVMOBUi9Nw4FWL1ZPTMOBTgogICBhZGF0b2thdCB0YXJ0YWxtYXouIEvDtnp2ZXRsZW4gbGVrw6lyw6lzIGF6IGVsc8WRIHByw7Niw6Fsa296w6FzOwogICBDT1JTIGVzZXTDqW4gY3NhayBvbHZhc8OzIHByb3h5IGZhbGxiYWNrIGhhc3puw6FsaGF0w7MuIE5pbmNzCiAgIGtpdGFsw6FsdCBhZGF0LiBBIGxla8OpcsOpcyBsZWdmZWxqZWJiIDIgcGVyY2Vua8OpbnQgdMO2cnTDqW5pay4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBydENsZWFuKHYpewogIHJldHVybiB3bUNsZWFuVGV4dCh2IHx8ICIiKTsKfQoKZnVuY3Rpb24gcnROb3JtKHYpewogIHJldHVybiBTdHJpbmcodiB8fCAiIikudG9VcHBlckNhc2UoKS5yZXBsYWNlKC9bXkEtWjAtOcOBw4nDjcOTw5bFkMOaw5zFsF0vZywiIik7Cn0KCmZ1bmN0aW9uIHJ0UGFyc2VMb3dGbG9vcih2YWx1ZSl7CiAgY29uc3Qgdj1TdHJpbmcodmFsdWU/PyIiKS50cmltKCkudG9Mb3dlckNhc2UoKS5ub3JtYWxpemUoIk5GRCIpLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCIiKS5yZXBsYWNlKC9bXy1dKy9nLCIgIikucmVwbGFjZSgvXHMrL2csIiAiKTsKICBpZihbImlnZW4iLCJ0cnVlIiwiMSIsInllcyIsImFsYWNzb255cGFkbG9zIiwibG93IGZsb29yIiwibG93Zmxvb3IiLCJsb3cgZmxvb3IgdmVoaWNsZSIsImFsYWNzb255cGFkbG9zIGphcm11Il0uaW5jbHVkZXModikpIHJldHVybiB0cnVlOwogIGlmKFsibmVtIiwiZmFsc2UiLCIwIiwibm8iLCJuZW0gYWxhY3NvbnlwYWRsb3MiLCJoaWdoIGZsb29yIiwiaGlnaCBmbG9vciB2ZWhpY2xlIiwibWFnYXNwYWRsb3MiXS5pbmNsdWRlcyh2KSkgcmV0dXJuIGZhbHNlOwogIHJldHVybiBudWxsOwp9CgpmdW5jdGlvbiBwYXJzZVdpblJlYWx0aW1lVGV4dCh0ZXh0KXsKICBjb25zdCByb3dzPVtdOwogIGNvbnN0IGxpbmVzPVN0cmluZyh0ZXh0fHwiIikuc3BsaXQoU3RyaW5nLmZyb21DaGFyQ29kZSgxMCkpOwogIGZvcihjb25zdCBsaW5lIG9mIGxpbmVzKXsKICAgIGlmKCFsaW5lLmluY2x1ZGVzKCJ8IikpIGNvbnRpbnVlOwogICAgY29uc3QgYz1saW5lLnNwbGl0KCJ8IikubWFwKHg9PnJ0Q2xlYW4oeCkpOwogICAgaWYoYy5sZW5ndGg8NykgY29udGludWU7CiAgICBpZihjWzBdLnRvTG93ZXJDYXNlKCk9PT0icmVuZHN6w6FtIiB8fCBjWzBdLnN0YXJ0c1dpdGgoIi0tLSIpKSBjb250aW51ZTsKICAgIGNvbnN0IHBsYXRlPWNbMF0sIHJvdXRlPWNbMV0sIGZvcmdhbG1pPWNbMl0sIHRyaXA9Y1szXSwgbGFiZWw9Y1s0XSwgc3RvcD1jWzVdLCB0eXBlPWNbNl07CiAgICBpZighcGxhdGUgfHwgIXJvdXRlIHx8ICghdHlwZSAmJiAhbGFiZWwpKSBjb250aW51ZTsKICAgIGxldCBwcm92aWRlcj0iTcOBViI7CiAgICBpZihyb3V0ZS50b0xvd2VyQ2FzZSgpLnN0YXJ0c1dpdGgoInZvbGFuXyIpKSBwcm92aWRlcj0iVk9Mw4FOIjsKICAgIGVsc2UgaWYoL15IWzAtOV0vaS50ZXN0KHJvdXRlKSkgcHJvdmlkZXI9Ik3DgVYtSMOJViI7CiAgICBjb25zdCBsb3dGbG9vclJhdz1jWzddfHwiIjsKICAgIHJvd3MucHVzaCh7cHJvdmlkZXIscGxhdGUscm91dGUsZm9yZ2FsbWk6Zm9yZ2FsbWl8fG51bGwsdHJpcDp0cmlwfHxudWxsLGxhYmVsOmxhYmVsfHxudWxsLHN0b3A6c3RvcHx8bnVsbCx2ZWhpY2xlVHlwZTp0eXBlfHxudWxsLGxvd0Zsb29yOnJ0UGFyc2VMb3dGbG9vcihsb3dGbG9vclJhdyl9KTsKICB9CiAgcmV0dXJuIHJvd3M7Cn0KCmZ1bmN0aW9uIHBhcnNlV2luUmVhbHRpbWVIdG1sKGh0bWwpewogIHRyeXsKICAgIGNvbnN0IGRvYz1uZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKFN0cmluZyhodG1sfHwiIiksInRleHQvaHRtbCIpOwogICAgY29uc3QgdGFibGVzPVsuLi5kb2MucXVlcnlTZWxlY3RvckFsbCgidGFibGUiKV07CgogICAgY29uc3QgaG5vcm0gPSB2ID0+IFN0cmluZyh2fHwiIikKICAgICAgLnRvTG93ZXJDYXNlKCkKICAgICAgLm5vcm1hbGl6ZSgiTkZEIikKICAgICAgLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCIiKQogICAgICAucmVwbGFjZSgvW15hLXowLTldKy9nLCIiKQogICAgICAudHJpbSgpOwoKICAgIGNvbnN0IGZpbmRIZWFkZXIgPSAoaGVhZHMsIHZhcmlhbnRzKSA9PiB7CiAgICAgIGNvbnN0IHdhbnRlZD1uZXcgU2V0KHZhcmlhbnRzLm1hcChobm9ybSkpOwogICAgICBmb3IobGV0IGk9MDtpPGhlYWRzLmxlbmd0aDtpKyspIGlmKHdhbnRlZC5oYXMoaG5vcm0oaGVhZHNbaV0pKSkgcmV0dXJuIGk7CiAgICAgIHJldHVybiAtMTsKICAgIH07CgogICAgZm9yKGNvbnN0IHRhYmxlIG9mIHRhYmxlcyl7CiAgICAgIGxldCBoZWFkZXJDZWxscz1bLi4udGFibGUucXVlcnlTZWxlY3RvckFsbCgidGhlYWQgdGgiKV07CiAgICAgIGlmKCFoZWFkZXJDZWxscy5sZW5ndGgpewogICAgICAgIGZvcihjb25zdCB0ciBvZiBbLi4udGFibGUucXVlcnlTZWxlY3RvckFsbCgidHIiKV0pewogICAgICAgICAgY29uc3QgY2VsbHM9Wy4uLnRyLnF1ZXJ5U2VsZWN0b3JBbGwoInRoLHRkIildOwogICAgICAgICAgY29uc3QgaHM9Y2VsbHMubWFwKHg9PnJ0Q2xlYW4oeC50ZXh0Q29udGVudCkpOwogICAgICAgICAgaWYoZmluZEhlYWRlcihocyxbInJlbmRzesOhbSIsInJlbmRzemFtIiwibGljZW5zZSBwbGF0ZSIsInBsYXRlIl0pPj0wKXsKICAgICAgICAgICAgaGVhZGVyQ2VsbHM9Y2VsbHM7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgfQogICAgICAgIH0KICAgICAgfQogICAgICBjb25zdCBoZWFkcz1oZWFkZXJDZWxscy5tYXAoeD0+cnRDbGVhbih4LnRleHRDb250ZW50KSk7CiAgICAgIGNvbnN0IHBsYXRlSWR4PWZpbmRIZWFkZXIoaGVhZHMsWyJyZW5kc3rDoW0iLCJyZW5kc3phbSIsImxpY2Vuc2UgcGxhdGUiLCJwbGF0ZSJdKTsKICAgICAgY29uc3QgdHlwZUlkeD1maW5kSGVhZGVyKGhlYWRzLFsiasOhcm3FsSB0w61wdXMiLCJqYXJtdSB0aXB1cyIsImrDoXJtxbF0w61wdXMiLCJqYXJtdXTDrXB1cyIsImrDoXJtxbEgdMOtcHVzYSIsImphcm11IHRpcHVzYSIsInZlaGljbGUgdHlwZSIsInZlaGljbGV0eXBlIiwidmVoaWNsZSBtb2RlbCIsIm1vZGVsIG5hbWUiLCJ0w61wdXMiLCJ0aXB1cyJdKTsKICAgICAgLyogUkVORFNaw4FNIGEga8O2dGVsZXrFkSBhem9ub3PDrXTDsy4gQSBKw4FSTcWwVMONUFVTIC8gRk9SR0FMTUkgb3N6bG9wIGhpw6FueWEKICAgICAgICAgbmVtIGRvYmhhdGphIGtpIGF6IGVnw6lzeiB2YWzDs2RpIFdpbk1lbmV0cmVuZC10w6FibMOhdC4gKi8KICAgICAgaWYocGxhdGVJZHg8MCkgY29udGludWU7CgogICAgICBjb25zdCByb3V0ZUlkeD1maW5kSGVhZGVyKGhlYWRzLFsiasOhcmF0IiwiamFyYXQiLCJyb3V0ZSIsInJvdXRlIHNob3J0IG5hbWUiXSk7CiAgICAgIGNvbnN0IGZvcmdhbG1pSWR4PWZpbmRIZWFkZXIoaGVhZHMsWyJmb3JnYWxtaSIsImZvcmdhbG1pIHN6w6FtIiwiZm9yZ2FsbWkgc3phbSIsImZvcmdhbG1pIGF6b25vc8OtdMOzIiwiZm9yZ2FsbWkgYXpvbm9zaXRvIiwiZm9yZ2FsbWkgbnVtYmVyIiwiZm9yZ2FsbWludW1iZXIiXSk7CiAgICAgIGNvbnN0IHRyaXBJZHg9ZmluZEhlYWRlcihoZWFkcyxbIm1lbmV0IiwidHJpcCIsInRyaXAgaWQiLCJ0cmlwaWQiXSk7CiAgICAgIGNvbnN0IGxhYmVsSWR4PWZpbmRIZWFkZXIoaGVhZHMsWyJ2aXN6b255bGF0IiwibGFiZWwiXSk7CiAgICAgIGNvbnN0IHN0b3BJZHg9ZmluZEhlYWRlcihoZWFkcyxbIm1lZ8OhbGzDsyIsIm1lZ2FsbG8iLCJzdG9wIl0pOwogICAgICBjb25zdCB2ZWhpY2xlSWRJZHg9ZmluZEhlYWRlcihoZWFkcyxbImrDoXJtxbEgaWQiLCJqYXJtdSBpZCIsInZlaGljbGUgaWQiLCJ2ZWhpY2xlaWQiLCJpZCJdKTsKICAgICAgY29uc3QgbG93Rmxvb3JJZHg9ZmluZEhlYWRlcihoZWFkcyxbImFsYWNzb255cGFkbMOzcyIsImFsYWNzb255cGFkbG9zIiwiYWxhY3NvbnlwYWRsw7NzLWUiLCJhbGFjc29ueXBhZGxvcy1lIiwiYWxhY3NvbnlwYWRsw7NzIGrDoXJtxbEiLCJhbGFjc29ueXBhZGxvcyBqYXJtdSIsImxvdyBmbG9vciIsImxvd2Zsb29yIiwiaXMgbG93IGZsb29yIl0pOwoKICAgICAgY29uc3Qgb3V0PVtdOwogICAgICBjb25zdCByb3dzPVsuLi50YWJsZS5xdWVyeVNlbGVjdG9yQWxsKCJ0ciIpXTsKICAgICAgZm9yKGNvbnN0IHRyIG9mIHJvd3MpewogICAgICAgIGlmKHRyLnF1ZXJ5U2VsZWN0b3JBbGwoInRoIikubGVuZ3RoKSBjb250aW51ZTsKICAgICAgICBjb25zdCBjPVsuLi50ci5xdWVyeVNlbGVjdG9yQWxsKCJ0ZCIpXS5tYXAoeD0+cnRDbGVhbih4LnRleHRDb250ZW50KSk7CiAgICAgICAgaWYoYy5sZW5ndGg8PU1hdGgubWF4KHBsYXRlSWR4LHR5cGVJZHgpKSBjb250aW51ZTsKICAgICAgICBjb25zdCBwbGF0ZT1jW3BsYXRlSWR4XXx8IiI7CiAgICAgICAgaWYoIXBsYXRlKSBjb250aW51ZTsKICAgICAgICBjb25zdCByb3V0ZT1yb3V0ZUlkeD49MD8oY1tyb3V0ZUlkeF18fCIiKToiIjsKICAgICAgICBsZXQgcHJvdmlkZXI9IkJLSyI7CiAgICAgICAgaWYoL152b2xhbl8vaS50ZXN0KHJvdXRlKSkgcHJvdmlkZXI9IlZPTMOBTiI7CiAgICAgICAgZWxzZSBpZigvXkhbMC05XS9pLnRlc3Qocm91dGUpKSBwcm92aWRlcj0iTcOBVi1Iw4lWIjsKICAgICAgICBlbHNlIGlmKC9eKFN8WnxJUnxJQ3xFWHxHKS9pLnRlc3Qocm91dGUpICYmICEvXlxkLy50ZXN0KHJvdXRlKSkgcHJvdmlkZXI9Ik3DgVYiOwogICAgICAgIG91dC5wdXNoKHsKICAgICAgICAgIHByb3ZpZGVyLAogICAgICAgICAgcGxhdGUsCiAgICAgICAgICB2ZWhpY2xlSWQ6dmVoaWNsZUlkSWR4Pj0wPyhjW3ZlaGljbGVJZElkeF18fG51bGwpOm51bGwsCiAgICAgICAgICByb3V0ZTpyb3V0ZXx8bnVsbCwKICAgICAgICAgIGZvcmdhbG1pOmZvcmdhbG1pSWR4Pj0wPyhjW2ZvcmdhbG1pSWR4XXx8bnVsbCk6bnVsbCwKICAgICAgICAgIHRyaXA6dHJpcElkeD49MD8oY1t0cmlwSWR4XXx8bnVsbCk6bnVsbCwKICAgICAgICAgIGxhYmVsOmxhYmVsSWR4Pj0wPyhjW2xhYmVsSWR4XXx8bnVsbCk6bnVsbCwKICAgICAgICAgIHN0b3A6c3RvcElkeD49MD8oY1tzdG9wSWR4XXx8bnVsbCk6bnVsbCwKICAgICAgICAgIHZlaGljbGVUeXBlOnR5cGVJZHg+PTA/KGNbdHlwZUlkeF18fG51bGwpOm51bGwsCiAgICAgICAgICBsb3dGbG9vcjpsb3dGbG9vcklkeD49MD9ydFBhcnNlTG93Rmxvb3IoY1tsb3dGbG9vcklkeF0pOm51bGwKICAgICAgICB9KTsKICAgICAgfQogICAgICBpZihvdXQubGVuZ3RoKSByZXR1cm4gb3V0OwogICAgfQogIH1jYXRjaChlKXsKICAgIHRyeXtsb2dMaW5lKCJXaW5NZW5ldHJlbmQgSFRNTCBwYXJzZXI6ICIrZS5tZXNzYWdlKTt9Y2F0Y2goeCl7fQogIH0KICByZXR1cm4gW107Cn0KCgpmdW5jdGlvbiB3bUV4dHJhY3RNYXJrZG93blJvd3ModGV4dCl7CiAgY29uc3Qgb3V0PVtdOwogIGNvbnN0IGxpbmVzPVN0cmluZyh0ZXh0fHwiIikuc3BsaXQoU3RyaW5nLmZyb21DaGFyQ29kZSgxMCkpLm1hcCh3bUNsZWFuVGV4dCkuZmlsdGVyKEJvb2xlYW4pOwogIGZvcihsZXQgaT0wO2k8bGluZXMubGVuZ3RoO2krKyl7CiAgICBpZighbGluZXNbaV0uaW5jbHVkZXMoInwiKSkgY29udGludWU7CiAgICBjb25zdCBoPWxpbmVzW2ldLnNwbGl0KCJ8IikubWFwKHdtQ2xlYW5UZXh0KS5maWx0ZXIoQm9vbGVhbikubWFwKHg9PngudG9Mb3dlckNhc2UoKS5ub3JtYWxpemUoIk5GRCIpLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCIiKSk7CiAgICBpZihoLmluZGV4T2YoImZvcmdhbG1pIik8MCB8fCBoLmluZGV4T2YoImphcm11Iik8MCkgY29udGludWU7CiAgICBsZXQgaj1pKzE7CiAgICBpZihqPGxpbmVzLmxlbmd0aCAmJiAvXlx8P1xzKi17Mix9Ly50ZXN0KGxpbmVzW2pdKSkgaisrOwogICAgZm9yKDtqPGxpbmVzLmxlbmd0aDtqKyspewogICAgICBpZighbGluZXNbal0uaW5jbHVkZXMoInwiKSkgYnJlYWs7CiAgICAgIGNvbnN0IGM9bGluZXNbal0uc3BsaXQoInwiKS5tYXAod21DbGVhblRleHQpLmZpbHRlcihCb29sZWFuKTsKICAgICAgaWYoYy5sZW5ndGg8aC5sZW5ndGgpIGNvbnRpbnVlOwogICAgICBjb25zdCBmaT1oLmluZGV4T2YoImZvcmdhbG1pIiksIGppPWguaW5kZXhPZigiamFybXUiKSwgdGk9aC5pbmRleE9mKCJqYXJtdSB0aXB1cyIpLCByaT1oLmluZGV4T2YoInZpc3pvbnlsYXQiKTsKICAgICAgY29uc3QgcGxhdGVJZHg9aC5maW5kSW5kZXgoeD0+eD09PSJqYXJtdSIgfHwgeD09PSJyZW5kc3phbSIgfHwgeD09PSJsaWNlbnNlIHBsYXRlIik7CiAgICAgIGNvbnN0IHBsYXRlPXBsYXRlSWR4Pj0wP2NbcGxhdGVJZHhdOiIiOwogICAgICBjb25zdCBmb3JnYWxtaT1maT49MD9jW2ZpXToiIjsKICAgICAgY29uc3QgdmVoaWNsZVR5cGU9dGk+PTA/Y1t0aV06IiI7CiAgICAgIGlmKCFwbGF0ZSB8fCAhZm9yZ2FsbWkpIGNvbnRpbnVlOwogICAgICBvdXQucHVzaCh7cGxhdGUsZm9yZ2FsbWk6Zm9yZ2FsbWl8fG51bGwsdmVoaWNsZVR5cGU6dmVoaWNsZVR5cGV8fG51bGwscm91dGU6cmk+PTA/Y1tyaV06bnVsbH0pOwogICAgfQogICAgaWYob3V0Lmxlbmd0aCkgcmV0dXJuIG91dDsKICB9CiAgcmV0dXJuIG91dDsKfQoKYXN5bmMgZnVuY3Rpb24gZmV0Y2hXaW5Sb3V0ZUhpc3Rvcnkocm91dGVDb2RlLCBwbGF0ZSl7CiAgaWYoIXJvdXRlQ29kZSB8fCAhcGxhdGUpIHJldHVybiBudWxsOwogIGNvbnN0IHdhbnRlZD1ydE5vcm0ocGxhdGUpOwogIGNvbnN0IHVybD0iaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMvIitlbmNvZGVVUklDb21wb25lbnQocm91dGVDb2RlKSsiP2RhdGU9Iitsb2NhbERhdGVZbWQoKTsKICB0cnl7CiAgICBjb25zdCByPWF3YWl0IGZldGNoKHVybCx7Y2FjaGU6Im5vLXN0b3JlIn0pOwogICAgaWYoci5vayl7CiAgICAgIGNvbnN0IHQ9YXdhaXQgci50ZXh0KCk7CiAgICAgIC8qIEZPTlRPUzogdm9uYWxzemludMWxIG9sZGFsb24gTkVNIHZlaGV0asO8ayBheiBlbHPFkSBzb3J0LgogICAgICAgICBFbMWRYmIgbWluZGlnIGEgcG9udG9zLCB2YWzDs3Mgc3plcmVsdsOpbnlhem9ub3PDrXTDs3Qga2VyZXNzw7xrLiAqLwogICAgICBjb25zdCByb3dzPXdtRXh0cmFjdE1hcmtkb3duUm93cyh0KTsKICAgICAgY29uc3QgaGl0PXJvd3MuZmluZCh4PT5ydE5vcm0oeC5wbGF0ZSk9PT13YW50ZWQpOwogICAgICBpZihoaXQpIHJldHVybiB7Zm9yZ2FsbWk6aGl0LmZvcmdhbG1pfHxudWxsLHZlaGljbGVUeXBlOmhpdC52ZWhpY2xlVHlwZXx8bnVsbCxibG9ja0lkOm51bGwsYmxvY2tWZWhpY2xlTnVtYmVyOm51bGwsbG93Rmxvb3I6bnVsbH07CiAgICAgIGNvbnN0IGY9d21FeHRyYWN0RmllbGRzKHQpOwogICAgICAvKiBDc2FrIGFra29yIGhhc3puw6FsanVrIGEgY8OtbWvDqXMgbWV6xZFrZXQsIGhhIGF6IG9sZGFsIGrDoXJtxbEtc3BlY2lmaWt1cwogICAgICAgICBhZGF0b3QgYWRvdHQ7IHZvbmFsc3ppbnTFsSBvbGRhbG9uIGF6IGVsc8WRIHTDoWJsw6F6YXRzb3IgbmVtIGVsZm9nYWRoYXTDsy4gKi8KICAgICAgaWYoZiAmJiAoZi5mb3JnYWxtaXx8Zi52ZWhpY2xlVHlwZSkpewogICAgICAgIGNvbnN0IGNvbXBhY3Q9U3RyaW5nKHR8fCIiKS5yZXBsYWNlKC9ccysvZywiICIpOwogICAgICAgIGlmKGNvbXBhY3QudG9VcHBlckNhc2UoKS5pbmNsdWRlcyhTdHJpbmcocGxhdGUpLnRvVXBwZXJDYXNlKCkpKSByZXR1cm4gZjsKICAgICAgfQogICAgfQogIH1jYXRjaChlKXt9CiAgdHJ5ewogICAgY29uc3QgcHJveHk9Imh0dHBzOi8vci5qaW5hLmFpL2h0dHA6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMvIitlbmNvZGVVUklDb21wb25lbnQocm91dGVDb2RlKSsiP2RhdGU9Iitsb2NhbERhdGVZbWQoKTsKICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2gocHJveHkse2NhY2hlOiJuby1zdG9yZSJ9KTsKICAgIGlmKHIub2spewogICAgICBjb25zdCB0PWF3YWl0IHIudGV4dCgpOwogICAgICBjb25zdCByb3dzPXdtRXh0cmFjdE1hcmtkb3duUm93cyh0KTsKICAgICAgY29uc3QgaGl0PXJvd3MuZmluZCh4PT5ydE5vcm0oeC5wbGF0ZSk9PT1ydE5vcm0ocGxhdGUpKTsKICAgICAgaWYoaGl0KSByZXR1cm4ge2ZvcmdhbG1pOmhpdC5mb3JnYWxtaXx8bnVsbCx2ZWhpY2xlVHlwZTpoaXQudmVoaWNsZVR5cGV8fG51bGwsYmxvY2tJZDpudWxsLGJsb2NrVmVoaWNsZU51bWJlcjpudWxsLGxvd0Zsb29yOm51bGx9OwogICAgfQogIH1jYXRjaChlKXt9CiAgcmV0dXJuIG51bGw7Cn0KCmFzeW5jIGZ1bmN0aW9uIGZldGNoV2luUmVhbHRpbWVQYWdlKCl7CiAgY29uc3QgZGlyZWN0PSJodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvdmVoaWNsZXM/bW9yZV9pbmZvPTEiOwogIHRyeXsKICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2goZGlyZWN0LHtjYWNoZToibm8tc3RvcmUifSk7CiAgICBpZihyLm9rKXsKICAgICAgY29uc3QgdGV4dD1hd2FpdCByLnRleHQoKTsKICAgICAgY29uc3QgcGFyc2VkPXBhcnNlV2luUmVhbHRpbWVIdG1sKHRleHQpOwogICAgICBpZihwYXJzZWQubGVuZ3RoKSByZXR1cm4gcGFyc2VkOwogICAgfQogIH1jYXRjaChlKXt9CiAgdHJ5ewogICAgY29uc3QgcHJveHk9Imh0dHBzOi8vci5qaW5hLmFpL2h0dHA6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL3ZlaGljbGVzP21vcmVfaW5mbz0xIjsKICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2gocHJveHkse2NhY2hlOiJuby1zdG9yZSJ9KTsKICAgIGlmKHIub2spewogICAgICBjb25zdCB0ZXh0PWF3YWl0IHIudGV4dCgpOwogICAgICAvKiBKaW5hIEhUTUwtdCBpcyB2aXNzemFhZGhhdDogZWzFkWJiIEhUTUwtdMOhYmzDoWLDs2wgb2x2YXNzdW5rLAogICAgICAgICBjc2FrIHV0w6FuYSBwcsOzYsOhbGp1ayBhIHBpcGUtb3Mgc3rDtnZlZ2VzIGZvcm3DoXR1bW90LiAqLwogICAgICBjb25zdCBwYXJzZWRIdG1sPXBhcnNlV2luUmVhbHRpbWVIdG1sKHRleHQpOwogICAgICBpZihwYXJzZWRIdG1sLmxlbmd0aCkgcmV0dXJuIHBhcnNlZEh0bWw7CiAgICAgIGNvbnN0IHBhcnNlZD1wYXJzZVdpblJlYWx0aW1lVGV4dCh0ZXh0KTsKICAgICAgaWYocGFyc2VkLmxlbmd0aCkgcmV0dXJuIHBhcnNlZDsKICAgIH0KICB9Y2F0Y2goZSl7fQogIHJldHVybiBbXTsKfQoKZnVuY3Rpb24gcmVuZGVyUmVnaW9uYWxSZWFsdGltZSgpewogIGNvbnN0IGJvZHk9JCgicmVnaW9uYWxSZWFsdGltZUJvZHkiKTsKICBpZighYm9keSkgcmV0dXJuOwogIGlmKCFyZWdpb25hbFJlYWx0aW1lUm93cy5sZW5ndGgpewogICAgYm9keS5pbm5lckhUTUw9Jzx0cj48dGQgY29sc3Bhbj0iNyI+TklOQ1MgQURBVDwvdGQ+PC90cj4nOwogICAgcmV0dXJuOwogIH0KICBjb25zdCByb3dzPXJlZ2lvbmFsUmVhbHRpbWVSb3dzLnNsaWNlKDAsMjUwKTsKICBib2R5LmlubmVySFRNTD1yb3dzLm1hcChyPT57CiAgICBjb25zdCBjbHM9ci5wcm92aWRlcj09PSJWT0zDgU4iPyJydFZvbGFuIjpyLnByb3ZpZGVyPT09Ik3DgVYtSMOJViI/InJ0SGV2IjoicnRNYXYiOwogICAgcmV0dXJuIGA8dHI+PHRkIGNsYXNzPSJydFByb3ZpZGVyICR7Y2xzfSI+JHtlc2NhcGVIdG1sKHIucHJvdmlkZXIpfTwvdGQ+PHRkPiR7ZXNjYXBlSHRtbChyLnJvdXRlfHwiTklOQ1MgQURBVCIpfTwvdGQ+PHRkPiR7ZXNjYXBlSHRtbChyLnBsYXRlfHwiTklOQ1MgQURBVCIpfTwvdGQ+PHRkPiR7ZXNjYXBlSHRtbChyLmZvcmdhbG1pfHwiTklOQ1MgQURBVCIpfTwvdGQ+PHRkPiR7ZXNjYXBlSHRtbChyLnZlaGljbGVUeXBlfHwiTklOQ1MgQURBVCIpfTwvdGQ+PHRkPiR7ZXNjYXBlSHRtbChyLnRyaXB8fCJOSU5DUyBBREFUIil9PC90ZD48dGQ+JHtlc2NhcGVIdG1sKHIuc3RvcHx8Ik5JTkNTIEFEQVQiKX08L3RkPjwvdHI+YDsKICB9KS5qb2luKCIiKTsKfQoKCi8qIEZJWDI0IOKAkyBIScOBTllaw5MgRk9SR0FMTUkvSsOBUk3FsFTDjVBVUyBDw4lMWk9UVCwgVkFMw5NESSBXSU5NRU5FVFJFTkQtSUxMRVNaVMOJUwogICBDc2FrIGFra29yIGvDqXLDvG5rIHLDqXN6bGV0ZXMgb2xkYWx0LCBoYSBhIHJlbmRzesOhbSB2YWd5IGEgdmFsw7NkaSBELi4uIFRSSVAKICAgbcOhciBtZWd2YW4gYSBHVEZTLVJUIGrDoXJtxbFuw6lsLiBOaW5jcyBraXRhbMOhbHQgYWRhdC4gKi8KY29uc3Qgd2luRGV0YWlsQ2FjaGUgPSBuZXcgTWFwKCk7Cgphc3luYyBmdW5jdGlvbiBmZXRjaFdpblJlYWx0aW1lRXhhY3QocGxhdGUpewogIGNvbnN0IHdhbnRlZD1ydE5vcm0ocGxhdGUpOwogIGlmKCF3YW50ZWQpIHJldHVybiBudWxsOwogIGNvbnN0IHVybHM9WwogICAgImh0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9mdXRhci92ZWhpY2xlcz9tb3JlX2luZm89MSIsCiAgICAiaHR0cHM6Ly9yLmppbmEuYWkvaHR0cDovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvdmVoaWNsZXM/bW9yZV9pbmZvPTEiCiAgXTsKICBmb3IoY29uc3QgdXJsIG9mIHVybHMpewogICAgdHJ5ewogICAgICBjb25zdCByPWF3YWl0IGZldGNoKHVybCx7Y2FjaGU6Im5vLXN0b3JlIn0pOwogICAgICBpZighci5vaykgY29udGludWU7CiAgICAgIGNvbnN0IGh0bWw9YXdhaXQgci50ZXh0KCk7CiAgICAgIGNvbnN0IHJvd3M9cGFyc2VXaW5SZWFsdGltZUh0bWwoaHRtbCk7CiAgICAgIGNvbnN0IGhpdD1yb3dzLmZpbmQoeD0+cnROb3JtKHgucGxhdGUpPT09d2FudGVkKTsKICAgICAgaWYoaGl0KSByZXR1cm4gaGl0OwogICAgICBjb25zdCB0ZXh0PVN0cmluZyhodG1sfHwiIikucmVwbGFjZSgvPFtePl0rPi9nLCJcbiIpOwogICAgICBjb25zdCB0eHRSb3dzPXBhcnNlV2luUmVhbHRpbWVUZXh0KHRleHQpOwogICAgICBjb25zdCBoaXQyPXR4dFJvd3MuZmluZCh4PT5ydE5vcm0oeC5wbGF0ZSk9PT13YW50ZWQpOwogICAgICBpZihoaXQyKSByZXR1cm4gaGl0MjsKICAgIH1jYXRjaChlKXt9CiAgfQogIHJldHVybiBudWxsOwp9Cgphc3luYyBmdW5jdGlvbiBmZXRjaFdpbkRldGFpbFBhZ2UodXJsKXsKICBpZih3aW5EZXRhaWxDYWNoZS5oYXModXJsKSkgcmV0dXJuIHdpbkRldGFpbENhY2hlLmdldCh1cmwpOwogIGxldCBodG1sPSIiOwogIHRyeXsKICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2godXJsLHtjYWNoZToibm8tc3RvcmUifSk7CiAgICBpZihyLm9rKSBodG1sPWF3YWl0IHIudGV4dCgpOwogIH1jYXRjaChlKXt9CiAgLyogQ3NhayBtZWdsw6l2xZEsIGtvcsOhYmJpIGtvbXBhdGliaWxpdMOhc2kgZmFsbGJhY2s7IGFkYXRvdCBuZW0gZ3nDoXJ0LiAqLwogIGlmKCFodG1sKXsKICAgIHRyeXsKICAgICAgY29uc3QgcHJveHk9Imh0dHBzOi8vci5qaW5hLmFpL2h0dHA6Ly8iK3VybC5yZXBsYWNlKCJodHRwczovLyIsIiIpLnJlcGxhY2UoImh0dHA6Ly8iLCIiKTsKICAgICAgY29uc3Qgcj1hd2FpdCBmZXRjaChwcm94eSx7Y2FjaGU6Im5vLXN0b3JlIn0pOwogICAgICBpZihyLm9rKSBodG1sPWF3YWl0IHIudGV4dCgpOwogICAgfWNhdGNoKGUpe30KICB9CiAgY29uc3QgZj1odG1sP3dtRXh0cmFjdEZpZWxkcyhodG1sKTpudWxsOwogIHdpbkRldGFpbENhY2hlLnNldCh1cmwsZnx8bnVsbCk7CiAgcmV0dXJuIGZ8fG51bGw7Cn0KCmFzeW5jIGZ1bmN0aW9uIGVucmljaE9uZVZlaGljbGVGcm9tV2luKGl0ZW0pewogIGlmKCFpdGVtKSByZXR1cm4gZmFsc2U7CiAgY29uc3QgcGxhdGU9U3RyaW5nKGl0ZW0ubGljZW5zZVBsYXRlfHwiIikudHJpbSgpLnRvVXBwZXJDYXNlKCk7CiAgY29uc3QgdHJpcD1TdHJpbmcoaXRlbS50cmlwSWR8fCIiKS50cmltKCkudG9VcHBlckNhc2UoKTsKICBpZighcGxhdGUgJiYgIS9eRFxkKyQvaS50ZXN0KHRyaXApKSByZXR1cm4gZmFsc2U7CgogIGxldCBnb3Q9ZmFsc2U7CiAgY29uc3QgdXJscz1bXTsKICBjb25zdCByb3V0ZUNvZGU9d21Sb3V0ZUNvZGUoaXRlbSk7CgogIC8qIEVsc8WRa8OpbnQgYSBrw7Z6dmV0bGVuIE9ubGluZSBqw6FybcWxdMOhYmzDoWLDs2wga8OpcmrDvGsgbGUgYSBwb250b3MKICAgICBzemVyZWx2w6lueWF6b25vc8OtdMOzdC4gRXoga8O8bMO2bsO2c2VuIGZvbnRvcyBIw4lWLW7DqWwsIGFob2wgYSByZW5kc3rDoW0KICAgICBlZ3kgdGVsamVzLCBrw7Z0xZFqZWxlcyBzemVyZWx2w6lueWF6b25vc8OtdMOzLiAqLwogIGlmKHBsYXRlKXsKICAgIHRyeXsKICAgICAgY29uc3QgcnI9YXdhaXQgZmV0Y2hXaW5SZWFsdGltZUV4YWN0KHBsYXRlKTsKICAgICAgaWYocnIpewogICAgICAgIGlmKHJyLmZvcmdhbG1pICYmICFpdGVtLmZvcmdhbG1pKXsgaXRlbS5mb3JnYWxtaT1yci5mb3JnYWxtaTsgZ290PXRydWU7IH0KICAgICAgICBpZihyci52ZWhpY2xlVHlwZSAmJiAhaXRlbS52ZWhpY2xlVHlwZSl7IGl0ZW0udmVoaWNsZVR5cGU9cnIudmVoaWNsZVR5cGU7IGdvdD10cnVlOyB9CiAgICAgIH0KICAgIH1jYXRjaChlKXt9CiAgfQoKICBpZihyb3V0ZUNvZGUgJiYgcGxhdGUpewogICAgdHJ5ewogICAgICBjb25zdCByZj1hd2FpdCBmZXRjaFdpblJvdXRlSGlzdG9yeShyb3V0ZUNvZGUscGxhdGUpOwogICAgICBpZihyZil7CiAgICAgICAgaWYocmYuZm9yZ2FsbWkgJiYgIWl0ZW0uZm9yZ2FsbWkpeyBpdGVtLmZvcmdhbG1pPXJmLmZvcmdhbG1pOyBnb3Q9dHJ1ZTsgfQogICAgICAgIGlmKHJmLnZlaGljbGVUeXBlICYmICFpdGVtLnZlaGljbGVUeXBlKXsgaXRlbS52ZWhpY2xlVHlwZT1yZi52ZWhpY2xlVHlwZTsgZ290PXRydWU7IH0KICAgICAgfQogICAgfWNhdGNoKGUpe30KICB9CiAgaWYoaXNMaWtlbHlCdXNQbGF0ZShwbGF0ZSkpewogICAgdXJscy5wdXNoKCJodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvaGlzdG9yeS92ZWhpY2xlcy8iK2VuY29kZVVSSUNvbXBvbmVudChwbGF0ZSkrIj9kYXRlPSIrbG9jYWxEYXRlWW1kKCkpOwogIH0KICBpZigvXkRcZCskL2kudGVzdCh0cmlwKSl7CiAgICB1cmxzLnB1c2goImh0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9mdXRhci90cmlwLyIrZW5jb2RlVVJJQ29tcG9uZW50KHRyaXApKyI/ZGF0ZT0iK2xvY2FsRGF0ZVltZCgpKTsKICB9CgogIGZvcihjb25zdCB1IG9mIHVybHMpewogICAgY29uc3QgZj1hd2FpdCBmZXRjaFdpbkRldGFpbFBhZ2UodSk7CiAgICBpZighZikgY29udGludWU7CiAgICBpZihmLmZvcmdhbG1pICYmICFpdGVtLmZvcmdhbG1pKXsgaXRlbS5mb3JnYWxtaT1mLmZvcmdhbG1pOyBnb3Q9dHJ1ZTsgfQogICAgaWYoZi52ZWhpY2xlVHlwZSAmJiAhaXRlbS52ZWhpY2xlVHlwZSl7IGl0ZW0udmVoaWNsZVR5cGU9Zi52ZWhpY2xlVHlwZTsgZ290PXRydWU7IH0KICAgIGlmKGYuYmxvY2tJZCAmJiAhaXRlbS5ibG9ja0lkKXsgaXRlbS5ibG9ja0lkPWYuYmxvY2tJZDsgZ290PXRydWU7IH0KICAgIGlmKGYuYmxvY2tWZWhpY2xlTnVtYmVyICYmICFpdGVtLmJsb2NrVmVoaWNsZU51bWJlcil7IGl0ZW0uYmxvY2tWZWhpY2xlTnVtYmVyPWYuYmxvY2tWZWhpY2xlTnVtYmVyOyBnb3Q9dHJ1ZTsgfQogICAgaWYoZi5sb3dGbG9vciE9PW51bGwgJiYgZi5sb3dGbG9vciE9PXVuZGVmaW5lZCAmJiAoaXRlbS5sb3dGbG9vcj09PW51bGwgfHwgaXRlbS5sb3dGbG9vcj09PXVuZGVmaW5lZCkpeyBpdGVtLmxvd0Zsb29yPWYubG93Rmxvb3I7IGdvdD10cnVlOyB9CiAgfQogIHJldHVybiBnb3Q7Cn0KCmFzeW5jIGZ1bmN0aW9uIHVwZGF0ZVdpblJlYWx0aW1lKCl7CiAgaWYoRGF0ZS5ub3coKS13aW5SZWFsdGltZUxhc3RGZXRjaDwxMjAwMDApIHJldHVybjsKICAvLyBGSVg4OiBuZSB6w6FyanVrIGtpIGEga8O2dmV0a2V6xZEgcHLDs2LDoXQsIGhhIGEgZnJpc3PDrXTDqXNpIGNpa2x1cyBtw6lnCiAgLy8gYSBqw6FybcWxbGlzdGEgZWzFkXR0IGZ1dG90dCBsZS4KICBpZighQXJyYXkuaXNBcnJheSh2ZWhpY2xlRGF0YSkgfHwgdmVoaWNsZURhdGEubGVuZ3RoPT09MCl7CiAgICB3aW5SZWFsdGltZUxhc3RGZXRjaD0wOwogICAgbG9nTGluZSgiV2luTWVuZXRyZW5kIGlsbGVzenTDqXMgdsOhcmFrb3ppazogYSBCS0sgasOhcm3FsWxpc3RhIG3DqWcgbmVtIMOhbGwga8Opc3plbi4iKTsKICAgIHJldHVybjsKICB9CiAgY29uc3Qgcm93cz1hd2FpdCBmZXRjaFdpblJlYWx0aW1lUGFnZSgpOwogIGlmKCFyb3dzLmxlbmd0aCl7CiAgICAvKiBIaWJhIGVzZXTDqW4gbmluY3MgMTIwIG3DoXNvZHBlcmNlcyB0aWx0w6FzOyBuZW0gaW5kw610dW5rIHDDoXJodXphbW9zIGvDqXLDqXN0LiAqLwogICAgd2luUmVhbHRpbWVMYXN0RmV0Y2g9MDsKICAgIGNvbnN0IHN0PSQoInJlZ2lvbmFsUmVhbHRpbWVTdGF0dXMiKTsgaWYoc3QpIHN0LnRleHRDb250ZW50PSJXaW5NZW5ldHJlbmQgcmVhbHRpbWU6IE5JTkNTIEFEQVQgLyBow6Fsw7N6YXRpIHZhZ3kgcGFyc2VyaGliYSI7CiAgICBsb2dMaW5lKCJXaW5NZW5ldHJlbmQgZm9ycsOhczogMCBmZWxkb2xnb3pvdHQgcmVrb3JkLiBGT1JHQUxNSS9Kw4FSTcWwVMONUFVTIGNzYWsgdmFsw7NkaSB0YWzDoWxhdGLDs2wgdMO2bHRoZXTFkS4iKTsKICAgIHJldHVybjsKICB9CiAgd2luUmVhbHRpbWVMYXN0RmV0Y2g9RGF0ZS5ub3coKTsKICB3aW5SZWFsdGltZVJvd3M9cm93czsKCiAgLyogVmFsw7NkaSBXaW5NZW5ldHJlbmQga3VsY3NvazoKICAgICByZW5kc3rDoW0gw6lzIG1lbmV0L3RyaXAuICovCiAgd2luUmVhbHRpbWVDYWNoZT1uZXcgTWFwKCk7CiAgY29uc3Qgd2luUmVhbHRpbWVUcmlwQ2FjaGU9bmV3IE1hcCgpOwoKICBmb3IoY29uc3QgciBvZiByb3dzKXsKCiAgICBjb25zdCBwbGF0ZUtleSA9CiAgICAgIFN0cmluZyhyLnBsYXRlIHx8ICIiKS50b1VwcGVyQ2FzZSgpLnJlcGxhY2UoL1tccy1dL2csICIiKS50cmltKCk7CgogICAgaWYocGxhdGVLZXkpewogICAgICB3aW5SZWFsdGltZUNhY2hlLnNldCgKICAgICAgICBwbGF0ZUtleSwKICAgICAgICByCiAgICAgICk7CiAgICB9CgogICAgY29uc3QgdmVoaWNsZUtleSA9CiAgICAgIHJ0Tm9ybShyLnZlaGljbGVJZCk7CgogICAgaWYodmVoaWNsZUtleSl7CiAgICAgIGlmKCF3aW5kb3cud2luUmVhbHRpbWVWZWhpY2xlQ2FjaGUpIHdpbmRvdy53aW5SZWFsdGltZVZlaGljbGVDYWNoZT1uZXcgTWFwKCk7CiAgICAgIHdpbmRvdy53aW5SZWFsdGltZVZlaGljbGVDYWNoZS5zZXQoCiAgICAgICAgdmVoaWNsZUtleSwKICAgICAgICByCiAgICAgICk7CiAgICB9CgogICAgY29uc3QgdHJpcEtleSA9CiAgICAgIHJ0Tm9ybShyLnRyaXApOwoKICAgIGlmKHRyaXBLZXkpewogICAgICB3aW5SZWFsdGltZVRyaXBDYWNoZS5zZXQoCiAgICAgICAgdHJpcEtleSwKICAgICAgICByCiAgICAgICk7CiAgICB9CiAgfQoKICByZWdpb25hbFJlYWx0aW1lUm93cz1yb3dzLmZpbHRlcigKICAgIHIgPT4KICAgICAgci5wcm92aWRlcj09PSJWT0zDgU4iIHx8CiAgICAgIHIucHJvdmlkZXI9PT0iTcOBViIgfHwKICAgICAgci5wcm92aWRlcj09PSJNw4FWLUjDiVYiCiAgKTsKCiAgcmVuZGVyUmVnaW9uYWxSZWFsdGltZSgpOwoKICBjb25zdCBzdD0kKCJyZWdpb25hbFJlYWx0aW1lU3RhdHVzIik7CgogIGlmKHN0KXsKICAgIHN0LnRleHRDb250ZW50PQogICAgICAiVmFsw7NzIG9ubGluZSByZWtvcmQ6ICIgKwogICAgICByb3dzLmxlbmd0aC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSArCiAgICAgICIgfCBWT0zDgU4vTcOBVjogIiArCiAgICAgIHJlZ2lvbmFsUmVhbHRpbWVSb3dzLmxlbmd0aC50b0xvY2FsZVN0cmluZygiaHUtSFUiKTsKICB9CgogIGxldCBlbnJpY2hlZD0wOwoKICBmb3IoY29uc3QgaXRlbSBvZiB2ZWhpY2xlRGF0YSl7CgogICAgLyogMS4gUkVORFNaw4FNIOKAkyBzesOza8O2ei9rw7Z0xZFqZWwgbsOpbGvDvGwgaXMgdWd5YW5heiAqLwogICAgY29uc3QgcGxhdGVLZXkgPSBTdHJpbmcoaXRlbS5saWNlbnNlUGxhdGUgfHwgIiIpLnRvVXBwZXJDYXNlKCkucmVwbGFjZSgvW1xzLV0vZywgIiIpLnRyaW0oKTsKICAgIGxldCByID0gcGxhdGVLZXkgPyB3aW5SZWFsdGltZUNhY2hlLmdldChwbGF0ZUtleSkgOiBudWxsOwoKICAgIC8qIDIuIHZlaGljbGVJZCDigJMgY3NhayBleHBsaWNpdCB2YWzDs2RpIG1lesWRYsWRbCAqLwogICAgaWYoIXIgJiYgaXRlbS52ZWhpY2xlSWQgJiYgd2luZG93LndpblJlYWx0aW1lVmVoaWNsZUNhY2hlKXsKICAgICAgciA9IHdpbmRvdy53aW5SZWFsdGltZVZlaGljbGVDYWNoZS5nZXQoU3RyaW5nKGl0ZW0udmVoaWNsZUlkKS50cmltKCkucmVwbGFjZSgvXkJLS18vaSwiIikpOwogICAgfQoKICAgIC8qIDMuIFRSSVAg4oCTIGNzYWsgZWd5w6lydGVsbcWxIHRhbMOhbGF0LgogICAgICAgQSBjYWNoZSBlZ3lldGxlbiBzb3J0IHTDoXJvbCwgZXrDqXJ0IHVneWFuYXpvbiBUUklQIHTDtmJiIGrDoXJtxbFuw6lsCiAgICAgICBuZW0gYWR1bmsgdmFrb24gYWRhdG90OiBlbGxlbsWRcml6esO8ayBhIHJlbmRzesOhbW90L3JvdXRlLW90IGlzLiAqLwogICAgaWYoIXIgJiYgaXRlbS50cmlwSWQpewogICAgICBjb25zdCBjYW5kaWRhdGVzID0gcm93cy5maWx0ZXIoeCA9PiBydE5vcm0oeC50cmlwKT09PXJ0Tm9ybShpdGVtLnRyaXBJZCkpOwogICAgICBpZihjYW5kaWRhdGVzLmxlbmd0aD09PTEpewogICAgICAgIHI9Y2FuZGlkYXRlc1swXTsKICAgICAgfWVsc2UgaWYoY2FuZGlkYXRlcy5sZW5ndGg+MSAmJiBpdGVtLnJvdXRlSWQpewogICAgICAgIGNvbnN0IHJyPVN0cmluZyhpdGVtLnJvdXRlSWQpLnRyaW0oKS50b1VwcGVyQ2FzZSgpOwogICAgICAgIGNvbnN0IHNhbWVSb3V0ZT1jYW5kaWRhdGVzLmZpbHRlcih4PT5TdHJpbmcoeC5yb3V0ZXx8IiIpLnRyaW0oKS50b1VwcGVyQ2FzZSgpPT09cnIpOwogICAgICAgIGlmKHNhbWVSb3V0ZS5sZW5ndGg9PT0xKSByPXNhbWVSb3V0ZVswXTsKICAgICAgfQogICAgfQoKICAgIGlmKCFyKXsKICAgICAgY29udGludWU7CiAgICB9CgogICAgLyogQ3NhayBhIFdpbk1lbmV0cmVuZCB2YWzDs2RpLAogICAgICAgZXhwbGljaXQgRk9SR0FMTUkgLyBKw4FSTcWwVMONUFVTIG1lesWRamUga2Vyw7xsIMOhdC4gKi8KICAgIGlmKHIuZm9yZ2FsbWkpewogICAgICBpdGVtLmZvcmdhbG1pID0KICAgICAgICByLmZvcmdhbG1pOwogICAgfQoKICAgIGlmKHIudmVoaWNsZVR5cGUpewogICAgICBpdGVtLnZlaGljbGVUeXBlID0KICAgICAgICByLnZlaGljbGVUeXBlOwogICAgfQogICAgaWYoci5sb3dGbG9vcj09PXRydWUgfHwgci5sb3dGbG9vcj09PWZhbHNlKXsKICAgICAgaXRlbS5sb3dGbG9vcj1yLmxvd0Zsb29yOwogICAgfQoKICAgIGlmKAogICAgICByLnRyaXAgJiYKICAgICAgIWl0ZW0udHJpcElkCiAgICApewogICAgICBpdGVtLnRyaXBJZCA9CiAgICAgICAgci50cmlwOwogICAgfQoKICAgIGlmKAogICAgICByLnJvdXRlICYmCiAgICAgICgKICAgICAgICAhaXRlbS5yb3V0ZVNob3J0TmFtZSB8fAogICAgICAgIGl0ZW0ucm91dGVTaG9ydE5hbWUgPT09ICIiCiAgICAgICkKICAgICl7CiAgICAgIGl0ZW0ucm91dGVTaG9ydE5hbWUgPQogICAgICAgIHIucm91dGU7CiAgICB9CgogICAgaXRlbS53aW5SZWFsdGltZU1hdGNoZWQgPQogICAgICB0cnVlOwoKICAgIGVucmljaGVkKys7CiAgfQoKICAvKiBGSVg4OiBhIHTDtm1lZ2VzIMOpbMWRIGrDoXJtxbF0w6FibGEgYXogZWxzxZFkbGVnZXMgYWRhdGZvcnLDoXMuCiAgICAgTmVtIGluZMOtdHVuayA0MCBqw6FybcWxcmUga8O8bMO2bi1rw7xsw7ZuIG9sZGFsLWxla8OpcsOpc2VrZXQsIG1lcnQgZXoKICAgICBmZWxlc2xlZ2VzIHRlcmhlbMOpc3Qgw6lzIG1vYmlsb24gbGFzc3Vsw6FzdC9mYWd5w6FzdCBva296aGF0LgogICAgIFLDqXN6bGV0ZXMgb2xkYWwgY3NhayBhIGZlbGhhc3puw6Fsw7Mgw6FsdGFsIGvDqXJ0IHJlbmRzesOhbXJhL21lbmV0cmUgbnnDrWxpay4gKi8KICBsZXQgZGV0YWlsRW5yaWNoZWQ9MDsKICBjb25zdCBzZWFyY2hQbGF0ZT1TdHJpbmcoJCgicGxhdGVTZWFyY2giKT8udmFsdWV8fCIiKS50cmltKCkudG9VcHBlckNhc2UoKS5yZXBsYWNlKC9bXHMtXS9nLCIiKTsKICBjb25zdCBzZWFyY2hVbml2ZXJzYWw9U3RyaW5nKCQoInVuaXZlcnNhbFNlYXJjaCIpPy52YWx1ZXx8IiIpLnRyaW0oKS50b1VwcGVyQ2FzZSgpLnJlcGxhY2UoL1tccy1dL2csIiIpOwogIGlmKHNlYXJjaFBsYXRlIHx8IHNlYXJjaFVuaXZlcnNhbCl7CiAgICBjb25zdCB3YW50ZWQ9dmVoaWNsZURhdGEuZmluZCh2PT57CiAgICAgIGNvbnN0IHA9U3RyaW5nKHY/LmxpY2Vuc2VQbGF0ZXx8IiIpLnRvVXBwZXJDYXNlKCkucmVwbGFjZSgvW1xzLV0vZywiIik7CiAgICAgIGNvbnN0IHQ9U3RyaW5nKHY/LnRyaXBJZHx8IiIpLnRvVXBwZXJDYXNlKCkucmVwbGFjZSgvXHMrL2csIiIpOwogICAgICByZXR1cm4gKHNlYXJjaFBsYXRlICYmIHA9PT1zZWFyY2hQbGF0ZSkgfHwgKHNlYXJjaFVuaXZlcnNhbCAmJiAocD09PXNlYXJjaFVuaXZlcnNhbCB8fCB0PT09c2VhcmNoVW5pdmVyc2FsKSk7CiAgICB9KTsKICAgIGlmKHdhbnRlZCAmJiAoIXdhbnRlZC5mb3JnYWxtaSB8fCAhd2FudGVkLnZlaGljbGVUeXBlIHx8IHdhbnRlZC5sb3dGbG9vcj09PW51bGwgfHwgd2FudGVkLmxvd0Zsb29yPT09dW5kZWZpbmVkKSl7CiAgICAgIHRyeXsgaWYoYXdhaXQgZW5yaWNoT25lVmVoaWNsZUZyb21XaW4od2FudGVkKSkgZGV0YWlsRW5yaWNoZWQrKzsgfWNhdGNoKGUpe30KICAgIH0KICB9CgogIGNvbnN0IGNvdW50RmllbGQ9az0+dmVoaWNsZURhdGEuZmlsdGVyKHY9PnYgJiYgdltrXSE9PW51bGwgJiYgdltrXSE9PXVuZGVmaW5lZCAmJiBTdHJpbmcodltrXSkudHJpbSgpIT09IiIpLmxlbmd0aDsKICBjb25zdCBsb3dDb3VudD12ZWhpY2xlRGF0YS5maWx0ZXIodj0+dj8ubG93Rmxvb3I9PT10cnVlIHx8IHY/Lmxvd0Zsb29yPT09ZmFsc2UpLmxlbmd0aDsKICBsb2dMaW5lKCJXaW5NZW5ldHJlbmQgZm9ycsOhc3Jla29yZDogIityb3dzLmxlbmd0aCsiIHwgcmVuZHN6w6FtLWVneWV6w6lzOiAiK2VucmljaGVkKyIgfCBGT1JHQUxNSTogIitjb3VudEZpZWxkKCJmb3JnYWxtaSIpKyIgfCBKw4FSTcWwVMONUFVTOiAiK2NvdW50RmllbGQoInZlaGljbGVUeXBlIikrIiB8IEFMQUNTT05ZUEFETMOTUyBleHBsaWNpdCDDqXJ0w6lrOiAiK2xvd0NvdW50KyIuIik7CiAgaWYoZW5yaWNoZWQgfHwgZGV0YWlsRW5yaWNoZWQpewogICAgbG9nTGluZSgiV2luTWVuZXRyZW5kIGlsbGVzenR2ZTogIisoZW5yaWNoZWQrZGV0YWlsRW5yaWNoZWQpLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKyIgasOhcm3FsS4iKTsKICAgIHNhZmVSZW5kZXJBbGwoIldpbk1lbmV0cmVuZCBGSVg4Iik7CiAgfQp9CgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgV0lOTUVORVRSRU5EIOKAkyBWQUzDk1MgRk9SUsOBU0tBUENTT0xBVAoKICAgRk9OVE9TOgogICAtIE5lbSBuZXZlesO8bmsgcmVuZHN6w6Ftb3QgdmFneSB2ZWhpY2xlSWQtdCBGT1JHQUxNSS1uYWsuCiAgIC0gTmVtIGd5w6FydHVuayBELi4uIG1lbmV0YXpvbm9zw610w7N0LgogICAtIENzYWsgYWtrb3Iga8Opc3rDvGwgbWVuZXRsaW5rLCBoYSBhIHZhbMOzZGkgdHJpcElkIEQuLi4gZm9ybcOhdHVtw7ouCiAgIC0gQSByZW5kc3rDoW1ob3ogYSB2YWzDs2RpIEZVVMOBUi9XaW5NZW5ldHJlbmQgasOhcm3FsXTDtnJ0w6luZXRpIG9sZGFsCiAgICAgbnlpdGhhdMOzIG1lZy4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBsb2NhbERhdGVZbWQoKXsKCiAgY29uc3QgZCA9CiAgICBuZXcgRGF0ZSgpOwoKICBjb25zdCB5ID0KICAgIGQuZ2V0RnVsbFllYXIoKTsKCiAgY29uc3QgbSA9CiAgICBTdHJpbmcoZC5nZXRNb250aCgpKzEpLnBhZFN0YXJ0KDIsIjAiKTsKCiAgY29uc3QgZGF5ID0KICAgIFN0cmluZyhkLmdldERhdGUoKSkucGFkU3RhcnQoMiwiMCIpOwoKICByZXR1cm4geSArICItIiArIG0gKyAiLSIgKyBkYXk7Cgp9CgoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBXSU5NRU5FVFJFTkQg4oCTIEFVVE9NQVRJS1VTIFZBTMOTUyBBREFUS0FQQ1NPTEFUCgogICBBIEJLSyBHVEZTLVJUIMO2bm1hZ8OhYmFuIHNvayBCS1YtasOhcm3FsW7DqWwgbmVtIGFkamEgYQogICBGT1JHQUxNSSAvIErDgVJNxbBUw41QVVMgLyBCTE9LSyBhZGF0b2thdC4KCiAgIEl0dCBhIHZhbMOzZGkgUkVORFNaw4FNICsgdmFsw7NkaSBELi4uIFRSSVAgYWxhcGrDoW4KICAgbWVncHLDs2LDoWxqdWsga8O2enZldGxlbsO8bCBraW9sdmFzbmkgYSBXaW5NZW5ldHJlbmQKICAgc3plcnZlcm9sZGFsaSBvbGRhbMOhdC4KCiAgIEZPTlRPUzoKICAgLSBuaW5jcyBraXRhbMOhbHQgYWRhdDsKICAgLSBjc2FrIGEgV2luTWVuZXRyZW5kIG9sZGFsw6FuIHTDqW55bGVnZXNlbiBtZWd0YWzDoWx0CiAgICAgbWV6xZF0IMOtcmp1ayBiZTsKICAgLSBDT1JTL2hvenrDoWbDqXLDqXNpIGhpYmEgZXNldMOpbiBOSU5DUyBBREFUIG1hcmFkOwogICAtIGF6IGVyZWRldGkgbcWxa8O2ZMWRIEJLSyBHVEZTLVJUIGFkYXRvdCBuZW0gw61yanVrIGZlbMO8bC4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgoKZnVuY3Rpb24gaXNMaWtlbHlCdXNQbGF0ZSh2YWx1ZSl7CiAgY29uc3QgeCA9IFN0cmluZyh2YWx1ZSB8fCAiIikudHJpbSgpLnRvVXBwZXJDYXNlKCk7CiAgcmV0dXJuIC9eW0EtWsOBw4nDjcOTw5bFkMOaw5zFsF17Myw0fVswLTldezN9JC8udGVzdCh4KTsKfQoKZnVuY3Rpb24gd21DbGVhblRleHQodmFsdWUpewogIHJldHVybiBTdHJpbmcodmFsdWUgfHwgIiIpCiAgICAucmVwbGFjZSgvXHUwMGEwL2csIiAiKQogICAgLnJlcGxhY2UoL1sgXHRdKy9nLCIgIikKICAgIC50cmltKCk7Cn0KCmZ1bmN0aW9uIHdtRmluZExhYmVsZWRWYWx1ZSh0ZXh0LCBsYWJlbHMpewogIGNvbnN0IGxpbmVzID0gU3RyaW5nKHRleHQgfHwgIiIpCiAgICAuc3BsaXQoU3RyaW5nLmZyb21DaGFyQ29kZSgxMCkpCiAgICAubWFwKHdtQ2xlYW5UZXh0KQogICAgLmZpbHRlcihCb29sZWFuKTsKCiAgY29uc3QgZXNjID0gbGFiZWwgPT4gU3RyaW5nKGxhYmVsKS5yZXBsYWNlKC9bLiorP14ke30oKXxbXF1cXF0vZywiXFwkJiIpOwoKICBmb3IobGV0IGk9MDtpPGxpbmVzLmxlbmd0aDtpKyspewogICAgY29uc3QgbGluZSA9IGxpbmVzW2ldOwoKICAgIGZvcihjb25zdCBsYWJlbCBvZiBsYWJlbHMpewogICAgICBjb25zdCBjbGVhbkxhYmVsID0gd21DbGVhblRleHQobGFiZWwpOwogICAgICBjb25zdCByZVZhbHVlID0gbmV3IFJlZ0V4cCgiXiIgKyBlc2MoY2xlYW5MYWJlbCkgKyAiXFxzKjo/XFxzKiguKykkIiwiaSIpOwogICAgICBjb25zdCByZU9ubHkgPSBuZXcgUmVnRXhwKCJeIiArIGVzYyhjbGVhbkxhYmVsKSArICJcXHMqOj9cXHMqJCIsImkiKTsKCiAgICAgIGNvbnN0IG0gPSBsaW5lLm1hdGNoKHJlVmFsdWUpOwogICAgICBpZihtICYmIHdtQ2xlYW5UZXh0KG1bMV0pKSByZXR1cm4gd21DbGVhblRleHQobVsxXSk7CgogICAgICAvKiBXaW5NZW5ldHJlbmQgZWd5ZXMgb2xkYWxhaW4gYSBjw61ta2Ugw6lzIGF6IMOpcnTDqWsga8O8bMO2biBzb3JiYW4gdmFuLiAqLwogICAgICBpZihyZU9ubHkudGVzdChsaW5lKSAmJiBsaW5lc1tpKzFdKXsKICAgICAgICBjb25zdCBuZXh0ID0gd21DbGVhblRleHQobGluZXNbaSsxXSk7CiAgICAgICAgaWYobmV4dCAmJiAhbGFiZWxzLnNvbWUoeCA9PiByZU9ubHkudGVzdChuZXh0KSkpIHJldHVybiBuZXh0OwogICAgICB9CiAgICB9CiAgfQoKICByZXR1cm4gbnVsbDsKfQoKZnVuY3Rpb24gd21FeHRyYWN0QmxvY2tJZCh0ZXh0KXsKICBjb25zdCBtID0gU3RyaW5nKHRleHQgfHwgIiIpLm1hdGNoKAogICAgLyg/OkJsb2NrXHMqaWR8Qmxva2tccyphem9ub3NbacOtXXRbb8OzXSlccyo6P1xzKihcZCspL2kKICApOwogIHJldHVybiBtID8gbVsxXSA6IG51bGw7Cn0KCmZ1bmN0aW9uIHdtRXh0cmFjdFZlaGljbGVOdW1iZXIodGV4dCl7CiAgY29uc3QgbSA9IFN0cmluZyh0ZXh0IHx8ICIiKS5tYXRjaCgKICAgIC8oPzpWZWhpY2xlI3xKW2HDoV1ybVt1xbFdIylccyo6P1xzKihbQS1aYS16MC05X10rKS9pCiAgKTsKICByZXR1cm4gbSA/IG1bMV0gOiBudWxsOwp9CgpmdW5jdGlvbiB3bUV4dHJhY3RMb3dGbG9vcih0ZXh0KXsKICBjb25zdCB0ID0gU3RyaW5nKHRleHQgfHwgIiIpOwoKICBpZigvKD86QWxhY3NvbnlwYWRsW2/Ds11zfGxvd2Zsb29yfGxvd1xzKmZsb29yKVxzKjo/XHMqKD86SWdlbnxZZXN8VHJ1ZXwxKVxiL2kudGVzdCh0KSl7CiAgICByZXR1cm4gdHJ1ZTsKICB9CgogIGlmKC8oPzpBbGFjc29ueXBhZGxbb8OzXXN8bG93Zmxvb3J8bG93XHMqZmxvb3IpXHMqOj9ccyooPzpOZW18Tm98RmFsc2V8MClcYi9pLnRlc3QodCkpewogICAgcmV0dXJuIGZhbHNlOwogIH0KCiAgcmV0dXJuIG51bGw7Cn0KCmZ1bmN0aW9uIHdtRXh0cmFjdEZpZWxkcyhodG1sKXsKICBjb25zdCBwYXJzZXIgPSBuZXcgRE9NUGFyc2VyKCk7CiAgY29uc3QgZG9jID0gcGFyc2VyLnBhcnNlRnJvbVN0cmluZyhTdHJpbmcoaHRtbCB8fCAiIiksICJ0ZXh0L2h0bWwiKTsKICBjb25zdCB0ZXh0ID0gZG9jLmJvZHkgPyAoZG9jLmJvZHkuaW5uZXJUZXh0IHx8IGRvYy5ib2R5LnRleHRDb250ZW50IHx8ICIiKSA6ICIiOwoKICBjb25zdCByZXN1bHQgPSB7CiAgICBmb3JnYWxtaTogd21GaW5kTGFiZWxlZFZhbHVlKHRleHQsWyJGb3JnYWxtaSBzesOhbSIsIkZvcmdhbG1pIHN6YW0iLCJGb3JnYWxtaSJdKSwKICAgIHZlaGljbGVUeXBlOiB3bUZpbmRMYWJlbGVkVmFsdWUodGV4dCxbIkrDoXJtxbEgdMOtcHVzIiwiSsOhcm3FsXTDrXB1cyIsIkphcm11IHRpcHVzIiwiSmFybXV0w61wdXMiXSksCiAgICBibG9ja0lkOiB3bUV4dHJhY3RCbG9ja0lkKHRleHQpLAogICAgYmxvY2tWZWhpY2xlTnVtYmVyOiB3bUV4dHJhY3RWZWhpY2xlTnVtYmVyKHRleHQpLAogICAgbG93Rmxvb3I6IHdtRXh0cmFjdExvd0Zsb29yKHRleHQpCiAgfTsKCiAgLyogVMOhYmzDoXphdG9zIG9sZGFsb24gYSBjw61ta2Ugw6lzIGF6IMOpcnTDqWsga8O8bMO2biA8dGQ+LWJlbiBsZWhldC4gKi8KICBjb25zdCBub3JtID0gdiA9PiB3bUNsZWFuVGV4dCh2KS50b0xvd2VyQ2FzZSgpLm5vcm1hbGl6ZSgiTkZEIikucmVwbGFjZSgvW1x1MDMwMC1cdTAzNmZdL2csIiIpOwogIGNvbnN0IGxhYmVsU2V0ID0gbmV3IFNldChbCiAgICAiZm9yZ2FsbWkgc3phbSIsImZvcmdhbG1pIiwiamFybXUgdGlwdXMiLCJqYXJtdXTDrXB1cyIsImphcm11IHRpcHVzIiwiYmxvY2sgaWQiLCJibG9rayBhem9ub3NpdG8iLCJ2ZWhpY2xlIyIsImphcm11IyIsImFsYWNzb255cGFkbG9zIgogIF0pOwogIGZvcihjb25zdCB0ciBvZiBbLi4uZG9jLnF1ZXJ5U2VsZWN0b3JBbGwoInRyIildKXsKICAgIGNvbnN0IGNlbGxzPVsuLi50ci5xdWVyeVNlbGVjdG9yQWxsKCJ0aCx0ZCIpXS5tYXAoeD0+d21DbGVhblRleHQoeC50ZXh0Q29udGVudCkpOwogICAgaWYoY2VsbHMubGVuZ3RoPDIpIGNvbnRpbnVlOwogICAgZm9yKGxldCBpPTA7aTxjZWxscy5sZW5ndGgtMTtpKyspewogICAgICBjb25zdCBrZXk9bm9ybShjZWxsc1tpXSk7CiAgICAgIGNvbnN0IHZhbHVlPXdtQ2xlYW5UZXh0KGNlbGxzW2krMV0pOwogICAgICBpZighdmFsdWUgfHwgIWxhYmVsU2V0LmhhcyhrZXkpKSBjb250aW51ZTsKICAgICAgaWYoIXJlc3VsdC5mb3JnYWxtaSAmJiAoa2V5PT09ImZvcmdhbG1pIHN6YW0iIHx8IGtleT09PSJmb3JnYWxtaSIpKSByZXN1bHQuZm9yZ2FsbWk9dmFsdWU7CiAgICAgIGlmKCFyZXN1bHQudmVoaWNsZVR5cGUgJiYgKGtleT09PSJqYXJtdSB0aXB1cyIgfHwga2V5PT09Imphcm11dMOtcHVzIikpIHJlc3VsdC52ZWhpY2xlVHlwZT12YWx1ZTsKICAgICAgaWYoIXJlc3VsdC5ibG9ja0lkICYmIChrZXk9PT0iYmxvY2sgaWQiIHx8IGtleT09PSJibG9rayBhem9ub3NpdG8iKSl7CiAgICAgICAgY29uc3QgbT12YWx1ZS5tYXRjaCgvXGQrLyk7IGlmKG0pIHJlc3VsdC5ibG9ja0lkPW1bMF07CiAgICAgIH0KICAgICAgaWYoIXJlc3VsdC5ibG9ja1ZlaGljbGVOdW1iZXIgJiYgKGtleT09PSJ2ZWhpY2xlIyIgfHwga2V5PT09Imphcm11IyIpKSByZXN1bHQuYmxvY2tWZWhpY2xlTnVtYmVyPXZhbHVlOwogICAgICBpZihyZXN1bHQubG93Rmxvb3I9PT1udWxsICYmIGtleT09PSJhbGFjc29ueXBhZGxvcyIpewogICAgICAgIGlmKC9eKGlnZW58eWVzfHRydWV8MSkkL2kudGVzdCh2YWx1ZSkpIHJlc3VsdC5sb3dGbG9vcj10cnVlOwogICAgICAgIGVsc2UgaWYoL14obmVtfG5vfGZhbHNlfDApJC9pLnRlc3QodmFsdWUpKSByZXN1bHQubG93Rmxvb3I9ZmFsc2U7CiAgICAgIH0KICAgIH0KICB9CgogIC8qCiAgICAgRk9OVE9TIEZJWDI4OgogICAgIEEgV2luTWVuZXRyZW5kIGrDoXJtxbF0w7ZydMOpbmV0aSBvbGRhbMOhbiBhIEZPUkdBTE1JIG5lbQogICAgICJGb3JnYWxtaSBzesOhbTogLi4uIiBmZWxpcmF0a8OpbnQgc3plcmVwZWwsIGhhbmVtIGEKICAgICBLZXpkZXQgfCBWw6lnIHwgVmlzem9ueWxhdCB8IEZvcmdhbG1pIHTDoWJsw6F6YXRiYW4uCiAgICAgVWd5YW5leiBpZ2F6IGF6IG9ubGluZSBqw6FybcWxdMOhYmzDoXJhIGlzLgogICAgIEEgdMOhYmzDoXphdG9zLCB2YWzDs2RpIMOpcnTDqWtldCBlesOpcnQga8O8bMO2biBraW9sdmFzc3VrLgogICovCiAgZm9yKGNvbnN0IHRhYmxlIG9mIFsuLi5kb2MucXVlcnlTZWxlY3RvckFsbCgidGFibGUiKV0pewogICAgY29uc3QgdHJzPVsuLi50YWJsZS5xdWVyeVNlbGVjdG9yQWxsKCJ0ciIpXTsKICAgIGlmKCF0cnMubGVuZ3RoKSBjb250aW51ZTsKICAgIGxldCBoZWFkZXI9W107CiAgICBsZXQgaGVhZGVyUm93PW51bGw7CiAgICBmb3IoY29uc3QgdHIgb2YgdHJzKXsKICAgICAgY29uc3QgY2VsbHM9Wy4uLnRyLnF1ZXJ5U2VsZWN0b3JBbGwoInRoLHRkIildLm1hcCh4PT53bUNsZWFuVGV4dCh4LnRleHRDb250ZW50KSk7CiAgICAgIGNvbnN0IG49Y2VsbHMubWFwKG5vcm0pOwogICAgICBpZihuLnNvbWUoeD0+eD09PSJmb3JnYWxtaSIpICYmIChuLnNvbWUoeD0+eD09PSJ2aXN6b255bGF0IikgfHwgbi5zb21lKHg9Png9PT0iamFyYXQiKSB8fCBuLnNvbWUoeD0+eD09PSJqYXJtdSIpKSl7CiAgICAgICAgaGVhZGVyPWNlbGxzOyBoZWFkZXJSb3c9dHI7IGJyZWFrOwogICAgICB9CiAgICB9CiAgICBpZighaGVhZGVyUm93KSBjb250aW51ZTsKICAgIGNvbnN0IGhuPWhlYWRlci5tYXAobm9ybSk7CiAgICBjb25zdCBmaT1obi5pbmRleE9mKCJmb3JnYWxtaSIpOwogICAgY29uc3Qgdmk9aG4uaW5kZXhPZigidmlzem9ueWxhdCIpPj0wID8gaG4uaW5kZXhPZigidmlzem9ueWxhdCIpIDogaG4uaW5kZXhPZigiamFyYXQiKTsKICAgIGNvbnN0IHRpPWhuLmluZGV4T2YoImphcm11IHRpcHVzIik7CiAgICBjb25zdCBsaT1obi5pbmRleE9mKCJhbGFjc29ueXBhZGxvcyIpOwogICAgZm9yKGNvbnN0IHRyIG9mIHRycyl7CiAgICAgIGlmKHRyPT09aGVhZGVyUm93IHx8IHRyLnF1ZXJ5U2VsZWN0b3IoInRoIikpIGNvbnRpbnVlOwogICAgICBjb25zdCBjPVsuLi50ci5xdWVyeVNlbGVjdG9yQWxsKCJ0ZCIpXS5tYXAoeD0+d21DbGVhblRleHQoeC50ZXh0Q29udGVudCkpOwogICAgICBpZighYy5sZW5ndGgpIGNvbnRpbnVlOwogICAgICBpZighcmVzdWx0LmZvcmdhbG1pICYmIGZpPj0wICYmIGNbZmldKSByZXN1bHQuZm9yZ2FsbWk9Y1tmaV07CiAgICAgIGlmKCFyZXN1bHQudmVoaWNsZVR5cGUgJiYgdGk+PTAgJiYgY1t0aV0pIHJlc3VsdC52ZWhpY2xlVHlwZT1jW3RpXTsKICAgICAgaWYocmVzdWx0Lmxvd0Zsb29yPT09bnVsbCAmJiBsaT49MCAmJiBjW2xpXSl7CiAgICAgICAgaWYoL14oaWdlbnx5ZXN8dHJ1ZXwxKSQvaS50ZXN0KGNbbGldKSkgcmVzdWx0Lmxvd0Zsb29yPXRydWU7CiAgICAgICAgZWxzZSBpZigvXihuZW18bm98ZmFsc2V8MCkkL2kudGVzdChjW2xpXSkpIHJlc3VsdC5sb3dGbG9vcj1mYWxzZTsKICAgICAgfQogICAgfQogIH0KCiAgLyogRWd5c29yb3MgSFRNTC90ZXh0IHRhcnRhbMOpa29rLiAqLwogIGlmKCFyZXN1bHQuZm9yZ2FsbWkpewogICAgY29uc3QgbT10ZXh0Lm1hdGNoKC9Gb3JnYWxtaVxzKig/OnN6w6FtfHN6YW0pP1xzKjo/XHMqKFtBLVphLXowLTlfLy1dKykvaSk7CiAgICBpZihtKSByZXN1bHQuZm9yZ2FsbWk9d21DbGVhblRleHQobVsxXSk7CiAgfQogIGlmKCFyZXN1bHQudmVoaWNsZVR5cGUpewogICAgY29uc3QgbT10ZXh0Lm1hdGNoKC9Kw6FybcWxXHMqdMOtcHVzXHMqOj9ccyooW15cbnw8XSs/KSg/PVxzKyg/OlRlbGVwaGVseXxGb3JnYWxtaXxEw6F0dW18QmxvY2t8Qmxva2t8SsOhcm3FsSMpfFxzKiQpL2kpOwogICAgaWYobSkgcmVzdWx0LnZlaGljbGVUeXBlPXdtQ2xlYW5UZXh0KG1bMV0pOwogIH0KICBpZighcmVzdWx0LmZvcmdhbG1pIHx8ICFyZXN1bHQudmVoaWNsZVR5cGUpewogICAgY29uc3Qgcm93cz13bUV4dHJhY3RNYXJrZG93blJvd3ModGV4dCk7CiAgICBpZihyb3dzLmxlbmd0aCl7CiAgICAgIGlmKCFyZXN1bHQuZm9yZ2FsbWkpIHJlc3VsdC5mb3JnYWxtaT1yb3dzWzBdLmZvcmdhbG1pfHxudWxsOwogICAgICBpZighcmVzdWx0LnZlaGljbGVUeXBlKSByZXN1bHQudmVoaWNsZVR5cGU9cm93c1swXS52ZWhpY2xlVHlwZXx8bnVsbDsKICAgIH0KICB9CiAgcmV0dXJuIHJlc3VsdDsKfQoKZnVuY3Rpb24gd21TbHVnKHZhbHVlKXsKICByZXR1cm4gU3RyaW5nKHZhbHVlfHwnJykKICAgIC5ub3JtYWxpemUoJ05GRCcpLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCcnKQogICAgLnRvTG93ZXJDYXNlKCkudHJpbSgpCiAgICAucmVwbGFjZSgvW15hLXowLTldKy9nLCctJykKICAgIC5yZXBsYWNlKC9eLSt8LSskL2csJycpOwp9CgpmdW5jdGlvbiB3bVJvdXRlQ29kZShpdGVtKXsKICBjb25zdCByPVN0cmluZyhpdGVtPy5yb3V0ZVNob3J0TmFtZXx8aXRlbT8ucm91dGV8fCcnKS50cmltKCk7CiAgaWYoIXIpIHJldHVybiAnJzsKICByZXR1cm4gL15cZCskLy50ZXN0KHIpID8gcisnMCcgOiByOwp9CgpmdW5jdGlvbiB3aW5NZW5ldHJlbmRMaW5rcyhpdGVtKXsKICBjb25zdCBwbGF0ZT1TdHJpbmcoaXRlbT8ubGljZW5zZVBsYXRlfHwnJykudHJpbSgpOwogIGNvbnN0IHRyaXBJZD1TdHJpbmcoaXRlbT8udHJpcElkfHwnJykudHJpbSgpOwogIGNvbnN0IHJvdXRlPVN0cmluZyhpdGVtPy5yb3V0ZVNob3J0TmFtZXx8aXRlbT8ucm91dGV8fCcnKS50cmltKCk7CiAgY29uc3Qgcm91dGVDb2RlPXdtUm91dGVDb2RlKGl0ZW0pOwogIGNvbnN0IGZvcmdhbG1pPVN0cmluZyhpdGVtPy5mb3JnYWxtaXx8JycpLnRyaW0oKTsKICBjb25zdCBibG9ja0lkPVN0cmluZyhpdGVtPy5ibG9ja0lkfHwnJykudHJpbSgpOwogIGNvbnN0IHN0b3BJZD1TdHJpbmcoaXRlbT8uc3RvcElkfHwnJykudHJpbSgpOwogIGNvbnN0IHN0b3BOYW1lPVN0cmluZyhpdGVtPy5zdG9wTmFtZXx8aXRlbT8ubmVhcmVzdFN0b3A/Lm5hbWV8fGl0ZW0/LnN0b3B8fCcnKS50cmltKCk7CiAgY29uc3QgbGlua3M9W107CiAgY29uc3QgYWRkPShsYWJlbCx1cmwpPT5saW5rcy5wdXNoKCc8YSBjbGFzcz0id21MaW5rIiBocmVmPSInK3VybCsnIiB0YXJnZXQ9Il9ibGFuayIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBvbmNsaWNrPSJldmVudC5zdG9wUHJvcGFnYXRpb24oKSI+JytsYWJlbCsnPC9hPicpOwoKICAvKiBBIG3DoXIgbWVnbMOpdsWRIGvDqXQgYWxhcGxpbmsgbWVnbWFyYWQuICovCiAgaWYocGxhdGUpIGFkZCgnSsOBUk3FsFTDllJUw4lORVQnLCdodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvaGlzdG9yeS92ZWhpY2xlcy8nK2VuY29kZVVSSUNvbXBvbmVudChwbGF0ZSkrJz9kYXRlPScrbG9jYWxEYXRlWW1kKCkpOwogIGVsc2UgbGlua3MucHVzaCgnPHNwYW4gY2xhc3M9IndtTWlzc2luZyI+SsOBUk3FsFTDllJUw4lORVQ6IE5JTkNTIEFEQVQ8L3NwYW4+Jyk7CgogIGNvbnN0IGZtPWZvcmdhbG1pLm1hdGNoKC9eRig/OjAqKT8oXGQrKSQvaSk7CiAgaWYocm91dGVDb2RlICYmIGZtKSBhZGQoJ0ZPUkdBTE1JIC8gQkxPS0snLCdodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvaGlzdG9yeS9saW5lcy8nK2VuY29kZVVSSUNvbXBvbmVudChyb3V0ZUNvZGUpKycvJytlbmNvZGVVUklDb21wb25lbnQoZm1bMV0pKyc/ZGF0ZT0nK2xvY2FsRGF0ZVltZCgpKTsKICBlbHNlIGxpbmtzLnB1c2goJzxzcGFuIGNsYXNzPSJ3bU1pc3NpbmciPkZPUkdBTE1JIC8gQkxPS0s6IE5JTkNTIEFEQVQ8L3NwYW4+Jyk7CgogIC8qIMOaSjogYXogYWRvdHQgasOhcmF0IMO2c3N6ZXMgYWt0dcOhbGlzIGrDoXJtxbF2ZS4gKi8KICBpZihyb3V0ZUNvZGUpIGFkZCgnSsOBUkFUIErDgVJNxbBWRUknLCdodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvYnVkYXBlc3QvbGF0ZXN0L2xpbmVzLycrZW5jb2RlVVJJQ29tcG9uZW50KHJvdXRlQ29kZSkrJy92ZWhpY2xlcz9kYXRlPScrbG9jYWxEYXRlWW1kKCkpOwoKICAvKiDDmko6IGvDtnrDtnMgRlVUw4FSIGrDoXJtxbF0w6FibGEg4oCTIG5lbSBrw7Z0w7xuayBob3p6w6Ega2l0YWzDoWx0IGF6b25vc8OtdMOzdC4gKi8KICBhZGQoJ0ZVVMOBUiBKw4FSTcWwVMOBQkxBJywnaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL3ZlaGljbGVzP21vcmVfaW5mbz0yJyk7CgogIC8qIMOaSjogYXogYWRvdHQgdm9uYWwgRlVUw4FSIHTDtnJ0w6luZXRlLiAqLwogIGlmKHJvdXRlQ29kZSkgYWRkKCdKw4FSQVQgVMOWUlTDiU5FVCcsJ2h0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9mdXRhci9oaXN0b3J5L2xpbmVzLycrZW5jb2RlVVJJQ29tcG9uZW50KHJvdXRlQ29kZSkrJz9kYXRlPScrbG9jYWxEYXRlWW1kKCkpOwoKICAvKiDDmko6IHBvbnRvcyBtZW5ldGxhcCwgaGEgdmFsw7NkaSBELi4uIHRyaXBJZCDDoWxsIHJlbmRlbGtlesOpc3JlLiAqLwogIGlmKC9eRFswLTldKyQvaS50ZXN0KHRyaXBJZCkpIGFkZCgnTUVORVQgVMOBQkxBJywnaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL3RyaXAvJytlbmNvZGVVUklDb21wb25lbnQodHJpcElkKSsnP2RhdGU9Jytsb2NhbERhdGVZbWQoKSk7CgogIC8qIMOaSjogcG9udG9zIGJsb2trb2xkYWwsIGhhIHZhbMOzZGkgbnVtZXJpa3VzIGJsb2trYXpvbm9zw610w7Mgw6FsbCByZW5kZWxrZXrDqXNyZS4gKi8KICBpZigvXlxkKyQvLnRlc3QoYmxvY2tJZCkpIGFkZCgnQkxPS0sgJytlc2NhcGVIdG1sKGJsb2NrSWQpLCdodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvYnVkYXBlc3QvbGF0ZXN0L2Jsb2NrLycrZW5jb2RlVVJJQ29tcG9uZW50KGJsb2NrSWQpKyc/ZGF0ZT0nK2xvY2FsRGF0ZVltZCgpKTsKCiAgLyogw5pKOiBtZWfDoWxsw7MgRlVUw4FSIG9sZGFsYS4gKi8KICBpZihzdG9wSWQpIGFkZCgnTUVHw4FMTMOTJywnaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL3N0b3AvJytlbmNvZGVVUklDb21wb25lbnQoc3RvcElkKSk7CgogIC8qIMOaSjogbWVnw6FsbMOzIGluZHVsw6FzYWkuIEEgc2x1ZyBraXrDoXLDs2xhZyBhIHZhbMOzcyBzdG9wX25hbWUtYsWRbCBrw6lzesO8bC4gKi8KICBpZihzdG9wSWQgJiYgc3RvcE5hbWUpewogICAgY29uc3Qgc2x1Zz13bVNsdWcoc3RvcE5hbWUpOwogICAgaWYoc2x1ZykgYWRkKCdJTkRVTMOBU09LJywnaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2J1ZGFwZXN0L2xhdGVzdC9zdGF0aW9ucy8nK2VuY29kZVVSSUNvbXBvbmVudChzbHVnKSsnLycrZW5jb2RlVVJJQ29tcG9uZW50KHN0b3BJZCkrJy9kZXBhcnR1cmVzP2RhdGU9Jytsb2NhbERhdGVZbWQoKSk7CiAgfQoKICAvKiDDmko6IHRlbGplcyBGVVTDgVIgdMO2cnTDqW5ldGkgdm9uYWxsaXN0YS4gKi8KICBhZGQoJ0ZVVMOBUiBUw5ZSVMOJTkVUSSBWT05BTEFLJywnaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMnKTsKCiAgcmV0dXJuIGxpbmtzLmpvaW4oJyAnKTsKfQoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIErDgVJNxbAgS8OBUlRZQQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIHZlaGljbGVDYXJkKAogIGl0ZW0KKXsKCiAgY29uc3QgZGVsYXkgPSBkZWxheUhUTUwoaXRlbS5kZWxheVNlY29uZHMpOwoKICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiZGl2Iik7CiAgY2FyZC5jbGFzc05hbWUgPSAidmVoaWNsZUNhcmQiOwoKICBjb25zdCBsb3dGbG9vciA9CiAgICBpdGVtLmxvd0Zsb29yID09PSBudWxsIHx8IGl0ZW0ubG93Rmxvb3IgPT09IHVuZGVmaW5lZAogICAgICA/ICJOSU5DUyBBREFUIgogICAgICA6IChpdGVtLmxvd0Zsb29yID09PSB0cnVlIHx8IFN0cmluZyhpdGVtLmxvd0Zsb29yKS50b0xvd2VyQ2FzZSgpID09PSAidHJ1ZSIgfHwgU3RyaW5nKGl0ZW0ubG93Rmxvb3IpID09PSAiMSIgPyAiSUdFTiIgOiAiTkVNIik7CgogIGNhcmQuaW5uZXJIVE1MID0gYAogICAgPGRpdiBjbGFzcz0idmVoaWNsZVRvcCI+CiAgICAgIDxkaXYgY2xhc3M9InZlaGljbGVUaXRsZSI+8J+ajSAke2VzY2FwZUh0bWwodmFsKGl0ZW0ucm91dGVTaG9ydE5hbWUgIT09ICIiID8gaXRlbS5yb3V0ZVNob3J0TmFtZSA6IGl0ZW0ucm91dGVJZCkpfTwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJzb3VyY2VUYWciPiR7ZXNjYXBlSHRtbChzb3VyY2VMYWJlbChpdGVtKSl9PC9kaXY+CiAgICA8L2Rpdj4KCiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+SsOBUkFUPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChyb3V0ZURpc3BsYXkoaXRlbSkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5MQUJFTDwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0ubGFiZWwpKX08L3NwYW4+PC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+TUVHw4FMTMOTPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChzdG9wRGlzcGxheShpdGVtKSl9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPlNUT1AgSUQ8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLnN0b3BJZCkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5TVE9QIFNPUlJFTkQ8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLnN0b3BTZXF1ZW5jZSkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5FTFTDiVLDiVM8L2I+PHNwYW4+JHtkZWxheX08L3NwYW4+PC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+SsOBUk3FsFTDjVBVUzwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0udmVoaWNsZVR5cGUpKX08L3NwYW4+PC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+QUxBQ1NPTllQQURMw5NTPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbChsb3dGbG9vcil9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPlJFTkRTWsOBTTwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0ubGljZW5zZVBsYXRlKSl9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPkZPUkdBTE1JPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbCh2YWwoaXRlbS5mb3JnYWxtaSkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5TRUJFU1PDiUc8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHNwZWVkVGV4dChpdGVtLnNwZWVkS21oKSl9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPlNBSsOBVCBHUFM8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKGttVGV4dChpdGVtLmdwc0Rpc3RhbmNlS20pKX08L3NwYW4+PC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+VFJJUDwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0udHJpcElkKSl9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPkJMT0tLIEFaT05PU8ONVMOTPC9iPjxzcGFuPiR7ZXNjYXBlSHRtbCh2YWwoaXRlbS5ibG9ja0lkKSl9PC9zcGFuPjwvZGl2PgoKICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5GT1JEQTwvYj48c3Bhbj4ke2VzY2FwZUh0bWwoZm9yZERpc3BsYXkoaXRlbSkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5Kw4FSTcWwIzwvYj48c3Bhbj4ke2VzY2FwZUh0bWwodmFsKGl0ZW0uYmxvY2tWZWhpY2xlTnVtYmVyKSl9PC9zcGFuPjwvZGl2PgogICAgPGRpdiBjbGFzcz0iZmllbGQiPjxiPkrDgVJNxbAgSUQ8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKHZhbChpdGVtLnZlaGljbGVJZCkpfTwvc3Bhbj48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImZpZWxkIj48Yj5HUFM8L2I+PHNwYW4+JHtlc2NhcGVIdG1sKE51bWJlci5pc0Zpbml0ZShpdGVtLmxhdCkgJiYgTnVtYmVyLmlzRmluaXRlKGl0ZW0ubG9uKSA/IGl0ZW0ubGF0LnRvRml4ZWQoOCkrIiwgIitpdGVtLmxvbi50b0ZpeGVkKDgpIDogIk5JTkNTIEFEQVQiKX08L3NwYW4+PC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+V0lOTUVORVRSRU5EPC9iPjxzcGFuPiR7d2luTWVuZXRyZW5kTGlua3MoaXRlbSl9PC9zcGFuPjwvZGl2PgogIGA7CgogIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLCBhc3luYyAoKT0+ewogICAgaWYodHlwZW9mIHdpbmRvdy5maXgzNUVucmljaFZlaGljbGUgPT09ICJmdW5jdGlvbiIgJiYgaXRlbS5saWNlbnNlUGxhdGUpewogICAgICB0cnl7CiAgICAgICAgY29uc3QgY2hhbmdlZD1hd2FpdCB3aW5kb3cuZml4MzVFbnJpY2hWZWhpY2xlKGl0ZW0pOwogICAgICAgIGlmKGNoYW5nZWQpIHNhZmVSZW5kZXJBbGwoImPDqWx6b3R0IGrDoXJtxbEtYWRhdGZyaXNzw610w6lzIik7CiAgICAgIH1jYXRjaChlKXt9CiAgICB9CiAgICBpZihtYXAgJiYgTnVtYmVyLmlzRmluaXRlKGl0ZW0ubGF0KSAmJiBOdW1iZXIuaXNGaW5pdGUoaXRlbS5sb24pKXsKICAgICAgbWFwLnNldFZpZXcoW2l0ZW0ubGF0LGl0ZW0ubG9uXSxNYXRoLm1heChtYXAuZ2V0Wm9vbSgpLDE1KSx7YW5pbWF0ZTp0cnVlfSk7CiAgICAgIGlmKGl0ZW0ubWFya2VyKSBpdGVtLm1hcmtlci5vcGVuUG9wdXAoKTsKICAgIH0KICB9KTsKCiAgcmV0dXJuIGNhcmQ7Cn0KCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBMSVNUQQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIHJlbmRlclZlaGljbGVzKCl7CgogIGNvbnN0IGxpc3QgPSAkKCJ2ZWhpY2xlTGlzdCIpOwogIGlmKCFsaXN0KSByZXR1cm47CgogIGxpc3QuaW5uZXJIVE1MID0gIiI7CgogIGNvbnN0IG1vYmlsZSA9IHdpbmRvdy5pbm5lcldpZHRoIDw9IDcwMDsKICBjb25zdCBsaW1pdCA9IG1vYmlsZSA/IDMwIDogNTAwOwogIGxldCBzaG93biA9IDA7CiAgbGV0IG1hdGNoZWRUb3RhbCA9IDA7CgogIGZvcihsZXQgaT0wO2k8dmVoaWNsZURhdGEubGVuZ3RoO2krKyl7CiAgICBjb25zdCBpdGVtID0gdmVoaWNsZURhdGFbaV07CiAgICBpdGVtLl92aXNpYmxlID0gbWF0Y2hlc0ZpbHRlcnMoaXRlbSk7CiAgICBpZighaXRlbS5fdmlzaWJsZSkgY29udGludWU7CiAgICBtYXRjaGVkVG90YWwrKzsKICAgIGlmKHNob3duID49IGxpbWl0KSBjb250aW51ZTsKICAgIGxpc3QuYXBwZW5kQ2hpbGQodmVoaWNsZUNhcmQoaXRlbSkpOwogICAgc2hvd24rKzsKICB9CgogICQoInNob3duQ291bnQiKS50ZXh0Q29udGVudCA9IG1hdGNoZWRUb3RhbC50b0xvY2FsZVN0cmluZygiaHUtSFUiKTsKICAkKCJ2ZWhpY2xlQ291bnQiKS50ZXh0Q29udGVudCA9IHZlaGljbGVEYXRhLmxlbmd0aC50b0xvY2FsZVN0cmluZygiaHUtSFUiKTsKCiAgaWYobW9iaWxlICYmIG1hdGNoZWRUb3RhbCA+IGxpbWl0KXsKICAgIGNvbnN0IG5vdGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiZGl2Iik7CiAgICBub3RlLmNsYXNzTmFtZT0ibW9iaWxlLWRhdGEtbm90ZSI7CiAgICBub3RlLnRleHRDb250ZW50PSJLw61tw6lsxZEgdGVsZWZvbm9zIG3Ds2Q6IGVneXN6ZXJyZSAiK2xpbWl0KyIgasOhcm3FsWvDoXJ0eWEgamVsZW5payBtZWcuIEEgdGVsamVzIHZhbMOzZGkgasOhcm3FscOhbGxvbcOhbnkgbWVnbWFyYWQ7IGrDoXJhdC0gdmFneSByZW5kc3rDoW1rZXJlc8Opc3NlbCBhIGvDrXbDoW50IGrDoXJtxbEgZWzFkWjDrXZoYXTDsy4iOwogICAgbGlzdC5hcHBlbmRDaGlsZChub3RlKTsKICB9CiAgdHJ5e2lmKHR5cGVvZiB3aW5kb3cucmVuZGVyTWF2VmVoaWNsZUNhcmRzPT09ImZ1bmN0aW9uIil3aW5kb3cucmVuZGVyTWF2VmVoaWNsZUNhcmRzKHdpbmRvdy5BVFRJbGFNYXZWZWhpY2xlc3x8W10pO31jYXRjaChlKXt9Cn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgVk9OQUwgw5ZTU1pFUyBKw4FSTcWwVkUKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgphc3luYyBmdW5jdGlvbiByb3V0ZUFsbFZlaGljbGVzKCl7CgogIGNvbnN0IHJvdXRlID0KICAgICQoInJvdXRlU2VhcmNoIikKICAgICAgLnZhbHVlCiAgICAgIC50cmltKCk7CgoKICBpZighcm91dGUpewoKICAgIGxvZ0xpbmUoCiAgICAgICJWT05BTCDDllNTWkVTOiBlbMWRYmIgw61yaiBiZSBlZ3kgasOhcmF0LSB2YWd5IHJvdXRlSWQtw6lydMOpa2V0LiIKICAgICk7CgoKICAgICQoInJvdXRlU2VhcmNoIikKICAgICAgLmZvY3VzKCk7CgoKICAgIHJldHVybjsKCiAgfQoKCiAgJCgidW5pdmVyc2FsU2VhcmNoIikKICAgIC52YWx1ZSA9ICIiOwoKCiAgJCgicGxhdGVTZWFyY2giKQogICAgLnZhbHVlID0gIiI7CgoKICAvKgogICAgRklYOSAvIDM6CiAgICBBIFZPTkFMIMOWU1NaRVMgSsOBUk3FsFZFIGdvbWIgYSBraXbDoWxhc3p0b3R0CiAgICBqw6FyYXQgaGl2YXRhbG9zIEZVVMOBUiBqw6FybcWxbGlzdMOhasOhdCBpcyBsZWvDqXJpLgogICAgw41neSBhIDI0My1hc27DoWwgYSB2YWzDs2RpIGZvcmdhbG1pL3TDrXB1cyBpcwogICAgbWVncHLDs2LDoWwgYmVrZXLDvGxuaSBhIG3DoXIgbWVnbMOpdsWRIGrDoXJtxbFrw6FydHnDoWJhLgogICovCgogIGF3YWl0IGxvYWRGdXRhclJvdXRlVmVoaWNsZXMoCiAgICByb3V0ZQogICk7CgoKICByYWRpdXNNb2RlID0KICAgIEluZmluaXR5OwoKCiAgZG9jdW1lbnQKICAgIC5xdWVyeVNlbGVjdG9yQWxsKAogICAgICAiLnJhZGl1c0dyaWQgYnV0dG9uIgogICAgKQogICAgLmZvckVhY2goCiAgICAgIGJ0bj0+ewoKICAgICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgKICAgICAgICAgICJhY3RpdmUiLAogICAgICAgICAgYnRuLmRhdGFzZXQucmFkaXVzID09PQogICAgICAgICAgImFsbCIKICAgICAgICApOwoKICAgICAgfQogICAgKTsKCgogIGFwcGx5RmlsdGVycygpOwoKCiAgY29uc3QgY291bnQgPQogICAgdmVoaWNsZURhdGEuZmlsdGVyKAogICAgICB2ID0+CiAgICAgIG1hdGNoZXNGaWx0ZXJzKHYpCiAgICApLmxlbmd0aDsKCgogIGxvZ0xpbmUoCiAgICAiVk9OQUwgw5ZTU1pFUzogIiArCiAgICByb3V0ZSArCiAgICAiIOKGkiAiICsKICAgIGNvdW50ICsKICAgICIgdmFsw7NzIGrDoXJtxbEuIgogICk7Cgp9CgoKLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIFNaxbBSw4lTIFTDllJMw4lTRQogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KCmZ1bmN0aW9uIGNsZWFyU2VhcmNoKCl7CgogICQoInVuaXZlcnNhbFNlYXJjaCIpCiAgICAudmFsdWUgPSAiIjsKCgogICQoInJvdXRlU2VhcmNoIikKICAgIC52YWx1ZSA9ICIiOwoKCiAgJCgicGxhdGVTZWFyY2giKQogICAgLnZhbHVlID0gIiI7CgoKICByYWRpdXNNb2RlID0KICAgIEluZmluaXR5OwoKCiAgZG9jdW1lbnQKICAgIC5xdWVyeVNlbGVjdG9yQWxsKAogICAgICAiLnJhZGl1c0dyaWQgYnV0dG9uIgogICAgKQogICAgLmZvckVhY2goCiAgICAgIGJ0bj0+ewoKICAgICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgKICAgICAgICAgICJhY3RpdmUiLAogICAgICAgICAgYnRuLmRhdGFzZXQucmFkaXVzID09PQogICAgICAgICAgImFsbCIKICAgICAgICApOwoKICAgICAgfQogICAgKTsKCgogIGFwcGx5RmlsdGVycygpOwoKfQoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBBVVRPCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gdG9nZ2xlQXV0bygpewoKICBpZihhdXRvUnVubmluZyl7CgogICAgYXV0b1J1bm5pbmcgPQogICAgICBmYWxzZTsKCgogICAgaWYoYXV0b1RpbWVyKXsKCiAgICAgIGNsZWFySW50ZXJ2YWwoCiAgICAgICAgYXV0b1RpbWVyCiAgICAgICk7CgoKICAgICAgYXV0b1RpbWVyID0KICAgICAgICBudWxsOwoKICAgIH0KCgogICAgJCgiYXV0b0J0biIpCiAgICAgIC50ZXh0Q29udGVudCA9CiAgICAgICJBVVRPIjsKCgogICAgbG9nTGluZSgKICAgICAgIkFVVE8gZnJpc3PDrXTDqXMgbGXDoWxsw610dmEuIgogICAgKTsKCgogICAgcmV0dXJuOwoKICB9CgoKICBpZighZ2V0S2V5KCkpewoKICAgIGxvZ0xpbmUoCiAgICAgICJBVVRPIG5lbSBpbmR1bDogbmluY3MgQVBJLWt1bGNzLiIKICAgICk7CgoKICAgIHJldHVybjsKCiAgfQoKCiAgYXV0b1J1bm5pbmcgPQogICAgdHJ1ZTsKCgogICQoImF1dG9CdG4iKQogICAgLnRleHRDb250ZW50ID0KICAgICJBVVRPIFNUT1AiOwoKCiAgbG9nTGluZSgKICAgICJBVVRPIGZyaXNzw610w6lzOiAxMCBtw6Fzb2RwZXJjLiIKICApOwoKCiAgdGVzdEZlZWQoKTsKCgogIGF1dG9UaW1lciA9CiAgICBzZXRJbnRlcnZhbCgKICAgICAgKCk9PnsKICAgICAgICAvLyBpUGhvbmUtb24gbmUgZG9sZ296em9uIGbDtmzDtnNsZWdlc2VuLCBoYSBheiBvbGRhbCBow6F0dMOpcmJlbiB2YW4uCiAgICAgICAgaWYoIWRvY3VtZW50LmhpZGRlbikgdGVzdEZlZWQoKTsKICAgICAgfSwKICAgICAgMTAwMDAKICAgICk7Cgp9CgoKCi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICDwn5GRIEbFkE7Dlksg4oCTIFRFTEpFUyBBREFUw5pUIERJQUdOT1NaVElLQQogICBDc2FrIHZhbMOzZGkgZnV0w6FzaSBhZGF0b3Qgc3rDoW1vbC4gQVBJLWt1bGNzb3QgbmVtIMOtciBraS4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpmdW5jdGlvbiBmb25va0VzYyh2KXsKICByZXR1cm4gU3RyaW5nKHYgPz8gIiIpLnJlcGxhY2UoL1smPD4iXS9nLG09Pih7IiYiOiImYW1wOyIsIjwiOiImbHQ7IiwiPiI6IiZndDsiLCIiOiImcXVvdDsifVttXSkpOwp9CgpmdW5jdGlvbiBmb25va1JvdyhuYW1lLGluQ291bnQsb3V0Q291bnQscmVhc29uLGNscz0iIil7CiAgY29uc3QgYT1OdW1iZXIuaXNGaW5pdGUoTnVtYmVyKGluQ291bnQpKT9OdW1iZXIoaW5Db3VudCk6MDsKICBjb25zdCBiPU51bWJlci5pc0Zpbml0ZShOdW1iZXIob3V0Q291bnQpKT9OdW1iZXIob3V0Q291bnQpOjA7CiAgY29uc3QgbG9zdD1NYXRoLm1heCgwLGEtYik7CiAgcmV0dXJuIGA8dHI+PHRkPiR7Zm9ub2tFc2MobmFtZSl9PC90ZD48dGQ+JHthLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpfTwvdGQ+PHRkPiR7Yi50b0xvY2FsZVN0cmluZygiaHUtSFUiKX08L3RkPjx0ZCBjbGFzcz0iJHtsb3N0PyJmZXJyIjoiZm9rIn0iPiR7bG9zdC50b0xvY2FsZVN0cmluZygiaHUtSFUiKX08L3RkPjx0ZCBjbGFzcz0iJHtjbHN8fCAobG9zdD8iZndhcm4iOiJmb2siKX0iPiR7Zm9ub2tFc2MocmVhc29uKX08L3RkPjwvdHI+YDsKfQoKYXN5bmMgZnVuY3Rpb24gZm9ub2tSZXF1ZXN0KHVybCxsYWJlbCl7CiAgY29uc3Qgc3RhcnRlZD1EYXRlLm5vdygpOwogIHRyeXsKICAgIGNvbnN0IGtleT1nZXRLZXkoKTsKICAgIGNvbnN0IGZ1bGw9dXJsKyh1cmwuaW5jbHVkZXMoIj8iKT8iJiI6Ij8iKSsia2V5PSIrZW5jb2RlVVJJQ29tcG9uZW50KGtleSk7CiAgICBjb25zdCByZXM9YXdhaXQgZmV0Y2goZnVsbCx7Y2FjaGU6Im5vLXN0b3JlIn0pOwogICAgY29uc3QgdHlwZT1yZXMuaGVhZGVycy5nZXQoImNvbnRlbnQtdHlwZSIpfHwiTklOQ1MgQURBVCI7CiAgICBjb25zdCBidWY9YXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7CiAgICBpZighcmVzLm9rKXsKICAgICAgbGV0IGRldGFpbD0iSFRUUCAiK3Jlcy5zdGF0dXM7CiAgICAgIHRyeXsKICAgICAgICBjb25zdCByYXc9bmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJ1ZikudHJpbSgpOwogICAgICAgIGlmKHJhdykgZGV0YWlsKz0iIHwgIityYXcuc2xpY2UoMCwyNDApOwogICAgICB9Y2F0Y2goZSl7fQogICAgICByZXR1cm4ge29rOmZhbHNlLHN0YXR1czpyZXMuc3RhdHVzLGJ5dGVzOmJ1Zi5ieXRlTGVuZ3RoLHR5cGUsZGV0YWlsLG1zOkRhdGUubm93KCktc3RhcnRlZH07CiAgICB9CiAgICByZXR1cm4ge29rOnRydWUsc3RhdHVzOnJlcy5zdGF0dXMsYnl0ZXM6YnVmLmJ5dGVMZW5ndGgsdHlwZSxidWZmZXI6YnVmLGRldGFpbDoiSFRUUCAiK3Jlcy5zdGF0dXMsbXM6RGF0ZS5ub3coKS1zdGFydGVkfTsKICB9Y2F0Y2goZXJyKXsKICAgIHJldHVybiB7b2s6ZmFsc2Usc3RhdHVzOjAsYnl0ZXM6MCx0eXBlOiJOSU5DUyBBREFUIixkZXRhaWw6KGVycj8ubWVzc2FnZXx8U3RyaW5nKGVycikpLG1zOkRhdGUubm93KCktc3RhcnRlZH07CiAgfQp9CgpmdW5jdGlvbiBmb25va0ZpZWxkU3RhdGUodil7CiAgY29uc3QgaGFzVGV4dD14PT54IT09bnVsbCYmeCE9PXVuZGVmaW5lZCYmU3RyaW5nKHgpLnRyaW0oKSE9PSIiJiYhL15OSU5DUyBBREFUJC9pLnRlc3QoU3RyaW5nKHgpLnRyaW0oKSk7CiAgY29uc3QgZGVsYXk9dj8uZGVsYXlTZWNvbmRzIT09bnVsbCYmdj8uZGVsYXlTZWNvbmRzIT09dW5kZWZpbmVkJiZ2Py5kZWxheVNlY29uZHMhPT0iIiYmTnVtYmVyLmlzRmluaXRlKE51bWJlcih2LmRlbGF5U2Vjb25kcykpOwogIGNvbnN0IHR5cGU9aGFzVGV4dCh2Py52ZWhpY2xlVHlwZSk7CiAgY29uc3QgbG93PXY/Lmxvd0Zsb29yPT09dHJ1ZXx8dj8ubG93Rmxvb3I9PT1mYWxzZTsKICBjb25zdCBmb3JnYWxtaT1oYXNUZXh0KHY/LmZvcmdhbG1pKTsKICBjb25zdCBmaWVsZHM9W107CiAgaWYoZGVsYXkpIGZpZWxkcy5wdXNoKCJFTFTDiVLDiVMiKTsKICBpZih0eXBlKSBmaWVsZHMucHVzaCgiSsOBUk3FsFTDjVBVUyIpOwogIGlmKGxvdykgZmllbGRzLnB1c2goIkFMQUNTT05ZUEFETMOTUzogIisodi5sb3dGbG9vcj8iSUdFTiI6Ik5FTSIpKTsKICBpZihmb3JnYWxtaSkgZmllbGRzLnB1c2goIkZPUkdBTE1JIik7CiAgcmV0dXJuIHtkZWxheSx0eXBlLGxvdyxmb3JnYWxtaSxmaWVsZHMsc2NvcmU6ZmllbGRzLmxlbmd0aH07Cn0KZnVuY3Rpb24gZm9ub2tWZWhpY2xlTGFiZWwodil7CiAgY29uc3QgcGxhdGU9U3RyaW5nKHY/LmxpY2Vuc2VQbGF0ZT8/IiIpLnRyaW0oKTsKICBjb25zdCBpZD1TdHJpbmcodj8udmVoaWNsZUlkPz8iIikudHJpbSgpOwogIGNvbnN0IGxhYmVsPVN0cmluZyh2Py5sYWJlbD8/IiIpLnRyaW0oKTsKICBjb25zdCBwYXJ0cz1bXTsKICBwYXJ0cy5wdXNoKCJSZW5kc3rDoW06ICIrKHBsYXRlfHwiTklOQ1MgQURBVCIpKTsKICBpZihpZCkgcGFydHMucHVzaCgiSsOhcm3FsWF6b25vc8OtdMOzOiAiK2lkKTsKICBpZihsYWJlbCAmJiBsYWJlbCE9PXBsYXRlICYmIGxhYmVsIT09aWQpIHBhcnRzLnB1c2goIkxhYmVsOiAiK2xhYmVsKTsKICByZXR1cm4gcGFydHMuam9pbigiIHwgIik7Cn0KZnVuY3Rpb24gcmVuZGVyRm9ub2tUb3A1KCl7CiAgY29uc3QgdmVoaWNsZXNCb2R5PWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJmb25va1RvcFZlaGljbGVzIik7CiAgY29uc3Qgcm91dGVzQm9keT1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgiZm9ub2tUb3BSb3V0ZXMiKTsKICBpZighdmVoaWNsZXNCb2R5fHwhcm91dGVzQm9keSkgcmV0dXJuOwogIGNvbnN0IGRhdGE9QXJyYXkuaXNBcnJheSh2ZWhpY2xlRGF0YSk/dmVoaWNsZURhdGE6W107CiAgaWYoIWRhdGEubGVuZ3RoKXsKICAgIHZlaGljbGVzQm9keS5pbm5lckhUTUw9Jzx0cj48dGQgY29sc3Bhbj0iNiI+TklOQ1MgQURBVCDigJMgbcOpZyBuaW5jcyBqw6FybcWxIGEgbWVtw7NyacOhYmFuLjwvdGQ+PC90cj4nOwogICAgcm91dGVzQm9keS5pbm5lckhUTUw9Jzx0cj48dGQgY29sc3Bhbj0iNSI+TklOQ1MgQURBVCDigJMgbcOpZyBuaW5jcyBqw6FybcWxIGEgbWVtw7NyacOhYmFuLjwvdGQ+PC90cj4nOwogICAgcmV0dXJuOwogIH0KICBjb25zdCBlbnRyaWVzPWRhdGEubWFwKHY9Pih7dixzdGF0ZTpmb25va0ZpZWxkU3RhdGUodikscm91dGU6U3RyaW5nKHY/LnJvdXRlU2hvcnROYW1lPz8iIikudHJpbSgpfHxTdHJpbmcodj8ucm91dGVJZD8/IiIpLnRyaW0oKXx8Ik5JTkNTIEFEQVQiLGlkZW50aXR5OmZvbm9rVmVoaWNsZUxhYmVsKHYpfSkpOwogIGVudHJpZXMuc29ydCgoYSxiKT0+Yi5zdGF0ZS5zY29yZS1hLnN0YXRlLnNjb3JlIHx8IGEucm91dGUubG9jYWxlQ29tcGFyZShiLnJvdXRlLCJodSIpIHx8IGEuaWRlbnRpdHkubG9jYWxlQ29tcGFyZShiLmlkZW50aXR5LCJodSIpKTsKICBjb25zdCB0b3A9ZW50cmllcy5zbGljZSgwLDUpOwogIHZlaGljbGVzQm9keS5pbm5lckhUTUw9dG9wLm1hcCgoeCxpKT0+ewogICAgY29uc3QgZmllbGRzPXguc3RhdGUuZmllbGRzLmxlbmd0aD94LnN0YXRlLmZpZWxkcy5tYXAoZm9ub2tFc2MpLmpvaW4oIiDCtyAiKToiTklOQ1MgQURBVCBBIE7DiUdZIE1FWsWQQkVOIjsKICAgIGNvbnN0IHNvdXJjZT1TdHJpbmcoeC52Py5zb3VyY2U/P3gudj8ucHJvdmlkZXI/PyIiKS50cmltKCl8fCJOSU5DUyBBREFUIjsKICAgIHJldHVybiBgPHRyPjx0ZD4ke2krMX08L3RkPjx0ZD4ke2Zvbm9rRXNjKHgucm91dGUpfTwvdGQ+PHRkPiR7Zm9ub2tFc2MoeC5pZGVudGl0eSl9PC90ZD48dGQ+JHtmb25va0VzYyhzb3VyY2UpfTwvdGQ+PHRkIGNsYXNzPSJmb25va1Njb3JlIj4ke3guc3RhdGUuc2NvcmV9LzQ8L3RkPjx0ZCBjbGFzcz0iZm9ub2tGaWVsZHMiPiR7ZmllbGRzfTwvdGQ+PC90cj5gOwogIH0pLmpvaW4oIiIpOwogIGNvbnN0IGdyb3VwZWQ9bmV3IE1hcCgpOwogIGZvcihjb25zdCB4IG9mIGVudHJpZXMpewogICAgaWYoeC5yb3V0ZT09PSJOSU5DUyBBREFUIikgY29udGludWU7CiAgICBpZighZ3JvdXBlZC5oYXMoeC5yb3V0ZSkpIGdyb3VwZWQuc2V0KHgucm91dGUse3JvdXRlOngucm91dGUsY291bnQ6MCx0b3RhbDowLGRlbGF5OjAsdHlwZTowLGxvdzowLGZvcmdhbG1pOjB9KTsKICAgIGNvbnN0IGc9Z3JvdXBlZC5nZXQoeC5yb3V0ZSk7IGcuY291bnQrKzsgZy50b3RhbCs9eC5zdGF0ZS5zY29yZTsKICAgIGlmKHguc3RhdGUuZGVsYXkpZy5kZWxheSsrOyBpZih4LnN0YXRlLnR5cGUpZy50eXBlKys7IGlmKHguc3RhdGUubG93KWcubG93Kys7IGlmKHguc3RhdGUuZm9yZ2FsbWkpZy5mb3JnYWxtaSsrOwogIH0KICBjb25zdCByYW5rZWQ9Wy4uLmdyb3VwZWQudmFsdWVzKCldLm1hcChnPT4oey4uLmcscGN0OmcuY291bnQ/Zy50b3RhbC8oZy5jb3VudCo0KSoxMDA6MH0pKS5zb3J0KChhLGIpPT5iLnBjdC1hLnBjdCB8fCBiLmNvdW50LWEuY291bnQgfHwgYS5yb3V0ZS5sb2NhbGVDb21wYXJlKGIucm91dGUsImh1IikpLnNsaWNlKDAsNSk7CiAgcm91dGVzQm9keS5pbm5lckhUTUw9cmFua2VkLmxlbmd0aD9yYW5rZWQubWFwKChnLGkpPT5gPHRyPjx0ZD4ke2krMX08L3RkPjx0ZD4ke2Zvbm9rRXNjKGcucm91dGUpfTwvdGQ+PHRkPiR7Zy5jb3VudH08L3RkPjx0ZCBjbGFzcz0iZm9ub2tTY29yZSI+JHtnLnBjdC50b0xvY2FsZVN0cmluZygiaHUtSFUiLHttYXhpbXVtRnJhY3Rpb25EaWdpdHM6MX0pfSUgKCR7Zy50b3RhbH0vJHtnLmNvdW50KjR9KTwvdGQ+PHRkIGNsYXNzPSJmb25va0ZpZWxkcyI+RUxUw4lSw4lTICR7Zy5kZWxheX0vJHtnLmNvdW50fSDCtyBUw41QVVMgJHtnLnR5cGV9LyR7Zy5jb3VudH0gwrcgQUxBQ1NPTllQQURMw5NTICR7Zy5sb3d9LyR7Zy5jb3VudH0gwrcgRk9SR0FMTUkgJHtnLmZvcmdhbG1pfS8ke2cuY291bnR9PC90ZD48L3RyPmApLmpvaW4oIiIpOic8dHI+PHRkIGNvbHNwYW49IjUiPk5JTkNTIEFEQVQg4oCTIGVneWV0bGVuIGrDoXJtxbFow7Z6IHNpbmNzIGF6b25vc8OtdGhhdMOzIHZvbmFsLjwvdGQ+PC90cj4nOwp9Cgphc3luYyBmdW5jdGlvbiBydW5Gb25vaygpewogIGNvbnN0IGJvZHk9JCgiZm9ub2tCb2R5Iik7CiAgY29uc3Qgc3VtbWFyeT0kKCJmb25va1N1bW1hcnkiKTsKICBpZighYm9keXx8IXN1bW1hcnkpIHJldHVybjsKICBib2R5LmlubmVySFRNTD0iPHRyPjx0ZCBjb2xzcGFuPTU+RsWQTsOWSyB2aXpzZ8OhbC4uLjwvdGQ+PC90cj4iOwogIHN1bW1hcnkudGV4dENvbnRlbnQ9IlZhbMOzcyBhZGF0w7p0IGVsbGVuxZFyesOpcyBmb2x5YW1hdGJhbi4uLiI7CgogIGNvbnN0IHJvd3M9W107CiAgY29uc3Qga2V5PWdldEtleSgpOwogIHJvd3MucHVzaChmb25va1Jvdygi8J+UkSBBUEkta3VsY3MgbWV6xZEiLGtleT8xOjAsa2V5PzE6MCxrZXk/IuKckyBtZXrFkWJlbiB2YW4gw6lydMOpayI6Ik5JTkNTIEFQSS1LVUxDUyIsa2V5PyJmb2siOiJmZXJyIikpOwogIGxldCB2cD1udWxsLHR1PW51bGwsZnU9bnVsbDsKCiAgaWYoIWtleSl7CiAgICByb3dzLnB1c2goZm9ub2tSb3coIvCfjJAgVmVoaWNsZVBvc2l0aW9ucyBrw6lyw6lzIiwxLDAsIk5JTkNTIEtVTENTIOKAkyBrw6lyw6lzIG5lbSBpbmTDrXRoYXTDsyIsImZlcnIiKSk7CiAgICByb3dzLnB1c2goZm9ub2tSb3coIuKPse+4jyBUcmlwVXBkYXRlcyBrw6lyw6lzIiwxLDAsIk5JTkNTIEtVTENTIOKAkyBrw6lyw6lzIG5lbSBpbmTDrXRoYXTDsyIsImZlcnIiKSk7CiAgICByb3dzLnB1c2goZm9ub2tSb3coIvCfmo0gRlVUw4FSIGvDqXLDqXMiLDEsMCwiTklOQ1MgS1VMQ1Mg4oCTIGvDqXLDqXMgbmVtIGluZMOtdGhhdMOzIiwiZmVyciIpKTsKICB9ZWxzZXsKICAgIHZwPWF3YWl0IGZvbm9rUmVxdWVzdChWRUhJQ0xFX1VSTCwiVmVoaWNsZVBvc2l0aW9ucyIpOwogICAgdHU9YXdhaXQgZm9ub2tSZXF1ZXN0KFRSSVBfVVBEQVRFU19VUkwsIlRyaXBVcGRhdGVzIik7CiAgICAvKiBBUEktTElNSVQgVsOJREVMRU06IGEgRsWQTsOWSyBkaWFnbm9zenRpa2EgbmVtIGluZMOtdCDDumphYmIgRlVUw4FSLWvDqXLDqXN0LgogICAgICAgQSBrb3LDoWJiaSBMSU1JVF9FWENFRURFRCB2w6FsYXN6IHV0w6FuIGEgc3pvbGfDoWx0YXTDoXN0IG5lbSB0ZXJoZWxqw7xrIHRvdsOhYmIuCiAgICAgICBBIG5vcm3DoWwgYWxrYWxtYXrDoXMgRlVUw4FSLcOhbGxhcG90w6F0IGV0dMWRbCBmw7xnZ2V0bGVuw7xsIGEgc2Fqw6F0IGJldMO2bHTFkWplIGtlemVsaS4gKi8KICAgIGZ1PW51bGw7CgogICAgcm93cy5wdXNoKGZvbm9rUm93KCLwn4yQIFZlaGljbGVQb3NpdGlvbnMgSFRUUCIsMSx2cC5vaz8xOjAsdnAub2s/YE9LICR7dnAuc3RhdHVzfSwgJHt2cC5ieXRlcy50b0xvY2FsZVN0cmluZygiaHUtSFUiKX0gYnl0ZSwgJHt2cC5tc30gbXNgOmBIVFRQICR7dnAuc3RhdHVzfHwiTklOQ1MgVsOBTEFTWiJ9IHwgJHt2cC5kZXRhaWx9YCx2cC5vaz8iZm9rIjoiZmVyciIpKTsKICAgIHJvd3MucHVzaChmb25va1Jvdygi4o+x77iPIFRyaXBVcGRhdGVzIEhUVFAiLDEsdHUub2s/MTowLHR1Lm9rP2BPSyAke3R1LnN0YXR1c30sICR7dHUuYnl0ZXMudG9Mb2NhbGVTdHJpbmcoImh1LUhVIil9IGJ5dGUsICR7dHUubXN9IG1zYDpgSFRUUCAke3R1LnN0YXR1c3x8Ik5JTkNTIFbDgUxBU1oifSB8ICR7dHUuZGV0YWlsfWAsdHUub2s/ImZvayI6ImZlcnIiKSk7CiAgICByb3dzLnB1c2goZm9ub2tSb3coIvCfmo0gRlVUw4FSIEhUVFAiLDAsMCwiS8OJUsOJUyBLSUhBR1lWQSDigJMgQVBJLWxpbWl0IHbDqWRlbGVtOiBhIEbFkE7DlksgbmVtIGvDvGxkIMO6amFiYiBGVVTDgVIta8OpcsOpc3QuIiwiZndhcm4iKSk7CiAgfQoKICBsZXQgdnBDb3VudD0wLHR1Q291bnQ9MCxkZWxheUNvdW50PTAscmVhbEV2ZW50VGltZUNvdW50PTAsZnV0YXJDb3VudD0wOwogIGxldCB2cFBhcnNlUmVhc29uPSIiOwogIGlmKHZwPy5vayl7CiAgICB0cnl7IGNvbnN0IHBhcnNlZD1wYXJzZVZlaGljbGVGZWVkKHZwLmJ1ZmZlcik7IHZwQ291bnQ9cGFyc2VkLmxlbmd0aDsgdnBQYXJzZVJlYXNvbj0icHJvdG9idWYgT0siOyB9Y2F0Y2goZSl7IHZwUGFyc2VSZWFzb249InByb3RvYnVmIEhJQkE6ICIrKGU/Lm1lc3NhZ2V8fGUpOyB9CiAgfWVsc2UgaWYodnApeyB2cFBhcnNlUmVhc29uPSJuZW0gw6lya2V6ZXR0IGZlbGRvbGdvemhhdMOzIGZlZWQiOyB9CiAgcm93cy5wdXNoKGZvbm9rUm93KCLwn5qMIFZlaGljbGVQb3NpdGlvbnMg4oaSIGrDoXJtxbEiLHZwPy5vaz8xOjAsdnBDb3VudCx2cD8ub2s/KHZwUGFyc2VSZWFzb258fCJPSyIpOnZwUGFyc2VSZWFzb24sdnA/Lm9rPyJmb2siOiJmd2FybiIpKTsKCiAgaWYodHU/Lm9rKXsKICAgIHRyeXsKICAgICAgYXdhaXQgbG9hZFByb3RvKCk7CiAgICAgIGNvbnN0IEZlZWRNZXNzYWdlPXByb3RvUm9vdC5sb29rdXBUeXBlKCJ0cmFuc2l0X3JlYWx0aW1lLkZlZWRNZXNzYWdlIik7CiAgICAgIGNvbnN0IGZlZWQ9RmVlZE1lc3NhZ2UuZGVjb2RlKG5ldyBVaW50OEFycmF5KHR1LmJ1ZmZlcikpOwogICAgICBmb3IoY29uc3QgZSBvZiAoZmVlZC5lbnRpdHl8fFtdKSl7CiAgICAgICAgY29uc3QgeD1lLnRyaXBVcGRhdGU7CiAgICAgICAgaWYoIXg/LnRyaXA/LnRyaXBJZCkgY29udGludWU7CiAgICAgICAgdHVDb3VudCsrOwogICAgICAgIGZvcihjb25zdCBzdCBvZiAoeC5zdG9wVGltZVVwZGF0ZXx8W10pKXsKICAgICAgICAgIGNvbnN0IHBhcnRzPVtzdC5kZXBhcnR1cmUsc3QuYXJyaXZhbF07CiAgICAgICAgICBpZihwYXJ0cy5zb21lKHA9PnAmJk9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwLCJkZWxheSIpJiZOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHAuZGVsYXkpKSkpIGRlbGF5Q291bnQrKzsKICAgICAgICAgIGlmKHBhcnRzLnNvbWUocD0+cCYmT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHAsInRpbWUiKSYmTnVtYmVyLmlzRmluaXRlKE51bWJlcihwLnRpbWUpKSYmTnVtYmVyKHAudGltZSk+MCkpIHJlYWxFdmVudFRpbWVDb3VudCsrOwogICAgICAgIH0KICAgICAgfQogICAgfWNhdGNoKGUpeyByb3dzLnB1c2goZm9ub2tSb3coIuKPse+4jyBUcmlwVXBkYXRlcyDihpIgcHJvdG9idWYiLDEsMCwiSElCQTogIisoZT8ubWVzc2FnZXx8ZSksImZlcnIiKSk7IH0KICB9CiAgaWYodHU/Lm9rKSByb3dzLnB1c2goZm9ub2tSb3coIuKPse+4jyBUcmlwVXBkYXRlcyDihpIgdHJpcCBmcmlzc8OtdMOpcyIsdHVDb3VudCx0dUNvdW50LHR1Q291bnQ/IuKckyB2YWzDs2RpIHRyaXBVcGRhdGUgcmVrb3JkIjoibmluY3Mgw6lydGVsbWV6aGV0xZEgdHJpcFVwZGF0ZSIsImZvayIpKTsKICBpZih0dT8ub2spIHJvd3MucHVzaChmb25va1Jvdygi4oaU77iPIFRyaXBVcGRhdGVzIOKGkiB2YWzDs2RpIGRlbGF5IG1lesWRIix0dUNvdW50LGRlbGF5Q291bnQsZGVsYXlDb3VudD8idmFsw7NkaSBkZWxheSBtZXrFkWsiOiJhIGZlZWRiZW4gbmVtIHRhbMOhbHR1bmsgZGVsYXkgbWV6xZF0IixkZWxheUNvdW50PyJmb2siOiJmd2FybiIpKTsKICBpZih0dT8ub2spIHJvd3MucHVzaChmb25va1Jvdygi8J+VkiBUcmlwVXBkYXRlcyDihpIgdmFsw7NkaSBhcnJpdmFsL2RlcGFydHVyZS50aW1lIix0dUNvdW50LHJlYWxFdmVudFRpbWVDb3VudCxyZWFsRXZlbnRUaW1lQ291bnQ/InZhbMOzZGkgZWzFkXJlamVsemV0dCBpZMWRcG9udCB2YW47IG1lbmV0cmVuZGRlbCDDtnNzemV2ZXRoZXTFkSI6ImVsxZFyZWplbHpldHQgaWTFkXBvbnQgc2luY3MiLHJlYWxFdmVudFRpbWVDb3VudD8iZndhcm4iOiJmd2FybiIpKTsKCiAgaWYoZnU/Lm9rKXsKICAgIHRyeXsgY29uc3Qgaj1KU09OLnBhcnNlKG5ldyBUZXh0RGVjb2RlcigpLmRlY29kZShmdS5idWZmZXIpKTsgY29uc3QgZXg9ZXh0cmFjdEZ1dGFyVmVoaWNsZXMoaik7IGZ1dGFyQ291bnQ9ZXgubGVuZ3RoOyB9Y2F0Y2goZSl7fQogIH0KICByb3dzLnB1c2goZm9ub2tSb3coIvCfmo0gRlVUw4FSIOKGkiBqw6FybcWxIHJla29yZCIsZnU/Lm9rPzE6MCxmdXRhckNvdW50LGZ1PT09bnVsbD8iS8OJUsOJUyBLSUhBR1lWQSDigJMgQVBJLWxpbWl0IHbDqWRlbGVtIjooZnU/Lm9rPyhmdXRhckNvdW50PyJ2YWzDs2RpIEZVVMOBUiByZWtvcmQiOiJ2w6FsYXN6IMOpcmtlemV0dCwgZGUgbmVtIHRhbMOhbHR1bmsgasOhcm3FsXQiKToiRlVUw4FSIHbDoWxhc3ogbmVtIMOpcmtlemV0dCIpLGZ1Py5vayYmZnV0YXJDb3VudD8iZm9rIjoiZndhcm4iKSk7CgogIGNvbnN0IHRvdGFsPUFycmF5LmlzQXJyYXkodmVoaWNsZURhdGEpP3ZlaGljbGVEYXRhLmxlbmd0aDowOwogIGNvbnN0IGNvdW50PWs9PnZlaGljbGVEYXRhLmZpbHRlcih2PT57Y29uc3QgeD12Py5ba107IHJldHVybiB4IT09bnVsbCYmeCE9PXVuZGVmaW5lZCYmU3RyaW5nKHgpLnRyaW0oKSE9PSIiO30pLmxlbmd0aDsKICBjb25zdCBib29sQ291bnQ9az0+dmVoaWNsZURhdGEuZmlsdGVyKHY9PnY/LltrXT09PXRydWV8fHY/LltrXT09PWZhbHNlKS5sZW5ndGg7CiAgY29uc3QgZmluaXRlQ291bnQ9az0+dmVoaWNsZURhdGEuZmlsdGVyKHY9Pntjb25zdCB4PXY/LltrXTsgcmV0dXJuIHghPT1udWxsJiZ4IT09dW5kZWZpbmVkJiZTdHJpbmcoeCkudHJpbSgpIT09IiImJk51bWJlci5pc0Zpbml0ZShOdW1iZXIoeCkpO30pLmxlbmd0aDsKICByb3dzLnB1c2goZm9ub2tSb3coIvCfk6YgSmVsZW5sZWdpIGrDoXJtxbFvYmpla3R1bSIsdG90YWwsdG90YWwsdG90YWw/Im1lbcOzcmnDoWJhbiBsw6l2xZEgdmFsw7NkaSBqw6FybcWxb2JqZWt0dW1vayI6Im5pbmNzIGrDoXJtxbFvYmpla3R1bSIsdG90YWw/ImZvayI6ImZ3YXJuIikpOwogIHJvd3MucHVzaChmb25va1Jvdygi8J+ajyBHVEZTIErDgVJBVCAvIHJvdXRlSWQiLHRvdGFsLGNvdW50KCJyb3V0ZUlkIiksImhpw6FueXrDsyByb3V0ZUlkIHZhZ3kgw7xyZXMgbWV6xZEiLGNvdW50KCJyb3V0ZUlkIik9PT10b3RhbD8iZm9rIjoiZndhcm4iKSk7CiAgcm93cy5wdXNoKGZvbm9rUm93KCLwn5qMIFVUQVMgLyByb3V0ZVNob3J0TmFtZSIsdG90YWwsY291bnQoInJvdXRlU2hvcnROYW1lIiksIkdURlMgcm91dGUgbsOpdiBoacOhbnl6aWsiLGNvdW50KCJyb3V0ZVNob3J0TmFtZSIpPT09dG90YWw/ImZvayI6ImZ3YXJuIikpOwogIHJvd3MucHVzaChmb25va1Jvdygi8J+ajyBTVE9QIElEIix0b3RhbCxjb3VudCgic3RvcElkIiksImhpw6FueXrDsyBzdG9wSWQiLGNvdW50KCJzdG9wSWQiKT09PXRvdGFsPyJmb2siOiJmd2FybiIpKTsKICByb3dzLnB1c2goZm9ub2tSb3coIvCflKIgU1RPUCBTT1JSRU5EIix0b3RhbCxmaW5pdGVDb3VudCgic3RvcFNlcXVlbmNlIiksImhpw6FueXrDsyB2YWd5IG5lbSBudW1lcmlrdXMgc3RvcFNlcXVlbmNlIixmaW5pdGVDb3VudCgic3RvcFNlcXVlbmNlIik9PT10b3RhbD8iZm9rIjoiZndhcm4iKSk7CiAgcm93cy5wdXNoKGZvbm9rUm93KCLwn5SWIFJFTkRTWsOBTSIsdG90YWwsY291bnQoImxpY2Vuc2VQbGF0ZSIpLCJuaW5jcyB2YWzDs2RpIHJlbmRzesOhbSBhIGrDoXJtxbFvYmpla3R1bWJhbiIsY291bnQoImxpY2Vuc2VQbGF0ZSIpPT09dG90YWw/ImZvayI6ImZ3YXJuIikpOwogIHJvd3MucHVzaChmb25va1Jvdygi8J+Pt++4jyBKw4FSTcWwVMONUFVTIix0b3RhbCxjb3VudCgidmVoaWNsZVR5cGUiKSwiZXhwbGljaXQgZm9ycsOhc2FkYXQgaGnDoW55emlrIixjb3VudCgidmVoaWNsZVR5cGUiKT09PXRvdGFsPyJmb2siOiJmd2FybiIpKTsKICByb3dzLnB1c2goZm9ub2tSb3coIuKZvyBBTEFDU09OWVBBREzDk1MiLHRvdGFsLGJvb2xDb3VudCgibG93Rmxvb3IiKSwiZXhwbGljaXQgbG93Rmxvb3IgYWRhdCBoacOhbnl6aWsiLGJvb2xDb3VudCgibG93Rmxvb3IiKT09PXRvdGFsPyJmb2siOiJmd2FybiIpKTsKICByb3dzLnB1c2goZm9ub2tSb3coIvCflKIgRk9SR0FMTUkiLHRvdGFsLGNvdW50KCJmb3JnYWxtaSIpLCJleHBsaWNpdCBmb3JnYWxtaSBhZGF0IGhpw6FueXppayIsY291bnQoImZvcmdhbG1pIik9PT10b3RhbD8iZm9rIjoiZndhcm4iKSk7CiAgcm93cy5wdXNoKGZvbm9rUm93KCLwn5KoIFNFQkVTU8OJRyIsdG90YWwsZmluaXRlQ291bnQoInNwZWVkS21oIiksIm5pbmNzIG51bWVyaWt1cyBzZWJlc3PDqWciLGZpbml0ZUNvdW50KCJzcGVlZEttaCIpPT09dG90YWw/ImZvayI6ImZ3YXJuIikpOwogIHJvd3MucHVzaChmb25va1Jvdygi4oaU77iPIEVMVMOJUsOJUyIsdG90YWwsdmVoaWNsZURhdGEuZmlsdGVyKHY9PnY/LmRlbGF5U2Vjb25kcyE9PW51bGwgJiYgdj8uZGVsYXlTZWNvbmRzIT09dW5kZWZpbmVkICYmIHY/LmRlbGF5U2Vjb25kcyE9PSIiICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIodi5kZWxheVNlY29uZHMpKSkubGVuZ3RoLCJuaW5jcyBob3p6w6FyZW5kZWx0IHZhbMOzZGkgVHJpcFVwZGF0ZXMgZGVsYXkiLHZlaGljbGVEYXRhLnNvbWUodj0+dj8uZGVsYXlTZWNvbmRzIT09bnVsbCAmJiB2Py5kZWxheVNlY29uZHMhPT11bmRlZmluZWQgJiYgdj8uZGVsYXlTZWNvbmRzIT09IiIgJiYgTnVtYmVyLmlzRmluaXRlKE51bWJlcih2LmRlbGF5U2Vjb25kcykpKT8iZm9rIjoiZndhcm4iKSk7CiAgY29uc3QgZ3BzQ291bnQ9dmVoaWNsZURhdGEuZmlsdGVyKHY9PnY/LmxhdCE9PW51bGwmJnY/LmxhdCE9PXVuZGVmaW5lZCYmU3RyaW5nKHYubGF0KS50cmltKCkhPT0iIiYmdj8ubG9uIT09bnVsbCYmdj8ubG9uIT09dW5kZWZpbmVkJiZTdHJpbmcodi5sb24pLnRyaW0oKSE9PSIiJiZOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHYubGF0KSkmJk51bWJlci5pc0Zpbml0ZShOdW1iZXIodi5sb24pKSkubGVuZ3RoOwogIHJvd3MucHVzaChmb25va1Jvdygi8J+TjSBHUFMgcG96w61jacOzIix0b3RhbCxncHNDb3VudCwiaGnDoW55esOzIGtvb3JkaW7DoXRhIix2ZWhpY2xlRGF0YS5sZW5ndGgmJmdwc0NvdW50PT09dmVoaWNsZURhdGEubGVuZ3RoPyJmb2siOiJmd2FybiIpKTsKICByb3dzLnB1c2goZm9ub2tSb3coIvCfmo8gTGVna8O2emVsZWJiaSBHVEZTIG1lZ8OhbGzDsyIsdG90YWwsdmVoaWNsZURhdGEuZmlsdGVyKHY9PnY/Lm5lYXJlc3RTdG9wKS5sZW5ndGgsIm5pbmNzIGtpc3rDoW1vbHQgbmVhcmVzdFN0b3AiLHZlaGljbGVEYXRhLmxlbmd0aCYmdmVoaWNsZURhdGEuZXZlcnkodj0+dj8ubmVhcmVzdFN0b3ApPyJmb2siOiJmd2FybiIpKTsKICByb3dzLnB1c2goZm9ub2tSb3coIvCflqXvuI8gTWVnamVsZW7DrXTDqXNpIGxpc3RhIix0b3RhbCxkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCIjdmVoaWNsZUxpc3QgLnZlaGljbGVDYXJkIikubGVuZ3RoLCJBIGvDvGzDtm5ic8OpZyBsZWhldCBzesWxcsOpcyB2YWd5IGvDoXJ0eWFrb3Jsw6F0IChhc3p0YWxpIDUwMCAvIHRlbGVmb24gODApOyBleiBuZW0gamVsZW50aSBheiBhZGF0IGVsdmVzenTDqXPDqXQuIiwgImZtdXRlZCIpKTsKCiAgbGV0IGZpcnN0PSJOSU5DUyBISUJBIOKAkyBtaW5kZW4gZWxsZW7FkXJ6w7Z0dCBwb250IHRvdsOhYmJqdXRvdHQuIjsKICBpZigha2V5KSBmaXJzdD0iQVBJLWt1bGNzIGhpw6FueXppay4iOwogIGVsc2UgaWYodnAmJiF2cC5vaykgZmlyc3Q9IlZlaGljbGVQb3NpdGlvbnMgSFRUUCAiKyh2cC5zdGF0dXN8fCJoaWJhIikrIjogIit2cC5kZXRhaWw7CiAgZWxzZSBpZih0dSYmIXR1Lm9rKSBmaXJzdD0iVHJpcFVwZGF0ZXMgSFRUUCAiKyh0dS5zdGF0dXN8fCJoaWJhIikrIjogIit0dS5kZXRhaWw7CiAgZWxzZSBpZihmdSYmIWZ1Lm9rKSBmaXJzdD0oZnUuc3RhdHVzPT09NDAwICYmIC9saW1pdCBleGNlZWRlZC9pLnRlc3QoU3RyaW5nKGZ1LmRldGFpbHx8IiIpKSkgPyAiRlVUw4FSIEFQSS1MSU1JVCAoSFRUUCA0MDApOiBhIHN6ZXJ2ZXIga29ybMOhdG96dGEgYSBrw6lyw6lzZWtldDsgdsOhcm5pIGtlbGwsIG5lbSBzemFiYWQgw7pqcmFrw6lybmkgdmFneSBtZWdrZXLDvGxuaS4iIDogIkZVVMOBUiBIVFRQICIrKGZ1LnN0YXR1c3x8ImhpYmEiKSsiOiAiK2Z1LmRldGFpbDsKICBlbHNlIGlmKHRvdGFsPT09MCkgZmlyc3Q9Ik5pbmNzIGplbGVubGVnaSBCS0sgasOhcm3FsW9iamVrdHVtLiI7CgogIGJvZHkuaW5uZXJIVE1MPXJvd3Muam9pbigiIik7CiAgcmVuZGVyRm9ub2tUb3A1KCk7CiAgc3VtbWFyeS5pbm5lckhUTUw9IjxiPkVMU8WQIEhJQkFQT05UOjwvYj4gIitmb25va0VzYyhmaXJzdCkrIjxicj48Yj5KZWxlbmxlZ2kgasOhcm3FsW9iamVrdHVtOjwvYj4gIit0b3RhbC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiIGRiICZuYnNwOyB8ICZuYnNwOyA8Yj5WZWhpY2xlUG9zaXRpb25zIGRla8OzZG9sdDo8L2I+ICIrdnBDb3VudC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiIGRiICZuYnNwOyB8ICZuYnNwOyA8Yj5UcmlwVXBkYXRlczo8L2I+ICIrdHVDb3VudC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiICZuYnNwOyB8ICZuYnNwOyA8Yj5kZWxheSBtZXrFkTo8L2I+ICIrZGVsYXlDb3VudC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiICZuYnNwOyB8ICZuYnNwOyA8Yj52YWzDs2RpIGV2ZW50LnRpbWU6PC9iPiAiK3JlYWxFdmVudFRpbWVDb3VudC50b0xvY2FsZVN0cmluZygiaHUtSFUiKSsiIjsKICBsb2dMaW5lKCLwn5GRIEbFkE7Dlks6IFRPUCA1IGrDoXJtxbEgw6lzIFRPUCA1IHZvbmFsIGEgamVsZW5sZWdpIHZhbMOzcyBqw6FybcWxYWRhdG9rYsOzbCByZW5kZXp2ZS4iKTsKICBsb2dMaW5lKCLwn5GRIEbFkE7Dlks6IHRlbGplcyBhZGF0w7p0LWRpYWdub3N6dGlrYSBsZWZ1dG90dC4gRWxzxZEgaGliYXBvbnQ6ICIrZmlyc3QpOwp9CgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgR09NQk9LCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqLwoKZnVuY3Rpb24gYmluZEJ1dHRvbnMoKXsKCiAgJCgic2F2ZUtleSIpCiAgICAuYWRkRXZlbnRMaXN0ZW5lcigKICAgICAgImNsaWNrIiwKICAgICAgc2F2ZUtleQogICAgKTsKCgogICQoImZlZWRUZXN0IikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAiY2xpY2siLAogICAgICB0ZXN0RmVlZAogICAgKTsKCgogICQoImZvbm9rQnRuIikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAiY2xpY2siLAogICAgICBydW5Gb25vawogICAgKTsKCgogICQoImdwc0J0biIpCiAgICAuYWRkRXZlbnRMaXN0ZW5lcigKICAgICAgImNsaWNrIiwKICAgICAgc3RhcnRHUFMKICAgICk7CgoKICAkKCJhdXRvQnRuIikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAiY2xpY2siLAogICAgICB0b2dnbGVBdXRvCiAgICApOwoKCiAgJCgidW5pdmVyc2FsU2VhcmNoIikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAiaW5wdXQiLAogICAgICBhcHBseUZpbHRlcnMKICAgICk7CgoKICAkKCJyb3V0ZVNlYXJjaCIpCiAgICAuYWRkRXZlbnRMaXN0ZW5lcigKICAgICAgImlucHV0IiwKICAgICAgYXBwbHlGaWx0ZXJzCiAgICApOwoKCiAgJCgicGxhdGVTZWFyY2giKQogICAgLmFkZEV2ZW50TGlzdGVuZXIoCiAgICAgICJpbnB1dCIsCiAgICAgIGFwcGx5RmlsdGVycwogICAgKTsKCgogICQoInJvdXRlQWxsQnRuIikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAiY2xpY2siLAogICAgICByb3V0ZUFsbFZlaGljbGVzCiAgICApOwoKCiAgJCgiY2xlYXJTZWFyY2hCdG4iKQogICAgLmFkZEV2ZW50TGlzdGVuZXIoCiAgICAgICJjbGljayIsCiAgICAgIGNsZWFyU2VhcmNoCiAgICApOwoKCiAgZG9jdW1lbnQKICAgIC5xdWVyeVNlbGVjdG9yQWxsKAogICAgICAiLnJhZGl1c0dyaWQgYnV0dG9uIgogICAgKQogICAgLmZvckVhY2goCiAgICAgIGJ0bj0+ewoKICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcigKICAgICAgICAgICJjbGljayIsCiAgICAgICAgICAoKT0+ewoKICAgICAgICAgICAgY29uc3QgdmFsdWUgPQogICAgICAgICAgICAgIGJ0bi5kYXRhc2V0LnJhZGl1czsKCgogICAgICAgICAgICBzZXRSYWRpdXMoCgogICAgICAgICAgICAgIHZhbHVlID09PSAiYWxsIgogICAgICAgICAgICAgICAgPwogICAgICAgICAgICAgICAgSW5maW5pdHkKICAgICAgICAgICAgICAgIDoKICAgICAgICAgICAgICAgIE51bWJlcih2YWx1ZSkKCiAgICAgICAgICAgICk7CgogICAgICAgICAgfQogICAgICAgICk7CgogICAgICB9CiAgICApOwoKCiAgJCgiYXBpS2V5IikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAia2V5ZG93biIsCiAgICAgIGU9PnsKCiAgICAgICAgaWYoCiAgICAgICAgICBlLmtleSA9PT0KICAgICAgICAgICJFbnRlciIKICAgICAgICApewoKICAgICAgICAgIHNhdmVLZXkoKTsKCiAgICAgICAgfQoKICAgICAgfQogICAgKTsKCgogICQoInJvdXRlU2VhcmNoIikKICAgIC5hZGRFdmVudExpc3RlbmVyKAogICAgICAia2V5ZG93biIsCiAgICAgIGU9PnsKCiAgICAgICAgaWYoCiAgICAgICAgICBlLmtleSA9PT0KICAgICAgICAgICJFbnRlciIKICAgICAgICApewoKICAgICAgICAgIHJvdXRlQWxsVmVoaWNsZXMoKTsKCiAgICAgICAgfQoKICAgICAgfQogICAgKTsKCn0KCgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgSU5EVUzDgVMKICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCgpkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKAogICJET01Db250ZW50TG9hZGVkIiwKICBhc3luYygpPT57CgogICAgaW5pdE1hcCgpOwoKICAgIGxvYWRTYXZlZEtleSgpOwoKICAgIGJpbmRCdXR0b25zKCk7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJBVFRJTEEgS8OWWkxFS0VEw4lTIOKAkyBCS0sgVkFEw4FTWiBXSU5NRU5FVFJFTkQgS0FQQ1NPTEFUIEZJWDM2IE1PQklMIFNUQUJJTCBpbmR1bC4iCiAgICApOwoKCiAgICBsb2dMaW5lKAogICAgICAiTklOQ1MgS0lUQUzDgUxUIErDgVJNxbBBREFULiIKICAgICk7CgogICAgbG9nTGluZSgKICAgICAgIkZJWDEwOiBhdXRvbWF0aWt1cyBHUFMtaW5kw610w6FzOyBlbHPFkSB2YWzDs2RpIEdQUy1maXhuw6lsIDIga20tZXMga8O2ciDDqXMga8O2esOpcHJlIGlnYXrDrXTDoXMuIgogICAgKTsKCiAgICBsb2dMaW5lKAogICAgICAiRklYMTA6IE3DgVYvT3BlblJhaWx3YXlNYXAgcsOpdGVnIGVyxZFzZWJiIGtvbnRyYXN6dHRhbDsga8O8bHPFkSB2YXPDunRpIMOpcyBGVVTDgVIgcmVmZXJlbmNpw6FrIGvDvGzDtm4gbGFwb24gbnnDrWxuYWsgbWVnLiIKICAgICk7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJGSVgzNjogbW9iaWwgc3RhYmlsaXrDoWzDoXMgKyBqYXbDrXRvdHQgY8OpbHpvdHQgV2luTWVuZXRyZW5kLWlsbGVzenTDqXM7IGEgQktLIHJlbmRzesOhbSB1dMOhbiB2YWzDs2RpIGV4cGxpY2l0IG1lesWRayBrZXLDvGxuZWsgYSBqw6FybcWxcGFuZWxiZS4iCiAgICApOwoKCiAgICBsb2dMaW5lKAogICAgICAiRk9SR0FMTUk6IGNzYWsgdmFsw7NkaSBleHBsaWNpdCBmb3Jyw6FzbWV6xZFixZFsLiIKICAgICk7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJGT1JEQTogQktLLW7DoWwgTklOQ1MgQURBVDsgY3NhayBIw4lWL03DgVYgaW50ZWdyw6FjacOzIHV0w6FuIGhhc3puw6FsaGF0w7MuIgogICAgKTsKCgogICAgbG9nTGluZSgKICAgICAgIkrDgVJNxbBUw41QVVM6IGNzYWsgZXhwbGljaXQgdmFsw7NkaSBmb3Jyw6FzbWV6xZFixZFsLiIKICAgICk7CgoKICAgIGxvZ0xpbmUoCiAgICAgICJLw4lTw4lTL1NJRVTDiVM6IGNzYWsgdmFsw7NkaSBUcmlwVXBkYXRlcyBhbGFwasOhbi4iCiAgICApOwoKCiAgICAvKgogICAgICBHVEZTIGF1dG9tYXRpa3VzIGJldMO2bHTDqXNlLgogICAgKi8KCiAgICBsb2FkQmtrR3RmcygpOwogICAgdXBkYXRlV2luUmVhbHRpbWUoKTsKCiAgfQopOwoKPC9zY3JpcHQ+CgoKCjwhLS0gRklYIE9WRVJMQVk6IE9Lw4kgR09NQk9LICsgV0lOTUVORVRSRU5EIDMgKyBST0JVU1pUVVMgRlVUw4FSL0JLSyBESUFHTk9TWlRJS0EgLS0+CjxzY3JpcHQ+CihmdW5jdGlvbigpewoidXNlIHN0cmljdCI7CgovKiBBIGZvcnLDoXNiYW4gc8OpcsO8bHQgdMOpcmvDqXBjc2VtcGUgaGVseWV0dCBiaXp0b3MgT1NNIHLDqXRlZy4gKi8KZnVuY3Rpb24gZml4TWFwVGlsZXMoKXsKICB0cnl7CiAgICBpZighd2luZG93Lm1hcCkgcmV0dXJuOwogICAgbGV0IGhhc1RpbGU9ZmFsc2U7CiAgICB3aW5kb3cubWFwLmVhY2hMYXllcihmdW5jdGlvbihsYXllcil7CiAgICAgIGlmKGxheWVyIGluc3RhbmNlb2YgTC5UaWxlTGF5ZXIpIGhhc1RpbGU9dHJ1ZTsKICAgIH0pOwogICAgaWYoIWhhc1RpbGUpewogICAgICBMLnRpbGVMYXllcigiaHR0cHM6Ly97c30udGlsZS5vcGVuc3RyZWV0bWFwLm9yZy97en0ve3h9L3t5fS5wbmciLHsKICAgICAgICBtYXhab29tOjE5LCBhdHRyaWJ1dGlvbjoiwqkgT3BlblN0cmVldE1hcCIKICAgICAgfSkuYWRkVG8od2luZG93Lm1hcCk7CiAgICAgIGlmKHR5cGVvZiBsb2dMaW5lPT09ImZ1bmN0aW9uIikgbG9nTGluZSgiT3BlblN0cmVldE1hcCB0w6lya8OpcHLDqXRlZyBPSy4iKTsKICAgIH0KICB9Y2F0Y2goZSl7CiAgICB0cnl7aWYodHlwZW9mIGxvZ0xpbmU9PT0iZnVuY3Rpb24iKSBsb2dMaW5lKCJPcGVuU3RyZWV0TWFwIHLDqXRlZyBISUJBOiAiKyhlPy5tZXNzYWdlfHxlKSk7fWNhdGNoKHgpe30KICB9Cn0KCi8qIEZVVMOBUjogR2VvSlNPTiAvIGRhdGEuZmVhdHVyZXMgLyBjb29yZGluYXRlcyAvIHTDtmJiZsOpbGUgdmFsw7NkaSBzdHJ1a3TDunJhLiAqLwp3aW5kb3cuZXh0cmFjdEZ1dGFyVmVoaWNsZXM9ZnVuY3Rpb24oanNvbil7CiAgY29uc3Qgb3V0PVtdLHNlZW49bmV3IFNldCgpOwogIGNvbnN0IGxvY09mPW89PnsKICAgIGNvbnN0IGE9W28/LmxvY2F0aW9uLG8/LnBvc2l0aW9uLG8/LnZlaGljbGU/LmxvY2F0aW9uLG8/LnZlaGljbGU/LnBvc2l0aW9uLG8/Lmdlb21ldHJ5LG8/LnZlaGljbGU/Lmdlb21ldHJ5XTsKICAgIGZvcihjb25zdCB4IG9mIGEpewogICAgICBpZigheHx8dHlwZW9mIHghPT0ib2JqZWN0IikgY29udGludWU7CiAgICAgIGxldCBsYXQ9bnVtKHgubGF0Pz94LmxhdGl0dWRlKSxsb249bnVtKHgubG9uPz94LmxvbmdpdHVkZSk7CiAgICAgIGlmKCFOdW1iZXIuaXNGaW5pdGUobGF0KSYmQXJyYXkuaXNBcnJheSh4LmNvb3JkaW5hdGVzKSl7bG9uPW51bSh4LmNvb3JkaW5hdGVzWzBdKTtsYXQ9bnVtKHguY29vcmRpbmF0ZXNbMV0pO30KICAgICAgaWYoTnVtYmVyLmlzRmluaXRlKGxhdCkmJk51bWJlci5pc0Zpbml0ZShsb24pKSByZXR1cm4ge2xhdCxsb259OwogICAgfQogICAgcmV0dXJuIHtsYXQ6bnVsbCxsb246bnVsbH07CiAgfTsKICBjb25zdCBwdXNoPW89PnsKICAgIGlmKCFvfHx0eXBlb2YgbyE9PSJvYmplY3QiKSByZXR1cm47CiAgICBjb25zdCBxPWxvY09mKG8pOwogICAgY29uc3QgaWQ9by52ZWhpY2xlSWQ/P28udmVoaWNsZT8udmVoaWNsZUlkPz9vLnZlaGljbGU/LmlkPz9vLmlkPz9udWxsOwogICAgY29uc3QgcmlkPW8ucm91dGVJZD8/by50cmlwPy5yb3V0ZUlkPz9vLnZlaGljbGU/LnJvdXRlSWQ/P28udmVoaWNsZT8udHJpcD8ucm91dGVJZD8/IiI7CiAgICBjb25zdCB0aWQ9by50cmlwSWQ/P28udHJpcD8udHJpcElkPz9vLnZlaGljbGU/LnRyaXBJZD8/by52ZWhpY2xlPy50cmlwPy50cmlwSWQ/PyIiOwogICAgY29uc3QgcGxhdGU9by5saWNlbnNlUGxhdGU/P28ubGljZW5jZVBsYXRlPz9vLnZlaGljbGU/LmxpY2Vuc2VQbGF0ZT8/by52ZWhpY2xlPy5saWNlbmNlUGxhdGU/PyIiOwogICAgaWYoIWlkJiYhcGxhdGUmJiEoTnVtYmVyLmlzRmluaXRlKHEubGF0KSYmTnVtYmVyLmlzRmluaXRlKHEubG9uKSYmKHJpZHx8dGlkKSkpIHJldHVybjsKICAgIGNvbnN0IGs9U3RyaW5nKGlkfHxwbGF0ZXx8IiIpKyJ8Iit0aWQrInwiK3JpZCsifCIrcS5sYXQrInwiK3EubG9uOwogICAgaWYoc2Vlbi5oYXMoaykpIHJldHVybjsgc2Vlbi5hZGQoayk7IG91dC5wdXNoKG8pOwogIH07CiAgY29uc3Qgd2Fsaz0oeCxkPTApPT57CiAgICBpZih4PT1udWxsfHxkPjEyKSByZXR1cm47CiAgICBpZihBcnJheS5pc0FycmF5KHgpKXtmb3IoY29uc3QgeSBvZiB4KXdhbGsoeSxkKzEpO3JldHVybjt9CiAgICBpZih0eXBlb2YgeCE9PSJvYmplY3QiKSByZXR1cm47CiAgICBwdXNoKHgpOwogICAgZm9yKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMoeCkpe2NvbnN0IHY9eFtrXTtpZih2JiZ0eXBlb2Ygdj09PSJvYmplY3QiKXdhbGsodixkKzEpO30KICB9OwogIHdhbGsoanNvbik7CiAgcmV0dXJuIG91dDsKfTsKCi8qIEEgaGliw6FzIGZvcnLDoXMtcmVnZXggamF2w610w6FzYS4gKi8Kd2luZG93LndtRmluZExhYmVsZWRWYWx1ZT1mdW5jdGlvbih0ZXh0LGxhYmVscyl7CiAgY29uc3QgbGluZXM9U3RyaW5nKHRleHR8fCIiKS5zcGxpdChTdHJpbmcuZnJvbUNoYXJDb2RlKDEwKSkubWFwKHdtQ2xlYW5UZXh0KS5maWx0ZXIoQm9vbGVhbik7CiAgZm9yKGxldCBpPTA7aTxsaW5lcy5sZW5ndGg7aSsrKSBmb3IoY29uc3QgbGFiZWwgb2YgbGFiZWxzKXsKICAgIGNvbnN0IHNhZmU9U3RyaW5nKGxhYmVsKS5yZXBsYWNlKC9bLiorP14ke30oKXxbXF1cXF0vZywiXFwkJiIpOwogICAgbGV0IG09bGluZXNbaV0ubWF0Y2gobmV3IFJlZ0V4cCgiXiIrc2FmZSsiXFxzKjo/XFxzKiguKykkIiwiaSIpKTsKICAgIGlmKG0mJndtQ2xlYW5UZXh0KG1bMV0pKSByZXR1cm4gd21DbGVhblRleHQobVsxXSk7CiAgICBpZihuZXcgUmVnRXhwKCJeIitzYWZlKyJcXHMqOj9cXHMqJCIsImkiKS50ZXN0KGxpbmVzW2ldKSYmbGluZXNbaSsxXSkgcmV0dXJuIGxpbmVzW2krMV07CiAgfQogIHJldHVybiBudWxsOwp9OwoKZnVuY3Rpb24gd21Ib21lKCl7cmV0dXJuICc8YSBjbGFzcz0id21MaW5rIiBocmVmPSJodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvaGlzdG9yeS9saW5lcyIgdGFyZ2V0PSJfc2VsZiIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBvbmNsaWNrPSJldmVudC5zdG9wUHJvcGFnYXRpb24oKSI+V0lOTUVORVRSRU5EIEtFWkTFkE9MREFMPC9hPic7fQpmdW5jdGlvbiB3bTEoaSl7Y29uc3QgcD1TdHJpbmcoaT8ubGljZW5zZVBsYXRlfHwiIikudHJpbSgpO2lmKCFwKXJldHVybiAnPHNwYW4gY2xhc3M9IndtTWlzc2luZyI+SsOBUk3FsFTDllJUw4lORVQ6IE5JTkNTIEFEQVQ8L3NwYW4+JztyZXR1cm4gJzxhIGNsYXNzPSJ3bUxpbmsiIGhyZWY9Imh0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9mdXRhci9oaXN0b3J5L3ZlaGljbGVzLycrZW5jb2RlVVJJQ29tcG9uZW50KHApKyc/ZGF0ZT0nK2xvY2FsRGF0ZVltZCgpKyciIHRhcmdldD0iX3NlbGYiIHJlbD0ibm9vcGVuZXIgbm9yZWZlcnJlciIgb25jbGljaz0iZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCkiPkrDgVJNxbBUw5ZSVMOJTkVUPC9hPic7fQpmdW5jdGlvbiB3bTIoaSl7Y29uc3Qgcj1TdHJpbmcoaT8ucm91dGVTaG9ydE5hbWV8fCIiKS50cmltKCksZj1TdHJpbmcoaT8uZm9yZ2FsbWl8fCIiKS50cmltKCksbT1mLm1hdGNoKC9eRig/OjAqKT8oXGQrKSQvaSk7aWYoIXJ8fCFtKXJldHVybiAnPHNwYW4gY2xhc3M9IndtTWlzc2luZyI+Rk9SR0FMTUkgLyBCTE9LSzogTklOQ1MgQURBVDwvc3Bhbj4nO2NvbnN0IGxjPS9eXGQrJC8udGVzdChyKT9yKyIwIjpyO3JldHVybiAnPGEgY2xhc3M9IndtTGluayIgaHJlZj0iaHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMvJytlbmNvZGVVUklDb21wb25lbnQobGMpKycvJytlbmNvZGVVUklDb21wb25lbnQobVsxXSkrJz9kYXRlPScrbG9jYWxEYXRlWW1kKCkrJyIgdGFyZ2V0PSJfc2VsZiIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBvbmNsaWNrPSJldmVudC5zdG9wUHJvcGFnYXRpb24oKSI+Rk9SR0FMTUkgLyBCTE9LSzwvYT4nO30KZnVuY3Rpb24gd20zKGkpe2NvbnN0IGM9U3RyaW5nKGk/LndpbkxpbmVDb2RlfHwiIikudHJpbSgpLnRvVXBwZXJDYXNlKCk7aWYoIS9eUlswLTldKyQvLnRlc3QoYykpcmV0dXJuICc8c3BhbiBjbGFzcz0id21NaXNzaW5nIj5GT1JHQUxNSSBTWsOBTSAvIElORFVMw4FTT0s6IE5JTkNTIEFEQVQ8L3NwYW4+JztyZXR1cm4gJzxhIGNsYXNzPSJ3bUxpbmsiIGhyZWY9Imh0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9mdXRhci9oaXN0b3J5L2xpbmVzLycrZW5jb2RlVVJJQ29tcG9uZW50KGMpKyc/ZGF0ZT0nK2xvY2FsRGF0ZVltZCgpKyciIHRhcmdldD0iX3NlbGYiIHJlbD0ibm9vcGVuZXIgbm9yZWZlcnJlciIgb25jbGljaz0iZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCkiPkZPUkdBTE1JIFNaw4FNIC8gSU5EVUzDgVNPSzwvYT4nO30KZnVuY3Rpb24gd21FeHRyYShpKXtjb25zdCBhPVtdO2NvbnN0IGI9U3RyaW5nKGk/LmJsb2NrSWR8fCIiKS50cmltKCksZD1TdHJpbmcoaT8udHJpcElkfHwiIikudHJpbSgpO2lmKC9eXGQrJC8udGVzdChiKSlhLnB1c2goJzxhIGNsYXNzPSJ3bUxpbmsiIGhyZWY9Imh0dHBzOi8vb25saW5lLndpbm1lbmV0cmVuZC5odS9idWRhcGVzdC9sYXRlc3QvYmxvY2svJytlbmNvZGVVUklDb21wb25lbnQoYikrJz9kYXRlPScrbG9jYWxEYXRlWW1kKCkrJyIgdGFyZ2V0PSJfc2VsZiIgcmVsPSJub29wZW5lciBub3JlZmVycmVyIiBvbmNsaWNrPSJldmVudC5zdG9wUHJvcGFnYXRpb24oKSI+QkxPS0sgJytlc2NhcGVIdG1sKGIpKyc8L2E+Jyk7aWYoL15EWzAtOV0rJC9pLnRlc3QoZCkpYS5wdXNoKCc8YSBjbGFzcz0id21MaW5rIiBocmVmPSJodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvdHJpcC8nK2VuY29kZVVSSUNvbXBvbmVudChkKSsnP2RhdGU9Jytsb2NhbERhdGVZbWQoKSsnIiB0YXJnZXQ9Il9zZWxmIiByZWw9Im5vb3BlbmVyIG5vcmVmZXJyZXIiIG9uY2xpY2s9ImV2ZW50LnN0b3BQcm9wYWdhdGlvbigpIj5NRU5FVCBUw4FCTEE8L2E+Jyk7cmV0dXJuIGEubGVuZ3RoP2Euam9pbigiICIpOicnO30Kd2luZG93Lndpbk1lbmV0cmVuZExpbmtzID0gd2luTWVuZXRyZW5kTGlua3M7CgovKiBPS8OJIGdvbWJvayBha2tvciBpcyBsw6l0cmVqw7ZubmVrLCBoYSBhIHLDqWdpIEhUTUwtYmVuIGhpw6FueW96dGFrLiAqLwpmdW5jdGlvbiBhZGRPa2UoKXsKICBjb25zdCBoPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJoZWFkZXIiKTsgaWYoIWgpcmV0dXJuOwogIGNvbnN0IGFkZD0oaWQsbGFiZWwsZm4pPT57aWYoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpKXJldHVybjtjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImJ1dHRvbiIpO2IuaWQ9aWQ7Yi50ZXh0Q29udGVudD1sYWJlbDtiLnRpdGxlPWxhYmVsO2IuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLGZuKTtoLmFwcGVuZENoaWxkKGIpO307CiAgYWRkKCJia2tPa2VCdG4iLCJCS0sgT0vDiSIsKCk9PnRlc3RGZWVkKCkpOwogIGFkZCgiZnV0YXJPa2VCdG4iLCJGVVTDgVIgT0vDiSIsYXN5bmMoKT0+e2NvbnN0IHI9YXdhaXQgbG9hZEZ1dGFyVmVoaWNsZXMoIWxhc3RWZWhpY2xlRmV0Y2hPSyk7aWYoIXIpIHtjb25zdCBuPU51bWJlcihkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgiZnV0YXJDb3VudCIpPy50ZXh0Q29udGVudHx8MCk7aWYoIW4pe3NldEJhZGdlKCJmdXRhckJhZGdlIiwiRlVUw4FSOiBISUJBICgwKSIsImVyciIpO319fSk7CiAgYWRkKCJ3aW5Pa2VCdG4iLCJXSU5NRU5FVFJFTkQgT0vDiSIsYXN5bmMoKT0+e3dpblJlYWx0aW1lTGFzdEZldGNoPTA7YXdhaXQgdXBkYXRlV2luUmVhbHRpbWUoKTt9KTsKfQoKLyogRklYIFRBS0FSw41Uw4FTIDE6IG5pbmNzIG3DoXNvZGlrIGZldGNoQmluYXJ5LXdyYXBwZXIuIEF6IGVneWV0bGVuIGvDtnpwb250aSDDunQgYSBidWlsZEJra1VybCgpICsgZmV0Y2hCaW5hcnkoKS4gKi8KCi8qIEZJWDIzOiBuaW5jcyBrw7xsw7ZuIEZVVMOBUiB3cmFwcGVyOyBhIDIwMC1hcywgMCByZWtvcmRvcyB2w6FsYXN6IG5lbSBISUJBLiAqLwoKLyogQSBmb3Jyw6FzIG5vcm1hbGl6w6Fsw7NqYSBpcyBrYXBqYSBtZWcgYXogZXhwbGljaXQgUnh4eHggbWV6xZF0LCBoYSB0w6lueWxlZ2VzZW4gdmFuLiAqLwovKiBGSVgyMzogbm9ybWFsaXplRnV0YXJWZWhpY2xlLXQgbmVtIGNzb21hZ29sanVrIMO6anJhLCBob2d5IG5lIGxlZ3llbiB3cmFwcGVyLWzDoW5jLiAqLwoKZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigiRE9NQ29udGVudExvYWRlZCIsKCk9PntzZXRUaW1lb3V0KCgpPT57YWRkT2tlKCk7Zml4TWFwVGlsZXMoKTt9LDMwMCk7fSk7Cn0pKCk7Cjwvc2NyaXB0PgoKPHNjcmlwdD4KLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEZJWDE2IOKAkyBUw4lSS8OJUCArIE9Lw4kgKyBWQUzDk0RJIFdJTi9GVVTDgVIgRU5SSUNITUVOVAogICBOaW5jcyBraXRhbMOhbHQgYWRhdC4gQ3NhayB0w6lueWxlZ2VzZW4gdmlzc3pha2Fwb3R0IG1lesWRIGtlcsO8bCBiZS4KICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovCihmdW5jdGlvbigpewoidXNlIHN0cmljdCI7CgpmdW5jdGlvbiBmaXhNYXBUaWxlc0ZpbmFsKCl7CiAgdHJ5ewogICAgaWYodHlwZW9mIG1hcCA9PT0gInVuZGVmaW5lZCIgfHwgIW1hcCkgcmV0dXJuOwogICAgbGV0IGhhc1RpbGU9ZmFsc2U7CiAgICBtYXAuZWFjaExheWVyKGZ1bmN0aW9uKGxheWVyKXsgaWYobGF5ZXIgaW5zdGFuY2VvZiBMLlRpbGVMYXllcikgaGFzVGlsZT10cnVlOyB9KTsKICAgIGlmKCFoYXNUaWxlKXsKICAgICAgTC50aWxlTGF5ZXIoImh0dHBzOi8ve3N9LnRpbGUub3BlbnN0cmVldG1hcC5vcmcve3p9L3t4fS97eX0ucG5nIix7bWF4Wm9vbToxOSxhdHRyaWJ1dGlvbjoiwqkgT3BlblN0cmVldE1hcCJ9KS5hZGRUbyhtYXApOwogICAgfQogIH1jYXRjaChlKXsKICAgIHRyeXsgaWYodHlwZW9mIGxvZ0xpbmUgPT09ICJmdW5jdGlvbiIpIGxvZ0xpbmUoIlTDqXJrw6lwIGphdsOtdMOhcyBISUJBOiAiK2UubWVzc2FnZSk7IH1jYXRjaCh4KXt9CiAgfQp9CgpmdW5jdGlvbiBhZGRPa2VGaW5hbCgpewogIGNvbnN0IGg9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoImhlYWRlciIpOwogIGlmKCFoKSByZXR1cm47CiAgY29uc3QgYWRkPShpZCxsYWJlbCxmbik9PnsKICAgIGlmKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKSkgcmV0dXJuOwogICAgY29uc3QgYj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJidXR0b24iKTsKICAgIGIuaWQ9aWQ7IGIudGV4dENvbnRlbnQ9bGFiZWw7IGIudGl0bGU9bGFiZWw7CiAgICBiLnN0eWxlLmZvbnRXZWlnaHQ9IjgwMCI7CiAgICBiLnN0eWxlLmJvcmRlckNvbG9yPSIjNTVhYWZmIjsKICAgIGIuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLGZuKTsKICAgIGguYXBwZW5kQ2hpbGQoYik7CiAgfTsKICBhZGQoImJra09rZUJ0bkZpbmFsIiwiQktLIE9Lw4kiLCgpPT57IGlmKHR5cGVvZiB0ZXN0RmVlZD09PSJmdW5jdGlvbiIpIHRlc3RGZWVkKCk7IH0pOwogIGFkZCgiZnV0YXJPa2VCdG5GaW5hbCIsIkZVVMOBUiBPS8OJIixhc3luYygpPT57CiAgICB0cnl7CiAgICAgIGlmKHR5cGVvZiBsb2FkRnV0YXJWZWhpY2xlcz09PSJmdW5jdGlvbiIpIGF3YWl0IGxvYWRGdXRhclZlaGljbGVzKGZhbHNlKTsKICAgIH1jYXRjaChlKXsKICAgICAgdHJ5eyBzZXRCYWRnZSgiZnV0YXJCYWRnZSIsIkZVVMOBUjogSElCQSIsImVyciIpOyB9Y2F0Y2goeCl7fQogICAgfQogIH0pOwogIGFkZCgid2luT2tlQnRuRmluYWwiLCJXSU5NRU5FVFJFTkQgT0vDiSIsYXN5bmMoKT0+ewogICAgdHJ5ewogICAgICB3aW5SZWFsdGltZUxhc3RGZXRjaD0wOwogICAgICBpZih0eXBlb2YgdXBkYXRlV2luUmVhbHRpbWU9PT0iZnVuY3Rpb24iKSBhd2FpdCB1cGRhdGVXaW5SZWFsdGltZSgpOwogICAgfWNhdGNoKGUpewogICAgICB0cnl7IGxvZ0xpbmUoIldJTk1FTkVUUkVORCBISUJBOiAiK2UubWVzc2FnZSk7IH1jYXRjaCh4KXt9CiAgICB9CiAgfSk7Cn0KCi8qIEZVVMOBUjogYSB0w6lueWxlZ2VzIHJla29yZCBsZWhldCBrw7Z6dmV0bGVuIGxhdC9sb24gbWV6xZFzLCBHZW9KU09OLW9zLAogICB2YWd5IGEgdmVoaWNsZS9sb2NhdGlvbiBhbGF0dC4gKi8KY29uc3Qgb2xkRXh0cmFjdEZ1dGFyID0gd2luZG93LmV4dHJhY3RGdXRhclZlaGljbGVzOwp3aW5kb3cuZXh0cmFjdEZ1dGFyVmVoaWNsZXMgPSBmdW5jdGlvbihqc29uKXsKICBjb25zdCBvdXQ9W10sIHNlZW49bmV3IFNldCgpOwogIGNvbnN0IGxvY09mPW89PnsKICAgIGNvbnN0IHhzPVsKICAgICAgbz8ubG9jYXRpb24sbz8ucG9zaXRpb24sbz8udmVoaWNsZT8ubG9jYXRpb24sbz8udmVoaWNsZT8ucG9zaXRpb24sCiAgICAgIG8/Lmdlb21ldHJ5LG8/LnZlaGljbGU/Lmdlb21ldHJ5CiAgICBdOwogICAgZm9yKGNvbnN0IHggb2YgeHMpewogICAgICBpZigheCB8fCB0eXBlb2YgeCE9PSJvYmplY3QiKSBjb250aW51ZTsKICAgICAgbGV0IGxhdD1udW0oeC5sYXQgPz8geC5sYXRpdHVkZSksIGxvbj1udW0oeC5sb24gPz8geC5sb25naXR1ZGUpOwogICAgICBpZigoIU51bWJlci5pc0Zpbml0ZShsYXQpfHwhTnVtYmVyLmlzRmluaXRlKGxvbikpICYmIEFycmF5LmlzQXJyYXkoeC5jb29yZGluYXRlcykpewogICAgICAgIGxvbj1udW0oeC5jb29yZGluYXRlc1swXSk7IGxhdD1udW0oeC5jb29yZGluYXRlc1sxXSk7CiAgICAgIH0KICAgICAgaWYoTnVtYmVyLmlzRmluaXRlKGxhdCkmJk51bWJlci5pc0Zpbml0ZShsb24pKSByZXR1cm4ge2xhdCxsb259OwogICAgfQogICAgY29uc3QgbGF0PW51bShvPy5sYXQgPz8gbz8ubGF0aXR1ZGUgPz8gbz8udmVoaWNsZT8ubGF0ID8/IG8/LnZlaGljbGU/LmxhdGl0dWRlKTsKICAgIGNvbnN0IGxvbj1udW0obz8ubG9uID8/IG8/LmxvbmdpdHVkZSA/PyBvPy52ZWhpY2xlPy5sb24gPz8gbz8udmVoaWNsZT8ubG9uZ2l0dWRlKTsKICAgIHJldHVybiB7bGF0LGxvbn07CiAgfTsKICBjb25zdCBwdXNoPW89PnsKICAgIGlmKCFvfHx0eXBlb2YgbyE9PSJvYmplY3QiKSByZXR1cm47CiAgICBjb25zdCBxPWxvY09mKG8pOwogICAgY29uc3QgaWQ9by52ZWhpY2xlSWQgPz8gby52ZWhpY2xlPy52ZWhpY2xlSWQgPz8gby52ZWhpY2xlPy5pZCA/PyBvLmlkID8/IG51bGw7CiAgICBjb25zdCByaWQ9by5yb3V0ZUlkID8/IG8udHJpcD8ucm91dGVJZCA/PyBvLnZlaGljbGU/LnJvdXRlSWQgPz8gby52ZWhpY2xlPy50cmlwPy5yb3V0ZUlkID8/ICIiOwogICAgY29uc3QgdGlkPW8udHJpcElkID8/IG8udHJpcD8udHJpcElkID8/IG8udmVoaWNsZT8udHJpcElkID8/IG8udmVoaWNsZT8udHJpcD8udHJpcElkID8/ICIiOwogICAgY29uc3QgcGxhdGU9by5saWNlbnNlUGxhdGUgPz8gby5saWNlbmNlUGxhdGUgPz8gby52ZWhpY2xlPy5saWNlbnNlUGxhdGUgPz8gby52ZWhpY2xlPy5saWNlbmNlUGxhdGUgPz8gIiI7CiAgICBpZighaWQmJiFwbGF0ZSYmIShyaWR8fHRpZHx8TnVtYmVyLmlzRmluaXRlKHEubGF0KSYmTnVtYmVyLmlzRmluaXRlKHEubG9uKSkpIHJldHVybjsKICAgIGNvbnN0IGs9U3RyaW5nKGlkfHxwbGF0ZXx8IiIpKyJ8Iit0aWQrInwiK3JpZCsifCIrcS5sYXQrInwiK3EubG9uOwogICAgaWYoc2Vlbi5oYXMoaykpIHJldHVybjsKICAgIHNlZW4uYWRkKGspOyBvdXQucHVzaChvKTsKICB9OwogIGNvbnN0IHdhbGs9KHgsZD0wKT0+ewogICAgaWYoeD09bnVsbHx8ZD4xNCkgcmV0dXJuOwogICAgaWYoQXJyYXkuaXNBcnJheSh4KSl7IGZvcihjb25zdCB5IG9mIHgpIHdhbGsoeSxkKzEpOyByZXR1cm47IH0KICAgIGlmKHR5cGVvZiB4IT09Im9iamVjdCIpIHJldHVybjsKICAgIHB1c2goeCk7CiAgICBmb3IoY29uc3QgayBvZiBPYmplY3Qua2V5cyh4KSl7CiAgICAgIGNvbnN0IHY9eFtrXTsKICAgICAgaWYodiYmdHlwZW9mIHY9PT0ib2JqZWN0Iikgd2Fsayh2LGQrMSk7CiAgICB9CiAgfTsKICB3YWxrKGpzb24pOwogIHJldHVybiBvdXQ7Cn07CgovKiBBIG5vcm1hbGl6w6Fsw7MgdmVneWUgw6F0IGEgdmFsw7NkaSBwb3rDrWNpw7N0IGFra29yIGlzLCBoYSBhIEZVVMOBUiBtw6FzaWsKICAgb2JqZWt0dW1zemludGVuIGFkamEgbWVnLiAqLwovKiBGSVgyMzogbmluY3MgbcOhc29kaWsgbm9ybWFsaXplIHdyYXBwZXIuICovCn0pKCk7Cjwvc2NyaXB0PgoKCgoKPHNjcmlwdD4KLyogRklYMTgrIOKAkyBLw5Zaw5ZTIE1FR8OBTEzDk0tFUkVTxZAgKyBNRU5FVFJFTkRJIElORFVMw4FTT0sgKyBKw4FSTcWwLcOWU1NaRUtBUENTT0zDgVMKICAgLSBCS1YvQktLIEdURlMgWklQLWV0IGhhc3puw6FsamEsIGhhIGF6IGVsw6lyaGV0xZEuCiAgIC0gVk9Mw4FOL03DgVY6IGEgZmVsaGFzem7DoWzDsyDDoWx0YWwgYmV0w7ZsdMO2dHQgR1RGUyBaSVAuCiAgIC0gQSBtZW5ldHJlbmRpIGluZHVsw6FzIG5lbSBhem9ub3MgYSB2YWzDs3MgaWRlasWxIGluZHVsw6Fzc2FsOyBlenQga8O8bMO2biBqZWzDtmxqw7xrLgogICAtIENzYWsgdMOpbnlsZWdlcyBHVEZTIC8gR1RGUy1SVCBhZGF0b2sgamVsZW5uZWsgbWVnLiAqLwooZnVuY3Rpb24oKXsKICAidXNlIHN0cmljdCI7CiAgY29uc3QgY29tbW9uUHJvdmlkZXJzID0gewogICAgQktWOiB7bmFtZToiQktWL0JLSyIsIGljb246IvCflLUiLCBzdG9wczpbXSwgbG9hZGVkOnRydWUsIHppcDpudWxsLCBzY2hlZHVsZUNhY2hlOm5ldyBNYXAoKSwgdHJpcE1hcDpudWxsLCByb3V0ZU1hcDpudWxsLCBzdG9wVGltZXNUZXh0Om51bGwsIHN0b3BUaW1lc1Byb21pc2U6bnVsbH0sCiAgICBWT0xBTjoge25hbWU6IlZPTMOBTiIsIGljb246IvCfn6AiLCBzdG9wczpbXSwgbG9hZGVkOmZhbHNlLCB6aXA6bnVsbCwgc2NoZWR1bGVDYWNoZTpuZXcgTWFwKCksIHRyaXBNYXA6bnVsbCwgcm91dGVNYXA6bnVsbCwgc3RvcFRpbWVzVGV4dDpudWxsLCBzdG9wVGltZXNQcm9taXNlOm51bGx9LAogICAgTUFWOiB7bmFtZToiTcOBViIsIGljb246IvCfn6QiLCBzdG9wczpbXSwgbG9hZGVkOmZhbHNlLCB6aXA6bnVsbCwgc2NoZWR1bGVDYWNoZTpuZXcgTWFwKCksIHRyaXBNYXA6bnVsbCwgcm91dGVNYXA6bnVsbCwgc3RvcFRpbWVzVGV4dDpudWxsLCBzdG9wVGltZXNQcm9taXNlOm51bGx9CiAgfTsKICBmdW5jdGlvbiBub3JtKHYpe3JldHVybiBTdHJpbmcodnx8IiIpLnRvTG93ZXJDYXNlKCkubm9ybWFsaXplKCJORkQiKS5yZXBsYWNlKC9bXHUwMzAwLVx1MDM2Zl0vZywiIikucmVwbGFjZSgvWy3igJPigJRfLiw7Oi8oKV0vZywiICIpLnJlcGxhY2UoL1xzKy9nLCIgIikudHJpbSgpO30KICBmdW5jdGlvbiBoYXZlcnNpbmVNKGEsYixjLGQpe2NvbnN0IFI9NjM3MTAwMCxwMT1hKk1hdGguUEkvMTgwLHAyPWMqTWF0aC5QSS8xODAsZHA9KGMtYSkqTWF0aC5QSS8xODAsZGw9KGQtYikqTWF0aC5QSS8xODA7Y29uc3QgeD1NYXRoLnNpbihkcC8yKSoqMitNYXRoLmNvcyhwMSkqTWF0aC5jb3MocDIpKk1hdGguc2luKGRsLzIpKioyO3JldHVybiBSKjIqTWF0aC5hdGFuMihNYXRoLnNxcnQoeCksTWF0aC5zcXJ0KDEteCkpO30KICBmdW5jdGlvbiBncHMoKXtjb25zdCBsYXQ9cGFyc2VGbG9hdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgiZ3BzTGF0Iik/LnRleHRDb250ZW50KSxsb249cGFyc2VGbG9hdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgiZ3BzTG9uIik/LnRleHRDb250ZW50KTtyZXR1cm4gTnVtYmVyLmlzRmluaXRlKGxhdCkmJk51bWJlci5pc0Zpbml0ZShsb24pP3tsYXQsbG9ufTpudWxsO30KICBmdW5jdGlvbiBzdG9wRnJvbVJvdyhyKXtjb25zdCBsYXQ9cGFyc2VGbG9hdChyLnN0b3BfbGF0KSxsb249cGFyc2VGbG9hdChyLnN0b3BfbG9uKTtpZighTnVtYmVyLmlzRmluaXRlKGxhdCl8fCFOdW1iZXIuaXNGaW5pdGUobG9uKSlyZXR1cm4gbnVsbDtyZXR1cm57aWQ6U3RyaW5nKHIuc3RvcF9pZHx8IiIpLG5hbWU6U3RyaW5nKHIuc3RvcF9uYW1lfHwiIiksY29kZTpTdHJpbmcoci5zdG9wX2NvZGV8fCIiKSxwYXJlbnRJZDpTdHJpbmcoci5wYXJlbnRfc3RhdGlvbnx8IiIpLGxvY2F0aW9uVHlwZTpTdHJpbmcoci5sb2NhdGlvbl90eXBlfHwiIiksbGF0LGxvbn07fQogIGZ1bmN0aW9uIHVwZGF0ZVN0YXR1cygpe2NvbnN0IGU9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoImNvbW1vblN0b3BTdGF0dXMiKTtpZighZSlyZXR1cm47ZS50ZXh0Q29udGVudD0iQktWL0JLSzogIisoY29tbW9uUHJvdmlkZXJzLkJLVi5zdG9wcy5sZW5ndGg/Y29tbW9uUHJvdmlkZXJzLkJLVi5zdG9wcy5sZW5ndGgudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikrIiBtZWfDoWxsw7MiOiJuaW5jcyIpKyIg4oCiIFZPTMOBTjogIisoY29tbW9uUHJvdmlkZXJzLlZPTEFOLmxvYWRlZD9jb21tb25Qcm92aWRlcnMuVk9MQU4uc3RvcHMubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKyIgbWVnw6FsbMOzIjoibmluY3MgYmV0w7ZsdMO2dHQgR1RGUyIpKyIg4oCiIE3DgVY6ICIrKGNvbW1vblByb3ZpZGVycy5NQVYubG9hZGVkP2NvbW1vblByb3ZpZGVycy5NQVYuc3RvcHMubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKyIgbWVnw6FsbMOzIjoibmluY3MgYmV0w7ZsdMO2dHQgR1RGUyIpO30KICBsZXQgbGFzdEJra1NvdXJjZT1udWxsLGxhc3RCa2tMZW5ndGg9LTEsbGFzdE5lYXJlc3RHcHNLZXk9IiI7CiAgZnVuY3Rpb24gc3luY0Jraygpe2xldCBjaGFuZ2VkPWZhbHNlO3RyeXtjb25zdCBzcmM9QXJyYXkuaXNBcnJheShndGZzU3RvcHMpP2d0ZnNTdG9wczpudWxsO2NvbnN0IGxlbj1zcmM/c3JjLmxlbmd0aDowO2lmKHNyYyYmKHNyYyE9PWxhc3RCa2tTb3VyY2V8fGxlbiE9PWxhc3RCa2tMZW5ndGgpKXtjb21tb25Qcm92aWRlcnMuQktWLnN0b3BzPXNyYy5tYXAocz0+KHtpZDpTdHJpbmcocy5pZHx8IiIpLG5hbWU6U3RyaW5nKHMubmFtZXx8IiIpLGNvZGU6U3RyaW5nKHMuY29kZXx8IiIpLHBhcmVudElkOlN0cmluZyhzLnBhcmVudElkfHwiIiksbG9jYXRpb25UeXBlOlN0cmluZyhzLmxvY2F0aW9uVHlwZXx8IiIpLGxhdDorcy5sYXQsbG9uOitzLmxvbn0pKS5maWx0ZXIocz0+TnVtYmVyLmlzRmluaXRlKHMubGF0KSYmTnVtYmVyLmlzRmluaXRlKHMubG9uKSk7bGFzdEJra1NvdXJjZT1zcmM7bGFzdEJra0xlbmd0aD1sZW47Y2hhbmdlZD10cnVlO31jb25zdCB6PXdpbmRvdy5fX0FUVElMQV9CS0tfR1RGU19aSVBfXztpZih6JiZjb21tb25Qcm92aWRlcnMuQktWLnppcCE9PXope2NvbW1vblByb3ZpZGVycy5CS1YuemlwPXo7Y29tbW9uUHJvdmlkZXJzLkJLVi5zY2hlZHVsZUNhY2hlLmNsZWFyKCk7Y29tbW9uUHJvdmlkZXJzLkJLVi50cmlwTWFwPW51bGw7Y29tbW9uUHJvdmlkZXJzLkJLVi5yb3V0ZU1hcD1udWxsO2NoYW5nZWQ9dHJ1ZTt9fWNhdGNoKGUpe31jb25zdCBnPWdwcygpLGdrPWc/KGcubGF0LnRvRml4ZWQoNCkrIiwiK2cubG9uLnRvRml4ZWQoNCkpOiJOT19HUFMiO2lmKGNoYW5nZWR8fGdrIT09bGFzdE5lYXJlc3RHcHNLZXkpe2xhc3ROZWFyZXN0R3BzS2V5PWdrO3VwZGF0ZVN0YXR1cygpO3JlbmRlck5lYXJlc3QoKTt9fQogIGFzeW5jIGZ1bmN0aW9uIGxvYWRQcm92aWRlcihmaWxlLGtleSl7aWYoIWZpbGUpcmV0dXJuO2NvbnN0IHA9Y29tbW9uUHJvdmlkZXJzW2tleV07dHJ5e2NvbnN0IHppcD1hd2FpdCBKU1ppcC5sb2FkQXN5bmMoYXdhaXQgZmlsZS5hcnJheUJ1ZmZlcigpKTtjb25zdCBmPXppcC5maWxlKCJzdG9wcy50eHQiKXx8T2JqZWN0LnZhbHVlcyh6aXAuZmlsZXMpLmZpbmQoeD0+IXguZGlyJiYvXC9zdG9wc1wudHh0JC9pLnRlc3QoeC5uYW1lKSk7aWYoIWYpdGhyb3cgbmV3IEVycm9yKCJzdG9wcy50eHQgaGnDoW55emlrIik7Y29uc3Qgcm93cz1wYXJzZUNzdihhd2FpdCBmLmFzeW5jKCJ0ZXh0IikpO2NvbnN0IHN0b3BzPXJvd3MubWFwKHN0b3BGcm9tUm93KS5maWx0ZXIoQm9vbGVhbik7aWYoIXN0b3BzLmxlbmd0aCl0aHJvdyBuZXcgRXJyb3IoIm5pbmNzIGtvb3JkaW7DoXTDoXMgbWVnw6FsbMOzIik7cC5zdG9wcz1zdG9wcztwLmxvYWRlZD10cnVlO3AuemlwPXppcDtwLnNjaGVkdWxlQ2FjaGUuY2xlYXIoKTtwLnRyaXBNYXA9bnVsbDtwLnJvdXRlTWFwPW51bGw7cC5zdG9wVGltZXNUZXh0PW51bGw7cC5zdG9wVGltZXNQcm9taXNlPW51bGw7dXBkYXRlU3RhdHVzKCk7cmVuZGVyTmVhcmVzdCgpO3J1blNlYXJjaCgpO2lmKHR5cGVvZiBsb2dMaW5lPT09ImZ1bmN0aW9uIilsb2dMaW5lKHAubmFtZSsiIEdURlM6ICIrc3RvcHMubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKyIgbWVnw6FsbMOzIGJldMO2bHR2ZTsgbWVuZXRyZW5kaSBmw6FqbG9rIGNzYWsgbWVnw6FsbMOzdsOhbGFzenTDoXNrb3Iga2Vyw7xsbmVrIGZlbGRvbGdvesOhc3JhLiIpO31jYXRjaChlKXtwLmxvYWRlZD1mYWxzZTtwLnN0b3BzPVtdO3AuemlwPW51bGw7dXBkYXRlU3RhdHVzKCk7aWYodHlwZW9mIGxvZ0xpbmU9PT0iZnVuY3Rpb24iKWxvZ0xpbmUocC5uYW1lKyIgR1RGUyBISUJBOiAiK2UubWVzc2FnZSk7fX0KICBmdW5jdGlvbiBlc2NhcGVIdG1sKHYpe3JldHVybiBTdHJpbmcodj8/IiIpLnJlcGxhY2UoL1smPD4iJ10vZyxtPT4oeyImIjoiJmFtcDsiLCI8IjoiJmx0OyIsIj4iOiImZ3Q7IiwnIic6IiZxdW90OyIsICInIjoiJiMzOTsifVttXSkpO30KICBmdW5jdGlvbiBmbXREaXN0KGQpe3JldHVybiBOdW1iZXIuaXNGaW5pdGUoZCk/KGQ+PTEwMDA/KGQvMTAwMCkudG9Mb2NhbGVTdHJpbmcoImh1LUhVIix7bWluaW11bUZyYWN0aW9uRGlnaXRzOjIsbWF4aW11bUZyYWN0aW9uRGlnaXRzOjJ9KSsiIGttIjpNYXRoLnJvdW5kKGQpLnRvTG9jYWxlU3RyaW5nKCJodS1IVSIpKyIgbSIpOiJOSU5DUyBBREFUIjt9CiAgZnVuY3Rpb24gcm93SFRNTChwLHMsZGlzdCxyYW5rKXtjb25zdCBjb2RlPXMuY29kZT8iIHwgc3RvcF9jb2RlOiAiK2VzY2FwZUh0bWwocy5jb2RlKToiIjtjb25zdCBuPU51bWJlci5pc0Zpbml0ZShyYW5rKT8nPHNwYW4gc3R5bGU9ImRpc3BsYXk6aW5saW5lLWZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7bWluLXdpZHRoOjIzcHg7aGVpZ2h0OjIzcHg7Ym9yZGVyLXJhZGl1czo1MCU7YmFja2dyb3VuZDojMjYzZDRjO2NvbG9yOiNmZmY7Zm9udC13ZWlnaHQ6OTAwO21hcmdpbi1yaWdodDo1cHgiPicrcmFuaysnPC9zcGFuPic6Jyc7cmV0dXJuICc8ZGl2IHN0eWxlPSJwYWRkaW5nOjhweCA2cHg7Ym9yZGVyLXRvcDoxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwuMjUpIj4nK24rcC5pY29uKycgPGI+Jytlc2NhcGVIdG1sKHAubmFtZSkrIiDigJQgIitlc2NhcGVIdG1sKHMubmFtZXx8Ik5JTkNTIEFEQVQiKSsnPC9iPjxicj48c3BhbiBjbGFzcz0ic21hbGwiPkdURlM6ICcrZXNjYXBlSHRtbChzLmlkfHwiTklOQ1MgQURBVCIpK2NvZGUrJyDigKIgPGI+JytmbXREaXN0KGRpc3QpKyc8L2I+IGzDqWd2b25hbGJhbjwvc3Bhbj48YnI+PGJ1dHRvbiB0eXBlPSJidXR0b24iIGNsYXNzPSJjb21tb25TdG9wRGVwYXJ0QnRuIiBkYXRhLXByb3ZpZGVyPSInK3Aua2V5KyciIGRhdGEtc3RvcD0iJytlc2NhcGVIdG1sKHMuaWQpKyciIHN0eWxlPSJtYXJnaW4tdG9wOjZweDtwYWRkaW5nOjdweCAxMHB4Ij5JTkRVTMOBU09LICsgSsOBUk3FsEFEQVRPSzwvYnV0dG9uPjwvZGl2Pic7fQogIGZ1bmN0aW9uIHJlbmRlck5lYXJlc3QoKXtjb25zdCBlbD1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgidXNlck5lYXJlc3RTdG9wcyIpO2lmKCFlbClyZXR1cm47Y29uc3QgZz1ncHMoKTtpZighZyl7ZWwudGV4dENvbnRlbnQ9IkdQUy1oZWx5emV0IHN6w7xrc8OpZ2VzLiI7cmV0dXJuO31jb25zdCBvdXQ9W107Zm9yKGNvbnN0IGtleSBvZiBbIkJLViIsIlZPTEFOIiwiTUFWIl0pe2NvbnN0IHA9Y29tbW9uUHJvdmlkZXJzW2tleV07cC5rZXk9a2V5O2lmKCFwLmxvYWRlZHx8IXAuc3RvcHMubGVuZ3RoKXtvdXQucHVzaCgnPHNlY3Rpb24gc3R5bGU9InBhZGRpbmc6OXB4IDA7Ym9yZGVyLXRvcDoxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwuMjUpIj48Yj4nK3AuaWNvbisnICcrcC5uYW1lKycg4oCUIE5JTkNTIEFEQVQ8L2I+PGRpdiBjbGFzcz0ic21hbGwiPkVoaGV6IGEgc3pvbGfDoWx0YXTDs2hveiBtw6lnIG5pbmNzIGJldMO2bHR2ZSBoYXN6bsOhbGhhdMOzLCBrb29yZGluw6F0w6FzIG1lZ8OhbGzDs2xpc3RhLjwvZGl2Pjwvc2VjdGlvbj4nKTtjb250aW51ZTt9Y29uc3Qgc2Vlbj1uZXcgU2V0KCk7Y29uc3QgcmFua2VkPXAuc3RvcHMubWFwKHM9Pih7cyxkOmhhdmVyc2luZU0oZy5sYXQsZy5sb24scy5sYXQscy5sb24pfSkpLmZpbHRlcih4PT5OdW1iZXIuaXNGaW5pdGUoeC5kKSYmTnVtYmVyLmlzRmluaXRlKHgucy5sYXQpJiZOdW1iZXIuaXNGaW5pdGUoeC5zLmxvbikpLnNvcnQoKGEsYik9PmEuZC1iLmQpLmZpbHRlcih4PT57Y29uc3Qgaz1TdHJpbmcoeC5zLmlkfHwiIikrInwiK3gucy5sYXQrInwiK3gucy5sb247aWYoc2Vlbi5oYXMoaykpcmV0dXJuIGZhbHNlO3NlZW4uYWRkKGspO3JldHVybiB0cnVlO30pLnNsaWNlKDAsMTApO291dC5wdXNoKCc8c2VjdGlvbiBzdHlsZT0ibWFyZ2luLXRvcDo5cHg7Ym9yZGVyOjFweCBzb2xpZCByZ2JhKDEyOCwxMjgsMTI4LC4yOCk7Ym9yZGVyLXJhZGl1czo5cHg7cGFkZGluZzo3cHgiPjxkaXYgc3R5bGU9ImZvbnQtd2VpZ2h0OjkwMDtwYWRkaW5nOjNweCAwIDZweCI+JytwLmljb24rJyAnK3AubmFtZSsnIOKAlCAxMCBMRUdLw5ZaRUxFQkJJIE1FR8OBTEzDkzwvZGl2PicrKHJhbmtlZC5sZW5ndGg/cmFua2VkLm1hcCgoeCxpKT0+cm93SFRNTChwLHgucyx4LmQsaSsxKSkuam9pbignJyk6JzxkaXYgY2xhc3M9InNtYWxsIj5OSU5DUyBBREFUIOKAkyBuaW5jcyBrb29yZGluw6F0w6FzIG1lZ8OhbGzDsy48L2Rpdj4nKSsnPC9zZWN0aW9uPicpO31lbC5pbm5lckhUTUw9b3V0LmpvaW4oIiIpO30KICBmdW5jdGlvbiBydW5TZWFyY2goKXtjb25zdCBxPW5vcm0oZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoImNvbW1vblN0b3BTZWFyY2giKT8udmFsdWUpLGVsPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJjb21tb25TdG9wUmVzdWx0cyIpO2lmKCFlbClyZXR1cm47aWYoIXEpe2VsLmlubmVySFRNTD0nPGRpdiBjbGFzcz0ic21hbGwiPsONcmogYmUgbWVnw6FsbMOzbmV2ZXQsIEdURlMgc3RvcF9pZC10IHZhZ3kgc3RvcF9jb2RlLW90LjwvZGl2Pic7cmV0dXJuO31jb25zdCB0ZXJtcz1xLnNwbGl0KCIgIikuZmlsdGVyKEJvb2xlYW4pLGc9Z3BzKCksaGl0cz1bXTtmb3IoY29uc3Qga2V5IG9mIFsiQktWIiwiVk9MQU4iLCJNQVYiXSl7Y29uc3QgcD1jb21tb25Qcm92aWRlcnNba2V5XTtwLmtleT1rZXk7aWYoIXAubG9hZGVkKWNvbnRpbnVlO2Zvcihjb25zdCBzIG9mIHAuc3RvcHMpe2NvbnN0IGhheT1ub3JtKHMubmFtZSsiICIrcy5pZCsiICIrcy5jb2RlKTtpZih0ZXJtcy5ldmVyeSh0PT5oYXkuaW5jbHVkZXModCkpKXtjb25zdCBkPWc/aGF2ZXJzaW5lTShnLmxhdCxnLmxvbixzLmxhdCxzLmxvbik6TmFOO2hpdHMucHVzaCh7cCxzLGR9KTt9fX1oaXRzLnNvcnQoKGEsYik9PihOdW1iZXIuaXNGaW5pdGUoYS5kKT9hLmQ6SW5maW5pdHkpLShOdW1iZXIuaXNGaW5pdGUoYi5kKT9iLmQ6SW5maW5pdHkpKTtjb25zdCBzaG93bj1oaXRzLnNsaWNlKDAsNTApO2lmKCFzaG93bi5sZW5ndGgpe2VsLmlubmVySFRNTD0nPGRpdiBjbGFzcz0ic21hbGwiPk5JTkNTIEFEQVQg4oCTIG5pbmNzIGlseWVuIHRhbMOhbGF0IGEgamVsZW5sZWcgYmV0w7ZsdMO2dHQgR1RGUy1hZGF0b2tiYW4uIEVsbGVuxZFyaXpkLCBob2d5IG1pbmRow6Fyb20gR1RGUyBiZSB2YW4tZSB0w7ZsdHZlLjwvZGl2Pic7cmV0dXJuO31lbC5pbm5lckhUTUw9JzxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo1cHgiPlRhbMOhbGF0b2s6ICcraGl0cy5sZW5ndGgudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikrJyAoZWxzxZEgNTApPC9kaXY+JytzaG93bi5tYXAoeD0+cm93SFRNTCh4LnAseC5zLHguZCkpLmpvaW4oIiIpO30KICBmdW5jdGlvbiB0aW1lU2Vjb25kcyh0KXtjb25zdCBtPVN0cmluZyh0fHwiIikubWF0Y2goL14oXGQrKTooXGR7Mn0pOihcZHsyfSkkLyk7cmV0dXJuIG0/TnVtYmVyKG1bMV0pKjM2MDArTnVtYmVyKG1bMl0pKjYwK051bWJlcihtWzNdKTpOYU47fQogIGZ1bmN0aW9uIHRpbWVMYWJlbCh0KXtjb25zdCBuPXRpbWVTZWNvbmRzKHQpO2lmKCFOdW1iZXIuaXNGaW5pdGUobikpcmV0dXJuIGVzY2FwZUh0bWwodHx8Ik5JTkNTIEFEQVQiKTtyZXR1cm4gU3RyaW5nKE1hdGguZmxvb3Iobi8zNjAwKSUyNCkucGFkU3RhcnQoMiwiMCIpKyI6IitTdHJpbmcoTWF0aC5mbG9vcihuJTM2MDAvNjApKS5wYWRTdGFydCgyLCIwIik7fQogIGFzeW5jIGZ1bmN0aW9uIHppcFRleHQoemlwLG5hbWUpe2lmKCF6aXApcmV0dXJuIG51bGw7bGV0IGY9emlwLmZpbGUobmFtZSk7aWYoIWYpZj1PYmplY3QudmFsdWVzKHppcC5maWxlcykuZmluZCh4PT4heC5kaXImJngubmFtZS50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKCIvIituYW1lLnRvTG93ZXJDYXNlKCkpKTtyZXR1cm4gZj9hd2FpdCBmLmFzeW5jKCJ0ZXh0Iik6bnVsbDt9CiAgZnVuY3Rpb24gY3N2TGluZShsaW5lKXtjb25zdCBvdXQ9W107bGV0IHY9IiIscT1mYWxzZTtmb3IobGV0IGk9MDtpPGxpbmUubGVuZ3RoO2krKyl7Y29uc3QgYz1saW5lW2ldO2lmKGM9PT0nIicpe2lmKHEmJmxpbmVbaSsxXT09PSciJyl7dis9JyInO2krKzt9ZWxzZSBxPSFxO31lbHNlIGlmKGM9PT0iLCImJiFxKXtvdXQucHVzaCh2KTt2PSIiO31lbHNlIHYrPWM7fW91dC5wdXNoKHYpO3JldHVybiBvdXQ7fQogIGZ1bmN0aW9uIGNzdkhlYWRlcnMobGluZSl7cmV0dXJuIGNzdkxpbmUoU3RyaW5nKGxpbmV8fCIiKS5yZXBsYWNlKC9eXHVGRUZGLywiIikpLm1hcCh4PT54LnRyaW0oKSk7fQogIGFzeW5jIGZ1bmN0aW9uIGxvYWRUcmlwQW5kUm91dGVNYXBzKHAsd2FudGVkVHJpcHMpe2NvbnN0IFt0cixycl09YXdhaXQgUHJvbWlzZS5hbGwoW3ppcFRleHQocC56aXAsInRyaXBzLnR4dCIpLHAucm91dGVNYXA/UHJvbWlzZS5yZXNvbHZlKG51bGwpOnppcFRleHQocC56aXAsInJvdXRlcy50eHQiKV0pO2lmKCF0cil0aHJvdyBuZXcgRXJyb3IoIkEgR1RGUyBaSVAtYsWRbCBoacOhbnl6aWsgYSB0cmlwcy50eHQ7IG1lbmV0cmVuZGkgasOhcmF0YXpvbm9zw610w7MgbmVtIG9sZGhhdMOzIGZlbC4iKTtpZighcC50cmlwTWFwKXAudHJpcE1hcD1uZXcgTWFwKCk7Y29uc3QgdGhFbmQ9dHIuaW5kZXhPZigiXG4iKSx0aD1jc3ZIZWFkZXJzKHRoRW5kPj0wP3RyLnNsaWNlKDAsdGhFbmQpOnRyKSx0aT17dHJpcDp0aC5pbmRleE9mKCJ0cmlwX2lkIikscm91dGU6dGguaW5kZXhPZigicm91dGVfaWQiKSxoZWFkOnRoLmluZGV4T2YoInRyaXBfaGVhZHNpZ24iKSxzZXJ2aWNlOnRoLmluZGV4T2YoInNlcnZpY2VfaWQiKX07aWYodGkudHJpcDwwfHx0aS5yb3V0ZTwwKXRocm93IG5ldyBFcnJvcigiQSB0cmlwcy50eHQgc3rDvGtzw6lnZXMgb3N6bG9wYWkgaGnDoW55b3puYWsuIik7Y29uc3Qgd2FudGVkPW5ldyBTZXQod2FudGVkVHJpcHMpO2xldCBwb3M9dGhFbmQrMSxzY2FubmVkPTA7d2hpbGUocG9zPjAmJnBvczx0ci5sZW5ndGgpe2NvbnN0IGU9dHIuaW5kZXhPZigiXG4iLHBvcyksbGluZT10ci5zbGljZShwb3MsZTwwP3RyLmxlbmd0aDplKS5yZXBsYWNlKC9cciQvLCIiKTtpZihsaW5lKXtjb25zdCBjPWNzdkxpbmUobGluZSksaWQ9Y1t0aS50cmlwXTtpZih3YW50ZWQuaGFzKGlkKSlwLnRyaXBNYXAuc2V0KGlkLHtyb3V0ZUlkOmNbdGkucm91dGVdfHwiIixoZWFkc2lnbjp0aS5oZWFkPj0wPyhjW3RpLmhlYWRdfHwiIik6IiIsc2VydmljZUlkOnRpLnNlcnZpY2U+PTA/KGNbdGkuc2VydmljZV18fCIiKToiIn0pO31zY2FubmVkKys7aWYoc2Nhbm5lZCUxMjAwMD09PTApYXdhaXQgbmV3IFByb21pc2UocmVzb2x2ZT0+c2V0VGltZW91dChyZXNvbHZlLDApKTtpZihlPDApYnJlYWs7cG9zPWUrMTt9aWYocnIpe2NvbnN0IHJlPXJyLmluZGV4T2YoIlxuIikscmg9Y3N2SGVhZGVycyhyZT49MD9yci5zbGljZSgwLHJlKTpycikscmk9e2lkOnJoLmluZGV4T2YoInJvdXRlX2lkIiksc2hvcnQ6cmguaW5kZXhPZigicm91dGVfc2hvcnRfbmFtZSIpLGxvbmc6cmguaW5kZXhPZigicm91dGVfbG9uZ19uYW1lIiksdHlwZTpyaC5pbmRleE9mKCJyb3V0ZV90eXBlIil9O2NvbnN0IHJvdXRlcz1uZXcgTWFwKCk7bGV0IHJwPXJlKzE7d2hpbGUocnA+MCYmcnA8cnIubGVuZ3RoKXtjb25zdCBlPXJyLmluZGV4T2YoIlxuIixycCksbGluZT1yci5zbGljZShycCxlPDA/cnIubGVuZ3RoOmUpLnJlcGxhY2UoL1xyJC8sIiIpO2lmKGxpbmUpe2NvbnN0IGM9Y3N2TGluZShsaW5lKSxpZD1jW3JpLmlkXTtpZihpZClyb3V0ZXMuc2V0KGlkLHtzaG9ydDpyaS5zaG9ydD49MD8oY1tyaS5zaG9ydF18fCIiKToiIixsb25nOnJpLmxvbmc+PTA/KGNbcmkubG9uZ118fCIiKToiIix0eXBlOnJpLnR5cGU+PTA/KGNbcmkudHlwZV18fCIiKToiIn0pO31pZihlPDApYnJlYWs7cnA9ZSsxO31wLnJvdXRlTWFwPXJvdXRlczt9cmV0dXJuIHAudHJpcE1hcDt9CiAgYXN5bmMgZnVuY3Rpb24gYWN0aXZlU2VydmljZUlkcyhwKXtjb25zdCBbY2FsVGV4dCxleGNUZXh0XT1hd2FpdCBQcm9taXNlLmFsbChbemlwVGV4dChwLnppcCwiY2FsZW5kYXIudHh0IiksemlwVGV4dChwLnppcCwiY2FsZW5kYXJfZGF0ZXMudHh0IildKTtpZighY2FsVGV4dCYmIWV4Y1RleHQpdGhyb3cgbmV3IEVycm9yKCJBIEdURlMtYsWRbCBoacOhbnl6aWsgYSBjYWxlbmRhci50eHQgw6lzIGEgY2FsZW5kYXJfZGF0ZXMudHh0IGlzOyBuZW0gZWxsZW7FkXJpemhldMWRLCBob2d5IGEgasOhcmF0IG1hIGvDtnpsZWtlZGlrLWUuIik7Y29uc3QgZD1uZXcgRGF0ZSgpLGRhdGU9U3RyaW5nKGQuZ2V0RnVsbFllYXIoKSkrU3RyaW5nKGQuZ2V0TW9udGgoKSsxKS5wYWRTdGFydCgyLCIwIikrU3RyaW5nKGQuZ2V0RGF0ZSgpKS5wYWRTdGFydCgyLCIwIiksd2Vla2RheT1bInN1bmRheSIsIm1vbmRheSIsInR1ZXNkYXkiLCJ3ZWRuZXNkYXkiLCJ0aHVyc2RheSIsImZyaWRheSIsInNhdHVyZGF5Il1bZC5nZXREYXkoKV0sYWN0aXZlPW5ldyBTZXQoKTtpZihjYWxUZXh0KXtmb3IoY29uc3QgciBvZiBwYXJzZUNzdihjYWxUZXh0KSl7Y29uc3Qgc3RhcnQ9U3RyaW5nKHIuc3RhcnRfZGF0ZXx8IiIpLGVuZD1TdHJpbmcoci5lbmRfZGF0ZXx8IiIpO2lmKHN0YXJ0PD1kYXRlJiZkYXRlPD1lbmQmJlN0cmluZyhyW3dlZWtkYXldfHwiIik9PT0iMSImJnIuc2VydmljZV9pZClhY3RpdmUuYWRkKFN0cmluZyhyLnNlcnZpY2VfaWQpKTt9fWlmKGV4Y1RleHQpe2Zvcihjb25zdCByIG9mIHBhcnNlQ3N2KGV4Y1RleHQpKXtpZihTdHJpbmcoci5kYXRlfHwiIikhPT1kYXRlfHwhci5zZXJ2aWNlX2lkKWNvbnRpbnVlO2lmKFN0cmluZyhyLmV4Y2VwdGlvbl90eXBlKT09PSIxIilhY3RpdmUuYWRkKFN0cmluZyhyLnNlcnZpY2VfaWQpKTtlbHNlIGlmKFN0cmluZyhyLmV4Y2VwdGlvbl90eXBlKT09PSIyIilhY3RpdmUuZGVsZXRlKFN0cmluZyhyLnNlcnZpY2VfaWQpKTt9fXJldHVybiBhY3RpdmU7fQogIGFzeW5jIGZ1bmN0aW9uIGdldERlcGFydHVyZXMocCxzKXsKICAgIGNvbnN0IG5vd01zPURhdGUubm93KCksbm93PW5ldyBEYXRlKCksbm93U2VjPW5vdy5nZXRIb3VycygpKjM2MDArbm93LmdldE1pbnV0ZXMoKSo2MDsKICAgIGNvbnN0IGNhY2hlZD1wLnNjaGVkdWxlQ2FjaGUuZ2V0KFN0cmluZyhzLmlkKSk7CiAgICBpZihjYWNoZWQmJm5vd01zLWNhY2hlZC5hdDw2MDAwMClyZXR1cm4gY2FjaGVkLnJvd3MuZmlsdGVyKGQ9PnRpbWVTZWNvbmRzKGQuZGVwYXJ0dXJlKT49bm93U2VjLTYwKS5zbGljZSgwLDMwKTsKICAgIGlmKCFwLnN0b3BUaW1lc1RleHQpewogICAgICBpZighcC5zdG9wVGltZXNQcm9taXNlKXsKICAgICAgICBwLnN0b3BUaW1lc1Byb21pc2U9emlwVGV4dChwLnppcCwic3RvcF90aW1lcy50eHQiKS50aGVuKHQ9PntpZighdCl0aHJvdyBuZXcgRXJyb3IoIkEgR1RGUyBaSVAtYsWRbCBoacOhbnl6aWsgYSBzdG9wX3RpbWVzLnR4dDsgdmFsw7NkaSBpbmR1bMOhc2kgaWTFkSBuZW0gw6FsbGFww610aGF0w7MgbWVnLiIpO3Auc3RvcFRpbWVzVGV4dD10O3JldHVybiB0O30pLmZpbmFsbHkoKCk9PntwLnN0b3BUaW1lc1Byb21pc2U9bnVsbDt9KTsKICAgICAgfQogICAgICBhd2FpdCBwLnN0b3BUaW1lc1Byb21pc2U7CiAgICB9CiAgICBjb25zdCBzdG9wVGltZXM9cC5zdG9wVGltZXNUZXh0OwogICAgY29uc3QgZmlyc3RFbmQ9c3RvcFRpbWVzLmluZGV4T2YoIlxuIiksaGVhZHM9Y3N2SGVhZGVycyhmaXJzdEVuZD49MD9zdG9wVGltZXMuc2xpY2UoMCxmaXJzdEVuZCk6c3RvcFRpbWVzKSxpZHg9e3RyaXA6aGVhZHMuaW5kZXhPZigidHJpcF9pZCIpLHN0b3A6aGVhZHMuaW5kZXhPZigic3RvcF9pZCIpLHNlcTpoZWFkcy5pbmRleE9mKCJzdG9wX3NlcXVlbmNlIiksYXJyOmhlYWRzLmluZGV4T2YoImFycml2YWxfdGltZSIpLGRlcDpoZWFkcy5pbmRleE9mKCJkZXBhcnR1cmVfdGltZSIpfTsKICAgIGlmKGlkeC50cmlwPDB8fGlkeC5zdG9wPDB8fGlkeC5kZXA8MCl0aHJvdyBuZXcgRXJyb3IoInN0b3BfdGltZXMudHh0IGZlamzDqWNixZFsIGhpw6FueXppayBhIHRyaXBfaWQsIHN0b3BfaWQgdmFneSBkZXBhcnR1cmVfdGltZS4iKTsKICAgIC8vIEEga2l2w6FsYXN6dG90dCBtZWfDoWxsw7Nob3ogYSBwZXJvbm9rYXQvZ3llcm1la21lZ8OhbGzDs2thdCBpcyBob3p6w6F2ZXNzesO8ay4KICAgIGNvbnN0IHRhcmdldElkcz1uZXcgU2V0KFtTdHJpbmcocy5pZCldKTsKICAgIGlmKHMucGFyZW50SWQpZm9yKGNvbnN0IHggb2YgcC5zdG9wcylpZihTdHJpbmcoeC5wYXJlbnRJZHx8IiIpPT09U3RyaW5nKHMucGFyZW50SWQpKXRhcmdldElkcy5hZGQoU3RyaW5nKHguaWQpKTsKICAgIGZvcihjb25zdCB4IG9mIHAuc3RvcHMpaWYoU3RyaW5nKHgucGFyZW50SWR8fCIiKT09PVN0cmluZyhzLmlkKSl0YXJnZXRJZHMuYWRkKFN0cmluZyh4LmlkKSk7CiAgICBjb25zdCBzdG9wTmFtZXM9bmV3IE1hcChwLnN0b3BzLm1hcCh4PT5bU3RyaW5nKHguaWQpLFN0cmluZyh4Lm5hbWV8fCIiKV0pKTsKICAgIGNvbnN0IG1hdGNoZWQ9W107bGV0IHBvcz1maXJzdEVuZCsxLHNjYW5uZWQ9MDsKICAgIHdoaWxlKHBvcz4wJiZwb3M8c3RvcFRpbWVzLmxlbmd0aCl7CiAgICAgIGNvbnN0IGU9c3RvcFRpbWVzLmluZGV4T2YoIlxuIixwb3MpLGxpbmU9c3RvcFRpbWVzLnNsaWNlKHBvcyxlPDA/c3RvcFRpbWVzLmxlbmd0aDplKS5yZXBsYWNlKC9cciQvLCIiICk7CiAgICAgIGlmKGxpbmUpe2NvbnN0IGM9Y3N2TGluZShsaW5lKSxzaWQ9U3RyaW5nKGNbaWR4LnN0b3BdfHwiIik7aWYodGFyZ2V0SWRzLmhhcyhzaWQpKXtjb25zdCBkZXA9U3RyaW5nKGNbaWR4LmRlcF18fCgoaWR4LmFycj49MCk/Y1tpZHguYXJyXToiIil8fCIiKTtpZihOdW1iZXIuaXNGaW5pdGUodGltZVNlY29uZHMoZGVwKSkpbWF0Y2hlZC5wdXNoKHt0cmlwSWQ6U3RyaW5nKGNbaWR4LnRyaXBdfHwiIiksc2VxOmlkeC5zZXE+PTA/U3RyaW5nKGNbaWR4LnNlcV18fCIiKToiIixkZXBhcnR1cmU6ZGVwLGFycml2YWw6aWR4LmFycj49MD9TdHJpbmcoY1tpZHguYXJyXXx8IiIpOiIiLGJvYXJkaW5nU3RvcElkOnNpZCxib2FyZGluZ1N0b3BOYW1lOnN0b3BOYW1lcy5nZXQoc2lkKXx8cy5uYW1lfHwiIn0pO319CiAgICAgIHNjYW5uZWQrKztpZihzY2FubmVkJTgwMDA9PT0wKWF3YWl0IG5ldyBQcm9taXNlKHJlc29sdmU9PnNldFRpbWVvdXQocmVzb2x2ZSwwKSk7aWYoZTwwKWJyZWFrO3Bvcz1lKzE7CiAgICB9CiAgICBjb25zdCB3YW50ZWQ9bmV3IFNldChtYXRjaGVkLm1hcCh4PT54LnRyaXBJZCkuZmlsdGVyKEJvb2xlYW4pKTsKICAgIGlmKCFtYXRjaGVkLmxlbmd0aCl7cC5zY2hlZHVsZUNhY2hlLnNldChTdHJpbmcocy5pZCkse2F0Om5vd01zLHJvd3M6W119KTtyZXR1cm5bXTt9CiAgICBhd2FpdCBsb2FkVHJpcEFuZFJvdXRlTWFwcyhwLHdhbnRlZCk7Y29uc3QgYWN0aXZlPWF3YWl0IGFjdGl2ZVNlcnZpY2VJZHMocCk7CiAgICBjb25zdCBleHBhbmRlZD1tYXRjaGVkLm1hcCh4PT57Y29uc3QgdHJpcD1wLnRyaXBNYXAuZ2V0KHgudHJpcElkKXx8e30scm91dGU9KHAucm91dGVNYXB8fG5ldyBNYXAoKSkuZ2V0KFN0cmluZyh0cmlwLnJvdXRlSWR8fCIiKSl8fHt9O3JldHVybnsuLi54LHJvdXRlSWQ6U3RyaW5nKHRyaXAucm91dGVJZHx8IiIpLHNlcnZpY2VJZDpTdHJpbmcodHJpcC5zZXJ2aWNlSWR8fCIiKSxoZWFkc2lnbjp0cmlwLmhlYWRzaWdufHwiIixyb3V0ZVNob3J0OnJvdXRlLnNob3J0fHwiIixyb3V0ZUxvbmc6cm91dGUubG9uZ3x8IiJ9O30pOwogICAgY29uc3Qgbm93QW5kTGF0ZXI9ZXhwYW5kZWQuZmlsdGVyKHg9PnRpbWVTZWNvbmRzKHguZGVwYXJ0dXJlKT49bm93U2VjLTYwKTsKICAgIGNvbnN0IGFjdGl2ZVRvZGF5PW5vd0FuZExhdGVyLmZpbHRlcih4PT5hY3RpdmUuaGFzKHguc2VydmljZUlkKSk7CiAgICBpZihub3dBbmRMYXRlci5sZW5ndGgmJiFhY3RpdmVUb2RheS5sZW5ndGgpe2NvbnN0IHRvZGF5PW5ldyBEYXRlKCkudG9Mb2NhbGVEYXRlU3RyaW5nKCJodS1IVSIpO3Rocm93IG5ldyBFcnJvcigiQSBzdG9wX3RpbWVzLnR4dCB0YXJ0YWxtYXogZWhoZXogYSBtZWfDoWxsw7Nob3ogaW5kdWzDoXNpIGlkxZFrZXQsIGRlIGEgR1RGUyBuYXB0w6FyYSBzemVyaW50IGV6ZWtoZXogbWEgKCIrdG9kYXkrIikgbmluY3MgYWt0w612IGrDoXJhdC4gRXogbGVoZXQgbGVqw6FydC9lbHTDqXLFkSBkw6F0dW3DuiBHVEZTIHZhZ3kgZWx0w6lyxZEgc2VydmljZV9pZDsgbmVtIGplbMO2bMO2bSBlemVrZXQgbWFpIGluZHVsw6Fza8OpbnQuIik7fQogICAgY29uc3QgcmVzdWx0PWFjdGl2ZVRvZGF5LnNvcnQoKGEsYik9PnRpbWVTZWNvbmRzKGEuZGVwYXJ0dXJlKS10aW1lU2Vjb25kcyhiLmRlcGFydHVyZSkpOwogICAgcC5zY2hlZHVsZUNhY2hlLnNldChTdHJpbmcocy5pZCkse2F0Om5vd01zLHJvd3M6cmVzdWx0fSk7cmV0dXJuIHJlc3VsdC5zbGljZSgwLDMwKTsKICB9CiAgZnVuY3Rpb24gbWF0Y2hpbmdWZWhpY2xlcyhwLHMsZGVwKXtpZihwIT09Y29tbW9uUHJvdmlkZXJzLkJLVilyZXR1cm5bXTtjb25zdCB2cz1BcnJheS5pc0FycmF5KHZlaGljbGVEYXRhKT92ZWhpY2xlRGF0YTpbXTtpZighZGVwLnRyaXBJZClyZXR1cm5bXTtyZXR1cm4gdnMuZmlsdGVyKHY9PlN0cmluZyh2LnRyaXBJZHx8di50cmlwX2lkfHwiIik9PT1kZXAudHJpcElkKS5zbGljZSgwLDgpO30KICBmdW5jdGlvbiB2ZWhpY2xlSHRtbCh2KXtjb25zdCB2YWxzPVtbJ0rDgVJBVCcsdi5yb3V0ZVNob3J0TmFtZXx8di5yb3V0ZUlkXSxbJ0rDgVJNxbAnLHYubGljZW5zZVBsYXRlfHx2LmxhYmVsfHx2LnZlaGljbGVJZF0sWydNRUfDgUxMw5MnLHYubmVhcmVzdFN0b3A/Lm5hbWV8fHYuc3RvcE5hbWVdLFsnRUxUw4lSw4lTJyx2LmRlbGF5VGV4dHx8di5kZWxheVNlY29uZHNdLFsnSsOBUk3FsFTDjVBVUycsdi52ZWhpY2xlVHlwZV0sWydBTEFDU09OWVBBREzDk1MnLHYubG93Rmxvb3JdLFsnRk9SR0FMTUknLHYuZm9yZ2FsbWldXTtyZXR1cm4gJzxkaXYgc3R5bGU9Im1hcmdpbjo2cHggMDtwYWRkaW5nOjhweDtib3JkZXItbGVmdDozcHggc29saWQgIzI3ODdiOTtiYWNrZ3JvdW5kOnJnYmEoOTAsMTQwLDE3MCwuMTApIj4nK3ZhbHMubWFwKChbayx2YWxdKT0+JzxkaXY+PGI+Jytlc2NhcGVIdG1sKGspKyc6PC9iPiAnK2VzY2FwZUh0bWwodmFsPT09dW5kZWZpbmVkfHx2YWw9PT1udWxsfHx2YWw9PT0iIj8iTklOQ1MgQURBVCI6U3RyaW5nKHZhbCkpKyc8L2Rpdj4nKS5qb2luKCcnKSsnPC9kaXY+Jzt9CiAgYXN5bmMgZnVuY3Rpb24gc2hvd0RlcGFydHVyZXMoa2V5LHN0b3BJZCl7Y29uc3QgcD1jb21tb25Qcm92aWRlcnNba2V5XSxib3g9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoImNvbW1vblN0b3BEZXBhcnR1cmVzIik7aWYoIXB8fCFib3gpcmV0dXJuO2NvbnN0IHM9cC5zdG9wcy5maW5kKHg9PlN0cmluZyh4LmlkKT09PVN0cmluZyhzdG9wSWQpKTtpZighcylyZXR1cm47cC5rZXk9a2V5O2JveC5pbm5lckhUTUw9JzxzZWN0aW9uIHN0eWxlPSJib3JkZXI6MXB4IHNvbGlkICM0MjYwNzA7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6MTJweCI+PGI+JytwLmljb24rJyAnK2VzY2FwZUh0bWwocC5uYW1lKSsnIOKAlCAnK2VzY2FwZUh0bWwocy5uYW1lKSsnPC9iPjxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLXRvcDo2cHgiPkdURlM6ICcrZXNjYXBlSHRtbChzLmlkKSsnIOKAoiBNZW5ldHJlbmRpIGluZHVsw6Fzb2sgYmV0w7ZsdMOpc2XigKY8L2Rpdj48L3NlY3Rpb24+Jzt0cnl7aWYoIXAuemlwJiZrZXk9PT0iQktWIilwLnppcD13aW5kb3cuX19BVFRJTEFfQktLX0dURlNfWklQX198fG51bGw7aWYoIXAuemlwKXRocm93IG5ldyBFcnJvcigiRWhoZXogYSBzem9sZ8OhbHRhdMOzaG96IG5pbmNzIGJldMO2bHTDtnR0IEdURlMgWklQLiIpO2NvbnN0IGRlcHM9YXdhaXQgZ2V0RGVwYXJ0dXJlcyhwLHMpO2lmKCFkZXBzLmxlbmd0aCl7Ym94LmlubmVySFRNTD0nPHNlY3Rpb24gc3R5bGU9ImJvcmRlcjoxcHggc29saWQgIzQyNjA3MDtib3JkZXItcmFkaXVzOjEwcHg7cGFkZGluZzoxMnB4Ij48Yj4nK3AuaWNvbisnICcrZXNjYXBlSHRtbChwLm5hbWUpKycg4oCUICcrZXNjYXBlSHRtbChzLm5hbWUpKyc8L2I+PHAgY2xhc3M9InNtYWxsIj5BIGJldMO2bHTDtnR0IEdURlMtYmVuIG5lbSB0YWzDoWx0YW0gYSBqZWxlbmxlZ2kgaWTFkXBvbnR0w7NsIGtlemTFkWTFkSBpbmR1bMOhc3QgZWhoZXogYSBtZWfDoWxsw7Nob3ouIExlaGV0LCBob2d5IGVoaGV6IGEgbWVnw6FsbMOzYXpvbm9zw610w7Nob3ogbmluY3Mgc3RvcF90aW1lcy1zb3IsIHZhZ3kgYSBtYWkgaW5kdWzDoXNvayBtw6FyIGVsbcO6bHRhay4gQSBwYW5lbCBuZW0gdMO2bHTFkWRpayDDumpyYSwgYSBrZXJlc8Opc2kgdGFsw6FsYXRvayBtZWdtYXJhZG5hay48L3A+PGJ1dHRvbiB0eXBlPSJidXR0b24iIGlkPSJjbG9zZUNvbW1vbkRlcGFydHVyZXMiPkJFWsOBUsOBUzwvYnV0dG9uPjwvc2VjdGlvbj4nO3JldHVybjt9Y29uc3Qgbm93PW5ldyBEYXRlKCksZGF0ZT1ub3cudG9Mb2NhbGVEYXRlU3RyaW5nKCJodS1IVSIpO2xldCBodG1sPSc8c2VjdGlvbiBzdHlsZT0iYm9yZGVyOjFweCBzb2xpZCAjNDI2MDcwO2JvcmRlci1yYWRpdXM6MTBweDtwYWRkaW5nOjEycHgiPjxkaXYgc3R5bGU9ImRpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtnYXA6OHB4O2FsaWduLWl0ZW1zOmNlbnRlcjtmbGV4LXdyYXA6d3JhcCI+PGI+JytwLmljb24rJyAnK2VzY2FwZUh0bWwocC5uYW1lKSsnIOKAlCAnK2VzY2FwZUh0bWwocy5uYW1lKSsnPC9iPjxidXR0b24gdHlwZT0iYnV0dG9uIiBpZD0iY2xvc2VDb21tb25EZXBhcnR1cmVzIj5CRVrDgVLDgVM8L2J1dHRvbj48L2Rpdj48ZGl2IGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbjo1cHggMCA4cHgiPkdURlMgc3RvcF9pZDogJytlc2NhcGVIdG1sKHMuaWQpKycg4oCiICcrZGF0ZSsnIOKAoiBNRU5FVFJFTkRJIGlkxZFwb250b2sgKG5lbSBhdXRvbWF0aWt1c2FuIMOpbMWRIGFkYXRvayk8L2Rpdj4nO2Zvcihjb25zdCBkIG9mIGRlcHMpe2NvbnN0IHJvdXRlPWQucm91dGVTaG9ydHx8ZC5yb3V0ZUxvbmd8fGQucm91dGVJZHx8IkrDgVJBVEFaT05PU8ONVMOTIE5JTkNTIEFEQVQiO2NvbnN0IGxpdmU9bWF0Y2hpbmdWZWhpY2xlcyhwLHMsZCk7aHRtbCs9JzxkaXYgc3R5bGU9ImJvcmRlci10b3A6MXB4IHNvbGlkIHJnYmEoMTI4LDEyOCwxMjgsLjI1KTtwYWRkaW5nOjhweCAwIj48ZGl2IHN0eWxlPSJmb250LXNpemU6MS4wNWVtO2ZvbnQtd2VpZ2h0OjkwMCI+Jyt0aW1lTGFiZWwoZC5kZXBhcnR1cmUpKycg4oCUICcrZXNjYXBlSHRtbChyb3V0ZSkrJzwvZGl2PjxkaXYgY2xhc3M9InNtYWxsIj5Dw6lsw6FsbG9tw6FzOiAnK2VzY2FwZUh0bWwoZC5oZWFkc2lnbnx8Ik5JTkNTIEFEQVQiKSsnIOKAoiB0cmlwX2lkOiAnK2VzY2FwZUh0bWwoZC50cmlwSWR8fCJOSU5DUyBBREFUIikrJzwvZGl2Pic7aWYobGl2ZS5sZW5ndGgpe2h0bWwrPSc8ZGl2IHN0eWxlPSJtYXJnaW4tdG9wOjVweDtmb250LXdlaWdodDo4MDA7Y29sb3I6IzM5YjdmZiI+RUdZRVrFkCBCS0sgSsOBUk3FsEFEQVQg4oCTIGNzYWsgYSB0w6lueWxlZ2VzZW4gaWxsZXN6a2VkxZEgbWV6xZFrPC9kaXY+JytsaXZlLm1hcCh2ZWhpY2xlSHRtbCkuam9pbigiIik7fWVsc2UgaWYocD09PWNvbW1vblByb3ZpZGVycy5CS1Ype2h0bWwrPSc8ZGl2IGNsYXNzPSJzbWFsbCIgc3R5bGU9Im1hcmdpbi10b3A6NHB4Ij5FaGhleiBheiBpbmR1bMOhc2hveiBuZW0gdGFsw6FsdGFtIGJpenRvc2FuIGlsbGVzenRoZXTFkSDDqWzFkSBqw6FybcWxYWRhdG90LjwvZGl2Pic7fWVsc2V7aHRtbCs9JzxkaXYgY2xhc3M9InNtYWxsIiBzdHlsZT0ibWFyZ2luLXRvcDo0cHgiPsOJbMWRIGrDoXJtxbFhZGF0IGVoaGV6IGEgc3pvbGfDoWx0YXTDs2hveiBuaW5jcyBjc2F0bGFrb3p0YXR2YTsgYSBmZW50aSBpZMWRcG9udCBhIEdURlMtbWVuZXRyZW5kYsWRbCBzesOhcm1hemlrLjwvZGl2Pic7fWh0bWwrPSc8L2Rpdj4nO31odG1sKz0nPGRpdiBjbGFzcz0ic21hbGwiIHN0eWxlPSJtYXJnaW4tdG9wOjhweCI+TGVnZmVsamViYiAzMCBrw7Z2ZXRrZXrFkSBtZW5ldHJlbmRpIGluZHVsw6FzLiBBIGvDqXPDqXMvdmFsw7NzIGluZHVsw6FzIGNzYWsgbWVnYsOtemhhdMOzIHJlYWx0aW1lIGVneWV6w6lzIGVzZXTDqW4gamVsZXpoZXTFkS48L2Rpdj48L3NlY3Rpb24+Jztib3guaW5uZXJIVE1MPWh0bWw7fWNhdGNoKGUpe2JveC5pbm5lckhUTUw9JzxzZWN0aW9uIHN0eWxlPSJib3JkZXI6MXB4IHNvbGlkICM5YjY0Mzg7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6MTJweCI+PGI+JytwLmljb24rJyAnK2VzY2FwZUh0bWwocC5uYW1lKSsnIOKAlCAnK2VzY2FwZUh0bWwocy5uYW1lKSsnPC9iPjxwIGNsYXNzPSJzbWFsbCI+TUVORVRSRU5EIE5FTSBFTMOJUkhFVMWQOiAnK2VzY2FwZUh0bWwoZS5tZXNzYWdlfHxlKSsnPC9wPjxwIGNsYXNzPSJzbWFsbCI+RWxsZW7FkXJpemQsIGhvZ3kgYSBmZWx0w7ZsdMO2dHQgR1RGUyBaSVAgdGFydGFsbWF6emEtZSBhIHN0b3BzLnR4dCwgdHJpcHMudHh0LCByb3V0ZXMudHh0IMOpcyBzdG9wX3RpbWVzLnR4dCBmw6FqbG9rYXQuPC9wPjxidXR0b24gdHlwZT0iYnV0dG9uIiBpZD0iY2xvc2VDb21tb25EZXBhcnR1cmVzIj5CRVrDgVLDgVM8L2J1dHRvbj48L3NlY3Rpb24+Jzt9fQogIHdpbmRvdy5sb2FkQ29tbW9uVHJhbnNpdFByb3ZpZGVyPWxvYWRQcm92aWRlcjt3aW5kb3cuY29tbW9uVHJhbnNpdFN0b3BTZWFyY2g9cnVuU2VhcmNoO3dpbmRvdy5jb21tb25UcmFuc2l0TmVhcmVzdD1yZW5kZXJOZWFyZXN0OwogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIixlPT57Y29uc3QgYj1lLnRhcmdldC5jbG9zZXN0Py4oIi5jb21tb25TdG9wRGVwYXJ0QnRuIik7aWYoYil7ZS5wcmV2ZW50RGVmYXVsdCgpO2Uuc3RvcFByb3BhZ2F0aW9uKCk7c2hvd0RlcGFydHVyZXMoYi5kYXRhc2V0LnByb3ZpZGVyLGIuZGF0YXNldC5zdG9wKTtyZXR1cm47fWlmKGUudGFyZ2V0LmlkPT09ImNsb3NlQ29tbW9uRGVwYXJ0dXJlcyIpe2NvbnN0IGJveD1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgiY29tbW9uU3RvcERlcGFydHVyZXMiKTtpZihib3gpYm94LmlubmVySFRNTD0iIjt9fSk7CiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigiRE9NQ29udGVudExvYWRlZCIsKCk9Pntjb25zdCB2Zj1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgidm9sYW5HdGZzRmlsZSIpLG1mPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJtYXZHdGZzRmlsZSIpO3ZmPy5hZGRFdmVudExpc3RlbmVyKCJjaGFuZ2UiLGU9PmxvYWRQcm92aWRlcihlLnRhcmdldC5maWxlcz8uWzBdLCJWT0xBTiIpKTttZj8uYWRkRXZlbnRMaXN0ZW5lcigiY2hhbmdlIixlPT5sb2FkUHJvdmlkZXIoZS50YXJnZXQuZmlsZXM/LlswXSwiTUFWIikpO2RvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJjb21tb25TdG9wU2VhcmNoQnRuIik/LmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIixydW5TZWFyY2gpO2RvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJjb21tb25TdG9wU2VhcmNoIik/LmFkZEV2ZW50TGlzdGVuZXIoImlucHV0IiwoKT0+e2NsZWFyVGltZW91dCh3aW5kb3cuX19jb21tb25TdG9wVGltZXIpO3dpbmRvdy5fX2NvbW1vblN0b3BUaW1lcj1zZXRUaW1lb3V0KHJ1blNlYXJjaCwxODApO30pO3N5bmNCa2soKTtzZXRJbnRlcnZhbChzeW5jQmtrLDMwMDApO30pOwp9KSgpOwo8L3NjcmlwdD4KCgo8c2NyaXB0PgovKiBGSVgzOCDigJMgR0lUSFVCIEvDllrDllMgUERGLVTDgVIKICAgLSBOeWlsdsOhbm9zIEdpdEh1YiByZXDDs2LDs2wgYXV0b21hdGlrdXNhbiBsaXN0w6F6emEgYSBQREYtZWtldC4KICAgLSBOaW5jcyBrw6l6aSBKU09OLWbDoWpsLgogICAtIFdpbmRvd3MgMTAgKyBHaXRIdWIgRGVza3RvcDogUERGIGJlbcOhc29sw6FzIC0+IENvbW1pdCAtPiBQdXNoLgogICAtIGlQaG9uZSBYUjogdWd5YW5hem9rIGEgR2l0SHViIFBERi1layBtZWdueWl0aGF0w7NrLgogICAtIENzYWsgYSB0w6lueWxlZ2VzZW4gR2l0SHVib24gbWVndGFsw6FsdCBQREYtZWsgamVsZW5uZWsgbWVnLgoqLwooZnVuY3Rpb24oKXsKICAidXNlIHN0cmljdCI7CiAgY29uc3QgR0hfT1dORVI9ImF0dGlsYTEzNzE0Mi1jb2RlciI7CiAgY29uc3QgR0hfUkVQTz0iQXR0aWxhLU9idWRhLTExOCI7CiAgY29uc3QgR0hfQlJBTkNIPSJtYWluIjsKICBjb25zdCBHSF9ST09UPSJLT1pPU19UQVJIRUxZIjsKICBjb25zdCBESVJTPVsKICAgIHtwYXRoOiJGT1JHQUxNSV9NVU5LQUxBUE9LIixsYWJlbDoi8J+ajSBGT1JHQUxNSSBNVU5LQUxBUE9LIn0sCiAgICB7cGF0aDoiQkVMU09fSU5ESVRBU0lfSkVHWVpFSyIsbGFiZWw6IvCfk50gQkVMU8WQIElORMONVMOBU0kgSkVHWVrDiUtFSyJ9LAogICAge3BhdGg6Ik1FTkVUUkVOREVLIixsYWJlbDoi8J+VkCBNRU5FVFJFTkRFSyJ9LAogICAge3BhdGg6IlRFUktFUEVLIixsYWJlbDoi8J+Xuu+4jyBUw4lSS8OJUEVLIn0KICBdOwogIGNvbnN0IGFwaUJhc2U9Imh0dHBzOi8vYXBpLmdpdGh1Yi5jb20vcmVwb3MvIitHSF9PV05FUisiLyIrR0hfUkVQTysiL2NvbnRlbnRzLyI7CiAgY29uc3QgJD1pZD0+ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpOwogIGNvbnN0IGVzYz12PT5TdHJpbmcodj8/IiIpLnJlcGxhY2UoL1smPD4iJ10vZyxtPT4oeyImIjoiJmFtcDsiLCI8IjoiJmx0OyIsIj4iOiImZ3Q7IiwnIic6IiZxdW90OyIsICInIjoiJiMzOTsifVttXSkpOwogIGZ1bmN0aW9uIHN0YXR1cyh0KXtjb25zdCBlPSQoImdpdGh1YlBkZlN0YXR1cyIpO2lmKGUpZS50ZXh0Q29udGVudD10O30KICBhc3luYyBmdW5jdGlvbiBsaXN0RGlyKHBhdGgpewogICAgY29uc3QgdT1hcGlCYXNlK3BhdGguc3BsaXQoIi8iKS5tYXAoZW5jb2RlVVJJQ29tcG9uZW50KS5qb2luKCIvIikrIj9yZWY9IitlbmNvZGVVUklDb21wb25lbnQoR0hfQlJBTkNIKTsKICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2godSx7Y2FjaGU6Im5vLXN0b3JlIixoZWFkZXJzOnsiQWNjZXB0IjoiYXBwbGljYXRpb24vdm5kLmdpdGh1Yitqc29uIn19KTsKICAgIGlmKHIuc3RhdHVzPT09NDA0KXJldHVybiBbXTsKICAgIGlmKCFyLm9rKXRocm93IG5ldyBFcnJvcigiR2l0SHViIEhUVFAgIityLnN0YXR1cyk7CiAgICBjb25zdCBkYXRhPWF3YWl0IHIuanNvbigpOwogICAgcmV0dXJuIEFycmF5LmlzQXJyYXkoZGF0YSk/ZGF0YTpbXTsKICB9CiAgZnVuY3Rpb24gcmVuZGVyKHJvd3MpewogICAgY29uc3QgZWw9JCgiZ2l0aHViUGRmTGlzdCIpOyBpZighZWwpcmV0dXJuOwogICAgaWYoIXJvd3MubGVuZ3RoKXtlbC5pbm5lckhUTUw9IjxkaXYgY2xhc3M9J3NtYWxsJz5OSU5DUyBHSVRIVUJPTiBUQUzDgUxIQVTDkyBQREYgQSBLw5Zaw5ZTIFTDgVJCQU4uPC9kaXY+IjtyZXR1cm47fQogICAgcm93cy5zb3J0KChhLGIpPT5hLmNhdGVnb3J5LmxvY2FsZUNvbXBhcmUoYi5jYXRlZ29yeSwiaHUiKXx8YS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lLCJodSIpKTsKICAgIGxldCBjdXJyZW50PSIiOyBsZXQgaHRtbD0iIjsKICAgIGZvcihjb25zdCB4IG9mIHJvd3MpewogICAgICBpZih4LmNhdGVnb3J5IT09Y3VycmVudCl7Y3VycmVudD14LmNhdGVnb3J5O2h0bWwrPSI8ZGl2IHN0eWxlPSdtYXJnaW4tdG9wOjEwcHg7cGFkZGluZzo3cHggNnB4O2JhY2tncm91bmQ6IzE4MjQyYztib3JkZXItcmFkaXVzOjdweDtmb250LXdlaWdodDo4MDAnPiIrZXNjKGN1cnJlbnQpKyI8L2Rpdj4iO30KICAgICAgaHRtbCs9IjxkaXYgc3R5bGU9J3BhZGRpbmc6N3B4IDZweDtib3JkZXItdG9wOjFweCBzb2xpZCAjMjYzNzQ0O2Rpc3BsYXk6ZmxleDtnYXA6N3B4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtmbGV4LXdyYXA6d3JhcCc+IgogICAgICAgICsiPHNwYW4+8J+ThCA8Yj4iK2VzYyh4Lm5hbWUpKyI8L2I+IDxzcGFuIGNsYXNzPSdzbWFsbCc+wrcgIisoTnVtYmVyKHguc2l6ZXx8MCkvMTAyNC8xMDI0KS50b0ZpeGVkKDIpKyIgTUI8L3NwYW4+PC9zcGFuPiIKICAgICAgICArIjxhIGhyZWY9JyIrZXNjKHgudXJsKSsiJyB0YXJnZXQ9J19ibGFuaycgcmVsPSdub29wZW5lcicgc3R5bGU9J2Rpc3BsYXk6aW5saW5lLWZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzo3cHggMTBweDtib3JkZXI6MXB4IHNvbGlkICM1MzZiN2E7Ym9yZGVyLXJhZGl1czo4cHg7YmFja2dyb3VuZDojMTgyNDJjO2NvbG9yOiNmZmY7dGV4dC1kZWNvcmF0aW9uOm5vbmUnPk1FR05ZSVTDgVM8L2E+IgogICAgICAgICsiPC9kaXY+IjsKICAgIH0KICAgIGVsLmlubmVySFRNTD1odG1sOwogIH0KICBhc3luYyBmdW5jdGlvbiBsb2FkKCl7CiAgICBjb25zdCBidG49JCgibG9hZEdpdGh1YlBkZkxpYnJhcnlCdG4iKTsgaWYoYnRuKWJ0bi5kaXNhYmxlZD10cnVlOwogICAgc3RhdHVzKCJHaXRIdWIga8O2esO2cyB0w6FyIGtlcmVzw6lzZS4uLiIpOwogICAgdHJ5ewogICAgICAvLyBBIENvbnRlbnRzIEFQSSBrw7ZueXZ0w6FyYW5rw6ludCBhZGphIHZpc3N6YSBhIHTDqW55bGVnZXMgZsOhamxva2F0OyBuaW5jcyBrw6l6emVsIGthcmJhbnRhcnRvdHQgbGlzdGEuCiAgICAgIGNvbnN0IGFsbD1bXTsKICAgICAgZm9yKGNvbnN0IGQgb2YgRElSUyl7CiAgICAgICAgY29uc3QgZW50cmllcz1hd2FpdCBsaXN0RGlyKEdIX1JPT1QrIi8iK2QucGF0aCk7CiAgICAgICAgZm9yKGNvbnN0IHggb2YgZW50cmllcyl7CiAgICAgICAgICBpZih4LnR5cGUhPT0iZmlsZSIgfHwgIS9cLnBkZiQvaS50ZXN0KHgubmFtZSkpY29udGludWU7CiAgICAgICAgICBhbGwucHVzaCh7bmFtZTp4Lm5hbWUsc2l6ZTp4LnNpemV8fDAsdXJsOnguZG93bmxvYWRfdXJsfHx4Lmh0bWxfdXJsLHBhdGg6eC5wYXRoLGNhdGVnb3J5OmQubGFiZWx9KTsKICAgICAgICB9CiAgICAgIH0KICAgICAgcmVuZGVyKGFsbCk7CiAgICAgIHN0YXR1cygiR2l0SHViIGvDtnrDtnMgdMOhcjogIithbGwubGVuZ3RoKyIgUERGIOKAoiAiK25ldyBEYXRlKCkudG9Mb2NhbGVTdHJpbmcoImh1LUhVIikpOwogICAgfWNhdGNoKGUpewogICAgICBjb25zdCBlbD0kKCJnaXRodWJQZGZMaXN0Iik7aWYoZWwpZWwuaW5uZXJIVE1MPSI8ZGl2IGNsYXNzPSdzbWFsbCc+S8OWWsOWUyBUw4FSIEhJQkE6ICIrZXNjKGUubWVzc2FnZXx8ZSkrIjwvZGl2PiI7CiAgICAgIHN0YXR1cygiR2l0SHViIGvDtnrDtnMgdMOhciBISUJBLiIpOwogICAgICBpZih0eXBlb2YgbG9nTGluZT09PSJmdW5jdGlvbiIpbG9nTGluZSgiRklYMzggR2l0SHViIFBERi10w6FyIEhJQkE6ICIrKGUubWVzc2FnZXx8ZSkpOwogICAgfWZpbmFsbHl7aWYoYnRuKWJ0bi5kaXNhYmxlZD1mYWxzZTt9CiAgfQogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoIkRPTUNvbnRlbnRMb2FkZWQiLCgpPT57CiAgICAkKCJsb2FkR2l0aHViUGRmTGlicmFyeUJ0biIpPy5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsbG9hZCk7CiAgICBsb2FkKCk7CiAgfSk7CiAgd2luZG93LnJlZnJlc2hHaXRodWJQZGZMaWJyYXJ5PWxvYWQ7Cn0pKCk7Cjwvc2NyaXB0PgoKPHNjcmlwdD4KLyogRklYMjcg4oCTIFRBUlTDk1MgUERGICsgVk9Mw4FOL03DgVYgR1RGUyBUw4FSCiAgIC0gSW5kZXhlZERCOiBraWthcGNzb2zDoXMgLyDDumpyYWluZMOtdMOhcyB1dMOhbiBpcyBtZWdtYXJhZC4KICAgLSBLw7Z6w7ZzIEpTT04gdMOhcjogdMO2YmIga8Opc3rDvGzDqWtyxZFsIHVneWFuYXpvayBhIFBERi9HVEZTIFVSTC1layB0w7ZsdGhldMWRay4KICAgLSBOaW5jcyBhZGF0Z3nDoXJ0w6FzOiBjc2FrIGEgdMOpbnlsZWdlc2VuIGtpdsOhbGFzenRvdHQgdmFneSBtZWdhZG90dCBmw6FqbC9VUkwga2Vyw7xsIGJlLgoqLwooZnVuY3Rpb24oKXsKICAidXNlIHN0cmljdCI7CiAgY29uc3QgREJfTkFNRT0iYXR0aWxhX2tvemxla2VkZXNfbGlicmFyeV92MSI7CiAgY29uc3QgREJfVkVSPTE7CiAgbGV0IGRiPW51bGw7CiAgY29uc3QgJGlkPWlkPT5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7CiAgZnVuY3Rpb24gc3RhdHVzKHQpe2NvbnN0IGU9JGlkKCJwZGZMaWJyYXJ5U3RhdHVzIik7aWYoZSllLnRleHRDb250ZW50PXQ7fQogIGZ1bmN0aW9uIG9wZW5EYigpewogICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLHJlamVjdCk9PnsKICAgICAgaWYoZGIpe3Jlc29sdmUoZGIpO3JldHVybjt9CiAgICAgIGNvbnN0IHI9aW5kZXhlZERCLm9wZW4oREJfTkFNRSxEQl9WRVIpOwogICAgICByLm9udXBncmFkZW5lZWRlZD0oKT0+ewogICAgICAgIGNvbnN0IGQ9ci5yZXN1bHQ7CiAgICAgICAgaWYoIWQub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygicGRmcyIpKSBkLmNyZWF0ZU9iamVjdFN0b3JlKCJwZGZzIix7a2V5UGF0aDoiaWQifSk7CiAgICAgICAgaWYoIWQub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygiZ3RmcyIpKSBkLmNyZWF0ZU9iamVjdFN0b3JlKCJndGZzIix7a2V5UGF0aDoicHJvdmlkZXIifSk7CiAgICAgICAgaWYoIWQub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygibWV0YSIpKSBkLmNyZWF0ZU9iamVjdFN0b3JlKCJtZXRhIix7a2V5UGF0aDoia2V5In0pOwogICAgICB9OwogICAgICByLm9uc3VjY2Vzcz0oKT0+e2RiPXIucmVzdWx0O3Jlc29sdmUoZGIpfTsKICAgICAgci5vbmVycm9yPSgpPT5yZWplY3Qoci5lcnJvcnx8bmV3IEVycm9yKCJJbmRleGVkREIgSElCQSIpKTsKICAgIH0pOwogIH0KICBmdW5jdGlvbiB0eChzdG9yZSxtb2RlKXtyZXR1cm4gZGIudHJhbnNhY3Rpb24oc3RvcmUsbW9kZSkub2JqZWN0U3RvcmUoc3RvcmUpfQogIGZ1bmN0aW9uIHB1dChzdG9yZSxvYmope3JldHVybiBuZXcgUHJvbWlzZSgocmVzLHJlaik9Pntjb25zdCByPXR4KHN0b3JlLCJyZWFkd3JpdGUiKS5wdXQob2JqKTtyLm9uc3VjY2Vzcz0oKT0+cmVzKCk7ci5vbmVycm9yPSgpPT5yZWooci5lcnJvcil9KX0KICBmdW5jdGlvbiBnZXRBbGwoc3RvcmUpe3JldHVybiBuZXcgUHJvbWlzZSgocmVzLHJlaik9Pntjb25zdCByPXR4KHN0b3JlLCJyZWFkb25seSIpLmdldEFsbCgpO3Iub25zdWNjZXNzPSgpPT5yZXMoci5yZXN1bHR8fFtdKTtyLm9uZXJyb3I9KCk9PnJlaihyLmVycm9yKX0pfQogIGZ1bmN0aW9uIGNsZWFyU3RvcmUoc3RvcmUpe3JldHVybiBuZXcgUHJvbWlzZSgocmVzLHJlaik9Pntjb25zdCByPXR4KHN0b3JlLCJyZWFkd3JpdGUiKS5jbGVhcigpO3Iub25zdWNjZXNzPSgpPT5yZXMoKTtyLm9uZXJyb3I9KCk9PnJlaihyLmVycm9yKX0pfQogIGZ1bmN0aW9uIGRlbChzdG9yZSxrZXkpe3JldHVybiBuZXcgUHJvbWlzZSgocmVzLHJlaik9Pntjb25zdCByPXR4KHN0b3JlLCJyZWFkd3JpdGUiKS5kZWxldGUoa2V5KTtyLm9uc3VjY2Vzcz0oKT0+cmVzKCk7ci5vbmVycm9yPSgpPT5yZWooci5lcnJvcil9KX0KICBmdW5jdGlvbiBmaWxlSWQobmFtZSxzaXplLGxhc3RNb2RpZmllZCl7cmV0dXJuIFN0cmluZyhuYW1lKSsifCIrU3RyaW5nKHNpemUpKyJ8IitTdHJpbmcobGFzdE1vZGlmaWVkfHwwKX0KICBmdW5jdGlvbiBlc2Modil7cmV0dXJuIFN0cmluZyh2Pz8iIikucmVwbGFjZSgvWyY8PiInXS9nLG09Pih7IiYiOiImYW1wOyIsIjwiOiImbHQ7IiwiPiI6IiZndDsiLCciJzoiJnF1b3Q7IiwiJyI6IiYjMzk7In1bbV0pKX0KICBmdW5jdGlvbiByZW5kZXJQZGZMaXN0KHJvd3MpewogICAgY29uc3QgZWw9JGlkKCJwZGZMaXN0Iik7aWYoIWVsKXJldHVybjsKICAgIGlmKCFyb3dzLmxlbmd0aCl7ZWwuaW5uZXJIVE1MPSI8ZGl2IGNsYXNzPSdzbWFsbCc+TklOQ1MgQkVUw5ZMVMOWVFQgUERGLjwvZGl2PiI7cmV0dXJuO30KICAgIGVsLmlubmVySFRNTD1yb3dzLm1hcCgoeCxpKT0+IjxkaXYgc3R5bGU9J3BhZGRpbmc6N3B4IDZweDtib3JkZXItdG9wOjFweCBzb2xpZCAjMjYzNzQ0O2Rpc3BsYXk6ZmxleDtnYXA6NnB4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2Vlbic+PHNwYW4+8J+ThCA8Yj4iK2VzYyh4Lm5hbWUpKyI8L2I+PHNwYW4gY2xhc3M9J3NtYWxsJz4gwrcgIisoTnVtYmVyKHguc2l6ZXx8MCkvMTAyNC8xMDI0KS50b0ZpeGVkKDIpKyIgTUI8L3NwYW4+PC9zcGFuPjxzcGFuIHN0eWxlPSdkaXNwbGF5OmZsZXg7Z2FwOjVweCc+PGJ1dHRvbiB0eXBlPSdidXR0b24nIGRhdGEtb3Blbi1wZGY9JyIraSsiJz5NRUdOWUlUw4FTPC9idXR0b24+PGJ1dHRvbiB0eXBlPSdidXR0b24nIGRhdGEtZGVsLXBkZj0nIitlc2MoeC5pZCkrIic+VMOWUkzDiVM8L2J1dHRvbj48L3NwYW4+PC9kaXY+Iikuam9pbigiIik7CiAgICBlbC5xdWVyeVNlbGVjdG9yQWxsKCJbZGF0YS1vcGVuLXBkZl0iKS5mb3JFYWNoKGI9PmIub25jbGljaz1hc3luYygpPT57Y29uc3QgYWxsPWF3YWl0IGdldEFsbCgicGRmcyIpO2NvbnN0IHg9YWxsW051bWJlcihiLmRhdGFzZXQub3BlblBkZildO2lmKCF4Py5ibG9iKXJldHVybjtjb25zdCB1PVVSTC5jcmVhdGVPYmplY3RVUkwoeC5ibG9iKTt3aW5kb3cub3Blbih1LCJfYmxhbmsiLCJub29wZW5lciIpO3NldFRpbWVvdXQoKCk9PlVSTC5yZXZva2VPYmplY3RVUkwodSksNjAwMDApfSk7CiAgICBlbC5xdWVyeVNlbGVjdG9yQWxsKCJbZGF0YS1kZWwtcGRmXSIpLmZvckVhY2goYj0+Yi5vbmNsaWNrPWFzeW5jKCk9Pnthd2FpdCBkZWwoInBkZnMiLGIuZGF0YXNldC5kZWxQZGYpO2F3YWl0IHJlbmRlclNhdmVkUGRmcygpfSk7CiAgfQogIGFzeW5jIGZ1bmN0aW9uIHJlbmRlclNhdmVkUGRmcygpe2NvbnN0IHJvd3M9YXdhaXQgZ2V0QWxsKCJwZGZzIik7cm93cy5zb3J0KChhLGIpPT5TdHJpbmcoYS5uYW1lKS5sb2NhbGVDb21wYXJlKFN0cmluZyhiLm5hbWUpLCJodSIpKTtyZW5kZXJQZGZMaXN0KHJvd3MpO3N0YXR1cygiVGFydMOzcyBQREYtdMOhcjogIityb3dzLmxlbmd0aCsiIC8gMzAiKTt9CiAgYXN5bmMgZnVuY3Rpb24gc2F2ZVBkZnMoZmlsZXMpewogICAgY29uc3QgY3VycmVudD1hd2FpdCBnZXRBbGwoInBkZnMiKTsKICAgIGNvbnN0IG1hcD1uZXcgTWFwKGN1cnJlbnQubWFwKHg9Plt4LmlkLHhdKSk7CiAgICBmb3IoY29uc3QgZiBvZiBmaWxlcyl7aWYobWFwLnNpemU+PTMwICYmICFtYXAuaGFzKGZpbGVJZChmLm5hbWUsZi5zaXplLGYubGFzdE1vZGlmaWVkKSkpY29udGludWU7Y29uc3QgaWQ9ZmlsZUlkKGYubmFtZSxmLnNpemUsZi5sYXN0TW9kaWZpZWQpO21hcC5zZXQoaWQse2lkLG5hbWU6Zi5uYW1lLHNpemU6Zi5zaXplLGxhc3RNb2RpZmllZDpmLmxhc3RNb2RpZmllZHx8MCx0eXBlOmYudHlwZXx8ImFwcGxpY2F0aW9uL3BkZiIsYmxvYjpmfSl9CiAgICBjb25zdCBpdGVtcz1bLi4ubWFwLnZhbHVlcygpXS5zbGljZSgwLDMwKTthd2FpdCBjbGVhclN0b3JlKCJwZGZzIik7Zm9yKGNvbnN0IHggb2YgaXRlbXMpYXdhaXQgcHV0KCJwZGZzIix4KTthd2FpdCByZW5kZXJTYXZlZFBkZnMoKTsKICB9CiAgYXN5bmMgZnVuY3Rpb24gc2F2ZUd0ZnMoZmlsZSxwcm92aWRlcil7CiAgICBpZighZmlsZSlyZXR1cm47CiAgICBhd2FpdCBwdXQoImd0ZnMiLHtwcm92aWRlcixuYW1lOmZpbGUubmFtZSxzaXplOmZpbGUuc2l6ZSxsYXN0TW9kaWZpZWQ6ZmlsZS5sYXN0TW9kaWZpZWR8fDAsYmxvYjpmaWxlfSk7CiAgICBzdGF0dXMoIiIrcHJvdmlkZXIrIiBHVEZTIHRhcnTDs3NhbiBlbG1lbnR2ZTogIitmaWxlLm5hbWUpOwogIH0KICBhc3luYyBmdW5jdGlvbiByZXN0b3JlR3RmcygpewogICAgY29uc3QgYWxsPWF3YWl0IGdldEFsbCgiZ3RmcyIpOwogICAgZm9yKGNvbnN0IHggb2YgYWxsKXsKICAgICAgdHJ5ewogICAgICAgIGlmKHR5cGVvZiB3aW5kb3cubG9hZENvbW1vblRyYW5zaXRQcm92aWRlcj09PSJmdW5jdGlvbiIpIGF3YWl0IHdpbmRvdy5sb2FkQ29tbW9uVHJhbnNpdFByb3ZpZGVyKHguYmxvYix4LnByb3ZpZGVyKTsKICAgICAgfWNhdGNoKGUpe2lmKHR5cGVvZiBsb2dMaW5lPT09ImZ1bmN0aW9uIilsb2dMaW5lKHgucHJvdmlkZXIrIiBtZW50ZXR0IEdURlMgdmlzc3phdMO2bHTDqXNpIEhJQkE6ICIrZS5tZXNzYWdlKX0KICAgIH0KICAgIGlmKGFsbC5sZW5ndGgpc3RhdHVzKCJNZW50ZXR0IFZPTMOBTi9Nw4FWIEdURlMgdmlzc3phdMO2bHR2ZTogIithbGwubWFwKHg9PngucHJvdmlkZXIpLmpvaW4oIiArICIpKTsKICB9CiAgYXN5bmMgZnVuY3Rpb24gYmxvYlRvRGF0YVVybChibG9iKXtyZXR1cm4gYXdhaXQgbmV3IFByb21pc2UoKHJlcyxyZWopPT57Y29uc3Qgcj1uZXcgRmlsZVJlYWRlcigpO3Iub25sb2FkPSgpPT5yZXMoci5yZXN1bHQpO3Iub25lcnJvcj0oKT0+cmVqKHIuZXJyb3IpO3IucmVhZEFzRGF0YVVSTChibG9iKX0pfQogIGFzeW5jIGZ1bmN0aW9uIGV4cG9ydExpYnJhcnkoKXsKICAgIGNvbnN0IHBkZnM9YXdhaXQgZ2V0QWxsKCJwZGZzIiksZ3Rmcz1hd2FpdCBnZXRBbGwoImd0ZnMiKTsKICAgIHN0YXR1cygiRXhwb3J0IGvDqXN6w610w6lzZS4uLiIpOwogICAgY29uc3Qgb3V0PXt2ZXJzaW9uOjEsY3JlYXRlZEF0Om5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxwZGZzOltdLGd0ZnM6W119OwogICAgZm9yKGNvbnN0IHggb2YgcGRmcylvdXQucGRmcy5wdXNoKHtuYW1lOngubmFtZSxzaXplOnguc2l6ZSx0eXBlOngudHlwZSxkYXRhOmF3YWl0IGJsb2JUb0RhdGFVcmwoeC5ibG9iKX0pOwogICAgZm9yKGNvbnN0IHggb2YgZ3RmcylvdXQuZ3Rmcy5wdXNoKHtwcm92aWRlcjp4LnByb3ZpZGVyLG5hbWU6eC5uYW1lLHNpemU6eC5zaXplLGRhdGE6YXdhaXQgYmxvYlRvRGF0YVVybCh4LmJsb2IpfSk7CiAgICBjb25zdCBibG9iPW5ldyBCbG9iKFtKU09OLnN0cmluZ2lmeShvdXQpXSx7dHlwZToiYXBwbGljYXRpb24vanNvbiJ9KTtjb25zdCB1PVVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7Y29uc3QgYT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJhIik7YS5ocmVmPXU7YS5kb3dubG9hZD0iQVRUSUxBX0tPWkxFS0VERVNfS09aT1NfVEFSLmpzb24iO2EuY2xpY2soKTtzZXRUaW1lb3V0KCgpPT5VUkwucmV2b2tlT2JqZWN0VVJMKHUpLDMwMDAwKTsKICAgIHN0YXR1cygiVMOhciBleHBvcnTDoWx2YTogIitwZGZzLmxlbmd0aCsiIFBERiArICIrZ3Rmcy5sZW5ndGgrIiBHVEZTIik7CiAgfQogIGFzeW5jIGZ1bmN0aW9uIGxvYWRTaGFyZWQoKXsKICAgIGNvbnN0IHVybD0kaWQoInNoYXJlZExpYnJhcnlVcmwiKT8udmFsdWUudHJpbSgpO2lmKCF1cmwpe3N0YXR1cygiTklOQ1MgQURBVCDigJMgYWRkIG1lZyBhIGvDtnrDtnMgdMOhciBKU09OIFVSTC1qw6l0LiIpO3JldHVybn0KICAgIHRyeXsKICAgICAgY29uc3Qgcj1hd2FpdCBmZXRjaCh1cmwse2NhY2hlOiJuby1zdG9yZSJ9KTtpZighci5vayl0aHJvdyBuZXcgRXJyb3IoIkhUVFAgIityLnN0YXR1cyk7Y29uc3QgZGF0YT1hd2FpdCByLmpzb24oKTsKICAgICAgaWYoQXJyYXkuaXNBcnJheShkYXRhLnBkZnMpKXtmb3IoY29uc3QgeCBvZiBkYXRhLnBkZnMuc2xpY2UoMCwzMCkpe2lmKCF4Py5kYXRhKWNvbnRpbnVlO2NvbnN0IGI2ND1TdHJpbmcoeC5kYXRhKTtjb25zdCBibG9iPWF3YWl0IChhd2FpdCBmZXRjaChiNjQpKS5ibG9iKCk7Y29uc3QgZj1uZXcgRmlsZShbYmxvYl0seC5uYW1lfHwiaXNtZXJldGxlbi5wZGYiLHt0eXBlOngudHlwZXx8ImFwcGxpY2F0aW9uL3BkZiJ9KTthd2FpdCBzYXZlUGRmcyhbZl0pO319CiAgICAgIGlmKEFycmF5LmlzQXJyYXkoZGF0YS5ndGZzKSl7Zm9yKGNvbnN0IHggb2YgZGF0YS5ndGZzKXtpZigheD8uZGF0YXx8IS9eVk9MQU4kfF5NQVYkLy50ZXN0KFN0cmluZyh4LnByb3ZpZGVyfHwiIikpKWNvbnRpbnVlO2NvbnN0IGJsb2I9YXdhaXQgKGF3YWl0IGZldGNoKHguZGF0YSkpLmJsb2IoKTtjb25zdCBmPW5ldyBGaWxlKFtibG9iXSx4Lm5hbWV8fFN0cmluZyh4LnByb3ZpZGVyKSsiLnppcCIse3R5cGU6ImFwcGxpY2F0aW9uL3ppcCJ9KTthd2FpdCBzYXZlR3RmcyhmLFN0cmluZyh4LnByb3ZpZGVyKSk7aWYodHlwZW9mIHdpbmRvdy5sb2FkQ29tbW9uVHJhbnNpdFByb3ZpZGVyPT09ImZ1bmN0aW9uIilhd2FpdCB3aW5kb3cubG9hZENvbW1vblRyYW5zaXRQcm92aWRlcihmLFN0cmluZyh4LnByb3ZpZGVyKSk7fX0KICAgICAgYXdhaXQgcmVuZGVyU2F2ZWRQZGZzKCk7c3RhdHVzKCJLw7Z6w7ZzIHTDoXIgYmV0w7ZsdHZlLiIpO2lmKHR5cGVvZiBsb2dMaW5lPT09ImZ1bmN0aW9uIilsb2dMaW5lKCJGSVgyNzoga8O2esO2cyB0w6FyIGJldMO2bHR2ZSB0w7ZiYiBrw6lzesO8bMOpa2hleiBoYXN6bsOhbGhhdMOzIG3Ds2Rvbi4iKTsKICAgIH1jYXRjaChlKXtzdGF0dXMoIkvDtnrDtnMgdMOhciBISUJBOiAiK2UubWVzc2FnZSk7aWYodHlwZW9mIGxvZ0xpbmU9PT0iZnVuY3Rpb24iKWxvZ0xpbmUoIkZJWDI3IGvDtnrDtnMgdMOhciBISUJBOiAiK2UubWVzc2FnZSl9CiAgfQogIGFzeW5jIGZ1bmN0aW9uIGNsZWFyTGlicmFyeSgpe2lmKCFjb25maXJtKCJBIGhlbHlpIFBERi0gw6lzIFZPTMOBTi9Nw4FWIEdURlMtdMOhciB0w7ZybMWRZGrDtm4gZXJyxZFsIGEga8Opc3rDvGzDqWtyxZFsPyIpKXJldHVybjthd2FpdCBjbGVhclN0b3JlKCJwZGZzIik7YXdhaXQgY2xlYXJTdG9yZSgiZ3RmcyIpO2F3YWl0IHJlbmRlclNhdmVkUGRmcygpO3N0YXR1cygiSGVseWkgdMOhciB0w7Zyw7ZsdmUuIil9CiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigiRE9NQ29udGVudExvYWRlZCIsYXN5bmMoKT0+ewogICAgdHJ5ewogICAgICBhd2FpdCBvcGVuRGIoKTsKICAgICAgY29uc3QgcGk9JGlkKCJwZGZJbnB1dCIpOwogICAgICBwaT8uYWRkRXZlbnRMaXN0ZW5lcigiY2hhbmdlIixhc3luYyBlPT57Y29uc3QgZnM9Wy4uLmUudGFyZ2V0LmZpbGVzXS5maWx0ZXIoZj0+L3BkZiQvaS50ZXN0KGYudHlwZSl8fC9cLnBkZiQvaS50ZXN0KGYubmFtZSkpLnNsaWNlKDAsMzApO2F3YWl0IHNhdmVQZGZzKGZzKTtlLnRhcmdldC52YWx1ZT0iIn0pOwogICAgICAkaWQoImxvYWRTaGFyZWRMaWJyYXJ5QnRuIik/LmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIixsb2FkU2hhcmVkKTsKICAgICAgJGlkKCJleHBvcnRMaWJyYXJ5QnRuIik/LmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIixleHBvcnRMaWJyYXJ5KTsKICAgICAgJGlkKCJjbGVhckxpYnJhcnlCdG4iKT8uYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLGNsZWFyTGlicmFyeSk7CiAgICAgIGNvbnN0IHZmPSRpZCgidm9sYW5HdGZzRmlsZSIpLG1mPSRpZCgibWF2R3Rmc0ZpbGUiKTsKICAgICAgdmY/LmFkZEV2ZW50TGlzdGVuZXIoImNoYW5nZSIsZT0+e2NvbnN0IGY9ZS50YXJnZXQuZmlsZXM/LlswXTtpZihmKXNhdmVHdGZzKGYsIlZPTEFOIil9KTsKICAgICAgbWY/LmFkZEV2ZW50TGlzdGVuZXIoImNoYW5nZSIsZT0+e2NvbnN0IGY9ZS50YXJnZXQuZmlsZXM/LlswXTtpZihmKXNhdmVHdGZzKGYsIk1BViIpfSk7CiAgICAgIGF3YWl0IHJlbmRlclNhdmVkUGRmcygpO2F3YWl0IHJlc3RvcmVHdGZzKCk7CiAgICAgIGxvZ0xpbmUoIkZJWDI3OiBQREYgKyBWT0zDgU4vTcOBViB0YXJ0w7NzIHTDoXIgaW5pY2lhbGl6w6FsdmEuIik7CiAgICB9Y2F0Y2goZSl7c3RhdHVzKCJUYXJ0w7NzIHTDoXIgSElCQTogIitlLm1lc3NhZ2UpO2lmKHR5cGVvZiBsb2dMaW5lPT09ImZ1bmN0aW9uIilsb2dMaW5lKCJGSVgyNyB0w6FyIEhJQkE6ICIrZS5tZXNzYWdlKX0KICB9KTsKfSkoKTsKPC9zY3JpcHQ+Cgo8c2NyaXB0PgoKLyogRklYMjMg4oCTIDIwMC1hcyBGVVTDgVIgKyAwIMOpcnRlbG1lemhldMWRIHJla29yZCA9IE5FTSBBUEktSElCQS4gKi8KKGZ1bmN0aW9uKCl7CiAgZnVuY3Rpb24gbm9ybWFsaXplRnV0YXJTdGF0dXMoKXsKICAgIHRyeXsKICAgICAgY29uc3QgaHR0cD1TdHJpbmcoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoImZ1dGFySHR0cCIpPy50ZXh0Q29udGVudHx8IiIpLnRyaW0oKTsKICAgICAgY29uc3QgY291bnQ9U3RyaW5nKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJmdXRhckNvdW50Iik/LnRleHRDb250ZW50fHwiIikudHJpbSgpOwogICAgICBjb25zdCBiPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJmdXRhckJhZGdlIik7CiAgICAgIGlmKCFiKSByZXR1cm47CiAgICAgIGlmKC9eMlxkXGQkLy50ZXN0KGh0dHApICYmIC9eMCg/OlssLl0wKik/JC8udGVzdChjb3VudCkgJiYgL0hJQkEvaS50ZXN0KGIudGV4dENvbnRlbnR8fCIiKSl7CiAgICAgICAgYi50ZXh0Q29udGVudD0iRlVUw4FSOiBPSyAoMCkiOwogICAgICAgIGIuY2xhc3NOYW1lPSJiYWRnZSBvayI7CiAgICAgIH0KICAgIH1jYXRjaChlKXt9CiAgfQogIHNldFRpbWVvdXQobm9ybWFsaXplRnV0YXJTdGF0dXMsMjUwMCk7CiAgc2V0VGltZW91dChub3JtYWxpemVGdXRhclN0YXR1cyw2MDAwKTsKICBzZXRJbnRlcnZhbChub3JtYWxpemVGdXRhclN0YXR1cywxMDAwMCk7Cn0pKCk7CgovKiBGSVggVEFLQVLDjVTDgVMgMTogYSBCS0sgYmFkZ2UtZXQgbmVtIMOtcmhhdGphIMOhdCB1dMOzbGFnIGVneSBtZW3Ds3Jpw6FiYW4gbWFyYWR0IGrDoXJtxbFsaXN0YS4KICAgQSB6w7ZsZCBCS0sga2l6w6Fyw7NsYWcgc2lrZXJlcyBsZWd1dMOzYmJpIFZlaGljbGVQb3NpdGlvbnMgSFRUUC9kZWNvZGUgZXJlZG3DqW55YsWRbCBqw7ZoZXQuICovCjwvc2NyaXB0Pgo8c2NyaXB0PgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0KICAgRklYMzUgSkFWw41UT1RUIOKAkyBWQUzDk0RJIEJLSyAtPiBXSU5NRU5FVFJFTkQgQURBVMOaVAogICAxLiBCS0sgVmVoaWNsZVBvc2l0aW9ucyByZW5kc3rDoW0KICAgMi4gV2luTWVuZXRyZW5kIHBvbnRvcyBqw6FybcWxb2xkYWwgLyB2b25hbG9sZGFsCiAgIDMuIGV4cGxpY2l0IEZPUkdBTE1JIC8gSsOBUk3FsFTDjVBVUyAvIEJMT0tLIG1lcmdlCiAgIDQuIFRyaXBVcGRhdGVzIGvDqXPDqXPDqXQgZXogYSBtb2R1bCBORU0gw61yamEgZmVsw7xsCiAgIDUuIG5pbmNzIGtpdGFsw6FsdCB2YWd5IGvDtnZldGtlenRldGV0dCBqw6FybcWxYWRhdAogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KKGZ1bmN0aW9uKCl7CiAgInVzZSBzdHJpY3QiOwoKICBjb25zdCBjYWNoZSA9IG5ldyBNYXAoKTsKICBjb25zdCBDQUNIRV9NUyA9IDEwICogNjAgKiAxMDAwOwogIGxldCBydW5uaW5nID0gZmFsc2U7CiAgbGV0IGxhc3RSdW4gPSAwOwoKICBmdW5jdGlvbiByZWFsKHYpewogICAgaWYodj09PW51bGwgfHwgdj09PXVuZGVmaW5lZCkgcmV0dXJuIGZhbHNlOwogICAgY29uc3Qgcz1TdHJpbmcodikudHJpbSgpOwogICAgcmV0dXJuICEhcyAmJiBzLnRvVXBwZXJDYXNlKCkhPT0nTklOQ1MgQURBVCc7CiAgfQogIGZ1bmN0aW9uIHBrKHYpewogICAgcmV0dXJuIFN0cmluZyh2fHwnJykudG9VcHBlckNhc2UoKS5ub3JtYWxpemUoJ05GRCcpLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCcnKS5yZXBsYWNlKC9bXkEtWjAtOV0vZywnJyk7CiAgfQogIGZ1bmN0aW9uIG5rKHYpeyByZXR1cm4gcGsodik7IH0KICBmdW5jdGlvbiByayh2KXsgcmV0dXJuIFN0cmluZyh2fHwnJykudHJpbSgpLnRvVXBwZXJDYXNlKCkucmVwbGFjZSgvW15BLVowLTldL2csJycpOyB9CiAgZnVuY3Rpb24gcm91dGVDYW5kaWRhdGVzKHYpewogICAgY29uc3QgeD1yayh2KTsgaWYoIXgpIHJldHVybiBbXTsKICAgIGNvbnN0IGE9W3hdOwogICAgaWYoL15cZCskLy50ZXN0KHgpKXsKICAgICAgaWYoeC5sZW5ndGg+MSAmJiB4LmVuZHNXaXRoKCcwJykpIGEucHVzaCh4LnNsaWNlKDAsLTEpKTsKICAgICAgZWxzZSBhLnB1c2goeCsnMCcpOwogICAgfQogICAgcmV0dXJuIFsuLi5uZXcgU2V0KGEpXTsKICB9CiAgZnVuY3Rpb24gbG9nKG1zZyl7IHRyeXsgaWYodHlwZW9mIGxvZ0xpbmU9PT0nZnVuY3Rpb24nKSBsb2dMaW5lKG1zZyk7IH1jYXRjaChlKXt9IH0KCiAgLyogRWd5ZXRsZW4gdsOpZGV0dCBhZGF0w6F0YWTDszogY3NhayBleHBsaWNpdCB2YWzDs2RpIG1lesWRIGtlcsO8bGhldCBiZS4gKi8KICB3aW5kb3cubWVyZ2VWZWhpY2xlRGF0YT1mdW5jdGlvbih0YXJnZXQsIHNvdXJjZSwgb3B0aW9ucyl7CiAgICBpZighdGFyZ2V0IHx8ICFzb3VyY2UpIHJldHVybiBmYWxzZTsKICAgIG9wdGlvbnM9b3B0aW9uc3x8e307CiAgICBsZXQgY2hhbmdlZD1mYWxzZTsKICAgIGNvbnN0IGNvcHk9az0+ewogICAgICBpZighcmVhbChzb3VyY2Vba10pKSByZXR1cm47CiAgICAgIGlmKCFyZWFsKHRhcmdldFtrXSkgfHwgb3B0aW9ucy5vdmVyd3JpdGVSZWFsPT09dHJ1ZSl7CiAgICAgICAgaWYodGFyZ2V0W2tdIT09c291cmNlW2tdKXsgdGFyZ2V0W2tdPXNvdXJjZVtrXTsgY2hhbmdlZD10cnVlOyB9CiAgICAgIH0KICAgIH07CiAgICBbJ2xpY2Vuc2VQbGF0ZScsJ2ZvcmdhbG1pJywndmVoaWNsZVR5cGUnLCdibG9ja0lkJywnYmxvY2tWZWhpY2xlTnVtYmVyJ10uZm9yRWFjaChjb3B5KTsKICAgIGlmKHNvdXJjZS5sb3dGbG9vciE9PW51bGwgJiYgc291cmNlLmxvd0Zsb29yIT09dW5kZWZpbmVkICYmCiAgICAgICAodGFyZ2V0Lmxvd0Zsb29yPT09bnVsbCB8fCB0YXJnZXQubG93Rmxvb3I9PT11bmRlZmluZWQgfHwgb3B0aW9ucy5vdmVyd3JpdGVSZWFsPT09dHJ1ZSkpewogICAgICBpZih0YXJnZXQubG93Rmxvb3IhPT1zb3VyY2UubG93Rmxvb3IpeyB0YXJnZXQubG93Rmxvb3I9c291cmNlLmxvd0Zsb29yOyBjaGFuZ2VkPXRydWU7IH0KICAgIH0KICAgIFsndHJpcElkJywncm91dGVTaG9ydE5hbWUnLCdsYWJlbCcsJ3N0b3BJZCcsJ3N0b3BTZXF1ZW5jZSddLmZvckVhY2goY29weSk7CiAgICByZXR1cm4gY2hhbmdlZDsKICB9OwoKICBmdW5jdGlvbiBoZWFkZXJOb3JtKHYpewogICAgcmV0dXJuIFN0cmluZyh2fHwnJykudG9Mb3dlckNhc2UoKS5ub3JtYWxpemUoJ05GRCcpLnJlcGxhY2UoL1tcdTAzMDAtXHUwMzZmXS9nLCcnKS5yZXBsYWNlKC9bXmEtejAtOV0rL2csJycpOwogIH0KICBmdW5jdGlvbiBjZWxsVGV4dChlbCl7IHJldHVybiBTdHJpbmcoZWw/LnRleHRDb250ZW50fHwnJykucmVwbGFjZSgvXHMrL2csJyAnKS50cmltKCk7IH0KICBmdW5jdGlvbiBoZWFkZXJzRnJvbVJvdyh0cil7IHJldHVybiBbLi4udHIucXVlcnlTZWxlY3RvckFsbCgndGgsdGQnKV0ubWFwKGNlbGxUZXh0KTsgfQogIGZ1bmN0aW9uIGluZGV4T2YoaCwgbmFtZXMpewogICAgZm9yKGNvbnN0IG4gb2YgbmFtZXMpeyBjb25zdCBpPWguaW5kZXhPZihoZWFkZXJOb3JtKG4pKTsgaWYoaT49MCkgcmV0dXJuIGk7IH0KICAgIHJldHVybiAtMTsKICB9CgogIC8qIMOBbHRhbMOhbm9zIHTDoWJsYWtpb2x2YXPDsy4gRm9udG9zIGphdsOtdMOhczogYSBqw6FybcWxb2xkYWwgdMOhYmzDoWphCiAgICAgc29rc3pvciBORU0gdGFydGFsbWF6IHJlbmRzesOhbSBvc3psb3BvdCwgbWVydCBhIHJlbmRzesOhbSBheiBvbGRhbCBjw61tZS4gKi8KICBmdW5jdGlvbiBwYXJzZVRhYmxlcyhodG1sLCB3YW50ZWRQbGF0ZSl7CiAgICBjb25zdCBkb2M9bmV3IERPTVBhcnNlcigpLnBhcnNlRnJvbVN0cmluZyhTdHJpbmcoaHRtbHx8JycpLCd0ZXh0L2h0bWwnKTsKICAgIGNvbnN0IHdhbnRlZD1wayh3YW50ZWRQbGF0ZSk7CiAgICBjb25zdCBvdXQ9W107CiAgICBmb3IoY29uc3QgdGFibGUgb2YgWy4uLmRvYy5xdWVyeVNlbGVjdG9yQWxsKCd0YWJsZScpXSl7CiAgICAgIGNvbnN0IHRycz1bLi4udGFibGUucXVlcnlTZWxlY3RvckFsbCgndHInKV07CiAgICAgIGlmKCF0cnMubGVuZ3RoKSBjb250aW51ZTsKICAgICAgbGV0IGhlYWQ9bnVsbCwgaGVhZEluZGV4PS0xOwogICAgICBmb3IobGV0IGk9MDtpPHRycy5sZW5ndGg7aSsrKXsKICAgICAgICBjb25zdCBjZWxscz1oZWFkZXJzRnJvbVJvdyh0cnNbaV0pOwogICAgICAgIGNvbnN0IGg9Y2VsbHMubWFwKGhlYWRlck5vcm0pOwogICAgICAgIGNvbnN0IHVzZWZ1bD1oLnNvbWUoeD0+Wydmb3JnYWxtaScsJ2ZvcmdhbG1pc3phbScsJ2phcm11dGlwdXMnLCd2aXN6b255bGF0JywnamFyYXQnLCdyZW5kc3phbScsJ2phcm11JywnYmxvY2tpZCcsJ2Jsb2trYXpvbm9zaXRvJ10uaW5jbHVkZXMoeCkpOwogICAgICAgIGlmKHVzZWZ1bCl7IGhlYWQ9aDsgaGVhZEluZGV4PWk7IGJyZWFrOyB9CiAgICAgIH0KICAgICAgaWYoIWhlYWQpIGNvbnRpbnVlOwogICAgICBjb25zdCBwaT1pbmRleE9mKGhlYWQsWydyZW5kc3rDoW0nLCdqw6FybcWxJywnbGljZW5zZSBwbGF0ZScsJ3BsYXRlJ10pOwogICAgICBjb25zdCBmaT1pbmRleE9mKGhlYWQsWydmb3JnYWxtaScsJ2ZvcmdhbG1pIHN6w6FtJywnZm9yZ2FsbWkgc3phbSddKTsKICAgICAgY29uc3QgdGk9aW5kZXhPZihoZWFkLFsnasOhcm3FsSB0w61wdXMnLCdqw6FybcWxdMOtcHVzJywnamFybXUgdGlwdXMnLCd2ZWhpY2xlIHR5cGUnLCd0w61wdXMnLCd0aXB1cyddKTsKICAgICAgY29uc3Qgcmk9aW5kZXhPZihoZWFkLFsndmlzem9ueWxhdCcsJ2rDoXJhdCcsJ2phcmF0Jywncm91dGUnXSk7CiAgICAgIGNvbnN0IGJpPWluZGV4T2YoaGVhZCxbJ2Jsb2NrIGlkJywnYmxva2sgYXpvbm9zw610w7MnLCdibG9rayBhem9ub3NpdG8nLCdibG9jaycsJ2Jsb2trJ10pOwogICAgICBjb25zdCBidmk9aW5kZXhPZihoZWFkLFsnasOhcm3FsSMnLCdqYXJtdSMnLCd2ZWhpY2xlIycsJ3ZlaGljbGUgbnVtYmVyJywnasOhcm3FsSBzesOhbScsJ2phcm11IHN6YW0nXSk7CiAgICAgIGNvbnN0IGxpPWluZGV4T2YoaGVhZCxbJ2FsYWNzb255cGFkbMOzcycsJ2FsYWNzb255cGFkbG9zJywnbG93IGZsb29yJ10pOwogICAgICBmb3IobGV0IGk9aGVhZEluZGV4KzE7aTx0cnMubGVuZ3RoO2krKyl7CiAgICAgICAgY29uc3QgdHI9dHJzW2ldOwogICAgICAgIGlmKHRyLnF1ZXJ5U2VsZWN0b3IoJ3RoJykpIGNvbnRpbnVlOwogICAgICAgIGNvbnN0IGM9Wy4uLnRyLnF1ZXJ5U2VsZWN0b3JBbGwoJ3RkJyldLm1hcChjZWxsVGV4dCk7CiAgICAgICAgaWYoIWMubGVuZ3RoKSBjb250aW51ZTsKICAgICAgICBpZihwaT49MCAmJiB3YW50ZWQgJiYgcGsoY1twaV0pIT09d2FudGVkKSBjb250aW51ZTsKICAgICAgICBpZihwaTwwICYmIHdhbnRlZFBsYXRlPT1udWxsKSBjb250aW51ZTsKICAgICAgICBjb25zdCByb3c9ewogICAgICAgICAgcGxhdGU6IHBpPj0wID8gKGNbcGldfHxudWxsKSA6ICh3YW50ZWRQbGF0ZXx8bnVsbCksCiAgICAgICAgICBmb3JnYWxtaTogZmk+PTAgPyAoY1tmaV18fG51bGwpIDogbnVsbCwKICAgICAgICAgIHZlaGljbGVUeXBlOiB0aT49MCA/IChjW3RpXXx8bnVsbCkgOiBudWxsLAogICAgICAgICAgcm91dGU6IHJpPj0wID8gKGNbcmldfHxudWxsKSA6IG51bGwsCiAgICAgICAgICBibG9ja0lkOiBiaT49MCA/IChjW2JpXXx8bnVsbCkgOiBudWxsLAogICAgICAgICAgYmxvY2tWZWhpY2xlTnVtYmVyOiBidmk+PTAgPyAoY1tidmldfHxudWxsKSA6IG51bGwsCiAgICAgICAgICBsb3dGbG9vcjogbGk+PTAgPyAoL14oaWdlbnx5ZXN8dHJ1ZXwxKSQvaS50ZXN0KGNbbGldKSA/IHRydWUgOiAvXihuZW18bm98ZmFsc2V8MCkkL2kudGVzdChjW2xpXSkgPyBmYWxzZSA6IG51bGwpIDogbnVsbAogICAgICAgIH07CiAgICAgICAgaWYocmVhbChyb3cuZm9yZ2FsbWkpfHxyZWFsKHJvdy52ZWhpY2xlVHlwZSl8fHJlYWwocm93LnJvdXRlKXx8cmVhbChyb3cuYmxvY2tJZCl8fHJlYWwocm93LmJsb2NrVmVoaWNsZU51bWJlcikpIG91dC5wdXNoKHJvdyk7CiAgICAgIH0KICAgIH0KICAgIHJldHVybiBvdXQ7CiAgfQoKICBmdW5jdGlvbiBib2R5VGV4dChodG1sKXsKICAgIGNvbnN0IGRvYz1uZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKFN0cmluZyhodG1sfHwnJyksJ3RleHQvaHRtbCcpOwogICAgcmV0dXJuIFN0cmluZyhkb2MuYm9keT8uaW5uZXJUZXh0fHxkb2MuYm9keT8udGV4dENvbnRlbnR8fCcnKS5yZXBsYWNlKC9cci9nLCcnKTsKICB9CiAgZnVuY3Rpb24gbGFiZWxlZCh0ZXh0LCBsYWJlbHMpewogICAgY29uc3QgbGluZXM9U3RyaW5nKHRleHR8fCcnKS5zcGxpdCgvXG4vKS5tYXAoeD0+eC50cmltKCkpLmZpbHRlcihCb29sZWFuKTsKICAgIGZvcihjb25zdCBsaW5lIG9mIGxpbmVzKXsKICAgICAgZm9yKGNvbnN0IGxhYmVsIG9mIGxhYmVscyl7CiAgICAgICAgY29uc3QgcmU9bmV3IFJlZ0V4cCgnXicrbGFiZWwucmVwbGFjZSgvWy4qKz9eJHt9KCl8W1xdXFxdL2csJ1xcJCYnKSsnXFxzKls6fF1cXHMqKC4rKSQnLCdpJyk7CiAgICAgICAgY29uc3QgbT1saW5lLm1hdGNoKHJlKTsKICAgICAgICBpZihtICYmIHJlYWwobVsxXSkpIHJldHVybiBtWzFdLnRyaW0oKTsKICAgICAgfQogICAgfQogICAgcmV0dXJuIG51bGw7CiAgfQoKICBmdW5jdGlvbiBwYXJzZVZlaGljbGVQYWdlKGh0bWwsIHBsYXRlKXsKICAgIGNvbnN0IHRleHQ9Ym9keVRleHQoaHRtbCk7CiAgICBjb25zdCByb3dzPXBhcnNlVGFibGVzKGh0bWwscGxhdGUpOwogICAgY29uc3QgcmVzdWx0PXtwbGF0ZTpwbGF0ZSxmb3JnYWxtaTpudWxsLHZlaGljbGVUeXBlOm51bGwsYmxvY2tJZDpudWxsLGJsb2NrVmVoaWNsZU51bWJlcjpudWxsLGxvd0Zsb29yOm51bGx9OwogICAgY29uc3QgdHlwZT1sYWJlbGVkKHRleHQsWydKw6FybcWxIHTDrXB1cycsJ0rDoXJtxbF0w61wdXMnLCdKYXJtdSB0aXB1cycsJ0phcm11dMOtcHVzJywnVmVoaWNsZSB0eXBlJ10pOwogICAgaWYocmVhbCh0eXBlKSkgcmVzdWx0LnZlaGljbGVUeXBlPXR5cGU7CiAgICAvKiBBIGrDoXJtxbFvbGRhbCB0w7ZydMOpbmV0aSB0w6FibMOhamEga8O8bHPFkSByZW5kc3rDoW1hem9ub3PDrXTDoXPDui4gKi8KICAgIGNvbnN0IHJvdz1yb3dzLmZpbmQoeD0+cmVhbCh4LmZvcmdhbG1pKXx8cmVhbCh4LnZlaGljbGVUeXBlKXx8cmVhbCh4LmJsb2NrSWQpfHxyZWFsKHguYmxvY2tWZWhpY2xlTnVtYmVyKSk7CiAgICBpZihyb3cpewogICAgICBPYmplY3QuYXNzaWduKHJlc3VsdCxyb3cpOwogICAgICByZXN1bHQucGxhdGU9cGxhdGU7CiAgICAgIGlmKCFyZWFsKHJlc3VsdC52ZWhpY2xlVHlwZSkgJiYgcmVhbCh0eXBlKSkgcmVzdWx0LnZlaGljbGVUeXBlPXR5cGU7CiAgICB9CiAgICAvKiBCaXp0b25zw6Fnb3Mgc3rDtnZlZ2VzIGZhbGxiYWNrOiBjc2FrIGV4cGxpY2l0ICJGb3JnYWxtaSIgY8OtbWtlLiAqLwogICAgaWYoIXJlYWwocmVzdWx0LmZvcmdhbG1pKSl7CiAgICAgIGNvbnN0IGY9bGFiZWxlZCh0ZXh0LFsnRm9yZ2FsbWknLCdGb3JnYWxtaSBzesOhbScsJ0ZvcmdhbG1pIHN6YW0nXSk7CiAgICAgIGlmKHJlYWwoZikpIHJlc3VsdC5mb3JnYWxtaT1mOwogICAgfQogICAgcmV0dXJuIChyZWFsKHJlc3VsdC5mb3JnYWxtaSl8fHJlYWwocmVzdWx0LnZlaGljbGVUeXBlKXx8cmVhbChyZXN1bHQuYmxvY2tJZCl8fHJlYWwocmVzdWx0LmJsb2NrVmVoaWNsZU51bWJlcikpID8gcmVzdWx0IDogbnVsbDsKICB9CgogIGFzeW5jIGZ1bmN0aW9uIGZldGNoV2luKHVybCwgdGFnKXsKICAgIHRyeXsKICAgICAgY29uc3Qgcj1hd2FpdCBmZXRjaCh1cmwse2NhY2hlOiduby1zdG9yZScsY3JlZGVudGlhbHM6J29taXQnfSk7CiAgICAgIGlmKHIub2spewogICAgICAgIGNvbnN0IHQ9YXdhaXQgci50ZXh0KCk7CiAgICAgICAgaWYodCl7IGxvZygnRklYMzU6ICcrdGFnKycg4oaSIEhUVFAgT0ssICcrdC5sZW5ndGgrJyBiw6FqdCcpOyByZXR1cm4gdDsgfQogICAgICB9CiAgICAgIGxvZygnRklYMzU6ICcrdGFnKycg4oaSIEhUVFAgJytyLnN0YXR1cyk7CiAgICB9Y2F0Y2goZSl7IGxvZygnRklYMzU6ICcrdGFnKycg4oaSIGvDtnp2ZXRsZW4gSElCQTogJysoZT8ubWVzc2FnZXx8ZSkpOyB9CiAgICAvKiBBIGvDtnp2ZXRsZW4gZm9ycsOhcyBheiBlbHPFkWRsZWdlcy4gRXogY3NhayBrb21wYXRpYmlsaXTDoXNpIGZhbGxiYWNrLAogICAgICAgw6lzIHNvaGEgbmVtIGdlbmVyw6FsIGFkYXRvdC4gKi8KICAgIHRyeXsKICAgICAgY29uc3QgcHJveHk9J2h0dHBzOi8vci5qaW5hLmFpL2h0dHA6Ly8nK3VybC5yZXBsYWNlKC9eaHR0cHM/OlwvXC8vLCcnKTsKICAgICAgY29uc3Qgcj1hd2FpdCBmZXRjaChwcm94eSx7Y2FjaGU6J25vLXN0b3JlJ30pOwogICAgICBpZihyLm9rKXsKICAgICAgICBjb25zdCB0PWF3YWl0IHIudGV4dCgpOwogICAgICAgIGlmKHQpeyBsb2coJ0ZJWDM1OiAnK3RhZysnIOKGkiBmb3Jyw6FzLWZhbGxiYWNrIE9LLCAnK3QubGVuZ3RoKycgYsOhanQnKTsgcmV0dXJuIHQ7IH0KICAgICAgfQogICAgICBsb2coJ0ZJWDM1OiAnK3RhZysnIOKGkiBmYWxsYmFjayBIVFRQICcrci5zdGF0dXMpOwogICAgfWNhdGNoKGUpeyBsb2coJ0ZJWDM1OiAnK3RhZysnIOKGkiBmYWxsYmFjayBISUJBOiAnKyhlPy5tZXNzYWdlfHxlKSk7IH0KICAgIHJldHVybiAnJzsKICB9CgogIGFzeW5jIGZ1bmN0aW9uIGV4YWN0V2luKHBsYXRlLCByb3V0ZSl7CiAgICBjb25zdCBwPVN0cmluZyhwbGF0ZXx8JycpLnRyaW0oKTsKICAgIGlmKCFwKSByZXR1cm4gbnVsbDsKICAgIGNvbnN0IGtleT1wayhwKTsKICAgIGNvbnN0IGNhY2hlZD1jYWNoZS5nZXQoa2V5KTsKICAgIGlmKGNhY2hlZCAmJiBEYXRlLm5vdygpLWNhY2hlZC50aW1lPENBQ0hFX01TKSByZXR1cm4gY2FjaGVkLmRhdGE7CiAgICBsb2coJ0ZJWDM1OiAnK3ArJyDihpIgbGVrw6lyw6lzIGluZHVsJyk7CiAgICBjb25zdCBkYXRlPXR5cGVvZiBsb2NhbERhdGVZbWQ9PT0nZnVuY3Rpb24nID8gbG9jYWxEYXRlWW1kKCkgOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCkuc2xpY2UoMCwxMCk7CiAgICBsZXQgcmVzdWx0PW51bGw7CgogICAgLyogMSkgUG9udG9zIGrDoXJtxbFvbGRhbC4gKi8KICAgIGNvbnN0IHZ1PSdodHRwczovL29ubGluZS53aW5tZW5ldHJlbmQuaHUvZnV0YXIvaGlzdG9yeS92ZWhpY2xlcy8nK2VuY29kZVVSSUNvbXBvbmVudChwKSsnP2RhdGU9JytkYXRlOwogICAgY29uc3Qgdmg9YXdhaXQgZmV0Y2hXaW4odnUsJ0rDgVJNxbAgJytwKTsKICAgIGlmKHZoKXsKICAgICAgcmVzdWx0PXBhcnNlVmVoaWNsZVBhZ2UodmgscCk7CiAgICAgIGxvZygnRklYMzU6ICcrcCsnIOKGkiBqw6FybcWxb2xkYWwgcGFyc2VyOiAnKyhyZXN1bHQ/J1RBTMOBTEFUJzonTklOQ1MgUkVLT1JEJykpOwogICAgfQoKICAgIC8qIDIpIFBvbnRvcyB2b25hbG9sZGFsLCBoYSBhIGrDoXJtxbFvbGRhbGLDs2wgbmVtIGrDtnR0IG1pbmRlbiBleHBsaWNpdCBtZXrFkS4gKi8KICAgIGNvbnN0IHJvdXRlcz1yb3V0ZUNhbmRpZGF0ZXMocm91dGUpOwogICAgZm9yKGNvbnN0IHJjIG9mIHJvdXRlcyl7CiAgICAgIGlmKHJlc3VsdCAmJiByZWFsKHJlc3VsdC5mb3JnYWxtaSkgJiYgcmVhbChyZXN1bHQudmVoaWNsZVR5cGUpICYmIHJlYWwocmVzdWx0LmJsb2NrSWQpICYmIHJlYWwocmVzdWx0LmJsb2NrVmVoaWNsZU51bWJlcikpIGJyZWFrOwogICAgICBjb25zdCBsdT0naHR0cHM6Ly9vbmxpbmUud2lubWVuZXRyZW5kLmh1L2Z1dGFyL2hpc3RvcnkvbGluZXMvJytlbmNvZGVVUklDb21wb25lbnQocmMpKyc/ZGF0ZT0nK2RhdGU7CiAgICAgIGNvbnN0IGxoPWF3YWl0IGZldGNoV2luKGx1LCdWT05BTCAnK3JjKycgLyAnK3ApOwogICAgICBpZighbGgpIGNvbnRpbnVlOwogICAgICBjb25zdCByb3dzPXBhcnNlVGFibGVzKGxoLHApOwogICAgICBjb25zdCBoaXQ9cm93cy5maW5kKHg9PnBrKHgucGxhdGUpPT09a2V5KTsKICAgICAgaWYoaGl0KXsKICAgICAgICByZXN1bHQ9cmVzdWx0fHx7cGxhdGU6cCxmb3JnYWxtaTpudWxsLHZlaGljbGVUeXBlOm51bGwsYmxvY2tJZDpudWxsLGJsb2NrVmVoaWNsZU51bWJlcjpudWxsLGxvd0Zsb29yOm51bGx9OwogICAgICAgIFsnZm9yZ2FsbWknLCd2ZWhpY2xlVHlwZScsJ2Jsb2NrSWQnLCdibG9ja1ZlaGljbGVOdW1iZXInXS5mb3JFYWNoKGs9PnsgaWYoIXJlYWwocmVzdWx0W2tdKSAmJiByZWFsKGhpdFtrXSkpIHJlc3VsdFtrXT1oaXRba107IH0pOwogICAgICAgIGlmKHJlc3VsdC5sb3dGbG9vcj09PW51bGwgfHwgcmVzdWx0Lmxvd0Zsb29yPT09dW5kZWZpbmVkKSByZXN1bHQubG93Rmxvb3I9aGl0Lmxvd0Zsb29yOwogICAgICAgIGxvZygnRklYMzU6ICcrcCsnIOKGkiB2b25hbCAnK3JjKycg4oaSIHBvbnRvcyByZW5kc3rDoW0tdGFsw6FsYXQnKTsKICAgICAgfQogICAgfQoKICAgIGNhY2hlLnNldChrZXkse3RpbWU6RGF0ZS5ub3coKSxkYXRhOnJlc3VsdH0pOwogICAgaWYocmVzdWx0KXsKICAgICAgbG9nKCdGSVgzNTogJytwKycg4oaSIEZPUkdBTE1JPScrKHJlYWwocmVzdWx0LmZvcmdhbG1pKT9yZXN1bHQuZm9yZ2FsbWk6J05JTkNTIEFEQVQnKSsnIHwgSsOBUk3FsFTDjVBVUz0nKyhyZWFsKHJlc3VsdC52ZWhpY2xlVHlwZSk/cmVzdWx0LnZlaGljbGVUeXBlOidOSU5DUyBBREFUJykrJyB8IEJMT0tLPScrKHJlYWwocmVzdWx0LmJsb2NrSWQpP3Jlc3VsdC5ibG9ja0lkOidOSU5DUyBBREFUJykrJyB8IErDgVJNxbAjPScrKHJlYWwocmVzdWx0LmJsb2NrVmVoaWNsZU51bWJlcik/cmVzdWx0LmJsb2NrVmVoaWNsZU51bWJlcjonTklOQ1MgQURBVCcpKTsKICAgIH1lbHNlewogICAgICBsb2coJ0ZJWDM1OiAnK3ArJyDihpIgbmluY3MgZXhwbGljaXQgV2luTWVuZXRyZW5kIG1lesWRJyk7CiAgICB9CiAgICByZXR1cm4gcmVzdWx0OwogIH0KCiAgYXN5bmMgZnVuY3Rpb24gcnVuKCl7CiAgICBpZihydW5uaW5nKSByZXR1cm4gMDsKICAgIGlmKCFBcnJheS5pc0FycmF5KHdpbmRvdy52ZWhpY2xlRGF0YSkgfHwgIXdpbmRvdy52ZWhpY2xlRGF0YS5sZW5ndGgpIHJldHVybiAwOwogICAgaWYoRGF0ZS5ub3coKS1sYXN0UnVuPDI1MDAwKSByZXR1cm4gMDsKICAgIHJ1bm5pbmc9dHJ1ZTsgbGFzdFJ1bj1EYXRlLm5vdygpOwogICAgdHJ5ewogICAgICBsb2coJ0ZJWDM1OiBCS0sgcmVuZHN6w6FtIOKGkiBXaW5NZW5ldHJlbmQgY8OpbHpvdHQgaWxsZXN6dMOpcyBpbmR1bC4nKTsKICAgICAgY29uc3QgcGxhdGVTZWFyY2g9cGsoJCgicGxhdGVTZWFyY2giKT8udmFsdWV8fCcnKTsKICAgICAgY29uc3QgdW5pdmVyc2FsPXBrKCQoInVuaXZlcnNhbFNlYXJjaCIpPy52YWx1ZXx8JycpOwogICAgICBjb25zdCBhbGw9d2luZG93LnZlaGljbGVEYXRhLmZpbHRlcih2PT52ICYmIHJlYWwodi5saWNlbnNlUGxhdGUpKTsKICAgICAgY29uc3QgcHJpb3JpdHk9W107CiAgICAgIGNvbnN0IHJlc3Q9W107CiAgICAgIGZvcihjb25zdCB2IG9mIGFsbCl7CiAgICAgICAgY29uc3QgcD1wayh2LmxpY2Vuc2VQbGF0ZSk7CiAgICAgICAgaWYoKHBsYXRlU2VhcmNoJiZwPT09cGxhdGVTZWFyY2gpfHwodW5pdmVyc2FsJiZwPT09dW5pdmVyc2FsKSkgcHJpb3JpdHkucHVzaCh2KTsgZWxzZSByZXN0LnB1c2godik7CiAgICAgIH0KICAgICAgLyogS2VyZXNldHQgasOhcm3FsSBtaW5kaWcgZWxzxZEuIEEgdMO2YmJpIGrDoXJtxbFuw6lsIE5FTSBheiBlbHPFkSAxMiByZWtvcmRvdAogICAgICAgICB2w6FsYXN6dGp1ayBraSBtaW5kZW4gYWxrYWxvbW1hbC4gS8O2cmZvcmfDsyBpbmRleCBiaXp0b3PDrXRqYSwgaG9neSBhIHRlbGplcwogICAgICAgICBCS0sgasOhcm3FscOhbGxvbcOhbnkgc29yYmFuIG1lZ2thcGphIGF6IGVzw6lseXQsIG1pa8O2emJlbiBheiBpUGhvbmUtdCBuZW0KICAgICAgICAgdGVyaGVsasO8ayB0w7ZiYiBzesOheiBlZ3lpZGVqxbEga8OpcsOpc3NlbC4gKi8KICAgICAgaWYoIXdpbmRvdy5maXgzNUJhdGNoQ3Vyc29yKSB3aW5kb3cuZml4MzVCYXRjaEN1cnNvcj0wOwogICAgICBjb25zdCBiYXRjaFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8PSA3MDAgPyAwIDogNDsKICAgICAgY29uc3QgYmF0Y2g9W107CiAgICAgIGZvcihsZXQgaz0wO2s8cmVzdC5sZW5ndGggJiYgYmF0Y2gubGVuZ3RoPGJhdGNoU2l6ZTtrKyspewogICAgICAgIGNvbnN0IGlkeD0od2luZG93LmZpeDM1QmF0Y2hDdXJzb3IrayklcmVzdC5sZW5ndGg7CiAgICAgICAgY29uc3QgaXRlbT1yZXN0W2lkeF07CiAgICAgICAgaWYoaXRlbSAmJiAhYmF0Y2guaW5jbHVkZXMoaXRlbSkpIGJhdGNoLnB1c2goaXRlbSk7CiAgICAgIH0KICAgICAgaWYocmVzdC5sZW5ndGgpIHdpbmRvdy5maXgzNUJhdGNoQ3Vyc29yPSh3aW5kb3cuZml4MzVCYXRjaEN1cnNvcitiYXRjaC5sZW5ndGgpJXJlc3QubGVuZ3RoOwogICAgICBjb25zdCBxdWV1ZT1bLi4ucHJpb3JpdHksLi4uYmF0Y2hdOwogICAgICBsZXQgbWVyZ2VkPTAsIGNoZWNrZWQ9MDsKICAgICAgZm9yKGNvbnN0IGl0ZW0gb2YgcXVldWUpewogICAgICAgIGlmKGNoZWNrZWQ+PXByaW9yaXR5Lmxlbmd0aCtiYXRjaFNpemUpIGJyZWFrOwogICAgICAgIGNoZWNrZWQrKzsKICAgICAgICBjb25zdCBkYXRhPWF3YWl0IGV4YWN0V2luKGl0ZW0ubGljZW5zZVBsYXRlLGl0ZW0ucm91dGVJZHx8aXRlbS5yb3V0ZVNob3J0TmFtZXx8aXRlbS5yb3V0ZXx8JycpOwogICAgICAgIGlmKCFkYXRhKSBjb250aW51ZTsKICAgICAgICBjb25zdCBiZWZvcmU9e2ZvcmdhbG1pOml0ZW0uZm9yZ2FsbWksdmVoaWNsZVR5cGU6aXRlbS52ZWhpY2xlVHlwZSxibG9ja0lkOml0ZW0uYmxvY2tJZCxibG9ja1ZlaGljbGVOdW1iZXI6aXRlbS5ibG9ja1ZlaGljbGVOdW1iZXJ9OwogICAgICAgIGNvbnN0IGNoYW5nZWQ9d2luZG93Lm1lcmdlVmVoaWNsZURhdGEoaXRlbSxkYXRhKTsKICAgICAgICBpZihjaGFuZ2VkKXsKICAgICAgICAgIG1lcmdlZCsrOwogICAgICAgICAgbG9nKCdGSVgzNTogJytpdGVtLmxpY2Vuc2VQbGF0ZSsnIOKGkiBNRVJHRTogJytbCiAgICAgICAgICAgIHJlYWwoZGF0YS5mb3JnYWxtaSkmJiFyZWFsKGJlZm9yZS5mb3JnYWxtaSk/J0ZPUkdBTE1JJzonJywKICAgICAgICAgICAgcmVhbChkYXRhLnZlaGljbGVUeXBlKSYmIXJlYWwoYmVmb3JlLnZlaGljbGVUeXBlKT8nSsOBUk3FsFTDjVBVUyc6JycsCiAgICAgICAgICAgIHJlYWwoZGF0YS5ibG9ja0lkKSYmIXJlYWwoYmVmb3JlLmJsb2NrSWQpPydCTE9LSyc6JycsCiAgICAgICAgICAgIHJlYWwoZGF0YS5ibG9ja1ZlaGljbGVOdW1iZXIpJiYhcmVhbChiZWZvcmUuYmxvY2tWZWhpY2xlTnVtYmVyKT8nSsOBUk3FsCMnOicnCiAgICAgICAgICBdLmZpbHRlcihCb29sZWFuKS5qb2luKCcsICcpKTsKICAgICAgICB9CiAgICAgIH0KICAgICAgaWYobWVyZ2VkKXsKICAgICAgICB0cnl7IGlmKHR5cGVvZiBzYWZlUmVuZGVyQWxsPT09J2Z1bmN0aW9uJykgc2FmZVJlbmRlckFsbCgnRklYMzUgV2luTWVuZXRyZW5kJyk7IGVsc2UgaWYodHlwZW9mIHJlbmRlclZlaGljbGVzPT09J2Z1bmN0aW9uJykgcmVuZGVyVmVoaWNsZXMoKTsgfWNhdGNoKGUpe30KICAgICAgfQogICAgICBjb25zdCBzdD0kKCJyZWdpb25hbFJlYWx0aW1lU3RhdHVzIik7CiAgICAgIGlmKHN0KSBzdC50ZXh0Q29udGVudD0nRklYMzUgV2luTWVuZXRyZW5kOiAnK21lcmdlZCsnIGrDoXJtxbFow7Z6IGtlcsO8bHQgdmFsw7NkaSBleHBsaWNpdCBtZXrFkS4nOwogICAgICBsb2coJ0ZJWDM1OiBlbGxlbsWRcnrDtnR0IGrDoXJtxbF2ZWs9JytjaGVja2VkKycgfCDDumogbWV6xZFpbGxlc3p0w6lzPScrbWVyZ2VkKycgfCBrw7ZyZm9yZ8OzIGJhdGNoOiAnKyhiYXRjaC5sZW5ndGh8fDApKTsKICAgICAgcmV0dXJuIG1lcmdlZDsKICAgIH1jYXRjaChlKXsKICAgICAgbG9nKCdGSVgzNTogV2luTWVuZXRyZW5kIEbFkCBISUJBOiAnKyhlPy5tZXNzYWdlfHxlKSk7CiAgICAgIHJldHVybiAwOwogICAgfWZpbmFsbHl7IHJ1bm5pbmc9ZmFsc2U7IH0KICB9CgogIC8qIEVneWV0bGVuIGtpdsOhbGFzenRvdHQgasOhcm3FsSBjw6lsem90dCBsZWvDqXLDqXNlLiBOZW0gYSBsaXN0YSBoZWx5emV0ZSBkw7ZudGkgZWwsCiAgICAgaG9neSBtZWx5aWsgasOhcm3FsSBrYXAgYWRhdG90OiBhbWVseWlrZXQgYSBmZWxoYXN6bsOhbMOzIG1lZ255aXRqYSwgYXp0IGF6b25uYWwKICAgICBrw7xsw7ZuIGxla8OpcmrDvGsgw6lzIGEga8O2esO2cyB2w6lkZXR0IG1lcmdlLWVuIGtlcmVzenTDvGwgZnJpc3PDrXRqw7xrLiAqLwogIHdpbmRvdy5maXgzNUVucmljaFZlaGljbGU9YXN5bmMgZnVuY3Rpb24oaXRlbSl7CiAgICBpZighaXRlbSB8fCAhcmVhbChpdGVtLmxpY2Vuc2VQbGF0ZSkpIHJldHVybiBmYWxzZTsKICAgIHRyeXsKICAgICAgY29uc3QgZGF0YT1hd2FpdCBleGFjdFdpbihpdGVtLmxpY2Vuc2VQbGF0ZSxpdGVtLnJvdXRlSWR8fGl0ZW0ucm91dGVTaG9ydE5hbWV8fGl0ZW0ucm91dGV8fCcnKTsKICAgICAgaWYoIWRhdGEpIHJldHVybiBmYWxzZTsKICAgICAgY29uc3QgY2hhbmdlZD13aW5kb3cubWVyZ2VWZWhpY2xlRGF0YShpdGVtLGRhdGEpOwogICAgICBpZihjaGFuZ2VkKXsKICAgICAgICBsb2coJ0ZJWDM1OiAnK2l0ZW0ubGljZW5zZVBsYXRlKycg4oaSIEtJVsOBTEFTWlRPVFQgSsOBUk3FsCBNRVJHRTogJytbCiAgICAgICAgICByZWFsKGRhdGEuZm9yZ2FsbWkpPydGT1JHQUxNSSc6JycsCiAgICAgICAgICByZWFsKGRhdGEudmVoaWNsZVR5cGUpPydKw4FSTcWwVMONUFVTJzonJywKICAgICAgICAgIHJlYWwoZGF0YS5ibG9ja0lkKT8nQkxPS0snOicnLAogICAgICAgICAgcmVhbChkYXRhLmJsb2NrVmVoaWNsZU51bWJlcik/J0rDgVJNxbAjJzonJwogICAgICAgIF0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oJywgJykpOwogICAgICB9CiAgICAgIHJldHVybiBjaGFuZ2VkOwogICAgfWNhdGNoKGUpewogICAgICBsb2coJ0ZJWDM1OiAnK2l0ZW0ubGljZW5zZVBsYXRlKycg4oaSIGtpdsOhbGFzenRvdHQgasOhcm3FsSBISUJBOiAnKyhlPy5tZXNzYWdlfHxlKSk7CiAgICAgIHJldHVybiBmYWxzZTsKICAgIH0KICB9OwoKICB3aW5kb3cuZml4MzVFbnJpY2hDdXJyZW50PXJ1bjsKICB3aW5kb3cudXBkYXRlV2luUmVhbHRpbWU9cnVuOwoKICAvKiBNT0JJTCBTVEFCSUw6IGlQaG9uZS1vbiBuZW0gaW5kdWwgaMOhdHTDqXJiZW4gV2luTWVuZXRyZW5kLWvDtnJmb3Jnw7MuCiAgICAgQSBCS0sgdmFsw7NkaSBmZWVkIGJldMO2bHTDqXNlIMOpcyBhIFRyaXBVcGRhdGVzIGV0dMWRbCBmw7xnZ2V0bGVuLgogICAgIE1vYmlsb24gY3NhayBhIGZlbGhhc3puw6Fsw7Mgw6FsdGFsIG1lZ255aXRvdHQgasOhcm3FsSBjw6lsem90dCBsZWvDqXLDqXNlIGZ1dC4gKi8KICBpZih3aW5kb3cuaW5uZXJXaWR0aCA+IDcwMCl7CiAgICBsZXQgdHJpZXM9MDsKICAgIGNvbnN0IGJvb3Q9c2V0SW50ZXJ2YWwoKCk9PnsKICAgICAgdHJpZXMrKzsKICAgICAgaWYoQXJyYXkuaXNBcnJheSh3aW5kb3cudmVoaWNsZURhdGEpICYmIHdpbmRvdy52ZWhpY2xlRGF0YS5sZW5ndGgpewogICAgICAgIHJ1bigpOwogICAgICAgIGlmKHRyaWVzPjIwKSBjbGVhckludGVydmFsKGJvb3QpOwogICAgICB9ZWxzZSBpZih0cmllcz4zMCl7CiAgICAgICAgY2xlYXJJbnRlcnZhbChib290KTsKICAgICAgfQogICAgfSwxNTAwKTsKICAgIHNldEludGVydmFsKCgpPT57CiAgICAgIGlmKEFycmF5LmlzQXJyYXkod2luZG93LnZlaGljbGVEYXRhKSYmd2luZG93LnZlaGljbGVEYXRhLmxlbmd0aCkgcnVuKCk7CiAgICB9LDEyMDAwMCk7CiAgfSBlbHNlIHsKICAgIGxvZygnRklYMzY6IG1vYmlsIG3Ds2Qg4oCTIGF1dG9tYXRpa3VzIFdpbk1lbmV0cmVuZC1rw7ZyZm9yZ8OzIGtpa2FwY3NvbHZhOyBjw6lsem90dCBqw6FybcWxbGVrw6lyw6lzIG1hcmFkLicpOwogIH0KfSkoKTsKPC9zY3JpcHQ+Cgo8c2NyaXB0PgovKiBGSVgzOCDigJMgbmFwcGFsaS/DqWpzemFrYWkga2FwY3NvbMOzICovCihmdW5jdGlvbigpewogIGNvbnN0IEtFWT0nYXR0aWxhS296bGVrZWRlc0Rpc3BsYXlNb2RlJzsKICBmdW5jdGlvbiBhcHBseShtb2RlKXsKICAgIGNvbnN0IG5pZ2h0PW1vZGU9PT0nbmlnaHQnOwogICAgZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QudG9nZ2xlKCduaWdodC1tb2RlJyxuaWdodCk7CiAgICBjb25zdCBiPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlVG9nZ2xlJyk7CiAgICBpZihiKXtiLnRleHRDb250ZW50PW5pZ2h0Pyfwn4yZIMOJSlNaQUtBSSc6J+KYgO+4jyBOQVBQQUxJJztiLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJyxuaWdodD8ndHJ1ZSc6J2ZhbHNlJyk7fQogICAgdHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKEtFWSxuaWdodD8nbmlnaHQnOidkYXknKX1jYXRjaChlKXt9CiAgICBzZXRUaW1lb3V0KCgpPT57dHJ5e3dpbmRvdy5kaXNwYXRjaEV2ZW50KG5ldyBFdmVudCgncmVzaXplJykpO31jYXRjaChlKXt9fSw2MCk7CiAgfQogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCgpPT57CiAgICBsZXQgbW9kZT0nZGF5JzsKICAgIHRyeXttb2RlPWxvY2FsU3RvcmFnZS5nZXRJdGVtKEtFWSl8fCdkYXknfWNhdGNoKGUpe30KICAgIGFwcGx5KG1vZGUpOwogICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGVUb2dnbGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT57CiAgICAgIGFwcGx5KGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmNvbnRhaW5zKCduaWdodC1tb2RlJyk/J2RheSc6J25pZ2h0Jyk7CiAgICB9KTsKICB9KTsKfSkoKTsKPC9zY3JpcHQ+CjxzY3JpcHQ+Ci8qIEFUVElMQSBLw5ZaTEVLRUTDiVMg4oCTIE3DgVZQbHVzei9FTU1BIFJFQUxUSU1FIElOVEVHUsOBQ0nDkwogICBBIGLDtm5nw6lzesWRIG5lbSBrw7Z6dmV0bGVuw7xsIGjDrXZqYSBhIG1hdnBsdXN6Lmh1IEdyYXBoUUwtdC4KICAgQSAvYXBpL21hdi1yZWFsdGltZSBWZXJjZWwgRnVuY3Rpb24gdG92w6FiYsOtdGphIGEgdmFsw7NkaSBQT1NUIGvDqXLDqXN0LiAqLwooZnVuY3Rpb24oKXsKICBjb25zdCBNQVZfQVBJPScvYXBpL21hdi1yZWFsdGltZSc7CiAgY29uc3QgUVVFUlk9YHF1ZXJ5IFZlaGljbGVQb3NpdGlvbnMoJHN3TGF0OkZsb2F0ISwkc3dMb246RmxvYXQhLCRuZUxhdDpGbG9hdCEsJG5lTG9uOkZsb2F0ISl7CiAgICB2ZWhpY2xlUG9zaXRpb25zKHN3TGF0OiRzd0xhdCxzd0xvbjokc3dMb24sbmVMYXQ6JG5lTGF0LG5lTG9uOiRuZUxvbixtb2RlczpbUkFJTCxSQUlMX1JFUExBQ0VNRU5UX0JVUyxTVUJVUkJBTl9SQUlMV0FZLFRSQU1UUkFJTl0pewogICAgICB2ZWhpY2xlSWQgbGFiZWwgbGF0IGxvbiBoZWFkaW5nIGxhc3RVcGRhdGVkIHNwZWVkCiAgICAgIHRyaXAgeyBndGZzSWQgZG9tZXN0aWNSZXNUcmFpbk51bWJlciB9CiAgICAgIG5leHRTdG9wIHsgYXJyaXZhbERlbGF5IH0KICAgIH0KICB9YDsKICB3aW5kb3cuQVRUSWxhTWF2UmVhbHRpbWU9e2FwaTpNQVZfQVBJLHF1ZXJ5OlFVRVJZfTsKICBhc3luYyBmdW5jdGlvbiBsb2FkTWF2KCl7CiAgICBjb25zdCBzdD1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXR0aU1hdlJlYWx0aW1lU3RhdHVzJyk7CiAgICBjb25zdCBvdXQ9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F0dGlNYXZSZWFsdGltZVJvd3MnKTsKICAgIGlmKHN0KSBzdC50ZXh0Q29udGVudD0nTcOBVlBsdXN6OiBsZWvDqXLDqXPigKYnOwogICAgdHJ5ewogICAgICBjb25zdCByPWF3YWl0IGZldGNoKE1BVl9BUEkse21ldGhvZDonUE9TVCcsaGVhZGVyczp7J0NvbnRlbnQtVHlwZSc6J2FwcGxpY2F0aW9uL2pzb24nLCdBY2NlcHQnOidhcHBsaWNhdGlvbi9qc29uJ30sYm9keTpKU09OLnN0cmluZ2lmeSh7cXVlcnk6UVVFUlksdmFyaWFibGVzOntzd0xhdDo0NS43LHN3TG9uOjE2LjAsbmVMYXQ6NDguNixuZUxvbjoyMy4wfX0pfSk7CiAgICAgIGNvbnN0IGo9YXdhaXQgci5qc29uKCk7CiAgICAgIGlmKCFyLm9rIHx8IGouZXJyb3JzKSB0aHJvdyBuZXcgRXJyb3IoKGouZXJyb3JzJiZqLmVycm9yc1swXSYmai5lcnJvcnNbMF0ubWVzc2FnZSl8fCgnSFRUUCAnK3Iuc3RhdHVzKSk7CiAgICAgIGNvbnN0IGFycj1BcnJheS5pc0FycmF5KGo/LmRhdGE/LnZlaGljbGVQb3NpdGlvbnMpP2ouZGF0YS52ZWhpY2xlUG9zaXRpb25zOltdOwogICAgICBpZihzdCkgc3QudGV4dENvbnRlbnQ9J03DgVZQbHVzejogT0sgKCcrYXJyLmxlbmd0aCsnIGrDoXJtxbEpJzsKICAgICAgaWYob3V0KXsKICAgICAgICBvdXQuaW5uZXJIVE1MPWFyci5zbGljZSgwLDgwKS5tYXAodj0+ewogICAgICAgICAgY29uc3QgZGVsYXk9TnVtYmVyKHY/Lm5leHRTdG9wPy5hcnJpdmFsRGVsYXkpOwogICAgICAgICAgY29uc3QgZD1OdW1iZXIuaXNGaW5pdGUoZGVsYXkpPyhkZWxheT4wPygnKycrZGVsYXkrJyBtcCcpOlN0cmluZyhkZWxheSkrJyBtcCcpOidOSU5DUyBBREFUJzsKICAgICAgICAgIGNvbnN0IHRyPXY/LnRyaXA/LmRvbWVzdGljUmVzVHJhaW5OdW1iZXJ8fHY/LnRyaXA/Lmd0ZnNJZHx8J05JTkNTIEFEQVQnOwogICAgICAgICAgcmV0dXJuICc8ZGl2IGNsYXNzPSJhdHRpLW1hdi1yb3ciPjxiPicrZXNjKHY/LmxhYmVsfHx2Py52ZWhpY2xlSWR8fCdOSU5DUyBBREFUJykrJzwvYj4gwrcgJytlc2ModHIpKycgwrcgJytlc2Modj8ubGF0KSsnICwgJytlc2Modj8ubG9uKSsnIMK3IGvDqXPDqXM6ICcrZXNjKGQpKyc8L2Rpdj4nOwogICAgICAgIH0pLmpvaW4oJycpIHx8ICc8ZGl2Pk5JTkNTIEFEQVQ8L2Rpdj4nOwogICAgICB9CiAgICAgIHdpbmRvdy5BVFRJbGFNYXZWZWhpY2xlcz1hcnI7CiAgICAgIHRyeXtyZW5kZXJNYXZWZWhpY2xlc09uTWFwKGFycik7fWNhdGNoKGUpe30KICAgICAgdHJ5e3JlbmRlck1hdlZlaGljbGVDYXJkcyhhcnIpO31jYXRjaChlKXt9CiAgICAgIHJldHVybiBhcnI7CiAgICB9Y2F0Y2goZSl7CiAgICAgIGlmKHN0KSBzdC50ZXh0Q29udGVudD0nTcOBVlBsdXN6OiBISUJBIOKAkyAnKyhlPy5tZXNzYWdlfHxlKTsKICAgICAgaWYob3V0KSBvdXQuaW5uZXJIVE1MPSc8ZGl2Pk5JTkNTIEFEQVQ8L2Rpdj4nOwogICAgICByZXR1cm4gW107CiAgICB9CiAgfQogIGZ1bmN0aW9uIHJlbmRlck1hdlZlaGljbGVzT25NYXAoYXJyKXsKICAgIGlmKHR5cGVvZiBtYXA9PT0idW5kZWZpbmVkInx8IW1hcHx8IXdpbmRvdy5MKXJldHVybjsKICAgIGlmKCF3aW5kb3cuX19hdHRpbGFNYXZMYXllcikgd2luZG93Ll9fYXR0aWxhTWF2TGF5ZXI9d2luZG93LkwubGF5ZXJHcm91cCgpLmFkZFRvKG1hcCk7CiAgICBjb25zdCBsYXllcj13aW5kb3cuX19hdHRpbGFNYXZMYXllcjsKICAgIGxheWVyLmNsZWFyTGF5ZXJzKCk7CiAgICAoQXJyYXkuaXNBcnJheShhcnIpP2FycjpbXSkuZm9yRWFjaCh2PT57CiAgICAgIGNvbnN0IGxhdD1OdW1iZXIodj8ubGF0KSxsb249TnVtYmVyKHY/Lmxvbik7CiAgICAgIGlmKCFOdW1iZXIuaXNGaW5pdGUobGF0KXx8IU51bWJlci5pc0Zpbml0ZShsb24pKSByZXR1cm47CiAgICAgIGNvbnN0IGxhYmVsPXY/LmxhYmVsfHx2Py52ZWhpY2xlSWR8fCJNw4FWIjsKICAgICAgY29uc3QgdHJpcD12Py50cmlwPy5kb21lc3RpY1Jlc1RyYWluTnVtYmVyfHx2Py50cmlwPy5ndGZzSWR8fG51bGw7CiAgICAgIGNvbnN0IGRlbGF5UmF3PXY/Lm5leHRTdG9wPy5hcnJpdmFsRGVsYXk7CiAgICAgIGNvbnN0IGRlbGF5PWRlbGF5UmF3PT09bnVsbHx8ZGVsYXlSYXc9PT11bmRlZmluZWR8fGRlbGF5UmF3PT09IiI/bnVsbDpOdW1iZXIoZGVsYXlSYXcpOwogICAgICBjb25zdCBkZWxheVRleHQ9TnVtYmVyLmlzRmluaXRlKGRlbGF5KT8oZGVsYXk8MD8iU0lFVMOJUyAiK2RlbGF5KyIgbXAiOmRlbGF5PjA/IkvDiVPDiVMgKyIrZGVsYXkrIiBtcCI6IlBPTlRPUyAwIG1wIik6Ik5JTkNTIEFEQVQiOwogICAgICBjb25zdCBwb3B1cD0nPGRpdiBzdHlsZT0ibWluLXdpZHRoOjIzMHB4O2NvbG9yOiMxMDE4MjAiPjxiPk3DgVYgLyBWQUzDk1MgSsOBUk3FsDwvYj4nKwogICAgICAgICc8ZGl2PkrDgVJBVCAvIExBQkVMOiAnK2VzYyhsYWJlbCkrJzwvZGl2PicrCiAgICAgICAgJzxkaXY+TUVORVQ6ICcrZXNjKHRyaXB8fCJOSU5DUyBBREFUIikrJzwvZGl2PicrCiAgICAgICAgJzxkaXY+RUxUw4lSw4lTOiAnK2VzYyhkZWxheVRleHQpKyc8L2Rpdj4nKwogICAgICAgICc8ZGl2PkrDgVJNxbBUw41QVVM6IE5JTkNTIEFEQVQ8L2Rpdj48ZGl2PkFMQUNTT05ZUEFETMOTUzogTklOQ1MgQURBVDwvZGl2PicrCiAgICAgICAgJzxkaXY+Rk9SR0FMTUk6IE5JTkNTIEFEQVQ8L2Rpdj4nKwogICAgICAgICc8ZGl2PkdQUzogJytsYXQudG9GaXhlZCg2KSsiLCAiK2xvbi50b0ZpeGVkKDYpKyc8L2Rpdj48L2Rpdj4nOwogICAgICB3aW5kb3cuTC5jaXJjbGVNYXJrZXIoW2xhdCxsb25dLHtyYWRpdXM6Nyxjb2xvcjoiI2ZmZiIsd2VpZ2h0OjIsZmlsbENvbG9yOiIjYjA2Y2ZmIixmaWxsT3BhY2l0eTouOTV9KQogICAgICAgIC5iaW5kUG9wdXAocG9wdXAse21heFdpZHRoOjM2MH0pLmFkZFRvKGxheWVyKTsKICAgIH0pOwogIH0KICBmdW5jdGlvbiByZW5kZXJNYXZWZWhpY2xlQ2FyZHMoYXJyKXsKICAgIGNvbnN0IGxpc3Q9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoInZlaGljbGVMaXN0Iik7CiAgICBpZighbGlzdClyZXR1cm47CiAgICBsaXN0LnF1ZXJ5U2VsZWN0b3JBbGwoIi5hdHRpTWF2VmVoaWNsZUNhcmQiKS5mb3JFYWNoKGU9PmUucmVtb3ZlKCkpOwogICAgKEFycmF5LmlzQXJyYXkoYXJyKT9hcnI6W10pLnNsaWNlKDAsMTAwKS5mb3JFYWNoKHY9PnsKICAgICAgY29uc3QgbGF0PU51bWJlcih2Py5sYXQpLGxvbj1OdW1iZXIodj8ubG9uKTsKICAgICAgaWYoIU51bWJlci5pc0Zpbml0ZShsYXQpfHwhTnVtYmVyLmlzRmluaXRlKGxvbikpcmV0dXJuOwogICAgICBjb25zdCBsYWJlbD12Py5sYWJlbHx8dj8udmVoaWNsZUlkfHwiTcOBViI7CiAgICAgIGNvbnN0IHRyaXA9dj8udHJpcD8uZG9tZXN0aWNSZXNUcmFpbk51bWJlcnx8dj8udHJpcD8uZ3Rmc0lkfHxudWxsOwogICAgICBjb25zdCByYXc9dj8ubmV4dFN0b3A/LmFycml2YWxEZWxheTsKICAgICAgY29uc3QgZGVsYXk9cmF3PT09bnVsbHx8cmF3PT09dW5kZWZpbmVkfHxyYXc9PT0iIj9udWxsOk51bWJlcihyYXcpOwogICAgICBjb25zdCBkZWxheVRleHQ9TnVtYmVyLmlzRmluaXRlKGRlbGF5KT8oZGVsYXk8MD8iU0lFVMOJUyAiK2RlbGF5KyIgbXAiOmRlbGF5PjA/IkvDiVPDiVMgKyIrZGVsYXkrIiBtcCI6IlBPTlRPUyAwIG1wIik6Ik5JTkNTIEFEQVQiOwogICAgICBjb25zdCBjYXJkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImRpdiIpOwogICAgICBjYXJkLmNsYXNzTmFtZT0idmVoaWNsZUNhcmQgYXR0aU1hdlZlaGljbGVDYXJkIjsKICAgICAgY2FyZC5zdHlsZS5ib3JkZXJDb2xvcj0iIzhiNjFiNSI7CiAgICAgIGNhcmQuaW5uZXJIVE1MPSc8ZGl2IGNsYXNzPSJ2ZWhpY2xlVG9wIj48ZGl2IGNsYXNzPSJ2ZWhpY2xlVGl0bGUiPvCfmoYgJytlc2MobGFiZWwpKyc8L2Rpdj48ZGl2IGNsYXNzPSJzb3VyY2VUYWciPk3DgVYgUkVBTFRJTUU8L2Rpdj48L2Rpdj4nKwogICAgICAgICc8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+SsOBUkFUIC8gTEFCRUw8L2I+PHNwYW4+Jytlc2MobGFiZWwpKyc8L3NwYW4+PC9kaXY+JysKICAgICAgICAnPGRpdiBjbGFzcz0iZmllbGQiPjxiPkVMVMOJUsOJUzwvYj48c3Bhbj4nK2VzYyhkZWxheVRleHQpKyc8L3NwYW4+PC9kaXY+JysKICAgICAgICAnPGRpdiBjbGFzcz0iZmllbGQiPjxiPkrDgVJNxbBUw41QVVM8L2I+PHNwYW4+TklOQ1MgQURBVDwvc3Bhbj48L2Rpdj4nKwogICAgICAgICc8ZGl2IGNsYXNzPSJmaWVsZCI+PGI+QUxBQ1NPTllQQURMw5NTPC9iPjxzcGFuPk5JTkNTIEFEQVQ8L3NwYW4+PC9kaXY+JysKICAgICAgICAnPGRpdiBjbGFzcz0iZmllbGQiPjxiPlJFTkRTWsOBTTwvYj48c3Bhbj5OSU5DUyBBREFUPC9zcGFuPjwvZGl2PicrCiAgICAgICAgJzxkaXYgY2xhc3M9ImZpZWxkIj48Yj5GT1JHQUxNSTwvYj48c3Bhbj5OSU5DUyBBREFUPC9zcGFuPjwvZGl2PicrCiAgICAgICAgJzxkaXYgY2xhc3M9ImZpZWxkIj48Yj5UUklQIC8gTUVORVQ8L2I+PHNwYW4+Jytlc2ModHJpcHx8Ik5JTkNTIEFEQVQiKSsnPC9zcGFuPjwvZGl2PicrCiAgICAgICAgJzxkaXYgY2xhc3M9ImZpZWxkIj48Yj5HUFM8L2I+PHNwYW4+JytsYXQudG9GaXhlZCg2KSsiLCAiK2xvbi50b0ZpeGVkKDYpKyc8L3NwYW4+PC9kaXY+JzsKICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsKCk9Pnt0cnl7bWFwLnNldFZpZXcoW2xhdCxsb25dLE1hdGgubWF4KG1hcC5nZXRab29tKCksMTQpKTtpZih3aW5kb3cuX19hdHRpbGFNYXZMYXllcil3aW5kb3cuX19hdHRpbGFNYXZMYXllci5lYWNoTGF5ZXIobT0+e2lmKG0uZ2V0TGF0TG5nJiZtLmdldExhdExuZygpLmxhdD09PWxhdCYmbS5nZXRMYXRMbmcoKS5sbmc9PT1sb24pbS5vcGVuUG9wdXAoKTt9KTt9Y2F0Y2goZSl7fX0pOwogICAgICBsaXN0LmFwcGVuZENoaWxkKGNhcmQpOwogICAgfSk7CiAgfQogIGZ1bmN0aW9uIGVzYyh4KXtyZXR1cm4gU3RyaW5nKHg/PycnKS5yZXBsYWNlKC9bJjw+IiddL2csbT0+KHsnJic6JyZhbXA7JywnPCc6JyZsdDsnLCc+JzonJmd0OycsJyInOicmcXVvdDsnLCInIjonJiMzOTsnfVttXSkpO30KICBmdW5jdGlvbiBtb3VudCgpewogICAgaWYoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F0dGlNYXZSZWFsdGltZVBhbmVsJykpIHJldHVybjsKICAgIGNvbnN0IGhvc3Q9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc2VjdGlvbicpOwogICAgaG9zdC5pZD0nYXR0aU1hdlJlYWx0aW1lUGFuZWwnOwogICAgaG9zdC5zdHlsZS5jc3NUZXh0PSdtYXJnaW46MTJweCAwO3BhZGRpbmc6MTJweDtib3JkZXI6MXB4IHNvbGlkIHJnYmEoMTUwLDE1MCwxNTAsLjM1KTtib3JkZXItcmFkaXVzOjEycHg7YmFja2dyb3VuZDpyZ2JhKDIwLDIwLDIwLC4wNiknOwogICAgaG9zdC5pbm5lckhUTUw9JzxkaXYgc3R5bGU9ImZvbnQtd2VpZ2h0OjgwMDtmb250LXNpemU6MThweCI+8J+ahiBNw4FWUGx1c3ogLyBFTU1BIOKAkyBWQUzDk1MgSURFSsWwIErDgVJNxbBWRUs8L2Rpdj48ZGl2IGlkPSJhdHRpTWF2UmVhbHRpbWVTdGF0dXMiIHN0eWxlPSJtYXJnaW46NnB4IDAiPk3DgVZQbHVzejogdsOhcmFrb3rDoXPigKY8L2Rpdj48YnV0dG9uIGlkPSJhdHRpTWF2UmVhbHRpbWVCdG4iIHR5cGU9ImJ1dHRvbiIgc3R5bGU9InBhZGRpbmc6N3B4IDEycHg7Ym9yZGVyLXJhZGl1czo4cHgiPk3DgVYgRlJJU1PDjVTDiVM8L2J1dHRvbj48ZGl2IGlkPSJhdHRpTWF2UmVhbHRpbWVSb3dzIiBzdHlsZT0ibWFyZ2luLXRvcDo4cHg7bWF4LWhlaWdodDozNjBweDtvdmVyZmxvdzphdXRvO2ZvbnQtc2l6ZToxM3B4Ij48L2Rpdj4nOwogICAgY29uc3QgY2FuZGlkYXRlcz1bJ3JlZ2lvbmFsUmVhbHRpbWVTdGF0dXMnLCd2ZWhpY2xlUGFuZWwnLCd2ZWhpY2xlQ2FyZHMnLCdtYXAnXTsKICAgIGxldCB0YXJnZXQ9bnVsbDsKICAgIGZvcihjb25zdCBpZCBvZiBjYW5kaWRhdGVzKXtjb25zdCBlPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtpZihlKXt0YXJnZXQ9ZTticmVhazt9fQogICAgKHRhcmdldHx8ZG9jdW1lbnQuYm9keSkucGFyZW50Tm9kZT8uaW5zZXJ0QmVmb3JlKGhvc3QsdGFyZ2V0fHxkb2N1bWVudC5ib2R5LmZpcnN0Q2hpbGQpOwogICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F0dGlNYXZSZWFsdGltZUJ0bicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsbG9hZE1hdik7CiAgICBsb2FkTWF2KCk7CiAgfQogIGlmKGRvY3VtZW50LnJlYWR5U3RhdGU9PT0nbG9hZGluZycpIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLG1vdW50KTsgZWxzZSBtb3VudCgpOwogIHdpbmRvdy5sb2FkTWF2UmVhbHRpbWU9bG9hZE1hdjsKICB3aW5kb3cucmVuZGVyTWF2VmVoaWNsZUNhcmRzPXJlbmRlck1hdlZlaGljbGVDYXJkczsKfSkoKTsKPC9zY3JpcHQ+CjxzY3JpcHQ+CihmdW5jdGlvbigpewogIGNvbnN0IENMRUFOMl9NQVJLRVIgPSAiQVRUSUxBIFRBS0FSw41Uw4FTIDIg4oCTIEJLSyBBREFUw5pUIEVMTEVOxZBSWsOJUyI7CiAgZnVuY3Rpb24gY2xlYW4yTG9nKG1zZyl7IHRyeXsgaWYodHlwZW9mIHdpbmRvdy5sb2dMaW5lPT09J2Z1bmN0aW9uJykgd2luZG93LmxvZ0xpbmUoIlRBS0FSw41Uw4FTIDI6ICIrbXNnKTsgZWxzZSBjb25zb2xlLmxvZygiVEFLQVLDjVTDgVMgMjogIittc2cpOyB9Y2F0Y2goZSl7IGNvbnNvbGUubG9nKCJUQUtBUsONVMOBUyAyOiAiK21zZyk7IH0gfQogIGZ1bmN0aW9uIGNsZWFuMktleURpYWcoKXsKICAgIGxldCBpbnB1dD0iIiwgc3RvcmVkPSIiLCBhY3RpdmU9IiI7CiAgICB0cnl7IGlucHV0PShkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXBpS2V5Jyk/LnZhbHVlfHwnJykudHJpbSgpOyB9Y2F0Y2goZSl7fQogICAgdHJ5eyBzdG9yZWQ9bG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2F0dGlsYV9ia2tfYXBpX2tleScpfHwnJzsgfWNhdGNoKGUpe30KICAgIHRyeXsgYWN0aXZlPSh0eXBlb2YgZ2V0S2V5PT09J2Z1bmN0aW9uJz9nZXRLZXkoKTonJykudHJpbSgpOyB9Y2F0Y2goZSl7fQogICAgY2xlYW4yTG9nKCJLVUxDUyBESUFHOiBtZXrFkT0iKyhpbnB1dD8nSUdFTic6J05FTScpKyIgKCIraW5wdXQubGVuZ3RoKyIpIHwgbG9jYWxTdG9yYWdlPSIrKHN0b3JlZD8nSUdFTic6J05FTScpKyIgKCIrc3RvcmVkLmxlbmd0aCsiKSB8IGdldEtleT0iKyhhY3RpdmU/J0lHRU4nOidORU0nKSsiICgiK2FjdGl2ZS5sZW5ndGgrIikgfCBtZXrFkT1sb2NhbFN0b3JhZ2U9IisoaW5wdXQ9PT1zdG9yZWQ/J0lHRU4nOidORU0nKSk7CiAgfQogIGZ1bmN0aW9uIGNsZWFuMkJvb3QoKXsKICAgIGNsZWFuMkxvZyhDTEVBTjJfTUFSS0VSKTsKICAgIGNsZWFuMkxvZygiRlVUw5MgRsOBSkwgRUxMRU7FkFJaw4lTOiBUQUtBUsONVMOBUyAyIGFrdMOtdi4iKTsKICAgIGNsZWFuMktleURpYWcoKTsKICB9CiAgaWYoZG9jdW1lbnQucmVhZHlTdGF0ZT09PSdsb2FkaW5nJykgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsY2xlYW4yQm9vdCx7b25jZTp0cnVlfSk7IGVsc2UgY2xlYW4yQm9vdCgpOwogIHdpbmRvdy5fX0FUVElMQV9UQUtBUklUQVNfMl9fPXRydWU7CiAgd2luZG93Ll9fQVRUSUxBX1RBS0FSSVRBU18yX0tFWURJQUdfXz1jbGVhbjJLZXlEaWFnOwp9KSgpOwo8L3NjcmlwdD4KCjxzY3JpcHQ+Ci8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQogICBUQUtBUsONVMOBUyAzIOKAkyBCS0sgVkFMw5NESSBIVFRQLUvDiVLDiVMgRElBR05PU1pUSUtBCiAgIE5lbSDDrXJqYSBraSBheiBBUEkta3VsY3Mgw6lydMOpa8OpdC4KICAgQSBiw7ZuZ8Opc3rFkSDDoWx0YWwgdMOpbnlsZWdlc2VuIGVsa8O8bGTDtnR0IGdvLmJray5odSBrw6lyw6lzdCBmaWd5ZWxpLgogICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KKGZ1bmN0aW9uKCl7CiAgY29uc3QgTUFSS0VSPSdBVFRJTEEgVEFLQVLDjVTDgVMgMyArIDQg4oCTIEJLSyBWQUzDk0RJIEhUVFAvQVVUSCBFTExFTsWQUlrDiVMnOwogIGNvbnN0IHNlZW49bmV3IFdlYWtTZXQoKTsKICBmdW5jdGlvbiB0bG9nKG1zZyl7CiAgICB0cnl7CiAgICAgIGlmKHR5cGVvZiB3aW5kb3cubG9nTGluZT09PSdmdW5jdGlvbicpIHdpbmRvdy5sb2dMaW5lKCdUQUtBUsONVMOBUyAzOiAnK21zZyk7CiAgICAgIGVsc2UgY29uc29sZS5sb2coJ1RBS0FSw41Uw4FTIDM6ICcrbXNnKTsKICAgIH1jYXRjaChlKXtjb25zb2xlLmxvZygnVEFLQVLDjVTDgVMgMzogJyttc2cpO30KICB9CiAgZnVuY3Rpb24gc2FmZVVybChyYXcpewogICAgdHJ5ewogICAgICBjb25zdCB1PW5ldyBVUkwoU3RyaW5nKHJhdyksd2luZG93LmxvY2F0aW9uLmhyZWYpOwogICAgICBjb25zdCBob3N0PXUuaG9zdDsKICAgICAgY29uc3QgcGF0aD11LnBhdGhuYW1lOwogICAgICBjb25zdCBwYXJhbXM9Wy4uLnUuc2VhcmNoUGFyYW1zLmtleXMoKV07CiAgICAgIGNvbnN0IGhhc0tleT11LnNlYXJjaFBhcmFtcy5oYXMoJ2tleScpOwogICAgICBjb25zdCBrZXk9dS5zZWFyY2hQYXJhbXMuZ2V0KCdrZXknKXx8Jyc7CiAgICAgIGlmKGhhc0tleSkgdS5zZWFyY2hQYXJhbXMuc2V0KCdrZXknLCdbUkVEQUNURUQgJytrZXkubGVuZ3RoKycga2FyYWt0ZXJdJyk7CiAgICAgIHJldHVybiB7aG9zdCxwYXRoLHBhcmFtcyxoYXNLZXksa2V5TGVuZ3RoOmtleS5sZW5ndGgsdXJsOnUudG9TdHJpbmcoKX07CiAgICB9Y2F0Y2goZSl7cmV0dXJuIHtob3N0Oic/JyxwYXRoOic/JyxwYXJhbXM6W10saGFzS2V5OmZhbHNlLGtleUxlbmd0aDowLHVybDonSU5WQUxJRCBVUkwnfTt9CiAgfQogIGZ1bmN0aW9uIHJlc3BvbnNlTG9nKGluZm8scmVzKXsKICAgIHRyeXsKICAgICAgY29uc3QgY3Q9U3RyaW5nKHJlcy5oZWFkZXJzLmdldCgnY29udGVudC10eXBlJyl8fCcnKS50b0xvd2VyQ2FzZSgpfHwnTklOQ1MnOwogICAgICB0bG9nKGluZm8ubGFiZWwrJyBWw4FMQVNaOiBIVFRQICcrcmVzLnN0YXR1cysnIHwgJytjdCsnIHwgb2s9JysocmVzLm9rPydJR0VOJzonTkVNJykpOwogICAgfWNhdGNoKGUpe30KICB9CiAgY29uc3QgbmF0aXZlRmV0Y2g9d2luZG93LmZldGNoOwogIGlmKCFuYXRpdmVGZXRjaCB8fCBuYXRpdmVGZXRjaC5fX0FUVElsYUNsZWFuM1dyYXBwZWQpIHJldHVybjsKICBhc3luYyBmdW5jdGlvbiB3cmFwcGVkRmV0Y2goaW5wdXQsaW5pdCl7CiAgICBsZXQgcmF3PScnOwogICAgdHJ5e3Jhdz10eXBlb2YgaW5wdXQ9PT0nc3RyaW5nJz9pbnB1dDooaW5wdXQmJmlucHV0LnVybCl8fCcnO31jYXRjaChlKXt9CiAgICBjb25zdCBpbmZvPXNhZmVVcmwocmF3KTsKICAgIGNvbnN0IGlzQmtrPWluZm8uaG9zdD09PSdnby5ia2suaHUnOwogICAgbGV0IGxhYmVsPSdCS0snOwogICAgaWYoaW5mby5wYXRoLmluY2x1ZGVzKCdWZWhpY2xlUG9zaXRpb25zJykpIGxhYmVsPSdWZWhpY2xlUG9zaXRpb25zJzsKICAgIGVsc2UgaWYoaW5mby5wYXRoLmluY2x1ZGVzKCdUcmlwVXBkYXRlcycpKSBsYWJlbD0nVHJpcFVwZGF0ZXMnOwogICAgZWxzZSBpZihpbmZvLnBhdGguaW5jbHVkZXMoJ3ZlaGljbGVzLWZvci1sb2NhdGlvbicpKSBsYWJlbD0nRlVUw4FSJzsKICAgIGVsc2UgaWYoaW5mby5wYXRoLmluY2x1ZGVzKCd2ZWhpY2xlcy1mb3Itcm91dGUnKSkgbGFiZWw9J0ZVVMOBUi1Kw4FSQVQnOwogICAgaWYoaXNCa2spewogICAgICB0bG9nKGxhYmVsKycgS8OJUsOJUzogaG9zdD0nK2luZm8uaG9zdCsnIHwgcGF0aD0nK2luZm8ucGF0aCsnIHwga2V5UGFyYW09JysoaW5mby5oYXNLZXk/J0lHRU4nOidORU0nKSsnIHwga2V5TGVuZ3RoPScraW5mby5rZXlMZW5ndGgrJyB8IHF1ZXJ5PScraW5mby5wYXJhbXMuam9pbignLCcpKTsKICAgIH0KICAgIHRyeXsKICAgICAgY29uc3QgcmVzPWF3YWl0IG5hdGl2ZUZldGNoLmFwcGx5KHRoaXMsYXJndW1lbnRzKTsKICAgICAgaWYoaXNCa2spIHJlc3BvbnNlTG9nKHtsYWJlbH0scmVzKTsKICAgICAgcmV0dXJuIHJlczsKICAgIH1jYXRjaChlKXsKICAgICAgaWYoaXNCa2spIHRsb2cobGFiZWwrJyBLw4lSw4lTIEhJQkE6ICcrKGU/Lm1lc3NhZ2V8fGUpKTsKICAgICAgdGhyb3cgZTsKICAgIH0KICB9CiAgd3JhcHBlZEZldGNoLl9fQVRUSWxhQ2xlYW4zV3JhcHBlZD10cnVlOwogIHdpbmRvdy5mZXRjaD13cmFwcGVkRmV0Y2g7CiAgdGxvZyhNQVJLRVIpOwogIHRyeXsKICAgIGNvbnN0IGtleT10eXBlb2YgZ2V0S2V5PT09J2Z1bmN0aW9uJz9nZXRLZXkoKTonJzsKICAgIHRsb2coJ0FLVMONViBLVUxDUzogJysoa2V5PydJR0VOICgnK2tleS5sZW5ndGgrJyBrYXJha3RlciknOidORU0nKSk7CiAgfWNhdGNoKGUpe3Rsb2coJ0FLVMONViBLVUxDUzogRElBRyBISUJBJyk7fQogIHdpbmRvdy5fX0FUVElMQV9UQUtBUklUQVNfM19fPXRydWU7Cn0pKCk7Cjwvc2NyaXB0Pgo8c2NyaXB0PgovKiBUQUtBUsONVMOBUyAzIOKAkyBMZWFmbGV0IHLDqXRlZ2VsbGVuxZFyesOpcyBqYXbDrXTDoXNhICovCihmdW5jdGlvbigpewogIGZ1bmN0aW9uIHRsb2cobXNnKXt0cnl7aWYodHlwZW9mIHdpbmRvdy5sb2dMaW5lPT09J2Z1bmN0aW9uJyl3aW5kb3cubG9nTGluZSgnVEFLQVLDjVTDgVMgMzogJyttc2cpO2Vsc2UgY29uc29sZS5sb2coJ1RBS0FSw41Uw4FTIDM6ICcrbXNnKTt9Y2F0Y2goZSl7fX0KICBmdW5jdGlvbiBmaXhNYXAoKXsKICAgIHRyeXsKICAgICAgY29uc3QgbT13aW5kb3cubWFwOwogICAgICBpZighbSl7dGxvZygnVMOJUkvDiVA6IHdpbmRvdy5tYXAgbcOpZyBuaW5jcyBrw6lzei4nKTtyZXR1cm47fQogICAgICBpZih0eXBlb2YgbS5lYWNoTGF5ZXIhPT0nZnVuY3Rpb24nKXsKICAgICAgICB0bG9nKCdUw4lSS8OJUDogd2luZG93Lm1hcCBuZW0gTGVhZmxldCBNYXAgcMOpbGTDoW55OyBPU00gYXV0b21hdGlrdXMgZWxsZW7FkXJ6w6lzIGtpaGFneXZhLicpOwogICAgICAgIHJldHVybjsKICAgICAgfQogICAgICBsZXQgaGFzVGlsZT1mYWxzZTsKICAgICAgbS5lYWNoTGF5ZXIobGF5ZXI9PntpZih0eXBlb2YgTCE9PSd1bmRlZmluZWQnICYmIGxheWVyIGluc3RhbmNlb2YgTC5UaWxlTGF5ZXIpIGhhc1RpbGU9dHJ1ZTt9KTsKICAgICAgaWYoIWhhc1RpbGUgJiYgdHlwZW9mIEwhPT0ndW5kZWZpbmVkJyl7CiAgICAgICAgTC50aWxlTGF5ZXIoJ2h0dHBzOi8ve3N9LnRpbGUub3BlbnN0cmVldG1hcC5vcmcve3p9L3t4fS97eX0ucG5nJyx7bWF4Wm9vbToxOSxhdHRyaWJ1dGlvbjonwqkgT3BlblN0cmVldE1hcCd9KS5hZGRUbyhtKTsKICAgICAgICB0bG9nKCdPcGVuU3RyZWV0TWFwIHTDqXJrw6lwcsOpdGVnIE9LLicpOwogICAgICB9ZWxzZSB0bG9nKCdPcGVuU3RyZWV0TWFwIHTDqXJrw6lwcsOpdGVnOiAnKyhoYXNUaWxlPydtw6FyIGplbGVuIHZhbic6J0xlYWZsZXQgbmVtIMOpcmhldMWRIGVsJykpOwogICAgfWNhdGNoKGUpe3Rsb2coJ09wZW5TdHJlZXRNYXAgcsOpdGVnIEhJQkE6ICcrKGU/Lm1lc3NhZ2V8fGUpKTt9CiAgfQogIGlmKGRvY3VtZW50LnJlYWR5U3RhdGU9PT0nbG9hZGluZycpIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCgpPT5zZXRUaW1lb3V0KGZpeE1hcCwzMDApLHtvbmNlOnRydWV9KTsKICBlbHNlIHNldFRpbWVvdXQoZml4TWFwLDMwMCk7CiAgd2luZG93Ll9fQVRUSUxBX1RBS0FSSVRBU18zX01BUF9fPWZpeE1hcDsKfSkoKTsKPC9zY3JpcHQ+Cgo8c2NyaXB0PgovKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09CiAgIEFUVElMQSBUQUtBUsONVMOBUyA0IOKAkyBCS0sgQVVUSCBLRVJFU1pURUxMRU7FkFJaw4lTCiAgIEEga3VsY3Mgw6lydMOpa8OpdCBTT0hBIG5lbSDDrXJqdWsga2kuCiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi8KKGZ1bmN0aW9uKCl7CiAgY29uc3QgVDQ9J1RBS0FSw41Uw4FTIDQnOwogIGZ1bmN0aW9uIHQ0bG9nKG1zZyl7CiAgICB0cnl7IGlmKHR5cGVvZiBsb2dMaW5lPT09J2Z1bmN0aW9uJykgbG9nTGluZShUNCsnOiAnK21zZyk7IGVsc2UgY29uc29sZS5sb2coVDQrJzogJyttc2cpOyB9Y2F0Y2goZSl7IGNvbnNvbGUubG9nKFQ0Kyc6ICcrbXNnKTsgfQogIH0KICBmdW5jdGlvbiBhY3RpdmVLZXkoKXsgdHJ5e3JldHVybiAodHlwZW9mIGdldEtleT09PSdmdW5jdGlvbic/Z2V0S2V5KCk6JycpLnRyaW0oKTt9Y2F0Y2goZSl7cmV0dXJuICcnO30gfQogIGZ1bmN0aW9uIHNhZmVVcmwocmF3KXsKICAgIHRyeXsKICAgICAgY29uc3QgdT1uZXcgVVJMKHJhdyxsb2NhdGlvbi5ocmVmKTsKICAgICAgY29uc3Qga2V5PWFjdGl2ZUtleSgpOwogICAgICBpZihrZXkpIHUuc2VhcmNoUGFyYW1zLnNldCgna2V5JyxrZXkpOwogICAgICByZXR1cm4gdTsKICAgIH1jYXRjaChlKXsgcmV0dXJuIG51bGw7IH0KICB9CiAgZnVuY3Rpb24ga2V5U2hhcGUoKXsKICAgIGNvbnN0IGs9YWN0aXZlS2V5KCk7CiAgICBjb25zdCBjaGFycz1bLi4ua107CiAgICBjb25zdCBiYWQ9W107CiAgICBjaGFycy5mb3JFYWNoKChjLGkpPT57IGlmKC9ccy8udGVzdChjKSkgYmFkLnB1c2goJ3doaXRlc3BhY2VAJytpKTsgaWYoYy5jaGFyQ29kZUF0KDApPDMyfHxjLmNoYXJDb2RlQXQoMCk9PT0xMjcpIGJhZC5wdXNoKCdjb250cm9sQCcraSk7IH0pOwogICAgY29uc3Qgc3BlY2lhbD0oay5tYXRjaCgvWz0mPyUrI10vZyl8fFtdKS5qb2luKCcnKTsKICAgIHQ0bG9nKCdLVUxDUyBBTEFLOiBqZWxlbmzDqXQ9Jysoaz8nSUdFTic6J05FTScpKycgfCBob3Nzej0nK2subGVuZ3RoKycgfCBBU0NJST0nKyhjaGFycy5ldmVyeShjPT5jLmNoYXJDb2RlQXQoMCk8PTEyNyk/J0lHRU4nOidORU0nKSsnIHwgd2hpdGVzcGFjZT0nKyhiYWQuc29tZSh4PT54LnN0YXJ0c1dpdGgoJ3doaXRlc3BhY2UnKSk/J1ZBTic6J05JTkNTJykrJyB8IHZlesOpcmzFkT0nKyhiYWQuc29tZSh4PT54LnN0YXJ0c1dpdGgoJ2NvbnRyb2wnKSk/J1ZBTic6J05JTkNTJykrJyB8IHNwZWNpw6FsaXM9Jysoc3BlY2lhbHx8J05JTkNTJykpOwogIH0KICBhc3luYyBmdW5jdGlvbiBwcm9iZShuYW1lLCByYXdVcmwsIGJpbmFyeUV4cGVjdGVkKXsKICAgIGNvbnN0IHU9c2FmZVVybChyYXdVcmwpOwogICAgaWYoIXUpeyB0NGxvZyhuYW1lKycgS8OJUsOJUzogVVJMLUhJQkEnKTsgcmV0dXJuOyB9CiAgICBjb25zdCBrZXk9dS5zZWFyY2hQYXJhbXMuZ2V0KCdrZXknKXx8Jyc7CiAgICB0NGxvZyhuYW1lKycgS8OJUsOJUzogaG9zdD0nK3UuaG9zdCsnIHwgcGF0aD0nK3UucGF0aG5hbWUrJyB8IGtleVBhcmFtPScrKGtleT8nSUdFTic6J05FTScpKycgfCBrZXlMZW5ndGg9JytrZXkubGVuZ3RoKycgfCBxdWVyeT0nK1suLi51LnNlYXJjaFBhcmFtcy5rZXlzKCldLmpvaW4oJywnKSk7CiAgICB0cnl7CiAgICAgIGNvbnN0IHI9YXdhaXQgZmV0Y2godS50b1N0cmluZygpLHtjYWNoZTonbm8tc3RvcmUnLGhlYWRlcnM6eydBY2NlcHQnOmJpbmFyeUV4cGVjdGVkPydhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW0sIGFwcGxpY2F0aW9uL3gtcHJvdG9idWYsICovKic6J2FwcGxpY2F0aW9uL2pzb24sIHRleHQvcGxhaW4sICovKid9fSk7CiAgICAgIGNvbnN0IGN0PVN0cmluZyhyLmhlYWRlcnMuZ2V0KCdjb250ZW50LXR5cGUnKXx8JycpLnRvTG93ZXJDYXNlKCk7CiAgICAgIGNvbnN0IGI9YXdhaXQgci5hcnJheUJ1ZmZlcigpOwogICAgICBsZXQgcHJldmlldz0nJzsKICAgICAgdHJ5e3ByZXZpZXc9bmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGIuc2xpY2UoMCwzMDApKS5yZXBsYWNlKC9ccysvZywnICcpLnNsaWNlKDAsMTgwKTt9Y2F0Y2goZSl7fQogICAgICB0NGxvZyhuYW1lKycgVsOBTEFTWjogSFRUUCAnK3Iuc3RhdHVzKycgfCAnK2N0KycgfCBieXRlcz0nK2IuYnl0ZUxlbmd0aCsnIHwgb2s9Jysoci5vaz8nSUdFTic6J05FTScpKyhwcmV2aWV3PycgfCB0ZXh0PScrcHJldmlldzonJykpOwogICAgfWNhdGNoKGUpeyB0NGxvZyhuYW1lKycgVsOBTEFTWjogRkVUQ0ggSElCQSB8ICcrU3RyaW5nKGUmJmUubWVzc2FnZXx8ZSkpOyB9CiAgfQogIGFzeW5jIGZ1bmN0aW9uIHJ1blQ0KCl7CiAgICB0NGxvZygnQVRUSUxBIFRBS0FSw41Uw4FTIDQg4oCTIEJLSyBBVVRIIEtFUkVTWlRFTExFTsWQUlrDiVMnKTsKICAgIGtleVNoYXBlKCk7CiAgICBjb25zdCBrPWFjdGl2ZUtleSgpOwogICAgaWYoIWspe3Q0bG9nKCdOSU5DUyBBS1TDjVYgS1VMQ1Mg4oCTIHRlc3p0ZWsga2loYWd5dmEuJyk7IHJldHVybjt9CiAgICBjb25zdCBiYXNlPSdodHRwczovL2dvLmJray5odSc7CiAgICBhd2FpdCBwcm9iZSgnVmVoaWNsZVBvc2l0aW9ucy5wYicsYmFzZSsnL2FwaS9xdWVyeS92MS93cy9ndGZzLXJ0L2Z1bGwvVmVoaWNsZVBvc2l0aW9ucy5wYicsdHJ1ZSk7CiAgICBhd2FpdCBwcm9iZSgnVHJpcFVwZGF0ZXMucGInLGJhc2UrJy9hcGkvcXVlcnkvdjEvd3MvZ3Rmcy1ydC9mdWxsL1RyaXBVcGRhdGVzLnBiJyx0cnVlKTsKICAgIGF3YWl0IHByb2JlKCdBbGVydHMucGInLGJhc2UrJy9hcGkvcXVlcnkvdjEvd3MvZ3Rmcy1ydC9mdWxsL0FsZXJ0cy5wYicsdHJ1ZSk7CiAgICBhd2FpdCBwcm9iZSgnRlVUw4FSLW1pbicsYmFzZSsnL2FwaS9xdWVyeS92MS93cy9vdHAvYXBpL3doZXJlL3ZlaGljbGVzLWZvci1sb2NhdGlvbi5qc29uP3ZlcnNpb249MyZhcHBWZXJzaW9uPUF0dGlsYUtvemxla2VkZXMtVmFkYXN6JmxhdD00Ny40OTc5Jmxvbj0xOS4wNDAyJmxhdFNwYW49MC4wMiZsb25TcGFuPTAuMDImaW5jbHVkZVJlZmVyZW5jZXM9dHJ1ZScsZmFsc2UpOwogICAgdDRsb2coJ1RBS0FSw41Uw4FTIDQgVsOJR0UnKTsKICB9CiAgd2luZG93Ll9fQVRUSUxBX1RBS0FSSVRBU180X189cnVuVDQ7CiAgLyogRklYOiBhIGRpYWdub3N6dGlrYWkga2VyZXN6dHRlc3p0IE5FTSBpbmR1bCBhdXRvbWF0aWt1c2FuIG9sZGFsYmV0w7ZsdMOpc2tvci4KICAgICBBIEZVVMOBUiBBUEkgbGltaXTDoWxoYXQ7IGEgdGVzenRldCBjc2FrIGtpZmVqZXpldHQgZmVsaGFzem7DoWzDs2kga8OpcsOpc3JlIHN6YWJhZCBmdXR0YXRuaS4gKi8KICBpZihkb2N1bWVudC5yZWFkeVN0YXRlPT09J2xvYWRpbmcnKSBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywoKT0+dDRsb2coJ0F1dG9tYXRpa3VzIGjDoWzDs3phdGkgdGVzenQga2loYWd5dmEg4oCTIEFQSS1saW1pdCB2w6lkZWxlbS4nKSk7CiAgZWxzZSB0NGxvZygnQXV0b21hdGlrdXMgaMOhbMOzemF0aSB0ZXN6dCBraWhhZ3l2YSDigJMgQVBJLWxpbWl0IHbDqWRlbGVtLicpOwp9KSgpOwo8L3NjcmlwdD4KCgo8c2NyaXB0IGlkPSJhdHRpbGEtYXV0by1maXgtbW9kdWxlIj4KLyogRklYODogdmFsw7NkaSBtZXrFkXN6w6FtbMOhbMOzaywgV2luTWVuZXRyZW5kIHJhY2UgZml4LCBjc8O2a2tlbnRldHQgaMOhbMOzemF0aSB0ZXJoZWzDqXMuICovCi8qIEFUVElMQSBLw5ZaTEVLRUTDiVMg4oCTIE1JTkRFTlQgS0lKQVbDjVTDkyAvIFNBRkUgQVVUTy1GSVgKICAgTmVtIGd5w6FydCBqw6FybcWxYWRhdG90LiBDc2FrIHN6ZXJrZXpldGkgaGliw6F0IGphdsOtdCwgw6lzIMO6anJhdGVzenRlbC4gKi8KKGZ1bmN0aW9uKCl7CiAgJ3VzZSBzdHJpY3QnOwogIGNvbnN0ICRpZCA9IGlkID0+IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTsKICBjb25zdCByZXBvcnQgPSAobXNnKSA9PiB7CiAgICB0cnkgeyBpZiAodHlwZW9mIHdpbmRvdy5sb2dMaW5lID09PSAnZnVuY3Rpb24nKSB3aW5kb3cubG9nTGluZSgnQVVUTy1GSVg6ICcgKyBtc2cpOyB9IGNhdGNoKGUpIHt9CiAgICBjb25zdCBib3ggPSAkaWQoJ2F1dG9GaXhSZXBvcnQnKTsKICAgIGlmIChib3gpIHsgY29uc3Qgcm93PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpOyByb3cudGV4dENvbnRlbnQ9bXNnOyBib3gucHJlcGVuZChyb3cpOyB3aGlsZShib3guY2hpbGRyZW4ubGVuZ3RoPjMwKSBib3gubGFzdENoaWxkLnJlbW92ZSgpOyB9CiAgfTsKICBmdW5jdGlvbiBlbnN1cmVSZXBvcnQoKXsKICAgIGlmICgkaWQoJ2F1dG9GaXhSZXBvcnQnKSkgcmV0dXJuOwogICAgY29uc3QgcGFuZWw9JGlkKCdmb25va1BhbmVsJykgfHwgJGlkKCdzaWRlJykgfHwgZG9jdW1lbnQuYm9keTsKICAgIGNvbnN0IGJveD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzZWN0aW9uJyk7IGJveC5pZD0nYXV0b0ZpeFJlcG9ydCc7CiAgICBib3guc3R5bGUuY3NzVGV4dD0ncGFkZGluZzoxMHB4O21hcmdpbjo4cHg7Ym9yZGVyOjFweCBzb2xpZCAjNjQ3NDhiO2JvcmRlci1yYWRpdXM6MTBweDttYXgtaGVpZ2h0OjE4MHB4O292ZXJmbG93OmF1dG87Zm9udDoxM3B4LzEuNDUgc3lzdGVtLXVpJzsKICAgIGNvbnN0IGg9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYicpOyBoLnRleHRDb250ZW50PSfwn5ugIEFVVE8tRklYIOKAkyBKQVbDjVTDgVNJIE5BUEzDkyc7IGJveC5hcHBlbmRDaGlsZChoKTsKICAgIHBhbmVsLmFwcGVuZENoaWxkKGJveCk7CiAgfQogIGZ1bmN0aW9uIGFkZFN0b3BTZWFyY2hJZk1pc3NpbmcoKXsKICAgIGlmICgkaWQoJ2F1dG9GaXhTdG9wU2VhcmNoJykpIHJldHVybjsKICAgIGNvbnN0IHBhbmVsPWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5zZWFyY2hHcmlkJyk/LnBhcmVudEVsZW1lbnQ7CiAgICBpZighcGFuZWwpIHsgcmVwb3J0KCdNZWfDoWxsw7NrZXJlc8WROiBhIGtlcmVzxZFwYW5lbCBuZW0gdGFsw6FsaGF0w7M7IGvDqXppIGphdsOtdMOhcyBzesO8a3PDqWdlcy4nKTsgcmV0dXJuOyB9CiAgICBjb25zdCB3cmFwPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpOyB3cmFwLnN0eWxlLmNzc1RleHQ9J21hcmdpbi10b3A6MTBweDtwYWRkaW5nOjEwcHg7Ym9yZGVyOjFweCBzb2xpZCAjNjQ3NDhiNTU7Ym9yZGVyLXJhZGl1czoxMHB4JzsKICAgIHdyYXAuaW5uZXJIVE1MPSc8bGFiZWwgZm9yPSJhdXRvRml4U3RvcFNlYXJjaCIgc3R5bGU9ImRpc3BsYXk6YmxvY2s7Zm9udC13ZWlnaHQ6ODAwO21hcmdpbi1ib3R0b206NXB4Ij7wn5ONIFZBTMOTREkgR1RGUyBNRUfDgUxMw5NLRVJFU8WQPC9sYWJlbD48aW5wdXQgaWQ9ImF1dG9GaXhTdG9wU2VhcmNoIiB0eXBlPSJzZWFyY2giIGF1dG9jb21wbGV0ZT0ib2ZmIiBwbGFjZWhvbGRlcj0iTWVnw6FsbMOzIG5ldmUsIFNUT1AgSUQgdmFneSBrw7Nk4oCmIiBzdHlsZT0id2lkdGg6MTAwJTtib3gtc2l6aW5nOmJvcmRlci1ib3g7cGFkZGluZzoxMHB4O2JvcmRlci1yYWRpdXM6OHB4Ij48ZGl2IGlkPSJhdXRvRml4U3RvcFJlc3VsdHMiIHJvbGU9InN0YXR1cyIgYXJpYS1saXZlPSJwb2xpdGUiIHN0eWxlPSJtYXgtaGVpZ2h0OjIyMHB4O292ZXJmbG93OmF1dG87bWFyZ2luLXRvcDo2cHgiPjwvZGl2Pic7CiAgICBwYW5lbC5hcHBlbmRDaGlsZCh3cmFwKTsgcmVwb3J0KCdIacOhbnl6w7MgbWVnw6FsbMOza2VyZXPFkSBtZXrFkSBsw6l0cmVob3p2YS4nKTsKICB9CiAgZnVuY3Rpb24gYmluZFN0b3BTZWFyY2goKXsKICAgIGNvbnN0IGlucHV0PSRpZCgnYXV0b0ZpeFN0b3BTZWFyY2gnKSwgcmVzdWx0cz0kaWQoJ2F1dG9GaXhTdG9wUmVzdWx0cycpOwogICAgaWYoIWlucHV0IHx8ICFyZXN1bHRzIHx8IGlucHV0LmRhdGFzZXQuYm91bmQ9PT0nMScpIHJldHVybjsKICAgIGlucHV0LmRhdGFzZXQuYm91bmQ9JzEnOwogICAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCgpPT57CiAgICAgIGNvbnN0IHE9aW5wdXQudmFsdWUudHJpbSgpLnRvTG9jYWxlTG93ZXJDYXNlKCdodScpOyByZXN1bHRzLnJlcGxhY2VDaGlsZHJlbigpOwogICAgICBpZihxLmxlbmd0aDwyKXtjb25zdCBwPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3AudGV4dENvbnRlbnQ9J8ONcmogYmUgbGVnYWzDoWJiIDIga2FyYWt0ZXJ0LiBBIHRhbMOhbGF0b2sgYSB2YWzDs2RpIEdURlMgbWVnw6FsbMOzbGlzdMOhYsOzbCBqw7ZubmVrLic7cmVzdWx0cy5hcHBlbmRDaGlsZChwKTtyZXR1cm47fQogICAgICBjb25zdCBzdG9wcz0odHlwZW9mIGd0ZnNTdG9wcyE9PSd1bmRlZmluZWQnICYmIEFycmF5LmlzQXJyYXkoZ3Rmc1N0b3BzKSk/Z3Rmc1N0b3BzOltdOwogICAgICBpZighc3RvcHMubGVuZ3RoKXtjb25zdCBwPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO3AudGV4dENvbnRlbnQ9J0EgR1RGUyBtZWfDoWxsw7NhZGF0IG3DqWcgbmVtIHTDtmx0xZFkw7Z0dCBiZS4gUHLDs2LDoWxkIMO6anJhIGEgR1RGUyBiZXTDtmx0w6lzZSB1dMOhbi4nO3Jlc3VsdHMuYXBwZW5kQ2hpbGQocCk7cmV0dXJuO30KICAgICAgY29uc3QgbWF0Y2hlcz1zdG9wcy5maWx0ZXIoc3Q9PltzdC5uYW1lLHN0LmlkLHN0LmNvZGUsc3QuZGVzY10uc29tZSh2PT5TdHJpbmcodnx8JycpLnRvTG9jYWxlTG93ZXJDYXNlKCdodScpLmluY2x1ZGVzKHEpKSkuc2xpY2UoMCwzMCk7CiAgICAgIGlmKCFtYXRjaGVzLmxlbmd0aCl7Y29uc3QgcD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtwLnRleHRDb250ZW50PSdOaW5jcyB0YWzDoWxhdCBhIGJldMO2bHTDtnR0IEdURlMtYWRhdG9rYmFuLic7cmVzdWx0cy5hcHBlbmRDaGlsZChwKTtyZXR1cm47fQogICAgICBtYXRjaGVzLmZvckVhY2goc3Q9Pntjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLnN0eWxlLmNzc1RleHQ9J2Rpc3BsYXk6YmxvY2s7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOmxlZnQ7cGFkZGluZzo4cHg7bWFyZ2luOjNweCAwO2JvcmRlci1yYWRpdXM6N3B4JztiLnRleHRDb250ZW50PVN0cmluZyhzdC5uYW1lfHwnTklOQ1MgQURBVCcpKycgwrcgU1RPUCBJRDogJytTdHJpbmcoc3QuaWR8fCdOSU5DUyBBREFUJykrKHN0LmNvZGU/JyDCtyBrw7NkOiAnK3N0LmNvZGU6JycpO2IuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT57dHJ5e2lmKHdpbmRvdy5tYXAgJiYgTnVtYmVyLmlzRmluaXRlKE51bWJlcihzdC5sYXQpKSAmJiBOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHN0LmxvbikpKXthY3RpdmVNYXAuc2V0VmlldyhbTnVtYmVyKHN0LmxhdCksTnVtYmVyKHN0LmxvbildLDE2KTtpZih3aW5kb3cuTCl7d2luZG93LkwucG9wdXAoKS5zZXRMYXRMbmcoW051bWJlcihzdC5sYXQpLE51bWJlcihzdC5sb24pXSkuc2V0Q29udGVudChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZT8oJzxiPicrU3RyaW5nKHN0Lm5hbWV8fCdNZWfDoWxsw7MnKS5yZXBsYWNlKC9bJjw+IiddL2csYz0+KHsnJic6JyZhbXA7JywnPCc6JyZsdDsnLCc+JzonJmd0OycsJyInOicmcXVvdDsnLCInIjonJiMzOTsnfVtjXSkpKyc8L2I+PGJyPlNUT1AgSUQ6ICcrU3RyaW5nKHN0LmlkfHwnTklOQ1MgQURBVCcpKTonTWVnw6FsbMOzJykub3Blbk9uKHdpbmRvdy5tYXApO319fWNhdGNoKGUpe3JlcG9ydCgnTWVnw6FsbMOzIHTDqXJrw6lwcmUgaGVseWV6w6lzZSBzaWtlcnRlbGVuOiAnKyhlLm1lc3NhZ2V8fGUpKTt9fSk7cmVzdWx0cy5hcHBlbmRDaGlsZChiKTt9KTsKICAgIH0pOwogIH0KICBmdW5jdGlvbiBmaXhFeHRlcm5hbExpbmtzKCl7CiAgICBsZXQgbj0wOwogICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnYVtocmVmXScpLmZvckVhY2goYT0+ewogICAgICB0cnkgeyBjb25zdCB1PW5ldyBVUkwoYS5ocmVmLGxvY2F0aW9uLmhyZWYpOyBpZigvXmh0dHBzPzokLy50ZXN0KHUucHJvdG9jb2wpICYmIHUub3JpZ2luIT09bG9jYXRpb24ub3JpZ2luICYmICFhLmhhc0F0dHJpYnV0ZSgnZG93bmxvYWQnKSkgeyBpZihhLnRhcmdldCE9PSdfYmxhbmsnKXthLnRhcmdldD0nX2JsYW5rJztuKys7fSBhLnJlbD0nbm9vcGVuZXIgbm9yZWZlcnJlcic7IH0gfSBjYXRjaChlKXt9CiAgICB9KTsKICAgIGlmKG4pIHJlcG9ydCgnS8O8bHPFkSBoaXZhdGtvesOhc29rIMO6aiBsYXBvbiBueWl0w6FzcmEgw6FsbMOtdHZhOiAnK24rJy4nKTsKICAgIGVsc2UgcmVwb3J0KCdLw7xsc8WRIGhpdmF0a296w6Fzb2sgZWxsZW7FkXJpenZlOyBhIHN6ZXJ2ZXIgw6FsdGFsIHZpc3N6YXV0YXPDrXRvdHQga2FwY3NvbGF0b3QgYSBiw7ZuZ8Opc3rFkWLFkWwgbmVtIGxlaGV0IGZlbMO8bMOtcm5pLicpOwogIH0KICBmdW5jdGlvbiBiaW5kQmFjaygpewogICAgY29uc3QgYj0kaWQoJ2F1dG9GaXhCYWNrQnRuJyk7IGlmKCFiIHx8IGIuZGF0YXNldC5ib3VuZD09PScxJylyZXR1cm47IGIuZGF0YXNldC5ib3VuZD0nMSc7CiAgICBiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywoKT0+e2lmKGhpc3RvcnkubGVuZ3RoPjEpaGlzdG9yeS5iYWNrKCk7ZWxzZSB7cmVwb3J0KCdOaW5jcyBlbMWResWRIG9sZGFsIGF6IGVsxZF6bcOpbnlla2Jlbi4nKTt0cnl7d2luZG93LnNjcm9sbFRvKHt0b3A6MCxiZWhhdmlvcjonc21vb3RoJ30pO31jYXRjaChlKXt3aW5kb3cuc2Nyb2xsVG8oMCwwKTt9fX0pOwogIH0KICBmdW5jdGlvbiBkaWFnbm9zZUFuZFJlcGFpcigpewogICAgZW5zdXJlUmVwb3J0KCk7IHJlcG9ydCgnVGVsamVzIGVsbGVuxZFyesOpcyBpbmR1bC4nKTsKICAgIGNvbnN0IGNoZWNrcz1bWydUw6lya8OpcCBrb250w6luZXInLCEhJGlkKCdtYXAnKV0sWydKw6FybcWxbGlzdGEnLCEhJGlkKCd2ZWhpY2xlTGlzdCcpXSxbJ0bFkE7DlksgZGlhZ25vc3p0aWthJywhISRpZCgnZm9ub2tQYW5lbCcpXSxbJ0JLSyBmZWVkIHRlc3p0IGdvbWInLCEhJGlkKCdmZWVkVGVzdCcpXSxbJ0FVVE8gZnJpc3PDrXTDqXMgZ29tYicsISEkaWQoJ2F1dG9CdG4nKV0sWydNZWfDoWxsw7NrZXJlc8WRJywhISRpZCgnYXV0b0ZpeFN0b3BTZWFyY2gnKV0sWydWSVNTWkEgZ29tYicsISEkaWQoJ2F1dG9GaXhCYWNrQnRuJyldXTsKICAgIGNoZWNrcy5mb3JFYWNoKChbbmFtZSxva10pPT5yZXBvcnQoKG9rPydPSzogJzonSEnDgU5ZWklLOiAnKStuYW1lKSk7CiAgICBhZGRTdG9wU2VhcmNoSWZNaXNzaW5nKCk7IGJpbmRTdG9wU2VhcmNoKCk7IGJpbmRCYWNrKCk7IGZpeEV4dGVybmFsTGlua3MoKTsKICAgIC8vIENoZWNrIHJ1bnRpbWUgZ3VhcmQgYW5kIHNhZmVseSByZWxlYXNlIGl0IG9ubHkgaWYgbm8gZmV0Y2ggaXMgcnVubmluZy4KICAgIHRyeSB7IGlmKHR5cGVvZiBmZWVkQnVzeSE9PSd1bmRlZmluZWQnICYmIGZlZWRCdXN5PT09dHJ1ZSkgcmVwb3J0KCdBIGZlZWRCdXN5IHrDoXIgZm9nbGFsdDsgbmVtIG9sZG9tIGZlbCB2YWtvbiwgbWVydCBha3TDrXYgbGVrw6lyw6lzIGlzIGxlaGV0LicpOyB9IGNhdGNoKGUpe30KICAgIC8vIEV4ZXJjaXNlIG1hcCBBUEkgd2l0aG91dCBjaGFuZ2luZyB0aGUgdmlldyBvciBsYXllciBzdGFjay4KICAgIHRyeSB7IGNvbnN0IG09KHR5cGVvZiBtYXAhPT0ndW5kZWZpbmVkJyAmJiBtYXApP21hcDp3aW5kb3cubWFwOyBpZihtICYmIHR5cGVvZiBtLnNldFZpZXc9PT0nZnVuY3Rpb24nICYmIHR5cGVvZiBtLmVhY2hMYXllcj09PSdmdW5jdGlvbicpIHJlcG9ydCgnT0s6IExlYWZsZXQgdMOpcmvDqXAgQVBJIMOpbC4nKTsgZWxzZSByZXBvcnQoJ0ZJR1lFTEVNOiBhIHTDqXJrw6lwIG3DqWcgbmVtIGvDqXN6IHZhZ3kgbmVtIExlYWZsZXQgTWFwLicpOyB9IGNhdGNoKGUpe3JlcG9ydCgnVMOpcmvDqXAtZWxsZW7FkXJ6w6lzaSBoaWJhOiAnKyhlLm1lc3NhZ2V8fGUpKTt9CiAgICB0cnkgeyBpZih0eXBlb2YgdmVoaWNsZURhdGEhPT0ndW5kZWZpbmVkJyAmJiBBcnJheS5pc0FycmF5KHZlaGljbGVEYXRhKSkgcmVwb3J0KCdKw6FybcWxYWRhdGxpc3RhOiAnK3ZlaGljbGVEYXRhLmxlbmd0aCsnIHJla29yZCBhIG1lbcOzcmnDoWJhbjsgZXogw7ZubWFnw6FiYW4gbmVtIGJpem9uecOtdGphIGF6IGFkYXQgZnJpc3Nlc3PDqWfDqXQuJyk7IH0gY2F0Y2goZSl7fQogICAgcmVwb3J0KCdFbGxlbsWRcnrDqXMga8Opc3ouIEZvbnRvczogZXogYSBnb21iIHN6ZXJrZXpldGkgaGliw6FrYXQgw6lzIGEgbsOpZ3kgbWV6xZEgYWRhdMO6dGrDoXQgdml6c2fDoWxqYTsgaGnDoW55esOzIGZvcnLDoXNhZGF0b3QgbmVtIGd5w6FydCDDqXMgbmVtIGplbMO2bCBoYW1pc2FuIGtpamF2w610b3R0bmFrLicpOwogICAgdHJ5IHsKICAgICAgaWYodHlwZW9mIHZlaGljbGVEYXRhIT09J3VuZGVmaW5lZCcgJiYgQXJyYXkuaXNBcnJheSh2ZWhpY2xlRGF0YSkpIHsKICAgICAgICAvLyBGSVgxMjogdWd5YW5heiBhIG1lesWRLcOpcnbDqW55ZXNzw6lnaSBzemFiw6FseSwgbWludCBhIFRPUDUgdMOhYmzDoXphdGJhbi4KICAgICAgICAvLyBBIHN6w6FtbMOhbMOhcyBrw7Z6dmV0bGVuw7xsIGEgamVsZW5sZWdpIG1lbcOzcmlhYmVsaSBqw6FybcWxbGlzdMOhYsOzbCB0w7ZydMOpbmlrLgogICAgICAgIGNvbnN0IGxpc3Q9dmVoaWNsZURhdGE7CiAgICAgICAgY29uc3QgaGFzVGV4dD14PT54IT09bnVsbCYmeCE9PXVuZGVmaW5lZCYmU3RyaW5nKHgpLnRyaW0oKSE9PScnJiYhL15OSU5DUyBBREFUJC9pLnRlc3QoU3RyaW5nKHgpLnRyaW0oKSk7CiAgICAgICAgY29uc3QgdmFsaWREZWxheT12PT52Py5kZWxheVNlY29uZHMhPT1udWxsJiZ2Py5kZWxheVNlY29uZHMhPT11bmRlZmluZWQmJnY/LmRlbGF5U2Vjb25kcyE9PScnJiZOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHYuZGVsYXlTZWNvbmRzKSk7CiAgICAgICAgY29uc3QgdmFsaWRUeXBlPXY9Pmhhc1RleHQodj8udmVoaWNsZVR5cGUpOwogICAgICAgIGNvbnN0IHZhbGlkTG93PXY9PnY/Lmxvd0Zsb29yPT09dHJ1ZXx8dj8ubG93Rmxvb3I9PT1mYWxzZTsKICAgICAgICBjb25zdCB2YWxpZEZvcmdhbG1pPXY9Pmhhc1RleHQodj8uZm9yZ2FsbWkpOwogICAgICAgIGNvbnN0IGQ9bGlzdC5maWx0ZXIodmFsaWREZWxheSkubGVuZ3RoOwogICAgICAgIGNvbnN0IHQ9bGlzdC5maWx0ZXIodmFsaWRUeXBlKS5sZW5ndGg7CiAgICAgICAgY29uc3QgbD1saXN0LmZpbHRlcih2YWxpZExvdykubGVuZ3RoOwogICAgICAgIGNvbnN0IGY9bGlzdC5maWx0ZXIodmFsaWRGb3JnYWxtaSkubGVuZ3RoOwogICAgICAgIC8vIEZyaXNzw610c8O8ayB1Z3lhbmViYsWRbCBhIHBpbGxhbmF0bnlpIGxpc3TDoWLDs2wgYSBUT1A1LcO2dCBpcywgaG9neSBuZSBtYXJhZGpvbiByw6lnaSB0w6FibMOhemF0LgogICAgICAgIHRyeSB7IGlmKHR5cGVvZiByZW5kZXJGb25va1RvcDU9PT0nZnVuY3Rpb24nKSByZW5kZXJGb25va1RvcDUoKTsgfSBjYXRjaChlKSB7fQogICAgICAgIHJlcG9ydCgnNCBNRVrFkCDDgUxMQVBPVCAoRUdZU8OJR0VTLCBBS1RVw4FMSVMgTElTVEEpOiBFTFTDiVLDiVMgJytkKycvJytsaXN0Lmxlbmd0aCsnICgnKyhsaXN0Lmxlbmd0aD8oZC9saXN0Lmxlbmd0aCoxMDApLnRvRml4ZWQoMSk6JzAuMCcpKyclKSB8IErDgVJNxbBUw41QVVMgJyt0KycvJytsaXN0Lmxlbmd0aCsnICgnKyhsaXN0Lmxlbmd0aD8odC9saXN0Lmxlbmd0aCoxMDApLnRvRml4ZWQoMSk6JzAuMCcpKyclKSB8IEFMQUNTT05ZUEFETMOTUyAnK2wrJy8nK2xpc3QubGVuZ3RoKycgKCcrKGxpc3QubGVuZ3RoPyhsL2xpc3QubGVuZ3RoKjEwMCkudG9GaXhlZCgxKTonMC4wJykrJyUpIHwgRk9SR0FMTUkgJytmKycvJytsaXN0Lmxlbmd0aCsnICgnKyhsaXN0Lmxlbmd0aD8oZi9saXN0Lmxlbmd0aCoxMDApLnRvRml4ZWQoMSk6JzAuMCcpKyclKS4nKTsKICAgICAgfQogICAgfSBjYXRjaChlKSB7IHJlcG9ydCgnNCBNRVrFkCDDgUxMQVBPVCBzesOhbcOtdMOhc2kgaGliYTogJysoZT8ubWVzc2FnZXx8ZSkpOyB9CiAgfQogIGZ1bmN0aW9uIGluaXQoKXsKICAgIGVuc3VyZVJlcG9ydCgpOyBiaW5kQmFjaygpOyBhZGRTdG9wU2VhcmNoSWZNaXNzaW5nKCk7IGJpbmRTdG9wU2VhcmNoKCk7CiAgICBjb25zdCBydW49JGlkKCdhdXRvRml4UnVuQnRuJyk7IGlmKHJ1biAmJiBydW4uZGF0YXNldC5ib3VuZCE9PScxJyl7cnVuLmRhdGFzZXQuYm91bmQ9JzEnO3J1bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZGlhZ25vc2VBbmRSZXBhaXIpO30KICAgIGNvbnN0IHN0b3A9JGlkKCdhdXRvRml4U3RvcFNlYXJjaCcpOyBpZihzdG9wKSBzdG9wLmFkZEV2ZW50TGlzdGVuZXIoJ2ZvY3VzJywoKT0+e2lmKHR5cGVvZiBndGZzU3RvcHM9PT0ndW5kZWZpbmVkJ3x8IUFycmF5LmlzQXJyYXkoZ3Rmc1N0b3BzKXx8IWd0ZnNTdG9wcy5sZW5ndGgpcmVwb3J0KCdBIG1lZ8OhbGzDs2tlcmVzxZEgYSBHVEZTIGJldMO2bHTDqXNlIHV0w6FuIGFkIHZhbMOzZGkgdGFsw6FsYXRva2F0LicpO30se29uY2U6dHJ1ZX0pOwogICAgcmVwb3J0KCdBVVRPLUZJWCBtb2R1bCBiZXTDtmx0dmUuIE55b21kIG1lZyBhIE1JTkRFTlQgS0lKQVbDjVQgZ29tYm90IGEgdml6c2fDoWxhdGhvei4nKTsKICB9CiAgaWYoZG9jdW1lbnQucmVhZHlTdGF0ZT09PSdsb2FkaW5nJykgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsaW5pdCx7b25jZTp0cnVlfSk7IGVsc2UgaW5pdCgpOwp9KSgpOwo8L3NjcmlwdD4KCgo8c2NyaXB0IGlkPSJhdHRpbGEtbWFwLXJlc3RvcmUtbW9kdWxlIj4KKGZ1bmN0aW9uKCl7CiAndXNlIHN0cmljdCc7CiBjb25zdCBsaW5rcz1bCiAgWydIT0xBVk9OQVQg4oCTIMOpbMWRIHZhc8O6dGkgdMOpcmvDqXAnLCdodHRwczovL2hvbGF2b25hdC5pcy8jOTg1NTgyNzYwMDIzJ10sCiAgWydWT05BVElORk8g4oCTIHZhc8O6dGkgdMOpcmvDqXAnLCdodHRwczovL3ZvbmF0aW5mby5rb3psZWtlZGVzaWtsdWIuaHUvJ10sCiAgWydVVEFTIOKAkyBrw7Z6bGVrZWTDqXNpIHTDqXJrw6lwJywnaHR0cHM6Ly91dGFzLmh1Lz9tYXA9OS80Ny44MjA0NS8xOC45MTc3MiddLAogIFsnRlVUw4FSIOKAkyBCS0sgasOhcm3FsXTDqXJrw6lwJywnaHR0cHM6Ly9mdXRhci5ia2suaHUvP21hcD0xNS80Ny41OTkwOS8xOS4wNTA2NCddCiBdOwogZnVuY3Rpb24gYWRkQ29udHJvbHMoKXsKICBpZihkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXR0aWxhTWFwUmVzdG9yZVBhbmVsJykpIHJldHVybjsKICBjb25zdCBwYW5lbD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzZWN0aW9uJyk7IHBhbmVsLmlkPSdhdHRpbGFNYXBSZXN0b3JlUGFuZWwnOwogIHBhbmVsLnN0eWxlLmNzc1RleHQ9J3Bvc2l0aW9uOmZpeGVkO3otaW5kZXg6MTIwMDtsZWZ0OjEwcHg7dG9wOjgycHg7d2lkdGg6bWluKDMzMHB4LGNhbGMoMTAwdncgLSAyMHB4KSk7bWF4LWhlaWdodDo0MnZoO292ZXJmbG93OmF1dG87YmFja2dyb3VuZDojMDcxNzIxZjI7Y29sb3I6I2YwZjhmZjtib3JkZXI6MXB4IHNvbGlkICM0YTcxODc7Ym9yZGVyLXJhZGl1czoxMnB4O3BhZGRpbmc6MTBweDtib3gtc2hhZG93OjAgNHB4IDIwcHggIzAwMDk7Zm9udDoxM3B4LzEuMzUgQXJpYWwsc2Fucy1zZXJpZic7CiAgY29uc3QgdGl0bGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IHRpdGxlLnRleHRDb250ZW50PSfwn5e677iPIFTDiVJLw4lQRUsg4oCTIFRFTEpFUyBOw4laRVQnOyB0aXRsZS5zdHlsZS5jc3NUZXh0PSdmb250LXdlaWdodDo5MDA7Zm9udC1zaXplOjE1cHg7bWFyZ2luLWJvdHRvbTo4cHgnOyBwYW5lbC5hcHBlbmRDaGlsZCh0aXRsZSk7CiAgY29uc3QgZnM9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7IGZzLnR5cGU9J2J1dHRvbic7IGZzLnRleHRDb250ZW50PSfim7YgU0FKw4FUIFZBU8OaVEkgLyBKw4FSTcWwVMOJUkvDiVAg4oCTIFRFTEpFUyBLw4lQRVJOWcWQJzsgZnMuc3R5bGUuY3NzVGV4dD0nZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO21hcmdpbjo1cHggMDtwYWRkaW5nOjlweDtmb250LXdlaWdodDo4MDAnOyBmcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsdG9nZ2xlRnVsbHNjcmVlbik7IHBhbmVsLmFwcGVuZENoaWxkKGZzKTsKICBsaW5rcy5mb3JFYWNoKChbbGFiZWwsdXJsXSk9Pntjb25zdCBhPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTthLmhyZWY9dXJsO2EudGFyZ2V0PSdfc2VsZic7YS5yZWw9J25vb3BlbmVyIG5vcmVmZXJyZXInO2EudGV4dENvbnRlbnQ9J+KGlyBNRUdOWUlUw4FTIOKAkyAnK2xhYmVsO2Euc3R5bGUuY3NzVGV4dD0nZGlzcGxheTpibG9jaztjb2xvcjojYjllN2ZmO2JvcmRlcjoxcHggc29saWQgIzM0NTk2Yjtib3JkZXItcmFkaXVzOjdweDtwYWRkaW5nOjhweDttYXJnaW46NXB4IDA7dGV4dC1kZWNvcmF0aW9uOm5vbmU7Zm9udC13ZWlnaHQ6NzAwJztwYW5lbC5hcHBlbmRDaGlsZChhKX0pOwogIGNvbnN0IG5vdGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IG5vdGUudGV4dENvbnRlbnQ9J0Ega8O8bHPFkSB0w6lya8OpcGVrIMOpcyBtZW5ldHJlbmRlayB1Z3lhbmViYmVuIGEgYsO2bmfDqXN6xZFsYXBiYW4gbnnDrWxuYWsgbWVnOiBhIGLDtm5nw6lzesWRIFZJU1NaQSBnb21iamEgdmlzc3phaG96IGF6IEF0dGlsYSBLw7Z6bGVrZWTDqXNoZXouIEvDvGxzxZEgc3pvbGfDoWx0YXTDsyBvbGRhbMOhYmEgYXogYWxrYWxtYXrDoXMgbmVtIHR1ZCBzYWrDoXQgZ29tYm90IGJlaWxsZXN6dGVuaS4gQSBzYWrDoXQgdmFzw7p0aSDDqXMgasOhcm3FsXTDqXJrw6lwIHRlbGplcyBuw6l6ZXTDqWhleiBoYXN6bsOhbGQgYSBmZW50aSBnb21ib3QuJzsgbm90ZS5zdHlsZS5jc3NUZXh0PSdjb2xvcjojYThiZGM5O2ZvbnQtc2l6ZToxMXB4O21hcmdpbi10b3A6N3B4JztwYW5lbC5hcHBlbmRDaGlsZChub3RlKTsKICBjb25zdCBiYWNrPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2JhY2sudHlwZT0nYnV0dG9uJztiYWNrLnRleHRDb250ZW50PSfihqkgVklTU1pBIEFaIEFUVElMQSBLw5ZaTEVLRUTDiVNIRVonO2JhY2suc3R5bGUuY3NzVGV4dD0nd2lkdGg6MTAwJTttYXJnaW4tdG9wOjZweDtwYWRkaW5nOjEwcHg7Zm9udC13ZWlnaHQ6OTAwO2JhY2tncm91bmQ6IzE3NDMyZjtib3JkZXI6MXB4IHNvbGlkICMzOWQ5OGE7Y29sb3I6I2ZmZic7YmFjay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsKCk9PntpZih3aW5kb3cuaGlzdG9yeS5sZW5ndGg+MSl3aW5kb3cuaGlzdG9yeS5iYWNrKCk7ZWxzZXtwYW5lbC5zY3JvbGxJbnRvVmlldyh7YmVoYXZpb3I6J3Ntb290aCcsYmxvY2s6J3N0YXJ0J30pO319KTtwYW5lbC5hcHBlbmRDaGlsZChiYWNrKTsKICBjb25zdCBjbG9zZT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtjbG9zZS50eXBlPSdidXR0b24nO2Nsb3NlLnRleHRDb250ZW50PSdQYW5lbCBlbHJlanTDqXNlJztjbG9zZS5zdHlsZS5jc3NUZXh0PSd3aWR0aDoxMDAlO21hcmdpbi10b3A6NnB4JztjbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsKCk9PnBhbmVsLnJlbW92ZSgpKTtwYW5lbC5hcHBlbmRDaGlsZChjbG9zZSk7CiAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChwYW5lbCk7CiAgY29uc3QgbWFwPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAnKTsKICBpZihtYXAgJiYgIWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdHRpbGFNYXBGdWxsc2NyZWVuQnRuJykpewogICBjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IuaWQ9J2F0dGlsYU1hcEZ1bGxzY3JlZW5CdG4nO2IudHlwZT0nYnV0dG9uJztiLnRleHRDb250ZW50PSfim7YgVEVMSkVTIEvDiVBFUk5ZxZAnO2Iuc3R5bGUuY3NzVGV4dD0ncG9zaXRpb246Zml4ZWQ7cmlnaHQ6MTJweDt0b3A6ODJweDt6LWluZGV4OjExMDA7cGFkZGluZzoxMHB4IDEycHg7Zm9udC13ZWlnaHQ6OTAwO2JhY2tncm91bmQ6IzEyMzM0Nztib3JkZXI6MnB4IHNvbGlkICM2N2I5ZGY7Y29sb3I6d2hpdGU7Ym94LXNoYWRvdzowIDJweCAxMHB4ICMwMDA4JztiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJyx0b2dnbGVGdWxsc2NyZWVuKTtkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGIpOwogIH0KIH0KIGZ1bmN0aW9uIHRvZ2dsZUZ1bGxzY3JlZW4oKXsKICBjb25zdCBtYXA9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcCcpOyBpZighbWFwKXJldHVybjsKICBjb25zdCBhY3RpdmU9bWFwLmNsYXNzTGlzdC50b2dnbGUoJ2F0dGlsYS1tYXAtZnVsbHNjcmVlbicpOwogIGlmKGFjdGl2ZSl7bWFwLmRhdGFzZXQub2xkWj1tYXAuc3R5bGUuekluZGV4fHwnJzttYXAuc3R5bGUuY3NzVGV4dCs9Jztwb3NpdGlvbjpmaXhlZCFpbXBvcnRhbnQ7aW5zZXQ6MCFpbXBvcnRhbnQ7d2lkdGg6MTAwdnchaW1wb3J0YW50O2hlaWdodDoxMDBkdmghaW1wb3J0YW50O3otaW5kZXg6MjAwMCFpbXBvcnRhbnQ7Ym9yZGVyLXJhZGl1czowIWltcG9ydGFudCc7ZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QuYWRkKCdhdHRpbGEtbWFwLWZ1bGxzY3JlZW4tb24nKTt9CiAgZWxzZSB7bWFwLnN0eWxlLnBvc2l0aW9uPScnO21hcC5zdHlsZS5pbnNldD0nJzttYXAuc3R5bGUud2lkdGg9Jyc7bWFwLnN0eWxlLmhlaWdodD0nJzttYXAuc3R5bGUuekluZGV4PScnO21hcC5zdHlsZS5ib3JkZXJSYWRpdXM9Jyc7ZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QucmVtb3ZlKCdhdHRpbGEtbWFwLWZ1bGxzY3JlZW4tb24nKTt9CiAgY29uc3QgYj1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXR0aWxhTWFwRnVsbHNjcmVlbkJ0bicpOyBpZihiKWIudGV4dENvbnRlbnQ9YWN0aXZlPyfinJUgVklTU1pBIEEgUEFORUxIRVonOifim7YgVEVMSkVTIEvDiVBFUk5ZxZAnOwogIGNvbnN0IHA9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F0dGlsYU1hcFJlc3RvcmVQYW5lbCcpOyBpZihwKXAuc3R5bGUuZGlzcGxheT1hY3RpdmU/J25vbmUnOicnOwogIHNldFRpbWVvdXQoKCk9Pnt0cnl7aWYodHlwZW9mIG1hcCE9PSJ1bmRlZmluZWQiICYmIG1hcCAmJiBtYXAuaW52YWxpZGF0ZVNpemUpbWFwLmludmFsaWRhdGVTaXplKHthbmltYXRlOmZhbHNlfSk7fWNhdGNoKGUpe319LDE4MCk7CiB9CiBmdW5jdGlvbiBzdGFydCgpewogIGFkZENvbnRyb2xzKCk7CiAgLy8gQXNrIGZvciBhIGdlbnVpbmUgR1BTIGZpeCBhdCBzdGFydHVwLiBUaGUgZXhpc3RpbmcgdXBkYXRlR1BTKCkgY3JlYXRlcy9tb3ZlcyB0aGUgMiBrbSBjaXJjbGUuCiAgdHJ5e2lmKHR5cGVvZiBzdGFydEdQUz09PSdmdW5jdGlvbicpIHN0YXJ0R1BTKCk7fWNhdGNoKGUpe30KICAvLyBSZXN0b3JlIHRoZSByZXF1ZXN0ZWQgMiBrbSBjaXJjbGUgYXMgc29vbiBhcyBhIHJlYWwgR1BTIGZpeCBleGlzdHM7IG5ldmVyIGludmVudCBjb29yZGluYXRlcy4KICBjb25zdCBtYXBFbD1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFwJyk7CiAgaWYobWFwRWwgJiYgd2luZG93Lk11dGF0aW9uT2JzZXJ2ZXIpewogICBsZXQgYXR0ZW1wdHM9MDtjb25zdCB0PXNldEludGVydmFsKCgpPT57YXR0ZW1wdHMrKzt0cnl7aWYodHlwZW9mIG15UG9zIT09J3VuZGVmaW5lZCcmJm15UG9zJiZ3aW5kb3cuTCYmdHlwZW9mIG1hcCE9PSd1bmRlZmluZWQnJiZtYXApe2lmKHR5cGVvZiBteUdwc1JhZGl1c0NpcmNsZT09PSd1bmRlZmluZWQnfHwhbXlHcHNSYWRpdXNDaXJjbGUpe3dpbmRvdy5fYXR0aWxhR3BzTWFwQ2VudGVyZWQ9ZmFsc2U7IGlmKHR5cGVvZiB1cGRhdGVHUFM9PT0nZnVuY3Rpb24nKXt9IH1jbGVhckludGVydmFsKHQpO319Y2F0Y2goZSl7fWlmKGF0dGVtcHRzPjIwKWNsZWFySW50ZXJ2YWwodCl9LDUwMCk7CiAgfQogfQogaWYoZG9jdW1lbnQucmVhZHlTdGF0ZT09PSdsb2FkaW5nJylkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJyxzdGFydCx7b25jZTp0cnVlfSk7ZWxzZSBzdGFydCgpOwp9KSgpOwo8L3NjcmlwdD4KPHN0eWxlPgojbWFwLmF0dGlsYS1tYXAtZnVsbHNjcmVlbntwb3NpdGlvbjpmaXhlZCFpbXBvcnRhbnQ7aW5zZXQ6MCFpbXBvcnRhbnQ7d2lkdGg6MTAwdnchaW1wb3J0YW50O2hlaWdodDoxMDBkdmghaW1wb3J0YW50O3otaW5kZXg6MjAwMCFpbXBvcnRhbnQ7Ym9yZGVyLXJhZGl1czowIWltcG9ydGFudH0KYm9keS5hdHRpbGEtbWFwLWZ1bGxzY3JlZW4tb24gI2hlYWRlcixib2R5LmF0dGlsYS1tYXAtZnVsbHNjcmVlbi1vbiAjc2lkZSxib2R5LmF0dGlsYS1tYXAtZnVsbHNjcmVlbi1vbiAjYXR0aWxhTWFwUmVzdG9yZVBhbmVse2Rpc3BsYXk6bm9uZSFpbXBvcnRhbnR9CmJvZHkuYXR0aWxhLW1hcC1mdWxsc2NyZWVuLW9uICNhdHRpbGFNYXBGdWxsc2NyZWVuQnRue3otaW5kZXg6MjEwMCFpbXBvcnRhbnQ7dG9wOjEwcHghaW1wb3J0YW50O3JpZ2h0OjEwcHghaW1wb3J0YW50fQojYXR0aWxhTWFwUmVzdG9yZVBhbmVsIGE6Zm9jdXMsI2F0dGlsYU1hcFJlc3RvcmVQYW5lbCBidXR0b246Zm9jdXN7b3V0bGluZTozcHggc29saWQgI2ZmZDE2NjtvdXRsaW5lLW9mZnNldDoycHh9CkBtZWRpYShtYXgtd2lkdGg6NjAwcHgpeyNhdHRpbGFNYXBSZXN0b3JlUGFuZWx7dG9wOjc0cHghaW1wb3J0YW50O21heC1oZWlnaHQ6MzZ2aCFpbXBvcnRhbnR9I2F0dGlsYU1hcEZ1bGxzY3JlZW5CdG57dG9wOjc0cHghaW1wb3J0YW50O3JpZ2h0OjhweCFpbXBvcnRhbnQ7Zm9udC1zaXplOjExcHghaW1wb3J0YW50O3BhZGRpbmc6OHB4IWltcG9ydGFudH19Cjwvc3R5bGU+CgoKPHNjcmlwdCBpZD0iYXR0aWxhLWV4dGVybmFsLWxpbmtzLW5ldy10YWItZml4MTQiPgooZnVuY3Rpb24oKXsKICAndXNlIHN0cmljdCc7CiAgZnVuY3Rpb24gcHJlcGFyZSgpewogICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnYVtocmVmXScpLmZvckVhY2goZnVuY3Rpb24oYSl7CiAgICAgIHRyeXsKICAgICAgICB2YXIgdT1uZXcgVVJMKGEuaHJlZixsb2NhdGlvbi5ocmVmKTsKICAgICAgICBpZigvXmh0dHBzPzokLy50ZXN0KHUucHJvdG9jb2wpJiZ1Lm9yaWdpbiE9PWxvY2F0aW9uLm9yaWdpbiYmIWEuaGFzQXR0cmlidXRlKCdkb3dubG9hZCcpKXsKICAgICAgICAgIGEudGFyZ2V0PSdfYmxhbmsnOyBhLnJlbD0nbm9vcGVuZXIgbm9yZWZlcnJlcic7CiAgICAgICAgfQogICAgICB9Y2F0Y2goZSl7fQogICAgfSk7CiAgfQogIGlmKGRvY3VtZW50LnJlYWR5U3RhdGU9PT0nbG9hZGluZycpZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcscHJlcGFyZSx7b25jZTp0cnVlfSk7ZWxzZSBwcmVwYXJlKCk7CiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGZ1bmN0aW9uKGUpewogICAgdmFyIGE9ZS50YXJnZXQmJmUudGFyZ2V0LmNsb3Nlc3Q/ZS50YXJnZXQuY2xvc2VzdCgnYVtocmVmXScpOm51bGw7CiAgICBpZighYSlyZXR1cm47CiAgICB0cnl7dmFyIHU9bmV3IFVSTChhLmhyZWYsbG9jYXRpb24uaHJlZik7aWYoL15odHRwcz86JC8udGVzdCh1LnByb3RvY29sKSYmdS5vcmlnaW4hPT1sb2NhdGlvbi5vcmlnaW4mJiFhLmhhc0F0dHJpYnV0ZSgnZG93bmxvYWQnKSl7YS50YXJnZXQ9J19ibGFuayc7YS5yZWw9J25vb3BlbmVyIG5vcmVmZXJyZXInO319Y2F0Y2goZXJyKXt9CiAgfSx0cnVlKTsKfSkoKTsKPC9zY3JpcHQ+CgoKPHN0eWxlIGlkPSJhdHRpbGEtbW9iaWxlLWxheW91dC1yZXBhaXIiPgovKiBLSVrDgVLDk0xBRyBtZWdqZWxlbsOtdMOpcyDDqXMgcGFuZWxrZXplbMOpcyDigJMgYWRhdGxla8OpcsOpc2kgbG9naWthIHbDoWx0b3phdGxhbi4gKi8KQG1lZGlhIChtYXgtd2lkdGg6NzAwcHgpewogIGh0bWwsYm9keXt3aWR0aDoxMDAlO21heC13aWR0aDoxMDAlO292ZXJmbG93LXg6aGlkZGVuIWltcG9ydGFudDt9CiAgI2hlYWRlcnt6LWluZGV4OjEzMDA7cG9zaXRpb246cmVsYXRpdmUhaW1wb3J0YW50O3dpZHRoOjEwMCU7Ym94LXNpemluZzpib3JkZXItYm94O30KICAjbWFwe3dpZHRoOjEwMCUhaW1wb3J0YW50O2hlaWdodDo1OHZoIWltcG9ydGFudDttaW4taGVpZ2h0OjMyMHB4IWltcG9ydGFudDttYXgtaGVpZ2h0Om5vbmUhaW1wb3J0YW50O2JveC1zaXppbmc6Ym9yZGVyLWJveDt9CiAgI3NpZGV7d2lkdGg6MTAwJSFpbXBvcnRhbnQ7bWF4LXdpZHRoOjEwMCUhaW1wb3J0YW50O2JveC1zaXppbmc6Ym9yZGVyLWJveDtvdmVyZmxvdy14OmhpZGRlbiFpbXBvcnRhbnQ7b3ZlcmZsb3cteTp2aXNpYmxlIWltcG9ydGFudDt9CiAgI3NpZGUgPiAqe3dpZHRoOjEwMCUhaW1wb3J0YW50O21heC13aWR0aDoxMDAlIWltcG9ydGFudDttaW4td2lkdGg6MCFpbXBvcnRhbnQ7Ym94LXNpemluZzpib3JkZXItYm94O30KICAjc2lkZSAucGFuZWwsI3NpZGUgc2VjdGlvbi5wYW5lbHt3aWR0aDoxMDAlIWltcG9ydGFudDttYXgtd2lkdGg6MTAwJSFpbXBvcnRhbnQ7bWluLXdpZHRoOjAhaW1wb3J0YW50O2JveC1zaXppbmc6Ym9yZGVyLWJveDt9CiAgI3ZlaGljbGVMaXN0e21pbi13aWR0aDowIWltcG9ydGFudDt3aWR0aDoxMDAlIWltcG9ydGFudDttYXgtd2lkdGg6MTAwJSFpbXBvcnRhbnQ7b3ZlcmZsb3cteDphdXRvIWltcG9ydGFudDt9CiAgLnZlaGljbGUtY2FyZCwudmVoaWNsZUNhcmR7bWF4LXdpZHRoOjEwMCU7Ym94LXNpemluZzpib3JkZXItYm94O30KICAjYXR0aWxhTWFwUmVzdG9yZVBhbmVse2xlZnQ6OHB4IWltcG9ydGFudDtyaWdodDo4cHghaW1wb3J0YW50O3RvcDo3NnB4IWltcG9ydGFudDt3aWR0aDphdXRvIWltcG9ydGFudDttYXgtd2lkdGg6bm9uZSFpbXBvcnRhbnQ7bWF4LWhlaWdodDo0OHZoIWltcG9ydGFudDt6LWluZGV4OjQwMDAhaW1wb3J0YW50O30KICAjYXR0aWxhTWFwRnVsbHNjcmVlbkJ0bnt0b3A6NzZweCFpbXBvcnRhbnQ7cmlnaHQ6OHB4IWltcG9ydGFudDt6LWluZGV4OjM5MDAhaW1wb3J0YW50O30KICAuYXR0aWxhLW1vYmlsZS1wYW5lbC1mdWxsc2NyZWVue3Bvc2l0aW9uOmZpeGVkIWltcG9ydGFudDtpbnNldDowIWltcG9ydGFudDt3aWR0aDoxMDB2dyFpbXBvcnRhbnQ7aGVpZ2h0OjEwMGR2aCFpbXBvcnRhbnQ7bWF4LXdpZHRoOm5vbmUhaW1wb3J0YW50O21heC1oZWlnaHQ6bm9uZSFpbXBvcnRhbnQ7b3ZlcmZsb3c6YXV0byFpbXBvcnRhbnQ7ei1pbmRleDo1MDAwIWltcG9ydGFudDttYXJnaW46MCFpbXBvcnRhbnQ7Ym9yZGVyLXJhZGl1czowIWltcG9ydGFudDtwYWRkaW5nOjEycHghaW1wb3J0YW50O2JveC1zaXppbmc6Ym9yZGVyLWJveCFpbXBvcnRhbnQ7YmFja2dyb3VuZDp2YXIoLS1wYW5lbCwjMGQxODIwKSFpbXBvcnRhbnQ7LXdlYmtpdC1vdmVyZmxvdy1zY3JvbGxpbmc6dG91Y2g7fQogIC5hdHRpbGEtbW9iaWxlLXBhbmVsLWZ1bGxzY3JlZW4gLnBhbmVsQm9keXtvdmVyZmxvdzp2aXNpYmxlIWltcG9ydGFudDt9CiAgLmF0dGlsYS1tb2JpbGUtcGFuZWwtZnVsbHNjcmVlbiAuZm9ub2tXcmFwe21heC1oZWlnaHQ6NTVkdmghaW1wb3J0YW50O30KICAuYXR0aWxhLW1vYmlsZS1wYW5lbC1mdWxsc2NyZWVuIC52ZWhpY2xlQ2FyZHttaW4td2lkdGg6MCFpbXBvcnRhbnQ7fQogIC5hdHRpbGEtbW9iaWxlLXBhbmVsLWZ1bGxzY3JlZW4gLmF0dGlsYS1wYW5lbC1mdWxsc2NyZWVuLXRvZ2dsZXtwb3NpdGlvbjpzdGlja3k7dG9wOjA7ei1pbmRleDoxMDtmbG9hdDpyaWdodDt9CiAgI2F0dGlsYU1vYmlsZU1lbnVSZXN0b3Jle3Bvc2l0aW9uOmZpeGVkO2xlZnQ6OHB4O3RvcDo4cHg7ei1pbmRleDo2MDAwO3BhZGRpbmc6MTBweCAxMnB4O2JvcmRlcjoycHggc29saWQgIzY3YjlkZjtib3JkZXItcmFkaXVzOjEwcHg7YmFja2dyb3VuZDojMTIzMzQ3O2NvbG9yOiNmZmY7Zm9udC13ZWlnaHQ6OTAwO2JveC1zaGFkb3c6MCAycHggMTJweCAjMDAwOTt9Cn0KLmF0dGlsYS1wYW5lbC1mdWxsc2NyZWVuLXRvZ2dsZXtkaXNwbGF5OmlubGluZS1ibG9jazttYXJnaW46NXB4IDRweCA1cHggMDtwYWRkaW5nOjdweCA5cHg7Zm9udC13ZWlnaHQ6ODAwO2JvcmRlcjoxcHggc29saWQgIzU3OTNhZDtib3JkZXItcmFkaXVzOjdweDtiYWNrZ3JvdW5kOiMxMjMzNDc7Y29sb3I6I2ZmZjt9CiNhdHRpbGFNYXBSZXN0b3JlUGFuZWxbaGlkZGVuXXtkaXNwbGF5Om5vbmUhaW1wb3J0YW50O30KPC9zdHlsZT4KPHNjcmlwdCBpZD0iYXR0aWxhLW1vYmlsZS1sYXlvdXQtcmVwYWlyLXNjcmlwdCI+CihmdW5jdGlvbigpewogJ3VzZSBzdHJpY3QnOwogZnVuY3Rpb24gc2V0dXAoKXsKICB2YXIgbWVudT1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXR0aWxhTWFwUmVzdG9yZVBhbmVsJyk7CiAgaWYobWVudSl7CiAgIC8vIEEgdMOpcmvDqXBtZW7DvCBuZW0gaW5kdWxoYXQgbmFneSwga8O2esOpcHJlIGtlcsO8bMWRIHRha2Fyw7NwYW5lbGvDqW50IHRlbGVmb25vbi4KICAgaWYod2luZG93Lm1hdGNoTWVkaWEgJiYgd2luZG93Lm1hdGNoTWVkaWEoJyhtYXgtd2lkdGg6NzAwcHgpJykubWF0Y2hlcyl7bWVudS5zdHlsZS5kaXNwbGF5PSdub25lJzt9CiAgIHZhciByZXN0b3JlPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdHRpbGFNb2JpbGVNZW51UmVzdG9yZScpOwogICBpZighcmVzdG9yZSl7cmVzdG9yZT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtyZXN0b3JlLmlkPSdhdHRpbGFNb2JpbGVNZW51UmVzdG9yZSc7cmVzdG9yZS50eXBlPSdidXR0b24nO3Jlc3RvcmUudGV4dENvbnRlbnQ9J/Cfl7ogVMOJUkvDiVBNRU7DnCc7cmVzdG9yZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCdUw6lya8OpcGVrIG1lbsO8IG1lZ255aXTDoXNhJyk7ZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChyZXN0b3JlKTt9CiAgIHJlc3RvcmUub25jbGljaz1mdW5jdGlvbigpe3ZhciBtPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdHRpbGFNYXBSZXN0b3JlUGFuZWwnKTtpZighbSlyZXR1cm47bS5zdHlsZS5kaXNwbGF5PShtLnN0eWxlLmRpc3BsYXk9PT0nbm9uZSd8fGdldENvbXB1dGVkU3R5bGUobSkuZGlzcGxheT09PSdub25lJyk/J2Jsb2NrJzonbm9uZSc7fTsKICAgLy8gQSByw6lnaSB0w7ZybMWRIGVzZW3DqW55dCBhIGNhcHR1cmUgZsOhemlzYmFuIG1lZ8OhbGzDrXRqdWs6IGEgbWVuw7wgY3NhayBlbHJlanTFkWRpaywKICAgLy8gZXrDqXJ0IGEga8O8bMO2biBUw4lSS8OJUE1FTsOcIGdvbWJiYWwgYsOhcm1pa29yIMO6anJhIG1lZ255aXRoYXTDsy4KICAgbWVudS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZnVuY3Rpb24oZXYpe3ZhciBiPWV2LnRhcmdldCYmZXYudGFyZ2V0LmNsb3Nlc3Q/ZXYudGFyZ2V0LmNsb3Nlc3QoJ2J1dHRvbicpOm51bGw7aWYoYiYmKGIudGV4dENvbnRlbnR8fCcnKS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdwYW5lbCBlbHJlanTDqXNlJykpe2V2LnByZXZlbnREZWZhdWx0KCk7ZXYuc3RvcFByb3BhZ2F0aW9uKCk7ZXYuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7bWVudS5zdHlsZS5kaXNwbGF5PSdub25lJzt9fSx0cnVlKTsKICAgbWVudS5xdWVyeVNlbGVjdG9yQWxsKCdidXR0b24nKS5mb3JFYWNoKGZ1bmN0aW9uKGIpe2lmKChiLnRleHRDb250ZW50fHwnJykudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygncGFuZWwgZWxyZWp0w6lzZScpKWIudGV4dENvbnRlbnQ9J1BhbmVsIMO2c3N6ZWNzdWvDoXNhJzt9KTsKICB9CiAgLy8gVGVsamVzIGvDqXBlcm55xZFzIG1lZ255aXTDsyBtaW5kZW4gZsWRIHBhbmVsaGV6LCBhZGF0bG9naWthIMOpcmludMOpc2UgbsOpbGvDvGwuCiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI3NpZGUgLnBhbmVsJykuZm9yRWFjaChmdW5jdGlvbihwYW5lbCl7CiAgIGlmKHBhbmVsLmRhdGFzZXQuYXR0aWxhRnNCb3VuZD09PScxJylyZXR1cm47cGFuZWwuZGF0YXNldC5hdHRpbGFGc0JvdW5kPScxJzsKICAgdmFyIGg9cGFuZWwucXVlcnlTZWxlY3RvcignaDMnKTtpZighaClyZXR1cm47CiAgIHZhciBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2IudHlwZT0nYnV0dG9uJztiLmNsYXNzTmFtZT0nYXR0aWxhLXBhbmVsLWZ1bGxzY3JlZW4tdG9nZ2xlJztiLnRleHRDb250ZW50PSfim7YgUEFORUwgVEVMSkVTIEvDiVBFUk5ZxZAnOwogICBiLm9uY2xpY2s9ZnVuY3Rpb24oKXsKICAgIHZhciBhY3RpdmU9cGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnYXR0aWxhLW1vYmlsZS1wYW5lbC1mdWxsc2NyZWVuJyk7CiAgICBkb2N1bWVudC5ib2R5LnN0eWxlLm92ZXJmbG93PWFjdGl2ZT8naGlkZGVuJzonJzsKICAgIGIudGV4dENvbnRlbnQ9YWN0aXZlPyfinJUgVklTU1pBIEEgVEVMSkVTIExJU1TDgUhPWic6J+KbtiBQQU5FTCBURUxKRVMgS8OJUEVSTlnFkCc7CiAgICBpZihhY3RpdmUpe3BhbmVsLnN0eWxlLmRpc3BsYXk9J2Jsb2NrJztwYW5lbC5zY3JvbGxUb3A9MDt9CiAgIH07CiAgIGguYXBwZW5kQ2hpbGQoYik7CiAgfSk7CiAgLy8gS8OpcGVybnnFkW3DqXJldCB2w6FsdG96w6FzYWtvciBzZSBtYXJhZGpvbiBiZXJhZ2FkdCwga2Vza2VueSBlbHJlbmRlesOpcy4KICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJyxmdW5jdGlvbigpewogICBpZih3aW5kb3cubWF0Y2hNZWRpYSgnKG1pbi13aWR0aDo3MDFweCknKS5tYXRjaGVzKXtkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuYXR0aWxhLW1vYmlsZS1wYW5lbC1mdWxsc2NyZWVuJykuZm9yRWFjaChmdW5jdGlvbihwKXtwLmNsYXNzTGlzdC5yZW1vdmUoJ2F0dGlsYS1tb2JpbGUtcGFuZWwtZnVsbHNjcmVlbicpO30pO2RvY3VtZW50LmJvZHkuc3R5bGUub3ZlcmZsb3c9Jyc7fQogIH0pOwogfQogaWYoZG9jdW1lbnQucmVhZHlTdGF0ZT09PSdsb2FkaW5nJylkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJyxzZXR1cCx7b25jZTp0cnVlfSk7ZWxzZSBzZXR1cCgpOwp9KSgpOwo8L3NjcmlwdD4KCjxzY3JpcHQgaWQ9ImF0dGlsYS13ZWF0aGVyLXBhbmVsLXNjcmlwdCI+CihmdW5jdGlvbigpewogJ3VzZSBzdHJpY3QnOwogY29uc3QgJD1pZD0+ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpOwogbGV0IGJ1c3k9ZmFsc2UsIGxhc3RMb2FkZWRBdD0wLCBsYXN0V2VhdGhlcktleT0nJzsKIGNvbnN0IHBhbmVsPSQoJ2F0dGlsYVdlYXRoZXJQYW5lbCcpLCB0b2dnbGU9JCgnYXR0aWxhV2VhdGhlclRvZ2dsZScpOwogaWYoIXBhbmVsfHwhdG9nZ2xlKXJldHVybjsKIGZ1bmN0aW9uIHNldFN0YXR1cyhtc2csZXJyb3Ipe2NvbnN0IGU9JCgnYXR0aWxhV2VhdGhlclN0YXR1cycpO2UudGV4dENvbnRlbnQ9bXNnO2UuY2xhc3NMaXN0LnRvZ2dsZSgnZXJyb3InLCEhZXJyb3IpO30KIGZ1bmN0aW9uIG9wZW5QYW5lbCgpe3BhbmVsLmhpZGRlbj1mYWxzZTt0b2dnbGUuc2V0QXR0cmlidXRlKCdhcmlhLWV4cGFuZGVkJywndHJ1ZScpO2RvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmFkZCgnYXR0aWxhLXdlYXRoZXItb3BlbicpO2lmKCFsYXN0TG9hZGVkQXR8fERhdGUubm93KCktbGFzdExvYWRlZEF0PjEwKjYwKjEwMDApbG9hZFdlYXRoZXIoZmFsc2UpO30KIGZ1bmN0aW9uIGNsb3NlUGFuZWwoKXtwYW5lbC5oaWRkZW49dHJ1ZTt0b2dnbGUuc2V0QXR0cmlidXRlKCdhcmlhLWV4cGFuZGVkJywnZmFsc2UnKTtkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5yZW1vdmUoJ2F0dGlsYS13ZWF0aGVyLW9wZW4nKTt9CiBmdW5jdGlvbiBsb2NhdGlvbk5vdygpewogIGxldCBsYXQ9TmFOLGxvbj1OYU4sbGFiZWw9Jyc7CiAgdHJ5e2lmKHR5cGVvZiBteVBvcyE9PSd1bmRlZmluZWQnJiZteVBvcyYmTnVtYmVyLmlzRmluaXRlKCtteVBvcy5sYXQpJiZOdW1iZXIuaXNGaW5pdGUoK215UG9zLmxvbikpe2xhdD0rbXlQb3MubGF0O2xvbj0rbXlQb3MubG9uO2xhYmVsPSdTYWrDoXQgR1BTLWhlbHl6ZXQnO319Y2F0Y2goZSl7fQogIGlmKCFOdW1iZXIuaXNGaW5pdGUobGF0KXx8IU51bWJlci5pc0Zpbml0ZShsb24pKXsKICAgY29uc3QgYT1wYXJzZUZsb2F0KCQoJ2dwc0xhdCcpPy50ZXh0Q29udGVudCksYj1wYXJzZUZsb2F0KCQoJ2dwc0xvbicpPy50ZXh0Q29udGVudCk7CiAgIGlmKE51bWJlci5pc0Zpbml0ZShhKSYmTnVtYmVyLmlzRmluaXRlKGIpKXtsYXQ9YTtsb249YjtsYWJlbD0nR1BTLWtvb3JkaW7DoXRhJzt9CiAgfQogIGlmKCFOdW1iZXIuaXNGaW5pdGUobGF0KXx8IU51bWJlci5pc0Zpbml0ZShsb24pKXsKICAgdHJ5e2lmKHR5cGVvZiBtYXAhPT0ndW5kZWZpbmVkJyYmbWFwKXtjb25zdCBjPW1hcC5nZXRDZW50ZXIoKTtsYXQ9Yy5sYXQ7bG9uPWMubG5nO2xhYmVsPSdBIHTDqXJrw6lwIGvDtnrDqXBwb250amEgKG5lbSBHUFMtaGVseXpldCknO319Y2F0Y2goZSl7fQogIH0KICBpZighTnVtYmVyLmlzRmluaXRlKGxhdCl8fCFOdW1iZXIuaXNGaW5pdGUobG9uKSl7bGF0PTQ3LjQ5Nzk7bG9uPTE5LjA0MDI7bGFiZWw9J0J1ZGFwZXN0IHTDqXJrw6lwaSBhbGFwaGVseXpldCAobmVtIEdQUy1oZWx5emV0KSc7fQogIHJldHVybiB7bGF0LGxvbixsYWJlbCxrZXk6bGF0LnRvRml4ZWQoMykrJywnK2xvbi50b0ZpeGVkKDMpfTsKIH0KIGZ1bmN0aW9uIHdlYXRoZXJUZXh0KGNvZGUpe2NvbnN0IGM9TnVtYmVyKGNvZGUpO2lmKGM9PT0wKXJldHVybiAnRGVyw7xsdCc7aWYoYz09PTEpcmV0dXJuICdUw7ZiYm55aXJlIGRlcsO8bHQnO2lmKGM9PT0yKXJldHVybiAnUsOpc3piZW4gZmVsaMWRcyc7aWYoYz09PTMpcmV0dXJuICdCb3J1bHQnO2lmKFs0NSw0OF0uaW5jbHVkZXMoYykpcmV0dXJuICdLw7ZkJztpZihbNTEsNTMsNTVdLmluY2x1ZGVzKGMpKXJldHVybiAnU3ppdMOhbMOhcyc7aWYoWzU2LDU3XS5pbmNsdWRlcyhjKSlyZXR1cm4gJ8OTbm9zIHN6aXTDoWzDoXMnO2lmKFs2MSw2Myw2NV0uaW5jbHVkZXMoYykpcmV0dXJuICdFc8WRJztpZihbNjYsNjddLmluY2x1ZGVzKGMpKXJldHVybiAnw5Nub3MgZXPFkSc7aWYoWzcxLDczLDc1LDc3XS5pbmNsdWRlcyhjKSlyZXR1cm4gJ0jDsyc7aWYoWzgwLDgxLDgyXS5pbmNsdWRlcyhjKSlyZXR1cm4gJ1rDoXBvcic7aWYoWzg1LDg2XS5pbmNsdWRlcyhjKSlyZXR1cm4gJ0jDs3rDoXBvcic7aWYoWzk1LDk2LDk5XS5pbmNsdWRlcyhjKSlyZXR1cm4gJ1ppdmF0YXInO3JldHVybiAnTklOQ1MgQURBVCc7fQogZnVuY3Rpb24gZm10KHYsdW5pdCxkaWdpdHM9MCl7Y29uc3Qgbj1OdW1iZXIodik7cmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKT9uLnRvTG9jYWxlU3RyaW5nKCdodS1IVScse21heGltdW1GcmFjdGlvbkRpZ2l0czpkaWdpdHN9KSt1bml0OidOSU5DUyBBREFUJzt9CiBmdW5jdGlvbiB0aWxlKGxhYmVsLHZhbHVlLHVuaXQsZGlnaXRzPTApe3JldHVybiAnPGRpdiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItdGlsZSI+PHNwYW4+JytsYWJlbCsnPC9zcGFuPjxzdHJvbmc+JytmbXQodmFsdWUsdW5pdCxkaWdpdHMpKyc8L3N0cm9uZz48L2Rpdj4nO30KIGZ1bmN0aW9uIGhvdXJseVdpbmRvdyhkYXRhKXsKICBjb25zdCBoPWRhdGEmJmRhdGEuaG91cmx5O2lmKCFofHwhQXJyYXkuaXNBcnJheShoLnRpbWUpfHwhQXJyYXkuaXNBcnJheShoLnRlbXBlcmF0dXJlXzJtKSlyZXR1cm4gW107CiAgbGV0IGlkeD0tMTtjb25zdCBjdXJyZW50PWRhdGEuY3VycmVudCYmZGF0YS5jdXJyZW50LnRpbWU7CiAgaWYoY3VycmVudCl7aWR4PWgudGltZS5pbmRleE9mKGN1cnJlbnQpO2lmKGlkeDwwKXtsZXQgYmVzdD1JbmZpbml0eTtmb3IobGV0IGk9MDtpPGgudGltZS5sZW5ndGg7aSsrKXtjb25zdCBkaWZmPU1hdGguYWJzKG5ldyBEYXRlKGgudGltZVtpXSkuZ2V0VGltZSgpLW5ldyBEYXRlKGN1cnJlbnQpLmdldFRpbWUoKSk7aWYoTnVtYmVyLmlzRmluaXRlKGRpZmYpJiZkaWZmPGJlc3Qpe2Jlc3Q9ZGlmZjtpZHg9aTt9fX19CiAgaWYoaWR4PDApe2NvbnN0IG5vdz1EYXRlLm5vdygpO2ZvcihsZXQgaT0wO2k8aC50aW1lLmxlbmd0aDtpKyspe2NvbnN0IHQ9bmV3IERhdGUoaC50aW1lW2ldKS5nZXRUaW1lKCk7aWYodDw9bm93KWlkeD1pO319CiAgaWYoaWR4PDApcmV0dXJuIFtdOwogIHJldHVybiBoLnRlbXBlcmF0dXJlXzJtLnNsaWNlKE1hdGgubWF4KDAsaWR4LTIzKSxpZHgrMSkubWFwKE51bWJlcikuZmlsdGVyKE51bWJlci5pc0Zpbml0ZSk7CiB9CiBmdW5jdGlvbiBtaW5tYXgoYXJyKXtjb25zdCBhPWFyci5maWx0ZXIoTnVtYmVyLmlzRmluaXRlKTtyZXR1cm4gYS5sZW5ndGg/e21pbjpNYXRoLm1pbiguLi5hKSxtYXg6TWF0aC5tYXgoLi4uYSksY291bnQ6YS5sZW5ndGh9Om51bGw7fQogYXN5bmMgZnVuY3Rpb24gZ2V0SnNvbih1cmwsdGltZW91dE1zPTE2MDAwKXtjb25zdCBjb250cm9sbGVyPXR5cGVvZiBBYm9ydENvbnRyb2xsZXIhPT0ndW5kZWZpbmVkJz9uZXcgQWJvcnRDb250cm9sbGVyKCk6bnVsbDtjb25zdCB0aW1lcj1jb250cm9sbGVyP3NldFRpbWVvdXQoKCk9PmNvbnRyb2xsZXIuYWJvcnQoKSx0aW1lb3V0TXMpOm51bGw7bGV0IHJlczt0cnl7cmVzPWF3YWl0IGZldGNoKHVybCx7Y2FjaGU6J25vLXN0b3JlJyxzaWduYWw6Y29udHJvbGxlcj9jb250cm9sbGVyLnNpZ25hbDp1bmRlZmluZWR9KTt9ZmluYWxseXtpZih0aW1lciljbGVhclRpbWVvdXQodGltZXIpO31pZighcmVzLm9rKXRocm93IG5ldyBFcnJvcignSFRUUCAnK3Jlcy5zdGF0dXMpO3JldHVybiBhd2FpdCByZXMuanNvbigpO30KIGFzeW5jIGZ1bmN0aW9uIGxvYWRXZWF0aGVyKGZvcmNlKXsKICBpZihidXN5KXJldHVybjtjb25zdCBsb2M9bG9jYXRpb25Ob3coKTsKICBpZighZm9yY2UmJmxhc3RMb2FkZWRBdCYmRGF0ZS5ub3coKS1sYXN0TG9hZGVkQXQ8MTAqNjAqMTAwMCYmbGFzdFdlYXRoZXJLZXk9PT1sb2Mua2V5KXJldHVybjsKICBidXN5PXRydWU7JCgnYXR0aWxhV2VhdGhlckxvY2F0aW9uJykudGV4dENvbnRlbnQ9bG9jLmxhYmVsKycgwrcgR1BTL2hlbHlrb29yZGluw6F0YTogJytsb2MubGF0LnRvRml4ZWQoNSkrJywgJytsb2MubG9uLnRvRml4ZWQoNSk7c2V0U3RhdHVzKCdIZWx5aSDDqXMgb3JzesOhZ29zLCBlbG3Dumx0IDI0IMOzcsOhcyBhZGF0b2sgbGVrw6lyw6lzZeKApicpOwogICQoJ2F0dGlsYVdlYXRoZXJDb250ZW50JykuaW5uZXJIVE1MPSc8ZGl2IGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tdXRlZCI+S2FwY3NvbMOzZMOhcyBheiBpZMWRasOhcsOhc2kgYWRhdGZvcnLDoXNob3rigKY8L2Rpdj4nOwogIHRyeXsKICAgY29uc3QgYmFzZT0naHR0cHM6Ly9hcGkub3Blbi1tZXRlby5jb20vdjEvZm9yZWNhc3Q/bGF0aXR1ZGU9JytlbmNvZGVVUklDb21wb25lbnQobG9jLmxhdCkrJyZsb25naXR1ZGU9JytlbmNvZGVVUklDb21wb25lbnQobG9jLmxvbikrJyZjdXJyZW50PXRlbXBlcmF0dXJlXzJtLHJlbGF0aXZlX2h1bWlkaXR5XzJtLGFwcGFyZW50X3RlbXBlcmF0dXJlLGlzX2RheSxwcmVjaXBpdGF0aW9uLHdlYXRoZXJfY29kZSxjbG91ZF9jb3ZlcixwcmVzc3VyZV9tc2wsd2luZF9zcGVlZF8xMG0sd2luZF9kaXJlY3Rpb25fMTBtJmhvdXJseT10ZW1wZXJhdHVyZV8ybSZkYWlseT10ZW1wZXJhdHVyZV8ybV9tYXgsdGVtcGVyYXR1cmVfMm1fbWluLHByZWNpcGl0YXRpb25fcHJvYmFiaWxpdHlfbWF4LHN1bnJpc2Usc3Vuc2V0JnBhc3RfZGF5cz0xJmZvcmVjYXN0X2RheXM9MSZ0aW1lem9uZT1hdXRvJzsKICAgY29uc3QgZGF0YT1hd2FpdCBnZXRKc29uKGJhc2UpO2lmKCFkYXRhfHwhZGF0YS5jdXJyZW50fHwhZGF0YS5kYWlseSl0aHJvdyBuZXcgRXJyb3IoJ0hpw6FueW9zIGhlbHlpIGlkxZFqw6Fyw6FzaSB2w6FsYXN6Jyk7CiAgIGNvbnN0IGM9ZGF0YS5jdXJyZW50LGQ9ZGF0YS5kYWlseSxkYXk9dj0+QXJyYXkuaXNBcnJheSh2KT92WzBdOnVuZGVmaW5lZDsKICAgY29uc3QgbG9jYWwyND1taW5tYXgoaG91cmx5V2luZG93KGRhdGEpKTsKICAgLy8gVMO2YmIgbWFneWFyb3JzesOhZ2kgbW9kZWxscsOhY3Nwb250OiBvcnN6w6Fnb3Mgw7Zzc3plaGFzb25sw610w6FzLCBuZW0gaGl2YXRhbG9zIG3DqXLFkcOhbGxvbcOhc2kgcmFuZ3Nvci4KICAgY29uc3QgcG9pbnRzPVtbJ0J1ZGFwZXN0Jyw0Ny40OTc5LDE5LjA0MDJdLFsnRGVicmVjZW4nLDQ3LjUzMTYsMjEuNjI3M10sWydTemVnZWQnLDQ2LjI1MzAsMjAuMTQxNF0sWydQw6ljcycsNDYuMDcyNywxOC4yMzIzXSxbJ0d5xZFyJyw0Ny42ODc1LDE3LjY1MDRdLFsnTWlza29sYycsNDguMTAzNSwyMC43Nzg0XSxbJ1N6b21iYXRoZWx5Jyw0Ny4yMzA3LDE2LjYyMThdLFsnS2Vjc2tlbcOpdCcsNDYuODk2NCwxOS42ODk3XSxbJ055w61yZWd5aMOhemEnLDQ3Ljk1NTQsMjEuNzE2N10sWydaYWxhZWdlcnN6ZWcnLDQ2Ljg0MTcsMTYuODQxNl1dOwogICBsZXQgY291bnRyeTI0PW51bGwsIGNvdW50cnlTdGF0dXM9J09yc3rDoWdvcyDDtnNzemVoYXNvbmzDrXTDoXM6IGJldMO2bHTDqXPigKYnOwogICB0cnl7CiAgICBjb25zdCBsYXRzPXBvaW50cy5tYXAocD0+cFsxXSkuam9pbignLCcpLGxvbnM9cG9pbnRzLm1hcChwPT5wWzJdKS5qb2luKCcsJyk7CiAgICBjb25zdCBuYXRpb25hbD1hd2FpdCBnZXRKc29uKCdodHRwczovL2FwaS5vcGVuLW1ldGVvLmNvbS92MS9mb3JlY2FzdD9sYXRpdHVkZT0nK2VuY29kZVVSSUNvbXBvbmVudChsYXRzKSsnJmxvbmdpdHVkZT0nK2VuY29kZVVSSUNvbXBvbmVudChsb25zKSsnJmN1cnJlbnQ9dGVtcGVyYXR1cmVfMm0maG91cmx5PXRlbXBlcmF0dXJlXzJtJnBhc3RfZGF5cz0xJmZvcmVjYXN0X2RheXM9MSZ0aW1lem9uZT1FdXJvcGUlMkZCdWRhcGVzdCcsMjAwMDApOwogICAgY29uc3Qgcm93cz1BcnJheS5pc0FycmF5KG5hdGlvbmFsKT9uYXRpb25hbDpbbmF0aW9uYWxdO2NvbnN0IG1pbnM9W10sbWF4cz1bXTsKICAgIHJvd3MuZm9yRWFjaChyb3c9Pntjb25zdCBtbT1taW5tYXgoaG91cmx5V2luZG93KHJvdykpO2lmKG1tKXttaW5zLnB1c2gobW0ubWluKTttYXhzLnB1c2gobW0ubWF4KTt9fSk7CiAgICBpZihtaW5zLmxlbmd0aCljb3VudHJ5MjQ9e21pbjpNYXRoLm1pbiguLi5taW5zKSxtYXg6TWF0aC5tYXgoLi4ubWF4cyksY291bnQ6bWlucy5sZW5ndGh9OwogICAgY291bnRyeVN0YXR1cz1jb3VudHJ5MjQ/JzEwIG1hZ3lhcm9yc3rDoWdpIG1vZGVsbHBvbnRiw7NsICcrY291bnRyeTI0LmNvdW50KycgcG9udCBhZGF0YSBhbGFwasOhbic6J05JTkNTIEFEQVQg4oCTIGF6IG9yc3rDoWdvcyDDtnNzemVoYXNvbmzDrXTDoXMgbmVtIMOpcmtlemV0dCBtZWcnOwogICB9Y2F0Y2goZSl7Y291bnRyeVN0YXR1cz0nTklOQ1MgQURBVCDigJMgYXogb3JzesOhZ29zIMO2c3N6ZWhhc29ubMOtdMOhcyBtb3N0IG5lbSDDqXJoZXTFkSBlbCc7fQogICBjb25zdCBzdW1tYXJ5PXdlYXRoZXJUZXh0KGMud2VhdGhlcl9jb2RlKTsKICAgY29uc3QgbG9jYWxUaWxlcz1sb2NhbDI0P3RpbGUoJ0VMTcOaTFQgMjQgw5NSQSDCtyBIRUxZSSBNSU5JTVVNJyxsb2NhbDI0Lm1pbiwnIMKwQycsMSkrdGlsZSgnRUxNw5pMVCAyNCDDk1JBIMK3IEhFTFlJIE1BWElNVU0nLGxvY2FsMjQubWF4LCcgwrBDJywxKTp0aWxlKCdFTE3DmkxUIDI0IMOTUkEgwrcgSEVMWUkgTUlO4oCTTUFYJywnTklOQ1MgQURBVCcsJycpOwogICBjb25zdCBuYXRpb25hbFRpbGVzPWNvdW50cnkyND90aWxlKCdFTE3DmkxUIDI0IMOTUkEgwrcgT1JTWsOBR09TIE1PREVMTC1NSU5JTVVNJyxjb3VudHJ5MjQubWluLCcgwrBDJywxKSt0aWxlKCdFTE3DmkxUIDI0IMOTUkEgwrcgT1JTWsOBR09TIE1PREVMTC1NQVhJTVVNJyxjb3VudHJ5MjQubWF4LCcgwrBDJywxKTp0aWxlKCdFTE3DmkxUIDI0IMOTUkEgwrcgT1JTWsOBR09TIE1JTuKAk01BWCcsJ05JTkNTIEFEQVQnLCcnKTsKICAgY29uc3QgaHRtbD0nPGRpdiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItc3VtbWFyeSI+JytzdW1tYXJ5KycgwrcgJytmbXQoYy50ZW1wZXJhdHVyZV8ybSwnIMKwQycsMSkrJzwvZGl2PicrIAogICAgJzxkaXYgY2xhc3M9ImF0dGlsYS13ZWF0aGVyLW11dGVkIiBzdHlsZT0ibWFyZ2luLWJvdHRvbTo4cHgiPjxiPk3DiVLDiVNJIEhFTFk6PC9iPiAnK2xvYy5sYWJlbCsnPGJyPjxiPktvb3JkaW7DoXRhOjwvYj4gJytsb2MubGF0LnRvRml4ZWQoNSkrJywgJytsb2MubG9uLnRvRml4ZWQoNSkrJzxicj48Yj5Nb2RlbGwgcsOhY3Nwb250amE6PC9iPiAnK2ZtdChkYXRhLmxhdGl0dWRlLCfCsCcsNCkrJywgJytmbXQoZGF0YS5sb25naXR1ZGUsJ8KwJyw0KSsnIMK3IG1hZ2Fzc8OhZzogJytmbXQoZGF0YS5lbGV2YXRpb24sJyBtJykrJzxicj48Yj5GaXppa2FpIG3DqXLFkXRvcm9ueSAvIGhpdmF0YWxvcyBtw6lyxZHDoWxsb23DoXM6PC9iPiBOSU5DUyBBREFUIOKAkyBheiBPcGVuLU1ldGVvIGV6ZW4gYSB2w6FsYXN6b24gbmVtIGFkIG1lZyBrb25rcsOpdCDDoWxsb23DoXNuZXZldCB2YWd5IHRvcm9ueWhlbHlldC48L2Rpdj4nKyAKICAgICc8ZGl2IGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tYWluIj4nK3RpbGUoJ0jFkMOJUlpFVCcsYy5hcHBhcmVudF90ZW1wZXJhdHVyZSwnIMKwQycsMSkrdGlsZSgnUMOBUkFUQVJUQUxPTScsYy5yZWxhdGl2ZV9odW1pZGl0eV8ybSwnICUnKSsKICAgIHRpbGUoJ01BSSBNSU5JTVVNJyxkYXkoZC50ZW1wZXJhdHVyZV8ybV9taW4pLCcgwrBDJywxKSt0aWxlKCdNQUkgTUFYSU1VTScsZGF5KGQudGVtcGVyYXR1cmVfMm1fbWF4KSwnIMKwQycsMSkrCiAgICB0aWxlKCdTWsOJTFNFQkVTU8OJRycsYy53aW5kX3NwZWVkXzEwbSwnIGttL2gnLDEpK3RpbGUoJ0NTQVBBRMOJSycsYy5wcmVjaXBpdGF0aW9uLCcgbW0nLDEpKwogICAgdGlsZSgnRkVMSMWQWkVUJyxjLmNsb3VkX2NvdmVyLCcgJScpK3RpbGUoJ0NTQVBBRMOJSyBFU8OJTFlFJyxkYXkoZC5wcmVjaXBpdGF0aW9uX3Byb2JhYmlsaXR5X21heCksJyAlJykrCiAgICAnPC9kaXY+PGgzIHN0eWxlPSJtYXJnaW46MTRweCAwIDZweDtmb250LXNpemU6MTZweCI+8J+TjSBFTE3DmkxUIDI0IMOTUkEg4oCTIEhFTFlJIE1JTklNVU0gLyBNQVhJTVVNPC9oMz48ZGl2IGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tYWluIj4nK2xvY2FsVGlsZXMrJzwvZGl2PjxoMyBzdHlsZT0ibWFyZ2luOjE0cHggMCA2cHg7Zm9udC1zaXplOjE2cHgiPvCfh63wn4e6IEVMTcOaTFQgMjQgw5NSQSDigJMgT1JTWsOBR09TIMOWU1NaRUhBU09OTMONVMOBUzwvaDM+PGRpdiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItbWFpbiI+JytuYXRpb25hbFRpbGVzKyc8L2Rpdj48ZGl2IGNsYXNzPSJhdHRpbGEtd2VhdGhlci1tdXRlZCIgc3R5bGU9Im1hcmdpbi10b3A6NnB4Ij4nK2NvdW50cnlTdGF0dXMrJy4gRXplayBPcGVuLU1ldGVvIG1vZGVsbHLDoWNzcG9udG9rYsOzbCBzesOhbcOtdG90dCDDqXJ0w6lrZWssIG5lbSBoaXZhdGFsb3Mgb3JzesOhZ29zIG3DqXLFkcOhbGxvbcOhc2kgcmVrb3Jkb2suPC9kaXY+JysgCiAgICAnPGRpdiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItbXV0ZWQiIHN0eWxlPSJtYXJnaW4tdG9wOjEwcHgiPkzDqWdueW9tw6FzOiAnK2ZtdChjLnByZXNzdXJlX21zbCwnIGhQYScpKycgwrcgU3rDqWxpcsOhbnk6ICcrZm10KGMud2luZF9kaXJlY3Rpb25fMTBtLCfCsCcpKyc8YnI+TmFwa2VsdGU6ICcrKGRheShkLnN1bnJpc2UpfHwnTklOQ1MgQURBVCcpKycgwrcgTmFwbnl1Z3RhOiAnKyhkYXkoZC5zdW5zZXQpfHwnTklOQ1MgQURBVCcpKyc8YnI+QWRhdCBpZMWRcG9udGphOiAnKyhjLnRpbWV8fCdOSU5DUyBBREFUJykrJyAoJysoZGF0YS50aW1lem9uZXx8J2hlbHlpIGlkxZEnKSsnKTxicj5Gb3Jyw6FzOiBPcGVuLU1ldGVvIEZvcmVjYXN0IEFQSSDCtyBlbG3Dumx0IDI0IMOzcsOhcyBoxZFtw6lyc8Opa2xldCDDs3LDoXMgYWRhdG9rYsOzbC48L2Rpdj4nOwogICAkKCdhdHRpbGFXZWF0aGVyQ29udGVudCcpLmlubmVySFRNTD1odG1sO2xhc3RMb2FkZWRBdD1EYXRlLm5vdygpO2xhc3RXZWF0aGVyS2V5PWxvYy5rZXk7c2V0U3RhdHVzKCdIZWx5aSBpZMWRasOhcsOhcyBmcmlzc8O8bHQuIEF6IGVsbcO6bHQgMjQgw7Nyw6FzIGhlbHlpIMOpcyBvcnN6w6Fnb3MgbW9kZWxsYWRhdG9rIG1lZ2plbGVuw610dmUsIGFob2wgZWzDqXJoZXTFkWsuJyxmYWxzZSk7CiAgfWNhdGNoKGUpe3NldFN0YXR1cygnQXogaWTFkWrDoXLDoXMgbW9zdCBuZW0gdMO2bHRoZXTFkSBiZTogJysoZSYmZS5uYW1lPT09J0Fib3J0RXJyb3InPydpZMWRdMO6bGzDqXDDqXMnOihlLm1lc3NhZ2V8fCdrYXBjc29sYXRpIGhpYmEnKSkrJy4gRWxsZW7FkXJpemQgYXogaW50ZXJuZXRrYXBjc29sYXRvdCwgbWFqZCBwcsOzYsOhbGQgw7pqcmEuJyx0cnVlKTskKCdhdHRpbGFXZWF0aGVyQ29udGVudCcpLmlubmVySFRNTD0nPGRpdiBjbGFzcz0iYXR0aWxhLXdlYXRoZXItbXV0ZWQiPk5JTkNTIEFEQVQg4oCTIG5lbSBqZWxlbsOtdMO8bmsgbWVnIGtpdGFsw6FsdCBoxZFtw6lyc8Opa2xldGV0IHZhZ3kgZWzFkXJlamVsesOpc3QuPC9kaXY+J30KICBmaW5hbGx5e2J1c3k9ZmFsc2U7fQogfQogdG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywoKT0+cGFuZWwuaGlkZGVuP29wZW5QYW5lbCgpOmNsb3NlUGFuZWwoKSk7CiAkKCdhdHRpbGFXZWF0aGVyQ2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGNsb3NlUGFuZWwpOwogJCgnYXR0aWxhV2VhdGhlclJlZnJlc2gnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT5sb2FkV2VhdGhlcih0cnVlKSk7CiBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJyxlPT57aWYoZS5rZXk9PT0nRXNjYXBlJyYmIXBhbmVsLmhpZGRlbiljbG9zZVBhbmVsKCk7fSk7CiBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywoKT0+e2lmKCFkb2N1bWVudC5oaWRkZW4mJiFwYW5lbC5oaWRkZW4mJighbGFzdExvYWRlZEF0fHxEYXRlLm5vdygpLWxhc3RMb2FkZWRBdD4xMCo2MCoxMDAwKSlsb2FkV2VhdGhlcihmYWxzZSk7fSk7Cn0pKCk7Cjwvc2NyaXB0Pgo8L2JvZHk+CjwvaHRtbD4=",calc:"PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9Imh1Ij4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9IlVURi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEuMCI+Cjx0aXRsZT5BdHRpbGEgQ2FsY3VsYXRvciBWMTwvdGl0bGU+CjxzdHlsZT4KYm9keXtiYWNrZ3JvdW5kOiMwYjBmMTQ7Y29sb3I6I2U1ZTdlYjtmb250LWZhbWlseTpBcmlhbDttYXJnaW46MDtwYWRkaW5nOjE1cHh9Ci5zZWN0aW9ue2JhY2tncm91bmQ6IzExMTgyNzttYXJnaW46MTJweCAwO3BhZGRpbmc6MTJweDtib3JkZXItcmFkaXVzOjEwcHh9CnRleHRhcmVhLGlucHV0e3dpZHRoOjEwMCU7cGFkZGluZzo4cHg7bWFyZ2luOjRweCAwO2JveC1zaXppbmc6Ym9yZGVyLWJveH0KYnV0dG9ue3BhZGRpbmc6OHB4IDEycHg7Y3Vyc29yOnBvaW50ZXJ9CnRhYmxle2JvcmRlci1jb2xsYXBzZTpjb2xsYXBzZTt3aWR0aDoxMDAlfQp0ZCx0aHtib3JkZXI6MXB4IHNvbGlkICMzMzM7cGFkZGluZzo2cHh9Ci5vdXR7YmFja2dyb3VuZDojMWYyOTM3O3BhZGRpbmc6OHB4O21hcmdpbi10b3A6NnB4O3doaXRlLXNwYWNlOnByZS13cmFwfQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5Pgo8aDE+8J+nriBBVFRJTEEgQ0FMQ1VMQVRPUiBWMTwvaDE+Cgo8ZGl2IGNsYXNzPSJzZWN0aW9uIj4KPGgyPjEuIEvDtmx0c8OpZ21lZ29zenTDoXMgKCUpPC9oMj4Kw5Zzc3plcyDDtnNzemVnOjxpbnB1dCBpZD0idG90IiB2YWx1ZT0iMTI2MDAiPgpBLEIsQy4uLiDDtnNzemVnZWsgKHNvcm9ua8OpbnQpOjx0ZXh0YXJlYSBpZD0ic2hhcmVzIj4yNjAwCjUxMDAKODEwCjQwMTAKODA8L3RleHRhcmVhPgo8YnV0dG9uIG9uY2xpY2s9ImNhbGNTaGFyZSgpIj5TesOhbW9sPC9idXR0b24+CjxkaXYgaWQ9InNoYXJlT3V0Ij48L2Rpdj4KPC9kaXY+Cgo8ZGl2IGNsYXNzPSJzZWN0aW9uIj4KPGgyPjIuIMOBcmVtZWzDqXM8L2gyPgpSw6lnaSDDoXIgPGlucHV0IGlkPSJvbGRwIiB2YWx1ZT0iMjAwIj4Kw5pqIMOhciA8aW5wdXQgaWQ9Im5ld3AiIHZhbHVlPSIzMDAiPgo8YnV0dG9uIG9uY2xpY2s9ImNhbGNSYWlzZSgpIj5TesOhbW9sPC9idXR0b24+CjxkaXYgaWQ9InJhaXNlT3V0IiBjbGFzcz0ib3V0Ij48L2Rpdj4KPC9kaXY+Cgo8ZGl2IGNsYXNzPSJzZWN0aW9uIj4KPGgyPjMuIE1lZ8OhbGzDsyB0w6F2b2xzw6Fnb2s8L2gyPgo8dGV4dGFyZWEgaWQ9ImRpc3QiPjEyMAoyNDAKMTgwCjM1MAo5MDwvdGV4dGFyZWE+CjxidXR0b24gb25jbGljaz0iY2FsY0Rpc3QoKSI+RWxlbXrDqXM8L2J1dHRvbj4KPGRpdiBpZD0iZGlzdE91dCI+PC9kaXY+CjwvZGl2PgoKPGRpdiBjbGFzcz0ic2VjdGlvbiI+CjxoMj40LiBNZW5ldGlkxZEgLyBTZWJlc3PDqWc8L2gyPgpUw6F2b2xzw6FnIChtKTxpbnB1dCBpZD0iZG0iIHZhbHVlPSI4MDAiPgpJZMWRIChwZXJjKTxpbnB1dCBpZD0idG0iIHZhbHVlPSIxMiI+CjxidXR0b24gb25jbGljaz0iY2FsY1NwZWVkKCkiPlNlYmVzc8OpZzwvYnV0dG9uPgo8ZGl2IGlkPSJzcGVlZE91dCIgY2xhc3M9Im91dCI+PC9kaXY+CjwvZGl2PgoKPGRpdiBjbGFzcz0ic2VjdGlvbiI+CjxoMj41LiBMZWp0xZEga2Fsa3Vsw6F0b3I8L2gyPgpUw6F2b2xzw6FnIChtKTxpbnB1dCBpZD0ibGVuIiB2YWx1ZT0iMTE4Ij4KRXpyZWzDqWsgKOKAsCk8aW5wdXQgaWQ9InBlcm0iIHZhbHVlPSIyNiI+CjxidXR0b24gb25jbGljaz0iY2FsY1Nsb3BlKCkiPlN6w6Ftb2w8L2J1dHRvbj4KPGRpdiBpZD0ic2xvcGVPdXQiIGNsYXNzPSJvdXQiPjwvZGl2Pgo8L2Rpdj4KCjxkaXYgY2xhc3M9InNlY3Rpb24iPgo8aDI+Ni4gTmFneW9iYiAvIGtpc2ViYiBhcsOhbnk8L2gyPgpSw6lnaTxpbnB1dCBpZD0idjEiIHZhbHVlPSIyMDAwIj4Kw5pqPGlucHV0IGlkPSJ2MiIgdmFsdWU9IjUwMDAiPgo8YnV0dG9uIG9uY2xpY2s9ImNhbGNSYXRpbygpIj5TesOhbW9sPC9idXR0b24+CjxkaXYgaWQ9InJhdGlvT3V0IiBjbGFzcz0ib3V0Ij48L2Rpdj4KPC9kaXY+Cgo8c2NyaXB0PgpmdW5jdGlvbiBjYWxjU2hhcmUoKXsKIGxldCB0PSt0b3QudmFsdWU7CiBsZXQgdmFscz1zaGFyZXMudmFsdWUudHJpbSgpLnNwbGl0KC9cbisvKS5tYXAoTnVtYmVyKTsKIGxldCBoPSc8dGFibGU+PHRyPjx0aD4jPC90aD48dGg+RnQ8L3RoPjx0aD4lPC90aD48L3RyPic7CiB2YWxzLmZvckVhY2goKHYsaSk9PmgrPWA8dHI+PHRkPiR7U3RyaW5nLmZyb21DaGFyQ29kZSg2NStpKX08L3RkPjx0ZD4ke3Z9PC90ZD48dGQ+JHsodi90KjEwMCkudG9GaXhlZCgyKX0lPC90ZD48L3RyPmApOwogaCs9JzwvdGFibGU+JzsKIHNoYXJlT3V0LmlubmVySFRNTD1oOwp9CmZ1bmN0aW9uIGNhbGNSYWlzZSgpewogbGV0IG89K29sZHAudmFsdWUsbj0rbmV3cC52YWx1ZTsKIHJhaXNlT3V0LnRleHRDb250ZW50PWBWw6FsdG96w6FzOiAkeyhuLW8pLnRvRml4ZWQoMil9IEZ0XG5FbWVsw6lzOiAkeygoKG4tbykvbykqMTAwKS50b0ZpeGVkKDIpfSAlYDsKfQpmdW5jdGlvbiBjYWxjRGlzdCgpewogbGV0IGE9ZGlzdC52YWx1ZS50cmltKCkuc3BsaXQoL1xuKy8pLm1hcChOdW1iZXIpOwogbGV0IHRvdGFsPWEucmVkdWNlKCh4LHkpPT54K3ksMCksIHJ1bj0wLCBhdmc9dG90YWwvYS5sZW5ndGg7CiBsZXQgaD0nPHRhYmxlPjx0cj48dGg+TWVnw6FsbMOzPC90aD48dGg+U3pha2FzejwvdGg+PHRoPkjDoXRyYTwvdGg+PHRoPk1lZ3RldHQgJTwvdGg+PHRoPkjDoXRyYSAlPC90aD48dGg+w4F0bGFnaG96ICU8L3RoPjwvdHI+JzsKIGEuZm9yRWFjaCgodixpKT0+ewogICBydW4rPXY7CiAgIGgrPWA8dHI+PHRkPiR7aSsxfTwvdGQ+PHRkPiR7dn08L3RkPjx0ZD4keyh0b3RhbC1ydW4pLnRvRml4ZWQoMCl9PC90ZD48dGQ+JHsocnVuL3RvdGFsKjEwMCkudG9GaXhlZCgxKX08L3RkPjx0ZD4keygodG90YWwtcnVuKS90b3RhbCoxMDApLnRvRml4ZWQoMSl9PC90ZD48dGQ+JHsodi9hdmcqMTAwKS50b0ZpeGVkKDEpfTwvdGQ+PC90cj5gOwogfSk7CiBoKz0nPC90YWJsZT4nOwogZGlzdE91dC5pbm5lckhUTUw9aDsKfQpmdW5jdGlvbiBjYWxjU3BlZWQoKXsKIGxldCBkPStkbS52YWx1ZSx0PSt0bS52YWx1ZTsKIGxldCBtcz1kLyh0KjYwKTsKIGxldCBrbWg9bXMqMy42Owogc3BlZWRPdXQudGV4dENvbnRlbnQ9YFNlYmVzc8OpZzogJHtrbWgudG9GaXhlZCgyKX0ga20vaFxuU2ViZXNzw6lnOiAke21zLnRvRml4ZWQoMil9IG0vc2A7Cn0KZnVuY3Rpb24gY2FsY1Nsb3BlKCl7CiBsZXQgbD0rbGVuLnZhbHVlLHA9K3Blcm0udmFsdWU7CiBsZXQgc3o9bCpwLzEwMDA7CiBzbG9wZU91dC50ZXh0Q29udGVudD1gU3ppbnRrw7xsw7ZuYnPDqWc6ICR7c3oudG9GaXhlZCgzKX0gbVxuTGVqdMWROiAkeyhwLzEwKS50b0ZpeGVkKDIpfSAlYDsKfQpmdW5jdGlvbiBjYWxjUmF0aW8oKXsKIGxldCBhPSt2MS52YWx1ZSxiPSt2Mi52YWx1ZTsKIHJhdGlvT3V0LnRleHRDb250ZW50PWBOw7Z2ZWtlZMOpczogJHsoKChiLWEpL2EpKjEwMCkudG9GaXhlZCgyKX0gJVxuUsOpZ2kgYXogw7pqbmFrOiAkeyhhL2IqMTAwKS50b0ZpeGVkKDIpfSAlYDsKfQpjYWxjU2hhcmUoKTtjYWxjUmFpc2UoKTtjYWxjRGlzdCgpO2NhbGNTcGVlZCgpO2NhbGNTbG9wZSgpO2NhbGNSYXRpbygpOwo8L3NjcmlwdD4KPC9ib2R5Pgo8L2h0bWw+"};
 const overlay=document.getElementById('attilaToolOverlay');
 const frame=document.getElementById('attilaToolFrame');
 const title=document.getElementById('attilaToolTitle');
 function openTool(which){
   const encoded=pages[which]; if(!encoded)return;
   try{const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));frame.srcdoc=new TextDecoder('utf-8').decode(bytes);}
   catch(e){title.textContent='BETÖLTÉSI HIBA – '+String(e.message||e);return;}
   title.textContent=which==='weather'?'🌦️ IDŐJÁRÁS – HELYI ÉS ORSZÁGOS':'🧮 SZÁMOLÁSI KISOKOS';
   overlay.style.display='block';document.body.style.overflow='hidden';
 }
 function closeTool(){overlay.style.display='none';document.body.style.overflow='';frame.srcdoc='';}
 document.querySelectorAll('[data-open-tool]').forEach(b=>b.addEventListener('click',()=>openTool(b.dataset.openTool)));
 document.getElementById('attilaToolBack').addEventListener('click',closeTool);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.style.display==='block')closeTool();});
})();
</script>


<div id="header">

  <div class="title">
    🚍 ATTILA KÖZLEKEDÉS – FIX41 · MÁTRIX + BALHÉ + FŐNÖK + GTFS KÖZÖS FELHŐ + PDF TÁR
  </div>

  <div id="feedBadge" class="badge warn">
    BKK: INDULÁS...
  </div>

  <div id="futarBadge" class="badge warn">
    FUTÁR: INDULÁS...
  </div>

  <div id="gpsBadge" class="badge warn">
    GPS: NINCS
  </div>

  <input
    id="apiKey"
    type="password"
    autocomplete="off"
    placeholder="BKK API-kulcs"
  >

  <button id="saveKey">
    MENTÉS
  </button>

  <button id="feedTest">
    FEED TESZT
  </button>

  <button id="fonokBtn" type="button">👑 FŐNÖK</button>

  <button id="gpsBtn">
    GPS
  </button>

  <button id="autoBtn">
    AUTO
  </button>

  <button id="modeToggle" type="button" aria-pressed="false">☀️ NAPPALI</button>
  <button id="attilaWeatherToggle" type="button" aria-expanded="false" aria-controls="attilaWeatherPanel">🌦 IDŐJÁRÁS</button>
  <button id="attilaCalculationsButton" type="button" aria-haspopup="dialog">🧮 SZÁMÍTÁSOK</button>
  <button id="autoFixBackBtn" type="button" title="Vissza az előző oldalra" style="display:inline-block!important;visibility:visible!important;opacity:1!important;position:relative;z-index:1000">⬅ VISSZA</button>
  <button id="autoFixRunBtn" type="button" title="Hibakeresés és biztonságos automatikus javítás">🛠 MINDENT KIJAVÍT</button>

</div>

<nav id="attilaMatrixBar" aria-label="MÁTRIX megjelenítés">
  <strong>▣ MÁTRIX MEGVILÁGÍTÁS</strong>
  <button id="attilaMatrixPower" type="button" aria-pressed="false">MÁTRIX: KI</button>
  <button id="attilaMatrixEdgePower" type="button" aria-pressed="false">OLDALFÉNY: KI</button>
  <label for="attilaMatrixMode">MEGJELENÍTÉS:</label>
  <select id="attilaMatrixMode">
    <option value="day">SIMA NAPPALI</option>
    <option value="eco">ENERGIATAKARÉKOS MATRIX</option>
    <option value="full">TELJES FÉNYŰ MATRIX</option>
    <option value="amber">AMBER MATRIX</option>
  </select>
  <label for="attilaMatrixSideColor">OLDALFÉNY:</label>
  <select id="attilaMatrixSideColor" aria-label="MÁTRIX oldalfény színe"><option value="red">PIROS</option><option value="green">ZÖLD</option><option value="blue">KÉK</option></select>
  <label for="attilaMatrixBrightness">FÉNYERŐ:</label>
  <input id="attilaMatrixBrightness" type="range" min="1" max="5" step="1" value="3" aria-label="MÁTRIX oldalfény erőssége">
  <output id="attilaMatrixBrightnessValue">60%</output>
  <span id="attilaMatrixStatus" aria-live="polite">Sima nappali mód · MÁTRIX kikapcsolva</span>
</nav>

<section id="attilaWeatherPanel" role="dialog" aria-modal="true" aria-labelledby="attilaWeatherTitle" hidden>
  <div class="attila-weather-head">
    <div><h2 id="attilaWeatherTitle">🌦 HELYI IDŐJÁRÁS</h2><div id="attilaWeatherLocation" class="attila-weather-muted">Helyadat betöltése…</div></div>
    <button id="attilaWeatherClose" type="button" aria-label="Időjárás bezárása">✕ BEZÁR</button>
  </div>
  <div id="attilaWeatherStatus" class="attila-weather-status">Az időjárási adatok lekérése még nem indult el.</div>
  <div id="attilaWeatherContent" class="attila-weather-content"><div class="attila-weather-muted">Nyomd meg az IDŐJÁRÁS gombot az aktuális adatok lekéréséhez.</div></div>
  <div class="attila-weather-actions"><button id="attilaWeatherRefresh" type="button">↻ FRISSÍTÉS</button><span class="attila-weather-muted">Forrás: Open-Meteo · valódi időjárási adatok</span></div>
</section>

<nav id="attilaExternalQuickLinks" aria-label="Külső közlekedési oldalak" style="display:flex;flex-wrap:wrap;gap:7px;padding:8px 10px;background:#0d1720;border-bottom:1px solid #344454;position:relative;z-index:500">
  <strong style="align-self:center;color:#d9e8f4">KÜLSŐ OLDALAK:</strong>
  <a href="https://online.winmenetrend.hu/futar/vehicles?more_info=2" target="_self" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #526579;border-radius:8px;color:#d9f0ff">FUTÁR JÁRMŰTÁBLA ↗</a>
  <a href="https://online.winmenetrend.hu/futar/history/lines" target="_self" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #526579;border-radius:8px;color:#d9f0ff">FUTÁR TÖRTÉNETI VONALAK ↗</a>
  <a href="https://online.winmenetrend.hu/" target="_self" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #526579;border-radius:8px;color:#d9f0ff">WINMENETREND ↗</a>
  <a href="https://bkk.hu/" target="_self" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #526579;border-radius:8px;color:#d9f0ff">BKK ↗</a>
  <a href="https://go.bkk.hu/" target="_self" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #526579;border-radius:8px;color:#d9f0ff">BKK GO ↗</a>
  <a href="https://holavonat.is/" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #c98cff;border-radius:8px;color:#f0dcff">HOL A VONAT? ↗</a>
  <a href="https://vonatinfo.kozlekedesiklub.hu/" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #c98cff;border-radius:8px;color:#f0dcff">VONATINFO ↗</a>
  <a href="https://utas.hu/?map=9/47.82045/18.91772" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #c98cff;border-radius:8px;color:#f0dcff">UTAS TÉRKÉP ↗</a>
  <a href="https://futar.bkk.hu/?map=15/47.59909/19.05064" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:7px 10px;border:1px solid #55aaff;border-radius:8px;color:#d9f0ff">BKK FUTÁR ↗</a>
  <button id="fix31StopLinkToggle" type="button" aria-haspopup="dialog" aria-controls="fix31StopLinksOverlay" style="display:inline-block;padding:7px 10px;border-radius:8px;cursor:pointer">📍 GYORS MEGÁLLÓK · 24 URL ↗</button>
</nav>


<section id="fix31StopLinksOverlay" hidden role="dialog" aria-modal="true" aria-labelledby="fix31StopLinksTitle">
  <div id="fix31StopLinksPanel">
    <div id="fix31StopLinksHead">
      <h2 id="fix31StopLinksTitle">📍 GYORS MEGÁLLÓLINKTÁR · REALTIMENEXT</h2>
      <button id="fix31StopLinksClose" type="button">✕ BEZÁRÁS</button>
      <input id="fix31StopLinksSearch" type="search" placeholder="Megálló neve, iránya vagy stop ID…" autocomplete="off" aria-label="Gyors megállólinkek keresése">
    </div>
    <div id="fix31StopLinksCount">24 előre megadott megállóhivatkozás · megnyitás külön böngészőlapon</div>
    <div id="fix31StopLinksGrid">
<a class="fix31StopLink" data-stop-search="vörösvári út és bécsi út sarok kifelé f00680" href="https://realtimenext.hu/embed/bkv/stops/F00680/schedule" target="_blank" rel="noopener noreferrer" aria-label="Vörösvári út és Bécsi út sarok – Kifelé megnyitása új lapon"><strong>Vörösvári út és Bécsi út sarok</strong><span>Kifelé</span><em>GTFS / stop ID: F00680 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="vörösvári út és bécsi út sarok minden irányba csf00680" href="https://realtimenext.hu/embed/bkv/stops/CSF00680/schedule" target="_blank" rel="noopener noreferrer" aria-label="Vörösvári út és Bécsi út sarok – Minden irányba megnyitása új lapon"><strong>Vörösvári út és Bécsi út sarok</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00680 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bm – nád utca 243-as busz f00457" href="https://realtimenext.hu/embed/bkv/stops/F00457/schedule" target="_blank" rel="noopener noreferrer" aria-label="BM – Nád utca – 243-as busz megnyitása új lapon"><strong>BM – Nád utca</strong><span>243-as busz</span><em>GTFS / stop ID: F00457 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bm – nád utca minden irányba csf00457" href="https://realtimenext.hu/embed/bkv/stops/CSF00457/schedule" target="_blank" rel="noopener noreferrer" aria-label="BM – Nád utca – Minden irányba megnyitása új lapon"><strong>BM – Nád utca</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00457 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bm – csobánka tér (hév-állomás) minden irányba cs008940" href="https://realtimenext.hu/embed/bkv/stops/CS008940/schedule" target="_blank" rel="noopener noreferrer" aria-label="BM – Csobánka tér (HÉV-állomás) – Minden irányba megnyitása új lapon"><strong>BM – Csobánka tér (HÉV-állomás)</strong><span>Minden irányba</span><em>GTFS / stop ID: CS008940 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bm – gulácsy lajos utca minden irányba csf00438" href="https://realtimenext.hu/embed/bkv/stops/CSF00438/schedule" target="_blank" rel="noopener noreferrer" aria-label="BM – Gulácsy Lajos utca – Minden irányba megnyitása új lapon"><strong>BM – Gulácsy Lajos utca</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00438 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="szentendre, egyetem minden irányba cs008438" href="https://realtimenext.hu/embed/bkv/stops/CS008438/schedule" target="_blank" rel="noopener noreferrer" aria-label="Szentendre, Egyetem – Minden irányba megnyitása új lapon"><strong>Szentendre, Egyetem</strong><span>Minden irányba</span><em>GTFS / stop ID: CS008438 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="szentendre, papírgyár minden irányba cs008436" href="https://realtimenext.hu/embed/bkv/stops/CS008436/schedule" target="_blank" rel="noopener noreferrer" aria-label="Szentendre, Papírgyár – Minden irányba megnyitása új lapon"><strong>Szentendre, Papírgyár</strong><span>Minden irányba</span><em>GTFS / stop ID: CS008436 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="aquincum minden irányba csf00667" href="https://realtimenext.hu/embed/bkv/stops/CSF00667/schedule" target="_blank" rel="noopener noreferrer" aria-label="Aquincum – Minden irányba megnyitása új lapon"><strong>Aquincum</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00667 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="pomáz (hév-állomás) minden irányba cs008434" href="https://realtimenext.hu/embed/bkv/stops/CS008434/schedule" target="_blank" rel="noopener noreferrer" aria-label="Pomáz (HÉV-állomás) – Minden irányba megnyitása új lapon"><strong>Pomáz (HÉV-állomás)</strong><span>Minden irányba</span><em>GTFS / stop ID: CS008434 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="pomáz, dózsa györgy utca menetrend cs009170" href="https://realtimenext.hu/embed/bkv/stops/CS009170/schedule" target="_blank" rel="noopener noreferrer" aria-label="Pomáz, Dózsa György utca – Menetrend megnyitása új lapon"><strong>Pomáz, Dózsa György utca</strong><span>Menetrend</span><em>GTFS / stop ID: CS009170 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="nyugati pályaudvar máv-vonatok · minden irányban 005510033" href="https://realtimenext.hu/embed/bkv/stops/005510033/schedule" target="_blank" rel="noopener noreferrer" aria-label="Nyugati pályaudvar – MÁV-vonatok · minden irányban megnyitása új lapon"><strong>Nyugati pályaudvar</strong><span>MÁV-vonatok · minden irányban</span><em>GTFS / stop ID: 005510033 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bécsi út (bojtár utca) – cng-kút megálló / helyszín 123833" href="https://realtimenext.hu/embed/bkv/stops/123833/schedule" target="_blank" rel="noopener noreferrer" aria-label="Bécsi út (Bojtár utca) – CNG-kút – Megálló / helyszín megnyitása új lapon"><strong>Bécsi út (Bojtár utca) – CNG-kút</strong><span>Megálló / helyszín</span><em>GTFS / stop ID: 123833 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="bécsi út (bojtár utca) minden irányba csf00520" href="https://realtimenext.hu/embed/bkv/stops/CSF00520/schedule" target="_blank" rel="noopener noreferrer" aria-label="Bécsi út (Bojtár utca) – Minden irányba megnyitása új lapon"><strong>Bécsi út (Bojtár utca)</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00520 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="budakalász, auchan áruház minden irányba 009630" href="https://realtimenext.hu/embed/bkv/stops/009630/schedule" target="_blank" rel="noopener noreferrer" aria-label="Budakalász, Auchan áruház – Minden irányba megnyitása új lapon"><strong>Budakalász, Auchan áruház</strong><span>Minden irányba</span><em>GTFS / stop ID: 009630 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="festo (óbuda, csillaghegyi út) menetrend 040591" href="https://realtimenext.hu/embed/bkv/stops/040591/schedule" target="_blank" rel="noopener noreferrer" aria-label="FESTO (Óbuda, Csillaghegyi út) – Menetrend megnyitása új lapon"><strong>FESTO (Óbuda, Csillaghegyi út)</strong><span>Menetrend</span><em>GTFS / stop ID: 040591 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="kőbánya, kocka utca minden irányba csf01830" href="https://realtimenext.hu/embed/bkv/stops/CSF01830/schedule" target="_blank" rel="noopener noreferrer" aria-label="Kőbánya, Kocka utca – Minden irányba megnyitása új lapon"><strong>Kőbánya, Kocka utca</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF01830 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="óbuda, rendelőintézet (sztk) minden irányba csf00584" href="https://realtimenext.hu/embed/bkv/stops/CSF00584/schedule" target="_blank" rel="noopener noreferrer" aria-label="Óbuda, Rendelőintézet (SZTK) – Minden irányba megnyitása új lapon"><strong>Óbuda, Rendelőintézet (SZTK)</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00584 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="szentlélek tér minden irányba csf00621" href="https://realtimenext.hu/embed/bkv/stops/CSF00621/schedule" target="_blank" rel="noopener noreferrer" aria-label="Szentlélek tér – Minden irányba megnyitása új lapon"><strong>Szentlélek tér</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00621 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="kolosy tér minden irányba csf00137" href="https://realtimenext.hu/embed/bkv/stops/CSF00137/schedule" target="_blank" rel="noopener noreferrer" aria-label="Kolosy tér – Minden irányba megnyitása új lapon"><strong>Kolosy tér</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00137 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="hűvösvölgy minden irányba cs007976" href="https://realtimenext.hu/embed/bkv/stops/CS007976/schedule" target="_blank" rel="noopener noreferrer" aria-label="Hűvösvölgy – Minden irányba megnyitása új lapon"><strong>Hűvösvölgy</strong><span>Minden irányba</span><em>GTFS / stop ID: CS007976 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="kőbánya, újhegyi sétány minden irányba csf01841" href="https://realtimenext.hu/embed/bkv/stops/CSF01841/schedule" target="_blank" rel="noopener noreferrer" aria-label="Kőbánya, Újhegyi sétány – Minden irányba megnyitása új lapon"><strong>Kőbánya, Újhegyi sétány</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF01841 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="flórián tér minden irányba csf00611" href="https://realtimenext.hu/embed/bkv/stops/CSF00611/schedule" target="_blank" rel="noopener noreferrer" aria-label="Flórián tér – Minden irányba megnyitása új lapon"><strong>Flórián tér</strong><span>Minden irányba</span><em>GTFS / stop ID: CSF00611 · MENETREND MEGNYITÁSA ↗</em></a>
<a class="fix31StopLink" data-stop-search="szentendre, hév-állomás menetrend 09142223" href="https://realtimenext.hu/embed/bkv/stops/09142223/schedule" target="_blank" rel="noopener noreferrer" aria-label="Szentendre, HÉV-állomás – Menetrend megnyitása új lapon"><strong>Szentendre, HÉV-állomás</strong><span>Menetrend</span><em>GTFS / stop ID: 09142223 · MENETREND MEGNYITÁSA ↗</em></a>
    </div>
    <div id="fix31StopLinksEmpty">Nincs ilyen megálló a gyorslinkek között.</div>
    <p id="fix31StopLinksNote">A hivatkozások a megadott RealtimeNext-címeket nyitják meg. A tényleges indulási percek és az oldal elérhetősége a külső szolgáltató aktuális adatától függ; az Attila Közlekedés nem helyettesíti és nem hamisítja ezeket az adatokat. A külön lapon megnyitott oldal bezárásával visszatérhetsz az alkalmazáshoz.</p>
  </div>
</section>
<script id="fix31-stop-url-library-js">
(()=>{
 const overlay=document.getElementById('fix31StopLinksOverlay');
 const open=document.getElementById('fix31StopLinkToggle');
 const close=document.getElementById('fix31StopLinksClose');
 const search=document.getElementById('fix31StopLinksSearch');
 const grid=document.getElementById('fix31StopLinksGrid');
 const empty=document.getElementById('fix31StopLinksEmpty');
 const count=document.getElementById('fix31StopLinksCount');
 if(!overlay||!open||!close||!search||!grid)return;
 const cards=[...grid.querySelectorAll('.fix31StopLink')];
 function show(){overlay.hidden=false;document.body.style.overflow='hidden';search.focus();}
 function hide(){overlay.hidden=true;document.body.style.overflow='';open.focus();}
 function filter(){const q=search.value.trim().toLocaleLowerCase('hu-HU');let visible=0;for(const card of cards){const yes=!q||card.dataset.stopSearch.includes(q);card.hidden=!yes;if(yes)visible++;}if(empty)empty.style.display=visible?'none':'block';if(count)count.textContent=visible+' / '+cards.length+' megállóhivatkozás · külön böngészőlapon nyílik meg';}
 open.addEventListener('click',show);close.addEventListener('click',hide);
 overlay.addEventListener('click',e=>{if(e.target===overlay)hide();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)hide();});
 search.addEventListener('input',filter);
 filter();
})();
</script>

<div id="map"></div>

<aside id="side">

<!-- FIX35: közvetlen elérés a szolgáltatói keresőkhöz, GPS-hez és járműpanelekhez -->
<nav id="fix35QuickNav" aria-label="Gyors navigáció">
  <strong>GYORS ELÉRÉS</strong>
  <a href="#fix35ProviderSearch">VOLÁN / MÁV MEGÁLLÓKERESŐ</a>
  <a href="#fix35GpsPanel">GPS-HELYADATOK</a>
  <a href="#fix32SixSearchPanel">6 KERESŐ</a>
  <a href="#fix32VehicleFocusPanel">JÁRMŰPANELEK</a>
  <a href="#fix33VolanMatrixPanel">VOLÁN MÁTRIX</a>
  <a href="#fix34MavMatrixPanel">MÁV MÁTRIX</a>
</nav>

<section class="panel fix35Panel" id="fix35ProviderSearch">
  <h3>🚏 VOLÁN ÉS MÁV · KÜLÖN MEGÁLLÓKERESŐ</h3>
  <p class="small">Mindkét szolgáltatónál külön kereshetsz GTFS stop_id / stop_code alapján, vagy a megálló nevének beírásával. A találat kiválasztása automatikusan átadja a valódi GTFS-azonosítót a megfelelő indulási MÁTRIX-nak. A kereső csak a ténylegesen betöltött ZIP megállóadatait használja.</p>
  <div class="fix35ProviderBlock" data-provider="VOLAN">
    <h4>🟠 VOLÁN MEGÁLLÓKERESŐ</h4>
    <label for="fix35VolanId">GTFS-SZÁM SZERINT</label>
    <div class="fix35SearchRow"><input id="fix35VolanId" type="search" autocomplete="off" placeholder="Pl. volan_778806_99 vagy stop_code"><button id="fix35VolanIdGo" type="button">ID KERESÉSE</button></div>
    <div id="fix35VolanIdResults" class="fix35SearchResults" aria-live="polite">Írd be a VOLÁN GTFS stop_id-t vagy stop_code-ot.</div>
    <label for="fix35VolanName">MEGÁLLÓNÉV SZERINT</label>
    <div class="fix35SearchRow"><input id="fix35VolanName" type="search" autocomplete="off" placeholder="Pl. Szentendre autóbusz-állomás, Pomáz"><button id="fix35VolanNameGo" type="button">NÉV KERESÉSE</button></div>
    <div id="fix35VolanNameResults" class="fix35SearchResults" aria-live="polite">A név szerinti találatok a betöltött VOLÁN stops.txt-ből származnak.</div>
  </div>
  <div class="fix35ProviderBlock" data-provider="MAV">
    <h4>🟤 MÁV MEGÁLLÓKERESŐ</h4>
    <label for="fix35MavId">GTFS-SZÁM SZERINT</label>
    <div class="fix35SearchRow"><input id="fix35MavId" type="search" autocomplete="off" placeholder="MÁV GTFS stop_id / stop_code"><button id="fix35MavIdGo" type="button">ID KERESÉSE</button></div>
    <div id="fix35MavIdResults" class="fix35SearchResults" aria-live="polite">Írd be a MÁV GTFS stop_id-t vagy stop_code-ot.</div>
    <label for="fix35MavName">ÁLLOMÁSNÉV SZERINT</label>
    <div class="fix35SearchRow"><input id="fix35MavName" type="search" autocomplete="off" placeholder="Pl. Budapest-Nyugati, Szentendre"><button id="fix35MavNameGo" type="button">NÉV KERESÉSE</button></div>
    <div id="fix35MavNameResults" class="fix35SearchResults" aria-live="polite">Az állomásnév szerinti találatok a betöltött MÁV stops.txt-ből származnak.</div>
  </div>
</section>

<section class="panel fix35Panel" id="fix35GpsPanel">
  <h3>📍 GPS · SAJÁT HELYZET ÉS KÖRNYÉKBELI MEGÁLLÓK</h3>
  <p class="small">A GPS-gomb a böngésző helyengedélyét kéri. A koordináták, pontosság és a legközelebbi megálló a telefon vagy számítógép tényleges helyzetéből származik.</p>
  <div class="fix35GpsActions"><button id="fix35GpsStart" type="button">📍 GPS-HELYZET MEGHATÁROZÁSA / FRISSÍTÉSE</button><button id="fix35GpsNearestBtn" type="button">LEGKÖZELEBBI GTFS-MEGÁLLÓK</button></div>
  <div class="fix35GpsGrid">
    <div><b>GPS ÁLLAPOT</b><span id="fix35GpsState">GPS: NINCS ADAT</span></div>
    <div><b>SZÉLESSÉG</b><span id="fix35GpsLat">NINCS ADAT</span></div>
    <div><b>HOSSZÚSÁG</b><span id="fix35GpsLon">NINCS ADAT</span></div>
    <div><b>PONTOSSÁG</b><span id="fix35GpsAcc">NINCS ADAT</span></div>
    <div><b>LEGKÖZELEBBI MEGÁLLÓ</b><span id="fix35GpsNearest">NINCS ADAT</span></div>
    <div class="wide"><b>FÖLDRAJZI CÍM</b><span id="fix35GpsAddress">NINCS ADAT – GPS-helyzet szükséges</span></div>
  </div>
  <div class="small" id="fix35GpsHint">A környékbeli megállók listájához a megfelelő BKK, VOLÁN vagy MÁV GTFS ZIP-nek is be kell lennie töltve ezen az eszközön.</div>
</section>

  <section id="attilaCalendarPanel" aria-label="Évnap és hét naptár">
    <h3>▦ ÉV NAPJAI</h3>
    <div class="atcal-grid">
      <div class="atcal-box"><div class="atcal-label">Eltelt</div><div class="atcal-num" id="atcalElapsed">—</div><div class="atcal-pct" id="atcalElapsedPct">—</div></div>
      <div class="atcal-box"><div class="atcal-label">Hátra van</div><div class="atcal-num" id="atcalRemaining">—</div><div class="atcal-pct" id="atcalRemainingPct">—</div></div>
    </div>
    <div class="atcal-bar" aria-label="Év eltelt része"><div id="atcalProgress"></div></div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:5px;font-size:11px;color:#a9cabb"><span>ÉV TELJESÜLÉSE</span><strong id="atcalYearPct">—</strong></div>
    <div style="margin-top:12px;border-top:1px solid #24523f;padding-top:9px">
      <h3 style="margin-bottom:6px">▦ HETEK SZÁMA</h3>
      <div style="text-align:center"><span class="atcal-label">Aktuális ISO-hét</span><div class="atcal-num" id="atcalWeek">—</div><div class="atcal-pct" id="atcalParity">—</div></div>
      <div class="atcal-week"><span>🟢 Páros hetek: <strong id="atcalEven">—</strong></span><span>⚪ Páratlan hetek: <strong id="atcalOdd">—</strong></span></div>
    </div>
    <div style="margin-top:12px;border-top:1px solid #24523f;padding-top:9px;text-align:center">
      <h3 style="text-align:left;margin-bottom:5px">◷ IDŐ</h3><div id="atcalDate">—</div><div id="atcalClock">—</div>
    </div>
    <div style="font-size:10px;color:#86a999;margin-top:8px">Számítás: a készülék helyi dátuma és ISO-8601 hét-számozás. Szökőévet automatikusan kezeli.</div>
  </section>



<section id="balheDashboard" aria-label="Szolgáltatói rendkívüli események">
  <h3>🚨 BALHÉ – FORGALMI ESEMÉNYRADAR</h3>
  <p class="balheIntro">Négy külön szolgáltatói kapcsoló. Csak hivatalos adatfolyamból igazolt esemény jelenhet meg; ha nincs csatlakoztatott feed vagy nincs aktív esemény, a mező értéke NINCS ADAT.</p>
  <div class="balheGrid">
    <article class="balheCard" data-provider="BKK">
      <div class="balheHead"><strong>🔵 BKK / BKV – BALHÉ</strong><button class="balheSwitch" data-balhe-toggle="BKK" type="button" aria-pressed="false">KAPCSOLÓ: KI</button></div>
      <div id="balheBKKState" class="balheState">NINCS ADAT – BKK eseményfeed még nincs lekérve.</div>
      <div id="balheBKKEvents" class="balheEvents" hidden></div>
      <div class="balheActions"><button type="button" data-balhe-refresh="BKK">BKK ESEMÉNYEK FRISSÍTÉSE</button><a href="https://bkk.hu/" target="_blank" rel="noopener">HIVATALOS BKK TÁJÉKOZTATÓ ↗</a></div>
    </article>
    <article class="balheCard" data-provider="VOLAN">
      <div class="balheHead"><strong>🟠 VOLÁN – BALHÉ</strong><button class="balheSwitch" data-balhe-toggle="VOLAN" type="button" aria-pressed="false">KAPCSOLÓ: KI</button></div>
      <div id="balheVOLANState" class="balheState">NINCS ADAT – ebben a változatban nincs csatlakoztatott hivatalos VOLÁN eseményfeed.</div>
      <div id="balheVOLANEvents" class="balheEvents" hidden></div>
      <div class="balheActions"><button type="button" data-balhe-refresh="VOLAN">ADATÁLLAPOT ELLENŐRZÉSE</button><a href="https://www.volanbusz.hu/" target="_blank" rel="noopener">HIVATALOS VOLÁN TÁJÉKOZTATÓ ↗</a></div>
    </article>
    <article class="balheCard" data-provider="MAV">
      <div class="balheHead"><strong>🟤 MÁV – BALHÉ</strong><button class="balheSwitch" data-balhe-toggle="MAV" type="button" aria-pressed="false">KAPCSOLÓ: KI</button></div>
      <div id="balheMAVState" class="balheState">NINCS ADAT – a csatlakoztatott MÁVPlusz járműfeed nem szolgáltat feldolgozott eseménylistát.</div>
      <div id="balheMAVEvents" class="balheEvents" hidden></div>
      <div class="balheActions"><button type="button" data-balhe-refresh="MAV">ADATÁLLAPOT ELLENŐRZÉSE</button><a href="https://www.mavcsoport.hu/" target="_blank" rel="noopener">HIVATALOS MÁV TÁJÉKOZTATÓ ↗</a></div>
    </article>
    <article class="balheCard" data-provider="GYERMEKVASUT">
      <div class="balheHead"><strong>🟢 GYERMEKVASÚT – BALHÉ</strong><button class="balheSwitch" data-balhe-toggle="GYERMEKVASUT" type="button" aria-pressed="false">KAPCSOLÓ: KI</button></div>
      <div id="balheGYERMEKVASUTState" class="balheState">NINCS ADAT – nincs csatlakoztatott hivatalos Gyermekvasút eseményfeed.</div>
      <div id="balheGYERMEKVASUTEvents" class="balheEvents" hidden></div>
      <div class="balheActions"><button type="button" data-balhe-refresh="GYERMEKVASUT">ADATÁLLAPOT ELLENŐRZÉSE</button><a href="https://gyermekvasut.hu/" target="_blank" rel="noopener">HIVATALOS GYERMEKVASÚT ↗</a></div>
    </article>
  </div>
  <p class="balheIntro" style="margin-top:9px">Esemény-adatlap mezői minden szolgáltatónál: ESEMÉNY · SZOLGÁLTATÓ · HELYSZÍN · JÁRAT · KEZDETE · ÁLLAPOT · FORRÁS.</p>
</section>

  <section class="panel" id="fonokPanel">
    <h3>👑 FŐNÖK – TELJES ADATÚT DIAGNOSZTIKA</h3>
    <div class="panelBody">
      <div class="fmuted">A FŐNÖK csak olvas és számol. A kulcs értékét soha nem írja ki.</div>
      <div id="fonokSummary">Még nem futott le a diagnosztika.</div>
      <div class="small" style="margin:6px 0 9px;line-height:1.45">Állapotok: <span class="fok">OK</span> = ellenőrzés rendben · <span class="ferr">HIBA</span> = ellenőrzött hiba · <span class="fwarn">FIGYELMEZTETÉS</span> = részleges vagy élő működés még nem igazolt. A HTML-elemek megléte nem bizonyítja önmagában a hálózati adatforrás működését.</div>
      <div class="fonokWrap">
        <table class="fonokTable">
          <thead><tr><th>ADATÚT</th><th>BEJÖTT</th><th>TOVÁBBMENT</th><th>🔴 ELTŰNT</th><th>OK / HIBA</th></tr></thead>
          <tbody id="fonokBody"></tbody>
        </table>
      </div>
      <section id="fonokTop5" class="fonokTop5">
        <h4>🏆 TOP 5 – LEGTÖBB VALÓDI PANELADATOT ADÓ JÁRMŰ</h4>
        <p class="fmuted">A lista a jelenlegi járműobjektumokból készül. Csak tényleges érték számít; a hiányzó adat nem kap pontot.</p>
        <div class="fonokWrap"><table class="fonokTable"><thead><tr><th>#</th><th>VONAL</th><th>RENDSZÁM / JÁRMŰAZONOSÍTÓ</th><th>ADATFORRÁS</th><th>VALÓDI MEZŐK</th><th>MEGJÖTT MEZŐK</th></tr></thead><tbody id="fonokTopVehicles"><tr><td colspan="6">A FŐNÖK futtatása után jelenik meg.</td></tr></tbody></table></div>
        <h4>🚌 TOP 5 – LEGJOBB ADATKITÖLTÖTTSÉGŰ VONAL</h4>
        <p class="fmuted">A vonalak rangsora a vizsgált járművek négy mezőjének átlagos kitöltöttségi arányán alapul; a vizsgált járművek számát is mutatja.</p>
        <div class="fonokWrap"><table class="fonokTable"><thead><tr><th>#</th><th>VONAL</th><th>JÁRMŰ</th><th>MEZŐKITÖLTÖTTSÉG</th><th>ELTÉRÉS / TÍPUS / ALACSONYPADLÓS / FORGALMI</th></tr></thead><tbody id="fonokTopRoutes"><tr><td colspan="5">A FŐNÖK futtatása után jelenik meg.</td></tr></tbody></table></div>
      </section>
    </div>
  </section>

  <section class="panel">

    <h3>
      📡 BKK GTFS-RT / VehiclePositions
    </h3>

    <div class="panelBody">

      <div class="row">
        <span class="k">Feed</span>
        <span class="v" id="feedName">
          VehiclePositions.pb
        </span>
      </div>

      <div class="row">
        <span class="k">HTTP</span>
        <span class="v" id="feedHttp">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Byte</span>
        <span class="v" id="feedBytes">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Utolsó lekérés</span>
        <span class="v" id="feedTime">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Járművek</span>
        <span class="v" id="vehicleCount">
          0
        </span>
      </div>

      <div class="row">
        <span class="k">GTFS</span>
        <span class="v" id="gtfsStatus">
          BETÖLTÉS...
        </span>
      </div>

      <div class="row">
        <span class="k">GTFS megálló</span>
        <span class="v" id="gtfsStopCount">
          0
        </span>
      </div>

      <div class="row">
        <span class="k">GTFS vonal</span>
        <span class="v" id="gtfsRouteCount">
          0
        </span>
      </div>

    </div>

  </section>

  <section class="panel">

    <h3>
      🛰️ FUTÁR / BudapestGO járműadat
    </h3>

    <div class="panelBody">

      <div class="row">
        <span class="k">Forrás</span>
        <span class="v">
          BKK FUTÁR API
        </span>
      </div>

      <div class="row">
        <span class="k">HTTP</span>
        <span class="v" id="futarHttp">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Járművek</span>
        <span class="v" id="futarCount">
          0
        </span>
      </div>

      <div class="row">
        <span class="k">Illesztve</span>
        <span class="v" id="futarMatched">
          0
        </span>
      </div>

      <div class="row">
        <span class="k">Utolsó lekérés</span>
        <span class="v" id="futarTime">
          NINCS ADAT
        </span>
      </div>

      <div
        class="small"
        id="futarNote"
        style="margin-top:6px"
      >
        A FUTÁR réteg csak a valóban visszakapott járműadatokat használja.
      </div>

    </div>

  </section>

  <section class="panel">

    <h3>
      📍 GPS
    </h3>

    <div class="panelBody">

      <div class="row">
        <span class="k">Szélesség</span>
        <span class="v" id="gpsLat">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Hosszúság</span>
        <span class="v" id="gpsLon">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Pontosság</span>
        <span class="v" id="gpsAcc">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Legközelebbi megálló</span>
        <span class="v" id="gpsNearest">
          NINCS ADAT
        </span>
      </div>

      <div class="row">
        <span class="k">Földrajzi cím (GPS alapján)</span>
        <span class="v" id="gpsAddress" style="overflow-wrap:anywhere">NINCS ADAT – GPS-helyzet szükséges</span>
      </div>

    </div>

  </section>

  <section class="panel" id="commonStopPanel">
    <h3>
      🚌 KÖZÖS KÖZLEKEDÉSI MEGÁLLÓKERESŐ
    </h3>
    <div class="panelBody">
      <div class="small" style="margin-bottom:8px">
        BKV/BKK + VOLÁN + MÁV megállók keresése. A találatok csak a ténylegesen betöltött GTFS-adatokból jelennek meg.
      </div>
      <div class="searchGrid">
        <input id="commonStopSearch" class="wide" placeholder="Megálló név / GTFS stop_id / stop_code"><div class="small wide">Prefix-azonosítás: F · FCS · CS · CSF. Azonos számsor esetén több szolgáltatói találatot mutat, nem választ találomra.</div>
        <button id="commonStopSearchBtn" type="button">KERESÉS</button>
        <label class="small" style="display:flex;align-items:center;gap:6px">
          BKK GTFS ZIP (helyi) <input id="bkkGtfsLocalFile" type="file" accept=".zip,application/zip,application/x-zip-compressed">
        </label>
        <label class="small" style="display:flex;align-items:center;gap:6px">
          VOLÁN GTFS ZIP <input id="volanGtfsFile" type="file" accept=".zip,application/zip,application/x-zip-compressed">
        </label>
        <label class="small" style="display:flex;align-items:center;gap:6px">
          MÁV GTFS ZIP <input id="mavGtfsFile" type="file" accept=".zip">
        </label>
        <div class="wide" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:7px;margin-top:8px;padding:9px;border:1px solid #2e596e;border-radius:9px;background:#07141c">
          <div class="small wide"><b>☁️ KÖZÖS GTFS FELHŐTÁR</b> · privát tároló · BKK/BKV, VOLÁN és MÁV külön ZIP-ként</div>
          <label class="small wide">Felhő-hozzáférési kulcs (csak ezen a munkameneten belül)
            <input id="gtfsCloudKey" type="password" autocomplete="off" placeholder="Felhőkulcs beírása" style="width:100%;margin-top:4px">
          </label>
          <select id="gtfsCloudProvider" aria-label="GTFS szolgáltató" style="min-width:0">
            <option value="BKK">BKK / BKV</option><option value="VOLAN">VOLÁN</option><option value="MAV">MÁV</option>
          </select>
          <button id="gtfsCloudUploadBtn" type="button">FELTÖLTÉS A FELHŐBE</button>
          <button id="gtfsCloudDownloadBtn" type="button">LETÖLTÉS A FELHŐBŐL</button>
          <div id="gtfsCloudStatus" class="small wide" aria-live="polite">A közös tár biztonságos kapcsolatra vár. A felhőbe csak sikeresen beolvasott GTFS kerülhet.</div>
        </div>
      </div>
      <div id="commonStopStatus" class="small" style="margin-top:8px">BKV/BKK: betöltés alatt • VOLÁN: nincs betöltött GTFS • MÁV: nincs betöltött GTFS</div>
      <div id="gtfsImportProgress" aria-live="polite"></div>
      <div id="nearestCommonStops" style="margin-top:10px"></div>
      <div id="commonStopResults" style="margin-top:10px"></div>
      <div id="commonStopDepartures" style="margin-top:12px"></div>
    </div>
  </section>

  
<section class="panel fix32Panel" id="fix32SixSearchPanel">
  <h3>🔎 HAT KÜLÖN KERESŐ · VALÓDI ADATOKBÓL</h3>
  <div class="panelBody">
    <p class="small">Mind a hat kereső a már betöltött GTFS- és élő járműadatokat vizsgálja. A GTFS-menetrend nem tartalmaz automatikusan rendszámot, típust vagy GPS-helyzetet; hiányzó mezőnél NINCS ADAT jelenik meg.</p>
    <div class="fix32SearchGrid">
      <article class="fix32SearchBox"><h4>1. JÁRMŰTÍPUS-KERESŐ</h4><input id="fix32TypeQuery" type="search" placeholder="Pl. Citaro, MAN, FLIRT"><button id="fix32TypeSearch" type="button">JÁRMŰTÍPUS KERESÉSE</button><div id="fix32TypeResult" class="fix32SearchResult">NINCS ADAT – valós járműtípus csak ellenőrzött járműadatból.</div></article>
      <article class="fix32SearchBox"><h4>2. GPS-KÖZELI JÁRMŰKERESŐ</h4><select id="fix32NearRadius"><option value="200">200 m</option><option value="500">500 m</option><option value="1000">1 km</option><option value="2000" selected>2 km</option><option value="5000">5 km</option><option value="10000">10 km</option><option value="all">ÖSSZES</option></select><button id="fix32NearSearch" type="button">KÖZELI JÁRMŰVEK</button><div id="fix32NearResult" class="fix32SearchResult">GPS-helyzet és valódi élő járműpozíció szükséges.</div></article>
      <article class="fix32SearchBox"><h4>3. JÁRAT / ROUTE ID KERESŐ</h4><input id="fix32RouteQuery" type="search" placeholder="Járatszám vagy route_id"><button id="fix32RouteSearch" type="button">JÁRAT KERESÉSE</button><div id="fix32RouteResult" class="fix32SearchResult">A betöltött BKK / VOLÁN / MÁV routes.txt állományokból keres.</div></article>
      <article class="fix32SearchBox"><h4>4. GTFS STOP ID KERESŐ</h4><input id="fix32StopIdQuery" type="search" placeholder="Csak GTFS ID, pl. F00457 / CS008438"><button id="fix32StopIdSearch" type="button">STOP ID KERESÉSE</button><div id="fix32StopIdResult" class="fix32SearchResult">A teljes stop_id azonosítót pontosan kezeli.</div></article>
      <article class="fix32SearchBox"><h4>5. MEGÁLLÓNÉV-KERESŐ</h4><input id="fix32StopNameQuery" type="search" placeholder="Megálló vagy állomás neve"><button id="fix32StopNameSearch" type="button">MEGÁLLÓNÉV KERESÉSE</button><div id="fix32StopNameResult" class="fix32SearchResult">Keresés mindhárom betöltött GTFS-megállóállományban.</div></article>
      <article class="fix32SearchBox"><h4>6. RENDSZÁM / JÁRMŰAZONOSÍTÓ</h4><input id="fix32PlateQuery" type="search" placeholder="Rendszám vagy járműazonosító"><button id="fix32PlateSearch" type="button">RENDSZÁM KERESÉSE</button><div id="fix32PlateResult" class="fix32SearchResult">Csak tényleges realtime járműrekordban keres; nincs kitalált találat.</div></article>
    </div>
  </div>
</section>

<section class="panel fix32Panel" id="fix32StopIdOnlyPanel">
  <h3>📍 MEGÁLLÓKERESŐ · CSAK GTFS-SZÁM BEÍRÁSÁVAL</h3>
  <div class="panelBody">
    <div class="fix32IdRow"><input id="fix32StopIdOnly" type="search" inputmode="text" autocomplete="off" placeholder="GTFS stop_id – pl. F00457, CSF00680, 005510033"><button id="fix32StopIdOnlyGo" type="button">MEGÁLLÓ KERESÉSE</button></div>
    <div id="fix32StopIdOnlyResult" class="fix32SearchResult">Nem kell megállónevet megadnod. Elég a GTFS stop_id.</div>
  </div>
</section>


<section class="panel fix32Panel" id="fix33VolanMatrixPanel">
  <h3>🟠 VOLÁN GTFS-MÁTRIX · MEGÁLLÓAZONOSÍTÓ ALAPJÁN</h3>
  <div class="panelBody">
    <p class="small">Írd be a VOLÁN GTFS stop_id-t vagy stop_code-ot. A program a betöltött VOLÁN GTFS stops.txt állományában keresi meg a megállót, majd a mai naptár szerinti következő MENETRENDI indulásokat mutatja. A valós idejű oldal külön gombbal nyílik meg.</p>
    <div class="fix32IdRow"><input id="fix33VolanStopId" type="search" inputmode="text" autocomplete="off" placeholder="VOLÁN GTFS stop_id / stop_code – pl. volan_778806_99"><button id="fix33VolanMatrixGo" type="button">MÁTRIX KIJELZÉSE</button></div>
    <div class="row" style="display:flex;gap:7px;flex-wrap:wrap;margin:8px 0">
      <button id="fix33VolanSzentendrePreset" type="button">SZENTENDRE AUTÓBUSZ-ÁLLOMÁS · PÉLDA</button>
      <button id="fix33VolanLiveOpen" type="button">VALÓS IDEJŰ VOLÁN OLDAL ↗</button>
      <button id="fix33PomazRealtimeOpen" type="button">POMÁZ · REALTIMENEXT ↗</button>
    </div>
    <div id="fix33VolanMatrixStatus" class="fix32SearchResult">VOLÁN GTFS: várakozás. Előbb töltsd be a VOLÁN GTFS ZIP-et.</div>
    <div id="fix33VolanMatrixBoard" class="fix33LedBoard" aria-live="polite"><div class="fix33LedHeader">VOLÁN · INDULÁSI KIJELZŐ</div><div class="fix33LedEmpty">NINCS ADAT – adj meg egy VOLÁN GTFS-azonosítót.</div></div>
    <p class="small">Adatjelölés: a belső kijelző a betöltött GTFS menetrendjéből számol; nem állítja, hogy élő indulási adat. A külső gomb a megadott valós idejű oldalt nyitja meg.</p>
  </div>
</section>

<section class="panel fix32Panel" id="fix34MavMatrixPanel">
  <h3>🟤 MÁV GTFS-MÁTRIX · MEGÁLLÓAZONOSÍTÓ ALAPJÁN</h3>
  <div class="panelBody">
    <p class="small">Írd be a MÁV GTFS stop_id-t vagy stop_code-ot. A program a betöltött MÁV GTFS stops.txt állományában keresi meg a megállót, majd a mai GTFS-naptár szerinti következő menetrendi indulásokat mutatja. A menetrendi kijelzés nem állít valós idejű vonatpozíciót vagy késést.</p>
    <div class="fix32IdRow"><input id="fix34MavStopId" type="search" inputmode="text" autocomplete="off" placeholder="MÁV GTFS stop_id / stop_code"><button id="fix34MavMatrixGo" type="button">MÁV MÁTRIX KIJELZÉSE</button></div>
    <div class="row" style="display:flex;gap:7px;flex-wrap:wrap;margin:8px 0">
      <button id="fix34MavClear" type="button">MEZŐ TÖRLÉSE</button>
      <span class="small">A MÁV GTFS ZIP-et ezen a készüléken előbb be kell tölteni.</span>
    </div>
    <div id="fix34MavMatrixStatus" class="fix32SearchResult">MÁV GTFS: várakozás. Előbb töltsd be a MÁV GTFS ZIP-et.</div>
    <div id="fix34MavMatrixBoard" class="fix33LedBoard" aria-live="polite"><div class="fix33LedHeader">MÁV · VONATINDULÁSI KIJELZŐ</div><div class="fix33LedEmpty">NINCS ADAT – adj meg egy MÁV GTFS-azonosítót.</div></div>
    <p class="small">FORRÁS: betöltött MÁV GTFS. Az itt látható percek menetrendi időből számított értékek. Valós idejű érkezéshez külön, ellenőrizhető MÁV/EMMA adatkapcsolat szükséges.</p>
  </div>
</section>

<section class="panel fix32Panel" id="fix32VehicleFocusPanel">
  <h3>🚍 JÁRMŰPANELEK · BKK / VOLÁN / MÁV / GYERMEKVASÚT</h3>
  <div class="panelBody">
    <div id="fix32ProviderCounts" class="fix32ProviderCounts">
      <div><b>🔵 BKK / BKV</b><strong id="fix32BkkCount">NINCS ADAT</strong></div>
      <div><b>🟠 VOLÁN</b><strong id="fix32VolanCount">NINCS ADAT</strong></div>
      <div><b>🟤 MÁV</b><strong id="fix32MavCount">NINCS ADAT</strong></div>
      <div><b>🟢 GYERMEKVASÚT</b><strong id="fix32GyermekCount">NINCS ADAT</strong></div>
    </div>
    <p class="small">BKK/BKV · 18 MEZŐS JÁRMŰADATLAP. A hiányzó forrásérték NINCS ADAT marad; a négy kiemelt mező sorrendje: FORGALMI → ALACSONYPADLÓS → JÁRMŰTÍPUS → ELTÉRÉS.</p>
    <div id="fix32SelectedVehicle" class="fix32VehicleFields"><div class="fix32VehicleEmpty">Válassz ki egy valódi járműkártyát a járműlistából.</div></div>
    <div id="fix32ProviderVehicleLists" class="fix32ProviderLists">
      <div><h4>🔵 BKK / BKV · VALÓS JÁRMŰVEK</h4><div id="fix32BkkVehicles">NINCS ADAT</div></div>
      <div><h4>🟠 VOLÁN · VALÓS JÁRMŰVEK</h4><div id="fix32VolanVehicles">NINCS ADAT</div></div>
      <div><h4>🟤 MÁV · VALÓS JÁRMŰVEK</h4><div id="fix32MavVehicles">NINCS ADAT</div></div>
      <div><h4>🟢 GYERMEKVASÚT · VALÓS JÁRMŰVEK</h4><div id="fix32ChildVehicles">NINCS ADAT – nincs csatlakoztatott élő járműfeed.</div></div>
    </div>
  </div>
</section>

<section class="panel" id="userNearestStopsPanel">
    <h3>
      📍 HELYZETEMHEZ LEGKÖZELEBBI MEGÁLLÓK
    </h3>
    <div class="panelBody">
      <div class="small" style="margin-bottom:8px">
        A saját GPS-helyzethez szolgáltatónként a 10 legközelebbi BKV/BKK, VOLÁN és MÁV megállót mutatja, légvonalbeli távolság szerint növekvő sorrendben. Csak betöltött, valódi megállóadat szerepelhet.
      </div>
      <div id="userNearestStops" class="small">GPS-helyzet szükséges.</div>
    </div>
  </section>

  <section class="panel" id="pdfLibraryPanel">
    <h3>📚 KÖZÖS TÁR – FORGALMI / INDÍTÁSI PDF-EK</h3>
    <div class="panelBody">
      <div class="small" style="margin-bottom:7px">
        Közös, interneten elérhető PDF-lista: a ténylegesen a GitHub KOZOS_TARHELY mappájába feltöltött PDF-eket keresi, almappákkal együtt. Windows 10-en GitHub Desktopból vagy a GitHub weboldalán tölthetsz fel; iPhone-on a PDF megnyitható és a Fájlok közé menthető.
      </div>
      <div style="padding:10px;margin:8px 0;border:1px solid #b77924;border-radius:9px;background:rgba(183,121,36,.12)">
        <b>🔒 ADATVÉDELMI FIGYELMEZTETÉS</b>
        <div class="small" style="margin-top:5px">Ide kizárólag nyilvánosságra hozható PDF-et (például menetrendet, közlekedési tájékoztatót) tölts fel. Kórházi leletet, egészségügyi dokumentumot, bankszámlakivonatot vagy más személyes iratot ne tegyél nyilvános GitHub-tárba. Ezekhez privát, bejelentkezést igénylő tárhelyet használj.</div>
      </div>
      <details style="margin:8px 0">
        <summary style="cursor:pointer;font-weight:800">📘 RÉSZLETES ÚTMUTATÓ – feltöltés, letöltés, törlés</summary>
        <div style="padding:8px 2px;line-height:1.55">
          <b>1. A közös mappa létrehozása (egyszer kell)</b>
          <ol><li>Nyisd meg a „GITHUB MAPPÁK” gombot, majd a repository főoldalát.</li><li>Válaszd az <b>Add file → Create new file</b> lehetőséget.</li><li>A fájlnév mezőbe írd: <code>KOZOS_TARHELY/MENETRENDEK/README.md</code>.</li><li>A tartalomba írj például ennyit: <code>Nyilvános közlekedési PDF-ek.</code>, majd <b>Commit changes</b>.</li><li>Ha más kategória kell, hozz létre további almappát ugyanígy: <code>TERKEPEK</code>, <code>FORGALMI_MUNKALAPOK</code> vagy <code>BELSO_INDITASI_JEGYZEK</code>.</li></ol>
          <b>2. Feltöltés Windows 10-en – GitHub Desktop</b>
          <ol><li>Nyisd meg a helyi repository-mappát a Fájlkezelőben.</li><li>Nyisd meg a <code>KOZOS_TARHELY</code> megfelelő almappáját. Ha még nincs, hozd létre.</li><li>Másold vagy húzd be a PDF-et a mappába.</li><li>GitHub Desktopban ellenőrizd a változásokat, írj rövid üzenetet (például <code>PDF feltöltés</code>), kattints <b>Commit to main</b>, majd <b>Push origin</b>.</li><li>Az alkalmazásban kattints a <b>KÖZÖS TÁR FRISSÍTÉSE</b> gombra.</li></ol>
          <b>3. Feltöltés a GitHub weboldalán</b>
          <ol><li>Nyisd meg a repositoryt, majd a <code>KOZOS_TARHELY</code> célmappát.</li><li><b>Add file → Upload files</b>.</li><li>Válaszd ki vagy húzd be a PDF-et, majd kattints <b>Commit changes</b>.</li><li>Frissítsd a PDF-listát az alkalmazásban.</li></ol>
          <b>4. Megnyitás és letöltés iPhone-on</b>
          <ol><li>A közös PDF-listában nyomd meg a <b>MEGNYITÁS</b> gombot.</li><li>A megnyílt PDF megosztás menüjében válaszd a <b>Mentés a Fájlokba</b> lehetőséget, ha helyben is szeretnéd tárolni.</li><li>A telefon helyi tárába mentett PDF nem kerül vissza automatikusan a GitHubra.</li></ol>
          <b>5. Törlés (óvatosan)</b>
          <ol><li>GitHubon nyisd meg a PDF-et, majd a fájl menüjében válaszd a törlést (Delete file).</li><li>Commitold a törlést; GitHub Desktop esetén a helyi fájl törlése után Commit, majd Push szükséges.</li><li>A listát frissítsd. A GitHub előzményeiből való végleges eltávolítás külön művelet lehet.</li></ol>
          <div class="small"><b>Fontos:</b> ez a panel nyilvános GitHub-fájlokat listáz és nyit meg. Nem tartalmaz titkos feltöltési tokent, ezért nem tud közvetlenül feltölteni vagy törölni a GitHubon. A GitHub-tárhely méret- és fájlméretkorlátai miatt nagy PDF-gyűjteményhez nem ideális.</div>
        </div>
      </details>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <button id="loadGithubPdfLibraryBtn" type="button">📚 KÖZÖS TÁR FRISSÍTÉSE</button>
        <a id="openGithubPdfFolderBtn" href="https://github.com/attila137142-coder/Attila-Obuda-118/tree/main/KOZOS_TARHELY" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;justify-content:center;padding:8px 11px;border:1px solid #536b7a;border-radius:8px;background:#18242c;color:#fff;text-decoration:none">GITHUB MAPPÁK</a>
      </div>
      <div id="githubPdfList" style="margin-top:8px"></div>
      <div id="githubPdfStatus" class="small" style="margin-top:7px">Közös tár: még nincs frissítve.</div>
      <hr style="margin:12px 0;border:0;border-top:1px solid #263744">
      <details>
        <summary style="cursor:pointer;font-weight:700">📱 HELYI PDF-TÁR EZEN A KÉSZÜLÉKEN</summary>
        <div style="margin-top:8px">
          <div class="small" style="margin-bottom:7px">
            Ezek csak ezen az eszközön tárolódnak; a GitHub-közös tárhoz nem kerülnek fel automatikusan.
          </div>
          <input id="pdfInput" type="file" accept="application/pdf,.pdf" multiple>
          <div id="pdfList" style="margin-top:8px"></div>
          <div style="margin-top:9px;display:flex;gap:6px;flex-wrap:wrap">
            <button id="exportLibraryBtn" type="button">TÁR EXPORT</button>
            <button id="clearLibraryBtn" type="button">HELYI TÁR TÖRLÉSE</button>
          </div>
        </div>
      </details>
    </div>
  </section>

  <section class="panel">

    <h3>
      🔎 JÁRMŰ KERESÉS / SZŰRÉS
    </h3>

    <div class="panelBody">

      <div class="searchGrid">

        <input
          id="universalSearch"
          class="wide"
          placeholder="Univerzális kereső: járat, ID, label, rendszám..."
        >

        <input
          id="routeSearch"
          placeholder="Járat / GTFS routeId"
        >

        <input
          id="plateSearch"
          placeholder="Rendszám / forgalmi"
        >

        <button id="routeAllBtn">
          VONAL ÖSSZES JÁRMŰVE
        </button>

        <button id="clearSearchBtn">
          SZŰRÉS TÖRLÉSE
        </button>

      </div>

      <div
        class="small"
        style="margin-top:7px"
      >
        Saját GPS-től mért sugár:
      </div>

      <div class="radiusGrid">
        <button data-radius="0.2">200 m</button>
        <button data-radius="0.5">500 m</button>
        <button data-radius="1">1 km</button>
        <button data-radius="2">2 km</button>
        <button data-radius="5">5 km</button>
        <button data-radius="10">10 km</button>
        <button data-radius="over11">11 km FELETT</button>
        <button data-radius="all" class="active">ÖSSZES</button>
      </div>

      <div class="small" style="margin-top:12px;font-weight:800">KÜLÖN TERÜLETI KERESÉS</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
        <button id="obudaRegionBtn" class="regionModeBtn" type="button" style="border:1px solid #43b5ff;background:#102536;color:#e4f5ff;border-radius:8px;padding:9px 12px;font-weight:800">III. KERÜLET TÉRSÉGE</button>
        <button id="allBudapestRegionBtn" class="regionModeBtn" type="button" style="border:1px solid #526579;background:#18242c;color:#fff;border-radius:8px;padding:9px 12px">TELJES FEED</button>
      </div>
      <div id="regionSearchNote" class="small" style="margin-top:6px">A területi mód a GPS-sugártól független. A III. kerületi térség első körben egy 7 km-es, Óbuda központú lefedő kör; ez szándékosan tágabb a pontos közigazgatási határnál.</div>

      <div
        class="small"
        style="margin-top:7px"
      >
        Kombinálható: univerzális + járat + rendszám/forgalmi + GPS-sugár. A területi mód külön szűrő.
      </div>

    </div>

  </section>

  <section class="panel">

    <h3>
      🚆🚌 VOLÁN / MÁV – ELŐVÁROSI REALTIME
    </h3>

    <div class="panelBody">
      <div class="small" style="margin-bottom:7px">
        Az élő VOLÁN/MÁV járművekhez olvasható, engedélyezett realtime adatforrás is szükséges. A GTFS ZIP önmagában megállókat és menetrendi adatokat ad, nem élő járműpozíciót. Ha a realtime forrás nem érhető el, a tábla NINCS ADAT értéket mutat; nem gyártunk járműadatot.
      </div>
      <div class="regionalWrap">
        <table class="regionalTable">
          <thead><tr><th>FORRÁS</th><th>JÁRAT</th><th>RENDSZÁM</th><th>FORGALMI</th><th>JÁRMŰTÍPUS</th><th>MENET</th><th>MEGÁLLÓ</th></tr></thead>
          <tbody id="regionalRealtimeBody"><tr><td colspan="7">NINCS ADAT</td></tr></tbody>
        </table>
      </div>
      <div class="small" id="regionalRealtimeStatus" style="margin-top:7px">NINCS ADAT</div>
      <div id="regionalRealtimeCards" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:10px">
        <div class="small">VOLÁN/MÁV járműkártyák: várakozás az ellenőrzött valós adatokra.</div>
      </div>
    </div>

  </section>

  <section class="panel">

    <h3>
      🚍 KÖZLEKEDÉSI JÁRMŰPANEL
    </h3>

    <div class="panelBody">

      <div class="mobile-data-note" style="font-size:15px;line-height:1.45">
        <b>4 kiemelt valódi adatforrás:</b> SIETÉS/KÉSÉS • FORGALMI SZÁM • BLOKK/FORDA/JÁRMŰ# • ALACSONYPADLÓS.<br>
        Csak valódi forrásból töltjük; hiányzó adat = <b>NINCS ADAT</b>.
      </div>

      <div class="row">

        <span class="k">
          Megjelenítve
        </span>

        <span
          class="v"
          id="shownCount"
        >
          0
        </span>

      </div>

      <div id="vehicleList"></div>

    </div>

  </section>

  <section class="panel">

    <h3>
      🧾 NAPLÓ
    </h3>

    <div class="panelBody">

      <div
        id="log"
        class="log"
      ></div>

    </div>

  </section>

</aside>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="https://cdn.jsdelivr.net/npm/protobufjs/dist/protobuf.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"></script>

<script>

"use strict";


/* ============================================================
   ATTILA KÖZLEKEDÉS – BKK VADÁSZ
   REAL DATA FIX

   FONTOS:
   - nincs demo / mock jármű
   - nincs kitalált forgalmi
   - nincs kitalált forda
   - nincs kitalált járműtípus
   - hiányzó adat = NINCS ADAT
   - késés csak valódi TripUpdate alapján
   ============================================================ */


const BKK_API_KEY_STORAGE = "attila_bkk_api_key";

const VEHICLE_URL =
"https://go.bkk.hu/api/query/v1/ws/gtfs-rt/full/VehiclePositions.pb";


const TRIP_UPDATES_URL =
"https://go.bkk.hu/api/query/v1/ws/gtfs-rt/full/TripUpdates.pb";


const PROTO_URL =
"https://raw.githubusercontent.com/google/transit/master/gtfs-realtime/proto/gtfs-realtime.proto";


const GTFS_URL =
"https://go.bkk.hu/api/static/v1/public-gtfs/budapest_gtfs.zip";


const FUTAR_URL =
"https://go.bkk.hu/api/query/v1/ws/otp/api/where/vehicles-for-location.json";


let map = null;
let vehicleLayer = null;
let myMarker = null;
let myGpsRadiusCircle = null;
let mavRailLayer = null;
let myPos = null;
let gpsWatchId = null;
let autoTimer = null;
let autoRunning = false; let feedBusy = false;
let protoRoot = null;


var vehicleData = [];

let gtfsStops = [];
let gtfsStopsById = new Map();
let gtfsRoutes = new Map();
let gtfsLoaded = false;

let futarVehicleCache = new Map(); let futarRouteMetaCache = new Map(); let futarRouteMetaTime = new Map();
let winRealtimeCache = new Map();
var winRealtimeRows = [];
let winRealtimeLastFetch = 0;
let tripDelayVehicleMap = new Map();
let tripDelayVehicleSeqMap = new Map();
let regionalRealtimeRows = [];

let tripDelayMap = new Map();
let tripDelaySeqMap = new Map();
let tripDelayTripMap = new Map();

let radiusMode = Infinity;
// A III. kerületi térség külön szűrője nem függ a felhasználó GPS-étől.
let regionMode = "all";
let obudaCoverageCircle = null;
const OBUDA_REGION_CENTER = {lat:47.5700, lon:19.0400};
const OBUDA_COVERAGE_RADIUS_KM = 7; // lefedő kör, nem pontos közigazgatási határ

let lastVehicleFetchOK = false;
let lastFutarFetchOK = false;
let lastTripFetchOK = false;


const $ = id =>
document.getElementById(id);


/* ============================================================
   SEGÉDFÜGGVÉNYEK
   ============================================================ */

function nowText(){

  return new Date()
    .toLocaleString("hu-HU");

}


function logLine(msg){

  const el = $("log");

  const line =
    "[" +
    new Date().toLocaleTimeString("hu-HU") +
    "] " +
    msg;

  el.textContent += line + "\n";

  el.scrollTop =
    el.scrollHeight;

}


function escapeHtml(value){

  return String(value ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");

}


function val(value){

  return (
    value === null ||
    value === undefined ||
    value === ""
  )
  ?
  "NINCS ADAT"
  :
  String(value);

}


function num(value){

  if(
    value === null ||
    value === undefined ||
    value === ""
  ){
    return null;
  }

  const n =
    Number(value);

  return Number.isFinite(n)
    ?
    n
    :
    null;

}


function normalize(value){

  return String(value ?? "")
    .trim()
    .toLowerCase();

}


function kmText(km){

  return Number.isFinite(km)
    ?
    km.toFixed(2) + " km"
    :
    "NINCS ADAT";

}


function mText(m){

  return Number.isFinite(m)
    ?
    Math.round(m) + " m"
    :
    "NINCS ADAT";

}


function speedText(kmh){

  return Number.isFinite(kmh)
    ?
    kmh.toFixed(1) + " km/h"
    :
    "NINCS ADAT";

}


/* ============================================================
   KÉSÉS / SIETÉS

   FONTOS:
   null / undefined = NINCS ADAT
   0 = valódi TripUpdate 0
   ============================================================ */

function delayHTML(delay){

  if(
    delay === null ||
    delay === undefined ||
    !Number.isFinite(
      Number(delay)
    )
  ){

    return "NINCS ADAT";

  }


  delay =
    Number(delay);


  const sec =
    Math.abs(
      Math.round(delay)
    );


  const min =
    Math.floor(
      sec / 60
    );


  const s =
    String(
      sec % 60
    ).padStart(
      2,
      "0"
    );


  if(delay < 0){

    return `
      <span class="delay-red">
        🔴 SIETÉS −${min}:${s}
      </span>
    `;

  }


  if(delay > 0){

    return `
      <span class="delay-blue">
        🔵 KÉSÉS +${min}:${s}
      </span>
    `;

  }


  return `
    <span class="delay-green">
      🟢 0:00
    </span>
  `;

}


function normalizeId(value){

  return String(value ?? "")
    .trim();

}


function sameId(a,b){

  const aa =
    normalizeId(a);

  const bb =
    normalizeId(b);


  if(!aa || !bb){
    return false;
  }


  if(aa === bb){
    return true;
  }


  const aaa =
    aa.replace(
      /^BKK_/i,
      ""
    );


  const bbb =
    bb.replace(
      /^BKK_/i,
      ""
    );


  return aaa === bbb;

}


/* ============================================================
   TÉRKÉP
   ============================================================ */

function initMap(){

  map =
    L.map(
      "map",
      {
        zoomControl:true,
        preferCanvas:true
      }
    )
    .setView(
      [
        47.4979,
        19.0402
      ],
      11
    );

  // FIX25: a térképet használó régebbi modulok window.map-et olvasnak.
  // Ugyanarra a valódi Leaflet Map példányra mutasson, ne undefined/objektum legyen.
  window.map = map;

  const osm=L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {maxZoom:19,attribution:"© OpenStreetMap",updateWhenIdle:true,updateWhenZooming:false,keepBuffer:1}
  ).addTo(map);

  /* MÁV / vasúti infrastruktúra réteg. A raszteres réteg nem gyárt szelvényszámot;
     csak a tényleges térképi vasúti jelöléseket mutatja. A külön MÁV realtime adatok
     továbbra is kizárólag valódi forrásból kerülhetnek a kártyákra/popupokra. */
  try{
    mavRailLayer=L.tileLayer("https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png",{
      maxZoom:19,opacity:0.88,className:"mavRailTileLayer",attribution:"© OpenRailwayMap / OpenStreetMap",updateWhenIdle:true,updateWhenZooming:false,keepBuffer:1
    }).addTo(map);
  }catch(e){}
  let mapFallbackUsed=false;
  osm.on("tileerror",function(){
    if(mapFallbackUsed) return;
    mapFallbackUsed=true;
    try{
      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",{
        maxZoom:19,attribution:"© OpenStreetMap © CARTO"
      }).addTo(map);
      if(typeof logLine==="function") logLine("OSM csempehiba: világos térképi tartalék réteg aktiválva.");
    }catch(e){}
  });


  vehicleLayer =
    L.layerGroup()
      .addTo(map);


  logLine(
    "Leaflet térkép inicializálva."
  );

}


function setMapVehicle(item){

  if(
    !map ||
    !vehicleLayer
  ){
    return;
  }


  if(item.marker){

    try{

      vehicleLayer
        .removeLayer(
          item.marker
        );

    }catch(e){}

    item.marker = null;

  }


  if(
    !Number.isFinite(item.lat) ||
    !Number.isFinite(item.lon)
  ){
    return;
  }


  const marker =
    L.circleMarker(
      [
        item.lat,
        item.lon
      ],
      {
        radius:window.innerWidth<=700?5:8,
        weight:window.innerWidth<=700?1:2,
        color:"#ffffff",
        fillColor:"#178cff",
        fillOpacity:0.95
      }
    );


  marker.bindPopup(
    buildPopup(item),
    {
      maxWidth:420
    }
  );


  marker.on(
    "click",
    async ()=>{

      marker.setPopupContent(
        buildPopup(item)
      );

      /* A megnyitott járművet nem kell megváratni a körforgó batch-csel.
         Pontosan ezt a rendszámot kérjük le azonnal. */
      if(typeof window.fix35EnrichVehicle==='function' && item.licensePlate){
        const changed=await window.fix35EnrichVehicle(item);
        if(changed){
          marker.setPopupContent(buildPopup(item));
          try{
            const active=document.querySelector('.leaflet-popup-content');
            if(active) active.innerHTML=buildPopup(item);
          }catch(e){}
          try{
            const cardId=item._cardId;
            if(cardId){ const el=document.getElementById(cardId); if(el) el.outerHTML=buildVehicleCard(item); }
          }catch(e){}
        }
      }

    }
  );


  marker.addTo(
    vehicleLayer
  );


  item.marker =
    marker;

}


function refreshMarkers(){

  if(!vehicleLayer) return;

  vehicleLayer.clearLayers();
  const mobile = window.innerWidth <= 700;
  const maxMarkers = mobile ? 65 : 1000;
  let n=0;

  for(const item of vehicleData){
    item.marker=null;
    if(!item._visible) continue;
    if(n>=maxMarkers) break;
    setMapVehicle(item);
    n++;
  }
}


/* ============================================================
   API KULCS
   ============================================================ */

function loadSavedKey(){

  const key =
    localStorage.getItem(
      BKK_API_KEY_STORAGE
    ) || "";


  $("apiKey").value =
    key;

}


function saveKey(){

  const key =
    $("apiKey")
      .value
      .trim();


  if(!key){

    logLine(
      "API-kulcs üres."
    );

    return;

  }


  try{
    localStorage.setItem(BKK_API_KEY_STORAGE, key);
    const saved = String(localStorage.getItem(BKK_API_KEY_STORAGE) || "").trim();
    if(saved === key){
      logLine("BKK API-kulcs elmentve és visszaellenőrizve.");
    }else{
      logLine("BKK API-kulcs csak az aktuális mezőben aktív; a böngésző tárhelye nem igazolta vissza a mentést.");
    }
  }catch(e){
    logLine("BKK API-kulcs mentése nem sikerült (böngésző tárhely tiltva); az aktuális mezőből használható.");
  }

}


function getKey(){

  return $("apiKey")
    .value
    .trim();

}


function setBadge(
  id,
  text,
  kind
){

  const el =
    $(id);


  el.textContent =
    text;


  el.className =
    "badge " +
    (
      kind ||
      "warn"
    );

}


/* ============================================================
   PROTOBUF
   ============================================================ */

async function loadProto(){

  if(protoRoot){
    return protoRoot;
  }


  logLine(
    "GTFS-RT protobuf definíció betöltése..."
  );


  const res =
    await fetch(
      PROTO_URL,
      {
        cache:"no-store"
      }
    );


  if(!res.ok){

    throw new Error(
      "PROTO HTTP " +
      res.status
    );

  }


  const text =
    await res.text();


  protoRoot =
    protobuf
      .parse(text)
      .root;


  logLine(
    "GTFS-RT protobuf definíció OK."
  );


  return protoRoot;

}


/* ============================================================
   TÁVOLSÁG
   ============================================================ */

function distanceKm(a,b){

  if(!a || !b){
    return NaN;
  }


  const lat1 =
    Number(a.lat);

  const lon1 =
    Number(a.lon);

  const lat2 =
    Number(b.lat);

  const lon2 =
    Number(b.lon);


  if(
    ![
      lat1,
      lon1,
      lat2,
      lon2
    ].every(
      Number.isFinite
    )
  ){
    return NaN;
  }


  const R = 6371;


  const dLat =
    (lat2-lat1) *
    Math.PI/180;


  const dLon =
    (lon2-lon1) *
    Math.PI/180;


  const p1 =
    lat1 *
    Math.PI/180;


  const p2 =
    lat2 *
    Math.PI/180;


  const h =
    Math.sin(dLat/2)**2 +
    Math.cos(p1) *
    Math.cos(p2) *
    Math.sin(dLon/2)**2;


  return (
    2 *
    R *
    Math.asin(
      Math.sqrt(h)
    )
  );

}


/* ============================================================
   CSV
   ============================================================ */

function parseCsv(text){

  const rows = [];

  let row = [];
  let cell = "";
  let quoted = false;


  for(
    let i=0;
    i<text.length;
    i++
  ){

    const c =
      text[i];


    if(c === '"'){

      if(
        quoted &&
        text[i+1] === '"'
      ){

        cell += '"';

        i++;

      }else{

        quoted =
          !quoted;

      }

    }else if(
      c === "," &&
      !quoted
    ){

      row.push(cell);

      cell = "";

    }else if(
      (
        c === "\n" ||
        c === "\r"
      ) &&
      !quoted
    ){

      if(
        c === "\r" &&
        text[i+1] === "\n"
      ){
        i++;
      }

      row.push(cell);

      rows.push(row);

      row = [];

      cell = "";

    }else{

      cell += c;

    }

  }


  if(
    cell !== "" ||
    row.length
  ){

    row.push(cell);

    rows.push(row);

  }


  if(!rows.length){
    return [];
  }


  const headers =
    rows[0].map(
      x =>
      x
        .trim()
        .replace(
          /^\uFEFF/,
          ""
        )
    );


  return rows
    .slice(1)
    .filter(
      r =>
      r.some(
        x =>
        String(x).trim() !== ""
      )
    )
    .map(
      r=>{

        const o = {};


        headers.forEach(
          (h,i)=>{

            o[h] =
              r[i] ?? "";

          }
        );


        return o;

      }
    );

}


/* ============================================================
   BKK GTFS
   ============================================================ */

function attilaReadBlobArrayBuffer(blob){
  if(blob && typeof blob.arrayBuffer === "function") return blob.arrayBuffer();
  return new Promise((resolve,reject)=>{
    try{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||new Error("Fájlolvasási hiba"));reader.onabort=()=>reject(new Error("A fájlolvasás megszakadt"));reader.readAsArrayBuffer(blob);}
    catch(e){reject(e);}
  });
}

async function loadBkkGtfs(localFile=null){
  const statusEl=$('gtfsStatus');
  const progress=document.getElementById('gtfsImportProgress');
  try{
    if(statusEl)statusEl.textContent='BKK GTFS BETÖLTÉSE…';
    if(progress){progress.classList.add('active');progress.textContent='BKK GTFS: ZIP előkészítése…';}
    logLine('BKK GTFS betöltés indul · '+(localFile?(localFile.name||'helyi ZIP'):'hivatalos letöltés')+' · adatfolyamos feldolgozás.');
    await new Promise(r=>setTimeout(r,40));
    let blob;
    if(localFile){
      if(!/\.zip$/i.test(localFile.name||'') && !(localFile.type||'').includes('zip'))throw new Error('A kiválasztott fájl nem ZIP-nek látszik.');
      blob=localFile;
    }else{
      const res=await fetch(GTFS_URL,{cache:'no-store'});
      if(!res.ok)throw new Error('Hivatalos BKK GTFS HTTP '+res.status+'; iPhone-on töltsd le a ZIP-et a Fájlok közé, majd válaszd ki a BKK GTFS ZIP mezőben.');
      blob=await res.blob();
    }
    if(!blob||Number(blob.size||0)<22)throw new Error('A GTFS ZIP üres vagy túl rövid.');
    if(progress)progress.innerHTML='<b>BKK ZIP: '+(blob.size/1048576).toFixed(1)+' MB.</b><br>512 KB-os darabokban olvasás · csak a szükséges GTFS-fájlok kibontása…';
    if(typeof window.attilaStreamZipText!=='function')throw new Error('A ZIP adatfolyam-motor nem töltődött be (fflate). Frissítsd az oldalt, majd próbáld újra.');

    const stopsText=await window.attilaStreamZipText(blob,'stops.txt',(n,total)=>{if(progress)progress.textContent='BKK GTFS: stops.txt feldolgozása · '+(n/1048576).toFixed(1)+' MB kibontott adat.';});
    if(!stopsText)throw new Error('A ZIP-ben nem található stops.txt.');
    const stopRows=parseCsv(stopsText);
    const newStops=[];const newStopMap=new Map();
    for(let i=0;i<stopRows.length;i++){
      const r=stopRows[i];const lat=parseFloat(r.stop_lat),lon=parseFloat(r.stop_lon);if(!Number.isFinite(lat)||!Number.isFinite(lon))continue;
      const stop={id:String(r.stop_id||''),name:String(r.stop_name||''),lat,lon,code:String(r.stop_code||''),parentId:String(r.parent_station||''),locationType:String(r.location_type||''),desc:String(r.stop_desc||'')};
      if(!stop.id)continue;newStops.push(stop);newStopMap.set(stop.id,stop);
      if(i&&i%5000===0){if(progress)progress.textContent='BKK GTFS: megállók feldolgozása · '+i.toLocaleString('hu-HU')+' / '+stopRows.length.toLocaleString('hu-HU');await new Promise(r=>setTimeout(r,0));}
    }
    if(!newStops.length)throw new Error('A stops.txt beolvasható, de nincs benne érvényes, koordinátás megálló.');
    if(progress)progress.textContent='BKK GTFS: routes.txt beolvasása…';
    const routesText=await window.attilaStreamZipText(blob,'routes.txt');
    const newRoutes=new Map();
    if(routesText){for(const r of parseCsv(routesText)){const id=String(r.route_id||'');if(id)newRoutes.set(id,String(r.route_short_name||''));}}

    gtfsStops=newStops;gtfsStopsById=newStopMap;gtfsRoutes=newRoutes;gtfsLoaded=true;
    // ZIP-kompatibilis, igény szerinti olvasó: nem tart teljes kibontott archívumot a RAM-ban.
    window.__ATTILA_BKK_GTFS_BLOB__=blob;
    window.__ATTILA_BKK_GTFS_ZIP__={file:function(name){return {async:async function(){return await window.attilaStreamZipText(blob,name);}};}};
    if(statusEl)statusEl.textContent='OK · '+newStops.length.toLocaleString('hu-HU')+' megálló · '+newRoutes.size.toLocaleString('hu-HU')+' járat';
    const sc=$('gtfsStopCount'),rc=$('gtfsRouteCount');if(sc)sc.textContent=newStops.length.toLocaleString('hu-HU');if(rc)rc.textContent=newRoutes.size.toLocaleString('hu-HU');
    safeRenderAll('BKK GTFS adatfolyam');
    if(progress){progress.innerHTML='<b>BKK GTFS BETÖLTVE.</b><br>Megálló: '+newStops.length.toLocaleString('hu-HU')+' · járat: '+newRoutes.size.toLocaleString('hu-HU')+' · ZIP-memória: adatfolyamos, teljes archívum nem marad kibontva.';}
    logLine('BKK GTFS OK · '+newStops.length.toLocaleString('hu-HU')+' megálló · '+newRoutes.size.toLocaleString('hu-HU')+' járat · fflate adatfolyam.');
    try{if(typeof window.commonTransitStopSearch==='function')window.commonTransitStopSearch();}catch(e){}
    return true;
  }catch(err){
    gtfsLoaded=false;
    if(statusEl)statusEl.textContent='HIBA – '+(err?.message||String(err));
    logLine('BKK GTFS HIBA: '+(err?.message||err));
    if(progress){progress.classList.add('active');progress.textContent='BKK GTFS HIBA: '+(err?.message||String(err));}
    return false;
  }
}


function findStopById(stopId){

  if(
    !stopId ||
    !gtfsLoaded
  ){
    return null;
  }


  return (
    gtfsStopsById.get(
      String(stopId)
    ) ||
    null
  );

}


function findNearestStop(
  lat,
  lon
){

  if(
    !gtfsLoaded ||
    !gtfsStops.length
  ){
    return null;
  }


  if(
    !Number.isFinite(lat) ||
    !Number.isFinite(lon)
  ){
    return null;
  }


  let best = null;

  let bestKm =
    Infinity;


  for(
    const s of gtfsStops
  ){

    const d =
      distanceKm(
        {
          lat,
          lon
        },
        s
      );


    if(
      Number.isFinite(d) &&
      d < bestKm
    ){

      bestKm =
        d;

      best =
        s;

    }

  }


  if(!best){
    return null;
  }


  return {

    id:
      best.id,

    name:
      best.name,

    lat:
      best.lat,

    lon:
      best.lon,

    code:
      best.code,

    distanceM:
      bestKm * 1000

  };

}


function refreshStaticVehicleFields(){

  for(
    const item of vehicleData
  ){

    if(item.routeId){

      item.routeShortName =
        gtfsRoutes.get(
          String(
            item.routeId
          )
        ) ||
        item.routeShortName ||
        "";

    }


    let stop =
      findStopById(
        item.stopId
      );


    if(
      stop &&
      Number.isFinite(item.lat) &&
      Number.isFinite(item.lon)
    ){

      item.nearestStop = {

        id:
          stop.id,

        name:
          stop.name,

        lat:
          stop.lat,

        lon:
          stop.lon,

        code:
          stop.code,

        distanceM:
          distanceKm(
            {
              lat:item.lat,
              lon:item.lon
            },
            stop
          ) * 1000

      };

    }else if(

      Number.isFinite(item.lat) &&
      Number.isFinite(item.lon)

    ){

      item.nearestStop =
        findNearestStop(
          item.lat,
          item.lon
        );

    }

  }

}


/* ============================================================
   TRIP UPDATES
   ============================================================ */

function normalizeTripKey(value){

  return String(value ?? "")
    .trim()
    .replace(/\s+/g, "");

}

// FIX8: GTFS-RT-ben előfordul, hogy delay helyett csak valós arrival/departure.time van.
// Ilyenkor az aktív trip_id-k menetrendi stop_times rekordjával számoljuk az eltérést.
// A nagy CSV-t nem alakítjuk több százezer objektummá: csak az éppen aktív trip-eket tartjuk meg.
function attilaCsvLine(line){
  const out=[]; let cell=""; let quoted=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(quoted && line[i+1]==='"'){cell+='"';i++;}
      else quoted=!quoted;
    }else if(ch===',' && !quoted){out.push(cell);cell="";}
    else cell+=ch;
  }
  out.push(cell.replace(/\r$/,""));
  return out;
}

function attilaGtfsTimeSeconds(value){
  const m=String(value||"").trim().match(/^(\d{1,3}):(\d{2}):(\d{2})$/);
  if(!m) return null;
  const h=Number(m[1]), mi=Number(m[2]), se=Number(m[3]);
  if(mi>59||se>59) return null;
  return h*3600+mi*60+se;
}

async function attilaLoadActiveSchedule(activeTripIds){
  const old=window.__ATTILA_ACTIVE_GTFS_SCHEDULE__;
  const now=Date.now();
  const wanted=new Set([...(activeTripIds instanceof Set ? activeTripIds : (activeTripIds||[]))].map(normalizeTripKey).filter(Boolean));
  const fresh=old && old.map instanceof Map && now-Number(old.at||0)<600000;
  const covered=fresh ? new Set(old.tripIds instanceof Set ? old.tripIds : []) : new Set();
  const missing=fresh ? new Set([...wanted].filter(id=>!covered.has(id))) : wanted;
  if(fresh && missing.size===0) return old.map;
  /* A TripUpdates aktív trip-jei frissítésenként változnak. Ne adjuk vissza
     vakon a korábbi menetrendtérképet: az új trip-ek hiányoznának belőle.
     A teljes stop_times újraolvasását legfeljebb 2 percenként engedjük,
     hogy a telefonos felület ne fagyjon le a gyakori frissítésektől. */
  if(fresh && missing.size>0 && now-Number(old.lastExtendAt||old.at||0)<120000){
    if(!old.missingLogAt || now-old.missingLogAt>120000){
      logLine("ELTÉRÉS menetrend-cache: "+missing.size+" új aktív trip még nincs a gyorsítótárban; biztonságos újraolvasás 2 perces korláttal.");
      old.missingLogAt=now;
    }
    return old.map;
  }
  const zip=window.__ATTILA_BKK_GTFS_ZIP__;
  const file=zip && typeof zip.file==="function" ? zip.file("stop_times.txt") : null;
  if(!file){logLine("ELTÉRÉS: a hivatalos GTFS stop_times.txt még nem elérhető; menetrendi összevetés nem végezhető.");return fresh ? old.map : null;}
  try{
    logLine("ELTÉRÉS: valódi TripUpdates időpontok összevetése a GTFS stop_times menetrenddel indul...");
    const text=await file.async("text");
    const firstEnd=text.indexOf("\n");
    if(firstEnd<0) return fresh ? old.map : null;
    const heads=attilaCsvLine(text.slice(0,firstEnd).replace(/^\uFEFF/,""));
    const idx={trip:heads.indexOf("trip_id"),seq:heads.indexOf("stop_sequence"),stop:heads.indexOf("stop_id"),arr:heads.indexOf("arrival_time"),dep:heads.indexOf("departure_time")};
    if(idx.trip<0 || idx.seq<0 || idx.stop<0 || idx.arr<0 || idx.dep<0){logLine("ELTÉRÉS: stop_times.txt fejléc nem tartalmazza a szükséges GTFS mezőket.");return fresh ? old.map : null;}
    const target=fresh ? missing : wanted;
    const map=fresh ? new Map(old.map) : new Map();
    const foundTrips=new Set(); let pos=firstEnd+1, scanned=0, kept=0;
    while(pos<text.length){
      let end=text.indexOf("\n",pos); if(end<0) end=text.length;
      const line=text.slice(pos,end); pos=end+1; scanned++;
      if(line){
        const c=attilaCsvLine(line); const trip=normalizeTripKey(c[idx.trip]);
        if(trip && target.has(trip)){
          const seq=String(c[idx.seq]||"").trim(), stop=String(c[idx.stop]||"").trim();
          const row={arrival:attilaGtfsTimeSeconds(c[idx.arr]),departure:attilaGtfsTimeSeconds(c[idx.dep]),stopId:stop,seq};
          if(seq) map.set(trip+"|seq|"+seq,row);
          if(stop) map.set(trip+"|stop|"+stop,row);
          foundTrips.add(trip); kept++;
        }
      }
      if(scanned%20000===0) await new Promise(resolve=>setTimeout(resolve,0));
    }
    const allCovered=fresh ? new Set([...covered,...foundTrips]) : foundTrips;
    window.__ATTILA_ACTIVE_GTFS_SCHEDULE__={map,at:now,lastExtendAt:now,tripIds:allCovered,missingLogAt:0};
    logLine("ELTÉRÉS menetrendi forrás: "+scanned.toLocaleString("hu-HU")+" stop_times sor átvizsgálva; "+kept.toLocaleString("hu-HU")+" aktív trip-stop rekord egyezett; "+foundTrips.size+" trip menetrendje került a cache-be.");
    return map;
  }catch(e){logLine("ELTÉRÉS menetrendi összevetés hiba: "+(e?.message||e));return fresh ? old.map : null;}
}

function attilaServiceDateEpoch(startDate, seconds, eventTime){
  if(!Number.isFinite(Number(seconds))) return null;
  const sec=Number(seconds);
  const d=String(startDate||"").trim();
  if(/^\\d{8}$/.test(d)){
    const y=Number(d.slice(0,4)), m=Number(d.slice(4,6)), day=Number(d.slice(6,8));
    const midnight=new Date(y,m-1,day,0,0,0,0).getTime();
    if(!Number.isFinite(midnight)) return null;
    return Math.floor(midnight/1000)+sec;
  }
  /*
    Egyes GTFS-RT TripUpdate rekordokból hiányzik a trip.start_date.
    Ilyenkor a stop_times önmagában nem mondja meg a szolgálati napot.
    Csak valódi event.time mellett próbálunk dátumot illeszteni: a helyi
    mai nap éjfele körüli +/- 2 napból a legközelebbi menetrendi időt
    választjuk, és csak 12 órán belüli különbségnél fogadjuk el.
    Ezzel az éjszakai, 24:00 utáni GTFS-idők is kezelhetők, de nem
    gyártunk eltérést egy bizonytalan, távoli párosításból.
  */
  const actual=Number(eventTime);
  if(!Number.isFinite(actual)||actual<=0) return null;
  const now=new Date();
  const base=Math.floor(new Date(now.getFullYear(),now.getMonth(),now.getDate(),0,0,0,0).getTime()/1000);
  let best=null, bestDiff=Infinity;
  for(let offset=-2;offset<=2;offset++){
    const candidate=base+offset*86400+sec;
    const diff=Math.abs(actual-candidate);
    if(diff<bestDiff){best=candidate;bestDiff=diff;}
  }
  return bestDiff<=12*3600 ? best : null;
}

async function fetchTripUpdates(){
  if(!getKey()){
    lastTripFetchOK=false;
    return false;
  }

  try{
    const fullUrl=TRIP_UPDATES_URL+"?key="+encodeURIComponent(getKey());
    const res=await fetch(fullUrl,{cache:"no-store"});
    if(!res.ok) throw new Error("HTTP "+res.status);

    const buffer=await res.arrayBuffer();
    if(!buffer.byteLength) throw new Error("üres TripUpdates válasz");

    await loadProto();
    const FeedMessage=protoRoot.lookupType("transit_realtime.FeedMessage");
    const feed=FeedMessage.decode(new Uint8Array(buffer));

    const mapDelay=new Map();
    const seqDelay=new Map();
    const tripDelay=new Map();
    const vehicleDelay=new Map();
    const vehicleSeqDelay=new Map();
    let updateCount=0;
    let delayValueCount=0;
    let derivedDelayCount=0;
    const activeTripIds=new Set();
    const pendingTimeEvents=[];

    for(const entity of (feed.entity||[])){
      const tu=entity.tripUpdate;
      if(!tu || !tu.trip) continue;

      const tripId=normalizeTripKey(tu.trip.tripId);
      if(!tripId) continue;
      activeTripIds.add(tripId);
      updateCount++;
      const tripStartDate=String(tu.trip.startDate||"").trim();

      const tuVehicleId=String(tu.vehicle?.id??"").trim();
      const tuVehicleLabel=String(tu.vehicle?.label??"").trim();
      const tuPlate=String(tu.vehicle?.licensePlate??"").trim();
      const vehicleKeys=[];
      if(tuVehicleId) vehicleKeys.push("id|"+normalizeId(tuVehicleId));
      if(tuVehicleLabel) vehicleKeys.push("label|"+normalizeId(tuVehicleLabel));
      if(tuPlate) vehicleKeys.push("plate|"+normalizeId(tuPlate));

      for(const stu of (tu.stopTimeUpdate||[])){
        /*
          FIX37 – KRITIKUS: protobufjs-nál a delay skalár mező hiánya
          nem bizonyítja, hogy valódi 0 érkezett. A régi kód ezért sok
          olyan StopTimeUpdate-ot is 0-nak vett, ahol a feed valójában
          nem küldött késésadatot.

          Csak akkor fogadunk el delay-t, ha a protobufban a mező
          ténylegesen jelen van az adott arrival/departure objektumban.
        */
        const readRealDelay = (part) => {
          if(!part || typeof part !== "object") return null;
          const candidates=[part.delay,part.Delay,part["delay"],part["delaySeconds"],part["delay_seconds"]];
          for(const raw of candidates){
            if(raw===undefined || raw===null) continue;
            const n=Number(raw);
            if(Number.isFinite(n)) return n;
          }
          return null;
        };

        let delay=readRealDelay(stu.departure);
        if(delay===null) delay=readRealDelay(stu.arrival);

        const seq=(stu.stopSequence!==null && stu.stopSequence!==undefined) ? Number(stu.stopSequence) : null;
        const seqKey=Number.isFinite(seq)?String(seq):"";
        const stopId=String(stu.stopId||"").trim();
        if(delay===null){
          const readEventTime=part=>{
            if(!part || part.time===undefined || part.time===null) return null;
            const n=Number(part.time);
            return Number.isFinite(n)&&n>0?n:null;
          };
          let eventTime=readEventTime(stu.departure), eventKind="departure";
          if(eventTime===null){eventTime=readEventTime(stu.arrival);eventKind="arrival";}
          if(eventTime!==null) pendingTimeEvents.push({tripId,startDate:tripStartDate,seq:seqKey,stopId,eventTime,eventKind,vehicleKeys});
          continue;
        }
        delayValueCount++;

        if(seqKey){
          mapDelay.set(tripId+"|seq|"+seqKey,delay);
          if(!seqDelay.has(tripId)) seqDelay.set(tripId,[]);
          seqDelay.get(tripId).push({seq,stopId,delay});
        }
        if(stopId) mapDelay.set(tripId+"|stop|"+stopId,delay);

        if(!tripDelay.has(tripId)) tripDelay.set(tripId,[]);
        tripDelay.get(tripId).push({seq,stopId,delay});

        for(const key of vehicleKeys){
          if(!vehicleDelay.has(key)) vehicleDelay.set(key,[]);
          vehicleDelay.get(key).push({tripId,seq,stopId,delay});
          if(Number.isFinite(seq)) vehicleSeqDelay.set(key+"|seq|"+String(seq),delay);
        }
      }
    }

    if(pendingTimeEvents.length){
      const schedule=await attilaLoadActiveSchedule(activeTripIds);
      if(schedule){
        for(const ev of pendingTimeEvents){
          const sched=(ev.seq && schedule.get(ev.tripId+"|seq|"+ev.seq)) || (ev.stopId && schedule.get(ev.tripId+"|stop|"+ev.stopId));
          if(!sched) continue;
          const scheduledSeconds=sched[ev.eventKind];
          const scheduledEpoch=attilaServiceDateEpoch(ev.startDate,scheduledSeconds,ev.eventTime);
          if(scheduledEpoch===null) continue;
          const derived=Math.round(ev.eventTime-scheduledEpoch);
          if(!Number.isFinite(derived)) continue;
          derivedDelayCount++;
          const seqNum=ev.seq!==""?Number(ev.seq):null;
          if(ev.seq) mapDelay.set(ev.tripId+"|seq|"+ev.seq,derived);
          if(ev.stopId) mapDelay.set(ev.tripId+"|stop|"+ev.stopId,derived);
          if(!tripDelay.has(ev.tripId)) tripDelay.set(ev.tripId,[]);
          tripDelay.get(ev.tripId).push({seq:seqNum,stopId:ev.stopId,delay:derived});
          if(ev.seq){if(!seqDelay.has(ev.tripId))seqDelay.set(ev.tripId,[]);seqDelay.get(ev.tripId).push({seq:seqNum,stopId:ev.stopId,delay:derived});}
          for(const key of ev.vehicleKeys){
            if(!vehicleDelay.has(key))vehicleDelay.set(key,[]);
            vehicleDelay.get(key).push({tripId:ev.tripId,seq:seqNum,stopId:ev.stopId,delay:derived});
            if(ev.seq) vehicleSeqDelay.set(key+"|seq|"+ev.seq,derived);
          }
        }
      }
    }

    for(const arr of seqDelay.values()) arr.sort((a,b)=>a.seq-b.seq);
    for(const arr of tripDelay.values()) arr.sort((a,b)=>(Number.isFinite(a.seq)?a.seq:1e15)-(Number.isFinite(b.seq)?b.seq:1e15));
    for(const arr of vehicleDelay.values()) arr.sort((a,b)=>(Number.isFinite(a.seq)?a.seq:1e15)-(Number.isFinite(b.seq)?b.seq:1e15));

    tripDelayMap=mapDelay;
    tripDelaySeqMap=seqDelay;
    tripDelayTripMap=tripDelay;
    tripDelayVehicleMap=vehicleDelay;
    tripDelayVehicleSeqMap=vehicleSeqDelay;
    lastTripFetchOK=true;

    let assigned=0;
    for(const item of vehicleData){
      item.delaySeconds=resolveVehicleDelay(item);
      if(Number.isFinite(item.delaySeconds)) assigned++;
    }

    logLine("TripUpdates OK: "+updateCount.toLocaleString("hu-HU")+
      " trip frissítés, "+mapDelay.size.toLocaleString("hu-HU")+
      " stop-idő illesztés, "+delayValueCount.toLocaleString("hu-HU")+
      " valódi delay mező, "+derivedDelayCount.toLocaleString("hu-HU")+
      " menetrend és valós event.time alapján számított eltérés.");
    logLine("KÉSÉS/SIETÉS hozzárendelve: "+assigned.toLocaleString("hu-HU")+" jármű.");
    return true;
  }catch(err){
    lastTripFetchOK=false;
    logLine("TripUpdates HIBA: "+(err?.message||"ismeretlen"));
    return false;
  }
}

function resolveVehicleDelay(item){
  const tripId=normalizeTripKey(item.tripId);
  const itemSeq=Number.isFinite(item.stopSequence)?Number(item.stopSequence):null;
  const itemStop=String(item.stopId||"").trim();

  /* Csak tényleges TripUpdates delay érték. Hiányzó adat = null. */
  if(tripId && itemSeq!==null){
    const exact=tripDelayMap.get(tripId+"|seq|"+String(itemSeq));
    if(Number.isFinite(exact)) return exact;
  }
  if(tripId && itemStop){
    const exact=tripDelayMap.get(tripId+"|stop|"+itemStop);
    if(Number.isFinite(exact)) return exact;
  }

  if(tripId && itemSeq!==null){
    const arr=tripDelaySeqMap.get(tripId);
    if(Array.isArray(arr)&&arr.length){
      let best=null,bestDiff=Infinity;
      for(const x of arr){
        if(!Number.isFinite(x.seq)) continue;
        const diff=Math.abs(x.seq-itemSeq);
        if(diff<bestDiff){bestDiff=diff;best=x;}
      }
      if(best&&bestDiff<=3&&Number.isFinite(best.delay)) return best.delay;
    }
  }

  const directKeys=[];
  if(item.vehicleId) directKeys.push("id|"+normalizeId(item.vehicleId));
  if(item.label) directKeys.push("label|"+normalizeId(item.label));
  if(item.licensePlate) directKeys.push("plate|"+normalizeId(item.licensePlate));

  for(const key of directKeys){
    if(itemSeq!==null){
      const bySeq=tripDelayVehicleSeqMap.get(key+"|seq|"+String(itemSeq));
      if(Number.isFinite(bySeq)) return bySeq;
    }
    const arr=tripDelayVehicleMap.get(key);
    if(!Array.isArray(arr)||!arr.length) continue;

    if(itemStop){
      const byStop=arr.find(x=>x.stopId===itemStop&&Number.isFinite(x.delay));
      if(byStop) return byStop.delay;
    }
    if(itemSeq!==null){
      let best=null,bestDiff=Infinity;
      for(const x of arr){
        if(!Number.isFinite(x.seq)) continue;
        const diff=Math.abs(x.seq-itemSeq);
        if(diff<bestDiff){bestDiff=diff;best=x;}
      }
      if(best&&bestDiff<=3&&Number.isFinite(best.delay)) return best.delay;
    }
  }

  if(tripId){
    const arr=tripDelayTripMap.get(tripId);
    if(Array.isArray(arr)&&arr.length){
      if(itemStop){
        const byStop=arr.find(x=>x.stopId===itemStop&&Number.isFinite(x.delay));
        if(byStop) return byStop.delay;
      }
      if(itemSeq!==null){
        let best=null,bestDiff=Infinity;
        for(const x of arr){
          if(!Number.isFinite(x.seq)) continue;
          const diff=Math.abs(x.seq-itemSeq);
          if(diff<bestDiff){bestDiff=diff;best=x;}
        }
        if(best&&bestDiff<=3&&Number.isFinite(best.delay)) return best.delay;
      }
    }
  }
  return null;
}

/* ============================================================
   VEHICLEPOSITIONS
   ============================================================ */

function parseVehicleFeed(buffer){

  if(!protoRoot){

    throw new Error(
      "protobuf nincs betöltve"
    );

  }


  const FeedMessage =
    protoRoot.lookupType(
      "transit_realtime.FeedMessage"
    );


  const feed =
    FeedMessage.decode(
      new Uint8Array(buffer)
    );


  const out = [];


  for(
    const entity of
    (feed.entity || [])
  ){

    const v =
      entity.vehicle;


    if(!v){
      continue;
    }


    const pos =
      v.position;


    const trip =
      v.trip;


    const vehicle =
      v.vehicle;


    const lat =
      num(
        pos?.latitude
      );


    const lon =
      num(
        pos?.longitude
      );


    if(
      !Number.isFinite(lat) ||
      !Number.isFinite(lon)
    ){
      continue;
    }


    const speedMs =
      num(
        pos?.speed
      );


    const speedKmh =
      Number.isFinite(
        speedMs
      )
        ?
        speedMs * 3.6
        :
        null;


    const routeId =
      String(
        trip?.routeId || ""
      );


    const stopId =
      String(
        v.stopId || ""
      );


    const stopSequence =
      v.currentStopSequence !==
      null &&
      v.currentStopSequence !==
      undefined
        ?
        Number(
          v.currentStopSequence
        )
        :
        null;


    const item = {

      source:
        "BKK GTFS-RT",

      provider:
        "BKK",

      vehicleId:
        String(
          vehicle?.id || ""
        ),

      label:
        String(
          vehicle?.label || ""
        ),

      licensePlate:
        String(
          vehicle?.licensePlate || ""
        ),

      routeId,

      routeShortName:
        gtfsRoutes.get(
          routeId
        ) || "",

      tripId:
        String(
          trip?.tripId || ""
        ),

      directionId:
        trip?.directionId !==
        null &&
        trip?.directionId !==
        undefined
          ?
          String(
            trip.directionId
          )
          :
          "",

      stopId,

      stopSequence,

      lat,

      lon,

      speedKmh,

      bearing:
        num(
          pos?.bearing
        ),

      delaySeconds:
        null,

      /*
        A BKK GTFS-RT VehiclePositions
        önmagában nem ad hivatalos
        FORGALMI mezőt.
      */

      forgalmi:
        null,

      /*
        BKK-nál nincs FORDA.
      */

      forda:
        null,

      /*
        VehiclePositionsből nem
        nevezünk át más mezőt típusnak.
      */

      vehicleType:
        null,

      futarMatched:
        false,

      nearestStop:
        null,

      gpsDistanceKm:
        myPos
          ?
          distanceKm(
            myPos,
            {
              lat,
              lon
            }
          )
          :
          null,

      marker:
        null

    };


    const exactStop =
      findStopById(
        stopId
      );


    if(exactStop){

      item.nearestStop = {

        id:
          exactStop.id,

        name:
          exactStop.name,

        lat:
          exactStop.lat,

        lon:
          exactStop.lon,

        code:
          exactStop.code,

        distanceM:
          distanceKm(
            {
              lat,
              lon
            },
            exactStop
          ) * 1000

      };

    }else{

      item.nearestStop =
        findNearestStop(
          lat,
          lon
        );

    }


    out.push(
      item
    );

  }


  return out;

}


function buildBkkUrl(url){
  const key = getKey();
  if(!key) throw new Error("API-KULCS NINCS MEGADVA");
  const u = new URL(url, window.location.href);
  u.searchParams.set("key", key);
  return u.toString();
}

function logBkkKeyDiagnostics(){
  const input = String($("apiKey")?.value || "").trim();
  let stored = "";
  try{ stored = String(localStorage.getItem(BKK_API_KEY_STORAGE) || "").trim(); }catch(e){}
  const active = getKey();
  logLine(
    "BKK KULCS DIAG: mező=" + (input ? "IGEN ("+input.length+")" : "NEM") +
    " | localStorage=" + (stored ? "IGEN ("+stored.length+")" : "NEM / NINCS MENTVE") +
    " | azonos=" + (input && stored ? (input === stored ? "IGEN" : "NEM") : "N/A") +
    " | getKey=" + (active ? "IGEN ("+active.length+")" : "NEM")
  );
}

async function fetchBinary(url){
  const requestUrl = buildBkkUrl(url);
  const res = await fetch(requestUrl,{cache:"no-store"});
  const ct = String(res.headers.get("content-type") || "").toLowerCase();
  const buffer = await res.arrayBuffer();
  let preview = "";
  try{ preview = new TextDecoder().decode(buffer.slice(0,500)); }catch(e){}

  if(!res.ok){
    throw new Error(
      "HTTP " + res.status +
      " | " + ct +
      (preview ? " | " + preview.replace(/\s+/g," ").slice(0,250) : "")
    );
  }

  if(!buffer.byteLength) throw new Error("üres válasz");
  if(ct.includes("json") || ct.includes("html") || ct.includes("text/plain")){
    throw new Error("nem protobuf válasz | " + ct + (preview ? " | " + preview.replace(/\s+/g," ").slice(0,250) : ""));
  }

  return {res,buffer};
}


/* ============================================================
   FUTÁR JÁRAT-SZINTŰ VALÓS JÁRMŰADAT – FIX9
   ============================================================ */

function collectFutarVehicleObjects(node, out=[]){

  if(node === null || node === undefined){
    return out;
  }

  if(Array.isArray(node)){
    for(const x of node){
      collectFutarVehicleObjects(x,out);
    }
    return out;
  }

  if(typeof node !== "object"){
    return out;
  }

  const hasVehicleFields =
    !!(
      node.vehicleId ||
      node.licensePlate ||
      node.vehicle?.vehicleId ||
      node.vehicle?.licensePlate
    );

  if(hasVehicleFields){
    out.push(node);
  }

  for(const key of Object.keys(node)){
    if(key === "references" || key === "routes" || key === "stops"){
      continue;
    }

    const value = node[key];

    if(value && typeof value === "object"){
      collectFutarVehicleObjects(value,out);
    }
  }

  return out;
}


function mergeFutarRouteMeta(normalized){

  let matched = 0;

  for(const fv of normalized){

    const target = matchFutarToVehicle(fv);

    if(!target){
      continue;
    }

    target.futarMatched = true;

    if(fv.licensePlate && !target.licensePlate){
      target.licensePlate = fv.licensePlate;
    }

    /* FORGALMI: csak explicit valódi FUTÁR mezőből. */
    if(fv.forgalmi){
      target.forgalmi = fv.forgalmi;
    }

    /* JÁRMŰTÍPUS: csak explicit valódi FUTÁR mezőből. */
    if(fv.vehicleType){
      target.vehicleType = fv.vehicleType;
    }

    if(fv.blockId){
      target.blockId = fv.blockId;
    }

    if(fv.blockVehicleNumber){
      target.blockVehicleNumber = fv.blockVehicleNumber;
    }

    if(fv.lowFloor !== null && fv.lowFloor !== undefined){
      target.lowFloor = fv.lowFloor;
    }

    matched++;
  }

  return matched;
}


async function loadFutarRouteVehicles(routeText){

  const route =
    String(routeText || "").trim();

  if(!route || !getKey()){
    return false;
  }

  /*
    243 -> GTFS routeId 2430, ha a betöltött GTFS ezt
    egyértelműen megadja. Egyébként a beírt értéket használjuk.
  */
  let routeIds = [];

  const wanted = normalize(route);

  for(const [id,info] of gtfsRoutes){

    const rid = normalize(id);
    const short = normalize(info?.shortName);

    if(rid === wanted || short === wanted){
      routeIds.push(String(id));
    }
  }

  if(!routeIds.length){
    routeIds = [route];
  }

  let totalMatched = 0;

  for(const routeId of routeIds){

    const cacheKey = normalize(routeId);
    const previous =
      Number(futarRouteMetaTime.get(cacheKey) || 0);

    /* Egy kiválasztott járatot sem kérünk le percenként többször. */
    if(Date.now() - previous < 60000){
      continue;
    }

    const url =
      FUTAR_URL
        .replace(
          "/vehicles-for-location.json",
          "/vehicles-for-route.json"
        ) +
      "?key=" + encodeURIComponent(getKey()) +
      "&version=3" +
      "&appVersion=" +
        encodeURIComponent("AttilaKozlekedes-Vadasz") +
      "&routeId=" + encodeURIComponent(routeId);

    try{

      const res =
        await fetch(
          url,
          {
            cache:"no-store"
          }
        );

      if(!res.ok){
        throw new Error("HTTP " + res.status);
      }

      const json = await res.json();

      const raw =
        collectFutarVehicleObjects(json,[]);

      const seen = new Set();
      const normalized = [];

      for(const obj of raw){

        const fv =
          normalizeFutarVehicle(obj);

        const key =
          [
            fv.vehicleId,
            fv.licensePlate,
            fv.tripId
          ]
          .filter(Boolean)
          .join("|");

        if(!key || seen.has(key)){
          continue;
        }

        seen.add(key);
        normalized.push(fv);
      }

      const matched =
        mergeFutarRouteMeta(normalized);

      futarRouteMetaTime.set(
        cacheKey,
        Date.now()
      );

      futarRouteMetaCache.set(
        cacheKey,
        normalized
      );

      totalMatched += matched;

      logLine(
        "FUTÁR járat-adat: " +
        routeId +
        " → " +
        normalized.length +
        " rekord, " +
        matched +
        " illesztés."
      );

    }catch(err){

      logLine(
        "FUTÁR járat-adat HIBA " +
        routeId +
        ": " +
        (err?.message || err)
      );

    }
  }

  if(totalMatched){
    renderVehicles();
    refreshMarkers();
  }

  return true;
}


/* ============================================================
   BKK FEED TESZT
   ============================================================ */



/* FIX23 – UI renderelési hibák nem minősíthetik hibásnak a valódi feedet. */
let renderInProgress = false;
let renderQueued = false;

function safeRenderAll(context){
  if(renderInProgress){
    renderQueued = true;
    return;
  }

  renderInProgress = true;
  try{
    try{ refreshStaticVehicleFields(); }catch(e){ logLine(context+" – statikus mezők HIBA: "+(e?.message||e)); }
    try{ updateVehicleDistances(); }catch(e){ logLine(context+" – GPS-távolság HIBA: "+(e?.message||e)); }
    try{ renderVehicles(); }catch(e){ logLine(context+" – járműlista HIBA: "+(e?.message||e)); }
    try{ refreshMarkers(); }catch(e){ logLine(context+" – térképes marker HIBA: "+(e?.message||e)); }
  }finally{
    renderInProgress = false;
    if(renderQueued){
      renderQueued = false;
      setTimeout(()=>safeRenderAll(context+" – queued"),0);
    }
  }
}

async function testFeed(){

  if(feedBusy){

    logLine(
      "AUTO: előző frissítés még fut, az átfedő lekérés kihagyva."
    );

    return;
  }

  feedBusy = true;

  logBkkKeyDiagnostics();

  if(!getKey()){

    setBadge(
      "feedBadge",
      "BKK: API-KULCS KELL",
      "err"
    );


    logLine(
      "BKK feed: nincs API-kulcs."
    );


    /* AUTO-FIX: a feedBusy zár ne maradjon beragadva hiányzó kulcs esetén. */
    feedBusy = false;
    return;

  }


  try{

    setBadge(
      "feedBadge",
      "BKK: LEKÉRÉS...",
      "warn"
    );


    await loadProto();


    const result =
      await fetchBinary(
        VEHICLE_URL
      );


    const parsed =
      parseVehicleFeed(
        result.buffer
      );


    /*
      Csak sikeres decode után
      cseréljük le a valódi adatot.
    */

    vehicleData =
      parsed;


    lastVehicleFetchOK =
      true;


    $("feedHttp").textContent =
      result.res.status;


    $("feedBytes").textContent =
      result.buffer.byteLength
        .toLocaleString(
          "hu-HU"
        );


    $("feedTime").textContent =
      nowText();


    $("vehicleCount").textContent =
      vehicleData.length
        .toLocaleString(
          "hu-HU"
        );


    setBadge(
      "feedBadge",
      "BKK: OK (" +
      vehicleData.length +
      ")",
      "ok"
    );


    logLine(
      "VehiclePositions OK: " +
      vehicleData.length
        .toLocaleString(
          "hu-HU"
        ) +
      " valós jármű."
    );


    if(myPos){

      updateVehicleDistances();

    }


    safeRenderAll("BKK VehiclePositions");


    /*
      FONTOS FIX21:
      A BKK GTFS-RT sikerét nem szabad felülírnia
      egy külön FUTÁR / WinMenetrend / TripUpdates hibának.
      A BKK badge itt már OK, ezért az utána következő
      kiegészítő adatforrásokat külön-külön kezeljük.
    */

    try{
      await loadFutarVehicles();
    }catch(e){
      logLine("FUTÁR kiegészítő adat HIBA: " + (e?.message || e));
    }

    try{
      await updateWinRealtime();
    }catch(e){
      logLine("WinMenetrend illesztés HIBA: " + (e?.message || e));
    }

    for(const item of vehicleData){
      item.delaySeconds = null;
    }

    try{
      await fetchTripUpdates();
      logLine("TripUpdates kapcsolat: " + (lastTripFetchOK ? "OK" : "NINCS ADAT") + ".");
    }catch(e){
      lastTripFetchOK = false;
      logLine("TripUpdates HIBA: " + (e?.message || e));
    }

    /* FIX29: a TripUpdates után újra lefuttatjuk a célzott WinMenetrend-illesztést,
       így a végső járműkártya már a késés + forgalmi + típus adatokkal készül. */
    try{
      winRealtimeLastFetch=0;
      await updateWinRealtime();
    }catch(e){
      logLine("FIX29 WinMenetrend második illesztés HIBA: " + (e?.message || e));
    }

    /* A BKK badge itt is megmarad OK állapotban, ha a feed dekódolása sikerült. */
    setBadge(
      "feedBadge",
      "BKK: OK (" + vehicleData.length + ")",
      "ok"
    );
    $("vehicleCount").textContent = vehicleData.length.toLocaleString("hu-HU");
    safeRenderAll("BKK kiegészítő feldolgozás");


  }catch(err){

    /* FIX TAKARÍTÁS 1: a legutóbbi VehiclePositions hiba mindig HIBA.
       A memóriában maradt régi járműlista nem bizonyít új BKK-sikert. */
    lastVehicleFetchOK = false;
    setBadge(
      "feedBadge",
      "BKK: HIBA",
      "err"
    );

    $("feedHttp").textContent = "HIBA";
    $("feedTime").textContent = nowText();

    logLine(
      "VehiclePositions HIBA: " +
      (err?.message || err)
    );


    /*
      Ha a GTFS-RT feed nem ment,
      megpróbáljuk a valódi FUTÁR adatot.
    */

    try{

      await loadFutarVehicles(
        true
      );

      await updateWinRealtime();

      await fetchTripUpdates();


      renderVehicles();

      refreshMarkers();

      setBadge("feedBadge","BKK: HIBA","err");
      lastVehicleFetchOK = false;

    }catch(e){

      logLine(
        "FUTÁR fallback HIBA: " +
        e.message
      );
 
    }

  }finally{

    feedBusy = false;

  }

}



/* ============================================================
   FUTÁR
   ============================================================ */

function getGpsQueryCenter(){

  if(myPos){

    return {

      lat:
        myPos.lat,

      lon:
        myPos.lon,

      latSpan:
        0.45,

      lonSpan:
        0.70

    };

  }


  return {

    lat:
      47.4979,

    lon:
      19.0402,

    latSpan:
      0.55,

    lonSpan:
      0.85

  };

}


function findCandidateVehicleArrays(json){

  const candidates = [];


  const direct = [

    json?.data?.list,
    json?.data?.entry,
    json?.list,
    json?.entry,
    json?.data?.vehicles,
    json?.vehicles

  ];


  for(
    const x of direct
  ){

    if(
      Array.isArray(x)
    ){

      candidates.push(
        x
      );

    }

  }


  return candidates;

}


/* ============================================================
   FUTÁR REKORD KERESÉS
   ============================================================ */

function extractFutarVehicles(json){

  const out = [];

  const seen =
    new Set();


  const pushIfVehicle =
    obj=>{

      if(
        !obj ||
        typeof obj !==
        "object"
      ){
        return;
      }


      const id =
        obj.vehicleId ??
        obj.vehicle?.id ??
        obj.id ??
        null;


      const loc =
        obj.location ??
        obj.position ??
        obj.vehicle?.location ??
        obj.vehicle?.position ??
        null;


      const lat =
        num(
          loc?.lat ??
          loc?.latitude
        );


      const lon =
        num(
          loc?.lon ??
          loc?.longitude
        );


      const routeId =
        obj.routeId ??
        obj.trip?.routeId ??
        obj.vehicle?.routeId ??
        "";


      const tripId =
        obj.tripId ??
        obj.trip?.tripId ??
        obj.vehicle?.tripId ??
        "";


      if(
        !id &&
        !(
          Number.isFinite(lat) &&
          Number.isFinite(lon) &&
          (
            routeId ||
            tripId
          )
        )
      ){
        return;
      }


      const key =
        String(id || "") +
        "|" +
        String(tripId || "") +
        "|" +
        String(routeId || "") +
        "|" +
        String(lat) +
        "|" +
        String(lon);


      if(
        seen.has(key)
      ){
        return;
      }


      seen.add(key);

      out.push(obj);

    };


  for(
    const arr of
    findCandidateVehicleArrays(
      json
    )
  ){

    for(
      const x of arr
    ){

      pushIfVehicle(x);

    }

  }


  /*
    Mélyebb keresés.
  */

  if(!out.length){

    const walk =
      (x,depth=0)=>{

        if(
          depth > 7 ||
          x == null
        ){
          return;
        }


        if(
          Array.isArray(x)
        ){

          for(
            const y of x
          ){

            walk(
              y,
              depth+1
            );

          }

          return;

        }


        if(
          typeof x !==
          "object"
        ){
          return;
        }


        pushIfVehicle(x);


        for(
          const key of
          Object.keys(x)
        ){

          /*
            A FUTÁR válasz references része is tartalmazhat
            valódi jármű-metaadatot. Nem hagyjuk ki.
            A pushIfVehicle + seen védi a duplikációt.
          */


          const child =
            x[key];


          if(
            child &&
            typeof child ===
            "object"
          ){

            walk(
              child,
              depth+1
            );

          }

        }

      };


    walk(json);

  }


  return out;

}


/* ============================================================
   VALÓDI MEZŐ KERESÉSE
   ============================================================ */

function explicitField(
  obj,
  names
){

  if(
    !obj ||
    typeof obj !==
    "object"
  ){
    return null;
  }


  for(
    const name of names
  ){

    if(
      obj[name] !==
      undefined &&
      obj[name] !==
      null &&
      String(
        obj[name]
      ).trim() !== ""
    ){

      return obj[name];

    }


    if(
      obj.vehicle &&
      obj.vehicle[name] !==
      undefined &&
      obj.vehicle[name] !==
      null &&
      String(
        obj.vehicle[name]
      ).trim() !== ""
    ){

      return obj.vehicle[name];

    }

  }


  return null;

}


/*
  Explicit mező keresés.

  FONTOS:
  A FORGALMI / TÍPUS nem a LABEL-ből,
  nem az ID-ből és nem más hasonló
  mezőből készül.
*/

function explicitDeepField(
  obj,
  names,
  depth=0
){

  if(
    !obj ||
    typeof obj !==
    "object" ||
    depth > 5
  ){
    return null;
  }


  const direct =
    explicitField(
      obj,
      names
    );


  if(
    direct !== null
  ){
    return direct;
  }


  for(
    const key of
    Object.keys(obj)
  ){

    if(
      key === "references"
    ){
      continue;
    }


    const child =
      obj[key];


    if(
      child &&
      typeof child ===
      "object"
    ){

      const found =
        explicitDeepField(
          child,
          names,
          depth+1
        );


      if(
        found !== null
      ){

        return found;

      }

    }

  }


  return null;

}


/* ============================================================
   FUTÁR NORMALIZÁLÁS
   ============================================================ */

function normalizeFutarVehicle(obj){

  const loc =
    obj.location ??
    obj.position ??
    obj.vehicle?.location ??
    obj.vehicle?.position ??
    {};


  const lat =
    num(
      loc.lat ??
      loc.latitude
    );


  const lon =
    num(
      loc.lon ??
      loc.longitude
    );


  const routeId =
    String(
      explicitDeepField(
        obj,
        [
          "routeId"
        ]
      ) ??
      obj.trip?.routeId ??
      ""
    );


  const tripId =
    String(
      explicitDeepField(
        obj,
        [
          "tripId"
        ]
      ) ??
      obj.trip?.tripId ??
      ""
    );


  const vehicleId =
    String(
      explicitDeepField(
        obj,
        [
          "vehicleId"
        ]
      ) ??
      obj.id ??
      ""
    );


  const licensePlate =
    explicitDeepField(
      obj,
      [
        "licensePlate",
        "licencePlate",
        "plate"
      ]
    );


  const label =
    explicitDeepField(
      obj,
      [
        "label"
      ]
    );


  /*
    FORGALMI:

    Csak ténylegesen ilyen nevű
    explicit mezőt fogadunk el.

    A LABEL NEM FORGALMI.
    A vehicleId NEM FORGALMI.
    A rendszám NEM FORGALMI.
  */

  const forgalmi =
    explicitDeepField(
      obj,
      [
        "forgalmi",
        "forgalmiSzam",
        "forgalmi_szam",
        "forgalmiNumber",
        "forgalmi_number",
        "trafficNumber",
        "traffic_number",
        "fleetNumber",
        "fleetNo",
        "fleet_number",
        "vehicleNumber",
        "vehicle_number",
        "internalNumber",
        "internal_number",
        "fleetId",
        "fleet_id"
      ]
    );


  /*
    FORDA:

    BKK FUTÁR esetén nincs adat.
  */

  const forda =
    null;


  /*
    JÁRMŰTÍPUS:

    Csak explicit vehicleType /
    vehicle_type / model mező.

    Az általános "type" mezőt
    szándékosan nem használjuk,
    mert az API más objektumának
    típusa is lehet.
  */

  const vehicleType =
    explicitDeepField(
      obj,
      [
        "vehicleType",
        "vehicle_type",
        "vehicleTypeName",
        "vehicle_type_name",
        "vehicleModel",
        "vehicle_model",
        "vehicleModelName",
        "vehicle_model_name",
        "vehicleTypeDescription",
        "vehicle_type_description",
        "vehicleTypeText",
        "vehicle_type_text",
        "typeName",
        "type_name",
        "modelName",
        "model_name",
        "model"
      ]
    );


  /*
    WINMENETREND / BLOKK ADATOK:
    csak explicit forrásmezőből fogadjuk el.
    Nem számolunk ki blokkazonosítót a rendszámból vagy a vehicleId-ból.
  */

  const blockId =
    explicitDeepField(
      obj,
      [
        "blockId",
        "block_id",
        "blockIdentifier",
        "block_identifier",
        "blockNumber",
        "block_number",
        "blokkAzonosito",
        "blokk_azonosito",
        "blokkId",
        "blokk_id"
      ]
    );


  const blockVehicleNumber =
    explicitDeepField(
      obj,
      [
        "blockVehicleNumber",
        "block_vehicle_number",
        "vehicleNumberInBlock",
        "vehicle_number_in_block",
        "jarmuNumber",
        "jarmu_number",
        "jarmuNo",
        "jarmu_no"
      ]
    );


  const lowFloor =
    explicitDeepField(
      obj,
      [
        "lowFloor",
        "low_floor",
        "lowfloor",
        "isLowFloor",
        "is_low_floor",
        "lowFloorFlag",
        "low_floor_flag",
        "lowFloorVehicle",
        "low_floor_vehicle",
        "alacsonypadlos",
        "alacsonypadlós",
        "alacsonypadlosE",
        "alacsonypadlos_e"
      ]
    );


  let speedKmh =
    null;


  const rawSpeed =
    explicitDeepField(
      obj,
      [
        "speed"
      ]
    );


  if(
    rawSpeed !==
    null
  ){

    const n =
      Number(
        rawSpeed
      );


    if(
      Number.isFinite(n)
    ){

      speedKmh =
        n;

    }

  }


  /*
    Ha position.speed,
    akkor GTFS-RT szerint m/s.
  */

  const nestedSpeed =
    num(
      obj.position?.speed ??
      obj.vehicle?.position?.speed
    );


  if(
    Number.isFinite(
      nestedSpeed
    )
  ){

    speedKmh =
      nestedSpeed * 3.6;

  }


  const bearing =
    num(
      obj.bearing ??
      obj.position?.bearing ??
      obj.vehicle?.bearing
    );


  const stopId =
    String(
      obj.stopId ??
      obj.vehicle?.stopId ??
      ""
    );


  const rawSequence =
    obj.stopSequence ??
    obj.vehicle?.stopSequence ??
    null;


  const stopSequence =
    rawSequence !== null
      ?
      Number(
        rawSequence
      )
      :
      null;


  return {

    vehicleId,

    label:
      label === null
        ?
        ""
        :
        String(
          label
        ),

    licensePlate:
      licensePlate === null
        ?
        ""
        :
        String(
          licensePlate
        ),

    forgalmi:
      forgalmi === null
        ?
        null
        :
        String(
          forgalmi
        ),

    forda,

    vehicleType:
      vehicleType === null
        ?
        null
        :
        String(
          vehicleType
        ),

    blockId:
      blockId === null
        ?
        null
        :
        String(
          blockId
        ),

    blockVehicleNumber:
      blockVehicleNumber === null
        ?
        null
        :
        String(
          blockVehicleNumber
        ),

    lowFloor:
      lowFloor === null || lowFloor === undefined
        ? null
        : rtParseLowFloor(lowFloor),

    routeId,

    tripId,

    lat,

    lon,

    speedKmh,

    bearing,

    stopId,

    stopSequence

  };

}


/* ============================================================
   FUTÁR → BKK ILLESZTÉS
   ============================================================ */

function matchFutarToVehicle(
  fv
){
  /* FIX18+6 – SZIGORÚ, DE ROBUSZTUS JÁRMŰAZONOSÍTÁS
     1. rendszám
     2. vehicleId
     3. TRIP
     4. routeId + TRIP együtt, ha a TRIP önmagában nem elég
     Soha nem párosítunk pusztán járat alapján. */

  const plateKey = v => String(v ?? "").toUpperCase()
    .replace(/[\s-]/g, "").trim();
  const idKey = v => String(v ?? "").trim().replace(/^BKK_/i, "");

  if(fv.licensePlate){
    const k=plateKey(fv.licensePlate);
    const hit=vehicleData.find(v=>plateKey(v.licensePlate)===k);
    if(hit) return hit;
  }

  if(fv.vehicleId){
    const k=idKey(fv.vehicleId);
    const hit=vehicleData.find(v=>idKey(v.vehicleId)===k);
    if(hit) return hit;
  }

  if(fv.tripId){
    const k=idKey(fv.tripId);
    const hits=vehicleData.filter(v=>idKey(v.tripId)===k);
    if(hits.length===1) return hits[0];
    if(hits.length>1 && fv.routeId){
      const rk=idKey(fv.routeId);
      const byRoute=hits.find(v=>idKey(v.routeId)===rk);
      if(byRoute) return byRoute;
    }
  }

  return null;
}


/* ============================================================
   FUTÁR LEKÉRÉS – LIMIT- ÉS PÁRHUZAMOS KÉRÉSVÉDELEM
   ============================================================ */
window.__ATTILA_FUTAR_BUSY__ = window.__ATTILA_FUTAR_BUSY__ || false;
window.__ATTILA_FUTAR_BLOCKED_UNTIL__ = window.__ATTILA_FUTAR_BLOCKED_UNTIL__ || 0;
window.__ATTILA_FUTAR_LIMIT_LOGGED__ = window.__ATTILA_FUTAR_LIMIT_LOGGED__ || false;

async function loadFutarVehicles(
  fallbackMode=false
){
  const now = Date.now();
  if(now < Number(window.__ATTILA_FUTAR_BLOCKED_UNTIL__ || 0)){
    const remain = Math.ceil((Number(window.__ATTILA_FUTAR_BLOCKED_UNTIL__) - now) / 60000);
    const httpEl = $("futarHttp");
    if(httpEl) httpEl.textContent = "LIMIT_EXCEEDED – várakozás (" + remain + " perc)";
    if(!window.__ATTILA_FUTAR_LIMIT_LOGGED__){
      logLine("FUTÁR: a korábbi API-limit miatt a lekérés szünetel. Nem küldünk újabb kérést; várakozás a tiltás lejártáig.");
      window.__ATTILA_FUTAR_LIMIT_LOGGED__ = true;
    }
    return false;
  }
  if(window.__ATTILA_FUTAR_BUSY__){
    logLine("FUTÁR: párhuzamos lekérés kihagyva – már fut egy kérés.");
    return false;
  }
  if(!getKey()){

    $("futarHttp").textContent =
      "API-KULCS KELL";


    return false;

  }


  window.__ATTILA_FUTAR_BUSY__ = true;
  try{

    const center =
      getGpsQueryCenter();


    const url =
      FUTAR_URL +
      "?key=" +
      encodeURIComponent(
        getKey()
      ) +
      "&version=3" +
      "&appVersion=" +
      encodeURIComponent(
        "AttilaKozlekedes-Vadasz"
      ) +
      "&lat=" +
      encodeURIComponent(
        center.lat
      ) +
      "&lon=" +
      encodeURIComponent(
        center.lon
      ) +
      "&latSpan=" +
      encodeURIComponent(
        center.latSpan
      ) +
      "&lonSpan=" +
      encodeURIComponent(
        center.lonSpan
      ) +
      "&includeReferences=true";


    setBadge(
      "futarBadge",
      "FUTÁR: LEKÉRÉS...",
      "warn"
    );


    const res =
      await fetch(
        url,
        {
          cache:"no-store"
        }
      );


    const text =
      await res.text();


    $("futarHttp").textContent =
      res.status;


    $("futarTime").textContent =
      nowText();


    if(!res.ok){

      throw new Error(
        "HTTP " +
        res.status +
        " " +
        text.slice(
          0,
          180
        )
      );

    }


    let json;


    try{

      json =
        JSON.parse(text);

    }catch(e){

      throw new Error(
        "nem JSON válasz"
      );

    }


    /*
      A második FIX overlay robusztus FUTÁR-extractort is tartalmaz.
      Ha az elérhető, ezt használjuk, mert kezeli a data/features,
      geometry/coordinates és több beágyazott valódi járműstruktúrát is.
    */
    const rawVehicles =
      (typeof window.extractFutarVehicles === "function")
        ? window.extractFutarVehicles(json)
        : extractFutarVehicles(json);


    const normalized =
      rawVehicles
        .map(
          normalizeFutarVehicle
        )
        .filter(
          v =>
          v.vehicleId ||
          (
            Number.isFinite(
              v.lat
            ) &&
            Number.isFinite(
              v.lon
            )
          )
        );

    /* A 200-as válasz önmagában nem jelent értelmezhető járműrekordot. */
    logLine(
      "FUTÁR parser: " +
      normalized.length.toLocaleString("hu-HU") +
      " valódi rekord."
    );


    futarVehicleCache =
      new Map();


    for(
      const fv of normalized
    ){

      const key =
        fv.vehicleId ||
        (
          fv.tripId +
          "|" +
          fv.routeId
        );


      if(key){

        futarVehicleCache.set(
          key,
          fv
        );

      }

    }


    let matched =
      0;


    for(
      const fv of normalized
    ){

      const target =
        matchFutarToVehicle(
          fv
        );


      if(!target){
        continue;
      }


      target.futarMatched =
        true;


      target.futarLabel =
        fv.label ||
        null;


      if(
        fv.licensePlate
      ){

        target.licensePlate =
          fv.licensePlate;

      }


      /*
        FORGALMI csak explicit
        valódi mezőből.
      */

      if(
        fv.forgalmi
      ){

        target.forgalmi =
          fv.forgalmi;

      }


      /*
        BKK FORDA = NINCS ADAT.
      */

      target.forda =
        null;


      if(
        fv.vehicleType
      ){

        target.vehicleType =
          fv.vehicleType;

      }


      if(
        fv.blockId
      ){

        target.blockId =
          fv.blockId;

      }


      if(
        fv.blockVehicleNumber
      ){

        target.blockVehicleNumber =
          fv.blockVehicleNumber;

      }


      if(
        fv.lowFloor !== null &&
        fv.lowFloor !== undefined
      ){

        target.lowFloor =
          fv.lowFloor;

      }


      if(
        !Number.isFinite(
          target.lat
        ) &&
        Number.isFinite(
          fv.lat
        ) &&
        Number.isFinite(
          fv.lon
        )
      ){

        target.lat =
          fv.lat;

        target.lon =
          fv.lon;

      }


      if(
        !Number.isFinite(
          target.speedKmh
        ) &&
        Number.isFinite(
          fv.speedKmh
        )
      ){

        target.speedKmh =
          fv.speedKmh;

      }


      if(
        !Number.isFinite(
          target.bearing
        ) &&
        Number.isFinite(
          fv.bearing
        )
      ){

        target.bearing =
          fv.bearing;

      }


      if(
        !target.stopId &&
        fv.stopId
      ){

        target.stopId =
          fv.stopId;

      }


      if(
        !Number.isFinite(
          target.stopSequence
        ) &&
        Number.isFinite(
          fv.stopSequence
        )
      ){

        target.stopSequence =
          fv.stopSequence;

      }


      if(target.routeId){

        target.routeShortName =
          gtfsRoutes.get(
            String(
              target.routeId
            )
          ) ||
          target.routeShortName ||
          "";

      }


      matched++;

    }


    $("futarCount").textContent =
      normalized.length
        .toLocaleString(
          "hu-HU"
        );


    $("futarMatched").textContent =
      matched
        .toLocaleString(
          "hu-HU"
        );


    setBadge(
      "futarBadge",
      "FUTÁR: OK (" +
      normalized.length +
      ")",
      "ok"
    );


    lastFutarFetchOK =
      true;


    /*
      FUTÁR fallback csak akkor
      hoz létre új rekordot,
      ha a GTFS-RT nem működik.

      Ezek is valódi FUTÁR rekordok.
    */

    if(
      fallbackMode &&
      !lastVehicleFetchOK
    ){

      const known =
        new Set(
          vehicleData.map(
            v =>
            normalizeId(
              v.vehicleId
            )
          )
        );


      for(
        const fv of normalized
      ){

        if(
          !Number.isFinite(
            fv.lat
          ) ||
          !Number.isFinite(
            fv.lon
          )
        ){
          continue;
        }


        if(
          fv.vehicleId &&
          known.has(
            normalizeId(
              fv.vehicleId
            )
          )
        ){
          continue;
        }


        const item = {

          source:
            "BKK FUTÁR",

          provider:
            "BKK",

          vehicleId:
            fv.vehicleId,

          label:
            fv.label,

          licensePlate:
            fv.licensePlate,

          routeId:
            fv.routeId,

          routeShortName:
            gtfsRoutes.get(
              String(
                fv.routeId
              )
            ) || "",

          tripId:
            fv.tripId,

          directionId:
            "",

          stopId:
            fv.stopId,

          stopSequence:
            fv.stopSequence,

          lat:
            fv.lat,

          lon:
            fv.lon,

          speedKmh:
            fv.speedKmh,

          bearing:
            fv.bearing,

          delaySeconds:
            null,

          forgalmi:
            fv.forgalmi,

          forda:
            null,

          vehicleType:
            fv.vehicleType,

          futarMatched:
            true,

          futarLabel:
            fv.label ||
            null,

          nearestStop:
            null,

          gpsDistanceKm:
            null,

          marker:
            null

        };


        item.nearestStop =
          findStopById(
            item.stopId
          ) ||
          findNearestStop(
            item.lat,
            item.lon
          );


        item.gpsDistanceKm =
          myPos
            ?
            distanceKm(
              myPos,
              item
            )
            :
            null;


        vehicleData.push(
          item
        );


        if(
          item.vehicleId
        ){

          known.add(
            normalizeId(
              item.vehicleId
            )
          );

        }

      }


      $("vehicleCount").textContent =
        vehicleData.length
          .toLocaleString(
            "hu-HU"
          );

    }


    logLine(
      "FUTÁR jármű API OK: " +
      normalized.length
        .toLocaleString(
          "hu-HU"
        ) +
      " rekord, " +
      matched
        .toLocaleString(
          "hu-HU"
        ) +
      " illesztés."
    );


    safeRenderAll("FUTÁR");
    window.__ATTILA_FUTAR_BUSY__ = false;
    window.__ATTILA_FUTAR_LIMIT_LOGGED__ = false;
    window.__ATTILA_FUTAR_BLOCKED_UNTIL__ = 0;
    return true;


  }catch(err){
    window.__ATTILA_FUTAR_BUSY__ = false;
    const futarErrorText = String(err?.message || err || "");
    if(/LIMIT_EXCEEDED|API limit exceeded|HTTP\s*400/i.test(futarErrorText)){
      // A szerver limitje után 15 percig nem próbálkozunk újra.
      window.__ATTILA_FUTAR_BLOCKED_UNTIL__ = Date.now() + 15 * 60 * 1000;
      window.__ATTILA_FUTAR_LIMIT_LOGGED__ = false;
      const httpEl = $("futarHttp");
      if(httpEl) httpEl.textContent = "LIMIT_EXCEEDED – 15 perc szünet";
      logLine("FUTÁR API-limit észlelve (HTTP 400/LIMIT_EXCEEDED). Automatikus újrapróbálás tiltva 15 percre.");
    }
    lastFutarFetchOK =
      false;


    setBadge(
      "futarBadge",
      "FUTÁR: HIBA",
      "err"
    );


    $("futarHttp").textContent =
      "HIBA";


    logLine(
      "FUTÁR API HIBA: " +
      (
        err?.message ||
        err
      )
    );


    return false;

  }

}


/* ============================================================
   GPS
   ============================================================ */

function startGPS(){

  if(
    !navigator.geolocation
  ){

    setBadge(
      "gpsBadge",
      "GPS: NEM TÁMOGATOTT",
      "err"
    );


    logLine(
      "A böngésző nem támogat geolocationt."
    );


    return;

  }


  if(
    gpsWatchId !== null
  ){

    navigator.geolocation
      .clearWatch(
        gpsWatchId
      );

  }


  setBadge(
    "gpsBadge",
    "GPS: KERESÉS...",
    "warn"
  );


  gpsWatchId =
    navigator.geolocation
      .watchPosition(

        updateGPS,

        err=>{

          setBadge(
            "gpsBadge",
            "GPS: HIBA",
            "err"
          );


          const gpsReason =
            err?.code === 1
              ? "GPS-hozzáférés megtagadva / a dokumentum nem kapott geolocation engedélyt."
              : err?.code === 2
                ? "GPS-helyzet nem áll rendelkezésre."
                : err?.code === 3
                  ? "GPS-időtúllépés."
                  : (err?.message || "ismeretlen");

          logLine(
            "GPS HIBA: " +
            gpsReason
          );

        },

        {

          enableHighAccuracy:
            true,

          maximumAge:
            5000,

          timeout:
            15000

        }

      );


  logLine(
    "GPS figyelés elindítva."
  );

}


function updateGPS(
  position
){

  const c =
    position.coords;


  myPos = {

    lat:
      Number(
        c.latitude
      ),

    lon:
      Number(
        c.longitude
      ),

    accuracy:
      Number(
        c.accuracy
      )

  };


  $("gpsLat").textContent =
    myPos.lat.toFixed(8);


  $("gpsLon").textContent =
    myPos.lon.toFixed(8);


  $("gpsAcc").textContent =
    Number.isFinite(
      myPos.accuracy
    )
      ?
      Math.round(
        myPos.accuracy
      ) +
      " m"
      :
      "NINCS ADAT";


  setBadge(
    "gpsBadge",
    "GPS: OK",
    "ok"
  );


  if(!myGpsRadiusCircle){
    myGpsRadiusCircle=L.circle([myPos.lat,myPos.lon],{
      radius:2000,
      color:"#55aaff",
      weight:2,
      dashArray:"8 7",
      fillColor:"#55aaff",
      fillOpacity:0.035,
      interactive:false
    }).addTo(map);
  }else{
    myGpsRadiusCircle.setLatLng([myPos.lat,myPos.lon]);
  }

  /* Első valódi GPS-fixnél azonnal a helyzetre nyitjuk a térképet, 2 km-es körrel. */
  if(!window._attilaGpsMapCentered){
    window._attilaGpsMapCentered=true;
    map.setView([myPos.lat,myPos.lon],13,{animate:false});
    try{ map.fitBounds(myGpsRadiusCircle.getBounds(),{padding:[20,20],animate:false}); }catch(e){}
  }

  if(!myMarker){

    myMarker =
      L.circleMarker(
        [
          myPos.lat,
          myPos.lon
        ],
        {

          radius:8,

          color:"#ffffff",

          weight:2,

          fillColor:"#00d4ff",

          fillOpacity:0.95

        }
      )
      .addTo(map);


    myMarker.bindPopup(
      "SAJÁT GPS"
    );


  }else{

    myMarker.setLatLng(
      [
        myPos.lat,
        myPos.lon
      ]
    );

  }


  const nearest =
    findNearestStop(
      myPos.lat,
      myPos.lon
    );


  $("gpsNearest").textContent =
    nearest
      ?
      nearest.name +
      " (" +
      mText(
        nearest.distanceM
      ) +
      ")"
      :
      "NINCS ADAT";


  updateVehicleDistances();

  renderVehicles();

  refreshMarkers();

}


/* ============================================================
   JÁRMŰ TÁVOLSÁGOK
   ============================================================ */

function updateVehicleDistances(){

  for(
    const item of vehicleData
  ){

    item.gpsDistanceKm =
      myPos
        ?
        distanceKm(
          myPos,
          item
        )
        :
        null;


    if(
      item.nearestStop &&
      Number.isFinite(item.lat) &&
      Number.isFinite(item.lon)
    ){

      item.nearestStop.distanceM =
        distanceKm(
          {
            lat:item.lat,
            lon:item.lon
          },
          item.nearestStop
        ) * 1000;

    }

  }

}


/* ============================================================
   SZŰRÉS
   ============================================================ */

function vehicleSearchText(
  item
){

  return [

    item.routeId,

    item.routeShortName,

    item.label,

    item.forda,

    item.licensePlate,

    item.forgalmi,

    item.vehicleType,

    item.vehicleId,

    item.tripId,

    item.stopId,

    item.nearestStop?.name,

    item.source,

    item.provider,

    item.futarLabel

  ]
  .filter(
    x =>
    x !== null &&
    x !== undefined
  )
  .join(" ")
  .toLowerCase();

}


function matchesFilters(
  item
){

  const universal =
    normalize(
      $("universalSearch")
        .value
    );


  const route =
    normalize(
      $("routeSearch")
        .value
    );


  const plate =
    normalize(
      $("plateSearch")
        .value
    );


  if(universal){

    if(
      !vehicleSearchText(
        item
      ).includes(
        universal
      )
    ){

      return false;

    }

  }


  if(route){

    const r1 =
      normalize(
        item.routeId
      );


    const r2 =
      normalize(
        item.routeShortName
      );


    if(
      !r1.includes(route) &&
      !r2.includes(route)
    ){

      return false;

    }

  }


  if(plate){

    const p1 =
      normalize(
        item.licensePlate
      );


    const p2 =
      normalize(
        item.forgalmi
      );


    if(
      !p1.includes(plate) &&
      !p2.includes(plate)
    ){

      return false;

    }

  }


  if(regionMode === "obuda") {
    const lat = Number(item.lat);
    const lon = Number(item.lon);
    if(!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
    const d = distanceKm({lat,lon},{lat:OBUDA_REGION_CENTER.lat,lon:OBUDA_REGION_CENTER.lon});
    if(!Number.isFinite(d) || d > OBUDA_COVERAGE_RADIUS_KM) return false;
  }

  if(regionMode !== "obuda") {
    if(radiusMode === "over11") {
      if(!Number.isFinite(item.gpsDistanceKm) || item.gpsDistanceKm <= 11) return false;
    } else if(Number.isFinite(radiusMode)) {
      if(!Number.isFinite(item.gpsDistanceKm) || item.gpsDistanceKm > radiusMode) return false;
    }
  }


  return true;

}


function applyFilters(){

  for(
    const item of vehicleData
  ){

    item._visible =
      matchesFilters(
        item
      );

  }


  renderVehicles();

  refreshMarkers();

}


function setVehicleRegion(mode){
  regionMode = mode === "obuda" ? "obuda" : "all";
  const obudaBtn = $("obudaRegionBtn");
  const allBtn = $("allBudapestRegionBtn");
  if(obudaBtn) obudaBtn.classList.toggle("active", regionMode === "obuda");
  if(allBtn) allBtn.classList.toggle("active", regionMode === "all");
  if(map && regionMode === "obuda") {
    map.setView([OBUDA_REGION_CENTER.lat, OBUDA_REGION_CENTER.lon], 12, {animate:true});
    if(!obudaCoverageCircle) {
      obudaCoverageCircle = L.circle([OBUDA_REGION_CENTER.lat, OBUDA_REGION_CENTER.lon], {
        radius: OBUDA_COVERAGE_RADIUS_KM * 1000, color:"#36b7ff", weight:2, dashArray:"7 6", fillColor:"#36b7ff", fillOpacity:0.06, interactive:false
      }).addTo(map);
    } else { obudaCoverageCircle.addTo(map); }
    const note = $("regionSearchNote");
    if(note) note.textContent = "III. kerület térségi keresés aktív: a GPS-től független, 7 km-es Óbuda-központú lefedő körben lévő járművek. A kör a teljes kerület lefedésére szolgáló közelítés, a kerülethatáron kívüli járműveket is tartalmazhat.";
  } else {
    if(obudaCoverageCircle && map) map.removeLayer(obudaCoverageCircle);
    const note = $("regionSearchNote");
    if(note) note.textContent = "Teljes feed mód: a területi szűrő kikapcsolva. A járművek megjelenítését a többi keresési feltétel és a GPS-sugár szűrheti.";
  }
  applyFilters();
}

function setRadius(
  mode
){
  if(regionMode === "obuda") setVehicleRegion("all");

  radiusMode =
    mode;


  if($("obudaRegionBtn")) $("obudaRegionBtn").addEventListener("click", ()=>setVehicleRegion("obuda"));
  if($("allBudapestRegionBtn")) $("allBudapestRegionBtn").addEventListener("click", ()=>setVehicleRegion("all"));

  document
    .querySelectorAll(
      ".radiusGrid button"
    )
    .forEach(
      btn=>{

        const v =
          btn.dataset.radius;


        const active = v === "all" ? mode === Infinity : v === "over11" ? mode === "over11" : Number(v) === mode;


        btn.classList.toggle(
          "active",
          active
        );

      }
    );


  if(
    Number.isFinite(mode) &&
    !myPos
  ){

    logLine(
      "A " +
      mode +
      " km-es GPS-szűréshez előbb GPS-helyzet szükséges."
    );

  }


  applyFilters();

}


/* ============================================================
   JÁRAT MEGJELENÍTÉS
   ============================================================ */

function routeDisplay(
  item
){

  const gtfs =
    val(
      item.routeId
    );


  const passenger =
    val(
      item.routeShortName
    );


  return (
    "GTFS: " +
    gtfs +
    " | UTAS: " +
    passenger
  );

}


function stopDisplay(
  item
){

  if(
    !item.nearestStop
  ){

    return "NINCS ADAT";

  }


  return (

    val(
      item.nearestStop.name
    ) +

    " | GTFS: " +

    val(
      item.nearestStop.id
    ) +

    " | " +

    mText(
      item.nearestStop.distanceM
    )

  );

}


/* ============================================================
   FORDA
   ============================================================ */

function fordDisplay(
  item
){

  /*
    FORDA csak HÉV / MÁV esetén.

    A jelenlegi build BKK-only,
    ezért BKK = NINCS ADAT.
  */

  if(
    item.provider !== "HEV" &&
    item.provider !== "MÁV" &&
    item.provider !== "MAV"
  ){

    return "NINCS ADAT";

  }


  return val(
    item.forda
  );

}


/* ============================================================
   FORRÁS
   ============================================================ */

function sourceLabel(
  item
){

  const routeHint=String(item?.routeShortName||item?.routeId||'').trim().toUpperCase();
  const typeHint=String(item?.vehicleType||'').trim().toLowerCase();
  if(/^(S|Z|G|IC|EC|EN|RJ|RE|IR|R|EX)\s*\d/i.test(routeHint) ||
     /(motorvonat|stadler|kiss|vas[uú]t|emeletes)/i.test(typeHint)){
    return 'MÁV-JELLEGŰ REKORD – FORRÁS ELLENŐRIZENDŐ';
  }

  if(
    item.source ===
    "BKK FUTÁR"
  ){

    return "BKK FUTÁR";

  }


  if(
    item.provider ===
    "HEV"
  ){

    return "MÁV-HÉV";

  }


  if(
    item.provider ===
    "MÁV"
  ){

    return "MÁV";

  }


  if(
    item.provider ===
    "VOLÁN"
  ){

    return "VOLÁN";

  }


  return "BKK GTFS-RT";

}


/* ============================================================
   POPUP
   ============================================================ */

function buildPopup(item){
  const delay=delayHTML(item.delaySeconds);
  const lowFloor = item.lowFloor === null || item.lowFloor === undefined
    ? "NINCS ADAT"
    : (item.lowFloor === true || String(item.lowFloor).toLowerCase()==="true" || String(item.lowFloor)==="1" ? "IGEN" : "NEM");
  return `
    <div class="popup">
      <div class="pf"><b>JÁRAT</b><span>${escapeHtml(routeDisplay(item))}</span></div>
      <div class="pf"><b>LABEL</b><span>${escapeHtml(val(item.label))}</span></div>
      <div class="pf"><b>MEGÁLLÓ</b><span>${escapeHtml(stopDisplay(item))}</span></div>
      <div class="pf"><b>STOP ID</b><span>${escapeHtml(val(item.stopId))}</span></div>
      <div class="pf"><b>STOP SORREND</b><span>${escapeHtml(val(item.stopSequence))}</span></div>
      <div class="pf"><b>FORGALMI</b><span>${escapeHtml(val(item.forgalmi))}</span></div>
      <div class="pf"><b>ALACSONYPADLÓS</b><span>${escapeHtml(lowFloor)}</span></div>
      <div class="pf"><b>JÁRMŰTÍPUS</b><span>${escapeHtml(val(item.vehicleType))}</span></div>
      <div class="pf"><b>ELTÉRÉS</b><span class="pdelay">${delay}</span></div>
      <div class="pf"><b>RENDSZÁM</b><span>${escapeHtml(val(item.licensePlate))}</span></div>
      <div class="pf"><b>SEBESSÉG</b><span>${escapeHtml(speedText(item.speedKmh))}</span></div>
      <div class="pf"><b>SAJÁT GPS</b><span>${escapeHtml(kmText(item.gpsDistanceKm))}</span></div>
      <div class="pf"><b>TRIP</b><span>${escapeHtml(val(item.tripId))}</span></div>
      <div class="pf"><b>BLOKK AZONOSÍTÓ</b><span>${escapeHtml(val(item.blockId))}</span></div>
      <div class="pf"><b>FORDA</b><span>${escapeHtml(fordDisplay(item))}</span></div>
      <div class="pf"><b>JÁRMŰ#</b><span>${escapeHtml(val(item.blockVehicleNumber))}</span></div>
      <div class="pf"><b>JÁRMŰ ID</b><span>${escapeHtml(val(item.vehicleId))}</span></div>
      <div class="pf"><b>GPS</b><span>${escapeHtml(Number.isFinite(item.lat)&&Number.isFinite(item.lon)?item.lat.toFixed(8)+", "+item.lon.toFixed(8):"NINCS ADAT")}</span></div>
      <div class="pf"><b>FORRÁS</b><span>${escapeHtml(sourceLabel(item))}</span></div>
    </div>`;
}

/* ============================================================
   WINMENETREND – ONLINE REALTIME KIEGÉSZÍTÉS

   A nyilvános Online járművek oldal valódi FUTÁR/MÁV/VOLÁN
   adatokat tartalmaz. Közvetlen lekérés az első próbálkozás;
   CORS esetén csak olvasó proxy fallback használható. Nincs
   kitalált adat. A lekérés legfeljebb 2 percenként történik.
   ============================================================ */

function rtClean(v){
  return wmCleanText(v || "");
}

function rtNorm(v){
  return String(v || "").toUpperCase().replace(/[^A-Z0-9ÁÉÍÓÖŐÚÜŰ]/g,"");
}

function rtParseLowFloor(value){
  const v=String(value??"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[_-]+/g," ").replace(/\s+/g," ");
  if(["igen","true","1","yes","alacsonypadlos","low floor","lowfloor","low floor vehicle","alacsonypadlos jarmu"].includes(v)) return true;
  if(["nem","false","0","no","nem alacsonypadlos","high floor","high floor vehicle","magaspadlos"].includes(v)) return false;
  return null;
}

function parseWinRealtimeText(text){
  const rows=[];
  const lines=String(text||"").split(String.fromCharCode(10));
  for(const line of lines){
    if(!line.includes("|")) continue;
    const c=line.split("|").map(x=>rtClean(x));
    if(c.length<7) continue;
    if(c[0].toLowerCase()==="rendszám" || c[0].startsWith("---")) continue;
    const plate=c[0], route=c[1], forgalmi=c[2], trip=c[3], label=c[4], stop=c[5], type=c[6];
    if(!plate || !route || (!type && !label)) continue;
    /* FIX22: a szöveges fallback eddig minden nem VOLÁN/HÉV sort MÁV-nak
       címkézett. Emiatt a 243/160 stb. BKK rekordok kikerültek a BKK-cache-ből,
       a név nélküli regionális panel pedig hibás szolgáltatókat mutathatott.
       Számjeggyel kezdődő budapesti viszonylat alapértelmezésben BKK; a MÁV-ot
       csak felismerhető vasúti jelölésnél soroljuk át. */
    const routeNorm=String(route||"").trim().toUpperCase().replace(/^MÁV\s+/,"").replace(/^MAV\s+/,"");
    let provider="BKK";
    if(/^VOLAN[_ -]/i.test(routeNorm) || /^VOLÁN/i.test(routeNorm)) provider="VOLÁN";
    else if(/^H[0-9]/i.test(routeNorm)) provider="MÁV-HÉV";
    else if(/^(S|Z|IR|IC|EX|EC|EN|RJ|RE|G|R)\s*\d/i.test(routeNorm)) provider="MÁV";
    const lowFloorRaw=c[7]||"";
    rows.push({provider,plate,route,forgalmi:forgalmi||null,trip:trip||null,label:label||null,stop:stop||null,vehicleType:type||null,lowFloor:rtParseLowFloor(lowFloorRaw)});
  }
  return rows;
}

function parseWinRealtimeHtml(html){
  try{
    const doc=new DOMParser().parseFromString(String(html||""),"text/html");
    const tables=[...doc.querySelectorAll("table")];

    const hnorm = v => String(v||"")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g,"")
      .replace(/[^a-z0-9]+/g,"")
      .trim();

    const findHeader = (heads, variants) => {
      const wanted=new Set(variants.map(hnorm));
      for(let i=0;i<heads.length;i++) if(wanted.has(hnorm(heads[i]))) return i;
      return -1;
    };

    for(const table of tables){
      let headerCells=[...table.querySelectorAll("thead th")];
      if(!headerCells.length){
        for(const tr of [...table.querySelectorAll("tr")]){
          const cells=[...tr.querySelectorAll("th,td")];
          const hs=cells.map(x=>rtClean(x.textContent));
          if(findHeader(hs,["rendszám","rendszam","license plate","plate"])>=0){
            headerCells=cells;
            break;
          }
        }
      }
      const heads=headerCells.map(x=>rtClean(x.textContent));
      const plateIdx=findHeader(heads,["rendszám","rendszam","license plate","plate"]);
      const typeIdx=findHeader(heads,["jármű típus","jarmu tipus","járműtípus","jarmutípus","jármű típusa","jarmu tipusa","vehicle type","vehicletype","vehicle model","model name","típus","tipus"]);
      /* RENDSZÁM a kötelező azonosító. A JÁRMŰTÍPUS / FORGALMI oszlop hiánya
         nem dobhatja ki az egész valódi WinMenetrend-táblát. */
      if(plateIdx<0) continue;

      const routeIdx=findHeader(heads,["járat","jarat","route","route short name"]);
      const providerIdx=findHeader(heads,["szolgáltató","szolgaltato","provider","operator","üzemeltető","uzemelteto","közlekedési társaság","kozlekedesi tarsasag"]);
      const forgalmiIdx=findHeader(heads,["forgalmi","forgalmi szám","forgalmi szam","forgalmi azonosító","forgalmi azonosito","forgalmi number","forgalminumber"]);
      const tripIdx=findHeader(heads,["menet","trip","trip id","tripid"]);
      const labelIdx=findHeader(heads,["viszonylat","label"]);
      const stopIdx=findHeader(heads,["megálló","megallo","stop"]);
      const vehicleIdIdx=findHeader(heads,["jármű id","jarmu id","vehicle id","vehicleid","id"]);
      const lowFloorIdx=findHeader(heads,["alacsonypadlós","alacsonypadlos","alacsonypadlós-e","alacsonypadlos-e","alacsonypadlós jármű","alacsonypadlos jarmu","low floor","lowfloor","is low floor"]);

      const out=[];
      const rows=[...table.querySelectorAll("tr")];
      for(const tr of rows){
        if(tr.querySelectorAll("th").length) continue;
        const c=[...tr.querySelectorAll("td")].map(x=>rtClean(x.textContent));
        if(c.length<=Math.max(plateIdx,typeIdx)) continue;
        const plate=c[plateIdx]||"";
        if(!plate) continue;
        const route=routeIdx>=0?(c[routeIdx]||""):"";
        let provider="BKK";
        const providerText=providerIdx>=0?String(c[providerIdx]||"").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""):"";
        if(/VOLAN|VOLANBUSZ|MAV-START|MAV START|MAV|HEV/.test(providerText)) provider=/HEV/.test(providerText)?"MÁV-HÉV":/VOLAN/.test(providerText)?"VOLÁN":"MÁV";
        else if(/^volan_/i.test(route)||/^VOL[ÁA]N/i.test(route)) provider="VOLÁN";
        else if(/^H[0-9]/i.test(route)) provider="MÁV-HÉV";
        else if(/^(S|Z|IR|IC|EX|G|RJ|EC|EN|RE|R)\s*\d/i.test(route) && !/^\d/.test(route)) provider="MÁV";
        out.push({
          provider,
          plate,
          vehicleId:vehicleIdIdx>=0?(c[vehicleIdIdx]||null):null,
          route:route||null,
          forgalmi:forgalmiIdx>=0?(c[forgalmiIdx]||null):null,
          trip:tripIdx>=0?(c[tripIdx]||null):null,
          label:labelIdx>=0?(c[labelIdx]||null):null,
          stop:stopIdx>=0?(c[stopIdx]||null):null,
          vehicleType:typeIdx>=0?(c[typeIdx]||null):null,
          lowFloor:lowFloorIdx>=0?rtParseLowFloor(c[lowFloorIdx]):null
        });
      }
      if(out.length) return out;
    }
  }catch(e){
    try{logLine("WinMenetrend HTML parser: "+e.message);}catch(x){}
  }
  return [];
}


function wmExtractMarkdownRows(text){
  const out=[];
  const lines=String(text||"").split(String.fromCharCode(10)).map(wmCleanText).filter(Boolean);
  for(let i=0;i<lines.length;i++){
    if(!lines[i].includes("|")) continue;
    const h=lines[i].split("|").map(wmCleanText).filter(Boolean).map(x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""));
    if(h.indexOf("forgalmi")<0 || h.indexOf("jarmu")<0) continue;
    let j=i+1;
    if(j<lines.length && /^\|?\s*-{2,}/.test(lines[j])) j++;
    for(;j<lines.length;j++){
      if(!lines[j].includes("|")) break;
      const c=lines[j].split("|").map(wmCleanText).filter(Boolean);
      if(c.length<h.length) continue;
      const fi=h.indexOf("forgalmi"), ji=h.indexOf("jarmu"), ti=h.indexOf("jarmu tipus"), ri=h.indexOf("viszonylat");
      const plateIdx=h.findIndex(x=>x==="jarmu" || x==="rendszam" || x==="license plate");
      const plate=plateIdx>=0?c[plateIdx]:"";
      const forgalmi=fi>=0?c[fi]:"";
      const vehicleType=ti>=0?c[ti]:"";
      if(!plate || !forgalmi) continue;
      out.push({plate,forgalmi:forgalmi||null,vehicleType:vehicleType||null,route:ri>=0?c[ri]:null});
    }
    if(out.length) return out;
  }
  return out;
}

async function fetchWinRouteHistory(routeCode, plate){
  if(!routeCode || !plate) return null;
  const wanted=rtNorm(plate);
  const url="https://online.winmenetrend.hu/futar/history/lines/"+encodeURIComponent(routeCode)+"?date="+localDateYmd();
  try{
    const r=await fetch(url,{cache:"no-store"});
    if(r.ok){
      const t=await r.text();
      /* FONTOS: vonalszintű oldalon NEM vehetjük az első sort.
         Előbb mindig a pontos, valós szerelvényazonosítót keressük. */
      const rows=wmExtractMarkdownRows(t);
      const hit=rows.find(x=>rtNorm(x.plate)===wanted);
      if(hit) return {forgalmi:hit.forgalmi||null,vehicleType:hit.vehicleType||null,blockId:null,blockVehicleNumber:null,lowFloor:null};
      const f=wmExtractFields(t);
      /* Csak akkor használjuk a címkés mezőket, ha az oldal jármű-specifikus
         adatot adott; vonalszintű oldalon az első táblázatsor nem elfogadható. */
      if(f && (f.forgalmi||f.vehicleType)){
        const compact=String(t||"").replace(/\s+/g," ");
        if(compact.toUpperCase().includes(String(plate).toUpperCase())) return f;
      }
    }
  }catch(e){}
  try{
    const proxy="https://r.jina.ai/http://online.winmenetrend.hu/futar/history/lines/"+encodeURIComponent(routeCode)+"?date="+localDateYmd();
    const r=await fetch(proxy,{cache:"no-store"});
    if(r.ok){
      const t=await r.text();
      const rows=wmExtractMarkdownRows(t);
      const hit=rows.find(x=>rtNorm(x.plate)===rtNorm(plate));
      if(hit) return {forgalmi:hit.forgalmi||null,vehicleType:hit.vehicleType||null,blockId:null,blockVehicleNumber:null,lowFloor:null};
    }
  }catch(e){}
  return null;
}

async function fetchWinRealtimePage(){
  const direct="https://online.winmenetrend.hu/futar/vehicles?more_info=1";
  try{
    const r=await fetch(direct,{cache:"no-store"});
    if(r.ok){
      const text=await r.text();
      const parsed=parseWinRealtimeHtml(text);
      if(parsed.length) return parsed;
    }
  }catch(e){}
  try{
    const proxy="https://r.jina.ai/http://online.winmenetrend.hu/futar/vehicles?more_info=1";
    const r=await fetch(proxy,{cache:"no-store"});
    if(r.ok){
      const text=await r.text();
      /* Jina HTML-t is visszaadhat: előbb HTML-táblából olvassunk,
         csak utána próbáljuk a pipe-os szöveges formátumot. */
      const parsedHtml=parseWinRealtimeHtml(text);
      if(parsedHtml.length) return parsedHtml;
      const parsed=parseWinRealtimeText(text);
      if(parsed.length) return parsed;
    }
  }catch(e){}
  return [];
}

function renderRegionalRealtime(){
  const body=$("regionalRealtimeBody");
  const cards=$("regionalRealtimeCards");
  const rows=Array.isArray(regionalRealtimeRows)?regionalRealtimeRows.slice(0,250):[];
  if(body){
    body.innerHTML=rows.length?rows.map(r=>{
      const cls=r.provider==="VOLÁN"?"rtVolan":r.provider==="MÁV-HÉV"?"rtHev":"rtMav";
      return `<tr><td class="rtProvider ${cls}">${escapeHtml(r.provider||"NINCS ADAT")}</td><td>${escapeHtml(r.route||"NINCS ADAT")}</td><td>${escapeHtml(r.plate||r.label||r.vehicleId||"NINCS ADAT")}</td><td>${escapeHtml(r.forgalmi||"NINCS ADAT")}</td><td>${escapeHtml(r.vehicleType||"NINCS ADAT")}</td><td>${escapeHtml(r.trip||"NINCS ADAT")}</td><td>${escapeHtml(r.stop||"NINCS ADAT")}</td></tr>`;
    }).join(""):'<tr><td colspan="7">NINCS ADAT – az online regionális forrásból jelenleg nincs feldolgozott rekord.</td></tr>';
  }
  if(cards){
    if(!rows.length){
      cards.innerHTML='<div class="small" style="grid-column:1/-1;padding:10px;border:1px solid #705c27;border-radius:9px">NINCS ADAT. A menetrendi GTFS önmagában nem bizonyít élő járműpozíciót; ellenőrizd a regionális forrás állapotát és a NAPLÓ üzeneteit.</div>';
    }else{
      cards.innerHTML=rows.map((r,i)=>{
        const lat=Number(r.lat),lon=Number(r.lon);
        const hasGps=Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
        const provider=String(r.provider||"ISMERETLEN");
        const border=provider==="VOLÁN"?"#ff8a24":provider==="MÁV-HÉV"?"#33b879":"#a87955";
        const name=r.plate||r.label||r.vehicleId||r.route||("Jármű "+(i+1));
        const fields=[['SZOLGÁLTATÓ',provider],['JÁRAT',r.route],['JÁRMŰ / CÍMKE',r.plate||r.label||r.vehicleId],['FORGALMI',r.forgalmi],['JÁRMŰTÍPUS',r.vehicleType],['MENET / TRIP',r.trip],['MEGÁLLÓ',r.stop],['GPS',hasGps?lat.toFixed(6)+', '+lon.toFixed(6):null],['FORRÁS',r.realtimeSource||'WinMenetrend']];
        const btn=hasGps?`<button type="button" data-regional-locate="${i}" style="margin-top:7px">TÉRKÉPEN MUTAT</button>`:'';
        return `<article class="vehicleCard" style="border:1px solid ${border};border-left:5px solid ${border};min-width:0"><div class="vehicleTop"><div class="vehicleTitle">${escapeHtml(provider)} · ${escapeHtml(name)}</div><div class="sourceTag">VALÓS FORRÁS</div></div>${fields.map(([k,v])=>`<div class="field"><b>${escapeHtml(k)}</b><span>${escapeHtml(v===null||v===undefined||v===""?'NINCS ADAT':String(v))}</span></div>`).join('')}${btn}</article>`;
      }).join('');
      cards.querySelectorAll('[data-regional-locate]').forEach(btn=>btn.addEventListener('click',()=>{
        const r=rows[Number(btn.dataset.regionalLocate)]; if(!r)return;
        const lat=Number(r.lat),lon=Number(r.lon);
        if(Number.isFinite(lat)&&Number.isFinite(lon)&&typeof map!=="undefined"&&map){map.setView([lat,lon],Math.max(map.getZoom(),14));if(window.__attilaRegionalLayer)window.__attilaRegionalLayer.eachLayer(m=>{if(m.getLatLng&&Math.abs(m.getLatLng().lat-lat)<1e-7&&Math.abs(m.getLatLng().lng-lon)<1e-7)m.openPopup();});}
      }));
    }
  }
  // A térképre kizárólag valódi GPS-koordinátával rendelkező rekord kerülhet.
  try{
    if(typeof map==="undefined"||!map||!window.L)return;
    if(!window.__attilaRegionalLayer)window.__attilaRegionalLayer=window.L.layerGroup().addTo(map);
    const layer=window.__attilaRegionalLayer;layer.clearLayers();
    for(const r of rows){
      const lat=Number(r.lat),lon=Number(r.lon);
      if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)continue;
      const provider=String(r.provider||"ISMERETLEN");
      const color=provider==="VOLÁN"?"#ff8a24":provider==="MÁV-HÉV"?"#33b879":"#a87955";
      const popup='<div style="min-width:220px;color:#101820"><b>'+escapeHtml(provider)+' – VALÓS JÁRMŰ</b><div>JÁRAT: '+escapeHtml(r.route||"NINCS ADAT")+'</div><div>JÁRMŰ: '+escapeHtml(r.plate||r.label||r.vehicleId||"NINCS ADAT")+'</div><div>TRIP: '+escapeHtml(r.trip||"NINCS ADAT")+'</div><div>JÁRMŰTÍPUS: '+escapeHtml(r.vehicleType||"NINCS ADAT")+'</div><div>FORGALMI: '+escapeHtml(r.forgalmi||"NINCS ADAT")+'</div><div>GPS: '+lat.toFixed(6)+', '+lon.toFixed(6)+'</div></div>';
      window.L.circleMarker([lat,lon],{radius:7,color:"#fff",weight:2,fillColor:color,fillOpacity:.95}).bindPopup(popup,{maxWidth:360}).addTo(layer);
    }
  }catch(e){try{logLine("Regionális térképréteg hiba: "+(e?.message||e));}catch(_){}}
  if(cards){cards.querySelectorAll('article.vehicleCard').forEach(card=>{card.style.color='var(--text)';});}
}


/* FIX25 – HIÁNYZÓ FORGALMI/JÁRMŰTÍPUS CÉLZOTT, VALÓDI WINMENETREND-ILLESZTÉS
   Csak akkor kérünk részletes oldalt, ha a rendszám vagy a valódi D... TRIP
   már megvan a GTFS-RT járműnél. Nincs kitalált adat. */
const winDetailCache = new Map();

async function fetchWinRealtimeExact(plate){
  const wanted=rtNorm(plate);
  if(!wanted) return null;
  const urls=[
    "https://online.winmenetrend.hu/futar/vehicles?more_info=1",
    "https://r.jina.ai/http://online.winmenetrend.hu/futar/vehicles?more_info=1"
  ];
  for(const url of urls){
    try{
      const r=await fetch(url,{cache:"no-store"});
      if(!r.ok) continue;
      const html=await r.text();
      const rows=parseWinRealtimeHtml(html);
      const hit=rows.find(x=>rtNorm(x.plate)===wanted);
      if(hit) return hit;
      const text=String(html||"").replace(/<[^>]+>/g,"\n");
      const txtRows=parseWinRealtimeText(text);
      const hit2=txtRows.find(x=>rtNorm(x.plate)===wanted);
      if(hit2) return hit2;
    }catch(e){}
  }
  return null;
}

async function fetchWinDetailPage(url){
  if(winDetailCache.has(url)) return winDetailCache.get(url);
  let html="";
  try{
    const r=await fetch(url,{cache:"no-store"});
    if(r.ok) html=await r.text();
  }catch(e){}
  /* Csak meglévő, korábbi kompatibilitási fallback; adatot nem gyárt. */
  if(!html){
    try{
      const proxy="https://r.jina.ai/http://"+url.replace("https://","").replace("http://","");
      const r=await fetch(proxy,{cache:"no-store"});
      if(r.ok) html=await r.text();
    }catch(e){}
  }
  const f=html?wmExtractFields(html):null;
  winDetailCache.set(url,f||null);
  return f||null;
}

async function enrichOneVehicleFromWin(item){
  if(!item) return false;
  const plate=String(item.licensePlate||"").trim().toUpperCase();
  const trip=String(item.tripId||"").trim().toUpperCase();
  if(!plate && !/^D\d+$/i.test(trip)) return false;

  let got=false;
  const urls=[];
  const routeCode=wmRouteCode(item);

  /* Elsőként a közvetlen Online járműtáblából kérjük le a pontos
     szerelvényazonosítót. Ez különösen fontos HÉV-nél, ahol a rendszám
     egy teljes, kötőjeles szerelvényazonosító. */
  if(plate){
    try{
      const rr=await fetchWinRealtimeExact(plate);
      if(rr){
        if(rr.forgalmi && !item.forgalmi){ item.forgalmi=rr.forgalmi; got=true; }
        if(rr.vehicleType && !item.vehicleType){ item.vehicleType=rr.vehicleType; got=true; }
      }
    }catch(e){}
  }

  if(routeCode && plate){
    try{
      const rf=await fetchWinRouteHistory(routeCode,plate);
      if(rf){
        if(rf.forgalmi && !item.forgalmi){ item.forgalmi=rf.forgalmi; got=true; }
        if(rf.vehicleType && !item.vehicleType){ item.vehicleType=rf.vehicleType; got=true; }
      }
    }catch(e){}
  }
  if(isLikelyBusPlate(plate)){
    urls.push("https://online.winmenetrend.hu/futar/history/vehicles/"+encodeURIComponent(plate)+"?date="+localDateYmd());
  }
  if(/^D\d+$/i.test(trip)){
    urls.push("https://online.winmenetrend.hu/futar/trip/"+encodeURIComponent(trip)+"?date="+localDateYmd());
  }

  for(const u of urls){
    const f=await fetchWinDetailPage(u);
    if(!f) continue;
    if(f.forgalmi && !item.forgalmi){ item.forgalmi=f.forgalmi; got=true; }
    if(f.vehicleType && !item.vehicleType){ item.vehicleType=f.vehicleType; got=true; }
    if(f.blockId && !item.blockId){ item.blockId=f.blockId; got=true; }
    if(f.blockVehicleNumber && !item.blockVehicleNumber){ item.blockVehicleNumber=f.blockVehicleNumber; got=true; }
    if(f.lowFloor!==null && f.lowFloor!==undefined && (item.lowFloor===null || item.lowFloor===undefined)){ item.lowFloor=f.lowFloor; got=true; }
  }
  return got;
}

async function updateWinRealtime(){
  if(Date.now()-winRealtimeLastFetch<120000) return;
  // FIX8: ne zárjuk ki a következő próbát, ha a frissítési ciklus még
  // a járműlista előtt futott le.
  if(!Array.isArray(vehicleData) || vehicleData.length===0){
    winRealtimeLastFetch=0;
    logLine("WinMenetrend illesztés várakozik: a BKK járműlista még nem áll készen.");
    return;
  }
  const rows=await fetchWinRealtimePage();
  if(!rows.length){
    /* Hiba esetén nincs 120 másodperces tiltás; nem indítunk párhuzamos kérést. */
    winRealtimeLastFetch=0;
    const st=$("regionalRealtimeStatus"); if(st) st.textContent="WinMenetrend realtime: NINCS ADAT / hálózati vagy parserhiba";
    logLine("WinMenetrend forrás: 0 feldolgozott rekord. FORGALMI/JÁRMŰTÍPUS csak valódi találatból tölthető.");
    return;
  }
  winRealtimeLastFetch=Date.now();
  winRealtimeRows=rows;

  /* Valódi WinMenetrend kulcsok:
     rendszám és menet/trip. */
  winRealtimeCache=new Map();
  const winRealtimeTripCache=new Map();

  for(const r of rows){

    const plateKey =
      String(r.plate || "").toUpperCase().replace(/[\s-]/g, "").trim();

    if(plateKey){
      winRealtimeCache.set(
        plateKey,
        r
      );
    }

    const vehicleKey =
      rtNorm(r.vehicleId);

    if(vehicleKey){
      if(!window.winRealtimeVehicleCache) window.winRealtimeVehicleCache=new Map();
      window.winRealtimeVehicleCache.set(
        vehicleKey,
        r
      );
    }

    const tripKey =
      rtNorm(r.trip);

    if(tripKey){
      winRealtimeTripCache.set(
        tripKey,
        r
      );
    }
  }

  regionalRealtimeRows=rows.filter(
    r =>
      r.provider==="VOLÁN" ||
      r.provider==="MÁV" ||
      r.provider==="MÁV-HÉV"
  );

  renderRegionalRealtime();

  const st=$("regionalRealtimeStatus");

  if(st){
    st.textContent=
      "Valós online rekord: " +
      rows.length.toLocaleString("hu-HU") +
      " | VOLÁN/MÁV: " +
      regionalRealtimeRows.length.toLocaleString("hu-HU");
  }

  let enriched=0;

  for(const item of vehicleData){

    /* 1. RENDSZÁM – szóköz/kötőjel nélkül is ugyanaz */
    const plateKey = String(item.licensePlate || "").toUpperCase().replace(/[\s-]/g, "").trim();
    let r = plateKey ? winRealtimeCache.get(plateKey) : null;

    /* 2. vehicleId – csak explicit valódi mezőből */
    if(!r && item.vehicleId && window.winRealtimeVehicleCache){
      r = window.winRealtimeVehicleCache.get(String(item.vehicleId).trim().replace(/^BKK_/i,""));
    }

    /* 3. TRIP – csak egyértelmű találat.
       A cache egyetlen sort tárol, ezért ugyanazon TRIP több járműnél
       nem adunk vakon adatot: ellenőrizzük a rendszámot/route-ot is. */
    if(!r && item.tripId){
      const candidates = rows.filter(x => rtNorm(x.trip)===rtNorm(item.tripId));
      if(candidates.length===1){
        r=candidates[0];
      }else if(candidates.length>1 && item.routeId){
        const rr=String(item.routeId).trim().toUpperCase();
        const sameRoute=candidates.filter(x=>String(x.route||"").trim().toUpperCase()===rr);
        if(sameRoute.length===1) r=sameRoute[0];
      }
    }

    if(!r){
      continue;
    }

    /* FIX17 ADATFORRÁS-KERÍTÉS:
       vehicleData kizárólag a BKK VehiclePositions/FUTÁR állománya.
       A WinMenetrend közös táblájában MÁV- és VOLÁN-rekordok is vannak;
       ezeket TILOS BKK-járműre illeszteni pusztán egyező vehicleId/trip miatt.
       A MÁV motorvonat (pl. S70 / Stadler Kiss / 815 xxx) ne kapjon BKK-forrást. */
    const rp=String(r.provider||'').trim().toUpperCase();
    const routeHint=String(r.route||r.routeShortName||'').trim().toUpperCase();
    const typeHint=String(r.vehicleType||'').trim().toLowerCase();
    const plateHint=String(r.plate||'').trim().replace(/\s+/g,'');
    const clearlyRail=/^(S|Z|G|IC|EC|EN|RJ|RE|IR|R|EX)\s*\d/i.test(routeHint) ||
      /(motorvonat|stadler|kiss|vas[uú]t|railcar|electric multiple unit|emeletes)/i.test(typeHint) ||
      /^8\d{2}\s*0?\d{2,3}$/.test(String(r.plate||'').trim());
    const explicitlyNonBkk=rp && !/(^BKK$|^BKV$|FUTAR|FUTÁR|BUDAPEST)/.test(rp);
    if(explicitlyNonBkk || clearlyRail){
      logLine('ADATÚT-VÉDELEM: '+(r.provider||'ismeretlen szolgáltató')+' rekord kihagyva a BKK járműből; trip/vehicle egyezés nem elég a szolgáltató-azonossághoz.');
      continue;
    }

    /* Csak a BKK-hoz egyértelműen tartozó WinMenetrend-rekord explicit
       FORGALMI / JÁRMŰTÍPUS mezője kerülhet át. */
    if(r.forgalmi){
      item.forgalmi =
        r.forgalmi;
    }

    if(r.vehicleType){
      item.vehicleType =
        r.vehicleType;
    }
    if(r.lowFloor===true || r.lowFloor===false){
      item.lowFloor=r.lowFloor;
    }

    if(
      r.trip &&
      !item.tripId
    ){
      item.tripId =
        r.trip;
    }

    if(
      r.route &&
      (
        !item.routeShortName ||
        item.routeShortName === ""
      )
    ){
      item.routeShortName =
        r.route;
    }

    item.winRealtimeMatched =
      true;

    enriched++;
  }

  /* FIX8: a tömeges élő járműtábla az elsődleges adatforrás.
     Nem indítunk 40 járműre külön-külön oldal-lekéréseket, mert ez
     felesleges terhelést és mobilon lassulást/fagyást okozhat.
     Részletes oldal csak a felhasználó által kért rendszámra/menetre nyílik. */
  let detailEnriched=0;
  const searchPlate=String($("plateSearch")?.value||"").trim().toUpperCase().replace(/[\s-]/g,"");
  const searchUniversal=String($("universalSearch")?.value||"").trim().toUpperCase().replace(/[\s-]/g,"");
  if(searchPlate || searchUniversal){
    const wanted=vehicleData.find(v=>{
      const p=String(v?.licensePlate||"").toUpperCase().replace(/[\s-]/g,"");
      const t=String(v?.tripId||"").toUpperCase().replace(/\s+/g,"");
      return (searchPlate && p===searchPlate) || (searchUniversal && (p===searchUniversal || t===searchUniversal));
    });
    if(wanted && (!wanted.forgalmi || !wanted.vehicleType || wanted.lowFloor===null || wanted.lowFloor===undefined)){
      try{ if(await enrichOneVehicleFromWin(wanted)) detailEnriched++; }catch(e){}
    }
  }

  const countField=k=>vehicleData.filter(v=>v && v[k]!==null && v[k]!==undefined && String(v[k]).trim()!=="").length;
  const lowCount=vehicleData.filter(v=>v?.lowFloor===true || v?.lowFloor===false).length;
  logLine("WinMenetrend forrásrekord: "+rows.length+" | rendszám-egyezés: "+enriched+" | FORGALMI: "+countField("forgalmi")+" | JÁRMŰTÍPUS: "+countField("vehicleType")+" | ALACSONYPADLÓS explicit érték: "+lowCount+".");
  if(enriched || detailEnriched){
    logLine("WinMenetrend illesztve: "+(enriched+detailEnriched).toLocaleString("hu-HU")+" jármű.");
    safeRenderAll("WinMenetrend FIX8");
  }
}

/* ============================================================
   WINMENETREND – VALÓS FORRÁSKAPCSOLAT

   FONTOS:
   - Nem nevezünk rendszámot vagy vehicleId-t FORGALMI-nak.
   - Nem gyártunk D... menetazonosítót.
   - Csak akkor készül menetlink, ha a valódi tripId D... formátumú.
   - A rendszámhoz a valódi FUTÁR/WinMenetrend járműtörténeti oldal
     nyitható meg.
   ============================================================ */

function localDateYmd(){

  const d =
    new Date();

  const y =
    d.getFullYear();

  const m =
    String(d.getMonth()+1).padStart(2,"0");

  const day =
    String(d.getDate()).padStart(2,"0");

  return y + "-" + m + "-" + day;

}



/* ============================================================
   WINMENETREND – AUTOMATIKUS VALÓS ADATKAPCSOLAT

   A BKK GTFS-RT önmagában sok BKV-járműnél nem adja a
   FORGALMI / JÁRMŰTÍPUS / BLOKK adatokat.

   Itt a valódi RENDSZÁM + valódi D... TRIP alapján
   megpróbáljuk közvetlenül kiolvasni a WinMenetrend
   szerveroldali oldalát.

   FONTOS:
   - nincs kitalált adat;
   - csak a WinMenetrend oldalán ténylegesen megtalált
     mezőt írjuk be;
   - CORS/hozzáférési hiba esetén NINCS ADAT marad;
   - az eredeti működő BKK GTFS-RT adatot nem írjuk felül.
   ============================================================ */


function isLikelyBusPlate(value){
  const x = String(value || "").trim().toUpperCase();
  return /^[A-ZÁÉÍÓÖŐÚÜŰ]{3,4}[0-9]{3}$/.test(x);
}

function wmCleanText(value){
  return String(value || "")
    .replace(/\u00a0/g," ")
    .replace(/[ \t]+/g," ")
    .trim();
}

function wmFindLabeledValue(text, labels){
  const lines = String(text || "")
    .split(String.fromCharCode(10))
    .map(wmCleanText)
    .filter(Boolean);

  const esc = label => String(label).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");

  for(let i=0;i<lines.length;i++){
    const line = lines[i];

    for(const label of labels){
      const cleanLabel = wmCleanText(label);
      const reValue = new RegExp("^" + esc(cleanLabel) + "\\s*:?\\s*(.+)$","i");
      const reOnly = new RegExp("^" + esc(cleanLabel) + "\\s*:?\\s*$","i");

      const m = line.match(reValue);
      if(m && wmCleanText(m[1])) return wmCleanText(m[1]);

      /* WinMenetrend egyes oldalain a címke és az érték külön sorban van. */
      if(reOnly.test(line) && lines[i+1]){
        const next = wmCleanText(lines[i+1]);
        if(next && !labels.some(x => reOnly.test(next))) return next;
      }
    }
  }

  return null;
}

function wmExtractBlockId(text){
  const m = String(text || "").match(
    /(?:Block\s*id|Blokk\s*azonos[ií]t[oó])\s*:?\s*(\d+)/i
  );
  return m ? m[1] : null;
}

function wmExtractVehicleNumber(text){
  const m = String(text || "").match(
    /(?:Vehicle#|J[aá]rm[uű]#)\s*:?\s*([A-Za-z0-9_]+)/i
  );
  return m ? m[1] : null;
}

function wmExtractLowFloor(text){
  const t = String(text || "");

  if(/(?:Alacsonypadl[oó]s|lowfloor|low\s*floor)\s*:?\s*(?:Igen|Yes|True|1)\b/i.test(t)){
    return true;
  }

  if(/(?:Alacsonypadl[oó]s|lowfloor|low\s*floor)\s*:?\s*(?:Nem|No|False|0)\b/i.test(t)){
    return false;
  }

  return null;
}

function wmExtractFields(html){
  const parser = new DOMParser();
  const doc = parser.parseFromString(String(html || ""), "text/html");
  const text = doc.body ? (doc.body.innerText || doc.body.textContent || "") : "";

  const result = {
    forgalmi: wmFindLabeledValue(text,["Forgalmi szám","Forgalmi szam","Forgalmi"]),
    vehicleType: wmFindLabeledValue(text,["Jármű típus","Járműtípus","Jarmu tipus","Jarmutípus"]),
    blockId: wmExtractBlockId(text),
    blockVehicleNumber: wmExtractVehicleNumber(text),
    lowFloor: wmExtractLowFloor(text)
  };

  /* Táblázatos oldalon a címke és az érték külön <td>-ben lehet. */
  const norm = v => wmCleanText(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const labelSet = new Set([
    "forgalmi szam","forgalmi","jarmu tipus","jarmutípus","jarmu tipus","block id","blokk azonosito","vehicle#","jarmu#","alacsonypadlos"
  ]);
  for(const tr of [...doc.querySelectorAll("tr")]){
    const cells=[...tr.querySelectorAll("th,td")].map(x=>wmCleanText(x.textContent));
    if(cells.length<2) continue;
    for(let i=0;i<cells.length-1;i++){
      const key=norm(cells[i]);
      const value=wmCleanText(cells[i+1]);
      if(!value || !labelSet.has(key)) continue;
      if(!result.forgalmi && (key==="forgalmi szam" || key==="forgalmi")) result.forgalmi=value;
      if(!result.vehicleType && (key==="jarmu tipus" || key==="jarmutípus")) result.vehicleType=value;
      if(!result.blockId && (key==="block id" || key==="blokk azonosito")){
        const m=value.match(/\d+/); if(m) result.blockId=m[0];
      }
      if(!result.blockVehicleNumber && (key==="vehicle#" || key==="jarmu#")) result.blockVehicleNumber=value;
      if(result.lowFloor===null && key==="alacsonypadlos"){
        if(/^(igen|yes|true|1)$/i.test(value)) result.lowFloor=true;
        else if(/^(nem|no|false|0)$/i.test(value)) result.lowFloor=false;
      }
    }
  }

  /*
     FONTOS FIX28:
     A WinMenetrend járműtörténeti oldalán a FORGALMI nem
     "Forgalmi szám: ..." feliratként szerepel, hanem a
     Kezdet | Vég | Viszonylat | Forgalmi táblázatban.
     Ugyanez igaz az online járműtáblára is.
     A táblázatos, valódi értéket ezért külön kiolvassuk.
  */
  for(const table of [...doc.querySelectorAll("table")]){
    const trs=[...table.querySelectorAll("tr")];
    if(!trs.length) continue;
    let header=[];
    let headerRow=null;
    for(const tr of trs){
      const cells=[...tr.querySelectorAll("th,td")].map(x=>wmCleanText(x.textContent));
      const n=cells.map(norm);
      if(n.some(x=>x==="forgalmi") && (n.some(x=>x==="viszonylat") || n.some(x=>x==="jarat") || n.some(x=>x==="jarmu"))){
        header=cells; headerRow=tr; break;
      }
    }
    if(!headerRow) continue;
    const hn=header.map(norm);
    const fi=hn.indexOf("forgalmi");
    const vi=hn.indexOf("viszonylat")>=0 ? hn.indexOf("viszonylat") : hn.indexOf("jarat");
    const ti=hn.indexOf("jarmu tipus");
    const li=hn.indexOf("alacsonypadlos");
    for(const tr of trs){
      if(tr===headerRow || tr.querySelector("th")) continue;
      const c=[...tr.querySelectorAll("td")].map(x=>wmCleanText(x.textContent));
      if(!c.length) continue;
      if(!result.forgalmi && fi>=0 && c[fi]) result.forgalmi=c[fi];
      if(!result.vehicleType && ti>=0 && c[ti]) result.vehicleType=c[ti];
      if(result.lowFloor===null && li>=0 && c[li]){
        if(/^(igen|yes|true|1)$/i.test(c[li])) result.lowFloor=true;
        else if(/^(nem|no|false|0)$/i.test(c[li])) result.lowFloor=false;
      }
    }
  }

  /* Egysoros HTML/text tartalékok. */
  if(!result.forgalmi){
    const m=text.match(/Forgalmi\s*(?:szám|szam)?\s*:?\s*([A-Za-z0-9_/-]+)/i);
    if(m) result.forgalmi=wmCleanText(m[1]);
  }
  if(!result.vehicleType){
    const m=text.match(/Jármű\s*típus\s*:?\s*([^\n|<]+?)(?=\s+(?:Telephely|Forgalmi|Dátum|Block|Blokk|Jármű#)|\s*$)/i);
    if(m) result.vehicleType=wmCleanText(m[1]);
  }
  if(!result.forgalmi || !result.vehicleType){
    const rows=wmExtractMarkdownRows(text);
    if(rows.length){
      if(!result.forgalmi) result.forgalmi=rows[0].forgalmi||null;
      if(!result.vehicleType) result.vehicleType=rows[0].vehicleType||null;
    }
  }
  return result;
}

function wmSlug(value){
  return String(value||'')
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'');
}

function wmRouteCode(item){
  const r=String(item?.routeShortName||item?.route||'').trim();
  if(!r) return '';
  return /^\d+$/.test(r) ? r+'0' : r;
}

function winMenetrendLinks(item){
  const plate=String(item?.licensePlate||'').trim();
  const tripId=String(item?.tripId||'').trim();
  const route=String(item?.routeShortName||item?.route||'').trim();
  const routeCode=wmRouteCode(item);
  const forgalmi=String(item?.forgalmi||'').trim();
  const blockId=String(item?.blockId||'').trim();
  const stopId=String(item?.stopId||'').trim();
  const stopName=String(item?.stopName||item?.nearestStop?.name||item?.stop||'').trim();
  const links=[];
  const add=(label,url)=>links.push('<a class="wmLink" href="'+url+'" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">'+label+'</a>');

  /* A már meglévő két alaplink megmarad. */
  if(plate) add('JÁRMŰTÖRTÉNET','https://online.winmenetrend.hu/futar/history/vehicles/'+encodeURIComponent(plate)+'?date='+localDateYmd());
  else links.push('<span class="wmMissing">JÁRMŰTÖRTÉNET: NINCS ADAT</span>');

  const fm=forgalmi.match(/^F(?:0*)?(\d+)$/i);
  if(routeCode && fm) add('FORGALMI / BLOKK','https://online.winmenetrend.hu/futar/history/lines/'+encodeURIComponent(routeCode)+'/'+encodeURIComponent(fm[1])+'?date='+localDateYmd());
  else links.push('<span class="wmMissing">FORGALMI / BLOKK: NINCS ADAT</span>');

  /* ÚJ: az adott járat összes aktuális járműve. */
  if(routeCode) add('JÁRAT JÁRMŰVEI','https://online.winmenetrend.hu/budapest/latest/lines/'+encodeURIComponent(routeCode)+'/vehicles?date='+localDateYmd());

  /* ÚJ: közös FUTÁR járműtábla – nem kötünk hozzá kitalált azonosítót. */
  add('FUTÁR JÁRMŰTÁBLA','https://online.winmenetrend.hu/futar/vehicles?more_info=2');

  /* ÚJ: az adott vonal FUTÁR története. */
  if(routeCode) add('JÁRAT TÖRTÉNET','https://online.winmenetrend.hu/futar/history/lines/'+encodeURIComponent(routeCode)+'?date='+localDateYmd());

  /* ÚJ: pontos menetlap, ha valódi D... tripId áll rendelkezésre. */
  if(/^D[0-9]+$/i.test(tripId)) add('MENET TÁBLA','https://online.winmenetrend.hu/futar/trip/'+encodeURIComponent(tripId)+'?date='+localDateYmd());

  /* ÚJ: pontos blokkoldal, ha valódi numerikus blokkazonosító áll rendelkezésre. */
  if(/^\d+$/.test(blockId)) add('BLOKK '+escapeHtml(blockId),'https://online.winmenetrend.hu/budapest/latest/block/'+encodeURIComponent(blockId)+'?date='+localDateYmd());

  /* ÚJ: megálló FUTÁR oldala. */
  if(stopId) add('MEGÁLLÓ','https://online.winmenetrend.hu/futar/stop/'+encodeURIComponent(stopId));

  /* ÚJ: megálló indulásai. A slug kizárólag a valós stop_name-ből készül. */
  if(stopId && stopName){
    const slug=wmSlug(stopName);
    if(slug) add('INDULÁSOK','https://online.winmenetrend.hu/budapest/latest/stations/'+encodeURIComponent(slug)+'/'+encodeURIComponent(stopId)+'/departures?date='+localDateYmd());
  }

  /* ÚJ: teljes FUTÁR történeti vonallista. */
  add('FUTÁR TÖRTÉNETI VONALAK','https://online.winmenetrend.hu/futar/history/lines');

  return links.join(' ');
}

/* ============================================================
   JÁRMŰ KÁRTYA
   ============================================================ */

function vehicleCard(
  item
){

  const delay = delayHTML(item.delaySeconds);

  const card = document.createElement("div");
  card.className = "vehicleCard";

  const lowFloor =
    item.lowFloor === null || item.lowFloor === undefined
      ? "NINCS ADAT"
      : (item.lowFloor === true || String(item.lowFloor).toLowerCase() === "true" || String(item.lowFloor) === "1" ? "IGEN" : "NEM");

  card.innerHTML = `
    <div class="vehicleTop">
      <div class="vehicleTitle">🚍 ${escapeHtml(val(item.routeShortName !== "" ? item.routeShortName : item.routeId))}</div>
      <div class="sourceTag">${escapeHtml(sourceLabel(item))}</div>
    </div>

    <div class="field"><b>JÁRAT</b><span>${escapeHtml(routeDisplay(item))}</span></div>
    <div class="field"><b>LABEL</b><span>${escapeHtml(val(item.label))}</span></div>
    <div class="field"><b>MEGÁLLÓ</b><span>${escapeHtml(stopDisplay(item))}</span></div>
    <div class="field"><b>STOP ID</b><span>${escapeHtml(val(item.stopId))}</span></div>
    <div class="field"><b>STOP SORREND</b><span>${escapeHtml(val(item.stopSequence))}</span></div>
    <div class="field"><b>FORGALMI</b><span>${escapeHtml(val(item.forgalmi))}</span></div>
    <div class="field"><b>ALACSONYPADLÓS</b><span>${escapeHtml(lowFloor)}</span></div>
    <div class="field"><b>JÁRMŰTÍPUS</b><span>${escapeHtml(val(item.vehicleType))}</span></div>
    <div class="field"><b>ELTÉRÉS</b><span>${delay}</span></div>
    <div class="field"><b>RENDSZÁM</b><span>${escapeHtml(val(item.licensePlate))}</span></div>
    <div class="field"><b>SEBESSÉG</b><span>${escapeHtml(speedText(item.speedKmh))}</span></div>
    <div class="field"><b>SAJÁT GPS</b><span>${escapeHtml(kmText(item.gpsDistanceKm))}</span></div>
    <div class="field"><b>TRIP</b><span>${escapeHtml(val(item.tripId))}</span></div>
    <div class="field"><b>BLOKK AZONOSÍTÓ</b><span>${escapeHtml(val(item.blockId))}</span></div>

    <div class="field"><b>FORDA</b><span>${escapeHtml(fordDisplay(item))}</span></div>
    <div class="field"><b>JÁRMŰ#</b><span>${escapeHtml(val(item.blockVehicleNumber))}</span></div>
    <div class="field"><b>JÁRMŰ ID</b><span>${escapeHtml(val(item.vehicleId))}</span></div>
    <div class="field"><b>GPS</b><span>${escapeHtml(Number.isFinite(item.lat) && Number.isFinite(item.lon) ? item.lat.toFixed(8)+", "+item.lon.toFixed(8) : "NINCS ADAT")}</span></div>
    <div class="field"><b>WINMENETREND</b><span>${winMenetrendLinks(item)}</span></div>
  `;

  card.addEventListener("click", async ()=>{
    if(typeof window.fix35EnrichVehicle === "function" && item.licensePlate){
      try{
        const changed=await window.fix35EnrichVehicle(item);
        if(changed) safeRenderAll("célzott jármű-adatfrissítés");
      }catch(e){}
    }
    if(typeof window.fix32ShowVehicle==="function")window.fix32ShowVehicle(item,"BKK / BKV");
    if(map && Number.isFinite(item.lat) && Number.isFinite(item.lon)){
      map.setView([item.lat,item.lon],Math.max(map.getZoom(),15),{animate:true});
      if(item.marker) item.marker.openPopup();
    }
  });

  return card;
}

/* ============================================================
   LISTA
   ============================================================ */

function renderVehicles(){

  const list = $("vehicleList");
  if(!list) return;

  list.innerHTML = "";

  const mobile = window.innerWidth <= 700;
  const limit = mobile ? 30 : 500;
  let shown = 0;
  let matchedTotal = 0;

  for(let i=0;i<vehicleData.length;i++){
    const item = vehicleData[i];
    item._visible = matchesFilters(item);
    if(!item._visible) continue;
    matchedTotal++;
    if(shown >= limit) continue;
    list.appendChild(vehicleCard(item));
    shown++;
  }

  $("shownCount").textContent = matchedTotal.toLocaleString("hu-HU");
  $("vehicleCount").textContent = vehicleData.length.toLocaleString("hu-HU");

  if(mobile && matchedTotal > limit){
    const note=document.createElement("div");
    note.className="mobile-data-note";
    note.textContent="Kímélő telefonos mód: egyszerre "+limit+" járműkártya jelenik meg. A teljes valódi járműállomány megmarad; járat- vagy rendszámkereséssel a kívánt jármű előhívható.";
    list.appendChild(note);
  }
  try{if(typeof window.renderMavVehicleCards==="function")window.renderMavVehicleCards(window.ATTIlaMavVehicles||[]);}catch(e){}
}


/* ============================================================
   VONAL ÖSSZES JÁRMŰVE
   ============================================================ */

async function routeAllVehicles(){

  const route =
    $("routeSearch")
      .value
      .trim();


  if(!route){

    logLine(
      "VONAL ÖSSZES: előbb írj be egy járat- vagy routeId-értéket."
    );


    $("routeSearch")
      .focus();


    return;

  }


  $("universalSearch")
    .value = "";


  $("plateSearch")
    .value = "";


  /*
    FIX9 / 3:
    A VONAL ÖSSZES JÁRMŰVE gomb a kiválasztott
    járat hivatalos FUTÁR járműlistáját is lekéri.
    Így a 243-asnál a valódi forgalmi/típus is
    megpróbál bekerülni a már meglévő járműkártyába.
  */

  await loadFutarRouteVehicles(
    route
  );


  radiusMode =
    Infinity;


  document
    .querySelectorAll(
      ".radiusGrid button"
    )
    .forEach(
      btn=>{

        btn.classList.toggle(
          "active",
          btn.dataset.radius ===
          "all"
        );

      }
    );


  applyFilters();


  const count =
    vehicleData.filter(
      v =>
      matchesFilters(v)
    ).length;


  logLine(
    "VONAL ÖSSZES: " +
    route +
    " → " +
    count +
    " valós jármű."
  );

}


/* ============================================================
   SZŰRÉS TÖRLÉSE
   ============================================================ */

function clearSearch(){

  $("universalSearch")
    .value = "";


  $("routeSearch")
    .value = "";


  $("plateSearch")
    .value = "";


  radiusMode =
    Infinity;


  document
    .querySelectorAll(
      ".radiusGrid button"
    )
    .forEach(
      btn=>{

        btn.classList.toggle(
          "active",
          btn.dataset.radius ===
          "all"
        );

      }
    );


  applyFilters();

}


/* ============================================================
   AUTO
   ============================================================ */

function toggleAuto(){

  if(autoRunning){

    autoRunning =
      false;


    if(autoTimer){

      clearInterval(
        autoTimer
      );


      autoTimer =
        null;

    }


    $("autoBtn")
      .textContent =
      "AUTO";


    logLine(
      "AUTO frissítés leállítva."
    );


    return;

  }


  if(!getKey()){

    logLine(
      "AUTO nem indul: nincs API-kulcs."
    );


    return;

  }


  autoRunning =
    true;


  $("autoBtn")
    .textContent =
    "AUTO STOP";


  logLine(
    "AUTO frissítés: 10 másodperc."
  );


  testFeed();


  autoTimer =
    setInterval(
      ()=>{
        // iPhone-on ne dolgozzon fölöslegesen, ha az oldal háttérben van.
        if(!document.hidden) testFeed();
      },
      10000
    );

}



/* ============================================================
   👑 FŐNÖK – TELJES ADATÚT DIAGNOSZTIKA
   Csak valódi futási adatot számol. API-kulcsot nem ír ki.
   ============================================================ */

function fonokEsc(v){
  return String(v ?? "").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","":"&quot;"}[m]));
}

function fonokRow(name,inCount,outCount,reason,cls=""){
  const a=Number.isFinite(Number(inCount))?Number(inCount):0;
  const b=Number.isFinite(Number(outCount))?Number(outCount):0;
  const lost=Math.max(0,a-b);
  return `<tr><td>${fonokEsc(name)}</td><td>${a.toLocaleString("hu-HU")}</td><td>${b.toLocaleString("hu-HU")}</td><td class="${lost?"ferr":"fok"}">${lost.toLocaleString("hu-HU")}</td><td class="${cls|| (lost?"fwarn":"fok")}">${fonokEsc(reason)}</td></tr>`;
}

async function fonokRequest(url,label){
  const started=Date.now();
  try{
    const key=getKey();
    const full=url+(url.includes("?")?"&":"?")+"key="+encodeURIComponent(key);
    const res=await fetch(full,{cache:"no-store"});
    const type=res.headers.get("content-type")||"NINCS ADAT";
    const buf=await res.arrayBuffer();
    if(!res.ok){
      let detail="HTTP "+res.status;
      try{
        const raw=new TextDecoder().decode(buf).trim();
        if(raw) detail+=" | "+raw.slice(0,240);
      }catch(e){}
      return {ok:false,status:res.status,bytes:buf.byteLength,type,detail,ms:Date.now()-started};
    }
    return {ok:true,status:res.status,bytes:buf.byteLength,type,buffer:buf,detail:"HTTP "+res.status,ms:Date.now()-started};
  }catch(err){
    return {ok:false,status:0,bytes:0,type:"NINCS ADAT",detail:(err?.message||String(err)),ms:Date.now()-started};
  }
}

function fonokFieldState(v){
  const hasText=x=>x!==null&&x!==undefined&&String(x).trim()!==""&&!/^NINCS ADAT$/i.test(String(x).trim());
  const delay=v?.delaySeconds!==null&&v?.delaySeconds!==undefined&&v?.delaySeconds!==""&&Number.isFinite(Number(v.delaySeconds));
  const type=hasText(v?.vehicleType);
  const low=v?.lowFloor===true||v?.lowFloor===false;
  const forgalmi=hasText(v?.forgalmi);
  const fields=[];
  if(delay) fields.push("ELTÉRÉS");
  if(type) fields.push("JÁRMŰTÍPUS");
  if(low) fields.push("ALACSONYPADLÓS: "+(v.lowFloor?"IGEN":"NEM"));
  if(forgalmi) fields.push("FORGALMI");
  return {delay,type,low,forgalmi,fields,score:fields.length};
}
function fonokVehicleLabel(v){
  const plate=String(v?.licensePlate??"").trim();
  const id=String(v?.vehicleId??"").trim();
  const label=String(v?.label??"").trim();
  const parts=[];
  parts.push("Rendszám: "+(plate||"NINCS ADAT"));
  if(id) parts.push("Járműazonosító: "+id);
  if(label && label!==plate && label!==id) parts.push("Label: "+label);
  return parts.join(" | ");
}
function renderFonokTop5(){
  const vehiclesBody=document.getElementById("fonokTopVehicles");
  const routesBody=document.getElementById("fonokTopRoutes");
  if(!vehiclesBody||!routesBody) return;
  const data=Array.isArray(vehicleData)?vehicleData:[];
  if(!data.length){
    vehiclesBody.innerHTML='<tr><td colspan="6">NINCS ADAT – még nincs jármű a memóriában.</td></tr>';
    routesBody.innerHTML='<tr><td colspan="5">NINCS ADAT – még nincs jármű a memóriában.</td></tr>';
    return;
  }
  const entries=data.map(v=>({v,state:fonokFieldState(v),route:String(v?.routeShortName??"").trim()||String(v?.routeId??"").trim()||"NINCS ADAT",identity:fonokVehicleLabel(v)}));
  entries.sort((a,b)=>b.state.score-a.state.score || a.route.localeCompare(b.route,"hu") || a.identity.localeCompare(b.identity,"hu"));
  const top=entries.slice(0,5);
  vehiclesBody.innerHTML=top.map((x,i)=>{
    const fields=x.state.fields.length?x.state.fields.map(fonokEsc).join(" · "):"NINCS ADAT A NÉGY MEZŐBEN";
    const source=String(x.v?.source??x.v?.provider??"").trim()||"NINCS ADAT";
    return `<tr><td>${i+1}</td><td>${fonokEsc(x.route)}</td><td>${fonokEsc(x.identity)}</td><td>${fonokEsc(source)}</td><td class="fonokScore">${x.state.score}/4</td><td class="fonokFields">${fields}</td></tr>`;
  }).join("");
  const grouped=new Map();
  for(const x of entries){
    if(x.route==="NINCS ADAT") continue;
    if(!grouped.has(x.route)) grouped.set(x.route,{route:x.route,count:0,total:0,delay:0,type:0,low:0,forgalmi:0});
    const g=grouped.get(x.route); g.count++; g.total+=x.state.score;
    if(x.state.delay)g.delay++; if(x.state.type)g.type++; if(x.state.low)g.low++; if(x.state.forgalmi)g.forgalmi++;
  }
  const ranked=[...grouped.values()].map(g=>({...g,pct:g.count?g.total/(g.count*4)*100:0})).sort((a,b)=>b.pct-a.pct || b.count-a.count || a.route.localeCompare(b.route,"hu")).slice(0,5);
  routesBody.innerHTML=ranked.length?ranked.map((g,i)=>`<tr><td>${i+1}</td><td>${fonokEsc(g.route)}</td><td>${g.count}</td><td class="fonokScore">${g.pct.toLocaleString("hu-HU",{maximumFractionDigits:1})}% (${g.total}/${g.count*4})</td><td class="fonokFields">ELTÉRÉS ${g.delay}/${g.count} · TÍPUS ${g.type}/${g.count} · ALACSONYPADLÓS ${g.low}/${g.count} · FORGALMI ${g.forgalmi}/${g.count}</td></tr>`).join(""):'<tr><td colspan="5">NINCS ADAT – egyetlen járműhöz sincs azonosítható vonal.</td></tr>';
}

async function runFonok(){
  const body=$("fonokBody");
  const summary=$("fonokSummary");
  if(!body||!summary) return;
  body.innerHTML="<tr><td colspan=5>FŐNÖK vizsgál...</td></tr>";
  summary.textContent="Valós adatút ellenőrzés folyamatban...";

  const rows=[];
  const key=getKey();
  rows.push(fonokRow("🔑 API-kulcs mező",key?1:0,key?1:0,key?"✓ mezőben van érték":"NINCS API-KULCS",key?"fok":"ferr"));
  let vp=null,tu=null,fu=null;

  if(!key){
    rows.push(fonokRow("🌐 VehiclePositions kérés",1,0,"NINCS KULCS – kérés nem indítható","ferr"));
    rows.push(fonokRow("⏱️ TripUpdates kérés",1,0,"NINCS KULCS – kérés nem indítható","ferr"));
    rows.push(fonokRow("🚍 FUTÁR kérés",1,0,"NINCS KULCS – kérés nem indítható","ferr"));
  }else{
    vp=await fonokRequest(VEHICLE_URL,"VehiclePositions");
    tu=await fonokRequest(TRIP_UPDATES_URL,"TripUpdates");
    /* API-LIMIT VÉDELEM: a FŐNÖK diagnosztika nem indít újabb FUTÁR-kérést.
       A korábbi LIMIT_EXCEEDED válasz után a szolgáltatást nem terheljük tovább.
       A normál alkalmazás FUTÁR-állapotát ettől függetlenül a saját betöltője kezeli. */
    fu=null;

    rows.push(fonokRow("🌐 VehiclePositions HTTP",1,vp.ok?1:0,vp.ok?`OK ${vp.status}, ${vp.bytes.toLocaleString("hu-HU")} byte, ${vp.ms} ms`:`HTTP ${vp.status||"NINCS VÁLASZ"} | ${vp.detail}`,vp.ok?"fok":"ferr"));
    rows.push(fonokRow("⏱️ TripUpdates HTTP",1,tu.ok?1:0,tu.ok?`OK ${tu.status}, ${tu.bytes.toLocaleString("hu-HU")} byte, ${tu.ms} ms`:`HTTP ${tu.status||"NINCS VÁLASZ"} | ${tu.detail}`,tu.ok?"fok":"ferr"));
    rows.push(fonokRow("🚍 FUTÁR HTTP",0,0,"KÉRÉS KIHAGYVA – API-limit védelem: a FŐNÖK nem küld újabb FUTÁR-kérést.","fwarn"));
  }

  let vpCount=0,tuCount=0,stopUpdateCount=0,delayCount=0,realEventTimeCount=0,futarCount=0;
  let vpParseReason="";
  if(vp?.ok){
    try{ const parsed=parseVehicleFeed(vp.buffer); vpCount=parsed.length; vpParseReason="protobuf OK"; }catch(e){ vpParseReason="protobuf HIBA: "+(e?.message||e); }
  }else if(vp){ vpParseReason="nem érkezett feldolgozható feed"; }
  rows.push(fonokRow("🚌 VehiclePositions → jármű",vp?.ok?1:0,vpCount,vp?.ok?(vpParseReason||"OK"):vpParseReason,vp?.ok?"fok":"fwarn"));

  if(tu?.ok){
    try{
      await loadProto();
      const FeedMessage=protoRoot.lookupType("transit_realtime.FeedMessage");
      const feed=FeedMessage.decode(new Uint8Array(tu.buffer));
      for(const e of (feed.entity||[])){
        const x=e.tripUpdate;
        if(!x?.trip?.tripId) continue;
        tuCount++;
        for(const st of (x.stopTimeUpdate||[])){
          stopUpdateCount++;
          const parts=[st.departure,st.arrival];
          if(parts.some(p=>p&&Object.prototype.hasOwnProperty.call(p,"delay")&&p.delay!==null&&p.delay!==undefined&&Number.isFinite(Number(p.delay)))) delayCount++;
          if(parts.some(p=>p&&Object.prototype.hasOwnProperty.call(p,"time")&&p.time!==null&&p.time!==undefined&&Number.isFinite(Number(p.time))&&Number(p.time)>0)) realEventTimeCount++;
        }
      }
    }catch(e){ rows.push(fonokRow("⏱️ TripUpdates → protobuf",1,0,"HIBA: "+(e?.message||e),"ferr")); }
  }
  if(tu?.ok) rows.push(fonokRow("⏱️ TripUpdates → trip frissítés",tuCount,tuCount,tuCount?"✓ valódi tripUpdate rekord":"nincs értelmezhető tripUpdate","fok"));
  if(tu?.ok) rows.push(fonokRow("↔️ TripUpdates → valódi delay mező",stopUpdateCount,delayCount,delayCount?"delay mezőt tartalmazó stopTimeUpdate rekordok":"a feedben nem találtunk delay mezőt",delayCount?"fok":"fwarn"));
  if(tu?.ok) rows.push(fonokRow("🕒 TripUpdates → valódi arrival/departure.time",stopUpdateCount,realEventTimeCount,realEventTimeCount?"valódi előrejelzett időponttal rendelkező stopTimeUpdate rekordok; menetrenddel összevethetők":"előrejelzett időpont sincs",realEventTimeCount?"fwarn":"fwarn"));

  if(fu?.ok){
    try{ const j=JSON.parse(new TextDecoder().decode(fu.buffer)); const ex=extractFutarVehicles(j); futarCount=ex.length; }catch(e){}
  }
  rows.push(fonokRow("🚍 FUTÁR → jármű rekord",fu?.ok?1:0,futarCount,fu===null?"KÉRÉS KIHAGYVA – API-limit védelem":(fu?.ok?(futarCount?"valódi FUTÁR rekord":"válasz érkezett, de nem találtunk járműt"):"FUTÁR válasz nem érkezett"),fu?.ok&&futarCount?"fok":"fwarn"));

  // FIX28: a korábban sárgán/ellenőrizetlenül maradt felületek és gombok is kapjanak auditot.
  const uiChecks=[
    {label:"🌦 IDŐJÁRÁS panel és nyitógomb",ids:["attilaWeatherToggle","attilaWeatherPanel","attilaWeatherClose","attilaWeatherRefresh","attilaWeatherStatus","attilaWeatherContent"]},
    {label:"🧮 Számolási kisokos overlay",ids:["attilaToolOverlay","attilaToolFrame","attilaToolBack"]},
    {label:"📄 PDF-lista / olvasó felület",ids:["pdfPanel","githubPdfList","pdfList","githubPdfReaderOverlay"]},
    {label:"🚆 MÁV realtime panel",ids:["attiMavRealtimePanel","attiMavRealtimeStatus","attiMavRealtimeRows"]},
    {label:"🚌 Közös megállókereső",ids:["commonStopPanel","commonStopSearch","commonStopSearchBtn","commonStopResults"]},
    {label:"🚨 BALHÉ – BKK/VOLÁN/MÁV/Gyermekvasút panelek",ids:["balheDashboard","balheBKKEvents","balheVOLANEvents","balheMAVEvents","balheGYERMEKVASUTEvents"]},
    {label:"▣ MÁTRIX kapcsoló és négy mód",ids:["attilaMatrixPower","attilaMatrixMode","attilaMatrixStatus"]},
    {label:"📍 24 RealtimeNext gyors megállóhivatkozás",ids:["fix31StopLinkToggle","fix31StopLinksOverlay","fix31StopLinksSearch","fix31StopLinksGrid"]},
    {label:"📍 GPS kezelőgomb és státusz",ids:["gpsBtn","gpsBadge","gpsLat","gpsLon","gpsAcc"]},
    {label:"🗺️ Térkép és járműlista",ids:["map","vehicleList","vehicleCount"]}
  ];
  for(const check of uiChecks){
    const missing=check.ids.filter(id=>!document.getElementById(id));
    const present=check.ids.length-missing.length;
    const state=missing.length===0?"fok":"fwarn";
    const detail=missing.length===0?"Minden elvárt HTML-elem megtalálható; ez szerkezeti ellenőrzés, nem bizonyítja az élő működést.":"Hiányzó elem(ek): "+missing.join(", ")+"; "+present+"/"+check.ids.length+" elem megvan.";
    rows.push(fonokRow(check.label,check.ids.length,present,detail,state));
  }
  const weatherPanel=document.getElementById("attilaWeatherPanel");
  const weatherToggle=document.getElementById("attilaWeatherToggle");
  rows.push(fonokRow("🌦 Időjárás panel láthatósági állapota",1,(weatherPanel&&weatherToggle)?1:0,
    !weatherPanel||!weatherToggle?"panel vagy nyitógomb hiányzik":(weatherPanel.hidden?"A panel jelenleg zárva van; nyitógomb jelen van.":"A panel jelenleg nyitva van."),
    weatherPanel&&weatherToggle?"fok":"ferr"));
  rows.push(fonokRow("🌦 Időjárás betöltő függvény",1,typeof window!="undefined"&&document.getElementById("attilaWeatherContent")?1:0,
    "A panel tartalma létezik. A hálózati elérés sikerességét a panel státusza mutatja.",document.getElementById("attilaWeatherContent")?"fok":"fwarn"));

  const total=Array.isArray(vehicleData)?vehicleData.length:0;
  const count=k=>vehicleData.filter(v=>{const x=v?.[k]; const t=String(x??"").trim(); return !!t&&!/^NINCS ADAT$/i.test(t);}).length;
  const boolCount=k=>vehicleData.filter(v=>v?.[k]===true||v?.[k]===false).length;
  const finiteCount=k=>vehicleData.filter(v=>{const x=v?.[k]; return x!==null&&x!==undefined&&String(x).trim()!==""&&Number.isFinite(Number(x));}).length;
  rows.push(fonokRow("📦 Jelenlegi járműobjektum",total,total,total?"memóriában lévő valódi járműobjektumok":"nincs járműobjektum",total?"fok":"fwarn"));
  rows.push(fonokRow("🚏 GTFS JÁRAT / routeId",total,count("routeId"),"hiányzó routeId vagy üres mező",count("routeId")===total?"fok":"fwarn"));
  rows.push(fonokRow("🚌 UTAS / routeShortName",total,count("routeShortName"),"GTFS route név hiányzik",count("routeShortName")===total?"fok":"fwarn"));
  rows.push(fonokRow("🚏 STOP ID",total,count("stopId"),"hiányzó stopId",count("stopId")===total?"fok":"fwarn"));
  rows.push(fonokRow("🔢 STOP SORREND",total,finiteCount("stopSequence"),"hiányzó vagy nem numerikus stopSequence",finiteCount("stopSequence")===total?"fok":"fwarn"));
  rows.push(fonokRow("🔖 RENDSZÁM",total,count("licensePlate"),"nincs valódi rendszám a járműobjektumban",count("licensePlate")===total?"fok":"fwarn"));
  rows.push(fonokRow("🏷️ JÁRMŰTÍPUS",total,count("vehicleType"),"explicit forrásadat hiányzik",count("vehicleType")===total?"fok":"fwarn"));
  rows.push(fonokRow("♿ ALACSONYPADLÓS",total,boolCount("lowFloor"),"explicit lowFloor adat hiányzik",boolCount("lowFloor")===total?"fok":"fwarn"));
  rows.push(fonokRow("🔢 FORGALMI",total,count("forgalmi"),"explicit forgalmi adat hiányzik",count("forgalmi")===total?"fok":"fwarn"));
  rows.push(fonokRow("💨 SEBESSÉG",total,finiteCount("speedKmh"),"nincs numerikus sebesség",finiteCount("speedKmh")===total?"fok":"fwarn"));
  rows.push(fonokRow("↔️ ELTÉRÉS",total,vehicleData.filter(v=>v?.delaySeconds!==null && v?.delaySeconds!==undefined && v?.delaySeconds!=="" && Number.isFinite(Number(v.delaySeconds))).length,"nincs hozzárendelt valódi TripUpdates delay",vehicleData.some(v=>v?.delaySeconds!==null && v?.delaySeconds!==undefined && v?.delaySeconds!=="" && Number.isFinite(Number(v.delaySeconds)))?"fok":"fwarn"));
  const gpsCount=vehicleData.filter(v=>v?.lat!==null&&v?.lat!==undefined&&String(v.lat).trim()!==""&&v?.lon!==null&&v?.lon!==undefined&&String(v.lon).trim()!==""&&Number.isFinite(Number(v.lat))&&Number.isFinite(Number(v.lon))).length;
  rows.push(fonokRow("📍 GPS pozíció",total,gpsCount,"hiányzó koordináta",vehicleData.length&&gpsCount===vehicleData.length?"fok":"fwarn"));
  rows.push(fonokRow("🚏 Legközelebbi GTFS megálló",total,vehicleData.filter(v=>v?.nearestStop).length,"nincs kiszámolt nearestStop",vehicleData.length&&vehicleData.every(v=>v?.nearestStop)?"fok":"fwarn"));
  rows.push(fonokRow("🖥️ Megjelenítési lista",total,document.querySelectorAll("#vehicleList .vehicleCard").length,"A különbség lehet szűrés vagy kártyakorlát (asztali 500 / telefon 80); ez nem jelenti az adat elvesztését.", "fmuted"));

  let first="NINCS HIBA – minden ellenőrzött pont továbbjutott.";
  if(!key) first="API-kulcs hiányzik.";
  else if(vp&&!vp.ok) first="VehiclePositions HTTP "+(vp.status||"hiba")+": "+vp.detail;
  else if(tu&&!tu.ok) first="TripUpdates HTTP "+(tu.status||"hiba")+": "+tu.detail;
  else if(fu&&!fu.ok) first=(fu.status===400 && /limit exceeded/i.test(String(fu.detail||""))) ? "FUTÁR API-LIMIT (HTTP 400): a szerver korlátozta a kéréseket; várni kell, nem szabad újrakérni vagy megkerülni." : "FUTÁR HTTP "+(fu.status||"hiba")+": "+fu.detail;
  else if(total===0) first="Nincs jelenlegi BKK járműobjektum.";
  else {
    const delayN=vehicleData.filter(v=>v?.delaySeconds!==null&&v?.delaySeconds!==undefined&&v?.delaySeconds!==""&&Number.isFinite(Number(v.delaySeconds))).length;
    const typeN=count("vehicleType"), lowN=boolCount("lowFloor"), forgalmiN=count("forgalmi");
    const routeN=count("routeId"), stopN=count("stopId");
    if(delayN<total) first="HIÁNYZÓ ADATKITÖLTÉS: ELTÉRÉS "+delayN+"/"+total+" járműhöz rendelve; a valódi event.time és a menetrendi stop_times párosítását kell ellenőrizni.";
    else if(typeN<total) first="HIÁNYZÓ ADATKITÖLTÉS: JÁRMŰTÍPUS "+typeN+"/"+total+"; explicit forrás/illesztés szükséges.";
    else if(lowN<total) first="HIÁNYZÓ ADATKITÖLTÉS: ALACSONYPADLÓS "+lowN+"/"+total+"; explicit forrás/illesztés szükséges.";
    else if(forgalmiN<total) first="HIÁNYZÓ ADATKITÖLTÉS: FORGALMI "+forgalmiN+"/"+total+"; explicit forrás/illesztés szükséges.";
    else if(routeN<total) first="HIÁNYZÓ ADATKITÖLTÉS: routeId "+routeN+"/"+total+".";
    else if(stopN<total) first="HIÁNYZÓ ADATKITÖLTÉS: stopId "+stopN+"/"+total+".";
  }

  body.innerHTML=rows.join("");
  renderFonokTop5();
  const diagnosticCounts={ok:0,error:0,warn:0};
  body.querySelectorAll("tr").forEach(tr=>{const c=tr.querySelector("td:last-child");if(!c)return;const t=(c.textContent||"").toUpperCase();if(t.includes("OK")||t.includes("✓"))diagnosticCounts.ok++;else if(t.includes("HIBA")||t.includes("HTTP "))diagnosticCounts.error++;else diagnosticCounts.warn++;});
  summary.innerHTML="<b>ELLENŐRZÉSI ÖSSZESÍTÉS:</b> OK/pozitív: "+diagnosticCounts.ok+" · HIBA/HTTP: "+diagnosticCounts.error+" · FIGYELMEZTETÉS / részleges: "+diagnosticCounts.warn+"<br><b>ELSŐ HIBAPONT:</b> "+fonokEsc(first)+"<br><b>Jelenlegi járműobjektum:</b> "+total.toLocaleString("hu-HU")+" db &nbsp; | &nbsp; <b>VehiclePositions dekódolt:</b> "+vpCount.toLocaleString("hu-HU")+" db &nbsp; | &nbsp; <b>TripUpdates:</b> "+tuCount.toLocaleString("hu-HU")+" &nbsp; | &nbsp; <b>delay mező:</b> "+delayCount.toLocaleString("hu-HU")+" &nbsp; | &nbsp; <b>valódi event.time:</b> "+realEventTimeCount.toLocaleString("hu-HU")+"";
  logLine("👑 FŐNÖK: TOP 5 jármű és TOP 5 vonal a jelenlegi valós járműadatokból rendezve.");
  logLine("👑 FŐNÖK: teljes adatút-diagnosztika lefutott. Első hibapont: "+first);
}

/* ============================================================
   GOMBOK
   ============================================================ */

function bindButtons(){

  $("saveKey")
    .addEventListener(
      "click",
      saveKey
    );


  $("feedTest")
    .addEventListener(
      "click",
      testFeed
    );


  $("fonokBtn")
    .addEventListener(
      "click",
      runFonok
    );


  $("gpsBtn")
    .addEventListener(
      "click",
      startGPS
    );


  $("autoBtn")
    .addEventListener(
      "click",
      toggleAuto
    );


  $("universalSearch")
    .addEventListener(
      "input",
      applyFilters
    );


  $("routeSearch")
    .addEventListener(
      "input",
      applyFilters
    );


  $("plateSearch")
    .addEventListener(
      "input",
      applyFilters
    );


  $("routeAllBtn")
    .addEventListener(
      "click",
      routeAllVehicles
    );


  $("clearSearchBtn")
    .addEventListener(
      "click",
      clearSearch
    );


  document
    .querySelectorAll(
      ".radiusGrid button"
    )
    .forEach(
      btn=>{

        btn.addEventListener(
          "click",
          ()=>{

            const value =
              btn.dataset.radius;


            setRadius(value === "all" ? Infinity : value === "over11" ? "over11" : Number(value));

          }
        );

      }
    );


  $("apiKey")
    .addEventListener(
      "keydown",
      e=>{

        if(
          e.key ===
          "Enter"
        ){

          saveKey();

        }

      }
    );


  $("routeSearch")
    .addEventListener(
      "keydown",
      e=>{

        if(
          e.key ===
          "Enter"
        ){

          routeAllVehicles();

        }

      }
    );

}


/* ============================================================
   INDULÁS
   ============================================================ */

document.addEventListener(
  "DOMContentLoaded",
  async()=>{

    initMap();

    loadSavedKey();

    bindButtons();


    logLine(
      "ATTILA KÖZLEKEDÉS – FIX25 TÉRKÉP/KULCS JAVÍTÁS + MÁV/VOLÁN KÜLÖN JÁRMŰKÁRTYÁK + BKK ADATÚT indul."
    );


    logLine(
      "NINCS KITALÁLT JÁRMŰADAT."
    );

    logLine(
      "FIX10: automatikus GPS-indítás; első valódi GPS-fixnél 2 km-es kör és középre igazítás."
    );

    logLine(
      "FIX10: MÁV/OpenRailwayMap réteg erősebb kontraszttal; külső vasúti és FUTÁR referenciák külön lapon nyílnak meg."
    );


    logLine(
      "FIX36: mobil stabilizálás + javított célzott WinMenetrend-illesztés; a BKK rendszám után valódi explicit mezők kerülnek a járműpanelbe."
    );


    logLine(
      "FORGALMI: csak valódi explicit forrásmezőből."
    );


    logLine(
      "FORDA: BKK-nál NINCS ADAT; csak HÉV/MÁV integráció után használható."
    );


    logLine(
      "JÁRMŰTÍPUS: csak explicit valódi forrásmezőből."
    );


    logLine(
      "KÉSÉS/SIETÉS: csak valódi TripUpdates alapján."
    );


    /*
      GTFS automatikus betöltése.
    */

    loadBkkGtfs();
    updateWinRealtime();

  }
);

</script>



<!-- FIX OVERLAY: OKÉ GOMBOK + WINMENETREND 3 + ROBUSZTUS FUTÁR/BKK DIAGNOSZTIKA -->
<script>
(function(){
"use strict";

/* A forrásban sérült térképcsempe helyett biztos OSM réteg. */
function fixMapTiles(){
  try{
    const m = (typeof map !== "undefined" && map && typeof map.eachLayer === "function")
      ? map : window.map;
    if(!m || typeof m.eachLayer !== "function" || !window.L || !window.L.TileLayer){
      if(typeof logLine==="function") logLine("TÉRKÉP: Leaflet Map még nem áll készen; OSM ellenőrzés későbbre marad.");
      return;
    }
    window.map = m;
    let hasTile=false;
    m.eachLayer(function(layer){
      if(layer instanceof window.L.TileLayer) hasTile=true;
    });
    if(!hasTile){
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
        maxZoom:19, attribution:"© OpenStreetMap"
      }).addTo(m);
    }
    if(typeof logLine==="function") logLine("OpenStreetMap térképréteg OK.");
  }catch(e){
    try{if(typeof logLine==="function") logLine("OpenStreetMap réteg HIBA: "+(e?.message||e));}catch(x){}
  }
}

/* FUTÁR: GeoJSON / data.features / coordinates / többféle valódi struktúra. */
window.extractFutarVehicles=function(json){
  const out=[],seen=new Set();
  const locOf=o=>{
    const a=[o?.location,o?.position,o?.vehicle?.location,o?.vehicle?.position,o?.geometry,o?.vehicle?.geometry];
    for(const x of a){
      if(!x||typeof x!=="object") continue;
      let lat=num(x.lat??x.latitude),lon=num(x.lon??x.longitude);
      if(!Number.isFinite(lat)&&Array.isArray(x.coordinates)){lon=num(x.coordinates[0]);lat=num(x.coordinates[1]);}
      if(Number.isFinite(lat)&&Number.isFinite(lon)) return {lat,lon};
    }
    return {lat:null,lon:null};
  };
  const push=o=>{
    if(!o||typeof o!=="object") return;
    const q=locOf(o);
    const id=o.vehicleId??o.vehicle?.vehicleId??o.vehicle?.id??o.id??null;
    const rid=o.routeId??o.trip?.routeId??o.vehicle?.routeId??o.vehicle?.trip?.routeId??"";
    const tid=o.tripId??o.trip?.tripId??o.vehicle?.tripId??o.vehicle?.trip?.tripId??"";
    const plate=o.licensePlate??o.licencePlate??o.vehicle?.licensePlate??o.vehicle?.licencePlate??"";
    if(!id&&!plate&&!(Number.isFinite(q.lat)&&Number.isFinite(q.lon)&&(rid||tid))) return;
    const k=String(id||plate||"")+"|"+tid+"|"+rid+"|"+q.lat+"|"+q.lon;
    if(seen.has(k)) return; seen.add(k); out.push(o);
  };
  const walk=(x,d=0)=>{
    if(x==null||d>12) return;
    if(Array.isArray(x)){for(const y of x)walk(y,d+1);return;}
    if(typeof x!=="object") return;
    push(x);
    for(const k of Object.keys(x)){const v=x[k];if(v&&typeof v==="object")walk(v,d+1);}
  };
  walk(json);
  return out;
};

/* A hibás forrás-regex javítása. */
window.wmFindLabeledValue=function(text,labels){
  const lines=String(text||"").split(String.fromCharCode(10)).map(wmCleanText).filter(Boolean);
  for(let i=0;i<lines.length;i++) for(const label of labels){
    const safe=String(label).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    let m=lines[i].match(new RegExp("^"+safe+"\\s*:?\\s*(.+)$","i"));
    if(m&&wmCleanText(m[1])) return wmCleanText(m[1]);
    if(new RegExp("^"+safe+"\\s*:?\\s*$","i").test(lines[i])&&lines[i+1]) return lines[i+1];
  }
  return null;
};

function wmHome(){return '<a class="wmLink" href="https://online.winmenetrend.hu/futar/history/lines" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">WINMENETREND KEZDŐOLDAL</a>';}
function wm1(i){const p=String(i?.licensePlate||"").trim();if(!p)return '<span class="wmMissing">JÁRMŰTÖRTÉNET: NINCS ADAT</span>';return '<a class="wmLink" href="https://online.winmenetrend.hu/futar/history/vehicles/'+encodeURIComponent(p)+'?date='+localDateYmd()+'" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">JÁRMŰTÖRTÉNET</a>';}
function wm2(i){const r=String(i?.routeShortName||"").trim(),f=String(i?.forgalmi||"").trim(),m=f.match(/^F(?:0*)?(\d+)$/i);if(!r||!m)return '<span class="wmMissing">FORGALMI / BLOKK: NINCS ADAT</span>';const lc=/^\d+$/.test(r)?r+"0":r;return '<a class="wmLink" href="https://online.winmenetrend.hu/futar/history/lines/'+encodeURIComponent(lc)+'/'+encodeURIComponent(m[1])+'?date='+localDateYmd()+'" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">FORGALMI / BLOKK</a>';}
function wm3(i){const c=String(i?.winLineCode||"").trim().toUpperCase();if(!/^R[0-9]+$/.test(c))return '<span class="wmMissing">FORGALMI SZÁM / INDULÁSOK: NINCS ADAT</span>';return '<a class="wmLink" href="https://online.winmenetrend.hu/futar/history/lines/'+encodeURIComponent(c)+'?date='+localDateYmd()+'" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">FORGALMI SZÁM / INDULÁSOK</a>';}
function wmExtra(i){const a=[];const b=String(i?.blockId||"").trim(),d=String(i?.tripId||"").trim();if(/^\d+$/.test(b))a.push('<a class="wmLink" href="https://online.winmenetrend.hu/budapest/latest/block/'+encodeURIComponent(b)+'?date='+localDateYmd()+'" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">BLOKK '+escapeHtml(b)+'</a>');if(/^D[0-9]+$/i.test(d))a.push('<a class="wmLink" href="https://online.winmenetrend.hu/futar/trip/'+encodeURIComponent(d)+'?date='+localDateYmd()+'" target="_self" rel="noopener noreferrer" onclick="event.stopPropagation()">MENET TÁBLA</a>');return a.length?a.join(" "):'';}
window.winMenetrendLinks = winMenetrendLinks;

/* OKÉ gombok akkor is létrejönnek, ha a régi HTML-ben hiányoztak. */
function addOke(){
  const h=document.getElementById("header"); if(!h)return;
  const add=(id,label,fn)=>{if(document.getElementById(id))return;const b=document.createElement("button");b.id=id;b.textContent=label;b.title=label;b.addEventListener("click",fn);h.appendChild(b);};
  add("bkkOkeBtn","BKK OKÉ",()=>testFeed());
  add("futarOkeBtn","FUTÁR OKÉ",async()=>{const r=await loadFutarVehicles(!lastVehicleFetchOK);if(!r) {const n=Number(document.getElementById("futarCount")?.textContent||0);if(!n){setBadge("futarBadge","FUTÁR: HIBA (0)","err");}}});
  add("winOkeBtn","WINMENETREND OKÉ",async()=>{winRealtimeLastFetch=0;await updateWinRealtime();});
}

/* FIX TAKARÍTÁS 1: nincs második fetchBinary-wrapper. Az egyetlen központi út a buildBkkUrl() + fetchBinary(). */

/* FIX23: nincs külön FUTÁR wrapper; a 200-as, 0 rekordos válasz nem HIBA. */

/* A forrás normalizálója is kapja meg az explicit Rxxxx mezőt, ha ténylegesen van. */
/* FIX23: normalizeFutarVehicle-t nem csomagoljuk újra, hogy ne legyen wrapper-lánc. */

document.addEventListener("DOMContentLoaded",()=>{setTimeout(()=>{addOke();fixMapTiles();},300);});
})();
</script>

<script>
/* ============================================================
   FIX16 – TÉRKÉP + OKÉ + VALÓDI WIN/FUTÁR ENRICHMENT
   Nincs kitalált adat. Csak ténylegesen visszakapott mező kerül be.
   ============================================================ */
(function(){
"use strict";

function fixMapTilesFinal(){
  try{
    if(typeof map === "undefined" || !map) return;
    let hasTile=false;
    map.eachLayer(function(layer){ if(layer instanceof L.TileLayer) hasTile=true; });
    if(!hasTile){
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
    }
  }catch(e){
    try{ if(typeof logLine === "function") logLine("Térkép javítás HIBA: "+e.message); }catch(x){}
  }
}

function addOkeFinal(){
  const h=document.getElementById("header");
  if(!h) return;
  const add=(id,label,fn)=>{
    if(document.getElementById(id)) return;
    const b=document.createElement("button");
    b.id=id; b.textContent=label; b.title=label;
    b.style.fontWeight="800";
    b.style.borderColor="#55aaff";
    b.addEventListener("click",fn);
    h.appendChild(b);
  };
  add("bkkOkeBtnFinal","BKK OKÉ",()=>{ if(typeof testFeed==="function") testFeed(); });
  add("futarOkeBtnFinal","FUTÁR OKÉ",async()=>{
    try{
      if(typeof loadFutarVehicles==="function") await loadFutarVehicles(false);
    }catch(e){
      try{ setBadge("futarBadge","FUTÁR: HIBA","err"); }catch(x){}
    }
  });
  add("winOkeBtnFinal","WINMENETREND OKÉ",async()=>{
    try{
      winRealtimeLastFetch=0;
      if(typeof updateWinRealtime==="function") await updateWinRealtime();
    }catch(e){
      try{ logLine("WINMENETREND HIBA: "+e.message); }catch(x){}
    }
  });
}

/* FUTÁR: a tényleges rekord lehet közvetlen lat/lon mezős, GeoJSON-os,
   vagy a vehicle/location alatt. */
const oldExtractFutar = window.extractFutarVehicles;
window.extractFutarVehicles = function(json){
  const out=[], seen=new Set();
  const locOf=o=>{
    const xs=[
      o?.location,o?.position,o?.vehicle?.location,o?.vehicle?.position,
      o?.geometry,o?.vehicle?.geometry
    ];
    for(const x of xs){
      if(!x || typeof x!=="object") continue;
      let lat=num(x.lat ?? x.latitude), lon=num(x.lon ?? x.longitude);
      if((!Number.isFinite(lat)||!Number.isFinite(lon)) && Array.isArray(x.coordinates)){
        lon=num(x.coordinates[0]); lat=num(x.coordinates[1]);
      }
      if(Number.isFinite(lat)&&Number.isFinite(lon)) return {lat,lon};
    }
    const lat=num(o?.lat ?? o?.latitude ?? o?.vehicle?.lat ?? o?.vehicle?.latitude);
    const lon=num(o?.lon ?? o?.longitude ?? o?.vehicle?.lon ?? o?.vehicle?.longitude);
    return {lat,lon};
  };
  const push=o=>{
    if(!o||typeof o!=="object") return;
    const q=locOf(o);
    const id=o.vehicleId ?? o.vehicle?.vehicleId ?? o.vehicle?.id ?? o.id ?? null;
    const rid=o.routeId ?? o.trip?.routeId ?? o.vehicle?.routeId ?? o.vehicle?.trip?.routeId ?? "";
    const tid=o.tripId ?? o.trip?.tripId ?? o.vehicle?.tripId ?? o.vehicle?.trip?.tripId ?? "";
    const plate=o.licensePlate ?? o.licencePlate ?? o.vehicle?.licensePlate ?? o.vehicle?.licencePlate ?? "";
    if(!id&&!plate&&!(rid||tid||Number.isFinite(q.lat)&&Number.isFinite(q.lon))) return;
    const k=String(id||plate||"")+"|"+tid+"|"+rid+"|"+q.lat+"|"+q.lon;
    if(seen.has(k)) return;
    seen.add(k); out.push(o);
  };
  const walk=(x,d=0)=>{
    if(x==null||d>14) return;
    if(Array.isArray(x)){ for(const y of x) walk(y,d+1); return; }
    if(typeof x!=="object") return;
    push(x);
    for(const k of Object.keys(x)){
      const v=x[k];
      if(v&&typeof v==="object") walk(v,d+1);
    }
  };
  walk(json);
  return out;
};

/* A normalizáló vegye át a valódi pozíciót akkor is, ha a FUTÁR másik
   objektumszinten adja meg. */
/* FIX23: nincs második normalize wrapper. */
})();
</script>




<script>
/* FIX18+ – KÖZÖS MEGÁLLÓKERESŐ + MENETRENDI INDULÁSOK + JÁRMŰ-ÖSSZEKAPCSOLÁS
   - BKV/BKK GTFS ZIP-et használja, ha az elérhető.
   - VOLÁN/MÁV: a felhasználó által betöltött GTFS ZIP.
   - A menetrendi indulás nem azonos a valós idejű indulással; ezt külön jelöljük.
   - Csak tényleges GTFS / GTFS-RT adatok jelennek meg. */
(function(){
  "use strict";
  const commonProviders = {
    BKV: {name:"BKV/BKK", icon:"🔵", stops:[], loaded:true, zip:null, blob:null, zipPromise:null, scheduleCache:new Map(), tripMap:null, routeMap:null, stopTimesText:null, stopTimesPromise:null},
    VOLAN: {name:"VOLÁN", icon:"🟠", stops:[], loaded:false, zip:null, blob:null, zipPromise:null, scheduleCache:new Map(), tripMap:null, routeMap:null, stopTimesText:null, stopTimesPromise:null},
    MAV: {name:"MÁV", icon:"🟤", stops:[], loaded:false, zip:null, blob:null, zipPromise:null, scheduleCache:new Map(), tripMap:null, routeMap:null, stopTimesText:null, stopTimesPromise:null}
  };
  function norm(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[-–—_.,;:/()]/g," ").replace(/\s+/g," ").trim();}
  function haversineM(a,b,c,d){const R=6371000,p1=a*Math.PI/180,p2=c*Math.PI/180,dp=(c-a)*Math.PI/180,dl=(d-b)*Math.PI/180;const x=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));}
  function gps(){const lat=parseFloat(document.getElementById("gpsLat")?.textContent),lon=parseFloat(document.getElementById("gpsLon")?.textContent);return Number.isFinite(lat)&&Number.isFinite(lon)?{lat,lon}:null;}
  function stopFromRow(r){
    // GTFS stops.txt: fejléc alapján dolgozunk, nem feltételezünk oszlopsorrendet.
    // Kezeljük a BOM-ot, a nagybetűs fejléceket és a szóközös oszlopneveket is.
    if(!r || typeof r!=="object") return null;
    const normalized={};
    for(const [k,v] of Object.entries(r)){
      const nk=String(k??"").replace(/^\uFEFF/,"").trim().toLowerCase().replace(/[\s-]+/g,"_");
      normalized[nk]=v;
    }
    const pick=(...keys)=>{for(const k of keys){const v=normalized[k];if(v!==undefined&&v!==null&&String(v).trim()!=="")return v;}return "";};
    const id=String(pick("stop_id","stopid")).trim();
    const name=String(pick("stop_name","stopname","name")).trim();
    const lat=Number(String(pick("stop_lat","stop_latitude","latitude")).trim());
    const lon=Number(String(pick("stop_lon","stop_lng","stop_longitude","longitude")).trim());
    if(!id||!name||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
    return{id,name,code:String(pick("stop_code","stopcode")).trim(),parentId:String(pick("parent_station","parentstation")).trim(),locationType:String(pick("location_type","locationtype")).trim(),lat,lon,gtfsField:"stops.txt:stop_id"};
  }
  function updateStatus(){const e=document.getElementById("commonStopStatus");if(!e)return;e.textContent="BKV/BKK: "+(commonProviders.BKV.stops.length?commonProviders.BKV.stops.length.toLocaleString("hu-HU")+" megálló":"nincs")+" • VOLÁN: "+(commonProviders.VOLAN.loaded?commonProviders.VOLAN.stops.length.toLocaleString("hu-HU")+" megálló":"nincs betöltött GTFS")+" • MÁV: "+(commonProviders.MAV.loaded?commonProviders.MAV.stops.length.toLocaleString("hu-HU")+" megálló":"nincs betöltött GTFS");}
  let lastBkkSource=null,lastBkkLength=-1,lastNearestGpsKey="";
  function syncBkk(){let changed=false;try{const src=Array.isArray(gtfsStops)?gtfsStops:null;const len=src?src.length:0;if(src&&(src!==lastBkkSource||len!==lastBkkLength)){commonProviders.BKV.stops=src.map(s=>({id:String(s.id||""),name:String(s.name||""),code:String(s.code||""),parentId:String(s.parentId||""),locationType:String(s.locationType||""),lat:+s.lat,lon:+s.lon})).filter(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lon));lastBkkSource=src;lastBkkLength=len;changed=true;}const z=window.__ATTILA_BKK_GTFS_ZIP__;if(window.__ATTILA_BKK_GTFS_BLOB__)commonProviders.BKV.blob=window.__ATTILA_BKK_GTFS_BLOB__;if(z&&commonProviders.BKV.zip!==z){commonProviders.BKV.zip=z;commonProviders.BKV.scheduleCache.clear();commonProviders.BKV.tripMap=null;commonProviders.BKV.routeMap=null;changed=true;}}catch(e){}const g=gps(),gk=g?(g.lat.toFixed(4)+","+g.lon.toFixed(4)):"NO_GPS";if(changed||gk!==lastNearestGpsKey){lastNearestGpsKey=gk;updateStatus();renderNearest();}}
  function readZipBlob(blob){
    if(blob&&typeof blob.arrayBuffer==="function")return blob.arrayBuffer();
    return new Promise((resolve,reject)=>{try{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error||new Error("iPhone fájlolvasási hiba"));r.onabort=()=>reject(new Error("ZIP beolvasás megszakadt"));r.readAsArrayBuffer(blob);}catch(e){reject(e);}});
  }
  async function yieldForPaint(){return new Promise(resolve=>setTimeout(resolve,30));}
  async function getProviderZip(p){
    if(p.zip)return p.zip;
    if(!p.blob)throw new Error("A szolgáltató ZIP-fájlja nincs eltárolva ezen a készüléken.");
    if(p.zipPromise)return p.zipPromise;
    p.zipPromise=(async()=>{
      // Egyszerre egy nagy VOLÁN/MÁV archívumot bontunk ki; a másik szolgáltató ZIP-objektumát elengedjük.
      for(const key of ["VOLAN","MAV"]){const other=commonProviders[key];if(other!==p)other.zip=null;}
      await yieldForPaint();
      const bytes=await readZipBlob(p.blob);
      if(!bytes||bytes.byteLength<22)throw new Error("Üres vagy sérült ZIP-fájl.");
      const z=await JSZip.loadAsync(bytes,{checkCRC32:false,createFolders:false});
      p.zip=z;
      return z;
    })().finally(()=>{p.zipPromise=null;});
    return p.zipPromise;
  }
  async function loadProvider(file,key){
    if(!file)return false;const p=commonProviders[key];if(!p)throw new Error("Ismeretlen GTFS szolgáltató: "+key);
    const progress=document.getElementById("gtfsImportProgress");
    try{
      if(progress){progress.classList.add("active");progress.innerHTML="<b>"+p.name+" GTFS betöltése…</b><br>"+escapeHtml(file.name||"GTFS.zip")+" · "+(Number(file.size||0)/1048576).toFixed(1)+" MB<br>iPhone-kímélő, darabolt ZIP-beolvasás indul…";}
      if(typeof logLine==="function")logLine(p.name+" GTFS: adatfolyamos ZIP-olvasás indul ("+(Number(file.size||0)/1048576).toFixed(1)+" MB).");
      updateStatus();await yieldForPaint();
      if(!window.attilaStreamZipText)throw new Error("A fflate ZIP-motor nem töltődött be. Ellenőrizd az internetkapcsolatot, majd frissítsd az oldalt.");
      const text=await window.attilaStreamZipText(file,"stops.txt",(n)=>{if(progress)progress.textContent=p.name+" GTFS: stops.txt kibontása · "+(n/1048576).toFixed(1)+" MB";});
      if(!text)throw new Error("stops.txt hiányzik a ZIP-ből. Ellenőrizd, hogy valódi GTFS ZIP-et választottál-e ki.");
      if(progress)progress.textContent=p.name+" GTFS: megállósorok feldolgozása…";
      await yieldForPaint();
      const rows=parseCsv(text);const stops=[];
      for(let i=0;i<rows.length;i++){const st=stopFromRow(rows[i]);if(st)stops.push(st);if(i&&i%6000===0)await yieldForPaint();}
      if(!stops.length)throw new Error("A stops.txt beolvasható, de nincs benne használható koordinátás megálló.");
      p.stops=stops;p.loaded=true;p.blob=file;p.zip=null;p.zipPromise=null;p.scheduleCache.clear();p.tripMap=null;p.routeMap=null;p.stopTimesText=null;p.stopTimesPromise=null;p.key=key;
      updateStatus();renderNearest();runSearch();
      if(progress)progress.innerHTML="<b>"+p.name+" GTFS SIKERES.</b><br>Megálló: "+stops.length.toLocaleString("hu-HU")+" · ZIP: "+(Number(file.size||0)/1048576).toFixed(1)+" MB · a menetrendi fájlok külön, csak igény esetén nyílnak meg.";
      if(typeof logLine==="function")logLine(p.name+" GTFS OK: "+stops.length.toLocaleString("hu-HU")+" megálló. Teljes ZIP nincs kibontva a RAM-ban.");
      try{window.dispatchEvent(new CustomEvent("attila:gtfs-updated",{detail:{provider:key,count:stops.length}}));}catch(e){}
      return true;
    }catch(e){p.loaded=false;p.stops=[];p.zip=null;updateStatus();if(progress){progress.classList.add("active");progress.textContent=p.name+" GTFS HIBA: "+(e?.message||String(e));}if(typeof logLine==="function")logLine(p.name+" GTFS HIBA: "+(e?.message||e));return false;}
  }
  function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[m]));}
  function fmtDist(d){return Number.isFinite(d)?(d>=1000?(d/1000).toLocaleString("hu-HU",{minimumFractionDigits:2,maximumFractionDigits:2})+" km":Math.round(d).toLocaleString("hu-HU")+" m"):"NINCS ADAT";}
  function rowHTML(p,s,dist,rank){const n=Number.isFinite(rank)?'<span style="display:inline-flex;align-items:center;justify-content:center;min-width:23px;height:23px;border-radius:50%;background:#263d4c;color:#fff;font-weight:900;margin-right:5px">'+rank+'</span>':'';if(p===commonProviders.MAV){return '<div style="padding:7px 5px;border-top:1px solid rgba(128,128,128,.25)">'+n+'<b>'+escapeHtml(s.name||"NINCS ADAT")+'</b><br><span class="small">GTFS: '+escapeHtml(s.id||"NINCS ADAT")+' · <b>'+fmtDist(dist)+'</b> légvonalban</span><br><button type="button" class="commonStopDepartBtn" data-provider="'+p.key+'" data-stop="'+escapeHtml(s.id)+'" style="margin-top:5px;padding:6px 9px">MENETREND / ÉLŐ ADAT</button></div>';}const code=s.code?" | stop_code: "+escapeHtml(s.code):"";return '<div style="padding:8px 6px;border-top:1px solid rgba(128,128,128,.25)">'+n+p.icon+' <b>'+escapeHtml(p.name)+" — "+escapeHtml(s.name||"NINCS ADAT")+'</b><br><span class="small">GTFS: '+escapeHtml(s.id||"NINCS ADAT")+code+' • <b>'+fmtDist(dist)+'</b> légvonalban</span><br><button type="button" class="commonStopDepartBtn" data-provider="'+p.key+'" data-stop="'+escapeHtml(s.id)+'" style="margin-top:6px;padding:7px 10px">INDULÁSOK + JÁRMŰADATOK</button></div>';}
  function renderNearest(){const el=document.getElementById("userNearestStops");if(!el)return;const g=gps();if(!g){el.textContent="GPS-helyzet szükséges.";return;}const out=[];for(const key of ["BKV","VOLAN","MAV"]){const p=commonProviders[key];p.key=key;if(!p.loaded||!p.stops.length){out.push('<section style="padding:9px 0;border-top:1px solid rgba(128,128,128,.25)"><b>'+p.icon+' '+p.name+' — NINCS ADAT</b><div class="small">Ehhez a szolgáltatóhoz még nincs betöltve használható, koordinátás megállólista.</div></section>');continue;}const seen=new Set();const ranked=p.stops.map(s=>({s,d:haversineM(g.lat,g.lon,s.lat,s.lon)})).filter(x=>Number.isFinite(x.d)&&Number.isFinite(x.s.lat)&&Number.isFinite(x.s.lon)&&Math.abs(x.s.lat)<=90&&Math.abs(x.s.lon)<=180).sort((a,b)=>a.d-b.d).filter(x=>{const k=String(x.s.id||"")+"|"+x.s.lat+"|"+x.s.lon;if(seen.has(k))return false;seen.add(k);return true;}).slice(0,key==="MAV"?5:10);out.push('<section style="margin-top:9px;border:1px solid rgba(128,128,128,.28);border-radius:9px;padding:7px"><div style="font-weight:900;padding:3px 0 6px">'+p.icon+' '+p.name+' — '+(key==="MAV"?"5":"10")+' LEGKÖZELEBBI MEGÁLLÓ</div>'+(ranked.length?ranked.map((x,i)=>rowHTML(p,x.s,x.d,i+1)).join(''):'<div class="small">NINCS ADAT – nincs koordinátás megálló.</div>')+'</section>');}el.innerHTML=out.join("");}
  function runSearch(){const input=String(document.getElementById("commonStopSearch")?.value||"").trim().toUpperCase(),q=norm(input),el=document.getElementById("commonStopResults");if(!el)return;if(!q){el.innerHTML='<div class="small">Írj be megállónevet, GTFS stop_id-t vagy stop_code-ot.</div>';return;}const prefixMatch=input.replace(/\s+/g,"").match(/^(?:FCS|CSF|F|CS)(\d+)$/),aliasDigits=prefixMatch?prefixMatch[1]:"",terms=q.split(" ").filter(Boolean),g=gps(),hits=[];for(const key of ["BKV","VOLAN","MAV"]){const p=commonProviders[key];p.key=key;if(!p.loaded)continue;for(const s of p.stops){const base=String(s.name||"")+" "+String(s.id||"")+" "+String(s.code||""),hay=norm(base);let aliasHay="";if(aliasDigits){const idCode=String(s.id||"")+" "+String(s.code||""),digits=idCode.replace(/\D/g,"");if(digits.endsWith(aliasDigits))aliasHay=" f"+aliasDigits+" fcs"+aliasDigits+" cs"+aliasDigits+" csf"+aliasDigits+" "+aliasDigits;}if(terms.every(t=>(hay+aliasHay).includes(t))){const d=g?haversineM(g.lat,g.lon,s.lat,s.lon):NaN;hits.push({p,s,d});}}}hits.sort((a,b)=>(Number.isFinite(a.d)?a.d:Infinity)-(Number.isFinite(b.d)?b.d:Infinity));const shown=hits.slice(0,50);if(!shown.length){el.innerHTML='<div class="small">NINCS ADAT – nincs ilyen találat a jelenleg betöltött GTFS-adatokban. Ellenőrizd, hogy mindhárom GTFS be van-e töltve.</div>';return;}el.innerHTML='<div class="small" style="margin-bottom:5px">Találatok: '+hits.length.toLocaleString("hu-HU")+' (első 50) · prefixek: F / FCS / CS / CSF; azonos számsor több szolgáltatónál is megjelenhet</div>'+shown.map(x=>rowHTML(x.p,x.s,x.d)).join("");}
  function timeSeconds(t){const m=String(t||"").match(/^(\d+):(\d{2}):(\d{2})$/);return m?Number(m[1])*3600+Number(m[2])*60+Number(m[3]):NaN;}
  function timeLabel(t){const n=timeSeconds(t);if(!Number.isFinite(n))return escapeHtml(t||"NINCS ADAT");return String(Math.floor(n/3600)%24).padStart(2,"0")+":"+String(Math.floor(n%3600/60)).padStart(2,"0");}
  async function zipText(providerOrZip,name){
    if(!providerOrZip)return null;
    // FIX32 iPhone: a ZIP teljes memóriába bontása helyett csak a kért fájlt olvassuk ki.
    if(providerOrZip&&typeof providerOrZip==="object"&&("blob" in providerOrZip||"loaded" in providerOrZip)){
      const blob=providerOrZip.blob||(providerOrZip.key==="BKV"?window.__ATTILA_BKK_GTFS_BLOB__:null);
      if(blob&&typeof window.attilaStreamZipText==="function")return await window.attilaStreamZipText(blob,name);
      if(providerOrZip.key==="BKV"&&window.__ATTILA_BKK_GTFS_BLOB__&&typeof window.attilaStreamZipText==="function")return await window.attilaStreamZipText(window.__ATTILA_BKK_GTFS_BLOB__,name);
      const z=await getProviderZip(providerOrZip);if(!z)return null;const f=z.file(name)||Object.values(z.files).find(x=>!x.dir&&x.name.toLowerCase().endsWith("/"+name.toLowerCase()));return f?await f.async("text"):null;
    }
    let f=providerOrZip.file(name);if(!f&&providerOrZip.files)f=Object.values(providerOrZip.files).find(x=>!x.dir&&x.name.toLowerCase().endsWith("/"+name.toLowerCase()));
    return f?await f.async("text"):null;
  }
  function csvLine(line){const out=[];let v="",q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){out.push(v);v="";}else v+=c;}out.push(v);return out;}
  function csvHeaders(line){return csvLine(String(line||"").replace(/^\uFEFF/,"")).map(x=>x.trim());}
  async function loadTripAndRouteMaps(p,wantedTrips){const [tr,rr]=await Promise.all([zipText(p,"trips.txt"),p.routeMap?Promise.resolve(null):zipText(p,"routes.txt")]);if(!tr)throw new Error("A GTFS ZIP-ből hiányzik a trips.txt; menetrendi járatazonosító nem oldható fel.");if(!p.tripMap)p.tripMap=new Map();const thEnd=tr.indexOf("\n"),th=csvHeaders(thEnd>=0?tr.slice(0,thEnd):tr),ti={trip:th.indexOf("trip_id"),route:th.indexOf("route_id"),head:th.indexOf("trip_headsign"),service:th.indexOf("service_id")};if(ti.trip<0||ti.route<0)throw new Error("A trips.txt szükséges oszlopai hiányoznak.");const wanted=new Set(wantedTrips);let pos=thEnd+1,scanned=0;while(pos>0&&pos<tr.length){const e=tr.indexOf("\n",pos),line=tr.slice(pos,e<0?tr.length:e).replace(/\r$/,"");if(line){const c=csvLine(line),id=c[ti.trip];if(wanted.has(id))p.tripMap.set(id,{routeId:c[ti.route]||"",headsign:ti.head>=0?(c[ti.head]||""):"",serviceId:ti.service>=0?(c[ti.service]||""):""});}scanned++;if(scanned%12000===0)await new Promise(resolve=>setTimeout(resolve,0));if(e<0)break;pos=e+1;}if(rr){const re=rr.indexOf("\n"),rh=csvHeaders(re>=0?rr.slice(0,re):rr),ri={id:rh.indexOf("route_id"),short:rh.indexOf("route_short_name"),long:rh.indexOf("route_long_name"),type:rh.indexOf("route_type")};const routes=new Map();let rp=re+1;while(rp>0&&rp<rr.length){const e=rr.indexOf("\n",rp),line=rr.slice(rp,e<0?rr.length:e).replace(/\r$/,"");if(line){const c=csvLine(line),id=c[ri.id];if(id)routes.set(id,{short:ri.short>=0?(c[ri.short]||""):"",long:ri.long>=0?(c[ri.long]||""):"",type:ri.type>=0?(c[ri.type]||""):""});}if(e<0)break;rp=e+1;}p.routeMap=routes;}return p.tripMap;}
  async function activeServiceIds(p){const [calText,excText]=await Promise.all([zipText(p,"calendar.txt"),zipText(p,"calendar_dates.txt")]);if(!calText&&!excText)throw new Error("A GTFS-ből hiányzik a calendar.txt és a calendar_dates.txt is; nem ellenőrizhető, hogy a járat ma közlekedik-e.");const d=new Date(),date=String(d.getFullYear())+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0"),weekday=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][d.getDay()],active=new Set();if(calText){for(const r of parseCsv(calText)){const start=String(r.start_date||""),end=String(r.end_date||"");if(start<=date&&date<=end&&String(r[weekday]||"")==="1"&&r.service_id)active.add(String(r.service_id));}}if(excText){for(const r of parseCsv(excText)){if(String(r.date||"")!==date||!r.service_id)continue;if(String(r.exception_type)==="1")active.add(String(r.service_id));else if(String(r.exception_type)==="2")active.delete(String(r.service_id));}}return active;}
  async function getDepartures(p,s){
    const nowMs=Date.now(),now=new Date(),nowSec=now.getHours()*3600+now.getMinutes()*60;
    const cached=p.scheduleCache.get(String(s.id));
    if(cached&&nowMs-cached.at<60000)return cached.rows.filter(d=>timeSeconds(d.departure)>=nowSec-60).slice(0,30);
    const targetIds=new Set([String(s.id)]);
    if(s.parentId)for(const x of p.stops)if(String(x.parentId||"")===String(s.parentId))targetIds.add(String(x.id));
    for(const x of p.stops)if(String(x.parentId||"")===String(s.id))targetIds.add(String(x.id));
    const stopNames=new Map(p.stops.map(x=>[String(x.id),String(x.name||"")]));
    let matched=[];
    if(p.blob&&typeof window.attilaScanZipCsvRows==="function"){
      const rows=await window.attilaScanZipCsvRows(p.blob,"stop_times.txt",r=>targetIds.has(String(r.stop_id||"")));
      matched=rows.map(r=>({tripId:String(r.trip_id||""),seq:String(r.stop_sequence||""),departure:String(r.departure_time||r.arrival_time||""),arrival:String(r.arrival_time||""),boardingStopId:String(r.stop_id||""),boardingStopName:stopNames.get(String(r.stop_id||""))||s.name||""})).filter(x=>x.tripId&&Number.isFinite(timeSeconds(x.departure)));
    }else{
      // Régi, nem Blob-alapú forrásnál kompatibilis tartalék útvonal.
      if(!p.stopTimesText){if(!p.stopTimesPromise){p.stopTimesPromise=zipText(p,"stop_times.txt").then(t=>{if(!t)throw new Error("A GTFS ZIP-ből hiányzik a stop_times.txt.");p.stopTimesText=t;return t;}).finally(()=>{p.stopTimesPromise=null;});}await p.stopTimesPromise;}
      const stopTimes=p.stopTimesText,firstEnd=stopTimes.indexOf("\n"),heads=csvHeaders(firstEnd>=0?stopTimes.slice(0,firstEnd):stopTimes),idx={trip:heads.indexOf("trip_id"),stop:heads.indexOf("stop_id"),seq:heads.indexOf("stop_sequence"),arr:heads.indexOf("arrival_time"),dep:heads.indexOf("departure_time")};
      if(idx.trip<0||idx.stop<0||idx.dep<0)throw new Error("stop_times.txt fejlécből hiányzik a trip_id, stop_id vagy departure_time.");
      let pos=firstEnd+1,scanned=0;while(pos>0&&pos<stopTimes.length){const e=stopTimes.indexOf("\n",pos),line=stopTimes.slice(pos,e<0?stopTimes.length:e).replace(/\r$/,"" );if(line){const c=csvLine(line),sid=String(c[idx.stop]||"");if(targetIds.has(sid)){const dep=String(c[idx.dep]||((idx.arr>=0)?c[idx.arr]:"")||"");if(Number.isFinite(timeSeconds(dep)))matched.push({tripId:String(c[idx.trip]||""),seq:idx.seq>=0?String(c[idx.seq]||""):"",departure:dep,arrival:idx.arr>=0?String(c[idx.arr]||""):"",boardingStopId:sid,boardingStopName:stopNames.get(sid)||s.name||""});}}scanned++;if(scanned%8000===0)await new Promise(resolve=>setTimeout(resolve,0));if(e<0)break;pos=e+1;}
    }
    const wanted=new Set(matched.map(x=>x.tripId).filter(Boolean));
    if(!matched.length){p.scheduleCache.set(String(s.id),{at:nowMs,rows:[]});return[];}
    await loadTripAndRouteMaps(p,wanted);const active=await activeServiceIds(p);
    const expanded=matched.map(x=>{const trip=p.tripMap.get(x.tripId)||{},route=(p.routeMap||new Map()).get(String(trip.routeId||""))||{};return{...x,routeId:String(trip.routeId||""),serviceId:String(trip.serviceId||""),headsign:trip.headsign||"",routeShort:route.short||"",routeLong:route.long||""};});
    const nowAndLater=expanded.filter(x=>timeSeconds(x.departure)>=nowSec-60);
    const activeToday=nowAndLater.filter(x=>active.has(x.serviceId));
    if(nowAndLater.length&&!activeToday.length){const today=new Date().toLocaleDateString("hu-HU");throw new Error("A stop_times.txt tartalmaz ehhez a megállóhoz indulási időket, de a GTFS naptára szerint ezekhez ma ("+today+") nincs aktív járat. Ez lehet lejárt/eltérő dátumú GTFS vagy eltérő service_id; nem jelölöm ezeket mai indulásként.");}
    const result=activeToday.sort((a,b)=>timeSeconds(a.departure)-timeSeconds(b.departure));
    p.scheduleCache.set(String(s.id),{at:nowMs,rows:result});return result.slice(0,30);
  }
  function canonicalTripId(value){
    const raw=String(value??"").trim();
    if(!raw)return "";
    return raw.toLowerCase().replace(/\.+$/, "");
  }
  function exactTripMatch(a,b){
    // Az azonosító végéről levágott, kettőspont utáni rész nem bizonyít egyezést:
    // ettől különböző MÁV/VOLÁN járatok tévesen ugyanahhoz a járműhöz kapcsolódhatnak.
    const aa=canonicalTripId(a),bb=canonicalTripId(b);
    return !!aa&&!!bb&&aa===bb;
  }
  function uniqueTripMatch(candidate, target, sameProviderCandidates){
    const a=String(candidate??"").trim().toLowerCase(),b=String(target??"").trim().toLowerCase();
    if(!a||!b)return false;
    if(a===b)return true;
    const ca=canonicalTripId(a).split(":").pop(),cb=canonicalTripId(b).split(":").pop();
    if(!ca||ca!==cb)return false;
    const matches=(sameProviderCandidates||[]).filter(x=>{
      const id=String(x?.trip?.gtfsId??x?.trip??x?.tripId??x?.trip_id??"").trim().toLowerCase();
      return id&&canonicalTripId(id).split(":").pop()===cb;
    });
    return matches.length===1;
  }
  function normalizeMavVehicle(v){
    const raw=v?.nextStop?.arrivalDelay;
    const delay=raw===null||raw===undefined||raw===""?null:Number(raw);
    const label=String(v?.label||"").trim()||null;
    const trip=v?.trip||{};
    const trainNo=String(trip?.domesticResTrainNumber||"").trim()||null;
    const tripId=String(trip?.gtfsId||"").trim()||null;
    const vehicleId=String(v?.vehicleId||"").trim()||null;
    const lat=Number(v?.lat),lon=Number(v?.lon),speed=Number(v?.speed);
    const updated=v?.lastUpdated===null||v?.lastUpdated===undefined||v?.lastUpdated===""?null:Number(v.lastUpdated);
    return {provider:"MÁV",routeShortName:trainNo||label,routeId:null,
      licensePlate:null,label,vehicleId,nearestStop:null,stopName:null,
      delayText:Number.isFinite(delay)?(delay<0?"SIETÉS "+Math.abs(delay)+" mp":delay>0?"KÉSÉS +"+delay+" mp":"PONTOS 0 mp"):null,
      delaySeconds:Number.isFinite(delay)?delay:null,vehicleType:null,lowFloor:null,forgalmi:null,
      tripId,lat:Number.isFinite(lat)&&lat>=-90&&lat<=90?lat:null,
      lon:Number.isFinite(lon)&&lon>=-180&&lon<=180?lon:null,
      speed:Number.isFinite(speed)&&speed>=0?speed:null,
      heading:Number.isFinite(Number(v?.heading))?Number(v.heading):null,
      lastUpdated:Number.isFinite(updated)?updated:null,
      realtimeSource:"MÁVPlusz / EMMA"};
  }
  function matchingVehicles(p,s,dep){
    if(!dep?.tripId)return[];
    if(p===commonProviders.BKV){
      const vs=Array.isArray(vehicleData)?vehicleData:[];
      return vs.filter(v=>{
        if(String(v?.provider||'BKK').toUpperCase()!=='BKK') return false;
        const rt=String(v?.routeShortName||v?.routeId||'').trim().toUpperCase();
        const ty=String(v?.vehicleType||'').toLowerCase();
        if(/^(S|Z|G|IC|EC|EN|RJ|RE|IR|R|EX)\s*\d/i.test(rt)||/(motorvonat|stadler|kiss|vas[uú]t|emeletes)/i.test(ty)) return false;
        return exactTripMatch(v.tripId||v.trip_id,dep.tripId);
      }).slice(0,8);
    }
    const rows=Array.isArray(winRealtimeRows)?winRealtimeRows:[];
    const providerName=p===commonProviders.VOLAN?"VOLÁN":"MÁV";
    // Először szolgáltató szerint szűrünk, majd csak teljes vagy egyértelmű trip-egyezést fogadunk el.
    const sameProviderRows=rows.filter(r=>r.provider===providerName);
    const winMatches=sameProviderRows.filter(r=>uniqueTripMatch(r.trip,dep.tripId,sameProviderRows)).map(r=>({
      provider:r.provider,routeShortName:r.route||null,licensePlate:r.plate||null,label:r.label||null,
      vehicleId:r.vehicleId||null,nearestStop:null,stopName:r.stop||null,delayText:null,delaySeconds:null,
      vehicleType:r.vehicleType||null,lowFloor:r.lowFloor,forgalmi:r.forgalmi||null,tripId:r.trip||null,
      realtimeSource:"WinMenetrend"}));
    if(p===commonProviders.MAV){
      const mav=Array.isArray(window.ATTIlaMavVehicles)?window.ATTIlaMavVehicles:[];
      const mavMatches=mav.filter(v=>uniqueTripMatch(v?.trip?.gtfsId,dep.tripId,mav)).map(normalizeMavVehicle);
      return [...mavMatches,...winMatches].slice(0,8);
    }
    return winMatches.slice(0,8);
  }
  function vehicleHtml(v){const vals=[['JÁRAT',v.routeShortName||v.routeId],['JÁRMŰ',v.licensePlate||v.label||v.vehicleId],['MEGÁLLÓ',v.nearestStop?.name||v.stopName],['ELTÉRÉS',v.delayText||v.delaySeconds],['JÁRMŰTÍPUS',v.vehicleType],['ALACSONYPADLÓS',v.lowFloor===true?'IGEN':v.lowFloor===false?'NEM':v.lowFloor],['FORGALMI',v.forgalmi],['TRIP',v.tripId],['GPS',Number.isFinite(v.lat)&&Number.isFinite(v.lon)?v.lat.toFixed(6)+', '+v.lon.toFixed(6):null],['ÉLŐ FORRÁS',v.realtimeSource]];return '<div style="margin:6px 0;padding:8px;border-left:3px solid #2787b9;background:rgba(90,140,170,.10)">'+vals.map(([k,val])=>'<div><b>'+escapeHtml(k)+':</b> '+escapeHtml(val===undefined||val===null||val===""?"NINCS ADAT":String(val))+'</div>').join('')+'</div>';}
  async function showDepartures(key,stopId){const p=commonProviders[key],box=document.getElementById("commonStopDepartures");if(!p||!box)return;const s=p.stops.find(x=>String(x.id)===String(stopId));if(!s)return;p.key=key;box.innerHTML='<section style="border:1px solid #426070;border-radius:10px;padding:12px"><b>'+p.icon+' '+escapeHtml(p.name)+' — '+escapeHtml(s.name)+'</b><div class="small" style="margin-top:6px">GTFS: '+escapeHtml(s.id)+' • Menetrendi indulások betöltése…</div></section>';try{if(!p.zip&&key==="BKV")p.zip=window.__ATTILA_BKK_GTFS_ZIP__||null;if(!p.zip&&!p.blob)throw new Error("Ehhez a szolgáltatóhoz nincs betöltött GTFS ZIP.");const deps=await getDepartures(p,s);if(key==="MAV"&&typeof window.loadMavRealtime==="function"){try{await window.loadMavRealtime();}catch(e){if(typeof logLine==="function")logLine("MÁV élő adat frissítése nem sikerült: "+(e?.message||e));}}if(!deps.length){box.innerHTML='<section style="border:1px solid #426070;border-radius:10px;padding:12px"><b>'+p.icon+' '+escapeHtml(p.name)+' — '+escapeHtml(s.name)+'</b><p class="small">NINCS MEGJELENÍTHETŐ INDULÁS. A keresés megállót talált, de ez még nem bizonyítja, hogy az indulási fájl és a mai közlekedési naptár is megfelelő. Ellenőrizendő: stop_times.txt, trips.txt, routes.txt, calendar.txt / calendar_dates.txt, stop_id egyezés és mai service_id.</p><p class="small">GTFS stop_id: '+escapeHtml(s.id)+' · szolgáltató: '+escapeHtml(p.name)+' · dátum: '+new Date().toLocaleDateString('hu-HU')+'. A program nem helyettesíti ezt kitalált indulással.</p><button type="button" id="closeCommonDepartures">BEZÁRÁS</button></section>';return;}const now=new Date(),date=now.toLocaleDateString("hu-HU");let html='<section style="border:1px solid #426070;border-radius:10px;padding:12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><b>'+p.icon+' '+escapeHtml(p.name)+' — '+escapeHtml(s.name)+'</b><button type="button" id="closeCommonDepartures">BEZÁRÁS</button></div><div class="small" style="margin:5px 0 8px">GTFS stop_id: '+escapeHtml(s.id)+' • '+date+' • MENETRENDI időpontok (nem automatikusan élő adatok)</div>';for(const d of deps){const route=d.routeShort||d.routeLong||d.routeId||"JÁRATAZONOSÍTÓ NINCS ADAT";const live=matchingVehicles(p,s,d);html+='<div style="border-top:1px solid rgba(128,128,128,.25);padding:8px 0"><div style="font-size:1.05em;font-weight:900">'+timeLabel(d.departure)+' — '+escapeHtml(route)+'</div><div class="small">Célállomás: '+escapeHtml(d.headsign||"NINCS ADAT")+' • trip_id: '+escapeHtml(d.tripId||"NINCS ADAT")+'</div>';if(live.length){html+='<div style="margin-top:5px;font-weight:800;color:#39b7ff">EGYEZŐ ÉLŐ JÁRMŰADAT – szolgáltató szerint ellenőrizve</div>'+live.map(vehicleHtml).join("");}else if(p===commonProviders.BKV){html+='<div class="small" style="margin-top:4px">Ehhez az induláshoz nem találtam biztosan illeszthető élő járműadatot; a megjelenített időpont menetrendi adat.</div>';}else if(p===commonProviders.MAV){const st=document.getElementById("attiMavRealtimeStatus")?.textContent||"MÁVPlusz állapot: NINCS ADAT";html+='<div class="small" style="margin-top:4px">MÁV élő forrás ellenőrzése: '+escapeHtml(st)+'. Ehhez a GTFS trip_id-hoz nem találtam teljes azonosítóval igazolható élő egyezést; az időpont továbbra is menetrendi adat.</div>';}else{const liveCount=(Array.isArray(winRealtimeRows)?winRealtimeRows:[]).filter(r=>r.provider==="VOLÁN").length;html+='<div class="small" style="margin-top:4px">VOLÁN valós idejű rekordok a WinMenetrendből: '+liveCount+'. Ehhez a teljes GTFS trip_id-hoz nincs megbízható élő egyezés; a fenti időpont menetrendi adat.</div>';}html+='</div>';}html+='<div class="small" style="margin-top:8px">Legfeljebb 30 következő menetrendi indulás. A késés/valós indulás csak megbízható realtime egyezés esetén jelezhető.</div></section>';box.innerHTML=html;}catch(e){box.innerHTML='<section style="border:1px solid #9b6438;border-radius:10px;padding:12px"><b>'+p.icon+' '+escapeHtml(p.name)+' — '+escapeHtml(s.name)+'</b><p class="small">MENETREND NEM ELÉRHETŐ: '+escapeHtml(e.message||e)+'</p><p class="small">Ellenőrizd, hogy a feltöltött GTFS ZIP tartalmazza-e a stops.txt, trips.txt, routes.txt és stop_times.txt fájlokat.</p><button type="button" id="closeCommonDepartures">BEZÁRÁS</button></section>';}}
  window.__ATTILA_COMMON_PROVIDERS=commonProviders;window.__ATTILA_COMMON_API={providers:commonProviders,readText:async function(key,name){const p=commonProviders[key];if(!p)return null;if(key==="BKV"&&window.__ATTILA_BKK_GTFS_BLOB__)p.blob=window.__ATTILA_BKK_GTFS_BLOB__;return await zipText(p,name);},findStop:function(key,q){const p=commonProviders[key],raw=String(q||"").trim();if(!p||!raw)return null;const low=raw.toLowerCase();let found=p.stops.find(x=>String(x.id||"").toLowerCase()===low||String(x.code||"").toLowerCase()===low);if(found)return found;if(key==="VOLAN"){const noPrefix=low.replace(/^volan[_:-]?/,"");const candidates=p.stops.filter(x=>{const id=String(x.id||"").toLowerCase();return id===("volan_"+noPrefix)||id.endsWith("_"+noPrefix)||String(x.code||"").toLowerCase()===noPrefix;});if(candidates.length===1)return candidates[0];}return null;},getDepartures:async function(key,stop){const p=commonProviders[key];if(!p||!p.loaded)throw new Error("A szolgáltató GTFS-e nincs betöltve.");if(key==="BKV"&&window.__ATTILA_BKK_GTFS_BLOB__)p.blob=window.__ATTILA_BKK_GTFS_BLOB__;return await getDepartures(p,stop);}};window.loadCommonTransitProvider=loadProvider;window.commonTransitStopSearch=runSearch;window.commonTransitNearest=renderNearest;
  document.addEventListener("click",e=>{const b=e.target.closest?.(".commonStopDepartBtn");if(b){e.preventDefault();e.stopPropagation();showDepartures(b.dataset.provider,b.dataset.stop);return;}if(e.target.id==="closeCommonDepartures"){const box=document.getElementById("commonStopDepartures");if(box)box.innerHTML="";}});
  document.addEventListener("DOMContentLoaded",()=>{const vf=document.getElementById("volanGtfsFile"),mf=document.getElementById("mavGtfsFile");vf?.addEventListener("change",e=>loadProvider(e.target.files?.[0],"VOLAN"));mf?.addEventListener("change",e=>loadProvider(e.target.files?.[0],"MAV"));document.getElementById("commonStopSearchBtn")?.addEventListener("click",runSearch);document.getElementById("commonStopSearch")?.addEventListener("input",()=>{clearTimeout(window.__commonStopTimer);window.__commonStopTimer=setTimeout(runSearch,180);});syncBkk();setInterval(syncBkk,3000);});
})();
</script>


<script>
/* FIX41 – IPHONE PDF OLVASÓ + LETÖLTÉS, REKURZÍV GITHUB-LISTA */
(function(){
  "use strict";
  const GH_OWNER="attila137142-coder", GH_REPO="Attila-Obuda-118", GH_BRANCH="main", GH_ROOT="KOZOS_TARHELY";
  const apiBase="https://api.github.com/repos/"+GH_OWNER+"/"+GH_REPO+"/contents/";
  const $=id=>document.getElementById(id);
  const esc=v=>String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
  function status(t){const e=$("githubPdfStatus");if(e)e.textContent=t;}
  async function listDir(path){
    const u=apiBase+path.split("/").map(encodeURIComponent).join("/")+"?ref="+encodeURIComponent(GH_BRANCH);
    const r=await fetch(u,{cache:"no-store",headers:{"Accept":"application/vnd.github+json"}});
    if(r.status===404)return null;
    if(!r.ok)throw new Error("GitHub HTTP "+r.status);
    const data=await r.json();return Array.isArray(data)?data:[];
  }
  async function collect(path,rows,depth){
    if(depth>8)return;
    const entries=await listDir(path); if(entries===null)return;
    for(const x of entries){
      if(x.type==="file" && /\.pdf$/i.test(x.name)){
        rows.push({name:x.name,size:x.size||0,url:x.download_url||x.html_url,path:x.path,category:path===GH_ROOT?"KOZOS_TARHELY (gyökér)":path.slice(GH_ROOT.length+1).replace(/\//g," / ")});
      } else if(x.type==="dir") await collect(x.path,rows,depth+1);
    }
  }
  function ensureReader(){
    if($("githubPdfReaderOverlay"))return;
    const wrap=document.createElement("div");
    wrap.id="githubPdfReaderOverlay";
    wrap.style.cssText="display:none;position:fixed;inset:0;z-index:2147483000;background:#071018;color:#fff;padding:8px;box-sizing:border-box;";
    wrap.innerHTML="<div style='height:100%;display:flex;flex-direction:column;gap:7px;max-width:1100px;margin:auto'><div style='display:flex;align-items:center;gap:8px;flex-wrap:wrap'><strong id='githubPdfReaderTitle' style='flex:1;min-width:130px;overflow-wrap:anywhere'>PDF OLVASÓ</strong><button id='githubPdfReaderOpenDirect' type='button' style='padding:9px 12px;font-weight:700'>KÖZVETLEN PDF</button><button id='githubPdfReaderClose' type='button' style='padding:9px 12px;font-weight:800'>✕ BEZÁRÁS</button></div><div id='githubPdfReaderHint' style='font-size:13px;color:#c7d4df'>A PDF betöltése folyamatban… Ha nem jelenik meg, válaszd a KÖZVETLEN PDF lehetőséget.</div><iframe id='githubPdfReaderFrame' title='PDF olvasó' style='flex:1;min-height:0;width:100%;border:1px solid #465867;border-radius:7px;background:#fff' referrerpolicy='no-referrer' allow='fullscreen'></iframe></div>";
    document.body.appendChild(wrap);
    $("githubPdfReaderClose").addEventListener("click",closeReader);
    wrap.addEventListener("click",e=>{if(e.target===wrap)closeReader()});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeReader()});
  }
  let activePdfUrl="";
  function closeReader(){const w=$("githubPdfReaderOverlay");if(w)w.style.display="none";const f=$("githubPdfReaderFrame");if(f)f.src="about:blank";document.body.style.overflow="";}
  function openReader(url,name){
    ensureReader();activePdfUrl=url;
    $("githubPdfReaderTitle").textContent=name||"PDF OLVASÓ";
    $("githubPdfReaderHint").textContent="Közvetlen PDF-megjelenítés. Ha ezen a készüléken a beágyazott olvasó nem működik, koppints a KÖZVETLEN PDF gombra. A dokumentum internetkapcsolatot igényel.";
    $("githubPdfReaderOpenDirect").onclick=()=>{if(activePdfUrl)window.open(activePdfUrl,"_blank","noopener,noreferrer")};
    /* FIX25: a Google gview iframe gyakran elutasítja a beágyazást. A PDF-et közvetlenül, a GitHub nyers letöltési URL-jéről próbáljuk megjeleníteni. */
    const frame=$("githubPdfReaderFrame");
    frame.src="about:blank";
    frame.src=url;
    $("githubPdfReaderOverlay").style.display="block";
    document.body.style.overflow="hidden";
  }
  function render(rows){
    const el=$("githubPdfList");if(!el)return;
    if(!rows.length){el.innerHTML="<div class='small'>A KOZOS_TARHELY mappában még nem található PDF. Ha a mappa sem létezik, nyisd le a RÉSZLETES ÚTMUTATÓT, és hozd létre a KOZOS_TARHELY/MENETRENDEK/README.md fájlt. Csak nyilvános, nem érzékeny PDF-et helyezz ide.</div>";return;}
    rows.sort((a,b)=>a.category.localeCompare(b.category,"hu")||a.name.localeCompare(b.name,"hu"));
    let current="",html="";
    for(const x of rows){
      if(x.category!==current){current=x.category;html+="<div style='margin-top:10px;padding:7px 6px;background:#18242c;border-radius:7px;font-weight:800'>"+esc(current)+"</div>";}
      const safeUrl=esc(x.url);
      html+="<div style='padding:8px 6px;border-top:1px solid #263744;display:flex;gap:7px;align-items:center;justify-content:space-between;flex-wrap:wrap'><span style='flex:1;min-width:180px;overflow-wrap:anywhere'>📄 <b>"+esc(x.name)+"</b> <span class='small'>· "+(Number(x.size||0)/1024/1024).toFixed(2)+" MB</span></span><span style='display:flex;gap:6px;flex-wrap:wrap'><button type='button' data-pdf-read='"+safeUrl+"' data-pdf-name='"+esc(x.name)+"' style='padding:8px 11px;border:1px solid #2c8063;border-radius:8px;background:#14543f;color:#fff;font-weight:800'>📖 OLVASÁS</button><a href='"+safeUrl+"' target='_blank' rel='noopener noreferrer' style='display:inline-flex;align-items:center;justify-content:center;padding:8px 11px;border:1px solid #536b7a;border-radius:8px;background:#18242c;color:#fff;text-decoration:none'>⬇️ LETÖLTÉS</a></span></div>";
    }
    el.innerHTML=html;
    el.querySelectorAll("[data-pdf-read]").forEach(b=>b.addEventListener("click",()=>openReader(b.getAttribute("data-pdf-read"),b.getAttribute("data-pdf-name"))));
  }
  async function load(){
    const btn=$("loadGithubPdfLibraryBtn");if(btn)btn.disabled=true;status("GitHub közös tár keresése…");
    try{
      const root=await listDir(GH_ROOT);
      if(root===null){render([]);status("A KOZOS_TARHELY mappa még nincs létrehozva a GitHub main ágán.");return;}
      const all=[];await collect(GH_ROOT,all,0);render(all);
      status("GitHub közös tár: "+all.length+" PDF · frissítve: "+new Date().toLocaleString("hu-HU"));
    }catch(e){const el=$("githubPdfList");if(el)el.innerHTML="<div class='small'>KÖZÖS TÁR HIBA: "+esc(e.message||e)+". Ellenőrizd az internetkapcsolatot és a repository láthatóságát.</div>";status("GitHub közös tár hiba.");if(typeof logLine==="function")logLine("FIX40 GitHub PDF-tár HIBA: "+(e.message||e));}
    finally{if(btn)btn.disabled=false;}
  }
  document.addEventListener("DOMContentLoaded",()=>{$("loadGithubPdfLibraryBtn")?.addEventListener("click",load);load();});
  window.refreshGithubPdfLibrary=load;
})();
</script>

<script>
/* FIX27 – TARTÓS PDF + VOLÁN/MÁV GTFS TÁR
   - IndexedDB: kikapcsolás / újraindítás után is megmarad.
   - Közös JSON tár: több készülékről ugyanazok a PDF/GTFS URL-ek tölthetők.
   - Nincs adatgyártás: csak a ténylegesen kiválasztott vagy megadott fájl/URL kerül be.
*/
(function(){
  "use strict";
  const DB_NAME="attila_kozlekedes_library_v1";
  const DB_VER=1;
  let db=null;
  const $id=id=>document.getElementById(id);
  function status(t){const e=$id("pdfLibraryStatus");if(e)e.textContent=t;}
  function openDb(){
    return new Promise((resolve,reject)=>{
      if(db){resolve(db);return;}
      const r=indexedDB.open(DB_NAME,DB_VER);
      r.onupgradeneeded=()=>{
        const d=r.result;
        if(!d.objectStoreNames.contains("pdfs")) d.createObjectStore("pdfs",{keyPath:"id"});
        if(!d.objectStoreNames.contains("gtfs")) d.createObjectStore("gtfs",{keyPath:"provider"});
        if(!d.objectStoreNames.contains("meta")) d.createObjectStore("meta",{keyPath:"key"});
      };
      r.onsuccess=()=>{db=r.result;resolve(db)};
      r.onerror=()=>reject(r.error||new Error("IndexedDB HIBA"));
    });
  }
  function tx(store,mode){return db.transaction(store,mode).objectStore(store)}
  function put(store,obj){return new Promise((res,rej)=>{const r=tx(store,"readwrite").put(obj);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
  function getAll(store){return new Promise((res,rej)=>{const r=tx(store,"readonly").getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error)})}
  function clearStore(store){return new Promise((res,rej)=>{const r=tx(store,"readwrite").clear();r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
  function del(store,key){return new Promise((res,rej)=>{const r=tx(store,"readwrite").delete(key);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
  function fileId(name,size,lastModified){return String(name)+"|"+String(size)+"|"+String(lastModified||0)}
  function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
  function renderPdfList(rows){
    const el=$id("pdfList");if(!el)return;
    if(!rows.length){el.innerHTML="<div class='small'>NINCS BETÖLTÖTT PDF.</div>";return;}
    el.innerHTML=rows.map((x,i)=>"<div style='padding:7px 6px;border-top:1px solid #263744;display:flex;gap:6px;align-items:center;justify-content:space-between'><span>📄 <b>"+esc(x.name)+"</b><span class='small'> · "+(Number(x.size||0)/1024/1024).toFixed(2)+" MB</span></span><span style='display:flex;gap:5px'><button type='button' data-open-pdf='"+i+"'>MEGNYITÁS</button><button type='button' data-del-pdf='"+esc(x.id)+"'>TÖRLÉS</button></span></div>").join("");
    el.querySelectorAll("[data-open-pdf]").forEach(b=>b.onclick=async()=>{const all=await getAll("pdfs");const x=all[Number(b.dataset.openPdf)];if(!x?.blob)return;const u=URL.createObjectURL(x.blob);window.open(u,"_blank","noopener");setTimeout(()=>URL.revokeObjectURL(u),60000)});
    el.querySelectorAll("[data-del-pdf]").forEach(b=>b.onclick=async()=>{await del("pdfs",b.dataset.delPdf);await renderSavedPdfs()});
  }
  async function renderSavedPdfs(){const rows=await getAll("pdfs");rows.sort((a,b)=>String(a.name).localeCompare(String(b.name),"hu"));renderPdfList(rows);status("Tartós PDF-tár: "+rows.length+" / 30");}
  async function savePdfs(files){
    const current=await getAll("pdfs");
    const map=new Map(current.map(x=>[x.id,x]));
    for(const f of files){if(map.size>=30 && !map.has(fileId(f.name,f.size,f.lastModified)))continue;const id=fileId(f.name,f.size,f.lastModified);map.set(id,{id,name:f.name,size:f.size,lastModified:f.lastModified||0,type:f.type||"application/pdf",blob:f})}
    const items=[...map.values()].slice(0,30);await clearStore("pdfs");for(const x of items)await put("pdfs",x);await renderSavedPdfs();
  }
  async function getByKey(store,key){return new Promise((res,rej)=>{const r=tx(store,"readonly").get(key);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error)})}
  async function saveGtfs(file,provider){
    if(!file)throw new Error("Nincs kiválasztott GTFS ZIP.");
    if(!["BKK","VOLAN","MAV"].includes(provider))throw new Error("Ismeretlen szolgáltató.");
    if(Number(file.size||0)<22)throw new Error("A ZIP túl rövid vagy üres.");
    await put("gtfs",{provider,name:file.name||provider+".zip",size:file.size,lastModified:file.lastModified||0,savedAt:new Date().toISOString(),blob:file});
    status(provider+" GTFS tartósan elmentve: "+file.name+" · "+(file.size/1048576).toFixed(1)+" MB");
  }
  async function restoreGtfs(){
    const all=await getAll("gtfs"),restored=[];
    for(const x of all){
      try{
        let ok=false;
        if(x.provider==="BKK" && typeof window.loadBkkGtfs==="function") ok=await window.loadBkkGtfs(x.blob)!==false;
        else if(["VOLAN","MAV"].includes(x.provider)&&typeof window.loadCommonTransitProvider==="function") ok=await window.loadCommonTransitProvider(x.blob,x.provider)!==false;
        if(ok)restored.push(x.provider);else if(typeof logLine==="function")logLine(x.provider+" mentett GTFS visszatöltése nem igazolt.");
      }catch(e){if(typeof logLine==="function")logLine(x.provider+" mentett GTFS visszatöltési HIBA: "+e.message)}
    }
    if(all.length)status("Helyi GTFS-tár: "+restored.join(" + ")+" · "+restored.length+"/"+all.length sikeres betöltés");
  }
  async function blobToDataUrl(blob){return await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(blob)})}
  async function exportLibrary(){
    const pdfs=await getAll("pdfs"),gtfs=await getAll("gtfs");
    status("Export készítése...");
    const out={version:2,createdAt:new Date().toISOString(),pdfs:[],gtfs:[]};
    for(const x of pdfs)out.pdfs.push({name:x.name,size:x.size,type:x.type,data:await blobToDataUrl(x.blob)});
    for(const x of gtfs)out.gtfs.push({provider:x.provider,name:x.name,size:x.size,data:await blobToDataUrl(x.blob)});
    const blob=new Blob([JSON.stringify(out)],{type:"application/json"});const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download="ATTILA_KOZLEKEDES_KOZOS_TAR.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),30000);
    status("Tár exportálva: "+pdfs.length+" PDF + "+gtfs.length+" GTFS");
  }
  async function loadShared(){
    const url=$id("sharedLibraryUrl")?.value.trim();if(!url){status("NINCS ADAT – add meg a közös tár JSON URL-jét.");return}
    try{
      const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error("HTTP "+r.status);const data=await r.json();
      if(Array.isArray(data.pdfs)){for(const x of data.pdfs.slice(0,30)){if(!x?.data)continue;const b64=String(x.data);const blob=await (await fetch(b64)).blob();const f=new File([blob],x.name||"ismeretlen.pdf",{type:x.type||"application/pdf"});await savePdfs([f]);}}
      if(Array.isArray(data.gtfs)){for(const x of data.gtfs){if(!x?.data||!["BKK","VOLAN","MAV"].includes(String(x.provider||"")))continue;const blob=await (await fetch(x.data)).blob();const f=new File([blob],x.name||String(x.provider)+".zip",{type:"application/zip"});let ok=false;if(x.provider==="BKK"&&typeof window.loadBkkGtfs==="function")ok=await window.loadBkkGtfs(f)!==false;else if(typeof window.loadCommonTransitProvider==="function")ok=await window.loadCommonTransitProvider(f,String(x.provider))!==false;if(ok)await saveGtfs(f,String(x.provider));else if(typeof logLine==="function")logLine("Közös tár: "+x.provider+" GTFS betöltése nem sikerült, a helyi példány változatlan.");}}
      await renderSavedPdfs();status("Közös tár betöltve.");if(typeof logLine==="function")logLine("FIX27: közös tár betöltve több készülékhez használható módon.");
    }catch(e){status("Közös tár HIBA: "+e.message);if(typeof logLine==="function")logLine("FIX27 közös tár HIBA: "+e.message)}
  }
  async function cloudUpload(){
    const provider=$id("gtfsCloudProvider")?.value||"BKK",el=$id("gtfsCloudStatus");
    try{
      const local=await getByKey("gtfs",provider);if(!local?.blob)throw new Error("Ehhez a szolgáltatóhoz nincs sikeresen elmentett helyi GTFS. Előbb töltsd be és ellenőrizd a ZIP-et.");
      const key=$id("gtfsCloudKey")?.value||"";if(!key.trim())throw new Error("Írd be a felhő-hozzáférési kulcsot.");
      if(el)el.textContent=provider+" GTFS: biztonságos feltöltési engedély kérése…";
      const {upload}=await import("https://esm.sh/@vercel/blob/client@2.9.0");
      await upload("attila-gtfs/"+provider+".zip",local.blob,{access:"private",handleUploadUrl:"/api/gtfs-store",clientPayload:JSON.stringify({provider,adminKey:key}),multipart:true,allowOverwrite:true,addRandomSuffix:false});
      if(el)el.textContent=provider+" GTFS SIKERESEN FELTÖLTVE a közös, privát tárba. Másik készülékről a LETÖLTÉS gombbal kérhető.";
      if(typeof logLine==="function")logLine("Közös GTFS felhőtár: "+provider+" ZIP feltöltés OK ("+(local.size/1048576).toFixed(1)+" MB).");
    }catch(e){if(el)el.textContent="Felhőfeltöltési HIBA: "+(e?.message||e);if(typeof logLine==="function")logLine("GTFS felhőfeltöltési HIBA: "+(e?.message||e));}
  }
  async function cloudDownload(){
    const provider=$id("gtfsCloudProvider")?.value||"BKK",el=$id("gtfsCloudStatus");
    try{
      const key=$id("gtfsCloudKey")?.value||"";if(!key.trim())throw new Error("Írd be a felhő-hozzáférési kulcsot.");
      if(el)el.textContent=provider+" GTFS: privát felhőtárból letöltés…";
      const r=await fetch("/api/gtfs-download",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider,adminKey:key})});
      if(!r.ok){const data=await r.json().catch(()=>({}));throw new Error(data.error||("HTTP "+r.status));}
      const blob=await r.blob(),file=new File([blob],provider+".zip",{type:"application/zip"});
      if(el)el.textContent=provider+" GTFS letöltve ("+(blob.size/1048576).toFixed(1)+" MB), ellenőrzés és helyi mentés…";
      let ok=false;
      if(provider==="BKK"&&typeof window.loadBkkGtfs==="function")ok=await window.loadBkkGtfs(file)!==false;
      else if(typeof window.loadCommonTransitProvider==="function")ok=await window.loadCommonTransitProvider(file,provider)!==false;
      if(!ok)throw new Error("A ZIP megérkezett, de a GTFS betöltése nem sikerült; a korábbi helyi mentés nem lett felülírva.");
      await saveGtfs(file,provider);
      if(el)el.textContent=provider+" GTFS: sikeresen letöltve, ellenőrizve és ezen a készüléken is elmentve.";
    }catch(e){if(el)el.textContent="Felhőletöltési HIBA: "+(e?.message||e);if(typeof logLine==="function")logLine("GTFS felhőletöltési HIBA: "+(e?.message||e));}
  }
  async function clearLibrary(){if(!confirm("A helyi PDF- és VOLÁN/MÁV GTFS-tár törlődjön erről a készülékről?"))return;await clearStore("pdfs");await clearStore("gtfs");await renderSavedPdfs();status("Helyi tár törölve.")}
  document.addEventListener("DOMContentLoaded",async()=>{
    try{
      await openDb();
      const pi=$id("pdfInput");
      pi?.addEventListener("change",async e=>{const fs=[...e.target.files].filter(f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)).slice(0,30);await savePdfs(fs);e.target.value=""});
      $id("loadSharedLibraryBtn")?.addEventListener("click",loadShared);
      $id("exportLibraryBtn")?.addEventListener("click",exportLibrary);
      $id("clearLibraryBtn")?.addEventListener("click",clearLibrary);
      const bf=$id("bkkGtfsLocalFile");
      bf?.addEventListener("change",async e=>{const f=e.target.files?.[0];if(f){try{const ok=await window.loadBkkGtfs(f);if(ok===false)throw new Error("A BKK GTFS feldolgozása sikertelen.");if(typeof gtfsLoaded!=="undefined"&&!gtfsLoaded)throw new Error("A BKK GTFS betöltése nem igazolt.");await saveGtfs(f,"BKK");}catch(err){status("BKK GTFS helyi betöltési hiba: "+(err?.message||err));}finally{e.target.value="";}}});
      window.addEventListener("attila:gtfs-updated",async e=>{const provider=e.detail?.provider,p=window.__ATTILA_COMMON_PROVIDERS?.[provider];if(p?.blob&&["VOLAN","MAV"].includes(provider)){try{await saveGtfs(p.blob,provider);}catch(err){status(provider+" GTFS mentési hiba: "+(err?.message||err));}}});
      $id("gtfsCloudUploadBtn")?.addEventListener("click",cloudUpload);
      $id("gtfsCloudDownloadBtn")?.addEventListener("click",cloudDownload);
      await renderSavedPdfs();await restoreGtfs();
      logLine("FIX27: PDF + VOLÁN/MÁV tartós tár inicializálva.");
    }catch(e){status("Tartós tár HIBA: "+e.message);if(typeof logLine==="function")logLine("FIX27 tár HIBA: "+e.message)}
  });
})();
</script>

<script>

/* FIX23 – 200-as FUTÁR + 0 értelmezhető rekord = NEM API-HIBA. */
(function(){
  function normalizeFutarStatus(){
    try{
      const http=String(document.getElementById("futarHttp")?.textContent||"").trim();
      const count=String(document.getElementById("futarCount")?.textContent||"").trim();
      const b=document.getElementById("futarBadge");
      if(!b) return;
      if(/^2\d\d$/.test(http) && /^0(?:[,.]0*)?$/.test(count) && /HIBA/i.test(b.textContent||"")){
        b.textContent="FUTÁR: OK (0)";
        b.className="badge ok";
      }
    }catch(e){}
  }
  setTimeout(normalizeFutarStatus,2500);
  setTimeout(normalizeFutarStatus,6000);
  setInterval(normalizeFutarStatus,10000);
})();

/* FIX TAKARÍTÁS 1: a BKK badge-et nem írhatja át utólag egy memóriában maradt járműlista.
   A zöld BKK kizárólag sikeres legutóbbi VehiclePositions HTTP/decode eredményből jöhet. */
</script>
<script>
/* ============================================================
   FIX35 JAVÍTOTT – VALÓDI BKK -> WINMENETREND ADATÚT
   1. BKK VehiclePositions rendszám
   2. WinMenetrend pontos járműoldal / vonaloldal
   3. explicit FORGALMI / JÁRMŰTÍPUS / BLOKK merge
   4. TripUpdates késését ez a modul NEM írja felül
   5. nincs kitalált vagy következtetett járműadat
   ============================================================ */
(function(){
  "use strict";

  const cache = new Map();
  const CACHE_MS = 10 * 60 * 1000;
  let running = false;
  let lastRun = 0;

  function real(v){
    if(v===null || v===undefined) return false;
    const s=String(v).trim();
    return !!s && s.toUpperCase()!=='NINCS ADAT';
  }
  function pk(v){
    return String(v||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]/g,'');
  }
  function nk(v){ return pk(v); }
  function rk(v){ return String(v||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,''); }
  function routeCandidates(v){
    const x=rk(v); if(!x) return [];
    const a=[x];
    if(/^\d+$/.test(x)){
      if(x.length>1 && x.endsWith('0')) a.push(x.slice(0,-1));
      else a.push(x+'0');
    }
    return [...new Set(a)];
  }
  function log(msg){ try{ if(typeof logLine==='function') logLine(msg); }catch(e){} }

  /* Egyetlen védett adatátadó: csak explicit valódi mező kerülhet be. */
  window.mergeVehicleData=function(target, source, options){
    if(!target || !source) return false;
    options=options||{};
    /* FIX17: BKK-járműre ne kerüljön át MÁV/VOLÁN rekord. */
    const targetProvider=String(target.provider||'BKK').trim().toUpperCase();
    const sourceProvider=String(source.provider||'').trim().toUpperCase();
    const sourceRoute=String(source.route||source.routeShortName||'').trim().toUpperCase();
    const sourceType=String(source.vehicleType||'').trim().toLowerCase();
    const railLike=/^(S|Z|G|IC|EC|EN|RJ|RE|IR|R|EX)\s*\d/i.test(sourceRoute) ||
      /(motorvonat|stadler|kiss|vas[uú]t|railcar|electric multiple unit|emeletes)/i.test(sourceType);
    const nonBkkSource=sourceProvider && !/(^BKK$|^BKV$|FUTAR|FUTÁR|BUDAPEST)/.test(sourceProvider);
    if(targetProvider==='BKK' && (nonBkkSource || railLike)) return false;
    let changed=false;
    const copy=k=>{
      if(!real(source[k])) return;
      if(!real(target[k]) || options.overwriteReal===true){
        if(target[k]!==source[k]){ target[k]=source[k]; changed=true; }
      }
    };
    ['licensePlate','forgalmi','vehicleType','blockId','blockVehicleNumber'].forEach(copy);
    if(source.lowFloor!==null && source.lowFloor!==undefined &&
       (target.lowFloor===null || target.lowFloor===undefined || options.overwriteReal===true)){
      if(target.lowFloor!==source.lowFloor){ target.lowFloor=source.lowFloor; changed=true; }
    }
    ['tripId','routeShortName','label','stopId','stopSequence'].forEach(copy);
    return changed;
  };

  function headerNorm(v){
    return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
  }
  function cellText(el){ return String(el?.textContent||'').replace(/\s+/g,' ').trim(); }
  function headersFromRow(tr){ return [...tr.querySelectorAll('th,td')].map(cellText); }
  function indexOf(h, names){
    for(const n of names){ const i=h.indexOf(headerNorm(n)); if(i>=0) return i; }
    return -1;
  }

  /* Általános táblakiolvasó. Fontos javítás: a járműoldal táblája
     sokszor NEM tartalmaz rendszám oszlopot, mert a rendszám az oldal címe. */
  function parseTables(html, wantedPlate){
    const doc=new DOMParser().parseFromString(String(html||''),'text/html');
    const wanted=pk(wantedPlate);
    const out=[];
    for(const table of [...doc.querySelectorAll('table')]){
      const trs=[...table.querySelectorAll('tr')];
      if(!trs.length) continue;
      let head=null, headIndex=-1;
      for(let i=0;i<trs.length;i++){
        const cells=headersFromRow(trs[i]);
        const h=cells.map(headerNorm);
        const useful=h.some(x=>['forgalmi','forgalmiszam','forgalmiazonosito','jarmutipus','jarmutipusmegnevezes','viszonylat','jarat','rendszam','jarmu','blockid','blokkazonosito','alacsonypadlos','lowfloor'].includes(x));
        if(useful){ head=h; headIndex=i; break; }
      }
      if(!head) continue;
      const pi=indexOf(head,['rendszám','jármű','license plate','plate']);
      const fi=indexOf(head,['forgalmi','forgalmi szám','forgalmi szam','forgalmi azonosító','forgalmi azonosito','forgalmi szám/azonosító','forgalmi number','service number']);
      const ti=indexOf(head,['jármű típus','járműtípus','jarmu tipus','járműtípus megnevezés','jármű típus megnevezés','vehicle type','vehicle type name','típus','tipus']);
      const ri=indexOf(head,['viszonylat','járat','jarat','route']);
      const bi=indexOf(head,['block id','blokk azonosító','blokk azonosito','block','blokk']);
      const bvi=indexOf(head,['jármű#','jarmu#','vehicle#','vehicle number','jármű szám','jarmu szam']);
      const li=indexOf(head,['alacsonypadlós','alacsonypadlos','alacsonypadlós-e','alacsonypadlos-e','low floor','lowfloor','is low floor']);
      for(let i=headIndex+1;i<trs.length;i++){
        const tr=trs[i];
        if(tr.querySelector('th')) continue;
        const c=[...tr.querySelectorAll('td')].map(cellText);
        if(!c.length) continue;
        if(pi>=0 && wanted && pk(c[pi])!==wanted) continue;
        if(pi<0 && wantedPlate==null) continue;
        const row={
          plate: pi>=0 ? (c[pi]||null) : (wantedPlate||null),
          forgalmi: fi>=0 ? (c[fi]||null) : null,
          vehicleType: ti>=0 ? (c[ti]||null) : null,
          route: ri>=0 ? (c[ri]||null) : null,
          blockId: bi>=0 ? (c[bi]||null) : null,
          blockVehicleNumber: bvi>=0 ? (c[bvi]||null) : null,
          lowFloor: li>=0 ? (/^(igen|yes|true|1)$/i.test(c[li]) ? true : /^(nem|no|false|0)$/i.test(c[li]) ? false : null) : null
        };
        if(real(row.forgalmi)||real(row.vehicleType)||real(row.route)||real(row.blockId)||real(row.blockVehicleNumber)||row.lowFloor===true||row.lowFloor===false) out.push(row);
      }
    }
    return out;
  }

  function bodyText(html){
    const doc=new DOMParser().parseFromString(String(html||''),'text/html');
    return String(doc.body?.innerText||doc.body?.textContent||'').replace(/\r/g,'');
  }
  function labeled(text, labels){
    const lines=String(text||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
    for(const line of lines){
      for(const label of labels){
        const re=new RegExp('^'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[:|]\\s*(.+)$','i');
        const m=line.match(re);
        if(m && real(m[1])) return m[1].trim();
      }
    }
    return null;
  }

  function parseVehiclePage(html, plate){
    const text=bodyText(html);
    const rows=parseTables(html,plate);
    const result={plate:plate,forgalmi:null,vehicleType:null,blockId:null,blockVehicleNumber:null,lowFloor:null};
    const type=labeled(text,['Jármű típus','Járműtípus','Jarmu tipus','Jarmutípus','Vehicle type']);
    if(real(type)) result.vehicleType=type;
    /* A járműoldal történeti táblája külső rendszámazonosítású. */
    const row=rows.find(x=>real(x.forgalmi)||real(x.vehicleType)||real(x.blockId)||real(x.blockVehicleNumber));
    if(row){
      Object.assign(result,row);
      result.plate=plate;
      if(!real(result.vehicleType) && real(type)) result.vehicleType=type;
    }
    /* Biztonságos szöveges fallback: csak explicit "Forgalmi" címke. */
    if(!real(result.forgalmi)){
      const f=labeled(text,['Forgalmi','Forgalmi szám','Forgalmi szam']);
      if(real(f)) result.forgalmi=f;
    }
    return (real(result.forgalmi)||real(result.vehicleType)||real(result.blockId)||real(result.blockVehicleNumber)||result.lowFloor===true||result.lowFloor===false) ? result : null;
  }

  async function fetchWin(url, tag){
    try{
      const r=await fetch(url,{cache:'no-store',credentials:'omit'});
      if(r.ok){
        const t=await r.text();
        if(t){ log('FIX35: '+tag+' → HTTP OK, '+t.length+' bájt'); return t; }
      }
      log('FIX35: '+tag+' → HTTP '+r.status);
    }catch(e){ log('FIX35: '+tag+' → közvetlen HIBA: '+(e?.message||e)); }
    /* A közvetlen forrás az elsődleges. Ez csak kompatibilitási fallback,
       és soha nem generál adatot. */
    try{
      const proxy='https://r.jina.ai/http://'+url.replace(/^https?:\/\//,'');
      const r=await fetch(proxy,{cache:'no-store'});
      if(r.ok){
        const t=await r.text();
        if(t){ log('FIX35: '+tag+' → forrás-fallback OK, '+t.length+' bájt'); return t; }
      }
      log('FIX35: '+tag+' → fallback HTTP '+r.status);
    }catch(e){ log('FIX35: '+tag+' → fallback HIBA: '+(e?.message||e)); }
    return '';
  }

  async function exactWin(plate, route){
    const p=String(plate||'').trim();
    if(!p) return null;
    const key=pk(p);
    const cached=cache.get(key);
    if(cached && Date.now()-cached.time<CACHE_MS) return cached.data;
    log('FIX35: '+p+' → lekérés indul');
    const date=typeof localDateYmd==='function' ? localDateYmd() : new Date().toISOString().slice(0,10);
    let result=null;

    /* 1) Pontos járműoldal. */
    const vu='https://online.winmenetrend.hu/futar/history/vehicles/'+encodeURIComponent(p)+'?date='+date;
    const vh=await fetchWin(vu,'JÁRMŰ '+p);
    if(vh){
      result=parseVehiclePage(vh,p);
      log('FIX35: '+p+' → járműoldal parser: '+(result?'TALÁLAT':'NINCS REKORD'));
    }

    /* 2) Pontos vonaloldal, ha a járműoldalból nem jött minden explicit mező. */
    const routes=routeCandidates(route);
    for(const rc of routes){
      if(result && real(result.forgalmi) && real(result.vehicleType) && real(result.blockId) && real(result.blockVehicleNumber)) break;
      const lu='https://online.winmenetrend.hu/futar/history/lines/'+encodeURIComponent(rc)+'?date='+date;
      const lh=await fetchWin(lu,'VONAL '+rc+' / '+p);
      if(!lh) continue;
      const rows=parseTables(lh,p);
      const hit=rows.find(x=>pk(x.plate)===key);
      if(hit){
        result=result||{plate:p,forgalmi:null,vehicleType:null,blockId:null,blockVehicleNumber:null,lowFloor:null};
        ['forgalmi','vehicleType','blockId','blockVehicleNumber'].forEach(k=>{ if(!real(result[k]) && real(hit[k])) result[k]=hit[k]; });
        if(result.lowFloor===null || result.lowFloor===undefined) result.lowFloor=hit.lowFloor;
        log('FIX35: '+p+' → vonal '+rc+' → pontos rendszám-találat');
      }
    }

    cache.set(key,{time:Date.now(),data:result});
    if(result){
      log('FIX35: '+p+' → FORGALMI='+(real(result.forgalmi)?result.forgalmi:'NINCS ADAT')+' | JÁRMŰTÍPUS='+(real(result.vehicleType)?result.vehicleType:'NINCS ADAT')+' | BLOKK='+(real(result.blockId)?result.blockId:'NINCS ADAT')+' | JÁRMŰ#='+(real(result.blockVehicleNumber)?result.blockVehicleNumber:'NINCS ADAT'));
    }else{
      log('FIX35: '+p+' → nincs explicit WinMenetrend mező');
    }
    return result;
  }

  async function run(){
    if(running) return 0;
    if(!Array.isArray(window.vehicleData) || !window.vehicleData.length) return 0;
    if(Date.now()-lastRun<25000) return 0;
    running=true; lastRun=Date.now();
    try{
      log('FIX35: BKK rendszám → WinMenetrend célzott illesztés indul.');
      const plateSearch=pk($("plateSearch")?.value||'');
      const universal=pk($("universalSearch")?.value||'');
      const all=window.vehicleData.filter(v=>v && real(v.licensePlate));
      const priority=[];
      const rest=[];
      for(const v of all){
        const p=pk(v.licensePlate);
        if((plateSearch&&p===plateSearch)||(universal&&p===universal)) priority.push(v); else rest.push(v);
      }
      /* Keresett jármű mindig első. A többi járműnél NEM az első 12 rekordot
         választjuk ki minden alkalommal. Körforgó index biztosítja, hogy a teljes
         BKK járműállomány sorban megkapja az esélyt, miközben az iPhone-t nem
         terheljük több száz egyidejű kéréssel. */
      if(!window.fix35BatchCursor) window.fix35BatchCursor=0;
      const batchSize = window.innerWidth <= 700 ? 1 : 4;
      const batch=[];
      for(let k=0;k<rest.length && batch.length<batchSize;k++){
        const idx=(window.fix35BatchCursor+k)%rest.length;
        const item=rest[idx];
        if(item && !batch.includes(item)) batch.push(item);
      }
      if(rest.length) window.fix35BatchCursor=(window.fix35BatchCursor+batch.length)%rest.length;
      const queue=[...priority,...batch];
      let merged=0, checked=0;
      for(const item of queue){
        if(checked>=priority.length+batchSize) break;
        checked++;
        const data=await exactWin(item.licensePlate,item.routeId||item.routeShortName||item.route||'');
        if(!data) continue;
        const before={forgalmi:item.forgalmi,vehicleType:item.vehicleType,blockId:item.blockId,blockVehicleNumber:item.blockVehicleNumber};
        const changed=window.mergeVehicleData(item,data);
        if(changed){
          merged++;
          log('FIX35: '+item.licensePlate+' → MERGE: '+[
            real(data.forgalmi)&&!real(before.forgalmi)?'FORGALMI':'',
            real(data.vehicleType)&&!real(before.vehicleType)?'JÁRMŰTÍPUS':'',
            real(data.blockId)&&!real(before.blockId)?'BLOKK':'',
            real(data.blockVehicleNumber)&&!real(before.blockVehicleNumber)?'JÁRMŰ#':''
          ].filter(Boolean).join(', '));
        }
      }
      if(merged){
        try{ if(typeof safeRenderAll==='function') safeRenderAll('FIX35 WinMenetrend'); else if(typeof renderVehicles==='function') renderVehicles(); }catch(e){}
      }
      const st=$("regionalRealtimeStatus");
      if(st) st.textContent='FIX35 WinMenetrend: '+merged+' járműhöz került valódi explicit mező.';
      log('FIX35: ellenőrzött járművek='+checked+' | új mezőillesztés='+merged+' | körforgó batch: '+(batch.length||0));
      return merged;
    }catch(e){
      log('FIX35: WinMenetrend FŐ HIBA: '+(e?.message||e));
      return 0;
    }finally{ running=false; }
  }

  /* Egyetlen kiválasztott jármű célzott lekérése. Nem a lista helyzete dönti el,
     hogy melyik jármű kap adatot: amelyiket a felhasználó megnyitja, azt azonnal
     külön lekérjük és a közös védett merge-en keresztül frissítjük. */
  window.fix35EnrichVehicle=async function(item){
    if(!item || !real(item.licensePlate)) return false;
    try{
      const data=await exactWin(item.licensePlate,item.routeId||item.routeShortName||item.route||'');
      if(!data) return false;
      const changed=window.mergeVehicleData(item,data);
      if(changed){
        log('FIX35: '+item.licensePlate+' → KIVÁLASZTOTT JÁRMŰ MERGE: '+[
          real(data.forgalmi)?'FORGALMI':'',
          real(data.vehicleType)?'JÁRMŰTÍPUS':'',
          real(data.blockId)?'BLOKK':'',
          real(data.blockVehicleNumber)?'JÁRMŰ#':''
        ].filter(Boolean).join(', '));
      }
      return changed;
    }catch(e){
      log('FIX35: '+item.licensePlate+' → kiválasztott jármű HIBA: '+(e?.message||e));
      return false;
    }
  };

  window.fix35EnrichCurrent=run;
  window.updateWinRealtime=run;

  /* MOBIL STABIL: iPhone-on nem indul háttérben WinMenetrend-körforgó.
     A BKK valódi feed betöltése és a TripUpdates ettől független.
     Mobilon csak a felhasználó által megnyitott jármű célzott lekérése fut. */
  if(window.innerWidth > 700){
    let tries=0;
    const boot=setInterval(()=>{
      tries++;
      if(Array.isArray(window.vehicleData) && window.vehicleData.length){
        run();
        if(tries>20) clearInterval(boot);
      }else if(tries>30){
        clearInterval(boot);
      }
    },1500);
    setInterval(()=>{
      if(Array.isArray(window.vehicleData)&&window.vehicleData.length) run();
    },120000);
  } else {
    log('FIX36: mobil mód – automatikus WinMenetrend-körforgó kikapcsolva; célzott járműlekérés marad.');
  }
})();
</script>

<script>
/* FIX38 – nappali/éjszakai kapcsoló */
(function(){
  const KEY='attilaKozlekedesDisplayMode';
  function apply(mode){
    const night=mode==='night';
    document.body.classList.toggle('night-mode',night);
    const b=document.getElementById('modeToggle');
    if(b){b.textContent=night?'🌙 ÉJSZAKAI':'☀️ NAPPALI';b.setAttribute('aria-pressed',night?'true':'false');}
    try{localStorage.setItem(KEY,night?'night':'day')}catch(e){}
    setTimeout(()=>{try{window.dispatchEvent(new Event('resize'));}catch(e){}},60);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    let mode='day';
    try{mode=localStorage.getItem(KEY)||'day'}catch(e){}
    apply(mode);
    document.getElementById('modeToggle')?.addEventListener('click',()=>{
      apply(document.body.classList.contains('night-mode')?'day':'night');
    });
  });
})();
</script>
<script>
/* FIX MÁV GTFS ID + VALÓS IDEJŰ JÁRMŰPÁROSÍTÁS
   - MÁV stop_id kizárólag a stops.txt fejléc szerinti stop_id mezőből.
   - Jármű- és induláspárosítás szolgáltatón belül; suffix csak egyértelmű egyezésnél.
   - Nincs generált jármű vagy kitalált megállóazonosító.
*/
/* ATTILA KÖZLEKEDÉS – MÁVPlusz/EMMA REALTIME INTEGRÁCIÓ
   A böngésző nem közvetlenül hívja a mavplusz.hu GraphQL-t.
   A /api/mav-realtime Vercel Function továbbítja a valódi POST kérést. */
(function(){
  const MAV_API='/api/mav-realtime';
  const QUERY=`query VehiclePositions($swLat:Float!,$swLon:Float!,$neLat:Float!,$neLon:Float!){
    vehiclePositions(swLat:$swLat,swLon:$swLon,neLat:$neLat,neLon:$neLon,modes:[RAIL,RAIL_REPLACEMENT_BUS,SUBURBAN_RAILWAY,TRAMTRAIN]){
      vehicleId label lat lon heading lastUpdated speed
      trip { gtfsId domesticResTrainNumber }
      nextStop { arrivalDelay }
    }
  }`;
  window.ATTIlaMavRealtime={api:MAV_API,query:QUERY};
  async function loadMav(){
    const st=document.getElementById('attiMavRealtimeStatus');
    const out=document.getElementById('attiMavRealtimeRows');
    if(st) st.textContent='MÁVPlusz: lekérés…';
    try{
      const r=await fetch(MAV_API,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({query:QUERY,variables:{swLat:45.7,swLon:16.0,neLat:48.6,neLon:23.0}})});
      const j=await r.json();
      if(!r.ok || j.errors) throw new Error((j.errors&&j.errors[0]&&j.errors[0].message)||('HTTP '+r.status));
      const arr=Array.isArray(j?.data?.vehiclePositions)?j.data.vehiclePositions:[];
      if(st) st.textContent='MÁVPlusz: OK ('+arr.length+' jármű)';
      if(out){
        out.innerHTML=arr.slice(0,80).map(v=>{
          const raw=v?.nextStop?.arrivalDelay;const delay=raw===null||raw===undefined||raw===''?null:Number(raw);
          const d=Number.isFinite(delay)?(delay<0?'SIETÉS '+Math.abs(delay)+' mp':delay>0?'KÉSÉS +'+delay+' mp':'PONTOS 0 mp'):'NINCS ADAT';
          const tr=v?.trip?.domesticResTrainNumber||v?.trip?.gtfsId||'NINCS ADAT';
          const rawSpeed=v?.speed;const speed=rawSpeed!==null&&rawSpeed!==undefined&&rawSpeed!==''&&Number.isFinite(Number(rawSpeed))?Number(rawSpeed).toFixed(1)+' km/h':'NINCS ADAT';
          const stamp=v?.lastUpdated===null||v?.lastUpdated===undefined||v?.lastUpdated===''?null:Number(v.lastUpdated);
          const updated=Number.isFinite(stamp)?new Date(stamp>1e12?stamp:stamp*1000).toLocaleTimeString('hu-HU'):'NINCS ADAT';
          return '<div class="atti-mav-row"><b>'+esc(v?.label||v?.vehicleId||'NINCS ADAT')+'</b> · járat: '+esc(tr)+' · sebesség: '+esc(speed)+' · késés: '+esc(d)+' · frissítve: '+esc(updated)+' · GPS: '+esc(v?.lat)+' , '+esc(v?.lon)+'</div>';
        }).join('') || '<div>NINCS ADAT</div>';
      }
      window.ATTIlaMavVehicles=arr;
      try{renderMavVehiclesOnMap(arr);}catch(e){}
      try{renderMavVehicleCards(arr);}catch(e){}
      return arr;
    }catch(e){
      if(st) st.textContent='MÁVPlusz: HIBA – '+(e?.message||e);
      if(out) out.innerHTML='<div>NINCS ADAT</div>';
      return [];
    }
  }
  function renderMavVehiclesOnMap(arr){
    if(typeof map==="undefined"||!map||!window.L)return;
    if(!window.__attilaMavLayer) window.__attilaMavLayer=window.L.layerGroup().addTo(map);
    const layer=window.__attilaMavLayer;
    layer.clearLayers();
    (Array.isArray(arr)?arr:[]).forEach(v=>{
      const lat=Number(v?.lat),lon=Number(v?.lon);
      if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat < -90||lat > 90||lon < -180||lon > 180) return;
      const label=v?.label||v?.vehicleId||"MÁV";
      const trip=v?.trip?.gtfsId||null;
      const trainNo=v?.trip?.domesticResTrainNumber||null;
      const raw=v?.nextStop?.arrivalDelay;
      const delay=raw===null||raw===undefined||raw===""?null:Number(raw);
      const delayText=Number.isFinite(delay)?(delay<0?"SIETÉS "+Math.abs(delay)+" mp":delay>0?"KÉSÉS +"+delay+" mp":"PONTOS 0 mp"):"NINCS ADAT";
      const rawSpeed=v?.speed;const speed=rawSpeed!==null&&rawSpeed!==undefined&&rawSpeed!==''&&Number.isFinite(Number(rawSpeed))?Number(rawSpeed):null;
      const updated=v?.lastUpdated===null||v?.lastUpdated===undefined||v?.lastUpdated===""?null:Number(v.lastUpdated);
      const updatedText=Number.isFinite(updated)?new Date(updated>1e12?updated:updated*1000).toLocaleString("hu-HU"):"NINCS ADAT";
      const popup='<div style="min-width:245px;color:#101820"><b>MÁV / VALÓS JÁRMŰ</b>'+ 
        '<div>JÁRAT: '+esc(trainNo||"NINCS ADAT")+'</div>'+ 
        '<div>JÁRMŰCÍMKE: '+esc(label)+'</div>'+ 
        '<div>JÁRMŰ ID: '+esc(v?.vehicleId||"NINCS ADAT")+'</div>'+ 
        '<div>TRIP: '+esc(trip||"NINCS ADAT")+'</div>'+ 
        '<div>ELTÉRÉS: '+esc(delayText)+'</div>'+ 
        '<div>JÁRMŰTÍPUS: '+esc(v?.vehicleType||"NINCS ADAT")+'</div>'+ 
        '<div>RENDSZÁM: '+esc(v?.licensePlate||"NINCS ADAT")+'</div>'+ 
        '<div>FORGALMI: '+esc(v?.forgalmi||"NINCS ADAT")+'</div>'+ 
        '<div>SEBESSÉG: '+esc(speed===null?"NINCS ADAT":speed.toFixed(1)+" km/h")+'</div>'+ 
        '<div>UTOLSÓ FRISSÍTÉS: '+esc(updatedText)+'</div>'+ 
        '<div>GPS: '+lat.toFixed(6)+", "+lon.toFixed(6)+'</div></div>';
      window.L.circleMarker([lat,lon],{radius:7,color:"#fff",weight:2,fillColor:"#b06cff",fillOpacity:.95})
        .bindPopup(popup,{maxWidth:360}).addTo(layer);
    });
  }
  function renderMavVehicleCards(arr){
    const list=document.getElementById("attiMavVehicleCards");
    if(!list)return;
    list.innerHTML="";
    const validRows=(Array.isArray(arr)?arr:[]).slice(0,100);
    if(!validRows.length){list.innerHTML='<div class="small">NINCS ADAT – a MÁVPlusz / EMMA jelenleg nem adott vissza járművet.</div>';return;}
    validRows.forEach(v=>{
      const lat=Number(v?.lat),lon=Number(v?.lon);
      const hasGps=Number.isFinite(lat)&&Number.isFinite(lon)&&lat>=-90&&lat<=90&&lon>=-180&&lon<=180;
      const label=v?.label||v?.vehicleId||"MÁV";
      const trip=v?.trip?.gtfsId||null;
      const trainNo=v?.trip?.domesticResTrainNumber||null;
      const raw=v?.nextStop?.arrivalDelay;
      const delay=raw===null||raw===undefined||raw===""?null:Number(raw);
      const delayText=Number.isFinite(delay)?(delay<0?"SIETÉS "+Math.abs(delay)+" mp":delay>0?"KÉSÉS +"+delay+" mp":"PONTOS 0 mp"):"NINCS ADAT";
      const speed=Number.isFinite(Number(v?.speed))?Number(v.speed):null;
      const updated=v?.lastUpdated===null||v?.lastUpdated===undefined||v?.lastUpdated===""?null:Number(v.lastUpdated);
      const updatedText=Number.isFinite(updated)?new Date(updated>1e12?updated:updated*1000).toLocaleString("hu-HU"):"NINCS ADAT";
      const vals=[
        ["JÁRAT",trainNo], ["JÁRMŰCÍMKE",label], ["JÁRMŰ ID",v?.vehicleId], ["TRIP",trip],
        ["ELTÉRÉS",delayText], ["JÁRMŰTÍPUS",v?.vehicleType], ["ALACSONYPADLÓS",v?.lowFloor===true?"IGEN":v?.lowFloor===false?"NEM":null],
        ["RENDSZÁM",v?.licensePlate], ["FORGALMI",v?.forgalmi], ["SEBESSÉG",speed===null?null:speed.toFixed(1)+" km/h"],
        ["UTOLSÓ FRISSÍTÉS",updatedText], ["GPS",hasGps?lat.toFixed(6)+", "+lon.toFixed(6):null], ["FORRÁS","MÁVPlusz / EMMA"]
      ];
      const card=document.createElement("div");
      card.className="vehicleCard attiMavVehicleCard";
      card.style.borderColor="#8b61b5";
      card.innerHTML='<div class="vehicleTop"><div class="vehicleTitle">🚆 '+esc(label)+'</div><div class="sourceTag">MÁV REALTIME</div></div>'+vals.map(([k,val])=>'<div class="field"><b>'+esc(k)+'</b><span>'+esc(val===undefined||val===null||val===""?"NINCS ADAT":String(val))+'</span></div>').join("");
      if(hasGps) card.addEventListener("click",()=>{try{if(typeof map!=="undefined"&&map){map.setView([lat,lon],Math.max(map.getZoom(),14));if(window.__attilaMavLayer)window.__attilaMavLayer.eachLayer(m=>{if(m.getLatLng&&Math.abs(m.getLatLng().lat-lat)<1e-7&&Math.abs(m.getLatLng().lng-lon)<1e-7)m.openPopup();});}}catch(e){}});
      list.appendChild(card);
    });
  }
  function esc(x){return String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
  function mount(){
    if(document.getElementById('attiMavRealtimePanel')) return;
    const host=document.createElement('section');
    host.id='attiMavRealtimePanel';
    host.style.cssText='margin:12px 0;padding:12px;border:1px solid rgba(150,150,150,.35);border-radius:12px;background:rgba(20,20,20,.06)';
    host.innerHTML='<div style="font-weight:800;font-size:18px">🚆 MÁVPlusz / EMMA – VALÓS IDEJŰ JÁRMŰVEK</div><div id="attiMavRealtimeStatus" style="margin:6px 0">MÁVPlusz: várakozás…</div><button id="attiMavRealtimeBtn" type="button" style="padding:7px 12px;border-radius:8px">MÁV FRISSÍTÉS</button><div id="attiMavRealtimeRows" style="margin-top:8px;max-height:240px;overflow:auto;font-size:13px"></div><div id="attiMavVehicleCards" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:10px"></div>';
    const candidates=['regionalRealtimeStatus','vehiclePanel','vehicleCards','map'];
    let target=null;
    for(const id of candidates){const e=document.getElementById(id);if(e){target=e;break;}}
    const regionalPanel=document.getElementById('regionalRealtimeStatus')?.closest('.panel');
    if(regionalPanel) regionalPanel.insertAdjacentElement('afterend',host);
    else if(target) target.parentNode?.insertBefore(host,target);
    else document.body.insertBefore(host,document.body.firstChild);
    document.getElementById('attiMavRealtimeBtn')?.addEventListener('click',loadMav);
    loadMav();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
  window.loadMavRealtime=loadMav;
  window.renderMavVehicleCards=renderMavVehicleCards;
})();
</script>
<script>
(function(){
  const CLEAN2_MARKER = "ATTILA TAKARÍTÁS 2 – BKK ADATÚT ELLENŐRZÉS";
  function clean2Log(msg){ try{ if(typeof window.logLine==='function') window.logLine("TAKARÍTÁS 2: "+msg); else console.log("TAKARÍTÁS 2: "+msg); }catch(e){ console.log("TAKARÍTÁS 2: "+msg); } }
  function clean2KeyDiag(){
    let input="", stored="", active="";
    try{ input=(document.getElementById('apiKey')?.value||'').trim(); }catch(e){}
    try{ stored=localStorage.getItem('attila_bkk_api_key')||''; }catch(e){}
    try{ active=(typeof getKey==='function'?getKey():'').trim(); }catch(e){}
    clean2Log("KULCS DIAG: mező="+(input?'IGEN':'NEM')+" ("+input.length+") | localStorage="+(stored?'IGEN':'NEM')+" ("+stored.length+") | getKey="+(active?'IGEN':'NEM')+" ("+active.length+") | mező=localStorage="+(input===stored?'IGEN':'NEM'));
  }
  function clean2Boot(){
    clean2Log(CLEAN2_MARKER);
    clean2Log("FUTÓ FÁJL ELLENŐRZÉS: TAKARÍTÁS 2 aktív.");
    clean2KeyDiag();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',clean2Boot,{once:true}); else clean2Boot();
  window.__ATTILA_TAKARITAS_2__=true;
  window.__ATTILA_TAKARITAS_2_KEYDIAG__=clean2KeyDiag;
})();
</script>

<script>
/* ============================================================
   TAKARÍTÁS 3 – BKK VALÓDI HTTP-KÉRÉS DIAGNOSZTIKA
   Nem írja ki az API-kulcs értékét.
   A böngésző által ténylegesen elküldött go.bkk.hu kérést figyeli.
   ============================================================ */
(function(){
  const MARKER='ATTILA TAKARÍTÁS 3 + 4 – BKK VALÓDI HTTP/AUTH ELLENŐRZÉS';
  const seen=new WeakSet();
  function tlog(msg){
    try{
      if(typeof window.logLine==='function') window.logLine('TAKARÍTÁS 3: '+msg);
      else console.log('TAKARÍTÁS 3: '+msg);
    }catch(e){console.log('TAKARÍTÁS 3: '+msg);}
  }
  function safeUrl(raw){
    try{
      const u=new URL(String(raw),window.location.href);
      const host=u.host;
      const path=u.pathname;
      const params=[...u.searchParams.keys()];
      const hasKey=u.searchParams.has('key');
      const key=u.searchParams.get('key')||'';
      if(hasKey) u.searchParams.set('key','[REDACTED '+key.length+' karakter]');
      return {host,path,params,hasKey,keyLength:key.length,url:u.toString()};
    }catch(e){return {host:'?',path:'?',params:[],hasKey:false,keyLength:0,url:'INVALID URL'};}
  }
  function responseLog(info,res){
    try{
      const ct=String(res.headers.get('content-type')||'').toLowerCase()||'NINCS';
      tlog(info.label+' VÁLASZ: HTTP '+res.status+' | '+ct+' | ok='+(res.ok?'IGEN':'NEM'));
    }catch(e){}
  }
  const nativeFetch=window.fetch;
  if(!nativeFetch || nativeFetch.__ATTIlaClean3Wrapped) return;
  async function wrappedFetch(input,init){
    let raw='';
    try{raw=typeof input==='string'?input:(input&&input.url)||'';}catch(e){}
    const info=safeUrl(raw);
    const isBkk=info.host==='go.bkk.hu';
    let label='BKK';
    if(info.path.includes('VehiclePositions')) label='VehiclePositions';
    else if(info.path.includes('TripUpdates')) label='TripUpdates';
    else if(info.path.includes('vehicles-for-location')) label='FUTÁR';
    else if(info.path.includes('vehicles-for-route')) label='FUTÁR-JÁRAT';
    if(isBkk){
      tlog(label+' KÉRÉS: host='+info.host+' | path='+info.path+' | keyParam='+(info.hasKey?'IGEN':'NEM')+' | keyLength='+info.keyLength+' | query='+info.params.join(','));
    }
    try{
      const res=await nativeFetch.apply(this,arguments);
      if(isBkk) responseLog({label},res);
      return res;
    }catch(e){
      if(isBkk) tlog(label+' KÉRÉS HIBA: '+(e?.message||e));
      throw e;
    }
  }
  wrappedFetch.__ATTIlaClean3Wrapped=true;
  window.fetch=wrappedFetch;
  tlog(MARKER);
  try{
    const key=typeof getKey==='function'?getKey():'';
    tlog('AKTÍV KULCS: '+(key?'IGEN ('+key.length+' karakter)':'NEM'));
  }catch(e){tlog('AKTÍV KULCS: DIAG HIBA');}
  window.__ATTILA_TAKARITAS_3__=true;
})();
</script>
<script>
/* TAKARÍTÁS 3 – Leaflet rétegellenőrzés javítása */
(function(){
  function tlog(msg){try{if(typeof window.logLine==='function')window.logLine('TAKARÍTÁS 3: '+msg);else console.log('TAKARÍTÁS 3: '+msg);}catch(e){}}
  function fixMap(){
    try{
      const m=window.map;
      if(!m){tlog('TÉRKÉP: window.map még nincs kész.');return;}
      if(typeof m.eachLayer!=='function'){
        tlog('TÉRKÉP: window.map nem Leaflet Map példány; OSM automatikus ellenőrzés kihagyva.');
        return;
      }
      let hasTile=false;
      m.eachLayer(layer=>{if(typeof L!=='undefined' && layer instanceof L.TileLayer) hasTile=true;});
      if(!hasTile && typeof L!=='undefined'){
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
        tlog('OpenStreetMap térképréteg OK.');
      }else tlog('OpenStreetMap térképréteg: '+(hasTile?'már jelen van':'Leaflet nem érhető el'));
    }catch(e){tlog('OpenStreetMap réteg HIBA: '+(e?.message||e));}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(fixMap,300),{once:true});
  else setTimeout(fixMap,300);
  window.__ATTILA_TAKARITAS_3_MAP__=fixMap;
})();
</script>

<script>
/* ================================================================
   ATTILA TAKARÍTÁS 4 – BKK AUTH KERESZTELLENŐRZÉS
   A kulcs értékét SOHA nem írjuk ki.
   ================================================================ */
(function(){
  const T4='TAKARÍTÁS 4';
  function t4log(msg){
    try{ if(typeof logLine==='function') logLine(T4+': '+msg); else console.log(T4+': '+msg); }catch(e){ console.log(T4+': '+msg); }
  }
  function activeKey(){ try{return (typeof getKey==='function'?getKey():'').trim();}catch(e){return '';} }
  function safeUrl(raw){
    try{
      const u=new URL(raw,location.href);
      const key=activeKey();
      if(key) u.searchParams.set('key',key);
      return u;
    }catch(e){ return null; }
  }
  function keyShape(){
    const k=activeKey();
    const chars=[...k];
    const bad=[];
    chars.forEach((c,i)=>{ if(/\s/.test(c)) bad.push('whitespace@'+i); if(c.charCodeAt(0)<32||c.charCodeAt(0)===127) bad.push('control@'+i); });
    const special=(k.match(/[=&?%+#]/g)||[]).join('');
    t4log('KULCS ALAK: jelenlét='+(k?'IGEN':'NEM')+' | hossz='+k.length+' | ASCII='+(chars.every(c=>c.charCodeAt(0)<=127)?'IGEN':'NEM')+' | whitespace='+(bad.some(x=>x.startsWith('whitespace'))?'VAN':'NINCS')+' | vezérlő='+(bad.some(x=>x.startsWith('control'))?'VAN':'NINCS')+' | speciális='+(special||'NINCS'));
  }
  async function probe(name, rawUrl, binaryExpected){
    const u=safeUrl(rawUrl);
    if(!u){ t4log(name+' KÉRÉS: URL-HIBA'); return; }
    const key=u.searchParams.get('key')||'';
    t4log(name+' KÉRÉS: host='+u.host+' | path='+u.pathname+' | keyParam='+(key?'IGEN':'NEM')+' | keyLength='+key.length+' | query='+[...u.searchParams.keys()].join(','));
    try{
      const r=await fetch(u.toString(),{cache:'no-store',headers:{'Accept':binaryExpected?'application/octet-stream, application/x-protobuf, */*':'application/json, text/plain, */*'}});
      const ct=String(r.headers.get('content-type')||'').toLowerCase();
      const b=await r.arrayBuffer();
      let preview='';
      try{preview=new TextDecoder().decode(b.slice(0,300)).replace(/\s+/g,' ').slice(0,180);}catch(e){}
      t4log(name+' VÁLASZ: HTTP '+r.status+' | '+ct+' | bytes='+b.byteLength+' | ok='+(r.ok?'IGEN':'NEM')+(preview?' | text='+preview:''));
    }catch(e){ t4log(name+' VÁLASZ: FETCH HIBA | '+String(e&&e.message||e)); }
  }
  async function runT4(){
    t4log('ATTILA TAKARÍTÁS 4 – BKK AUTH KERESZTELLENŐRZÉS');
    keyShape();
    const k=activeKey();
    if(!k){t4log('NINCS AKTÍV KULCS – tesztek kihagyva.'); return;}
    const base='https://go.bkk.hu';
    await probe('VehiclePositions.pb',base+'/api/query/v1/ws/gtfs-rt/full/VehiclePositions.pb',true);
    await probe('TripUpdates.pb',base+'/api/query/v1/ws/gtfs-rt/full/TripUpdates.pb',true);
    await probe('Alerts.pb',base+'/api/query/v1/ws/gtfs-rt/full/Alerts.pb',true);
    await probe('FUTÁR-min',base+'/api/query/v1/ws/otp/api/where/vehicles-for-location.json?version=3&appVersion=AttilaKozlekedes-Vadasz&lat=47.4979&lon=19.0402&latSpan=0.02&lonSpan=0.02&includeReferences=true',false);
    t4log('TAKARÍTÁS 4 VÉGE');
  }
  window.__ATTILA_TAKARITAS_4__=runT4;
  /* FIX: a diagnosztikai keresztteszt NEM indul automatikusan oldalbetöltéskor.
     A FUTÁR API limitálhat; a tesztet csak kifejezett felhasználói kérésre szabad futtatni. */
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>t4log('Automatikus hálózati teszt kihagyva – API-limit védelem.'));
  else t4log('Automatikus hálózati teszt kihagyva – API-limit védelem.');
})();
</script>


<script id="attila-auto-fix-module">
/* FIX8: valódi mezőszámlálók, WinMenetrend race fix, csökkentett hálózati terhelés. */
/* ATTILA KÖZLEKEDÉS – MINDENT KIJAVÍTÓ / SAFE AUTO-FIX
   Nem gyárt járműadatot. Csak szerkezeti hibát javít, és újratesztel. */
(function(){
  'use strict';
  const $id = id => document.getElementById(id);
  const report = (msg) => {
    try { if (typeof window.logLine === 'function') window.logLine('AUTO-FIX: ' + msg); } catch(e) {}
    const box = $id('autoFixReport');
    if (box) { const row=document.createElement('div'); row.textContent=msg; box.prepend(row); while(box.children.length>30) box.lastChild.remove(); }
  };
  function ensureReport(){
    if ($id('autoFixReport')) return;
    const panel=$id('fonokPanel') || $id('side') || document.body;
    const box=document.createElement('section'); box.id='autoFixReport';
    box.style.cssText='padding:10px;margin:8px;border:1px solid #64748b;border-radius:10px;max-height:180px;overflow:auto;font:13px/1.45 system-ui';
    const h=document.createElement('b'); h.textContent='🛠 AUTO-FIX – JAVÍTÁSI NAPLÓ'; box.appendChild(h);
    panel.appendChild(box);
  }
  function addStopSearchIfMissing(){
    if ($id('autoFixStopSearch')) return;
    const panel=document.querySelector('.searchGrid')?.parentElement;
    if(!panel) { report('Megállókereső: a keresőpanel nem található; kézi javítás szükséges.'); return; }
    const wrap=document.createElement('div'); wrap.style.cssText='margin-top:10px;padding:10px;border:1px solid #64748b55;border-radius:10px';
    wrap.innerHTML='<label for="autoFixStopSearch" style="display:block;font-weight:800;margin-bottom:5px">📍 VALÓDI GTFS MEGÁLLÓKERESŐ</label><input id="autoFixStopSearch" type="search" autocomplete="off" placeholder="Megálló neve, STOP ID vagy kód…" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px"><div id="autoFixStopResults" role="status" aria-live="polite" style="max-height:220px;overflow:auto;margin-top:6px"></div>';
    panel.appendChild(wrap); report('Hiányzó megállókereső mező létrehozva.');
  }
  function bindStopSearch(){
    const input=$id('autoFixStopSearch'), results=$id('autoFixStopResults');
    if(!input || !results || input.dataset.bound==='1') return;
    input.dataset.bound='1';
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLocaleLowerCase('hu'); results.replaceChildren();
      if(q.length<2){const p=document.createElement('div');p.textContent='Írj be legalább 2 karaktert. A találatok a valódi GTFS megállólistából jönnek.';results.appendChild(p);return;}
      const stops=(typeof gtfsStops!=='undefined' && Array.isArray(gtfsStops))?gtfsStops:[];
      if(!stops.length){const p=document.createElement('div');p.textContent='A GTFS megállóadat még nem töltődött be. Próbáld újra a GTFS betöltése után.';results.appendChild(p);return;}
      const matches=stops.filter(st=>[st.name,st.id,st.code,st.desc].some(v=>String(v||'').toLocaleLowerCase('hu').includes(q))).slice(0,30);
      if(!matches.length){const p=document.createElement('div');p.textContent='Nincs találat a betöltött GTFS-adatokban.';results.appendChild(p);return;}
      matches.forEach(st=>{const b=document.createElement('button');b.type='button';b.style.cssText='display:block;width:100%;text-align:left;padding:8px;margin:3px 0;border-radius:7px';b.textContent=String(st.name||'NINCS ADAT')+' · STOP ID: '+String(st.id||'NINCS ADAT')+(st.code?' · kód: '+st.code:'');b.addEventListener('click',()=>{try{if(window.map && Number.isFinite(Number(st.lat)) && Number.isFinite(Number(st.lon))){activeMap.setView([Number(st.lat),Number(st.lon)],16);if(window.L){window.L.popup().setLatLng([Number(st.lat),Number(st.lon)]).setContent(document.createTextNode?('<b>'+String(st.name||'Megálló').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</b><br>STOP ID: '+String(st.id||'NINCS ADAT')):'Megálló').openOn(window.map);}}}catch(e){report('Megálló térképre helyezése sikertelen: '+(e.message||e));}});results.appendChild(b);});
    });
  }
  function fixExternalLinks(){
    let n=0;
    document.querySelectorAll('a[href]').forEach(a=>{
      try { const u=new URL(a.href,location.href); if(/^https?:$/.test(u.protocol) && u.origin!==location.origin && !a.hasAttribute('download')) { if(a.target!=='_blank'){a.target='_blank';n++;} a.rel='noopener noreferrer'; } } catch(e){}
    });
    if(n) report('Külső hivatkozások új lapon nyitásra állítva: '+n+'.');
    else report('Külső hivatkozások ellenőrizve; a szerver által visszautasított kapcsolatot a böngészőből nem lehet felülírni.');
  }
  function bindBack(){
    const b=$id('autoFixBackBtn'); if(!b || b.dataset.bound==='1')return; b.dataset.bound='1';
    b.addEventListener('click',()=>{if(history.length>1)history.back();else {report('Nincs előző oldal az előzményekben.');try{window.scrollTo({top:0,behavior:'smooth'});}catch(e){window.scrollTo(0,0);}}});
  }
  function diagnoseAndRepair(){
    ensureReport(); report('Teljes ellenőrzés indul.');
    const checks=[['Térkép konténer',!!$id('map')],['Járműlista',!!$id('vehicleList')],['FŐNÖK diagnosztika',!!$id('fonokPanel')],['BKK feed teszt gomb',!!$id('feedTest')],['AUTO frissítés gomb',!!$id('autoBtn')],['Megállókereső',!!$id('autoFixStopSearch')],['VISSZA gomb',!!$id('autoFixBackBtn')]];
    checks.forEach(([name,ok])=>report((ok?'OK: ':'HIÁNYZIK: ')+name));
    addStopSearchIfMissing(); bindStopSearch(); bindBack(); fixExternalLinks();
    // Check runtime guard and safely release it only if no fetch is running.
    try { if(typeof feedBusy!=='undefined' && feedBusy===true) report('A feedBusy zár foglalt; nem oldom fel vakon, mert aktív lekérés is lehet.'); } catch(e){}
    // Exercise map API without changing the view or layer stack.
    try { const m=(typeof map!=='undefined' && map)?map:window.map; if(m && typeof m.setView==='function' && typeof m.eachLayer==='function') report('OK: Leaflet térkép API él.'); else report('FIGYELEM: a térkép még nem kész vagy nem Leaflet Map.'); } catch(e){report('Térkép-ellenőrzési hiba: '+(e.message||e));}
    try { if(typeof vehicleData!=='undefined' && Array.isArray(vehicleData)) report('Járműadatlista: '+vehicleData.length+' rekord a memóriában; ez önmagában nem bizonyítja az adat frissességét.'); } catch(e){}
    report('Ellenőrzés kész. Fontos: ez a gomb szerkezeti hibákat és a négy mező adatútját vizsgálja; hiányzó forrásadatot nem gyárt és nem jelöl hamisan kijavítottnak.');
    try {
      if(typeof vehicleData!=='undefined' && Array.isArray(vehicleData)) {
        // FIX12: ugyanaz a mező-érvényességi szabály, mint a TOP5 táblázatban.
        // A számlálás közvetlenül a jelenlegi memóriabeli járműlistából történik.
        const list=vehicleData;
        const hasText=x=>x!==null&&x!==undefined&&String(x).trim()!==''&&!/^NINCS ADAT$/i.test(String(x).trim());
        const validDelay=v=>v?.delaySeconds!==null&&v?.delaySeconds!==undefined&&v?.delaySeconds!==''&&Number.isFinite(Number(v.delaySeconds));
        const validType=v=>hasText(v?.vehicleType);
        const validLow=v=>v?.lowFloor===true||v?.lowFloor===false;
        const validForgalmi=v=>hasText(v?.forgalmi);
        const d=list.filter(validDelay).length;
        const t=list.filter(validType).length;
        const l=list.filter(validLow).length;
        const f=list.filter(validForgalmi).length;
        // Frissítsük ugyanebből a pillanatnyi listából a TOP5-öt is, hogy ne maradjon régi táblázat.
        try { if(typeof renderFonokTop5==='function') renderFonokTop5(); } catch(e) {}
        report('4 MEZŐ ÁLLAPOT (EGYSÉGES, AKTUÁLIS LISTA): ELTÉRÉS '+d+'/'+list.length+' ('+(list.length?(d/list.length*100).toFixed(1):'0.0')+'%) | JÁRMŰTÍPUS '+t+'/'+list.length+' ('+(list.length?(t/list.length*100).toFixed(1):'0.0')+'%) | ALACSONYPADLÓS '+l+'/'+list.length+' ('+(list.length?(l/list.length*100).toFixed(1):'0.0')+'%) | FORGALMI '+f+'/'+list.length+' ('+(list.length?(f/list.length*100).toFixed(1):'0.0')+'%).');
      }
    } catch(e) { report('4 MEZŐ ÁLLAPOT számítási hiba: '+(e?.message||e)); }
  }
  function init(){
    ensureReport(); bindBack(); addStopSearchIfMissing(); bindStopSearch();
    const run=$id('autoFixRunBtn'); if(run && run.dataset.bound!=='1'){run.dataset.bound='1';run.addEventListener('click',diagnoseAndRepair);}
    const stop=$id('autoFixStopSearch'); if(stop) stop.addEventListener('focus',()=>{if(typeof gtfsStops==='undefined'||!Array.isArray(gtfsStops)||!gtfsStops.length)report('A megállókereső a GTFS betöltése után ad valódi találatokat.');},{once:true});
    report('AUTO-FIX modul betöltve. Nyomd meg a MINDENT KIJAVÍT gombot a vizsgálathoz.');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
</script>


<script id="attila-map-restore-module">
(function(){
 'use strict';
 const links=[
  ['HOLAVONAT – élő vasúti térkép','https://holavonat.is/#985582760023'],
  ['VONATINFO – vasúti térkép','https://vonatinfo.kozlekedesiklub.hu/'],
  ['UTAS – közlekedési térkép','https://utas.hu/?map=9/47.82045/18.91772'],
  ['FUTÁR – BKK járműtérkép','https://futar.bkk.hu/?map=15/47.59909/19.05064']
 ];
 function addControls(){
  if(document.getElementById('attilaMapRestorePanel')) return;
  const panel=document.createElement('section'); panel.id='attilaMapRestorePanel';
  panel.style.cssText='position:fixed;z-index:1200;left:10px;top:82px;width:min(330px,calc(100vw - 20px));max-height:42vh;overflow:auto;background:#071721f2;color:#f0f8ff;border:1px solid #4a7187;border-radius:12px;padding:10px;box-shadow:0 4px 20px #0009;font:13px/1.35 Arial,sans-serif';
  const title=document.createElement('div'); title.textContent='🗺️ TÉRKÉPEK – TELJES NÉZET'; title.style.cssText='font-weight:900;font-size:15px;margin-bottom:8px'; panel.appendChild(title);
  const fs=document.createElement('button'); fs.type='button'; fs.textContent='⛶ SAJÁT VASÚTI / JÁRMŰTÉRKÉP – TELJES KÉPERNYŐ'; fs.style.cssText='display:block;width:100%;margin:5px 0;padding:9px;font-weight:800'; fs.addEventListener('click',toggleFullscreen); panel.appendChild(fs);
  links.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_self';a.rel='noopener noreferrer';a.textContent='↗ MEGNYITÁS – '+label;a.style.cssText='display:block;color:#b9e7ff;border:1px solid #34596b;border-radius:7px;padding:8px;margin:5px 0;text-decoration:none;font-weight:700';panel.appendChild(a)});
  const note=document.createElement('div'); note.textContent='A külső térképek és menetrendek ugyanebben a böngészőlapban nyílnak meg: a böngésző VISSZA gombja visszahoz az Attila Közlekedéshez. Külső szolgáltató oldalába az alkalmazás nem tud saját gombot beilleszteni. A saját vasúti és járműtérkép teljes nézetéhez használd a fenti gombot.'; note.style.cssText='color:#a8bdc9;font-size:11px;margin-top:7px';panel.appendChild(note);
  const back=document.createElement('button');back.type='button';back.textContent='↩ VISSZA AZ ATTILA KÖZLEKEDÉSHEZ';back.style.cssText='width:100%;margin-top:6px;padding:10px;font-weight:900;background:#17432f;border:1px solid #39d98a;color:#fff';back.addEventListener('click',()=>{if(window.history.length>1)window.history.back();else{panel.scrollIntoView({behavior:'smooth',block:'start'});}});panel.appendChild(back);
  const close=document.createElement('button');close.type='button';close.textContent='Panel elrejtése';close.style.cssText='width:100%;margin-top:6px';close.addEventListener('click',()=>panel.remove());panel.appendChild(close);
  document.body.appendChild(panel);
  const map=document.getElementById('map');
  if(map && !document.getElementById('attilaMapFullscreenBtn')){
   const b=document.createElement('button');b.id='attilaMapFullscreenBtn';b.type='button';b.textContent='⛶ TELJES KÉPERNYŐ';b.style.cssText='position:fixed;right:12px;top:82px;z-index:1100;padding:10px 12px;font-weight:900;background:#123347;border:2px solid #67b9df;color:white;box-shadow:0 2px 10px #0008';b.addEventListener('click',toggleFullscreen);document.body.appendChild(b);
  }
 }
 function toggleFullscreen(){
  const map=document.getElementById('map'); if(!map)return;
  const active=map.classList.toggle('attila-map-fullscreen');
  if(active){map.dataset.oldZ=map.style.zIndex||'';map.style.cssText+=';position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;z-index:2000!important;border-radius:0!important';document.body.classList.add('attila-map-fullscreen-on');}
  else {map.style.position='';map.style.inset='';map.style.width='';map.style.height='';map.style.zIndex='';map.style.borderRadius='';document.body.classList.remove('attila-map-fullscreen-on');}
  const b=document.getElementById('attilaMapFullscreenBtn'); if(b)b.textContent=active?'✕ VISSZA A PANELHEZ':'⛶ TELJES KÉPERNYŐ';
  const p=document.getElementById('attilaMapRestorePanel'); if(p)p.style.display=active?'none':'';
  setTimeout(()=>{try{if(typeof map!=="undefined" && map && map.invalidateSize)map.invalidateSize({animate:false});}catch(e){}},180);
 }
 function start(){
  addControls();
  // Ask for a genuine GPS fix at startup. The existing updateGPS() creates/moves the 2 km circle.
  try{if(typeof startGPS==='function') startGPS();}catch(e){}
  // Restore the requested 2 km circle as soon as a real GPS fix exists; never invent coordinates.
  const mapEl=document.getElementById('map');
  if(mapEl && window.MutationObserver){
   let attempts=0;const t=setInterval(()=>{attempts++;try{if(typeof myPos!=='undefined'&&myPos&&window.L&&typeof map!=='undefined'&&map){if(typeof myGpsRadiusCircle==='undefined'||!myGpsRadiusCircle){window._attilaGpsMapCentered=false; if(typeof updateGPS==='function'){} }clearInterval(t);}}catch(e){}if(attempts>20)clearInterval(t)},500);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>
<style>
#map.attila-map-fullscreen{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;z-index:2000!important;border-radius:0!important}
body.attila-map-fullscreen-on #header,body.attila-map-fullscreen-on #side,body.attila-map-fullscreen-on #attilaMapRestorePanel{display:none!important}
body.attila-map-fullscreen-on #attilaMapFullscreenBtn{z-index:2100!important;top:10px!important;right:10px!important}
#attilaMapRestorePanel a:focus,#attilaMapRestorePanel button:focus{outline:3px solid #ffd166;outline-offset:2px}
@media(max-width:600px){#attilaMapRestorePanel{top:74px!important;max-height:36vh!important}#attilaMapFullscreenBtn{top:74px!important;right:8px!important;font-size:11px!important;padding:8px!important}}
</style>


<script id="attila-external-links-new-tab-fix14">
(function(){
  'use strict';
  function prepare(){
    document.querySelectorAll('a[href]').forEach(function(a){
      try{
        var u=new URL(a.href,location.href);
        if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin&&!a.hasAttribute('download')){
          a.target='_blank'; a.rel='noopener noreferrer';
        }
      }catch(e){}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});else prepare();
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a)return;
    try{var u=new URL(a.href,location.href);if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin&&!a.hasAttribute('download')){a.target='_blank';a.rel='noopener noreferrer';}}catch(err){}
  },true);
})();
</script>


<style id="attila-mobile-layout-repair">
/* KIZÁRÓLAG megjelenítés és panelkezelés – adatlekérési logika változatlan. */
@media (max-width:700px){
  html,body{width:100%;max-width:100%;overflow-x:hidden!important;}
  #header{z-index:1300;position:relative!important;width:100%;box-sizing:border-box;}
  #map{width:100%!important;height:58vh!important;min-height:320px!important;max-height:none!important;box-sizing:border-box;}
  #side{width:100%!important;max-width:100%!important;box-sizing:border-box;overflow-x:hidden!important;overflow-y:visible!important;}
  #side > *{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box;}
  #side .panel,#side section.panel{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box;}
  #vehicleList{min-width:0!important;width:100%!important;max-width:100%!important;overflow-x:auto!important;}
  .vehicle-card,.vehicleCard{max-width:100%;box-sizing:border-box;}
  #attilaMapRestorePanel{left:8px!important;right:8px!important;top:76px!important;width:auto!important;max-width:none!important;max-height:48vh!important;z-index:4000!important;}
  #attilaMapFullscreenBtn{top:76px!important;right:8px!important;z-index:3900!important;}
  .attila-mobile-panel-fullscreen{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;overflow:auto!important;z-index:5000!important;margin:0!important;border-radius:0!important;padding:12px!important;box-sizing:border-box!important;background:var(--panel,#0d1820)!important;-webkit-overflow-scrolling:touch;}
  .attila-mobile-panel-fullscreen .panelBody{overflow:visible!important;}
  .attila-mobile-panel-fullscreen .fonokWrap{max-height:55dvh!important;}
  .attila-mobile-panel-fullscreen .vehicleCard{min-width:0!important;}
  .attila-mobile-panel-fullscreen .attila-panel-fullscreen-toggle{position:sticky;top:0;z-index:10;float:right;}
  #attilaMobileMenuRestore{position:fixed;left:8px;top:8px;z-index:6000;padding:10px 12px;border:2px solid #67b9df;border-radius:10px;background:#123347;color:#fff;font-weight:900;box-shadow:0 2px 12px #0009;}
}
.attila-panel-fullscreen-toggle{display:inline-block;margin:5px 4px 5px 0;padding:7px 9px;font-weight:800;border:1px solid #5793ad;border-radius:7px;background:#123347;color:#fff;}
#attilaMapRestorePanel[hidden]{display:none!important;}
</style>
<script id="attila-mobile-layout-repair-script">
(function(){
 'use strict';
 function setup(){
  var menu=document.getElementById('attilaMapRestorePanel');
  if(menu){
   // A térképmenü nem indulhat nagy, középre kerülő takarópanelként telefonon.
   if(window.matchMedia && window.matchMedia('(max-width:700px)').matches){menu.style.display='none';}
   var restore=document.getElementById('attilaMobileMenuRestore');
   if(!restore){restore=document.createElement('button');restore.id='attilaMobileMenuRestore';restore.type='button';restore.textContent='🗺 TÉRKÉPMENÜ';restore.setAttribute('aria-label','Térképek menü megnyitása');document.body.appendChild(restore);}
   restore.onclick=function(){var m=document.getElementById('attilaMapRestorePanel');if(!m)return;m.style.display=(m.style.display==='none'||getComputedStyle(m).display==='none')?'block':'none';};
   // A régi törlő eseményt a capture fázisban megállítjuk: a menü csak elrejtődik,
   // ezért a külön TÉRKÉPMENÜ gombbal bármikor újra megnyitható.
   menu.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest?ev.target.closest('button'):null;if(b&&(b.textContent||'').toLowerCase().includes('panel elrejtése')){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();menu.style.display='none';}},true);
   menu.querySelectorAll('button').forEach(function(b){if((b.textContent||'').toLowerCase().includes('panel elrejtése'))b.textContent='Panel összecsukása';});
  }
  // Teljes képernyős megnyitó minden fő panelhez, adatlogika érintése nélkül.
  document.querySelectorAll('#side .panel').forEach(function(panel){
   if(panel.dataset.attilaFsBound==='1')return;panel.dataset.attilaFsBound='1';
   var h=panel.querySelector('h3');if(!h)return;
   var b=document.createElement('button');b.type='button';b.className='attila-panel-fullscreen-toggle';b.textContent='⛶ PANEL TELJES KÉPERNYŐ';
   b.onclick=function(){
    var active=panel.classList.toggle('attila-mobile-panel-fullscreen');
    document.body.style.overflow=active?'hidden':'';
    b.textContent=active?'✕ VISSZA A TELJES LISTÁHOZ':'⛶ PANEL TELJES KÉPERNYŐ';
    if(active){panel.style.display='block';panel.scrollTop=0;}
   };
   h.appendChild(b);
  });
  // Képernyőméret változásakor se maradjon beragadt, keskeny elrendezés.
  window.addEventListener('resize',function(){
   if(window.matchMedia('(min-width:701px)').matches){document.querySelectorAll('.attila-mobile-panel-fullscreen').forEach(function(p){p.classList.remove('attila-mobile-panel-fullscreen');});document.body.style.overflow='';}
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
</script>

<script id="attila-weather-panel-script">
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 let busy=false, lastLoadedAt=0, lastWeatherKey='';
 const panel=$('attilaWeatherPanel'), toggle=$('attilaWeatherToggle');
 if(!panel||!toggle)return;
 function setStatus(msg,error){const e=$('attilaWeatherStatus');e.textContent=msg;e.classList.toggle('error',!!error);}
 function openPanel(){panel.hidden=false;panel.style.display='block';panel.style.visibility='visible';panel.style.pointerEvents='auto';toggle.setAttribute('aria-expanded','true');document.body.classList.add('attila-weather-open');try{panel.scrollTop=0;}catch(e){}if(!lastLoadedAt||Date.now()-lastLoadedAt>10*60*1000){setTimeout(()=>{if(!panel.hidden)loadWeather(false);},80);}}
 function closePanel(){panel.hidden=true;panel.style.display='none';toggle.setAttribute('aria-expanded','false');document.body.classList.remove('attila-weather-open');}
 function locationNow(){
  let lat=NaN,lon=NaN,label='';
  try{if(typeof myPos!=='undefined'&&myPos&&Number.isFinite(+myPos.lat)&&Number.isFinite(+myPos.lon)){lat=+myPos.lat;lon=+myPos.lon;label='Saját GPS-helyzet';}}catch(e){}
  if(!Number.isFinite(lat)||!Number.isFinite(lon)){
   const a=parseFloat($('gpsLat')?.textContent),b=parseFloat($('gpsLon')?.textContent);
   if(Number.isFinite(a)&&Number.isFinite(b)){lat=a;lon=b;label='GPS-koordináta';}
  }
  if(!Number.isFinite(lat)||!Number.isFinite(lon)){
   try{if(typeof map!=='undefined'&&map){const c=map.getCenter();lat=c.lat;lon=c.lng;label='A térkép középpontja (nem GPS-helyzet)';}}catch(e){}
  }
  if(!Number.isFinite(lat)||!Number.isFinite(lon)){lat=47.4979;lon=19.0402;label='Budapest térképi alaphelyzet (nem GPS-helyzet)';}
  return {lat,lon,label,key:lat.toFixed(3)+','+lon.toFixed(3)};
 }
 function weatherText(code){const c=Number(code);if(c===0)return 'Derült';if(c===1)return 'Többnyire derült';if(c===2)return 'Részben felhős';if(c===3)return 'Borult';if([45,48].includes(c))return 'Köd';if([51,53,55].includes(c))return 'Szitálás';if([56,57].includes(c))return 'Ónos szitálás';if([61,63,65].includes(c))return 'Eső';if([66,67].includes(c))return 'Ónos eső';if([71,73,75,77].includes(c))return 'Hó';if([80,81,82].includes(c))return 'Zápor';if([85,86].includes(c))return 'Hózápor';if([95,96,99].includes(c))return 'Zivatar';return 'NINCS ADAT';}
 function fmt(v,unit,digits=0){const n=Number(v);return Number.isFinite(n)?n.toLocaleString('hu-HU',{maximumFractionDigits:digits})+unit:'NINCS ADAT';}
 function tile(label,value,unit,digits=0){return '<div class="attila-weather-tile"><span>'+label+'</span><strong>'+fmt(value,unit,digits)+'</strong></div>';}
 function hourlyWindow(data){
  const h=data&&data.hourly;if(!h||!Array.isArray(h.time)||!Array.isArray(h.temperature_2m))return [];
  let idx=-1;const current=data.current&&data.current.time;
  if(current){idx=h.time.indexOf(current);if(idx<0){let best=Infinity;for(let i=0;i<h.time.length;i++){const diff=Math.abs(new Date(h.time[i]).getTime()-new Date(current).getTime());if(Number.isFinite(diff)&&diff<best){best=diff;idx=i;}}}}
  if(idx<0){const now=Date.now();for(let i=0;i<h.time.length;i++){const t=new Date(h.time[i]).getTime();if(t<=now)idx=i;}}
  if(idx<0)return [];
  const start=Math.max(0,idx-23),out=[];
  for(let i=start;i<=idx;i++){const value=Number(h.temperature_2m[i]);if(Number.isFinite(value))out.push({value,time:String(h.time[i]||'NINCS ADAT')});}
  return out;
 }
 function minmax(arr){const a=arr.filter(x=>x&&Number.isFinite(Number(x.value)));if(!a.length)return null;let lo=a[0],hi=a[0];for(const x of a){if(Number(x.value)<Number(lo.value))lo=x;if(Number(x.value)>Number(hi.value))hi=x;}return{min:Number(lo.value),max:Number(hi.value),minTime:lo.time,maxTime:hi.time,count:a.length};}
 function safeWeatherText(v){return String(v??'NINCS ADAT').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function timeLocalLabel(v,tz){if(!v)return 'NINCS ADAT';return safeWeatherText(v.replace('T',' '))+(tz?' ('+safeWeatherText(tz)+')':'');}
 async function getJson(url,timeoutMs=16000){const controller=typeof AbortController!=='undefined'?new AbortController():null;const timer=controller?setTimeout(()=>controller.abort(),timeoutMs):null;let res;try{res=await fetch(url,{cache:'no-store',signal:controller?controller.signal:undefined});}finally{if(timer)clearTimeout(timer);}if(!res.ok)throw new Error('HTTP '+res.status);return await res.json();}
 async function loadWeather(force){
  if(busy)return;const loc=locationNow();
  if(!force&&lastLoadedAt&&Date.now()-lastLoadedAt<10*60*1000&&lastWeatherKey===loc.key)return;
  busy=true;$('attilaWeatherLocation').textContent=loc.label+' · GPS/helykoordináta: '+loc.lat.toFixed(5)+', '+loc.lon.toFixed(5);setStatus('Helyi és országos, elmúlt 24 órás adatok lekérése…');
  $('attilaWeatherContent').innerHTML='<div class="attila-weather-muted">Kapcsolódás az időjárási adatforráshoz…</div>';
  try{
   const base='https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(loc.lat)+'&longitude='+encodeURIComponent(loc.lon)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&past_days=1&forecast_days=1&timezone=auto';
   const data=await getJson(base,12000);if(!data||!data.current||!data.daily)throw new Error('Hiányos helyi időjárási válasz');
   const c=data.current,d=data.daily,day=v=>Array.isArray(v)?v[0]:undefined;
   const local24=minmax(hourlyWindow(data));
   // Több magyarországi modellrácspont: országos összehasonlítás, nem hivatalos mérőállomási rangsor.
   const points=[['Budapest',47.4979,19.0402],['Debrecen',47.5316,21.6273],['Szeged',46.2530,20.1414],['Pécs',46.0727,18.2323],['Győr',47.6875,17.6504],['Miskolc',48.1035,20.7784],['Szombathely',47.2307,16.6218],['Kecskemét',46.8964,19.6897],['Nyíregyháza',47.9554,21.7167],['Zalaegerszeg',46.8417,16.8416]];
   let country24=null, countryStatus='Országos összehasonlítás: betöltés…';
   try{
    const lats=points.map(p=>p[1]).join(','),lons=points.map(p=>p[2]).join(',');
    const national=await getJson('https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(lats)+'&longitude='+encodeURIComponent(lons)+'&current=temperature_2m&hourly=temperature_2m&past_days=1&forecast_days=1&timezone=Europe%2FBudapest',12000);
    const rows=Array.isArray(national)?national:[national];const extremes=[];
    rows.forEach((row,i)=>{const mm=minmax(hourlyWindow(row));if(mm)extremes.push({place:points[i]?.[0]||('Modellpont '+(i+1)),...mm});});
    if(extremes.length){const lo=extremes.reduce((a,b)=>b.min<a.min?b:a),hi=extremes.reduce((a,b)=>b.max>a.max?b:a);country24={min:lo.min,max:hi.max,minPlace:lo.place,maxPlace:hi.place,minTime:lo.minTime,maxTime:hi.maxTime,count:extremes.length};}
    countryStatus=country24?extremes.length+' magyarországi modellpontból számítva':'NINCS ADAT – az országos összehasonlítás nem érkezett meg';
   }catch(e){countryStatus='NINCS ADAT – az országos összehasonlítás most nem érhető el';}
   const summary=weatherText(c.weather_code);
   const localTiles=local24?tile('ELMÚLT 24 ÓRA · HELYI MINIMUM',local24.min,' °C',1)+'<div class="attila-weather-muted" style="padding:0 4px 8px">Hely: '+safeWeatherText(loc.label)+' · időpont: '+timeLocalLabel(local24.minTime,data.timezone)+'</div>'+tile('ELMÚLT 24 ÓRA · HELYI MAXIMUM',local24.max,' °C',1)+'<div class="attila-weather-muted" style="padding:0 4px 8px">Hely: '+safeWeatherText(loc.label)+' · időpont: '+timeLocalLabel(local24.maxTime,data.timezone)+'</div>':tile('ELMÚLT 24 ÓRA · HELYI MIN–MAX','NINCS ADAT','');
   const nationalTiles=country24?tile('ELMÚLT 24 ÓRA · ORSZÁGOS MODELL-MINIMUM',country24.min,' °C',1)+'<div class="attila-weather-muted" style="padding:0 4px 8px">Hely: '+safeWeatherText(country24.minPlace)+' · időpont: '+timeLocalLabel(country24.minTime,'Europe/Budapest')+'</div>'+tile('ELMÚLT 24 ÓRA · ORSZÁGOS MODELL-MAXIMUM',country24.max,' °C',1)+'<div class="attila-weather-muted" style="padding:0 4px 8px">Hely: '+safeWeatherText(country24.maxPlace)+' · időpont: '+timeLocalLabel(country24.maxTime,'Europe/Budapest')+'</div>':tile('ELMÚLT 24 ÓRA · ORSZÁGOS MIN–MAX','NINCS ADAT','');
   const html='<div class="attila-weather-summary">'+summary+' · '+fmt(c.temperature_2m,' °C',1)+'</div>'+ 
    '<div class="attila-weather-muted" style="margin-bottom:8px"><b>MÉRÉSI HELY:</b> '+loc.label+'<br><b>Koordináta:</b> '+loc.lat.toFixed(5)+', '+loc.lon.toFixed(5)+'<br><b>Modell rácspontja:</b> '+fmt(data.latitude,'°',4)+', '+fmt(data.longitude,'°',4)+' · magasság: '+fmt(data.elevation,' m')+'<br><b>Fizikai mérőtorony / hivatalos mérőállomás:</b> NINCS ADAT – az Open-Meteo ezen a válaszon nem ad meg konkrét állomásnevet vagy toronyhelyet.</div>'+ 
    '<div class="attila-weather-main">'+tile('HŐÉRZET',c.apparent_temperature,' °C',1)+tile('PÁRATARTALOM',c.relative_humidity_2m,' %')+
    tile('MAI MINIMUM',day(d.temperature_2m_min),' °C',1)+tile('MAI MAXIMUM',day(d.temperature_2m_max),' °C',1)+
    tile('SZÉLSEBESSÉG',c.wind_speed_10m,' km/h',1)+tile('CSAPADÉK',c.precipitation,' mm',1)+
    tile('FELHŐZET',c.cloud_cover,' %')+tile('CSAPADÉK ESÉLYE',day(d.precipitation_probability_max),' %')+
    '</div><h3 style="margin:14px 0 6px;font-size:16px">📍 ELMÚLT 24 ÓRA – HELYI MINIMUM / MAXIMUM</h3><div class="attila-weather-main">'+localTiles+'</div><h3 style="margin:14px 0 6px;font-size:16px">🇭🇺 ELMÚLT 24 ÓRA – ORSZÁGOS ÖSSZEHASONLÍTÁS</h3><div class="attila-weather-main">'+nationalTiles+'</div><div class="attila-weather-muted" style="margin-top:6px">'+countryStatus+'. Ezek Open-Meteo modellrácspontokból számított értékek, nem hivatalos országos mérőállomási rekordok.</div>'+ 
    '<div class="attila-weather-muted" style="margin-top:10px">Légnyomás: '+fmt(c.pressure_msl,' hPa')+' · Szélirány: '+fmt(c.wind_direction_10m,'°')+'<br>Napkelte: '+(day(d.sunrise)||'NINCS ADAT')+' · Napnyugta: '+(day(d.sunset)||'NINCS ADAT')+'<br>Adat időpontja: '+(c.time||'NINCS ADAT')+' ('+(data.timezone||'helyi idő')+')<br>Forrás: Open-Meteo Forecast API · elmúlt 24 órás hőmérséklet órás adatokból.</div>';
   $('attilaWeatherContent').innerHTML=html;lastLoadedAt=Date.now();lastWeatherKey=loc.key;setStatus('Helyi időjárás frissült. Az elmúlt 24 órás helyi és országos modelladatok megjelenítve, ahol elérhetők.',false);
  }catch(e){setStatus('Az időjárás most nem tölthető be: '+(e&&e.name==='AbortError'?'időtúllépés':(e.message||'kapcsolati hiba'))+'. Ellenőrizd az internetkapcsolatot, majd próbáld újra.',true);$('attilaWeatherContent').innerHTML='<div class="attila-weather-muted">NINCS ADAT – nem jelenítünk meg kitalált hőmérsékletet vagy előrejelzést.</div>'}
  finally{busy=false;}
 }
 toggle.addEventListener('click',()=>panel.hidden?openPanel():closePanel());
 $('attilaWeatherClose')?.addEventListener('click',closePanel);
 $('attilaWeatherRefresh')?.addEventListener('click',()=>loadWeather(true));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closePanel();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!panel.hidden&&(!lastLoadedAt||Date.now()-lastLoadedAt>10*60*1000))loadWeather(false);});
})();
</script>
<script id="attila-final-integrity-repair">
/* FIX18 FINAL – CÍMHELYESÍTÉS + NÉGY MEZŐ VÉDŐHÁLÓ + ADATÚT AUDIT
   Csak valódi, forrásból érkező adatot jelenít meg; hiányzó értéket nem talál ki. */
(function(){
 'use strict';
 const byId=id=>document.getElementById(id);
 const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const real=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&!/^NINCS ADAT$/i.test(String(v).trim());
 const addressCache=new Map();
 let lastAddressKey='', addressTimer=0;
 function addressFromResult(j){
   const a=j&&j.address||{};
   const postal=String(a.postcode||'').trim();
   const city=String(a.city||a.town||a.village||a.municipality||a.city_district||a.county||'').trim();
   const road=String(a.road||a.pedestrian||a.residential||a.footway||a.path||a.cycleway||'').trim();
   const house=String(a.house_number||'').trim();
   const parts=[postal,city,road,house].filter(Boolean);
   return {postal,city,road,house,label:parts.length?parts.join(', '):String(j?.name||j?.display_name||'').split(',').slice(0,4).join(', ').trim()};
 }
 async function reverseAddress(lat,lon){
   if(!Number.isFinite(Number(lat))||!Number.isFinite(Number(lon)))return null;
   const key=Number(lat).toFixed(4)+','+Number(lon).toFixed(4);
   if(addressCache.has(key))return addressCache.get(key);
   const promise=(async()=>{
     try{
       const url='https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&lat='+encodeURIComponent(Number(lat))+'&lon='+encodeURIComponent(Number(lon));
       const r=await fetch(url,{cache:'no-store',headers:{'Accept':'application/json'}});
       if(!r.ok)throw new Error('HTTP '+r.status);
       const j=await r.json();
       const a=addressFromResult(j);
       return a.label?a:null;
     }catch(e){return null;}
   })();
   addressCache.set(key,promise);
   if(addressCache.size>20){const first=addressCache.keys().next().value;addressCache.delete(first);}
   return promise;
 }
 function addressText(a){
   if(!a)return 'NINCS ADAT – a címfeloldás nem érhető el';
   return [a.postal||'irányítószám: NINCS ADAT',a.city||'város: NINCS ADAT',a.road||'utca: NINCS ADAT',a.house||'házszám: NINCS ADAT'].join(' · ');
 }
 async function updateAddress(lat,lon,sourceLabel){
   const key=Number(lat).toFixed(4)+','+Number(lon).toFixed(4);
   lastAddressKey=key;
   const el=byId('gpsAddress');
   if(el)el.textContent='Cím feloldása folyamatban…';
   const a=await reverseAddress(lat,lon);
   if(lastAddressKey!==key)return a;
   if(el)el.textContent=a?addressText(a):'NINCS ADAT – a címfeloldás nem adott címet';
   window.__ATTILA_CURRENT_REVERSE_ADDRESS__=a;
   window.__ATTILA_CURRENT_REVERSE_COORDS__={lat:Number(lat),lon:Number(lon),source:sourceLabel||'ismeretlen'};
   document.dispatchEvent(new CustomEvent('attila:address-updated',{detail:{address:a,lat:Number(lat),lon:Number(lon),source:sourceLabel||'ismeretlen'}}));
   return a;
 }
 window.__ATTILA_REVERSE_ADDRESS__=reverseAddress;
 window.__ATTILA_UPDATE_ADDRESS__=updateAddress;
 function currentCoords(){
   try{if(typeof myPos!=='undefined'&&myPos&&Number.isFinite(+myPos.lat)&&Number.isFinite(+myPos.lon))return {lat:+myPos.lat,lon:+myPos.lon,source:'Saját GPS-helyzet'};}catch(e){}
   const la=parseFloat(byId('gpsLat')?.textContent),lo=parseFloat(byId('gpsLon')?.textContent);
   if(Number.isFinite(la)&&Number.isFinite(lo))return {lat:la,lon:lo,source:'GPS-koordináta'};
   return null;
 }
 if(typeof window.updateGPS==='function'&&!window.updateGPS.__attilaAddressWrapped){
   const original=window.updateGPS;
   const wrapped=function(position){const result=original.apply(this,arguments);try{const c=position?.coords;if(c&&Number.isFinite(+c.latitude)&&Number.isFinite(+c.longitude)){clearTimeout(addressTimer);addressTimer=setTimeout(()=>updateAddress(+c.latitude,+c.longitude,'Saját GPS-helyzet'),1200);}}catch(e){}return result;};
   wrapped.__attilaAddressWrapped=true;window.updateGPS=wrapped;
 }
 const previousMerge=window.mergeVehicleData;
 function pick(obj,keys){if(!obj||typeof obj!=='object')return undefined;for(const key of keys){if(Object.prototype.hasOwnProperty.call(obj,key)){const v=obj[key];if(v!==null&&v!==undefined&&String(v).trim()!=='')return v;}}return undefined;}
 function boolValue(v){if(v===true||v===false)return v;if(v===1||v===0)return v===1;const s=String(v??'').trim().toLowerCase();if(['true','yes','igen','1'].includes(s))return true;if(['false','no','nem','0'].includes(s))return false;return null;}
 window.mergeVehicleData=function(target,source,options){
   let changed=false;
   try{if(typeof previousMerge==='function')changed=previousMerge(target,source,options)||changed;}catch(e){}
   if(!target||!source)return changed;
   const opts=options||{};
   const targetProvider=String(target.provider||'BKK').toUpperCase();
   const sourceProvider=String(source.provider||source.sourceProvider||'').toUpperCase();
   const route=String(source.route||source.routeShortName||'').toUpperCase();
   const typeHint=String(source.vehicleType||source.vehicle_type||'').toLowerCase();
   const rail=/^(S|Z|G|IC|EC|EN|RJ|RE|IR|R|EX)\s*\d/i.test(route)||/(motorvonat|stadler|kiss|vas[uú]t|railcar|emeletes)/i.test(typeHint);
   if(targetProvider==='BKK'&&((sourceProvider&&!/(^BKK$|^BKV$|FUTAR|FUTÁR|BUDAPEST)/.test(sourceProvider))||rail))return changed;
   const assignText=(targetKey,keys)=>{const v=pick(source,keys);if(!real(v))return;if(!real(target[targetKey])||opts.overwriteReal===true){if(target[targetKey]!==String(v).trim()){target[targetKey]=String(v).trim();changed=true;}}};
   assignText('forgalmi',['forgalmi','forgalmiSzam','forgalmi_szam','forgalmiNumber','forgalmi_number','trafficNumber','traffic_number','serviceNumber','service_number']);
   assignText('vehicleType',['vehicleType','vehicle_type','vehicleTypeName','vehicle_type_name','vehicleTypeDescription','vehicle_type_description','typeName','type_name','jarmutipus','jarmu_tipus']);
   const low=boolValue(pick(source,['lowFloor','low_floor','lowfloor','lowFloorVehicle','low_floor_vehicle','isLowFloor','is_low_floor','alacsonypadlos','alacsonypadlós']));
   if(low!==null&&(target.lowFloor===null||target.lowFloor===undefined||opts.overwriteReal===true)&&target.lowFloor!==low){target.lowFloor=low;changed=true;}
   const delay=pick(source,['delaySeconds','delay_seconds']);
   if(delay!==undefined&&Number.isFinite(Number(delay))&&(target.delaySeconds===null||target.delaySeconds===undefined||target.delaySeconds===''||opts.overwriteReal===true)){const n=Number(delay);if(target.delaySeconds!==n){target.delaySeconds=n;changed=true;}}
   return changed;
 };
 document.addEventListener('attila:address-updated',e=>{
   const c=e.detail||{};const loc=byId('attilaWeatherLocation');if(!loc||!Number.isFinite(+c.lat)||!Number.isFinite(+c.lon))return;
   const a=c.address;const label=a?.label||'NINCS ADAT – a földrajzi név nem érhető el';
   loc.innerHTML='<b>MÉRÉS HELYE:</b> '+safe(label)+'<br><b>Cím:</b> '+safe(addressText(a))+'<br><b>Koordináták:</b> '+Number(c.lat).toFixed(5)+', '+Number(c.lon).toFixed(5)+'<br><span class="attila-weather-muted">Forrás: OpenStreetMap / Nominatim fordított címkeresés; a cím a GPS-koordinátához közeli térképi cím.</span>';
 });
 // Ha nincs GPS, az időjárás helye lehet a térkép középpontja; ezt külön jelöljük, nem GPS-ként.
 async function updateWeatherPlace(){
   const panel=byId('attilaWeatherPanel');if(!panel||panel.hidden)return;
   let c=currentCoords();
   if(!c){try{if(typeof map!=='undefined'&&map&&typeof map.getCenter==='function'){const center=map.getCenter();if(Number.isFinite(+center.lat)&&Number.isFinite(+center.lng))c={lat:+center.lat,lon:+center.lng,source:'A térkép középpontja (nem GPS-helyzet)'};}}catch(e){}}
   if(!c)return;
   const a=await reverseAddress(c.lat,c.lon);
   const loc=byId('attilaWeatherLocation');if(!loc)return;
   loc.innerHTML='<b>MÉRÉS HELYE:</b> '+safe(a?.label||'NINCS ADAT – földrajzi név nem érhető el')+'<br><b>Cím:</b> '+safe(addressText(a))+'<br><b>Helyadat forrása:</b> '+safe(c.source)+'<br><b>Koordináták:</b> '+c.lat.toFixed(5)+', '+c.lon.toFixed(5)+'<br><span class="attila-weather-muted">Forrás: OpenStreetMap / Nominatim fordított címkeresés; a cím térképi címfeloldás, nem hivatalos lakcím-igazolás.</span>';
 }
 byId('attilaWeatherToggle')?.addEventListener('click',()=>setTimeout(updateWeatherPlace,80));
 byId('attilaWeatherRefresh')?.addEventListener('click',()=>setTimeout(updateWeatherPlace,80));
 function boot(){const c=currentCoords();if(c)updateAddress(c.lat,c.lon,c.source);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else setTimeout(boot,0);
})();
</script>


<!-- FIX26: telefonos olvashatóság, teljes nézet és állandó visszaút; PDF FIX25 megőrizve -->
<style id="attila-fix26-mobile-restore">
@media(max-width:700px){
 html{font-size:17px!important;-webkit-text-size-adjust:100%!important}
 body{font-size:17px!important;line-height:1.42!important}
 #side,#side .panel,#side section,#regionalRealtimeCards,#attiMavRealtimePanel,#githubPdfReaderOverlay{font-size:16px!important}
 #side .small,.small,#regionalRealtimeStatus,#attiMavRealtimeStatus,#attiMavRealtimeRows,#githubPdfReaderHint{font-size:15px!important;line-height:1.4!important}
 button,input,select,textarea{font-size:16px!important;min-height:42px;max-width:100%;box-sizing:border-box}
 .vehicleCard,.vehicle-card{font-size:16px!important;padding:11px!important}
 .vehicleTitle,.vehicleTop{font-size:17px!important;line-height:1.35!important}
 .field{gap:8px!important;grid-template-columns:minmax(115px,42%) minmax(0,1fr)!important;font-size:15px!important;line-height:1.35!important}
 .field b{font-size:14px!important}.field span{font-size:16px!important;overflow-wrap:anywhere}
 #regionalRealtimeBody td,#regionalRealtimeBody th{font-size:15px!important;padding:8px!important}
 #githubPdfReaderOverlay{padding:5px!important}
 #githubPdfReaderOverlay iframe{min-height:0!important}
 .attila-mobile-panel-fullscreen{padding:10px!important;padding-bottom:calc(18px + env(safe-area-inset-bottom))!important}
 .attila-panel-fullscreen-toggle{font-size:15px!important;min-height:42px!important;padding:8px 10px!important;white-space:normal!important}
}
#attilaFix26GlobalBack{display:none;position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147483646;padding:12px 15px;border:2px solid #80d6ff;border-radius:12px;background:#10364a;color:#fff;font-size:16px;font-weight:900;box-shadow:0 3px 16px #0009}
@media(max-width:700px){#attilaFix26GlobalBack{max-width:calc(100vw - 20px)}}
</style>
<script id="attila-fix26-fullscreen-back-repair">
(function(){
 'use strict';
 function setup(){
   var back=document.getElementById('attilaFix26GlobalBack');
   if(!back){back=document.createElement('button');back.id='attilaFix26GlobalBack';back.type='button';back.textContent='↩ VISSZA A TELJES LISTÁHOZ';document.body.appendChild(back);}
   function refreshBack(){var active=!!document.querySelector('.attila-mobile-panel-fullscreen');back.style.display=active?'block':'none';}
   function closePanel(){var panels=[...document.querySelectorAll('.attila-mobile-panel-fullscreen')];panels.forEach(function(p){p.classList.remove('attila-mobile-panel-fullscreen');});document.body.style.overflow='';document.querySelectorAll('.attila-panel-fullscreen-toggle').forEach(function(b){b.textContent='⛶ PANEL TELJES KÉPERNYŐ';});refreshBack();}
   back.onclick=closePanel;
   document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('.attila-panel-fullscreen-toggle'):null;if(b)setTimeout(refreshBack,0);},true);
   document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanel();});
   // Külön teljes nézet gombot minden érdemi panelhez adunk, akkor is, ha a panel nem a régi #side alatt van.
   var selectors=['#side .panel','#regionalRealtimeStatus','#regionalRealtimeCards','#attiMavRealtimePanel','#fonokPanel','#githubPdfList'];
   var found=new Set();selectors.forEach(function(sel){document.querySelectorAll(sel).forEach(function(el){var p=el.matches('.panel')?el:el.closest('.panel')||el;if(found.has(p))return;found.add(p);if(p.id==='map'||p.id==='githubPdfReaderOverlay')return;if(p.querySelector('.attila-panel-fullscreen-toggle'))return;var h=p.querySelector('h3,h2,.vehicleTitle')||p.firstElementChild;if(!h)return;var b=document.createElement('button');b.type='button';b.className='attila-panel-fullscreen-toggle';b.textContent='⛶ PANEL TELJES KÉPERNYŐ';b.addEventListener('click',function(){var on=p.classList.toggle('attila-mobile-panel-fullscreen');document.body.style.overflow=on?'hidden':'';b.textContent=on?'✕ VISSZA A TELJES LISTÁHOZ':'⛶ PANEL TELJES KÉPERNYŐ';if(on){p.style.display='block';p.scrollTop=0;}refreshBack();});h.appendChild(b);});});
   refreshBack();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
</script>


<script id="attila-calendar-and-back-v1">
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const pad=n=>String(n).padStart(2,'0');
 function isoWeekInfo(date){
   const d=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
   const day=d.getUTCDay()||7; d.setUTCDate(d.getUTCDate()+4-day);
   const yearStart=new Date(Date.UTC(d.getUTCFullYear(),0,1));
   const week=Math.ceil((((d-yearStart)/86400000)+1)/7);
   const dec28=new Date(Date.UTC(date.getFullYear(),11,28));
   const decDay=dec28.getUTCDay()||7; dec28.setUTCDate(dec28.getUTCDate()+4-decDay);
   const weeks=Math.ceil((((dec28-new Date(Date.UTC(dec28.getUTCFullYear(),0,1)))/86400000)+1)/7);
   return {week,weeks};
 }
 function update(){
   const now=new Date(), y=now.getFullYear();
   const start=new Date(y,0,1), next=new Date(y+1,0,1);
   const total=Math.round((next-start)/86400000);
   const elapsed=Math.floor((new Date(y,now.getMonth(),now.getDate())-start)/86400000)+1;
   const remaining=total-elapsed, ep=elapsed/total*100, rp=remaining/total*100;
   const set=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
   set('atcalElapsed',elapsed+' nap');set('atcalRemaining',remaining+' nap');
   set('atcalElapsedPct',ep.toFixed(1).replace('.',',')+'%');set('atcalRemainingPct',rp.toFixed(1).replace('.',',')+'%');
   set('atcalYearPct',ep.toFixed(1).replace('.',',')+'%');
   const bar=$('atcalProgress');if(bar)bar.style.width=ep+'%';
   const wi=isoWeekInfo(now);set('atcalWeek',wi.week+'. hét');
   set('atcalParity',wi.week%2===0?'PÁROS HÉT':'PÁRATLAN HÉT');
   set('atcalEven',Math.floor(wi.weeks/2));set('atcalOdd',Math.ceil(wi.weeks/2));
   set('atcalDate',new Intl.DateTimeFormat('hu-HU',{year:'numeric',month:'2-digit',day:'2-digit',weekday:'long'}).format(now));
   set('atcalClock',pad(now.getHours())+':'+pad(now.getMinutes())+':'+pad(now.getSeconds()));
 }
 update();setInterval(update,1000);
 if(!$('attilaUniversalBack')){
   const b=document.createElement('button');b.id='attilaUniversalBack';b.type='button';b.textContent='↩ VISSZA';b.title='Vissza az előző alkalmazásnézethez';
   b.addEventListener('click',function(){
     const fs=document.getElementById('attilaMapFullscreenBtn');
     if(fs&&/VISSZA A PANELHEZ|VISSZA/i.test(fs.textContent)){fs.click();return;}
     const open=document.querySelector('.attila-mobile-panel-fullscreen');
     if(open){open.classList.remove('attila-mobile-panel-fullscreen');document.body.style.overflow='';return;}
     const weather=document.getElementById('attilaWeatherPanel');
     if(weather&&weather.hidden===false){const c=document.getElementById('attilaWeatherClose');if(c)c.click();return;}
     if(history.length>1){history.back();}else{window.scrollTo({top:0,behavior:'smooth'});}
   });document.body.appendChild(b);
 }
 // Open third-party pages in a separate tab so this live app, its feeds and search state remain open.
 document.querySelectorAll('#attilaExternalQuickLinks a[href]').forEach(a=>{try{const u=new URL(a.href,location.href);if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer';}}catch(e){}});
})();
</script>


<div id="fonokPhoneOverlay" hidden role="dialog" aria-modal="true" aria-labelledby="fonokPhoneTitle">
  <div id="fonokPhoneShell">
    <button id="fonokPhoneClose" type="button">✕ BEZÁRÁS</button>
    <header id="fonokPhoneTop"><h2 id="fonokPhoneTitle">FŐNÖK-Diagnosztika</h2><p>Rendszerellenőrzés…</p></header>
    <section class="fonokPhoneBox" id="fonokPhoneResult">
      <div id="fonokPhoneResultLabel">Eredmény:</div>
      <div><span id="fonokPhonePercent">—%</span><span id="fonokPhoneCheck">✓</span></div>
      <div id="fonokPhoneVerdict">Ellenőrzés folyamatban…</div>
    </section>
    <section class="fonokPhoneBox"><div class="fonokPhoneLine"><span class="fonokPhoneIcon">⚙</span><div><b>Művelet:</b><br>Teljes rendszerellenőrzés</div></div></section>
    <section class="fonokPhoneBox"><div class="fonokPhoneLine"><span class="fonokPhoneIcon">▥</span><div><b>Hol akad el?</b><br><span id="fonokPhoneFault">Vizsgálat folyamatban…</span></div></div></section>
    <section class="fonokPhoneBox" id="fonokPhoneUrls"><div class="fonokPhoneLine"><span class="fonokPhoneIcon">🔗</span><div><b>Külső URL / Elérési címek:</b></div></div><a href="https://bkk.hu/" target="_blank" rel="noopener">✓ https://bkk.hu/</a><a href="https://adat.bkk.hu/gtfs/" target="_blank" rel="noopener">✓ https://adat.bkk.hu/gtfs/</a></section>
    <section class="fonokPhoneBox" id="fonokPhoneLog"><div class="fonokPhoneLine"><span class="fonokPhoneIcon">✔</span><b>Részletes log:</b></div><div id="fonokPhoneDetails">A vizsgálati eredményekre vár…</div></section>
    <div id="fonokPhoneDone">Ellenőrzés folyamatban…</div>
  </div>
</div>


<script id="attila-fix30-matrix-balhe-fonok-js">
(function(){"use strict";
const $=id=>document.getElementById(id);
/* MÁTRIX: négy egyeztetett mód, külön BE/KI kapcsolóval. */
const MATRIX_KEY="attilaFix30MatrixPrefs";
const modes={day:{label:"SIMA NAPPALI",cls:"",power:false},eco:{label:"ENERGIATAKARÉKOS MATRIX",cls:"attila-matrix-eco",power:true},full:{label:"TELJES FÉNYŰ MATRIX",cls:"attila-matrix-full",power:true},amber:{label:"AMBER MATRIX",cls:"attila-matrix-amber",power:true}};
let matrixMode="day",matrixOn=false;
function applyMatrix(){
  document.body.classList.remove("attila-matrix-eco","attila-matrix-full","attila-matrix-amber");
  if(matrixOn&&modes[matrixMode]?.cls)document.body.classList.add(modes[matrixMode].cls);
  const p=$("attilaMatrixPower"),m=$("attilaMatrixMode"),st=$("attilaMatrixStatus");
  if(p){p.textContent=matrixOn?"MÁTRIX: BE":"MÁTRIX: KI";p.setAttribute("aria-pressed",matrixOn?"true":"false");}
  if(m)m.value=matrixMode;
  if(st)st.textContent=matrixOn?(modes[matrixMode]?.label||"MÁTRIX")+" · bekapcsolva":(matrixMode==="day"?"Sima nappali mód · MÁTRIX kikapcsolva":"MÁTRIX kikapcsolva · kiválasztva: "+modes[matrixMode].label);
  try{localStorage.setItem(MATRIX_KEY,JSON.stringify({mode:matrixMode,on:matrixOn}));}catch(e){}
  setTimeout(()=>{try{window.dispatchEvent(new Event("resize"));}catch(e){}},80);
}
function initMatrix(){try{const v=JSON.parse(localStorage.getItem(MATRIX_KEY)||"null");if(v&&modes[v.mode]){matrixMode=v.mode;matrixOn=!!v.on;}}catch(e){}
  if(matrixMode==="day")matrixOn=false;
  $("attilaMatrixPower")?.addEventListener("click",()=>{if(!matrixOn){if(matrixMode==="day")matrixMode="eco";matrixOn=true;}else matrixOn=false;applyMatrix();});
  $("attilaMatrixMode")?.addEventListener("change",e=>{matrixMode=modes[e.target.value]?e.target.value:"day";matrixOn=matrixMode!=="day";applyMatrix();});
  applyMatrix();
}
/* BALHÉ: BKK GTFS-RT Alerts.pb tényleges feed; egyéb szolgáltatóknál üres állapot, amíg nincs hivatalos feed. */
const balheEnabled={BKK:false,VOLAN:false,MAV:false,GYERMEKVASUT:false};
const officialInfo={BKK:"https://bkk.hu/",VOLAN:"https://www.volanbusz.hu/",MAV:"https://www.mavcsoport.hu/",GYERMEKVASUT:"https://gyermekvasut.hu/"};
function balheEsc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function balheState(provider,msg){const el=$("balhe"+provider+"State");if(el)el.textContent=msg;}
function balheSetVisible(provider){const box=$("balhe"+provider+"Events"),btn=document.querySelector('[data-balhe-toggle="'+provider+'"]');if(box)box.hidden=!balheEnabled[provider];if(btn){btn.textContent="KAPCSOLÓ: "+(balheEnabled[provider]?"BE":"KI");btn.setAttribute("aria-pressed",balheEnabled[provider]?"true":"false");}}
function translated(t){if(!t)return "NINCS ADAT";const a=t.translation||[];const hu=a.find(x=>String(x.language||"").toLowerCase().startsWith("hu"));return String((hu||a[0]||{}).text||"NINCS ADAT");}
function epochText(v){const n=Number(v);return Number.isFinite(n)&&n>0?new Date(n*1000).toLocaleString("hu-HU"):"NINCS ADAT";}
function alertIsActive(period,now){if(!period||!period.length)return true;return period.some(p=>{const a=Number(p.start||0),b=Number(p.end||0);return (!a||a<=now)&&(!b||b>=now);});}
function alertEntityText(list,key){const vals=[...new Set((list||[]).map(x=>String(x?.[key]||"").trim()).filter(Boolean))];return vals.length?vals.join(", "):"NINCS ADAT";}
function renderBalheEvents(provider,events,statusText){
  const box=$("balhe"+provider+"Events");if(!box)return;
  if(!events.length){box.innerHTML="<div class='balheEvent'>NINCS ADAT – a hivatalos eseményfeedben jelenleg nincs feldolgozható, aktív esemény.</div>";}
  else box.innerHTML=events.map(e=>"<article class='balheEvent'><dl>"+
    [["ESEMÉNY",e.event||"NINCS ADAT"],["SZOLGÁLTATÓ",provider],["HELYSZÍN",e.place||"NINCS ADAT"],["JÁRAT",e.route||"NINCS ADAT"],["KEZDETE",e.start||"NINCS ADAT"],["ÁLLAPOT",e.state||"NINCS ADAT"],["FORRÁS",e.source||"NINCS ADAT"]].map(([k,v])=>"<dt>"+k+"</dt><dd>"+balheEsc(v)+"</dd>").join("")+"</dl>"+(e.url?"<a class='balheSource' href='"+balheEsc(e.url)+"' target='_blank' rel='noopener'>HIVATALOS ESEMÉNYFORRÁS ↗</a>":"")+"</article>").join("");
  balheState(provider,statusText);
}
async function refreshBkkAlerts(){
  balheState("BKK","BKK Alerts.pb lekérés folyamatban…");
  const box=$("balheBKKEvents");if(box)box.hidden=!balheEnabled.BKK;
  try{
    if(typeof getKey!=="function"||!getKey()){balheState("BKK","NINCS ADAT – a BKK GTFS-RT Alerts feed lekéréséhez BKK API-kulcs szükséges.");renderBalheEvents("BKK",[],"NINCS ADAT – nincs megadott BKK API-kulcs.");return;}
    if(typeof fonokRequest!=="function")throw new Error("BKK feed-lekérő függvény nem elérhető.");
    const url="https://go.bkk.hu/api/query/v1/ws/gtfs-rt/full/Alerts.pb";
    const res=await fonokRequest(url,"Alerts");
    if(!res.ok)throw new Error("HTTP "+(res.status||"NINCS VÁLASZ")+" · "+(res.detail||"NINCS ADAT"));
    if(typeof loadProto!=="function")throw new Error("GTFS-RT protobuf definíció nem érhető el.");
    await loadProto();
    const FeedMessage=protoRoot.lookupType("transit_realtime.FeedMessage");
    const feed=FeedMessage.decode(new Uint8Array(res.buffer));
    const now=Math.floor(Date.now()/1000),events=[];
    for(const entity of (feed.entity||[])){
      const a=entity.alert;if(!a)continue;
      const periods=a.activePeriod||[];if(!alertIsActive(periods,now))continue;
      const informed=a.informedEntity||[];
      const routes=alertEntityText(informed,"routeId");
      const stops=alertEntityText(informed,"stopId");
      const trip=alertEntityText(informed.map(x=>({tripId:x?.trip?.tripId})),"tripId");
      const starts=periods.map(x=>Number(x.start||0)).filter(x=>x>0);
      const header=translated(a.headerText),desc=translated(a.descriptionText);
      const urlText=translated(a.url);
      const evText=header!=="NINCS ADAT"?header:(desc!=="NINCS ADAT"?desc:"BKK közlekedési figyelmeztetés");
      const p=[];if(stops!=="NINCS ADAT")p.push("GTFS stop_id: "+stops);if(routes!=="NINCS ADAT")p.push("GTFS route_id: "+routes);if(!p.length&&trip!=="NINCS ADAT")p.push("GTFS trip_id: "+trip);
      events.push({event:evText,place:p.join(" · ")||"NINCS ADAT",route:routes!=="NINCS ADAT"?routes:trip,start:starts.length?epochText(Math.min(...starts)):"NINCS ADAT",state:"FENNÁLL – a BKK GTFS-RT aktív periódusa szerint",source:"BKK GTFS-RT Alerts.pb",url:urlText!=="NINCS ADAT"?urlText:"https://bkk.hu/"});
    }
    renderBalheEvents("BKK",events,"BKK GTFS-RT Alerts.pb · HTTP 200 · "+events.length+" aktív esemény · frissítve: "+new Date().toLocaleTimeString("hu-HU"));
  }catch(e){renderBalheEvents("BKK",[],"BKK ESEMÉNYFEED HIBA: "+(e?.message||String(e)));}
}
function initBalhe(){
  document.querySelectorAll("[data-balhe-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const p=btn.dataset.balheToggle;balheEnabled[p]=!balheEnabled[p];balheSetVisible(p);if(p==="BKK"&&balheEnabled[p])refreshBkkAlerts();}));
  document.querySelectorAll("[data-balhe-refresh]").forEach(btn=>btn.addEventListener("click",()=>{const p=btn.dataset.balheRefresh;if(p==="BKK")refreshBkkAlerts();else balheState(p,"NINCS ADAT – ebben a HTML-ben nincs csatlakoztatott, hivatalos, géppel feldolgozható "+p+" eseményfeed. A hivatalos tájékoztató hivatkozása elérhető a panelen.");}));
}
/* FŐNÖK – a meglévő, valós diagnosztikai táblából készít telefonos nézetet. */
let fonokObserver=null;
function renderFonokPhone(){
  const panel=$("fonokPanel"),summary=$("fonokSummary"),body=$("fonokBody");
  if(!panel||!summary||!body)return;
  const rows=[...body.querySelectorAll("tr")];
  const statuses=rows.map(tr=>tr.querySelector("td:last-child"));
  const ok=statuses.filter(td=>td&&(td.classList.contains("fok")||td.querySelector(".fok"))).length;
  const err=statuses.filter(td=>td&&(td.classList.contains("ferr")||td.querySelector(".ferr")||/HIBA|HTTP [45]/i.test(td.textContent))).length;
  const warn=Math.max(0,statuses.length-ok-err);
  const total=statuses.length;
  const pct=total?Math.round(ok/total*100):0;
  const percent=$("fonokPhonePercent"),verdict=$("fonokPhoneVerdict"),fault=$("fonokPhoneFault"),done=$("fonokPhoneDone"),details=$("fonokPhoneDetails"),check=$("fonokPhoneCheck");
  if(percent)percent.textContent=total?pct+"%":"—%";
  if(verdict)verdict.textContent=!total?"Ellenőrzés folyamatban…":(err?"HIBA TALÁLHATÓ":warn?"RÉSZLEGES EREDMÉNY – FIGYELMEZTETÉSEK":"Minden ellenőrzött pont rendben.");
  if(check)check.textContent=err?"!":warn?"△":"✓";
  const raw=(summary.textContent||"").trim();
  const m=raw.match(/ELSŐ HIBAPONT:\s*([\s\S]*?)(?:Jelenlegi járműobjektum:|$)/i);
  if(fault)fault.textContent=m?m[1].trim().replace(/\s+/g," "):(raw||"NINCS ADAT");
  if(done)done.textContent=!total?"Ellenőrzés folyamatban…":(err?"Javítandó adatút van.":warn?"Ellenőrzés befejezve · részleges eredménnyel.":"Ellenőrzés befejezve.");
  if(details){const table=panel.querySelector(".fonokWrap table");if(table){const clone=table.cloneNode(true);clone.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));details.replaceChildren(clone);}else details.textContent=raw||"NINCS ADAT";}
  const subtitle=$("fonokPhoneTop")?.querySelector("p");if(subtitle)subtitle.textContent=total?("Rendszerellenőrzés · "+total+" vizsgálati sor · "+ok+" OK / "+warn+" figyelmeztetés / "+err+" hiba"):"Rendszerellenőrzés…";
}
function openFonokPhone(){
  const overlay=$("fonokPhoneOverlay");if(!overlay)return;
  overlay.hidden=false;document.body.style.overflow="hidden";renderFonokPhone();
  if(fonokObserver)fonokObserver.disconnect();
  const panel=$("fonokPanel");if(panel){fonokObserver=new MutationObserver(()=>renderFonokPhone());fonokObserver.observe(panel,{subtree:true,childList:true,characterData:true});}
  // A diagnosztika hálózati lekérései aszinkronak; a tábla változásait figyeljük, nem indítunk második lekérdezést.
}
function closeFonokPhone(){const overlay=$("fonokPhoneOverlay");if(overlay)overlay.hidden=true;document.body.style.overflow="";if(fonokObserver){fonokObserver.disconnect();fonokObserver=null;}}
function initFonokPhone(){
  // Capture fázisban csak a képernyőt nyitja meg; a meglévő gombkezelő futtatja az egyetlen runFonok diagnosztikát.
  $("fonokBtn")?.addEventListener("click",openFonokPhone,{capture:true});
  $("fonokPhoneClose")?.addEventListener("click",closeFonokPhone);
  $("fonokPhoneDone")?.addEventListener("click",closeFonokPhone);
  $("fonokPhoneOverlay")?.addEventListener("click",e=>{if(e.target===$("fonokPhoneOverlay"))closeFonokPhone();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("fonokPhoneOverlay")?.hidden)closeFonokPhone();});
}
function init(){initMatrix();initBalhe();initFonokPhone();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
</script>

<div id="attilaMatrixEdgeLeft" class="attilaMatrixEdge" aria-hidden="true"></div><div id="attilaMatrixEdgeRight" class="attilaMatrixEdge" aria-hidden="true"></div>

<div id="attilaCalculationsOverlay" hidden role="dialog" aria-modal="true" aria-labelledby="attilaCalculationsTitle">
  <div class="fix32CalcWindow">
    <div class="fix32CalcHeader"><div><b id="attilaCalculationsTitle">🧮 SZÁMÍTÁSOK</b><small>Kereskedelmi · százalék · kedvezmény · három adatból hiányzó érték</small></div><button id="attilaCalculationsClose" type="button">✕ BEZÁRÁS</button></div>
    <div class="fix32CalcTabs" role="tablist">
      <button type="button" class="active" data-calc-tab="vat">KERESKEDELMI · NETTÓ / ÁFA / BRUTTÓ</button>
      <button type="button" data-calc-tab="percent">SZÁZALÉK-SZÁMÍTÁS</button>
      <button type="button" data-calc-tab="discount">KEDVEZMÉNY / AKCIÓS ÁR</button>
      <button type="button" data-calc-tab="margin">ÁRRÉS / HASZONKULCS</button>
      <button type="button" data-calc-tab="three">BÁRMELY 2 ADATBÓL A 3.</button>
    </div>
    <section class="fix32CalcPage active" data-calc-page="vat">
      <h3>Nettó + ÁFA = bruttó</h3><p>Írj be kettőt, a harmadik automatikusan kiszámolódik. A mezők külön is szerkeszthetők.</p>
      <div class="fix32CalcGrid"><label>Nettó összeg<input id="vatNet" type="number" step="any" inputmode="decimal" placeholder="Nettó"></label><label>ÁFA összege<input id="vatAmount" type="number" step="any" inputmode="decimal" placeholder="ÁFA"></label><label>Bruttó összeg<input id="vatGross" type="number" step="any" inputmode="decimal" placeholder="Bruttó"></label><label>ÁFA-kulcs (%)<input id="vatRate" type="number" step="any" value="27" inputmode="decimal"></label></div>
      <div class="fix32CalcActions"><button id="vatCompute" type="button">HIÁNYZÓ ADAT KISZÁMÍTÁSA</button><button data-calc-clear="vat" type="button">MEZŐK TÖRLÉSE</button></div><div id="vatMessage" class="fix32CalcMessage">Bármely két összegből számolható a harmadik. Ha csak a nettó és az ÁFA-kulcs adott, az ÁFA és a bruttó is kiszámítható.</div>
    </section>
    <section class="fix32CalcPage" data-calc-page="percent">
      <h3>Alapösszeg · százalék · százalékos érték</h3><p>Alapösszeg × százalék ÷ 100 = érték. Bármelyik mező maradhat üresen.</p>
      <div class="fix32CalcGrid"><label>Alapösszeg<input id="pctBase" type="number" step="any" inputmode="decimal"></label><label>Százalék (%)<input id="pctRate" type="number" step="any" inputmode="decimal"></label><label>Kiszámított érték<input id="pctValue" type="number" step="any" inputmode="decimal"></label></div>
      <div class="fix32CalcActions"><button id="pctCompute" type="button">HIÁNYZÓ ADAT KISZÁMÍTÁSA</button><button data-calc-clear="percent" type="button">MEZŐK TÖRLÉSE</button></div><div id="pctMessage" class="fix32CalcMessage">Két kitöltött mezőből kiszámolja a harmadikat. Nulla alapnál az osztást nem végzi el.</div>
    </section>
    <section class="fix32CalcPage" data-calc-page="discount">
      <h3>Kereskedelmi kedvezmény / akciós ár</h3><p>Eredeti ár − kedvezmény összege = akciós ár. A kedvezmény százalékát is megadva a hiányzó adat kiszámolható.</p>
      <div class="fix32CalcGrid"><label>Eredeti ár<input id="discOriginal" type="number" step="any" inputmode="decimal"></label><label>Kedvezmény (%)<input id="discRate" type="number" step="any" inputmode="decimal"></label><label>Kedvezmény összege<input id="discAmount" type="number" step="any" inputmode="decimal"></label><label>Akciós ár<input id="discFinal" type="number" step="any" inputmode="decimal"></label></div>
      <div class="fix32CalcActions"><button id="discCompute" type="button">KEDVEZMÉNY KISZÁMÍTÁSA</button><button data-calc-clear="discount" type="button">MEZŐK TÖRLÉSE</button></div><div id="discMessage" class="fix32CalcMessage">Bármely megfelelő két adatból a hiányzó értéket számítja. A százalék és összeg kölcsönösen ellenőrizhető.</div>
    </section>
    <section class="fix32CalcPage" data-calc-page="margin">
      <h3>Árrés / haszonkulcs</h3><p>Beszerzési nettó ár és eladási nettó ár alapján számoljuk az árrést és a haszonkulcsot. Vagy az eladási árból és az árrésből visszaszámoljuk a beszerzési árat.</p>
      <div class="fix32CalcGrid"><label>Beszerzési nettó ár<input id="marginCost" type="number" step="any" inputmode="decimal"></label><label>Eladási nettó ár<input id="marginSell" type="number" step="any" inputmode="decimal"></label><label>Árrés az eladási ár %-ában<input id="marginPercent" type="number" step="any" inputmode="decimal"></label><label>Haszonkulcs a beszerzési ár %-ában<input id="markupPercent" type="number" step="any" inputmode="decimal"></label><label>Árrés összege<input id="marginAmount" type="number" step="any" inputmode="decimal"></label></div>
      <div class="fix32CalcActions"><button id="marginCompute" type="button">ÁRRÉS / HASZON KISZÁMÍTÁSA</button><button data-calc-clear="margin" type="button">MEZŐK TÖRLÉSE</button></div><div id="marginMessage" class="fix32CalcMessage">A százalékok definíciója: árrés = (eladási − beszerzési) / eladási; haszonkulcs = (eladási − beszerzési) / beszerzési.</div>
    </section>
    <section class="fix32CalcPage" data-calc-page="three">
      <h3>Általános háromadatos számító</h3><p>Válaszd ki a kapcsolatot, tölts ki két adatot, és kiszámítjuk a harmadikat.</p>
      <div class="fix32CalcGrid"><label>Kapcsolat<select id="threeRelation"><option value="add">C = A + B</option><option value="sub">C = A − B</option><option value="mul">C = A × B</option><option value="div">C = A ÷ B</option><option value="percent">C = A × B / 100</option></select></label><label>A adat<input id="threeA" type="number" step="any" inputmode="decimal"></label><label>B adat<input id="threeB" type="number" step="any" inputmode="decimal"></label><label>C adat<input id="threeC" type="number" step="any" inputmode="decimal"></label></div>
      <div class="fix32CalcActions"><button id="threeCompute" type="button">HIÁNYZÓ A / B / C KISZÁMÍTÁSA</button><button data-calc-clear="three" type="button">MEZŐK TÖRLÉSE</button></div><div id="threeMessage" class="fix32CalcMessage">A képlet alapján a három mező bármelyik egyetlen hiányzó értékét megkeresi.</div>
    </section>
  </div>
</div>


<style id="attila-fix32-layout-search-matrix-calc">
/* FIX32 – a három felső kezelősáv és a térkép/sidebar nem fedheti egymást. */
#attilaUtilityBar{display:none!important}
@media(min-width:761px){
 #header{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;z-index:30000!important}
 #attilaMatrixBar{position:fixed!important;left:0!important;right:0!important;width:100%!important;z-index:29000!important;box-sizing:border-box}
 #attilaExternalQuickLinks{position:fixed!important;left:0!important;right:0!important;width:100%!important;z-index:28000!important;box-sizing:border-box}
 #map{position:fixed!important;left:0!important;right:410px!important;bottom:0!important;top:var(--fix32-content-top,190px)!important;max-width:calc(100vw - 410px)!important}
 #side{position:fixed!important;top:var(--fix32-content-top,190px)!important;right:0!important;bottom:0!important;width:410px!important;max-width:410px!important;overflow-y:auto!important;overflow-x:hidden!important;box-sizing:border-box}
}
@media(max-width:760px){
 html,body{width:100%!important;min-width:0!important;overflow-x:hidden!important;overflow-y:auto!important}
 #header{position:sticky!important;top:0!important;left:auto!important;right:auto!important;width:100%!important;min-height:0!important;z-index:30000!important}
 #attilaMatrixBar{position:relative!important;top:auto!important;left:auto!important;right:auto!important;width:100%!important;z-index:100!important;display:flex!important;flex-wrap:wrap!important}
 #attilaExternalQuickLinks{position:relative!important;top:auto!important;left:auto!important;right:auto!important;width:100%!important;z-index:100!important}
 #map{position:relative!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;width:100%!important;max-width:100%!important;height:44vh!important;min-height:280px!important}
 #side{position:relative!important;top:auto!important;right:auto!important;bottom:auto!important;width:100%!important;max-width:100%!important;height:auto!important;overflow:visible!important;padding:8px!important;border-left:0!important}
 #side>*{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}
 #side .panel,#side section,.panelBody{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}
 #side .row{min-width:0!important;max-width:100%!important;flex-wrap:wrap!important}
 #side .searchGrid,.search6,.fix32SearchGrid{min-width:0!important;width:100%!important;grid-template-columns:1fr!important}
 #side input,#side select,#side button{max-width:100%!important;min-width:0!important}
 #vehicleList,.vehicleCard,#regionalRealtimeCards{width:100%!important;max-width:100%!important;min-width:0!important}
}
#side>*{width:100%;max-width:100%;min-width:0;box-sizing:border-box}
#attilaCalendarPanel,#balheDashboard,#fonokPanel,#commonStopPanel,#userNearestStopsPanel,#pdfLibraryPanel,#fix32SixSearchPanel,#fix32StopIdOnlyPanel,#fix32VehicleFocusPanel,#fix33VolanMatrixPanel,#fix34MavMatrixPanel{position:relative!important;float:none!important;clear:both!important;transform:none!important;margin:0 0 12px!important;width:100%!important;max-width:100%!important;min-width:0!important}
#attilaWeatherPanel{z-index:40000!important}
#vehicleList{display:grid!important;grid-template-columns:1fr!important;gap:8px!important;contain:none!important}
.vehicleCard{display:block!important;position:relative!important;float:none!important;width:100%!important;max-width:100%!important;min-width:0!important;content-visibility:visible!important}
#regionalRealtimeCards{display:grid!important;grid-template-columns:1fr!important;gap:8px!important}
.fix32SearchGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.fix32SearchBox{min-width:0;border:1px solid #2d694b;border-radius:10px;padding:10px;background:#06140d;display:flex;flex-direction:column;gap:7px}
.fix32SearchBox h4{margin:0;color:#ffe477;font-size:14px;line-height:1.25}
.fix32SearchBox input,.fix32SearchBox select{width:100%;background:#f1f5f3;color:#102016;min-height:42px}
.fix32SearchBox button{min-height:42px}
.fix32SearchResult{font-size:13px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;color:#c9f5d8;margin-top:3px}
.fix32SearchResult .fix32Hit{display:block;text-align:left;width:100%;margin:5px 0;padding:9px;border:1px solid #35734e;background:#0b2617;color:#e7fff0;white-space:normal}
.fix32IdRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.fix32IdRow input{min-width:0;width:100%;background:#f1f5f3;color:#102016;min-height:44px}
.fix32IdRow button{min-height:44px}
.fix32ProviderCounts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:7px 0 12px}
.fix32ProviderCounts>div{display:flex;justify-content:space-between;align-items:center;gap:6px;min-width:0;padding:8px;border:1px solid #315c46;border-radius:8px;background:#08180f;font-size:12px}
.fix32ProviderCounts strong{color:#aaffc4;white-space:nowrap}
.fix32VehicleFields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.fix32VehicleField{min-width:0;padding:8px;border:1px solid #345c48;border-radius:7px;background:#08150e;overflow-wrap:anywhere}
.fix32VehicleField b{display:block;color:#ffe477;font-size:11px;margin-bottom:3px}
.fix32VehicleField span{display:block;color:#e4ffec;font-size:13px;font-weight:700;overflow-wrap:anywhere}
.fix32VehicleEmpty{padding:12px;border:1px dashed #43825b;border-radius:8px;color:#c7e9d2}
.fix32ProviderLists{display:grid;grid-template-columns:1fr;gap:8px;margin-top:12px}
.fix32ProviderLists>div{border:1px solid #294d39;border-radius:8px;padding:9px;background:#06120b}
.fix32ProviderLists h4{margin:0 0 6px;color:#ffe477;font-size:13px}
.fix32ProviderLine{padding:6px 0;border-top:1px solid #234332;font-size:12px;line-height:1.4;overflow-wrap:anywhere}
.fix32Panel .panelBody{min-width:0;overflow-wrap:anywhere}
#attilaCalculationsButton{border:2px solid #61e89a!important;background:#0b321e!important;color:#d9ffe7!important;font-weight:900!important}
#attilaMatrixSideColor{min-width:90px;max-width:120px;background:#102017;color:#eaffef;border:1px solid #4a9567;border-radius:7px;padding:7px}
#attilaMatrixBrightness{width:95px;max-width:95px;accent-color:#65ff98}
#attilaMatrixBrightnessValue{min-width:38px;color:#f9e783;font-weight:900}
.attilaMatrixEdge{position:fixed;top:0;bottom:0;width:13px;z-index:39999;pointer-events:none;opacity:0;transition:opacity .18s ease;filter:blur(.25px)}
#attilaMatrixEdgeLeft{left:0;background:linear-gradient(90deg,var(--fix32-edge-color,#ff1937),transparent);box-shadow:0 0 12px var(--fix32-edge-color,#ff1937),0 0 28px var(--fix32-edge-color,#ff1937)}
#attilaMatrixEdgeRight{right:0;background:linear-gradient(270deg,var(--fix32-edge-color,#ff1937),transparent);box-shadow:0 0 12px var(--fix32-edge-color,#ff1937),0 0 28px var(--fix32-edge-color,#ff1937)}
#attilaCalculationsOverlay[hidden]{display:none!important}
#attilaCalculationsOverlay{position:fixed;inset:0;z-index:50000;background:rgba(0,0,0,.94);color:#eaffef;display:flex;align-items:stretch;justify-content:center;padding:12px;overflow:auto;overscroll-behavior:contain}
.fix32CalcWindow{width:min(1100px,100%);min-height:min(820px,100%);margin:auto;background:#06120b;border:2px solid #39d98a;border-radius:16px;box-shadow:0 0 26px #22d36c55;padding:12px;display:flex;flex-direction:column;gap:10px}
.fix32CalcHeader{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid #286243;padding-bottom:10px}
.fix32CalcHeader b{display:block;color:#7dffad;font-size:clamp(19px,3vw,27px)}
.fix32CalcHeader small{display:block;color:#b4d7c0;margin-top:4px}
.fix32CalcHeader button{min-height:42px}
.fix32CalcTabs{display:flex;flex-wrap:wrap;gap:6px}
.fix32CalcTabs button{flex:1 1 180px;min-height:42px;font-size:12px}
.fix32CalcTabs button.active{border-color:#ffe477;background:#36300a;color:#fff2a4;box-shadow:0 0 10px #ffd84d55}
.fix32CalcPage{display:none;overflow:auto;padding:8px 2px}
.fix32CalcPage.active{display:block}
.fix32CalcPage h3{margin:0 0 6px;color:#ffe477}
.fix32CalcPage p{color:#c4e6d1;font-size:13px}
.fix32CalcGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}
.fix32CalcGrid label{display:flex;flex-direction:column;gap:5px;color:#aaffc6;font-weight:800;font-size:13px;min-width:0}
.fix32CalcGrid input,.fix32CalcGrid select{width:100%;min-height:45px;background:#f4f8f5;color:#0b1a10;font-size:17px;font-weight:700}
.fix32CalcActions{display:flex;flex-wrap:wrap;gap:8px}
.fix32CalcActions button{min-height:44px}
.fix32CalcMessage{margin-top:10px;padding:10px;border:1px solid #37684a;border-radius:8px;color:#d7f7df;background:#0b1b11;white-space:pre-wrap;line-height:1.5}
@media(max-width:700px){
 #attilaMatrixBrightness{flex:1 1 80px}
 .fix32SearchGrid{grid-template-columns:1fr!important}
 .fix32IdRow{grid-template-columns:1fr}
 .fix32VehicleFields{grid-template-columns:1fr 1fr}
 .fix32CalcWindow{border-radius:10px;padding:9px}
 .fix32CalcGrid{grid-template-columns:1fr}
 .fix32CalcHeader{align-items:flex-start}
 .fix32CalcHeader button{font-size:12px;padding:8px}
 .fix32CalcTabs button{flex:1 1 100%;text-align:left}
 #attilaCalculationsOverlay{padding:0}
}
</style>

<script id="attila-fix32-streaming-zip-and-ui">
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const wait=()=>new Promise(r=>setTimeout(r,0));
  function readSlice(blob,start,end){
    const part=blob.slice(start,end);
    if(part&&typeof part.arrayBuffer==='function')return part.arrayBuffer();
    return new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=()=>reject(fr.error||new Error('iPhone fájlolvasási hiba'));fr.onabort=()=>reject(new Error('A ZIP olvasása megszakadt'));fr.readAsArrayBuffer(part);});
  }
  // ZIP entry olvasása 512 KB-os bemeneti darabokban, a többi állomány kibontása nélkül.
  window.attilaStreamZipText=async function(blob,entryName,onProgress){
    const f=window.fflate;if(!f||!f.Unzip||!f.UnzipInflate)throw new Error('A fflate streaming ZIP-könyvtár nem érhető el.');
    const wanted=String(entryName||'').toLowerCase();let found=false,fileDone=false,inputDone=false,settled=false,total=0,chunks=[];let resolveOuter,rejectOuter;
    const promise=new Promise((resolve,reject)=>{resolveOuter=resolve;rejectOuter=reject;});
    const finish=()=>{if(settled)return;if(inputDone&&fileDone){settled=true;const joined=new Uint8Array(total);let p=0;for(const c of chunks){joined.set(c,p);p+=c.length;}chunks=[];resolveOuter(new TextDecoder('utf-8').decode(joined));}};
    const fail=e=>{if(settled)return;settled=true;chunks=[];rejectOuter(e instanceof Error?e:new Error(String(e||'ZIP feldolgozási hiba')));};
    const unzip=new f.Unzip();unzip.register(f.UnzipInflate);
    unzip.onfile=file=>{
      const nm=String(file.name||'').replace(/\\/g,'/').toLowerCase();const base=nm.split('/').pop();
      if(!found&&base===wanted){found=true;file.ondata=(err,data,final)=>{if(err){fail(err);return;}if(data&&data.length){chunks.push(data.slice());total+=data.length;}if(typeof onProgress==='function')try{onProgress(total,Number(file.originalSize||0));}catch(e){}if(final){fileDone=true;finish();}};try{file.start();}catch(e){fail(e);}}
      else{try{file.terminate?.();}catch(e){}}
    };
    try{
      const step=512*1024,totalSize=Number(blob.size||0);
      if(typeof blob.stream==='function'&&typeof blob.stream().getReader==='function'){
        const reader=blob.stream().getReader();let read=0;
        while(true){const part=await reader.read();if(part.done)break;const dat=part.value instanceof Uint8Array?part.value:new Uint8Array(part.value);unzip.push(dat,false);read+=dat.length;if(typeof onProgress==='function'&&read% (8*step)<step)try{onProgress(total,totalSize?read/totalSize:0);}catch(e){}await wait();}
      }else{
        for(let offset=0;offset<totalSize;offset+=step){const ab=await readSlice(blob,offset,Math.min(totalSize,offset+step));unzip.push(new Uint8Array(ab),false);if(typeof onProgress==='function')try{onProgress(total,totalSize?Math.min(1,(offset+ab.byteLength)/totalSize):0);}catch(e){}await wait();}
      }
      unzip.push(new Uint8Array(0),true);inputDone=true;
      if(!found)fail(new Error('A ZIP archívumban nem található: '+entryName));
      else if(!fileDone){ // some fflate versions deliver final asynchronously
        await new Promise((resolve,reject)=>{const check=()=>{if(settled){resolve();return;}setTimeout(check,10);};check();});
      }
      finish();
    }catch(e){fail(e);}
    return await promise;
  };

  // FIX33: nagy stop_times.txt feldolgozása soronként; nem építjük fel a teljes óriási szöveget iPhone RAM-ban.
  window.attilaScanZipCsvRows=async function(blob,entryName,predicate,onProgress){
    const f=window.fflate;if(!f||!f.Unzip||!f.UnzipInflate)throw new Error('A fflate streaming ZIP-könyvtár nem érhető el.');
    let found=false,fileDone=false,inputDone=false,settled=false,resolveOuter,rejectOuter,header=null,pending='',matches=[],processed=0;
    const promise=new Promise((resolve,reject)=>{resolveOuter=resolve;rejectOuter=reject;});
    const parseLine=line=>{const a=[];let v='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===','&&!q){a.push(v);v='';}else v+=c;}a.push(v);return a;};
    const finish=()=>{if(!settled&&inputDone&&fileDone){settled=true;resolveOuter(matches);}};
    const fail=e=>{if(settled)return;settled=true;matches=[];rejectOuter(e instanceof Error?e:new Error(String(e||'GTFS ZIP feldolgozási hiba')));};
    const processLine=line=>{line=line.replace(/\r$/,'');if(!line)return;if(!header){header=parseLine(line.replace(/^\uFEFF/,'' )).map(x=>x.trim());return;}const cells=parseLine(line);const row={};for(let i=0;i<header.length;i++)row[header[i]]=cells[i]??'';processed++;try{if(!predicate||predicate(row))matches.push(row);}catch(e){fail(e);}if(onProgress&&processed%50000===0)try{onProgress(processed,matches.length);}catch(e){}};
    const unzip=new f.Unzip();unzip.register(f.UnzipInflate);
    unzip.onfile=file=>{const normalized=String(file.name||'').replace(/\\/g,'/').toLowerCase();if(!found&&normalized.split('/').pop()===String(entryName).toLowerCase()){found=true;const decoder=new TextDecoder('utf-8');file.ondata=(err,data,final)=>{if(err){fail(err);return;}try{pending+=decoder.decode(data||new Uint8Array(0),{stream:!final});let at;while((at=pending.indexOf('\n'))>=0){const line=pending.slice(0,at);pending=pending.slice(at+1);processLine(line);if(settled)return;}if(final){if(pending)processLine(pending);pending='';fileDone=true;finish();}}catch(e){fail(e);}};try{file.start();}catch(e){fail(e);}}else{try{file.terminate?.();}catch(e){}}};
    try{const step=512*1024,total=Number(blob?.size||0);if(!blob||total<22)throw new Error('A kiválasztott ZIP üres vagy hibás.');if(typeof blob.stream==='function'&&typeof blob.stream().getReader==='function'){const reader=blob.stream().getReader();while(true){const part=await reader.read();if(part.done)break;unzip.push(part.value instanceof Uint8Array?part.value:new Uint8Array(part.value),false);await wait();}}else{for(let offset=0;offset<total;offset+=step){const ab=await readSlice(blob,offset,Math.min(total,offset+step));unzip.push(new Uint8Array(ab),false);if(onProgress)try{onProgress(processed,matches.length);}catch(e){}await wait();}}unzip.push(new Uint8Array(0),true);inputDone=true;if(!found)fail(new Error('A ZIP archívumban nem található: '+entryName));else if(!fileDone)await new Promise(resolve=>{const check=()=>{if(settled||fileDone)resolve();else setTimeout(check,10);};check();});finish();}catch(e){fail(e);}return await promise;
  };

  // Top sávok mérése: desktopon a naptár, keresők és járműpanelek ne csússzanak a menüsor alá.
  function layout(){
    const header=$('header')||$('#header'),matrix=$('attilaMatrixBar'),links=$('attilaExternalQuickLinks'),map=$('map'),side=$('side');
    if(!header||!matrix||!links||!map||!side)return;
    if(window.innerWidth>760){
      const hh=header.offsetHeight||64;matrix.style.top=hh+'px';const mh=matrix.offsetHeight||50;links.style.top=(hh+mh)+'px';const lh=links.offsetHeight||45;const top=hh+mh+lh;
      document.documentElement.style.setProperty('--fix32-content-top',top+'px');map.style.top=top+'px';side.style.top=top+'px';
      map.style.position='fixed';side.style.position='fixed';
    }else{
      header.style.position='sticky';matrix.style.top='auto';matrix.style.position='relative';links.style.top='auto';links.style.position='relative';map.style.position='relative';map.style.top='auto';map.style.right='auto';map.style.left='auto';map.style.bottom='auto';side.style.position='relative';side.style.top='auto';side.style.right='auto';side.style.bottom='auto';side.style.width='100%';
    }
    try{if(typeof map!=='undefined'&&map&&typeof map.invalidateSize==='function')map.invalidateSize({pan:false});}catch(e){}
  }
  document.addEventListener('DOMContentLoaded',()=>{layout();setTimeout(layout,250);setTimeout(layout,900);});
  window.addEventListener('resize',()=>{clearTimeout(window.__fix32LayoutTimer);window.__fix32LayoutTimer=setTimeout(layout,120);});

  // MÁTRIX – külön oldalfénykapcsoló, piros/zöld/kék és ötfokozatú fényerő.
  const MATRIX_KEY='attilaFix30MatrixPrefs';
  const edgeColors={red:'#ff1738',green:'#20ff78',blue:'#279bff'};
  const levels=[20,40,60,80,100];
  let sideColor='red',brightness=3,edgeOn=false;
  function setEdge(){const color=edgeColors[sideColor]||edgeColors.red;const strength=levels[Math.max(0,Math.min(4,brightness-1))]/100;document.documentElement.style.setProperty('--fix32-edge-color',color);document.documentElement.style.setProperty('--fix33-edge-color',color);const opacity=edgeOn?String(strength):'0';['attilaMatrixEdgeLeft','attilaMatrixEdgeRight'].forEach(id=>{const e=$(id);if(e)e.style.opacity=opacity;});const b=$('attilaMatrixEdgePower');if(b){b.textContent='OLDALFÉNY: '+(edgeOn?'BE':'KI');b.setAttribute('aria-pressed',edgeOn?'true':'false');}}
  const oldApply=window.__attilaFix30ApplyMatrix;
  function syncLight(){
    const c=$('attilaMatrixSideColor'),b=$('attilaMatrixBrightness'),out=$('attilaMatrixBrightnessValue');if(c)c.value=sideColor;if(b)b.value=String(brightness);if(out)out.textContent=levels[brightness-1]+'%';
    setEdge();
    try{const v=JSON.parse(localStorage.getItem(MATRIX_KEY)||'{}');localStorage.setItem(MATRIX_KEY,JSON.stringify({...v,sideColor,brightness,edgeOn}));}catch(e){}
  }
  function initLight(){try{const v=JSON.parse(localStorage.getItem(MATRIX_KEY)||'{}');if(edgeColors[v.sideColor])sideColor=v.sideColor;if(Number(v.brightness)>=1&&Number(v.brightness)<=5)brightness=Number(v.brightness);edgeOn=!!v.edgeOn;}catch(e){}
    $('attilaMatrixSideColor')?.addEventListener('change',e=>{sideColor=edgeColors[e.target.value]?e.target.value:'red';syncLight();});
    $('attilaMatrixBrightness')?.addEventListener('input',e=>{brightness=Math.max(1,Math.min(5,Number(e.target.value)||3));syncLight();});
    $('attilaMatrixPower')?.addEventListener('click',()=>setTimeout(syncLight,0));
    $('attilaMatrixEdgePower')?.addEventListener('click',()=>{edgeOn=!edgeOn;syncLight();});
    $('attilaMatrixMode')?.addEventListener('change',()=>setTimeout(syncLight,0));
    initCalcButton();syncLight();
    const mo=new MutationObserver(syncLight);const p=$('attilaMatrixPower');if(p)mo.observe(p,{attributes:true,childList:true,subtree:true});
  }

  // Six searches – all source from actual provider GTFS and realtime objects.
  const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('hu-HU').trim();
  function providers(){return window.__ATTILA_COMMON_PROVIDERS||{};}
  function providerEntries(){const p=providers();return [['BKV','🔵 BKK / BKV',p.BKV],['VOLAN','🟠 VOLÁN',p.VOLAN],['MAV','🟤 MÁV',p.MAV]].filter(x=>x[2]&&x[2].loaded);}
  function showResult(id,html){const el=$(id);if(el)el.innerHTML=html;}
  function hitButton(p,s){return `<button type="button" class="fix32Hit commonStopDepartBtn" data-provider="${escape(p)}" data-stop="${escape(s.id)}">${escape(p)} · ${escape(s.name)} · GTFS: ${escape(s.id)}${s.code?' · kód: '+escape(s.code):''}</button>`;}
  function findStopsById(q){const hits=[];for(const [key,label,p] of providerEntries()){for(const st of p.stops||[]){if(String(st.id)===q||String(st.code||'')===q)hits.push({key,label,p,st,exact:true});else if(String(st.id).toLowerCase().includes(q.toLowerCase()))hits.push({key,label,p,st,exact:false});}}return hits.sort((a,b)=>Number(b.exact)-Number(a.exact));}
  function openStopSearchResult(q){const field=$('commonStopSearch');if(field){field.value=q;field.dispatchEvent(new Event('input',{bubbles:true}));}if(typeof window.commonTransitStopSearch==='function')window.commonTransitStopSearch();const panel=$('commonStopPanel');if(panel)panel.scrollIntoView({behavior:'smooth',block:'start'});}
  function doStopIdSearch(inputId,resultId){const q=String($(inputId)?.value||'').trim();if(!q){showResult(resultId,'Írd be a teljes GTFS stop_id azonosítót.');return;}const hits=findStopsById(q).slice(0,30);if(!hits.length){showResult(resultId,'NINCS TALÁLAT: '+escape(q)+'. Ellenőrizd, hogy a megfelelő szolgáltató GTFS-e be van-e töltve.');return;}showResult(resultId,`<b>${hits.length} találat</b><br>`+hits.map(h=>hitButton(h.label,h.st)).join(''));}
  function liveRows(){const rows=[];const b=Array.isArray(window.vehicleData)?window.vehicleData:[];b.forEach(v=>rows.push({provider:'BKK / BKV',raw:v,route:v.routeShortName||v.routeId,plate:v.licensePlate||v.label||v.vehicleId,type:v.vehicleType,lat:Number(v.lat),lon:Number(v.lon),id:v.vehicleId||v.id}));const r=Array.isArray(window.regionalRealtimeRows)?window.regionalRealtimeRows:[];r.forEach(v=>rows.push({provider:v.provider||'VOLÁN / MÁV',raw:v,route:v.routeShortName||v.route||v.routeId,plate:v.plate||v.licensePlate||v.vehicleId,type:v.vehicleType,lat:Number(v.lat),lon:Number(v.lon),id:v.vehicleId||v.id}));const mav=Array.isArray(window.ATTIlaMavVehicles)?window.ATTIlaMavVehicles:[];mav.forEach(v=>rows.push({provider:'MÁV',raw:v,route:v.trip?.domesticResTrainNumber||v.trip?.gtfsId,plate:v.label||v.vehicleId,type:v.vehicleType,lat:Number(v.lat),lon:Number(v.lon),id:v.vehicleId||v.id,speed:v.speed}));return rows;}
  function coordinates(){const lat=Number.parseFloat($('gpsLat')?.textContent||''),lon=Number.parseFloat($('gpsLon')?.textContent||'');if(Number.isFinite(lat)&&Number.isFinite(lon))return{lat,lon};const a=Number.parseFloat($('attiGpsLat')?.textContent||''),b=Number.parseFloat($('attiGpsLon')?.textContent||'');return Number.isFinite(a)&&Number.isFinite(b)?{lat:a,lon:b}:null;}
  function distance(a,b){const rad=x=>x*Math.PI/180,R=6371000,dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon),q=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(q));}
  function typeSearch(){const q=norm($('fix32TypeQuery')?.value);if(!q){showResult('fix32TypeResult','Írj be járműtípust.');return;}const found=liveRows().filter(v=>norm(v.type).includes(q));showResult('fix32TypeResult',found.length?found.slice(0,30).map(v=>`<div class="fix32ProviderLine"><b>${escape(v.provider)}</b> · ${escape(v.route||'NINCS ADAT')} · ${escape(v.plate||'NINCS ADAT')} · ${escape(v.type)}</div>`).join(''):'NINCS ADAT – a betöltött valódi realtime járműrekordok között nincs ilyen járműtípus. A statikus GTFS nem szolgál járműtípus-adatbázisként.');}
  function nearSearch(){const gps=coordinates();if(!gps){showResult('fix32NearResult','GPS: NINCS ADAT – előbb indítsd el a GPS-helymeghatározást.');return;}const raw=$('fix32NearRadius')?.value||'2000',radius=raw==='all'?Infinity:Number(raw);const rows=liveRows().filter(v=>Number.isFinite(v.lat)&&Number.isFinite(v.lon)).map(v=>({...v,dist:distance(gps,{lat:v.lat,lon:v.lon})})).filter(v=>v.dist<=radius).sort((a,b)=>a.dist-b.dist);showResult('fix32NearResult',rows.length?rows.slice(0,40).map(v=>`<div class="fix32ProviderLine"><b>${escape(v.provider)}</b> · ${escape(v.route||'NINCS ADAT')} · ${escape(v.plate||v.id||'NINCS ADAT')} · ${Math.round(v.dist)} m</div>`).join(''):'NINCS ADAT – a kiválasztott körzetben nincs igazolható, GPS-koordinátával rendelkező élő járműrekord.');}
  function parseCsvRows(text){const rows=[];let row=[],cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(c===','&&!quoted){row.push(cell);cell='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>String(x).trim()))rows.push(row);row=[];cell='';}else cell+=c;}if(cell!==''||row.length){row.push(cell);rows.push(row);}if(!rows.length)return[];const heads=rows.shift().map(x=>String(x).replace(/^\uFEFF/,'').trim());return rows.map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]??''])));}
  async function routeSearch(){const q=norm($('fix32RouteQuery')?.value);if(!q){showResult('fix32RouteResult','Írj be járatszámot vagy route_id-t.');return;}const out=[];for(const [key,label,p] of providerEntries()){try{let text=await window.__ATTILA_COMMON_API?.readText(key,'routes.txt');if(!text&&key==='BKV'&&window.gtfsRoutes instanceof Map){for(const [id,short] of window.gtfsRoutes){if(norm(id).includes(q)||norm(short).includes(q))out.push(`<div class="fix32ProviderLine"><b>${label}</b> · ${escape(short||'NINCS ADAT')} · route_id: ${escape(id)}</div>`);}continue;}if(!text)continue;const rows=parseCsvRows(text);for(const r of rows){const id=String(r.route_id||''),short=String(r.route_short_name||''),long=String(r.route_long_name||'');if([id,short,long].some(v=>norm(v).includes(q)))out.push(`<div class="fix32ProviderLine"><b>${label}</b> · ${escape(short||'NINCS ADAT')} · ${escape(long||'NINCS ADAT')} · route_id: ${escape(id)}</div>`);}}catch(e){out.push(`<div class="fix32ProviderLine">${label}: ROUTES.TXT HIBA · ${escape(e.message||e)}</div>`);}}showResult('fix32RouteResult',out.length?out.slice(0,50).join(''):'NINCS ADAT – a megadott járat nem található a betöltött szolgáltatók routes.txt állományában.');}
  function nameSearch(){const q=norm($('fix32StopNameQuery')?.value);if(!q){showResult('fix32StopNameResult','Írj be megálló- vagy állomásnevet.');return;}const hits=[];for(const [key,label,p] of providerEntries())for(const st of p.stops||[])if(norm(st.name).includes(q))hits.push({key,label,st});showResult('fix32StopNameResult',hits.length?hits.slice(0,40).map(h=>hitButton(h.label,h.st)).join(''):'NINCS TALÁLAT a betöltött GTFS-megállók között.');}
  function plateSearch(){const q=norm($('fix32PlateQuery')?.value);if(!q){showResult('fix32PlateResult','Írj be rendszámot vagy járműazonosítót.');return;}const hits=liveRows().filter(v=>[v.plate,v.id,v.raw?.licensePlate,v.raw?.label].some(x=>norm(x).includes(q)));showResult('fix32PlateResult',hits.length?hits.slice(0,40).map(v=>`<div class="fix32ProviderLine"><b>${escape(v.provider)}</b> · ${escape(v.route||'NINCS ADAT')} · ${escape(v.plate||v.id)} · típus: ${escape(v.type||'NINCS ADAT')}</div>`).join(''):'NINCS ADAT – nincs ilyen azonosító a jelenleg betöltött élő járműrekordokban.');}
  function renderFix32Vehicle(item,provider='BKK / BKV'){
    const v=item||{};const rawDelay=v.delaySeconds;const delay=rawDelay===null||rawDelay===undefined||rawDelay===""?NaN:Number(rawDelay);const delayText=Number.isFinite(delay)?(delay<0?'SIETÉS '+Math.abs(delay)+' mp':delay>0?'KÉSÉS +'+delay+' mp':'PONTOS 0 mp'):'NINCS ADAT';
    const low=v.lowFloor===true||String(v.lowFloor).toLowerCase()==='true'||String(v.lowFloor)==='1'?'IGEN':v.lowFloor===false||String(v.lowFloor).toLowerCase()==='false'||String(v.lowFloor)==='0'?'NEM':'NINCS ADAT';
    const vals=[['JÁRAT',v.routeShortName||v.routeId||v.route],['LABEL',v.label],['MEGÁLLÓ',v.nearestStop?.name||v.stopName],['STOP ID',v.stopId||v.stop_id],['STOP SORREND',v.stopSequence||v.stop_sequence],['FORGALMI',v.forgalmi],['ALACSONYPADLÓS',low],['JÁRMŰTÍPUS',v.vehicleType||v.type],['ELTÉRÉS',delayText],['RENDSZÁM',v.licensePlate||v.plate],['SEBESSÉG',Number.isFinite(Number(v.speedKmh))?Number(v.speedKmh).toFixed(1)+' km/h':Number.isFinite(Number(v.speed))?Number(v.speed).toFixed(1)+' km/h':null],['SAJÁT GPS',Number.isFinite(Number(v.gpsDistanceKm))?Number(v.gpsDistanceKm).toFixed(2)+' km':null],['TRIP',v.tripId||v.trip?.gtfsId],['BLOKK AZONOSÍTÓ',v.blockId],['JÁRMŰ ID',v.vehicleId||v.id],['ADATFORRÁS',v.source||v.realtimeSource||provider],['ADATFRISSÍTÉS',v.lastUpdated?new Date(Number(v.lastUpdated)>1e12?Number(v.lastUpdated):Number(v.lastUpdated)*1000).toLocaleTimeString('hu-HU'):'NINCS ADAT'],['ADATÁLLAPOT','VALÓS JÁRMŰREKORD – megjelenített mezők a forrásból']];
    const box=$('fix32SelectedVehicle');if(box)box.innerHTML=vals.map(([k,val])=>`<div class="fix32VehicleField"><b>${escape(k)}</b><span>${escape(val===null||val===undefined||val===''?'NINCS ADAT':String(val))}</span></div>`).join('');
  }
  window.fix32ShowVehicle=renderFix32Vehicle;
  function countProviderPanels(){
    const b=Array.isArray(window.vehicleData)?window.vehicleData:[],r=Array.isArray(window.regionalRealtimeRows)?window.regionalRealtimeRows:[],w=Array.isArray(window.winRealtimeRows)?window.winRealtimeRows:[],m=Array.isArray(window.ATTIlaMavVehicles)?window.ATTIlaMavVehicles:[];
    const vol=r.filter(v=>String(v.provider||'').toUpperCase().includes('VOL')||String(v.provider||'').toUpperCase()==='VOLAN').length+w.filter(v=>String(v.provider||'').toUpperCase().includes('VOL')).length;
    const mav=m.length+r.filter(v=>String(v.provider||'').toUpperCase().includes('MÁV')||String(v.provider||'').toUpperCase()==='MAV').length;
    const set=(id,val)=>{const e=$(id);if(e)e.textContent=val.toLocaleString('hu-HU');};set('fix32BkkCount',b.length);set('fix32VolanCount',vol);set('fix32MavCount',mav);set('fix32GyermekCount','NINCS ADAT');
    const put=(id,rows,make)=>{const e=$(id);if(!e)return;if(!rows.length){e.textContent='NINCS ADAT – nincs betöltött, ellenőrizhető járműrekord.';return;}e.innerHTML=rows.slice(0,6).map(make).join('');};
    put('fix32BkkVehicles',b,(v)=>`<div class="fix32ProviderLine">${escape(v.routeShortName||v.routeId||'NINCS ADAT')} · ${escape(v.licensePlate||v.label||v.vehicleId||'NINCS ADAT')} · ${escape(v.vehicleType||'NINCS ADAT')}</div>`);
    const volRows=[...r.filter(v=>String(v.provider||'').toUpperCase().includes('VOL')), ...w.filter(v=>String(v.provider||'').toUpperCase().includes('VOL'))];put('fix32VolanVehicles',volRows,v=>`<div class="fix32ProviderLine">${escape(v.route||v.routeId||v.routeShortName||'NINCS ADAT')} · ${escape(v.plate||v.licensePlate||v.vehicleId||'NINCS ADAT')} · ${escape(v.vehicleType||'NINCS ADAT')}</div>`);
    put('fix32MavVehicles',m,v=>`<div class="fix32ProviderLine">${escape(v.trip?.domesticResTrainNumber||v.label||v.vehicleId||'NINCS ADAT')} · ${escape(v.vehicleType||'NINCS ADAT')} · ${Number.isFinite(Number(v.lat))?Number(v.lat).toFixed(5)+', '+Number(v.lon).toFixed(5):'GPS: NINCS ADAT'}</div>`);
  }
  function volanMatrixStatus(t){const e=$("fix33VolanMatrixStatus");if(e)e.textContent=t;}
  function volanMatrixEmpty(t){const e=$("fix33VolanMatrixBoard");if(e)e.innerHTML='<div class="fix33LedHeader">VOLÁN · INDULÁSI KIJELZŐ</div><div class="fix33LedEmpty">'+escape(t)+'</div>';}
  function volanSeconds(t){const m=String(t||"").match(/^(\d+):(\d{2}):(\d{2})$/);return m?Number(m[1])*3600+Number(m[2])*60+Number(m[3]):NaN;}
  function volanTime(t){const n=volanSeconds(t);return Number.isFinite(n)?String(Math.floor(n/3600)%24).padStart(2,"0")+":"+String(Math.floor(n%3600/60)).padStart(2,"0"):String(t||"NINCS ADAT");}
  let lastVolanMatrixStop=null,lastVolanMatrixRows=[];
  function renderVolanMatrix(stop,rows){const board=$("fix33VolanMatrixBoard");if(!board)return;const now=new Date(),nowSec=now.getHours()*3600+now.getMinutes()*60;board.innerHTML='<div class="fix33LedHeader">VOLÁN · MENETRENDI INDULÁSOK</div><div class="fix33LedStation">'+escape(stop.name)+'</div><div class="fix33LedMeta"><span>GTFS stop_id: '+escape(stop.id)+'</span><span>stop_code: '+escape(stop.code||"NINCS ADAT")+'</span><span>'+escape(now.toLocaleDateString("hu-HU"))+' · '+escape(now.toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"}))+'</span></div>'+(rows.length?rows.slice(0,20).map(d=>{const sec=volanSeconds(d.departure),mins=Math.max(0,Math.ceil((sec-nowSec)/60));return '<div class="fix33LedRow"><div class="fix33LedTime">'+escape(volanTime(d.departure))+'</div><div><div class="fix33LedRoute">'+escape(d.routeShort||d.routeId||"JÁRAT: NINCS ADAT")+'</div><div class="fix33LedDest">'+escape(d.headsign||"ÚTIRÁNY: NINCS ADAT")+'</div></div><div class="fix33LedMinutes">'+(mins===0?'MOST':mins+' perc')+'</div></div>';}).join(""):'<div class="fix33LedEmpty">NINCS KÖVETKEZŐ MENETRENDI INDULÁS A MAI GTFS-NAPTÁR SZERINT.</div>')+'<div class="fix33LedMeta" style="margin:8px 0 0;border:0"><span>FORRÁS: FELTÖLTÖTT VOLÁN GTFS</span><span>MENETRENDI ADAT · NEM VALÓS IDEJŰ FEED</span></div>';
  }
  async function runVolanMatrix(){const q=String($("fix33VolanStopId")?.value||"").trim();if(!q){volanMatrixEmpty("Írd be a VOLÁN GTFS stop_id-t vagy stop_code-ot.");volanMatrixStatus("HIÁNYZÓ MEGÁLLÓAZONOSÍTÓ.");return;}const api=window.__ATTILA_COMMON_API;if(!api){volanMatrixEmpty("A közös GTFS-modul még nem inicializálódott.");return;}const p=api.providers?.VOLAN;if(!p?.loaded){volanMatrixEmpty("A VOLÁN GTFS ZIP még nincs betöltve ezen a készüléken.");volanMatrixStatus("VOLÁN GTFS: NINCS ADAT – töltsd be a VOLÁN ZIP-et a GTFS BETÖLTÉS panelen.");return;}const stop=api.findStop("VOLAN",q);if(!stop){volanMatrixEmpty("A megadott azonosító nem található a betöltött VOLÁN stops.txt-ben. Ellenőrizd a GTFS stop_id / stop_code mezőt.");volanMatrixStatus("NINCS TALÁLAT: "+q+" · VOLÁN GTFS megállólistájában.");return;}lastVolanMatrixStop=stop;volanMatrixStatus("MEGÁLLÓ TALÁLVA: "+stop.name+" · GTFS: "+stop.id+" · menetrendi indulások feldolgozása…");volanMatrixEmpty("A stop_times.txt soronkénti feldolgozása folyamatban…");try{const rows=await api.getDepartures("VOLAN",stop);lastVolanMatrixRows=rows;renderVolanMatrix(stop,rows);volanMatrixStatus("OK · "+stop.name+" · "+rows.length+" következő menetrendi indulás. A külső gomb nyitja a megadott élő oldalt.");}catch(e){lastVolanMatrixRows=[];volanMatrixEmpty(e?.message||String(e));volanMatrixStatus("MENETRENDI BETÖLTÉSI HIBA – "+(e?.message||String(e)));}}
  function openVolanLive(){const q=String($("fix33VolanStopId")?.value||"").trim();if(!q){volanMatrixStatus("Előbb írj be VOLÁN megállóazonosítót.");return;}const url="http://www.bkvrealtime2.nhely.hu/stops.html?id="+encodeURIComponent(q);window.open(url,"_blank","noopener,noreferrer");}
  function initVolanMatrix(){
    $("fix33VolanMatrixGo")?.addEventListener("click",runVolanMatrix);
    $("fix33VolanStopId")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();runVolanMatrix();}});
    $("fix33VolanLiveOpen")?.addEventListener("click",openVolanLive);
    $("fix33VolanSzentendrePreset")?.addEventListener("click",()=>{$("fix33VolanStopId").value="volan_778806_99";runVolanMatrix();});
    $("fix33PomazRealtimeOpen")?.addEventListener("click",()=>window.open("https://realtimenext.hu/embed/bkv/stops/CS009170/schedule","_blank","noopener,noreferrer"));
    setInterval(()=>{if(lastVolanMatrixStop&&lastVolanMatrixRows.length)renderVolanMatrix(lastVolanMatrixStop,lastVolanMatrixRows);},30000);
    window.addEventListener("attila:gtfs-updated",e=>{if(e.detail?.provider==="VOLAN")volanMatrixStatus("VOLÁN GTFS betöltve: "+e.detail.count+" megálló. Írd be a stop_id-t vagy stop_code-ot.");});
  }

  // FIX34 – MÁV mátrix: ugyanaz a GTFS stop_id/stop_code -> stops.txt -> mai indulások útvonal, mint a VOLÁN panelnél.
  function mavMatrixStatus(t){const e=$("fix34MavMatrixStatus");if(e)e.textContent=t;}
  function mavMatrixEmpty(t){const e=$("fix34MavMatrixBoard");if(e)e.innerHTML='<div class="fix33LedHeader">MÁV · VONATINDULÁSI KIJELZŐ</div><div class="fix33LedEmpty">'+escape(t)+'</div>';}
  function renderMavMatrix(stop,rows){
    const board=$("fix34MavMatrixBoard");if(!board)return;
    const now=new Date(),nowSec=now.getHours()*3600+now.getMinutes()*60;
    board.innerHTML='<div class="fix33LedHeader">MÁV · MENETRENDI VONATINDULÁSOK</div><div class="fix33LedStation">'+escape(stop.name)+'</div><div class="fix33LedMeta"><span>GTFS stop_id: '+escape(stop.id)+'</span><span>stop_code: '+escape(stop.code||"NINCS ADAT")+'</span><span>'+escape(now.toLocaleDateString("hu-HU"))+' · '+escape(now.toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"}))+'</span></div>'+
    (rows.length?rows.slice(0,20).map(d=>{const sec=volanSeconds(d.departure),mins=Number.isFinite(sec)?Math.max(0,Math.ceil((sec-nowSec)/60)):null;return '<div class="fix33LedRow"><div class="fix33LedTime">'+escape(volanTime(d.departure))+'</div><div><div class="fix33LedRoute">'+escape(d.routeShort||d.routeLong||d.routeId||"VONATSZÁM: NINCS ADAT")+'</div><div class="fix33LedDest">'+escape(d.headsign||"ÚTIRÁNY: NINCS ADAT")+'</div><div class="fix33LedDest">trip_id: '+escape(d.tripId||"NINCS ADAT")+'</div></div><div class="fix33LedMinutes">'+(mins===null?'NINCS ADAT':mins===0?'MOST':mins+' perc')+'</div></div>';}).join(""):'<div class="fix33LedEmpty">NINCS KÖVETKEZŐ MENETRENDI INDULÁS A MAI MÁV GTFS-NAPTÁR SZERINT.</div>')+
    '<div class="fix33LedMeta" style="margin:8px 0 0;border:0"><span>FORRÁS: FELTÖLTÖTT MÁV GTFS</span><span>MENETRENDI ADAT · NEM VALÓS IDEJŰ FEED</span></div>';
  }
  let lastMavMatrixStop=null,lastMavMatrixRows=[];
  async function runMavMatrix(){
    const q=String($("fix34MavStopId")?.value||"").trim();
    if(!q){mavMatrixEmpty("Írd be a MÁV GTFS stop_id-t vagy stop_code-ot.");mavMatrixStatus("HIÁNYZÓ MEGÁLLÓAZONOSÍTÓ.");return;}
    const api=window.__ATTILA_COMMON_API;
    if(!api){mavMatrixEmpty("A közös GTFS-modul még nem inicializálódott.");mavMatrixStatus("MÁV GTFS: A KÖZÖS MODUL NEM ÉRHETŐ EL.");return;}
    const p=api.providers?.MAV;
    if(!p?.loaded){mavMatrixEmpty("A MÁV GTFS ZIP még nincs betöltve ezen a készüléken.");mavMatrixStatus("MÁV GTFS: NINCS ADAT – töltsd be a MÁV ZIP-et a GTFS BETÖLTÉS panelen.");return;}
    const stop=api.findStop("MAV",q);
    if(!stop){mavMatrixEmpty("A megadott azonosító nem található a betöltött MÁV stops.txt-ben. A keresés pontos stop_id és stop_code egyezést használ.");mavMatrixStatus("NINCS TALÁLAT: "+q+" · MÁV GTFS megállólistájában.");return;}
    lastMavMatrixStop=stop;mavMatrixStatus("MEGÁLLÓ TALÁLVA: "+stop.name+" · GTFS: "+stop.id+" · menetrendi indulások feldolgozása…");mavMatrixEmpty("A stop_times.txt és a mai közlekedési naptár feldolgozása folyamatban…");
    try{const rows=await api.getDepartures("MAV",stop);lastMavMatrixRows=rows;renderMavMatrix(stop,rows);mavMatrixStatus("OK · "+stop.name+" · "+rows.length+" következő menetrendi indulás. Nincs kitalált élő adat.");}
    catch(e){lastMavMatrixRows=[];mavMatrixEmpty(e?.message||String(e));mavMatrixStatus("MÁV MENETRENDI BETÖLTÉSI HIBA – "+(e?.message||String(e)));}
  }
  function initMavMatrix(){
    $("fix34MavMatrixGo")?.addEventListener("click",runMavMatrix);
    $("fix34MavStopId")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();runMavMatrix();}});
    $("fix34MavClear")?.addEventListener("click",()=>{$("fix34MavStopId").value="";lastMavMatrixStop=null;lastMavMatrixRows=[];mavMatrixEmpty("Adj meg egy MÁV GTFS stop_id-t vagy stop_code-ot.");mavMatrixStatus("VÁRAKOZÁS.");});
    setInterval(()=>{if(lastMavMatrixStop&&lastMavMatrixRows.length)renderMavMatrix(lastMavMatrixStop,lastMavMatrixRows);},30000);
    window.addEventListener("attila:gtfs-updated",e=>{if(e.detail?.provider==="MAV")mavMatrixStatus("MÁV GTFS BETÖLTVE: "+e.detail.count+" megálló. Írd be a stop_id-t vagy stop_code-ot.");});
  }

  function initSearches(){
    $('fix32TypeSearch')?.addEventListener('click',typeSearch);$('fix32NearSearch')?.addEventListener('click',nearSearch);$('fix32RouteSearch')?.addEventListener('click',routeSearch);$('fix32StopIdSearch')?.addEventListener('click',()=>doStopIdSearch('fix32StopIdQuery','fix32StopIdResult'));$('fix32StopNameSearch')?.addEventListener('click',nameSearch);$('fix32PlateSearch')?.addEventListener('click',plateSearch);
    $('fix32StopIdOnlyGo')?.addEventListener('click',()=>{const input=$('fix32StopIdOnly'),q=String(input?.value||'').trim();if(!q){showResult('fix32StopIdOnlyResult','Írd be a GTFS stop_id azonosítót.');return;}$('fix32StopIdQuery').value=q;doStopIdSearch('fix32StopIdQuery','fix32StopIdOnlyResult');openStopSearchResult(q);});
    ['fix32StopIdQuery','fix32StopIdOnly'].forEach(id=>$(id)?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(id==='fix32StopIdOnly')$('fix32StopIdOnlyGo')?.click();else $('fix32StopIdSearch')?.click();}}));
    $('fix32StopNameQuery')?.addEventListener('keydown',e=>{if(e.key==='Enter')nameSearch();});$('fix32RouteQuery')?.addEventListener('keydown',e=>{if(e.key==='Enter')routeSearch();});$('fix32PlateQuery')?.addEventListener('keydown',e=>{if(e.key==='Enter')plateSearch();});$('fix32TypeQuery')?.addEventListener('keydown',e=>{if(e.key==='Enter')typeSearch();});
    window.addEventListener('attila:gtfs-updated',()=>{countProviderPanels();});
    const observer=new MutationObserver(()=>countProviderPanels());const list=$('vehicleList');if(list)observer.observe(list,{childList:true,subtree:true});
    setInterval(countProviderPanels,4000);countProviderPanels();
  }

  // Calculations window: no external page, no iframe; inputs are local and deterministic.
  function initCalcButton(){
    const open=$('attilaCalculationsButton'),overlay=$('attilaCalculationsOverlay'),close=$('attilaCalculationsClose');if(!open||!overlay||!close)return;
    open.addEventListener('click',()=>{overlay.hidden=false;document.body.style.overflow='hidden';});
    function shut(){overlay.hidden=true;document.body.style.overflow='';}
    close.addEventListener('click',shut);overlay.addEventListener('click',e=>{if(e.target===overlay)shut();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)shut();});
    document.querySelectorAll('[data-calc-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-calc-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-calc-page]').forEach(x=>x.classList.toggle('active',x.dataset.calcPage===b.dataset.calcTab));}));
    const num=id=>{const e=$(id);if(!e||String(e.value).trim()==='')return null;const v=Number(String(e.value).replace(',','.'));return Number.isFinite(v)?v:null;};const put=(id,v)=>{const e=$(id);if(e&&Number.isFinite(v))e.value=String(Number(v.toFixed(6)));};const msg=(id,t)=>{const e=$(id);if(e)e.textContent=t;};
    $('vatCompute')?.addEventListener('click',()=>{let n=num('vatNet'),a=num('vatAmount'),g=num('vatGross'),rate=num('vatRate');if(n!==null&&a!==null&&g===null){g=n+a;put('vatGross',g);}else if(n!==null&&g!==null&&a===null){a=g-n;put('vatAmount',a);}else if(a!==null&&g!==null&&n===null){n=g-a;put('vatNet',n);}else if(n!==null&&rate!==null&&a===null&&g===null){a=n*rate/100;g=n+a;put('vatAmount',a);put('vatGross',g);}else if(g!==null&&rate!==null&&n===null&&a===null){n=g/(1+rate/100);a=g-n;put('vatNet',n);put('vatAmount',a);}else{msg('vatMessage','Adj meg két összeget (nettó, ÁFA, bruttó), vagy nettó/bruttó összeget és ÁFA-kulcsot. A mezőket nem találgatja.');return;}msg('vatMessage','Eredmény: nettó '+(n??0).toLocaleString('hu-HU')+' · ÁFA '+(a??0).toLocaleString('hu-HU')+' · bruttó '+(g??0).toLocaleString('hu-HU')+(rate!==null?' · ÁFA-kulcs '+rate+'%':'')+'.');});
    $('pctCompute')?.addEventListener('click',()=>{const b=num('pctBase'),r=num('pctRate'),v=num('pctValue');if(b!==null&&r!==null&&v===null)put('pctValue',b*r/100);else if(b!==null&&v!==null&&r===null){if(b===0){msg('pctMessage','Nulla alapösszegből nem számítható százalék.');return;}put('pctRate',v/b*100);}else if(r!==null&&v!==null&&b===null){if(r===0){msg('pctMessage','0%-ból nem számítható vissza az alapösszeg.');return;}put('pctBase',v/(r/100));}else{msg('pctMessage','Pontosan két mezőt tölts ki a háromból.');return;}msg('pctMessage','Kész: '+[$('pctBase').value,$('pctRate').value+'%',$('pctValue').value].join(' · '));});
    $('discCompute')?.addEventListener('click',()=>{let o=num('discOriginal'),r=num('discRate'),a=num('discAmount'),f=num('discFinal');if(o!==null&&r!==null&&a===null){a=o*r/100;put('discAmount',a);if(f===null){f=o-a;put('discFinal',f);}}else if(o!==null&&f!==null&&r===null){a=o-f;put('discAmount',a);if(o!==0)put('discRate',a/o*100);}else if(o!==null&&a!==null&&f===null){f=o-a;put('discFinal',f);if(o!==0&&r===null)put('discRate',a/o*100);}else if(o!==null&&r!==null&&f===null){f=o*(1-r/100);put('discFinal',f);a=o-f;put('discAmount',a);}else{msg('discMessage','Adj meg eredeti árat és még egy adatot (kedvezmény %, kedvezmény összege vagy akciós ár).');return;}msg('discMessage','Kész: eredeti ár '+o+' · kedvezmény '+(a??'NINCS ADAT')+' · akciós ár '+(f??'NINCS ADAT')+' · '+(r??'NINCS ADAT')+'%.');});
    $('marginCompute')?.addEventListener('click',()=>{let c=num('marginCost'),s=num('marginSell'),m=num('marginAmount'),p=num('marginPercent'),k=num('markupPercent');if(c!==null&&s!==null){m=s-c;put('marginAmount',m);if(s!==0)put('marginPercent',m/s*100);if(c!==0)put('markupPercent',m/c*100);}else if(s!==null&&p!==null){c=s*(1-p/100);m=s-c;put('marginCost',c);put('marginAmount',m);if(c!==0)put('markupPercent',m/c*100);}else if(c!==null&&k!==null){s=c*(1+k/100);m=s-c;put('marginSell',s);put('marginAmount',m);if(s!==0)put('marginPercent',m/s*100);}else{msg('marginMessage','Adj meg beszerzési és eladási árat, vagy az eladási árat és árrést, vagy a beszerzési árat és haszonkulcsot.');return;}msg('marginMessage','Kész: árrés összege '+m+' · árrés '+(num('marginPercent')??'NINCS ADAT')+'% · haszonkulcs '+(num('markupPercent')??'NINCS ADAT')+'%.');});
    $('threeCompute')?.addEventListener('click',()=>{let a=num('threeA'),b=num('threeB'),c=num('threeC'),op=$('threeRelation')?.value||'add';const f=(x,y)=>op==='add'?x+y:op==='sub'?x-y:op==='mul'?x*y:op==='div'?x/y:x*y/100;let result=null;if(a!==null&&b!==null&&c===null)result=f(a,b),put('threeC',result);else if(a!==null&&c!==null&&b===null){if(op==='add')result=c-a;else if(op==='sub')result=a-c;else if(op==='mul'&&a!==0)result=c/a;else if(op==='div'&&c!==0)result=a/c;else if(op==='div')result=null;else if(op==='percent'&&a!==0)result=c*100/a;if(result!==null)put('threeB',result);}else if(b!==null&&c!==null&&a===null){if(op==='add')result=c-b;else if(op==='sub')result=c+b;else if(op==='mul'&&b!==0)result=c/b;else if(op==='div')result=c*b;else if(op==='percent'&&b!==0)result=c*100/b;if(result!==null)put('threeA',result);}else{msg('threeMessage','Pontosan két mezőt tölts ki. Osztásnál a nullával való osztás nem értelmezhető.');return;}if(result===null||!Number.isFinite(result)){msg('threeMessage','A választott műveletből nem számítható véges érték (például nullával osztás).');return;}msg('threeMessage','Kiszámolt érték: '+result+'. Kapcsolat: '+op+'.');});
    document.querySelectorAll('[data-calc-clear]').forEach(b=>b.addEventListener('click',()=>{const tab=b.dataset.calcClear;document.querySelectorAll(`[data-calc-page="${tab}"] input`).forEach(i=>{if(i.id==='vatRate')i.value='27';else i.value='';});const m=$(tab==='vat'?'vatMessage':tab==='percent'?'pctMessage':tab==='discount'?'discMessage':tab==='margin'?'marginMessage':'threeMessage');if(m)m.textContent='Mezők törölve. Adj meg két adatot a számításhoz.';}));
  }

  function init(){initLight();initSearches();initVolanMatrix();initMavMatrix();layout();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
</script>


<style id="attila-fix33-volan-matrix-styles">
#attilaMatrixEdgePower{min-height:38px;border:2px solid #ff5570;border-radius:9px;background:#240a10;color:#ffdce2;font-weight:900;padding:7px 11px}
#attilaMatrixEdgePower[aria-pressed="true"]{box-shadow:0 0 10px var(--fix33-edge-color,#ff1738),inset 0 0 9px var(--fix33-edge-color,#ff1738);border-color:var(--fix33-edge-color,#ff1738);color:#fff}
.fix33LedBoard{margin-top:10px;padding:12px;border:2px solid #e58a32;border-radius:10px;background:radial-gradient(ellipse at center,#111a12,#020503 75%);box-shadow:inset 0 0 24px #ff94121c,0 0 14px #e58a3230;color:#aaffbd;font-family:Consolas,Monaco,monospace;overflow:hidden}
.fix33LedHeader{font-size:clamp(16px,3vw,22px);font-weight:900;letter-spacing:2px;text-align:center;color:#ffbd65;text-shadow:0 0 8px #ff8800;margin-bottom:9px}
.fix33LedStation{font-size:clamp(15px,2.6vw,20px);font-weight:900;text-align:center;color:#d7ffd9;text-shadow:0 0 7px #38ff66;overflow-wrap:anywhere;margin-bottom:7px}
.fix33LedMeta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:12px;color:#a9c9ad;border-bottom:1px solid #35543a;padding:0 0 8px;margin-bottom:7px}
.fix33LedRow{display:grid;grid-template-columns:72px minmax(0,1fr) 84px;gap:8px;align-items:center;padding:9px 4px;border-bottom:1px solid #263b2b;font-size:clamp(13px,2.2vw,17px)}
.fix33LedTime{font-size:clamp(19px,3vw,25px);font-weight:1000;color:#fff27c;text-shadow:0 0 7px #ffc928;white-space:nowrap}
.fix33LedRoute{color:#a7ffb9;font-weight:900;overflow-wrap:anywhere}
.fix33LedDest{font-size:12px;color:#bed7c1;overflow-wrap:anywhere}
.fix33LedMinutes{text-align:right;font-weight:900;color:#ffb766;white-space:nowrap}
.fix33LedEmpty{padding:14px;text-align:center;color:#c9d8cb;border:1px dashed #4a674d;border-radius:8px;line-height:1.5}
.fix33LiveLink{display:inline-block;margin-top:9px;color:#9edbff;font-weight:800;overflow-wrap:anywhere}
@media(max-width:520px){.fix33LedBoard{padding:8px}.fix33LedRow{grid-template-columns:62px minmax(0,1fr) 66px;gap:5px}.fix33LedMinutes{font-size:12px}}
</style>


<script id="fix35-provider-search-gps-logic">
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('hu-HU').replace(/[^a-z0-9]+/g,' ').trim();
  const providerInfo={VOLAN:{name:'VOLÁN',input:'fix33VolanStopId',go:'fix33VolanMatrixGo',panel:'fix33VolanMatrixPanel'},MAV:{name:'MÁV',input:'fix34MavStopId',go:'fix34MavMatrixGo',panel:'fix34MavMatrixPanel'}};
  function getProvider(key){return window.__ATTILA_COMMON_PROVIDERS?.[key]||window.__ATTILA_COMMON_API?.providers?.[key]||null;}
  function out(id,msg){const e=$(id);if(e)e.innerHTML=msg;}
  function ready(key,resultId){const p=getProvider(key);if(!p?.loaded||!Array.isArray(p.stops)||!p.stops.length){out(resultId,'<b>'+providerInfo[key].name+' GTFS: NINCS BETÖLTVE.</b><br>Előbb a GTFS BETÖLTÉS résznél válaszd ki a szolgáltató ZIP-fájlját ezen a készüléken.');return null;}return p;}
  function renderHits(key,rows,resultId,mode){
    const pinfo=providerInfo[key];
    if(!rows.length){out(resultId,'NINCS TALÁLAT a betöltött '+pinfo.name+' stops.txt-ben. Ellenőrizd az azonosítót vagy próbálj rövidebb névrészletet.');return;}
    out(resultId,'<b>'+rows.length+' valódi GTFS-találat</b> · válaszd ki a kívánt megállót:'+rows.slice(0,15).map(st=>'<button type="button" class="fix35Pick" data-fix35-provider="'+key+'" data-fix35-stop="'+esc(st.id)+'"><b>'+esc(st.name)+'</b><br>GTFS stop_id: '+esc(st.id)+(st.code?' · stop_code: '+esc(st.code):'')+(st.lat&&st.lon?' · '+Number(st.lat).toFixed(5)+', '+Number(st.lon).toFixed(5):'')+'</button>').join(''));
  }
  function searchId(key,inputId,resultId){const q=String($(inputId)?.value||'').trim();if(!q){out(resultId,'Írd be a teljes GTFS stop_id-t vagy stop_code-ot.');return;}const p=ready(key,resultId);if(!p)return;const low=q.toLocaleLowerCase('hu-HU');let hits=p.stops.filter(s=>String(s.id||'').toLocaleLowerCase('hu-HU')===low||String(s.code||'').toLocaleLowerCase('hu-HU')===low);if(!hits.length)hits=p.stops.filter(s=>String(s.id||'').toLocaleLowerCase('hu-HU').includes(low)||String(s.code||'').toLocaleLowerCase('hu-HU').includes(low));renderHits(key,hits.slice(0,15),resultId,'id');}
  function searchName(key,inputId,resultId){const q=norm($(inputId)?.value||'');if(!q){out(resultId,'Írd be a megálló vagy állomás nevét.');return;}const p=ready(key,resultId);if(!p)return;const terms=q.split(/\s+/).filter(Boolean);const hits=p.stops.map(s=>{const n=norm(s.name),all=norm(s.name+' '+s.id+' '+s.code);const ok=terms.every(t=>all.includes(t));const score=n===q?0:n.startsWith(q)?1:n.includes(q)?2:3;return {s,ok,score};}).filter(x=>x.ok).sort((a,b)=>a.score-b.score||a.s.name.localeCompare(b.s.name,'hu')).slice(0,15).map(x=>x.s);renderHits(key,hits,resultId,'name');}
  function chooseStop(key,id){const info=providerInfo[key],field=$(info.input),go=$(info.go);if(!field||!go){out(key==='VOLAN'?'fix35VolanIdResults':'fix35MavIdResults','A MÁTRIX mező nem található.');return;}field.value=id;const panel=$(info.panel);panel?.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>go.click(),180);}
  function bind(){
    $('fix35VolanIdGo')?.addEventListener('click',()=>searchId('VOLAN','fix35VolanId','fix35VolanIdResults'));
    $('fix35VolanNameGo')?.addEventListener('click',()=>searchName('VOLAN','fix35VolanName','fix35VolanNameResults'));
    $('fix35MavIdGo')?.addEventListener('click',()=>searchId('MAV','fix35MavId','fix35MavIdResults'));
    $('fix35MavNameGo')?.addEventListener('click',()=>searchName('MAV','fix35MavName','fix35MavNameResults'));
    [['fix35VolanId','fix35VolanIdGo'],['fix35VolanName','fix35VolanNameGo'],['fix35MavId','fix35MavIdGo'],['fix35MavName','fix35MavNameGo']].forEach(([input,button])=>$(input)?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(button)?.click();}}));
    document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fix35-provider][data-fix35-stop]');if(b){e.preventDefault();chooseStop(b.dataset.fix35Provider,b.dataset.fix35Stop);}});
    $('fix35GpsStart')?.addEventListener('click',()=>{const g=$('gpsBtn');if(g)g.click();else{$('fix35GpsState').textContent='A fő GPS-gomb nem található.';}});
    $('fix35GpsNearestBtn')?.addEventListener('click',()=>{try{window.commonTransitNearest?.();}catch(e){}$('userNearestStopsPanel')?.scrollIntoView({behavior:'smooth',block:'start'});});
    const gpsIds=['gpsBadge','gpsLat','gpsLon','gpsAcc','gpsNearest','gpsAddress'];
    function mirrorGps(){const vals={fix35GpsState:gpsIds[0],fix35GpsLat:gpsIds[1],fix35GpsLon:gpsIds[2],fix35GpsAcc:gpsIds[3],fix35GpsNearest:gpsIds[4],fix35GpsAddress:gpsIds[5]};for(const [target,source] of Object.entries(vals)){const t=$(target),s=$(source);if(t&&s)t.textContent=(s.textContent||'').trim()||'NINCS ADAT';}const lat=$('gpsLat')?.textContent?.trim(),lon=$('gpsLon')?.textContent?.trim();const ok=lat&&lon&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lon));const hint=$('fix35GpsHint');if(hint&&ok)hint.textContent='GPS-adat érkezett. A közeli megállók távolságát a betöltött GTFS koordinátáiból számítja a rendszer. A járműpozícióhoz külön élő járműfeed szükséges.';}
    gpsIds.forEach(id=>{const e=$(id);if(e){new MutationObserver(mirrorGps).observe(e,{childList:true,characterData:true,subtree:true});}});mirrorGps();setInterval(mirrorGps,1500);
    window.addEventListener('attila:gtfs-updated',e=>{const key=e.detail?.provider;if(key==='VOLAN'){out('fix35VolanIdResults','VOLÁN GTFS betöltve: '+Number(e.detail.count||0).toLocaleString('hu-HU')+' megálló. Keress GTFS-szám vagy megállónév alapján.');out('fix35VolanNameResults','A VOLÁN név szerinti kereső készen áll.');}if(key==='MAV'){out('fix35MavIdResults','MÁV GTFS betöltve: '+Number(e.detail.count||0).toLocaleString('hu-HU')+' állomás/megálló. Keress GTFS-szám vagy állomásnév alapján.');out('fix35MavNameResults','A MÁV név szerinti kereső készen áll.');}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
})();
</script>


<section class="fix36TerminalSection" id="fix36VolanTerminals">
  <h3>🚌 VOLÁN · 3 AUTÓBUSZ-ÁLLOMÁSI INDULÁSI PANEL · 18 VÍZSZINTES KÁRTYA / ÁLLOMÁS</h3>
  <p class="fix36TerminalLead">A három végállomás következő, mai menetrend szerinti indulásait időrendi sorrendben jeleníti meg. A kártyák vízszintesen görgethetők. A menetrendi indulás nem jelenti azt, hogy a busz ténylegesen már a megállóban áll. Járműtípus, rendszám, GPS és sebesség csak pontosan egyező, valódi élő járműrekordból jelenhet meg.</p>
  <div class="fix36TerminalToolbar"><button type="button" id="fix36RefreshAll">MINDHÁROM ÁLLOMÁS FRISSÍTÉSE</button><span class="fix36Count">Legfeljebb 18 következő indulás / állomás</span></div>
  <div class="fix36TerminalsGrid">
    <article class="fix36TermPanel" data-fix36-station="szentendre">
      <h4>🟠 SZENTENDRE · AUTÓBUSZ-ÁLLOMÁS</h4>
      <div class="hint">Előnyben részesített GTFS stop_id: volan_778806_99 · a betöltött VOLÁN stops.txt alapján ellenőrizve.</div>
      <div class="fix36TerminalToolbar"><input id="fix36SzentendreId" type="search" value="volan_778806_99" placeholder="VOLÁN GTFS stop_id / stop_code"><button type="button" data-fix36-run="szentendre">INDULÁSOK</button></div>
      <div id="fix36SzentendreStatus" class="fix36TerminalStatus">Várakozás a VOLÁN GTFS betöltésére.</div>
      <div class="fix36CardsViewport"><div id="fix36SzentendreCards" class="fix36CardsTrack"><div class="fix36NoData">Töltsd be a VOLÁN GTFS ZIP-et, majd nyomd meg az INDULÁSOK gombot.</div></div></div>
    </article>
    <article class="fix36TermPanel" data-fix36-station="vac">
      <h4>🟠 VÁC · AUTÓBUSZ-ÁLLOMÁS</h4>
      <div class="hint">A név szerinti felismerés a betöltött VOLÁN stops.txt-ben keresi a Vác autóbusz-állomás megállót. A talált GTFS-azonosítót megmutatja.</div>
      <div class="fix36TerminalToolbar"><input id="fix36VacId" type="search" placeholder="Automatikus felismerés vagy GTFS stop_id / stop_code"><button type="button" data-fix36-run="vac">FELISMERÉS + INDULÁSOK</button></div>
      <div id="fix36VacStatus" class="fix36TerminalStatus">Várakozás a VOLÁN GTFS betöltésére.</div>
      <div class="fix36CardsViewport"><div id="fix36VacCards" class="fix36CardsTrack"><div class="fix36NoData">A Vác autóbusz-állomás azonosítóját a betöltött GTFS-ből keresi ki.</div></div></div>
    </article>
    <article class="fix36TermPanel" data-fix36-station="ujpest">
      <h4>🟠 ÚJPEST-VÁROSKAPU · AUTÓBUSZ-ÁLLOMÁS</h4>
      <div class="hint">A név szerinti felismerés az Újpest-Városkapu nevű VOLÁN GTFS-megállót keresi. Több találat esetén nem választ találomra.</div>
      <div class="fix36TerminalToolbar"><input id="fix36UjpestId" type="search" placeholder="Automatikus felismerés vagy GTFS stop_id / stop_code"><button type="button" data-fix36-run="ujpest">FELISMERÉS + INDULÁSOK</button></div>
      <div id="fix36UjpestStatus" class="fix36TerminalStatus">Várakozás a VOLÁN GTFS betöltésére.</div>
      <div class="fix36CardsViewport"><div id="fix36UjpestCards" class="fix36CardsTrack"><div class="fix36NoData">Az Újpest-Városkapu azonosítóját a betöltött GTFS-ből keresi ki.</div></div></div>
    </article>
  </div>
</section>


<script id="fix36-volan-terminal-18-engine">
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('hu-HU').replace(/[^a-z0-9]+/g,' ').trim();
 const cfg={
  szentendre:{input:'fix36SzentendreId',status:'fix36SzentendreStatus',cards:'fix36SzentendreCards',preferred:'volan_778806_99',terms:['szentendre','autobusz allomas'],synonyms:['szentendre autobusz allomas','szentendre aut allomas','szentendre aut palyaudvar']},
  vac:{input:'fix36VacId',status:'fix36VacStatus',cards:'fix36VacCards',terms:['vac','autobusz allomas'],synonyms:['vac autobusz allomas','vac aut allomas','vac autobusz palyaudvar']},
  ujpest:{input:'fix36UjpestId',status:'fix36UjpestStatus',cards:'fix36UjpestCards',terms:['ujpest','varoskapu'],synonyms:['budapest ujpest varoskapu','ujpest varoskapu autobusz allomas']}
 };
 const cache=new Map();
 function status(k,msg,kind=''){const e=$(cfg[k].status);if(e){e.className='fix36TerminalStatus'+(kind?' '+kind:'');e.textContent=msg;}}
 function blank(k,msg){const e=$(cfg[k].cards);if(e)e.innerHTML='<div class="fix36NoData">'+esc(msg)+'</div>';}
 function provider(){return window.__ATTILA_COMMON_PROVIDERS?.VOLAN||window.__ATTILA_COMMON_API?.providers?.VOLAN||null;}
 function seconds(t){const m=String(t||'').match(/^(\d+):(\d{2}):(\d{2})$/);return m?Number(m[1])*3600+Number(m[2])*60+Number(m[3]):NaN;}
 function time(t){const n=seconds(t);return Number.isFinite(n)?String(Math.floor(n/3600)%24).padStart(2,'0')+':'+String(Math.floor(n%3600/60)).padStart(2,'0'):String(t||'NINCS ADAT');}
 function fmtKm(m){return Number.isFinite(m)&&m>=0?(m/1000).toLocaleString('hu-HU',{minimumFractionDigits:2,maximumFractionDigits:2})+' km':'NINCS ADAT';}
 function hav(a,b,c,d){const R=6371000,p=a*Math.PI/180,q=c*Math.PI/180,dp=(c-a)*Math.PI/180,dl=(d-b)*Math.PI/180,x=Math.sin(dp/2)**2+Math.cos(p)*Math.cos(q)*Math.sin(dl/2)**2;return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));}
 function resolveStation(k,p){const c=cfg[k],input=$(c.input),raw=String(input?.value||'').trim();if(raw){const low=raw.toLocaleLowerCase('hu-HU');const exact=p.stops.find(s=>String(s.id||'').toLocaleLowerCase('hu-HU')===low||String(s.code||'').toLocaleLowerCase('hu-HU')===low);if(exact)return {stop:exact,how:'pontos stop_id / stop_code'};if(k==='szentendre'&&low===c.preferred){const byId=p.stops.find(s=>String(s.id).toLowerCase()===c.preferred);if(byId)return {stop:byId,how:'előre megadott GTFS stop_id ellenőrizve'};}else{return null;}}
  if(k==='szentendre'&&!raw){const byId=p.stops.find(s=>String(s.id).toLowerCase()===c.preferred);if(byId)return {stop:byId,how:'előre megadott GTFS stop_id ellenőrizve'};}
  const terms=c.terms.map(norm),candidates=p.stops.map(s=>({s,n:norm(s.name),id:norm(s.id+' '+s.code)})).filter(x=>{
    if(k==='szentendre')return x.n.includes('szentendre')&&(/autobusz|aut all|buszall|aut palya/.test(x.n));
    if(k==='vac')return x.n.includes('vac')&&(/autobusz|aut all|buszall|aut palya/.test(x.n));
    return x.n.includes('ujpest')&&x.n.includes('varoskapu');
  }).sort((a,b)=>{
    const score=x=>(x.n===norm(c.synonyms[0])?0:x.n.includes('autobusz allomas')?1:x.n.includes('varoskapu')?1:x.n.includes('autobusz')?2:3);
    return score(a)-score(b)||a.s.name.localeCompare(b.s.name,'hu');
  });
  if(candidates.length===1)return {stop:candidates[0].s,how:'név alapján egyértelmű GTFS-találat'};
  if(candidates.length>1){const parents=[...new Set(candidates.map(x=>String(x.s.parentId||'')).filter(Boolean))];if(parents.length===1){const parentId=parents[0],parent=p.stops.find(s=>String(s.id)===parentId);const lat=candidates.reduce((a,x)=>a+Number(x.s.lat||0),0)/candidates.length,lon=candidates.reduce((a,x)=>a+Number(x.s.lon||0),0)/candidates.length;return {stop:parent||{id:parentId,name:c.synonyms[0],code:'',parentId:'',lat,lon,locationType:'1'},how:'azonos szülőállomás alá tartozó GTFS-peronok összevonva ('+candidates.length+' peron)'};}return {ambiguous:candidates.slice(0,12).map(x=>x.s)};}
  return null;
 }
 async function scan(blob,name,predicate){if(typeof window.attilaScanZipCsvRows!=='function')throw new Error('A GTFS adatfolyamos ZIP-olvasó nem érhető el. Frissítsd az oldalt.');return await window.attilaScanZipCsvRows(blob,name,predicate);}
 async function enrichTrips(p,rows,origin){
   const tripIds=new Set(rows.map(x=>String(x.tripId||'')).filter(Boolean));
   if(!tripIds.size)return rows.map(x=>({...x,terminal:null,shapeKm:null,live:null,boardStop:origin}));
   const tripKey=[...tripIds].sort().join('|');
   if(cache.has(tripKey)){
     const extra=cache.get(tripKey);return rows.map(x=>{const base=extra.get(String(x.tripId))||{};const boardStop=p.stops.find(s=>s.id===x.boardingStopId)||origin;return {...x,...base,boardStop,shapeKm:base.shapePoints?shapeDistance(base.shapePoints,boardStop,base.terminal):null};});
   }
   statusFromPanel(origin,'Járatvégállomások és útvonaladatok feloldása…');
   const [tripRows,endRows]=await Promise.all([
     scan(p.blob,'trips.txt',r=>tripIds.has(String(r.trip_id||''))),
     scan(p.blob,'stop_times.txt',r=>tripIds.has(String(r.trip_id||'')))
   ]);
   const trips=new Map();for(const r of tripRows){const id=String(r.trip_id||'');if(id)trips.set(id,{shapeId:String(r.shape_id||''),blockId:String(r.block_id||''),directionId:String(r.direction_id||''),routeId:String(r.route_id||'')});}
   const ends=new Map();for(const r of endRows){const id=String(r.trip_id||''),seq=Number(r.stop_sequence);if(!id)continue;const old=ends.get(id);if(!old||seq>=old.seq)ends.set(id,{seq:Number.isFinite(seq)?seq:-1,stopId:String(r.stop_id||''),shapeDist:String(r.shape_dist_traveled||'')});}
   const shapeIds=new Set([...trips.values()].map(x=>x.shapeId).filter(Boolean));let shapeRows=[];
   if(shapeIds.size){try{shapeRows=await scan(p.blob,'shapes.txt',r=>shapeIds.has(String(r.shape_id||''))&&Number.isFinite(Number(r.shape_pt_lat))&&Number.isFinite(Number(r.shape_pt_lon)));}catch(e){shapeRows=[];}}
   const shapes=new Map();for(const r of shapeRows){const id=String(r.shape_id||'');if(!shapes.has(id))shapes.set(id,[]);shapes.get(id).push({lat:Number(r.shape_pt_lat),lon:Number(r.shape_pt_lon),seq:Number(r.shape_pt_sequence)});}
   for(const a of shapes.values())a.sort((x,y)=>x.seq-y.seq);
   const stopMap=new Map(p.stops.map(s=>[String(s.id),s]));const extra=new Map();
   for(const id of tripIds){const t=trips.get(id)||{},end=ends.get(id),terminal=end?stopMap.get(end.stopId)||null:null;extra.set(id,{terminal,shapeId:t.shapeId||'',blockId:t.blockId||'',directionId:t.directionId||'',routeId:t.routeId||'',shapePoints:shapes.get(t.shapeId)||null});}
   cache.set(tripKey,extra);
   return rows.map(x=>{const base=extra.get(String(x.tripId))||{};const boardStop=stopMap.get(String(x.boardingStopId))||origin;return {...x,...base,boardStop,shapeKm:base.shapePoints?shapeDistance(base.shapePoints,boardStop,base.terminal):null};});
 }
 function statusFromPanel(origin,msg){for(const k of Object.keys(cfg)){const inp=$(cfg[k].input);if(inp&&inp.value&&origin&&inp.value===origin.id)status(k,msg);}}
 function nearestShapeIndex(points,stop){if(!points?.length||!stop||!Number.isFinite(Number(stop.lat))||!Number.isFinite(Number(stop.lon)))return null;let best=Infinity,idx=-1;for(let i=0;i<points.length;i++){const d=hav(Number(stop.lat),Number(stop.lon),points[i].lat,points[i].lon);if(d<best){best=d;idx=i;}}return best<=900?{idx,d:best}:null;}
 function shapeDistance(points,from,to){const a=nearestShapeIndex(points,from),b=nearestShapeIndex(points,to);if(!a||!b||a.idx===b.idx)return null;let total=0,lo=Math.min(a.idx,b.idx),hi=Math.max(a.idx,b.idx);for(let i=lo+1;i<=hi;i++)total+=hav(points[i-1].lat,points[i-1].lon,points[i].lat,points[i].lon);return Number.isFinite(total)&&total>0?total:null;}
 function liveForTrip(tripId){const all=[...(Array.isArray(window.winRealtimeRows)?window.winRealtimeRows:[]),...(Array.isArray(window.regionalRealtimeRows)?window.regionalRealtimeRows:[])];const target=String(tripId||'').trim();if(!target)return null;const matches=all.filter(v=>String(v.provider||'').toUpperCase().includes('VOL')&&String(v.trip?.gtfsId||v.tripId||v.trip_id||(typeof v.trip==='string'?v.trip:'')).trim()===target);return matches.length===1?matches[0]:null;}
 function liveValue(v,...keys){for(const k of keys){const val=v?.[k];if(val!==undefined&&val!==null&&String(val).trim()!=='')return val;}return null;}
 function card(d,index,nowSec){const live=liveForTrip(d.tripId),dest=d.terminal?.name||d.headsign||null,short=d.routeShort||d.routeId||null,routeId=d.routeId||null,mins=Math.max(0,Math.ceil((seconds(d.departure)-nowSec)/60));
   const routeMeta=(provider()?.routeMap||new Map()).get(String(routeId||''))||{};const routeType=String(routeMeta.type??'');const category=routeType==='3'?'AUTÓBUSZ (GTFS route_type 3)':routeType==='2'?'VASÚT (GTFS route_type 2)':routeType==='4'?'VÍZI JÁRMŰ (GTFS route_type 4)':routeType?('GTFS route_type '+routeType):null;const fields=[
    ['JÁRATSZÁM',short],['GTFS VONAL / route_id',routeId],['MENETRENDI AZONOSÍTÓ',d.tripId],['ÚTIRÁNY',d.headsign],['VÉGÁLLOMÁS',dest],['JÁRMŰKATEGÓRIA (GTFS)',category],['JÁRMŰTÍPUS / MODELL',liveValue(live,'vehicleType','type')],['JÁRMŰ / RENDSZÁM',liveValue(live,'plate','licensePlate','label','vehicleId')],['INDULÓ MEGÁLLÓ',d.boardingStopName||d.boardStop?.name],['GTFS STOP ID',d.boardingStopId],['VÉGÁLLOMÁS STOP ID',d.terminal?.id],['LÉGVONALBeli TÁVOLSÁG',d.terminal&&d.boardStop?fmtKm(hav(d.boardStop.lat,d.boardStop.lon,d.terminal.lat,d.terminal.lon)):'NINCS ADAT'],['GTFS ÚTVONALHOSSZ',fmtKm(d.shapeKm)],['BLOKK AZONOSÍTÓ',d.blockId],['IRÁNY AZONOSÍTÓ',d.directionId],['VALÓS GPS',live&&Number.isFinite(Number(live.lat))&&Number.isFinite(Number(live.lon))?Number(live.lat).toFixed(5)+', '+Number(live.lon).toFixed(5):null],['SEBESSÉG',liveValue(live,'speedKmh')!==null?String(liveValue(live,'speedKmh'))+' km/h':null],['ÉLŐ ADATFRISSÍTÉS',liveValue(live,'updatedAt','lastUpdated')],['ADATFORRÁS',live?'PONTOS TRIP-EGYEZÉS · VOLÁN REALTIME':'GTFS MENETREND']
   ];
   return '<article class="fix36TripCard"><div class="top"><div><div class="time">'+esc(time(d.departure))+'</div><div class="minutes">'+(mins===0?'INDULÁS MOST':mins+' perc múlva')+'</div></div><div class="route">'+esc(short||'NINCS ADAT')+'</div></div>'+fields.map(([k,v])=>'<div class="field"><b>'+esc(k)+'</b><span>'+esc(v===null||v===undefined||v===''?'NINCS ADAT':String(v))+'</span></div>').join('')+(live?'<span class="liveTag">VALÓDI, EGYEZŐ ÉLŐ JÁRMŰREKORD</span>':'<span class="scheduleTag">CSAK MENETRENDI INDULÁS · NEM IGAZOLT JÁRMŰ</span>')+'</article>';
 }
 async function run(k){const c=cfg[k],p=provider();if(!p?.loaded||!p.blob){status(k,'VOLÁN GTFS NINCS BETÖLTVE ezen a készüléken. Előbb válaszd ki a VOLÁN GTFS ZIP-et.','bad');blank(k,'NINCS ADAT – a VOLÁN stops.txt még nincs betöltve.');return;}
   try{status(k,'Végállomás azonosítása a betöltött VOLÁN stops.txt-ben…');const resolved=resolveStation(k,p);if(!resolved){status(k,'NINCS TALÁLAT. A betöltött GTFS-ben nem található az állomás neve. Ellenőrizd a ZIP kiadását vagy írd be a pontos GTFS stop_id / stop_code-ot.','bad');blank(k,'A megadott végállomás nem található a VOLÁN GTFS-ben.');return;}
     if(resolved.ambiguous){const options=resolved.ambiguous.map(s=>'<button type="button" class="fix36Candidate" data-fix36-candidate="'+k+'" data-stop-id="'+esc(s.id)+'" style="display:block;width:100%;text-align:left;margin:5px 0;padding:8px">'+esc(s.name)+' · stop_id: '+esc(s.id)+(s.code?' · stop_code: '+esc(s.code):'')+'</button>').join('');const el=$(c.cards);if(el)el.innerHTML='<div class="fix36NoData">Több lehetséges megálló van. Válaszd ki a helyes GTFS-találatot:<br>'+options+'</div>';status(k,'TÖBB LEHETSÉGES GTFS-MEGÁLLÓ – kézi kiválasztás szükséges.','bad');return;}
     const stop=resolved.stop;$(c.input).value=stop.id;status(k,'MEGÁLLÓ: '+stop.name+' · GTFS stop_id: '+stop.id+' · '+resolved.how+'. A mai időrend szerinti indulások betöltése…');
     const api=window.__ATTILA_COMMON_API;if(!api?.getDepartures)throw new Error('A közös GTFS menetrendi modul nem érhető el.');const departures=await api.getDepartures('VOLAN',stop);if(!departures.length){status(k,'A megálló megvan, de a mai GTFS-naptár szerint nincs további indulás.','good');blank(k,'NINCS KÖVETKEZŐ MENETRENDI INDULÁS. Ellenőrizd a szolgáltatói GTFS dátumát és a napi naptárat.');return;}
     const rows=departures.slice(0,18);status(k,'A következő '+rows.length+' indulás megvan. Végállomások és GTFS-útvonalszakaszok vizsgálata…');const enriched=await enrichTrips(p,rows,stop);const now=new Date(),nowSec=now.getHours()*3600+now.getMinutes()*60;const host=$(c.cards);if(host)host.innerHTML=enriched.map((d,i)=>card(d,i,nowSec)).join('');const routeCount=enriched.filter(x=>Number.isFinite(x.shapeKm)).length;const liveCount=enriched.filter(x=>liveForTrip(x.tripId)).length;status(k,stop.name+' · GTFS: '+stop.id+' · '+rows.length+' időrendi indulás · '+routeCount+' útvonalhossz számítható GTFS shapes.txt-ből · '+liveCount+' pontos trip-azonosítóval egyező élő járműadat. A többi hiányzó mező: NINCS ADAT.','good');
   }catch(e){status(k,'BETÖLTÉSI HIBA: '+(e?.message||String(e)),'bad');blank(k,e?.message||String(e));}
 }
 function bind(){document.querySelectorAll('[data-fix36-run]').forEach(b=>b.addEventListener('click',()=>run(b.dataset.fix36Run)));document.querySelectorAll('[data-fix36-candidate]').forEach(()=>{});document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fix36-candidate]');if(!b)return;const k=b.dataset.fix36Candidate,c=cfg[k];if($(c.input))$(c.input).value=b.dataset.stopId;run(k);});$('fix36RefreshAll')?.addEventListener('click',async()=>{for(const k of Object.keys(cfg))await run(k);});for(const k of Object.keys(cfg))$(cfg[k].input)?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run(k);}});window.addEventListener('attila:gtfs-updated',e=>{if(e.detail?.provider==='VOLAN')for(const k of Object.keys(cfg))status(k,'VOLÁN GTFS betöltve: '+Number(e.detail.count||0).toLocaleString('hu-HU')+' megálló. Nyomd meg az INDULÁSOK gombot.','good');});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
})();
</script>


<!-- FIX37 iPhone XR: panelenkénti teljes képernyő, nagyítás, VISSZA; az eredeti FIX36 funkciók megtartásával -->
<style id="attila-fix37-iphone-fullscreen">
:root{--fix37-safe-top:env(safe-area-inset-top,0px);--fix37-safe-bottom:env(safe-area-inset-bottom,0px)}
@media(max-width:760px){
 html,body{font-size:17px!important;-webkit-text-size-adjust:100%;}
 button,input,select,textarea{font-size:16px!important;min-height:44px;}
 #header{padding-top:calc(8px + var(--fix37-safe-top))!important;padding-bottom:8px!important;gap:7px!important;}
 #header button{font-size:15px!important;min-height:46px!important;white-space:normal;}
 #map{height:55dvh!important;min-height:300px!important;touch-action:pan-x pan-y;}
 #side{padding-bottom:calc(18px + var(--fix37-safe-bottom))!important;}
 .panel h3{font-size:17px!important;line-height:1.35!important;}
 .panelBody,.panel body{font-size:16px!important;}
 table{font-size:15px!important;}
 .fix37-open{display:inline-flex;align-items:center;justify-content:center;margin:5px 7px 5px 0;min-height:42px;padding:8px 12px;border:2px solid #55aaff;border-radius:9px;background:#102c40;color:#fff;font-weight:900;}
 #fix37Back{position:fixed;left:10px;bottom:calc(10px + var(--fix37-safe-bottom));z-index:2147483646;display:none;min-height:48px;padding:10px 18px;border:2px solid #6ee7ff;border-radius:12px;background:#062538;color:#fff;font-size:17px;font-weight:900;box-shadow:0 3px 18px #0009;}
 body.fix37-active{overflow:hidden!important;}
 body.fix37-active #fix37Back{display:block;}
 body.fix37-active .fix37-fullscreen{position:fixed!important;inset:0!important;z-index:2147483645!important;width:100vw!important;height:100dvh!important;max-width:100vw!important;max-height:100dvh!important;min-width:0!important;min-height:0!important;margin:0!important;border-radius:0!important;overflow:auto!important;padding:calc(12px + var(--fix37-safe-top)) 12px calc(76px + var(--fix37-safe-bottom))!important;background:#071018!important;box-sizing:border-box!important;-webkit-overflow-scrolling:touch!important;overscroll-behavior:contain!important;}
 body.fix37-active #header,body.fix37-active #side,body.fix37-active #map,body.fix37-active #attilaMatrixBar{display:none!important;}
 body.fix37-active .fix37-fullscreen table{display:block!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;}
 body.fix37-active .fix37-fullscreen img,body.fix37-active .fix37-fullscreen iframe{max-width:100%!important;}
 body.fix37-active .fix37-fullscreen #map{display:block!important;position:relative!important;inset:auto!important;width:100%!important;height:72dvh!important;min-height:55dvh!important;}
}
@media(min-width:761px){.fix37-open{display:inline-flex;margin-left:8px;min-height:32px;padding:5px 9px;font-size:12px;border:1px solid #55aaff;border-radius:7px;background:#102c40;color:#fff;font-weight:800}}
</style>
<script id="attila-fix37-fullscreen-controller">
(function(){'use strict';
function init(){
 if(document.getElementById('fix37Back'))return;
 const back=document.createElement('button');back.id='fix37Back';back.type='button';back.textContent='⬅ VISSZA';back.setAttribute('aria-label','Vissza az alkalmazáshoz');document.body.appendChild(back);
 let active=null,prevScroll=0;
 function close(){if(!active)return;active.classList.remove('fix37-fullscreen');document.body.classList.remove('fix37-active');active=null;back.style.display='';window.scrollTo(0,prevScroll);}
 back.addEventListener('click',close);
 function open(el){if(!el)return; if(active===el){close();return;} if(active)close();prevScroll=window.scrollY||0;active=el;el.classList.add('fix37-fullscreen');document.body.classList.add('fix37-active');try{el.scrollTop=0;}catch(e){} }
 document.addEventListener('click',function(ev){
  const btn=ev.target.closest('.fix37-open');if(btn){ev.preventDefault();ev.stopPropagation();open(document.getElementById(btn.dataset.target));return;}
  const closeBtn=ev.target.closest('[data-fix37-close]');if(closeBtn){close();return;}
 });
 // Minden valódi panelhez saját megnyitó; a panel tartalma és eredeti gombjai érintetlenek.
 const candidates=Array.from(document.querySelectorAll('.panel,#balheDashboard,#pdfLibraryPanel,#vehiclesPanel,#vehiclePanel,#fonokPanel,#logPanel,#attiMavRealtimePanel,#commonStopPanel,#pdfPanel,#attilaWeatherPanel'));
 let n=0;for(const el of candidates){if(!el||el.id==='fix37Back'||el.dataset.fix37Added)continue;el.dataset.fix37Added='1';if(!el.id)el.id='fix37Panel'+(++n);const head=el.querySelector('h2,h3,h4');if(!head)continue;const b=document.createElement('button');b.type='button';b.className='fix37-open';b.textContent='⛶ TELJES KÉPERNYŐ';b.dataset.target=el.id;b.setAttribute('aria-label',(head.textContent||'Panel')+' teljes képernyőn');head.appendChild(b);}
 // Képernyőméret és orientáció változásakor a megnyitott panel maradjon kitöltve.
 window.addEventListener('resize',function(){if(active&&document.body.classList.contains('fix37-active')){active.style.width='100vw';active.style.height='100dvh';}});
 window.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
</script>

<!-- FIX38: tényleges nagy panelnyitás VOLÁN/MÁV/BKV + kezdőoldal görgetés -->
<style id="attila-fix38-mobile-real-panel">
@media(max-width:760px){
 html{height:auto!important;min-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;}
 body{height:auto!important;min-height:100dvh!important;overflow-y:auto!important;overflow-x:hidden!important;position:relative!important;touch-action:pan-y pan-x!important;-webkit-overflow-scrolling:touch!important;}
 body:not(.fix37-active) #header,body:not(.fix37-active) #side,body:not(.fix37-active) main,body:not(.fix37-active) #app,body:not(.fix37-active) .app,body:not(.fix37-active) .main,body:not(.fix37-active) #main{max-height:none!important;overflow:visible!important;touch-action:pan-y pan-x!important;}
 .fix38-open{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-height:58px!important;margin:8px 0!important;padding:12px!important;font-size:19px!important;font-weight:1000!important;line-height:1.25!important;color:#fff!important;background:#06456a!important;border:3px solid #54c8ff!important;border-radius:14px!important;box-sizing:border-box!important;}
 .fix38-panel{font-size:18px!important;line-height:1.45!important;}
 .fix38-panel h2,.fix38-panel h3,.fix38-panel h4{font-size:clamp(21px,6vw,27px)!important;line-height:1.3!important;}
 .fix38-panel button,.fix38-panel input,.fix38-panel select,.fix38-panel textarea{font-size:18px!important;min-height:50px!important;max-width:100%!important;}
 .fix38-panel table{min-width:max-content!important;font-size:16px!important;}
 .fix38-panel .fix36CardsViewport{overflow-x:auto!important;overflow-y:visible!important;max-width:100%!important;touch-action:pan-x pan-y!important;-webkit-overflow-scrolling:touch!important;}
 body.fix37-active .fix38-panel{position:fixed!important;inset:0!important;z-index:2147483645!important;width:100vw!important;height:100dvh!important;max-width:100vw!important;max-height:100dvh!important;overflow:auto!important;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(90px + env(safe-area-inset-bottom,0px))!important;box-sizing:border-box!important;background:#071018!important;color:#fff!important;-webkit-overflow-scrolling:touch!important;}
 body.fix37-active .fix38-panel *{max-width:100%!important;}
 body.fix37-active #fix37Back{display:block!important;min-height:58px!important;font-size:19px!important;left:12px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;}
}
</style>
<script id="attila-fix38-panel-controller">
(function(){'use strict';function init(){
 const back=document.getElementById('fix37Back');if(!back)return;
 let active=null,scrollY0=0;
 function close(){if(!active)return;active.classList.remove('fix37-fullscreen','fix38-panel');document.body.classList.remove('fix37-active');active=null;window.scrollTo({top:scrollY0,behavior:'instant'});}
 function open(el){if(!el)return;if(active===el){close();return;}if(active)close();scrollY0=window.scrollY||document.documentElement.scrollTop||0;active=el;el.classList.add('fix37-fullscreen','fix38-panel');document.body.classList.add('fix37-active');el.scrollTop=0;back.style.display='block';}
 // Native provider panels: include station cards and all BKK/MÁV/VOLÁN section wrappers.
 const selector='.panel,#balheDashboard,#pdfLibraryPanel,#vehiclesPanel,#vehiclePanel,#fonokPanel,#logPanel,#attiMavRealtimePanel,#commonStopPanel,#pdfPanel,#attilaWeatherPanel,.fix36TermPanel,[id*="Volan"][class*="Panel"],[id*="Mav"][class*="Panel"],[id*="Bkk"][class*="Panel"],[id*="BKV"][class*="Panel"],[id*="MAV"][class*="Panel"],[id*="VOLAN"][class*="Panel"]';
 document.querySelectorAll(selector).forEach((el,i)=>{if(!el||el.dataset.fix38Added)return;const h=el.querySelector('h2,h3,h4')||el.querySelector(':scope > strong');if(!h)return;el.dataset.fix38Added='1';if(!el.id)el.id='fix38ProviderPanel'+i;const b=document.createElement('button');b.type='button';b.className='fix38-open';b.textContent='⛶ NAGY MEGNYITÁS';b.setAttribute('aria-label',(h.textContent||'Közlekedési panel')+' nagy megnyitása');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(el);});h.appendChild(b);});
 // FIX37 buttons should also open the same enlarged container.
 document.addEventListener('click',e=>{const b=e.target.closest('.fix37-open');if(!b)return;const el=document.getElementById(b.dataset.target);if(el&&el.matches('.fix36TermPanel')){e.preventDefault();e.stopPropagation();open(el);}});
 back.addEventListener('click',close);document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 }if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
</script>

<!-- ATTILA KÖZPONT · KÖZÖS IDŐJÁRÁS + 24 MEGÁLLÓ MÁTRIX KIEGÉSZÍTÉS -->
<style id="attila-center-addon-css">
#attilaCenterLauncher{position:fixed;right:12px;bottom:12px;z-index:2147483000;background:#090909;color:#ffe600;border:2px solid #ffe600;border-radius:12px;padding:12px 15px;font:900 14px/1.2 Consolas,monospace;box-shadow:0 0 18px #ffe60055;cursor:pointer}
#attilaCenterOverlay[hidden]{display:none!important}#attilaCenterOverlay{position:fixed;inset:0;z-index:2147483001;background:#050505f5;color:#ffe600;overflow:auto;padding:clamp(8px,2vw,22px);font-family:Consolas,"Courier New",monospace}
#acShell{max-width:1450px;margin:auto}#acHead{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid #ffe600;padding:12px;background:#0b0b00}#acHead h2{margin:0;color:#ffe600;font-size:clamp(19px,3vw,30px)}.acPanel{border:1px solid #8b7e00;background:#080800;padding:12px;margin-top:10px}.acPanel h3{margin:0 0 10px;color:#ffe600;font-size:17px}.acButton,.acSelect{font:700 14px Consolas,monospace;color:#ffe600;background:#111100;border:1px solid #ffe600;border-radius:5px;padding:10px;max-width:100%}.acButton{cursor:pointer}.acGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.acMetric{border:1px solid #555000;background:#111100;padding:10px;min-width:0}.acMetric small{display:block;color:#c6b800;font-size:12px}.acMetric strong{display:block;color:#ffe600;font-size:clamp(20px,4vw,34px);margin-top:5px;overflow-wrap:anywhere}.acStatus{color:#d8cf6a;font-size:12px;line-height:1.45;margin-top:8px}.acMatrixWrap{overflow:auto;border:1px solid #ffe600}.acMatrix{width:100%;min-width:520px;border-collapse:collapse;color:#ffe600;font-size:13px}.acMatrix th,.acMatrix td{padding:8px;border-bottom:1px solid #554d00;text-align:left;white-space:nowrap}.acMatrix th{background:#201f00;color:#fff58a}.acMatrix td{color:#ffe600;font-weight:800}.acMatrix td.acNA{color:#b4aa55;font-weight:500}.acStationFrame{width:100%;height:min(56vh,560px);border:1px solid #ffe600;background:#111;margin-top:10px}.acClose{background:#260000;color:#fff;border-color:#ff4b4b}.acRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
@media(max-width:700px){#attilaCenterLauncher{right:8px;bottom:8px;padding:10px;font-size:12px}.acGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.acPanel{padding:9px}#attilaCenterOverlay{padding:6px}}
</style>
<button id="attilaCenterLauncher" type="button" aria-controls="attilaCenterOverlay">🌦 ATTILA KÖZPONT</button>
<section id="attilaCenterOverlay" hidden role="dialog" aria-modal="true" aria-labelledby="acTitle">
 <div id="acShell">
  <header id="acHead"><h2 id="acTitle">ATTILA KÖZPONT · KÖZÖS HTML</h2><button class="acButton acClose" id="acClose" type="button">✕ BEZÁRÁS</button></header>
  <section class="acPanel"><h3>🌡 HELYI IDŐJÁRÁS · GPS</h3>
   <div class="acRow"><button class="acButton" id="acGps" type="button">HELYZET MEGHATÁROZÁSA / FRISSÍTÉS</button><span class="acStatus" id="acWeatherUpdated">Mérés: NINCS ADAT</span></div>
   <div class="acGrid" style="margin-top:10px"><div class="acMetric"><small>JELENLEGI HŐMÉRSÉKLET</small><strong id="acTemp">NINCS ADAT</strong></div><div class="acMetric"><small>HŐÉRZET</small><strong id="acFeels">NINCS ADAT</strong></div><div class="acMetric"><small>SZÉL</small><strong id="acWind">NINCS ADAT</strong></div><div class="acMetric"><small>GPS HELY</small><strong id="acPlace" style="font-size:15px">NINCS ADAT</strong></div><div class="acMetric"><small>GPS KOORDINÁTA</small><strong id="acCoords" style="font-size:15px">NINCS ADAT</strong></div><div class="acMetric"><small>ADATFORRÁS</small><strong style="font-size:15px">Open-Meteo</strong></div></div>
   <div class="acStatus">A helyi hőmérséklet Open-Meteo modelladata. A frissítési kísérlet 10 percenként történik, amíg az oldal nyitva van. GPS csak engedéllyel, HTTPS-en működik.</div>
  </section>
  <section class="acPanel"><h3>🇭🇺 MAGYARORSZÁG · MÉRT ÁLLOMÁSOK / MINIMUM–MAXIMUM</h3>
   <div class="acStatus">Az alábbi külső állomáslistán a mérőhelyek tényleges mért értékei láthatók. A forrásoldal saját frissítési ideje érvényes; a HTML nem számol ki és nem talál ki országos szélsőértéket.</div>
   <div class="acRow" style="margin-top:8px"><a class="acButton" href="https://metora.hu/mert-adatok/" target="_blank" rel="noopener noreferrer">MÉRT ADATOK MEGNYITÁSA ↗</a><a class="acButton" href="https://www.met.hu/idojaras/aktualis_idojaras/csapadek/" target="_blank" rel="noopener noreferrer">HUNGAROMET TÉRKÉPEK ↗</a></div>
   <iframe id="acStationFrame" class="acStationFrame" title="Metora magyarországi meteorológiai állomások mért adatai" src="https://metora.hu/mert-adatok/" loading="lazy" referrerpolicy="no-referrer"></iframe>
  </section>
  <section class="acPanel"><h3>🟨 24 MEGÁLLÓ · SÁRGA MÁTRIX INDULÁSI KIJELZŐ</h3>
   <div class="acRow"><label for="acStopSelect">MEGÁLLÓ</label><select class="acSelect" id="acStopSelect"></select><button class="acButton" id="acLoadGtfsMatrix" type="button">GTFS INDULÁSOK BETÖLTÉSE</button><button class="acButton" id="acOpenSchedule" type="button">VALÓDI MENETREND MEGNYITÁSA ↗</button></div>
   <div class="acStatus" id="acGtfsMatrixStatus">A BKK/BKV GTFS betöltése után a kiválasztott megállóhoz valódi, mai menetrendi indulásokat keres. Nem élő indulás, hacsak nincs igazolt realtime egyezés.</div><div id="acGtfsMatrixCandidates"></div>
   <div class="acStatus" id="acStopStatus">A korábbi 24 megállólink megőrizve. A külső menetrendből érkező indulások közvetlen beolvasása nincs igazolva, ezért a sorokban csak NINCS ADAT szerepel, amíg valós adatkapcsolat nem áll rendelkezésre.</div>
   <div class="acMatrixWrap" style="margin-top:10px"><table class="acMatrix"><thead><tr><th>#</th><th>INDULÁS</th><th>JÁRAT</th><th>CÉL</th><th>MEGÁLLÓ</th></tr></thead><tbody id="acDepartures"></tbody></table></div>
   <div class="acStatus">12 soros kijelzőkeret. A NINCS ADAT nem indulási idő: nincs kitalált jármű vagy menetrendi érték.</div>
  </section>
  <footer class="acStatus" style="padding:10px">ATTILA KÖZLEKEDÉS · FIX41 tesztbuild · GTFS közös felhőtár · Windows 10 / iPhone XR · az alapfunkciók megőrizve.</footer>
 </div>
</section>
<script id="attila-center-addon-js">
(()=>{
 const stops=window.__ATTILA_MATRIX_STOPS=[{"url": "https://realtimenext.hu/embed/bkv/stops/F00680/schedule", "name": "Vörösvári út és Bécsi út sarok", "direction": "Kifelé"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00680/schedule", "name": "Vörösvári út és Bécsi út sarok", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/F00457/schedule", "name": "BM – Nád utca", "direction": "243-as busz"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00457/schedule", "name": "BM – Nád utca", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS008940/schedule", "name": "BM – Csobánka tér (HÉV-állomás)", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00438/schedule", "name": "BM – Gulácsy Lajos utca", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS008438/schedule", "name": "Szentendre, Egyetem", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS008436/schedule", "name": "Szentendre, Papírgyár", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00667/schedule", "name": "Aquincum", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS008434/schedule", "name": "Pomáz (HÉV-állomás)", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS009170/schedule", "name": "Pomáz, Dózsa György utca", "direction": "Menetrend"}, {"url": "https://realtimenext.hu/embed/bkv/stops/005510033/schedule", "name": "Nyugati pályaudvar", "direction": "MÁV-vonatok · minden irányban"}, {"url": "https://realtimenext.hu/embed/bkv/stops/123833/schedule", "name": "Bécsi út (Bojtár utca) – CNG-kút", "direction": "Megálló / helyszín"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00520/schedule", "name": "Bécsi út (Bojtár utca)", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/009630/schedule", "name": "Budakalász, Auchan áruház", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/040591/schedule", "name": "FESTO (Óbuda, Csillaghegyi út)", "direction": "Menetrend"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF01830/schedule", "name": "Kőbánya, Kocka utca", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00584/schedule", "name": "Óbuda, Rendelőintézet (SZTK)", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00621/schedule", "name": "Szentlélek tér", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00137/schedule", "name": "Kolosy tér", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CS007976/schedule", "name": "Hűvösvölgy", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF01841/schedule", "name": "Kőbánya, Újhegyi sétány", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/CSF00611/schedule", "name": "Flórián tér", "direction": "Minden irányba"}, {"url": "https://realtimenext.hu/embed/bkv/stops/09142223/schedule", "name": "Szentendre, HÉV-állomás", "direction": "Menetrend"}];
 const $=id=>document.getElementById(id);
 const overlay=$('attilaCenterOverlay');
 $('attilaCenterLauncher').addEventListener('click',()=>{overlay.hidden=false;document.body.style.overflow='hidden'});
 $('acClose').addEventListener('click',()=>{overlay.hidden=true;document.body.style.overflow=''});
 overlay.addEventListener('click',e=>{if(e.target===overlay){overlay.hidden=true;document.body.style.overflow=''}});
 const select=$('acStopSelect');stops.forEach((s,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+s.name+' — '+s.direction;select.appendChild(o)});
 function renderRows(){const s=stops[Number(select.value)||0];$('acDepartures').replaceChildren();for(let i=1;i<=12;i++){const tr=document.createElement('tr');[String(i).padStart(2,'0'),'NINCS ADAT','NINCS ADAT','NINCS ADAT',s.name].forEach((v,j)=>{const td=document.createElement('td');td.textContent=v;if(j<4)td.className='acNA';tr.appendChild(td)});$('acDepartures').appendChild(tr)}$('acStopStatus').textContent='Kiválasztott megálló: '+s.name+' · '+s.direction+' · külső stoplink: '+s.url;}
 select.addEventListener('change',renderRows);$('acOpenSchedule').addEventListener('click',()=>window.open(stops[Number(select.value)||0].url,'_blank','noopener,noreferrer'));renderRows();
 let coords=null, timer=null;
 const fmt=v=>Number.isFinite(v)?v.toLocaleString('hu-HU',{maximumFractionDigits:1})+' °C':'NINCS ADAT';
 async function fetchWeather(){if(!coords)return;const url='https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(coords.latitude)+'&longitude='+encodeURIComponent(coords.longitude)+'&current=temperature_2m,apparent_temperature,wind_speed_10m&timezone=auto';try{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const d=await r.json(),c=d.current||{};$('acTemp').textContent=fmt(c.temperature_2m);$('acFeels').textContent=fmt(c.apparent_temperature);$('acWind').textContent=Number.isFinite(c.wind_speed_10m)?c.wind_speed_10m.toLocaleString('hu-HU',{maximumFractionDigits:1})+' km/h':'NINCS ADAT';$('acWeatherUpdated').textContent='Mérés: '+(c.time||'NINCS ADAT')+' · '+(d.timezone||'helyi idő');}catch(e){$('acWeatherUpdated').textContent='Időjárás lekérés sikertelen: '+(e.message||e)+' · NINCS ADAT';}}
 function startRefresh(){if(timer)clearInterval(timer);fetchWeather();timer=setInterval(fetchWeather,600000)}
 $('acGps').addEventListener('click',()=>{if(!navigator.geolocation){$('acPlace').textContent='GPS NEM TÁMOGATOTT';return}$('acPlace').textContent='Helymeghatározás…';navigator.geolocation.getCurrentPosition(p=>{coords={latitude:p.coords.latitude,longitude:p.coords.longitude};$('acPlace').textContent='Saját GPS-hely';$('acCoords').textContent=coords.latitude.toFixed(5)+', '+coords.longitude.toFixed(5);startRefresh()},e=>{$('acPlace').textContent='NINCS ADAT';$('acWeatherUpdated').textContent='GPS hiba: '+e.message+' · Engedélyezd a helymeghatározást, és HTTPS-en nyisd meg.'},{enableHighAccuracy:true,timeout:20000,maximumAge:300000})});
 // Automatikus hely- és időjárás-frissítési kísérlet az ATTILA KÖZPONT megnyitásakor; a GPS engedélyezését a böngésző kezeli.
 document.addEventListener('DOMContentLoaded',()=>{setTimeout(()=>{try{$('acGps')?.click();}catch(e){}},900);});
 // A mért magyarországi állomáslista külső forrás; újratöltési kísérlet 10 percenként, a forrás saját frissítési rendjétől függően.
 const stationTimer=setInterval(()=>{const f=$('acStationFrame');if(f&&f.isConnected){try{f.src=f.src;}catch(e){}}},600000);
 window.addEventListener('pagehide',()=>{if(timer)clearInterval(timer);clearInterval(stationTimer)});
})();
</script>
<!-- /ATTILA KÖZPONT KIEGÉSZÍTÉS -->

<script id="attila-turmix-matrix-gtfs-addon">
(()=>{
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const status=t=>{const e=$('acGtfsMatrixStatus');if(e)e.textContent=t;};
 const time=t=>{const m=String(t||'').match(/^(\d+):(\d{2}):(\d{2})$/);return m?String(Math.floor(Number(m[1]))%24).padStart(2,'0')+':'+m[2]:'NINCS ADAT';};
 function currentStop(){const arr=window.__ATTILA_MATRIX_STOPS||[],i=Number($('acStopSelect')?.value||0);return arr[i]||arr[0]||null;}
 function candidateBox(rows){const box=$('acGtfsMatrixCandidates');if(!box)return;box.innerHTML='';if(!rows.length)return;const sel=document.createElement('select');sel.id='acGtfsMatrixCandidate';sel.className='acSelect';sel.style.width='100%';rows.forEach((s,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(s.name||'Megálló')+' · '+(s.id||'GTFS ID NINCS ADAT')+' · '+(s.code||'code NINCS ADAT');sel.appendChild(o);});const btn=document.createElement('button');btn.type='button';btn.className='acButton';btn.textContent='KIVÁLASZTOTT MEGÁLLÓ INDULÁSAI';btn.addEventListener('click',()=>load(rows[Number(sel.value)||0]));box.append(sel,btn);}
 function renderRows(stop,rows){const body=$('acDepartures');if(!body)return;body.innerHTML='';const shown=(rows||[]).slice(0,12);for(let i=0;i<12;i++){const d=shown[i],tr=document.createElement('tr');const vals=d?[String(i+1),time(d.departure),d.routeShort||d.routeId||d.routeLong||'NINCS ADAT',d.headsign||'NINCS ADAT',d.boardingStopName||stop.name||'NINCS ADAT']:[String(i+1),'NINCS ADAT','NINCS ADAT','NINCS ADAT',stop.name||'NINCS ADAT'];vals.forEach((v,j)=>{const td=document.createElement('td');td.textContent=v;if(!d)td.className='acNA';tr.appendChild(td);});body.appendChild(tr);}status('GTFS menetrendi indulások: '+shown.length+' valódi mai adat · megálló: '+(stop.name||'NINCS ADAT')+' · stop_id: '+(stop.id||'NINCS ADAT')+'. A hiányzó sorok NINCS ADAT; nem kitalált indulások.');}
 async function load(stop){const api=window.__ATTILA_COMMON_API,p=window.__ATTILA_COMMON_PROVIDERS?.BKV;if(!stop){status('NINCS ADAT – nincs kiválasztott megálló.');return;}if(!api||!p||!p.loaded){status('NINCS ADAT – előbb töltsd be a BKK/BKV GTFS ZIP-et a közös megállókeresőben.');return;}try{status('GTFS indulások lekérése folyamatban…');const rows=await api.getDepartures('BKV',stop);renderRows(stop,rows);}catch(e){status('MENETREND NEM ELÉRHETŐ: '+(e?.message||String(e)));renderRows(stop,[]);}}
 async function run(){const selected=currentStop(),api=window.__ATTILA_COMMON_API,p=window.__ATTILA_COMMON_PROVIDERS?.BKV,box=$('acGtfsMatrixCandidates');if(box)box.innerHTML='';if(!selected){status('NINCS ADAT – nincs megálló a listában.');return;}if(!api||!p||!p.loaded){status('NINCS ADAT – töltsd be előbb a BKK/BKV GTFS ZIP-et a közös megállókeresőben. A 24 megálló eredeti külső menetrendlinkje továbbra is megnyitható.');return;}
  const urlId=(String(selected.url||'').match(/\/stops\/([^/]+)\/schedule/i)||[])[1]||'',raw=urlId.toUpperCase(),m=raw.match(/^(FCS|CSF|F|CS)(\d+)$/),digits=m?m[2]:raw.replace(/\D/g,''),aliases=[raw,'F'+digits,'FCS'+digits,'CS'+digits,'CSF'+digits].filter(Boolean),found=[];
  for(const q of aliases){const x=api.findStop('BKV',q);if(x&&!found.some(y=>String(y.id)===String(x.id)))found.push(x);}
  if(!found.length){const target=norm(selected.name).replace(/^bm /,'');const exact=p.stops.filter(x=>norm(x.name).replace(/^bm /,'')===target);const fuzzy=exact.length?exact:p.stops.filter(x=>{const n=norm(x.name).replace(/^bm /,'');return target&&n.includes(target);});found=fuzzy.slice(0,15);}
  if(found.length===1){await load(found[0]);return;}if(found.length>1){status('Több lehetséges GTFS-megálló található. Válassz az azonosítók alapján; nem választok találomra.');candidateBox(found);return;}status('NINCS ADAT – a 24-es külső megállólinkhez nem találtam biztos GTFS stop_id-egyezést. A külső menetrend megnyitása továbbra is működik.');renderRows({name:selected.name},[]);
 }
 function bind(){const b=$('acLoadGtfsMatrix');if(b&&!b.dataset.turmixBound){b.dataset.turmixBound='1';b.addEventListener('click',run);}const sel=$('acStopSelect');if(sel&&!sel.dataset.turmixBound){sel.dataset.turmixBound='1';sel.addEventListener('change',()=>{const box=$('acGtfsMatrixCandidates');if(box)box.innerHTML='';status('Kiválasztott megálló: '+(currentStop()?.name||'NINCS ADAT')+'. A GTFS indulásokhoz nyomd meg a GTFS INDULÁSOK BETÖLTÉSE gombot.');});}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
})();
</script>

</body>
</html>

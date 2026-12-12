/* ATTILA KÖZPONT – internet / Vercel forgalommérő + közös GTFS-tár */
(function () {
  "use strict";
  const STORE_KEY = "attilaTrafficMeterV1";
  const $ = id => document.getElementById(id);
  const encoder = new TextEncoder();
  const dayKey = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const monthKey = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  function emptyState(){ return {days:{},months:{},updatedAt:null}; }
  function readState(){
    try { const x=JSON.parse(localStorage.getItem(STORE_KEY)||"null"); return x&&x.days&&x.months?x:emptyState(); }
    catch(e){ return emptyState(); }
  }
  let state=readState();
  function bucket(){const d=new Date(),day=dayKey(d),month=monthKey(d);if(!state.days[day])state.days[day]={internet:0,vercel:0,requests:0};if(!state.months[month])state.months[month]={internet:0,vercel:0,requests:0};return {day:state.days[day],month:state.months[month]};}
  function record(label,bytes,kind){
    const n=Number(bytes);if(!Number.isFinite(n)||n<=0)return;
    const b=bucket(),k=kind==="vercel"?"vercel":"internet";
    b.day[k]+=n;b.month[k]+=n;b.day.requests++;b.month.requests++;
    state.updatedAt=new Date().toISOString();
    const keys=Object.keys(state.days).sort();while(keys.length>45)delete state.days[keys.shift()];
    try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}
    render();
  }
  function fmt(n){
    n=Number(n)||0;
    if(n>=1073741824)return (n/1073741824).toLocaleString("hu-HU",{maximumFractionDigits:2})+" GB";
    if(n>=1048576)return (n/1048576).toLocaleString("hu-HU",{maximumFractionDigits:2})+" MB";
    if(n>=1024)return (n/1024).toLocaleString("hu-HU",{maximumFractionDigits:1})+" KB";
    return Math.round(n).toLocaleString("hu-HU")+" B";
  }
  function todayTotals(){const d=new Date();return state.days[dayKey(d)]||{internet:0,vercel:0,requests:0};}
  function monthTotals(){const d=new Date();return state.months[monthKey(d)]||{internet:0,vercel:0,requests:0};}
  function ensurePanel(){
    if($("acTrafficPanel"))return;
    const overlay=$("attilaCenterOverlay");if(!overlay)return;
    const first=overlay.querySelector(".acPanel");
    const panel=document.createElement("section");
    panel.className="acPanel";panel.id="acTrafficPanel";
    panel.style.cssText="border:2px solid #35a7c7;background:#071722;color:#eef8fc;padding:12px;margin:10px 0;border-radius:12px";
    panel.innerHTML=
      "<h3 style='margin:0 0 10px;color:#75e3ff'>📶 ADATFORGALOM / GTFS KÖZÖS TÁR</h3>"+
      "<div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px'>"+
        "<div style='background:#102a35;padding:9px;border-radius:8px'><div style='font-size:12px;color:#b5d5e0'>INTERNET · MA</div><b id='acTrafficInternetDay' style='font-size:20px;color:#5ee7ff'>0 MB</b></div>"+
        "<div style='background:#102a35;padding:9px;border-radius:8px'><div style='font-size:12px;color:#b5d5e0'>INTERNET · HÓNAP</div><b id='acTrafficInternetMonth' style='font-size:20px;color:#5ee7ff'>0 MB</b></div>"+
        "<div style='background:#102a35;padding:9px;border-radius:8px'><div style='font-size:12px;color:#b5d5e0'>MÉRT VERCEL API-VÁLASZ · HÓNAP</div><b id='acTrafficVercelMonth' style='font-size:20px;color:#72e6a8'>0 MB</b></div>"+
      "</div>"+
      "<div id='acTrafficMeterNote' style='font-size:12px;color:#c4d6df;line-height:1.45;margin:8px 0'>A számláló ezen a készüléken az alkalmazás által olvasott, megjelölt adatválaszokat méri. Nem tartalmazza teljesen a térképcsempéket, PDF-iframe letöltéseket, böngészőforgalmat vagy a Vercel fiók más eszközeinek használatát; ezért nem hivatalos számlázási mérő.</div>"+
      "<hr style='border:0;border-top:1px solid #2a4b59;margin:10px 0'>"+
      "<div style='font-weight:800;color:#ffe58a;margin-bottom:6px'>VERCEL BLOB – TÉNYLEGES TÁROLT ADAT</div>"+
      "<div id='acGtfsCloudStatus' style='font-size:13px;color:#c8dce5'>Tárhelyadatok lekérése…</div>"+
      "<div style='display:flex;gap:7px;flex-wrap:wrap;margin-top:8px'>"+
        "<select id='acGtfsProvider' aria-label='GTFS szolgáltató' style='min-width:120px;flex:1'><option value='BKK'>BKK / BKV</option><option value='VOLAN'>VOLÁN</option><option value='MAV'>MÁV</option></select>"+
        "<input id='acGtfsZipFile' type='file' accept='.zip,application/zip,application/x-zip-compressed' aria-label='GTFS ZIP kiválasztása' style='min-width:160px;flex:2;color:#fff'>"+
      "</div>"+
      "<div id='acGtfsUploadAuthNote' style='font-size:12px;color:#ffe58a;margin-top:7px'>A felhőfeltöltéshez külön adminisztrátori jogosultság szükséges. A kulcsot ne írd be az előnézeti oldalra.</div>"+
      "<div style='display:flex;gap:7px;flex-wrap:wrap;margin-top:8px'>"+
        "<button id='acGtfsUploadBtn' type='button'>GTFS FELTÖLTÉSE</button>"+
        "<button id='acGtfsDownloadBtn' type='button'>LEGÚJABB LETÖLTÉSE</button>"+
        "<button id='acGtfsStatusBtn' type='button'>TÁRHELY FRISSÍTÉSE</button>"+
      "</div>"+
      "<div id='acGtfsActionStatus' aria-live='polite' style='font-size:12px;color:#c4d6df;margin-top:8px'>BKK automatikus forrásellenőrzése naponta fut, ha a Vercel Cron aktív. VOLÁN/MÁV csak igazolt forrásból tölthető automatikusan.</div>"+
      "<div style='font-size:12px;color:#a9c2ce;margin-top:9px'>A Vercel teljes havi Blob-adatátvitelét ez a panel nem látja; a hivatalos fiókhasználatot itt ellenőrizheted: <a href='https://vercel.com/usage' target='_blank' rel='noopener noreferrer' style='color:#75e3ff'>Vercel Usage</a>.</div>";
    if(first)first.insertAdjacentElement("afterend",panel);else overlay.prepend(panel);
    $("acGtfsStatusBtn").addEventListener("click",refreshBlobStatus);
    $("acGtfsUploadBtn").addEventListener("click",uploadGtfs);
    $("acGtfsDownloadBtn").addEventListener("click",downloadGtfs);
    render();
  }
  function render(){
    const d=todayTotals(),m=monthTotals();
    if($("acTrafficInternetDay"))$("acTrafficInternetDay").textContent=fmt(d.internet);
    if($("acTrafficInternetMonth"))$("acTrafficInternetMonth").textContent=fmt(m.internet);
    if($("acTrafficVercelMonth"))$("acTrafficVercelMonth").textContent=fmt(m.vercel);
  }
  async function refreshBlobStatus(){
    const el=$("acGtfsCloudStatus");if(!el)return;
    el.textContent="A Vercel privát GTFS-tárhely adatainak lekérése…";
    try{
      const response=await fetch("/api/gtfs-status",{cache:"no-store"});
      const data=await response.json();
      if(!response.ok||!data.ok)throw new Error(data.error||("HTTP "+response.status));
      const mb=(data.storageBytes/1048576).toLocaleString("hu-HU",{maximumFractionDigits:2});
      const quota=(data.quotaReferenceBytes/1048576).toLocaleString("hu-HU",{maximumFractionDigits:0});
      const remaining=Math.max(0,data.quotaReferenceBytes-data.storageBytes);
      let html="<b>Összes tárolt adat: "+mb+" MB</b> · "+data.fileCount+" fájl";
      if(data.quotaReferenceBytes)html+="<br>1 GB Hobby referencia mellett számított maradék: "+(remaining/1048576).toLocaleString("hu-HU",{maximumFractionDigits:1})+" MB";
      html+="<br><span style='color:#ffe58a'>A teljes Vercel-fiók havi adatátvitele külön mérendő a Vercel Usage oldalon.</span>";
      for(const p of ["BKK","VOLAN","MAV"]){
        const x=data.providers&&data.providers[p];
        html+="<br><b>"+p+":</b> "+(x&&x.active?fmt(x.sizeBytes)+" · "+(x.uploadedAt||"dátum NINCS ADAT"):"NINCS ADAT a közös tárban");
      }
      if(data.checkedAt)html+="<br>Utolsó BKK forrásellenőrzés: "+new Date(data.checkedAt).toLocaleString("hu-HU");
      el.innerHTML=html;
    }catch(e){el.textContent="Vercel GTFS-tárhely állapota most nem olvasható: "+(e.message||e);}
  }
  async function uploadGtfs(){
    const status=$("acGtfsActionStatus"),file=$("acGtfsZipFile")?.files?.[0],provider=$("acGtfsProvider")?.value||"BKK",key="";
    try{
      if(!file)throw new Error("Válaszd ki a szolgáltató GTFS ZIP-fájlját.");
      if(file.size<4||file.size>120*1024*1024)throw new Error("A ZIP mérete nem megfelelő (maximum 120 MB).");
      throw new Error("Az előnézeti változatban a felhőfeltöltés szándékosan le van tiltva. A tárhely megtekintése és a letöltés kipróbálható; feltöltéshez a biztonságos éles adminisztrátori műveletet kell használni.");
      const sig=new Uint8Array(await file.slice(0,4).arrayBuffer());
      if(sig[0]!==0x50||sig[1]!==0x4b)throw new Error("A kiválasztott fájl nem ZIP-archívum.");
      status.textContent=provider+" GTFS feltöltése a privát tárba…";
      const lib=await import("https://esm.sh/@vercel/blob/client@2.9.0");
      const stamp=new Date().toISOString().replace(/[:.]/g,"-");
      const uploaded=await lib.upload("attila-gtfs/"+provider+"/"+stamp+".zip",file,{
        access:"private",handleUploadUrl:"/api/gtfs-store",
        clientPayload:JSON.stringify({provider:provider,adminKey:key}),
        multipart:true,allowOverwrite:false,addRandomSuffix:false
      });
      if(typeof window.__ATTILA_SAVE_GTFS__==="function"){
        await window.__ATTILA_SAVE_GTFS__(file,provider,new Date().toISOString(),uploaded?.pathname||null);
      }
      status.textContent=provider+" GTFS feltöltve. A korábbi csomag változatlanul megmaradt.";
      $("acGtfsZipFile").value="";
      await refreshBlobStatus();
    }catch(e){status.textContent="GTFS FELTÖLTÉSI HIBA: "+(e.message||e);}
  }
  async function downloadGtfs(){
    const status=$("acGtfsActionStatus"),provider=$("acGtfsProvider")?.value||"BKK";
    try{
      status.textContent=provider+" GTFS letöltése a privát közös tárból…";
      let remoteMeta=null;
      try{
        const mr=await fetch("/api/gtfs-status",{cache:"no-store"});
        if(mr.ok){const md=await mr.json();remoteMeta=md.providers&&md.providers[provider]||null;}
      }catch(e){}
      const response=await fetch("/api/gtfs-download?provider="+encodeURIComponent(provider),{cache:"no-store"});
      if(!response.ok){const x=await response.json().catch(()=>({}));throw new Error(x.error||("HTTP "+response.status));}
      const blob=await response.blob();
      const file=new File([blob],provider+".zip",{type:"application/zip"});
      status.textContent=provider+" GTFS letöltve ("+fmt(blob.size)+"), betöltés…";
      let ok=false;
      if(provider==="BKK"&&typeof window.loadBkkGtfs==="function")ok=(await window.loadBkkGtfs(file))!==false;
      else if(typeof window.loadCommonTransitProvider==="function")ok=(await window.loadCommonTransitProvider(file,provider))!==false;
      if(!ok)throw new Error("A ZIP letöltődött, de a GTFS beolvasása nem igazolt.");
      if(typeof window.__ATTILA_SAVE_GTFS__==="function")await window.__ATTILA_SAVE_GTFS__(file,provider,remoteMeta?.uploadedAt||null,remoteMeta?.pathname||null);
      status.textContent=provider+" GTFS letöltve, betöltve és tartósan elmentve ezen a készüléken.";
      await refreshBlobStatus();
    }catch(e){status.textContent="GTFS LETÖLTÉSI HIBA: "+(e.message||e);}
  }
  function classify(url){
    if(/VehiclePositions\.pb/i.test(url))return {label:"BKK járműpozíciók",kind:"internet"};
    if(/TripUpdates\.pb/i.test(url))return {label:"BKK menetfrissítések",kind:"internet"};
    if(/vehicles-for-location\.json/i.test(url))return {label:"BKK FUTÁR",kind:"internet"};
    if(/public-gtfs\/budapest_gtfs\.zip/i.test(url))return {label:"BKK statikus GTFS ZIP",kind:"internet"};
    if(/api\.open-meteo\.com/i.test(url))return {label:"Időjárás",kind:"internet"};
    try{const u=new URL(url,location.href);if(u.origin===location.origin&&u.pathname.startsWith("/api/"))return {label:"Vercel API",kind:"vercel"};if(/(^|\.)blob\.vercel-storage\.com$/i.test(u.hostname))return {label:"Vercel Blob",kind:"vercel"};}catch(e){}
    return null;
  }
  if(!window.__ATTILA_TRAFFIC_FETCH_WRAPPED__){
    window.__ATTILA_TRAFFIC_FETCH_WRAPPED__=true;
    const originalFetch=window.fetch.bind(window);
    window.fetch=async function(input,init){
      const url=typeof input==="string"?input:(input&&input.url)||"";
      const category=classify(url);
      const response=await originalFetch(input,init);
      if(!category)return response;
      const contentLength=Number(response.headers.get("content-length"))||0;
      for(const method of ["arrayBuffer","blob","text","json"]){
        try{
          const original=response[method].bind(response);
          response[method]=async function(){
            const value=await original();
            let size=contentLength;
            if(!size){
              if(value instanceof ArrayBuffer)size=value.byteLength;
              else if(value instanceof Blob)size=value.size;
              else if(typeof value==="string")size=encoder.encode(value).byteLength;
              else {try{size=encoder.encode(JSON.stringify(value)).byteLength;}catch(e){size=0;}}
            }
            record(category.label,size,category.kind);
            return value;
          };
        }catch(e){}
      }
      return response;
    };
  }
  document.addEventListener("DOMContentLoaded",function(){
    ensurePanel();
    render();
    const launcher=$("attilaCenterLauncher");
    if(launcher)launcher.addEventListener("click",function(){setTimeout(refreshBlobStatus,250);});
    const overlay=$("attilaCenterOverlay");
    if(overlay){
      const observer=new MutationObserver(()=>{if(!overlay.hidden&&overlay.style.display!=="none")refreshBlobStatus();});
      observer.observe(overlay,{attributes:true,attributeFilter:["hidden","style"]});
    }
  });
  window.addEventListener("pageshow",function(){ensurePanel();render();});
  window.AttilaTrafficMeter={record:record,refresh:refreshBlobStatus};
})();
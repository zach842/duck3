const $ = (id) => document.getElementById(id);
let selectedState = localStorage.getItem("duckHunterSelectedState") || "Maryland";
let hunt = JSON.parse(localStorage.getItem("duckHunterCurrent") || "null");
let log = JSON.parse(localStorage.getItem("duckHunterLog") || "[]");

function todayISO(){ return new Date().toISOString().slice(0,10); }
function parseDate(s){ return new Date(s + "T00:00:00"); }
function inRange(date,start,end){ const d=parseDate(date); return d>=parseDate(start)&&d<=parseDate(end); }
function nav(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  $(id).classList.add("active");
  syncSelectedStateUI();
  if(id==="log") renderLog();
}

function init(){
  if("serviceWorker" in navigator){ navigator.serviceWorker.register("./service-worker.js").catch(()=>{}); }
  document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",()=>nav(b.dataset.nav)));
  $("clearBtn").onclick=()=>{hunt=null;localStorage.removeItem("duckHunterCurrent");renderHunt();};
  $("planDate").value=todayISO();
  fillHomeState();
  $("homeState").onchange=()=>{ selectedState=$("homeState").value; localStorage.setItem("duckHunterSelectedState",selectedState); syncSelectedStateUI(); };
  $("planBtn").onclick=renderPlan;
  $("manualStartBtn").onclick=startManual;
  $("gpsBtn").onclick=startGPS;
  $("addHarvestBtn").onclick=addHarvest;
  $("exportBtn").onclick=exportLog;
  syncSelectedStateUI();
  renderHunt();
}
function fillHomeState(){
  const states=Object.keys(REG_DATA);
  $("homeState").innerHTML=states.map(s=>`<option ${s===selectedState?"selected":""}>${s}</option>`).join("");
}
function syncSelectedStateUI(){
  const st=REG_DATA[selectedState];
  const status = st.status === "placeholder" ? "Starter placeholder — needs official verification" : "Verified starter package";
  $("stateStatus").textContent = `${status} · Season year ${st.seasonYear}`;
  $("homeStateTitle").textContent = `${selectedState} Overview`;
  $("homeStateOverview").innerHTML = `
    <div class="chips">
      ${Object.keys(st.zones).map(z=>`<span class="chip">${z}</span>`).join("")}
    </div>
    <p class="small muted">${st.sourceNote}</p>
  `;
  $("planSelectedState").textContent = `Selected State: ${selectedState}`;
  $("huntSelectedState").textContent = `Selected State: ${selectedState}`;
  $("logSelectedState").textContent = `Selected State: ${selectedState}`;
  fillZone("planZone");
  fillZone("huntZone");
}
function fillZone(id){
  const zones=Object.keys(REG_DATA[selectedState].zones);
  $(id).innerHTML=zones.map(z=>`<option>${z}</option>`).join("");
}
function activeSeasons(state,zone,date){ return REG_DATA[state].zones[zone].seasons.filter(s=>inRange(date,s.start,s.end)); }
function limitFor(limits,id,date){
  const v=limits[id]; if(v==null) return null;
  if(typeof v==="object"){ const seg=(v.segments||[]).find(x=>inRange(date,x.start,x.end)); return seg?seg.limit:v.default; }
  return v;
}
function speciesOpen(state,zone,date,sp){
  const active=activeSeasons(state,zone,date).map(s=>s.id);
  if(sp.requiresSeason) return active.includes(sp.requiresSeason);
  if(sp.id==="light_goose") return active.includes("light_goose") || active.includes("light_goose_co");
  if(sp.group==="duck" || sp.group==="coot") return active.includes("regular_duck") || (sp.id.includes("teal") && active.includes("teal"));
  if(sp.group==="goose") return active.length>0;
  return false;
}
function harvestedCount(id){ return hunt ? hunt.harvests.filter(h=>h.species===id).length : 0; }
function duckHarvested(){ return hunt ? hunt.harvests.filter(h=>SPECIES.find(s=>s.id===h.species)?.group==="duck").length : 0; }
function remainingRows(state,zone,date){
  const limits=REG_DATA[state].zones[zone].limits;
  const rows=[];
  for(const sp of SPECIES){
    if(!speciesOpen(state,zone,date,sp)) continue;
    let max=limitFor(limits,sp.id,date);
    if(sp.seaDuck){
      const speciesMax=limitFor(limits,sp.id,date);
      const seaMax=limitFor(limits,"sea_duck_total",date);
      if(speciesMax==null && seaMax==null) continue;
      max=Math.min(speciesMax ?? seaMax, seaMax ?? speciesMax);
    }
    if(sp.group==="duck" && sp.id!=="coot"){
      const totalMax=limitFor(limits,"total_ducks",date);
      const totalRemaining=(totalMax ?? 999)-duckHarvested();
      if(max==null) max=totalMax;
      max=Math.min(max ?? 0, harvestedCount(sp.id)+totalRemaining);
    }
    if(max==null) continue;
    let used=harvestedCount(sp.id);
    if(sp.id==="mallard") used += harvestedCount("mallard_hen");
    if(sp.id==="eider") used += harvestedCount("eider_hen");
    rows.push({id:sp.id,label:sp.label,used,max,rem:Math.max(0,max-used)});
  }
  return rows;
}
function renderPlan(){
  const state=selectedState, zone=$("planZone").value, date=$("planDate").value;
  const z=REG_DATA[state].zones[zone]; const active=activeSeasons(state,zone,date);
  const rows=remainingRows(state,zone,date);
  const special=REG_DATA[state].specialDays.filter(s=>inRange(date,s.start,s.end));
  $("planResults").innerHTML=`
    <div class="result ${active.length?"open":"closed"}">
      <span class="badge ${active.length?"":"danger"}">${active.length?"OPEN":"CLOSED / NOT LOADED"}</span>
      ${REG_DATA[state].status==="placeholder"?`<span class="badge warn">PLACEHOLDER DATA</span>`:""}
      <h3>${state} — ${zone}</h3>
      <p class="muted">${z.description}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Active season(s):</strong> ${active.length?active.map(s=>s.name).join(", "):"None found in this package."}</p>
      ${special.length?`<p><strong>Special day:</strong> ${special.map(s=>s.name).join(", ")}</p>`:""}
      <p><strong>Shooting hours:</strong> ${z.shootingHours || "See state guide."}</p>
      <h4>Daily limits loaded</h4>
      ${rows.length?rows.map(r=>`<div class="row"><span>${r.label}</span><strong>${r.max}/day</strong></div>`).join(""):"<p>No limits loaded for this date/zone.</p>"}
      <h4>Required items</h4>
      ${REG_DATA[state].required.map(x=>`<div class="row"><span>${x}</span></div>`).join("")}
      <p class="small muted">${REG_DATA[state].sourceNote}</p>
    </div>`;
}
function startManual(){
  const state=selectedState, zone=$("huntZone").value;
  hunt={state,zone,date:todayISO(),method:"manual",harvests:[]};
  saveHunt(); renderHunt();
}
function matchState(lat,lon){
  for(const [state,b] of Object.entries(STATE_BOUNDS)){
    if(lat>=b.minLat&&lat<=b.maxLat&&lon>=b.minLon&&lon<=b.maxLon) return {state,zone:b.defaultZone};
  }
  return {state:selectedState,zone:Object.keys(REG_DATA[selectedState].zones)[0],fallback:true};
}
function startGPS(){
  if(!navigator.geolocation){ alert("GPS not available. Use manual zone selection."); return; }
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat=pos.coords.latitude, lon=pos.coords.longitude;
    const m=matchState(lat,lon);
    selectedState=m.state;
    localStorage.setItem("duckHunterSelectedState",selectedState);
    $("homeState").value=selectedState;
    syncSelectedStateUI();
    hunt={state:m.state,zone:m.zone,date:todayISO(),method:m.fallback?"gps-fallback":"gps",lat,lon,harvests:[]};
    saveHunt(); renderHunt();
  },()=>alert("GPS permission failed. Use manual zone selection."));
}
function saveHunt(){ localStorage.setItem("duckHunterCurrent",JSON.stringify(hunt)); }

function renderHunt(){
  if(!hunt){
    $("huntResults").innerHTML=`<div class="result"><h3>No active hunt</h3><p>Start with GPS or choose a zone and tap Start Hunt.</p></div>`;
    $("harvestBox").classList.add("hidden"); return;
  }
  const state=hunt.state, zone=hunt.zone, date=hunt.date, z=REG_DATA[state].zones[zone];
  const active=activeSeasons(state,zone,date); const rows=remainingRows(state,zone,date);
  const totalLimit=z.limits.total_ducks; const bagFull=totalLimit && duckHarvested()>=totalLimit;
  $("huntResults").innerHTML=`
    <div class="result ${active.length?"open":"closed"}">
      <span class="badge ${active.length?"":"danger"}">${active.length?"OPEN":"CLOSED / NOT LOADED"}</span>
      ${REG_DATA[state].status==="placeholder"?`<span class="badge warn">PLACEHOLDER DATA</span>`:""}
      <h3>${state} — ${zone}</h3>
      <p><strong>Hunt date:</strong> ${date}</p>
      <p><strong>Location mode:</strong> ${hunt.method}${hunt.lat?` (${hunt.lat.toFixed(4)}, ${hunt.lon.toFixed(4)})`:""}</p>
      <p><strong>Active season(s):</strong> ${active.length?active.map(s=>s.name).join(", "):"None found in this package."}</p>
      ${bagFull?`<p class="warn-text">Daily duck bag filled. Stop harvesting ducks today.</p>`:""}
      <h4>What you can harvest next</h4>
      ${rows.map(r=>`<div class="row"><span>${r.label}</span><strong>${r.used}/${r.max} — ${r.rem} left</strong></div>`).join("") || "<p>No legal options loaded for this date/zone.</p>"}
      <h4>Current harvest</h4>
      ${hunt.harvests.length ? hunt.harvests.map(h=>`<div class="row"><span>${h.label}</span><span>${h.time}</span></div>`).join("") : "<p>No birds logged.</p>"}
    </div>`;
  $("harvestBox").classList.remove("hidden");
  $("speciesSelect").innerHTML=SPECIES.map(s=>`<option value="${s.id}">${s.label}</option>`).join("");
}
function addHarvest(){
  if(!hunt) return;
  const id=$("speciesSelect").value; const sp=SPECIES.find(s=>s.id===id);
  const row=remainingRows(hunt.state,hunt.zone,hunt.date).find(r=>r.id===id);
  if(!row || row.rem<=0){ alert("This species is not currently available or the limit is already filled in this prototype."); return; }
  const entry={species:id,label:sp.label,sex:$("sexSelect").value,notes:$("harvestNotes").value,time:new Date().toLocaleTimeString(),date:hunt.date,state:hunt.state,zone:hunt.zone,lat:hunt.lat,lon:hunt.lon};
  hunt.harvests.push(entry); log.push(entry); $("harvestNotes").value="";
  saveHunt(); localStorage.setItem("duckHunterLog",JSON.stringify(log)); renderHunt();
}
function renderLog(){
  const filtered = log.filter(h=>h.state===selectedState);
  if(!filtered.length){ $("logResults").innerHTML=`<div class="result"><h3>No saved harvests for ${selectedState} yet.</h3></div>`; return; }
  $("logResults").innerHTML=filtered.slice().reverse().map(h=>`<div class="result"><h3>${h.label}</h3><p>${h.date} — ${h.state}, ${h.zone}</p><p class="muted">${h.time} · ${h.sex}</p>${h.notes?`<p>${h.notes}</p>`:""}</div>`).join("");
}
function exportLog(){
  const blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download="duck-hunter-harvest-log.json"; a.click(); URL.revokeObjectURL(url);
}
init();

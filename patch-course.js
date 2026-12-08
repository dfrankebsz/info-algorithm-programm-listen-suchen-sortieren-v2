
(() => {
  const game = new Proxy({}, {get:(_,key)=>state.game[key], set:(_,key,value)=>{state.game[key]=value;return true}});
  const saveGame=()=>saveState();
  const level=()=>Math.floor(state.xp/175)+1;
  const levelPct=()=>Math.min(100,Math.round(((state.xp%175)/175)*100));
  const rank=()=>level()>=12?"Daten-Legende":level()>=9?"Algorithmus-Champion":level()>=7?"Listen-Profi":level()>=5?"Such-Ranger":level()>=3?"Code-Ranger":"Azubi-Coder";
  const chapterStars=id=>{const p=chapterPercent(id);return p===100?3:p>=67?2:p>=34?1:0};
  const stars=()=>Object.values(chapters).reduce((a,c)=>a+chapterStars(c.id),0);
  const cleanCount=()=>Object.keys(game.clean||{}).length;

  const style=document.createElement("style");
  style.textContent=`
    .explain-figure{margin:18px auto;padding:14px;border:1px solid var(--border);border-radius:20px;background:#fff;box-shadow:0 10px 24px rgba(14,116,144,.08)}
    .explain-figure img{display:block;width:100%;max-width:850px;height:auto;margin:auto;border-radius:12px}.explain-figure figcaption{text-align:center;color:var(--muted);margin-top:10px;line-height:1.5}
    .game-hud{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}.game-stat{padding:14px;border-radius:20px;background:#fff;border:1px solid var(--border);text-align:center;box-shadow:0 10px 24px rgba(15,118,110,.08)}.game-stat span{font-size:1.7rem}.game-stat b{display:block;font-size:1.25rem}.game-stat small{color:var(--muted)}
    .rank-card{padding:18px;border-radius:24px;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;margin:18px 0}.rank-card .progress{background:rgba(255,255,255,.25)}.rank-card .progress span{background:#fff}.rank-row{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}
    .mission-map{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}.mission-node{text-align:center}.mission-node .node{width:58px;height:58px;margin:auto;border-radius:50%;display:grid;place-items:center;background:#e2e8f0;border:4px solid #fff;box-shadow:0 5px 16px rgba(15,23,42,.16);font-size:1.45rem}.mission-node.done .node{background:#dcfce7}.mission-node.active .node{background:#dbeafe;outline:3px solid #38bdf8}.mission-node .stars{white-space:nowrap;font-size:.86rem;margin-top:6px}.mission-node small{color:var(--muted)}
    .quest-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.quest{padding:14px;border-radius:18px;background:#fff;border:1px solid var(--border)}.quest.done{background:#ecfdf5;border-color:#86efac}
    .badge-vault{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.g-badge{padding:14px;border-radius:18px;text-align:center;background:#f8fafc;border:1px solid var(--border);opacity:.55;filter:grayscale(1)}.g-badge.unlocked{opacity:1;filter:none;background:#fff7ed;border-color:#fdba74}.g-badge .ico{font-size:2rem}
    .task-group{margin-top:22px}.task-group-head{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:14px 16px;border-radius:18px;background:#f0fdfa;border:1px solid var(--border);margin-bottom:10px}.task-group-head h2{margin:0}
    .exercise-list{display:grid;gap:16px}.exercise-card{position:relative;overflow:hidden;padding:18px;border-radius:22px;background:#fff;border:1px solid var(--border);box-shadow:0 12px 28px rgba(15,118,110,.07)}.exercise-card.solved{background:#f7fff8;border-color:#86efac}.exercise-card.boss{border:2px solid #f59e0b;background:linear-gradient(#fffbeb,#fff)}
    .boss-ribbon{position:absolute;right:-40px;top:18px;transform:rotate(35deg);padding:6px 46px;background:#f59e0b;color:#422006;font-weight:900;font-size:.78rem}
    .task-card-head{display:flex;gap:9px;align-items:center;flex-wrap:wrap}.task-xp,.task-state,.combo{padding:6px 10px;border-radius:999px;font-weight:800;font-size:.88rem}.task-xp{background:#eff6ff;color:#1d4ed8}.combo{background:#fef3c7;color:#92400e}.task-state{margin-left:auto;background:#fff7ed;color:#9a3412;border:1px solid #fdba74}.exercise-card.solved .task-state{background:#ecfdf5;color:#166534;border-color:#86efac}
    .task-number{font-weight:900;color:var(--primary-dark);margin-top:10px}.task-card-title{margin:.4rem 0 .65rem}.task-card-prompt{line-height:1.68}.task-card-prompt code{display:block;white-space:pre-wrap}.exercise-card .task-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
    .inline-solution{margin-top:14px;padding:16px;border-radius:18px;background:#f8fbff;border:1px solid #bfdbfe}.inline-solution pre{white-space:pre-wrap;overflow:auto}.solution-image{display:block;width:100%;max-width:760px;margin:12px auto;border-radius:14px;border:1px solid #dbeafe;background:#fff}
    .self-box{white-space:pre-wrap;padding:12px;border-radius:14px;margin:10px 0}.self-own{background:#fff;border:1px solid #cbd5e1}.self-model{background:#ecfdf5;border:1px solid #86efac}.self-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.manual-note{margin-top:10px;padding:12px 14px;border-radius:14px;background:#fff7ed;border:1px solid #fed7aa;color:#7c2d12}
    .uml-inline{display:grid;gap:14px}.uml-palette-local{display:flex;flex-wrap:wrap;gap:10px}.uml-chip-local{padding:10px 12px;border-radius:14px;border:1px solid var(--border);background:#fff;cursor:pointer}.uml-chip-local.selected{background:#dbeafe;border-color:#38bdf8}.uml-slots-local{display:grid;gap:10px}.uml-slot-local{padding:13px;border:2px dashed #93c5fd;border-radius:14px;background:#eff6ff;min-height:62px}.uml-slot-local strong{display:block}.uml-slot-local .placed{margin-top:6px;font-weight:700;color:#0f766e}
    .celebrate{position:fixed;inset:0;z-index:9999;pointer-events:none;display:grid;place-items:center;animation:fadeout 1.8s forwards}.celebrate-box{padding:24px 34px;background:#fff;border:3px solid #f59e0b;border-radius:28px;box-shadow:0 28px 80px rgba(0,0,0,.28);text-align:center;animation:pop .4s ease-out}.celebrate-box .big{font-size:3rem}.confetti{position:absolute;font-size:1.5rem;animation:fall 1.6s linear forwards}
    @keyframes pop{from{transform:scale(.55);opacity:0}to{transform:scale(1);opacity:1}}@keyframes fadeout{0%,70%{opacity:1}100%{opacity:0}}@keyframes fall{from{transform:translateY(-30vh) rotate(0)}to{transform:translateY(60vh) rotate(540deg);opacity:0}}
    @media(max-width:850px){.mission-map{grid-template-columns:repeat(4,1fr)}.game-hud{grid-template-columns:repeat(2,1fr)}.quest-board{grid-template-columns:1fr}.task-state{margin-left:0}}
  `;
  document.head.appendChild(style);

  const UI={order:{},bank:{},hint:{},solution:{},wrong:{},uml:{},selected:{}};
  const num=t=>chapters[currentChapter].tasks.findIndex(x=>x.id===t.id)+1;
  const boss=t=>chapters[currentChapter].tasks.at(-1).id===t.id;

  function hud(){return `<div class="game-hud"><div class="game-stat"><span>⚡</span><b>${state.xp} XP</b><small>Erfahrung</small></div><div class="game-stat"><span>🔥</span><b>${game.streak}</b><small>aktuelle Serie</small></div><div class="game-stat"><span>⭐</span><b>${stars()} / ${Object.keys(chapters).length*3}</b><small>Kapitelsterne</small></div><div class="game-stat"><span>🧠</span><b>${cleanCount()}</b><small>ohne Hilfe gelöst</small></div></div><div class="rank-card"><div class="rank-row"><div><small>LEVEL ${level()}</small><h2 style="margin:.15rem 0">${rank()}</h2></div><strong>${levelPct()}% bis Level ${level()+1}</strong></div><div class="progress"><span style="width:${levelPct()}%"></span></div></div>`}
  function map(){return `<div class="mission-map">${Object.values(chapters).map(ch=>{const p=chapterPercent(ch.id),s=chapterStars(ch.id);return `<div class="mission-node ${p===100?"done":""} ${p>0&&p<100?"active":""}"><div class="node">${p===100?"✅":ch.icon}</div><div class="stars">${"⭐".repeat(s)}${"☆".repeat(3-s)}</div><small>Kap. ${ch.id}</small></div>`}).join("")}</div>`}
  function quests(){const q1=totalSolved()>=3,q2=Object.values(chapters).flatMap(c=>c.tasks).some(t=>t.level==="challenge"&&state.solved[t.id]),q3=cleanCount()>=3;return `<div class="quest-board"><div class="quest ${q1?"done":""}"><strong>🎯 Start-Quest</strong><p>3 Aufgaben lösen</p><small>${q1?"✓ erfüllt":Math.min(3,totalSolved())+" / 3"}</small></div><div class="quest ${q2?"done":""}"><strong>🚀 Challenge-Quest</strong><p>Eine Challenge lösen</p><small>${q2?"✓ erfüllt":"offen"}</small></div><div class="quest ${q3?"done":""}"><strong>🧠 Clean-Quest</strong><p>3 Aufgaben ohne Hilfe</p><small>${q3?"✓ erfüllt":Math.min(3,cleanCount())+" / 3"}</small></div></div>`}
  const achievements=()=>[
    ["first","🌞","Erste Mission","1 Aufgabe gelöst",totalSolved()>=1],
    ["streak5","🔥","5er-Serie","5 Aufgaben in Folge ohne Hilfe",game.bestStreak>=5],
    ["clean10","🧠","Ohne Hilfe","10 Aufgaben ohne Hilfe",cleanCount()>=10],
    ["lists","🧺","Listen-Profi","Kapitel 1 abgeschlossen",chapterPercent(1)===100],
    ["search","🔎","Such-Profi","Kapitel 3 abgeschlossen",chapterPercent(3)===100],
    ["sort","↕️","Sortier-Profi","Kapitel 4 abgeschlossen",chapterPercent(4)===100],
    ["boss","👑","Boss-Besieger","Alle Boss-Missionen geschafft",Object.values(chapters).every(ch=>state.solved[ch.tasks[ch.tasks.length-1].id])],
    ["course","🏆","Daten-Champion","Alle Aufgaben abgeschlossen",overallPercent()===100]
  ];
  function badges(){return `<div class="badge-vault">${achievements().map(([id,ico,title,desc])=>`<div class="g-badge ${game.achievements[id]?"unlocked":""}"><div class="ico">${game.achievements[id]?ico:"🔒"}</div><strong>${title}</strong><small>${desc}</small></div>`).join("")}</div>`}
  function celebrate(ico,title,desc){const el=document.createElement("div");el.className="celebrate";el.innerHTML=`<div class="celebrate-box"><div class="big">${ico}</div><h2>${title}</h2><p>${desc}</p></div>`;const syms=["⭐","✨","🧺","🎉","🌞","🏆"];for(let i=0;i<22;i++){const c=document.createElement("span");c.className="confetti";c.textContent=syms[i%syms.length];c.style.left=Math.random()*100+"vw";c.style.top=(-15-Math.random()*30)+"vh";c.style.animationDelay=Math.random()*.45+"s";el.appendChild(c)}document.body.appendChild(el);setTimeout(()=>el.remove(),1850)}
  function updateAchievements(show=true){achievements().forEach(([id,ico,title,desc,ok])=>{if(ok&&!game.achievements[id]){game.achievements[id]=true;saveGame();if(show)celebrate(ico,title,desc)}})}

  const oldHome=renderHome;
  renderHome=function(){oldHome();document.querySelector(".hero")?.insertAdjacentHTML("afterend",`<section class="content-card"><h2>🎮 Spielerprofil</h2>${hud()}<h3>🗺️ Mission Map</h3>${map()}<h3>📜 Quest-Board</h3>${quests()}</section><section class="content-card"><h2>🏅 Trophäenschrank</h2>${badges()}</section>`);updateAchievements(false)};

  renderChapterBody=function(){
    const body=document.getElementById("chapterBody"),ch=chapters[currentChapter];
    if(currentTab==="intro"){body.innerHTML=ch.intro+`<div class="content-card"><h2>🎮 Kapitel-Mission</h2>${hud()}<div class="callout"><span class="callout-icon">👑</span><div><strong>Boss-Mission</strong><br>Die letzte Aufgabe jedes Kapitels ist besonders gekennzeichnet.</div></div><button class="button primary" id="startTasks">Alle Missionen anzeigen</button></div>`;document.getElementById("startTasks").onclick=()=>{currentTab="tasks";renderChapter()};window.courseExtras?.initDemos()}
    else if(currentTab==="tasks")renderList();
    else body.innerHTML=ch.toolcard;
  };

  function renderList(){
    const body=document.getElementById("chapterBody"),ch=chapters[currentChapter];
    body.innerHTML=`<div class="content-card"><h2>📋 Kapitel-Quest</h2>${hud()}<div class="progress-label"><span id="liveCount">${solvedCount(ch.id)} von ${ch.tasks.length} Aufgaben</span><strong id="livePct">${chapterPercent(ch.id)}%</strong></div><div class="progress"><span id="liveBar" style="width:${chapterPercent(ch.id)}%"></span></div><p style="color:var(--muted)">Alle Aufgaben stehen untereinander. Freie Begründungen werden selbst korrigiert; Eindeutige Antworten werden automatisch geprüft. Python-Code testen Sie in Thonny und gleichen ihn selbst mit der Musterlösung ab. Ihre Eingaben bleiben gespeichert.</p></div>`+
    ["entry","training","challenge"].map(l=>{const info=levelNames[l],ts=ch.tasks.filter(t=>t.level===l);return `<section class="task-group"><div class="task-group-head"><h2>${info.icon} ${info.label}</h2><span data-l="${l}">${ts.filter(t=>state.solved[t.id]).length} / ${ts.length} gelöst</span></div><div class="exercise-list">${ts.map(card).join("")}</div></section>`}).join("");
    ch.tasks.forEach(init);
  }

  function card(t){const l=levelNames[t.level];return `<article class="exercise-card ${state.solved[t.id]?"solved":""} ${boss(t)?"boss":""}" id="card-${t.id}">${boss(t)?'<div class="boss-ribbon">BOSS</div>':""}<div class="task-card-head"><span class="level-pill ${l.className}">${l.icon} ${l.label}</span><span class="task-xp">⚡ ${t.xp} XP</span>${t.bonus?`<span class="combo">🎁 Bonusaufgabe</span>`:""}${game.streak>=3?`<span class="combo">🔥 ${game.streak}er-Serie</span>`:""}<span class="task-state" id="state-${t.id}">${state.solved[t.id]?"✓ Gelöst":"Offen"}</span></div><div class="task-number">Mission ${num(t)}</div><h3 class="task-card-title">${boss(t)?"👑 ":""}${t.title}</h3><div class="task-card-prompt">${formatPrompt(t.prompt)}</div><div class="answer-area" id="area-${t.id}"></div><div class="task-actions"><button class="button primary" id="check-${t.id}">${["text","code"].includes(t.type)?"Antwort für Selbstkontrolle festhalten":"Antwort prüfen"}</button><button class="button secondary" id="hint-${t.id}">💡 Hinweis</button><button class="button solution-button" id="sol-${t.id}">👁️ Lösung anzeigen</button></div><div class="feedback" id="feed-${t.id}"></div><div class="inline-solution" id="panel-${t.id}" hidden></div></article>`}

  function init(t){area(t);restoreAnswer(t);const a=document.getElementById(`area-${t.id}`);a.addEventListener("input",()=>capture(t));a.addEventListener("change",()=>capture(t));document.getElementById(`check-${t.id}`).onclick=()=>check(t);document.getElementById(`hint-${t.id}`).onclick=()=>{UI.hint[t.id]=true;const f=document.getElementById(`feed-${t.id}`);f.className="feedback show hint";f.innerHTML=`<strong>💡 Hinweis</strong><br>${t.hint}`};document.getElementById(`sol-${t.id}`).onclick=()=>solution(t)}

  function area(t){
    const a=document.getElementById(`area-${t.id}`);
    if(t.type==="single")a.innerHTML=t.options.map((o,i)=>`<label class="option"><input type="radio" name="a-${t.id}" value="${i}"><span><pre class="option-code">${escapeHtml(o)}</pre></span></label>`).join("");
    else if(t.type==="multi")a.innerHTML=t.options.map((o,i)=>`<label class="option"><input type="checkbox" name="a-${t.id}" value="${i}"><span>${escapeHtml(o)}</span></label>`).join("");
    else if(t.type==="mapping")a.innerHTML=`<div class="mapping-list">${t.items.map((x,i)=>`<label class="mapping-row"><span>${escapeHtml(x[0])}</span><select class="select-input" data-map="${t.id}"><option value="">Bitte auswählen</option>${t.categories.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}</select></label>`).join("")}</div>`;
    else if(t.type==="order"){UI.order[t.id]=[];UI.bank[t.id]=t.shuffled?[...t.shuffled]:shuffle([...t.items]);a.innerHTML=`<div class="order-label">Verfügbare Schritte</div><div class="order-bank" id="bank-${t.id}"></div><div class="order-label">Ihre Reihenfolge</div><div class="order-result" id="order-${t.id}"></div><button class="button ghost small" id="reset-${t.id}">Zurücksetzen</button>`;drawOrder(t);document.getElementById(`reset-${t.id}`).onclick=()=>{UI.order[t.id]=[];UI.bank[t.id]=shuffle([...t.items]);drawOrder(t);capture(t)}}
    else if(t.type==="text"||t.type==="textExact")a.innerHTML=`<textarea class="${t.multiline?"code-input":"text-input"}" id="text-${t.id}" rows="6" placeholder="Ihre Antwort oder Begründung …"></textarea>${t.type==="text"?'<div class="manual-note"><strong>Freie Antwort:</strong> Es gibt keine starre Wortgleichheitsprüfung. Vergleichen Sie später mit der Musterlösung.</div>':""}`;
    else if(t.type==="code")a.innerHTML=`<textarea class="code-input" id="code-${t.id}" spellcheck="false">${escapeHtml(t.starter||"")}</textarea><div class="manual-note"><strong>Code-Prüfung:</strong> Führen Sie Ihren Code in Thonny aus. Vergleichen Sie die tatsächliche Ausgabe und Ihren Lösungsweg mit der Musterlösung. Der Browser führt Python nicht aus.</div>`;
    else if(t.type==="umlBuilder")drawUml(t,a);
    else if(t.type==="umlDraw")a.innerHTML=renderUmlDrawChecklist(t,false).replace(/umlWorkConfirmed/g,`umlWorkConfirmed-${t.id}`)+`<div class="manual-note">✏️ Zeichnen Sie auf Papier oder in draw.io. Danach können Sie das Lösungsbild öffnen.</div>`;
    else if(t.type==="umlDrawCode")a.innerHTML=renderUmlDrawChecklist(t,true).replace(/umlWorkConfirmed/g,`umlWorkConfirmed-${t.id}`).replace(/codeAnswer/g,`code-${t.id}`)+`<div class="manual-note">✏️ Zeichnen Sie zuerst das UML-Diagramm und ergänzen Sie anschließend den Python-Code.</div>`;
  }

  function drawOrder(t){const b=document.getElementById(`bank-${t.id}`),r=document.getElementById(`order-${t.id}`);if(!b||!r)return;b.innerHTML="";r.innerHTML="";UI.bank[t.id].forEach((x,i)=>{const e=document.createElement("button");e.type="button";e.className="order-chip";e.textContent=x;e.draggable=true;e.ondragstart=ev=>ev.dataTransfer.setData("text/plain",String(i));e.onclick=()=>{UI.order[t.id].push(x);UI.bank[t.id].splice(i,1);drawOrder(t);capture(t)};b.appendChild(e)});UI.order[t.id].forEach((x,i)=>{const e=document.createElement("button");e.type="button";e.className="order-chip";e.textContent=`${i+1}. ${x}`;e.onclick=()=>{UI.bank[t.id].push(x);UI.order[t.id].splice(i,1);drawOrder(t);capture(t)};r.appendChild(e)});r.ondragover=ev=>ev.preventDefault();r.ondrop=ev=>{ev.preventDefault();const i=Number(ev.dataTransfer.getData("text/plain"));if(Number.isInteger(i)&&i>=0&&i<UI.bank[t.id].length){UI.order[t.id].push(UI.bank[t.id].splice(i,1)[0]);drawOrder(t);capture(t)}}}

  function drawUml(t,a){
    UI.uml[t.id]=UI.uml[t.id]||{};UI.selected[t.id]=UI.selected[t.id]||null;
    a.innerHTML=`<div class="uml-inline"><div class="uml-builder-info"><strong>🧩 Bedienung:</strong> Baustein ziehen oder antippen; danach Ziel antippen.</div><div class="uml-palette-local" id="up-${t.id}"></div><div class="uml-slots-local" id="us-${t.id}"></div><button class="button ghost small" id="ur-${t.id}">Diagramm zurücksetzen</button></div>`;
    const p=document.getElementById(`up-${t.id}`),s=document.getElementById(`us-${t.id}`);
    t.palette.forEach(c=>{const e=document.createElement("button");e.type="button";e.className=`uml-chip-local ${UI.selected[t.id]===c.id?"selected":""}`;e.textContent=`${c.kind}: ${c.label}`;e.draggable=true;e.ondragstart=ev=>ev.dataTransfer.setData("text/plain",c.id);e.onclick=()=>{UI.selected[t.id]=UI.selected[t.id]===c.id?null:c.id;drawUml(t,a)};p.appendChild(e)});
    t.slots.forEach(slot=>{const e=document.createElement("div");e.className="uml-slot-local";const id=UI.uml[t.id][slot.id],c=t.palette.find(x=>x.id===id);e.innerHTML=`<strong>${slot.label}</strong><div class="placed">${c?escapeHtml(c.label):"Baustein hier ablegen / Ziel antippen"}</div>`;e.ondragover=ev=>ev.preventDefault();e.ondrop=ev=>{ev.preventDefault();const cid=ev.dataTransfer.getData("text/plain");if(cid){UI.uml[t.id][slot.id]=cid;drawUml(t,a);capture(t)}};e.onclick=()=>{if(UI.selected[t.id]){UI.uml[t.id][slot.id]=UI.selected[t.id];UI.selected[t.id]=null;drawUml(t,a);capture(t)}};s.appendChild(e)});
    document.getElementById(`ur-${t.id}`).onclick=()=>{UI.uml[t.id]={};UI.selected[t.id]=null;drawUml(t,a);capture(t)}
  }


  function sameOutput(expected, actual){
    const n=x=>String(x).trim().replace(/\r/g, "").split("\n").map(line=>line.trim().replace(/ +/g," ").replace(/\s*([,\[\]])\s*/g,"$1")).join("\n");
    const a=n(expected),b=n(actual); if(a===b)return true;
    const numeric=x=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(x);
    const aa=a.split("\n"),bb=b.split("\n");
    return aa.length===bb.length&&aa.every((x,i)=>x===bb[i]||(numeric(x)&&numeric(bb[i])&&Number(x)===Number(bb[i])));
  }
  function answerValue(t){
    if(t.type==="single"||t.type==="multi")return [...document.querySelectorAll(`input[name="a-${t.id}"]:checked`)].map(x=>Number(x.value));
    if(t.type==="mapping")return [...document.querySelectorAll(`[data-map="${t.id}"]`)].map(x=>x.value);
    if(t.type==="order")return [...(UI.order[t.id]||[])];
    if(t.type==="umlBuilder")return {...UI.uml[t.id]};
    if(t.type==="umlDraw")return !!document.getElementById(`umlWorkConfirmed-${t.id}`)?.checked;
    if(t.type==="umlDrawCode")return {text:own(t),confirmed:!!document.getElementById(`umlWorkConfirmed-${t.id}`)?.checked};
    return document.getElementById(`${t.type==="code"?"code":"text"}-${t.id}`)?.value||"";
  }
  function capture(t){
    state.answers ||= {};const v=answerValue(t); const present=typeof v==="string"?v.trim()&&v.trim()!==(t.starter||"").trim():Array.isArray(v)?v.some(x=>x!==""):typeof v==="object"?Object.values(v).some(Boolean):v;
    if(present)state.answers[t.id]=v;else delete state.answers[t.id];
    saveState();
  }
  function restoreAnswer(t){
    const v=state.answers?.[t.id];if(v===undefined)return;
    if(t.type==="single"||t.type==="multi"){document.querySelectorAll(`input[name="a-${t.id}"]`).forEach(x=>x.checked=Array.isArray(v)&&v.includes(Number(x.value)));}
    else if(t.type==="mapping")document.querySelectorAll(`[data-map="${t.id}"]`).forEach((x,i)=>x.value=v[i]||"");
    else if(t.type==="order"){UI.order[t.id]=Array.isArray(v)?v.filter(x=>t.items.includes(x)):[];UI.bank[t.id]=t.items.filter(x=>!UI.order[t.id].includes(x));drawOrder(t);}
    else if(t.type==="umlBuilder"){UI.uml[t.id]=v;drawUml(t,document.getElementById(`area-${t.id}`));}
    else if(t.type==="umlDraw"||t.type==="umlDrawCode"){const box=document.getElementById(`umlWorkConfirmed-${t.id}`);if(box)box.checked=!!(t.type==="umlDraw"?v:v.confirmed);const el=document.getElementById(`code-${t.id}`);if(el)el.value=v.text||"";}
    else {const el=document.getElementById(`${t.type==="code"?"code":"text"}-${t.id}`);if(el)el.value=String(v);}
  }

  function own(t){if(t.type==="code"||t.type==="umlDrawCode")return(document.getElementById(`code-${t.id}`)?.value||"").trim();if(t.type==="text"||t.type==="textExact")return(document.getElementById(`text-${t.id}`)?.value||"").trim();return ""}
  function bonus(){return game.streak>=10?20:game.streak>=5?10:game.streak>=3?5:0}
  function correct(t){if(state.solved[t.id])return;const noHelp=!(UI.hint[t.id]||UI.solution[t.id]||UI.wrong[t.id]);game.streak=noHelp?game.streak+1:0;game.bestStreak=Math.max(game.bestStreak,game.streak);if(noHelp)game.clean[t.id]=true;const extra=noHelp?5+bonus():0;state.solved[t.id]=true;state.xp+=t.xp+extra;saveState();saveGame();document.getElementById(`card-${t.id}`)?.classList.add("solved");const s=document.getElementById(`state-${t.id}`);if(s)s.textContent="✓ Gelöst";showToast(`✅ Mission geschafft! +${t.xp}${extra?` + ${extra} Combo-XP`:""} XP`);if(boss(t))celebrate("👑","Boss besiegt!",t.title);updateAchievements(true);live()}
  function wrong(t){if(!state.solved[t.id]){UI.wrong[t.id]=true;game.streak=0;saveGame()}}

  function check(t){
    capture(t);
    let ok=false;
    if(t.type==="single"){const s=document.querySelector(`input[name="a-${t.id}"]:checked`);ok=!!s&&Number(s.value)===t.correct}
    else if(t.type==="multi"){const s=[...document.querySelectorAll(`input[name="a-${t.id}"]:checked`)].map(x=>Number(x.value)).sort((a,b)=>a-b);ok=JSON.stringify(s)===JSON.stringify([...t.correct].sort((a,b)=>a-b))}
    else if(t.type==="mapping"){const v=[...document.querySelectorAll(`[data-map="${t.id}"]`)].map(x=>x.value);ok=v.every((x,i)=>x===t.items[i][1])}
    else if(t.type==="order")ok=JSON.stringify(UI.order[t.id])===JSON.stringify(t.items);
    else if(t.type==="textExact"){const v=document.getElementById(`text-${t.id}`).value;ok=t.answers.some(a=>sameOutput(a,v))}
    else if(t.type==="code"||t.type==="text"){const f=document.getElementById(`feed-${t.id}`);if(!own(t)){f.className="feedback show wrong";f.innerHTML="<strong>✍️ Bitte antworten Sie zuerst selbst.</strong>";return}f.className="feedback show hint";f.innerHTML="<strong>🧠 Selbstkontrolle bereit.</strong><br>Öffnen Sie die Lösung, vergleichen Sie Ihre Antwort (bei Code auch die Ausgabe in Thonny) und entscheiden Sie selbst.";return}
    else if(t.type==="umlBuilder")ok=Object.entries(t.correct).every(([slot,card])=>UI.uml[t.id]?.[slot]===card);
    else if(t.type==="umlDraw")ok=!!document.getElementById(`umlWorkConfirmed-${t.id}`)?.checked;
    else if(t.type==="umlDrawCode"){const c=!!document.getElementById(`umlWorkConfirmed-${t.id}`)?.checked;let v=normalizeCode(document.getElementById(`code-${t.id}`)?.value||"");ok=c&&t.required.every(x=>v.includes(normalizeCode(x)))}
    const f=document.getElementById(`feed-${t.id}`);f.className=`feedback show ${ok?"correct":"wrong"}`;if(ok){correct(t);f.innerHTML=`<strong>✅ Richtig!</strong><br>${escapeHtml(t.explanation)}`}else{wrong(t);f.innerHTML="<strong>❌ Noch nicht.</strong><br>Prüfen Sie Ihre Lösung und versuchen Sie es erneut."}
  }

  function solutionHTML(t){
    let h=`<h3>🔎 Musterlösung</h3><p>${escapeHtml(t.explanation||"")}</p>`;
    if(t.solutionImage)h+=`<img class="solution-image" src="assets/uml/${escapeHtml(t.solutionImage)}.svg" alt="Grafische UML-Musterlösung">`;
    if(t.type==="single")h+=`<div class="self-box self-model"><strong>Richtige Antwort:</strong> ${escapeHtml(t.options[t.correct])}</div>`;
    if(t.type==="multi")h+=`<div class="self-box self-model">${t.correct.map(i=>"• "+escapeHtml(t.options[i])).join("<br>")}</div>`;
    if(t.type==="mapping")h+=`<div class="self-box self-model">${t.items.map(x=>`${escapeHtml(x[0])} → ${escapeHtml(x[1])}`).join("<br>")}</div>`;
    if(t.type==="order")h+=`<div class="self-box self-model">${t.items.map((x,i)=>`${i+1}. ${escapeHtml(x)}`).join("<br>")}</div>`;
    if(t.type==="textExact")h+=`<div class="self-box self-model"><strong>Erwartete Ausgabe:</strong><br>${escapeHtml(t.answers[0])}</div>`;
    if(t.type==="text")h+=`<div class="self-box self-model">${escapeHtml(t.selfCheckSolution||t.explanation||"")}</div>`;
    if(t.solutionCode)h+=`<div class="code-block"><span class="code-label">Vollständige Python-Musterlösung</span><pre>${escapeHtml(t.solutionCode)}</pre></div>`;
    if(t.type==="umlBuilder")h+=`<div class="self-box self-model">${t.slots.map(s=>{const c=t.palette.find(x=>x.id===t.correct[s.id]);return `${escapeHtml(s.label)} → ${escapeHtml(c?.label||"")}`}).join("<br>")}</div>`;
    return h;
  }

  function solution(t){
    capture(t);
    const p=document.getElementById(`panel-${t.id}`),b=document.getElementById(`sol-${t.id}`);if(!p||!b)return;
    if(!p.hidden){p.hidden=true;b.textContent="👁️ Lösung anzeigen";return}
    if(!confirm("Sind Sie sicher, dass Sie die Lösung schon sehen wollen? Möchten Sie es nicht noch einmal selbst versuchen?"))return;
    UI.solution[t.id]=true;p.innerHTML=solutionHTML(t);
    if(["code","text","umlDrawCode"].includes(t.type)){
      p.innerHTML+=`<h4>Ihre Lösung</h4><div class="self-box self-own">${escapeHtml(own(t))}</div><div class="self-actions"><button class="button primary" data-ok="${t.id}">✓ Meine Lösung ist korrekt</button><button class="button ghost" data-back="${t.id}">↩ Weiterarbeiten</button></div>`;
      p.querySelector(`[data-ok="${t.id}"]`).onclick=()=>{if(!own(t)||own(t)===(t.starter||"").trim()){showToast("Bitte geben Sie zuerst eine eigene Lösung ein.");return}capture(t);if(!state.solved[t.id]){state.solved[t.id]=true;state.xp+=t.xp;game.streak=0;saveState();saveGame()}document.getElementById(`card-${t.id}`)?.classList.add("solved");document.getElementById(`state-${t.id}`).textContent="✓ Gelöst";updateAchievements(true);live()};
      p.querySelector(`[data-back="${t.id}"]`).onclick=()=>{p.hidden=true;b.textContent="👁️ Lösung anzeigen"};
    }
    p.hidden=false;b.textContent="🙈 Lösung ausblenden";
  }

  function live(){const ch=chapters[currentChapter],p=chapterPercent(ch.id),c=solvedCount(ch.id);const a=document.getElementById("liveCount");if(a)a.textContent=`${c} von ${ch.tasks.length} Aufgaben`;const b=document.getElementById("livePct");if(b)b.textContent=`${p}%`;const d=document.getElementById("liveBar");if(d)d.style.width=`${p}%`;["entry","training","challenge"].forEach(l=>{const e=document.querySelector(`[data-l="${l}"]`),ts=ch.tasks.filter(t=>t.level===l);if(e)e.textContent=`${ts.filter(t=>state.solved[t.id]).length} / ${ts.length} gelöst`});const tl=document.querySelector(".chapter-toolbar .progress-label span"),tp=document.querySelector(".chapter-toolbar .progress-label strong"),tb=document.querySelector(".chapter-toolbar .progress span");if(tl)tl.textContent=`${c} von ${ch.tasks.length} Aufgaben gelöst`;if(tp)tp.textContent=`${p}%`;if(tb)tb.style.width=`${p}%`}

  window.resetCourseUI=()=>{for(const key of Object.keys(UI))UI[key]={};};
  updateAchievements(false);
  navigate(currentRoute||"home");
})();

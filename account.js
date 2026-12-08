"use strict";

(() => {
  const GUEST_KEY = "sonnenbadGuestListenSuchenSortierenV1";
  const LEGACY_KEY = "sonnenbadProgressListenSuchenSortieren";
  const account = { user: null, syncTimer: null, syncing: false, apiReady: true, dirty: false };
  const originalDefaultState = defaultState;
  const blankState = () => ({ ...originalDefaultState(), shopSpent: 0, inventory: [], equipped: { avatar: "🧑‍💻", pet: "", outfit: "", theme: "default" }, game: { streak: 0, bestStreak: 0, clean: {}, achievements: {} } });

  function normalizeState(raw) {
    const d = blankState(), x = raw && typeof raw === "object" ? raw : {};
    return {
      ...d, ...x,
      answers: x.answers && typeof x.answers === "object" ? x.answers : {},
      checklist: x.checklist && typeof x.checklist === "object" ? x.checklist : {},
      solved: x.solved && typeof x.solved === "object" ? x.solved : {},
      badges: x.badges && typeof x.badges === "object" ? x.badges : {},
      inventory: Array.isArray(x.inventory) ? x.inventory : [],
      equipped: { ...d.equipped, ...(x.equipped || {}) },
      game: { ...d.game, ...(x.game || {}), clean: x.game?.clean || {}, achievements: x.game?.achievements || {} }
    };
  }

  function replaceState(next) {
    const n = normalizeState(next);
    window.resetCourseUI?.();
    Object.keys(state).forEach(k => delete state[k]);
    Object.assign(state, n);
    applyAppearance();
    refreshStats();
    if (typeof navigate === "function") navigate(currentRoute || "home");
  }

  function localKey() { return account.user ? `sonnenbadProgressListenSuchenSortierenUser:${account.user.id}` : GUEST_KEY; }
  function localSave() { localStorage.setItem(localKey(), JSON.stringify(normalizeState(state))); }
  function scheduleSync() {
    if (!account.user || !account.apiReady) return;
    account.dirty = true;
    if(account.syncing) return;
    clearTimeout(account.syncTimer);
    account.syncTimer = setTimeout(syncNow, 500);
  }

  async function api(path, options = {}) {
    const res = await fetch(path, { credentials: "same-origin", headers: { "Content-Type": "application/json", ...(options.headers || {}) }, ...options });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {const err=new Error(data.error || `Fehler ${res.status}`);err.status=res.status;throw err;}
    return data;
  }

  async function syncNow() {
    if (!account.user || account.syncing || !account.apiReady) return;
    account.syncing = true; account.dirty=false; updateSyncLabel("Synchronisiere …");
    try {
      await api("/.netlify/functions/progress", { method: "POST", body: JSON.stringify({ progress: normalizeState(state) }) });
      updateSyncLabel("Online gespeichert");
    } catch (e) {
      account.dirty=true;
      updateSyncLabel(e.status===401?"Sitzung beendet · bitte erneut anmelden":"Lokal gespeichert · Sync ausstehend");
      if(e.status===401)account.apiReady=false;
      console.warn(e);
    } finally { account.syncing = false; if(account.dirty && account.apiReady) {clearTimeout(account.syncTimer);account.syncTimer=setTimeout(syncNow,2000);} }
  }

  // Die vorhandene Speicherfunktion wird beibehalten, aber um Netlify-Synchronisation ergänzt.
  saveState = function () {
    localSave();
    refreshStats();
    applyAppearance();
    scheduleSync();
    updateAvatar();
    if(account.user)updateSyncLabel("Lokal gespeichert · Synchronisation ausstehend");
  };

  const css = document.createElement("style");
  css.textContent = `
    .account-chip{display:flex;align-items:center;gap:8px;border:1px solid var(--border);background:#fff;border-radius:999px;padding:6px 10px;cursor:pointer;color:var(--ink)}
    .avatar-mini{font-size:1.25rem;min-width:1.7rem;text-align:center}.account-chip small{display:block;color:var(--muted);font-size:.68rem}.account-chip strong{font-size:.82rem}
    .extra-nav{margin-top:8px}.auth-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.auth-grid .full{grid-column:1/-1}.auth-tabs{display:flex;gap:8px;margin-bottom:16px}.auth-tabs button.active{background:var(--primary);color:white}
    .form-field{display:grid;gap:6px}.form-field label{font-weight:800}.form-field input,.form-field select{width:100%;padding:12px;border:1px solid var(--border);border-radius:12px;background:white;color:var(--ink);font:inherit}
    .account-note{padding:12px 14px;border:1px solid var(--border);border-radius:14px;background:var(--surface-2);color:var(--muted);line-height:1.5}.auth-error{color:#b91c1c;font-weight:700;min-height:1.3em}
    .shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px}.shop-item{padding:14px;border:1px solid var(--border);border-radius:18px;background:#fff;text-align:center}.shop-icon{font-size:2.3rem}.shop-item.owned{background:#f0fdf4;border-color:#86efac}.shop-item button{width:100%;margin-top:8px}
    .avatar-stage{display:flex;align-items:center;justify-content:center;gap:8px;min-height:120px;border-radius:24px;background:var(--surface-2);font-size:4rem;margin:12px 0}.avatar-stage .pet{font-size:2rem;align-self:flex-end;margin-bottom:18px}.outfit-badge{font-size:1.8rem;align-self:flex-start;margin-top:18px;margin-left:-28px}
    .teacher-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.student-table{width:100%;border-collapse:collapse}.student-table th,.student-table td{padding:10px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}.student-actions{display:flex;gap:6px;flex-wrap:wrap}.student-actions button{padding:7px 9px}
    .sync-state{font-weight:700;color:var(--primary-dark)}
    body.theme-aqua{--page:#ecfeff;--surface-2:#cffafe} body.theme-sunset{--page:#fff7ed;--surface-2:#ffedd5;--primary:#c2410c;--primary-dark:#9a3412} body.theme-night{--page:#0f172a;--surface:#111827;--surface-2:#1f2937;--ink:#f8fafc;--muted:#cbd5e1;--border:#334155} body.theme-violet{--page:#faf5ff;--surface-2:#f3e8ff;--primary:#7e22ce;--primary-dark:#581c87}
    @media(max-width:720px){.auth-grid{grid-template-columns:1fr}.auth-grid .full{grid-column:auto}.account-chip .account-text{display:none}.student-table,.student-table tbody,.student-table tr,.student-table td{display:block}.student-table thead{display:none}.student-table tr{padding:12px;border:1px solid var(--border);border-radius:16px;margin:10px 0}.student-table td{border:0;padding:5px 0}}
  `;
  document.head.appendChild(css);

  function injectUI() {
    const top = document.querySelector(".top-stats");
    const btn = document.createElement("button");
    btn.id = "accountButton"; btn.className = "account-chip"; btn.type = "button";
    btn.innerHTML = `<span class="avatar-mini" id="avatarMini">🧑‍💻</span><span class="account-text"><strong id="accountName">Gast</strong><small id="accountClass">nicht angemeldet</small></span>`;
    top.insertBefore(btn, document.getElementById("profileButton"));
    btn.addEventListener("click", openAccount);

    const nav = document.querySelector(".sidebar nav");
    nav.insertAdjacentHTML("beforeend", `<div class="extra-nav"><button class="nav-item" id="shopButton"><span>🛍️</span><span>XP-Shop & Galerie</span></button><button class="nav-item" id="teacherButton" hidden><span>🧑‍🏫</span><span>Lehrerbereich</span></button></div>`);
    document.getElementById("shopButton").onclick = openShop;
    document.getElementById("teacherButton").onclick = openTeacher;

    const sidebarCard = document.querySelector(".sidebar-card");
    sidebarCard.innerHTML = `<span class="sidebar-card-icon">💾</span><div><strong id="syncTitle">Gastmodus</strong><small id="syncDetail" class="sync-state">Lokal auf diesem Gerät gespeichert</small></div>`;

    document.body.insertAdjacentHTML("beforeend", `
      <dialog id="accountDialog"><div class="dialog-head"><div><small>KONTO & SYNCHRONISATION</small><h2>👤 Anmeldung</h2></div><button class="icon-button" data-close="accountDialog">✕</button></div><div id="accountContent"></div></dialog>
      <dialog id="shopDialog"><div class="dialog-head"><div><small>XP-SHOP</small><h2>🛍️ Galerie & Anpassungen</h2></div><button class="icon-button" data-close="shopDialog">✕</button></div><div id="shopContent"></div></dialog>
      <dialog id="teacherDialog"><div class="dialog-head"><div><small>LEHRERBEREICH</small><h2>🧑‍🏫 Lernfortschritt</h2></div><button class="icon-button" data-close="teacherDialog">✕</button></div><div id="teacherContent"></div></dialog>`);
    document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => document.getElementById(b.dataset.close).close());
  }

  function updateSyncLabel(text) {
    const d = document.getElementById("syncDetail"); if (d) d.textContent = text;
  }

  function updateAccountUI() {
    const user = account.user;
    document.getElementById("accountName").textContent = user ? user.nickname : "Gast";
    document.getElementById("accountClass").textContent = user ? `${user.role === "teacher" ? "Lehrer" : "Schüler"} · ${user.className}` : "nicht angemeldet";
    document.getElementById("syncTitle").textContent = user ? "Cloud-Speicherung aktiv" : "Gastmodus";
    updateSyncLabel(user ? "Online gespeichert" : "Lokal auf diesem Gerät gespeichert");
    document.getElementById("teacherButton").hidden = user?.role !== "teacher";
    updateAvatar();
  }

  function updateAvatar() {
    const e = state.equipped || blankState().equipped;
    const text = `${e.avatar || "🧑‍💻"}${e.outfit || ""}${e.pet || ""}`;
    const mini = document.getElementById("avatarMini"); if (mini) mini.textContent = text;
  }

  function applyAppearance() {
    [...document.body.classList].filter(x => x.startsWith("theme-")).forEach(x => document.body.classList.remove(x));
    const theme = state.equipped?.theme || "default";
    if (theme !== "default") document.body.classList.add(`theme-${theme}`);
    updateAvatar();
  }

  function openAccount() {
    const dlg = document.getElementById("accountDialog"), c = document.getElementById("accountContent");
    if (account.user) {
      c.innerHTML = `<div class="content-card" style="margin:0"><h3>${escapeHtml(account.user.nickname)}</h3><p><strong>Rolle:</strong> ${account.user.role === "teacher" ? "Lehrer" : "Schüler"}<br><strong>Klasse:</strong> ${escapeHtml(account.user.className)}</p><p>Ihr Lernstand wird mit Netlify Blobs gespeichert und kann nach der Anmeldung auf anderen Geräten fortgeführt werden.</p><div class="dialog-actions"><button class="button ghost" id="syncNowButton">Jetzt synchronisieren</button><button class="button danger" id="logoutButton">Abmelden</button></div></div>`;
      document.getElementById("syncNowButton").onclick = syncNow;
      document.getElementById("logoutButton").onclick = logout;
    } else renderAuthForm("login");
    dlg.showModal();
  }

  function renderAuthForm(mode) {
    const c = document.getElementById("accountContent");
    c.innerHTML = `<div class="auth-tabs"><button class="button ${mode === "login" ? "primary active" : "ghost"}" id="loginTab">Anmelden</button><button class="button ${mode === "register" ? "primary active" : "ghost"}" id="registerTab">Registrieren</button></div>
      <form id="authForm"><div class="auth-grid">
      <div class="form-field"><label for="authRole">Zugang</label><select id="authRole"><option value="student">Schüler</option><option value="teacher">Lehrer</option></select></div>
      <div class="form-field"><label for="authClass">Klasse</label><input id="authClass" maxlength="40" autocomplete="organization" required placeholder="z. B. W11a"></div>
      <div class="form-field"><label for="authNick">Nickname</label><input id="authNick" maxlength="24" autocomplete="username" required placeholder="selbst gewählt"></div>
      <div class="form-field"><label for="authPassword">Passwort</label><input id="authPassword" type="password" minlength="6" maxlength="72" autocomplete="${mode === "login" ? "current-password" : "new-password"}" required></div>
      ${mode === "register" ? `<div class="form-field full" id="teacherCodeField" hidden><label for="teacherCode">Lehrer-Code</label><input id="teacherCode" type="password" autocomplete="off"><small>Dieser Code wird ausschließlich bei der Lehrer-Registrierung geprüft.</small></div>` : ""}
      <div class="full account-note">Ohne Anmeldung können Sie den Kurs vollständig bearbeiten. Dann bleibt der Lernstand ausschließlich auf diesem Gerät gespeichert.</div>
      <div class="full auth-error" id="authError"></div><div class="full"><button class="button primary" type="submit">${mode === "login" ? "Anmelden" : "Konto anlegen"}</button></div></div></form>`;
    document.getElementById("loginTab").onclick = () => renderAuthForm("login");
    document.getElementById("registerTab").onclick = () => renderAuthForm("register");
    if (mode === "register") document.getElementById("authRole").onchange = e => document.getElementById("teacherCodeField").hidden = e.target.value !== "teacher";
    document.getElementById("authForm").onsubmit = e => submitAuth(e, mode);
  }

  async function submitAuth(e, mode) {
    e.preventDefault(); const err = document.getElementById("authError"); err.textContent = "";
    const payload = { action: mode, role: document.getElementById("authRole").value, className: document.getElementById("authClass").value, nickname: document.getElementById("authNick").value, password: document.getElementById("authPassword").value };
    if (mode === "register" && payload.role === "teacher") payload.teacherCode = document.getElementById("teacherCode").value;
    try {
      const data = await api("/.netlify/functions/auth", { method: "POST", body: JSON.stringify(payload) });
      account.user = data.user; account.apiReady=true; account.dirty=false;
      await loadRemoteProgress(mode === "register");
      updateAccountUI(); document.getElementById("accountDialog").close();
      showToast(`Angemeldet als ${data.user.nickname}.`);
      if (data.user.role === "teacher") setTimeout(openTeacher, 50);
    } catch (ex) { err.textContent = ex.message; }
  }

  async function logout() {
    clearTimeout(account.syncTimer);
    while(account.syncing) await new Promise(resolve=>setTimeout(resolve,100));
    try { await syncNow(); await api("/.netlify/functions/auth", { method: "POST", body: JSON.stringify({ action: "logout" }) }); } catch {}
    clearTimeout(account.syncTimer);account.dirty=false;account.user = null;
    const guest = JSON.parse(localStorage.getItem(GUEST_KEY) || "null") || blankState();
    replaceState(guest); updateAccountUI(); document.getElementById("accountDialog").close(); showToast("Sie sind abgemeldet. Gastfortschritt ist aktiv.");
  }

  async function loadRemoteProgress(allowUploadGuest = false) {
    const data = await api("/.netlify/functions/progress");
    const remote = normalizeState(data.progress), remoteSolved = Object.keys(remote.solved).length, localSolved = Object.keys(state.solved || {}).length;
    if (allowUploadGuest && remoteSolved === 0 && (localSolved > 0 || Object.keys(state.answers||{}).length>0) && account.user?.role === "student" && confirm("Möchten Sie Ihren bisherigen Gast-Lernstand in dieses neue Konto übernehmen?")) {
      localSave(); await syncNow();
    } else replaceState(remote);
    localSave();
  }

  const SHOP = [
    { id:"avatar-robot", type:"avatar", icon:"🤖", name:"Roboter", cost:120 }, { id:"avatar-fox", type:"avatar", icon:"🦊", name:"Fuchs", cost:180 },
    { id:"avatar-wizard", type:"avatar", icon:"🧙", name:"Code-Magier", cost:250 }, { id:"avatar-space", type:"avatar", icon:"🧑‍🚀", name:"Astronaut", cost:350 },
    { id:"pet-turtle", type:"pet", icon:"🐢", name:"Debug-Schildkröte", cost:150 }, { id:"pet-dog", type:"pet", icon:"🐕", name:"Loop-Hund", cost:220 },
    { id:"pet-owl", type:"pet", icon:"🦉", name:"Logik-Eule", cost:280 }, { id:"pet-dragon", type:"pet", icon:"🐉", name:"Python-Drache", cost:500 },
    { id:"outfit-cap", type:"outfit", icon:"🧢", name:"Coder-Cap", cost:90 }, { id:"outfit-crown", type:"outfit", icon:"👑", name:"Boss-Krone", cost:320 }, { id:"outfit-goggles", type:"outfit", icon:"🥽", name:"Analyse-Brille", cost:160 },
    { id:"theme-aqua", type:"theme", icon:"🩵", value:"aqua", name:"Aqua-Hintergrund", cost:100 }, { id:"theme-sunset", type:"theme", icon:"🌅", value:"sunset", name:"Sunset-Hintergrund", cost:180 },
    { id:"theme-violet", type:"theme", icon:"💜", value:"violet", name:"Violett-Hintergrund", cost:220 }, { id:"theme-night", type:"theme", icon:"🌙", value:"night", name:"Nachtmodus", cost:250 }
  ];

  function openShop() { renderShop(); document.getElementById("shopDialog").showModal(); }
  function renderShop() {
    const c = document.getElementById("shopContent"), e = state.equipped || blankState().equipped, available = Math.max(0, state.xp - (state.shopSpent || 0));
    c.innerHTML = `<div class="avatar-stage"><span>${escapeHtml(e.avatar)}</span><span class="outfit-badge">${escapeHtml(e.outfit || "")}</span><span class="pet">${escapeHtml(e.pet || "")}</span></div><div class="content-card"><strong>XP-Guthaben: ${available}</strong><p>Ihre Gesamt-XP bleiben für Level und Rang erhalten. Käufe verbrauchen nur das Shop-Guthaben.</p></div><div class="shop-grid">${SHOP.map(item => {
      const owned = state.inventory.includes(item.id); const equipped = (item.type === "theme" ? e.theme === item.value : e[item.type] === item.icon);
      return `<div class="shop-item ${owned ? "owned" : ""}"><div class="shop-icon">${item.icon}</div><strong>${item.name}</strong><p>${item.cost} XP</p><button class="button ${equipped ? "ghost" : "primary"}" data-shop="${item.id}">${equipped ? "Ausgewählt" : owned ? "Auswählen" : "Freischalten"}</button></div>`;
    }).join("")}</div>`;
    c.querySelectorAll("[data-shop]").forEach(b => b.onclick = () => buyOrEquip(b.dataset.shop));
  }

  function buyOrEquip(id) {
    const item = SHOP.find(x => x.id === id); if (!item) return;
    const owned = state.inventory.includes(id); const available = Math.max(0, state.xp - (state.shopSpent || 0));
    if (!owned) {
      if (available < item.cost) { showToast("Dafür fehlen noch XP."); return; }
      state.inventory.push(id); state.shopSpent = (state.shopSpent || 0) + item.cost;
    }
    if (item.type === "theme") state.equipped.theme = item.value; else state.equipped[item.type] = item.icon;
    saveState(); renderShop(); showToast(`${item.name} ist jetzt aktiv.`);
  }

  async function openTeacher() {
    if (account.user?.role !== "teacher") return;
    const dlg = document.getElementById("teacherDialog"), c = document.getElementById("teacherContent");
    c.innerHTML = `<p>Lade Klassendaten …</p>`; if (!dlg.open) dlg.showModal();
    try {
      const data = await api("/.netlify/functions/teacher");
      c.innerHTML = `<div class="content-card"><h3>Klasse ${escapeHtml(data.className)}</h3><p>${data.students.length} Schülerkonten</p><div class="teacher-toolbar"><button class="button danger" id="resetAllBtn">Fortschritt der ganzen Klasse löschen</button><button class="button ghost" id="refreshTeacherBtn">Aktualisieren</button></div></div>
      <table class="student-table"><thead><tr><th>Nickname</th><th>Fortschritt</th><th>XP</th><th>Letzte Speicherung</th><th>Aktionen</th></tr></thead><tbody>${data.students.map(s => {
        const solved = Object.values(chapters).flatMap(ch=>ch.tasks).filter(t=>s.progress?.solved?.[t.id]).length, pct = Math.round((solved / totalTasks()) * 100);
        return `<tr><td><strong>${escapeHtml(s.nickname)}</strong></td><td>${solved}/${totalTasks()} · ${pct}%</td><td>${Number(s.progress?.xp || 0)}</td><td>${s.progress?.updatedAt ? new Date(s.progress.updatedAt).toLocaleString("de-DE") : "—"}</td><td><div class="student-actions"><button class="button ghost" data-action="reset-progress" data-id="${s.id}">Fortschritt löschen</button><button class="button ghost" data-action="reset-password" data-id="${s.id}" data-name="${escapeHtml(s.nickname)}">Passwort setzen</button><button class="button danger" data-action="delete-user" data-id="${s.id}" data-name="${escapeHtml(s.nickname)}">Nutzer entfernen</button></div></td></tr>`;
      }).join("")}</tbody></table>`;
      document.getElementById("refreshTeacherBtn").onclick = openTeacher;
      document.getElementById("resetAllBtn").onclick = () => teacherAction("reset-all-progress");
      c.querySelectorAll("[data-action]").forEach(b => b.onclick = () => teacherAction(b.dataset.action, b.dataset.id, b.dataset.name));
    } catch (e) { c.innerHTML = `<div class="feedback show wrong">${escapeHtml(e.message)}</div>`; }
  }

  async function teacherAction(action, userId = null, name = "") {
    const labels = { "reset-all-progress":"wirklich den Fortschritt aller Schüler dieser Klasse löschen", "reset-progress":`wirklich den Fortschritt von ${name} löschen`, "delete-user":`wirklich das Konto ${name} vollständig entfernen` };
    let payload = { action, userId };
    if (action === "reset-password") {
      const p = prompt(`Neues Passwort für ${name} (mindestens 6 Zeichen):`); if (p === null) return; payload.newPassword = p;
    } else if (!confirm(`${labels[action]}?`)) return;
    try { await api("/.netlify/functions/teacher", { method:"POST", body:JSON.stringify(payload) }); showToast("Änderung gespeichert."); await openTeacher(); }
    catch (e) { alert(e.message); }
  }

  async function restoreSession() {
    // Migriert einmalig den Lernstand der bisherigen rein lokalen Version in den Gastmodus.
    if (!localStorage.getItem(GUEST_KEY)) {
      const legacy = localStorage.getItem(LEGACY_KEY);
      localStorage.setItem(GUEST_KEY, legacy || JSON.stringify(normalizeState(state)));
    }
    try {
      const data = await api("/.netlify/functions/auth"); account.user = data.user;
      if (account.user) await loadRemoteProgress(false); else replaceState(JSON.parse(localStorage.getItem(GUEST_KEY) || "null") || blankState());
    } catch (e) {
      account.apiReady = false;
      replaceState(JSON.parse(localStorage.getItem(GUEST_KEY) || "null") || blankState());
      console.warn("Netlify Functions sind lokal nicht erreichbar; Gastmodus bleibt aktiv.", e);
    }
    updateAccountUI(); applyAppearance();
  }

  injectUI(); updateAccountUI(); applyAppearance(); restoreSession();
  window.addEventListener("online",()=>{if(account.user&&account.dirty)syncNow()});
  window.courseAccount = { get user(){ return account.user; }, syncNow, openShop, openTeacher };
})();

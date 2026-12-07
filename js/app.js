/*
 * Código Ético — motor del juego
 * Licencia: MIT (ver LICENSE)
 */
(function () {
  "use strict";

  /* ================= Utilidades ================= */
  const STORE_KEY = "codigoEtico.v1";
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ic = (name) => `<i data-lucide="${name}"></i>`;
  const icons = () => { if (window.lucide) window.lucide.createIcons(); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uvars = (u) => (u ? `--u:${u.color};--ud:${u.dark}` : "");
  const fmtDate = (d) => new Date(d).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

  /* ================= Estado (solo en este navegador) ================= */
  const fresh = () => ({
    alias: "", consent: false, saveEnabled: true, xp: 0, integrity: 50,
    completed: {}, bestStreak: 0, sound: true, unlockedAll: false,
    createdAt: new Date().toISOString(), finishedAt: null
  });
  let S = load();
  function load() {
    try { const raw = localStorage.getItem(STORE_KEY); if (raw) return Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* sin acceso */ }
    return fresh();
  }
  function save() {
    if (!S.saveEnabled) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* sin acceso */ }
  }

  /* ================= Estructura de niveles ================= */
  const NODES = [];
  UNITS.forEach((u, ui) => u.nodes.forEach((n) => { n.unit = u; n.ui = ui; NODES.push(n); }));
  const isDone = (id) => !!S.completed[id];
  const isUnlocked = (n) => { if (S.unlockedAll) return true; const i = NODES.indexOf(n); return i === 0 || isDone(NODES[i - 1].id); };
  const currentNode = () => NODES.find((n) => !isDone(n.id)) || null;
  const unitDone = (u) => u.nodes.filter((n) => isDone(n.id)).length;
  const allDone = () => NODES.every((n) => isDone(n.id));
  const totalQuestions = UNITS.reduce((a, u) => a + u.nodes.filter((n) => n.type === "lesson").reduce((b, n) => b + n.questions.length, 0), 0);
  const totalDecisions = UNITS.reduce((a, u) => a + u.nodes.filter((n) => n.type === "case").reduce((b, n) => b + n.steps.length, 0), 0);

  function integrityLabel(v) {
    if (v >= 85) return "Ingeniero ejemplar";
    if (v >= 65) return "Profesional responsable";
    if (v >= 45) return "En formación";
    return "En riesgo ético";
  }

  /* ================= Sonido (generado por código, sin archivos de terceros) ================= */
  let actx = null;
  function tone(freqs, dur = 0.12, type = "sine", gain = 0.08) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime;
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * dur);
        g.gain.exponentialRampToValueAtTime(gain, t + i * dur + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i + 1) * dur);
        o.connect(g).connect(actx.destination);
        o.start(t + i * dur); o.stop(t + (i + 1) * dur + 0.03);
      });
    } catch (e) { /* audio no disponible */ }
  }
  const sfx = {
    ok: () => tone([660, 990], 0.1, "sine", 0.09),
    bad: () => tone([240, 170], 0.15, "square", 0.04),
    meh: () => tone([440, 415], 0.13, "triangle", 0.07),
    win: () => tone([523, 659, 784, 1047], 0.12, "triangle", 0.09),
    tick: () => tone([880], 0.035, "sine", 0.025),
    chest: () => tone([392, 523, 659, 784, 1047, 1319], 0.08, "triangle", 0.08),
    select: () => tone([520], 0.04, "sine", 0.03)
  };
  function celebrate(big) {
    if (typeof confetti !== "function") return;
    confetti({ particleCount: big ? 160 : 90, spread: big ? 100 : 70, origin: { y: 0.6 }, disableForReducedMotion: true });
    if (big) setTimeout(() => confetti({ particleCount: 120, angle: 60, spread: 70, origin: { x: 0 } }), 250);
    if (big) setTimeout(() => confetti({ particleCount: 120, angle: 120, spread: 70, origin: { x: 1 } }), 400);
  }

  /* ================= Avisos y modales ================= */
  function toast(msg, icon = "info") {
    const root = $("#toast-root");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${ic(icon)}<span>${esc(msg)}</span>`;
    root.appendChild(el); icons();
    setTimeout(() => el.remove(), 2600);
  }
  function modal(html, onMount) {
    closeModal();
    const bg = document.createElement("div");
    bg.className = "modal-bg"; bg.id = "modal";
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="icon-btn x" data-close aria-label="Cerrar">${ic("x")}</button>${html}</div>`;
    document.body.appendChild(bg);
    bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-close]")) closeModal(); });
    icons();
    if (onMount) onMount(bg);
  }
  function closeModal() { const m = $("#modal"); if (m) m.remove(); }
  function confirmModal(title, text, okText, onOk, danger) {
    modal(`<h2>${esc(title)}</h2><p class="legal">${esc(text)}</p>
      <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
        <button class="btn ghost" data-close>Cancelar</button>
        <button class="btn ${danger ? "bad" : ""}" id="m-ok">${esc(okText)}</button></div>`,
    (m) => { $("#m-ok", m).onclick = () => { closeModal(); onOk(); }; });
  }

  /* ================= Navegación principal ================= */
  let view = "map";
  let P = null; // sesión de juego activa
  let timerId = null;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function render() {
    stopTimer(); P = null;
    if (!S.consent) { renderWelcome(); return; }
    app.innerHTML = `<div class="shell">${sidebarHTML()}<main class="main" id="main">${pageHTML()}</main>${asideHTML()}</div>`;
    bindShell();
    icons();
    if (view === "map") { drawTrails(); scrollToCurrent(); }
  }

  function sidebarHTML() {
    const items = [["map", "map", "Ruta"], ["codex", "library", "Códice legal"], ["data", "shield-check", "Mis datos (ARCO)"], ["about", "info", "Acerca y créditos"]];
    return `<nav class="sidebar no-print" aria-label="Menú principal">
      <div class="logo"><div class="logo-mark">${ic("scale")}</div><div class="logo-text"><b>${esc(PROJECT.name)}</b><span>${esc(PROJECT.tagline)}</span></div></div>
      ${items.map(([v, i, t]) => `<button class="nav-item ${view === v ? "active" : ""}" data-view="${v}">${ic(i)}<span>${t}</span></button>`).join("")}
      ${allDone() ? `<button class="nav-item ${view === "cert" ? "active" : ""}" data-view="cert">${ic("award")}<span>Certificado</span></button>` : ""}
      <div class="spacer"></div>
      <button class="nav-item" id="sound-toggle">${ic(S.sound ? "volume-2" : "volume-x")}<span>Sonido ${S.sound ? "sí" : "no"}</span></button>
      <p class="mini">${S.saveEnabled ? "Tu progreso se guarda solo en este navegador." : "Modo sin guardar: tu progreso se borra al cerrar."}</p>
    </nav>`;
  }

  function asideHTML() {
    const cur = currentNode();
    return `<aside class="aside no-print">
      <div class="statbar">
        <span class="stat xp" title="Puntos de experiencia (XP)">${ic("zap")} ${S.xp}</span>
        <span class="stat int" title="Integridad ética">${ic("shield-check")} ${S.integrity}</span>
        <span class="stat streak" title="Mejor racha de aciertos">${ic("flame")} ${S.bestStreak}</span>
      </div>
      <div class="card">
        <h3>¡Hola, ${esc(S.alias || "ingeniero")}!</h3>
        <p>Eres el nuevo ingeniero de TI de <b>${esc(PROJECT.company)}</b> (empresa ficticia). Cada decisión cuenta.</p>
        ${cur ? `<button class="btn wide" style="margin-top:14px;${uvars(cur.unit)};background:var(--u);box-shadow:0 5px 0 var(--ud)" data-start="${cur.id}">${ic("play")} Continuar</button>` : `<button class="btn wide ok" style="margin-top:14px" data-view="cert">${ic("award")} Ver certificado</button>`}
      </div>
      <div class="card">
        <h3>Integridad ética</h3>
        <div class="meter"><span style="width:${S.integrity}%;${S.integrity < 45 ? "background:linear-gradient(90deg,#ef4444,#f87171)" : S.integrity < 65 ? "background:linear-gradient(90deg,#f59e0b,#fbbf24)" : ""}"></span></div>
        <p style="margin-top:10px"><b style="color:${S.integrity >= 65 ? "#34d399" : S.integrity >= 45 ? "#fbbf24" : "#f87171"}">${integrityLabel(S.integrity)}</b> · Sube o baja según tus decisiones en los casos prácticos.</p>
      </div>
      <div class="card">
        <h3>Progreso por unidad</h3>
        <div class="unit-progress">${UNITS.map((u) => {
          const d = unitDone(u), t = u.nodes.length;
          return `<div class="row" style="${uvars(u)}"><span class="badge" style="background:var(--u)">${u.number}</span>
            <div class="meter"><span style="width:${(d / t) * 100}%;background:var(--u)"></span></div><span>${d}/${t}</span></div>`;
        }).join("")}</div>
      </div>
      <div class="card">
        <h3>¿Cómo se juega?</h3>
        <p>${ic("book-open")} <b>Lecciones:</b> 3 vidas; cada respuesta explica su fundamento.<br>
        ${ic("split")} <b>Casos:</b> decisiones con consecuencias reales.<br>
        ${ic("gift")} <b>Cofres:</b> datos curiosos y XP extra.<br>
        ${ic("trophy")} <b>Retos:</b> contra el reloj; necesitas 5 de 8 aciertos.</p>
      </div>
    </aside>`;
  }

  function pageHTML() {
    if (view === "codex") return codexHTML();
    if (view === "data") return dataHTML();
    if (view === "about") return aboutHTML();
    if (view === "cert") return certHTML();
    return mapHTML();
  }

  function bindShell() {
    $$("[data-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.view; render(); }));
    $$("[data-start]").forEach((b) => b.addEventListener("click", () => openNode(NODES.find((n) => n.id === b.dataset.start))));
    const st = $("#sound-toggle");
    if (st) st.onclick = () => { S.sound = !S.sound; save(); render(); };
    if (view === "map") $$(".node").forEach((b) => b.addEventListener("click", () => openNode(NODES.find((n) => n.id === b.dataset.node))));
    if (view === "codex") bindCodex();
    if (view === "data") bindData();
    if (view === "about") bindAbout();
    if (view === "cert") { const p = $("#print"); if (p) p.onclick = () => window.print(); }
  }

  /* ================= Mapa (ruta de niveles) ================= */
  const OFFSETS = [0, 72, 108, 72, 0, -72, -108, -72];

  function mapHTML() {
    const cur = currentNode();
    let html = `<div class="map">`;
    UNITS.forEach((u, ui) => {
      const unitLocked = !isUnlocked(u.nodes[0]);
      const sign = ui % 2 === 0 ? 1 : -1;
      html += `<section style="${uvars(u)}" aria-label="Unidad ${u.number}">
        <div class="unit-banner ${unitLocked ? "locked" : ""}">
          <small>Unidad ${u.number} · ${unitDone(u)}/${u.nodes.length} niveles</small>
          <h2>${esc(u.title)}</h2><p>${esc(u.story)}</p>
          <div class="big-icon">${ic(u.icon)}</div>
        </div>
        <div class="path">
          <div class="side-art ${sign > 0 ? "l" : "r"}">${ic(u.icon)}</div>`;
      u.nodes.forEach((n, i) => {
        const done = isDone(n.id), locked = !isUnlocked(n), isCur = cur === n;
        const off = OFFSETS[i % OFFSETS.length] * sign;
        const cls = ["node", n.type, done ? "done" : "", locked ? "locked" : "", isCur ? "current" : ""].join(" ");
        const iconName = locked ? "lock" : n.icon;
        const stars = done && n.type !== "chest" ? starsHTML(S.completed[n.id].stars || 0) : "";
        html += `<div class="node-wrap ${isCur ? "current" : ""}" style="transform:translateX(${off}px)">
          ${isCur ? `<div class="start-tip">${done ? "REPASAR" : "EMPEZAR"}</div>` : ""}
          <button class="${cls}" data-node="${n.id}" aria-label="${esc(n.title)}${locked ? " (bloqueado)" : ""}">${ic(iconName)}</button>
          <div class="node-label">${esc(n.title)}</div>${stars}
        </div>`;
      });
      html += `</div></section>`;
    });
    html += allDone()
      ? `<div class="finish-flag">${ic("award")} ¡Completaste la ruta del ingeniero responsable!<br><button class="btn ok" data-view="cert">Ver mi certificado</button></div>`
      : `<div class="finish-flag">${ic("award")} Al final de la ruta te espera tu certificado.</div>`;
    return html + `</div>`;
  }

  function starsHTML(n) {
    return `<div class="stars" aria-label="${n} de 3 estrellas">${[1, 2, 3].map((i) => `<span class="${i <= n ? "" : "off"}">${ic("star")}</span>`).join("")}</div>`;
  }

  function drawTrails() {
    $$(".path").forEach((p) => {
      const old = $("svg.trail", p); if (old) old.remove();
      const r = p.getBoundingClientRect();
      const pts = $$(".node", p).map((n) => {
        const b = n.getBoundingClientRect();
        return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top, done: n.classList.contains("done") };
      });
      let svg = `<svg class="trail" viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true">`;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], my = (a.y + b.y) / 2;
        const d = `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
        svg += a.done
          ? `<path d="${d}" fill="none" stroke="var(--u)" stroke-width="9" stroke-linecap="round" opacity=".45"/>`
          : `<path d="${d}" fill="none" stroke="#2c3660" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 17"/>`;
      }
      p.insertAdjacentHTML("afterbegin", svg + "</svg>");
    });
  }
  function scrollToCurrent() {
    const el = $(".node.current");
    if (el) el.scrollIntoView({ block: "center", behavior: "instant" });
  }
  let rT = null;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { if (!P && view === "map" && $(".path")) drawTrails(); }, 120); });

  function openNode(n) {
    if (!n) return;
    if (!isUnlocked(n)) { toast("Completa el nivel anterior para desbloquear este.", "lock"); sfx.bad(); return; }
    if (n.type === "lesson") startLesson(n);
    else if (n.type === "case") startCase(n);
    else if (n.type === "chest") startChest(n);
    else if (n.type === "boss") startBoss(n);
  }

  function completeNode(n, stars, xp) {
    const prev = S.completed[n.id];
    S.completed[n.id] = { stars: Math.max(stars, prev ? prev.stars : 0), at: new Date().toISOString() };
    S.xp += xp;
    if (allDone() && !S.finishedAt) S.finishedAt = new Date().toISOString();
    save();
  }

  /* ================= Marco común de las pantallas de juego ================= */
  function playFrame({ unit, progress, right = "", body, foot, footClass = "" }) {
    const prev = P && P.lastProg != null ? P.lastProg : 0;
    app.innerHTML = `<div class="play" style="${uvars(unit)}">
      <div class="play-top">
        <button class="icon-btn" id="quit" aria-label="Salir al mapa">${ic("x")}</button>
        ${progress == null ? `<div style="flex:1"></div>` : `<div class="progress" role="progressbar" aria-valuenow="${Math.round(progress * 100)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${prev * 100}%"></span></div>`}
        <div id="top-right">${right}</div>
      </div>
      <div class="play-body"><div class="play-inner" id="play-inner">${body}</div></div>
      <div class="play-foot ${footClass}" id="foot"><div class="inner">${foot}</div></div>
    </div>`;
    icons();
    if (progress != null) {
      requestAnimationFrame(() => { const s = $(".progress > span"); if (s) s.style.width = progress * 100 + "%"; });
      if (P) P.lastProg = progress;
    }
    $("#quit").onclick = () => {
      if (!P || P.finished) { render(); return; }
      confirmModal("¿Salir al mapa?", "Perderás el avance de este nivel.", "Salir", () => render());
    };
  }
  function setProgress(v) { const s = $(".progress > span"); if (s) s.style.width = v * 100 + "%"; if (P) P.lastProg = v; }
  function setFoot(cls, html) {
    const f = $("#foot");
    f.className = "play-foot " + cls;
    f.innerHTML = `<div class="inner">${html}</div>`;
    icons();
  }
  function lawChip(law) { return law ? `<span class="law">${ic("scroll-text")} Fundamento: ${esc(law)}</span>` : ""; }
  const PRAISE = ["¡Correcto!", "¡Excelente!", "¡Muy bien!", "¡Así se hace!", "¡Impecable!"];

  function prepQ(q) {
    if (q.type === "tf") return { src: q, q: q.q, explain: q.explain, law: q.law, tf: true, opts: [{ t: "Verdadero", ok: q.answer === true }, { t: "Falso", ok: q.answer === false }] };
    return { src: q, q: q.q, explain: q.explain, law: q.law, tf: false, opts: shuffle(q.options.map((t, i) => ({ t, ok: i === 0 }))) };
  }

  /* ================= Lección ================= */
  function startLesson(n) {
    const qs = shuffle(n.questions).map(prepQ);
    P = { kind: "lesson", node: n, unit: n.unit, queue: qs, total: qs.length, doneCount: 0, hearts: 3, mistakes: 0, streak: 0, xp: 0, sel: null, phase: "answer", lastProg: 0, t0: Date.now() };
    renderQuestion();
  }
  const heartsHTML = () => `<span class="hearts" aria-label="${P.hearts} vidas">${ic("heart")} ${P.hearts}</span>`;

  function renderQuestion() {
    const q = P.queue[0];
    P.sel = null; P.phase = "answer";
    const body = `<div class="q-tag">${ic(q.tf ? "scale" : "book-open")} ${q.tf ? "¿Verdadero o falso?" : esc(P.node.title)}</div>
      <h2 class="q-title">${esc(q.q)}</h2>
      <div class="options ${q.tf ? "two" : ""}">${q.opts.map((o, i) =>
        `<button class="opt ${q.tf ? "tf" : ""}" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o.t)}</span></button>`).join("")}</div>`;
    const foot = `<span class="kbd-hint">Teclas 1-${q.opts.length} para elegir · Enter para comprobar</span><button class="btn" id="check" disabled>Comprobar</button>`;
    playFrame({ unit: P.unit, progress: P.doneCount / P.total, right: heartsHTML(), body, foot });
    $$(".opt").forEach((b) => b.addEventListener("click", () => selectOpt(+b.dataset.i)));
    $("#check").onclick = checkAnswer;
  }
  function selectOpt(i) {
    if (P.phase !== "answer") return;
    P.sel = i; sfx.select();
    $$(".opt").forEach((b) => b.classList.toggle("sel", +b.dataset.i === i));
    $("#check").disabled = false;
  }
  function checkAnswer() {
    if (P.phase !== "answer" || P.sel == null) return;
    P.phase = "feedback";
    const q = P.queue[0];
    const ok = q.opts[P.sel].ok;
    const correct = q.opts.find((o) => o.ok);
    $$(".opt").forEach((b) => {
      const i = +b.dataset.i; b.disabled = true; b.classList.remove("sel");
      if (q.opts[i].ok) b.classList.add("right");
      else if (i === P.sel) b.classList.add("wrong");
    });
    P.queue.shift();
    if (ok) {
      P.doneCount++; P.streak++; P.xp += 10; sfx.ok();
      if (P.streak > S.bestStreak) S.bestStreak = P.streak;
    } else {
      P.mistakes++; P.streak = 0; P.hearts--; sfx.bad();
      if (P.hearts > 0) P.queue.push(prepQ(q.src)); // la pregunta vuelve al final para reforzar
    }
    setProgress(P.doneCount / P.total);
    $("#top-right").innerHTML = heartsHTML(); icons();
    const streakTxt = ok && P.streak >= 3 ? ` <span class="delta up">${ic("flame")} racha de ${P.streak}</span>` : "";
    setFoot(ok ? "ok" : "bad", `
      <div class="fb"><div class="fb-icon">${ic(ok ? "check" : "x")}</div><div>
        <h4>${ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] + streakTxt : "Respuesta correcta:"}</h4>
        ${ok ? "" : `<p><b>${esc(correct.t)}</b></p>`}
        <p>${esc(q.explain)}</p>${lawChip(q.law)}
      </div></div>
      <button class="btn ${ok ? "ok" : "bad"}" id="next">Continuar</button>`);
    $("#next").onclick = nextQuestion;
    $("#next").focus();
  }
  function nextQuestion() {
    if (P.hearts <= 0) return renderOutOfHearts();
    if (P.queue.length === 0) return finishLesson();
    renderQuestion();
  }
  function renderOutOfHearts() {
    const n = P.node; P.finished = true;
    playFrame({
      unit: P.unit, progress: null, body: `<div class="result" style="margin:40px auto">
        <div class="trophy" style="background:linear-gradient(135deg,#ef4444,#9f1239)">${ic("heart")}</div>
        <h1>Te quedaste sin vidas</h1>
        <p>No pasa nada: equivocarse también es parte de aprender. Repasa las explicaciones y vuelve a intentarlo.</p></div>`,
      foot: `<button class="btn ghost" id="back">Volver al mapa</button><button class="btn" id="retry">${ic("rotate-ccw")} Reintentar</button>`
    });
    $("#back").onclick = render; $("#retry").onclick = () => startLesson(n);
  }
  function finishLesson() {
    const stars = P.mistakes === 0 ? 3 : P.mistakes === 1 ? 2 : 1;
    const bonus = stars === 3 ? 10 : 0;
    const acc = Math.round((P.total / (P.total + P.mistakes)) * 100);
    const secs = Math.round((Date.now() - P.t0) / 1000);
    completeNode(P.node, stars, P.xp + bonus);
    renderResult({
      icon: "book-open", title: stars === 3 ? "¡Lección perfecta!" : "¡Lección completada!",
      text: `Terminaste «${P.node.title}».${bonus ? " +10 XP de bono por no fallar." : ""}`,
      stars,
      stats: [
        { label: "XP ganada", value: P.xp + bonus, icon: "zap", c: "#fbbf24" },
        { label: "Precisión", value: acc + "%", icon: "target", c: "#4ade80" },
        { label: "Tiempo", value: Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0"), icon: "timer", c: "#60a5fa" }
      ]
    });
  }

  /* ================= Pantalla de resultados ================= */
  function renderResult({ icon, title, text, stars, stats, extra = "", primary = "Continuar", onPrimary, secondary, onSecondary, fail }) {
    P.finished = true;
    playFrame({
      unit: P.unit, progress: null,
      body: `<div class="result" style="margin:10px auto">
        <div class="trophy" ${fail ? 'style="background:linear-gradient(135deg,#64748b,#334155)"' : ""}>${ic(icon)}</div>
        ${stars != null ? `<div class="big-stars">${[1, 2, 3].map((i) => `<span class="${i <= stars ? "" : "off"}">${ic("star")}</span>`).join("")}</div>` : ""}
        <h1>${esc(title)}</h1><p>${esc(text)}</p>
        <div class="result-stats">${stats.map((s) => `<div class="rstat" style="--c:${s.c}"><small>${esc(s.label)}</small><b>${ic(s.icon)} ${esc(String(s.value))}</b></div>`).join("")}</div>
        ${extra}</div>`,
      foot: `${secondary ? `<button class="btn ghost" id="sec">${esc(secondary)}</button>` : "<span></span>"}<button class="btn ${fail ? "" : "ok"}" id="prim">${esc(primary)}</button>`
    });
    if (!fail) { sfx.win(); if (stars == null || stars >= 2) celebrate(stars === 3); }
    $("#prim").onclick = onPrimary || render;
    $("#prim").focus();
    if (secondary) $("#sec").onclick = onSecondary || render;
  }

  /* ================= Reto cronometrado ================= */
  const BOSS_Q = 8, BOSS_PASS = 5, BOSS_TIME = 20;
  function startBoss(n) {
    const pool = n.unit.nodes.filter((x) => x.type === "lesson").flatMap((x) => x.questions);
    P = { kind: "boss", node: n, unit: n.unit, list: shuffle(pool).slice(0, BOSS_Q).map(prepQ), idx: 0, correct: 0, pts: 0, streak: 0, left: BOSS_TIME, lastProg: 0, phase: "intro" };
    playFrame({
      unit: P.unit, progress: null,
      body: `<div class="result" style="margin:20px auto">
        <div class="trophy">${ic("trophy")}</div>
        <h1>${esc(n.title)}</h1>
        <p>${BOSS_Q} preguntas al azar de toda la unidad. Tienes <b>${BOSS_TIME} segundos</b> por pregunta: mientras más rápido respondas, más puntos ganas. Necesitas <b>${BOSS_PASS} aciertos</b> para conquistar la unidad.</p>
        <div class="result-stats">
          <div class="rstat" style="--c:#fbbf24"><small>Preguntas</small><b>${ic("list-checks")} ${BOSS_Q}</b></div>
          <div class="rstat" style="--c:#60a5fa"><small>Tiempo</small><b>${ic("timer")} ${BOSS_TIME}s</b></div>
          <div class="rstat" style="--c:#4ade80"><small>Para ganar</small><b>${ic("target")} ${BOSS_PASS}/${BOSS_Q}</b></div>
        </div></div>`,
      foot: `<span class="kbd-hint">Teclas 1-4 para responder al instante</span><button class="btn" id="go">${ic("play")} ¡Comenzar!</button>`
    });
    $("#go").onclick = renderBossQ; $("#go").focus();
  }
  function renderBossQ() {
    const q = P.list[P.idx];
    P.phase = "answer"; P.left = BOSS_TIME;
    const C = 2 * Math.PI * 28;
    const body = `<div class="boss-head">
        <div><div class="q-tag">${ic("trophy")} Pregunta ${P.idx + 1} de ${BOSS_Q}</div></div>
        <div class="timer" id="timer"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="28"/><circle class="fg" cx="32" cy="32" r="28" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><b>${BOSS_TIME}</b></div>
      </div>
      <h2 class="q-title">${esc(q.q)}</h2>
      <div class="options tiles">${q.opts.map((o, i) => `<button class="opt c${q.tf ? (i === 0 ? 3 : 0) : i}" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o.t)}</span></button>`).join("")}</div>`;
    playFrame({
      unit: P.unit, progress: P.idx / BOSS_Q,
      right: `<span class="points">${ic("zap")} <span id="pts">${P.pts}</span></span>`,
      body, foot: `<span class="kbd-hint">¡Responde rápido! Las respuestas rápidas y las rachas dan más puntos.</span><span></span>`
    });
    $$(".opt").forEach((b) => b.addEventListener("click", () => bossAnswer(+b.dataset.i)));
    const fg = $("#timer .fg"), num = $("#timer b"), t0 = Date.now();
    let lastSec = BOSS_TIME;
    timerId = setInterval(() => {
      P.left = Math.max(0, BOSS_TIME - (Date.now() - t0) / 1000);
      fg.setAttribute("stroke-dashoffset", String(C * (1 - P.left / BOSS_TIME)));
      const sec = Math.ceil(P.left);
      if (sec !== lastSec) { lastSec = sec; num.textContent = sec; if (sec <= 5 && sec > 0) sfx.tick(); }
      $("#timer").classList.toggle("low", P.left <= 5);
      if (P.left <= 0) bossAnswer(null);
    }, 100);
  }
  function bossAnswer(i) {
    if (P.phase !== "answer") return;
    P.phase = "feedback"; stopTimer();
    const q = P.list[P.idx];
    const ok = i != null && q.opts[i].ok;
    let gained = 0;
    if (ok) {
      P.correct++; P.streak++;
      gained = Math.round(500 + 500 * (P.left / BOSS_TIME)) + (P.streak >= 2 ? 100 * Math.min(P.streak - 1, 4) : 0);
      P.pts += gained; sfx.ok();
      if (P.streak > S.bestStreak) S.bestStreak = P.streak;
    } else { P.streak = 0; sfx.bad(); }
    $$(".opt").forEach((b) => {
      const j = +b.dataset.i; b.disabled = true;
      if (q.opts[j].ok) b.classList.add("right");
      else if (j === i) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    $("#pts").textContent = P.pts;
    setProgress((P.idx + 1) / BOSS_Q);
    const correct = q.opts.find((o) => o.ok);
    const title = ok ? `¡Correcto! <span class="delta up">+${gained} pts</span>${P.streak >= 2 ? ` <span class="delta up">${ic("flame")} x${P.streak}</span>` : ""}`
      : i == null ? "¡Se acabó el tiempo!" : "Incorrecto";
    setFoot(ok ? "ok" : "bad", `
      <div class="fb"><div class="fb-icon">${ic(ok ? "check" : i == null ? "timer" : "x")}</div><div>
        <h4>${title}</h4>${ok ? "" : `<p>Respuesta correcta: <b>${esc(correct.t)}</b></p>`}
        <p>${esc(q.explain)}</p>${lawChip(q.law)}</div></div>
      <button class="btn ${ok ? "ok" : "bad"}" id="next">${P.idx + 1 < BOSS_Q ? "Siguiente" : "Ver resultados"}</button>`);
    $("#next").onclick = () => { P.idx++; if (P.idx < BOSS_Q) renderBossQ(); else finishBoss(); };
    $("#next").focus();
  }
  function finishBoss() {
    const n = P.node, pass = P.correct >= BOSS_PASS;
    const stats = [
      { label: "Aciertos", value: `${P.correct}/${BOSS_Q}`, icon: "target", c: pass ? "#4ade80" : "#f87171" },
      { label: "Puntos", value: P.pts, icon: "zap", c: "#fbbf24" },
      { label: "XP ganada", value: pass ? Math.round(P.pts / 50) : 0, icon: "sparkles", c: "#a78bfa" }
    ];
    if (!pass) {
      renderResult({ icon: "rotate-ccw", title: "¡Casi lo logras!", text: `Necesitas al menos ${BOSS_PASS} aciertos para conquistar la unidad. Repasa las lecciones o vuelve a intentarlo.`, stats, fail: true,
        primary: "Reintentar", onPrimary: () => startBoss(n), secondary: "Volver al mapa" });
      return;
    }
    const stars = P.correct === BOSS_Q ? 3 : P.correct >= 6 ? 2 : 1;
    completeNode(n, stars, Math.round(P.pts / 50));
    const last = n.ui === UNITS.length - 1;
    renderResult({
      icon: last ? "award" : "trophy",
      title: last ? "¡Completaste Código Ético!" : `¡Unidad ${n.unit.number} conquistada!`,
      text: last ? "Recorriste las 4 unidades de Ética y Legislación en TI. Tu certificado está listo." : "Se desbloqueó la siguiente unidad. ¡Sigue avanzando en tu carrera en " + PROJECT.company + "!",
      stars, stats,
      primary: last ? "Ver mi certificado" : "Continuar",
      onPrimary: last ? () => { view = "cert"; render(); } : render
    });
  }

  /* ================= Caso práctico ================= */
  function startCase(n) {
    P = { kind: "case", node: n, unit: n.unit, idx: -1, choices: [], delta: 0, sel: null, phase: "intro", lastProg: 0 };
    playFrame({
      unit: P.unit, progress: 0, right: integrityHTML(),
      body: `<div class="q-tag">${ic("split")} Caso práctico</div><h2 class="q-title">${esc(n.title.replace(/^Caso: /, ""))}</h2>
        <div class="case-scene"><div class="avatar">${ic("building-2")}</div><div class="bubble">${esc(n.intro)}<br><br>
        <span style="color:var(--muted);font-size:15px">Tomarás ${n.steps.length} decisiones. No hay vidas: cada decisión tiene consecuencias y modifica tu <b style="color:#34d399">integridad ética</b>.</span></div></div>`,
      foot: `<span></span><button class="btn" id="go">${ic("play")} Comenzar</button>`
    });
    $("#go").onclick = () => { P.idx = 0; renderCaseStep(); }; $("#go").focus();
  }
  function integrityHTML(d) {
    return `<div class="integrity-mini" title="Integridad ética">${ic("shield-check")}<div class="meter"><span style="width:${S.integrity}%"></span></div>${S.integrity}${d ? `<span class="delta ${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${d}</span>` : ""}</div>`;
  }
  function renderCaseStep() {
    const st = P.node.steps[P.idx];
    P.sel = null; P.phase = "answer";
    P.order = shuffle(st.options.map((_, i) => i));
    const body = `<div class="q-tag">${ic("split")} Decisión ${P.idx + 1} de ${P.node.steps.length}</div>
      <div class="case-scene"><div class="avatar">${ic(["briefcase", "users", "shield-alert"][P.idx % 3])}</div><div class="bubble">${esc(st.situation)}</div></div>
      <div class="q-tag" style="color:var(--muted)">¿Qué haces?</div>
      <div class="options">${P.order.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="key">${k + 1}</span><span>${esc(st.options[oi].text)}</span></button>`).join("")}</div>`;
    playFrame({ unit: P.unit, progress: P.idx / P.node.steps.length, right: integrityHTML(), body,
      foot: `<span class="kbd-hint">Teclas 1-${st.options.length} para elegir · Enter para decidir</span><button class="btn" id="check" disabled>Decidir</button>` });
    $$(".opt").forEach((b) => b.addEventListener("click", () => selectOpt(+b.dataset.i)));
    $("#check").onclick = decideCase;
  }
  function decideCase() {
    if (P.phase !== "answer" || P.sel == null) return;
    P.phase = "feedback";
    const st = P.node.steps[P.idx], opt = st.options[P.sel];
    const before = S.integrity;
    S.integrity = clamp(S.integrity + opt.effect, 0, 100);
    const d = S.integrity - before;
    P.delta += d;
    P.choices.push({ situation: st.situation, text: opt.text, grade: opt.grade });
    save();
    const best = st.options.find((o) => o.grade === "good");
    $$(".opt").forEach((b) => {
      const i = +b.dataset.i; b.disabled = true; b.classList.remove("sel");
      if (i === P.sel) b.classList.add(opt.grade === "good" ? "right" : opt.grade === "meh" ? "mehsel" : "wrong");
      else if (st.options[i] === best) b.classList.add("right");
    });
    ({ good: sfx.ok, meh: sfx.meh, bad: sfx.bad })[opt.grade]();
    setProgress((P.idx + 1) / P.node.steps.length);
    $("#top-right").innerHTML = integrityHTML(d); icons();
    const cls = opt.grade === "good" ? "ok" : opt.grade === "meh" ? "meh" : "bad";
    const title = opt.grade === "good" ? "¡Decisión ética!" : opt.grade === "meh" ? "Decisión incompleta" : "Esa decisión tiene consecuencias";
    setFoot(cls, `
      <div class="fb"><div class="fb-icon">${ic(opt.grade === "good" ? "check" : opt.grade === "meh" ? "triangle-alert" : "x")}</div><div>
        <h4>${title}</h4><p>${esc(opt.consequence)}</p>
        ${opt.grade !== "good" ? `<p><b>Mejor opción:</b> ${esc(best.text)}</p>` : ""}${lawChip(st.law)}</div></div>
      <button class="btn ${cls === "ok" ? "ok" : cls === "bad" ? "bad" : ""}" id="next">Continuar</button>`);
    $("#next").onclick = () => { P.idx++; if (P.idx < P.node.steps.length) renderCaseStep(); else finishCase(); };
    $("#next").focus();
  }
  function finishCase() {
    const goods = P.choices.filter((c) => c.grade === "good").length;
    const mehs = P.choices.filter((c) => c.grade === "meh").length;
    const stars = goods === P.choices.length ? 3 : goods >= P.choices.length - 1 ? 2 : 1;
    const xp = goods * 20 + mehs * 8;
    completeNode(P.node, stars, xp);
    const colors = { good: "#22c55e", meh: "#f59e0b", bad: "#ef4444" };
    renderResult({
      icon: "split",
      title: stars === 3 ? "¡Actuaste con integridad!" : "Caso resuelto",
      text: stars === 3 ? "Todas tus decisiones fueron éticas y conforme a la ley." : "Revisa tus decisiones: en la vida profesional cada elección tiene consecuencias.",
      stars,
      stats: [
        { label: "Decisiones éticas", value: `${goods}/${P.choices.length}`, icon: "badge-check", c: "#4ade80" },
        { label: "Integridad", value: (P.delta > 0 ? "+" : "") + P.delta, icon: "shield-check", c: P.delta >= 0 ? "#34d399" : "#f87171" },
        { label: "XP ganada", value: xp, icon: "zap", c: "#fbbf24" }
      ],
      extra: `<div class="decisions">${P.choices.map((c, i) => `<div class="decision"><span class="dot" style="background:${colors[c.grade]}"></span><div><b>Decisión ${i + 1}:</b> ${esc(c.text)}</div></div>`).join("")}</div>`
    });
  }

  /* ================= Cofre ================= */
  function startChest(n) {
    const already = isDone(n.id);
    P = { kind: "chest", node: n, unit: n.unit, phase: "closed" };
    playFrame({
      unit: P.unit, progress: null,
      body: `<div class="result" style="margin:30px auto"><div class="chest-box shake" id="chest">${ic("gift")}</div>
        <h1>${esc(n.title)}</h1><p>${already ? "Ya abriste este cofre, pero puedes volver a leer su contenido." : "¡Encontraste un cofre! Ábrelo para descubrir un dato y ganar XP extra."}</p><div id="fact"></div></div>`,
      foot: `<span></span><button class="btn" id="open">${ic("lock-open")} Abrir cofre</button>`
    });
    $("#open").focus();
    $("#open").onclick = () => {
      if (P.phase === "open") { render(); return; }
      P.phase = "open"; P.finished = true;
      sfx.chest(); celebrate(false);
      const gained = already ? 0 : n.xp;
      if (!already) completeNode(n, 3, n.xp);
      $("#chest").classList.remove("shake");
      $("#chest").innerHTML = ic("lightbulb");
      $("#fact").innerHTML = `<div class="fact">${esc(n.fact)}</div>${gained ? `<div class="points" style="justify-content:center">${ic("zap")} +${gained} XP</div>` : ""}`;
      $("#open").innerHTML = "Continuar"; $("#open").classList.add("ok");
      icons();
    };
  }

  /* ================= Bienvenida y consentimiento ================= */
  function renderWelcome() {
    app.innerHTML = `<div class="play"><div class="center-screen"><div class="welcome">
      <div class="hero">
        <span class="law">${ic("graduation-cap")} ${esc(PROJECT.subject)}</span>
        <h1>Código <span>Ético</span></h1>
        <p>${esc(PROJECT.tagline)}. Empiezas como ingeniero de TI en una empresa ficticia y avanzas por una ruta de niveles tomando decisiones éticas y aplicando la legislación mexicana e internacional.</p>
        <div class="units">${UNITS.map((u) => `<div class="u-chip"><span style="background:${u.color}">${ic(u.icon)}</span>Unidad ${u.number}: ${esc(u.title)}</div>`).join("")}</div>
        <p style="margin-top:18px;font-size:14px">${ic("list-checks")} ${totalQuestions} preguntas · ${totalDecisions} decisiones en casos prácticos · 4 retos contra reloj</p>
      </div>
      <div class="form-card">
        <h2>Crea tu perfil</h2>
        <p>Solo necesitamos un alias para personalizar tu ruta y tu certificado.</p>
        <label class="field" for="alias">Tu alias</label>
        <input class="text" id="alias" maxlength="24" autocomplete="off" placeholder="Ej. Ingeniero_Leal" value="${esc(S.alias)}">
        <p class="hint">${ic("info")} Usa un alias, no tu nombre completo: así aplicamos el principio de <b>minimización de datos</b>.</p>
        <label class="check"><input type="checkbox" id="consent"><span>He leído y acepto el <button type="button" class="linkish" id="show-privacy">aviso de privacidad</button>. Mis datos solo se guardan en este navegador.</span></label>
        <button class="btn wide" id="start" disabled>${ic("play")} Comenzar aventura</button>
        <div class="or">o</div>
        <button class="btn ghost wide" id="guest">Jugar sin guardar datos</button>
      </div>
    </div></div></div>`;
    icons();
    const consent = $("#consent"), start = $("#start");
    consent.onchange = () => { start.disabled = !consent.checked; };
    $("#show-privacy").onclick = (e) => { e.preventDefault(); modal(privacyHTML()); };
    start.onclick = () => {
      S.alias = $("#alias").value.trim().slice(0, 24) || "Ingeniero";
      S.consent = true; S.saveEnabled = true; save();
      sfx.win(); render();
    };
    $("#guest").onclick = () => {
      S.alias = $("#alias").value.trim().slice(0, 24) || "Invitado";
      S.consent = true; S.saveEnabled = false;
      toast("Modo sin guardar: no se almacenará nada en este equipo.", "eye-off");
      render();
    };
  }

  /* ================= Códice legal ================= */
  function codexHTML() {
    return `<div class="page">
      <h1>${ic("library")} Códice legal</h1>
      <p class="lead">Las leyes, artículos y normas en que se basan las preguntas del juego. Úsalo para repasar antes de los retos.</p>
      <input class="text search" id="codex-q" placeholder="Buscar: ARCO, piratería, marca, IA, Art. 16…" aria-label="Buscar en el códice">
      ${CODEX.map((g, gi) => `<details class="codex-group" ${gi === 0 ? "open" : ""}>
        <summary><span class="ic">${ic(g.icon)}</span>${esc(g.group)}<span class="chev">${ic("chevron-right")}</span></summary>
        <div class="codex-items">${g.items.map((it) => `<div class="codex-item"><b>${esc(it.ref)}</b><span>${esc(it.text)}</span></div>`).join("")}</div>
      </details>`).join("")}
      <h2>${ic("book-marked")} Bibliografía del programa de asignatura</h2>
      <div class="card legal"><ul>
        <li>Menéndez Mato, J. C. y Gayo Santa Cecilia, M. E. (2014). <i>Derecho e Informática. Ética y legislación</i>. Bosch Editor.</li>
        <li>Davara Rodríguez, M. Á. (coord.) (2020). <i>Manual de derecho informático</i>. Thomson Reuters Aranzadi.</li>
        <li>López Sánchez, R. y Leal Espinoza, J. L. (2018). <i>El derecho a la información y datos personales en México: una visión comparada con el sistema interamericano y europeo de derechos humanos</i>. Dykinson.</li>
        <li>Rodríguez Ayuso, J. F. y Montero Pascual, J. J. (2023). <i>La nueva regulación de los datos</i>. Aranzadi.</li>
      </ul><p style="color:var(--muted);font-size:13px">Textos legales vigentes: Cámara de Diputados — <i>Leyes Federales Vigentes</i> (diputados.gob.mx/LeyesBiblio) y Diario Oficial de la Federación.</p></div>
    </div>`;
  }
  function bindCodex() {
    const inp = $("#codex-q");
    const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    inp.addEventListener("input", () => {
      const q = norm(inp.value.trim());
      $$(".codex-group").forEach((g) => {
        let any = false;
        $$(".codex-item", g).forEach((it) => { const m = !q || norm(it.textContent).includes(q) || norm($("summary", g).textContent).includes(q); it.style.display = m ? "" : "none"; any = any || m; });
        g.style.display = any ? "" : "none";
        if (q) g.open = any;
      });
    });
  }

  /* ================= Mis datos (derechos ARCO) ================= */
  function dataHTML() {
    return `<div class="page">
      <h1>${ic("shield-check")} Mis datos (derechos ARCO)</h1>
      <p class="lead">Este juego practica lo que enseña. Conforme al Art. 16 constitucional y a la LFPDPPP, aquí puedes ejercer tus derechos de <b>Acceso, Rectificación, Cancelación y Oposición</b> al instante y sin costo.</p>
      <div class="arco-grid">
        <div class="arco"><div class="letter" style="background:#8b5cf6">A</div><h3>Acceso</h3><p>Consulta exactamente qué datos tuyos guarda el juego.</p><button class="btn ghost" id="arco-a">${ic("eye")} Ver mis datos</button></div>
        <div class="arco"><div class="letter" style="background:#06b6d4">R</div><h3>Rectificación</h3><p>Corrige tu alias.</p>
          <input class="text" id="alias-edit" maxlength="24" value="${esc(S.alias)}" aria-label="Alias"><button class="btn ghost" id="arco-r">${ic("pencil")} Guardar cambio</button></div>
        <div class="arco"><div class="letter" style="background:#f43f5e">C</div><h3>Cancelación</h3><p>Elimina todos tus datos y tu progreso de este equipo. No se puede deshacer.</p><button class="btn danger" id="arco-c">${ic("trash-2")} Borrar mis datos</button></div>
        <div class="arco"><div class="letter" style="background:#f59e0b">O</div><h3>Oposición</h3><p>${S.saveEnabled ? "Puedes oponerte a que guardemos tu progreso. Seguirás jugando, pero todo se borrará al cerrar la página." : "Actualmente NO guardamos nada. Puedes volver a activar el guardado si lo deseas."}</p>
          <button class="btn ghost" id="arco-o">${ic(S.saveEnabled ? "ban" : "save")} ${S.saveEnabled ? "No guardar mis datos" : "Activar guardado"}</button></div>
      </div>
      <h2>${ic("file-text")} Aviso de privacidad</h2>
      <div class="card legal">${privacyHTML(true)}</div>
    </div>`;
  }
  function bindData() {
    $("#arco-a").onclick = () => modal(`<h2>Tus datos almacenados</h2>
      <p class="legal">${S.saveEnabled ? "Guardados en el <b>localStorage</b> de este navegador con la clave <code>" + STORE_KEY + "</code>. No se envían a ningún servidor." : "Modo sin guardar: estos datos solo existen en memoria mientras la página esté abierta."}</p>
      <pre class="data">${esc(JSON.stringify(S, null, 2))}</pre>`);
    $("#arco-r").onclick = () => { const v = $("#alias-edit").value.trim().slice(0, 24); if (!v) return toast("El alias no puede quedar vacío.", "triangle-alert"); S.alias = v; save(); toast("Alias actualizado.", "check"); render(); };
    $("#arco-c").onclick = () => confirmModal("¿Borrar todos tus datos?", "Se eliminará tu alias, tu progreso, tu XP y tu integridad de este equipo. Esta acción no se puede deshacer.", "Sí, borrar todo", () => {
      try { localStorage.removeItem(STORE_KEY); } catch (e) { /* nada */ }
      S = fresh(); view = "map"; render(); toast("Tus datos fueron eliminados.", "trash-2");
    }, true);
    $("#arco-o").onclick = () => {
      if (S.saveEnabled) { S.saveEnabled = false; try { localStorage.removeItem(STORE_KEY); } catch (e) { /* nada */ } toast("Listo: ya no guardamos tus datos.", "ban"); }
      else { S.saveEnabled = true; save(); toast("Guardado activado.", "save"); }
      render();
    };
  }
  function privacyHTML(inline) {
    return `${inline ? "" : "<h2>Aviso de privacidad</h2>"}
      <div class="legal">
      <p><b>Responsable:</b> el equipo desarrollador de «${esc(PROJECT.name)}» (${esc(PROJECT.team.join(", "))}), estudiantes de ${esc(PROJECT.subject)}, ${esc(PROJECT.group)}.</p>
      <h3>¿Qué datos recabamos?</h3>
      <ul><li>Un <b>alias</b> que tú eliges (te recomendamos no usar tu nombre real).</li>
      <li>Tu <b>progreso</b> en el juego: niveles completados, estrellas, XP, integridad y mejor racha.</li>
      <li>Tu preferencia de <b>sonido</b>.</li></ul>
      <p><b>No</b> recabamos datos personales sensibles, ni correo, teléfono, ubicación o fotografías.</p>
      <h3>¿Para qué los usamos?</h3>
      <p>Únicamente para mostrarte tu avance, personalizar el saludo y generar tu certificado de finalización.</p>
      <h3>¿Dónde se guardan? ¿Se comparten?</h3>
      <p>Solo en el almacenamiento local (<i>localStorage</i>) de este navegador. <b>No se envían por internet, no se comparten con terceros</b> y no usamos cookies de rastreo ni herramientas de analítica. No hay transferencias de datos.</p>
      <h3>Tus derechos ARCO</h3>
      <p>Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento de forma inmediata y gratuita desde la sección <b>«Mis datos (ARCO)»</b>. También puedes jugar sin guardar ningún dato.</p>
      <h3>Consentimiento y cambios</h3>
      <p>Al marcar la casilla de aceptación otorgas tu consentimiento. Cualquier cambio a este aviso se publicará en esta sección.</p>
      <p style="color:var(--muted);font-size:13px">Fundamento: Art. 16 de la Constitución Política de los Estados Unidos Mexicanos y Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20/03/2025). Última actualización: diciembre de ${PROJECT.year}.</p>
      </div>`;
  }

  /* ================= Acerca, licencias y créditos ================= */
  function aboutHTML() {
    return `<div class="page">
      <h1>${ic("info")} Acerca de ${esc(PROJECT.name)}</h1>
      <p class="lead">Juego educativo, proyecto final de <b>${esc(PROJECT.subject)}</b>. Docente: ${esc(PROJECT.teacher)}.</p>
      <div class="card"><h3>${ic("users")} Equipo desarrollador · ${esc(PROJECT.group)}</h3><p>${PROJECT.team.map(esc).join(" · ")}</p></div>

      <h2>${ic("gamepad-2")} Cómo se juega</h2>
      <div class="card legal"><ul>
        <li>La ruta tiene <b>4 unidades</b> (las del programa de la asignatura). Cada nivel se desbloquea al terminar el anterior.</li>
        <li><b>Lecciones:</b> tienes 3 vidas. Cada respuesta muestra una explicación y su <b>fundamento ético o legal</b>. Si fallas una pregunta, vuelve al final para que la repases.</li>
        <li><b>Casos prácticos:</b> situaciones reales de una empresa de TI. Tus decisiones cambian tu <b>integridad ética</b> y muestran sus consecuencias.</li>
        <li><b>Retos:</b> ${BOSS_Q} preguntas contra reloj (${BOSS_TIME} s). Más rapidez y rachas = más puntos. Necesitas ${BOSS_PASS} aciertos.</li>
        <li>Puedes jugar con el teclado: números para elegir y <b>Enter</b> para continuar.</li>
      </ul></div>

      <h2>${ic("scale")} Licencias de este proyecto</h2>
      <div class="card legal">
        <p><b>Código fuente:</b> licencia <b>MIT</b> (permisiva). Puedes usarlo, copiarlo y modificarlo, siempre que conserves el aviso de copyright y la licencia. Ver archivo <code>LICENSE</code>.</p>
        <p><b>Contenido educativo</b> (preguntas, casos y textos): licencia <b>Creative Commons Atribución-CompartirIgual 4.0 (CC BY-SA 4.0)</b>, una licencia <i>copyleft</i>: si lo adaptas, debes dar crédito y compartirlo con la misma licencia. Ver <code>LICENSE-CONTENIDO.md</code>.</p>
        <p>© ${PROJECT.year} ${esc(PROJECT.team.join(", "))}. Los derechos morales de los autores son irrenunciables (LFDA, Art. 19).</p>
        <p style="color:var(--muted);font-size:13px">Los textos legales citados (leyes, constitución, tratados) son documentos públicos. «${esc(PROJECT.company)}» y «NexoShop» son nombres ficticios; cualquier parecido con empresas reales es coincidencia.</p>
      </div>

      <h2>${ic("badge-check")} Créditos y atribuciones de terceros</h2>
      <div class="card" style="overflow-x:auto"><table class="credits">
        <tr><th>Recurso</th><th>Uso</th><th>Autor</th><th>Licencia</th></tr>
        <tr><td>Lucide Icons v0.469.0</td><td>Íconos de la interfaz</td><td>Lucide Contributors (basado en Feather, de Cole Bemis)</td><td>ISC · <code>vendor/LICENSE-lucide.txt</code></td></tr>
        <tr><td>canvas-confetti v1.9.3</td><td>Efecto de confeti</td><td>Kiril Vatev</td><td>ISC · <code>vendor/LICENSE-canvas-confetti.txt</code></td></tr>
        <tr><td>Tipografía Nunito</td><td>Fuente de todo el juego</td><td>The Nunito Project Authors</td><td>SIL Open Font License 1.1 · <code>vendor/fonts/OFL-nunito.txt</code></td></tr>
        <tr><td>Efectos de sonido</td><td>Retroalimentación auditiva</td><td>Generados por código propio (Web Audio API)</td><td>MIT (parte de este proyecto)</td></tr>
        <tr><td>Asistente de IA (Claude, de Anthropic)</td><td>Herramienta de apoyo y guía en el desarrollo del código y la redacción del contenido; el equipo dirigió el proyecto, definió los temas con base en el temario y revisó el contenido</td><td>—</td><td>Declaración de uso de IA</td></tr>
      </table></div>

      <h2>${ic("file-text")} Aviso de privacidad</h2>
      <div class="card"><p>Consulta cómo tratamos tus datos.</p><div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap"><button class="btn ghost" id="about-privacy">${ic("file-text")} Ver aviso de privacidad</button><button class="btn ghost" data-view="data">${ic("shield-check")} Ejercer mis derechos ARCO</button></div></div>

      <h2>${ic("graduation-cap")} Modo revisión (para el docente)</h2>
      <div class="card"><p>Desbloquea todos los niveles para revisar cualquier unidad sin jugar en orden.</p>
        <button class="btn ${S.unlockedAll ? "ok" : "ghost"}" id="unlock-all" style="margin-top:12px">${ic(S.unlockedAll ? "lock-open" : "lock")} ${S.unlockedAll ? "Modo revisión activado" : "Desbloquear todos los niveles"}</button></div>
    </div>`;
  }
  function bindAbout() {
    $("#about-privacy").onclick = () => modal(privacyHTML());
    $("#unlock-all").onclick = () => { S.unlockedAll = !S.unlockedAll; save(); toast(S.unlockedAll ? "Todos los niveles desbloqueados." : "Modo revisión desactivado.", S.unlockedAll ? "lock-open" : "lock"); render(); };
  }

  /* ================= Certificado ================= */
  function certHTML() {
    if (!allDone()) return `<div class="page"><h1>${ic("award")} Certificado</h1><p class="lead">Completa todos los niveles para obtener tu certificado.</p></div>`;
    const stars = Object.values(S.completed).reduce((a, c) => a + (c.stars || 0), 0);
    return `<div class="page">
      <div class="cert">
        <div style="font-size:13px;letter-spacing:.2em;font-weight:900;color:#7a809a">CERTIFICADO DE FINALIZACIÓN</div>
        <h1>${esc(PROJECT.name)}</h1>
        <p>Se otorga a</p>
        <div class="name">${esc(S.alias)}</div>
        <p>por completar la ruta del ingeniero responsable: las cuatro unidades de<br><b>${esc(PROJECT.subject)}</b>.</p>
        <div class="row">
          <div><small>Experiencia</small>${S.xp} XP</div>
          <div><small>Integridad ética</small>${S.integrity}/100 · ${integrityLabel(S.integrity)}</div>
          <div><small>Estrellas</small>${stars}</div>
        </div>
        <p style="margin-top:26px;font-size:13px">${fmtDate(S.finishedAt || new Date())}</p>
      </div>
      <div class="no-print" style="text-align:center;margin-top:20px"><button class="btn" id="print">${ic("printer")} Imprimir / Guardar PDF</button></div>
    </div>`;
  }

  /* ================= Teclado ================= */
  document.addEventListener("keydown", (e) => {
    if ($("#modal")) { if (e.key === "Escape") closeModal(); return; }
    if (!P || e.target.tagName === "INPUT") return;
    const k = e.key;
    if (/^[1-9]$/.test(k)) {
      const btn = $$(".opt")[+k - 1];
      if (btn && !btn.disabled) { btn.click(); e.preventDefault(); }
    } else if (k === "Enter") {
      const b = $("#check:not(:disabled)") || $("#next") || $("#go") || $("#prim") || $("#open") || $("#retry");
      if (b && document.activeElement !== b) { b.click(); e.preventDefault(); }
    } else if (k === "Escape") {
      const q = $("#quit"); if (q) q.click();
    }
  });

  render();
})();

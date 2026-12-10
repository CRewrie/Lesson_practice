"use strict";
/* AIDA2 theory trainer — active recall for the AIDA2 Freediver course.
   Typed gaps (typos tolerated), sequences to put in order, the manual's knowledge-review questions with a
   key-point checklist, scenarios with calculations, true/false with the reason, and a multiple-choice practice exam.
   Every card has a Leitner box: due and weak cards come first; a missed card returns in the same round. */

const app = document.getElementById("app");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const topicOf = id => TOPICS.find(t => t.id === id);

// ---------- state ----------
const KEY = "aida2.v1";
const state = Object.assign({ xp: 0, srs: {}, pref: { topics: [], mode: "mix", n: 15 }, best: 0, streak: 0, lastDay: "" }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
const dayShift = +(new URLSearchParams(location.search).get("day") || 0);
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + dayShift;
(function streak() { const d = today(); if (state.lastDay === d) return; state.streak = state.lastDay === d - 1 ? state.streak + 1 : 1; state.lastDay = d; save(); })();
const IV = [0, 1, 3, 7, 14, 30];
const srs = id => state.srs[id];
const isDue = id => srs(id) && srs(id).due <= today();
function grade(id, ok, clean) {
  const s = state.srs[id] || (state.srs[id] = { b: 0, due: today(), n: 0, ok: 0 }), wasDue = s.due <= today();
  s.n++;
  if (ok && clean) { s.ok++; if (wasDue) { s.b = Math.min(5, s.b + 1); s.due = today() + IV[s.b]; } }
  else if (ok) { s.b = Math.max(1, Math.min(s.b, 1)); s.due = today() + 1; }
  else { s.b = 0; s.due = today(); }
  save();
}
function addXP(n) { state.xp += n; save(); drawTop(); }
function drawTop() {
  const strong = ALL.filter(c => (srs(c.id)?.b || 0) >= 3).length;
  $("#xp").innerHTML = `<span title="Daily streak">🔥 <b>${state.streak}</b></span><span>🧠 <b>${strong}</b>/${ALL.length} strong</span><span><b>${state.xp}</b> XP</span>`;
}
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1900); }
function confetti(n = 40) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span"); s.className = "confetti"; s.textContent = ["🐬", "🫧", "🐠", "🌊", "⭐", "🤿"][i % 6];
    s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 1.6 + Math.random() * 1.8 + "s"; s.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(s); setTimeout(() => s.remove(), 4200);
  }
}

// ---------- cards ----------
const ALL = [...GAPS, ...TFS, ...ORDERS, ...EXPLAINS, ...SCENS, ...CALCS.map(c => ({ ...c, kind: "calc" }))];
const byId = Object.fromEntries(ALL.map(c => [c.id, c]));
const MODES = [
  { id: "mix", ico: "🎲", name: "Everything mixed", kinds: ["gap", "order", "scen", "calc", "explain", "tf"], note: "all exercise types" },
  { id: "gap", ico: "✏️", name: "Fill the gap", kinds: ["gap"], note: "type one word or number — typos are tolerated" },
  { id: "order", ico: "🔢", name: "Put in order", kinds: ["order"], note: "procedures and sequences: SAFE, BTT, duck dive, recovery …" },
  { id: "explain", ico: "💬", name: "Explain it", kinds: ["explain"], note: "the manual’s knowledge-review questions, with a key-point checklist" },
  { id: "scen", ico: "🧭", name: "Scenarios & numbers", kinds: ["scen", "calc"], note: "what is happening, what do you do — plus calculations" },
  { id: "tf", ico: "⚖️", name: "True or false?", kinds: ["tf"], note: "quick judgement, always with the reason" },
];
const inTopics = c => !state.pref.topics.length || state.pref.topics.includes(c.t);
function buildRound(dueOnly) {
  let pool;
  if (dueOnly) pool = ALL.filter(c => isDue(c.id));
  else {
    const kinds = MODES.find(m => m.id === state.pref.mode).kinds;
    pool = ALL.filter(c => kinds.includes(c.kind) && inTopics(c));
  }
  const rank = c => isDue(c.id) ? 0 : !srs(c.id) ? 1 : 2 + srs(c.id).b;
  let cards = shuffle(pool).sort((a, b) => rank(a) - rank(b));
  if (!dueOnly && state.pref.mode === "mix") {      // keep explain cards to about a fifth of a mixed round — they take longer
    const ex = cards.filter(c => c.kind === "explain").slice(0, Math.ceil(state.pref.n / 5));
    cards = cards.filter(c => c.kind !== "explain" || ex.includes(c));
  }
  return shuffle(cards.slice(0, dueOnly ? 30 : state.pref.n)).map(card => ({ card }));
}

// ---------- answer checking ----------
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30 };
function norm(s) {
  return String(s).toLowerCase().replace(/₂/g, "2").replace(/[’'`´]/g, "").replace(/[–—]/g, "-")
    .replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty)\b/g, w => NUMW[w])
    .replace(/(\d)\s*(?:-|to)\s*(\d)/g, "$1-$2").replace(/[^a-z0-9%.:\-\s/]/g, " ").replace(/\b(the|a|an)\b/g, " ").replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// returns "ok", "typo" or ""
function matchText(input, alts) {
  const g = norm(input); if (!g) return "";
  for (const alt of alts) {
    if (alt.startsWith("/")) { if (new RegExp(alt.slice(1, -1), "i").test(g)) return "ok"; continue; }
    const a = norm(alt);
    if (g === a) return "ok";
    if (a.length >= 3 && (" " + g + " ").includes(" " + a + " ") && g.length <= a.length + 18) return "ok";
  }
  for (const alt of alts) {
    if (alt.startsWith("/")) continue;
    const a = norm(alt), tol = a.length >= 9 ? 2 : a.length >= 5 ? 1 : 0;
    if (tol && !/\d/.test(a) && g.slice(0, 2) === a.slice(0, 2) && lev(g, a) <= tol) return "typo";   // same start: “diafragm” yes, “thermoreceptors” no
  }
  return "";
}
function parseNum(s) { const m = String(s).replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? +m[0] : NaN; }
function parseSec(s) {
  const t = String(s).toLowerCase().replace(",", ".");
  let m;
  if ((m = t.match(/(\d+)\s*:\s*(\d{1,2})/))) return +m[1] * 60 + +m[2];
  if ((m = t.match(/(\d+(?:\.\d+)?)\s*m(?:in)?\w*\s*(?:and\s*)?(\d+)\s*s/))) return +m[1] * 60 + +m[2];
  if ((m = t.match(/(\d+(?:\.\d+)?)\s*(s|sec)/))) return +m[1];
  if ((m = t.match(/(\d+(?:\.\d+)?)/))) return +m[1] * 60;     // a bare number = minutes
  return NaN;
}

// ---------- dashboard ----------
function dash() {
  const p = state.pref, chip = (on, attr, label) => `<button class="pchip ${on ? "on" : ""}" ${attr}>${label}</button>`;
  const due = ALL.filter(c => isDue(c.id)).length;
  const kinds = MODES.find(m => m.id === p.mode).kinds, n = ALL.filter(c => kinds.includes(c.kind) && inTopics(c)).length;
  app.innerHTML = `
    <h2>AIDA2 theory trainer</h2>
    <p class="sub">Everything in the AIDA2 Freediver manual (v2.2), practised by recalling it — not by rereading. Pick topics and an exercise, or let the review queue decide.</p>
    <div class="card stack">
      <div><div class="plabel"><b>Topics</b><span>tap to combine</span></div><div class="row">${chip(!p.topics.length, `data-topic=""`, "All")}${TOPICS.map(t => chip(p.topics.includes(t.id), `data-topic="${t.id}"`, `${t.ico} ${esc(t.name)}`)).join("")}</div></div>
      <div><div class="plabel"><b>Exercise</b><span>${esc(MODES.find(m => m.id === p.mode).note)}</span></div><div class="row">${MODES.map(m => chip(p.mode === m.id, `data-mode="${m.id}"`, `${m.ico} ${m.name}`)).join("")}</div></div>
      <div><div class="plabel"><b>Cards</b><span>${n} match</span></div><div class="row">${[10, 15, 25].map(k => chip(p.n === k, `data-n="${k}"`, k)).join("")}</div></div>
      <div class="row" style="justify-content:space-between"><a class="btn primary ${n ? "" : "off"}" href="#/round">Start round →</a>${due ? `<a class="btn" href="#/due">🔁 Review ${due} due card${due === 1 ? "" : "s"}</a>` : ""}</div>
    </div>
    <div class="path" style="margin-top:12px">
      <a class="tile" href="#/sim"><span class="ico">🎓</span><h4>AIDA2 exam simulation</h4><p>Like the real thing: 30 questions with diagrams and scenarios, 45 min, pass at 75 %. Or learn mode with explanations. ${(state.sims || []).length ? `Last: ${state.sims[state.sims.length - 1].pct}%` : ""}</p></a>
      <a class="tile" href="#/learn"><span class="ico">📖</span><h4>Learn mode</h4><p>Exam-style questions without a timer — the explanation comes right after each answer.</p></a>
      <a class="tile" href="#/exam"><span class="ico">📝</span><h4>Quick quiz</h4><p>30 multiple-choice questions from your cards across all chapters, marked at the end. ${state.best ? `Best: ${state.best}%` : ""}</p></a>
      <a class="tile" href="#/figs"><span class="ico">📐</span><h4>Diagrams</h4><p>Pressure, the ear, the breathing cycle, O₂ and CO₂, buddy position, rescue — each explained.</p></a>
      <a class="tile" href="#/numbers"><span class="ico">🔢</span><h4>Key numbers</h4><p>All the numbers and limits on one sheet — cover, recall, reveal.</p></a>
    </div>
    <h3>Your progress by chapter</h3>
    <div class="topic-grid">${TOPICS.map(t => { const cs = ALL.filter(c => c.t === t.id), strong = cs.filter(c => (srs(c.id)?.b || 0) >= 3).length, seen = cs.filter(c => srs(c.id)).length;
      return `<button class="topic-cell" data-go="${t.id}"><span class="e">${t.ico}</span><span class="tn">${esc(t.name)}<br><span class="small muted">ch. ${t.ch} · ${seen}/${cs.length} seen</span></span><span class="tbar"><span style="width:${cs.length ? strong / cs.length * 100 : 0}%"></span></span></button>`; }).join("")}</div>
    <p class="small muted" style="margin-top:16px">A card counts as strong after three correct answers on separate days. Tap a chapter to train only that chapter. Progress is saved in this browser.
      <button class="back" id="reset">Reset progress</button></p>`;
  $$(".pchip").forEach(c => c.onclick = () => {
    const d = c.dataset;
    if ("topic" in d) p.topics = !d.topic ? [] : p.topics.includes(d.topic) ? p.topics.filter(x => x !== d.topic) : [...p.topics, d.topic];
    if (d.mode) p.mode = d.mode; if (d.n) p.n = +d.n;
    save(); dash();
  });
  $$("[data-go]").forEach(b => b.onclick = () => { p.topics = [b.dataset.go]; save(); location.hash = "#/round"; });
  $("#reset").onclick = () => { if (confirm("Delete all AIDA2 trainer progress?")) { localStorage.removeItem(KEY); location.reload(); } };
}

// ---------- a round ----------
function round(dueOnly) {
  const queue = buildRound(dueOnly);
  if (!queue.length) { app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="result-big">∅</div><p>Nothing to practise with this choice.</p><a class="btn primary" href="#/">Back</a></div>`; return; }
  let i = 0, first = 0, answered = 0; const missed = new Set();
  const show = () => {
    if (i >= queue.length) return finish();
    const q = queue[i], c = q.card, t = topicOf(c.t);
    const head = `${back}<div class="plabel"><span>${dueOnly ? "🔁 Review" : MODES.find(m => m.id === state.pref.mode).ico + " Round"}${q.retry ? " · again" : ""} · ${i + 1} / ${queue.length}</span><span>✓ ${first}</span></div><div class="progress"><div style="width:${i / queue.length * 100}%"></div></div>
      <div class="row" style="justify-content:space-between;margin:8px 0 0"><span class="badge">${t.ico} ${esc(t.name)}</span><span class="small muted">manual ${esc(c.ref)}</span></div>`;
    const done = (ok, clean) => {
      if (!q.retry) { answered++; grade(c.id, ok, clean); if (ok && clean) first++; else missed.add(c.t); }
      if (ok) addXP(c.kind === "explain" || c.kind === "order" ? 10 : 5);
      else queue.splice(Math.min(queue.length, i + 4), 0, { card: c, retry: true });
      i++; show();
    };
    ({ gap: askGap, tf: askTF, order: askOrder, explain: askExplain, scen: askScen, calc: askCalc })[c.kind](c, head, done);
  };
  const finish = () => {
    const pct = answered ? Math.round(first / answered * 100) : 100, due = ALL.filter(c => isDue(c.id)).length;
    app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="result-big">${pct >= 90 ? "🐬" : "🤿"} ${first}/${answered}</div><p>right on the first try (${pct}%).</p>
      ${missed.size ? `<p class="small">Worth another look: ${[...missed].map(t => `<b>${esc(topicOf(t).name)}</b> (manual ch. ${topicOf(t).ch})`).join(" · ")}</p>` : ""}
      <div class="row" style="justify-content:center"><button class="btn primary" onclick="route()">Another round</button>${due ? `<a class="btn" href="#/due">🔁 ${due} due</a>` : ""}<a class="btn" href="#/">Change topics</a></div></div>`;
    if (pct >= 90 && answered >= 5) confetti();
  };
  show();
}
const back = `<button class="back" onclick="location.hash='#/'">← Dashboard</button>`;
let keyHandler = null;
document.addEventListener("keydown", e => { if (e.target.matches("input, textarea, button, a")) return; keyHandler && keyHandler(e); });

// shared: check button, feedback, automatic next on a clean answer
function feedback({ ok, typo, answer, why, override, done, auto = true }) {
  const fb = $("#fb"), go = $("#go");
  let fired = false; const fire = (a, b) => { if (fired) return; fired = true; clearTimeout(timer); done(a, b); };
  let timer = null;
  if (ok) {
    fb.innerHTML = `<div class="fb ok"><div class="h">${typo ? "Correct — watch the spelling" : "Correct ✓"}</div>${answer ? `<div><b>${answer}</b></div>` : ""}${why ? `<div class="small" style="margin-top:4px">💡 ${why}</div>` : ""}</div>`;
    go.textContent = "Next →"; go.style.display = ""; go.onclick = () => fire(true, true); go.focus();
    if (auto && !why && !typo) timer = setTimeout(() => fire(true, true), 1100);   // with an explanation, wait so it can be read
  } else {
    fb.innerHTML = `<div class="fb no"><div class="h">Not quite — the answer:</div><div><b>${answer}</b></div>${why ? `<div class="small" style="margin-top:4px">💡 ${why}</div>` : ""}</div>
      <div class="row" style="justify-content:space-between;margin-top:10px">${override ? `<button class="btn" id="mine">✓ Mine means the same</button>` : "<span></span>"}<button class="btn primary" id="nx">Next →</button></div>`;
    go.style.display = "none"; $("#nx").onclick = () => fire(false, false); $("#nx").focus();
    if (override) $("#mine").onclick = () => fire(true, false);
  }
}
function typedCard(c, head, done, { html, placeholder, check, answer, why, override = true, inline = false }) {
  keyHandler = null; app._card = c;
  app.innerHTML = `${head}<div class="card stack">${html}
    ${inline ? "" : `<input class="type-in en" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder || "type your answer")}">`}
    <div class="row" style="justify-content:flex-end"><button class="btn primary" id="go">Check</button></div><div id="fb"></div></div>`;
  const inp = $("#in"); inp.focus();
  let open = true;
  const run = () => {
    if (!open || !inp.value.trim()) return; open = false; inp.disabled = true;
    const r = check(inp.value.trim()); inp.classList.add(r ? "ok" : "no");
    feedback({ ok: !!r, typo: r === "typo", answer: answer(), why, override, done });
  };
  $("#go").onclick = run; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); run(); } };
}

function askGap(c, head, done) {
  const [pre, post] = c.q.split("___");
  typedCard(c, head, done, { inline: true,
    html: `<div class="q en gap-q">${esc(pre)}<input class="gp-in en" id="in" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(post)}</div>`,
    check: v => matchText(v, c.a), answer: () => esc(c.q.replace("___", c.a[0])), why: esc(c.why || "") });
}
function askScen(c, head, done) {
  typedCard(c, head, done, { html: `<div class="q en scen-q">🧭 ${esc(c.q)}</div>`, placeholder: "short answer", check: v => matchText(v, c.a), answer: () => esc(c.model), why: "" });
}
function askCalc(c, head, done) {
  const x = c.make();
  typedCard(c, head, done, { html: `<div class="q en scen-q">🧮 ${esc(x.q)}</div>`, placeholder: x.sec ? "m:ss" : x.unit ? `number (${x.unit})` : "your answer",
    check: v => {
      if (x.alt && matchText(v, x.alt)) return "ok";
      if (x.sec) return Math.abs(parseSec(v) - x.sec) <= 2 ? "ok" : "";
      const n = parseNum(v); return Math.abs(n - x.num) <= Math.max(0.01, Math.abs(x.num) * 0.02) ? "ok" : "";
    }, answer: () => esc(x.model), why: "", override: false });
}
function askTF(c, head, done) {
  keyHandler = null; app._card = c;
  app.innerHTML = `${head}<div class="card stack"><div class="q en scen-q">${esc(c.s)}</div>
    <div class="opts two"><button class="opt" data-v="1"><span class="key">T</span>True</button><button class="opt" data-v="0"><span class="key">F</span>False</button></div>
    <button class="btn primary" id="go" style="display:none">Next →</button><div id="fb"></div></div>`;
  let open = true;
  const choose = v => {
    if (!open) return; open = false;
    const ok = v === c.v;
    $$(".opt").forEach(b => { b.disabled = true; if ((b.dataset.v === "1") === c.v) b.classList.add("right"); else if (!ok) b.classList.add("wrong"); });
    feedback({ ok, answer: c.v ? "True" : "False", why: esc(c.why), override: false, done });
  };
  $$(".opt").forEach(b => b.onclick = () => choose(b.dataset.v === "1"));
  keyHandler = e => { const k = e.key.toLowerCase(); if (k === "t" || k === "1") choose(true); if (k === "f" || k === "2") choose(false); };
}
function askOrder(c, head, done) {
  keyHandler = null; app._card = c;
  const items = shuffle(c.items.map((t, k) => ({ t, k }))), placed = [];
  app.innerHTML = `${head}<div class="card stack"><div class="q en scen-q">🔢 Put in order: <b>${esc(c.q)}</b></div>
    <ol class="order-list" id="placed"></ol><div class="order-bank" id="bank"></div>
    <div class="row" style="justify-content:space-between"><button class="btn" id="undo">↶ Undo</button><button class="btn primary" id="go" style="display:none">Check</button></div><div id="fb"></div></div>`;
  let open = true;
  const draw = () => {
    $("#placed").innerHTML = placed.map(x => `<li>${esc(x.t)}</li>`).join("") || `<li class="muted" style="list-style:none">Tap the steps below in the right order.</li>`;
    $("#bank").innerHTML = items.filter(x => !placed.includes(x)).map(x => `<button class="obtn" data-k="${x.k}">${esc(x.t)}</button>`).join("");
    $$("#bank .obtn").forEach(b => b.onclick = () => { if (!open) return; placed.push(items.find(x => x.k === +b.dataset.k)); draw(); if (placed.length === items.length) check(); });
  };
  const check = () => {
    open = false; $("#undo").style.display = "none";
    const ok = placed.every((x, k) => x.k === k);
    $("#placed").innerHTML = placed.map((x, k) => `<li class="${x.k === k ? "ok" : "no"}">${esc(x.t)}${x.k === k ? "" : ` <span class="small">→ step ${x.k + 1}</span>`}</li>`).join("");
    feedback({ ok, answer: ok ? "" : `<ol style="margin:4px 0 0;padding-left:20px">${c.items.map(t => `<li>${esc(t)}</li>`).join("")}</ol>`, why: "", override: false, done, auto: false });
  };
  $("#undo").onclick = () => { if (open && placed.length) { placed.pop(); draw(); } };
  draw();
}
function askExplain(c, head, done) {
  keyHandler = null; app._card = c;
  app.innerHTML = `${head}<div class="card stack"><div class="q en scen-q">💬 ${esc(c.q)}</div>
    <textarea class="type-in en" id="in" rows="4" placeholder="Answer in your own words (keywords are enough) — or answer out loud and press Show answer."></textarea>
    <div class="row" style="justify-content:flex-end"><button class="btn primary" id="go">Show answer</button></div><div id="fb"></div></div>`;
  const inp = $("#in"); inp.focus();
  $("#go").onclick = () => {
    const v = inp.value.toLowerCase().replace(/₂/g, "2"); inp.disabled = true; $("#go").style.display = "none";
    const ticks = c.points.map(([, re]) => v.length > 0 && new RegExp(re, "i").test(v));
    $("#fb").innerHTML = `<div class="fb"><div class="h">Model answer</div><div>${esc(c.model)}</div>
      <div class="small muted" style="margin:10px 0 4px">Which key points did you have? ${v ? "(pre-ticked from your text — correct the ticks honestly)" : "(tick honestly)"}</div>
      ${c.points.map(([label], k) => `<label class="kp"><input type="checkbox" data-k="${k}" ${ticks[k] ? "checked" : ""}> ${esc(label)}</label>`).join("")}</div>
      <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn primary" id="nx">Done →</button></div>`;
    $("#nx").onclick = () => {
      const got = $$(".kp input").filter(x => x.checked).length, all = got === c.points.length;
      if (!all) toast(`${got}/${c.points.length} key points — this one comes back soon`);
      done(all, all);
    };
  };
}

// ---------- practice exam ----------
function exam() {
  const gaps = shuffle(GAPS.filter(g => g.mc && g.mc.length >= 3)), tfs = shuffle(TFS);
  // spread over the chapters: pick round-robin by topic
  const byT = {}; for (const g of gaps) (byT[g.t] = byT[g.t] || []).push(g);
  const qs = []; let k = 0;
  while (qs.length < 22 && Object.values(byT).some(a => a.length)) { const t = TOPICS[k++ % TOPICS.length].id; if (byT[t]?.length) qs.push(byT[t].pop()); }
  qs.push(...tfs.slice(0, 8));
  const items = shuffle(qs).map(c => c.kind === "gap" ? { c, q: c.q.replace("___", "_____"), opts: shuffle([c.a[0], ...c.mc.slice(0, 3)]), right: c.a[0] } : { c, q: c.s, opts: ["True", "False"], right: c.v ? "True" : "False" });
  const answers = Array(items.length).fill(null), t0 = Date.now();
  let i = 0;
  const show = () => {
    const it = items[i];
    app.innerHTML = `${back}<div class="plabel"><span>📝 Practice exam · ${i + 1} / ${items.length}</span><span>${answers.filter(a => a !== null).length} answered</span></div><div class="progress"><div style="width:${i / items.length * 100}%"></div></div>
      <div class="card stack" style="margin-top:10px"><div class="q en scen-q">${esc(it.q)}</div>
      <div class="opts">${it.opts.map((o, k) => `<button class="opt ${answers[i] === o ? "picked" : ""}" data-o="${esc(o)}"><span class="key">${String.fromCharCode(65 + k)}</span>${esc(o)}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between"><button class="btn" id="prev" ${i ? "" : "disabled"}>← Back</button><button class="btn primary" id="next">${i === items.length - 1 ? "Finish exam" : "Next →"}</button></div></div>`;
    $$(".opt").forEach(b => b.onclick = () => { answers[i] = b.dataset.o; $$(".opt").forEach(x => x.classList.toggle("picked", x === b)); setTimeout(() => { if (i < items.length - 1) { i++; show(); } }, 250); });
    $("#prev").onclick = () => { i--; show(); };
    $("#next").onclick = () => { if (i < items.length - 1) { i++; show(); } else finish(); };
    keyHandler = e => { const k = e.key.toUpperCase().charCodeAt(0) - 65; const b = $$(".opt")[k]; if (b && e.key.length === 1) b.click(); };
  };
  const finish = () => {
    const open = answers.filter(a => a === null).length;
    if (open && !confirm(`${open} question${open === 1 ? " is" : "s are"} unanswered. Finish anyway?`)) return;
    const right = items.filter((it, k) => answers[k] === it.right).length, pct = Math.round(right / items.length * 100), mins = Math.round((Date.now() - t0) / 60000);
    items.forEach((it, k) => grade(it.c.id, answers[k] === it.right, true));
    state.best = Math.max(state.best || 0, pct); save(); addXP(right * 3);
    const wrong = items.map((it, k) => ({ it, a: answers[k] })).filter(x => x.a !== x.it.right);
    app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="result-big">${pct >= 80 ? "🐬" : "🤿"} ${pct}%</div>
      <p>${right} of ${items.length} correct in about ${mins} min. ${pct >= 80 ? "Above the 80 % target — well done." : "Target: 80 %. Practise the topics below, then try again."}</p>
      <p class="small muted">This is practice in the style of a written test, built from the manual. The format and pass mark of your actual AIDA2 exam may differ — ask your instructor.</p>
      <div class="row" style="justify-content:center"><button class="btn primary" onclick="route()">New exam</button><a class="btn" href="#/">Dashboard</a></div></div>
      ${wrong.length ? `<h3>Review your mistakes</h3><div class="stack">${wrong.map(({ it, a }) => `<div class="card"><div class="small muted">${topicOf(it.c.t).ico} ${esc(topicOf(it.c.t).name)} · manual ${esc(it.c.ref)}</div>
        <div style="margin:4px 0">${esc(it.q)}</div><div class="small">Your answer: <span style="color:var(--bad)">${esc(a ?? "—")}</span> · Correct: <b style="color:var(--good)">${esc(it.right)}</b></div>${it.c.why ? `<div class="small muted">💡 ${esc(it.c.why)}</div>` : ""}</div>`).join("")}</div>` : ""}`;
    if (pct >= 80) confetti(70);
  };
  show();
}

// ---------- key numbers ----------
function numbers() {
  app.innerHTML = `${back}<h2>🔢 Key numbers</h2><p class="sub">Cover the right side, say the number, then tap to check. Retrieval beats rereading.</p>
    <div class="row" style="margin-bottom:10px"><button class="btn" id="all">Reveal all</button><button class="btn" id="hide">Hide all</button></div>
    <div class="card"><table class="t numtab">${NUMBERS.map(([k, v], i) => `<tr><td>${esc(k)}</td><td><button class="reveal" data-i="${i}"><span class="v">${esc(v)}</span><span class="cover">tap to reveal</span></button></td></tr>`).join("")}</table></div>`;
  $$(".reveal").forEach(b => b.onclick = () => b.classList.toggle("open"));
  $("#all").onclick = () => $$(".reveal").forEach(b => b.classList.add("open"));
  $("#hide").onclick = () => $$(".reveal").forEach(b => b.classList.remove("open"));
}

// ---------- router ----------
function route() {
  keyHandler = null;
  const r = location.hash.replace(/^#\/?/, "");
  ({ round: () => round(false), due: () => round(true), exam, numbers, sim: simIntro, learn: simLearn, figs: figsPage }[r] || dash)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
drawTop(); route();

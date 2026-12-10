"use strict";
/* AIDA2 exam simulation: 30 single-best-answer questions from bank.js, drawn by a chapter blueprint with a guaranteed
   share of diagram and scenario questions. Exam mode: 45-minute timer, flag & review, no feedback until submission,
   pass mark 75 % (the pass mark AIDA states for its theory exams; question count and time limit are practice choices).
   Learn mode: no timer, the explanation (and diagram) right after every answer. */

// how many questions per chapter (30 in total — safety weighs most)
const BLUEPRINT = { aida: 2, phys: 4, breath: 3, eq: 4, tech: 3, hyp: 3, buddy: 3, rescue: 3, risk: 2, gear: 1, disc: 1, green: 1 };
const SIM = { minutes: 45, pass: 75, minFig: 5, minScen: 5 };
const isScen = q => q.q.length > 110;

function simDraw() {
  let best = null;
  for (let tries = 0; tries < 60; tries++) {
    const qs = [];
    for (const [t, n] of Object.entries(BLUEPRINT)) qs.push(...shuffle(EXAMQ.filter(q => q.t === t)).slice(0, n));
    const f = qs.filter(q => q.fig).length, s = qs.filter(q => !q.fig && isScen(q)).length;
    best = qs; if (f >= SIM.minFig && s >= SIM.minScen) break;
  }
  // letter/number answers (“which label…”) keep their natural order; everything else is shuffled
  return shuffle(best).map(q => { const o = [q.a, ...q.w]; return { q, opts: o.every(x => /^[A-E1-9](\s|$)/.test(x)) ? o.sort() : shuffle(o) }; });
}

// explanation block: diagram (if any), explanation, manual reference
const whyHTML = (q, withFig = true) => `${withFig && q.fig ? fig(q.fig) + `<details class="small muted" style="margin:-2px 0 8px"><summary>About this diagram</summary>${FIGS[q.fig.split("?")[0]].caption}</details>` : ""}<div class="why-box">${q.why.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}<p class="small muted">Manual section ${esc(q.ref)}</p></div>`;

function simIntro() {
  const hist = state.sims || [];
  app.innerHTML = `${back}<h2>🎓 AIDA2 exam simulation</h2>
    <div class="card stack">
      <p style="margin:0">Conditions like a certification exam:</p>
      <ul style="margin:0;padding-left:20px;line-height:1.8">
        <li><b>30 questions</b>, one best answer each (A–D), from all chapters — safety weighs most</li>
        <li>Short questions, <b>diagrams</b> to read and <b>longer scenarios</b> — at least ${SIM.minFig} of each kind</li>
        <li><b>${SIM.minutes} minutes</b>; when time is up, the exam is submitted</li>
        <li>You can <b>flag</b> questions and jump back with the question grid</li>
        <li>No feedback until you submit — then a full review with explanations</li>
        <li><b>Pass mark: ${SIM.pass} %</b> (23 of 30)</li>
      </ul>
      <p class="small muted" style="margin:0">The 75 % pass mark is what AIDA states for its theory exams. The number of questions, the time limit and the wording are my simulation, based on the AIDA2 manual v2.2 — your instructor sets the real exam. ${EXAMQ.length} questions in the pool.</p>
      <div class="row"><button class="btn primary" id="start">Start the exam</button><button class="btn" id="learn">📖 Learn mode</button><a class="btn" href="#/figs">📐 Diagrams</a></div>
      <p class="small muted" style="margin:0"><b>Learn mode:</b> the same kind of questions without a timer — after every answer you see the explanation and the diagram straight away.</p>
    </div>
    ${hist.length ? `<h3>Your attempts</h3><div class="card"><table class="t">${hist.slice(-8).reverse().map(h => `<tr><td>${esc(h.date)}</td><td><b>${h.pct} %</b></td><td>${h.pct >= SIM.pass ? `<span style="color:var(--good)">PASS</span>` : `<span style="color:var(--bad)">FAIL</span>`}</td><td class="small muted">${h.min} min</td></tr>`).join("")}</table></div>` : ""}`;
  $("#start").onclick = simRun;
  $("#learn").onclick = simLearn;
}

function simRun() {
  const items = simDraw();
  const ans = Array(items.length).fill(null), flag = Array(items.length).fill(false), t0 = Date.now(), end = t0 + SIM.minutes * 60000;
  let i = 0, over = false;
  const left = () => Math.max(0, end - Date.now()), clock = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;
  const tick = setInterval(() => {
    const el = $("#clock"); if (!el) { clearInterval(tick); return; }
    el.textContent = clock(left()); el.classList.toggle("low", left() < 5 * 60000);
    if (left() <= 0 && !over) { over = true; clearInterval(tick); toast("Time is up — the exam is submitted"); submit(); }
  }, 500);
  const show = () => {
    const it = items[i];
    app.innerHTML = `<div class="sim-bar"><span>Question <b>${i + 1}</b> / ${items.length}</span><span class="clock ${left() < 5 * 60000 ? "low" : ""}" id="clock">${clock(left())}</span><button class="btn" id="flag">${flag[i] ? "🚩 Flagged" : "⚑ Flag"}</button></div>
      <div class="card stack">${it.q.fig ? fig(it.q.fig) : ""}<div class="q en scen-q">${esc(it.q.q)}</div>
        <div class="opts">${it.opts.map((o, k) => `<button class="opt ${ans[i] === o ? "picked" : ""}" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div>
        <div class="row" style="justify-content:space-between"><button class="btn" id="prev" ${i ? "" : "disabled"}>← Previous</button><button class="btn primary" id="next">${i === items.length - 1 ? "Review & submit" : "Next →"}</button></div></div>
      <div class="sim-grid">${items.map((_, k) => `<button class="sg ${ans[k] !== null ? "done" : ""} ${flag[k] ? "flag" : ""} ${k === i ? "cur" : ""}" data-go="${k}">${k + 1}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span class="small muted">${ans.filter(a => a !== null).length} answered · ${flag.filter(Boolean).length} flagged</span><button class="btn" id="submit">Submit exam</button></div>`;
    $$(".opt").forEach(b => b.onclick = () => { ans[i] = it.opts[+b.dataset.k]; show(); });
    $("#flag").onclick = () => { flag[i] = !flag[i]; show(); };
    $("#prev").onclick = () => { i--; show(); };
    $("#next").onclick = () => { if (i < items.length - 1) { i++; show(); window.scrollTo(0, 0); } else review(); };
    $$("[data-go]").forEach(b => b.onclick = () => { i = +b.dataset.go; show(); });
    $("#submit").onclick = review;
    keyHandler = e => { const k = "abcd".indexOf(e.key.toLowerCase()); if (k >= 0 && it.opts[k]) { ans[i] = it.opts[k]; show(); } if (e.key === "ArrowRight" && i < items.length - 1) { i++; show(); } if (e.key === "ArrowLeft" && i > 0) { i--; show(); } };
  };
  const review = () => {
    const open = ans.filter(a => a === null).length, fl = flag.filter(Boolean).length;
    if ((open || fl) && !confirm(`${open ? `${open} unanswered` : ""}${open && fl ? " and " : ""}${fl ? `${fl} flagged` : ""} question${open + fl === 1 ? "" : "s"}. Submit anyway?`)) return;
    submit();
  };
  const submit = () => {
    clearInterval(tick); keyHandler = null;
    const right = items.filter((it, k) => ans[k] === it.q.a).length, pct = Math.round(right / items.length * 100), min = Math.max(1, Math.round((Date.now() - t0) / 60000)), pass = pct >= SIM.pass;
    state.sims = [...(state.sims || []), { date: new Date().toLocaleDateString(), pct, min }]; save(); addXP(right * 3);
    const byT = {}; items.forEach((it, k) => { const b = byT[it.q.t] || (byT[it.q.t] = { n: 0, ok: 0 }); b.n++; if (ans[k] === it.q.a) b.ok++; });
    const weak = Object.entries(byT).filter(([, b]) => b.ok < b.n).map(([t]) => t);
    const row = (it, k) => { const ok = ans[k] === it.q.a, t = topicOf(it.q.t);
      return `<div class="card sim-rev ${ok ? "ok" : "no"}"><div class="small muted">${k + 1} · ${t.ico} ${esc(t.name)}</div><div style="margin:4px 0 8px"><b>${esc(it.q.q)}</b></div>
        ${ok ? `<div class="small" style="color:var(--good);margin-bottom:8px">✓ ${esc(it.q.a)}</div>` : `<div class="small">Your answer: <span style="color:var(--bad)">${esc(ans[k] ?? "— none —")}</span></div><div class="small" style="color:var(--good);margin-bottom:8px">Correct: ${esc(it.q.a)}</div>`}
        ${whyHTML(it.q)}</div>`; };
    app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="sim-result ${pass ? "pass" : "fail"}">${pass ? "PASS" : "FAIL"}</div>
      <div class="result-big">${pct} %</div><p>${right} of ${items.length} correct · ${min} min · pass mark ${SIM.pass} %</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="again">New exam</button>${weak.length ? `<button class="btn" id="practise">Practise weak chapters →</button>` : ""}<a class="btn" href="#/">Dashboard</a></div></div>
      <h3>By chapter</h3><div class="card"><table class="t">${Object.entries(byT).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, b]) => `<tr><td>${topicOf(t).ico} ${esc(topicOf(t).name)}</td><td style="width:40%"><span class="tbar" style="display:block;height:8px;background:var(--line);border-radius:4px;overflow:hidden"><span style="display:block;height:100%;width:${b.ok / b.n * 100}%;background:${b.ok === b.n ? "var(--good)" : "var(--warn)"}"></span></span></td><td>${b.ok}/${b.n}</td></tr>`).join("")}</table></div>
      <h3>Review</h3><div class="row" style="margin-bottom:8px"><button class="pchip on" id="fw">Mistakes only</button><button class="pchip" id="fa">All questions</button></div><div class="stack" id="rev"></div>`;
    const draw = all => { $("#rev").innerHTML = items.map((it, k) => (all || ans[k] !== it.q.a) ? row(it, k) : "").join("") || `<p class="muted">No mistakes — excellent.</p>`; $("#fw").classList.toggle("on", !all); $("#fa").classList.toggle("on", all); };
    draw(false); $("#fw").onclick = () => draw(false); $("#fa").onclick = () => draw(true);
    $("#again").onclick = simIntro;
    if (weak.length) $("#practise").onclick = () => { state.pref.topics = weak; state.pref.mode = "mix"; save(); location.hash = "#/round"; };
    if (pass) confetti(80);
    window.scrollTo(0, 0);
  };
  show();
}

// learn mode: one question at a time, explanation right after the answer
function simLearn() {
  const items = simDraw(); let i = 0, right = 0;
  const show = () => {
    if (i >= items.length) {
      addXP(right * 2);
      app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="result-big">${right} / ${items.length}</div><p>Learn mode finished. Ready for the timed exam?</p>
        <div class="row" style="justify-content:center"><button class="btn primary" id="exam">Start the exam</button><button class="btn" id="more">More learning</button><a class="btn" href="#/">Dashboard</a></div></div>`;
      $("#exam").onclick = simRun; $("#more").onclick = simLearn; return;
    }
    const it = items[i], t = topicOf(it.q.t);
    app.innerHTML = `${back}<div class="plabel"><span>📖 Learn mode · ${i + 1} / ${items.length} · ${t.ico} ${esc(t.name)}</span><span>${right} correct</span></div><div class="progress"><div style="width:${i / items.length * 100}%"></div></div>
      <div class="card stack">${it.q.fig ? fig(it.q.fig) : ""}<div class="q en scen-q">${esc(it.q.q)}</div>
        <div class="opts">${it.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div><div id="fb"></div></div>`;
    let done = false;
    const pick = k => {
      if (done) return; done = true;
      const ok = it.opts[k] === it.q.a; if (ok) right++;
      $$(".opt").forEach((b, j) => { b.disabled = true; if (it.opts[j] === it.q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
      $("#fb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}" style="margin-bottom:10px"><div class="h">${ok ? "Correct ✓" : "Not quite — the answer:"}</div>${ok ? "" : `<div><b>${esc(it.q.a)}</b></div>`}</div>${it.q.fig ? `<details class="small muted" style="margin:0 0 8px"><summary>About this diagram</summary>${FIGS[it.q.fig.split("?")[0]].caption}</details>` : ""}${whyHTML(it.q, false)}
        <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" id="nx">${i === items.length - 1 ? "Finish" : "Next →"}</button></div>`;
      $("#nx").onclick = () => { i++; show(); window.scrollTo(0, 0); }; $("#nx").focus();
      keyHandler = e => { if (e.key === "Enter") { i++; show(); window.scrollTo(0, 0); } };
    };
    $$(".opt").forEach(b => b.onclick = () => pick(+b.dataset.k));
    keyHandler = e => { const k = "abcd".indexOf(e.key.toLowerCase()); if (k >= 0 && it.opts[k]) pick(k); };
  };
  show();
}

// all diagrams with their explanations
function figsPage() {
  app.innerHTML = `${back}<h2>📐 Diagrams</h2><p class="sub">The key ideas of the AIDA2 theory as pictures — each with the explanation you need for the exam.</p>
    <div class="stack figs-page">${Object.keys(FIGS).map(k => `<div class="card"><h3 style="margin-top:0">${esc(FIGS[k].title)}</h3>${fig(k, { caption: true })}</div>`).join("")}</div>`;
}

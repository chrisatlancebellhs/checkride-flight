"use strict";
(() => {
/* ============================================================
   CHECKRIDE FLIGHT: game code. Questions are in questions.js.
   ============================================================ */
const app = document.getElementById("app");
const scene = document.getElementById("scene");
const KEY = "checkride-flight-v1";
const LEVEL = { pic: 1, sort: 1, dial: 2, gonogo: 3, oral: 4 };
const GAPS = [0, 1, 3, 7, 16, 35];     // days until a fact comes back
const MAX_LEN = 8;                      // most challenges in one flight

if (!window.CONTENT) {
  app.innerHTML = '<h1 class="q">The questions file has a typo.</h1><p class="landed-line">Undo your last edit to questions.js, then reopen the app. Your progress is safe.</p>';
  return;
}

/* ---------- index the content ---------- */
const FACTS = {}, ITEMS = {}, POOL = {};
for (const f of window.CONTENT.facts) {
  FACTS[f.id] = f;
  for (const it of f.items) {
    it.fact = f.id;
    it.level = it.level || LEVEL[it.type];
    ITEMS[it.id] = it;
    (POOL[it.type] = POOL[it.type] || []).push(it);
  }
}

/* ---------- saved state: written to the phone after every tap ---------- */
const fresh = () => ({ v: 1, screen: "home", flights: 0, facts: {}, got: {}, used: {}, flags: [], flight: null });
function valid(s) { return !!s && s.v === 1 && typeof s.facts === "object" && !!s.facts && Array.isArray(s.flags) && typeof s.got === "object" && !!s.got && typeof s.used === "object" && !!s.used; }
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (valid(s)) return Object.assign(fresh(), s); } catch (e) {}
  return fresh();
}
let S = load();
let saveFailed = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; }
  catch (e) { saveFailed = true; }
}
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const rec = id => S.facts[id] || { lv: 0, step: 0, due: 0, seen: false, back: false, days: [] };
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

/* ---------- learning rules ---------- */
const ready = it => !it.needs || it.needs.every(n => S.got[n]);
/* the lowest level this fact still has to pass, using only levels it has questions for */
function nextLevel(f, lv) {
  let n = 4;
  for (const it of FACTS[f].items) if (it.level > lv && it.level < n) n = it.level;
  return n;
}
const mastered = id => rec(id).days.length >= 2;

function record(factId, item, result) {        // result: ok | kinda | miss
  const F = S.flight, r = S.facts[factId] = Object.assign({}, rec(factId), { seen: true });
  if (result === "ok") {
    S.got[item.id] = (S.got[item.id] || 0) + 1;
    const next = nextLevel(factId, r.lv);
    if (item.level === 4 && next === 4 && !r.days.includes(today())) r.days = r.days.concat(today());
    if (item.level === next && next < 4 && FACTS[factId].items.every(i => i.level !== next || !i.needs || ready(i))) r.lv = next;
    if (!F.missed.includes(factId) && !F.stepped.includes(factId)) {
      F.stepped.push(factId);
      r.back = false;
      r.step = Math.min(r.step + 1, GAPS.length - 1);
      r.due = today() + GAPS[r.step];
    }
    F.snags = F.snags.filter(x => x !== factId);
  } else if (result === "kinda") {
    r.step = Math.min(r.step, 1); r.due = today() + 1;
    if (!F.stepped.includes(factId)) F.stepped.push(factId);
  } else {
    r.step = 0; r.due = today(); r.back = true;
    if (!F.missed.includes(factId)) F.missed.push(factId);
    if (!F.snags.includes(factId)) F.snags.push(factId);
  }
  S.facts[factId] = r;
}

/* ---------- plan a flight: five mixed types, examiner last ---------- */
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function score(plan) {
  const lv = {}, count = {}, last = {}, t = today();
  let s = 0, news = 0, dueNow = 0;
  for (const id in S.facts) if (S.facts[id].back || (S.facts[id].seen && S.facts[id].due <= t)) dueNow++;
  plan.forEach((it, i) => {
    const f = it.fact, r = rec(f);
    if (!(f in lv)) {
      lv[f] = r.lv; count[f] = 0;
      if (!r.seen) { news++; s += 3 - 3 * (it.level - nextLevel(f, 0)); s += FACTS[f].weak ? 4 : 0; }
      else if (r.back) s += 16;
      else if (r.due <= t) s += 8 + (FACTS[f].weak ? 1 : 0);
      else s -= 3;
    } else if (i - last[f] === 1) s -= 6;
    const n = nextLevel(f, lv[f]);
    if (it.level === n) { s += 6; if (n < 4) lv[f] = n; }
    else if (it.level < n) s += S.got[it.id] ? 0 : 5;
    else s -= (it.type === "oral" ? 1 : 4) * (it.level - n);
    if (it.id in S.used) s -= Math.max(0, 6 - 2 * (S.flights - S.used[it.id]));
    count[f]++; last[f] = i;
    if (count[f] > 2) s -= 8;
  });
  // a new fact must be used again within the next three challenges
  const firstAt = {};
  plan.forEach((it, i) => { if (!(it.fact in firstAt)) firstAt[it.fact] = i; });
  for (const f in firstAt) if (!rec(f).seen && !plan.some((it, i) => it.fact === f && i > firstAt[f] && i <= firstAt[f] + 3)) s -= 25;
  const maxNew = dueNow >= 4 ? 1 : dueNow >= 2 ? 2 : 3;
  if (news > maxNew) s -= 20 * (news - maxNew);
  return s;
}

function planFlight() {
  const ff = window.CONTENT.firstFlight;
  if (S.flights === 0 && ff && ff.every(id => ITEMS[id])) return ff.slice();
  const pool = {};
  for (const k in POOL) pool[k] = POOL[k].filter(ready);
  let best = null, bestS = -1e9;
  for (let n = 0; n < 30; n++) {
    const types = shuffle(["pic", "sort", "dial", "build", "gonogo"]).concat("oral");
    const plan = types.map(k => pick(pool[k]));
    let cur = score(plan), better = true;
    while (better) {
      better = false;
      for (let i = 0; i < plan.length; i++) for (const it of pool[types[i]]) {
        const old = plan[i]; if (it === old) continue;
        plan[i] = it; const s = score(plan);
        if (s > cur + 1e-9) { cur = s; better = true; } else plan[i] = old;
      }
    }
    if (cur > bestS) { bestS = cur; best = plan.map(i => i.id); }
  }
  return best;
}

/* a missed fact returns within the next three challenges, asked another way */
function bringBack(factId, item) {
  const F = S.flight, q = F.queue;
  const later = q.slice(F.i + 1).map(id => ITEMS[id]);
  if (later.slice(0, 3).some(it => it.fact === factId && it.type !== "oral")) return;
  let at = Math.min(F.i + 2, q.length);
  if (at === q.length && q.length > F.i + 1 && ITEMS[q[q.length - 1]].type === "oral") at = q.length - 1;
  at = Math.max(at, F.i + 1);
  if (q.length >= MAX_LEN) return;           // full flight: it leads the next one instead
  const before = ITEMS[q[at - 1]], after = ITEMS[q[at]];
  const opts = FACTS[factId].items.filter(it => it.type !== "oral" && ready(it));
  const rank = it => (it.id === item.id ? 5 : 0) + (before && before.type === it.type ? 4 : 0) + (after && after.type === it.type ? 3 : 0)
    + (it.level > item.level ? 1 : 0) + (q.includes(it.id) ? 2 : 0) + Math.random() * .5;
  const ranked = opts.map(it => [rank(it), it]).sort((a, b) => a[0] - b[0]);
  if (ranked.length) q.splice(at, 0, ranked[0][1].id);
}

/* ---------- moving through a flight ---------- */
function startFlight() {
  S.flight = { queue: planFlight(), i: 0, base: 6, done: 0, snags: [], missed: [], stepped: [], fixed: 0, phase: "ask", ui: null, result: null };
  S.screen = "flight";
  enter();
}
function enter() {
  const F = S.flight, it = ITEMS[F.queue[F.i]];
  F.ui = null; F.result = null;
  F.phase = rec(it.fact).seen ? "ask" : "learn";
  save(); render();
}
function next() {
  const F = S.flight;
  F.i++;
  if (F.i >= F.queue.length) {
    S.flights++;
    S.screen = "landed";
    save(); render(); buzz([40, 60, 40, 60, 120]);
  } else enter();
}
function answer(ok, extra) {
  const F = S.flight, it = ITEMS[F.queue[F.i]];
  const wasSnag = F.snags.includes(it.fact);
  S.used[it.id] = S.flights;
  record(it.fact, it, ok ? "ok" : "miss");
  if (ok) { F.done++; if (wasSnag) F.fixed++; } else bringBack(it.fact, it);
  F.phase = "feedback";
  F.result = Object.assign({ ok, fixed: ok && wasSnag, at: Date.now() }, extra || {});
  save(); render();
  buzz(ok ? 45 : [90, 70, 90]);
}
function rate(how) {
  const F = S.flight, it = ITEMS[F.queue[F.i]];
  S.used[it.id] = S.flights;
  const wasSnag = F.snags.includes(it.fact);
  record(it.fact, it, how);
  if (how === "miss") bringBack(it.fact, it);
  else { F.done++; if (how === "ok" && wasSnag) F.fixed++; }
  buzz(how === "miss" ? [90, 70, 90] : 45);
  next();
}

/* ---------- small helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, r) => (r || app).querySelector(s);
const $$ = (s, r) => [...(r || app).querySelectorAll(s)];
const srcOf = it => it.src || FACTS[it.fact].src;
const correctText = it => {
  if (it.type === "dial") return it.answer + " " + it.unit;
  if (it.type === "gonogo") return it.answer === "go" ? "Go" : "No-go";
  if (it.type === "build") return it.tiles.map(t => t[1]).join(", then ");
  if (it.type === "sort") return it.cards.map(c => c[0] + ": " + it.bins[c[1]]).join(". ");
  if (it.type === "oral") return it.a;
  return it.why;
};

/* ============================================================
   THE FLIGHT STRIP
   ============================================================ */
const PLANE = '<svg viewBox="0 0 160 64"><g stroke="#0A1420" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'
  + '<path d="M44 49v7M112 47v8" fill="none"/><circle cx="44" cy="57" r="5.5" fill="#fff" transform="translate(28 0)"/><circle cx="112" cy="57" r="5" fill="#fff" transform="translate(16 0)"/>'
  + '<path d="M72 45v8M128 42v11" fill="none"/>'
  + '<path d="M6 8 L20 7 L36 27 L60 25 Q68 13 82 12 L100 13 Q108 17 113 26 L140 29 Q149 31 149 37 Q148 43 138 45 L74 47 Q40 44 12 32 Z" fill="#fff"/>'
  + '<path d="M12 31 L149 36 Q148 43 138 45 L74 47 Q40 44 12 32 Z" fill="#A3006B"/>'
  + '<path d="M66 25 Q72 17 80 17 L80 26 Z M85 17 L98 18 Q103 21 106 27 L85 26 Z" fill="#7CC4E4" stroke-width="2.5"/>'
  + '<path d="M2 27 L26 27 L28 31 L4 31 Z" fill="#fff"/>'
  + '<path d="M60 40 L112 40 L104 46 L66 46 Z" fill="#FFC90E"/>'
  + '<path d="M152 20 V52" stroke-width="4" fill="none"/></g>'
  + '<g class="snag"><circle cx="84" cy="-8" r="13" fill="#FFB000" stroke="#0A1420" stroke-width="3"/><path d="M84 -15v8M84 -2.500v.5" stroke="#0A1420" stroke-width="4" stroke-linecap="round"/></g></svg>';

const LAND = '<svg class="land" viewBox="0 0 360 200" preserveAspectRatio="none">'
  + '<rect width="360" height="200" fill="#BDE3F4"/><path d="M0 126 Q60 108 120 122 T240 116 T360 124 V200 H0Z" fill="#A9C98A"/>'
  + '<path d="M0 144 Q90 130 180 142 T360 138 V200 H0Z" fill="#D7DD9C"/>'
  + '<path d="M196 139 Q184 156 204 170 T190 200 H214 Q206 184 224 172 T208 140Z" fill="#6FB6DA"/>'
  + '<rect x="0" y="176" width="92" height="24" fill="#39434D"/><rect x="268" y="176" width="92" height="24" fill="#39434D"/>'
  + '<path d="M8 188H88M276 188H356" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/>'
  + '<path id="course" d="" fill="none" stroke="#A3006B" stroke-width="3" stroke-dasharray="7 6" vector-effect="non-scaling-stroke"/>'
  + '<path id="flown" d="" fill="none" stroke="#A3006B" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';

const alt = p => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, p))), .55);   // 0 on the runway, 1 at cruise
const px = p => 36 + p * 288, py = p => 178 - 118 * alt(p);
const curve = (a, b) => { let d = ""; for (let i = 0; i <= 140; i++) { const p = a + (b - a) * i / 140; d += (i ? "L" : "M") + px(p).toFixed(1) + " " + py(p).toFixed(1); } return d; };

function drawScene() {
  if (!$("#plane", scene)) {
    scene.innerHTML = LAND + '<div id="plane">' + PLANE + "</div>";
    $("#course", scene).setAttribute("d", curve(0, 1));
  }
  const F = S.flight;
  let p = 0;
  if (S.screen === "landed") p = 1;
  else if (S.screen === "home") p = F && F.i < F.queue.length ? prog(F) : .5;
  else if (F) p = prog(F);
  const snag = S.screen === "flight" && F && F.snags.length > 0;
  document.body.classList.toggle("snag", !!snag);
  $("#flown", scene).setAttribute("d", p > 0 && S.screen !== "home" ? curve(0, p) : "");
  const w = scene.clientWidth, h = scene.clientHeight, el = $("#plane", scene), pw = el.offsetWidth, ph = pw * .4;
  let x = px(p) / 360 * w - pw / 2, y = py(p) / 200 * h - ph * .86 + (snag ? h * .1 : 0);
  x = Math.max(2, Math.min(w - pw - 2, x)); y = Math.max(snag ? pw * .17 : 2, Math.min(h - ph - 2, y));
  const tilt = p <= 0 || p >= 1 ? 0 : p < .22 ? -9 : p > .8 ? 5 : snag ? 4 : 0;
  el.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
}
const prog = F => Math.min(.97, F.done / Math.max(F.base, F.queue.length));

/* ============================================================
   SCREENS
   ============================================================ */
function render() {
  document.body.className = S.screen;
  ({ home, landed, more, flight }[S.screen] || home)();
  drawScene();
}

function home() {
  app.innerHTML = '<button class="big fly" id="fly">FLY</button><button class="link" id="more">Flags and backup</button>';
  $("#fly").onclick = () => {
    if (!S.flight || S.flight.i >= S.flight.queue.length) startFlight();
    else { S.screen = "flight"; save(); render(); }
    history.pushState({ s: "flight" }, "");
  };
  $("#more").onclick = () => { S.screen = "more"; save(); render(); history.pushState({ s: "more" }, ""); };
}

function landed() {
  const F = S.flight, n = F.missed.length;
  const line = n === 0 ? "Clean flight. New questions next time."
    : F.snags.length === 0 ? "You fixed every snag. Those come back next flight for practice."
    : "The open snag comes back early in your next flight.";
  app.innerHTML = `<h1 class="q">You're on the ground.</h1><p class="landed-line">${line}</p><button class="big fly" id="fly">FLY</button><button class="link" id="home">Done for now</button>`;
  $("#fly").onclick = startFlight;
  $("#home").onclick = () => { S.screen = "home"; save(); render(); };
}

function flight() {
  const F = S.flight, it = F && ITEMS[F.queue[F.i]];
  if (!it) { S.flight = null; S.screen = "home"; save(); document.body.className = "home"; return home(); }
  app.className = "";
  if (F.phase === "learn") return learn(it);
  if (F.phase === "feedback") return feedback(it);
  app.className = it.type;
  ASK[it.type](it, F);
}

function learn(it) {
  const f = FACTS[it.fact];
  app.className = "learn";
  app.innerHTML = `<div class="mid" style="align-items:flex-start"><p class="tag">NEW</p><h1 class="q">${esc(f.learn)}</h1><p class="src">${esc(f.src)}</p></div><button class="big" id="go">TRY IT</button>`;
  $("#go").onclick = () => {
    S.facts[it.fact] = Object.assign({}, rec(it.fact), { seen: true });
    S.flight.phase = "ask"; save(); render();
  };
}

const CHECK = '<svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29" fill="#00693B"/><path d="M17 32l10 10 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WARN = '<svg viewBox="0 0 62 62"><path d="M31 5 59 55H3Z" fill="#0A1420" stroke="#0A1420" stroke-width="5" stroke-linejoin="round"/><path d="M31 22v16M31 46.500v.5" stroke="#FFC90E" stroke-width="7" stroke-linecap="round"/></svg>';

function flagButton(it) {
  const on = S.flags.some(x => x.id === it.id);
  return `<button class="flag" id="flag" aria-pressed="${on}">${on ? "Flagged" : "Flag this"}</button>`;
}
function wireFlag(it) {
  $("#flag").onclick = e => {
    const i = S.flags.findIndex(x => x.id === it.id);
    if (i >= 0) S.flags.splice(i, 1); else S.flags.push({ id: it.id, on: new Date().toISOString().slice(0, 10) });
    save(); buzz(20);
    const on = i < 0; e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? "Flagged" : "Flag this";
  };
}

function feedback(it) {
  const r = S.flight.result || {};
  const showAns = !r.ok && ["dial", "build", "sort", "gonogo"].includes(it.type);
  let ans = "";
  if (showAns) ans = it.type === "sort" && r.wrong ? r.wrong.map(i => esc(it.cards[i][0]) + ": <b>" + esc(it.bins[it.cards[i][1]]) + "</b>").join("<br>")
    : it.type === "build" ? it.tiles.map(t => "<b>" + esc(t[0]) + "</b> " + esc(t[1])).join("<br>")
    : "Answer: <b>" + esc(correctText(it)) + "</b>";
  // missed a picture: show the right spot by itself
  const show = !r.ok && it.type === "pic" && it.picture !== "log" ? `<div class="showme">${PICTURES[it.picture](Object.assign({}, it, { show: [it.target], only: it.target })).replace(/role="button" tabindex="0"/g, "")}</div>` : "";
  app.innerHTML = `<div class="fb ${r.ok ? "ok" : "no"}"><div class="head">${r.ok ? CHECK : WARN}<span>${r.ok ? (r.fixed ? "Snag fixed" : "Right") : "Small snag"}</span></div>
    <p class="why">${esc(it.why)}</p>${ans ? `<p class="ans">${ans}</p>` : ""}${show}</div>
    <div class="under"><p class="src">${esc(srcOf(it))}</p>${flagButton(it)}</div><button class="big" id="next">NEXT</button>`;
  wireFlag(it);
  // ignore an accidental double tap right after answering
  const shown = Date.now();
  $("#next").onclick = () => { if (Date.now() - shown > 350) next(); };
}

/* ---------- fling: used by go/no-go and sorting ---------- */
function fling(card, dirs, onPick, onHover) {
  let sx, sy, id = null, dx = 0, dy = 0, t0 = 0;
  const aim = () => {
    const fast = Date.now() - t0 < 260 ? 1.7 : 1, X = dx * fast, Y = dy * fast;
    if (dirs === 3 && Y > 60 && Y > Math.abs(X) * 1.1) return 1;
    if (Math.abs(X) < 70) return null;
    return X < 0 ? 0 : dirs - 1;
  };
  card.onpointerdown = e => { if (id !== null) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = dy = 0; t0 = Date.now(); card.setPointerCapture(id); card.classList.add("drag"); };
  card.onpointermove = e => {
    if (e.pointerId !== id) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    card.style.transform = `translate(${dx}px, ${dirs === 3 ? Math.max(-20, dy) : dy * .15}px) rotate(${dx / 28}deg)`;
    onHover(aim());
  };
  const end = cancel => e => {
    if (e.pointerId !== id) return;
    id = null; card.classList.remove("drag");
    const a = cancel ? null : aim();
    onHover(null);
    if (a === null) { card.style.transform = ""; return; }
    card.onpointerdown = null;
    onPick(a);
  };
  card.onpointerup = end(false);
  card.onpointercancel = end(true);
}

/* ============================================================
   THE SIX CHALLENGE TYPES
   ============================================================ */
const ASK = {
  gonogo(it) {
    app.innerHTML = `<div class="mid"><div class="card" id="card"><h1 class="q">${esc(it.q)}</h1></div></div>
      <div class="row"><button class="choice nogo" data-c="nogo"><small>←</small>NO-GO</button><button class="choice go" data-c="go"><small>→</small>GO</button></div>`;
    const done = c => answer(c === it.answer);
    const btn = $$(".choice");
    btn.forEach(b => b.onclick = () => done(b.dataset.c));
    fling($("#card"), 2, d => done(d ? "go" : "nogo"), h => btn.forEach((b, i) => b.classList.toggle("hot", i === h)));
  },

  sort(it, F) {
    if (!F.ui) { F.ui = { order: shuffle(it.cards.map((_, i) => i)), n: 0, wrong: [] }; save(); }
    const u = F.ui, c = it.cards[u.order[u.n]], k = it.bins.length;
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="pips" aria-label="Card ${u.n + 1} of ${it.cards.length}">${it.cards.map((_, i) => `<i class="${i < u.n ? "on" : ""}"></i>`).join("")}</div>
      <div class="mid"><div class="card pop" id="card">${esc(c[0])}</div></div>
      <div class="row">${it.bins.map((b, i) => `<button class="choice bin" data-b="${i}"><small>${k === 2 ? "←→"[i] : "←↓→"[i]}</small>${esc(b)}</button>`).join("")}</div>`;
    const drop = b => {
      const right = b === c[1];
      if (!right) u.wrong.push(u.order[u.n]);
      u.n++;
      if (u.n >= it.cards.length) return answer(u.wrong.length === 0, { wrong: u.wrong });
      buzz(20); save(); render();
    };
    const btn = $$(".choice");
    btn.forEach((b, i) => b.onclick = () => drop(i));
    fling($("#card"), k, drop, h => btn.forEach((b, i) => b.classList.toggle("hot", i === h)));
  },

  dial(it, F) {
    if (!F.ui) { F.ui = { v: 0, moved: false }; save(); }
    const u = F.ui, vals = it.values, N = vals.length, span = 270, ang = i => -135 + span * i / (N - 1);
    const ticks = vals.map((_, i) => `<line x1="110" y1="8" x2="110" y2="22" stroke="#0A1420" stroke-width="5" stroke-linecap="round" transform="rotate(${ang(i)} 110 110)"/>`).join("");
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="mid"><div class="read" id="read"></div><div class="unit">${esc(it.unit)}</div>
      <svg class="knob" id="knob" viewBox="0 0 220 220" tabindex="0" role="slider" aria-label="Dial" aria-valuemin="0" aria-valuemax="${N - 1}">${ticks}
      <g id="turn"><circle cx="110" cy="110" r="78" fill="#1C2732"/>${[...Array(24)].map((_, i) => `<rect x="106" y="29" width="8" height="12" rx="3" fill="#1C2732" transform="rotate(${i * 15} 110 110)"/>`).join("")}
      <circle cx="110" cy="110" r="60" fill="#33414E"/><rect x="104" y="36" width="12" height="46" rx="5" fill="#FFC90E"/></g></svg></div>
      <button class="big" id="set">SET</button>`;
    const knob = $("#knob"), turn = $("#turn"), read = $("#read"), set = $("#set");
    const show = () => {
      read.textContent = u.moved ? vals[u.v] : "–";
      turn.setAttribute("transform", `rotate(${ang(u.v)} 110 110)`);
      knob.setAttribute("aria-valuenow", u.v); knob.setAttribute("aria-valuetext", vals[u.v] + " " + it.unit);
      set.disabled = !u.moved;
    };
    const to = v => { v = Math.max(0, Math.min(N - 1, v)); if (v === u.v && u.moved) return; u.v = v; u.moved = true; buzz(12); save(); show(); };
    let id = null, last = 0, acc = 0;
    const at = e => { const r = knob.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
    knob.onpointerdown = e => { if (id !== null) return; id = e.pointerId; knob.setPointerCapture(id); last = at(e); acc = ang(u.v); };
    knob.onpointermove = e => {
      if (e.pointerId !== id) return;
      let d = at(e) - last; last = at(e);
      if (d > 180) d -= 360; if (d < -180) d += 360;
      acc = Math.max(-150, Math.min(150, acc + d));
      const v = Math.round((acc + 135) / span * (N - 1));
      if (v !== u.v || (Math.abs(d) > 0 && !u.moved && Math.abs(acc - ang(u.v)) > 6)) to(v);
    };
    knob.onpointerup = knob.onpointercancel = e => { if (e.pointerId === id) id = null; };
    knob.onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); to(u.v + d); } };
    set.onclick = () => answer(vals[u.v] === it.answer);
    show();
  },

  build(it, F) {
    const all = it.tiles.map(t => t[1]).concat(it.decoys || []);
    if (!F.ui) { F.ui = { order: shuffle(all.map((_, i) => i)), put: [] }; save(); }
    const u = F.ui, need = it.slots.length;
    app.className = "build" + (need > 4 ? " long" : "");
    const long = need > 4, at = i => u.put.indexOf(i);
    const slots = it.slots.map((l, i) => i < u.put.length
      ? `<button class="slot full" data-s="${i}" aria-label="Remove ${esc(all[u.put[i]])}"><b>${esc(l)}</b>${long ? "" : `<span>${esc(all[u.put[i]])}</span>`}</button>`
      : `<div class="slot ${i === u.put.length ? "next" : ""}"><b>${esc(l)}</b>${long ? "" : "<span></span>"}</div>`).join("");
    // long acronyms: tiles stay in place and show the letter they were used for
    const tiles = u.order.filter(i => long || at(i) < 0).map(i => `<button class="tile ${at(i) >= 0 ? "used" : ""}" data-t="${i}">${at(i) >= 0 ? `<b>${esc(it.slots[at(i)])}</b> ` : ""}${esc(all[i])}</button>`).join("");
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="mid"><div class="slots">${slots}</div><div class="tiles">${tiles}</div></div>
      <button class="big" id="check" ${u.put.length < need ? "disabled" : ""}>CHECK</button>`;
    $$(".tile").forEach(b => b.onclick = () => {
      const t = +b.dataset.t;
      if (at(t) >= 0) u.put.splice(at(t), 1); else if (u.put.length < need) u.put.push(t); else return;
      buzz(12); save(); render();
    });
    $$(".slot.full").forEach(b => b.onclick = () => { u.put.splice(+b.dataset.s, 1); buzz(12); save(); render(); });
    // two tiles that share a letter may go in either order
    $("#check").onclick = () => answer(u.put.every((t, i) => t < it.tiles.length && it.tiles[t][0] === it.slots[i]));
  },

  pic(it) {
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="mid">${PICTURES[it.picture](it)}</div>`;
    $$("[data-spot]").forEach(el => {
      const hit = () => answer(el.dataset.spot === it.target);
      el.onclick = hit;
      if (el.tagName !== "BUTTON") el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } };
    });
  },

  oral(it, F) {
    if (!F.ui) { F.ui = { shown: false }; save(); }
    if (!F.ui.shown) {
      app.innerHTML = `<div class="mid" style="align-items:flex-start"><p class="tag">EXAMINER</p><h1 class="q">${esc(it.q)}</h1><p class="say">Say your answer out loud.</p></div><button class="big" id="show">SHOW ANSWER</button>`;
      $("#show").onclick = () => { F.ui.shown = true; save(); render(); };
      return;
    }
    app.className = "oral shown";
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="answer" tabindex="0">${esc(it.a)}</div><div class="under"><p class="src">${esc(srcOf(it))}</p>${flagButton(it)}</div>
      <div class="row rate"><button data-r="miss">Missed</button><button class="k" data-r="kinda">Kinda</button><button class="g" data-r="ok">Got it</button></div>`;
    wireFlag(it);
    const shown = Date.now();
    $$("[data-r]").forEach(b => b.onclick = () => { if (Date.now() - shown > 350) rate(b.dataset.r); });
  }
};

/* ============================================================
   PICTURES
   ============================================================ */
const T = (x, y, s, size, fill) => `<text x="${x}" y="${y}" font-size="${size || 11}" fill="${fill || "#fff"}" text-anchor="middle" font-weight="700" font-family="Roboto, sans-serif">${s}</text>`;
const tickRing = (n, from, to) => [...Array(n)].map((_, i) => `<line x1="0" y1="-44" x2="0" y2="-36" stroke="#fff" stroke-width="2.500" transform="rotate(${from + (to - from) * i / (n - 1)})"/>`).join("");
const needle = (a, len, w, c) => `<path d="M${-w} 8 L0 ${-len} L${w} 8Z" fill="${c || "#fff"}" transform="rotate(${a})"/><circle r="5" fill="${c || "#fff"}"/>`;
const FACES = {
  asi: ["Airspeed", tickRing(14, 20, 320) + T(0, 24, "KNOTS", 12) + needle(70, 32, 4)],
  att: ["Attitude", `<circle r="43" fill="#7A4A1E"/><path d="M-43 0A43 43 0 0 1 43 0Z" fill="#2F8FD0"/><path d="M-43 0H43" stroke="#fff" stroke-width="3"/><path d="M-10 -14H10M-7 14H7" stroke="#fff" stroke-width="2"/><path d="M-30 0H-12L-6 7M30 0H12L6 7" stroke="#FFC90E" stroke-width="5" fill="none"/>`],
  alt: ["Altimeter", tickRing(10, 0, 324) + T(0, -23, "0", 12) + T(19, 26, "4", 11) + T(-19, 26, "6", 11) + T(-26, 2, "8", 11) + T(0, -10, "ALT", 11) + `<rect x="8" y="-6" width="27" height="12" fill="#fff"/>` + T(21.5, 3.5, "29.92", 9, "#000") + needle(300, 34, 3) + needle(205, 19, 5)],
  hdg: ["Heading", [...Array(12)].map((_, i) => `<line x1="0" y1="-43" x2="0" y2="-36" stroke="#fff" stroke-width="2.500" transform="rotate(${i * 30})"/>`).join("") + T(0, -21, "N", 13) + T(25, 5, "E", 13) + T(0, 31, "S", 13) + T(-25, 5, "W", 13) + `<path d="M0 -15V15M-11 1H11M-5 12H5" stroke="#FFC90E" stroke-width="4"/>`],
  tach: ["Tachometer", tickRing(8, -130, 130) + T(0, 24, "RPM", 12) + T(0, 36, "x100", 9) + T(-25, 6, "10", 10) + T(25, 6, "25", 10) + needle(40, 32, 4)],
  oil: ["Oil pressure", tickRing(6, -90, 90) + T(0, 21, "OIL", 13) + T(0, 34, "PRESS", 11) + needle(15, 28, 4)]
};
const PICTURES = {
  panel(it) {
    const show = it.show || ["asi", "alt", "tach", "oil", "com", "xpdr"];
    const round = show.filter(k => FACES[k]), radios = show.filter(k => !FACES[k]);
    const cols = round.length % 2 ? 3 : 2, W = 340, cell = W / cols, rows = Math.ceil(round.length / cols), sc = Math.min(1.42, (cell - 14) / 100);
    const rh = 100 * sc + 14; let y = rows * rh + 8, s = "";
    round.forEach((k, i) => {
      const cx = cell * (i % cols) + cell / 2, cy = rh * Math.floor(i / cols) + rh / 2 + 4;
      s += `<g class="spot" data-spot="${k}" role="button" tabindex="0" aria-label="${FACES[k][0]}" transform="translate(${cx} ${cy}) scale(${sc})"><rect class="hit" x="-50" y="-50" width="100" height="100" rx="12" fill="#55626E"/><circle r="47" fill="#0C1218" stroke="#0A1420" stroke-width="2"/>${FACES[k][1]}</g>`;
    });
    radios.forEach(k => {
      const x = k === "xpdr";
      s += `<g class="spot" data-spot="${k}" role="button" tabindex="0" aria-label="${x ? "Transponder" : "Com radio"}" transform="translate(10 ${y})"><rect class="hit" width="320" height="58" rx="8" fill="#141B22" stroke="#0A1420" stroke-width="3"/>`
        + (x ? `<rect x="14" y="11" width="104" height="36" rx="4" fill="#2A0D05"/>${T(66, 38, "1200", 27, "#FFA52E")}${[...Array(8)].map((_, i) => `<rect x="${130 + i * 17}" y="19" width="14" height="20" rx="3" fill="#D5DCE2"/>${T(137 + i * 17, 33, i, 11, "#000")}`).join("")}${T(292, 26, "XPDR", 13)}${T(292, 42, "IDENT", 11)}`
             : `<rect x="14" y="11" width="178" height="36" rx="4" fill="#2A0D05"/>${T(62, 38, "118.50", 24, "#FFA52E")}${T(148, 38, "121.90", 24, "#FFA52E")}${T(224, 34, "COM", 14)}<circle cx="280" cy="29" r="19" fill="#D5DCE2"/><circle cx="280" cy="29" r="10" fill="#8794A0"/>`) + "</g>";
      y += 68;
    });
    return `<svg class="pic" viewBox="0 0 ${W} ${y}">${s}</svg>`;
  },
  side(it) {
    const S = (id, label, x, y, r) => it.only && it.only !== id ? "" : `<g class="spot" data-spot="${id}" role="button" tabindex="0" aria-label="${label}"><circle class="hit" cx="${x}" cy="${y}" r="${r}" fill="#FFC90E" fill-opacity=".9" stroke="#0A1420" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="#0A1420"/></g>`;
    return `<svg class="pic" viewBox="0 0 340 250"><g stroke="#0A1420" stroke-width="5" stroke-linejoin="round">
      <path d="M14 52 L46 50 L82 104 L128 100 Q146 66 178 64 L214 66 Q232 74 244 102 L304 110 Q324 116 324 132 Q322 148 300 152 L160 158 Q90 150 28 116Z" fill="#fff"/>
      <path d="M140 99 Q152 77 174 76 L174 101Z M226 82 Q234 90 240 103 L226 102Z" fill="#7CC4E4"/><rect x="182" y="76" width="38" height="72" rx="6" fill="#E8EDF1"/><rect x="187" y="81" width="28" height="22" rx="3" fill="#7CC4E4" stroke-width="3"/>
      <path d="M4 104H54L60 113H8Z" fill="#fff"/><path d="M130 144H252L236 158H142Z" fill="#D9DEE3"/><path d="M160 158V180M284 150V178M330 98V166" fill="none"/><circle cx="160" cy="188" r="13" fill="#333"/><circle cx="284" cy="186" r="12" fill="#333"/></g>
      ${S("tail", "Tail", 38, 78, 25)}${S("bag", "Aft fuselage", 108, 126, 25)}${S("door", "Cabin door", 201, 112, 25)}${S("engine", "Engine", 286, 129, 25)}</svg>`;
  },
  log(it) {
    return `<div class="log"><div class="today">TODAY: ${esc(it.today)}</div>${it.rows.map(r => `<button data-spot="${esc(r[0])}"><span>${esc(r[1])}</span><span>${esc(r[2])}</span></button>`).join("")}</div>`;
  }
};

/* ============================================================
   FLAGS AND BACKUP
   ============================================================ */
function flagText() {
  return "Checkride Flight: questions for my instructor\n\n" + S.flags.filter(x => ITEMS[x.id]).map((x, i) => {
    const it = ITEMS[x.id];
    return `${i + 1}. ${it.q}\nAnswer: ${correctText(it)}\nSource: ${srcOf(it)}  (${FACTS[it.fact].acs})\nID: ${it.id}, flagged ${x.on}`;
  }).join("\n\n");
}
function more() {
  app.className = "";
  const list = S.flags.filter(x => ITEMS[x.id]);
  app.innerHTML = `<h1>Flags and backup</h1><h2>Flagged for my instructor</h2>
    ${list.length ? `<button class="plain" id="share">Share this list</button>` + list.map(x => { const it = ITEMS[x.id], w = FACTS[it.fact].watch; return `<div class="fitem"><b>${esc(it.q)}</b>${esc(correctText(it))}<div class="src">${esc(srcOf(it))} · ${esc(FACTS[it.fact].acs)}${w ? "<br>" + esc(w) : ""}</div><button class="flag" data-un="${esc(x.id)}">Remove flag</button></div>`; }).join("")
      : "<p>Nothing flagged yet. Tap “Flag this” after any answer and it shows up here.</p>"}
    <h2>Backup</h2><p>Your progress lives only on this phone. Save a copy now and then.</p>
    <button class="plain" id="out">Save a backup file</button><button class="plain" id="in">Load a backup file</button><input type="file" id="file" accept=".json,application/json" hidden>
    <p class="note" id="note" role="status">${saveFailed ? "This phone is blocking saves. Turn off private browsing." : ""}</p><button class="big" id="back">BACK</button>`;
  const note = t => { $("#note").textContent = t; $("#note").scrollIntoView({ block: "nearest" }); };
  $("#back").onclick = () => { S.screen = "home"; save(); render(); };
  $$("[data-un]").forEach(b => b.onclick = () => { S.flags = S.flags.filter(x => x.id !== b.dataset.un); save(); render(); });
  if ($("#share")) $("#share").onclick = async () => {
    const text = flagText();
    try { if (navigator.share) await navigator.share({ title: "Flagged questions", text }); else { await navigator.clipboard.writeText(text); note("List copied. Paste it into a text or email."); } }
    catch (e) { if (e.name !== "AbortError") note("Sharing didn't work here. You can still show this screen."); }
  };
  $("#out").onclick = () => {
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
    a.href = url; a.download = "checkride-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 4000); note("Backup saved. Look in Downloads.");
  };
  let waiting = null;
  $("#in").onclick = () => {
    if (!waiting) return $("#file").click();
    S = Object.assign(fresh(), waiting, { screen: "home" }); save(); render();
  };
  $("#file").onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const s = JSON.parse(await file.text());
      if (!valid(s)) throw new Error("not a backup");
      waiting = s; $("#in").textContent = "Tap again to replace my progress";
      note(`That backup has ${s.flights || 0} flights. This phone has ${S.flights}.`);
    } catch (err) { note("That isn't a Checkride Flight backup. Nothing changed."); }
    e.target.value = "";
  };
}

/* ---------- start up ---------- */
window.addEventListener("popstate", () => { if (S.screen !== "home") { S.screen = "home"; save(); render(); } });
window.addEventListener("resize", drawScene);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
if (S.screen === "landed" || S.screen === "more") S.screen = "home";
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(r => { if (r.active && navigator.onLine) r.active.postMessage("refresh"); }).catch(() => {});
}
window.__test = { state: () => S, facts: FACTS, items: ITEMS, mastered, render, start: startFlight, answer, rate, next };   // used only by tests/play.js
})();

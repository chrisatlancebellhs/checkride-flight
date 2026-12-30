"use strict";
(() => {
/* ============================================================
   CHECKRIDE CASES: game code. Questions are in questions.js.
   ============================================================ */
const app = document.getElementById("app");
const bar = document.getElementById("bar");
const KEY = "checkride-flight-v1";
const LEVEL = { pic: 1, sort: 1, dial: 2, gonogo: 3, oral: 4 };
const GAPS = [0, 1, 3, 7, 16, 35];     // days until a fact comes back
const MAX_LEN = 9;                      // most screens in one round, case and examiner included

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
const fresh = () => ({ v: 1, screen: "home", flights: 0, facts: {}, got: {}, used: {}, flags: [], flight: null, solved: 0, tease: null });
function valid(s) { return !!s && s.v === 1 && typeof s.facts === "object" && !!s.facts && Array.isArray(s.flags) && typeof s.got === "object" && !!s.got && typeof s.used === "object" && !!s.used; }
/* saves from the first version keep their progress; a half-played old flight is dropped */
function upgrade(s) { s = Object.assign(fresh(), s); if (s.flight && s.flight.kind !== "round") { s.flight = null; s.screen = "home"; } return s; }
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (valid(s)) return upgrade(s); } catch (e) {}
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

/* ---------- plan a flight: five mixed types, then the case, examiner last ---------- */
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

/* a missed fact returns within the next three screens, asked another way */
function bringBack(factId, item) {
  const F = S.flight, q = F.queue, caseAt = q.indexOf("case");
  const later = q.slice(F.i + 1).map(id => ITEMS[id]);
  if (later.slice(0, 3).some(it => it && it.fact === factId && it.type !== "oral")) return;
  if (q.length >= MAX_LEN) return;           // full round: it leads the next one instead
  let at = Math.min(F.i + 2, q.length);
  if (F.i < caseAt) at = Math.min(at, caseAt);   // drill it before the case, not after
  const before = ITEMS[q[at - 1]], after = ITEMS[q[at]];
  const rank = it => (it.id === item.id ? 5 : 0) + (before && before.type === it.type ? 4 : 0) + (after && after.type === it.type ? 3 : 0)
    + (it.level > item.level ? 1 : 0) + (q.includes(it.id) ? 2 : 0) + Math.random() * .5;
  const ranked = FACTS[factId].items.filter(it => it.type !== "oral" && ready(it)).map(it => [rank(it), it]).sort((a, b) => a[0] - b[0]);
  if (ranked.length) q.splice(at, 0, ranked[0][1].id);
}

/* ---------- cases ---------- */
const CASES = window.CONTENT.cases;
const MISSION = id => CASES.missions.find(m => m.id === id) || CASES.missions[0];
const rnd = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1));
const seen = id => rec(id).seen;
function newTease() {       // what the next case will look like, shown before you earn it
  const L = "ABCDEFGHJKLMNPQRSTUVWXYZ", n = S.solved;
  return { tail: "N" + rnd([100, 999]) + pick(L.split("")) + pick(L.split("")), mission: n === 0 ? "day" : pick(CASES.missions).id, files: Math.min(6, 3 + Math.floor(n / 2)) };
}
function buildCase() {
  const t = S.tease || (S.tease = newTease()), on = v => v && v.on.includes(t.mission), F = S.flight;
  const make = (f, how) => ({ id: f.id, how, text: f[how].text.replace("{n}", f[how].n ? rnd(f[how].n) : "") });
  const used = new Set(), out = [], add = (f, how) => { used.add(f.group || f.id); out.push(make(f, how)); };
  const weigh = f => (rec(f.fact).back ? 5 : 0) + (F.missed.includes(f.fact) ? 3 : 0) + (F.queue.some(q => ITEMS[q] && ITEMS[q].fact === f.fact) ? 2 : 0) + (FACTS[f.fact].weak ? 1 : 0) + (f.id === S.lastBad ? -6 : 0) + Math.random() * 4;
  const best = a => a.map(f => [weigh(f), f]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
  const legal = S.solved > 0 && Math.random() < .28;
  if (!legal) { const c = best(CASES.files.filter(f => on(f.bad) && seen(f.fact)))[0] || CASES.files[0]; add(c, "bad"); S.lastBad = c.id; }
  const traps = S.solved === 0 ? 0 : S.solved < 4 ? 1 : 2;
  for (const f of best(CASES.files.filter(f => on(f.trap) && seen(f.fact) && !used.has(f.group || f.id))).slice(0, traps)) add(f, "trap");
  for (const f of shuffle(CASES.files).sort((a, b) => seen(b.fact) - seen(a.fact))) if (out.length < t.files && !used.has(f.group || f.id)) add(f, "ok");
  return { tail: t.tail, mission: t.mission, files: shuffle(out) };
}
const fileOf = id => CASES.files.find(f => f.id === id);
/* pick: the id of the file you blame, or null for "it can go" */
function solve(picked) {
  const F = S.flight, C = F.case, bad = C.files.find(f => f.how === "bad"), got = C.files.find(f => f.id === picked);
  const ok = bad ? picked === bad.id : picked === null;
  const mark = (id, res) => { const f = fileOf(id); if (seen(f.fact)) record(f.fact, { id: "case:" + id, level: 3, type: "case" }, res); };
  if (bad) mark(bad.id, ok ? "ok" : "miss");
  C.files.filter(f => f.how === "trap").forEach(f => { if (ok) mark(f.id, "ok"); else if (f.id === picked) mark(f.id, "miss"); });
  // the examiner now asks about what this case was really about
  const about = bad || (got && got.how === "trap" ? got : null) || C.files.find(f => f.how === "trap");
  if (about) {
    const opts = FACTS[fileOf(about.id).fact].items.filter(i => i.type === "oral").sort((a, b) => (S.used[a.id] || -1) - (S.used[b.id] || -1));
    const at = F.queue.findIndex((q, i) => i > F.i && ITEMS[q] && ITEMS[q].type === "oral");
    if (at > 0 && seen(opts[0].fact)) F.queue[at] = opts[0].id;
  }
  if (ok) { S.solved++; F.solved = true; F.run++; } else F.run = 0;
  S.tease = newTease();
  F.phase = "feedback"; F.result = { ok, picked };
  save(); render();
  buzz(ok ? [40, 50, 40, 50, 160] : [90, 70, 90]);
}

/* ---------- moving through a flight ---------- */
function startFlight() {
  const q = planFlight();
  q.splice(q.length - 1, 0, "case");
  const before = {}; for (const id in FACTS) before[id] = strength(id);
  S.flight = { kind: "round", queue: q, i: 0, run: 0, solved: false, snags: [], missed: [], stepped: [], before, phase: "ask", ui: null, result: null };
  S.screen = "flight";
  enter();
}
/* the question on screen; numbers are drawn once and then saved */
function current() {
  const F = S.flight, id = F && F.queue[F.i];
  if (id === "case") return { id, type: "case" };
  const it = ITEMS[id];
  if (!it || !it.nums || !F.gen) return it;
  return Object.assign({}, it, { q: it.q.replace("{n}", F.gen.n), answer: F.gen.answer });
}
function enter() {
  const F = S.flight, it = ITEMS[F.queue[F.i]];
  F.ui = null; F.result = null; F.gen = null; F.phase = "ask";
  F.fresh = !!it && !rec(it.fact).seen;
  if (it && it.nums) { const k = pick(["go", "nogo"]); F.gen = { answer: k, n: rnd(it.nums[k]) }; }
  if (F.queue[F.i] === "case") F.case = buildCase();
  save(); render();
}
function next() {
  const F = S.flight;
  F.i++;
  if (F.i >= F.queue.length) {
    S.flights++;
    S.screen = "landed";
    save(); render(); buzz([40, 60, 120]);
  } else enter();
}
function answer(ok, extra) {
  const F = S.flight, it = current(), wasSnag = F.snags.includes(it.fact);
  const known = S.got[it.id] || 0, almost = !!(extra && extra.almost);
  S.used[it.id] = S.flights;
  if (ok || !F.fresh) record(it.fact, it, !ok ? "miss" : almost ? "kinda" : "ok");
  // a wrong first guess on something new is how you meet it, not a miss
  else S.facts[it.fact] = Object.assign({}, rec(it.fact), { seen: true, due: today() });
  if (!ok || almost) bringBack(it.fact, it);
  F.run = ok && !almost ? F.run + 1 : 0;
  F.phase = "feedback";
  F.result = Object.assign({ ok, fresh: F.fresh, fixed: ok && wasSnag, quick: ok && !almost && !F.fresh && !wasSnag && known >= 2 }, extra || {});
  save(); render();
  buzz(ok ? (F.run >= 3 ? [35, 40, 35] : 45) : [90, 70, 90]);
}
function rate(how) {
  const F = S.flight, it = current();
  S.used[it.id] = S.flights;
  record(it.fact, it, how);
  if (how === "miss") bringBack(it.fact, it);
  buzz(how === "miss" ? [90, 70, 90] : 45);
  next();
}
/* 0 not met, 1-4 how far up the ladder, 5 mastered out loud on two days */
function strength(id) {
  const r = rec(id);
  return !r.seen ? 0 : mastered(id) ? 5 : r.lv >= 3 || (r.lv && nextLevel(id, r.lv) === 4) ? (r.days.length ? 4 : 3) : 1 + Math.min(1, r.lv);
}

/* ---------- small helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, r) => (r || app).querySelector(s);
const $$ = (s, r) => [...(r || app).querySelectorAll(s)];
const srcOf = it => it.src || FACTS[it.fact].src;
const correctText = it => {
  if (it.type === "dial") return it.answer + " " + it.unit;
  if (it.type === "case") return it.a;
  if (it.type === "gonogo") return !it.answer ? it.why : it.answer === "go" ? "Go" : "No-go";
  if (it.type === "build") return it.tiles.map(t => t[1]).join(", then ");
  if (it.type === "sort") return it.cards.map(c => c[0] + ": " + it.bins[c[1]]).join(". ");
  if (it.type === "oral") return it.a;
  return it.why;
};

/* ============================================================
   SCREENS
   ============================================================ */
function render() {
  document.body.className = S.screen;
  app.onclick = null; clearTimeout(quickTimer);
  ({ home, landed, more, flight }[S.screen] || home)();
  drawBar();
}
let quickTimer = 0;

/* one bar: how close you are to the case */
function drawBar() {
  const F = S.flight;
  if (S.screen !== "flight" || !F) { bar.innerHTML = ""; return; }
  const n = F.queue.length, at = F.i + (F.phase === "feedback" ? 1 : 0);
  if (bar.children.length !== n) bar.innerHTML = F.queue.map(() => "<i></i>").join("");
  [...bar.children].forEach((e, i) => { e.className = (i < at ? "on " : "") + (F.queue[i] === "case" ? "case" : ""); });
}

const known = () => Object.keys(FACTS).filter(id => strength(id) >= 3).length;
const teaser = t => `<p class="tail">${esc(t.tail)}</p><p class="mission">${esc(MISSION(t.mission).text)}</p>`;

function home() {
  if (!S.tease) { S.tease = newTease(); save(); }
  const F = S.flight, mid = F && F.i < F.queue.length, t = mid && F.case && F.queue.indexOf("case") <= F.i ? F.case : S.tease;
  app.innerHTML = `<div class="mid cover"><p class="caseno">CASE ${S.solved + 1}</p>${teaser(t)}<h1 class="q">Can this airplane go?</h1></div>
    <button class="big fly" id="fly">PLAY</button><button class="link" id="more">Flags and backup</button>`;
  $("#fly").onclick = () => {
    if (!mid) startFlight();
    else { S.screen = "flight"; save(); render(); }
    history.pushState({ s: "flight" }, "");
  };
  $("#more").onclick = () => { S.screen = "more"; save(); render(); history.pushState({ s: "more" }, ""); };
}

/* end of a round: what you now know, then straight into the next case */
function landed() {
  const F = S.flight, ids = Object.keys(FACTS), up = ids.filter(id => strength(id) > (F.before[id] || 0)).length;
  app.innerHTML = `<h1 class="stamp ${F.solved ? "" : "open"}">${F.solved ? "CASE CLOSED" : "CASE STILL OPEN"}</h1>
    <p class="landed-line">${up ? `<b>${up}</b> ${up === 1 ? "topic" : "topics"} got stronger. ` : ""}${known() ? `You know <b>${known()}</b> of ${ids.length}.` : `${ids.filter(strength).length} of ${ids.length} discovered.`}</p>
    <div class="board">${ids.map(id => { const n = strength(id); return `<div class="cell s${n} ${n > (F.before[id] || 0) ? "up" : ""}"><span>${n ? esc(FACTS[id].name) : "?"}</span></div>`; }).join("")}</div>
    <div class="nextcase"><p class="caseno">UP NEXT</p>${teaser(S.tease)}</div>
    <button class="big" id="fly">NEXT CASE</button><button class="link" id="home">Stop here</button>`;
  $("#fly").onclick = startFlight;
  $("#home").onclick = () => { S.screen = "home"; save(); render(); };
}

function flight() {
  const F = S.flight, it = current();
  if (!it || (it.type === "case" && !F.case)) { S.flight = null; S.screen = "home"; save(); document.body.className = "home"; return home(); }
  if (F.phase === "feedback") { app.className = ""; return it.type === "case" ? caseFeedback() : feedback(it); }
  app.className = it.type;
  ASK[it.type](it, F);
  if (F.fresh) $(".q").insertAdjacentHTML("beforebegin", '<p class="tag">NEW: TAKE A GUESS</p>');
}

const CHECK = '<svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29" fill="#00693B"/><path d="M17 32l10 10 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WARN = '<svg viewBox="0 0 62 62"><path d="M31 5 59 55H3Z" fill="#0A1420" stroke="#0A1420" stroke-width="5" stroke-linejoin="round"/><path d="M31 22v16M31 46.500v.5" stroke="#FFC90E" stroke-width="7" stroke-linecap="round"/></svg>';

function flagButton(it) {
  const on = S.flags.some(x => x.id === it.id);
  return `<button class="flag" id="flag" aria-pressed="${on}">${on ? "Flagged" : "Flag this"}</button>`;
}
function wireFlag(it) {
  $("#flag").onclick = e => {
    e.stopPropagation(); clearTimeout(quickTimer);
    const i = S.flags.findIndex(x => x.id === it.id);
    if (i >= 0) S.flags.splice(i, 1);
    // keep the exact wording you saw, since numbers change every time
    else S.flags.push({ id: it.id, on: new Date().toISOString().slice(0, 10), q: it.q, a: correctText(it), src: srcOf(it), acs: it.acs || FACTS[it.fact].acs, fact: it.fact });
    save(); buzz(20);
    const on = i < 0; e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? "Flagged" : "Flag this";
  };
}
/* the whole screen is the next button, but ignore a double tap right after answering */
function tapOn() { const t = Date.now(); app.onclick = () => { if (Date.now() - t > 350) next(); }; }

function feedback(it) {
  const F = S.flight, r = F.result || {}, intro = r.fresh && !r.ok;
  const showAns = !r.ok && !intro && ["dial", "build", "sort", "gonogo"].includes(it.type) || (intro && ["build", "sort"].includes(it.type));
  let ans = "";
  if (showAns) ans = it.type === "sort" && r.wrong ? r.wrong.map(i => esc(it.cards[i][0]) + ": <b>" + esc(it.bins[it.cards[i][1]]) + "</b>").join("<br>")
    : it.type === "build" ? it.tiles.map(t => "<b>" + esc(t[0]) + "</b> " + esc(t[1])).join("<br>")
    : "Answer: <b>" + esc(correctText(it)) + "</b>";
  // missed a picture: show the right spot by itself
  const show = !r.ok && it.type === "pic" && it.picture !== "log" ? `<div class="showme">${PICTURES[it.picture](Object.assign({}, it, { show: [it.target], only: it.target })).replace(/role="button" tabindex="0"/g, "")}</div>` : "";
  const head = intro ? "Now you know" : r.almost ? "Got there" : !r.ok ? "Not this time" : r.fixed ? "Fixed it" : F.run >= 3 ? F.run + " in a row" : r.fresh ? "Good guess" : "Right";
  app.innerHTML = `<div class="fb ${intro ? "new" : r.ok ? "ok" : "no"} ${r.quick ? "quick" : ""}"><div class="head">${r.ok ? CHECK : intro ? "" : WARN}<span>${head}</span></div>
    ${r.quick ? "" : `<p class="why">${esc(intro ? FACTS[it.fact].learn : it.why)}</p>`}${ans ? `<p class="ans">${ans}</p>` : ""}${show}</div>
    <div class="under"><p class="src">${esc(srcOf(it))}</p>${flagButton(it)}</div><button class="big" id="next">NEXT</button>`;
  wireFlag(it); tapOn();
  if (r.quick) quickTimer = setTimeout(() => { if (!document.hidden) next(); }, 900);   // things you know well fly by
}

function caseFeedback() {
  const F = S.flight, r = F.result, C = F.case, bad = C.files.find(f => f.how === "bad"), got = C.files.find(f => f.id === r.picked);
  const trap = r.ok ? C.files.find(f => f.how === "trap") : got && got.how === "trap" ? got : null;
  const line = (f, txt) => `<div class="exhibit"><b>${esc(fileOf(f.id).label)}</b><span>${esc(f.text)}</span><p>${esc(txt)}</p></div>`;
  const body = (bad ? line(bad, fileOf(bad.id).bad.why) : "") + (trap ? line(trap, "Legal. " + fileOf(trap.id).trap.why) : "") + (!bad && !trap ? `<p class="why">${r.ok ? "Every file was legal." : "Every file was legal, including that one."}</p>` : "");
  const it = { id: "case:" + (bad || trap || C.files[0]).id, type: "case", fact: fileOf((bad || trap || C.files[0]).id).fact, acs: "PA.I.B.S2",
    q: MISSION(C.mission).text + " " + C.files.map(f => fileOf(f.id).label + ": " + f.text).join(". ") + ". Can it go?",
    a: bad ? "No-go. " + fileOf(bad.id).label + ". " + fileOf(bad.id).bad.why : "Go. Everything is legal for this flight.",
    src: [bad, trap].filter(Boolean).map(f => fileOf(f.id).src).join("; ") || "14 CFR 91.205, 91.213, 91.409" };
  app.innerHTML = `<div class="fb ${r.ok ? "ok" : "no"}"><div class="head">${r.ok ? CHECK : WARN}<span>${r.ok ? (bad ? "You caught it" : "It can go") : bad ? "It got past you" : "It could go"}</span></div>${body}</div>
    <div class="under"><p class="src">${esc(it.src)}</p>${flagButton(it)}</div><button class="big" id="next">NEXT</button>`;
  wireFlag(it); tapOn();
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
   THE CHALLENGE TYPES
   ============================================================ */
const ASK = {
  /* open every file, then decide */
  case(it, F) {
    if (!F.ui) { F.ui = { open: [], blame: false }; save(); }
    const u = F.ui, C = F.case, all = u.open.length === C.files.length;
    app.innerHTML = `<h1 class="q">${u.blame ? "Which one grounds it?" : esc(MISSION(C.mission).text)}</h1>
      <div class="files">${C.files.map(f => { const o = u.open.includes(f.id); return `<button class="file ${o ? "o" : ""} ${u.last === f.id ? "just" : ""}" data-f="${f.id}" ${o && !u.blame ? "disabled" : ""}><b>${esc(fileOf(f.id).label)}</b><span>${o ? esc(f.text) : "Tap to open"}</span></button>`; }).join("")}</div>
      ${u.blame ? '<button class="big plainbig" id="undo">GO BACK</button>'
        : all ? '<div class="row"><button class="choice nogo" id="no">NO-GO</button><button class="choice go" id="yes">GO</button></div>'
        : `<p class="say">Open all ${C.files.length} files. Can ${esc(C.tail)} go?</p>`}`;
    $$(".file").forEach(b => b.onclick = () => {
      if (u.blame) return solve(b.dataset.f);
      u.open.push(b.dataset.f); u.last = b.dataset.f; buzz(15); save(); render();
    });
    if ($("#no")) { $("#no").onclick = () => { u.blame = true; u.last = null; save(); render(); }; $("#yes").onclick = () => solve(null); }
    if ($("#undo")) $("#undo").onclick = () => { u.blame = false; save(); render(); };
  },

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
    app.innerHTML = `<h1 class="q">${esc(it.q)}</h1><div class="mid"><div class="read" id="read"></div><div class="unit">${esc(it.unit)}</div><div class="hint" role="status">${u.hint ? esc(u.hint) : ""}</div>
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
    set.onclick = () => {
      const right = vals[u.v] === it.answer;
      if (right || u.hint) return answer(right, right && u.hint && !F.fresh ? { almost: true } : null);
      u.hint = vals[u.v] < it.answer ? "Higher. Try once more." : "Lower. Try once more.";
      buzz([60, 50, 60]); save(); render();
    };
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
/* flags saved by the first version only had an id, so fill in the rest */
const flagged = () => S.flags.map(x => x.q ? x : ITEMS[x.id] && Object.assign({ q: ITEMS[x.id].q.replace("{n}", "(some number of)"), a: correctText(ITEMS[x.id]), src: srcOf(ITEMS[x.id]), acs: FACTS[ITEMS[x.id].fact].acs, fact: ITEMS[x.id].fact }, x)).filter(Boolean);
function flagText() {
  return "Checkride Cases: questions for my instructor\n\n" + flagged().map((x, i) => {
    return `${i + 1}. ${x.q}\nAnswer: ${x.a}\nSource: ${x.src}  (${x.acs})\nID: ${x.id}, flagged ${x.on}`;
  }).join("\n\n");
}
function more() {
  app.className = "";
  const list = flagged();
  app.innerHTML = `<h1>Flags and backup</h1><h2>Flagged for my instructor</h2>
    ${list.length ? `<button class="plain" id="share">Share this list</button>` + list.map(x => { const w = FACTS[x.fact] && FACTS[x.fact].watch; return `<div class="fitem"><b>${esc(x.q)}</b>${esc(x.a)}<div class="src">${esc(x.src)} · ${esc(x.acs)}${w ? "<br>" + esc(w) : ""}</div><button class="flag" data-un="${esc(x.id)}">Remove flag</button></div>`; }).join("")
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
    S = upgrade(Object.assign({}, waiting, { screen: "home" })); save(); render();
  };
  $("#file").onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const s = JSON.parse(await file.text());
      if (!valid(s)) throw new Error("not a backup");
      waiting = s; $("#in").textContent = "Tap again to replace my progress";
      note(`That backup has ${s.flights || 0} rounds. This phone has ${S.flights}.`);
    } catch (err) { note("That isn't a backup from this game. Nothing changed."); }
    e.target.value = "";
  };
}

/* ---------- start up ---------- */
window.addEventListener("popstate", () => { if (S.screen !== "home") { S.screen = "home"; save(); render(); } });
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); else if (S.screen === "flight") render(); });
if (S.screen === "landed" || S.screen === "more") S.screen = "home";
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) {
  // a newer version finished downloading: switch to it, but never in the middle of a round
  navigator.serviceWorker.addEventListener("message", e => { if (e.data === "updated" && S.screen === "home") location.reload(); });
  navigator.serviceWorker.register("sw.js").then(r => { if (r.active && navigator.onLine) r.active.postMessage("refresh"); }).catch(() => {});
}
window.__test = { state: () => S, facts: FACTS, items: ITEMS, mastered, render, start: startFlight, answer, rate, next, solve, strength, current, buildCase, tease: newTease };   // used only by tests/play.js
})();

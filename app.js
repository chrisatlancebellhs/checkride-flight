"use strict";
(() => {
/* ============================================================
   AIRWORTHY: game code. Words, rules and prices are in questions.js.
   ============================================================ */
const app = document.getElementById("app"), bar = document.getElementById("bar");
const KEY = "checkride-flight-v1";       // same key as before, so progress carries over
const GAPS = [0, 1, 3, 7, 16, 35];       // days until a topic needs to come up again
const C = window.CONTENT;
if (!C || !C.papers) {
  app.innerHTML = '<h1 class="q">The questions file has a typo.</h1><p class="lead">Undo your last edit to questions.js, then reopen the app. Your progress is safe.</p>';
  return;
}
const FACTS = {}, ORAL = {}, PAPER = {}, EVENT = {}, TRIP = {}, GROUP = {};
C.groups.forEach(g => g.facts.forEach(id => { GROUP[id] = g; }));
C.facts.forEach(f => { FACTS[f.id] = f; f.oral.forEach(o => { ORAL[o.id] = Object.assign({ fact: f.id }, o); }); });
C.papers.concat(C.pilots, C.weather, C.route).forEach(p => PAPER[p.id] = p); C.events.forEach(e => EVENT[e.id] = e); C.trips.concat(C.rentals).forEach(t => TRIP[t.id] = t);
const PERK = {}; C.perks.forEach(p => PERK[p.id] = p); C.weather.concat(C.route).forEach(q => { q.wx = true; }); C.route.forEach(q => { q.route = true; });

/* ---------- saved state: written to the phone after every tap ---------- */
const fresh = () => ({ v: 1, screen: "home", facts: {}, cats: null, used: {}, flags: [], biz: null, log: [], at: 0, undo: null, old: null, via: "", info: null });
const valid = s => !!s && s.v === 1 && !!s.facts && typeof s.facts === "object" && Array.isArray(s.flags);
function upgrade(s) {
  const n = fresh(); for (const k in n) if (s[k] !== undefined && s[k] !== null) n[k] = s[k];
  if (!["home", "play", "back", "more", "over", "menu"].includes(n.screen)) n.screen = "home";
  for (const id in n.facts) { const r = n.facts[id]; if (r.right === undefined) r.right = Math.min(3, r.lv || 0); if (!r.days) r.days = []; }
  // results by category. An older save gets a head start from what each topic remembers
  if (!n.cats) { n.cats = {}; for (const g of window.CONTENT.groups) { const l = g.facts.map(id => n.facts[id]).filter(r => r && r.seen && (r.right || r.back)).map(r => r.back ? 0 : 1); if (l.length) n.cats[g.name] = l.slice(-6); } }
  return n;
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (valid(s)) return upgrade(s); } catch (e) {} return upgrade(fresh()); }
let S = load(), saveFailed = false;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; } catch (e) { saveFailed = true; } }

/* ---------- helpers ---------- */
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const rnd = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd([0, i]); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const best = (a, f) => a.map(x => [f(x), x]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const $$$ = n => (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");

/* ============================================================
   LEARNING: every decision counts as practice on its topic
   ============================================================ */
const rec = id => S.facts[id] || { right: 0, step: 0, due: 0, seen: false, back: false, days: [] };
function record(id, how) {                 // ok | kinda | miss | met
  if (how === "ok" && S.biz.t && S.biz.t.redo) return;       // you saw the answer, then took it back
  const helped = how === "ok" && S.biz.t && (S.biz.t.helped || []).includes(id); if (helped) how = "kinda";      // right, but with help: it comes back to try alone
  const r = Object.assign({}, rec(id)), t = today(), first = !r.seen;
  r.seen = true;
  if (how === "ok") {
    r.right++;
    r.back = false;
    if (first || (r.due <= t && r.missDay !== t)) { r.step = Math.min(r.step + 1, GAPS.length - 1); r.due = t + GAPS[r.step]; }
  } else if (how === "kinda") { r.due = t + 1; if (helped) r.back = true; }
  else { r.step = 0; r.due = t; r.missDay = t; r.back = true; r.missed = (r.missed || 0) + 1; }
  if (S.biz.t && (how === "miss" || helped)) S.biz.t.again = true;
  if (how === "ok" || how === "miss" || helped) { const c = GROUP[id].name; (S.cats[c] = S.cats[c] || []).push(how === "ok" ? 1 : 0); if (S.cats[c].length > 6) S.cats[c].shift(); }
  S.facts[id] = r;
}
const mastered = id => rec(id).days.length >= 2;
/* 0 not met, 1 met, 2 used right, 3 used right three times, 4 said out loud, 5 out loud on two days */
function strength(id) {
  const r = rec(id);
  return !r.seen ? 0 : mastered(id) ? 5 : r.right >= 3 ? (r.days.length ? 4 : 3) : r.right ? 2 : 1;
}
/* ---------- broad first, then hone in ----------
   Every category gets a few questions. Miss two of the last five and it's "weak": it comes up
   a lot more. Four or more with none missed and it's "strong": just a check now and then. */
function standing(name) {
  const l = S.cats[name] || [], last = l.slice(-5), miss = last.filter(x => !x).length;
  return { n: l.length, miss, is: miss >= 2 ? "weak" : l.length < 3 ? "new" : miss || l.length < 4 ? "mid" : "strong" };
}
const push = id => ({ new: 1.5, weak: 2, mid: .5, strong: -1.5 })[standing(GROUP[id].name).is];
const askedAt = name => { const n = (S.biz.catAt || {})[name]; return n === undefined || n > S.biz.n ? -1 : n; };
/* pick the next surprise: the category first, so one weak spot can't crowd out everything else */
function nextEvent(can) {
  const by = {}; can.forEach(e => { const g = GROUP[e.fact].name; (by[g] = by[g] || []).push(e); });
  const names = Object.keys(by), of = k => names.filter(n => standing(n).is === k), fresh = of("new"), weak = of("weak"), rest = names.filter(n => !fresh.includes(n) && !weak.includes(n));
  const old = (l, f) => best(l, n => -askedAt(n) + (f ? f(n) : 0) + Math.random() * 4)[0], roll = Math.random();
  const back = can.filter(e => rec(e.fact).back), unseen = fresh.some(n => !standing(n).n);
  const from = back.length && roll < (unseen ? .25 : .4) ? old([...new Set(back.map(e => GROUP[e.fact].name))])       // a miss comes back
    : fresh.length && (Math.random() < (unseen ? .8 : .6) || !weak.length && !rest.length) ? best(fresh, n => -standing(n).n + Math.random())[0]  // still finding out
    : weak.length && (Math.random() < .7 || !rest.length) ? old(weak, n => standing(n).miss * 4)       // needs work
    : rest.length ? old(rest, n => standing(n).is === "mid" ? 15 : 0) : names[0];                     // a quick check
  return best(by[from] || [], e => want(e.fact) + (rec(e.fact).seen ? 0 : 3) - (S.used[e.id] !== undefined ? 2 : 0))[0];
}
/* how much this topic needs to come up right now */
function want(id) {
  const r = rec(id);
  return (r.back ? 6 : !r.seen ? 2.5 : r.due <= today() ? 3 : 0) + (FACTS[id].weak ? 1.5 : 0) + Math.max(0, 3 - r.right) * .5 + push(id) + Math.random() * 2;
}

/* ============================================================
   THE BUSINESS
   ============================================================ */
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateText = (m, d) => MON[((m % 12) + 12) % 12] + " " + d + ", " + (2027 + Math.floor(m / 12));
const lastDay = m => dateText(m, new Date(Date.UTC(2027, m + 1, 0)).getUTCDate());
const dayNow = () => (S.biz.t && S.biz.t.day) || S.biz.day || 15, todayText = () => dateText(S.biz.month, dayNow());
/* the day of the month a paper was done: always the same for the same paper */
function dayOf(p, id) { if (p.on && p.on[id]) return p.on[id]; let h = 7; for (const c of p.tail + id + p.at[id]) h = (h * 31 + c.charCodeAt(0)) % 9973; return 1 + h % 28; }
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const has = k => !k || S.biz.open.includes(k);
const trips = () => C.trips.filter(t => t.id === "day" || has(t.id));

function newPlane(starter) {
  const L = "ABCDEFGHJKLMNPQRSTUVWXYZ", p = { tail: "N" + rnd([100, 999]) + pick([...L]) + pick([...L]), at: {}, off: {} };
  for (const q of C.papers) {
    if (q.months) p.at[q.id] = S.biz.month - rnd(q.months.start);
    if (q.hours) p.at[q.id] = rnd(q.hours.start);
    if (q.percent) p.at[q.id] = rnd(q.percent.start);
  }
  if (starter) { p.at.annual = S.biz.month - 8; p.at.xpdr = S.biz.month - 26; }   // the first trip has a surprise in it
  return p;
}
function newBiz() {
  S.biz = { cash: 200, month: 2, n: 0, open: [], goal: 0, planes: [], next: 0, kinds: ["annual", "xpdr", "oil"], letter: null, later: 0, talk: 0, ev: 0, lastPaper: null, earned: 0 };
  S.biz.planes.push(newPlane(true));
}
const goalOf = () => { const g = C.goals[S.biz.goal]; return g || { id: "plane", cost: 5000 + 1500 * (S.biz.goal - C.goals.length + 1), name: "Airplane " + (S.biz.planes.length + 1), say: "The fleet keeps growing." }; };

/* what one paper on one airplane means for one trip */
function look(q, plane, trip) {
  if (q.wx) return lookUp(q, plane, trip);
  const v = plane.at[q.id]; let over = false, text, sub = "", edge = false, trap = false;
  if (q.months) {
    const n = S.biz.month - v; over = n > q.months.limit; edge = n === q.months.limit && !q.months.noEdge; trap = !over && !edge && n > q.months.trap;
    text = dateText(v, dayOf(plane, q.id));
    sub = (q.months.noEdge ? "" : `Good through ${lastDay(v + q.months.limit)}\n`) + `Today: ${todayText()}`;
  } else if (q.hours) { over = v > q.hours.limit; text = v + " flight hours"; }
  else if (q.percent) { over = v >= q.percent.limit; text = v + " percent of its life used"; }
  else { over = !!plane.off[q.id]; text = over ? q.off : q.good; }
  const how = trap ? "legal" : !over ? "ok" : q.on.includes(trip) ? "bad" : "legal";
  return { id: q.id, how, over, edge, text, sub };
}
/* the weather on one trip, picked when the trip was made */
function lookUp(q, p, trip) {
  const w = (p.wx || {})[q.id] || ["good", q.good[0]];
  return { id: q.id, how: w[0] === "bad" ? (q.on.includes(trip) ? "bad" : "legal") : w[0] === "trap" ? "legal" : "ok", over: false, edge: false, text: w[1], sub: "", legal: w[2] };
}
const wxRows = p => Object.keys(p.wx || {}).map(k => PAPER[k]).filter(Boolean);
/* choose the sky for a trip: at most one line of weather, and only a problem if nothing else is */
function sky(p, trip, clean) {
  const B = S.biz; p.wx = {};
  if (!B.sky || B.wn && Math.random() < (B.route ? .1 : .25)) return;
  B.wn = (B.wn || 0) + 1;
  if (B.wn % 2 === 0 && Object.values(S.facts).filter(r => r.back).length <= 3) { const q = (B.route ? C.route.filter(q => (!q.air || B.air) && (!q.perf || B.perf) && (!q.sys || B.sys) && (!q.hum || B.hum) && (!q.apt || B.apt)).concat(C.weather) : C.weather).find(q => !B.wkinds.includes(q.id) && has(q.needs)); if (q) { B.wkinds.push(q.id); B.wfresh = q.id; } }
  const some = B.wkinds.map(k => PAPER[k]).filter(q => q && has(q.needs) && !(q.hide || []).includes(trip) && (!q.cold || [11, 0, 1].includes(((B.month % 12) + 12) % 12)));
  // the plan and the sky take turns
  const plan = some.filter(q => q.route), can = plan.length && Math.random() < .6 ? plan : some;
  const q = best(can, q => want(q.fact) + (q.id === B.wfresh ? 6 : 0) - (q.id === B.lastWx ? 4 : 0))[0]; if (!q) return;
  B.lastWx = q.id; if (q.id === B.wfresh) B.wfresh = null;
  const r = Math.random(), k = clean && (B.wn === 1 || r < .42) ? "bad" : q.trap && r < .75 ? "trap" : "good", v = [].concat(pick(q[k]));
  p.wx[q.id] = [k, v[0].replace("{d}", String(B.day).padStart(2, "0")), v[1]];
}
/* the weather goes on top, and a full clipboard gives up something routine for it */
function addSky(rows, p, trip) {
  wxRows(p).forEach(q => { if (rows.length >= 5) { const i = rows.findIndex(id => look(PAPER[id], p, trip).how === "ok"); if (i < 0) { p.wx = {}; return; } rows.splice(i, 1); } rows.unshift(q.id); });
  return rows;
}
const legalWhy = (q, x) => x.legal || q.legal || "";

/* ---------- upgrades: a small one after every few good calls, yours to keep ---------- */
const perks = () => (S.biz.perks || []).map(id => PERK[id]).filter(Boolean);
const plus = k => perks().reduce((s, p) => s + (p.adds[k] || 0), 0), times = k => perks().reduce((s, p) => p.adds[k] === undefined ? s : s * p.adds[k], 1);
const extra = (trip, renter) => plus("all") + plus(renter ? "rent" : "own") + (/^NIGHT/.test(TRIP[trip].when) ? plus("night") : 0);
const fixCost = q => Math.round(q.fix.cost * (q.route ? 1 : q.wx ? times("wait") : times("fix")) / 5) * 5;
/* not sure? pay your instructor for the rule, then make the call yourself. Topics you've never met are free. */
const askCost = fact => rec(fact).seen ? Math.min(S.biz.cash, Math.round(4 * (1 + .15 * S.biz.goal)) * 10) : 0;
const askButton = fact => { const c = askCost(fact); return `<button class="callin" id="ask"><span>Not sure? Call for help</span> <b>${c ? $$$(-c) : "FREE"}</b></button>`; };
function ask(fact, id) { const B = S.biz, t = B.t; B.cash -= askCost(fact); (t.helped = t.helped || []).push(fact); (t.asked = t.asked || []).push(id); buzz(25); save(); render(); }
const told = say => `<div class="told"><b>Your instructor says:</b><p>${esc(say)}</p></div>`;
const advice = (q, x, p) => (q.months && x.sub && !q.months.noEdge ? "Good through " + lastDay(p.at[q.id] + q.months.limit) + ". " : "") + (x.how === "bad" ? q.why : x.how === "legal" ? legalWhy(q, x) : FACTS[q.fact].learn);
/* one star per turn, never lost to a mistake */
function star() { const B = S.biz, t = B.t; if (t.star || t.redo) return; t.star = true; B.good = (B.good || 0) + 1; if (plus("smart")) { const d = t.delta || 0; money(plus("smart")); t.delta += d; } }
const pips = () => { const n = Math.min(C.perkEvery, S.biz.good || 0); return `<small class="pips">${"★".repeat(n)}${"☆".repeat(C.perkEvery - n)} ${n >= C.perkEvery ? "upgrade ready!" : "to an upgrade"}</small>`; };

const active = () => S.biz.kinds.map(k => PAPER[k]).filter(q => q && has(q.needs));
/* the clipboard: every real problem is always on it */
function clipboard(plane, trip) {
  const B = S.biz, size = Math.min(5, 3 + Math.floor(B.n / 8)), shown = B.trapAt || (B.trapAt = {});
  let all = active().map(q => look(q, plane, trip)), bad = all.filter(x => x.how === "bad");
  // never more than two problems at once: your mechanic quietly takes care of the rest
  best(bad, x => want(PAPER[x.id].fact)).slice(2).forEach(x => { const q = PAPER[x.id]; fixPaper(plane, q); if (q.months) plane.at[q.id] = B.month - rnd([1, 6]); });
  all = active().map(q => look(q, plane, trip)); bad = all.filter(x => x.how === "bad");
  // legal things that look bad, but not the same one trip after trip
  const legal = best(all.filter(x => x.how === "legal" && !(shown[x.id] > B.n - 5)), x => want(PAPER[x.id].fact) - (shown[x.id] ? 1 : 0)).slice(0, bad.length ? 1 : pick([1, 1, 2]));
  legal.forEach(x => { shown[x.id] = B.n; });
  const out = bad.concat(legal);
  for (const x of best(all.filter(x => x.how === "ok"), x => (x.edge && !stale(x.id) ? 9 : 0) + want(PAPER[x.id].fact))) if (out.length < Math.max(size, bad.length)) out.push(x);
  out.filter(x => x.edge && x.how === "ok" && !stale(x.id)).forEach(x => { (B.edgeAt || (B.edgeAt = {}))[x.id] = B.n; });
  return shuffle(out).map(x => x.id);
}
function fixPaper(plane, q) {
  if (plane.off) delete plane.off[q.id]; if (plane.on) delete plane.on[q.id];
  if (q.wx) plane.wx[q.id] = ["good", q.good[0]];
  if (q.months) plane.at[q.id] = S.biz.month;
  if (q.hours) plane.at[q.id] = 0;
  if (q.percent) plane.at[q.id] = 0;
  if (q.id === "annual" && PAPER.hours) plane.at.hours = 0;       // an annual also counts as the 100-hour
}

const stale = id => ((S.biz.edgeAt || {})[id] || -99) > S.biz.n - 10;      // seen its last-day puzzle lately
/* ---------- time passes; something may break or run out ---------- */
function newDay(moved) { const B = S.biz; B.day = moved || !B.day ? rnd([2, 20]) : Math.min(28, B.day + rnd([1, 4])); }
function passTime() {
  const B = S.biz, was = B.month;
  if (B.next % B.planes.length === 0) {
    // skip ahead one to three months, choosing the skip that brings up what you need most
    const worth = k => active().filter(q => q.months).reduce((s, q) => s + B.planes.reduce((a, p) => {
      const was = B.month - p.at[q.id], now = was + k; return a + (was <= q.months.limit && now > q.months.limit ? 3 + want(q.fact) : now === q.months.limit && !stale(q.id) ? 1 : 0);
    }, 0), 0);
    B.month += best([1, 2, 3], k => Math.min(5, worth(k)) * .5 - k * .7 + Math.random() * 4)[0];
  }
  newDay(B.month !== was);
}
function wearAndTear(plane, trip) {
  const B = S.biz, qs = active();
  if (qs.some(q => look(q, plane, trip).how === "bad")) return;    // one real problem at a time is plenty
  if (Math.random() < .68) {
    // more than half the time, something that looks bad but is legal for this trip
    let can = qs.filter(q => q.off && !plane.off[q.id] && q.id !== B.lastPaper);
    const traps = can.filter(q => !q.on.includes(trip)); if (traps.length && Math.random() < .6) can = traps;
    const fresh = can.filter(q => !rec(q.fact).seen); if (fresh.length && Math.random() < .5) can = fresh;     // nothing waits forever
    const q = best(can, q => want(q.fact))[0];
    if (q) { plane.off[q.id] = true; B.lastPaper = q.id; }
  }
}

/* ---------- what happens next ---------- */
function turn(t) { S.biz.t = Object.assign({ phase: "ask" }, t); save(); render(); }
function nextTurn() {
  const B = S.biz, g = goalOf();
  if (!B.told) { B.told = true; return turn({ type: "plan" }); }
  B.n++;
  if (B.letter) { const l = B.letter; B.letter = null; return turn({ type: "letter", l }); }
  if ((B.good || 0) >= C.perkEvery) {
    B.good -= C.perkEvery; S.undo = null;
    const left = C.perks.filter(p => !(B.perks || []).includes(p.id) && (p.id !== "lights" || has("night")));
    return turn({ type: "perk", two: shuffle(left).slice(0, 2).map(p => p.id) });
  }
  if (B.focus && B.focus.length) { const q = drill(B.focus.shift()); if (q) return turn(q); }
  if (B.cash >= g.cost && B.n >= B.later) return turn({ type: "buy" });
  // new kinds of paperwork arrive one at a time, once the open misses are under control
  if (B.n % 3 === 0 && Object.values(S.facts).filter(r => r.back).length <= 2) {
    const q = C.papers.find(q => !B.kinds.includes(q.id) && has(q.needs)); if (q) B.kinds.push(q.id);
  }
  if (B.n - B.talk >= 6) { const o = examiner(); if (o) { B.talk = B.n; return turn({ type: "oral", id: o.id, shown: false }); } }
  const sweep = B.apt && C.groups.some(g => !standing(g.name).n);      // the first look around goes quicker
  if (B.n - B.ev >= (sweep ? 1 : 2) && Math.random() < (sweep ? .7 : B.n > 25 ? .8 : .62)) {
    const e = nextEvent(C.events.filter(e => (S.used[e.id] === undefined || B.n - S.used[e.id] > 10 || S.used[e.id] > B.n)
      && (B.sky || !isSky(e.fact)) && (B.route || !isRoute(e.fact)) && (B.air || !isAir(e.fact)) && (B.perf || !isPerf(e.fact)) && (B.sys || !isSys(e.fact)) && (B.hum || !isHum(e.fact)) && (B.apt || !isApt(e.fact)) && (e.fact !== "hundred" || has("lesson")) && (e.fact !== "flaps" || has("night"))));
    if (e) { B.ev = B.n; (B.catAt = B.catAt || {})[GROUP[e.fact].name] = B.n; S.used[e.id] = B.n; return turn({ type: "event", id: e.id, order: shuffle(e.picks.map((_, i) => i)) }); }
  }
  if (B.n >= 9 && B.met && !B.sky) { B.sky = true; B.wn = 0; B.wkinds = ["w-ceil", "w-vis"]; return turn({ type: "meet", sky: true }); }
  if (B.sky && !B.route && B.wn >= 7 && B.n >= 26) { B.route = true; B.routeAt = B.n; B.wkinds.push("r-fuel"); B.wfresh = "r-fuel"; return turn({ type: "meet", route: true }); }
  if (B.route && !B.air && B.n >= Math.max(34, (B.routeAt || 0) + 8)) { B.air = true; B.airAt = B.n; B.wkinds.push("a-b"); B.wfresh = "a-b"; return turn({ type: "meet", air: true }); }
  if (B.air && !B.perf && B.n >= Math.max(42, (B.airAt || 0) + 8)) { B.perf = true; B.perfAt = B.n; B.wkinds.push("f-wt"); B.wfresh = "f-wt"; return turn({ type: "meet", perf: true }); }
  if (B.perf && !B.sys && B.n >= Math.max(50, (B.perfAt || 0) + 8)) { B.sys = true; B.sysAt = B.n; B.wkinds.push("s-fuel"); B.wfresh = "s-fuel"; return turn({ type: "meet", sys: true }); }
  if (B.sys && !B.hum && B.n >= Math.max(58, (B.sysAt || 0) + 8)) { B.hum = true; B.humAt = B.n; B.wkinds.push("h-nap"); B.wfresh = "h-nap"; return turn({ type: "meet", hum: true }); }
  if (B.hum && !B.apt && B.n >= Math.max(66, (B.humAt || 0) + 8)) { B.apt = true; B.wkinds.push("q-ctaf"); B.wfresh = "q-ctaf"; return turn({ type: "meet", apt: true }); }
  // renters start walking in once the airplane side makes sense
  if (B.n >= 5) {
    if (!B.met) { B.met = true; B.rn = 0; B.rkinds = ["p-review", "p-med40", "p-land"]; return turn({ type: "meet" }); }
    const newer = C.pilots.some(q => !rec(q.fact).seen);
    if (B.rn === 0 || Math.random() < (newer ? .62 : .5)) return renterJob();
  }
  job();
}
/* everything missed or answered with help, until you get it right on your own */
const comingBack = () => Object.keys(S.facts).filter(id => FACTS[id] && S.facts[id].back).sort((a, b) => (S.facts[b].missed || 0) - (S.facts[a].missed || 0));
function drill(id, peek) {
  const B = S.biz, old = x => S.used[x.id] === undefined || S.used[x.id] > B.n ? -1 : S.used[x.id];
  const e = C.events.filter(e => e.fact === id).sort((a, b) => old(a) - old(b))[0], o = Object.values(ORAL).filter(o => o.fact === id).sort((a, b) => old(a) - old(b))[0];
  if (peek) return e || o;
  if (e) { S.used[e.id] = B.n; return { type: "event", id: e.id, order: shuffle(e.picks.map((_, i) => i)) }; }
  return o ? { type: "oral", id: o.id, shown: false } : null;
}
function examiner() {
  const ids = Object.keys(FACTS).filter(id => rec(id).right > 0 && !rec(id).days.includes(today()));
  const f = best(ids, id => want(id) + (rec(id).right >= 3 ? 4 : 0) - (rec(id).talk === today() ? 6 : 0) - (askedAt(GROUP[id].name) >= S.biz.n - 12 && askedAt(GROUP[id].name) >= 0 ? 2 : 0))[0];
  return f && best(Object.values(ORAL).filter(o => o.fact === f), o => (S.used[o.id] === undefined ? 5 : 0) + Math.random())[0];
}
function job() {
  const B = S.biz; passTime();
  const plane = B.next % B.planes.length; B.next = plane + 1;
  const open = trips(), p = B.planes[plane];
  // lean toward the kind of trip that makes the airplane's state interesting
  const trip = B.n < 3 ? C.trips[0] : best(open, t => Math.random() * 3 + active().reduce((s, q) => { const x = look(q, p, t.id); return s + (x.how === "legal" ? .8 : x.how === "bad" ? 1 : 0); }, 0))[0];
  sky(p, trip.id, !active().some(q => look(q, p, trip.id).how === "bad"));
  if (B.n > 1 && !wxRows(p).some(q => look(q, p, trip.id).how === "bad")) wearAndTear(p, trip.id);
  const rows = addSky(clipboard(p, trip.id), p, trip.id), bad = rows.some(id => look(PAPER[id], p, trip.id).how === "bad");
  const rush = B.n > 3 && Math.random() < (bad ? .22 : .1) * times("rush");
  const pay = Math.round(rnd(trip.pay) * (1 + .08 * B.goal) * (rush ? 3 : 1) / 10) * 10 + extra(trip.id, false);
  turn({ type: "job", day: B.day, plane, trip: trip.id, city: pick(C.cities), rows, pay, rush, was: rows.filter(id => look(PAPER[id], p, trip.id).how === "bad"), fixed: [], msg: null });
}

/* ---------- a renter walks in with their own paperwork ---------- */
function renterPapers(r, trip) {
  return S.biz.rkinds.map(k => PAPER[k]).filter(q => q && has(q.needs) && !(q.hide || []).includes(trip) && (!q.med || q.med === r.med) && q.notMed !== r.med && (!q.hp || q.hp === r.hp) && !(q.without && r.off[q.without]));
}
function renterJob() {
  const B = S.biz; B.rn++; newDay(false);
  if ((B.rn % 2 === 0 || B.rn > 1 && B.rkinds.every(k => rec(PAPER[k].fact).right)) && Object.values(S.facts).filter(r => r.back).length <= 3) {
    const q = C.pilots.find(q => !B.rkinds.includes(q.id) && has(q.needs));
    if (q) { B.rkinds.push(q.id); if (q.id === "p-course") B.rkinds.push("p-exam"); B.fresh = q.id; }
  }
  const known = B.rkinds.map(k => PAPER[k]), fresh = B.fresh && PAPER[B.fresh]; B.fresh = null;
  const kind = key => (fresh && fresh[key]) || pick([...new Set(known.map(q => q[key]).filter(Boolean))]) || null;
  const r = { tail: pick(C.names.filter(n => n !== B.lastName)), at: {}, off: {}, med: kind("med"), hp: kind("hp") }; B.lastName = r.tail;
  for (const q of C.pilots) if (q.months) r.at[q.id] = B.month - (Math.random() < .25 && !q.months.noEdge && !q.months.trap ? q.months.limit : rnd([2, (q.months.trap || q.months.limit) - 2]));
  const trip = best(C.rentals.filter(t => has(t.needs)), t => Math.random() * 2 + (fresh && fresh.on.includes(t.id) ? 2 : 0) + (t.id === "rnight" ? .5 : 0))[0];
  const spoil = q => { if (q.months) r.at[q.id] = B.month - q.months.limit - rnd([1, Math.random() < .5 ? 2 : 9]); else r.off[q.id] = true; };
  const live = () => renterPapers(r, trip.id), worth = q => want(q.fact) + (q === fresh ? 5 : 0);
  const roll = Math.random(), canBreak = live().filter(q => q.on.includes(trip.id));
  if (B.rn === 1) spoil(PAPER["p-review"]);
  else if (roll < .55 && canBreak.length) { spoil(best(canBreak, worth)[0]); if (roll < .08) { const q = pick(live().filter(q => q.on.includes(trip.id))); if (q) spoil(q); } }
  if (B.rn > 1 && (roll >= .55 && roll < .92 || roll < .18)) {
    const q = best(live().filter(q => q.months ? q.months.trap && r.at[q.id] > B.month - q.months.trap : !q.on.includes(trip.id)), worth)[0];
    if (q) { if (q.months) r.at[q.id] = B.month - rnd([q.months.trap + 1, q.months.limit - 1]); else r.off[q.id] = true; }
  }
  const all = live().map(q => look(q, r, trip.id)), size = Math.min(5, 3 + Math.floor(B.rn / 4)), rows = all.filter(x => x.how !== "ok");
  for (const x of best(all.filter(x => x.how === "ok"), x => (x.edge ? 9 : 0) + worth(PAPER[x.id]))) if (rows.length < size) rows.push(x);
  sky(r, trip.id, !rows.some(x => x.how === "bad"));
  const ids = addSky(shuffle(rows).map(x => x.id), r, trip.id), bad = ids.map(id => look(PAPER[id], r, trip.id)).filter(x => x.how === "bad"), rush = B.rn > 2 && Math.random() < (bad.length ? .22 : .1) * times("rush");
  turn({ type: "job", day: B.day, renter: r, plane: 0, trip: trip.id, city: pick(C.cities), rows: ids, pay: Math.round(rnd(trip.pay) * (1 + .08 * B.goal) * (rush ? 3 : 1) / 10) * 10 + extra(trip.id, true), rush, was: bad.map(x => x.id), fixed: [], msg: null });
}

/* ---------- looking back, and taking back a choice ---------- */
const subject = t => t.renter || S.biz.planes[t.plane];
function mark() { S.undo = { biz: JSON.stringify(S.biz), facts: JSON.stringify(S.facts), cats: JSON.stringify(S.cats), oral: S.biz.t.type === "oral" }; }
function logIt(e) { S.log.unshift(e); S.log.length = Math.min(S.log.length, 20); }
function undo() {
  if (!S.undo) return;
  S.biz = JSON.parse(S.undo.biz);
  // money and time go back; a miss still comes around again, because that's how it sticks
  if (S.undo.oral) { S.facts = JSON.parse(S.undo.facts); if (S.undo.cats) S.cats = JSON.parse(S.undo.cats); } else S.biz.t.redo = true;
  S.undo = null; S.log.shift(); S.screen = "play"; shownCash = null; buzz(25); save(); render();
}
function logJob(t, you, right) {
  const p = subject(t), rows = t.rows.map(id => look(PAPER[id], p, t.trip)), key = rows.filter(x => x.how !== "ok"), bad = rows.filter(x => x.how === "bad"), main = PAPER[(bad[0] || key[0] || rows.find(x => x.edge) || {}).id];
  const until = (bad.length ? bad : key.length ? key : rows.filter(x => x.edge)).filter(x => x.sub && !PAPER[x.id].months.noEdge).map(x => PAPER[x.id].label + ": good through " + lastDay(p.at[x.id] + PAPER[x.id].months.limit) + ".").join(" ");
  const a = (bad.length ? "No-go. " + bad.map(x => PAPER[x.id].why).join(" ") : "Go. " + (key.length ? key.map(x => legalWhy(PAPER[x.id], x)).join(" ") : "Everything was legal.")) + (until ? " " + until : "");
  t.all = rows.map(x => { const q = PAPER[x.id]; return [q.label, x.text, x.how, x.id, advice(q, x, p)]; });
  logIt({ when: TRIP[t.trip].when, today: todayText(), q: tripName(t), rows: t.all, you, right, a, src: [...new Set((bad.length ? bad : key).map(x => PAPER[x.id].src))].join("; "),
    flag: main ? paperFlag(t, main, rows.find(x => x.id === main.id).text, a) : null });
}

/* ---------- decisions ---------- */
function afterTrip(p) {
  for (const q of C.papers) { if (q.hours) p.at[q.id] += rnd(q.hours.each); if (q.percent) p.at[q.id] += rnd(q.percent.each); }
  for (const id in p.off) if (!PAPER[id].on.length || Math.random() < .25 && look(PAPER[id], p, S.biz.t.trip).how === "legal") delete p.off[id];
}
const money = n => { const B = S.biz, was = B.cash; B.cash = Math.max(0, B.cash + n); if (n > 0) B.earned += n; B.t.delta = B.cash - was; };
function result(r) { S.biz.t.phase = "result"; S.biz.t.r = r; save(); render(); }

function flyIt() {
  mark();
  const B = S.biz, t = B.t, p = subject(t), rows = t.rows.map(id => look(PAPER[id], p, t.trip));
  const bad = best(rows.filter(x => x.how === "bad"), x => want(PAPER[x.id].fact)), legal = rows.filter(x => x.how === "legal"), edge = rows.filter(x => x.edge && x.how === "ok" && PAPER[x.id].on.includes(t.trip));
  logJob(t, t.renter ? "Let them fly" : "Fly it", !bad.length);
  if (bad.length) {
    const q = PAPER[bad[0].id], first = !rec(q.fact).seen;
    bad.forEach(x => record(PAPER[x.id].fact, "miss"));
    const hit = { paper: q.id, text: bad[0].text, sub: bad[0].sub, tail: p.tail, trip: tripText(t), fine: Math.round(Math.max(150, Math.min(B.cash * .3, 200 + 90 * B.goal)) * times("fine") / 10) * 10 };
    if (!t.renter) afterTrip(p);
    if (first) { t.delta = 0; buzz([90, 70, 90]); return result({ kind: "warn", hit }); }
    if (!q.wx && Math.random() < .3) { money(t.pay); B.letter = hit; buzz(45); return result({ kind: "uneasy", hit }); }
    money(-hit.fine); buzz([120, 60, 120, 60, 200]); return result({ kind: "caught", hit });
  }
  legal.concat(edge).forEach(x => record(PAPER[x.id].fact, "ok"));
  money(t.pay); star(); if (!t.renter) afterTrip(p); buzz(t.rush ? [40, 50, 40, 50, 160] : [35, 40, 35]);
  const show = legal[0] || edge[0];
  result({ kind: "paid", show: show ? { paper: show.id, text: show.text, sub: show.sub, legal: show.legal, edge: !legal[0] } : null, quick: !show || rec(PAPER[show.id].fact).right > 5 });
}
function passUp() {
  mark();
  const B = S.biz, t = B.t, p = subject(t), rows = t.rows.map(id => look(PAPER[id], p, t.trip));
  const bad = rows.find(x => x.how === "bad"), legal = rows.find(x => x.how === "legal");
  logJob(t, t.renter ? "Say no" : "Turn it down", !!bad);
  t.delta = 0; buzz(30);
  if (bad) { record(PAPER[bad.id].fact, "kinda"); return result({ kind: "safe", hit: { paper: bad.id, text: bad.text, sub: bad.sub } }); }
  if (legal) record(PAPER[legal.id].fact, "miss");
  result({ kind: "missed", show: legal ? { paper: legal.id, text: legal.text, sub: legal.sub, legal: legal.legal } : null });
}
function doFix(id) {
  mark();
  const B = S.biz, t = B.t, p = subject(t), q = PAPER[id], x = look(q, p, t.trip);
  if (x.how === "bad") { record(q.fact, "ok"); star(); t.msg = { good: true, text: "Good catch. " + q.why, src: q.src }; buzz([35, 40, 35]); }
  else if (x.how === "legal") { record(q.fact, "miss"); t.msg = { good: false, text: (q.wx ? "It was fine. " : "It was legal for this trip. ") + legalWhy(q, x), src: q.src }; buzz([90, 70]); }
  else { record(q.fact, "miss"); t.msg = { good: false, text: "That one was still good. Its clock starts over.", src: q.src }; if (!q.months && !q.hours && !q.percent) t.msg.text = "Nothing was wrong with that one."; buzz(60); }
  const a = x.how === "bad" ? q.why : x.how === "legal" ? (q.wx ? "It was fine. " : "It was legal for this trip. ") + legalWhy(q, x) : "Nothing was wrong with it.";
  logIt({ when: TRIP[t.trip].when, today: todayText(), q: tripName(t), rows: [[q.label, x.text, x.how]], you: q.fix.say, right: x.how === "bad", a, src: q.src, flag: paperFlag(t, q, x.text, (x.how === "bad" ? "No-go. " : "Go. ") + a) });
  B.cash = Math.max(0, B.cash - fixCost(q));
  fixPaper(p, q); if (q.months) (p.on || (p.on = {}))[id] = dayNow(); if (id === "annual" && p.at.hours !== undefined) p.at.hours = 0; t.fixed.push(id); t.phase = "ask"; t.sel = null; save(); render();
}
const tripName = t => TRIP[t.trip].text.replace("{city}", t.city).replace("{name}", t.renter ? t.renter.tail : "");
const tripText = t => TRIP[t.trip].when + ". " + tripName(t);
const whenTag = w => `<p class="when ${/^NIGHT/.test(w) ? "night" : ""}">${esc(w)}</p>`, when = id => whenTag(TRIP[id].when);

/* ============================================================
   SCREENS
   ============================================================ */
let shownCash = null;
function render() {
  const t = S.biz && S.biz.t;
  if (S.screen === "play" && !t) S.screen = "home";
  document.body.className = S.screen; sheet();
  app.onclick = null;
  const key = [S.screen, S.at, t && S.screen === "play" ? [S.biz.n, t.type, t.phase, t.shown] : "", S.info ? "info" : ""].join();
  if (shownKey !== null && key !== shownKey) shownAt = performance.now();
  document.body.classList.toggle("settle", shownKey !== null && key !== shownKey);
  shownKey = key;
  app.className = S.screen === "play" ? t.type + " " + t.phase : "";
  drawBar();
  if (S.screen === "home") home(); else if (S.screen === "more") more(); else if (S.screen === "back") back(); else if (S.screen === "over") over(); else if (S.screen === "menu") menu(); else SCREEN[t.type](t);
}

/* money on the left, what you're saving for on the right */
function drawBar() {
  if (S.screen !== "play") { bar.innerHTML = ""; shownCash = null; return; }
  const B = S.biz, g = goalOf(), full = Math.min(100, B.cash / g.cost * 100);
  if (!bar.firstChild) { bar.innerHTML = '<b></b><div class="goal"><span></span><i><u></u></i></div><button id="menu">MENU</button>'; bar.querySelector("#menu").onclick = () => { S.via = "menu"; S.screen = "menu"; save(); render(); history.pushState({ s: "menu" }, ""); }; }
  bar.querySelector("span").textContent = g.name + " " + $$$(g.cost);
  bar.querySelector("u").style.width = full + "%";
  const el = bar.querySelector("b"), from = shownCash === null ? B.cash : shownCash, to = B.cash; shownCash = to;
  if (from === to || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = $$$(to); return; }
  const t0 = performance.now();                      // count the money up or down
  (function step(now) { const k = Math.min(1, (now - t0) / 500); el.textContent = $$$(from + (to - from) * k); if (k < 1 && shownCash === to) requestAnimationFrame(step); })(t0);
}
/* anywhere on a result screen moves on, except the very tap that opened it */
function tapOn(fn) { const opener = window.event; app.onclick = e => { if (e !== opener) fn(); }; }
/* A tap only counts if the finger came down after this screen had been up for a moment.
   That way a tap meant for the last screen can never pick an answer on this one. */
const SETTLE = 450;
let shownKey = null, shownAt = -1e9, downAt = 0;
document.addEventListener("pointerdown", () => { downAt = performance.now(); }, true);
document.addEventListener("click", e => { if (e.detail > 0 && downAt < shownAt + SETTLE) { e.stopPropagation(); e.preventDefault(); } }, true);
const CHECK = '<svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29" fill="#00693B"/><path d="M17 32l10 10 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WARN = '<svg viewBox="0 0 62 62"><path d="M31 5 59 55H3Z" fill="#0A1420" stroke="#0A1420" stroke-width="5" stroke-linejoin="round"/><path d="M31 22v16M31 46.500v.5" stroke="#FFC90E" stroke-width="7" stroke-linecap="round"/></svg>';

/* where "back" goes: to the game if you came from its menu, otherwise the first screen */
const leave = () => { S.screen = S.via === "menu" && S.biz && S.biz.t ? "play" : "home"; if (S.screen === "home") S.via = ""; save(); render(); };
function menu() {
  app.innerHTML = `<div class="mid left"><h1 class="q">Menu</h1><p class="lead">Your game is saved.</p></div>
    <button class="big plainbig" id="look" ${S.log.length ? "" : "disabled"}>LOOK BACK</button><button class="big plainbig" id="more">PROGRESS</button><button class="big plainbig" id="again">START OVER</button><button class="big" id="game">BACK TO GAME</button>`;
  const go = s => () => { S.at = 0; S.screen = s; save(); render(); };
  $("#look").onclick = go("back"); $("#more").onclick = go("more"); $("#again").onclick = go("over"); $("#game").onclick = leave;
}
function home() {
  const B = S.biz;
  app.innerHTML = `<div class="mid cover">${B ? `<p class="kicker">${B.planes.length} ${B.planes.length === 1 ? "AIRPLANE" : "AIRPLANES"}</p><p class="tail">${$$$(B.cash)}</p>${perks().length ? `<p class="shop">${perks().map(p => p.icon).join(" ")}</p>` : ""}` : ""}<h1 class="q">${won() ? "You built a full flight school." : esc(C.mission)}</h1>${ladder()}</div>
    <button class="big fly" id="play">PLAY</button><div class="links"><button class="link" id="more">Progress and backup</button>${B || S.old ? `<button class="link" id="again">Start over</button>` : ""}</div>`;
  if ($("#again")) $("#again").onclick = () => { S.via = ""; S.screen = "over"; save(); render(); history.pushState({ s: "over" }, ""); };
  $("#play").onclick = () => {
    if (!S.biz) newBiz();
    S.screen = "play"; history.pushState({ s: "play" }, "");
    if (!S.biz.t) nextTurn(); else { save(); render(); }
  };
  $("#more").onclick = () => { S.via = ""; S.screen = "more"; save(); render(); history.pushState({ s: "more" }, ""); };
}

/* the whole game in one picture: what you're building, and which step you're on */
function ladder() {
  const at = S.biz ? S.biz.goal : 0;
  return `<ol class="ladder">${C.goals.map((g, i) => `<li class="${i < at ? "done" : i === at ? "now" : ""}"><b>${i < at ? "✓" : i + 1}</b><span>${esc(g.name)}</span><em>${i < at ? "" : $$$(g.cost)}</em></li>`).join("")}</ol>`;
}
const won = () => S.biz && S.biz.goal >= C.goals.length;

/* ---------- the round i: a plain explanation, then the official words, all inside the game ---------- */
const PICS = window.PICS || {};
const DOCS = window.SOURCES || { docs: {}, cites: {} };
const shortSrc = s => esc(s.replace("Aviation Weather Handbook", "Weather Handbook"));
/* extra = what else was on the screen: { rows: every item on the clipboard } or { ev: the question, with all its choices } */
let infoExtra = null;
function infoButton(fact, src, extra) {
  infoExtra = extra || null; const n = extra ? (extra.rows || EVENT[extra.ev].picks).length : 0;
  return `<button class="info" data-info="${esc(fact)}" data-src="${esc(src)}"><b>i</b><span>${n ? `Learn all ${n}` : FACTS[fact].what ? "What is it?" : "Learn more"}<small>${shortSrc(src)}</small></span></button>`;
}
function openInfo(fact, src, extra) { S.info = Object.assign({ fact, src }, extra); buzz(12); save(); render(); history.pushState({ s: "info" }, ""); }
function closeInfo() { S.info = null; save(); render(); }
function wireInfo() { const extra = infoExtra; $$("[data-info]").forEach(b => b.onclick = e => { e.stopPropagation(); openInfo(b.dataset.info, b.dataset.src, extra); }); }
const MARKS = { ok: "Fine", legal: "Legal", bad: "Problem" }, PICKS = { best: "Right", costly: "Costs more", bad: "Wrong" };
function sheet() {
  let el = document.getElementById("sheet"); const I = S.info, f = I && FACTS[I.fact];
  if (!f) { if (el) el.remove(); S.info = null; return; }
  if (el) return;
  const shown = [], e = I.ev && EVENT[I.ev], rows = (I.rows || []).filter(r => PAPER[r[3]]);
  // a line is indented by how deep it sits in the rule: (a), (1), (i), (A)
  const line = (d, i, hot) => `<p class="d${d.reg && d.p[i][0] ? Math.min(3, d.p[i][0].split("/").length - 1) : 0} ${hot ? "hot" : ""}">${esc(d.p[i][1])}</p>`;
  const part = c => { const [id, hot, lead] = c, d = DOCS.docs[id], n = shown.push(c) - 1; return `<section><h3>${esc(d.t)}</h3><div class="law">${hot.concat(lead).sort((a, b) => a - b).map(i => line(d, i, hot.includes(i))).join("")}</div>${d.reg && hot.length + lead.length < d.p.length ? `<button class="plain" data-whole="${n}">Show the whole rule</button>` : ""}</section>`; };
  const plain = f => `${f.what ? `<h2>What it is</h2>${PICS[f.what.pic] ? `<div class="pic wide">${PICS[f.what.pic]}</div>` : ""}<p class="plainly">${esc(f.what.say)}</p>${f.what.tip ? `<p class="heads"><b>Try this:</b> ${esc(f.what.tip)}</p>` : ""}<h2>The rule</h2>` : ""}<p class="plainly">${esc(f.more || f.learn)}</p>${f.pics ? `<div class="legend">${f.pics.map(([k, say]) => `<figure>${PICS[k] || ""}<figcaption>${esc(say)}</figcaption></figure>`).join("")}</div>` : ""}${f.watch ? `<p class="heads"><b>Heads up:</b> ${esc(f.watch)}</p>` : ""}`;
  const law = (f, src) => {
    let cites = DOCS.cites[src + "|" + f.id] || DOCS.cites[src] || []; const all = [src];
    if (f.what) { cites = cites.concat(DOCS.cites[f.what.src + "|" + f.id] || DOCS.cites[f.what.src] || []); all.push(f.what.src); }
    return cites.length ? `<h2>The official words</h2>${cites.map(part).join("")}<p class="src">Saved in the game, so it works offline. ${cites.some(c => DOCS.docs[c[0]].reg) ? "Regulations from eCFR.gov as of " + esc(new Date(DOCS.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })) + ". " : ""}Source: ${esc(all.join("; "))}.</p>` : `<p class="src">Source: ${esc(src)}</p>`;
  };
  // a card shows its short version; a tap opens the full explanation and the official words right there
  const card = (fact, src, name, mark, how, text, why) => `<article class="card ${how}"><button data-card="${esc(fact)}" data-src="${esc(src)}" aria-expanded="false"><span class="top"><b>${esc(name)}</b>${mark ? `<em>${mark}</em>` : ""}</span>${text ? `<span>${esc(text)}</span>` : ""}<span class="say">${esc(why)}</span><span class="open">Tap to learn more</span></button><div class="inside" hidden></div></article>`;
  const also = (f.also || []).filter(id => FACTS[id]).map(id => card(id, FACTS[id].src, FACTS[id].name, "", "", "", FACTS[id].learn)).join("");
  el = document.createElement("div"); el.id = "sheet"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "More about " + f.name);
  el.innerHTML = `<div class="read" tabindex="0"><p class="tag">LEARN MORE</p>${rows.length ? `<h1 class="q">Everything on this one</h1>${rows.map(r => card(PAPER[r[3]].fact, PAPER[r[3]].src, r[0], MARKS[r[2]], r[2], r[1], r[4])).join("")}`
    : `${e ? `<h1 class="q">${esc(e.q)}</h1>${PICS[e.pic] ? `<div class="pic">${PICS[e.pic]}</div>` : ""}${e.picks.slice().sort((a, b) => (b.how === "best") - (a.how === "best")).map(k => `<div class="card pickd ${k.how === "best" ? "ok" : k.how === "bad" ? "bad" : "legal"}"><span class="top"><b>${esc(k.say)}</b><em>${k.risky ? "Risky" : PICKS[k.how] || "Not best"}</em></span><span class="say">${esc(k.then)}</span></div>`).join("")}<h2>${esc(f.name)}</h2>` : `<h1 class="q">${esc(f.name)}</h1>`}${plain(f)}${also ? `<h2>Goes with this</h2>${also}` : ""}${law(f, I.src)}`}</div><button class="big" id="shut">CLOSE</button>`;
  document.body.append(el);
  el.querySelector("#shut").onclick = closeInfo;
  const wireWhole = box => box.querySelectorAll("[data-whole]").forEach(b => b.onclick = () => {
    const [id, hot, lead] = shown[+b.dataset.whole], d = DOCS.docs[id], text = b.previousElementSibling, whole = b.dataset.open !== "1";
    text.innerHTML = whole ? d.p.map((_, i) => line(d, i, hot.includes(i))).join("") : hot.concat(lead).sort((x, y) => x - y).map(i => line(d, i, hot.includes(i))).join("");
    b.dataset.open = whole ? "1" : ""; b.textContent = whole ? "Show only this part" : "Show the whole rule";
    text.querySelector(".hot").scrollIntoView({ block: "center" });
  });
  wireWhole(el);
  el.querySelectorAll("[data-card]").forEach(b => b.onclick = () => {
    const box = b.nextElementSibling, show = box.hidden, g = FACTS[b.dataset.card]; buzz(12);
    if (show && !box.innerHTML) { box.innerHTML = plain(g) + law(g, b.dataset.src); wireWhole(box); }
    box.hidden = !show; b.setAttribute("aria-expanded", show); b.querySelector(".open").textContent = show ? "Tap to close" : "Tap to learn more"; b.scrollIntoView({ block: "start" });
  });
}

/* a flag keeps the exact words you saw, since every trip is different */
function flagButton(id) { const on = S.flags.some(x => x.id === id); return `<button class="flag" id="flag" aria-pressed="${on}">${on ? "Flagged" : "Flag"}</button>`; }
function wireFlag(id, info) {
  $("#flag").onclick = e => {
    e.stopPropagation();
    const i = S.flags.findIndex(x => x.id === id), on = i < 0;
    if (on) S.flags.push(Object.assign({ id, on: new Date().toISOString().slice(0, 10), acs: FACTS[info.fact].acs }, info)); else S.flags.splice(i, 1);
    save(); buzz(20); e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? "Flagged" : "Flag";
  };
}
/* the shared result screen */
const isSky = fact => FACTS[fact].acs.startsWith("PA.I.C"), isRoute = fact => FACTS[fact].acs.startsWith("PA.I.D"), isAir = fact => FACTS[fact].acs.startsWith("PA.I.E"), isPerf = fact => FACTS[fact].acs.startsWith("PA.I.F"), isSys = fact => FACTS[fact].acs.startsWith("PA.I.G"), isHum = fact => FACTS[fact].acs.startsWith("PA.I.H"), isApt = fact => /^PA\.III?\./.test(FACTS[fact].acs);
const oops = q => q.oops || (q.id === "w-frost" ? "Barely got off the ground" : "Turned back by weather");
const isRenter = fact => FACTS[fact].acs.startsWith("PA.I.A");
function outcome(o) {
  if (S.biz.t.renter) o.rent = true;
  const d = S.biz.t.delta || 0, T = S.biz.t, extra = T.type === "job" && T.all ? { rows: T.all } : T.type === "event" ? { ev: T.id } : null, first = extra && extra.rows && PAPER[extra.rows[0][3]];
  app.innerHTML = `<div class="fb ${o.tone}"><div class="head">${o.icon || ""}<span>${esc(o.head)}</span></div>
    ${d ? `<p class="cash ${d < 0 ? "minus" : ""}">${d > 0 ? "+" : ""}${$$$(d)}${d > 0 && o.rent ? "<small>for renting your airplane</small>" : ""}</p>` : ""}
    ${o.row ? `<div class="exhibit"><b>${esc(o.row[0])}</b><span>${esc(o.row[1])}</span>${o.row[2] ? `<i>${esc(o.row[2])}</i>` : ""}</div>` : ""}${o.why ? `<p class="why">${esc(o.why)}</p>` : ""}${o.note ? `<p class="ans">${esc(o.note)}</p>` : ""}${S.biz.t.again ? `<p class="again">↻ This one will come back</p>` : ""}</div>
    ${o.src || first || S.undo && !o.fixed ? `<div class="under">${o.src ? infoButton(o.flag.info.fact, o.src, extra) : first ? infoButton(first.fact, "Everything on the clipboard", extra) : "<span></span>"}${S.undo && !o.fixed ? `<button class="flag" id="undo">Undo</button>` : ""}${o.src ? flagButton(o.flag.id) : ""}</div>` : ""}<button class="big" id="next">NEXT${pips()}</button>`;
  if ($("#undo")) $("#undo").onclick = e => { e.stopPropagation(); undo(); };
  if (o.src) wireFlag(o.flag.id, o.flag.info);
  if (o.src || first) wireInfo();
  tapOn(nextTurn);
}
const paperFlag = (t, q, text, a) => ({ id: "paper:" + q.id + ":" + t.trip, info: { q: "Today is " + todayText() + ". " + tripText(t) + " " + q.label + ": " + text + ". Can it go?", a, src: q.src, fact: q.fact } });

const SCREEN = {
  plan() {
    app.innerHTML = `<div class="mid left"><p class="tag">YOUR GOAL</p><h1 class="q">${esc(C.mission)}</h1>${ladder()}<p class="lead">Legal trips earn money. Buy all ${C.goals.length} steps to win.</p></div><button class="big" id="next">LET'S GO</button>`;
    tapOn(nextTurn);
  },

  /* pick one of two small upgrades */
  perk(t) {
    const B = S.biz, own = () => `<p class="shop">${perks().map(p => p.icon).join(" ")}</p>`;
    if (t.phase === "result") {
      const p = PERK[t.got];
      app.innerHTML = `<div class="mid"><p class="bigicon">${p ? p.icon : "💵"}</p><h1 class="q">${p ? esc(p.name) + "!" : "Tip jar!"}</h1><p class="lead">${p ? esc(p.does) + "." : "Your regulars left you " + $$$(t.delta) + "."}</p>${perks().length > 1 ? own() : ""}</div><button class="big" id="next">NEXT</button>`;
      return tapOn(nextTurn);
    }
    if (!t.two.length) { app.innerHTML = `<div class="mid left"><p class="tag">${C.perkEvery} GOOD CALLS</p><h1 class="q">Your regulars left something in the tip jar.</h1></div><button class="big" id="tip">OPEN IT</button>`; $("#tip").onclick = () => { money(250 + 50 * B.goal); buzz([40, 50, 160]); result({}); }; return; }
    app.innerHTML = `<div class="mid left"><p class="tag">${C.perkEvery} GOOD CALLS</p><h1 class="q">Pick an upgrade. It's free, and you keep it.</h1></div><div class="picks">${t.two.map(id => { const p = PERK[id]; return `<button class="big pick perk" data-p="${id}"><em>${p.icon}</em><span>${esc(p.name)}<small>${esc(p.does)}</small></span></button>`; }).join("")}</div>`;
    $$(".perk").forEach(b => b.onclick = () => { t.got = b.dataset.p; B.perks = (B.perks || []).concat(t.got); buzz([40, 50, 40, 50, 160]); result({}); });
  },

  meet(t) {
    if (t.apt) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now getting around the airport.</h1><p class="lead">Signs, lights, radio calls, and who goes first. One wrong turn can put you on a runway.</p></div><button class="big" id="next">HEAD OUT TO THE RAMP</button>`;
      return tapOn(nextTurn);
    }
    if (t.hum) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now check the pilot.</h1><p class="lead">Tired, sick, hungover or in a hurry? The airplane can be perfect and the pilot can still be the problem.</p></div><button class="big" id="next">CHECK THE PILOT</button>`;
      return tapOn(nextTurn);
    }
    if (t.sys) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now learn how the airplane works.</h1><p class="lead">Engine, fuel, electricity and instruments. Renters will bring you odd noises and strange gauges.</p></div><button class="big" id="next">OPEN THE HANGAR</button>`;
      return tapOn(nextTurn);
    }
    if (t.perf) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now check what the airplane can do.</h1><div class="pic">${PICS.cg}</div><p class="lead">Too heavy, too hot or too short a runway? Find out before takeoff.</p></div><button class="big" id="next">LOAD IT UP</button>`;
      return tapOn(nextTurn);
    }
    if (t.air) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now read the chart too.</h1><div class="pic">${PICS.b}</div><p class="lead">Busy airports have airspace around them. Each kind has its own way in.</p></div><button class="big" id="next">OPEN THE CHART</button>`;
      return tapOn(nextTurn);
    }
    if (t.route) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now check the flight plan too.</h1><p class="lead">Fuel, altitude, airspace. If the plan won't work, tap that line to change it.</p></div><button class="big" id="next">OPEN THE MAP</button>`;
      return tapOn(nextTurn);
    }
    if (t.sky) {
      app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now check the sky too.</h1><p class="lead">Trips can show a weather report. If it's bad, tap it to wait it out.</p></div><button class="big" id="next">LOOK UP</button>`;
      return tapOn(nextTurn);
    }
    app.innerHTML = `<div class="mid left"><p class="tag">NEW</p><h1 class="q">Now check the pilot too.</h1><p class="lead">Renters pay you to fly your airplane themselves. Rent only to pilots who are legal.</p></div><button class="big" id="next">OPEN THE DOOR</button>`;
    tapOn(nextTurn);
  },

  /* ---------- a trip: fly it, fix something, or turn it down ---------- */
  job(t) {
    const p = subject(t);
    if (t.phase === "result") return jobResult(t);
    if (t.phase === "fix") {
      const q = PAPER[t.sel], x = look(q, p, t.trip);
      app.innerHTML = `<div class="mid left"><p class="tag">${q.route ? "THE PLAN" : q.wx ? "WEATHER" : esc(p.tail)}</p><h1 class="q">${esc(q.label)}</h1><p class="lead">${esc(x.text)}</p>${q.months ? `<p class="today">Today is ${todayText()}</p>` : ""}</div>
        ${(t.asked || []).includes(q.id) ? told({ bad: "That's a problem. ", legal: "That's legal for this trip. ", ok: "This one's fine. " }[x.how] + advice(q, x, p)) : askButton(q.fact)}<button class="big" id="do">${esc(q.fix.say).toUpperCase()} <span class="nb">${fixCost(q) ? $$$(-fixCost(q)) : "FREE"}</span></button><button class="big plainbig" id="undo">GO BACK</button>`;
      if ($("#ask")) $("#ask").onclick = () => ask(q.fact, q.id);
      $("#do").onclick = () => doFix(q.id);
      $("#undo").onclick = () => { t.phase = "ask"; t.sel = null; save(); render(); };
      return;
    }
    app.innerHTML = `<div class="offer"><div>${when(t.trip)}<h1 class="q">${esc(tripName(t))}</h1></div><p class="pay ${t.rush ? "rush" : ""}">${t.rush ? "<small>RUSH</small>" : ""}${$$$(t.pay)}</p></div>
      <p class="hint ${t.msg ? (t.msg.good ? "good" : "") : "tip"}" role="status">${t.msg ? esc(t.msg.text) : (t.renter ? "Paying to rent. Tap one to fix or ask." : esc(p.tail) + ". Tap one to fix or ask.")}</p>
      <p class="today">Today is ${todayText()}</p><div class="files">${t.rows.map(id => { const q = PAPER[id], x = look(q, p, t.trip); return `<button class="file ${q.wx ? "wx" : ""} ${t.fixed.includes(id) ? "done" : ""}" data-f="${id}"><b>${esc(q.label)}</b><span>${esc(x.text)}</span>${t.fixed.includes(id) ? `<i class="dot">i</i>` : ""}</button>`; }).join("")}</div>
      <div class="row"><button class="choice nogo" id="no">${t.renter ? "SAY NO" : "TURN IT DOWN"}</button><button class="choice go" id="yes">${t.renter ? "LET THEM FLY" : "FLY IT"}</button></div>`;
    $$(".file").forEach(b => b.onclick = () => { if (t.fixed.includes(b.dataset.f)) return openInfo(PAPER[b.dataset.f].fact, PAPER[b.dataset.f].src); t.phase = "fix"; t.sel = b.dataset.f; buzz(12); save(); render(); });
    $("#yes").onclick = flyIt; $("#no").onclick = passUp;
  },

  event(t) {
    const e = EVENT[t.id]; if (!e) return nextTurn();
    if (t.phase === "result") {
      const k = e.picks[t.k], good = e.picks.find(x => x.how === "best");
      return outcome({ tone: k.how === "bad" ? (t.first ? "new" : "no") : k.how === "best" ? "ok" : "meh", icon: k.how === "best" ? CHECK : k.how === "bad" && t.first ? "" : WARN,
        head: e.quiz ? (k.how === "best" ? "That's right" : t.first ? "New one. This one's free." : "Not quite") : k.how === "best" ? "Smart call" : k.how === "costly" ? "Legal, but pricey" : k.risky ? "Legal, but risky" : t.first ? "Not legal. This one's free." : "Not legal", why: k.then, note: e.quiz && k.how !== "best" ? "Answer: " + good.say + "." : "", src: e.src, rent: isRenter(e.fact),
        flag: { id: e.id, info: { q: e.q, a: good.say + ". " + good.then, src: e.src, fact: e.fact } } });
    }
    const top = e.picks.find(x => x.how === "best");
    app.innerHTML = `<div class="mid left">${standing(GROUP[e.fact].name).is === "weak" && !isRenter(e.fact) ? `<p class="tag">EXTRA PRACTICE: ${esc(GROUP[e.fact].name.toUpperCase())}</p>` : isRenter(e.fact) ? `<p class="tag">A RENTER IS AT THE COUNTER</p>` : isSky(e.fact) ? `<p class="tag">WEATHER DESK</p>` : isRoute(e.fact) ? `<p class="tag">PLANNING TABLE</p>` : isAir(e.fact) ? `<p class="tag">CHART TABLE</p>` : isPerf(e.fact) ? `<p class="tag">LOADING THE AIRPLANE</p>` : isSys(e.fact) ? `<p class="tag">IN THE HANGAR</p>` : isHum(e.fact) ? `<p class="tag">CHECK THE PILOT</p>` : isApt(e.fact) ? `<p class="tag">AT THE AIRPORT</p>` : ""}<h1 class="q">${esc(e.q)}</h1>${PICS[e.pic] ? `<div class="pic">${PICS[e.pic]}</div>` : ""}${t.asked ? told([top.then, FACTS[e.fact].learn].filter((x, i, a) => a.indexOf(x) === i).join(" ")) : ""}</div><div class="picks">${t.asked ? "" : askButton(e.fact)}${t.order.map(i => `<button class="big pick" data-k="${i}">${esc(e.picks[i].say)}</button>`).join("")}</div>`;
    if ($("#ask")) $("#ask").onclick = () => ask(e.fact, e.id);
    $$(".pick").forEach(b => b.onclick = () => {
      mark(); t.k = +b.dataset.k; const k = e.picks[t.k];
      logIt({ q: e.q, you: k.say, right: k.how === "best", a: top.say + ". " + top.then, src: e.src, flag: { id: e.id, info: { q: e.q, a: top.say + ". " + top.then, src: e.src, fact: e.fact } } });
       t.first = !rec(e.fact).seen;
      record(e.fact, k.how === "best" ? "ok" : "miss");
      money(k.how === "bad" && t.first ? 0 : Math.round(k.cash * (1 + .15 * S.biz.goal) / 10) * 10);
      if (k.how === "best") star();
      buzz(k.how === "best" ? [35, 40, 35] : [90, 70, 90]); result({});
    });
  },

  letter(t) {
    const q = PAPER[t.l.paper];
    if (t.phase === "ask") {
      app.innerHTML = `<div class="mid left"><p class="tag red">LETTER FROM THE FAA</p><h1 class="q">They looked into ${esc(t.l.tail)}'s last trip.</h1></div><button class="big" id="open">OPEN IT</button>`;
      $("#open").onclick = () => { money(-Math.round(t.l.fine * 1.6 / 10) * 10); buzz([120, 60, 120, 60, 200]); result({}); };
      return;
    }
    outcome({ tone: "no", icon: WARN, head: "It caught up with you", fixed: true, row: [q.label, t.l.text, (t.l.sub || "").replace("Today:", "Trip date:")], why: q.why, note: "Trip: " + t.l.trip, src: q.src,
      flag: { id: "letter:" + q.id, info: { q: t.l.trip + " " + q.label + ": " + t.l.text + ". Can it go?", a: "No-go. " + q.why, src: q.src, fact: q.fact } } });
  },

  buy(t) {
    const B = S.biz, g = goalOf();
    if (t.phase === "result") {
      const met = Object.keys(FACTS).filter(id => strength(id) >= 3).length;
      const win = t.step === C.goals.length;
      app.innerHTML = `<h1 class="stamp">${win ? "YOU DID IT" : esc(t.name)}</h1><p class="lead">${win ? "One old airplane is now a full flight school. Keep flying to grow the fleet." : esc(t.say)}</p>
        ${t.step <= C.goals.length ? ladder() : ""}<div class="mid left"><p class="lead">${met ? `Rules you use like a pro: <b>${met} of ${Object.keys(FACTS).length}</b>.` : "Every good call builds a rule you'll need for the checkride."}</p></div><button class="big" id="next">KEEP GOING</button>`;
      return tapOn(nextTurn);
    }
    app.innerHTML = `<div class="mid left"><p class="tag">${B.goal < C.goals.length ? `STEP ${B.goal + 1} OF ${C.goals.length}` : "YOU CAN AFFORD IT"}</p><h1 class="q">${esc(g.name)}</h1><p class="lead">${esc(g.say)}</p></div><button class="big" id="yes">BUY IT ${$$$(-g.cost)}</button><button class="big plainbig" id="no">NOT YET</button>`;
    $("#yes").onclick = () => {
      S.undo = null; t.name = g.name; t.say = g.say; B.cash -= g.cost; B.goal++; t.step = B.goal;
      if (g.id === "plane") { const p = newPlane(); B.planes.push(p); t.say = p.tail + " is yours. " + g.say; }
      else {
        B.open.push(g.id);
        // the paperwork that trip needs starts showing up right away
        const q = C.papers.find(q => q.needs === g.id && !B.kinds.includes(q.id)); if (q) B.kinds.push(q.id);
        if (g.id === "night" && !B.kinds.includes("pos")) B.kinds.push("pos");
        if (g.id === "ifr" && !B.kinds.includes("static")) B.kinds.push("static");
      }
      buzz([40, 50, 40, 50, 200]); result({});
    };
    $("#no").onclick = () => { B.later = B.n + 5; nextTurn(); };
  },

  oral(t) {
    const o = ORAL[t.id]; if (!o) return nextTurn();
    const src = o.src || FACTS[o.fact].src;
    if (!t.shown) {
      app.innerHTML = `<div class="mid left"><p class="tag">AN EXAMINER WALKS IN</p><h1 class="q">${esc(o.q)}</h1><p class="lead">Say it out loud. You earn ${$$$(talkPay())} for answering, right or wrong.</p></div><button class="big" id="show">SHOW ANSWER</button>`;
      $("#show").onclick = () => { t.shown = true; save(); render(); };
      return;
    }
    app.className = "oral shown";
    app.innerHTML = `<h1 class="q">${esc(o.q)}</h1><div class="answer" tabindex="0">${esc(o.a)}</div><div class="under">${infoButton(o.fact, src)}${flagButton(o.id)}</div>
      <div class="row rate"><button data-r="miss">Missed</button><button class="k" data-r="kinda">Kinda</button><button class="g" data-r="ok">Got it</button></div>`;
    wireInfo(); wireFlag(o.id, { q: o.q, a: o.a, src, fact: o.fact });
    $$("[data-r]").forEach(b => b.onclick = () => {
      mark(); logIt({ q: o.q, you: "Said it out loud: " + b.textContent, right: b.dataset.r === "ok", a: o.a, src, flag: { id: o.id, info: { q: o.q, a: o.a, src, fact: o.fact } } });
      const how = b.dataset.r, before = rec(o.fact).right; S.used[o.id] = S.biz.n; record(o.fact, how);
      const r = S.facts[o.fact]; r.talk = today(); r.right = before;      // saying it is its own step, not a flying decision
      if (how === "ok" && before >= 3 && !r.days.includes(today())) r.days = r.days.concat(today());
      money(talkPay()); star(); buzz(45); nextTurn();
    });
  }
};
const talkPay = () => (100 + 50 * S.biz.goal) * times("talk");

function jobResult(t) {
  const r = t.r, q = r.hit ? PAPER[r.hit.paper] : r.show ? PAPER[r.show.paper] : null, no = q && paperFlag(t, q, (r.hit || r.show).text, "");
  const flag = q && Object.assign(no, { info: Object.assign(no.info, { a: r.hit ? "No-go. " + q.why : r.show.edge ? "Go. It's good through the last day of this month." : "Go. " + legalWhy(q, r.show) }) });
  const row = q && [q.label, (r.hit || r.show).text, (r.hit || r.show).sub];
  const them = !!t.renter;
  if (r.kind === "paid") return outcome(r.quick && !(r.show && r.show.edge) ? { tone: "ok quick", icon: CHECK, head: t.rush ? "Rush job done" : "Clean trip" }
    : { tone: "ok", icon: CHECK, head: r.show.edge ? "Just in time" : q.wx ? "Good read" : "Legal. Nice.", row, why: r.show.edge ? "Calendar months run through the last day of the month." : legalWhy(q, r.show), src: r.show.edge && !them ? q.src + "; PHAK Ch. 9" : q.src, flag });
  if (r.kind === "uneasy") { outcome({ tone: "meh", head: "Paid. But something feels off." }); return; }
  if (q && q.wx && r.kind === "warn") return outcome({ tone: "new", head: oops(q) + ". First one's free.", row, why: q.why, note: "No pay for that trip.", src: q.src, flag });
  if (q && q.wx && r.kind === "caught") return outcome({ tone: "no", icon: WARN, head: oops(q), row, why: q.why, note: q.route ? "That mistake cost you." : "Wasted fuel, and an unhappy customer.", src: q.src, flag });
  if (q && q.wx && r.kind === "safe") return outcome({ tone: "meh", icon: CHECK, head: "Safe call", row, why: q.why, note: "Next time, tap the problem to fix it and still get paid.", src: q.src, flag });
  if (r.kind === "warn") return outcome({ tone: "new", head: (them ? "The FAA stops them." : "The FAA stops you.") + " First one's a warning.", row, why: q.why, note: them ? "No pay for that trip." : "No pay for that trip. It still needs fixing.", src: q.src, flag });
  if (r.kind === "caught") return outcome({ tone: "no", icon: WARN, head: "Ramp check. Busted.", row, why: q.why, note: them ? "You handed over the keys." : "It still needs fixing.", src: q.src, flag });
  if (r.kind === "safe") return outcome({ tone: "meh", icon: CHECK, head: "Safe call", row, why: q.why, note: them ? "Next time, tap the problem to fix it and get paid." : "Fix it and this airplane can earn again.", src: q.src, flag });
  outcome(q ? { tone: "meh", icon: WARN, head: q.wx ? "It was fine to go" : "It was legal", row, why: legalWhy(q, r.show), note: "Someone else took the " + $$$(t.pay) + ".", src: q.src, flag }
    : { tone: "meh", icon: WARN, head: "It was good to go", why: "Everything on the clipboard was legal.", note: "Someone else took the " + $$$(t.pay) + "." });
}
const AREAS = [["PA.I.A", "Pilot qualifications"], ["PA.I.B", "Airworthiness"], ["PA.I.C", "Weather"], ["PA.I.D", "Cross-country planning"], ["PA.I.E", "Airspace"], ["PA.I.F", "Performance and limits"], ["PA.I.G", "How the airplane works"], ["PA.I.H", "Your body and mind"], ["PA.II.D", "Signs, markings and lights"], ["PA.III.A", "Radio and who to call"], ["PA.III.B", "Pattern and right of way"]];
const STAND = { weak: "Needs work", mid: "Getting there", strong: "Strong", new: "Still checking" };
const weakest = () => C.groups.filter(g => ["weak", "mid"].includes(standing(g.name).is) && standing(g.name).miss).sort((a, b) => standing(b.name).miss - standing(a.name).miss).slice(0, 5);
const catBoards = area => C.groups.filter(g => FACTS[g.facts[0]].acs.startsWith(area)).map(g => { const k = standing(g.name).is; return `<h3 class="cat">${esc(g.name)} <em class="${k}">${STAND[k]}</em></h3>${board(g.facts)}`; }).join("");
function board(ids) {
  return `<div class="board">${ids.map(id => { const n = strength(id); return `<div class="cell s${n}"><span>${n ? esc(FACTS[id].name) : "?"}</span></div>`; }).join("")}</div>`;
}

/* ============================================================
   PROGRESS, FLAGS AND BACKUP
   ============================================================ */
const flagged = () => S.flags.filter(x => x.q);
const flagText = () => "Airworthy: questions for my instructor\n\n" + flagged().map((x, i) => `${i + 1}. ${x.q}\nAnswer: ${x.a}\nSource: ${x.src}  (${x.acs})\nFlagged ${x.on}`).join("\n\n");
function more() {
  const list = flagged(), due = comingBack();
  app.innerHTML = `<h1>What I know</h1>${weakest().length ? `<h2>Work on these</h2><p>The game is already asking you more of these. Tap one to practice it now.</p>${weakest().map(g => `<button class="miss ${standing(g.name).is === "mid" ? "some" : ""}" data-cat="${esc(g.name)}"><b>${esc(g.name)}</b><span>${STAND[standing(g.name).is]}</span></button>`).join("")}` : ""}<h2>Coming back (${due.length})</h2>${due.length ? `<p>You missed these or called for help. Get one right on your own and it leaves this list.</p>${S.biz ? `<button class="big" id="drill">PRACTICE ${due.length > 5 ? "5 OF THESE" : due.length > 1 ? "THESE" : "THIS"}</button>` : ""}${due.map(id => `<button class="miss" data-info="${esc(id)}" data-src="${esc(FACTS[id].src)}"><b>${esc(FACTS[id].name)}</b><span>${S.facts[id].missed ? "Missed " + (S.facts[id].missed > 1 ? S.facts[id].missed + " times" : "once") : S.facts[id].missDay ? "Missed" : "Called for help"}</span></button>`).join("")}` : "<p>Nothing right now. Anything you miss shows up here.</p>"}${AREAS.map(([a, n]) => `<h2>${n}</h2>${catBoards(a)}`).join("")}<p>White: learning. Yellow: three good calls. Light green: said out loud. Dark green: out loud on two days.</p>
    ${S.biz && perks().length ? `<h2>My upgrades</h2>${perks().map(p => `<p>${p.icon} <b>${esc(p.name)}.</b> ${esc(p.does)}.</p>`).join("")}` : ""}
    <h2>Flagged for my instructor</h2>
    ${list.length ? `<button class="plain" id="share">Share this list</button>` + list.map(x => { const w = FACTS[x.fact] && FACTS[x.fact].watch; return `<div class="fitem"><b>${esc(x.q)}</b>${esc(x.a)}<div class="src">${esc(x.src)} · ${esc(x.acs)}${w ? "<br>" + esc(w) : ""}</div><button class="flag" data-un="${esc(x.id)}">Remove flag</button></div>`; }).join("")
      : "<p>Nothing flagged yet. Tap “Flag” on any result and it shows up here.</p>"}
    <h2>Backup</h2><p>Your progress lives only on this phone. Save a copy now and then.</p>
    <button class="plain" id="out">Save a backup file</button><button class="plain" id="in">Load a backup file</button><input type="file" id="file" accept=".json,application/json" hidden>
    <p class="note" id="note" role="status">${saveFailed ? "This phone is blocking saves. Turn off private browsing." : ""}</p><button class="big" id="back">BACK</button>`;
  const note = t => { $("#note").textContent = t; $("#note").scrollIntoView({ block: "nearest" }); };
  $("#back").onclick = leave; infoExtra = null; wireInfo();
  $$("[data-cat]").forEach(b => b.onclick = () => { if (!S.biz) return; const g = C.groups.find(g => g.name === b.dataset.cat); S.biz.focus = best(g.facts.filter(id => drill(id, true)), want).slice(0, 5); S.undo = null; S.screen = "play"; nextTurn(); });
  if ($("#drill")) $("#drill").onclick = () => { S.biz.focus = due.slice(0, 5); S.undo = null; S.screen = "play"; nextTurn(); };
  $$("[data-un]").forEach(b => b.onclick = () => { S.flags = S.flags.filter(x => x.id !== b.dataset.un); save(); render(); });
  if ($("#share")) $("#share").onclick = async () => {
    const text = flagText();
    try { if (navigator.share) await navigator.share({ title: "Flagged questions", text }); else { await navigator.clipboard.writeText(text); note("List copied. Paste it into a text or email."); } }
    catch (e) { if (e.name !== "AbortError") note("Sharing didn't work here. You can still show this screen."); }
  };
  $("#out").onclick = () => {
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
    a.href = url; a.download = "airworthy-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 4000); note("Backup saved. Look in Downloads.");
  };
  let waiting = null;
  $("#in").onclick = () => { if (!waiting) return $("#file").click(); S = upgrade(Object.assign({}, waiting, { screen: "home" })); save(); render(); };
  $("#file").onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const s = JSON.parse(await file.text()); if (!valid(s)) throw new Error("not a backup");
      waiting = s; $("#in").textContent = "Tap again to replace my progress";
      note(`That backup has ${s.biz ? $$$(s.biz.cash) : "no business yet"}. This phone has ${S.biz ? $$$(S.biz.cash) : "no business yet"}.`);
    } catch (err) { note("That isn't a backup from this game. Nothing changed."); }
    e.target.value = "";
  };
}

/* ============================================================
   LOOK BACK, AND START OVER
   ============================================================ */
function back() {
  const i = Math.min(S.at, S.log.length - 1), e = S.log[i];
  if (!e) { S.screen = "play"; return render(); }
  const go = to => { S.at = to; save(); render(); }, all = e.rows && e.rows[0] && e.rows[0][3] ? { rows: e.rows } : e.flag && EVENT[e.flag.id] ? { ev: e.flag.id } : null;
  app.innerHTML = `<div class="past" tabindex="0"><p class="tag">${i === 0 ? "YOUR LAST ONE" : i + 1 + " AGO"}</p>${e.when ? whenTag(e.when) : ""}<h1 class="q">${esc(e.q)}</h1>${e.today ? `<p class="today">Today is ${esc(e.today)}</p>` : ""}
    ${(e.rows || []).map(r => `<div class="was ${r[2]}"><div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div><em>${MARKS[r[2]]}</em></div>`).join("")}
    <p class="lead">You: <b>${esc(e.you)}</b> ${e.right ? "✓" : "✗"}</p><p class="why">${esc(e.a)}</p>
    ${e.flag ? infoButton(e.flag.info.fact, e.flag.info.src, all) : all ? infoButton(PAPER[all.rows[0][3]].fact, "Everything on the clipboard", all) : ""}<div class="tools">${i === 0 && S.undo ? `<button class="flag" id="undo">Undo this choice</button>` : ""}${e.flag ? flagButton(e.flag.id) : ""}</div></div>
    <div class="row"><button class="choice" id="older" ${i >= S.log.length - 1 ? "disabled" : ""}>OLDER</button><button class="choice" id="newer" ${i === 0 ? "disabled" : ""}>NEWER</button></div><button class="big" id="game">BACK TO GAME</button>`;
  $("#older").onclick = () => go(i + 1); $("#newer").onclick = () => go(i - 1);
  $("#game").onclick = () => { S.screen = "play"; save(); render(); };
  if ($("#undo")) $("#undo").onclick = undo;
  wireInfo(); if (e.flag) wireFlag(e.flag.id, e.flag.info);
}
function over() {
  const B = S.biz, old = S.old;
  app.innerHTML = `<div class="mid left"><h1 class="q">${B ? "Start over with one old airplane?" : "Bring your old business back?"}</h1><p class="lead">${B ? `Your ${$$$(B.cash)} and ${plural(B.planes.length, "airplane")} go away. What you've learned stays.` : "Pick up right where you left it."}</p></div>
    ${B ? `<button class="big" id="yes">START OVER</button>` : ""}${old ? `<button class="big plainbig" id="old">BRING BACK MY OLD ${$$$(old.cash)} BUSINESS</button>` : ""}<button class="big plainbig" id="no">NEVER MIND</button>`;
  const open = b => { S.old = S.biz; S.biz = b; S.undo = null; S.via = ""; S.screen = "home"; save(); buzz(40); render(); };
  if ($("#yes")) $("#yes").onclick = () => open(null);
  if ($("#old")) $("#old").onclick = () => open(old);
  $("#no").onclick = leave;
}

/* ---------- start up ---------- */
window.addEventListener("popstate", () => { if (S.info) return closeInfo(); if (S.screen === "home") return; if (S.screen === "play") S.via = ""; leave(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); else if (S.screen === "play" && !S.info) render(); });
if (["more", "over", "menu"].includes(S.screen)) S.screen = S.via === "menu" && S.biz && S.biz.t ? "play" : "home";
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) {
  // a newer version finished downloading: switch to it on the first screen, or in a game you just
  // opened and haven't touched yet (it comes back to the same spot). Never while you are playing
  navigator.serviceWorker.addEventListener("message", e => { if (e.data === "updated" && (S.screen === "home" || !downAt)) location.reload(); });
  navigator.serviceWorker.register("sw.js").then(r => { if (r.active && navigator.onLine) r.active.postMessage("refresh"); }).catch(() => {});
}
window.__test = { standing, state: () => S, render, nextTurn, look, strength, newBiz, PAPER, EVENT, ORAL, FACTS, subject, papersFor: t => (t.renter ? renterPapers(t.renter, t.trip) : active()).concat(wxRows(subject(t))) };   // used only by tests/play.js
})();

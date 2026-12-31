/* Plays the game in a phone-sized browser. Run: node tests/play.js [screenshot folder] */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), shots = process.argv[2], KEY = "checkride-flight-v1";
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": mime[path.extname(f)] || "text/plain" }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };

/* runs inside the page: plays real buttons, checks layout and fairness on every screen */
const robot = ({ turns, skill, layout, seed, stopAt }) => {
  let x = seed; Math.random = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const T = window.__test, $ = s => document.querySelector("#app " + s), C = window.CONTENT;
  const out = { seen: {}, bad: [], unfair: [], jobs: 0, badJobs: 0, legalJobs: 0, clean: 0, goals: [], letters: 0, orals: 0, events: 0, papers: {}, evs: {}, same: 0, broke: 0 };
  const check = name => {
    out.seen[name] = (out.seen[name] || 0) + 1; if (!layout) return;
    const W = innerWidth, H = innerHeight, say = m => { m = name + ": " + m; if (!out.bad.includes(m)) out.bad.push(m); };
    document.querySelectorAll("#app button, #app h1, #app .hint, #app .pay, #app .cell, #app .head, #app .exhibit, #app .why, #app .ans, #app .cash, #app .stamp, #app .lead, #bar b").forEach(e => {
      const r = e.getBoundingClientRect(); if (!r.width) return;
      if (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1) say("off screen: " + e.textContent.slice(0, 40));
      if (e.tagName === "BUTTON" && r.height < 47) say("small button " + Math.round(r.height) + ": " + e.textContent.slice(0, 30));
      if (e.tagName === "BUTTON" || e.className.includes("cell")) if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) say("clipped: " + e.textContent.slice(0, 60));
    });
    document.querySelectorAll("#app .fb, #app .files, #app .mid").forEach(e => { if (e.scrollHeight > e.clientHeight + 2) say("overflows by " + (e.scrollHeight - e.clientHeight)); });
  };
  if (document.body.className === "home") { check("home"); $("#play").click(); }
  let lastBad = null, knows = {};
  for (let g = 0; g < turns * 8 && T.state().biz.n <= turns; g++) {
    const S = T.state(), B = S.biz, t = B.t; check(t.type + "/" + t.phase + (t.shown ? "/shown" : "") + (t.r && t.r.kind ? "/" + t.r.kind : ""));
    if (stopAt && stopAt === t.type + "/" + t.phase + (t.r && t.r.kind ? "/" + t.r.kind : "") && (B.n > 25 || t.type === "plan")) return out;
    const good = Math.random() < skill;
    if (t.type === "job" && t.phase === "ask") {
      const p = B.planes[t.plane], rows = t.rows.map(id => T.look(C.papers.find(q => q.id === id), p, t.trip));
      const hidden = B.kinds.map(k => C.papers.find(q => q.id === k)).filter(q => !q.needs || B.open.includes(q.needs)).map(q => T.look(q, p, t.trip)).filter(l => l.how === "bad" && !t.rows.includes(l.id));
      if (hidden.length) out.unfair.push(hidden[0].id);
      const bad = rows.filter(r => r.how === "bad");
      if (!t.fixed.length) { out.jobs++; if (bad.length) out.badJobs++; else if (rows.some(r => r.how === "legal")) out.legalJobs++; rows.filter(r => r.how !== "ok").forEach(r => out.papers[r.id + ":" + r.how] = (out.papers[r.id + ":" + r.how] || 0) + 1); const b = bad.map(r => r.id).join(); if (b && b === lastBad) out.same++; lastBad = b; }
      if (good) { if (bad.length) $(`[data-f=${bad[0].id}]`).click(); else $("#yes").click(); }
      else { const k = Math.random(); if (k < .6) $("#yes").click(); else if (k < .8) $("#no").click(); else { const l = rows.find(r => !t.fixed.includes(r.id)); l ? $(`[data-f=${l.id}]`).click() : $("#yes").click(); } }
    } else if (t.type === "job" && t.phase === "fix") $("#do").click();
    else if (t.type === "event" && t.phase === "ask") { out.events++; out.evs[t.id] = (out.evs[t.id] || 0) + 1; const e = C.events.find(e => e.id === t.id), k = good ? e.picks.findIndex(p => p.how === "best") : Math.floor(Math.random() * e.picks.length); $(`[data-k="${k}"]`).click(); }
    else if (t.type === "letter" && t.phase === "ask") { out.letters++; $("#open").click(); }
    else if (t.type === "buy" && t.phase === "ask") { out.goals.push(B.n); $("#yes").click(); }
    else if (t.type === "oral" && !t.shown) { out.orals++; $("#show").click(); }
    else if (t.type === "oral") { $(good ? "[data-r=ok]" : "[data-r=miss]").click(); }
    else $("#next").click();
    if (T.state().biz.cash === 0) out.broke++;
  }
  const S = T.state(); out.earned = S.biz.earned; out.cash = S.biz.cash; out.month = S.biz.month; out.planes = S.biz.planes.length; out.met = Object.values(S.facts).filter(f => f.seen).length; out.strong = Object.keys(T.FACTS).filter(f => T.strength(f) >= 3).length; out.turns = S.biz.n;
  return out;
};

(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), errs = [];
  const open = async (w = 360, h = 740) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text())); await p.goto(url); return p; };
  const st = p => p.evaluate(() => JSON.parse(JSON.stringify(window.__test.state())));
  const settle = p => p.waitForTimeout(520);
  const shot = async (p, n) => { if (shots) await p.screenshot({ path: path.join(shots, n + ".png") }); };

  const sizes = (w, h, seed) => async () => { const p = await open(w, h), r = await p.evaluate(robot, { turns: 260, skill: .75, layout: true, seed }); if (r.bad.length) console.log(r.bad.slice(0, 14).join("\n")); ok(!r.bad.length && !r.unfair.length && r.turns > 250, `${r.turns} turns fit at ${w}x${h}, ${Object.keys(r.seen).length} kinds of screen, every real problem visible`); await p.context().close(); };

  async function balance() {
    const run = async (skill, seed) => { const p = await open(), r = await p.evaluate(robot, { turns: 80, skill, seed }); await p.context().close(); return r; };
    const [a, a2, m, g, g2] = await Promise.all([run(1, 1), run(1, 2), run(.8, 3), run(0, 4), run(0, 5)]);
    for (const [n, r] of [["knows it all", a], ["knows it all", a2], ["80 percent", m], ["guesses", g], ["guesses", g2]]) console.log(`      ${n}: earned ${r.earned}, bought at turns ${r.goals}, planes ${r.planes}, ${r.jobs} trips (${r.badJobs} no-go, ${r.legalJobs} with traps), events ${r.events}, examiner ${r.orals}, letters ${r.letters}, topics met ${r.met}, strong ${r.strong}, same problem twice ${r.same}`);
    console.log("      papers:", JSON.stringify(a.papers));
    ok(a.earned > 2 * g.earned && a2.earned > 2 * g2.earned, "knowing the rules earns more than twice what guessing does"); ok(a.goals[0] <= 9, "first purchase within 9 turns"); ok(a.met === 18, "all 18 topics come up within 80 turns");
  }
  async function resume() {     // the phone kills the app at every kind of moment
    const p = await open(); let same = 0, n = 0; await shot(p, "00-home"); await p.click("#play");
    for (let i = 0; i < 26; i++) {
      const s = await st(p), t = s.biz.t; if (i < 14) await shot(p, String(i + 1).padStart(2, "0") + "-" + t.type + "-" + t.phase);
      const a = await p.innerHTML("#app"); await p.goto("about:blank"); await p.goto(url); n++; if (a === await p.innerHTML("#app")) same++; else console.log("changed at", t.type, t.phase);
      if ((await st(p)).biz.n !== s.biz.n) continue;
      if (t.type === "job" && t.phase === "ask") await p.click(i % 3 === 1 && !t.fixed.includes(t.rows[0]) ? ".file >> nth=0" : "#yes"); else if (t.type === "job" && t.phase === "fix") await p.click("#do"); else if (t.type === "event" && t.phase === "ask") await p.click(".pick >> nth=0"); else if (t.type === "oral") await p.click(t.shown ? "[data-r=ok]" : "#show"); else if (t.phase === "ask" && t.type !== "plan") await p.click("#open, #yes"); else await p.click("#next", { timeout: 1500 }).catch(() => {});
    }
    ok(same === n, `closed the app at ${n} different moments, came back to the same screen ${same} times`);
    await p.evaluate(() => history.pushState({}, "")); const before = (await st(p)).biz; await p.goBack(); ok((await st(p)).screen === "home", "back button goes home"); await shot(p, "91-home-later"); await settle(p); await p.click("#play"); ok(JSON.stringify((await st(p)).biz) === JSON.stringify(before), "PLAY picks up exactly where it was"); await p.context().close();
  }
  async function extras() {
    const p = await open(); await p.evaluate(() => { const S = window.__test.state(); S.facts = { xpdr: { lv: 3, step: 2, due: 0, seen: true, back: false, days: [1] } }; S.flags = [{ id: "xpdr-no", on: "2026-12-30", q: "Old question?", a: "No-go", src: "14 CFR 91.413(a)", acs: "PA.I.B.K1b", fact: "xpdr" }]; localStorage.setItem("checkride-flight-v1", JSON.stringify(Object.assign(S, { screen: "landed", flights: 5, solved: 3, flight: { kind: "round", queue: ["case"], i: 0 } }))); Storage.prototype.setItem = () => {}; });
    await p.goto("about:blank"); await p.goto(url); let s = await st(p); ok(s.screen === "home" && s.facts.xpdr.right === 3 && s.facts.xpdr.days.length === 1 && s.flags.length === 1, "progress and flags from the last version carry over");
    await p.click("#play"); await settle(p); ok((await st(p)).biz.t.type === "plan", "the goal is explained before the first trip"); await p.click("#next"); await settle(p); await p.click("#yes"); await settle(p); s = await st(p);
    ok(["caught", "uneasy"].includes(s.biz.t.r.kind), "flying with an expired transponder test has a consequence"); if (await p.locator("#flag").count()) { await p.click("#flag"); ok((await st(p)).biz.t.phase === "result" && (await st(p)).flags.length === 2, "flagging doesn't skip ahead"); }
    await p.evaluate(() => history.pushState({}, "")); await p.goBack(); await settle(p); await p.click("#more"); await settle(p); await shot(p, "90-progress"); const n = await p.locator(".fitem").count(); ok(n >= 1, "flagged list shows");
    const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#out")]), f = await dl.path(), was = JSON.stringify((await st(p)).biz); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click("#more"); await settle(p);
    await p.setInputFiles("#file", { name: "x.json", mimeType: "application/json", buffer: Buffer.from("{}") }); await p.waitForFunction(() => /Nothing changed/.test(document.querySelector("#note").textContent)); await p.setInputFiles("#file", { name: "b.json", mimeType: "application/json", buffer: fs.readFileSync(f) }); await p.waitForFunction(() => /again/.test(document.querySelector("#in").textContent)); await p.click("#in"); ok(JSON.stringify((await st(p)).biz) === was, "backup restores the business; a bad file is refused"); await p.context().close();
  }
  async function taps() {      // a real bug: a tap landing just as the screen changes
    const p = await open(); await p.click("#play"); await settle(p); await p.click("#next"); await settle(p);
    await p.evaluate(() => { const B = window.__test.state().biz, m = B.month; B.planes[0].at.xpdr = m; B.planes[0].at.annual = m; });
    const box = await p.locator("#yes").boundingBox(), x = box.x + box.width / 2, y = box.y + box.height / 2;
    await p.mouse.click(x, y); await p.mouse.click(x, y); let s = await st(p); ok(s.biz.t.phase === "result" && s.biz.t.r.kind === "paid", "a double tap on FLY IT doesn't skip the result");
    await p.waitForTimeout(1600); ok((await st(p)).biz.n === s.biz.n && (await st(p)).biz.t.phase === "result", "a clean trip waits for you; nothing moves by itself");
    await p.mouse.click(x, y); await p.mouse.click(x, y); await p.waitForTimeout(150); await p.mouse.click(x, y); const t = await st(p); ok(t.biz.n === s.biz.n + 1 && t.biz.t.phase === "ask", "tapping NEXT again too soon doesn't pick an answer on the next screen");
    await settle(p); await p.mouse.click(x, y); ok((await st(p)).biz.t.phase !== "ask" || (await st(p)).biz.t.type !== t.biz.t.type || t.biz.t.type !== "job", "after a moment, taps work again");
    const w = await p.evaluate(() => window.CONTENT.trips.map(t => t.when)); ok(w.every(x => /^(DAY|NIGHT) (VFR|IFR)/.test(x)), "every trip says day or night, VFR or IFR"); await p.context().close();
  }
  async function offline() { const p = await open(); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => (await (await caches.open("checkride-flight")).keys()).length >= 9); await p.context().setOffline(true); await p.goto("about:blank"); await p.goto(url); await p.click("#play"); await settle(p); await p.click("#next"); ok((await st(p)).biz.t.type === "job", "opens and plays with no signal"); await p.context().close(); }
  async function gallery() { if (!shots) return; await Promise.all(["job/ask", "job/result/caught", "job/result/paid", "event/ask", "event/result", "letter/ask", "letter/result", "buy/ask", "buy/result", "job/result/warn", "job/result/missed", "plan/ask"].map(async (k, i) => { const p = await open(360, 640); await p.evaluate(robot, { turns: 300, skill: .7, seed: 11 + i, stopAt: k }); await shot(p, "7" + i.toString(36) + "-" + k.replace(/\//g, "-")); await p.context().close(); })); }

  await Promise.all([sizes(320, 568, 21), sizes(360, 640, 22), sizes(412, 780, 23), balance, resume, extras, taps, offline, gallery].map(f => f().catch(e => ok(false, e.message.split("\n").slice(0, 4).join(" ")))));
  ok(!errs.length, "no script errors " + [...new Set(errs)].slice(0, 3).join("; ")); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})();

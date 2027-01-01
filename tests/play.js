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
  const out = { seen: {}, bad: [], unfair: [], jobs: 0, badJobs: 0, legalJobs: 0, clean: 0, goals: [], letters: 0, orals: 0, events: 0, renters: 0, papers: {}, evs: {}, same: 0, broke: 0 };
  const check = name => {
    out.seen[name] = (out.seen[name] || 0) + 1; if (!layout) return;
    const W = innerWidth, H = innerHeight, say = m => { m = name + ": " + m; if (!out.bad.includes(m)) out.bad.push(m); };
    document.querySelectorAll("#app button, #app h1, #app .hint, #app .pay, #app .cell, #app .head, #app .exhibit, #app .why, #app .ans, #app .cash, #app .stamp, #app .lead, #bar b, #bar button").forEach(e => {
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
    const S = T.state(), B = S.biz, t = B.t; check(t.type + (t.renter ? "-renter" : "") + "/" + t.phase + (t.shown ? "/shown" : "") + (t.r && t.r.kind ? "/" + t.r.kind : ""));
    if (stopAt && stopAt === t.type + (t.renter ? "-renter" : "") + "/" + t.phase + (t.r && t.r.kind ? "/" + t.r.kind : "") && (B.n > 25 || ["plan", "meet"].includes(t.type)) && (stopAt !== "meet/ask" || t.sky)) return out;
    const good = Math.random() < skill;
    if (t.type === "job" && t.phase === "ask") {
      const p = T.subject(t), rows = t.rows.map(id => T.look(T.PAPER[id], p, t.trip));
      if (t.renter) { if (!t.fixed.length) out.renters++; const o = t.renter.off; if (o["p-land"] && t.rows.includes("p-night")) out.unfair.push("contradiction"); if (rows.length < 2) out.unfair.push("short list"); }
      if (t.rows.includes("annual") && rows.find(r => r.id === "annual").edge) out.annualEdge = (out.annualEdge || 0) + 1;
      const hidden = T.papersFor(t).map(q => T.look(q, p, t.trip)).filter(l => l.how === "bad" && !t.rows.includes(l.id));
      if (hidden.length) out.unfair.push(hidden[0].id);
      const bad = rows.filter(r => r.how === "bad");
      if (!t.fixed.length) { out.jobs++; if (bad.length) out.badJobs++; else if (rows.some(r => r.how === "legal")) out.legalJobs++; rows.filter(r => r.how !== "ok").forEach(r => out.papers[r.id + ":" + r.how] = (out.papers[r.id + ":" + r.how] || 0) + 1); const b = bad.map(r => r.id).join(); if (b && b === lastBad) out.same++; lastBad = b; }
      if (good) { if (bad.length) $(`[data-f=${bad[0].id}]`).click(); else $("#yes").click(); }
      else { const k = Math.random(); if (k < .6) $("#yes").click(); else if (k < .8) $("#no").click(); else { const l = rows.find(r => !t.fixed.includes(r.id)); l ? $(`[data-f=${l.id}]`).click() : $("#yes").click(); } }
    } else if (t.type === "job" && t.phase === "fix") $("#do").click();
    else if (t.type === "event" && t.phase === "ask") { out.events++; out.evs[t.id] = (out.evs[t.id] || 0) + 1; const e = C.events.find(e => e.id === t.id), k = good ? e.picks.findIndex(p => p.how === "best") : Math.floor(Math.random() * e.picks.length); $(`[data-k="${k}"]`).click(); }
    else if (t.type === "letter" && t.phase === "ask") { out.letters++; $("#open").click(); }
    else if (t.type === "perk" && t.phase === "ask") { (out.perks = out.perks || []).push(B.n); $(".perk, #tip").click(); }
    else if (t.type === "buy" && t.phase === "ask") { out.metAt = out.metAt || Object.values(S.facts).filter(f => f.seen).length; out.goals.push(B.n); $("#yes").click(); }
    else if (t.type === "oral" && !t.shown) { out.orals++; $("#show").click(); }
    else if (t.type === "oral") { $(good ? "[data-r=ok]" : "[data-r=miss]").click(); }
    else $("#next").click();
    if (T.state().biz.cash === 0) out.broke++;
  }
  const S = T.state(); out.earned = S.biz.earned; out.cash = S.biz.cash; out.month = S.biz.month; out.planes = S.biz.planes.length; out.met = Object.values(S.facts).filter(f => f.seen).length; out.strong = Object.keys(T.FACTS).filter(f => T.strength(f) >= 3).length; out.turns = S.biz.n; out.unmet = Object.keys(T.FACTS).filter(f => !T.strength(f));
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
    const run = async (skill, seed) => { const p = await open(), r = await p.evaluate(robot, { turns: 440, skill, seed }); await p.context().close(); return r; };
    const [a, a2, m, g, g2] = await Promise.all([run(1, 1), run(1, 2), run(.8, 3), run(0, 4), run(0, 5)]);
    for (const [n, r] of [["knows it all", a], ["knows it all", a2], ["80 percent", m], ["guesses", g], ["guesses", g2]]) console.log(`      ${n}: earned ${r.earned}, bought at turns ${r.goals}, planes ${r.planes}, ${r.jobs} trips, ${r.renters} renters (${r.badJobs} no-go, ${r.legalJobs} with traps), events ${r.events}, examiner ${r.orals}, letters ${r.letters}, topics met ${r.met}, strong ${r.strong}, same problem twice ${r.same}, annual on its last month ${r.annualEdge || 0}, upgrades at ${(r.perks || []).join()}, topics before night rentals ${r.metAt}`);
    console.log("      papers:", JSON.stringify(a.papers));
    ok(a.earned > 2 * g.earned && a2.earned > 2 * g2.earned, "knowing the rules earns more than twice what guessing does"); ok(a.perks[0] <= 8 && a2.perks[0] <= 8, "first upgrade within 8 turns"); ok([a, a2].every(r => r.goals[0] >= 12 && r.goals[0] <= 24), "night rentals come after 12 to 24 turns"); ok(a.met === 116 && a2.met === 116, "all 116 topics come up within 440 turns " + a.unmet.concat(a2.unmet).join());
  }
  async function resume() {     // the phone kills the app at every kind of moment
    const p = await open(); let same = 0, n = 0; await shot(p, "00-home"); await p.click("#play");
    for (let i = 0; i < 26; i++) {
      const s = await st(p), t = s.biz.t; if (i < 14) await shot(p, String(i + 1).padStart(2, "0") + "-" + t.type + "-" + t.phase);
      const a = await p.innerHTML("#app"); await p.goto("about:blank"); await p.goto(url); n++; if (a === await p.innerHTML("#app")) same++; else console.log("changed at", t.type, t.phase);
      if ((await st(p)).biz.n !== s.biz.n) continue;
      if (t.type === "job" && t.phase === "ask") await p.click(i % 3 === 1 && !t.fixed.includes(t.rows[0]) ? ".file >> nth=0" : "#yes"); else if (t.type === "job" && t.phase === "fix") await p.click("#do"); else if (t.type === "event" && t.phase === "ask") await p.click(".pick >> nth=0"); else if (t.type === "oral") await p.click(t.shown ? "[data-r=ok]" : "#show"); else if (t.phase === "ask" && t.type !== "plan" && t.type !== "meet") await p.click("#open, #yes, #tip, .pick.perk:first-child"); else await p.click("#next", { timeout: 1500 }).catch(() => {});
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
  async function undoing() {      // undo, look back, start over
    const p = await open(); await p.click("#play"); await settle(p); await p.click("#next"); await settle(p);
    const biz = async () => (await st(p)).biz, start = JSON.stringify(await biz());
    await p.click("#yes"); await settle(p); const right0 = (await st(p)).facts.xpdr; ok(!right0.right && right0.back, "a bad call is remembered as a miss");
    await shot(p, "80-undo"); await p.click("#undo"); await settle(p); let b = await biz(); ok(b.t.phase === "ask" && b.t.redo && JSON.stringify(Object.assign(b, { t: Object.assign(b.t, { redo: undefined }) })) === start, "undo puts the money and the trip back exactly");
    await p.click('[data-f=xpdr]'); await settle(p); await p.click("#do"); await settle(p); let s = await st(p); ok(!s.facts.xpdr.right && s.facts.xpdr.back, "fixing it after an undo doesn't count as knowing it");
    await p.click("#yes"); await settle(p); await p.click("#next"); await settle(p); const before = JSON.stringify(await biz());
    await p.click("#menu"); await settle(p); await p.click("#look"); await settle(p); await shot(p, "81-back"); const txt = await p.innerText("#app"); ok(/Fly it/.test(txt) && /Transponder/.test(txt), "look back shows the last trip, your choice and the answer");
    await p.goto("about:blank"); await p.goto(url); ok((await st(p)).screen === "back", "look back survives closing the app"); await p.click("#older"); await settle(p); ok(/Test the transponder/.test(await p.innerText("#app")), "OLDER goes further back");
    await p.click("#game"); await settle(p); ok(JSON.stringify(await biz()) === before && (await st(p)).screen === "play", "looking back changes nothing in the game");
    await p.click("#menu"); await settle(p); await p.click("#look"); await settle(p); await p.click("#undo"); await settle(p); b = await biz(); ok(b.n === 1 && b.t.phase === "ask", "undo also works from look back, after moving on");
    await p.evaluate(() => { window.__test.state().biz.cash = 777; }); await p.click("#menu"); await settle(p); await p.click("#look"); await settle(p); await p.goBack(); ok((await st(p)).screen === "play", "phone back button leaves look back, not the game");
    await settle(p); await p.goBack(); await settle(p); const facts = JSON.stringify((await st(p)).facts); await p.click("#again"); await settle(p); await shot(p, "82-over"); await p.click("#no"); await settle(p); ok((await biz()).cash === 777, "NEVER MIND changes nothing");
    await p.click("#again"); await settle(p); await p.click("#yes"); await settle(p); s = await st(p); ok(s.biz === null && s.old.cash === 777 && JSON.stringify(s.facts) === facts, "start over clears the business and keeps what you know");
    await p.click("#play"); await settle(p); ok((await biz()).cash === 200, "a new business starts with $200"); await p.goBack(); await settle(p); await p.click("#again"); await settle(p); await p.click("#old"); await settle(p); ok((await biz()).cash === 777, "the old business can come back"); await p.context().close();
    const q = await open(320, 568); await q.evaluate(robot, { turns: 60, skill: .6, seed: 77 }); const wide = await q.evaluate(async () => { const S = window.__test.state(), out = []; S.screen = "back"; for (S.at = 0; S.at < S.log.length; S.at++) { window.__test.render(); if (document.querySelector(".past").scrollWidth > innerWidth || document.querySelector("#game").getBoundingClientRect().bottom > innerHeight) out.push(S.at); } return [S.log.length, out]; }); ok(wide[0] === 20 && !wide[1].length, "the last 20 answers all fit a small phone"); await q.context().close();
    // a save from the version before renters
    const o = await open(); await o.evaluate(robot, { turns: 20, skill: 1, seed: 5 }); await o.evaluate(() => { const S = window.__test.state(); delete S.log; delete S.at; delete S.undo; delete S.old; const B = S.biz; delete B.met; delete B.rn; delete B.rkinds; B.t = { type: "plan", phase: "ask" }; S.screen = "home"; localStorage.setItem("checkride-flight-v1", JSON.stringify(S)); Storage.prototype.setItem = () => {}; }); await o.goto("about:blank"); await o.goto(url); const cash = (await st(o)).biz.cash; await o.click("#play"); await settle(o); await o.click("#next"); await settle(o); const z = await st(o); ok(z.biz.cash === cash && ["meet", "letter", "buy", "oral", "event", "perk"].includes(z.biz.t.type), "your current business carries on and renters arrive"); await o.context().close();
  }
  async function reopened() {      // a real bug: reopening the link mid-game left no way to start over
    let p = await open(); const c = p.context(); await p.click("#play"); await settle(p); await p.click("#next"); await settle(p); await p.close();
    p = await c.newPage(); await p.goto(url); ok((await st(p)).screen === "play", "the link reopens the game where you left it");
    const was = JSON.stringify((await st(p)).biz); await p.click("#menu"); await settle(p); await shot(p, "83-menu"); await p.click("#more"); await settle(p); await p.click("#back"); await settle(p); ok((await st(p)).screen === "play" && JSON.stringify((await st(p)).biz) === was, "progress, opened from the menu, returns to the game");
    await p.click("#menu"); await settle(p); await p.goBack(); await settle(p); ok((await st(p)).screen === "play", "phone back button leaves the menu");
    await p.click("#menu"); await settle(p); await p.click("#again"); await settle(p); await p.click("#no"); await settle(p); ok(JSON.stringify((await st(p)).biz) === was, "NEVER MIND returns to the same game");
    await p.click("#menu"); await settle(p); await p.click("#again"); await settle(p); await p.click("#yes"); await settle(p); const s = await st(p); ok(s.biz === null && s.screen === "home", "start over works from inside a reopened game");
    await p.close(); p = await c.newPage(); await p.goto(url); ok((await st(p)).screen === "home" && await p.locator("#play").count() === 1, "after starting over, the link opens a fresh game"); await c.close();
  }
  async function updates() {      // a new version reaches someone who reopens mid-game
    let extra = ""; const mk = http.createServer((q, r) => { let f = path.join(root, q.url.split("?")[0]); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": mime[path.extname(f)] || "text/plain" }); r.end(!e && f.endsWith("app.js") ? d + extra : d); }); });
    await new Promise(r => mk.listen(0, r)); const u = `http://localhost:${mk.address().port}/`, c = await b.newContext({ viewport: { width: 360, height: 740 } }); let p = await c.newPage(); await p.goto(u); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => (await (await caches.open("checkride-flight")).keys()).length >= 11); await p.click("#play"); await settle(p); await p.click("#next"); await settle(p); const was = JSON.stringify((await st(p)).biz); await p.close();
    extra = "\nwindow.__newer = true;"; p = await c.newPage(); await p.goto(u); const got = await p.waitForFunction(() => window.__newer === true, null, { timeout: 8000 }).then(() => true, () => false); ok(got && JSON.stringify((await st(p)).biz) === was, "an update loads by itself mid-game and keeps your exact spot"); await c.close(); mk.close();
  }
  async function dates() {      // calendar months run through the last day of the month
    const p = await open(), r = await p.evaluate(() => { const T = window.__test, out = []; document.querySelector("#play").click(); const B = T.state().biz, pl = B.planes[0], q = T.PAPER.annual; pl.on = { annual: 8 }; pl.at.annual = 6 - 12;
      const at = (m, d) => { B.month = m; B.t = { type: "job", phase: "ask", day: d, plane: 0, trip: "day", city: "Waco", rows: ["annual", "xpdr", "oil"], fixed: [], pay: 1 }; const x = T.look(q, pl, "day"); return [x.how, x.edge, x.text, x.sub]; };
      out.push(at(6, 7), at(6, 31), at(7, 1)); T.render(); out.push(document.querySelector("#app").innerText); pl.at.annual = 1 - 12; out.push(at(1, 28)); return out; });
    ok(r[0][0] === "ok" && r[1][0] === "ok" && r[1][1] && r[1][2] === "Jul 8, 2026" && /Good through Jul 31, 2027\nToday: Jul 31, 2027/.test(r[1][3]), "an annual done Jul 8, 2026 is still good on Jul 31, 2027"); ok(r[2][0] === "bad", "and is expired on Aug 1, 2027"); ok(/Today is Aug 1, 2027/.test(r[3]) && /Jul 8, 2026/.test(r[3]) && !/months ago/.test(r[3]), "the trip shows today's date and the inspection date"); ok(/Feb 28, 2027/.test(r[4][3]), "February ends on the 28th"); await p.context().close();
  }
  async function weather() {      // reading the sky, and earning upgrades
    const p = await open(), r = await p.evaluate(() => { const T = window.__test, C = window.CONTENT, S = T.state(), out = {}; document.querySelector("#play").click(); const B = S.biz, pl = B.planes[0], at = (k, i, trip) => { const q = T.PAPER["w-ceil"], v = [].concat(q[k][i]); pl.wx = { "w-ceil": [k, v[0], v[1]] }; return T.look(q, pl, trip).how; };
      out.rules = [at("bad", 0, "day"), at("bad", 0, "ifr"), at("trap", 0, "day"), at("good", 0, "day")];
      // every line of weather, on every trip it can show up on, says why
      out.dumb = C.weather.concat(C.route).flatMap(q => [...C.trips, ...C.rentals].filter(t => !(q.hide || []).includes(t.id)).filter(t => !q.on.includes(t.id) && !q.legal || (q.trap || []).some(v => !v[1])).map(t => q.id + t.id));
      const play = (id, good) => { B.t = { type: "event", phase: "ask", id, order: [0, 1] }; T.render(); document.querySelector(`#app [data-k="${good ? 0 : 1}"]`).click(); };
      B.good = 3; play("wx-air1", true); out.star = B.good; out.once = document.querySelector(".pips").textContent; play("wx-air1", false); out.kept = S.biz.good; out.answer = document.querySelector("#app").innerText; S.undo && document.querySelector("#undo").click();
      const Z = S.biz; Z.good = 5; Z.cash = 10; T.nextTurn(); while (S.biz.t.type !== "perk") T.nextTurn(); out.two = document.querySelectorAll(".pick.perk").length; document.querySelector(".pick.perk").click(); out.got = S.biz.perks.length; out.left = S.biz.good; return out; });
    ok(r.rules.join() === "bad,legal,legal,ok", "a low ceiling stops VFR, not IFR; scattered clouds aren't a ceiling"); ok(!r.dumb.length, "every weather call explains itself " + r.dumb.join());
    ok(r.star === 4 && r.kept === 4 && /4|★★★★☆/.test(r.once), "a good call earns a star and a miss never takes one"); ok(/Answer: Tango/.test(r.answer), "a wrong weather answer shows the right one"); ok(r.two === 2 && r.got === 1 && r.left === 0, "five stars let you pick one of two upgrades"); await p.context().close();
  }
  async function route() {      // the plan itself: fuel, altitude, airspace
    const p = await open(), r = await p.evaluate(() => { const T = window.__test, C = window.CONTENT, S = T.state(), o = {}; document.querySelector("#play").click(); const B = S.biz, pl = B.planes[0], at = (id, k, i, trip) => { const v = [].concat(T.PAPER[id][k][i]); pl.wx = { [id]: [k, v[0], v[1]] }; return T.look(T.PAPER[id], pl, trip).how; }, min = s => s.split(":").reduce((a, b) => a * 60 + +b, 0);
      o.rules = [at("r-fuel", "bad", 0, "day"), at("r-fuel", "trap", 0, "day"), at("r-nfuel", "bad", 0, "night"), at("r-plan", "bad", 0, "day"), at("r-sua", "trap", 0, "rday"), at("r-notam", "bad", 0, "ifr")].join();
      // the numbers on the clipboard really are short, or really are enough
      const spare = s => { const m = s.match(/(\d:\d\d) flight, (\d:\d\d)/); return min(m[2]) - min(m[1]); };
      o.fuel = [["r-fuel", 30], ["r-nfuel", 45]].every(([id, n]) => { const q = T.PAPER[id]; return q.bad.every(s => spare(s) < n) && q.trap.every(v => spare(v[0]) === n) && q.good.every(s => spare(s) > n); });
      const right = s => { const [, c, k] = s.match(/(\d+)° at (\d),500/); return (+c < 180) === (k % 2 === 1); }, q = T.PAPER["r-alt"]; o.alt = q.bad.every(s => !right(s)) && q.good.every(right) && q.trap.every(v => right(v[0]));
      B.t = { type: "meet", phase: "ask", route: true }; T.render(); return o; });
    ok(r.rules === "bad,legal,bad,legal,legal,bad", "route lines stop the right trips " + r.rules); ok(r.fuel && r.alt, "every fuel and altitude number is worked out right"); await shot(p, "90-route"); await settle(p);
    await p.evaluate(() => { const T = window.__test, B = T.state().biz; B.planes[0].wx = { "r-fuel": ["bad", "2:20 flight, 2:40 of fuel"] }; B.t = { type: "job", phase: "ask", day: 12, plane: 0, trip: "day", city: "San Antonio", rows: ["r-fuel", "annual", "oil"], pay: 300, was: ["r-fuel"], fixed: [], msg: null }; T.render(); }); await shot(p, "91-plan"); await settle(p);
    await p.click(".file >> nth=0"); await settle(p); await shot(p, "92-planfix"); await p.click("#undo"); await settle(p); await p.click("#yes"); await settle(p); ok(/last of the fuel/.test(await p.innerText("#app")), "flying short of fuel says what happened"); await shot(p, "93-planbad");
    await p.evaluate(() => { const T = window.__test, B = T.state().biz; B.t = { type: "event", phase: "ask", id: "xc-cruise1", order: [1, 0, 2] }; T.render(); }); await shot(p, "94-cruise"); await p.context().close();
    const n = await open(), v = await n.evaluate(() => { const T = window.__test, S = T.state(); document.querySelector("#play").click(); const B = S.biz; Object.assign(B, { n: 70, sky: true, met: true, rn: 9, wn: 12, wkinds: window.CONTENT.weather.map(q => q.id), rkinds: ["p-review", "p-med40", "p-land"], good: 0, talk: 70, ev: 70, cash: 0 }); T.nextTurn(); const first = [S.biz.t.type, S.biz.t.route]; for (let i = 0; i < 40 && !S.biz.t.air; i++) T.nextTurn(); return first.concat(S.biz.t.air); }); ok(v.join() === "meet,true,true", "someone already far along meets the new part right away"); await n.context().close();
  }
  async function chart() {      // chart symbols: every picture exists, shows and fits
    const p = await open(), gone = await p.evaluate(() => { const C = window.CONTENT, P = window.PICS; return [...C.events.filter(e => e.pic).map(e => e.pic), ...C.facts.flatMap(f => (f.pics || []).map(x => x[0]))].filter(k => !P[k]); }); ok(!gone.length, "every chart symbol is drawn " + gone.join()); await p.evaluate(() => document.querySelector("#play").click());
    const show = id => p.evaluate(id => { const T = window.__test; T.state().info = null; T.state().biz.t = { type: "event", phase: "ask", id, order: [1, 0] }; T.render(); }, id);
    for (const [id, n] of [["as-lines1", "95"], ["as-lines4", "96"], ["as-fade1", "97"], ["as-chalt1", "98"], ["as-chalt2", "99"], ["as-mef1", "a1"], ["as-towers1", "a2"], ["as-aptsym1", "a3"], ["as-aptsym2", "a4"]]) { await show(id); await shot(p, n + "-" + id); }
    ok(await p.locator(".pic svg").isVisible(), "the symbol shows with its question"); await settle(p); await p.click('[data-k="0"]'); await settle(p); await p.click(".info"); await settle(p); ok(await p.locator(".legend figure").count() === 3, "Learn more shows the symbols with names"); await shot(p, "a5-legend"); await p.click("#shut");
    await p.evaluate(() => { const T = window.__test; T.state().biz.t = { type: "meet", phase: "ask", air: true }; T.render(); }); await shot(p, "a6-air"); await p.context().close();
  }
  async function what() {      // things you can picture: what it is comes first
    for (const [w, h] of [[360, 740], [320, 568]]) { const p = await open(w, h); await p.evaluate(() => { document.querySelector("#play").click(); const T = window.__test; T.state().biz.t = { type: "oral", phase: "ask", id: "altim-oral1", shown: true }; T.render(); }); await settle(p); await shot(p, "b1-answer" + w); ok(/What is it/.test(await p.innerText(".info")), "the answer offers what it is"); await p.click(".info"); await settle(p);
      const t = await p.innerText("#sheet"); ok(t.indexOf("What it is") < t.indexOf("The rule") && /small hole/.test(t) && /vented through small holes/.test(t) && /proof test/.test(t), "the static system is explained, drawn and backed by the FAA's words"); ok(await p.evaluate(() => document.querySelector(".read").scrollWidth <= document.querySelector(".read").clientWidth), "and it fits"); await shot(p, "b2-static" + w); await p.context().close(); }
  }
  async function all4() {      // Learn more covers everything that was on the screen
    for (const [w, h] of [[360, 740], [320, 568]]) { const p = await open(w, h); await p.evaluate(() => { document.querySelector("#play").click(); window.__test.nextTurn(); }); await settle(p);
      const n = await p.evaluate(() => { const T = window.__test, B = T.state().biz; B.good = 1; for (let i = 0; i < 300 && !(B.t.type === "job" && B.t.rows.length >= 4); i++) { B.n++; T.nextTurn(); } return B.t.rows.length; }); await settle(p); await p.click("#yes"); await settle(p);
      ok(new RegExp("Learn all " + n).test(await p.innerText(".info")), "a trip offers to explain all " + n); await shot(p, "c1-trip" + w); await p.click(".info"); await settle(p); ok(n >= 4 && await p.locator("#sheet [data-card]").count() === n, "every item on the clipboard has a card"); await shot(p, "c2-cards" + w);
      for (let i = 0; i < n; i++) await p.locator("#sheet [data-card]").nth(i).click(); ok(await p.locator("#sheet .inside .hot").count() >= n && await p.evaluate(() => { const r = document.querySelector(".read"); return r.scrollWidth <= r.clientWidth; }), "each opens to its explanation and official words"); await shot(p, "c3-open" + w); await p.click("#shut"); await settle(p);
      await p.evaluate(() => { const T = window.__test; T.state().biz.t = { type: "event", phase: "ask", id: "wx-conv1", order: [0, 1, 2] }; T.render(); }); await settle(p); await p.click('[data-k="1"]'); await settle(p); await shot(p, "c4-event" + w); await p.click(".info"); await settle(p);
      const t = await p.innerText("#sheet"); ok(await p.locator("#sheet .pickd").count() === 3 && await p.locator("#sheet [data-card]").count() === 2 && /Costs more|Wrong/.test(t), "a question explains all its choices and what they get mixed up with"); await shot(p, "c5-choices" + w); await p.locator(".read").evaluate(e => e.scrollTop = 520); await shot(p, "c6-goes" + w); await p.context().close(); }
    const p = await open(), bad = await p.evaluate(() => { const C = window.CONTENT, ids = C.facts.map(f => f.id); return [...C.facts.flatMap(f => (f.also || []).filter(x => !ids.includes(x) || x === f.id)), ...C.events.flatMap(e => e.picks.filter(k => !k.then).map(() => e.id))]; }); ok(!bad.length, "every choice is explained and every link works " + bad.join()); await p.context().close();
  }
  async function helpme() {      // not sure? pay for the rule, then answer yourself
    const p = await open(), put = (id, seen) => p.evaluate(([id, seen]) => { const T = window.__test, S = T.state(); if (S.screen !== "play") document.querySelector("#play").click(); S.biz.cash = 1100; S.facts.endorse = { seen, right: seen ? 1 : 0, step: seen ? 1 : 0, due: 0, days: [] }; S.biz.t = { type: "event", phase: "ask", id, order: [1, 0] }; T.render(); }, [id, seen]);
    await put("ev-once", false); await settle(p); ok(/FREE/.test(await p.innerText("#ask")), "help is free on a topic you've never seen"); await put("ev-once", true); await settle(p); await shot(p, "d1-ask"); await p.click("#ask"); await settle(p); let s = await st(p); await shot(p, "d2-told");
    ok(s.biz.cash === 1060 && /one-time/.test(await p.innerText(".told")) && await p.locator("#ask").count() === 0 && await p.locator(".pick").count() === 2, "the call costs $40, gives the rule, and you still choose"); await p.goto("about:blank"); await p.goto(url); await settle(p); ok((await st(p)).biz.t.asked.length === 1 && (await st(p)).biz.cash === 1060, "closing the game doesn't charge twice"); if (await p.locator("#play").count()) await p.click("#play"); await settle(p);
    await p.click('[data-k="0"]'); await settle(p); s = await st(p); ok(s.biz.cash === 1280 && s.facts.endorse.right === 1, "you get full pay, but it isn't counted as known yet"); await shot(p, "d3-paid");
    await p.evaluate(() => { const T = window.__test, B = T.state().biz; for (let i = 0; i < 300 && B.t.type !== "job"; i++) T.nextTurn(); }); await settle(p); await p.locator(".file").first().click(); await settle(p); await shot(p, "d4-item"); const c = (await st(p)).biz.cash; await p.click("#ask"); await settle(p); await shot(p, "d5-item"); ok(/^(This one's fine|That's legal|That's a problem)/.test(await p.innerText(".told p")) && (await st(p)).biz.cash <= c, "you can ask about any item on a trip"); await p.click("#undo"); await settle(p); ok(await p.locator("#yes").count() === 1, "and go back to decide"); await p.context().close();
    for (const [w, h] of [[320, 568], [360, 640], [412, 780]]) { const q = await open(w, h), bad = await q.evaluate(() => { document.querySelector("#play").click(); const T = window.__test, S = T.state(), out = [];
      for (const e of window.CONTENT.events) for (const asked of [null, [e.id]]) { S.biz.t = { type: "event", phase: "ask", id: e.id, order: e.picks.map((_, i) => i), asked }; T.render(); const m = document.querySelector(".mid"), a = m.getBoundingClientRect(), kids = [...m.children].map(x => x.getBoundingClientRect()), last = [...document.querySelectorAll(".pick")].pop().getBoundingClientRect(); const over = Math.max(a.top - kids[0].top, kids[kids.length - 1].bottom - a.bottom, last.bottom - innerHeight); if (over > 1) out.push(e.id + (asked ? "+" : "") + " " + Math.round(over)); } return out; }); ok(!bad.length, `every question fits at ${w}x${h}, before and after asking ` + bad.join(", "));
      const items = await q.evaluate(() => { const T = window.__test, S = T.state(), C = window.CONTENT, out = []; for (let i = 0; i < 300 && !(S.biz.t.type === "job" && !S.biz.t.renter && S.biz.t.phase === "ask"); i++) T.nextTurn(); const t = S.biz.t;
        for (const x of [...C.papers, ...C.weather, ...C.route]) for (const off of [0, 1]) { const pl = S.biz.planes.find(z => z.tail === t.tail) || S.biz.planes[0]; if (x.off) { pl.off = pl.off || {}; if (off) pl.off[x.id] = true; else pl.off[x.id] = false; } Object.assign(t, { phase: "fix", sel: x.id, asked: [x.id] }); try { T.render(); } catch (e) { out.push(x.id + " " + e.message); continue; } const m = document.querySelector(".mid"), r = m.getBoundingClientRect(), k = [...m.children].map(z => z.getBoundingClientRect()); if (r.top - k[0].top > 1 || k[k.length - 1].bottom - r.bottom > 1 || document.querySelector("#undo").getBoundingClientRect().bottom > innerHeight) out.push(x.id); } return out; }); ok(!items.length, `and every answer about a trip item fits at ${w}x${h} ` + items.slice(0, 6).join(", ")); await q.context().close(); }
  }
  async function lines() {      // every plan line stays on one line, even on a small phone
    const p = await open(320, 568), bad = await p.evaluate(() => { const T = window.__test, C = window.CONTENT; document.querySelector("#play").click(); const B = T.state().biz, out = [];
      for (const q of C.route) for (const [k, v] of [...q.bad.map(v => ["bad", v]), ...(q.trap || []).map(v => ["trap", v[0], v[1]]), ...q.good.map(v => ["good", v])]) { B.planes[0].wx = { [q.id]: [k, v, "x"] }; B.t = { type: "job", phase: "ask", day: 12, plane: 0, trip: q.needs === "night" ? "night" : "day", city: "San Antonio", rows: [q.id, "annual"], pay: 300, was: [], fixed: [], msg: null }; T.render(); const [a, b] = [...document.querySelectorAll(".file")]; if (a.offsetHeight > b.offsetHeight) out.push(v); } return out; });
    ok(!bad.length, "every plan line fits on one line " + bad.join("; ")); await p.context().close();
  }
  async function learn() {      // the round i: explanation and official words, inside the game
    const p = await open(), r = await p.evaluate(() => { const C = window.CONTENT, D = window.SOURCES, gone = [], use = [...C.facts.flatMap(f => [[f.src, f.id], ...(f.what ? [[f.what.src, f.id]] : []), ...f.oral.filter(o => o.src).map(o => [o.src, f.id])]), ...[...C.papers, ...C.pilots, ...C.weather, ...C.route, ...C.events].map(x => [x.src, x.fact])];
      use.forEach(([s, f]) => { const c = D.cites[s + "|" + f] || D.cites[s]; if (!c || !c.length || !c.every(x => D.docs[x[0]] && x[1].length && x[1].concat(x[2]).every(i => D.docs[x[0]].p[i][1]))) gone.push(s + " " + f); }); return { n: use.length, gone, plain: C.facts.filter(f => !f.more || f.more.split(" ").length > 90).map(f => f.id) }; });
    ok(!r.gone.length, `all ${r.n} answers have the official words behind them ` + r.gone.join("; ")); ok(!r.plain.length, "every topic has a plain explanation " + r.plain.join());
    await p.evaluate(() => { document.querySelector("#play").click(); const T = window.__test, B = T.state().biz; B.good = 1; B.t = { type: "event", phase: "ask", id: "ev-never", order: [0, 1] }; T.render(); document.querySelector('#app [data-k="0"]').click(); }); await settle(p); const was = JSON.stringify((await st(p)).biz); await shot(p, "84-result-i");
    await p.click(".info"); await settle(p); let t = await p.innerText("#sheet"); ok(/At any point after July 14, 2006, have held a medical certificate/.test(t) && /cannot|can't have been suspended/.test(t), "the i shows the BasicMed explanation and the exact rule"); await shot(p, "85-info");
    const short = t.length; await p.click("[data-whole]"); await p.waitForTimeout(150); await shot(p, "86-whole"); t = await p.innerText("#sheet"); ok(t.length > short * 3 && await p.evaluate(() => { const r = document.querySelector(".hot").getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; }), "the whole rule opens at the highlighted part");
    ok(await p.evaluate(() => document.querySelector(".read").scrollWidth <= innerWidth), "nothing runs off the side"); await p.goto("about:blank"); await p.goto(url); ok(await p.locator("#sheet").count() === 1, "it survives closing the app");
    await p.click("#shut"); await settle(p); ok(await p.locator("#sheet").count() === 0 && JSON.stringify((await st(p)).biz) === was, "CLOSE returns to the same answer, nothing changed");
    await p.click(".info"); await settle(p); await p.goBack(); await settle(p); ok(await p.locator("#sheet").count() === 0 && (await st(p)).screen === "play" && JSON.stringify((await st(p)).biz) === was, "the phone's back button closes it too"); await p.context().close();
    const q = await open(320, 568), wide = await q.evaluate(() => { const S = window.__test.state(), D = window.SOURCES, bad = []; for (const k in D.cites) { const [src, f] = k.split("|"), C = window.CONTENT, fact = f || [...C.facts, ...C.papers, ...C.pilots, ...C.weather, ...C.route, ...C.events].find(x => x.src === src || (x.what || {}).src === src || (x.oral || []).some(o => o.src === src)); S.info = null; window.__test.render(); S.info = { src, fact: f || fact.fact || fact.id }; window.__test.render(); const r = document.querySelector(".read"); if (r.scrollWidth > r.clientWidth || document.querySelector("#shut").getBoundingClientRect().bottom > innerHeight) bad.push(k); } S.info = null; window.__test.render(); return bad; }); ok(!wide.length, "every source fits a small phone " + wide.join("; ")); await q.context().close();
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
  async function offline() { const p = await open(); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => (await (await caches.open("checkride-flight")).keys()).length >= 11); await p.context().setOffline(true); await p.goto("about:blank"); await p.goto(url); await p.click("#play"); await settle(p); await p.click("#next"); ok((await st(p)).biz.t.type === "job", "opens and plays with no signal"); await p.context().close(); }
  async function gallery() { if (!shots) return; await Promise.all(["job/ask", "job/result/caught", "job/result/paid", "event/ask", "event/result", "letter/ask", "letter/result", "buy/ask", "buy/result", "job/result/warn", "job/result/missed", "plan/ask", "job-renter/ask", "job-renter/fix", "job-renter/result/caught", "job-renter/result/paid", "job-renter/result/safe", "meet/ask", "perk/ask", "perk/result"].map(async (k, i) => { const p = await open(360, 640); await p.evaluate(robot, { turns: 300, skill: .7, seed: 11 + i, stopAt: k }); await shot(p, "7" + i.toString(36) + "-" + k.replace(/\//g, "-")); await p.context().close(); })); }

  // "a" or "b" as the last word runs half the tests, so two can run side by side
  const half = process.argv[3], A = [sizes(320, 568, 21), sizes(360, 640, 22), sizes(412, 780, 23), sizes(360, 640, 24), sizes(360, 640, 25), sizes(320, 568, 26), gallery], Bs = [balance, resume, extras, undoing, reopened, updates, dates, weather, route, lines, chart, what, all4, helpme, learn, taps, offline];
  await Promise.all((half === "a" ? A : half === "b" ? Bs : A.concat(Bs)).map(f => f().catch(e => ok(false, e.message.split("\n").slice(0, 4).join(" ")))));
  ok(!errs.length, "no script errors " + [...new Set(errs)].slice(0, 3).join("; ")); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})();

/* Plays the game in a phone-sized browser. Run: node tests/play.js [screenshot folder] */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), shots = process.argv[2];
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const srv = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": mime[path.extname(f)] || "text/plain" }); r.end(d); });
});
let fails = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };
const st = p => p.evaluate(() => { const s = window.__test.state(), F = s.flight; return { screen: s.screen, phase: F && F.phase, i: F && F.i, queue: F && F.queue, ui: F && F.ui, snags: F && F.snags, item: F && window.__test.current(), kase: F && F.case, flights: s.flights }; });
async function solve(p, right) {
  const s = await st(p), it = s.item;
  if (it.type === "case") {
    for (const f of s.kase.files) if (!(s.ui.open || []).includes(f.id)) await p.click(`[data-f=${f.id}]`);
    const bad = s.kase.files.find(f => f.how === "bad");
    if (bad ? right : !right) { await p.click("#no"); await p.click(`[data-f=${bad ? bad.id : s.kase.files[0].id}]`); } else await p.click("#yes");
    return;
  }
  if (it.type === "gonogo") await p.click(`[data-c=${right === (it.answer === "go") ? "go" : "nogo"}]`);
  if (it.type === "pic") { const t = right ? it.target : await p.$$eval("[data-spot]", (e, t) => e.map(x => x.dataset.spot).find(x => x !== t), it.target); await p.click(`[data-spot=${t}]`); }
  if (it.type === "dial") { await p.focus("#knob"); const n = it.values.indexOf(it.answer), to = right ? n : (n ? 0 : 1); await p.keyboard.press("ArrowRight"); for (let k = 1; k < to; k++) await p.keyboard.press("ArrowRight"); if (to === 0) await p.keyboard.press("ArrowLeft"); await p.click("#set"); if (!right) await p.click("#set"); }
  if (it.type === "sort") for (;;) { const u = (await st(p)).ui; const c = it.cards[u.order[u.n]]; await p.click(`[data-b="${right ? c[1] : (c[1] + 1) % it.bins.length}"]`); if ((await st(p)).phase === "feedback") break; }
  if (it.type === "build") { const n = it.slots.length, o = [...Array(n).keys()]; if (!right) o.reverse(); for (const k of o) await p.click(`[data-t="${k}"]`); await p.click("#check"); }
  if (it.type === "oral") { await p.click("#show"); await p.waitForTimeout(370); await p.click(`[data-r=${right ? "ok" : "miss"}]`); return; }
}
const nxt = async p => { await p.waitForTimeout(370); if (await p.locator("#next").count()) await p.click("#next", { timeout: 2000 }).catch(() => {}); };
/* anything clipped, off screen, or too small to tap? */
const layout = p => p.evaluate(() => {
  const bad = [], W = innerWidth, H = innerHeight;
  document.querySelectorAll("#app button, #app .q, #app .card, #app svg.pic, #app .slot, #app .cell, #app .stamp").forEach(e => {
    const r = e.getBoundingClientRect(); if (!r.width) return;
    if (r.left < -1 || r.right > W + 1 || r.bottom > H + 1 || r.top < -1) bad.push((e.id || e.className) + " off screen " + Math.round(r.top) + "-" + Math.round(r.bottom));
    if (e.tagName === "BUTTON" && r.height < 40 && !e.classList.contains("slot")) bad.push((e.id || e.className) + " only " + Math.round(r.height) + "px tall");
    if (e.scrollWidth > e.clientWidth + 2 && e.tagName === "BUTTON") bad.push(e.textContent + " text overflows");
  });
  const m = document.querySelector("#app .mid"), q = document.querySelector("#app .card");
  if (m && m.scrollHeight > m.clientHeight + 2) bad.push("middle area scrolls by " + (m.scrollHeight - m.clientHeight));
  if (q && q.scrollHeight > q.clientHeight + 2) bad.push("card text clipped");
  const sm = [...document.querySelectorAll("#app .file, #app .cell")].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.textContent + " is clipped"); bad.push(...sm);
  return bad;
});
(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(), errs = [];
  const open = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); const p = await c.newPage(); p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text())); await p.goto(url); return p; };
  const shot = async (p, n) => { if (shots) { await p.waitForTimeout(1150); await p.screenshot({ path: path.join(shots, n + ".png") }); } };

  async function firstRound() {
    const p = await open(360, 740); let n = 0; await shot(p, "00-home");
    await p.click("#fly"); let missed = false, types = new Set();
    for (let guard = 0; guard < 60; guard++) {
      const s = await st(p); if (s.screen !== "flight") break;
      types.add(s.item.type);
      await shot(p, String(++n).padStart(2, "0") + "-" + s.phase + "-" + s.item.type);
      // killed at any moment: a full reload must return the same thing
      const strip = () => p.evaluate(() => { const e = document.querySelector("#app").cloneNode(true); e.querySelectorAll(".just").forEach(x => x.classList.remove("just")); return e.innerHTML; });
      const before = await strip(); await p.reload(); if (before !== await strip()) ok(false, "reload changed the screen at " + n);
      if (s.phase === "feedback") await nxt(p);
      else { const right = !(s.item.id === "arrow-reg" && !missed) && n > 1; if (s.item.id === "arrow-reg" && !right) missed = true;
        await solve(p, right);
        const t = await st(p);
        if (s.item.id === "arrow-reg" && !right) ok(t.snags.includes("arrow") && t.queue.slice(t.i + 1, t.i + 4).some(q => q.startsWith("arrow")), "missed fact returns within 3 screens");
        if (n === 1) ok(!t.snags.length && /Now you know/.test(await p.innerText(".head")), "a wrong first guess on something new is not a miss"); }
    }
    const s = await st(p); ok(s.screen === "landed" && types.has("case") && types.has("oral"), "round ends after a case and an examiner question"); await shot(p, "90-landed"); await p.click("#fly"); ok((await st(p)).screen === "flight", "one tap starts the next case"); await p.context().close();
  }

  async function partial() {   // lock or kill the phone halfway through one challenge
    const p = await open(360, 740); await p.click("#fly");
    const jump = async id => { await p.evaluate(id => { const F = window.__test.state().flight; F.queue[F.i] = id; F.phase = "ask"; F.ui = null; F.fresh = false; F.gen = window.__test.items[id].nums ? { answer: "nogo", n: 30 } : null; localStorage.setItem("checkride-flight-v1", JSON.stringify(window.__test.state())); }, id); await reopen(); };
    const reopen = async () => { const c = p.context(); await p.goto("about:blank"); await p.goto(url); };
    await jump("arrow-whole"); await p.click('[data-t="0"]'); await p.click('[data-t="1"]'); await reopen(); await shot(p, "92-long"); ok(await p.locator(".slot.full").count() === 2, "half-built acronym survives closing the app");
    await p.click(".slot.full >> nth=0"); ok(await p.locator(".slot.full").count() === 1, "tap a placed tile to take it back");
    await jump("altim-dial"); await p.focus("#knob"); for (let i = 0; i < 3; i++) await p.keyboard.press("ArrowRight"); await reopen(); ok(await p.innerText("#read") === "24", "dial position survives closing the app");
    await jump("aviate-sort"); await p.click('[data-b="0"]'); await p.click('[data-b="0"]'); const c1 = await p.innerText("#card"); await reopen(); ok(await p.innerText("#card") === c1, "half-sorted cards survive closing the app");
    await jump("inop-oral1"); await p.click("#show"); await reopen(); await shot(p, "98-oral"); ok(await p.locator(".answer").count() === 1, "revealed model answer survives closing the app");
    await jump("certloc-pic"); await p.click("[data-spot=tail]"); await shot(p, "93-missed-side");
    await jump("equip-pic1"); await shot(p, "94-panel4"); await p.click("[data-spot=com]"); await shot(p, "95-missed-panel");
    await jump("certloc-pic"); await shot(p, "96-side"); await jump("xpdr-pic"); await shot(p, "97-panel");
    await jump("altim-dial"); await p.focus("#knob"); await p.keyboard.press("ArrowRight"); await p.click("#set"); ok(/Higher/.test(await p.innerText(".hint")), "wrong dial gives a hint and a second try"); await reopen(); await shot(p, "89-hint"); ok(/Higher/.test(await p.innerText(".hint")), "hint survives closing the app");
    // real drags
    const drag = async (sel, dx, dy) => { const r = await p.locator(sel).boundingBox(); const x = r.x + r.width / 2, y = r.y + r.height / 2; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(x + dx * i / 8, y + dy * i / 8); await p.mouse.up(); };
    await jump("xpdr-no"); await drag("#card", -30, 0); ok((await st(p)).phase === "ask", "tiny accidental swipe does nothing"); await drag("#card", -130, 5); ok((await p.innerText(".head")) === "Right", "swipe left is no-go");
    await jump("aviate-sort"); await drag("#card", 5, 140); ok((await st(p)).ui.n === 1, "fling down picks the middle bin");
    await jump("annual-dial"); const k = await p.locator("#knob").boundingBox(), cx = k.x + k.width / 2, cy = k.y + k.height / 2, R = 70; await p.mouse.move(cx + R * Math.cos(2.4), cy + R * Math.sin(2.4)); await p.mouse.down(); for (let a = 2.4; a <= 4.6; a += .05) await p.mouse.move(cx + R * Math.cos(a), cy + R * Math.sin(a)); await p.mouse.up(); const v = await p.innerText("#read"); ok(["12"].includes(v), "dragging the knob turns the dial (read " + v + ")");
    // back button, flags, backup
    await jump("xpdr-go"); await p.click("[data-c=nogo]"); await p.click("#flag"); await reopen(); ok(await p.innerText("#flag") === "Flagged", "flag is saved");
    await p.evaluate(() => { history.pushState({}, ""); }); await p.goBack(); ok((await st(p)).screen === "home", "back button goes home"); await p.click("#fly"); ok(await p.innerText("#flag") === "Flagged", "FLY resumes the same challenge");
    await p.evaluate(() => { history.pushState({}, ""); }); await p.goBack(); await p.click("#more"); ok(await p.locator(".fitem").count() === 1, "flag shows in the list"); await shot(p, "91-flags");
    const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#out")]); const f = await dl.path(); const before = await p.evaluate(() => JSON.stringify(window.__test.state().facts));
    await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click("#more"); await p.setInputFiles("#file", { name: "x.json", mimeType: "application/json", buffer: Buffer.from("{}") }); await p.waitForFunction(() => /Nothing changed/.test(document.querySelector("#note").textContent)); ok(true, "bad backup file is refused");
    await p.setInputFiles("#file", { name: "b.json", mimeType: "application/json", buffer: fs.readFileSync(f) }); await p.waitForFunction(() => /again/.test(document.querySelector("#in").textContent)); await p.click("#in"); ok(await p.evaluate(() => JSON.stringify(window.__test.state().facts)) === before, "backup restores progress"); await p.context().close();
  }

  async function offline() {
    const p = await open(360, 740); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => (await (await caches.open("checkride-flight")).keys()).length >= 9);
    await p.context().setOffline(true); await p.goto("about:blank"); await p.goto(url); await p.click("#fly"); ok((await st(p)).phase === "ask", "opens and plays with no signal"); await p.context().close();
  }

  async function sizes(w, h) {   // every question at this size, before and after answering
    const p = await open(w, h); await p.emulateMedia({ reducedMotion: "reduce" }); const ids = await p.evaluate(() => Object.keys(window.__test.items)); const probs = [];
    for (const id of ids) {
      for (const phase of ["fresh", "ask", "answered"]) {
        await p.evaluate(([id, phase]) => { const T = window.__test, s = T.state(), it = T.items[id]; s.screen = "flight"; s.flight = { kind: "round", queue: [id, "case", "inop-oral1"], i: 0, run: 0, before: {}, snags: [], missed: [], stepped: [], fresh: phase === "fresh", gen: it.nums ? { n: 34, answer: "nogo" } : null, phase: phase === "answered" ? (it.type === "oral" ? "ask" : "feedback") : "ask", ui: phase === "answered" && it.type === "oral" ? { shown: true } : null, result: { ok: false } }; T.render(); }, [id, phase]);
        for (const x of await layout(p)) probs.push(`${id}/${phase}: ${x}`);
      }
    }
    // the biggest cases, unopened, opened, blaming and answered, plus the end screen
    for (let k = 0; k < 60; k++) {
      for (const phase of ["shut", "open", "blame", "feedback"]) {
        await p.evaluate(([k, phase]) => { const T = window.__test, s = T.state(), F = s.flight;
          if (phase === "shut") { s.solved = 12; T.state().facts = Object.fromEntries(Object.keys(T.facts).map(f => [f, { lv: k % 5, step: 1, due: 0, seen: true, back: false, days: k % 3 ? [] : [1, 2] }])); s.tease = T.tease(); F.queue = ["case", "inop-oral1"]; F.i = 0; F.fresh = false; F.case = T.buildCase(); F.phase = "ask"; }
          F.ui = { open: phase === "shut" ? [] : F.case.files.map(f => f.id), blame: phase === "blame" };
          if (phase === "feedback") { F.phase = "feedback"; F.result = { ok: k % 2 === 0, picked: F.case.files[0].id }; } T.render(); }, [k, phase]);
        for (const x of await layout(p)) probs.push(`case/${phase}: ${x}`); if (k === 3 && w === 360) await shot(p, "85-case-" + phase);
      }
    }
    await p.evaluate(() => { const s = window.__test.state(); s.flight.solved = false; s.screen = "landed"; window.__test.render(); }); for (const x of await layout(p)) probs.push("end: " + x); await shot(p, "80-end-" + w);
    await p.evaluate(() => { const s = window.__test.state(); s.screen = "home"; window.__test.render(); }); for (const x of await layout(p)) probs.push("home: " + x);
    if (probs.length) console.log(probs.slice(0, 25).join("\n")); ok(!probs.length, `all ${ids.length} questions and 60 cases fit at ${w}x${h} (${probs.length} problems)`); await p.context().close();
  }

  async function oldSave() {   // progress from the first version carries over
    const p = await open(360, 740);
    await p.evaluate(() => { localStorage.setItem("checkride-flight-v1", JSON.stringify({ v: 1, screen: "flight", flights: 3, facts: { xpdr: { lv: 2, step: 1, due: 0, seen: true, back: false, days: [] } }, got: { "xpdr-pic": 1 }, used: { "xpdr-pic": 0 }, flags: [{ id: "xpdr-no", on: "2026-12-30" }], flight: { queue: ["xpdr-pic"], i: 0, base: 6, phase: "learn", snags: [] } })); Storage.prototype.setItem = () => {}; });
    await p.goto("about:blank"); await p.goto(url); const s = await p.evaluate(() => window.__test.state()); ok(s.screen === "home" && s.facts.xpdr.lv === 2 && s.flights === 3, "progress from the old version is kept");
    await p.click("#more"); ok(await p.locator(".fitem").count() === 1, "old flags still show"); await p.click("#back"); await p.click("#fly"); ok((await st(p)).screen === "flight", "old save plays the new game"); await p.context().close();
  }

  async function month() {   // 60 flights over 30 days, about 15% missed
    const p = await open(360, 740);
    const r = await p.evaluate(() => {
      const T = window.__test, real = Date.now, D = Date; let day = 0; const base = real();
      window.Date = class extends D { constructor(...a) { super(...(a.length ? a : [base + day * 864e5])); } static now() { return base + day * 864e5; } };
      const out = { types: 0, adj: 0, newMax: 0, notReused: 0, long: 0, news: [], flights: 0, missedNotBack: 0, missedNotNext: 0, leveljump: 0 }; let pend = [];
      let ms = 0;
      out.cases = 0; out.unfair = 0; out.legal = 0; out.traps = 0; out.repeat = 0; let lastBad = null;
      for (let n = 0; n < 60; n++) {
        day = Math.floor(n / 2); const seen = new Set(Object.keys(T.state().facts)); const t0 = performance.now(); T.start(); ms = Math.max(ms, performance.now() - t0);
        const F = T.state().flight, q0 = F.queue.filter(i => i !== "case").map(i => T.items[i]); if (new Set(q0.map(i => i.type)).size === 6) out.types++;
        const news = [...new Set(q0.map(i => i.fact))].filter(f => !seen.has(f)); out.newMax = Math.max(out.newMax, news.length); out.news.push(news.length);
        for (const f of news) { const a = q0.findIndex(i => i.fact === f); if (!q0.slice(a + 1, a + 4).some(i => i.fact === f)) out.notReused++; }
        const early = pend.filter(f => !q0.some(i => i.fact === f)); out.missedNotNext += early.length; out.pend = (out.pend || 0) + pend.length;
        while (T.state().screen === "flight") { const F = T.state().flight, it = T.current(); const good = Math.random() > .15;
          if (it.type === "case") {
            const bads = F.case.files.filter(f => f.how === "bad"), defs = window.CONTENT.cases.files; out.cases++; if (!bads.length) out.legal++; out.traps += F.case.files.filter(f => f.how === "trap").length;
            if (bads.length > 1 || new Set(F.case.files.map(f => defs.find(d => d.id === f.id).label)).size !== F.case.files.length || F.case.files.some(f => f.how !== "ok" && (!defs.find(d => d.id === f.id)[f.how].on.includes(F.case.mission) || !T.state().facts[defs.find(d => d.id === f.id).fact]?.seen))) out.unfair++;
            if (bads[0] && bads[0].id === lastBad) out.repeat++; lastBad = bads[0] && bads[0].id;
            T.solve(good ? (bads[0] ? bads[0].id : null) : (bads[0] ? null : F.case.files[0].id)); T.next(); continue; }
          if (it.type === "oral") T.rate(good ? "ok" : "miss"); else { T.answer(good); if (!good && F.queue.length < 9 && !F.queue.slice(F.i + 1, F.i + 4).some(i => T.items[i] && T.items[i].fact === it.fact)) out.missedNotBack++; T.next(); } }
        out.long = Math.max(out.long, F.queue.length); for (let i = 1; i < F.queue.length; i++) if (T.items[F.queue[i]] && T.items[F.queue[i - 1]] && T.items[F.queue[i]].type === T.items[F.queue[i - 1]].type) out.adj++;
        pend = F.missed.slice(); out.flights++;
      }
      out.seen = Object.keys(T.state().facts).length; out.mastered = Object.keys(T.facts).filter(T.mastered).length; out.planMs = Math.round(ms); return out;
    });
    console.log("     ", JSON.stringify(r));
    ok(r.types >= r.flights - 1, "every round has all 6 types"); ok(r.newMax <= 3 && r.notReused === 0, "new facts: at most 3, each reused within 3"); ok(r.missedNotBack === 0 && r.long <= 9, "misses return the same round, 9 screens max"); ok(r.missedNotNext <= r.pend * .1, `missed facts lead the next flight (${r.pend - r.missedNotNext} of ${r.pend})`); ok(r.adj <= 6, "same type twice in a row: " + r.adj); ok(r.seen === 18, "all facts introduced"); ok(r.unfair === 0, `${r.cases} cases, none unfair: ${r.legal} legal, ${r.traps} traps`); ok(r.repeat <= 8, "same culprit twice in a row: " + r.repeat); await p.context().close();
  }
  await Promise.all([oldSave(), firstRound(), partial(), offline(), sizes(320, 568), sizes(360, 640), sizes(412, 780), month()].map(x => x.catch(e => ok(false, e.message.split("\n").slice(0, 4).join(" ")))));
  ok(!errs.length, "no script errors " + errs.slice(0, 3).join("; "));
  await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})();

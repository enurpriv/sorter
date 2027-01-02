// Tester språkvalget i en nettleser, på PC og mobil: node verktoy/sprak-test.js [mappe for skjermbilder]   (trenger Playwright)
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const rot = path.join(__dirname, ".."), bilder = process.argv[2];
const type = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".woff2": "font/woff2" };
const telling = fs.readFileSync(rot + "/.github/workflows/del-cloudflare.yml", "utf8").match(/hjelp='(.*)'/)[1];
const tjener = http.createServer((q, s) => {
  const f = path.join(rot, q.url.split("?")[0] === "/" ? "index.html" : q.url.split("?")[0]);
  if (!f.startsWith(rot) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  let d = fs.readFileSync(f); if (f.endsWith("index.html")) d = d.toString().replace("<!-- telling-hjelp -->", telling);
  s.writeHead(200, { "Content-Type": type[path.extname(f)] || "text/plain" }); s.end(d);
});
let n = 0; const ok = (b, t) => { assert(b, t); n++; console.log("ok  " + t); };
const NORSK = /[æøÆØ]|\b(ikke|og|hvor|hvem|flaske|flasker|flasken|bolt|bolter|muttere|brett|brettet|brettene|neste|angre|hint|farger|fargene|trykk|velg|lukk|lyd|tegn|hell|sorter fargene|i ro|rolig|noe|noen|bare|deg|takker|vinker|kikker|stille)\b/i;
const svar = (o, status = 200) => ({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, body: JSON.stringify(o) });
(async () => {
  await new Promise(r => tjener.listen(0, r)); const adr = `http://localhost:${tjener.address().port}/`, nett = await chromium.launch();
  await Promise.all([["pc", 1280, 800], ["fold", 690, 830], ["mobil", 390, 780], ["liten", 320, 568]].map(async ([navn, b, h]) => {
    const k = await nett.newContext({ viewport: { width: b, height: h }, serviceWorkers: "block" }), s = await k.newPage(), feil = []; s.setDefaultTimeout(15000);
    s.on("pageerror", e => feil.push(e.message));
    const ta = async t => { if (bilder) await s.screenshot({ path: `${bilder}/${navn}-${t}.png` }); };
    const tekst = () => s.evaluate(() => document.body.innerText + " " + [...document.querySelectorAll("[aria-label],[title],[placeholder]")].filter(e => !e.closest(".skjult,[hidden]")).map(e => ["aria-label", "title", "placeholder"].map(a => e.getAttribute(a) || "").join(" ")).join(" "));
    const sjekk = async hva => { const x = (await tekst()).replace(/Norsk/g, "").match(NORSK); assert(!x, `${navn}, ${hva}: norsk tekst på svensk side, «${x && x.input.slice(Math.max(0, x.index - 40), x.index + 40)}»`); };
    const bredde = async hva => assert.deepEqual(await s.evaluate(() => [...document.querySelectorAll("header *,#melding,nav *,.lag:not(.skjult) *")].filter(e => e.getClientRects().length && !e.closest("svg,.tbfelle") && (e.getBoundingClientRect().right > innerWidth + 1 || e.matches("button,h2") && e.scrollWidth > e.clientWidth + 1)).map(e => e.id || e.className || e.textContent).concat(document.documentElement.scrollWidth > innerWidth ? ["siden"] : [])), [], `${navn}, ${hva}: stikker ut`);
    const flagg = l => s.evaluate(l => [...document.querySelectorAll(`[data-sprak=${l}]`)].find(e => e.getClientRects().length).click(), l), bytt = async l => { await s.click("#menyKnapp"); await flagg(l); await s.click("#mLukk"); };
    await s.goto(adr); ok(await s.evaluate(() => document.documentElement.lang) === "no" && (await tekst()).includes("Ingen klokke, bare ro"), navn + ": norsk er standard"); await bredde("norsk velkomst");
    await flagg("sv"); await sjekk("velkomst"); await bredde("svensk velkomst"); await ta("start"); await flagg("no"); ok((await tekst()).includes("Ingen klokke, bare ro"), navn + ": norsk kommer tilbake");
    await s.goto(adr + "?a#sv"); await sjekk("åpnet med #sv"); ok(!s.url().includes("#"), navn + ": #sv i adressen gir svensk"); await s.goto(adr); ok(await s.evaluate(() => SPRAK) === "sv", navn + ": språket huskes til neste gang");
    await s.click("#velgFlasker"); await sjekk("hjelpen åpnes første gang");
    for (const f of await s.$$eval("[data-f]", l => l.map(x => x.dataset.f))) { await s.click(`[data-f="${f}"]`); await sjekk("hjelpen, " + f); await bredde("hjelpen, " + f); if (f === "knapper") await ta("hjelp"); }
    ok(await s.evaluate(() => document.querySelector(".flere").href.endsWith("#sv")) && /Ett Enur-spel · version 2/.test(await s.innerText("#sig")), navn + ": hjelpen er svensk"); await s.click("#hjelpX");
    // Spill, og bytt språk midt i et brett
    await sjekk("brettet"); await bredde("brettet"); await ta("brett"); await s.click("#hintKnapp"); await sjekk("hint"); await ta("hint"); await s.evaluate(() => { const v = løs(B.rør)[0]; gjørTrekk(v[0], v[1]); });
    const foer = await s.evaluate(() => JSON.stringify([B.rør, B.hist, B.nivå])); await bytt("no"); ok(await s.evaluate(() => JSON.stringify([B.rør, B.hist, B.nivå])) === foer && /Nivå 1/.test(await s.innerText("#nivaa")) && /Prøv dette/.test(await s.textContent("#melding")) && /Angre/.test(await s.innerText("#angre")), navn + ": språket kan byttes midt i et brett"); await bredde("brettet på norsk"); await bytt("sv"); await sjekk("byttet tilbake");
    await s.click("#angre"); await s.evaluate(() => { const v = løs(B.rør)[0]; gjørTrekk(v[0], v[1]); }); await s.click("#omstart"); await sjekk("på nytt"); await s.click("#ekstra"); await sjekk("ekstra flaske"); await bredde("ekstra flaske");
    await s.evaluate(async () => { for (const v of løs(B.rør)) { gjørTrekk(v[0], v[1]); ferdigAnim(); } }); await s.waitForSelector("#vinn:not(.skjult)"); await sjekk("vunnet"); await bredde("vunnet"); ok(/Nivå 1 är sorterad!/.test(await s.innerText("#vinn")) && /extra flaska/.test(await s.innerText("#vinnStat")), navn + ": seieren er svensk"); await ta("vunnet"); await s.click("#seBrett"); await sjekk("se på brettet"); await s.click("#modusKnapp"); await sjekk("muttere"); await bredde("muttere");
    await s.click("#ekstra"); ok(/bult/.test(await s.innerText("#melding")), navn + ": bolt heter bult"); await s.evaluate(() => { B.rør = [[0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 1, 2]]; løft = [0, 0, 0, 0]; kork = [0, 0, 0, 0]; tilpass(); B.hist = []; anim = { i: 0, j: 1 }; ferdigAnim(); }); await sjekk("ingen flere trekk"); await bredde("ingen flere trekk"); await s.click("#hintKnapp"); await sjekk("låst brett"); await bredde("låst brett");
    // Hvert nivå med sin stemning, også pustebrett
    for (const L of [5, 15, 28, 45]) { await s.evaluate(L => startNivå(L, 0), L); await sjekk("nivå " + L); await bredde("nivå " + L); if (L === 15) await ta("pause"); }
    await s.click("#menyKnapp"); await sjekk("menyen"); await bredde("menyen"); await ta("meny"); await flagg("no"); ok(/Du er på nivå 45/.test(await s.innerText("#mNivaaTekst")), navn + ": menyen bytter språk mens den er åpen"); await flagg("sv"); await s.click("#mLyd"); await s.click("#mTegn"); await sjekk("lyd av og tegn på"); await s.click("#mNyFra1"); await sjekk("trykk en gang til"); await bredde("trykk en gang til"); await s.click("#mNyFra1"); await sjekk("nye brett"); await bredde("nye brett");
    await s.click("#hjelpKnapp"); await s.route("**/tommel", r => r.fulfill(svar({ ok: true }))); await s.click("#tommel"); await s.waitForFunction(() => document.getElementById("tommelSvar").textContent); await sjekk("tommel opp");
    await s.evaluate(() => { location.hash = "#no"; }); await s.waitForFunction(() => SPRAK === "no"); ok(/Hvem står bak/.test(await s.innerText("#hjelp")), navn + ": hjelpen bytter språk mens den er åpen"); await s.evaluate(() => { location.hash = "#sv"; }); await s.waitForFunction(() => SPRAK === "sv");
    await s.click("#tbKnapp"); await sjekk("tilbakemelding"); await bredde("tilbakemelding"); await s.fill("#tbTekst", "a"); await s.click("#tbSend"); await sjekk("tilbakemelding, feil");
    const sendt = []; await s.route("**/send", r => { const p = r.request().method() === "POST"; if (p) sendt.push(r.request().postDataJSON()); r.fulfill(svar({ feil: "Ikke nå" }, p ? 500 : 200)); });
    await s.fill("#tbTekst", "Hej, det här är ett prov."); await s.click("#tbSend"); await s.waitForFunction(() => /inte fram/.test(document.getElementById("tbStatus").textContent)); await sjekk("tilbakemelding, svar"); ok(sendt[0].program === "Sorter" && /^2\./.test(sendt[0].versjon) && /svenske utgaven/.test(sendt[0].tekst), navn + ": meldingen sier at den kommer fra den svenske utgaven"); await s.click("#tbLukk");
    // Alt som bare dukker opp av og til
    const m = await s.evaluate(() => { TEMAER.flatMap(x => [x.navn, ...x.intro, ...x.vinn]).forEach(x => t(x)); return [...mangler]; }), kode = fs.readFileSync(rot + "/index.html", "utf8") + telling, sv = await s.evaluate(() => Object.keys(SV));
    for (const navnet of ["ord", "visMelding"]) for (const q of kode.matchAll(new RegExp("\\b" + navnet + "\\((.*)", "g"))) for (const x of q[1].matchAll(/'([^']*[a-zæøå][^']*)'|"([^"]*[a-zæøå][^"]*)"/gi)) { const w = x[1] || x[2]; if (/^['"]/.test(q[1]) && x.index === 0 && !sv.includes(w)) m.push(w); }
    assert(!m.length, "mangler svensk: " + m.join(" / ")); ok(true, navn + ": ingen tekst mangler svensk");
    assert.deepEqual(sv.filter(x => !kode.includes(x)), [], "svensk uten norsk i spillet");
    assert.deepEqual(feil, []); ok(true, navn + ": ingen feil på siden"); await k.close();
  }));
  await nett.close(); tjener.close(); console.log(n + " kontroller. Alt i orden.");
})().catch(e => { console.error(e.message, e.actual || ""); process.exit(1); });

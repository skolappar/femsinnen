#!/usr/bin/env node
/* verify.cjs – kontrollerar Fem sinnen: data, regler, röst och faktakoppling. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./public/data.js");
const D = window.SINNEN;
const app = fs.readFileSync(path.join(__dirname, "public/app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public/index.html"), "utf8");
let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(Array.isArray(D.UPPGIFTER) && D.UPPGIFTER.length === 12, "ska vara 12 uppgifter");
ok(D.NIVAER.length === 3, "ska vara 3 nivåer");
for (let n = 1; n <= 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.length === 4, "nivå " + n + " ska ha 4 uppgifter, har " + i.length);
}
const ids = new Set(D.SINNEN.map(s => s.id));
ok(ids.size === 5, "fem sinnen krävs");
for (const id of ids) ok(fs.existsSync(path.join(__dirname, "public/bilder/ikon-" + id + ".svg")), "ikon saknas: " + id);
const sedda = new Set();
for (const u of D.UPPGIFTER) {
  ok(typeof u.fraga === "string" && u.fraga.length > 20, "fråga saknas: " + u.scen);
  ok(u.fraga.trim().endsWith("?"), "frågan ska sluta med frågetecken: " + u.fraga);
  ok(!sedda.has(u.fraga), "dubbl. fråga: " + u.fraga);
  sedda.add(u.fraga);
  ok(fs.existsSync(path.join(__dirname, "public/bilder", u.scen + ".svg")), "bild saknas: bilder/" + u.scen + ".svg");
  ok(Array.isArray(u.val) && u.val.length === u.niva + 2, "antal val ska vara niva+2: " + u.fraga);
  ok(u.val.includes(u.ratt), "rätt sinne saknas bland valen: " + u.fraga);
  ok(new Set(u.val).size === u.val.length, "dubbla val: " + u.fraga);
  for (const v of u.val) ok(ids.has(v), "okänt sinne i valen: " + v);
  ok(typeof u.forklaring === "string" && u.forklaring.length > 60, "förklaringen för kort: " + u.fraga);
  ok(!/speechSynthesis/.test(u.forklaring), "ingen talsyntes i texten");
}
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(/kotten\.js/.test(html), "kotten.js ska finnas");
ok(/lang="sv"/.test(html), "html lang sv");
ok(/touch-action/.test(fs.readFileSync(path.join(__dirname, "public/styles.css"), "utf8")), "touch-action");

/* röst: varje replik appen säger ska ha en mp3 */
const lines = {};
try {
  const src = fs.readFileSync(path.join(__dirname, "public/ljud/lines.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", src)(sandbox.window);
  Object.assign(lines, sandbox.window.__ROST || {});
} catch (e) { fel.push("ljud/lines.js kan inte läsas: " + e.message); }
const sagt = [];
for (const n of D.NIVAER) sagt.push(n.intro);
for (const u of D.UPPGIFTER) { sagt.push(u.fraga); sagt.push(D.RATT + " " + u.forklaring); }
sagt.push(D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD);
const utan = sagt.filter(t => !lines[t]);
ok(utan.length === 0, "repliker utan mp3 (" + utan.length + "): " + utan.slice(0, 3).join(" | "));
for (const [t, f] of Object.entries(lines)) {
  ok(fs.existsSync(path.join(__dirname, "public/ljud", f + ".mp3")), "mp3 saknas för fil-id " + f);
}

if (fel.length) { console.log("FEL:"); fel.forEach(f => console.log("  - " + f)); process.exit(1); }
console.log("OK: " + D.UPPGIFTER.length + " uppgifter, " + Object.keys(lines).length + " röstfiler");

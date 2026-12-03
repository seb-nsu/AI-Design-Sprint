// Erzeugt aus den JSON-Daten druckfertige HTML-Karten (Vorder- und Rückseite),
// einen Markdown-Katalog und, falls Playwright verfügbar ist, PDFs.
//
//   node scripts/build.mjs          -> HTML + Markdown
//   node scripts/build.mjs --pdf    -> zusätzlich PDFs (benötigt playwright)
//
// Drucklayout: A4 hochkant, 9 Karten (63 x 88 mm) pro Seite. Auf jede Seite mit
// Vorderseiten folgt eine Seite mit den passenden Rückseiten, spiegelverkehrt
// angeordnet. Beidseitig drucken mit „Bindung an der langen Kante“.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const deck = read("data/deck.json");
const ethics = read("data/ethics.json");

// ---------- Daten zusammenführen ----------
const cardFiles = {};
for (const cat of Object.values(deck.categories)) {
  cardFiles[cat.file] ??= read("data/" + cat.file);
}
const capabilityCards = [];
let globalNo = 0;
for (const theme of deck.themes) {
  for (const catId of theme.categories) {
    const cat = deck.categories[catId];
    const list = cardFiles[cat.file][catId];
    list.forEach((c, i) => {
      globalNo++;
      capabilityCards.push({
        ...c,
        theme,
        catId,
        cat,
        code: `${catId}-${String(i + 1).padStart(2, "0")}`,
        no: globalNo,
        catCount: list.length,
      });
    });
  }
}

const ethicsCards = [];
for (const [dimId, dim] of Object.entries(ethics.dimensions)) {
  ethics.cards[dimId].forEach((c, i) =>
    ethicsCards.push({ ...c, dimId, dim, code: `${dimId}-${i + 1}` })
  );
}

// ---------- Karten-HTML ----------
const capFront = (c) => `
<div class="card front" style="--c:${c.cat.color}">
  <div class="band"><span>${esc(c.theme.name)}</span><span class="code">${c.code}</span></div>
  <div class="body">
    <div class="cat">${esc(c.cat.name)}</div>
    <h2>${esc(c.name)}</h2>
    <p>${esc(c.text)}</p>
  </div>
  <div class="foot"><span>${esc(c.cat.short)}</span><span>${c.no}/${capabilityCards.length}</span></div>
</div>`;

const capBack = (c) => `
<div class="card back" style="--c:${c.cat.color}">
  <div class="band"><span>Anwendungsfälle</span><span class="code">${c.code}</span></div>
  <div class="body">
    <h3>${esc(c.name)}</h3>
    <ol>${c.cases
      .map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`)
      .join("")}</ol>
  </div>
  <div class="foot"><span>${esc(c.cat.name)}</span><span>KI-Fähigkeitskarten</span></div>
</div>`;

const ethFront = (c) => `
<div class="card front ethics" style="--c:${c.dim.color}">
  <div class="band"><span>Ethik-Karte</span><span class="code">${c.code}</span></div>
  <div class="body">
    <div class="cat">${esc(c.dim.name)}</div>
    <h2>${esc(c.name)}</h2>
    <p class="q">${esc(c.question)}</p>
    <p>${esc(c.text)}</p>
  </div>
  <div class="foot"><span>Risiko: ● Grün ● Gelb ● Rot</span><span>${esc(c.dimId)}</span></div>
</div>`;

const ethBack = (c) => `
<div class="card back ethics" style="--c:${c.dim.color}">
  <div class="band"><span>Prüfen und mindern</span><span class="code">${c.code}</span></div>
  <div class="body">
    <h3>${esc(c.name)}</h3>
    <div class="lbl">Warnsignale</div>
    <ul class="warn">${c.signals.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="lbl">Gegenmaßnahmen</div>
    <ul class="fix">${c.measures.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </div>
  <div class="foot"><span>${esc(c.dim.name)}</span><span>Ethik-Karten</span></div>
</div>`;

// Karten in Bögen zu 9 aufteilen; Rückseiten pro Zeile gespiegelt.
function sheets(cards, front, back) {
  const out = [];
  for (let i = 0; i < cards.length; i += 9) {
    const chunk = cards.slice(i, i + 9);
    const fronts = [];
    const backs = [];
    for (let r = 0; r < 3; r++) {
      const row = chunk.slice(r * 3, r * 3 + 3);
      while (row.length < 3) row.push(null);
      row.forEach((c) => fronts.push(c ? front(c) : `<div class="card empty"></div>`));
      [...row].reverse().forEach((c) => backs.push(c ? back(c) : `<div class="card empty"></div>`));
    }
    out.push(`<section class="sheet">${fronts.join("")}</section>`);
    out.push(`<section class="sheet backs">${backs.join("")}</section>`);
  }
  return out.join("\n");
}

const css = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; color: #1f2328; background: #e9ecef; }
.sheet { width: 210mm; height: 297mm; padding: 16.5mm 10.5mm; display: grid;
  grid-template-columns: repeat(3, 63mm); grid-template-rows: repeat(3, 88mm);
  background: #fff; margin: 0 auto 8mm; page-break-after: always; break-after: page; }
.card { width: 63mm; height: 88mm; display: flex; flex-direction: column; overflow: hidden;
  border: 0.2mm dashed #c9ced4; background: #fff; }
.card.empty { border-color: transparent; }
.band { background: var(--c); color: #fff; font-size: 6.4pt; font-weight: 600; letter-spacing: .02em;
  text-transform: uppercase; display: flex; justify-content: space-between; padding: 2.2mm 3mm; }
.band .code { font-variant-numeric: tabular-nums; opacity: .9; }
.body { flex: 1; padding: 3mm 3.4mm 1mm; display: flex; flex-direction: column; }
.cat { font-size: 6.2pt; font-weight: 600; color: var(--c); text-transform: uppercase; letter-spacing: .03em; margin-bottom: 1.4mm; }
h2 { font-size: 14pt; line-height: 1.15; margin: 0 0 2.6mm; }
.front p { font-size: 9.4pt; line-height: 1.4; margin: 0 0 2mm; }
.front .q { font-weight: 600; color: var(--c); font-size: 9pt; }
.ethics.front p:not(.q) { font-size: 8.4pt; }
h3 { font-size: 9.4pt; margin: 0 0 2mm; padding-bottom: 1.4mm; border-bottom: 0.3mm solid var(--c); }
ol { list-style: none; margin: 0; padding: 0; counter-reset: uc; }
ol li { counter-increment: uc; position: relative; padding-left: 5.4mm; margin-bottom: 2.8mm; font-size: 8pt; line-height: 1.34; }
ol li::before { content: counter(uc); position: absolute; left: 0; top: .2mm; width: 3.8mm; height: 3.8mm; border-radius: 50%;
  background: var(--c); color: #fff; font-size: 6pt; font-weight: 700; display: flex; align-items: center; justify-content: center; }
ol li b { display: block; font-size: 8.3pt; }
.lbl { font-size: 6.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; color: var(--c); margin: .6mm 0 .8mm; }
ul { margin: 0 0 1.6mm; padding-left: 3.6mm; }
ul li { font-size: 7.6pt; line-height: 1.3; margin-bottom: .7mm; }
ul.warn li::marker { content: "! "; color: var(--c); font-weight: 700; }
ul.fix li::marker { content: "✓ "; color: var(--c); font-weight: 700; }
.foot { display: flex; justify-content: space-between; font-size: 5.6pt; color: #6e7781; padding: 1.4mm 3mm 2mm; border-top: 0.2mm solid #eaeef2; }
.intro { width: 210mm; min-height: 297mm; margin: 0 auto 8mm; background: #fff; padding: 18mm 18mm; page-break-after: always; break-after: page; }
.intro h1 { font-size: 22pt; margin: 0 0 2mm; }
.intro .sub { color: #57606a; margin: 0 0 7mm; font-size: 11pt; }
.intro .theme { margin-bottom: 6mm; }
.intro .theme h2 { font-size: 13pt; margin: 0 0 1mm; }
.intro .theme > p { font-size: 9pt; margin: 0 0 2.5mm; color: #57606a; }
.intro table { border-collapse: collapse; width: 100%; font-size: 8.6pt; }
.intro td { padding: 1.2mm 2mm; border-bottom: 0.2mm solid #eaeef2; vertical-align: top; }
.intro .sw { width: 3mm; padding: 0; }
.intro .hint { font-size: 8.5pt; color: #57606a; border-left: 1mm solid #d0d7de; padding-left: 3mm; margin-top: 6mm; line-height: 1.45; }
@media print { body { background: none; } .sheet, .intro { margin: 0; } .card { border-color: #dfe3e8; } }
`;

function page(title, intro, body) {
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${css}</style></head>
<body>
${intro}
<section class="intro blank" aria-hidden="true"></section>
${body}
</body></html>`;
}

const PRINT_HINT =
  "Drucken: A4, Skalierung 100 % (tatsächliche Größe), beidseitig mit Bindung an der langen Kante. " +
  "Auf jeden Bogen mit Vorderseiten folgt der Bogen mit den passenden Rückseiten. " +
  "Die leere Seite nach dieser Übersicht sorgt dafür, dass Vorder- und Rückseiten auf demselben Blatt landen. " +
  "Kartengröße 63 × 88 mm (Spielkartenformat); an den gestrichelten Linien schneiden.";

const capIntro = `<section class="intro">
<h1>${esc(deck.title)}</h1>
<p class="sub">${esc(deck.subtitle)}: 3 Themen, 12 Kategorien, ${capabilityCards.length} Karten. Vorderseite: Was kann die KI? Rückseite: Drei Anwendungsfälle aus dem Unternehmensalltag.</p>
${deck.themes
  .map(
    (t) => `<div class="theme"><h2>${esc(t.id)} · ${esc(t.name)}</h2><p>${esc(t.description)}</p>
<table>${t.categories
      .map((id) => {
        const c = deck.categories[id];
        const n = cardFiles[c.file][id].length;
        return `<tr><td class="sw" style="background:${c.color}"></td><td><b>${id}</b></td><td>${esc(c.name)}</td><td>${esc(c.short)}</td><td>${n} Karten</td></tr>`;
      })
      .join("")}</table></div>`
  )
  .join("")}
<p class="hint">${PRINT_HINT}</p>
</section>`;

const ethIntro = `<section class="intro">
<h1>${esc(ethics.title)}</h1>
<p class="sub">${esc(ethics.subtitle)}: 6 Dimensionen, ${ethicsCards.length} Karten.</p>
<p style="font-size:10pt;line-height:1.5">${esc(ethics.usage)}</p>
<table>${Object.entries(ethics.dimensions)
  .map(
    ([id, d]) =>
      `<tr><td class="sw" style="background:${d.color}"></td><td><b>${id}</b></td><td>${esc(d.name)}</td><td>${ethics.cards[id].map((c) => esc(c.name)).join(" · ")}</td></tr>`
  )
  .join("")}</table>
<p class="hint">${PRINT_HINT}</p>
</section>`;

mkdirSync(join(root, "dist"), { recursive: true });
const capHtml = page(deck.title, capIntro, sheets(capabilityCards, capFront, capBack));
const ethHtml = page(ethics.title, ethIntro, sheets(ethicsCards, ethFront, ethBack));
writeFileSync(join(root, "dist/ki-faehigkeitskarten.html"), capHtml);
writeFileSync(join(root, "dist/ethik-karten.html"), ethHtml);

// ---------- Markdown-Katalog ----------
let md = `# ${deck.title}\n\n> Automatisch erzeugt aus \`data/\` mit \`node scripts/build.mjs\`. Bitte nicht von Hand bearbeiten.\n\n`;
md += `${capabilityCards.length} Fähigkeitskarten in ${deck.themes.length} Themen und ${Object.keys(deck.categories).length} Kategorien.\n\n`;
for (const t of deck.themes) {
  md += `## ${t.id} · ${t.name}\n\n${t.description}\n\n`;
  for (const id of t.categories) {
    const c = deck.categories[id];
    const cards = capabilityCards.filter((x) => x.catId === id);
    md += `### ${id} · ${c.name} (${c.short}) – ${cards.length} Karten\n\n`;
    for (const k of cards) {
      md += `#### ${k.code} ${k.name}\n\n${k.text}\n\n`;
      md += k.cases.map(([a, b], i) => `${i + 1}. **${a}:** ${b}`).join("\n") + "\n\n";
    }
  }
}
md += `---\n\n# ${ethics.title}\n\n${ethics.usage}\n\n`;
for (const [id, d] of Object.entries(ethics.dimensions)) {
  md += `## ${id} · ${d.name}\n\n`;
  for (const k of ethicsCards.filter((x) => x.dimId === id)) {
    md += `### ${k.code} ${k.name}\n\n**Leitfrage:** ${k.question}\n\n${k.text}\n\n`;
    md += `**Warnsignale**\n\n${k.signals.map((s) => `- ${s}`).join("\n")}\n\n`;
    md += `**Gegenmaßnahmen**\n\n${k.measures.map((s) => `- ${s}`).join("\n")}\n\n`;
  }
}
mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs/katalog.md"), md);

console.log(`Fähigkeitskarten: ${capabilityCards.length}, Ethik-Karten: ${ethicsCards.length}`);

// ---------- PDF + Überlaufprüfung ----------
if (process.argv.includes("--pdf") || process.argv.includes("--check")) {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  let overflow = 0;
  for (const name of ["ki-faehigkeitskarten", "ethik-karten"]) {
    await pg.goto("file://" + join(root, "dist", name + ".html"));
    const bad = await pg.$$eval(".card:not(.empty) .body", (els) =>
      els.filter((e) => e.scrollHeight > e.clientHeight + 1).map((e) => e.querySelector("h2,h3")?.textContent)
    );
    if (bad.length) console.log(`Zu viel Text in ${name}:`, bad);
    overflow += bad.length;
    if (process.argv.includes("--pdf")) {
      await pg.pdf({ path: join(root, "dist", name + ".pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
      console.log(`dist/${name}.pdf erstellt`);
    }
  }
  await browser.close();
  if (overflow) process.exitCode = 1;
}

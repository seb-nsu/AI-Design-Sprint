// Erzeugt aus den JSON-Daten druckfertige HTML-Karten (Vorder- und Rückseite),
// einen Markdown-Katalog und, falls Playwright verfügbar ist, PDFs.
//
//   node scripts/build.mjs          -> HTML + Markdown
//   node scripts/build.mjs --pdf    -> zusätzlich PDFs (benötigt playwright)
//   node scripts/build.mjs --druck  -> Druckerei-Daten in dist/druck/ (Einzelkarten
//                                      mit 3 mm Beschnitt; CMYK + Pfade, falls Ghostscript da ist)
//
// Drucklayout: A4 hochkant, 9 Karten (63 x 88 mm) pro Seite. Auf jede Seite mit
// Vorderseiten folgt eine Seite mit den passenden Rückseiten, spiegelverkehrt
// angeordnet. Beidseitig drucken mit „Bindung an der langen Kante“.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const deck = read("data/deck.json");
const ethics = read("data/ethics.json");
const meta = read("data/meta.json");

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
const ethicsByCode = {};
for (const [dimId, list] of Object.entries(ethics.cards)) {
  list.forEach((c, i) => (ethicsByCode[`${dimId}-${i + 1}`] = c));
}
for (const c of capabilityCards) {
  const m = meta.cards[c.code];
  if (!m) throw new Error(`Metadaten fehlen für ${c.code}`);
  for (const r of m.ethik) if (!ethicsByCode[r]) throw new Error(`${c.code}: unbekannte Ethik-Karte ${r}`);
  c.meta = m;
}
if (Object.keys(meta.cards).length !== capabilityCards.length) throw new Error("meta.json passt nicht zur Kartenzahl");

const ethicsCards = [];
for (const [dimId, dim] of Object.entries(ethics.dimensions)) {
  ethics.cards[dimId].forEach((c, i) =>
    ethicsCards.push({ ...c, dimId, dim, code: `${dimId}-${i + 1}` })
  );
}

// ---------- Karten-HTML ----------
const AUFWAND_KURZ = { 1: "Sofort nutzbar", 2: "Anpassung nötig", 3: "KI-Projekt" };
const DATEN_KURZ = { 1: "Keine eigenen", 2: "Eigene Dokumente", 3: "Große Bestände" };
const dots = (n) =>
  `<span class="dots">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;

// Dimensionskarten für den Grob-Check (Stufe 1 des Ethik-Trichters)
const dimFront = (d) => `
<div class="card front ethics dimcard" style="--c:${d.color}">
  <div class="band"><span>Stufe 1 · Grob-Check</span><span class="code">${d.id}</span></div>
  <div class="body">
    <div class="cat">Dimension</div>
    <h2>${esc(d.name)}</h2>
    <p class="q">${esc(d.question)}</p>
    <div class="lbl">Eher Gelb oder Rot, wenn …</div>
    <ul class="warn">${d.flags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
  </div>
  <div class="ampel"><span class="g">Grün</span><span class="y">Gelb</span><span class="r">Rot</span></div>
  <div class="foot"><span>Ethik-Karten</span><span>${d.id}</span></div>
</div>`;

const dimBack = (d) => `
<div class="card back ethics dimcard" style="--c:${d.color}">
  <div class="band"><span>Stufe 2 · Detail-Check</span><span class="code">${d.id}</span></div>
  <div class="body">
    <h3>Bei Gelb oder Rot ziehen:</h3>
    <ol>${ethics.cards[d.id]
      .map((c, i) => `<li><b>${d.id}-${i + 1} ${esc(c.name)}</b><span>${esc(c.question)}</span></li>`)
      .join("")}</ol>
  </div>
  <div class="foot"><span>${esc(d.name)}</span><span>Ethik-Karten</span></div>
</div>`;

const ablaufFront = () => `
<div class="card front ethics" style="--c:#101828">
  <div class="band"><span>So geht's</span><span class="code">ABLAUF</span></div>
  <div class="body">
    <div class="cat">Ethik-Trichter</div>
    <h2>In zwei Stufen zur Risiko&shy;bewertung</h2>
    <p><b>1. Grob-Check (5 Min.)</b><br>Die 6 Dimensionskarten durchgehen und jede mit Grün, Gelb oder Rot bewerten.</p>
    <p><b>2. Detail-Check (10 Min.)</b><br>Nur bei Gelb oder Rot die 4 Detailkarten der Dimension ziehen, Warnsignale prüfen und Gegenmaßnahmen mit Verantwortlichen notieren.</p>
  </div>
  <div class="foot"><span>Ethik-Karten</span><span></span></div>
</div>`;

const ablaufBack = () => `
<div class="card back ethics" style="--c:#101828">
  <div class="band"><span>Ampel</span><span class="code">ABLAUF</span></div>
  <div class="body">
    <h3>Was bedeuten die Farben?</h3>
    <ul class="ampel-list">
      <li><span class="g">Grün</span> Kein relevantes Risiko erkennbar. Weiter zur nächsten Dimension.</li>
      <li><span class="y">Gelb</span> Risiko möglich. Im Detail-Check prüfen und im Projekt beobachten.</li>
      <li><span class="r">Rot</span> Ernstes Risiko. Vor dem Start klären, Gegenmaßnahme und verantwortliche Person festlegen.</li>
    </ul>
    <p class="note">Tipp: Die Fähigkeitskarten nennen auf der Rückseite unter „Ethik-Check“ die Detailkarten, die für diese Fähigkeit besonders wichtig sind.</p>
  </div>
  <div class="foot"><span>Ethik-Karten</span><span></span></div>
</div>`;
const capFront = (c) => `
<div class="card front" style="--c:${c.cat.color}">
  <div class="band"><span>${esc(c.theme.name)}</span><span class="code">${c.code}</span></div>
  <div class="body">
    <div class="cat">${esc(c.cat.name)}</div>
    <h2>${esc(c.name)}</h2>
    <p>${esc(c.text)}</p>
  </div>
  <div class="meta">
    <div><span class="k">Aufwand</span>${dots(c.meta.aufwand)}<span class="v">${AUFWAND_KURZ[c.meta.aufwand]}</span></div>
    <div><span class="k">Daten</span>${dots(c.meta.daten)}<span class="v">${DATEN_KURZ[c.meta.daten]}</span></div>
    <div><span class="k">KI-Typ</span><span class="typ ${c.meta.typ}">${c.meta.typ === "generativ" ? "Generativ" : "Analytisch"}</span></div>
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
    ${
      c.meta.ethik.length
        ? `<div class="refs"><div class="lbl">Ethik-Check</div>${c.meta.ethik
            .map((r) => `<div><b>${r}</b> ${esc(ethicsByCode[r].name)}</div>`)
            .join("")}</div>`
        : ""
    }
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
  // null-Einträge erzeugen leere Plätze (z. B. um einen neuen Bogen zu beginnen)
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
ol li { counter-increment: uc; position: relative; padding-left: 5.4mm; margin-bottom: 2mm; font-size: 7.6pt; line-height: 1.3; }
ol li::before { content: counter(uc); position: absolute; left: 0; top: .2mm; width: 3.8mm; height: 3.8mm; border-radius: 50%;
  background: var(--c); color: #fff; font-size: 6pt; font-weight: 700; display: flex; align-items: center; justify-content: center; }
ol li b { display: block; font-size: 7.9pt; }
.lbl { font-size: 6.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; color: var(--c); margin: .6mm 0 .8mm; }
ul { margin: 0 0 1.6mm; padding-left: 3.6mm; }
ul li { font-size: 7.6pt; line-height: 1.3; margin-bottom: .7mm; }
ul.warn li::marker { content: "! "; color: var(--c); font-weight: 700; }
ul.fix li::marker { content: "✓ "; color: var(--c); font-weight: 700; }
.meta { display: grid; grid-template-columns: 1fr 1fr .9fr; gap: 1.4mm; padding: 1.6mm 3mm 1.6mm; border-top: 0.2mm solid #eaeef2; }
.meta > div { display: flex; flex-direction: column; gap: .5mm; }
.meta .k { font-size: 5.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #6e7781; }
.meta .v { font-size: 5.6pt; color: #1f2328; line-height: 1.15; white-space: nowrap; }
.dots { display: inline-flex; gap: .7mm; vertical-align: middle; flex: none; white-space: nowrap; }
.dots i { flex: none; width: 2.2mm; height: 2.2mm; border-radius: 50%; border: 0.25mm solid var(--c); }
.intro .legend .dots { gap: 1mm; margin-right: 1.2mm; }
.intro .legend .dots i { width: 2.8mm; height: 2.8mm; border-width: 0.35mm; }
.dots i.on { background: var(--c); }
.typ { font-size: 5.8pt; font-weight: 700; border-radius: 1mm; padding: .5mm 1.2mm; align-self: flex-start; margin-top: .3mm; }
.typ.generativ { background: #f3e8ff; color: #6b21a8; }
.typ.analytisch { background: #e0f2fe; color: #075985; }
.refs { margin-top: auto; padding: 1.4mm 1.8mm; background: #fff7ed; border-left: 0.7mm solid #c2410c; border-radius: .6mm; }
.refs .lbl { color: #c2410c; margin: 0 0 .5mm; font-size: 5.8pt; }
.refs div { font-size: 6.4pt; line-height: 1.3; }
.ampel { display: flex; gap: 1.6mm; padding: 1.4mm 3mm; border-top: 0.2mm solid #eaeef2; }
.ampel span, .ampel-list span, .abl .lamp span { font-size: 6pt; font-weight: 700; display: inline-flex; align-items: center; gap: .8mm; }
.ampel span::before, .abl .lamp span::before { content: ""; width: 3mm; height: 3mm; border-radius: 50%; border: 0.4mm solid currentColor; }
.g { color: #067647; } .y { color: #b54708; } .r { color: #b42318; }
.ampel-list { list-style: none; padding: 0; }
.ampel-list li { font-size: 7.4pt; margin-bottom: 2mm; }
.ampel-list span { display: block; font-size: 7.4pt; }
.note { font-size: 7pt; line-height: 1.35; color: #57606a; margin-top: auto; }
.dimcard .q { margin-bottom: 2.4mm; }
.dimcard ol li { margin-bottom: 1.5mm; } .dimcard ol li b { font-size: 7.2pt; } .dimcard ol li span { font-size: 6.6pt; }
.intro .legend { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; font-size: 8.4pt; margin-top: 5mm; }
.intro .legend h3 { font-size: 9pt; margin: 0 0 1.5mm; border: 0; padding: 0; }
.intro .legend > div { line-height: 1.9; }
.abl td { font-size: 8.6pt; }
.abl .lamp { white-space: nowrap; }
.abl .lamp span { margin-right: 2mm; font-size: 7.5pt; }
.abl .lamp span::before { width: 4mm; height: 4mm; }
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
<div class="legend" style="--c:#1f2328">
<div><h3>Aufwand</h3>${[1, 2, 3].map((i) => `${dots(i)} ${esc(meta.legend.aufwand[i])}`).join("<br>")}</div>
<div><h3>Datenbedarf</h3>${[1, 2, 3].map((i) => `${dots(i)} ${esc(meta.legend.daten[i])}`).join("<br>")}</div>
<div><h3>KI-Typ</h3><span class="typ generativ">Generativ</span> ${esc(meta.legend.typ.generativ.split(": ")[1])}<br><span class="typ analytisch">Analytisch</span> ${esc(meta.legend.typ.analytisch.split(": ")[1])}</div>
</div>
<p class="hint">${esc(meta.legend.hinweis)} Unter „Ethik-Check“ auf der Rückseite stehen die Ethik-Karten, die für diese Fähigkeit besonders wichtig sind.</p>
<p class="hint">${PRINT_HINT}</p>
</section>`;

const ethIntro = `<section class="intro">
<h1>${esc(ethics.title)}</h1>
<p class="sub">${esc(ethics.subtitle)}: 1 Ablaufkarte, 6 Dimensionskarten für den Grob-Check und ${ethicsCards.length} Detailkarten.</p>
<p style="font-size:10pt;line-height:1.5">${esc(ethics.usage)}</p>
<h2 style="font-size:13pt;margin:6mm 0 2mm">Ablaufbogen: Grob-Check je Dimension</h2>
<table class="abl">${Object.entries(ethics.dimensions)
  .map(
    ([id, d]) =>
      `<tr><td class="sw" style="background:${d.color}"></td><td><b>${id}</b><br>${esc(d.name)}</td><td>${esc(d.question)}<br><small style="color:#57606a">Detailkarten: ${ethics.cards[id].map((c, i) => `${id}-${i + 1} ${esc(c.name)}`).join(" · ")}</small></td><td class="lamp"><span class="g">Grün</span><span class="y">Gelb</span><span class="r">Rot</span></td></tr>`
  )
  .join("")}</table>
<p class="hint">${PRINT_HINT}</p>
</section>`;

mkdirSync(join(root, "dist"), { recursive: true });
const capHtml = page(deck.title, capIntro, sheets(capabilityCards, capFront, capBack));
const dims = Object.entries(ethics.dimensions).map(([id, d]) => ({ id, ...d }));
const ethItems = [
  { f: ablaufFront(), b: ablaufBack() },
  ...dims.map((d) => ({ f: dimFront(d), b: dimBack(d) })),
  null,
  null,
  ...ethicsCards.map((c) => ({ f: ethFront(c), b: ethBack(c) })),
];
const ethHtml = page(ethics.title, ethIntro, sheets(ethItems, (x) => x.f, (x) => x.b));
writeFileSync(join(root, "dist/ki-faehigkeitskarten.html"), capHtml);
writeFileSync(join(root, "dist/ethik-karten.html"), ethHtml);

// ---------- Workshop-Canvas (A3 quer) ----------
const box = (n, title, hint, extra = "", cls = "") =>
  `<div class="box ${cls}"><div class="bh"><span class="n">${n}</span>${esc(title)}</div><div class="hint">${hint}</div>${extra}</div>`;
const scale = (labels) =>
  `<div class="scale">${labels.map((l) => `<label><i></i>${esc(l)}</label>`).join("")}</div>`;
const canvasHtml = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI Design Sprint Canvas</title>
<style>
@page { size: A3 landscape; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; color: #1f2328; background: #e9ecef; }
.canvas { width: 420mm; height: 297mm; background: #fff; margin: 0 auto; padding: 12mm 14mm; display: flex; flex-direction: column; gap: 4mm; }
header { display: flex; align-items: flex-end; gap: 8mm; }
header h1 { font-size: 20pt; margin: 0; white-space: nowrap; }
header .f { flex: 1; border-bottom: 0.3mm solid #8c959f; font-size: 7.5pt; color: #57606a; padding-bottom: 6mm; }
header .f.s { flex: .45; }
.grid { flex: 1; display: grid; gap: 4mm; grid-template-columns: 1fr 1.25fr 1fr 1.1fr; grid-template-rows: 1fr 1fr .62fr; }
.box { border: 0.35mm solid #d0d7de; border-radius: 2.5mm; padding: 3.2mm 3.6mm; display: flex; flex-direction: column; overflow: hidden; }
.bh { font-size: 11pt; font-weight: 700; display: flex; align-items: center; gap: 2.2mm; margin-bottom: 1mm; }
.n { width: 6mm; height: 6mm; border-radius: 50%; background: #1f2328; color: #fff; font-size: 8pt; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.hint { font-size: 7.6pt; color: #57606a; line-height: 1.4; }
.slots { margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5mm; }
.slot { border: 0.35mm dashed #afb8c1; border-radius: 1.5mm; aspect-ratio: 63 / 88; display: flex; align-items: flex-end; justify-content: center; font-size: 6.5pt; color: #8c959f; padding-bottom: 2mm; }
.sentence { margin-top: auto; font-size: 10pt; line-height: 2.6; color: #57606a; }
.sentence u { display: inline-block; width: 100%; border-bottom: 0.3mm solid #afb8c1; text-decoration: none; }
.sub { font-size: 7pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #57606a; margin: 2.4mm 0 1mm; }
.scale { display: flex; flex-direction: column; gap: 1mm; }
.scale label { font-size: 8pt; display: flex; align-items: center; gap: 1.6mm; }
.scale i { width: 3.4mm; height: 3.4mm; border: 0.35mm solid #57606a; border-radius: .6mm; flex: none; }
.amp { display: grid; grid-template-columns: auto auto 1fr auto; gap: 3.2mm 2.5mm; align-items: center; margin-top: 2mm; }
.amp .d { font-size: 8pt; font-weight: 700; }
.amp .dn { font-size: 7.4pt; color: #57606a; }
.amp .ln { border-bottom: 0.3mm solid #d0d7de; align-self: end; height: 4mm; }
.amp-h { display: grid; grid-template-columns: 1fr auto; font-size: 6.8pt; color: #8c959f; margin-top: 2mm; }
.amp .l { display: flex; gap: 1.6mm; }
.amp .l i { width: 4.4mm; height: 4.4mm; border-radius: 50%; border: 0.45mm solid; }
.amp .l i:nth-child(1) { border-color: #067647; } .amp .l i:nth-child(2) { border-color: #b54708; } .amp .l i:nth-child(3) { border-color: #b42318; }
.matrix { margin-top: auto; display: grid; grid-template-columns: 5mm 1fr 1fr; grid-template-rows: 1fr 1fr 5mm; gap: 1mm; height: 36mm; font-size: 6.8pt; color: #57606a; }
.matrix .q { border: 0.3mm solid #d0d7de; border-radius: 1mm; padding: 1mm 1.4mm; }
.matrix .ya { writing-mode: vertical-rl; transform: rotate(180deg); text-align: center; grid-row: 1 / 3; }
.matrix .xa { grid-column: 2 / 4; text-align: center; }
.q.best { background: #ecfdf3; }
.rows { margin-top: auto; display: grid; grid-template-columns: 2.2fr 1fr .8fr; font-size: 7pt; color: #57606a; }
.rows span { border-bottom: 0.3mm solid #d0d7de; padding: 4.6mm 0 .6mm; }
.span2 { grid-column: span 2; }
.foot { font-size: 6.8pt; color: #8c959f; display: flex; justify-content: space-between; }
@media print { body { background: none; } }
</style></head><body>
<section class="canvas">
<header><h1>AI Design Sprint Canvas</h1><div class="f">Name der KI-Idee</div><div class="f s">Team</div><div class="f s">Datum</div></header>
<div class="grid">
${box(1, "Prozess und Problem", "Welcher Ablauf soll besser werden? Wer ist betroffen? Was hakt heute, wie oft, und was kostet das?")}
${box(2, "Gewählte Fähigkeiten", "Legt bis zu drei Fähigkeitskarten hierher oder notiert ihre Codes (z. B. NLP-04).", `<div class="slots"><div class="slot">Karte</div><div class="slot">Karte</div><div class="slot">Karte</div></div>`)}
${box(3, "Die KI-Idee in einem Satz", "Beschreibt die Lösung so, dass sie jemand ohne Vorwissen versteht.", `<div class="sentence">Wir nutzen <u></u> damit <u></u> für <u></u></div>`)}
${box(4, "Nutzen", "Was wird schneller, besser, günstiger oder angenehmer? Woran messen wir den Erfolg?", `<div class="sub">Kennzahl und Zielwert</div><div class="rows" style="grid-template-columns:1fr"><span></span><span></span></div>`)}
${box(5, "Machbarkeit", "Übernehmt die Einstufung von den Karten und passt sie an eure Lage an.", `<div class="sub">Aufwand</div>${scale(Object.values(meta.legend.aufwand).map((t) => t.split(" (")[0]))}<div class="sub">Datenbedarf</div>${scale(Object.values(meta.legend.daten))}<div class="sub">Welche Daten haben wir? Welche fehlen?</div>`)}
${box(6, "Ethik-Ampel (Grob-Check)", "Jede Dimension mit Grün, Gelb oder Rot bewerten. Bei Gelb oder Rot die Detailkarten ziehen und Maßnahmen in Feld 7 festhalten.", `<div class="amp">${dims
  .map((d) => `<span class="d" style="color:${d.color}">${d.id}</span><span class="dn">${esc(d.name)}</span><span class="ln"></span><span class="l"><i></i><i></i><i></i></span>`)
  .join("")}</div>`, "span2")}
${box(7, "Risiken und Gegenmaßnahmen", "Aus dem Detail-Check: Welches Risiko (Kartencode), welche Maßnahme, wer kümmert sich?", `<div class="rows"><span>Risiko und Maßnahme</span><span>Wer</span><span>Bis wann</span><span></span><span></span><span></span><span></span><span></span><span></span></div>`)}
${box(8, "Offene Fragen und Annahmen", "Was müssen wir noch herausfinden, bevor wir starten? Welche Annahmen sind am riskantesten?")}
${box(9, "Bewertung", "Wo steht die Idee? Markiert sie mit einem Punkt.", `<div class="matrix"><span class="ya">Nutzen</span><div class="q">hoch / aufwendig: planen</div><div class="q best">hoch / einfach: zuerst umsetzen</div><div class="q">gering / aufwendig: zurückstellen</div><div class="q">gering / einfach: nebenbei</div><span></span><span class="xa">Aufwand: hoch → gering</span></div>`)}
${box(10, "Nächste Schritte", "Was passiert in den nächsten zwei Wochen?", `<div class="rows"><span>Schritt</span><span>Wer</span><span>Bis wann</span><span></span><span></span><span></span><span></span><span></span><span></span></div>`, "span2")}
</div>
<div class="foot"><span>KI-Fähigkeitskarten und Ethik-Karten für den AI Design Sprint</span><span>A3 quer drucken, mit Haftnotizen und Karten befüllen</span></div>
</section>
</body></html>`;
writeFileSync(join(root, "dist/workshop-canvas.html"), canvasHtml);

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
      md += `*Aufwand: ${AUFWAND_KURZ[k.meta.aufwand]} · Daten: ${DATEN_KURZ[k.meta.daten]} · KI-Typ: ${k.meta.typ === "generativ" ? "Generativ" : "Analytisch"}*\n\n`;
      md += k.cases.map(([a, b], i) => `${i + 1}. **${a}:** ${b}`).join("\n") + "\n\n";
      if (k.meta.ethik.length)
        md += `Ethik-Check: ${k.meta.ethik.map((r) => `${r} ${ethicsByCode[r].name}`).join(" · ")}\n\n`;
    }
  }
}
md += `**Legende Aufwand:** ${[1, 2, 3].map((i) => `${i} = ${meta.legend.aufwand[i]}`).join("; ")}\n\n`;
md += `**Legende Daten:** ${[1, 2, 3].map((i) => `${i} = ${meta.legend.daten[i]}`).join("; ")}\n\n`;
md += `${meta.legend.hinweis}\n\n`;
md += `---\n\n# ${ethics.title}\n\n${ethics.usage}\n\n## Stufe 1: Grob-Check je Dimension\n\n| Dimension | Leitfrage | Eher Gelb/Rot, wenn … |\n|---|---|---|\n`;
for (const d of dims) md += `| **${d.id}** ${d.name} | ${d.question} | ${d.flags.join(" ")} |\n`;
md += `\n## Stufe 2: Detailkarten\n\n`;
for (const [id, d] of Object.entries(ethics.dimensions)) {
  md += `### ${id} · ${d.name}\n\n`;
  for (const k of ethicsCards.filter((x) => x.dimId === id)) {
    md += `#### ${k.code} ${k.name}\n\n**Leitfrage:** ${k.question}\n\n${k.text}\n\n`;
    md += `**Warnsignale**\n\n${k.signals.map((s) => `- ${s}`).join("\n")}\n\n`;
    md += `**Gegenmaßnahmen**\n\n${k.measures.map((s) => `- ${s}`).join("\n")}\n\n`;
  }
}
mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs/katalog.md"), md);

console.log(`Fähigkeitskarten: ${capabilityCards.length}, Ethik-Karten: ${ethicsCards.length}`);

// ---------- Druckerei-Daten ----------
// Jede Karte als eigene Seite: Endformat 63 x 88 mm, Datenformat 69 x 94 mm
// (3 mm Beschnitt rundum). Reihenfolge: Vorderseite 1, Rückseite 1, Vorderseite 2, ...
const BLEED = 3;
const druckCss = css + `
@page { size: ${63 + 2 * BLEED + 1}mm ${88 + 2 * BLEED + 1}mm; margin: 0; }
body { background: #fff; }
.card { width: ${63 + 2 * BLEED}mm; height: ${88 + 2 * BLEED}mm; border: none; padding: 0 ${BLEED}mm ${BLEED}mm;
  page-break-after: always; break-after: page; }
.band { margin: 0 -${BLEED}mm; padding: ${2.2 + BLEED}mm ${3 + BLEED}mm 2.2mm; }
.foot { padding-bottom: 3mm; }
@media print { .card { border: none; } }`;
const druckPage = (title, cards) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${druckCss}</style></head>
<body>${cards.join("\n")}</body></html>`;
// ---------- A6-Variante (105 x 148 mm) ----------
// Gleiches Layout, um den Faktor 5/3 vergrößert: Grundkarte 63 x 88,8 mm -> 105 x 148 mm.
// Schrift und Abstände wachsen mit (Fließtext ca. 15 pt vorne, 12–13 pt hinten).
const A6 = { w: 105, h: 148, zoom: 105 / 63 };
const a6Base = { w: 63, h: A6.h / A6.zoom, bleed: BLEED / A6.zoom };
const a6CardCss = `
.card { width: ${a6Base.w + 2 * a6Base.bleed}mm; height: ${a6Base.h + 2 * a6Base.bleed}mm; border: none;
  padding: 0 ${a6Base.bleed}mm ${a6Base.bleed}mm; zoom: ${A6.zoom}; }
.band { margin: 0 -${a6Base.bleed}mm; padding: ${2.2 + a6Base.bleed}mm ${3 + a6Base.bleed}mm 2.2mm; }
.foot { padding-bottom: 3mm; }`;
// Einzelseiten für die Druckerei
const a6DruckPage = (title, cards) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}
@page { size: ${A6.w + 2 * BLEED + 1}mm ${A6.h + 2 * BLEED + 1}mm; margin: 0; }
body { background: #fff; }
${a6CardCss}
.card { page-break-after: always; break-after: page; }
</style></head><body>${cards.join("\n")}</body></html>`;
// A3-Bögen (hochkant) mit 4 Karten, Beschnitt und Schnittmarken für den Copyshop.
// Rückseiten pro Zeile gespiegelt: beidseitig drucken, Wenden an der langen Kante.
function a6Bogen(title, items) {
  const cw = A6.w + 2 * BLEED, ch = A6.h + 2 * BLEED;
  const ox = (297 - 2 * cw) / 2, oy = (420 - 2 * ch) / 2;
  const marks = () => {
    const out = [];
    const xs = [ox + BLEED, ox + BLEED + A6.w, ox + cw + BLEED, ox + cw + BLEED + A6.w];
    const ys = [oy + BLEED, oy + BLEED + A6.h, oy + ch + BLEED, oy + ch + BLEED + A6.h];
    for (const x of xs) {
      out.push(`<i class="mk v" style="left:${x}mm;top:${oy - 8}mm"></i><i class="mk v" style="left:${x}mm;top:${oy + 2 * ch + 2}mm"></i>`);
    }
    for (const y of ys) {
      out.push(`<i class="mk h" style="top:${y}mm;left:${ox - 8}mm"></i><i class="mk h" style="top:${y}mm;left:${ox + 2 * cw + 2}mm"></i>`);
    }
    return out.join("");
  };
  const pages = [];
  for (let i = 0; i < items.length; i += 4) {
    const chunk = items.slice(i, i + 4);
    while (chunk.length < 4) chunk.push(null);
    const cell = (html, col, row) =>
      html ? `<div class="cell" style="left:${ox + col * cw}mm;top:${oy + row * ch}mm">${html}</div>` : "";
    const fronts = chunk.map((x, k) => cell(x?.f, k % 2, Math.floor(k / 2))).join("");
    const backs = chunk.map((x, k) => cell(x?.b, 1 - (k % 2), Math.floor(k / 2))).join("");
    pages.push(`<section class="bogen">${fronts}${marks()}</section>`, `<section class="bogen">${backs}${marks()}</section>`);
  }
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>${esc(title)} (A6)</title><style>${css}
@page { size: 297mm 420mm; margin: 0; }
body { background: #fff; }
.bogen { position: relative; width: 297mm; height: 420mm; overflow: hidden; page-break-after: always; break-after: page; }
.cell { position: absolute; width: ${cw}mm; height: ${ch}mm; overflow: hidden; }
${a6CardCss}
.mk { position: absolute; background: #000; }
.mk.v { width: 0.2mm; height: 6mm; margin-left: -0.1mm; }
.mk.h { height: 0.2mm; width: 6mm; margin-top: -0.1mm; }
</style></head><body>${pages.join("\n")}</body></html>`;
}
// ---------- MakePlayingCards 4" x 6" (101,6 x 152,4 mm) ----------
// Je Kartenseite ein PNG mit 1272 x 1872 px (300 dpi, 1/8" Beschnitt = 36 px je Seite).
// Gerendert in CSS-Pixeln mit Faktor 3: 400 x 600 px Endformat + 12 px Beschnitt = 1272 x 1872 Gerätepixel.
const MPC = { trimPx: [400, 600], bleedPx: 12, scale: 3 };
const PX_PER_MM = 96 / 25.4;
const mpcZoom = MPC.trimPx[0] / (63 * PX_PER_MM);
const mpcBase = { h: MPC.trimPx[1] / mpcZoom / PX_PER_MM, bleed: MPC.bleedPx / mpcZoom / PX_PER_MM };
const mpcPage = (faces) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><style>${css}
body { background: #fff; margin: 0; }
.face { width: ${MPC.trimPx[0] + 2 * MPC.bleedPx}px; height: ${MPC.trimPx[1] + 2 * MPC.bleedPx}px; overflow: hidden; }
.card { width: ${63 + 2 * mpcBase.bleed}mm; height: ${mpcBase.h + 2 * mpcBase.bleed}mm; border: none;
  padding: 0 ${mpcBase.bleed}mm ${mpcBase.bleed}mm; zoom: ${mpcZoom}; }
.band { margin: 0 -${mpcBase.bleed}mm; padding: ${2.2 + mpcBase.bleed}mm ${3 + mpcBase.bleed}mm 2.2mm; }
.foot { padding-bottom: 3mm; }
</style></head><body>${faces.map((f, i) => `<div class="face" id="f${i}">${f}</div>`).join("")}</body></html>`;

const capItems = capabilityCards.map((c) => ({ f: capFront(c), b: capBack(c) }));
const ethItemsA6 = ethItems.filter(Boolean);

const druckCap = capabilityCards.flatMap((c) => [capFront(c), capBack(c)]);
const druckEth = ethItems.filter(Boolean).flatMap((x) => [x.f, x.b]);
const druckCanvas = canvasHtml
  .replace("@page { size: A3 landscape; margin: 0; }", `@page { size: ${420 + 2 * BLEED + 1}mm ${297 + 2 * BLEED + 1}mm; margin: 0; }`)
  .replace("<body>", `<body style="background:#fff;padding:${BLEED}mm">`);

// ---------- PDF + Überlaufprüfung ----------
function setBoxes(file, w, h) {
  const py = `
import sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject
f, w, h, b = sys.argv[1], *map(float, sys.argv[2:5])
pt = lambda mm: mm * 72 / 25.4
r = PdfReader(f); wr = PdfWriter()
for p in r.pages:
    top = float(p.mediabox.top); left = float(p.mediabox.left)
    W, H = pt(w + 2 * b), pt(h + 2 * b)
    p.mediabox = RectangleObject([left, top - H, left + W, top])
    p.cropbox = p.mediabox
    p.bleedbox = p.mediabox
    p.trimbox = RectangleObject([left + pt(b), top - H + pt(b), left + W - pt(b), top - pt(b)])
    wr.add_page(p)
wr.compress_identical_objects()
with open(f, "wb") as o: wr.write(o)
`;
  execFileSync("python3", ["-c", py, file, String(w), String(h), String(BLEED)]);
}

async function druck(browser) {
  const dir = join(root, "dist/druck");
  rmSync(join(dir, "tmp"), { recursive: true, force: true });
  mkdirSync(join(dir, "tmp"), { recursive: true });
  const jobs = [
    ["ki-faehigkeitskarten_druck", druckPage(deck.title, druckCap), [63, 88]],
    ["ethik-karten_druck", druckPage(ethics.title, druckEth), [63, 88]],
    ["workshop-canvas_A3_druck", druckCanvas, [420, 297]],
    ["A6/ki-faehigkeitskarten_A6_druck", a6DruckPage(deck.title, capItems.flatMap((x) => [x.f, x.b])), [A6.w, A6.h]],
    ["A6/ethik-karten_A6_druck", a6DruckPage(ethics.title, ethItemsA6.flatMap((x) => [x.f, x.b])), [A6.w, A6.h]],
    ["A6/ki-faehigkeitskarten_A6_A3-boegen_copyshop", a6Bogen(deck.title, capItems), null],
    ["A6/ethik-karten_A6_A3-boegen_copyshop", a6Bogen(ethics.title, ethItemsA6), null],
  ];
  mkdirSync(join(dir, "A6"), { recursive: true });
  mkdirSync(join(dir, "tmp", "A6"), { recursive: true });
  const hasGs = (() => {
    try { execFileSync("gs", ["--version"]); return true; } catch { return false; }
  })();
  const pg = await browser.newPage();
  for (const [name, html, size] of jobs) {
    const htmlPath = join(dir, "tmp", name + ".html");
    writeFileSync(htmlPath, html);
    await pg.goto("file://" + htmlPath);
    const bad = await pg.$$eval(".card", (els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1).length);
    if (bad) throw new Error(`${name}: ${bad} Karten mit Textüberlauf`);
    const rgb = join(dir, "tmp", name + "_rgb.pdf");
    await pg.pdf({ path: rgb, printBackground: true, preferCSSPageSize: true });
    const out = join(dir, name + ".pdf");
    if (hasGs) {
      // CMYK, Schriften in Pfade, TrimBox/BleedBox für die Druckvorstufe
      execFileSync("gs", ["-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/prepress",
        "-dNoOutputFonts", "-sColorConversionStrategy=CMYK", "-sProcessColorModel=DeviceCMYK",
        "-dCompatibilityLevel=1.6", `-sOutputFile=${out}`, rgb]);
    } else {
      writeFileSync(out, readFileSync(rgb));
      console.log("Hinweis: Ghostscript fehlt, Druck-PDF bleibt in RGB mit eingebetteten Schriften.");
    }
    // Chromium rundet Seitengrößen; deshalb wird etwas größer gerendert und hier exakt
    // auf das Datenformat zugeschnitten (oben links ausgerichtet) und TrimBox/BleedBox gesetzt.
    if (size) setBoxes(out, size[0], size[1]);
    console.log(`dist/druck/${name}.pdf erstellt`);
  }
  await pg.close();
  rmSync(join(dir, "tmp"), { recursive: true, force: true });
}

async function mpc(browser) {
  const dir = join(root, "dist/druck/makeplayingcards-4x6");
  rmSync(dir, { recursive: true, force: true });
  const ctx = await browser.newContext({ deviceScaleFactor: MPC.scale });
  const pg = await ctx.newPage();
  const decks = [
    ["1_ki-faehigkeitskarten", capabilityCards.map((c) => ({ code: c.code, f: capFront(c), b: capBack(c) }))],
    ["2_ethik-karten", ethItems.filter(Boolean).map((x, i) => ({ code: (x.f.match(/class="code">([^<]+)/) || [])[1] || String(i + 1), f: x.f, b: x.b }))],
  ];
  let n = 0;
  for (const [deckName, items] of decks) {
    for (const side of ["vorderseiten", "rueckseiten"]) mkdirSync(join(dir, deckName, side), { recursive: true });
    const faces = items.flatMap((x) => [x.f, x.b]);
    const htmlPath = join(dir, deckName + ".html");
    writeFileSync(htmlPath, mpcPage(faces));
    await pg.goto("file://" + htmlPath);
    const bad = await pg.$$eval(".card", (els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1).length);
    if (bad) throw new Error(`MPC ${deckName}: ${bad} Karten mit Textüberlauf`);
    for (let i = 0; i < items.length; i++) {
      const base = `${String(i + 1).padStart(3, "0")}_${items[i].code.replace(/[^A-Za-z0-9-]/g, "")}`;
      await (await pg.$(`#f${2 * i}`)).screenshot({ path: join(dir, deckName, "vorderseiten", base + "_vorne.png") });
      await (await pg.$(`#f${2 * i + 1}`)).screenshot({ path: join(dir, deckName, "rueckseiten", base + "_hinten.png") });
      n += 2;
    }
    rmSync(htmlPath);
  }
  await ctx.close();
  // 300 dpi in die PNG-Metadaten schreiben (nur Kennzeichnung, Pixel bleiben gleich)
  execFileSync("python3", ["-c", `
import sys, pathlib
from PIL import Image
for f in pathlib.Path(sys.argv[1]).rglob("*.png"):
    Image.open(f).save(f, dpi=(300, 300), optimize=True)
`, dir]);
  console.log(`dist/druck/makeplayingcards-4x6: ${n} PNG-Dateien erstellt`);
}

if (process.argv.includes("--pdf") || process.argv.includes("--check") || process.argv.includes("--druck") || process.argv.includes("--mpc")) {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  let overflow = 0;
  for (const name of ["ki-faehigkeitskarten", "ethik-karten"]) {
    await pg.goto("file://" + join(root, "dist", name + ".html"));
    const bad = await pg.$$eval(".card:not(.empty)", (els) =>
      els.filter((e) => e.scrollHeight > e.clientHeight + 1).map((e) => e.querySelector(".code")?.textContent + " " + e.querySelector("h2,h3")?.textContent)
    );
    if (bad.length) console.log(`Zu viel Text in ${name}:`, bad);
    overflow += bad.length;
    if (process.argv.includes("--pdf")) {
      await pg.pdf({ path: join(root, "dist", name + ".pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
      console.log(`dist/${name}.pdf erstellt`);
    }
  }
  if (process.argv.includes("--druck")) await druck(browser);
  if (process.argv.includes("--mpc")) await mpc(browser);
  if (process.argv.includes("--pdf")) {
    await pg.goto("file://" + join(root, "dist/workshop-canvas.html"));
    await pg.pdf({ path: join(root, "dist/workshop-canvas.pdf"), printBackground: true, preferCSSPageSize: true });
    console.log("dist/workshop-canvas.pdf erstellt");
  }
  await browser.close();
  if (overflow) process.exitCode = 1;
}

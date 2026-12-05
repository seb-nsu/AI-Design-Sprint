// Ansatzpunkt KI: erzeugt aus den Daten in data/ alle Karten, Bögen und Begleittexte.
//
//   node scripts/build.mjs           -> HTML in dist/, Katalog und Leitfaden in docs/
//   node scripts/build.mjs --check   -> zusätzlich Prüfung auf Textüberlauf (benötigt playwright)
//   node scripts/build.mjs --pdf     -> zusätzlich PDFs zum Selbstdrucken in dist/
//   node scripts/build.mjs --druck   -> Druckdaten für Druckerei und Copyshop in dist/druck/
//                                       (benötigt Ghostscript und Python mit pypdf)
//   node scripts/build.mjs --online  -> Einzelbilder der Karten und Bögen in dist/online/ (für Online-Whiteboards)
//
// Kartenformat: A6 (105 x 148 mm). Die Karten sind auf einer Grundfläche von 63 mm Breite
// gesetzt und werden mit dem Faktor 105/63 vergrößert. Schrift und Abstände wachsen mit.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const args = new Set(process.argv.slice(2));
const escPlain = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// „KI-Wort“ wird nie am Bindestrich getrennt.
const esc = (s) => escPlain(s).replace(/KI-[A-Za-zÄÖÜäöüß]+/g, (m) => `<span class="nb">${m}</span>`);

const deck = read("data/deck.json");
const ethics = read("data/ethics.json");
const NAME = deck.name;
const STAND = deck.stand;

// ---------- Daten zusammenführen und prüfen ----------
const cardFiles = {};
for (const cat of Object.values(deck.categories)) cardFiles[cat.file] ??= read("data/" + cat.file);

const ethicsByCode = {};
for (const v of ethics.vorab) ethicsByCode[v.code] = v;
for (const [dimId, list] of Object.entries(ethics.cards)) list.forEach((c, i) => (ethicsByCode[`${dimId}-${i + 1}`] = c));

const capabilityCards = [];
for (const theme of deck.themes) {
  for (const catId of theme.categories) {
    const cat = deck.categories[catId];
    const list = cardFiles[cat.file][catId];
    if (!list) throw new Error(`Kategorie ${catId} fehlt in ${cat.file}`);
    list.forEach((c, i) => {
      const code = `${catId}-${String(i + 1).padStart(2, "0")}`;
      if (c.cases?.length !== 3) throw new Error(`${code}: genau drei Anwendungsfälle erwartet`);
      if (![1, 2, 3].includes(c.aufwand) || ![1, 2, 3].includes(c.daten)) throw new Error(`${code}: Aufwand und Daten müssen 1 bis 3 sein`);
      if (!deck.legend.typ[c.typ]) throw new Error(`${code}: unbekannter KI-Typ ${c.typ}`);
      if (!c.ethik?.length) throw new Error(`${code}: jede Fähigkeitskarte braucht mindestens einen Ethik-Verweis`);
      for (const r of c.ethik) if (!ethicsByCode[r]) throw new Error(`${code}: unbekannte Ethik-Karte ${r}`);
      capabilityCards.push({ ...c, theme, catId, cat, code, no: capabilityCards.length + 1 });
    });
  }
}
const capByCode = Object.fromEntries(capabilityCards.map((c) => [c.code, c]));
for (const k of deck.kernset) if (!capByCode[k]) throw new Error(`Kernset: unbekannte Karte ${k}`);
const kernset = new Set(deck.kernset);

const dims = Object.entries(ethics.dimensions).map(([id, d]) => ({ id, ...d }));
const ethicsCards = [];
for (const d of dims) {
  if (ethics.cards[d.id].length !== 4) throw new Error(`${d.id}: vier Detailkarten erwartet`);
  ethics.cards[d.id].forEach((c, i) => ethicsCards.push({ ...c, dimId: d.id, dim: d, code: `${d.id}-${i + 1}` }));
}
const AMP = ethics.ampel.farben;

// ---------- Bausteine ----------
const L = deck.legend;
const dots = (n) => `<span class="dots">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
const lamps = () =>
  `<span class="lamp g"><i></i>Grün</span><span class="lamp y"><i></i>Gelb</span><span class="lamp r"><i></i>Rot</span>`;
const DARK = "#1a1a1a";

const face = ({ side, cls = "", color, bandL, bandR, body, extra = "", footL, footR }) => `
<div class="card ${side} ${cls}" style="--c:${color}">
  <div class="band"><span>${esc(bandL)}</span><span class="code">${esc(bandR)}</span></div>
  <div class="body">${body}</div>${extra}
  <div class="foot"><span>${esc(footL)}</span><span>${esc(footR)}</span></div>
</div>`;

// ---------- Fähigkeitskarten ----------
const capFront = (c) =>
  face({
    side: "front", color: c.cat.color, bandL: c.theme.name, bandR: c.code,
    body: `<div class="cat">${esc(c.cat.name)}</div><h2>${esc(c.name)}</h2><p>${esc(c.text)}</p>`,
    extra: `
  <div class="meta">
    <div><span class="k">Aufwand</span>${dots(c.aufwand)}<span class="v">${esc(L.aufwand[c.aufwand].kurz)}</span></div>
    <div><span class="k">Daten</span>${dots(c.daten)}<span class="v">${esc(L.daten[c.daten].kurz)}</span></div>
    <div><span class="k">KI-Typ</span><span class="typ ${c.typ}">${esc(L.typ[c.typ].kurz)}</span></div>
  </div>`,
    footL: c.cat.short, footR: `${c.no}/${capabilityCards.length}`,
  });

const capBack = (c) =>
  face({
    side: "back", color: c.cat.color, bandL: "Anwendungsfälle", bandR: c.code,
    body: `<h3>${esc(c.name)}</h3>
    <ol>${c.cases.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join("")}</ol>
    <div class="refs"><div class="lbl">Ethik-Check</div>${c.ethik.map((r) => `<div><b>${r}</b> ${esc(ethicsByCode[r].name)}</div>`).join("")}</div>`,
    footL: c.cat.name, footR: NAME,
  });

// ---------- Orientierungskarten ----------
const countText = `${capabilityCards.length} Fähigkeitskarten · ${3 + dims.length + ethicsCards.length} Ethik-Karten`;
const orientation = [];
orientation.push({
  code: "START", kind: "Titelkarte", name: NAME,
  f: face({
    side: "front", cls: "title", color: DARK, bandL: "Karten-Set", bandR: "START",
    body: `<div class="cat">Für Workshops in Unternehmen</div><h1>${esc(NAME)}</h1><p>${esc(deck.claim)}.</p>`,
    footL: countText, footR: `Stand ${STAND}`,
  }),
  b: face({
    side: "back", color: DARK, bandL: "Inhalt", bandR: "START",
    body: `<h3>Das gehört zum Set</h3>
    <ul class="plain">
      <li><b>3 Infokarten</b> Titel, Anleitung, Legende</li>
      <li><b>${deck.themes.length} Themenkarten und ${Object.keys(deck.categories).length} Kategoriekarten</b> zum Einstieg, jede mit einer Suchfrage</li>
      <li><b>${capabilityCards.length} Fähigkeitskarten</b> Was KI kann, mit je drei Anwendungsfällen</li>
      <li><b>${3 + dims.length + ethicsCards.length} Ethik-Karten</b> Ablauf, 2 Vorab-Karten, ${dims.length} Dimensionen, ${ethicsCards.length} Detailkarten</li>
      <li><b>Prozessbogen und Steckbrief</b> auf A3</li>
      <li><b>Moderationsleitfaden</b> mit drei Formaten</li>
    </ul>`,
    footL: NAME, footR: "",
  }),
});
orientation.push({
  code: "ANLEITUNG", kind: "Infokarte", name: deck.anleitung.title,
  f: face({
    side: "front", cls: "compact", color: DARK, bandL: "So geht’s", bandR: "ANLEITUNG",
    body: `<h3>${esc(deck.anleitung.title)}</h3>
    <ol>${deck.anleitung.steps.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join("")}</ol>`,
    footL: NAME, footR: "",
  }),
  b: face({
    side: "back", color: DARK, bandL: "Formate", bandR: "ANLEITUNG",
    body: `<h3>Drei Formate</h3>
    <ul class="plain">${deck.formate.map((f) => `<li><b>${esc(f.name.replace(NAME + ": ", ""))} · ${esc(f.dauer)}</b> ${esc(f.zweck)}</li>`).join("")}</ul>
    <p class="note">Die Ablaufpläne mit Zeiten und das Kernset für den Denkanstoß stehen im Moderationsleitfaden.</p>`,
    footL: NAME, footR: "",
  }),
});
orientation.push({
  code: "LEGENDE", kind: "Infokarte", name: "So lest ihr eine Fähigkeitskarte",
  f: face({
    side: "front", cls: "compact", color: DARK, bandL: "Legende", bandR: "LEGENDE",
    body: `<h3>So lest ihr eine Fähigkeitskarte</h3>
    <div class="lbl">Aufwand</div>
    <ul class="leg">${[1, 2, 3].map((i) => `<li>${dots(i)}<span>${esc(L.aufwand[i].lang)}</span></li>`).join("")}</ul>
    <div class="lbl">Daten</div>
    <ul class="leg">${[1, 2, 3].map((i) => `<li>${dots(i)}<span>${esc(L.daten[i].lang)}</span></li>`).join("")}</ul>
    <div class="lbl">KI-Typ</div>
    <ul class="leg typ2">${["generativ", "analytisch"].map((t) => `<li><span class="typ ${t}">${esc(L.typ[t].kurz)}</span><span>${esc(L.typ[t].lang)}</span></li>`).join("")}</ul>`,
    footL: NAME, footR: `Stand ${STAND}`,
  }),
  b: face({
    side: "back", cls: "compact", color: DARK, bandL: "Legende", bandR: "LEGENDE",
    body: `<h3>Rückseite und Hinweise</h3>
    <ul class="plain">
      <li><b>Anwendungsfälle</b> Drei Beispiele aus dem Alltag. Sie sollen Ideen anstoßen, nicht eins zu eins passen.</li>
      <li><b>Ethik-Check</b> Die Kürzel nennen die Ethik-Karten, die bei dieser Fähigkeit besonders wichtig sind. V steht für eine Vorab-Karte.</li>
      <li><b>Kürzel</b> Jede Karte hat ein Kürzel wie NLP-04. Tragt es in Prozessbogen und Steckbrief ein.</li>
    </ul>
    <p class="note">Die Einstufung beschreibt einen typischen Einstieg und kann je nach Unternehmen abweichen.</p>
    <p class="note"><b>Stand: ${STAND}.</b> Rechtliche Hinweise auf den Karten geben diesen Stand wieder und ersetzen keine Rechtsberatung.</p>`,
    footL: NAME, footR: `Stand ${STAND}`,
  }),
});
for (const t of deck.themes) {
  const n = t.categories.reduce((s, id) => s + cardFiles[deck.categories[id].file][id].length, 0);
  orientation.push({
    code: t.id, kind: "Themenkarte", name: t.name,
    f: face({
      side: "front", cls: "theme", color: DARK, bandL: "Thema", bandR: t.id,
      body: `<div class="cat">${t.categories.length} Kategorien · ${n} Karten</div><h2>${esc(t.name)}</h2><p>${esc(t.description)}</p>
      <div class="lbl">Einstiegsfrage</div><p class="q">${esc(t.frage)}</p>`,
      footL: NAME, footR: t.id,
    }),
    b: face({
      side: "back", cls: "theme", color: DARK, bandL: "Kategorien", bandR: t.id,
      body: `<h3>${esc(t.name)}</h3>
      <ul class="cats">${t.categories
        .map((id) => {
          const c = deck.categories[id];
          return `<li style="--c:${c.color}"><b>${id}</b><span><b>${esc(c.name)}</b>${cardFiles[c.file][id].length} Karten</span></li>`;
        })
        .join("")}</ul>`,
      footL: NAME, footR: t.id,
    }),
  });
  for (const id of t.categories) {
    const c = deck.categories[id];
    const list = capabilityCards.filter((x) => x.catId === id);
    orientation.push({
      code: id, kind: "Kategoriekarte", name: c.name, catId: id, themeId: t.id,
      f: face({
        side: "front", cls: "catcard", color: c.color, bandL: t.name, bandR: id,
        body: `<div class="cat">Kategorie · ${list.length} Karten</div><h2>${esc(c.name)}</h2><p>${esc(c.intro)}</p>
        <div class="lbl">Suchfrage</div><p class="q">${esc(c.frage)}</p>`,
        footL: c.short, footR: id,
      }),
      b: face({
        side: "back", cls: "catcard", color: c.color, bandL: "Karten der Kategorie", bandR: id,
        body: `<h3>${esc(c.name)}</h3>
        <ul class="idx">${list.map((x) => `<li><b>${x.code}</b><span>${esc(x.name)}</span></li>`).join("")}</ul>`,
        footL: c.short, footR: NAME,
      }),
    });
  }
}

// ---------- Ethik-Karten ----------
const ethFoot = `Ethik-Karten · Stand ${STAND}`;
const ablauf = {
  code: "ABLAUF", kind: "Ablaufkarte", name: ethics.ablauf.title,
  f: face({
    side: "front", cls: "ethics compact", color: DARK, bandL: "So geht’s", bandR: "ABLAUF",
    body: `<div class="cat">Ethik-Check · rund 40 Minuten</div><h3 class="big">${esc(ethics.ablauf.title)}</h3>
    <ol>${ethics.ablauf.steps.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join("")}</ol>`,
    footL: ethFoot, footR: "",
  }),
  b: face({
    side: "back", cls: "ethics compact", color: DARK, bandL: "Ampel", bandR: "ABLAUF",
    body: `<h3>Was bedeuten die Farben?</h3>
    <ul class="ampel-list">
      <li><span class="lamp g"><i></i>Grün</span>${esc(ethics.ampel.gruen)}</li>
      <li><span class="lamp y"><i></i>Gelb</span>${esc(ethics.ampel.gelb)}</li>
      <li><span class="lamp r"><i></i>Rot</span>${esc(ethics.ampel.rot)}</li>
    </ul>
    <p class="rule">${esc(ethics.ampel.regel)}</p>
    <p class="note">${esc(ethics.ablauf.tipp)}</p>`,
    footL: ethFoot, footR: "",
  }),
};
const vorabCards = ethics.vorab.map((v) => ({
  code: v.code, kind: "Vorab-Karte", name: v.name,
  f: face({
    side: "front", cls: `ethics vorab ${v.art}`, color: v.art === "stopp" ? AMP.rot : DARK,
    bandL: v.art === "stopp" ? "Vorab · Stopp-Karte" : "Vorab", bandR: v.code,
    body: `<div class="cat">Vor dem Grob-Check</div><h2>${esc(v.name)}</h2><p class="q">${esc(v.question)}</p><p>${esc(v.text)}</p>`,
    footL: ethFoot, footR: v.code,
  }),
  b: face({
    side: "back", cls: `ethics vorab ${v.art}`, color: v.art === "stopp" ? AMP.rot : DARK,
    bandL: v.art === "stopp" ? "Stopp-Karte" : "Prüfen und mindern", bandR: v.code,
    body: `<h3>${esc(v.name)}</h3>
    <div class="lbl">${esc(v.listTitle)}</div><ul class="warn">${v.list.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="lbl">${esc(v.thenTitle)}</div><ul class="fix">${v.then.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
    footL: "Keine Rechtsberatung", footR: `Stand ${STAND}`,
  }),
}));
const dimCards = dims.map((d) => ({
  code: d.id, kind: "Dimensionskarte", name: d.name,
  f: face({
    side: "front", cls: "ethics dimcard", color: d.color, bandL: "Grob-Check", bandR: d.id,
    body: `<div class="cat">Dimension</div><h2>${esc(d.name)}</h2><p class="q">${esc(d.question)}</p>
    <div class="lbl krit"><i class="y"></i>Gelb, wenn …</div><ul class="krit">${d.gelb.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <div class="lbl krit"><i class="r"></i>Rot, wenn …</div><ul class="krit"><li>${esc(d.rot)}</li></ul>`,
    extra: `\n  <div class="ampel"><span class="al">Bewertung</span>${lamps()}</div>`,
    footL: ethFoot, footR: d.id,
  }),
  b: face({
    side: "back", cls: "ethics dimcard", color: d.color, bandL: "Detail-Check", bandR: d.id,
    body: `<h3>Bei Gelb oder Rot ziehen:</h3>
    <ol>${ethics.cards[d.id].map((c, i) => `<li><b>${d.id}-${i + 1} ${esc(c.name)}</b><span>${esc(c.question)}</span></li>`).join("")}</ol>`,
    footL: d.name, footR: "Ethik-Karten",
  }),
}));
const detailCards = ethicsCards.map((c) => ({
  code: c.code, kind: "Detailkarte", name: c.name, dimId: c.dimId,
  f: face({
    side: "front", cls: "ethics", color: c.dim.color, bandL: "Detail-Check", bandR: c.code,
    body: `<div class="cat">${esc(c.dim.name)}</div><h2>${esc(c.name)}</h2><p class="q">${esc(c.question)}</p><p>${esc(c.text)}</p>`,
    extra: `\n  <div class="ampel"><span class="al">Risiko</span>${lamps()}</div>`,
    footL: ethFoot, footR: c.dimId,
  }),
  b: face({
    side: "back", cls: "ethics", color: c.dim.color, bandL: "Prüfen und mindern", bandR: c.code,
    body: `<h3>${esc(c.name)}</h3>
    <div class="lbl">Warnsignale</div><ul class="warn">${c.signals.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="lbl">Gegenmaßnahmen</div><ul class="fix">${c.measures.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
    footL: c.dim.name, footR: "Ethik-Karten",
  }),
}));

const capItems = [
  ...orientation,
  ...capabilityCards.map((c) => ({ code: c.code, kind: "Fähigkeitskarte", name: c.name, catId: c.catId, themeId: c.theme.id, f: capFront(c), b: capBack(c) })),
];
const ethItems = [ablauf, ...vorabCards, ...dimCards, ...detailCards];

// ---------- Layout ----------
const ZOOM = 105 / 63;
const BLEED = 3;
const base = (h, bleed = 0) => ({ w: 63, h: h / ZOOM, bleed: bleed / ZOOM });

const css = `
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; color: #000; background: #e8e8e8; }
.nb { white-space: nowrap; }
.card { width: 63mm; height: 88.8mm; display: flex; flex-direction: column; overflow: hidden; background: #fff; zoom: ${ZOOM};
  --gruen: ${AMP.gruen}; --gelb: ${AMP.gelb}; --rot: ${AMP.rot}; }
.band { background: var(--c); color: #fff; font-size: 6.4pt; font-weight: 600; letter-spacing: .02em;
  text-transform: uppercase; display: flex; justify-content: space-between; padding: 2.2mm 3mm; }
.band .code { font-variant-numeric: tabular-nums; }
.body { flex: 1; padding: 3mm 3.4mm 1mm; display: flex; flex-direction: column; }
.cat { font-size: 6.2pt; font-weight: 600; color: var(--c); text-transform: uppercase; letter-spacing: .03em; margin-bottom: 1.4mm; }
h1 { font-size: 21pt; line-height: 1.05; margin: 6mm 0 4mm; }
h2 { font-size: 14pt; line-height: 1.15; margin: 0 0 2.6mm; }
.front p { font-size: 9.4pt; line-height: 1.4; margin: 0 0 2mm; }
.front .q { font-weight: 600; color: var(--c); font-size: 9pt; }
.ethics.front p:not(.q) { font-size: 8.4pt; }
h3 { font-size: 9.4pt; margin: 0 0 2mm; padding-bottom: 1.4mm; border-bottom: 0.3mm solid var(--c); }
h3.big { font-size: 11pt; line-height: 1.2; }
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
ul.plain, ul.leg, ul.cats, ul.idx, ul.ampel-list { list-style: none; padding: 0; }
ul.plain li { margin-bottom: 1.5mm; font-size: 7.4pt; }
ul.plain li b { display: block; font-size: 7.7pt; }
ul.leg { margin-bottom: 1mm; }
ul.leg li { display: flex; gap: 1.6mm; align-items: baseline; font-size: 6.5pt; line-height: 1.22; margin-bottom: .45mm; }
ul.leg .dots { position: relative; top: .3mm; }
ul.leg.typ2 li { align-items: flex-start; font-size: 6.3pt; }
.compact .lbl { margin-top: .2mm; font-size: 6.4pt; } ul.leg.typ2 .typ { flex: none; width: 13mm; text-align: center; margin-top: 0; }
ul.cats li { display: flex; gap: 2.4mm; align-items: center; margin-bottom: 2.6mm; }
ul.cats li > b { flex: none; width: 9.5mm; height: 9.5mm; border-radius: 1.2mm; background: var(--c); color: #fff; font-size: 6.6pt;
  display: flex; align-items: center; justify-content: center; }
ul.cats li span { font-size: 6.8pt; color: #555; } ul.cats li span b { display: block; font-size: 8.2pt; color: #000; line-height: 1.2; }
ul.idx li { display: flex; gap: 1.8mm; font-size: 7pt; line-height: 1.22; padding: .55mm 0; margin: 0; border-bottom: 0.15mm solid #e3e3e3; }
ul.idx li b { flex: none; width: 12mm; white-space: nowrap; color: var(--c); font-variant-numeric: tabular-nums; }
.meta { display: grid; grid-template-columns: 1fr 1fr .9fr; gap: 1.4mm; padding: 1.6mm 3mm 1.6mm; border-top: 0.2mm solid #e3e3e3; }
.meta > div { display: flex; flex-direction: column; gap: .5mm; }
.meta .k { font-size: 5.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #666; }
.meta .v { font-size: 5.6pt; line-height: 1.15; white-space: nowrap; }
.dots { display: inline-flex; gap: .7mm; vertical-align: middle; flex: none; white-space: nowrap; }
.dots i { flex: none; width: 2.2mm; height: 2.2mm; border-radius: 50%; border: 0.25mm solid var(--c); }
.dots i.on { background: var(--c); }
.typ { font-size: 5.8pt; font-weight: 700; border-radius: 1mm; padding: .5mm 1.2mm; align-self: flex-start; margin-top: .3mm; }
.typ.generativ { background: #f3e8ff; color: #6b21a8; }
.typ.analytisch { background: #e0f2fe; color: #075985; }
.refs { margin-top: auto; padding: 1.4mm 1.8mm; background: #fff4e8; border-left: 0.7mm solid #c2410c; border-radius: .6mm; }
.refs .lbl { color: #c2410c; margin: 0 0 .5mm; font-size: 5.8pt; }
.refs div { font-size: 6.4pt; line-height: 1.3; }
.ampel { display: flex; gap: 2.6mm; align-items: center; padding: 1.3mm 3mm; border-top: 0.2mm solid #e3e3e3; }
.ampel .al { font-size: 5.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #666; margin-right: auto; }
.lamp { font-size: 6pt; font-weight: 700; display: inline-flex; align-items: center; gap: .9mm; }
.lamp i, .lbl.krit i { flex: none; width: 3.1mm; height: 3.1mm; border-radius: 50%; border: 0.25mm solid #000; }
.g i, i.g { background: var(--gruen); } .y i, i.y { background: var(--gelb); } .r i, i.r { background: var(--rot); }
.lbl.krit { display: flex; align-items: center; gap: 1.2mm; color: #000; margin-top: 1mm; }
.lbl.krit i { width: 2.4mm; height: 2.4mm; }
ul.krit { margin-bottom: .8mm; } ul.krit li { font-size: 7.1pt; line-height: 1.28; margin-bottom: .4mm; }
.ampel-list li { font-size: 7.1pt; line-height: 1.27; margin-bottom: 1.5mm; }
.ampel-list .lamp { display: flex; font-size: 7.4pt; margin-bottom: .3mm; }
.rule { font-size: 7.3pt; font-weight: 700; line-height: 1.3; border: 0.3mm solid var(--rot); border-radius: .8mm; padding: 1.3mm 1.6mm; margin: 0 0 1.6mm; }
.note { font-size: 6.9pt; line-height: 1.35; color: #555; margin: auto 0 1mm; }
.note + .note { margin-top: 0; }
.back .note { font-size: 6.7pt; }
.dimcard h2 { font-size: 12.6pt; margin-bottom: 1.8mm; }
.dimcard .q { margin-bottom: 1.4mm; font-size: 8.3pt; line-height: 1.32; }
.dimcard ol li { margin-bottom: 1.5mm; } .dimcard ol li b { font-size: 7.2pt; } .dimcard ol li span { font-size: 6.6pt; }
.vorab.stopp .q { color: #000; }
.vorab.back ul li { font-size: 7.2pt; line-height: 1.27; }
.title .body { justify-content: center; }
.title .front p, .title p { font-size: 9pt; }
.compact ol li { margin-bottom: 1.5mm; font-size: 7.2pt; } .compact ol li b { font-size: 7.6pt; }
.catcard .lbl, .theme .lbl { margin-top: auto; }
.catcard .q, .theme .q { font-size: 9.2pt; line-height: 1.35; margin-bottom: 3mm; }
.theme .q { color: #000; }
.foot { display: flex; justify-content: space-between; gap: 2mm; font-size: 5.6pt; color: #666; padding: 1.4mm 3mm 2mm; border-top: 0.2mm solid #e3e3e3; white-space: nowrap; }
`;

// A4-Bögen zum Selbstdrucken: 4 Karten je Blatt, ein Schnitt längs und einer quer ergibt vier A6-Karten.
const a4Css = `
@page { size: A4; margin: 0; }
.sheet { width: 210mm; height: 297mm; display: grid; grid-template-columns: 105mm 105mm; grid-template-rows: 148.5mm 148.5mm;
  background: #fff; margin: 0 auto 8mm; page-break-after: always; break-after: page; position: relative; }
.sheet .card { height: ${base(148.5).h}mm; }
.sheet .foot { padding-bottom: 3.3mm; } /* gleicher Platz wie in den Druckdaten (148 mm hoch) */
.sheet::before, .sheet::after { content: ""; position: absolute; z-index: 2; }
.sheet::before { left: 105mm; top: 0; height: 100%; border-left: 0.2mm dashed #999; }
.sheet::after { top: 148.5mm; left: 0; width: 100%; border-top: 0.2mm dashed #999; }
.intro { width: 210mm; height: 297mm; overflow: hidden; margin: 0 auto 8mm; background: #fff; padding: 14mm 18mm; page-break-after: always; break-after: page; }
.intro h1 { font-size: 22pt; margin: 0 0 2mm; }
.intro .sub { color: #555; margin: 0 0 6mm; font-size: 11pt; line-height: 1.4; }
.intro .theme { margin-bottom: 5mm; }
.intro .theme h2 { font-size: 13pt; margin: 0 0 1mm; }
.intro .theme > p { font-size: 9pt; margin: 0 0 2mm; color: #555; }
.intro table { border-collapse: collapse; width: 100%; font-size: 8.6pt; }
.intro td { padding: 1.2mm 2mm; border-bottom: 0.2mm solid #e3e3e3; vertical-align: top; }
.intro .sw { width: 3mm; padding: 0; }
.intro .legend { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; font-size: 8.2pt; margin-top: 5mm; --c: #000; line-height: 1.5; }
.intro .legend h3 { font-size: 9pt; margin: 0 0 1.5mm; border: 0; padding: 0; }
.intro .legend .dots { gap: 1mm; margin-right: 1.2mm; } .intro .legend .dots i { width: 2.8mm; height: 2.8mm; border-width: 0.35mm; }
.intro .legend .typ { font-size: 7.5pt; }
.intro .hint { font-size: 8pt; color: #555; border-left: 1mm solid #ccc; padding-left: 3mm; margin: 3.5mm 0 0; line-height: 1.4; }
.abl td { font-size: 8pt; padding: 1mm 2mm; } .abl small { color: #555; font-size: 7pt; }
.abl .lampcell { white-space: nowrap; } .abl .lamp { margin-right: 2mm; font-size: 7.5pt; --gruen: ${AMP.gruen}; --gelb: ${AMP.gelb}; --rot: ${AMP.rot}; }
.abl .lamp i { width: 4mm; height: 4mm; }
@media print { body { background: none; } .sheet, .intro { margin: 0; } }
`;
function a4Sheets(items) {
  const out = [];
  for (let i = 0; i < items.length; i += 4) {
    const chunk = items.slice(i, i + 4);
    while (chunk.length < 4) chunk.push(null);
    const empty = `<div class="card empty"></div>`;
    const fronts = chunk.map((x) => x?.f ?? empty);
    // Rückseiten je Zeile gespiegelt: beidseitig drucken, Wenden an der langen Kante
    const backs = [chunk[1], chunk[0], chunk[3], chunk[2]].map((x) => x?.b ?? empty);
    out.push(`<section class="sheet">${fronts.join("")}</section>`, `<section class="sheet backs">${backs.join("")}</section>`);
  }
  return out.join("\n");
}
const htmlDoc = (title, style, body) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escPlain(title)}</title>
<style>${style}</style></head>
<body>
${body}
</body></html>`;

const PRINT_HINT =
  "Selbst drucken: A4, Skalierung 100 % (tatsächliche Größe), beidseitig mit Wenden an der langen Kante. " +
  "Auf jeden Bogen mit Vorderseiten folgt der Bogen mit den passenden Rückseiten. Die leere Seite nach dieser Übersicht sorgt dafür, " +
  "dass Vorder- und Rückseiten auf demselben Blatt landen. Jedes Blatt einmal längs und einmal quer in der Mitte schneiden, das ergibt vier Karten im Format A6. " +
  "Empfohlen: Karton mit 200 bis 300 g/m². Der Drucker lässt am Blattrand einige Millimeter frei, der Kartentext ist davon nicht betroffen.";

const capIntro = `<section class="intro">
<h1>${esc(NAME)}: ${esc(deck.title)}</h1>
<p class="sub">${esc(deck.subtitle)}. ${deck.themes.length} Themen, ${Object.keys(deck.categories).length} Kategorien, ${capabilityCards.length} Fähigkeitskarten, dazu ${orientation.length} Orientierungskarten. Stand ${STAND}.</p>
${deck.themes
  .map(
    (t) => `<div class="theme"><h2>${esc(t.id)} · ${esc(t.name)}</h2><p>${esc(t.description)}</p>
<table>${t.categories
      .map((id) => {
        const c = deck.categories[id];
        return `<tr><td class="sw" style="background:${c.color}"></td><td><b>${id}</b></td><td>${esc(c.name)}</td><td>${esc(c.short)}</td><td>${cardFiles[c.file][id].length} Karten</td></tr>`;
      })
      .join("")}</table></div>`
  )
  .join("")}
<div class="legend">
<div><h3>Aufwand</h3>${[1, 2, 3].map((i) => `${dots(i)} ${esc(L.aufwand[i].lang)}`).join("<br>")}</div>
<div><h3>Daten</h3>${[1, 2, 3].map((i) => `${dots(i)} ${esc(L.daten[i].lang)}`).join("<br>")}</div>
<div><h3>KI-Typ</h3>${["generativ", "analytisch"].map((t) => `<span class="typ ${t}">${esc(L.typ[t].kurz)}</span> ${esc(L.typ[t].lang)}`).join("<br>")}</div>
</div>
<p class="hint">${esc(L.hinweis)} Unter „Ethik-Check“ auf der Rückseite stehen die Ethik-Karten, die für diese Fähigkeit besonders wichtig sind. ${esc(L.recht.replace("{stand}", STAND))}</p>
<p class="hint">${PRINT_HINT}</p>
</section>
<section class="intro blank" aria-hidden="true"></section>`;

const ethIntro = `<section class="intro">
<h1>${esc(NAME)}: ${esc(ethics.title)}</h1>
<p class="sub">${esc(ethics.subtitle)}. 1 Ablaufkarte, ${ethics.vorab.length} Vorab-Karten, ${dims.length} Dimensionskarten und ${ethicsCards.length} Detailkarten. Stand ${STAND}.</p>
<p style="font-size:9pt;line-height:1.45;margin:0">${esc(ethics.usage)}</p>
<h2 style="font-size:12pt;margin:4mm 0 1.5mm">Ablaufbogen</h2>
<table class="abl">
${ethics.vorab.map((v) => `<tr><td class="sw" style="background:${v.art === "stopp" ? AMP.rot : DARK}"></td><td><b>${v.code}</b><br>${esc(v.name)}</td><td>${esc(v.question)}</td><td class="lampcell">${v.art === "stopp" ? "☐ trifft nicht zu<br>☐ trifft zu: Stopp" : "☐ geklärt<br>☐ offen"}</td></tr>`).join("")}
${dims
  .map(
    (d) =>
      `<tr><td class="sw" style="background:${d.color}"></td><td><b>${d.id}</b><br>${esc(d.name)}</td><td>${esc(d.question)}<br><small>Gelb, wenn: ${d.gelb.map(esc).join(" ")} Rot, wenn: ${esc(d.rot)}</small></td><td class="lampcell">${lamps()}</td></tr>`
  )
  .join("")}</table>
<p class="hint">${esc(L.recht.replace("{stand}", STAND))} Eine juristische Prüfung der Karten steht noch aus.</p>
<p class="hint">${PRINT_HINT}</p>
</section>
<section class="intro blank" aria-hidden="true"></section>`;

mkdirSync(join(root, "dist"), { recursive: true });
mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "dist/ki-faehigkeitskarten.html"), htmlDoc(`${NAME}: ${deck.title}`, css + a4Css, capIntro + a4Sheets(capItems)));
writeFileSync(join(root, "dist/ethik-karten.html"), htmlDoc(`${NAME}: ${ethics.title}`, css + a4Css, ethIntro + a4Sheets(ethItems)));

// ---------- Bögen (A3 quer) ----------
const bogenCss = `
@page { size: A3 landscape; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; color: #000; background: #e8e8e8; }
.nb { white-space: nowrap; }
.bogen { width: 420mm; height: 297mm; background: #fff; margin: 0 auto; padding: 12mm 14mm 9mm; display: flex; flex-direction: column; gap: 3.6mm; overflow: hidden;
  --gruen: ${AMP.gruen}; --gelb: ${AMP.gelb}; --rot: ${AMP.rot}; }
header { display: flex; align-items: flex-end; gap: 8mm; }
header h1 { font-size: 20pt; margin: 0; white-space: nowrap; }
header h1 small { font-size: 9pt; font-weight: 600; color: #555; display: block; letter-spacing: .04em; text-transform: uppercase; margin-bottom: 1mm; }
.f { flex: 1; border-bottom: 0.3mm solid #888; font-size: 7.5pt; color: #555; padding-bottom: 6.5mm; }
.f.s { flex: .45; } .f.xs { flex: .28; }
.lead { display: flex; gap: 8mm; }
.box { border: 0.35mm solid #bbb; border-radius: 2.5mm; padding: 3mm 3.6mm; display: flex; flex-direction: column; overflow: hidden; }
.bh { font-size: 11pt; font-weight: 700; display: flex; align-items: center; gap: 2.2mm; margin-bottom: 1mm; }
.n { width: 6mm; height: 6mm; border-radius: 50%; background: #000; color: #fff; font-size: 8pt; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.hint { font-size: 7.6pt; color: #555; line-height: 1.4; }
.sub { font-size: 7pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #555; margin: 2.4mm 0 1mm; }
.cb { display: inline-flex; align-items: center; gap: 1.4mm; font-size: 8pt; margin-right: 3mm; white-space: nowrap; }
.cb i { width: 3.4mm; height: 3.4mm; border: 0.35mm solid #555; border-radius: .6mm; flex: none; }
.scale { display: flex; flex-direction: column; gap: 1mm; } .scale .cb { margin: 0; white-space: normal; }
.rows { flex: 1; display: grid; font-size: 7pt; color: #555; margin-top: 2mm; min-height: 0; }
.rows span { border-bottom: 0.3mm solid #ccc; padding: 0 0 .6mm; display: flex; align-items: flex-end; }
.mt { margin-top: auto; }
.kz { display: inline-block; width: 19mm; height: 7.5mm; border: 0.35mm solid #555; border-radius: 1mm; margin-right: 2mm; }
.lamp { font-size: 7pt; font-weight: 700; display: inline-flex; align-items: center; gap: 1mm; margin-left: 2.4mm; }
.lamp i { width: 4.2mm; height: 4.2mm; border-radius: 50%; border: 0.3mm solid #000; flex: none; }
.g i { background: var(--gruen); } .y i { background: var(--gelb); } .r i { background: var(--rot); }
.foot { font-size: 6.8pt; color: #666; display: flex; justify-content: space-between; gap: 6mm; }
@media print { body { background: none; } }
/* Prozessbogen */
.pt { flex: 1; display: grid; grid-template-columns: 37mm repeat(4, 1fr); grid-template-rows: 9mm 50fr 30fr 15fr 42fr 13fr 14fr 25fr;
  border: 0.35mm solid #888; border-radius: 2.5mm; overflow: hidden; }
.pt > div { border-right: 0.3mm solid #bbb; border-bottom: 0.3mm solid #bbb; padding: 2mm 2.6mm; }
.pt > div:nth-child(5n) { border-right: 0; }
.pt > div:nth-last-child(-n+5) { border-bottom: 0; }
.pt .rh { background: #f1f1f1; display: flex; flex-direction: column; gap: .8mm; }
.pt .rh b { font-size: 9.4pt; } .pt .rh span { font-size: 6.9pt; color: #555; line-height: 1.35; }
.pt .ch { background: #000; color: #fff; font-size: 9pt; font-weight: 700; display: flex; align-items: center; gap: 2mm; padding-top: 0; padding-bottom: 0; }
.pt .ch u { display: inline-block; width: 12mm; border-bottom: 0.3mm solid #fff; height: 4.6mm; text-decoration: none; }
.pt .ch.first { background: #000; }
.pt .mid { display: flex; align-items: center; flex-wrap: wrap; gap: 1mm 0; }
/* Steckbrief */
.grid { flex: 1; display: grid; gap: 3.6mm; grid-template-columns: 1fr 1fr 1fr 1fr; grid-template-rows: .8fr 1.12fr .95fr; min-height: 0; }
.span2 { grid-column: span 2; }
.sentence { margin-top: auto; font-size: 11pt; line-height: 2.5; display: grid; grid-template-columns: auto 1fr; column-gap: 3mm; align-items: end; }
.sentence u { border-bottom: 0.3mm solid #888; height: 9mm; text-decoration: none; }
.calc { display: flex; align-items: flex-end; gap: 1.6mm; font-size: 7pt; color: #555; margin-top: 1mm; }
.calc div { flex: 1; border-bottom: 0.3mm solid #888; padding-bottom: 6mm; line-height: 1.25; }
.calc div.res { flex: 1.2; border: 0.35mm solid #000; border-radius: 1mm; padding: 1mm 1.4mm 6mm; color: #000; font-weight: 600; }
.calc b { font-size: 10pt; color: #000; padding-bottom: 1.5mm; }
.amp { display: grid; grid-template-columns: auto auto 1fr auto; gap: 2.3mm 2.5mm; align-items: center; margin-top: 1.6mm; }
.amp .d { font-size: 8pt; font-weight: 700; }
.amp .dn { font-size: 7.4pt; }
.amp .ln { border-bottom: 0.3mm solid #ccc; align-self: end; height: 4mm; font-size: 6.2pt; color: #888; }
.amp .l { white-space: nowrap; }
.amp .sep { grid-column: 1 / -1; border-top: 0.3mm solid #ccc; height: 0; }
.matrix { flex: 1; margin-top: 3mm; display: grid; grid-template-columns: 5mm 1fr 1fr; grid-template-rows: 1fr 1fr 5mm; gap: 1mm; min-height: 0; font-size: 6.9pt; color: #555; }
.matrix .q { border: 0.3mm solid #ccc; border-radius: 1mm; padding: 1.6mm 2mm; font-size: 7.4pt; }
.matrix .q b { color: #000; display: block; font-size: 8.6pt; }
.matrix .ya { writing-mode: vertical-rl; transform: rotate(180deg); text-align: center; grid-row: 1 / 3; font-weight: 700; color: #000; }
.matrix .xa { grid-column: 2 / 4; text-align: center; font-weight: 700; color: #000; }
.q.best { background: #e6f4ea; }
.lines { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; margin-top: 1mm; }
.lines span { border-bottom: 0.3mm solid #ccc; font-size: 7pt; color: #555; padding-bottom: 5mm; }
`;
const cb = (t) => `<label class="cb"><i></i><span>${esc(t)}</span></label>`;
const STUFEN = ["Mensch", "KI nach Freigabe", "KI selbstständig"];
const prozessRows = [
  ["Heute", "Was passiert in diesem Schritt? Wer macht es, womit?", ""],
  ["Was hakt?", "Wie oft kommt es vor, wie lange dauert es, was geht schief?", ""],
  ["Fähigkeitskarte", "Kürzel der passenden Karten, z. B. NLP-04", `<div class="mid"><span class="kz"></span><span class="kz"></span><span class="kz"></span></div>`],
  ["Künftig", "Was ändert sich mit KI? Was bleibt, wie es ist?", ""],
  ["Wer handelt?", "Eine Stufe ankreuzen", `<div class="mid">${STUFEN.map(cb).join("")}</div>`],
  ["Wer verantwortet?", "Name oder Rolle", ""],
  ["Daten", "Welche Daten braucht der Schritt? Liegen sie vor, in welcher Qualität?", ""],
];
const prozessSection = `<section class="bogen">
<header><h1><small>${esc(NAME)}</small>Prozessbogen</h1><div class="f">Ablauf, um den es geht</div><div class="f s">Team</div><div class="f s">Datum</div><div class="f xs">Bogen ___ von ___</div></header>
<div class="lead"><div class="f">Auslöser: Womit beginnt der Ablauf?</div><div class="f">Ergebnis: Was liegt am Ende vor, und für wen?</div></div>
<div class="pt">
<div class="ch first"></div>${[1, 2, 3, 4].map(() => `<div class="ch">Schritt <u></u></div>`).join("")}
${prozessRows.map(([t, h, cell]) => `<div class="rh"><b>${esc(t)}</b><span>${esc(h)}</span></div>${[1, 2, 3, 4].map(() => (cell ? `<div>${cell.replace(/^<div class="mid">/, '<div class="mid" style="height:100%">')}</div>` : "<div></div>")).join("")}`).join("\n")}
</div>
<div class="foot"><span>Für mehr als vier Schritte einen zweiten Bogen anlegen. Bei „KI selbstständig“ immer die Ethik-Karten KON-3 und DAT-3 ziehen.</span><span>${esc(NAME)} · Prozessbogen · A3 quer · Stand ${STAND}</span></div>
</section>`;
const prozessHtml = htmlDoc(`${NAME}: Prozessbogen`, bogenCss, prozessSection);

const box = (n, title, hint, extra = "", cls = "") =>
  `<div class="box ${cls}"><div class="bh"><span class="n">${n}</span>${esc(title)}</div><div class="hint">${hint}</div>${extra}</div>`;
const rows3 = (head, n) =>
  `<div class="rows" style="grid-template-columns:${head.map(([, w]) => w).join(" ")};grid-template-rows:5mm repeat(${n}, 1fr)">${head.map(([t]) => `<span>${esc(t)}</span>`).join("")}${"<span></span>".repeat(n * head.length)}</div>`;
const steckbriefSection = `<section class="bogen">
<header><h1><small>${esc(NAME)}</small>Übergabe-Steckbrief</h1><div class="f">Name der Idee</div><div class="f s">Team</div><div class="f s">Datum</div></header>
<div class="grid">
${box(1, "Die Idee in einem Satz", "So, dass sie jemand ohne Vorwissen versteht. Kürzel der genutzten Fähigkeitskarten dazuschreiben.",
  `<div class="sentence"><span>Für</span><u></u><span>nutzen wir</span><u></u><span>damit</span><u></u></div><div class="sub">Kartenkürzel</div><div><span class="kz"></span><span class="kz"></span><span class="kz"></span><span class="kz"></span></div>`, "span2")}
${box(2, "Nutzen und Kosten", "Grob überschlagen reicht. Woran messen wir den Erfolg?",
  `<div class="sub">Rechenzeile</div><div class="calc"><div>Fälle pro Monat</div><b>×</b><div>Minuten je Fall</div><b>×</b><div>Anteil, den die KI spart</div><b>=</b><div class="res">Minuten pro Monat</div></div>
  <div class="sub">Kosten</div><div class="calc"><div>einmalig</div><div>laufend pro Monat</div></div><div class="sub">Kennzahl und Zielwert</div>`)}
${box(3, "Machbarkeit", "Einstufung von den Karten übernehmen und an eure Lage anpassen.",
  `<div class="sub">Aufwand</div><div class="scale">${[1, 2, 3].map((i) => cb(L.aufwand[i].kurz)).join("")}</div><div class="sub">Daten</div><div class="scale">${[1, 2, 3].map((i) => cb(L.daten[i].lang.split(":")[0])).join("")}</div><div class="sub">Welche Daten haben wir? Welche fehlen?</div>`)}
${box(4, "Menschen und Rollen", "Wer ist beteiligt, wer betroffen? Wer saß heute nicht am Tisch?",
  `<div class="sub">Höchste Stufe im künftigen Ablauf</div><div>${STUFEN.map(cb).join("")}</div><div class="sub">Was bleibt beim Menschen?</div><div class="lines"><span></span><span></span></div><div class="sub">Wer verantwortet die Lösung?</div><div class="lines" style="flex:.5"><span></span></div>`)}
${box(5, "Ethik-Check", "Erst die beiden Vorab-Karten, dann jede Dimension bewerten. Bei Gelb oder Rot die Detailkarten ziehen und Maßnahmen in Feld 6 festhalten.",
  `<div class="amp">
  <span class="d">V-1</span><span class="dn">${esc(ethicsByCode["V-1"].name)}</span><span class="ln"></span><span class="l">${cb("trifft nicht zu")}${cb("trifft zu: Stopp")}</span>
  <span class="d">V-2</span><span class="dn">${esc(ethicsByCode["V-2"].name)}</span><span class="ln"></span><span class="l">${cb("geklärt")}${cb("offen")}</span>
  <span class="sep"></span>
  ${dims.map((d) => `<span class="d" style="color:${d.color}">${d.id}</span><span class="dn">${esc(d.name)}</span><span class="ln"></span><span class="l">${lamps()}</span>`).join("")}</div>
  <div class="hint mt"><b>${esc(ethics.ampel.regel)}</b></div>`, "span2")}
${box(6, "Risiken und Gegenmaßnahmen", "Aus dem Detail-Check: Kartenkürzel, Risiko, Maßnahme, zuständige Person.",
  rows3([["Kürzel", ".55fr"], ["Risiko und Maßnahme", "2.2fr"], ["Wer", ".9fr"], ["Bis wann", ".7fr"]], 5))}
${box(7, "Offene Fragen und Annahmen", "Was müssen wir noch herausfinden? Welche Annahme ist am unsichersten?")}
${box(8, "Bewertung", "Wo steht die Idee? Mit einem Punkt markieren.",
  `<div class="matrix"><span class="ya">Nutzen ↑</span><div class="q best"><b>Zuerst umsetzen</b>hoher Nutzen, geringer Aufwand</div><div class="q"><b>Planen</b>hoher Nutzen, hoher Aufwand</div><div class="q"><b>Nebenbei</b>geringer Nutzen, geringer Aufwand</div><div class="q"><b>Zurückstellen</b>geringer Nutzen, hoher Aufwand</div><span></span><span class="xa">Aufwand →</span></div>`)}
${box(9, "Erster Test", "Was probieren wir in den nächsten zwei Wochen aus?",
  `<div class="sub">Mit welchen Beispielen oder Daten?</div><div class="lines"><span></span></div><div class="sub">Woran erkennen wir, dass es funktioniert?</div><div class="lines"><span></span></div><div class="sub">Wer entscheidet danach, wie es weitergeht?</div><div class="lines"><span></span></div>`)}
${box(10, "Nächste Schritte und Übergabe", "Wer übernimmt die Idee nach dem Workshop?",
  `<div class="sub">Übergeben an</div><div class="lines" style="flex:.4"><span></span></div>${rows3([["Schritt", "2fr"], ["Wer", "1fr"], ["Bis wann", ".8fr"]], 3)}`)}
</div>
<div class="foot"><span>Die Kürzel auf den Karten (z. B. NLP-04, KON-3) machen den Steckbrief auch ohne Karten lesbar.</span><span>${esc(NAME)} · Übergabe-Steckbrief · A3 quer · Stand ${STAND}</span></div>
</section>`;
const steckbriefHtml = htmlDoc(`${NAME}: Übergabe-Steckbrief`, bogenCss, steckbriefSection);
writeFileSync(join(root, "dist/prozessbogen.html"), prozessHtml);
writeFileSync(join(root, "dist/steckbrief.html"), steckbriefHtml);

// ---------- Moderationsleitfaden ----------
const kernsetMd = deck.themes
  .flatMap((t) => t.categories)
  .map((id) => {
    const list = capabilityCards.filter((c) => c.catId === id && kernset.has(c.code));
    return `- **${id} · ${deck.categories[id].name}:** ${list.map((c) => `${c.code} ${c.name}`).join(", ")}`;
  })
  .join("\n");
const leitfadenMd =
  `<!-- Automatisch erzeugt aus data/leitfaden.md mit node scripts/build.mjs. Bitte dort bearbeiten. -->\n\n` +
  readFileSync(join(root, "data/leitfaden.md"), "utf8")
    .replaceAll("{{name}}", NAME)
    .replaceAll("{{stand}}", STAND)
    .replaceAll("{{anzahl_faehigkeiten}}", String(capabilityCards.length))
    .replaceAll("{{anzahl_orientierung}}", String(orientation.length))
    .replaceAll("{{anzahl_ethik}}", String(ethItems.length))
    .replaceAll("{{anzahl_kernset}}", String(kernset.size))
    .replaceAll("{{kernset}}", kernsetMd);
if (/\{\{/.test(leitfadenMd)) throw new Error("Leitfaden: unbekannter Platzhalter");
writeFileSync(join(root, "docs/leitfaden.md"), leitfadenMd);

// Kleiner Markdown-Umsetzer für den Leitfaden: Überschriften, Absätze, Listen, Tabellen, fett.
function mdToHtml(md) {
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>");
  const out = [];
  const lines = md.replace(/<!--[\s\S]*?-->/g, "").split("\n");
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3}) (.*)$/))) { out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; continue; }
    if (l.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++].slice(1, -1).split("|").map((c) => c.trim()));
      const [head, , ...body] = rows;
      out.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d/.test(l);
      const items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ""));
      out.push(`<${ordered ? "ol" : "ul"}>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return out.join("\n");
}
const leitfadenCss = `
@page { size: A4; margin: 18mm 18mm 20mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; color: #000; font-size: 10pt; line-height: 1.5; max-width: 174mm; margin: 0 auto; padding: 10mm 0; }
.nb { white-space: nowrap; }
h1 { font-size: 22pt; margin: 0 0 4mm; line-height: 1.15; }
h2 { font-size: 14pt; margin: 9mm 0 2.5mm; padding-bottom: 1.2mm; border-bottom: 0.4mm solid #000; break-after: avoid; }
h3 { font-size: 11pt; margin: 6mm 0 1.5mm; break-after: avoid; }
h3 + p, p:has(+ table) { break-after: avoid; }
p { margin: 0 0 2.6mm; }
ul, ol { margin: 0 0 3mm; padding-left: 5.5mm; } li { margin-bottom: 1mm; }
table { border-collapse: collapse; width: 100%; margin: 1mm 0 4mm; font-size: 9.2pt; break-inside: avoid; }
th { text-align: left; background: #f1f1f1; }
th, td { border: 0.2mm solid #bbb; padding: 1.4mm 2mm; vertical-align: top; }
td:first-child, th:first-child { white-space: nowrap; }
code { font-family: inherit; font-weight: 600; }
@media print { body { padding: 0; } }
`;
writeFileSync(join(root, "dist/leitfaden.html"), htmlDoc(`${NAME}: Moderationsleitfaden`, leitfadenCss, mdToHtml(leitfadenMd)));

// ---------- Karten-Browser für Online-Workshops (eine Datei, ohne Internet nutzbar) ----------
mkdirSync(join(root, "dist/online"), { recursive: true });
const tile = (x, deckId) => {
  const cap = capByCode[x.code];
  const text = [x.code, x.name, cap?.text, ...(cap?.cases.flat() ?? [])].filter(Boolean).join(" ").toLowerCase();
  return `<div class="tile" data-deck="${deckId}" data-kind="${escPlain(x.kind)}" data-theme="${x.themeId ?? ""}" data-cat="${x.catId ?? x.dimId ?? ""}" data-kern="${kernset.has(x.code) ? 1 : 0}" data-text="${escPlain(text).replace(/"/g, "&quot;")}" title="Klicken zum Umdrehen"><div class="fr">${x.f}</div><div class="bk">${x.b}</div></div>`;
};
const browserHtml = htmlDoc(`${NAME}: Karten-Browser`, css + `
body { background: #f1f1f1; }
.card { zoom: var(--z, 1.25); box-shadow: 0 .3mm 1.2mm rgba(0,0,0,.25); border-radius: 1.2mm; }
.bar { position: sticky; top: 0; z-index: 5; background: #fff; border-bottom: 1px solid #ccc; padding: 10px 16px; display: flex; flex-wrap: wrap; gap: 10px 14px; align-items: center; font-size: 14px; }
.bar b { font-size: 16px; margin-right: 6px; }
.bar input[type=search], .bar select { font: inherit; padding: 6px 8px; border: 1px solid #888; border-radius: 6px; background: #fff; }
.bar input[type=search] { width: 220px; }
.bar button { font: inherit; padding: 6px 10px; border: 1px solid #888; border-radius: 6px; background: #fff; cursor: pointer; }
.bar label { display: inline-flex; gap: 6px; align-items: center; }
#n { color: #555; margin-left: auto; }
#grid { display: flex; flex-wrap: wrap; gap: 14px; padding: 16px; }
.tile { cursor: pointer; } .tile .bk { display: none; } .tile.flip .fr { display: none; } .tile.flip .bk { display: block; }
.tile[hidden] { display: none; }
.help { padding: 0 16px 24px; color: #555; font-size: 13px; max-width: 900px; line-height: 1.5; }
`, `<div class="bar"><b>${esc(NAME)}</b>
<input type="search" id="q" placeholder="Suchen, z. B. Rechnung">
<select id="deck"><option value="">Alle Karten</option><option value="cap">Orientierung und Fähigkeiten</option><option value="eth">Ethik-Karten</option></select>
<select id="cat"><option value="">Alle Kategorien</option>${deck.themes.map((t) => `<optgroup label="${escPlain(t.name)}">${t.categories.map((id) => `<option value="${id}">${id} · ${escPlain(deck.categories[id].name)}</option>`).join("")}</optgroup>`).join("")}<optgroup label="Ethik-Dimensionen">${dims.map((d) => `<option value="${d.id}">${d.id} · ${escPlain(d.name)}</option>`).join("")}</optgroup></select>
<label><input type="checkbox" id="kern"> nur Kernset</label>
<label>Größe <input type="range" id="z" min="0.8" max="2.6" step="0.1" value="1.25"></label>
<button id="flip">Alle umdrehen</button>
<span id="n"></span></div>
<div id="grid">
${capItems.map((x) => tile(x, "cap")).join("\n")}
${ethItems.map((x) => tile(x, "eth")).join("\n")}
</div>
<p class="help">Für Online-Workshops: Bildschirm teilen, mit Suche und Filter die passenden Karten zeigen, Karte anklicken zum Umdrehen. Die Datei läuft ohne Internet und ohne Installation im Browser. Einzelbilder der Karten für Online-Whiteboards erzeugt <code>node scripts/build.mjs --online</code>. Stand ${STAND}.</p>
<script>
const $ = (s) => document.querySelector(s), tiles = [...document.querySelectorAll(".tile")];
function apply() {
  const q = $("#q").value.trim().toLowerCase(), d = $("#deck").value, c = $("#cat").value, k = $("#kern").checked;
  let n = 0;
  for (const t of tiles) {
    const ok = (!q || t.dataset.text.includes(q)) && (!d || t.dataset.deck === d) && (!c || t.dataset.cat === c) && (!k || t.dataset.kern === "1");
    t.hidden = !ok; if (ok) n++;
  }
  $("#n").textContent = n + " von " + tiles.length + " Karten";
}
for (const id of ["#q", "#deck", "#cat", "#kern"]) $(id).addEventListener("input", apply);
$("#z").addEventListener("input", (e) => document.body.style.setProperty("--z", e.target.value));
$("#grid").addEventListener("click", (e) => e.target.closest(".tile")?.classList.toggle("flip"));
let all = false;
$("#flip").addEventListener("click", () => { all = !all; tiles.forEach((t) => t.classList.toggle("flip", all)); });
apply();
</script>`);
writeFileSync(join(root, "dist/online/karten-browser.html"), browserHtml);

// ---------- Markdown-Katalog ----------
let md = `# ${NAME}: Katalog aller Karten\n\n> Automatisch erzeugt aus \`data/\` mit \`node scripts/build.mjs\`. Bitte nicht von Hand bearbeiten. Stand ${STAND}.\n\n`;
md += `${capabilityCards.length} Fähigkeitskarten in ${deck.themes.length} Themen und ${Object.keys(deck.categories).length} Kategorien, ${orientation.length} Orientierungskarten, ${ethItems.length} Ethik-Karten. Karten des Kernsets sind mit ◆ markiert.\n\n`;
for (const t of deck.themes) {
  md += `## ${t.id} · ${t.name}\n\n${t.description}\n\n**Einstiegsfrage:** ${t.frage}\n\n`;
  for (const id of t.categories) {
    const c = deck.categories[id];
    const cards = capabilityCards.filter((x) => x.catId === id);
    md += `### ${id} · ${c.name} (${c.short}), ${cards.length} Karten\n\n${c.intro}\n\n**Suchfrage:** ${c.frage}\n\n`;
    for (const k of cards) {
      md += `#### ${k.code} ${k.name}${kernset.has(k.code) ? " ◆" : ""}\n\n${k.text}\n\n`;
      md += `*Aufwand: ${L.aufwand[k.aufwand].kurz} · Daten: ${L.daten[k.daten].kurz} · KI-Typ: ${L.typ[k.typ].kurz}*\n\n`;
      md += k.cases.map(([a, b], i) => `${i + 1}. **${a}:** ${b}`).join("\n") + "\n\n";
      md += `Ethik-Check: ${k.ethik.map((r) => `${r} ${ethicsByCode[r].name}`).join(" · ")}\n\n`;
    }
  }
}
md += `**Legende Aufwand:** ${[1, 2, 3].map((i) => `${i} = ${L.aufwand[i].lang}`).join("; ")}\n\n`;
md += `**Legende Daten:** ${[1, 2, 3].map((i) => `${i} = ${L.daten[i].lang}`).join("; ")}\n\n`;
md += `**Legende KI-Typ:** ${["generativ", "analytisch"].map((t) => `${L.typ[t].kurz} = ${L.typ[t].lang}`).join(" ")}\n\n`;
md += `${L.hinweis} ${L.recht.replace("{stand}", STAND)}\n\n`;
md += `---\n\n# ${ethics.title}\n\n${ethics.usage}\n\n## Vorab-Karten\n\n`;
for (const v of ethics.vorab) {
  md += `### ${v.code} ${v.name}\n\n**Leitfrage:** ${v.question}\n\n${v.text}\n\n**${v.listTitle}**\n\n${v.list.map((s) => `- ${s}`).join("\n")}\n\n**${v.thenTitle}**\n\n${v.then.map((s) => `- ${s}`).join("\n")}\n\n`;
}
md += `## Grob-Check je Dimension\n\n| Dimension | Leitfrage | Gelb, wenn … | Rot, wenn … |\n|---|---|---|---|\n`;
for (const d of dims) md += `| **${d.id}** ${d.name} | ${d.question} | ${d.gelb.join(" ")} | ${d.rot} |\n`;
md += `\nGrün: ${ethics.ampel.gruen} Gelb: ${ethics.ampel.gelb} Rot: ${ethics.ampel.rot} **${ethics.ampel.regel}**\n\n## Detailkarten\n\n`;
for (const d of dims) {
  md += `### ${d.id} · ${d.name}\n\n`;
  for (const k of ethicsCards.filter((x) => x.dimId === d.id)) {
    md += `#### ${k.code} ${k.name}\n\n**Leitfrage:** ${k.question}\n\n${k.text}\n\n`;
    md += `**Warnsignale**\n\n${k.signals.map((s) => `- ${s}`).join("\n")}\n\n`;
    md += `**Gegenmaßnahmen**\n\n${k.measures.map((s) => `- ${s}`).join("\n")}\n\n`;
  }
}
writeFileSync(join(root, "docs/katalog.md"), md);

console.log(`Fähigkeitskarten: ${capabilityCards.length}, Orientierungskarten: ${orientation.length}, Ethik-Karten: ${ethItems.length}, Kernset: ${kernset.size}`);

// ---------- Druckdaten ----------
// Einzelseiten für die Druckerei: Endformat A6, Datenformat 111 x 154 mm (3 mm Beschnitt rundum).
const bleedCardCss = (() => {
  const b = base(148, BLEED);
  return `
.card { width: ${b.w + 2 * b.bleed}mm; height: ${b.h + 2 * b.bleed}mm; padding: 0 ${b.bleed}mm ${b.bleed}mm; }
.band { margin: 0 -${b.bleed}mm; padding: ${2.2 + b.bleed}mm ${3 + b.bleed}mm 2.2mm; }
.foot { padding-bottom: 3mm; }`;
})();
const a6DruckPage = (title, faces) =>
  htmlDoc(title, `${css}
@page { size: ${105 + 2 * BLEED + 1}mm ${148 + 2 * BLEED + 1}mm; margin: 0; }
body { background: #fff; }
${bleedCardCss}
.card { page-break-after: always; break-after: page; }`, faces.join("\n"));
// A3-Bögen (hochkant) mit 4 Karten, Beschnitt und Schnittmarken für den Copyshop.
function a6Bogen(title, items) {
  const cw = 105 + 2 * BLEED, ch = 148 + 2 * BLEED;
  const ox = (297 - 2 * cw) / 2, oy = (420 - 2 * ch) / 2;
  const marks = () => {
    const out = [];
    const xs = [ox + BLEED, ox + BLEED + 105, ox + cw + BLEED, ox + cw + BLEED + 105];
    const ys = [oy + BLEED, oy + BLEED + 148, oy + ch + BLEED, oy + ch + BLEED + 148];
    for (const x of xs) out.push(`<i class="mk v" style="left:${x}mm;top:${oy - 8}mm"></i><i class="mk v" style="left:${x}mm;top:${oy + 2 * ch + 2}mm"></i>`);
    for (const y of ys) out.push(`<i class="mk h" style="top:${y}mm;left:${ox - 8}mm"></i><i class="mk h" style="top:${y}mm;left:${ox + 2 * cw + 2}mm"></i>`);
    return out.join("");
  };
  const pages = [];
  for (let i = 0; i < items.length; i += 4) {
    const chunk = items.slice(i, i + 4);
    while (chunk.length < 4) chunk.push(null);
    const cell = (html, col, row) => (html ? `<div class="cell" style="left:${ox + col * cw}mm;top:${oy + row * ch}mm">${html}</div>` : "");
    const fronts = chunk.map((x, k) => cell(x?.f, k % 2, Math.floor(k / 2))).join("");
    const backs = chunk.map((x, k) => cell(x?.b, 1 - (k % 2), Math.floor(k / 2))).join("");
    pages.push(`<section class="a3">${fronts}${marks()}</section>`, `<section class="a3">${backs}${marks()}</section>`);
  }
  return htmlDoc(title, `${css}
@page { size: 297mm 420mm; margin: 0; }
body { background: #fff; }
.a3 { position: relative; width: 297mm; height: 420mm; overflow: hidden; page-break-after: always; break-after: page; }
.cell { position: absolute; width: ${cw}mm; height: ${ch}mm; overflow: hidden; }
${bleedCardCss}
.mk { position: absolute; background: #000; }
.mk.v { width: 0.2mm; height: 6mm; margin-left: -0.1mm; }
.mk.h { height: 0.2mm; width: 6mm; margin-top: -0.1mm; }`, pages.join("\n"));
}

const faces = (items) => items.flatMap((x) => [x.f, x.b]);
const pdfTool = (...a) => execFileSync("python3", [join(root, "scripts/pdf_tools.py"), ...a], { stdio: ["ignore", "inherit", "inherit"] });
const hasGs = () => {
  try { execFileSync("gs", ["--version"]); return true; } catch { return false; }
};

function druckauftrag(info) {
  const capN = capItems.length, ethN = ethItems.length;
  return `# Druckauftrag: ${NAME}

> Automatisch erzeugt mit \`node scripts/build.mjs --druck\`. Stand der Inhalte: ${STAND}.

Ein Kartenformat, zwei Kartendateien, zwei Arbeitsbögen. Alle Karten haben das Endformat **A6 hoch, 105 × 148 mm**.

## 1. Karten für die Druckerei (Einzelseiten mit Beschnitt)

| Datei | Inhalt | Seiten |
|---|---|---|
| \`ki-faehigkeitskarten_A6_druck.pdf\` | ${capN} Karten: ${orientation.length} Orientierungskarten und ${capabilityCards.length} Fähigkeitskarten | ${capN * 2} |
| \`ethik-karten_A6_druck.pdf\` | ${ethN} Karten: 1 Ablaufkarte, ${ethics.vorab.length} Vorab-Karten, ${dims.length} Dimensionskarten, ${ethicsCards.length} Detailkarten | ${ethN * 2} |

- Reihenfolge: Seite 1 = Vorderseite Karte 1, Seite 2 = Rückseite Karte 1, Seite 3 = Vorderseite Karte 2 und so weiter. Kein Spiegeln nötig.
- Endformat 105 × 148 mm, Datenformat 111 × 154 mm (3 mm Beschnitt rundum). TrimBox und BleedBox sind gesetzt.
- Druck 4/4-farbig. Jede Karte ist ein eigenes Motiv: zusammen ${capN + ethN} Sorten.
- Bei Online-Druckereien läuft das meist als „Postkarte A6“ oder „Karteikarte“ mit vielen Sorten.

## 2. Karten für den Copyshop (A3-Bögen mit Schnittmarken)

| Datei | Inhalt | Bögen |
|---|---|---|
| \`ki-faehigkeitskarten_A6_A3-boegen_copyshop.pdf\` | 4 Karten je Bogen A3 hochkant, Vorder- und Rückseite im Wechsel | ${Math.ceil(capN / 4)} |
| \`ethik-karten_A6_A3-boegen_copyshop.pdf\` | wie oben | ${Math.ceil(ethN / 4)} |

A3, beidseitig, **Wenden an der langen Kante**, Skalierung 100 %, Karton 300 bis 350 g/m² matt. An den Schnittmarken schneiden. Zwischen zwei Karten liegen 6 mm Beschnitt, die wegfallen.

## 3. Arbeitsbögen

| Datei | Inhalt | Format |
|---|---|---|
| \`prozessbogen_A3_druck.pdf\` | Prozessbogen, vier Schritte je Bogen | A3 quer, 420 × 297 mm, ohne Beschnitt (weißer Rand) |
| \`steckbrief_A3_druck.pdf\` | Übergabe-Steckbrief | A3 quer, 420 × 297 mm, ohne Beschnitt (weißer Rand) |

Druck 4/0-farbig auf 120 bis 170 g/m² Papier matt, gut beschreibbar. Je Team zwei Prozessbögen und ein Steckbrief.

## Technische Angaben

- Farbraum: ${info.cmyk ? "CMYK" : "RGB (Ghostscript war beim Erzeugen nicht vorhanden, bitte in der Druckvorstufe umwandeln)"}.
- Schwarz: Text, Linien und graue Flächen sind ${info.cmyk ? "reines Schwarz (nur K), kein Vierfarb-Schwarz" : "in RGB neutral angelegt (R = G = B)"}.
- ${info.pdfx ? `PDF/X-3 mit Ausgabebedingung aus dem Profil \`${info.pdfx}\`.` : "Kein PDF/X und kein eingebettetes Ausgabeprofil. Die Umrechnung nach CMYK erfolgte mit der Standardumrechnung von Ghostscript. Bitte mit dem Hausprofil prüfen; kräftiges Blau und Violett können gedämpfter wirken als am Bildschirm."}
- Schriften: in Pfade umgewandelt, keine Schriftdateien nötig.
- Bilder: keine, alle Inhalte sind Vektoren.
- Sicherheitsabstand: Texte liegen mindestens 5 mm innerhalb des Endformats.

## Vor dem Auflagendruck

- Preflight der Dateien in der Druckerei.
- Ein Probedruck (Proof oder Andruck) von mindestens einem Bogen je Datei, um Farben, Ampelfarben und Lesbarkeit zu prüfen.

## Empfehlungen zur Ausführung (bitte Angebot dazu)

- Karton: 300 bis 350 g/m², matt, beidseitig matt cellophaniert oder lackiert (die Karten werden oft angefasst und mit Folienstift markiert)
- Ecken: abgerundet, Radius ca. 3 mm
- Verpackung: Schachtel oder Banderole (Druckdaten dafür sind nicht enthalten)

Offen und vom Auftraggeber festzulegen: Auflage, Verpackung, Liefertermin.
`;
}

async function druck(browser) {
  const dir = join(root, "dist/druck");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "tmp"), { recursive: true });
  const jobs = [
    ["ki-faehigkeitskarten_A6_druck", a6DruckPage(`${NAME}: ${deck.title}`, faces(capItems)), [105, 148, BLEED]],
    ["ethik-karten_A6_druck", a6DruckPage(`${NAME}: ${ethics.title}`, faces(ethItems)), [105, 148, BLEED]],
    ["ki-faehigkeitskarten_A6_A3-boegen_copyshop", a6Bogen(`${NAME}: ${deck.title} (A3-Bögen)`, capItems), [297, 420, 0]],
    ["ethik-karten_A6_A3-boegen_copyshop", a6Bogen(`${NAME}: ${ethics.title} (A3-Bögen)`, ethItems), [297, 420, 0]],
    ["prozessbogen_A3_druck", prozessHtml, [420, 297, 0]],
    ["steckbrief_A3_druck", steckbriefHtml, [420, 297, 0]],
  ];
  const gs = hasGs();
  const icc = process.env.DRUCK_ICC && existsSync(process.env.DRUCK_ICC) ? process.env.DRUCK_ICC : null;
  if (!gs) console.log("Hinweis: Ghostscript fehlt, die Druck-PDFs bleiben in RGB mit eingebetteten Schriften.");
  const pg = await browser.newPage();
  for (const [name, html, size] of jobs) {
    const htmlPath = join(dir, "tmp", name + ".html");
    writeFileSync(htmlPath, html);
    await pg.goto("file://" + htmlPath);
    const bad = await pg.$$eval(".card, .box, .pt > div", (els) =>
      els.filter((e) => e.scrollHeight > e.clientHeight + 1).map((e) => `${e.querySelector(".code")?.textContent ?? e.className} (${e.classList.contains("back") ? "hinten" : "vorn"})`));
    if (bad.length) throw new Error(`${name}: Textüberlauf bei ${bad.join(", ")}`);
    const rgb = join(dir, "tmp", name + "_rgb.pdf");
    await pg.pdf({ path: rgb, printBackground: true, preferCSSPageSize: true });
    const out = join(dir, name + ".pdf");
    if (gs) {
      // 1. Neutrale RGB-Farben (R = G = B) als Graustufen schreiben, damit sie zu reinem Schwarz (K) werden.
      const gray = join(dir, "tmp", name + "_gray.pdf");
      pdfTool("gray", rgb, gray);
      // 2. CMYK, Schriften in Pfade.
      const gsArgs = ["-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/prepress", "-dNoOutputFonts",
        "-sColorConversionStrategy=CMYK", "-sProcessColorModel=DeviceCMYK", "-dCompatibilityLevel=1.4", `-sOutputFile=${out}`];
      if (icc) {
        const def = join(dir, "tmp", "PDFX_def.ps");
        pdfTool("pdfxdef", icc, def, `${NAME}: ${name}`);
        gsArgs.push("-dPDFX=true", `-sOutputICCProfile=${icc}`, `--permit-file-read=${icc}`, def);
      }
      execFileSync("gs", [...gsArgs, gray]);
    } else {
      writeFileSync(out, readFileSync(rgb));
    }
    // Chromium rundet Seitengrößen; deshalb wird etwas größer gerendert und hier exakt
    // auf das Datenformat zugeschnitten (oben links ausgerichtet) und TrimBox/BleedBox gesetzt.
    if (size) pdfTool("boxes", out, ...size.map(String));
    console.log(`dist/druck/${name}.pdf erstellt`);
  }
  await pg.close();
  rmSync(join(dir, "tmp"), { recursive: true, force: true });
  writeFileSync(join(dir, "Druckauftrag.md"), druckauftrag({ cmyk: gs, pdfx: icc ? icc.split("/").pop() : null }));
}

// ---------- Einzelbilder für Online-Whiteboards ----------
async function online(browser) {
  const dir = join(root, "dist/online");
  for (const d of ["karten", "boegen"]) rmSync(join(dir, d), { recursive: true, force: true });
  const W = 420, H = 592, PX_PER_MM = 96 / 25.4;
  const z = W / (63 * PX_PER_MM);
  const ctx = await browser.newContext({ deviceScaleFactor: 2 });
  const pg = await ctx.newPage();
  let n = 0;
  for (const [deckName, items] of [["1_faehigkeiten", capItems], ["2_ethik", ethItems]]) {
    for (const side of ["vorderseiten", "rueckseiten"]) mkdirSync(join(dir, "karten", deckName, side), { recursive: true });
    const htmlPath = join(dir, deckName + "_tmp.html");
    writeFileSync(htmlPath, htmlDoc(deckName, `${css}
body { background: #fff; }
.face { width: ${W}px; height: ${H}px; overflow: hidden; }
.card { zoom: ${z}; height: ${H / z / PX_PER_MM}mm; }`, faces(items).map((f, i) => `<div class="face" id="f${i}">${f}</div>`).join("")));
    await pg.goto("file://" + htmlPath);
    for (let i = 0; i < items.length; i++) {
      const stem = `${String(i + 1).padStart(3, "0")}_${items[i].code}`;
      await (await pg.$(`#f${2 * i}`)).screenshot({ path: join(dir, "karten", deckName, "vorderseiten", stem + "_vorne.png") });
      await (await pg.$(`#f${2 * i + 1}`)).screenshot({ path: join(dir, "karten", deckName, "rueckseiten", stem + "_hinten.png") });
      n += 2;
    }
    rmSync(htmlPath);
  }
  mkdirSync(join(dir, "boegen"), { recursive: true });
  for (const name of ["prozessbogen", "steckbrief"]) {
    await pg.goto("file://" + join(root, "dist", name + ".html"));
    await (await pg.$(".bogen")).screenshot({ path: join(dir, "boegen", name + ".png") });
    n++;
  }
  await ctx.close();
  console.log(`dist/online: ${n} PNG-Dateien erstellt`);
}

if (["--pdf", "--check", "--druck", "--online"].some((a) => args.has(a))) {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  let overflow = 0;
  for (const name of ["ki-faehigkeitskarten", "ethik-karten", "prozessbogen", "steckbrief"]) {
    await pg.goto("file://" + join(root, "dist", name + ".html"));
    const bad = await pg.$$eval(".card:not(.empty), .box, .pt > div, .bogen, .intro", (els) =>
      els
        .filter((e) => e.scrollHeight > e.clientHeight + 1 || [...e.querySelectorAll(".meta .v, .foot span, .band span")].some((x) => x.scrollWidth > x.clientWidth + 1))
        .map((e) => `${e.querySelector(".code")?.textContent ?? e.className} ${e.querySelector(".card.front .code, h1, h2, h3, .bh")?.textContent ?? ""} (${e.classList.contains("back") ? "hinten" : "vorn"})`)
    );
    if (bad.length) console.log(`Zu viel Text in ${name}:`, bad);
    overflow += bad.length;
    if (args.has("--pdf")) {
      await pg.pdf({ path: join(root, "dist", name + ".pdf"), printBackground: true, preferCSSPageSize: true });
      console.log(`dist/${name}.pdf erstellt`);
    }
  }
  if (args.has("--pdf")) {
    await pg.goto("file://" + join(root, "dist/leitfaden.html"));
    await pg.pdf({ path: join(root, "dist/leitfaden.pdf"), printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font-size:7pt;color:#666;padding:0 18mm;display:flex;justify-content:space-between;font-family:Inter,Helvetica,sans-serif"><span>${escPlain(NAME)} · Moderationsleitfaden · Stand ${STAND}</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
    console.log("dist/leitfaden.pdf erstellt");
  }
  if (overflow) {
    await browser.close();
    throw new Error(`${overflow} Elemente mit Textüberlauf. Bitte Texte kürzen.`);
  }
  if (args.has("--druck")) await druck(browser);
  if (args.has("--online")) await online(browser);
  await browser.close();
}

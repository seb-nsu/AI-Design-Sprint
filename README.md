# AI Design Sprint: Kartendecks

Zwei druckfertige Kartendecks auf Deutsch für Workshops nach dem AI-Design-Sprint-Vorgehen.

| Deck | Inhalt | Druckdatei |
|---|---|---|
| **KI-Fähigkeitskarten** | 93 Karten, 3 Themen, 12 Kategorien | [`dist/ki-faehigkeitskarten.pdf`](dist/ki-faehigkeitskarten.pdf) |
| **Ethik-Karten** (Ethical Risk Mitigation) | 1 Ablaufkarte, 6 Dimensionskarten, 24 Detailkarten | [`dist/ethik-karten.pdf`](dist/ethik-karten.pdf) |
| **Workshop-Canvas** | A3-Arbeitsbogen für eine KI-Idee | [`dist/workshop-canvas.pdf`](dist/workshop-canvas.pdf) |

Den gesamten Text zum Lesen und Durchsuchen gibt es im [Katalog](docs/katalog.md).

## KI-Fähigkeitskarten

Jede Karte beschreibt eine zeitlose **Fähigkeit** von KI, kein bestimmtes Produkt oder Tool.

- **Vorderseite:** Name der Fähigkeit und eine kurze Erklärung in einfacher Sprache, ohne technisches Vorwissen.
- **Rückseite:** Drei konkrete Anwendungsfälle aus dem Unternehmensalltag.

Zusätzlich auf jeder Karte:

- **Aufwand** (Vorderseite, 1–3 Punkte): Sofort nutzbar · Anpassung nötig · Individuelles KI-Projekt
- **Datenbedarf** (Vorderseite, 1–3 Punkte): Keine eigenen Daten · Eigene Dokumente oder Beispiele · Große Datenbestände oder Sensordaten
- **KI-Typ** (Vorderseite): Generativ oder Analytisch
- **Ethik-Check** (Rückseite, bei sensiblen Fähigkeiten): bis zu 3 Ethik-Karten, die das Team bei dieser Fähigkeit prüfen sollte

Die Einstufung beschreibt einen typischen Einstieg und kann je nach Unternehmen abweichen. Sie steht in [`data/meta.json`](data/meta.json).

| Thema | Kategorie | Karten |
|---|---|---|
| **T1 · KI nimmt wahr** | CV · Bilder und Videos verstehen (Computer Vision) | 10 |
| | AUD · Sprache und Klang verstehen (Audio & Speech) | 6 |
| | NLP · Texte verstehen (Natural Language Processing) | 10 |
| | DOK · Dokumente und Daten erfassen (Document AI) | 6 |
| **T2 · KI analysiert und entscheidet** | INF · Informationen finden und ordnen | 8 |
| | VOR · Vorhersagen treffen (Prediction) | 9 |
| | MUS · Muster und Auffälligkeiten erkennen | 7 |
| | EMP · Empfehlen und optimieren | 8 |
| **T3 · KI erschafft und handelt** | TXT · Texte erzeugen | 9 |
| | COD · Code erzeugen | 6 |
| | MED · Bilder, Audio und Video erzeugen | 7 |
| | AGT · Aufgaben selbstständig erledigen (Agenten) | 7 |
| | **Summe** | **93** |

## Ethik-Karten

Mit den Ethik-Karten prüft ein Team eine geplante KI-Idee auf Risiken und Fairness-Fragen.

Dimensionen: Fairness und Diskriminierung · Transparenz und Erklärbarkeit · Datenschutz und Sicherheit · Menschliche Kontrolle und Verantwortung · Zuverlässigkeit und Qualität · Gesellschaft, Arbeit und Umwelt.

Das Deck funktioniert als **Trichter in zwei Stufen**:

1. **Grob-Check (ca. 5 Min.):** Mit den 6 Dimensionskarten (oder dem Ablaufbogen auf Seite 1 des PDFs) bewertet das Team jede Dimension mit einer Ampel: Grün = kein Thema, Gelb = beobachten, Rot = vor dem Start klären.
2. **Detail-Check (ca. 10 Min.):** Nur für Dimensionen mit Gelb oder Rot werden die 4 Detailkarten gezogen. Vorderseite: Risiko und Leitfrage. Rückseite: Warnsignale und Gegenmaßnahmen. Für jedes relevante Risiko eine Maßnahme und eine verantwortliche Person festhalten.

## Workshop-Canvas

Ein A3-Bogen (quer), der eine KI-Idee von Anfang bis Ende abbildet: Prozess und Problem → gewählte Fähigkeitskarten → KI-Idee in einem Satz → Nutzen → Machbarkeit (Aufwand, Daten) → Ethik-Ampel → Risiken und Gegenmaßnahmen → offene Fragen → Bewertung (Nutzen/Aufwand) → nächste Schritte.

## Drucken

- A4, Skalierung 100 % (tatsächliche Größe), **beidseitig, Bindung an der langen Kante**.
- 9 Karten pro Blatt im Spielkartenformat 63 × 88 mm; an den gestrichelten Linien schneiden.
- Auf jede Seite mit Vorderseiten folgt die Seite mit den passenden, gespiegelt angeordneten Rückseiten.
- Tipp: 200 g/m² Papier oder Karton, danach mit Schneidemaschine zuschneiden.

## An eine Druckerei geben

In [`dist/druck/`](dist/druck) liegen druckfertige Daten mit Beschreibung für die Druckerei ([`Druckauftrag.md`](dist/druck/Druckauftrag.md)):

- Jede Karte als eigene Seite, Vorder- und Rückseite im Wechsel
- Endformat 63 × 88 mm, Datenformat 69 × 94 mm (3 mm Beschnitt), TrimBox/BleedBox gesetzt
- CMYK, Schriften in Pfaden, keine Bilder
- Canvas als A3 quer mit 3 mm Beschnitt
- **Variante A6** (105 × 148 mm, ca. 1,7-fache Schrift) in `dist/druck/A6/`: Einzelkarten für die Druckerei und A3-Bögen mit 4 Karten und Schnittmarken für den Copyshop

Für **MakePlayingCards** (Format 4" × 6", 101,6 × 152,4 mm) erzeugt `node scripts/build.mjs --mpc` je Kartenseite ein PNG mit 1272 × 1872 px (300 dpi, 1/8" Beschnitt) in `dist/druck/makeplayingcards-4x6/` (nicht im Repo, wird lokal erzeugt).

Neu erzeugen mit `node scripts/build.mjs --druck` (benötigt Playwright, Ghostscript und Python mit `pypdf`).

## Inhalte ändern

Alle Texte liegen als JSON in [`data/`](data):

```
data/
  deck.json                 Themen, Kategorien, Farben
  cards/t1-wahrnehmen.json  Karten für Thema 1
  cards/t2-analysieren.json Karten für Thema 2
  cards/t3-erschaffen.json  Karten für Thema 3
  meta.json                 Aufwand, Datenbedarf, KI-Typ, Ethik-Verweise je Karte
  ethics.json               Ethik-Karten und Dimensionen
```

Danach neu erzeugen:

```bash
npm install          # einmalig, für PDF-Erzeugung (Playwright)
npm run build        # HTML + Katalog
npm run check        # prüft, ob Text auf allen Karten Platz hat
npm run pdf          # zusätzlich PDFs
npm run druck        # Druckerei-Daten in dist/druck/
```

Die Inhalte sind eigenständig formuliert und lehnen sich nur in der Struktur (Themen, Kategorien, Vorder-/Rückseite) an das AI-Design-Sprint-Vorgehen an.

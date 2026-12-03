# AI Design Sprint: Kartendecks

Zwei druckfertige Kartendecks auf Deutsch für Workshops nach dem AI-Design-Sprint-Vorgehen.

| Deck | Inhalt | Druckdatei |
|---|---|---|
| **KI-Fähigkeitskarten** | 93 Karten, 3 Themen, 12 Kategorien | [`dist/ki-faehigkeitskarten.pdf`](dist/ki-faehigkeitskarten.pdf) |
| **Ethik-Karten** (Ethical Risk Mitigation) | 24 Karten, 6 Dimensionen | [`dist/ethik-karten.pdf`](dist/ethik-karten.pdf) |

Den gesamten Text zum Lesen und Durchsuchen gibt es im [Katalog](docs/katalog.md).

## KI-Fähigkeitskarten

Jede Karte beschreibt eine zeitlose **Fähigkeit** von KI, kein bestimmtes Produkt oder Tool.

- **Vorderseite:** Name der Fähigkeit und eine kurze Erklärung in einfacher Sprache, ohne technisches Vorwissen.
- **Rückseite:** Drei konkrete Anwendungsfälle aus dem Unternehmensalltag.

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

- **Vorderseite:** Risiko, Leitfrage für das Team und kurze Erklärung.
- **Rückseite:** Warnsignale und konkrete Gegenmaßnahmen.

Dimensionen: Fairness und Diskriminierung · Transparenz und Erklärbarkeit · Datenschutz und Sicherheit · Menschliche Kontrolle und Verantwortung · Zuverlässigkeit und Qualität · Gesellschaft, Arbeit und Umwelt (je 4 Karten).

**So geht's:** KI-Idee in die Mitte legen, Karte für Karte die Leitfrage beantworten und das Risiko mit einer Ampel bewerten (Grün = kein Thema, Gelb = beobachten, Rot = vor dem Start klären). Für jede rote Karte mindestens eine Gegenmaßnahme und eine verantwortliche Person festhalten.

## Drucken

- A4, Skalierung 100 % (tatsächliche Größe), **beidseitig, Bindung an der langen Kante**.
- 9 Karten pro Blatt im Spielkartenformat 63 × 88 mm; an den gestrichelten Linien schneiden.
- Auf jede Seite mit Vorderseiten folgt die Seite mit den passenden, gespiegelt angeordneten Rückseiten.
- Tipp: 200 g/m² Papier oder Karton, danach mit Schneidemaschine zuschneiden.

## Inhalte ändern

Alle Texte liegen als JSON in [`data/`](data):

```
data/
  deck.json                 Themen, Kategorien, Farben
  cards/t1-wahrnehmen.json  Karten für Thema 1
  cards/t2-analysieren.json Karten für Thema 2
  cards/t3-erschaffen.json  Karten für Thema 3
  ethics.json               Ethik-Karten
```

Danach neu erzeugen:

```bash
npm install          # einmalig, für PDF-Erzeugung (Playwright)
npm run build        # HTML + Katalog
npm run check        # prüft, ob Text auf allen Karten Platz hat
npm run pdf          # zusätzlich PDFs
```

Die Inhalte sind eigenständig formuliert und lehnen sich nur in der Struktur (Themen, Kategorien, Vorder-/Rückseite) an das AI-Design-Sprint-Vorgehen an.

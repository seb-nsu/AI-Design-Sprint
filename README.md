# Ansatzpunkt KI

Ein Karten-Set auf Deutsch, mit dem Teams im eigenen Arbeitsablauf Ansatzpunkte für KI finden, auf Risiken prüfen und so festhalten, dass jemand damit weiterarbeiten kann. Für Workshops vor Ort und online, in 90 Minuten (Denkanstoß), an einem halben oder an einem ganzen Tag (Werkstatt).

Stand der Inhalte: 12/2026.

| Bestandteil | Inhalt | Zum Selbstdrucken |
|---|---|---|
| **KI-Fähigkeitskarten** | 90 Karten in 3 Themen und 12 Kategorien, dazu 18 Orientierungskarten (Titel, Anleitung, Legende, 3 Themenkarten, 12 Kategoriekarten mit Suchfrage) | [`dist/ki-faehigkeitskarten.pdf`](dist/ki-faehigkeitskarten.pdf) |
| **Ethik-Karten** | 33 Karten: Ablaufkarte, 2 Vorab-Karten, 6 Dimensionskarten, 24 Detailkarten | [`dist/ethik-karten.pdf`](dist/ethik-karten.pdf) |
| **Prozessbogen** | A3 quer: Ablauf heute und künftig, vier Schritte je Bogen, mit Feldern für Kartenkürzel | [`dist/prozessbogen.pdf`](dist/prozessbogen.pdf) |
| **Übergabe-Steckbrief** | A3 quer: Idee, Nutzen und Kosten, Machbarkeit, Rollen, Ethik-Check, Risiken, Bewertung, erster Test, Übergabe | [`dist/steckbrief.pdf`](dist/steckbrief.pdf) |
| **Moderationsleitfaden** | Ablaufpläne für drei Formate, Kernset, Online-Variante | [`docs/leitfaden.md`](docs/leitfaden.md), [`dist/leitfaden.pdf`](dist/leitfaden.pdf) |
| **Karten-Browser** | Alle Karten in einer Datei, mit Suche und Filter, für Online-Workshops | [`dist/online/karten-browser.html`](dist/online/karten-browser.html) |

Den gesamten Text zum Lesen und Durchsuchen gibt es im [Katalog](docs/katalog.md). Was sich gegenüber dem ersten Stand mit 93 Karten geändert hat, steht in [`docs/aenderungen.md`](docs/aenderungen.md), einschließlich der Zuordnung alter zu neuen Kartenkürzeln.

## So läuft ein Workshop

1. **Ablauf aufschreiben:** Das Team hält seinen heutigen Ablauf Schritt für Schritt auf dem Prozessbogen fest.
2. **Kategorien wählen:** Die zwölf Kategoriekarten tragen je eine Suchfrage. Das Team wählt die Kategorien, die zu seinen Engstellen passen.
3. **Karten zuordnen:** Passende Fähigkeitskarten werden an die Schritte gelegt, ihr Kürzel (zum Beispiel NLP-04) kommt auf den Bogen.
4. **Prüfen:** Ethik-Check in drei Schritten, rund 40 Minuten.
5. **Festhalten:** Der Steckbrief fasst die Idee zusammen, mit erstem Test und Übergabe.

Die genauen Zeiten für alle Formate stehen im [Moderationsleitfaden](docs/leitfaden.md).

## KI-Fähigkeitskarten

Jede Karte beschreibt eine **Fähigkeit** von KI, kein bestimmtes Produkt.

- **Vorderseite:** Name der Fähigkeit, kurze Erklärung ohne Vorwissen, dazu Aufwand (Sofort nutzbar, Anpassung nötig, Eigenes KI-Projekt), Daten (Keine eigenen, Eigene Beispiele, Große Bestände) und KI-Typ (Generativ oder Analytisch).
- **Rückseite:** Drei Anwendungsfälle aus dem Unternehmensalltag und unter „Ethik-Check“ die Ethik-Karten, die bei dieser Fähigkeit besonders wichtig sind. Jede Karte hat mindestens einen Verweis.

| Thema | Kategorie | Karten |
|---|---|---|
| **T1 · KI versteht** | CV · Bilder und Videos verstehen | 11 |
| | AUD · Sprache und Klang verstehen | 6 |
| | NLP · Texte verstehen | 8 |
| | DOK · Dokumente und Daten erfassen | 5 |
| **T2 · KI analysiert und entscheidet** | INF · Informationen finden und ordnen | 9 |
| | VOR · Vorhersagen treffen | 9 |
| | MUS · Muster und Auffälligkeiten erkennen | 6 |
| | EMP · Empfehlen und optimieren | 8 |
| **T3 · KI erschafft und handelt** | TXT · Texte erzeugen | 9 |
| | COD · Software und Daten erzeugen | 5 |
| | MED · Bilder, Audio und Video erzeugen | 7 |
| | AGT · Aufgaben selbstständig erledigen | 7 |
| | **Summe** | **90** |

Ein **Kernset** aus 38 Karten deckt alle Kategorien ab und reicht für den Denkanstoß. Die Liste steht in `data/deck.json` unter `kernset` und im Leitfaden.

## Ethik-Karten

Der Ethik-Check läuft in drei Schritten:

1. **Vorab (ca. 5 Min.):** V-1 Verbotene Praktiken (Stopp-Karte) und V-2 Urheberrecht und Nutzungsrechte. Trifft V-1 zu, wird die Idee so nicht weiterverfolgt.
2. **Grob-Check (ca. 15 Min.):** Sechs Dimensionskarten, jede mit eigenen Kriterien für Gelb und Rot: Fairness und Diskriminierung, Transparenz und Erklärbarkeit, Datenschutz und Sicherheit, Menschliche Kontrolle und Verantwortung, Zuverlässigkeit und Qualität, Gesellschaft, Arbeit und Umwelt.
3. **Detail-Check (ca. 20 Min.):** Für jede Dimension mit Gelb oder Rot die vier Detailkarten mit Warnsignalen und Gegenmaßnahmen.

Regel: Rot ohne Maßnahme und ohne zuständige Person geht nicht in die Bewertung.

Die rechtlichen Hinweise auf den Karten geben den Stand 12/2026 wieder und ersetzen keine Rechtsberatung. Eine juristische Prüfung der Karten steht noch aus.

## Drucken

Alle Karten haben das Format **A6 hoch (105 × 148 mm)**.

**Selbst drucken:** Die PDFs in `dist/` auf A4 mit Skalierung 100 %, beidseitig, Wenden an der langen Kante. Jedes Blatt einmal längs und einmal quer in der Mitte schneiden, das ergibt vier Karten. Empfohlen ist Karton mit 200 bis 300 g/m². Prozessbogen und Steckbrief auf A3 quer.

**Druckerei oder Copyshop:** In [`dist/druck/`](dist/druck) liegen die Druckdaten mit einer Beschreibung für die Druckerei ([`Druckauftrag.md`](dist/druck/Druckauftrag.md)):

- Einzelseiten je Karte mit 3 mm Beschnitt, Vorder- und Rückseite im Wechsel, TrimBox und BleedBox gesetzt
- A3-Bögen mit vier Karten und Schnittmarken für den Copyshop
- Prozessbogen und Steckbrief in A3
- CMYK, Text und Grautöne in reinem Schwarz (nur K), Schriften in Pfaden

## Online-Workshops

- [`dist/online/karten-browser.html`](dist/online/karten-browser.html) herunterladen und im Browser öffnen. Die Datei läuft ohne Internet. Suche, Filter nach Kategorie und Kernset, ein Klick dreht die Karte um.
- `node scripts/build.mjs --online` erzeugt in `dist/online/karten/` jede Kartenseite als Bild (840 × 1184 Pixel, nach Kürzel benannt) und in `dist/online/boegen/` Prozessbogen und Steckbrief als Bild für das Online-Whiteboard. Diese Bilder liegen nicht im Repository.
- Der Online-Ablauf mit Zeiten steht im Leitfaden unter „Online-Variante“.

## Daten ändern und neu bauen

Alle Texte stehen in `data/`. Die Dateien in `dist/` und `docs/katalog.md` sowie `docs/leitfaden.md` werden daraus erzeugt und nicht von Hand bearbeitet.

| Datei | Inhalt |
|---|---|
| `data/deck.json` | Name, Stand, Formate, Legende, Themen, Kategorien mit Suchfrage, Kernset |
| `data/cards/*.json` | Fähigkeitskarten je Thema: Name, Text, drei Anwendungsfälle, Aufwand, Daten, KI-Typ, Ethik-Verweise |
| `data/ethics.json` | Ablauf, Ampel, Vorab-Karten, Dimensionen mit Kriterien, Detailkarten |
| `data/leitfaden.md` | Moderationsleitfaden (Quelle) |

Die Kürzel der Fähigkeitskarten ergeben sich aus Kategorie und Reihenfolge in der Datei. Wer eine Karte einfügt oder entfernt, verschiebt die Kürzel der folgenden Karten in dieser Kategorie.

```
npm install
node scripts/build.mjs            # HTML, Katalog, Leitfaden
node scripts/build.mjs --check    # prüft, ob jeder Text auf seine Karte passt
node scripts/build.mjs --pdf      # PDFs zum Selbstdrucken
node scripts/build.mjs --druck    # Druckdaten (benötigt Ghostscript und Python mit pypdf)
node scripts/build.mjs --online   # Einzelbilder für Online-Whiteboards
```

Das Bauskript bricht ab, wenn ein Text nicht auf seine Karte passt, eine Fähigkeitskarte keinen Ethik-Verweis hat oder ein Verweis ins Leere zeigt.

PDF/X-3 mit dem Farbprofil der Druckerei: `DRUCK_ICC=/pfad/zum/profil.icc node scripts/build.mjs --druck`. Ohne diese Angabe entstehen CMYK-PDFs ohne eingebettetes Ausgabeprofil.

## Noch offen

- Pilot-Workshop mit Copyshop-Ausdrucken vor dem Auflagendruck
- Juristische Gegenprüfung der Rechtsaussagen auf den Karten
- Markenrecherche für den Namen im Register
- Preflight und Probedruck in der Druckerei

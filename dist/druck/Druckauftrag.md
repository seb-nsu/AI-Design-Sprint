# Druckauftrag: Ansatzpunkt KI

> Automatisch erzeugt mit `node scripts/build.mjs --druck`. Stand der Inhalte: 12/2026.

Ein Kartenformat, zwei Kartendateien, zwei Arbeitsbögen. Alle Karten haben das Endformat **A6 hoch, 105 × 148 mm**.

## 1. Karten für die Druckerei (Einzelseiten mit Beschnitt)

| Datei | Inhalt | Seiten |
|---|---|---|
| `ki-faehigkeitskarten_A6_druck.pdf` | 108 Karten: 18 Orientierungskarten und 90 Fähigkeitskarten | 216 |
| `ethik-karten_A6_druck.pdf` | 33 Karten: 1 Ablaufkarte, 2 Vorab-Karten, 6 Dimensionskarten, 24 Detailkarten | 66 |

- Reihenfolge: Seite 1 = Vorderseite Karte 1, Seite 2 = Rückseite Karte 1, Seite 3 = Vorderseite Karte 2 und so weiter. Kein Spiegeln nötig.
- Endformat 105 × 148 mm, Datenformat 111 × 154 mm (3 mm Beschnitt rundum). TrimBox und BleedBox sind gesetzt.
- Druck 4/4-farbig. Jede Karte ist ein eigenes Motiv: zusammen 141 Sorten.
- Bei Online-Druckereien läuft das meist als „Postkarte A6“ oder „Karteikarte“ mit vielen Sorten.

## 2. Karten für den Copyshop (A3-Bögen mit Schnittmarken)

| Datei | Inhalt | Bögen |
|---|---|---|
| `ki-faehigkeitskarten_A6_A3-boegen_copyshop.pdf` | 4 Karten je Bogen A3 hochkant, Vorder- und Rückseite im Wechsel | 27 |
| `ethik-karten_A6_A3-boegen_copyshop.pdf` | wie oben | 9 |

A3, beidseitig, **Wenden an der langen Kante**, Skalierung 100 %, Karton 300 bis 350 g/m² matt. An den Schnittmarken schneiden. Zwischen zwei Karten liegen 6 mm Beschnitt, die wegfallen.

## 3. Arbeitsbögen

| Datei | Inhalt | Format |
|---|---|---|
| `prozessbogen_A3_druck.pdf` | Prozessbogen, vier Schritte je Bogen | A3 quer, 420 × 297 mm, ohne Beschnitt (weißer Rand) |
| `steckbrief_A3_druck.pdf` | Übergabe-Steckbrief | A3 quer, 420 × 297 mm, ohne Beschnitt (weißer Rand) |

Druck 4/0-farbig auf 120 bis 170 g/m² Papier matt, gut beschreibbar. Je Team zwei Prozessbögen und ein Steckbrief.

## Technische Angaben

- Farbraum: CMYK.
- Schwarz: Text, Linien und graue Flächen sind reines Schwarz (nur K), kein Vierfarb-Schwarz.
- Kein PDF/X und kein eingebettetes Ausgabeprofil. Die Umrechnung nach CMYK erfolgte mit der Standardumrechnung von Ghostscript. Bitte mit dem Hausprofil prüfen; kräftiges Blau und Violett können gedämpfter wirken als am Bildschirm.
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

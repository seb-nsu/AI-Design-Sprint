# Ansatzpunkt KI: Katalog aller Karten

> Automatisch erzeugt aus `data/` mit `node scripts/build.mjs`. Bitte nicht von Hand bearbeiten. Stand 12/2026.

90 Fähigkeitskarten in 3 Themen und 12 Kategorien, 18 Orientierungskarten, 33 Ethik-Karten. Karten des Kernsets sind mit ◆ markiert.

## T1 · KI versteht

KI erfasst, was in Bildern, Tönen, Texten und Dokumenten steckt, fasst es zusammen und macht es nutzbar.

**Einstiegsfrage:** Wo steckt bei euch Wissen in Bildern, Aufnahmen, Texten oder Dokumenten, das heute jemand von Hand herausholt?

### CV · Bilder und Videos verstehen (Computer Vision), 11 Karten

KI erkennt, was auf Fotos und in Videos zu sehen ist: Dinge, Schrift, Mängel, Bewegungen und Räume.

**Suchfrage:** Wo schaut bei euch jemand auf Bilder, Kameras oder Bauteile, um etwas zu prüfen, zu zählen oder zu finden?

#### CV-01 Objekte erkennen ◆

Die KI findet in einem Bild oder Video bestimmte Dinge, etwa Personen, Fahrzeuge oder Produkte, und markiert, wo sie sich befinden.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Regalkontrolle im Handel:** Kameras melden leere Regalplätze, bevor die Kundschaft vor einer Lücke steht.
2. **Sicherheit auf der Baustelle:** Die KI erkennt, ob Personen im Gefahrenbereich einen Helm tragen.
3. **Inventur im Lager:** Eine Drohne zählt Paletten in Hochregalen, statt dass jemand mit der Liste durchgeht.

Ethik-Check: DAT-4 Überwachung von Menschen

#### CV-02 Bilder einordnen

Die KI ordnet ein ganzes Bild einer Gruppe zu, zum Beispiel „Rechnung“, „Schadenfoto“ oder „Ausweis“, und vergibt auf Wunsch Schlagworte. So lassen sich große Bildmengen automatisch sortieren.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Posteingang sortieren:** Hochgeladene Fotos und Scans landen automatisch im richtigen Vorgang.
2. **Mediathek:** Fotos und Videos im Marketing bekommen Schlagworte zu Motiv und Stimmung.
3. **Schadenmeldungen vorprüfen:** Die Versicherung erkennt, ob ein Foto einen Wasser-, Glas- oder Blechschaden zeigt.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### CV-03 Qualitätsmängel sehen ◆

Die KI vergleicht Bilder von Bauteilen oder Produkten mit dem Sollzustand und entdeckt Kratzer, Risse oder Fehlstellen, oft schneller und gleichmäßiger als das menschliche Auge.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Endkontrolle in der Fertigung:** Jedes Teil wird am Band fotografiert und fehlerhafte Stücke werden ausgeschleust.
2. **Schweißnähte prüfen:** Die KI markiert verdächtige Nähte für eine genauere Prüfung.
3. **Lebensmittel sortieren:** Beschädigtes oder unreifes Obst wird vor dem Verpacken aussortiert.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### CV-04 Gesichter erkennen und vergleichen

Die KI erkennt Gesichter auf Bildern und vergleicht zwei Gesichter, um zu prüfen, ob es dieselbe Person ist. Rechtlich besonders heikel: nur mit Einwilligung und mit einem Weg ohne Gesichtserkennung.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Online-Identitätsprüfung:** Beim Kontoeröffnen wird das Selfie mit dem Ausweisfoto abgeglichen.
2. **Zutritt zu Sicherheitsbereichen:** Mitarbeitende öffnen Türen per Gesicht. Wer das nicht möchte, nutzt weiter die Karte.
3. **Fotos anonymisieren:** Gesichter in Bildern für Berichte werden automatisch unkenntlich gemacht.

Ethik-Check: V-1 Verbotene Praktiken · DAT-4 Überwachung von Menschen · KON-4 Hochrisiko-Einsatz · FAI-2 Ungleiche Fehlerquoten

#### CV-05 Text in Bildern lesen ◆

Die KI liest gedruckte und handgeschriebene Schrift aus Fotos und Scans, auch alte Schriftarten, und macht daraus durchsuchbaren Text, der sich weiterbearbeiten lässt. Fachbegriff: OCR.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Zählerstände erfassen:** Wer den Stromzähler fotografiert, muss den Wert nicht mehr eintippen.
2. **Typenschilder ablesen:** Im Service wird das Typenschild fotografiert, Modell und Seriennummer landen im Auftrag.
3. **Archive erschließen:** Handschriftliche Protokolle und jahrzehntealte Akten werden digital durchsuchbar.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### CV-06 Bewegungen und Körperhaltung erkennen

Die KI erkennt in Videos, wie sich Menschen bewegen und welche Haltung sie einnehmen, etwa ob jemand sich bückt, stürzt oder eine Bewegung falsch ausführt.

*Aufwand: Eigenes KI-Projekt · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Ergonomie am Arbeitsplatz:** Belastende Hebebewegungen im Lager werden sichtbar und können verbessert werden.
2. **Sturzerkennung in der Pflege:** Das Pflegepersonal wird alarmiert, wenn eine Person stürzt.
3. **Fitness- und Reha-Apps:** Die App gibt Hinweise, wenn eine Übung falsch ausgeführt wird.

Ethik-Check: DAT-4 Überwachung von Menschen · KON-4 Hochrisiko-Einsatz

#### CV-07 Bilder in Bereiche zerlegen

Die KI teilt ein Bild punktgenau in Bereiche auf, zum Beispiel Straße, Gebäude, Pflanzen oder Gewebe. So lassen sich Flächen genau messen. Fachbegriff: Segmentierung.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Dachflächen für Solar bewerten:** Aus Luftbildern wird die nutzbare Dachfläche berechnet.
2. **Medizinische Bildgebung:** Auffällige Bereiche in MRT-Bildern werden für das ärztliche Team vormarkiert.
3. **Landwirtschaft:** Felder werden in gesunde und gestresste Pflanzenbereiche eingeteilt.

Ethik-Check: KON-4 Hochrisiko-Einsatz · ZUV-3 Unbekannte Grenzfälle

#### CV-08 Objekte verfolgen und zählen

Die KI verfolgt Dinge oder Personen über mehrere Videobilder hinweg und kann so zählen, wie viele vorbeikommen und welchen Weg sie nehmen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Besucherströme messen:** Ein Geschäft sieht, welche Bereiche viel und welche wenig besucht werden.
2. **Verkehrsplanung:** Die Stadt zählt Fahrräder, Autos und Menschen zu Fuß an Kreuzungen.
3. **Warteschlangen steuern:** Bei langen Schlangen wird automatisch eine weitere Kasse angefordert.

Ethik-Check: DAT-4 Überwachung von Menschen

#### CV-09 Räume und Tiefe erfassen

Die KI schätzt aus Kamerabildern ab, wie weit Dinge entfernt sind, und erzeugt daraus ein räumliches Modell. So entsteht ein digitales Abbild von Räumen oder Gegenständen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Aufmaß per Smartphone:** Handwerksbetriebe vermessen Räume per Video statt mit dem Zollstock.
2. **Baufortschritt prüfen:** Die Bauleitung vergleicht den Stand auf der Baustelle mit dem Plan.
3. **Möbel virtuell platzieren:** Auf dem Handy ist zu sehen, wie das Sofa im eigenen Wohnzimmer wirkt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### CV-10 Bildinhalte beschreiben ◆

Die KI schaut sich ein Bild an und beschreibt in ganzen Sätzen, was darauf zu sehen ist. Man kann ihr auch Fragen zum Bild stellen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Barrierefreie Websites:** Für jedes Produktbild entsteht ein Alternativtext für Screenreader.
2. **Bildarchive durchsuchbar machen:** Tausende Fotos bekommen automatisch Beschreibungen und Schlagworte.
3. **Fehlermeldungen mit Foto:** Der Service versteht, was auf dem Foto eines defekten Geräts zu sehen ist.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### CV-11 Videos verstehen und durchsuchen

Die KI wertet ganze Videos aus: Sie fasst zusammen, was passiert, findet bestimmte Szenen und beantwortet Fragen zum Inhalt.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Schulungsvideos:** Aus einer Aufzeichnung entstehen Kapitel, Zusammenfassung und Stichwortliste.
2. **Montage und Wartung:** Aus einem Video vom Arbeitsablauf wird eine bebilderte Anleitung.
3. **Medienarchiv:** Die Redaktion findet in vielen Stunden Material die Stelle, an der ein Thema vorkommt.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-1 Zu viele personenbezogene Daten

### AUD · Sprache und Klang verstehen (Audio & Speech), 6 Karten

KI hört zu: Sie schreibt Gesprochenes mit, unterscheidet Stimmen, erkennt Geräusche und dolmetscht.

**Suchfrage:** Wo wird bei euch gesprochen, telefoniert oder diktiert, ohne dass es danach nutzbar ist?

#### AUD-01 Gesprochenes verschriftlichen ◆

Die KI hört Sprache und schreibt sie als Text mit, meist auch bei mehreren Personen. Starke Dialekte und Lärm senken die Qualität. Fachbegriff: Speech-to-Text.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Meeting-Protokolle:** Mit Einverständnis aller werden Besprechungen mitgeschrieben und sind danach durchsuchbar.
2. **Befunde diktieren:** Das ärztliche Team spricht den Befund, der Text erscheint direkt in der Akte.
3. **Untertitel für Videos:** Schulungsvideos bekommen automatisch Untertitel.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### AUD-02 Stimmen unterscheiden

Die KI erkennt in einer Aufnahme, wann eine andere Person spricht, und trennt die Stimmen sauber voneinander. Die Namen ordnet ein Mensch zu.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Gesprächsprotokolle zuordnen:** Im Protokoll steht, wer welche Aussage gemacht hat.
2. **Redeanteile sichtbar machen:** Ein Team sieht nach dem Workshop, wie sich die Redezeit verteilt hat.
3. **Interview-Auswertung:** Forschungsinterviews werden sauber nach Fragenden und Befragten getrennt.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten · DAT-4 Überwachung von Menschen

#### AUD-03 Stimmung in der Stimme erkennen

Die KI achtet auf Tonfall, Tempo und Lautstärke und schätzt daraus ab, ob jemand ruhig, gestresst oder verärgert klingt. Bei Beschäftigten und in der Bildung in der EU verboten, bei Kundschaft nur mit Information der Betroffenen.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Eskalationen an der Hotline:** Klingt jemand am Telefon hörbar verärgert, übernimmt eine erfahrene Person aus dem Team.
2. **Gesprächsverläufe verbessern:** Über viele Anrufe hinweg zeigt sich, welche Gesprächsphasen oft zu Frust führen.
3. **Freiwilliges Training:** Wer möchte, übt Verkaufsgespräche mit einer App. Der Arbeitgeber sieht nichts davon.

Ethik-Check: V-1 Verbotene Praktiken · DAT-4 Überwachung von Menschen · KON-4 Hochrisiko-Einsatz

#### AUD-04 Geräusche erkennen

Die KI erkennt bestimmte Geräusche wie Glasbruch, Alarme oder das Klopfen einer Maschine und kann daraus Rückschlüsse ziehen.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Maschinen abhören:** Ungewöhnliche Lagergeräusche verraten einen Schaden, bevor die Maschine ausfällt.
2. **Gebäudesicherheit:** Glasbruch oder Hilferufe lösen einen Alarm aus.
3. **Lärmmessung in Städten:** Die Stadt erkennt, ob Lärm von Verkehr, Baustellen oder Veranstaltungen stammt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### AUD-05 Sprachbefehle verstehen ◆

Die KI versteht gesprochene Anweisungen und setzt sie in Aktionen um. Man kann Geräte und Software steuern, ohne die Hände zu benutzen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Freihändig im Lager:** Beim Kommissionieren werden Entnahmen per Stimme bestätigt, die Hände bleiben frei.
2. **Service-Hotline:** Anrufende sagen ihr Anliegen, statt sich durch Tastenmenüs zu drücken.
3. **Wartung vor Ort:** Schaltpläne erscheinen per Sprachbefehl auf dem Tablet.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · FAI-4 Ausschluss durch Zugang

#### AUD-06 Live dolmetschen ◆

Die KI übersetzt Gesprochenes fast in Echtzeit in eine andere Sprache, als Text oder wieder als Sprache. Bei wichtigen Gesprächen sollte ein Mensch gegenprüfen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Internationale Meetings:** Alle Teilnehmenden lesen Untertitel in ihrer eigenen Sprache mit.
2. **Behördengespräche:** Mitarbeitende verständigen sich mit Menschen ohne gemeinsame Sprache.
3. **Kundenservice:** Ein deutsches Team betreut Anrufe aus mehreren Ländern.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

### NLP · Texte verstehen (Natural Language Processing), 8 Karten

KI liest Texte, ordnet sie ein, zieht Angaben heraus, fasst zusammen und übersetzt.

**Suchfrage:** Wo lesen bei euch Menschen viele Texte, nur um sie zu sortieren, weiterzuleiten oder das Wichtigste herauszuholen?

#### NLP-01 Texte einordnen ◆

Die KI liest einen Text, erkennt das Anliegen dahinter und ordnet ihn einem Thema zu, etwa „Reklamation“, „Kündigung“ oder „Adresse ändern“. Auf Wunsch vergibt sie auch Schlagworte.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **E-Mails verteilen:** Eingehende Mails landen direkt im zuständigen Team.
2. **Tickets priorisieren:** Dringende Störungsmeldungen werden vor allgemeinen Fragen bearbeitet.
3. **Anliegen im Chat erkennen:** Aus „Ich bin umgezogen“ wird der Ablauf „Adresse ändern“ gestartet.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### NLP-02 Stimmung und Meinung erkennen

Die KI erkennt, ob ein Text positiv, negativ oder neutral gemeint ist, und auf welchen Aspekt sich die Meinung bezieht, etwa Preis, Lieferung oder Qualität. Fachbegriff: Sentiment-Analyse.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Produktbewertungen auswerten:** Das Produktteam sieht, was an einem Artikel besonders stört.
2. **Befragungen im Unternehmen:** Freitextantworten werden nach Themen und Stimmung zusammengefasst, nie für einzelne Personen und erst ab einer Mindestgruppengröße.
3. **Markenwahrnehmung beobachten:** Die Kommunikation erkennt früh, wenn die Stimmung in sozialen Medien kippt.

Ethik-Check: DAT-4 Überwachung von Menschen · DAT-1 Zu viele personenbezogene Daten

#### NLP-03 Angaben aus Texten herausziehen ◆

Die KI findet in einem Text wichtige Angaben wie Personen, Firmen, Orte, Beträge oder Termine und legt sie strukturiert ab.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Verträge auswerten:** Laufzeiten, Kündigungsfristen und Vertragspartner werden in eine Übersicht übernommen.
2. **Bestellungen per E-Mail:** Artikel, Mengen und Liefertermin werden aus der Mail in den Auftrag übernommen.
3. **Bewerbungen sichten:** Qualifikationen und Stationen werden aus Lebensläufen in ein einheitliches Format gebracht.

Ethik-Check: KON-4 Hochrisiko-Einsatz · FAI-3 Versteckte Merkmale · FAI-1 Verzerrte Trainingsdaten

#### NLP-04 Texte zusammenfassen ◆

Die KI liest lange Texte und schreibt eine kurze Zusammenfassung mit den wichtigsten Punkten, auf Wunsch in einer bestimmten Länge oder für eine bestimmte Zielgruppe.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Berichte für die Geschäftsleitung:** Aus 40 Seiten wird eine Seite mit den Kernaussagen.
2. **Lange E-Mail-Verläufe:** Wer neu in ein Projekt kommt, erhält den bisherigen Stand in fünf Sätzen.
3. **Studien und Gutachten:** Aus einem langen Gutachten entstehen die Kernaussagen mit Seitenangabe.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-05 Texte übersetzen ◆

Die KI überträgt Texte in eine andere Sprache und achtet dabei auf Zusammenhang und Tonfall, nicht nur auf einzelne Wörter.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produkttexte für neue Märkte:** Ein Onlineshop erscheint in kurzer Zeit in mehreren Sprachen.
2. **Interne Kommunikation:** Mitteilungen erreichen alle Standorte in deren Landessprache.
3. **Technische Dokumentation:** Handbücher werden vorübersetzt und von Fachleuten nur noch geprüft.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-06 Texte vergleichen

Die KI erkennt, ob zwei Texte inhaltlich dasselbe sagen oder wo sie sich unterscheiden, auch wenn sie unterschiedlich formuliert sind.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Vertragsversionen abgleichen:** Die Rechtsabteilung sieht, welche Klauseln die Gegenseite inhaltlich verändert hat.
2. **Doppelte Tickets finden:** Mehrere Meldungen zum selben Problem werden zusammengeführt.
3. **Plagiate prüfen:** Eingereichte Texte werden mit bekannten Quellen verglichen. Den Treffer bewertet ein Mensch.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · TRA-4 Fehlende Widerspruchsmöglichkeit

#### NLP-07 Sprache vereinfachen

Die KI formuliert schwierige Texte so um, dass sie leichter zu verstehen sind, etwa ohne Fachjargon. „Leichte Sprache“ folgt festen Regeln und braucht eine Prüfung durch die Zielgruppe.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Behördenbriefe:** Bescheide werden zusätzlich in leicht verständlicher Sprache verschickt.
2. **Versicherungsbedingungen:** Versicherte erhalten eine verständliche Erklärung, was ihr Tarif abdeckt.
3. **Fachwissen für alle:** Technische Änderungen werden für Vertrieb und Service verständlich erklärt.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-08 Sensible Inhalte erkennen

Die KI findet in Texten Inhalte, die besonderen Schutz brauchen oder nicht veröffentlicht werden sollen, etwa personenbezogene Daten, Beleidigungen oder Geschäftsgeheimnisse.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Dokumente schwärzen:** Namen und Adressen werden vor der Weitergabe automatisch unkenntlich gemacht.
2. **Community moderieren:** Hasskommentare im Kundenforum werden zur Prüfung zurückgehalten.
3. **Datenabfluss verhindern:** Die KI warnt, bevor vertrauliche Inhalte nach außen gemailt werden.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-4 Fehlende Widerspruchsmöglichkeit · DAT-4 Überwachung von Menschen

### DOK · Dokumente und Daten erfassen (Document AI), 5 Karten

KI liest Formulare, Tabellen und Pläne aus, prüft Unterlagen und bringt Daten in eine einheitliche Form.

**Suchfrage:** Wo tippt bei euch jemand etwas aus Dokumenten ab oder prüft Unterlagen von Hand?

#### DOK-01 Formulare automatisch auslesen ◆

Die KI erkennt den Aufbau eines Formulars und überträgt die eingetragenen Werte in die richtigen Felder eines Systems, auch wenn jedes Formular etwas anders aussieht.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Rechnungseingang:** Rechnungsnummer, Betrag und Lieferant landen direkt in der Buchhaltung.
2. **Lieferscheine:** Wareneingänge werden ohne Abtippen gebucht.
3. **Anträge bearbeiten:** Kreditanträge werden vorab vollständig erfasst.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

#### DOK-02 Tabellen aus Dokumenten holen

Die KI erkennt Tabellen in PDFs, Scans oder Bildern und überführt sie in eine saubere Tabelle, mit der man weiterrechnen kann.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Geschäftsberichte analysieren:** Kennzahlen vieler Unternehmen werden vergleichbar gemacht.
2. **Preislisten von Lieferanten:** PDF-Preislisten fließen direkt in den Einkaufsvergleich.
3. **Laborberichte:** Messwerte aus Prüfberichten werden automatisch ausgewertet.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### DOK-03 Dokumente auf Vollständigkeit prüfen ◆

Die KI prüft, ob in einem Dokument oder einer Unterlagensammlung alles Nötige vorhanden ist, etwa Unterschriften, Pflichtangaben oder Anlagen.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Kreditunterlagen:** Fehlende Gehaltsnachweise werden sofort nachgefordert.
2. **Bauanträge:** Das Amt sieht vorab, ob alle Pläne und Nachweise vorliegen.
3. **Onboarding neuer Mitarbeitender:** Die Personalabteilung erkennt, welche Unterlagen noch fehlen.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

#### DOK-04 Daten bereinigen und vereinheitlichen ◆

Die KI erkennt Tippfehler, doppelte Einträge und uneinheitliche Schreibweisen in Datenbeständen und bringt sie in eine einheitliche Form.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundenstammdaten:** „Müller GmbH“ und „Mueller G.m.b.H.“ werden als dieselbe Firma erkannt.
2. **Artikeldaten zusammenführen:** Nach einer Firmenübernahme werden zwei Produktkataloge vereinheitlicht.
3. **Adressen korrigieren:** Fehlerhafte Lieferadressen werden vor dem Versand verbessert.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### DOK-05 Diagramme und Pläne verstehen

Die KI liest technische Zeichnungen, Grundrisse oder Diagramme und erkennt deren Bestandteile, etwa Bauteile, Maße oder Verbindungen.

*Aufwand: Eigenes KI-Projekt · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Kalkulation im Bau:** Aus dem Grundriss werden Wandflächen und Materialmengen abgeschätzt.
2. **Ersatzteile finden:** Aus einer Explosionszeichnung wird das passende Teil im Katalog gefunden.
3. **Altpläne digitalisieren:** Papierpläne von Anlagen werden in digitale Modelle überführt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · KON-1 Blindes Vertrauen in die KI

## T2 · KI analysiert und entscheidet

KI findet Informationen, erkennt Muster, schätzt ab, was kommt, und schlägt eine sinnvolle nächste Handlung vor.

**Einstiegsfrage:** Wo sucht, schätzt oder entscheidet ihr heute nach Bauchgefühl, obwohl es Daten dazu gibt?

### INF · Informationen finden und ordnen (Search & Knowledge), 9 Karten

KI findet Wissen, das im Unternehmen und im Netz verstreut ist, ordnet es und beantwortet Fragen dazu.

**Suchfrage:** Wo sucht ihr lange nach Informationen oder fragt immer dieselben Personen?

#### INF-01 Nach Bedeutung suchen ◆

Die KI findet Inhalte, die zur Frage passen, auch wenn darin ganz andere Wörter stehen. Gesucht wird nach dem Sinn, nicht nur nach exakten Begriffen. Fachbegriff: semantische Suche.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Wissensdatenbank im Service:** „Komme nicht ins Konto“ findet auch Artikel zu „Passwort zurücksetzen“.
2. **Interne Dokumentensuche:** Mitarbeitende finden Präsentationen, ohne den Dateinamen zu kennen.
3. **Patentrecherche:** Ähnliche Erfindungen werden gefunden, obwohl sie anders beschrieben sind.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### INF-02 Aus eigenem Wissen antworten ◆

Die KI durchsucht die Dokumente eines Unternehmens und formuliert daraus eine Antwort mit Quellenangabe, bei einzelnen Dokumenten mit der Textstelle. Fachbegriff: Retrieval-Augmented Generation (RAG).

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Richtlinien nachschlagen:** „Wie viele Urlaubstage stehen mir zu?“ wird auf Basis der geltenden Regelung beantwortet.
2. **Vertriebsunterstützung:** Der Außendienst erhält technische Details zu Produkten in Sekunden.
3. **Ausschreibungen prüfen:** Der Vertrieb erfährt schnell, welche Anforderungen ein Angebot erfüllen muss.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-2 Daten verlassen das Unternehmen · TRA-1 Unerkannte KI

#### INF-03 Ähnliches gruppieren

Die KI sortiert eine große Menge von Dingen in Gruppen, die sich ähneln, ohne dass vorher jemand die Gruppen festgelegt hat. Fachbegriff: Clustering.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundensegmente finden:** Das Marketing entdeckt Gruppen mit ähnlichem Kaufverhalten.
2. **Feedback bündeln:** Tausende Kommentare werden zu wenigen Kernthemen zusammengefasst.
3. **Sortiment bereinigen:** Sehr ähnliche Artikel werden sichtbar und können reduziert werden.

Ethik-Check: FAI-3 Versteckte Merkmale

#### INF-04 Wissen vernetzen

Die KI erkennt, wie Personen, Firmen, Produkte und Themen zusammenhängen, und stellt diese Verbindungen als Netz dar. Fachbegriff: Knowledge Graph.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Lieferketten durchschauen:** Der Einkauf sieht, welche Lieferanten indirekt von derselben Fabrik abhängen.
2. **Fachleute im Haus finden:** Man erfährt, wer bereits an einem ähnlichen Thema gearbeitet hat.
3. **Compliance-Prüfung:** Verflechtungen zwischen Geschäftspartnern werden sichtbar.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten · DAT-4 Überwachung von Menschen

#### INF-05 Informationsquellen beobachten

Die KI liest laufend Nachrichten, Websites oder Datenbanken mit und meldet sich, wenn etwas Relevantes auftaucht.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Wettbewerb beobachten:** Neue Produkte und Preisänderungen der Konkurrenz werden wöchentlich zusammengefasst.
2. **Gesetzesänderungen:** Die Rechtsabteilung wird informiert, wenn sich eine relevante Vorschrift ändert.
3. **Risiken bei Lieferanten:** Meldungen über Streiks oder Insolvenzen lösen einen Hinweis aus.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### INF-06 Daten in Alltagssprache abfragen ◆

Man stellt der KI eine Frage in Alltagssprache. Sie holt die passenden Zahlen aus Datenbanken und Tabellen und zeigt die verwendete Abfrage oder Formel, damit sich das Ergebnis prüfen lässt.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Generativ*

1. **Vertriebszahlen:** „Welche Region ist im letzten Quartal am stärksten gewachsen?“ wird sofort beantwortet.
2. **Controlling:** „Umsatz pro Kunde im Vorjahresvergleich“ wird zur fertigen Formel.
3. **Lagerbestände:** Das Team fragt nach Artikeln, die bald ausgehen.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

#### INF-07 Erkenntnisse aus Daten formulieren

Die KI untersucht Zahlen und Diagramme und beschreibt in Worten, was auffällt, etwa Trends, Ausreißer oder mögliche Gründe.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Monatsbericht:** Zu jedem Diagramm gibt es eine kurze Erklärung, was sich verändert hat.
2. **Kampagnenauswertung:** Das Marketing erfährt, welche Zielgruppen überdurchschnittlich reagiert haben.
3. **Betriebsdaten:** Die Produktionsleitung erhält Hinweise auf Ursachen für Ausschussspitzen.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

#### INF-08 Mehrere Formate zusammen verstehen

Die KI verarbeitet Text, Bild, Ton und Tabellen in einem Schritt und verbindet, was in den verschiedenen Formaten steckt. Fachbegriff: multimodale KI.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Schadenmeldung:** Foto, Sprachnachricht und Formular werden gemeinsam zu einem Vorgang ausgewertet.
2. **Besprechung nachbereiten:** Aufzeichnung, Folien und Chat ergeben zusammen ein Protokoll.
3. **Reklamation prüfen:** Die KI gleicht das Foto des Schadens mit Bestellung und Schriftverkehr ab.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

#### INF-09 Gründlich recherchieren ◆

Die KI durchsucht selbstständig viele Quellen, liest sie und schreibt einen gegliederten Bericht mit Quellenangaben. Das dauert Minuten statt Sekunden. Fachbegriff: Deep Research.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Marktüberblick:** Zu einem neuen Geschäftsfeld entsteht ein Bericht über Anbieter, Preise und Trends.
2. **Fördermittel finden:** Passende Programme werden mit Fristen und Bedingungen zusammengestellt.
3. **Lieferanten vorab prüfen:** Öffentliche Informationen zu einem neuen Partner liegen gebündelt vor.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

### VOR · Vorhersagen treffen (Prediction), 9 Karten

KI schätzt aus Erfahrungsdaten ab, was wahrscheinlich passiert: Nachfrage, Ausfälle, Risiken und Dauern.

**Suchfrage:** Wo plant ihr heute nach Bauchgefühl, obwohl es Daten aus der Vergangenheit gibt?

#### VOR-01 Nachfrage vorhersagen ◆

Die KI schätzt aus Vergangenheitsdaten und Einflüssen wie Wetter, Feiertagen oder Aktionen, wie viel von einem Produkt oder einer Leistung künftig gebraucht wird.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Bäckerei-Filialen:** Jede Filiale backt so viel, wie voraussichtlich verkauft wird, und wirft weniger weg.
2. **Personalplanung:** Callcenter planen Schichten passend zum erwarteten Anrufaufkommen.
3. **Energieversorgung:** Stadtwerke schätzen den Strombedarf für den nächsten Tag.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-02 Kündigungen vorhersagen

Die KI erkennt an Verhaltensmustern, wer aus der Kundschaft wahrscheinlich bald abspringt, damit man rechtzeitig handeln kann. Fachbegriff: Churn Prediction.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Abo-Dienste:** Wer zu kündigen droht, erhält vorher ein passendes Angebot.
2. **Energieversorger:** Vor Ablauf der Preisbindung meldet sich die Kundenbetreuung bei wechselbereiten Haushalten.
3. **Software als Dienst:** Firmenkunden mit sinkender Nutzung bekommen gezielte Unterstützung.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### VOR-03 Ausfälle vorhersagen ◆

Die KI wertet Sensordaten von Maschinen aus und schätzt ab, wann ein Teil voraussichtlich kaputtgeht. So kann man warten, bevor etwas ausfällt. Fachbegriff: Predictive Maintenance.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Produktionsanlagen:** Lager und Motoren werden getauscht, bevor die Linie stillsteht.
2. **Fahrzeugflotten:** Lkw kommen zur Wartung, bevor sie auf der Strecke liegen bleiben.
3. **Aufzüge und Gebäudetechnik:** Der Service fährt los, bevor jemand eine Störung meldet.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-04 Abschlusschancen schätzen

Die KI schätzt ein, wie wahrscheinlich aus einer Anfrage ein Auftrag wird, und hilft so, Zeit richtig zu verteilen. Fachbegriff: Lead Scoring.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Vertriebs-Pipeline:** Das Team konzentriert sich auf die Anfragen mit den besten Chancen.
2. **Umsatzprognose:** Die Geschäftsleitung erhält eine realistischere Quartalsvorschau.
3. **Messekontakte:** Nach der Messe ist klar, welche Kontakte zuerst angerufen werden.

Ethik-Check: FAI-3 Versteckte Merkmale

#### VOR-05 Risiken bewerten ◆

Die KI schätzt ab, wie hoch ein Risiko ist, etwa dass ein Kredit nicht zurückgezahlt wird oder ein Schaden eintritt. Die Entscheidung trifft der Mensch. Bei Krediten und Versicherungen streng geregelt.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kreditprüfung:** Klare Fälle werden vorbereitet, unklare und alle Ablehnungen prüft ein Mensch.
2. **Versicherungstarife:** Prämien werden passender zum tatsächlichen Risiko kalkuliert.
3. **Lieferantenbewertung:** Der Einkauf sieht, bei welchen Partnern Lieferprobleme drohen.

Ethik-Check: FAI-1 Verzerrte Trainingsdaten · FAI-2 Ungleiche Fehlerquoten · TRA-2 Nicht nachvollziehbare Entscheidungen · KON-4 Hochrisiko-Einsatz

#### VOR-06 Preise und Werte schätzen

Die KI schätzt, was etwas wert ist oder kosten sollte, anhand vieler Merkmale und vergleichbarer Fälle.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Immobilienbewertung:** Das Maklerbüro erhält eine erste Werteinschätzung für ein Objekt.
2. **Gebrauchtwagenankauf:** Der Handel macht in Minuten ein fundiertes Ankaufsangebot.
3. **Angebote kalkulieren:** Der Preis für eine Sonderanfertigung wird anhand ähnlicher Aufträge geschätzt.

Ethik-Check: FAI-3 Versteckte Merkmale · TRA-2 Nicht nachvollziehbare Entscheidungen

#### VOR-07 Zeiten und Dauern vorhersagen

Die KI schätzt, wie lange etwas dauern wird, etwa eine Lieferung, eine Reparatur oder die Bearbeitung eines Antrags.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Liefertermine:** Wer bestellt, erhält ein verlässliches Zeitfenster für die Zustellung.
2. **Notaufnahme:** Wartende sehen eine realistische Wartezeit.
3. **Projektsteuerung:** Verzögerungen werden erkannt, bevor ein Meilenstein platzt.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-08 Trends früh erkennen

Die KI entdeckt in Suchanfragen und sozialen Medien erste Anzeichen dafür, dass ein Thema oder Produkt bald stark gefragt sein wird.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Modehandel:** Der Einkauf bestellt Trendartikel, bevor die Nachfrage ihren Höhepunkt erreicht.
2. **Produktentwicklung:** Neue Bedürfnisse der Kundschaft fließen früh in die Planung ein.
3. **Content-Planung:** Die Redaktion greift Themen auf, die gerade an Fahrt gewinnen.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### VOR-09 Szenarien durchspielen

Die KI schätzt, was voraussichtlich passiert, wenn sich etwas ändert, etwa ein Preis, eine Werbeausgabe oder eine Lieferzeit. So lassen sich Entscheidungen vorher durchspielen. Fachbegriff: What-if-Simulation.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Preisänderungen:** Man sieht vorab, wie sich eine Preiserhöhung auf Absatz und Gewinn auswirkt.
2. **Standortplanung:** Verschiedene Lagerstandorte werden nach Kosten und Lieferzeit verglichen.
3. **Budgetverteilung:** Das Marketing testet, welcher Kanal mit mehr Budget den meisten Ertrag bringt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

### MUS · Muster und Auffälligkeiten erkennen (Pattern & Anomaly Detection), 6 Karten

KI lernt, was normal ist, und meldet, was abweicht: Betrug, Störungen, Regelverstöße und Engstellen.

**Suchfrage:** Wo fallen Fehler, Betrug oder Umwege bei euch erst auf, wenn es zu spät ist?

#### MUS-01 Betrug erkennen

Die KI erkennt Vorgänge, die typischen Betrugsmustern ähneln, zum Beispiel ungewöhnliche Zahlungen oder auffällige Schadenmeldungen, und meldet sie zur Prüfung.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kartenzahlungen:** Verdächtige Zahlungen werden in Sekunden gestoppt, die Bank fragt bei der Kundschaft nach.
2. **Versicherungsschäden:** Auffällige Schadenfälle gehen an ein spezialisiertes Team.
3. **Onlinehandel:** Bestellungen mit gestohlenen Daten werden vor dem Versand erkannt.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-4 Fehlende Widerspruchsmöglichkeit · KON-1 Blindes Vertrauen in die KI

#### MUS-02 Ungewöhnliches in Datenströmen finden ◆

Die KI lernt, wie „normal“ aussieht, und schlägt Alarm, wenn Messwerte, Zahlen oder Abläufe davon abweichen. Fachbegriff: Anomalieerkennung.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **IT-Betrieb:** Ungewöhnliche Serverlast wird gemeldet, bevor die Website ausfällt.
2. **Energieverbrauch:** Ein Gebäude mit plötzlich hohem Verbrauch deutet auf einen Defekt hin.
3. **Buchhaltung:** Ungewöhnliche Buchungen werden vor dem Monatsabschluss geprüft.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### MUS-03 Cyberangriffe erkennen

Die KI beobachtet Aktivitäten in Netzwerken und Systemen und erkennt Muster, die auf einen Angriff oder einen Einbruch hindeuten.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Phishing-Abwehr:** Gefälschte E-Mails werden erkannt, auch wenn sie täuschend echt wirken.
2. **Kontoübernahmen:** Ungewöhnliche Logins, etwa aus einem fremden Land, lösen eine Zusatzprüfung aus.
3. **Schadsoftware:** Verdächtiges Verhalten auf Rechnern wird isoliert, bevor es sich ausbreitet.

Ethik-Check: DAT-3 Angriffe auf die KI · DAT-4 Überwachung von Menschen

#### MUS-04 Einflussfaktoren finden

Die KI untersucht viele Einflussgrößen gleichzeitig und zeigt, welche am stärksten mit einem Problem zusammenhängen. Ein Zusammenhang ist noch kein Beweis für eine Ursache.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Ausschuss in der Produktion:** Man erkennt, dass Fehler vor allem bei einer bestimmten Rohstoffcharge auftreten.
2. **Reklamationen:** Häufungen bei einem Lieferanten oder Produktionstag werden sichtbar.
3. **Kündigungen:** Das Team sieht, welche Erlebnisse besonders oft vor einer Kündigung stehen.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

#### MUS-05 Abläufe sichtbar machen ◆

Die KI liest aus Systemdaten ab, wie Prozesse tatsächlich ablaufen, wo Umwege entstehen und wo es hakt. Fachbegriff: Process Mining.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Bestellprozess:** Man sieht, warum manche Bestellungen fünfmal länger brauchen als andere.
2. **Rechnungsfreigaben:** Schleifen und unnötige Freigaben werden sichtbar.
3. **Kundenreise:** Das Team erkennt, an welcher Stelle der Kauf häufig abgebrochen wird.

Ethik-Check: DAT-4 Überwachung von Menschen

#### MUS-06 Regelverstöße erkennen ◆

Die KI prüft Vorgänge, Dokumente oder Kommunikation darauf, ob gesetzliche oder interne Regeln eingehalten werden, und meldet mögliche Verstöße.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Lieferkette:** Nachweise von Lieferanten werden auf fehlende oder abgelaufene Zertifikate geprüft.
2. **Spesenabrechnungen:** Abrechnungen, die gegen die Reiserichtlinie verstoßen, werden markiert.
3. **Werbetexte:** Marketingtexte werden vor Veröffentlichung auf unzulässige Versprechen geprüft.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · TRA-2 Nicht nachvollziehbare Entscheidungen · DAT-4 Überwachung von Menschen

### EMP · Empfehlen und optimieren (Recommendation & Optimization), 8 Karten

KI schlägt vor, was als Nächstes sinnvoll ist, und plant Touren, Schichten, Bestände und Preise.

**Suchfrage:** Wo verteilt ihr knappe Mittel wie Zeit, Personal, Fahrzeuge oder Ware von Hand?

#### EMP-01 Passende Produkte empfehlen ◆

Die KI schlägt Menschen Produkte, Inhalte oder Leistungen vor, die zu ihren bisherigen Interessen und zu ähnlichen Personen passen. Sie erkennt auch, was häufig zusammen gekauft wird.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Onlineshop:** „Das könnte Ihnen auch gefallen“ zeigt passende Artikel.
2. **Bundles schnüren:** Häufig zusammen gekaufte Produkte und Services werden als Paket angeboten.
3. **B2B-Vertrieb:** Die Kundenbetreuung sieht, welches Zusatzprodukt für eine Firma sinnvoll ist.

Ethik-Check: GES-3 Täuschung und Beeinflussung

#### EMP-02 Inhalte personalisieren

Die KI stimmt Texte, Angebote oder Oberflächen auf die einzelne Person ab, etwa auf Vorwissen, Sprache oder Vorlieben.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Newsletter:** Alle erhalten die Themen in der Reihenfolge, die sie am meisten interessiert.
2. **Lernplattformen:** Lernstoff passt sich dem Tempo und den Lücken der Lernenden an.
3. **Werbeanzeigen:** Das Budget fließt automatisch in die Anzeigenvarianten, die am besten ankommen.

Ethik-Check: V-1 Verbotene Praktiken · GES-3 Täuschung und Beeinflussung · DAT-1 Zu viele personenbezogene Daten

#### EMP-03 Nächste beste Aktion vorschlagen

Die KI schlägt in einer konkreten Situation vor, was als Nächstes am sinnvollsten ist, zum Beispiel welches Angebot, welche Antwort oder welcher Schritt. Fachbegriff: Next Best Action.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundengespräch:** Während des Telefonats erscheint ein passender Lösungsvorschlag.
2. **Forderungsmanagement:** Je nach Fall wird eine Erinnerung, ein Anruf oder eine Ratenzahlung vorgeschlagen.
3. **Vertrieb:** Das CRM zeigt, welcher Kontakt heute angerufen werden sollte.

Ethik-Check: GES-3 Täuschung und Beeinflussung · FAI-3 Versteckte Merkmale

#### EMP-04 Preise dynamisch anpassen

Die KI passt Preise laufend an Nachfrage, Lagerbestand, Wettbewerb und Zeitpunkt an. Preise, die auf einzelne Personen zugeschnitten sind, müssen gekennzeichnet werden.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Hotels und Reisen:** Zimmerpreise folgen der erwarteten Auslastung.
2. **Abverkauf von Frischware:** Kurz vor Ablaufdatum wird automatisch rabattiert.
3. **Onlinehandel:** Preise reagieren auf Konkurrenzangebote innerhalb festgelegter Grenzen.

Ethik-Check: FAI-3 Versteckte Merkmale · GES-3 Täuschung und Beeinflussung · TRA-2 Nicht nachvollziehbare Entscheidungen

#### EMP-05 Routen und Touren planen ◆

Die KI berechnet die günstigste Reihenfolge und Strecke für viele Stopps und berücksichtigt dabei Zeitfenster, Verkehr und Kapazitäten.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Paketzustellung:** Weniger Kilometer und mehr Stopps je Tour.
2. **Servicetechniker:** Einsätze werden so geplant, dass Fahrzeiten sinken und Termine halten.
3. **Pflegedienste:** Touren berücksichtigen feste Uhrzeiten und Qualifikationen der Pflegekräfte.

Ethik-Check: GES-1 Auswirkungen auf Arbeitsplätze

#### EMP-06 Ressourcen und Schichten einteilen ◆

Die KI verteilt Personal, Räume, Maschinen oder Budgets so, dass möglichst viele Anforderungen und Wünsche gleichzeitig erfüllt werden.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Analytisch*

1. **Dienstpläne:** Schichten berücksichtigen Bedarf, Arbeitszeitgesetz und Wünsche der Mitarbeitenden. Der Betriebsrat ist beteiligt.
2. **Produktionsplanung:** Aufträge werden so auf Maschinen verteilt, dass Rüstzeiten sinken.
3. **Raumbelegung:** Hochschulen planen Hörsäle und Kurse ohne Überschneidungen.

Ethik-Check: GES-1 Auswirkungen auf Arbeitsplätze · KON-4 Hochrisiko-Einsatz · DAT-4 Überwachung von Menschen

#### EMP-07 Lagerbestände optimieren

Die KI berechnet, wann und wie viel nachbestellt werden sollte, damit genug vorrätig ist, ohne unnötig Kapital im Lager zu binden.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Ersatzteillager:** Selten gebrauchte, aber kritische Teile sind trotzdem verfügbar.
2. **Saisonware:** Der Einkauf sieht, wann Restbestände rechtzeitig reduziert werden sollten.
3. **Apotheken und Kliniken:** Medikamente werden rechtzeitig vor Engpässen bestellt.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### EMP-08 Komplexe Fragen durchdenken

Die KI wägt bei einer schwierigen Frage mehrere Schritte, Bedingungen und Möglichkeiten ab und legt ihren Lösungsweg offen. Fachbegriff: Reasoning-Modell.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Entscheidungsvorlage:** Für „kaufen, mieten oder leasen“ entstehen Varianten mit Annahmen, Vor- und Nachteilen.
2. **Planung mit vielen Bedingungen:** Ein Umzugsplan berücksichtigt Fristen, Abhängigkeiten und Engpässe.
3. **Fehlersuche:** Die KI grenzt Schritt für Schritt ein, warum ein Ablauf immer wieder hängt.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

## T3 · KI erschafft und handelt

KI erzeugt neue Inhalte wie Texte, Software und Medien und erledigt Aufgaben in mehreren Schritten, nach Freigabe oder selbstständig.

**Einstiegsfrage:** Wo entstehen bei euch immer wieder ähnliche Texte, Bilder oder Abläufe, die viel Zeit kosten?

### TXT · Texte erzeugen (Text Generation), 9 Karten

KI schreibt Entwürfe, formuliert um, schlägt Antworten vor und führt Gespräche im Chat.

**Suchfrage:** Wo schreibt ihr immer wieder ähnliche Texte oder beantwortet dieselben Fragen?

#### TXT-01 Texte entwerfen ◆

Die KI schreibt aus wenigen Stichpunkten einen ersten Entwurf, etwa eine E-Mail, einen Bericht oder einen Beitrag. Der Mensch prüft und verfeinert ihn.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Angebote schreiben:** Aus Notizen des Kundentermins entsteht ein Angebotsentwurf.
2. **Stellenanzeigen:** Die Personalabteilung erhält einen Entwurf, der zur Arbeitgebermarke passt.
3. **Pressemitteilungen:** Die Kommunikation startet mit einem Rohtext statt mit einem leeren Blatt.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-2 Daten verlassen das Unternehmen · TRA-1 Unerkannte KI

#### TXT-02 Texte umschreiben und anpassen

Die KI formuliert vorhandene Texte für einen anderen Zweck um, etwa kürzer, förmlicher, freundlicher oder für eine andere Zielgruppe.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Ein Inhalt, viele Kanäle:** Aus einem Blogartikel entstehen Post, Newsletter-Teaser und Kurzmeldung.
2. **Ton treffen:** Eine knappe Antwort auf eine Beschwerde wird freundlicher und klarer.
3. **Anrede und Stil vereinheitlichen:** Alte Vorlagen werden auf das neue Du und die Hausregeln umgestellt.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### TXT-03 Antworten vorschlagen ◆

Die KI liest eine eingehende Nachricht und schlägt eine passende Antwort vor, die man übernehmen, anpassen oder verwerfen kann.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Kundenservice:** Die Servicekraft erhält einen Antwortvorschlag, der Vertrag und bisherigen Verlauf berücksichtigt.
2. **Bewertungen beantworten:** Hotels antworten persönlich auf viele Online-Rezensionen.
3. **Interne Anfragen:** Wiederkehrende Fragen an Einkauf oder IT werden schneller beantwortet.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI · DAT-1 Zu viele personenbezogene Daten

#### TXT-04 Produkt- und Werbetexte erstellen

Die KI schreibt aus Produktdaten Beschreibungen, Überschriften und Werbetexte, auch in vielen Varianten zum Testen. Die Angaben zum Produkt müssen stimmen.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Onlineshop:** Tausende Artikel erhalten eigene, suchmaschinenfreundliche Beschreibungen.
2. **Anzeigenvarianten:** Das Marketing testet zehn Überschriften statt zwei.
3. **Immobilienexposés:** Aus Eckdaten und Fotos entsteht ein ansprechender Exposé-Text.

Ethik-Check: GES-3 Täuschung und Beeinflussung · TRA-1 Unerkannte KI · V-2 Urheberrecht und Nutzungsrechte

#### TXT-05 Im Dialog beraten ◆

Die KI führt ein Gespräch in natürlicher Sprache, stellt Rückfragen und hilft Schritt für Schritt weiter, rund um die Uhr. Fachbegriff: Conversational AI.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Produktberatung:** Die KI fragt nach dem Einsatzzweck und empfiehlt das passende Modell.
2. **Erste Hilfe bei IT-Problemen:** Mitarbeitende lösen einfache Probleme selbst, bevor ein Ticket entsteht.
3. **Terminbuchung:** In der Praxis lassen sich Termine per Chat vereinbaren, auch am Wochenende.

Ethik-Check: TRA-1 Unerkannte KI · ZUV-1 Erfundene Inhalte · TRA-3 Unklare Grenzen der KI · FAI-4 Ausschluss durch Zugang

#### TXT-06 Protokolle und Berichte erstellen ◆

Die KI macht aus Gesprächen, Daten oder Notizen Protokolle, Berichte oder Statusmeldungen in einem festen Format und legt sie als Entwurf vor.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Meeting-Protokoll:** Beschlüsse und Aufgaben mit Verantwortlichen stehen direkt nach dem Termin fest.
2. **Pflegedokumentation:** Pflegekräfte sprechen kurz ein, der Bericht entsteht strukturiert.
3. **Projektstatus:** Aus dem Aufgabenboard entsteht der wöchentliche Statusbericht.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-1 Zu viele personenbezogene Daten

#### TXT-07 Ideen sammeln

Die KI liefert in kurzer Zeit viele Ideen, Blickwinkel und Varianten zu einer Fragestellung, als Anstoß für das Team, nicht als fertige Lösung.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Workshops:** Das Team startet mit 30 Ideen und wählt die besten aus.
2. **Kampagnenkonzepte:** Die Agentur erhält ungewöhnliche Ansätze für eine Kampagne.
3. **Produktnamen:** Für ein neues Produkt entstehen Namensvorschläge samt Begründung.

Ethik-Check: GES-2 Fehlende Kompetenz

#### TXT-08 Lern- und Schulungsinhalte erstellen

Die KI erstellt aus vorhandenem Wissen Lernmaterial wie Erklärungen, Übungsaufgaben, Quizfragen oder Lernpfade.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Onboarding:** Aus dem Handbuch entsteht ein Einführungskurs mit Wissenstest.
2. **Produktschulungen:** Der Vertrieb erhält zu jeder neuen Funktion kurze Lerneinheiten.
3. **Prüfungsvorbereitung:** Auszubildende üben mit automatisch erstellten Testfragen.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### TXT-09 Texte prüfen und verbessern

Die KI liest Texte gegen und schlägt Verbesserungen vor: Rechtschreibung, Verständlichkeit, Stil, Einhaltung von Vorgaben oder fehlende Argumente.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Unternehmenssprache:** Texte werden auf Einhaltung der Markenrichtlinien geprüft.
2. **Verträge:** Die KI weist auf unklare Formulierungen und fehlende Klauseln hin.
3. **Förderanträge:** Der Antrag wird vor dem Einreichen auf Lücken und Widersprüche geprüft.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

### COD · Software und Daten erzeugen (Code & Data Generation), 5 Karten

KI schreibt, erklärt und prüft Programmcode, baut kleine Anwendungen und erzeugt künstliche Daten.

**Suchfrage:** Wo fehlt euch ein kleines Werkzeug, eine Auswertung oder die Zeit, alte Software zu pflegen?

#### COD-01 Code schreiben ◆

Die KI schreibt aus einer Beschreibung in Alltagssprache Programmcode. Wer ihn einsetzt, muss ihn prüfen oder prüfen lassen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Softwareentwicklung:** Wiederkehrende Bausteine entstehen in Minuten statt Stunden.
2. **Kleine Helfer:** Ein Skript benennt hunderte Dateien nach festem Muster um.
3. **Schnittstellen anbinden:** Der Code, der zwei Systeme verbindet, liegt als prüfbarer Entwurf vor.

Ethik-Check: ZUV-1 Erfundene Inhalte · GES-2 Fehlende Kompetenz · V-2 Urheberrecht und Nutzungsrechte

#### COD-02 Software verstehen und modernisieren

Die KI liest bestehenden Code, erklärt verständlich, was er tut, schreibt Dokumentation und überträgt Programme auf eine aktuelle Sprache oder Technik.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Altsysteme verstehen:** Das Team versteht alten Code, auch wenn niemand mehr da ist, der ihn geschrieben hat.
2. **Modernisierung:** Alte Großrechnerprogramme werden Stück für Stück in eine moderne Sprache überführt.
3. **Dokumentation:** Technische Doku bleibt aktuell, weil sie aus dem Code erzeugt wird.

Ethik-Check: ZUV-1 Erfundene Inhalte · ZUV-3 Unbekannte Grenzfälle · ZUV-4 Abhängigkeit vom Anbieter

#### COD-03 Software prüfen und testen

Die KI analysiert Code und Fehlermeldungen, findet wahrscheinliche Ursachen, schlägt Korrekturen vor und schreibt automatische Tests, auch für Grenzfälle.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Störungsbehebung:** Bei Fehlern im Betrieb liegt schneller eine Ursache auf dem Tisch.
2. **Code-Review:** Vor dem Zusammenführen werden typische Fehler und Sicherheitslücken markiert.
3. **Altcode absichern:** Bevor alter Code geändert wird, sichern Tests das bisherige Verhalten ab.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · ZUV-3 Unbekannte Grenzfälle

#### COD-04 Anwendungen ohne Programmieren bauen ◆

Die KI baut aus einer Beschreibung in Alltagssprache eine kleine lauffähige Anwendung, etwa ein Formular, eine Auswertung oder einen Rechner. Für den Dauerbetrieb braucht es eine fachliche Prüfung.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Fachabteilungen:** Aus der Idee für einen Urlaubsplaner wird in einer Stunde ein Werkzeug.
2. **Klickbare Entwürfe:** Die Kundschaft sieht am selben Tag, wie die Lösung aussehen könnte.
3. **Auswertungen:** Aus einer Tabelle entsteht eine Übersichtsseite mit Filtern und Diagrammen.

Ethik-Check: KON-2 Unklare Verantwortung · DAT-2 Daten verlassen das Unternehmen · ZUV-3 Unbekannte Grenzfälle

#### COD-05 Künstliche Daten erzeugen

Die KI erzeugt Daten, die echten Daten ähneln, aber keine echten Personen oder Vorgänge enthalten. Fachbegriff: synthetische Daten.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Software testen:** Erfundene, aber realistische Kundendaten schützen die echten.
2. **Seltene Fälle üben:** Für die Betrugserkennung entstehen zusätzliche Beispiele seltener Muster.
3. **Daten teilen:** Ein Dienstleister entwickelt mit künstlichen statt mit vertraulichen Daten.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten · FAI-1 Verzerrte Trainingsdaten · ZUV-3 Unbekannte Grenzfälle

### MED · Bilder, Audio und Video erzeugen (Media Generation), 7 Karten

KI erzeugt und bearbeitet Bilder, Stimmen, Videos, Musik, Layouts und Formen.

**Suchfrage:** Wo braucht ihr Bilder, Ton oder Entwürfe und wartet heute lange darauf oder verzichtet ganz?

#### MED-01 Bilder aus Text erzeugen ◆

Die KI erstellt aus einer Textbeschreibung ein neues Bild, etwa eine Illustration, ein fotorealistisches Motiv oder eine Skizze. Rechte und Kennzeichnung sind zu beachten.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Moodboards:** Das Designteam visualisiert Ideen, bevor ein Fotoshooting geplant wird.
2. **Präsentationen:** Passende Illustrationen entstehen ohne Bilddatenbank.
3. **Kampagnenentwürfe:** Mehrere Bildwelten werden vor der Produktion getestet.

Ethik-Check: TRA-1 Unerkannte KI · GES-3 Täuschung und Beeinflussung · V-2 Urheberrecht und Nutzungsrechte

#### MED-02 Bilder bearbeiten und erweitern

Die KI verändert vorhandene Bilder auf Zuruf: Hintergründe tauschen, Objekte entfernen, Bilder erweitern oder die Auflösung verbessern. Stark veränderte Fotos werden als bearbeitet gekennzeichnet.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produktfotos:** Artikel werden freigestellt und vor passende Hintergründe gesetzt.
2. **Formatanpassung:** Ein Motiv wird für Banner, Story und Plakat passend erweitert.
3. **Archivbilder:** Alte, unscharfe Fotos werden für neue Publikationen aufgewertet.

Ethik-Check: TRA-1 Unerkannte KI · GES-3 Täuschung und Beeinflussung · V-2 Urheberrecht und Nutzungsrechte

#### MED-03 Stimmen und Sprache erzeugen ◆

Die KI liest Texte mit natürlich klingender Stimme vor, in vielen Sprachen und Sprechweisen. Die Stimme einer echten Person nachzubilden, geht nur mit deren Zustimmung. Fachbegriff: Text-to-Speech.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Schulungsvideos:** Erklärvideos werden ohne Tonstudio vertont und leicht aktualisiert.
2. **Telefonansagen:** Ansagen sind schnell geändert, wenn sich Öffnungszeiten ändern.
3. **Barrierefreiheit:** Artikel und Dokumente stehen auch als Audioversion bereit.

Ethik-Check: GES-3 Täuschung und Beeinflussung · TRA-1 Unerkannte KI · V-2 Urheberrecht und Nutzungsrechte

#### MED-04 Videos erzeugen

Die KI erstellt kurze Videoclips aus Text, Bildern oder Präsentationen, bis hin zu Erklärvideos mit künstlichen Figuren.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produktvideos:** Aus Produktbildern entstehen kurze Clips für soziale Medien.
2. **Interne Kommunikation:** Die Geschäftsleitung verschickt ein Update als gekennzeichnetes KI-Video in mehreren Sprachen.
3. **Storyboards:** Werbespots werden als bewegter Entwurf getestet, bevor gedreht wird.

Ethik-Check: GES-3 Täuschung und Beeinflussung · TRA-1 Unerkannte KI · GES-4 Ressourcen- und Energieverbrauch · V-2 Urheberrecht und Nutzungsrechte

#### MED-05 Musik und Klänge erzeugen

Die KI komponiert Hintergrundmusik, Jingles oder Soundeffekte passend zu Stimmung, Länge und Einsatzzweck. Nutzungsrechte beim Anbieter prüfen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Videoproduktion:** Jedes Video erhält Musik in passender Länge.
2. **Markenklang:** Für eine Marke entstehen Varianten eines akustischen Logos.
3. **Wartemusik:** Die Hotline erhält eine eigene, zur Marke passende Warteschleife.

Ethik-Check: TRA-1 Unerkannte KI · V-2 Urheberrecht und Nutzungsrechte

#### MED-06 Designs und Layouts vorschlagen

Die KI erstellt Entwürfe für Präsentationen, Webseiten, Apps oder Drucksachen und hält sich dabei an vorgegebene Farben, Schriften und Regeln.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Präsentationen:** Aus einer Gliederung entsteht ein gestaltetes Foliendeck im Firmendesign.
2. **App-Entwürfe:** Das Produktteam testet mehrere Bildschirmentwürfe mit Nutzenden.
3. **Werbemittel:** Ein Plakatentwurf wird automatisch in viele Formate übertragen.

Ethik-Check: V-2 Urheberrecht und Nutzungsrechte · TRA-1 Unerkannte KI

#### MED-07 Bauteile und Formen entwerfen

Die KI schlägt dreidimensionale Formen vor, die vorgegebene Anforderungen erfüllen, etwa Gewicht, Stabilität oder Bauraum. Fachbegriff: Generatives Design.

*Aufwand: Eigenes KI-Projekt · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Leichtbau:** Bauteile werden mit weniger Material bei gleicher Stabilität entworfen.
2. **Produktvisualisierung:** Varianten sind in 3D zu sehen, bevor sie gefertigt werden.
3. **Formfindung:** Für ein Gehäuse entstehen Varianten, die Bauraum und Kühlung berücksichtigen.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · KON-1 Blindes Vertrauen in die KI

### AGT · Aufgaben selbstständig erledigen (AI Agents & Automation), 7 Karten

KI arbeitet Aufgaben in mehreren Schritten ab, bedient Software und verbindet Systeme, nach Freigabe oder selbstständig.

**Suchfrage:** Wo wandert bei euch eine Aufgabe durch viele Hände und Programme, obwohl jeder Schritt klar geregelt ist?

#### AGT-01 Mehrstufige Aufgaben erledigen ◆

Die KI zerlegt ein Ziel in einzelne Schritte und arbeitet sie nacheinander ab, prüft Zwischenergebnisse und passt ihr Vorgehen an. Mehrere Agenten können sich die Arbeit teilen. Fachbegriff: KI-Agent.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Content-Produktion:** Recherche, Entwurf und Faktencheck laufen als abgestimmte Kette.
2. **Reiseplanung:** Flug, Hotel und Termine werden passend zur Reiserichtlinie vorgeschlagen.
3. **Angebotsvergleich:** Die KI holt Angebote ein, vergleicht sie und bereitet eine Entscheidung vor.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-3 Angriffe auf die KI · GES-4 Ressourcen- und Energieverbrauch

#### AGT-02 Software bedienen

Die KI bedient Programme, Websites oder Formulare so, wie ein Mensch es tun würde, also klicken, tippen und navigieren, auch ohne Schnittstelle. Fachbegriff: Computer Use.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Altsysteme:** Daten werden zwischen Systemen übertragen, die nicht miteinander verbunden sind.
2. **Behördenportale:** Wiederkehrende Meldungen werden automatisch eingetragen.
3. **Softwaretests:** Neue Versionen werden durchgeklickt, wie es Menschen tun würden.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-3 Angriffe auf die KI

#### AGT-03 Werkzeuge und Systeme verknüpfen ◆

Die KI ruft selbstständig andere Systeme auf, etwa Kalender, CRM oder Datenbanken, und kombiniert deren Ergebnisse, um eine Aufgabe zu lösen.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Terminkoordination:** Freie Zeiten mehrerer Personen werden gefunden und Einladungen verschickt.
2. **Kundenanfragen:** Die KI prüft Bestellstatus, Lager und Versand in einem Schritt.
3. **Reporting:** Zahlen aus mehreren Systemen werden zu einem Bericht zusammengeführt.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-3 Angriffe auf die KI · DAT-2 Daten verlassen das Unternehmen

#### AGT-04 Vorgänge vorab bearbeiten ◆

Die KI bereitet Fälle so vor, dass ein Mensch nur noch entscheiden muss: Sie sammelt Informationen, prüft Regeln und schlägt ein Ergebnis vor.

*Aufwand: Eigenes KI-Projekt · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Schadenregulierung:** Einfache Schäden sind fertig vorbereitet, ein Mensch gibt nur noch frei.
2. **Reisekostenabrechnung:** Belege werden geprüft, zugeordnet und zur Freigabe vorgelegt.
3. **Bewerbungen:** Unterlagen werden vollständig aufbereitet, die Auswahl trifft das Team.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · KON-2 Unklare Verantwortung · KON-4 Hochrisiko-Einsatz · FAI-1 Verzerrte Trainingsdaten

#### AGT-05 Persönlich assistieren

Die KI unterstützt eine einzelne Person im Arbeitsalltag, behält Aufgaben, E-Mails und Termine im Blick und erinnert an Wichtiges.

*Aufwand: Sofort nutzbar · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Tagesbriefing:** Jeden Morgen gibt es eine Übersicht über Termine, offene Punkte und wichtige Mails.
2. **Besprechungsvorbereitung:** Vor jedem Kundentermin liegen die relevanten Infos bereit.
3. **Nachfassen:** Die KI erinnert an zugesagte Rückmeldungen und schlägt Texte dafür vor.

Ethik-Check: DAT-2 Daten verlassen das Unternehmen · DAT-3 Angriffe auf die KI · KON-3 Zu viel Autonomie

#### AGT-06 Physische Abläufe steuern

Die KI steuert Maschinen, Roboter, Fahrzeuge oder Gebäudetechnik in der realen Welt und reagiert auf das, was ihre Sensoren wahrnehmen. Manche Anwendungen lernen durch Ausprobieren dazu.

*Aufwand: Eigenes KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Intralogistik:** Fahrerlose Transportsysteme bringen Material selbstständig an die Linie.
2. **Gebäudeklima:** Heizung und Lüftung lernen, Komfort mit möglichst wenig Energie zu erreichen.
3. **Landwirtschaft:** Maschinen erkennen Unkraut und behandeln nur die betroffenen Stellen.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · KON-3 Zu viel Autonomie · KON-4 Hochrisiko-Einsatz

#### AGT-07 Gespräche in Echtzeit führen

Die KI telefoniert oder spricht in Echtzeit, versteht Rückfragen, lässt sich unterbrechen und erledigt nebenbei Aufgaben wie Buchungen. Fachbegriff: Voice Agent.

*Aufwand: Anpassung nötig · Daten: Eigene Beispiele · KI-Typ: Generativ*

1. **Terminannahme:** Die Praxis ist auch außerhalb der Sprechzeiten telefonisch erreichbar.
2. **Bestellhotline:** Stammkundschaft bestellt am Telefon nach, die KI legt den Auftrag an.
3. **Rückrufe:** Die KI fragt nach, ob ein Termin noch passt, und verschiebt ihn bei Bedarf.

Ethik-Check: TRA-1 Unerkannte KI · KON-3 Zu viel Autonomie · FAI-4 Ausschluss durch Zugang

**Legende Aufwand:** 1 = Sofort nutzbar mit einem Standard-Werkzeug; 2 = Anpassung nötig, z. B. eigenes Wissen anbinden; 3 = Eigenes KI-Projekt: Modell trainieren, tief einbinden

**Legende Daten:** 1 = Keine eigenen Daten nötig; 2 = Eigene Beispiele: Dokumente, Bilder, Aufnahmen oder Tabellen; 3 = Große Bestände aus der Vergangenheit oder Sensordaten

**Legende KI-Typ:** Generativ = Erzeugt Inhalte. Typischer Fehler: erfindet etwas. Analytisch = Erkennt, bewertet, sagt vorher, steuert. Typischer Fehler: stuft falsch ein.

Die Einstufung beschreibt einen typischen Einstieg. Je nach Unternehmen, vorhandenen Werkzeugen und Anspruch kann sie abweichen. Rechtliche Hinweise geben den Stand 12/2026 wieder und ersetzen keine Rechtsberatung.

---

# Ethik-Karten

Der Ethik-Check läuft in drei Schritten und dauert rund 40 Minuten. Vorab (ca. 5 Minuten): Das Team geht die beiden Vorab-Karten durch. Trifft die Stopp-Karte V-1 zu, wird die Idee so nicht weiterverfolgt. Grob-Check (ca. 15 Minuten): Mit den 6 Dimensionskarten bewertet das Team die Idee je Dimension mit Grün, Gelb oder Rot. Jede Dimensionskarte nennt dafür eigene Kriterien. Detail-Check (ca. 20 Minuten): Nur für Dimensionen mit Gelb oder Rot zieht das Team die 4 Detailkarten, prüft die Warnsignale und hält Gegenmaßnahmen mit einer zuständigen Person fest. Rot ohne Maßnahme und ohne zuständige Person geht nicht in die Bewertung.

## Vorab-Karten

### V-1 Verbotene Praktiken

**Leitfrage:** Fällt unsere Idee unter etwas, das die KI-Verordnung der EU verbietet?

Manche KI-Anwendungen sind in der EU verboten, egal wie gut sie gemeint sind. Trifft einer der Punkte auf der Rückseite zu, wird die Idee so nicht weiterverfolgt.

**Verboten ist unter anderem**

- Gefühle von Beschäftigten oder Lernenden erkennen.
- Menschen unterschwellig manipulieren oder Schwächen ausnutzen.
- Menschen nach ihrem Verhalten bewerten und benachteiligen.
- Gesichtsbilder massenhaft aus dem Netz sammeln.
- Aus Körpermerkmalen auf Herkunft, Religion oder Politik schließen.

**Wenn ein Punkt zutrifft**

- Stopp: Die Idee geht so nicht in die Bewertung.
- Variante ohne den verbotenen Teil suchen.
- Im Zweifel rechtlich prüfen lassen.

### V-2 Urheberrecht und Nutzungsrechte

**Leitfrage:** Dürfen wir die Ergebnisse nutzen, und wem gehören sie?

Was eine KI erzeugt, ist meist nicht urheberrechtlich geschützt. Es kann aber fremde Werke, Marken oder Personen zu ähnlich nachbilden. Auch was ihr eingebt, muss euch gehören oder freigegeben sein.

**Warnsignale**

- Ergebnisse sollen im Stil einer bestimmten Person oder Marke entstehen.
- Fremde Texte, Bilder oder Code werden ungeklärt eingegeben.
- Niemand kennt die Nutzungsbedingungen des KI-Dienstes.

**Gegenmaßnahmen**

- Nutzungsbedingungen prüfen, auch für die gewerbliche Nutzung.
- Ergebnisse vor der Veröffentlichung auf Ähnlichkeit mit Bekanntem prüfen.
- Festhalten, was mit KI erstellt wurde und wer es geprüft hat.

## Grob-Check je Dimension

| Dimension | Leitfrage | Gelb, wenn … | Rot, wenn … |
|---|---|---|---|
| **FAI** Fairness und Diskriminierung | Könnte die Lösung bestimmte Menschen oder Gruppen benachteiligen oder ausschließen? | Die KI bewertet oder sortiert etwas, das Menschen betrifft. Die Daten bilden nicht alle Betroffenen gleich gut ab. | Die KI entscheidet über Zugang zu Arbeit, Geld, Bildung oder Leistungen. |
| **TRA** Transparenz und Erklärbarkeit | Verstehen Betroffene, dass KI im Spiel ist, wie sie zu Ergebnissen kommt und wie sie widersprechen können? | Kundschaft oder Mitarbeitende haben direkt mit der KI zu tun. Ergebnisse haben Folgen für Einzelne. | Betroffene erfahren nicht, dass KI im Spiel ist, oder können nicht widersprechen. |
| **DAT** Datenschutz und Sicherheit | Verarbeiten wir personenbezogene oder vertrauliche Daten, oder ließe sich die Lösung missbrauchen? | Personendaten, Bilder, Stimmen oder Geschäftsgeheimnisse sind im Spiel. Ein externer KI-Dienst wird genutzt. | Gesundheits- oder biometrische Daten werden verarbeitet, oder einzelne Menschen werden ausgewertet. |
| **KON** Menschliche Kontrolle und Verantwortung | Entscheidet oder handelt die KI bei Dingen, die Menschen spürbar betreffen oder schwer rückgängig zu machen sind? | Es geht um Arbeit, Geld, Bildung, Gesundheit oder Sicherheit. Vorschläge der KI werden meist ungeprüft übernommen. | Die KI entscheidet ohne Freigabe über Menschen oder handelt unumkehrbar. |
| **ZUV** Zuverlässigkeit und Qualität | Was passiert, wenn die KI sich irrt, mit der Zeit schlechter wird oder ausfällt? | Fehler würden Kundschaft, Geld oder Abläufe treffen. Niemand prüft die Ergebnisse regelmäßig. | Fehler gefährden Gesundheit oder Sicherheit, oder es gibt keinen Weg ohne KI. |
| **GES** Gesellschaft, Arbeit und Umwelt | Verändert die Lösung Arbeit, Fähigkeiten, Meinungsbildung oder Ressourcenverbrauch spürbar? | Aufgaben von Mitarbeitenden ändern sich stark. Die Lösung beeinflusst, was Menschen glauben oder kaufen. | Stellen fallen weg, oder die Lösung täuscht Menschen oder setzt sie unter Druck. |

Grün: Kein Kriterium trifft zu. Weiter zur nächsten Dimension. Gelb: Mindestens ein Gelb-Kriterium trifft zu. Detailkarten ziehen, im Projekt beobachten. Rot: Das Rot-Kriterium trifft zu. Detailkarten ziehen, Maßnahme und zuständige Person festlegen. **Rot ohne Maßnahme und ohne zuständige Person geht nicht in die Bewertung.**

## Detailkarten

### FAI · Fairness und Diskriminierung

#### FAI-1 Verzerrte Trainingsdaten

**Leitfrage:** Spiegeln unsere Daten alle Menschen wider, für die die KI entscheidet, oder nur einen Teil davon?

Lernt eine KI aus einseitigen oder historisch unfairen Daten, übernimmt sie diese Muster und kann sie sogar verstärken.

**Warnsignale**

- Daten stammen überwiegend aus einer Region, Altersgruppe oder Kundengruppe.
- Frühere Entscheidungen waren selbst nicht neutral.

**Gegenmaßnahmen**

- Zusammensetzung der Daten dokumentieren und Lücken benennen.
- Fehlende Gruppen gezielt ergänzen oder stärker gewichten.
- Ergebnisse vor dem Start getrennt nach Gruppen auswerten.

#### FAI-2 Ungleiche Fehlerquoten

**Leitfrage:** Macht die KI bei manchen Gruppen mehr Fehler als bei anderen?

Eine KI kann im Durchschnitt gut sein und trotzdem bei bestimmten Gruppen, etwa Frauen, Älteren oder Menschen mit Akzent, deutlich schlechter abschneiden.

**Warnsignale**

- Es wird nur eine Gesamtgenauigkeit berichtet.
- Beschwerden häufen sich bei bestimmten Kundengruppen.

**Gegenmaßnahmen**

- Fairness-Kennzahlen je Gruppe festlegen und regelmäßig messen.
- Schwellenwerte definieren, ab denen nachgebessert wird.
- Betroffene Gruppen in Tests einbeziehen.

#### FAI-3 Versteckte Merkmale

**Leitfrage:** Nutzt die KI Merkmale, die indirekt auf Herkunft, Geschlecht, Alter oder Gesundheit schließen lassen?

Auch wenn geschützte Merkmale entfernt werden, können Postleitzahl, Vorname oder Einkaufsverhalten sie verraten und so zu Benachteiligung führen. Das Allgemeine Gleichbehandlungsgesetz (AGG) verbietet auch das.

**Warnsignale**

- Merkmale wie Wohnort oder Sprache haben großen Einfluss auf das Ergebnis.
- Niemand kann erklären, warum ein Merkmal wichtig ist.

**Gegenmaßnahmen**

- Einflussreiche Merkmale darauf prüfen, ob sie für geschützte Merkmale stehen.
- Fragliche Merkmale testweise entfernen und Auswirkung messen.
- Rechtliche Einschätzung zum AGG einholen.

#### FAI-4 Ausschluss durch Zugang

**Leitfrage:** Wer kann die KI-Lösung nicht oder nur schlecht nutzen?

Digitale Angebote können Menschen ausschließen, etwa ohne Smartphone, mit Behinderung, geringer Lesekompetenz oder anderer Muttersprache. Für viele Angebote an Privatleute ist Barrierefreiheit gesetzlich Pflicht.

**Warnsignale**

- Der neue KI-Kanal ersetzt den bisherigen persönlichen Kontakt vollständig.
- Barrierefreiheit wurde nicht getestet.

**Gegenmaßnahmen**

- Einen gleichwertigen Weg ohne KI anbieten.
- Barrierefreiheit und einfache Sprache von Anfang an mitplanen.
- Mit unterschiedlichen Gruppen von Nutzenden testen.

### TRA · Transparenz und Erklärbarkeit

#### TRA-1 Unerkannte KI

**Leitfrage:** Wissen Menschen, dass sie mit einer KI sprechen oder dass ein Inhalt von einer KI stammt?

Wer nicht weiß, dass eine KI im Spiel ist, kann Aussagen nicht richtig einordnen. Die KI-Verordnung der EU schreibt für viele Fälle eine Kennzeichnung vor.

**Warnsignale**

- Der Chatbot hat einen menschlichen Namen und keinen KI-Hinweis.
- KI-erzeugte Bilder oder Texte werden ohne Hinweis veröffentlicht.

**Gegenmaßnahmen**

- KI-Einsatz klar und früh kennzeichnen.
- Erzeugte Medien technisch und sichtbar markieren.
- Jederzeit die Möglichkeit bieten, einen Menschen zu erreichen.

#### TRA-2 Nicht nachvollziehbare Entscheidungen

**Leitfrage:** Können wir einer betroffenen Person erklären, warum die KI zu diesem Ergebnis gekommen ist?

Bei Entscheidungen über Menschen, etwa Kredite, Bewerbungen oder Leistungen, müssen Gründe verständlich gemacht werden können. Betroffene haben oft ein Recht auf eine Erklärung.

**Warnsignale**

- Fachleute können Ergebnisse nicht begründen.
- Auf Nachfragen gibt es nur „Das hat die KI so entschieden“.

**Gegenmaßnahmen**

- Erklärbare Modelle bevorzugen, wo es um Menschen geht.
- Die wichtigsten Gründe je Entscheidung mitliefern.
- Musterantworten für Nachfragen vorbereiten.

#### TRA-3 Unklare Grenzen der KI

**Leitfrage:** Wissen Nutzende, wofür die KI gedacht ist und wofür nicht?

Wird eine KI außerhalb ihres Zwecks eingesetzt, steigen Fehler und Risiken. Grenzen müssen deshalb klar kommuniziert werden.

**Warnsignale**

- Es gibt keine Beschreibung des Einsatzzwecks.
- Nutzende verwenden das Werkzeug für Dinge, die nie getestet wurden.

**Gegenmaßnahmen**

- Einen kurzen Steckbrief mit Zweck, Grenzen und Datenbasis erstellen.
- Grenzen direkt in der Oberfläche anzeigen.
- Nutzung beobachten und Fehlgebrauch ansprechen.

#### TRA-4 Fehlende Widerspruchsmöglichkeit

**Leitfrage:** Wie können Betroffene ein KI-Ergebnis anfechten und korrigieren lassen?

Wer von einer KI-Entscheidung betroffen ist, braucht einen einfachen Weg, Einspruch zu erheben und eine menschliche Prüfung zu verlangen.

**Warnsignale**

- Es gibt keine Anlaufstelle für Einsprüche.
- Korrekturen fließen nicht in die Anwendung zurück.

**Gegenmaßnahmen**

- Einen klaren Widerspruchsweg mit Fristen einrichten.
- Einsprüche durch Menschen prüfen lassen.
- Berechtigte Einsprüche zur Verbesserung der KI nutzen.

### DAT · Datenschutz und Sicherheit

#### DAT-1 Zu viele personenbezogene Daten

**Leitfrage:** Brauchen wir wirklich alle Daten, die wir verwenden wollen?

Je mehr persönliche Daten verarbeitet werden, desto größer sind die Risiken bei Fehlern oder Lecks. Die DSGVO verlangt Datenminimierung und eine klare Rechtsgrundlage.

**Warnsignale**

- „Wir nehmen erst mal alles, vielleicht hilft es.“
- Unklar, auf welcher Rechtsgrundlage die Daten genutzt werden.

**Gegenmaßnahmen**

- Nur die nötigen Daten verwenden und anonymisieren oder pseudonymisieren.
- Die Datenschutzbeauftragten früh einbinden, wenn nötig mit Folgenabschätzung.
- Lösch- und Aufbewahrungsfristen festlegen.

#### DAT-2 Daten verlassen das Unternehmen

**Leitfrage:** Wohin fließen Eingaben und Dokumente, wenn wir einen externen KI-Dienst nutzen?

Bei Cloud-KI können Daten auf fremden Servern landen oder zum Training genutzt werden, wenn Verträge und Einstellungen das nicht ausschließen.

**Warnsignale**

- Mitarbeitende kopieren vertrauliche Inhalte in öffentliche KI-Tools.
- Keine vertragliche Regelung zur Datennutzung durch den Anbieter.

**Gegenmaßnahmen**

- Freigegebene Werkzeuge und klare Nutzungsregeln bereitstellen.
- Auftragsverarbeitung, Speicherort und Trainingsausschluss vertraglich regeln.
- Sensible Daten vor dem Versand automatisch filtern.

#### DAT-3 Angriffe auf die KI

**Leitfrage:** Was passiert, wenn jemand die KI gezielt austricksen will?

KI-Anwendungen lassen sich durch präparierte Eingaben, versteckte Anweisungen in Dokumenten oder manipulierte Daten zu falschem Verhalten bringen. Fachbegriff: Prompt Injection.

**Warnsignale**

- Die KI verarbeitet Inhalte aus unsicheren Quellen wie E-Mails oder Websites.
- Die KI darf Aktionen ohne Prüfung ausführen.

**Gegenmaßnahmen**

- Angriffe vor dem Start gezielt testen (Red Teaming).
- Rechte der KI auf das Nötigste beschränken.
- Kritische Aktionen nur nach Bestätigung durch einen Menschen.

#### DAT-4 Überwachung von Menschen

**Leitfrage:** Könnte die Lösung genutzt werden, um Mitarbeitende oder Kundschaft unangemessen zu überwachen?

Bild-, Sprach- oder Verhaltensanalyse lässt sich auch zur Kontrolle von Personen einsetzen. Das schadet dem Vertrauen und ist oft unzulässig. Gefühle von Beschäftigten zu erkennen, ist in der EU verboten.

**Warnsignale**

- Daten werden personenbezogen statt zusammengefasst ausgewertet.
- Betriebsrat oder Betroffene wurden nicht einbezogen.

**Gegenmaßnahmen**

- Zweck schriftlich begrenzen und Auswertungen auf Personenebene ausschließen.
- Betriebsrat und Datenschutz früh beteiligen.
- Transparent informieren, was erfasst wird und was nicht.

### KON · Menschliche Kontrolle und Verantwortung

#### KON-1 Blindes Vertrauen in die KI

**Leitfrage:** Prüfen Menschen KI-Vorschläge noch wirklich, oder klicken sie nur auf „Übernehmen“?

Wenn eine KI meistens richtig liegt, verlassen sich Menschen schnell zu sehr auf sie und übersehen Fehler. Fachbegriff: Automation Bias.

**Warnsignale**

- Die Bestätigungsquote liegt nahe 100 Prozent.
- Für die Prüfung bleibt kaum Zeit.

**Gegenmaßnahmen**

- Unsicherheit der KI sichtbar machen.
- Stichproben mit bewusst schwierigen Fällen einstreuen.
- Genug Zeit und Schulung für die Prüfung einplanen.

#### KON-2 Unklare Verantwortung

**Leitfrage:** Wer ist verantwortlich, wenn die KI einen Fehler macht?

Ohne klare Zuständigkeit schiebt man Fehler auf „die KI“. Jemand muss für Ergebnisse, Überwachung und Verbesserungen einstehen. Auch Zusagen einer KI können das Unternehmen binden.

**Warnsignale**

- Niemand ist als verantwortliche Person benannt.
- IT, Fachbereich und Anbieter verweisen aufeinander.

**Gegenmaßnahmen**

- Eine verantwortliche Person für die KI-Anwendung benennen.
- Zuständigkeiten für Betrieb, Fehler und Beschwerden festlegen.
- Entscheidungen und Änderungen dokumentieren.

#### KON-3 Zu viel Autonomie

**Leitfrage:** Darf die KI Dinge tun, die man nur schwer rückgängig machen kann?

Je selbstständiger eine KI handelt, etwa Geld überweist, Verträge kündigt oder Nachrichten versendet, desto größer ist der mögliche Schaden bei Fehlern.

**Warnsignale**

- Die KI handelt ohne Freigabe in externen Systemen.
- Es gibt keine Obergrenzen für Beträge oder Mengen.

**Gegenmaßnahmen**

- Handlungsspielraum stufenweise erweitern.
- Freigaben für folgenreiche oder unumkehrbare Schritte einbauen.
- Eine Not-Aus-Funktion und ein Protokoll aller Aktionen vorsehen.

#### KON-4 Hochrisiko-Einsatz

**Leitfrage:** Fällt unser Vorhaben in einen Bereich, den die KI-Verordnung der EU als hochriskant einstuft?

Für KI in Bereichen wie Personalauswahl, Kreditvergabe, Bildung oder kritischer Infrastruktur gelten strenge Pflichten. Was ganz verboten ist, steht auf der Vorab-Karte V-1.

**Warnsignale**

- Die KI entscheidet über Zugang zu Arbeit, Geld, Bildung oder Leistungen.
- Eine rechtliche Einordnung wurde noch nicht gemacht.

**Gegenmaßnahmen**

- Den Anwendungsfall früh rechtlich einordnen lassen.
- Pflichten wie Risikomanagement, Dokumentation und Aufsicht einplanen.
- Bei Zweifel eine weniger riskante Variante prüfen.

### ZUV · Zuverlässigkeit und Qualität

#### ZUV-1 Erfundene Inhalte

**Leitfrage:** Was passiert, wenn die KI überzeugend klingende, aber falsche oder unpassende Antworten gibt?

Generative KI kann Fakten, Quellen oder Zahlen erfinden. Fachbegriff: Halluzination. Das ist besonders gefährlich, wenn niemand nachprüft.

**Warnsignale**

- Antworten enthalten keine Quellen.
- Ergebnisse gehen ungeprüft an die Kundschaft.

**Gegenmaßnahmen**

- Antworten an geprüfte eigene Quellen binden und diese anzeigen.
- Kritische Inhalte von Fachleuten freigeben lassen.
- Die KI darf sagen „Das weiß ich nicht“.

#### ZUV-2 Nachlassende Qualität

**Leitfrage:** Woran merken wir, dass die KI mit der Zeit schlechter wird?

Die Welt ändert sich, etwa Kundenverhalten, Produkte oder Gesetze. Ein Modell, das gestern gut war, kann heute danebenliegen. Fachbegriff: Data Drift. Auch ein Modellwechsel beim Anbieter verändert Ergebnisse.

**Warnsignale**

- Die Qualität wurde nur einmal vor dem Start gemessen.
- Niemand schaut regelmäßig auf Kennzahlen.

**Gegenmaßnahmen**

- Qualitätskennzahlen laufend überwachen.
- Regelmäßig überprüfen und bei Bedarf nachtrainieren oder die Vorgaben anpassen.
- Feedback der Nutzenden systematisch sammeln.

#### ZUV-3 Unbekannte Grenzfälle

**Leitfrage:** Wie verhält sich die KI bei seltenen, ungewöhnlichen oder extremen Fällen?

KI funktioniert meist gut bei typischen Fällen. Bei seltenen Situationen, die kaum in den Trainingsdaten vorkommen, kann sie völlig falsch liegen.

**Warnsignale**

- Getestet wurde nur mit Standardfällen.
- Es gibt keinen Plan für Fälle, bei denen die KI unsicher ist.

**Gegenmaßnahmen**

- Gezielt mit Grenz- und Sonderfällen testen.
- Unsichere Fälle automatisch an Menschen weiterleiten.
- Für diese Fälle einen Weg ohne KI festlegen.

#### ZUV-4 Abhängigkeit vom Anbieter

**Leitfrage:** Was tun wir, wenn der KI-Anbieter sein Modell ändert, teurer wird oder ausfällt?

Viele Lösungen beruhen auf Modellen externer Anbieter. Änderungen dort können Qualität, Kosten und Verfügbarkeit plötzlich beeinflussen.

**Warnsignale**

- Die Lösung funktioniert nur mit einem einzigen Modell.
- Modell-Updates werden nicht vorher getestet.

**Gegenmaßnahmen**

- Eigene Testfälle aufbauen, um neue Modellversionen zu prüfen.
- Technik so gestalten, dass ein Anbieterwechsel möglich ist.
- Verfügbarkeit und Kosten vertraglich absichern und ein Notfallverfahren für Ausfälle festlegen.

### GES · Gesellschaft, Arbeit und Umwelt

#### GES-1 Auswirkungen auf Arbeitsplätze

**Leitfrage:** Wie verändert die KI die Arbeit der Menschen, die heute diese Aufgabe erledigen?

KI kann Tätigkeiten erleichtern, aber auch Rollen verändern oder wegfallen lassen. Wer früh einbezogen wird, trägt Veränderungen eher mit.

**Warnsignale**

- Betroffene erfahren erst kurz vor dem Start vom Projekt.
- Es gibt keinen Plan für Weiterbildung.

**Gegenmaßnahmen**

- Betroffene Teams und den Betriebsrat von Anfang an beteiligen.
- Weiterbildung und neue Aufgaben mitplanen.
- Offen kommunizieren, was sich ändert und was nicht.

#### GES-2 Fehlende Kompetenz

**Leitfrage:** Können die Menschen, die mit der KI arbeiten, ihre Ergebnisse einschätzen, und bleibt wichtiges Können erhalten?

Wer KI einsetzt, muss dafür sorgen, dass die Beteiligten genug davon verstehen. Das verlangt auch die KI-Verordnung der EU. Wird eine Aufgabe dauerhaft abgegeben, fehlt sonst im Notfall das Wissen, um Ergebnisse zu prüfen.

**Warnsignale**

- Niemand wurde im Umgang mit der KI geschult.
- Niemand kann ein KI-Ergebnis mehr unabhängig nachprüfen.

**Gegenmaßnahmen**

- Alle, die mit der KI arbeiten, passend zur Aufgabe schulen.
- Kernkompetenzen erhalten und regelmäßig auch ohne KI üben.
- Wissen dokumentieren, das die KI nutzt.

#### GES-3 Täuschung und Beeinflussung

**Leitfrage:** Könnte unsere Lösung Menschen täuschen, unter Druck setzen oder Falschinformationen verbreiten?

Personalisierte Ansprache und generierte Inhalte können Menschen beeinflussen, etwa durch künstliche Dringlichkeit, gefälschte Inhalte oder gezielte Ausnutzung von Schwächen.

**Warnsignale**

- Ziel ist vor allem, Klicks oder Käufe um jeden Preis zu steigern.
- Inhalte könnten mit echten Aussagen von Personen verwechselt werden.

**Gegenmaßnahmen**

- Klare Grenzen für Überzeugungstechniken festlegen.
- Keine Nachahmung echter Personen ohne Zustimmung.
- Schutzbedürftige Gruppen wie Kinder oder Menschen in Notlagen ausnehmen oder besonders schützen.

#### GES-4 Ressourcen- und Energieverbrauch

**Leitfrage:** Steht der Nutzen der KI in einem vernünftigen Verhältnis zum Verbrauch von Energie, Wasser und Hardware?

Große KI-Modelle verbrauchen viel Rechenleistung und damit Energie, Wasser für die Kühlung und Hardware. Nicht jede Aufgabe braucht das größte Modell.

**Warnsignale**

- Für einfache Aufgaben wird das größte verfügbare Modell genutzt.
- Der Verbrauch wird nicht gemessen.

**Gegenmaßnahmen**

- Das kleinste Modell wählen, das die Aufgabe gut erfüllt.
- Verbrauch je Anfrage messen oder beim Anbieter erfragen.
- Prüfen, ob eine einfachere Lösung ohne KI genügt.


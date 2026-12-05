# KI-Fähigkeitskarten

> Automatisch erzeugt aus `data/` mit `node scripts/build.mjs`. Bitte nicht von Hand bearbeiten.

93 Fähigkeitskarten in 3 Themen und 12 Kategorien.

## T1 · KI nimmt wahr

KI erfasst, was in Bildern, Tönen, Texten und Dokumenten steckt, und macht es für Maschinen nutzbar.

### CV · Bilder und Videos verstehen (Computer Vision) – 10 Karten

#### CV-01 Objekte erkennen

Die KI findet in einem Bild oder Video bestimmte Dinge, etwa Personen, Fahrzeuge oder Produkte, und markiert, wo sie sich befinden.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Regalkontrolle im Handel:** Kameras melden leere Regalplätze, bevor Kundinnen und Kunden vor einer Lücke stehen.
2. **Sicherheit auf der Baustelle:** Das System erkennt, ob Personen im Gefahrenbereich einen Helm tragen.
3. **Inventur im Lager:** Eine Drohne zählt Paletten in Hochregalen, statt dass jemand mit der Liste durchgeht.

#### CV-02 Bilder einordnen

Die KI ordnet ein ganzes Bild einer Gruppe zu, zum Beispiel „Rechnung“, „Schadenfoto“ oder „Ausweis“. So lassen sich große Bildmengen automatisch sortieren.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Posteingang sortieren:** Fotos und Scans, die Kunden hochladen, landen automatisch im richtigen Vorgang.
2. **Produktkatalog pflegen:** Neue Artikelbilder werden der passenden Warengruppe zugeordnet.
3. **Schadenmeldungen vorprüfen:** Die Versicherung erkennt, ob ein Foto einen Wasser-, Glas- oder Blechschaden zeigt.

#### CV-03 Qualitätsmängel sehen

Die KI vergleicht Bilder von Bauteilen oder Produkten mit dem Sollzustand und entdeckt Kratzer, Risse oder Fehlstellen, oft schneller und gleichmäßiger als das menschliche Auge.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Endkontrolle in der Fertigung:** Jedes Teil wird am Band fotografiert und fehlerhafte Stücke werden ausgeschleust.
2. **Schweißnähte prüfen:** Das System markiert verdächtige Nähte für eine genauere Prüfung.
3. **Lebensmittel sortieren:** Beschädigtes oder unreifes Obst wird vor dem Verpacken aussortiert.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### CV-04 Gesichter erkennen und vergleichen

Die KI erkennt, dass auf einem Bild ein Gesicht ist, und kann zwei Gesichter miteinander vergleichen, um zu prüfen, ob es dieselbe Person ist. Diese Fähigkeit ist rechtlich und ethisch besonders sensibel.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Online-Identitätsprüfung:** Beim Kontoeröffnen wird das Selfie mit dem Ausweisfoto abgeglichen.
2. **Zutritt zu Sicherheitsbereichen:** Mitarbeitende mit Einwilligung öffnen Türen ohne Karte.
3. **Fotos anonymisieren:** Gesichter in Bildern für Berichte werden automatisch unkenntlich gemacht.

Ethik-Check: DAT-4 Überwachung von Menschen · KON-4 Hochrisiko-Einsatz · FAI-2 Ungleiche Fehlerquoten

#### CV-05 Text in Bildern lesen

Die KI liest gedruckte oder handgeschriebene Schrift aus Fotos und Scans und macht daraus bearbeitbaren Text. Fachbegriff: OCR.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Zählerstände erfassen:** Kunden fotografieren ihren Stromzähler, der Wert wird automatisch übernommen.
2. **Handschriftliche Formulare:** Ausgefüllte Papieranträge werden digitalisiert, ohne abzutippen.
3. **Kennzeichen lesen:** Die Parkhausschranke öffnet sich für registrierte Fahrzeuge.

#### CV-06 Bewegungen und Körperhaltung erkennen

Die KI erkennt in Videos, wie sich Menschen bewegen und welche Haltung sie einnehmen, etwa ob jemand sich bückt, stürzt oder eine Bewegung falsch ausführt.

*Aufwand: KI-Projekt · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Ergonomie am Arbeitsplatz:** Belastende Hebebewegungen im Lager werden sichtbar und können verbessert werden.
2. **Sturzerkennung in der Pflege:** Das Pflegepersonal wird alarmiert, wenn eine Person stürzt.
3. **Fitness- und Reha-Apps:** Die App gibt Hinweise, wenn eine Übung falsch ausgeführt wird.

Ethik-Check: DAT-4 Überwachung von Menschen · KON-4 Hochrisiko-Einsatz

#### CV-07 Bilder in Bereiche zerlegen

Die KI teilt ein Bild Pixel für Pixel in Bereiche auf, zum Beispiel Straße, Gebäude, Vegetation oder Tumorgewebe. So lassen sich Flächen genau messen.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Dachflächen für Solar bewerten:** Aus Luftbildern wird die nutzbare Dachfläche berechnet.
2. **Medizinische Bildgebung:** Auffällige Bereiche in MRT-Bildern werden für die Ärztin vormarkiert.
3. **Landwirtschaft:** Felder werden in gesunde und gestresste Pflanzenbereiche eingeteilt.

#### CV-08 Objekte verfolgen und zählen

Die KI verfolgt Dinge oder Personen über mehrere Videobilder hinweg und kann so zählen, wie viele vorbeikommen und welchen Weg sie nehmen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Besucherströme messen:** Ein Geschäft sieht, welche Bereiche viel und welche wenig besucht werden.
2. **Verkehrsplanung:** Die Stadt zählt Fahrräder, Autos und Fußgänger an Kreuzungen.
3. **Warteschlangen steuern:** Bei langen Schlangen wird automatisch eine weitere Kasse angefordert.

Ethik-Check: DAT-4 Überwachung von Menschen

#### CV-09 Räume und Tiefe erfassen

Die KI schätzt aus Kamerabildern ab, wie weit Dinge entfernt sind, und erzeugt daraus ein räumliches Modell. So entsteht ein digitales Abbild von Räumen oder Gegenständen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Aufmaß per Smartphone:** Handwerksbetriebe vermessen Räume per Video statt mit dem Zollstock.
2. **Roboter im Lager:** Greifroboter erkennen, wie ein Paket liegt und wo sie es fassen können.
3. **Möbel virtuell platzieren:** Kunden sehen auf dem Handy, wie das Sofa im eigenen Wohnzimmer wirkt.

#### CV-10 Bildinhalte beschreiben

Die KI schaut sich ein Bild an und beschreibt in ganzen Sätzen, was darauf zu sehen ist. Man kann ihr auch Fragen zum Bild stellen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Barrierefreie Websites:** Für jedes Produktbild entsteht ein Alternativtext für Screenreader.
2. **Bildarchive durchsuchbar machen:** Tausende Fotos bekommen automatisch Beschreibungen und Schlagworte.
3. **Fehlermeldungen mit Foto:** Der Service versteht, was auf dem Foto eines defekten Geräts zu sehen ist.

Ethik-Check: ZUV-1 Erfundene Inhalte

### AUD · Sprache und Klang verstehen (Audio & Speech) – 6 Karten

#### AUD-01 Gesprochenes verschriftlichen

Die KI hört Sprache und schreibt sie als Text mit, auch bei mehreren Personen, Dialekten oder Hintergrundgeräuschen. Fachbegriff: Speech-to-Text.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Meeting-Protokolle:** Besprechungen werden mitgeschrieben und sind danach durchsuchbar.
2. **Arztbriefe diktieren:** Ärztinnen sprechen den Befund, der Text erscheint direkt im System.
3. **Untertitel für Videos:** Schulungsvideos bekommen automatisch Untertitel.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### AUD-02 Sprecher unterscheiden

Die KI erkennt in einer Aufnahme, wann welche Person spricht, und kann auf Wunsch eine bekannte Stimme wiedererkennen.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Gesprächsprotokolle zuordnen:** Im Protokoll steht, wer welche Aussage gemacht hat.
2. **Stimme als Login:** Kunden an der Hotline werden mit Einwilligung an der Stimme erkannt.
3. **Interview-Auswertung:** Forschungsinterviews werden sauber nach Interviewer und Befragten getrennt.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten · KON-4 Hochrisiko-Einsatz

#### AUD-03 Stimmung in der Stimme erkennen

Die KI achtet darauf, wie etwas gesagt wird, also auf Tonfall, Tempo und Lautstärke, und schätzt daraus ab, ob jemand ruhig, gestresst oder verärgert ist.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Eskalationen im Callcenter:** Bei hörbar verärgerten Anrufern wird eine erfahrene Kollegin hinzugezogen.
2. **Qualität von Gesprächen:** Teams sehen, welche Gesprächsphasen häufig zu Frust führen.
3. **Training für Verkaufsgespräche:** Die Übungs-App gibt Feedback zu Tempo und Ausdruck.

Ethik-Check: KON-4 Hochrisiko-Einsatz · DAT-4 Überwachung von Menschen

#### AUD-04 Geräusche erkennen

Die KI erkennt bestimmte Geräusche wie Glasbruch, Alarme oder das Klopfen einer Maschine und kann daraus Rückschlüsse ziehen.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Maschinen abhören:** Ungewöhnliche Lagergeräusche verraten einen Schaden, bevor die Maschine ausfällt.
2. **Gebäudesicherheit:** Glasbruch oder Hilferufe lösen einen Alarm aus.
3. **Lärmmessung in Städten:** Die Stadt erkennt, ob Lärm von Verkehr, Baustellen oder Veranstaltungen stammt.

#### AUD-05 Sprachbefehle verstehen

Die KI versteht gesprochene Anweisungen und setzt sie in Aktionen um. Man kann Geräte und Software steuern, ohne die Hände zu benutzen.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Freihändig im Lager:** Kommissionierer bestätigen Entnahmen per Stimme und haben die Hände frei.
2. **Service-Hotline:** Anrufer sagen ihr Anliegen, statt sich durch Tastenmenüs zu drücken.
3. **Wartung im Feld:** Techniker rufen Schaltpläne per Sprachbefehl auf ihr Tablet.

#### AUD-06 Live dolmetschen

Die KI übersetzt Gesprochenes fast in Echtzeit in eine andere Sprache, als Text oder wieder als Sprache.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Internationale Meetings:** Alle Teilnehmenden lesen Untertitel in ihrer eigenen Sprache mit.
2. **Behördengespräche:** Mitarbeitende verständigen sich mit Menschen ohne gemeinsame Sprache.
3. **Kundenservice:** Ein deutsches Team betreut Anrufe aus mehreren Ländern.

Ethik-Check: ZUV-1 Erfundene Inhalte

### NLP · Texte verstehen (Natural Language Processing) – 10 Karten

#### NLP-01 Texte einordnen

Die KI liest einen Text und ordnet ihn einem Thema oder einer Kategorie zu, etwa „Reklamation“, „Kündigung“ oder „Frage zur Rechnung“.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **E-Mails verteilen:** Eingehende Kundenmails landen direkt im zuständigen Team.
2. **Tickets priorisieren:** Dringende Störungsmeldungen werden vor allgemeinen Fragen bearbeitet.
3. **Spam und Betrug filtern:** Verdächtige Nachrichten werden aussortiert, bevor sie jemand öffnet.

#### NLP-02 Stimmung und Meinung erkennen

Die KI erkennt, ob ein Text positiv, negativ oder neutral gemeint ist, und auf welchen Aspekt sich die Meinung bezieht, etwa Preis, Lieferung oder Qualität.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Produktbewertungen auswerten:** Das Produktteam sieht, was Kunden an einem Artikel besonders stört.
2. **Mitarbeiterbefragungen:** Freitextantworten werden nach Themen und Stimmung zusammengefasst.
3. **Markenwahrnehmung beobachten:** Die Kommunikation erkennt früh, wenn die Stimmung in sozialen Medien kippt.

#### NLP-03 Namen, Orte und Fakten herausziehen

Die KI findet in einem Text wichtige Angaben wie Personen, Firmen, Orte, Beträge oder Termine und legt sie strukturiert ab.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Verträge auswerten:** Laufzeiten, Kündigungsfristen und Vertragspartner werden in eine Übersicht übernommen.
2. **Nachrichten beobachten:** Der Einkauf erfährt automatisch, wenn ein Lieferant in den Medien auftaucht.
3. **Bewerbungen sichten:** Qualifikationen und Stationen werden aus Lebensläufen in ein einheitliches Format gebracht.

Ethik-Check: KON-4 Hochrisiko-Einsatz · FAI-3 Versteckte Stellvertreter-Merkmale

#### NLP-04 Texte zusammenfassen

Die KI liest lange Texte und schreibt eine kurze Zusammenfassung mit den wichtigsten Punkten, auf Wunsch in einer bestimmten Länge oder für eine bestimmte Zielgruppe.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Berichte für die Geschäftsleitung:** Aus 40 Seiten wird eine Seite mit den Kernaussagen.
2. **Lange E-Mail-Verläufe:** Wer neu in ein Projekt kommt, erhält den bisherigen Stand in fünf Sätzen.
3. **Kundengespräche nachbereiten:** Nach jedem Anruf liegt eine kurze Notiz im CRM.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-05 Texte übersetzen

Die KI überträgt Texte in eine andere Sprache und achtet dabei auf Zusammenhang und Tonfall, nicht nur auf einzelne Wörter.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produkttexte für neue Märkte:** Ein Onlineshop erscheint in kurzer Zeit in mehreren Sprachen.
2. **Interne Kommunikation:** Mitteilungen erreichen alle Standorte in deren Landessprache.
3. **Technische Dokumentation:** Handbücher werden vorübersetzt und von Fachleuten nur noch geprüft.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-06 Absicht erkennen

Die KI versteht, was jemand mit einer Nachricht erreichen will, auch wenn es umständlich oder ungenau formuliert ist, zum Beispiel „Ich will meine Adresse ändern“.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Chatbots im Kundenservice:** Der Bot erkennt das Anliegen und startet direkt den passenden Ablauf.
2. **Suchanfragen im Shop:** „Etwas Warmes für den Winterurlaub“ führt zu Jacken und Mützen.
3. **Interne Helpdesks:** Anfragen an die IT werden sofort dem richtigen Prozess zugeordnet.

#### NLP-07 Fragen zu Texten beantworten

Die KI liest ein Dokument und beantwortet konkrete Fragen dazu, im besten Fall mit Hinweis auf die Textstelle, aus der die Antwort stammt.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Richtlinien nachschlagen:** Mitarbeitende fragen „Wie viele Urlaubstage habe ich?“ und erhalten die Antwort aus dem Handbuch.
2. **Ausschreibungen prüfen:** Der Vertrieb erfährt schnell, welche Anforderungen ein Angebot erfüllen muss.
3. **Produktsupport:** Kunden erhalten Antworten direkt aus der Bedienungsanleitung.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-2 Daten verlassen das Unternehmen

#### NLP-08 Texte vergleichen

Die KI erkennt, ob zwei Texte inhaltlich dasselbe sagen oder wo sie sich unterscheiden, auch wenn sie unterschiedlich formuliert sind.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Vertragsversionen abgleichen:** Die Rechtsabteilung sieht, welche Klauseln die Gegenseite inhaltlich verändert hat.
2. **Doppelte Tickets finden:** Mehrere Meldungen zum selben Problem werden zusammengeführt.
3. **Plagiate prüfen:** Eingereichte Texte werden mit bekannten Quellen verglichen.

#### NLP-09 Sprache vereinfachen

Die KI formuliert schwierige Texte so um, dass sie leichter zu verstehen sind, etwa in einfacher Sprache oder ohne Fachjargon.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Behördenbriefe:** Bescheide werden zusätzlich in leicht verständlicher Sprache verschickt.
2. **Versicherungsbedingungen:** Kunden erhalten eine verständliche Erklärung, was ihr Tarif abdeckt.
3. **Fachwissen für alle:** Technische Änderungen werden für Vertrieb und Service verständlich erklärt.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### NLP-10 Sensible Inhalte erkennen

Die KI findet in Texten Inhalte, die besonderen Schutz brauchen oder nicht veröffentlicht werden sollen, etwa personenbezogene Daten, Beleidigungen oder Geschäftsgeheimnisse.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Dokumente schwärzen:** Namen und Adressen werden vor der Weitergabe automatisch unkenntlich gemacht.
2. **Community moderieren:** Hasskommentare im Kundenforum werden zur Prüfung zurückgehalten.
3. **Datenabfluss verhindern:** Das System warnt, bevor vertrauliche Inhalte nach außen gemailt werden.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-4 Fehlende Widerspruchsmöglichkeit

### DOK · Dokumente und Daten erfassen (Document AI) – 6 Karten

#### DOK-01 Formulare automatisch auslesen

Die KI erkennt den Aufbau eines Formulars und überträgt die eingetragenen Werte in die richtigen Felder eines Systems, auch wenn jedes Formular etwas anders aussieht.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Rechnungseingang:** Rechnungsnummer, Betrag und Lieferant landen direkt in der Buchhaltung.
2. **Lieferscheine:** Wareneingänge werden ohne Abtippen gebucht.
3. **Anträge bearbeiten:** Kreditanträge werden vorab vollständig erfasst und geprüft.

#### DOK-02 Tabellen aus Dokumenten holen

Die KI erkennt Tabellen in PDFs, Scans oder Bildern und überführt sie in eine saubere Tabelle, mit der man weiterrechnen kann.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Geschäftsberichte analysieren:** Kennzahlen vieler Unternehmen werden vergleichbar gemacht.
2. **Preislisten von Lieferanten:** PDF-Preislisten fließen direkt in den Einkaufsvergleich.
3. **Laborberichte:** Messwerte aus Prüfberichten werden automatisch ausgewertet.

#### DOK-03 Dokumente auf Vollständigkeit prüfen

Die KI prüft, ob in einem Dokument oder einer Unterlagensammlung alles Nötige vorhanden ist, etwa Unterschriften, Pflichtangaben oder Anlagen.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Kreditunterlagen:** Fehlende Gehaltsnachweise werden sofort beim Kunden nachgefordert.
2. **Bauanträge:** Das Amt sieht vorab, ob alle Pläne und Nachweise vorliegen.
3. **Onboarding neuer Mitarbeitender:** Die Personalabteilung erkennt, welche Unterlagen noch fehlen.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

#### DOK-04 Daten bereinigen und vereinheitlichen

Die KI erkennt Tippfehler, doppelte Einträge und uneinheitliche Schreibweisen in Datenbeständen und bringt sie in eine einheitliche Form.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundenstammdaten:** „Müller GmbH“ und „Mueller G.m.b.H.“ werden als dieselbe Firma erkannt.
2. **Artikeldaten zusammenführen:** Nach einer Firmenübernahme werden zwei Produktkataloge vereinheitlicht.
3. **Adressen korrigieren:** Fehlerhafte Lieferadressen werden vor dem Versand verbessert.

#### DOK-05 Handschrift und alte Dokumente digitalisieren

Die KI liest auch schwer lesbare Handschriften, alte Schriftarten oder beschädigte Dokumente und macht deren Inhalt durchsuchbar.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Archive erschließen:** Jahrzehntealte Akten werden digital durchsuchbar.
2. **Notizen von Außendienst und Technik:** Handschriftliche Prüfprotokolle werden ins System übertragen.
3. **Grundbuch und Verwaltung:** Historische Einträge werden für heutige Verfahren nutzbar.

#### DOK-06 Diagramme und Pläne verstehen

Die KI liest technische Zeichnungen, Grundrisse oder Diagramme und erkennt deren Bestandteile, etwa Bauteile, Maße oder Verbindungen.

*Aufwand: KI-Projekt · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Kalkulation im Bau:** Aus dem Grundriss werden Wandflächen und Materialmengen abgeschätzt.
2. **Ersatzteile finden:** Aus einer Explosionszeichnung wird das passende Teil im Katalog gefunden.
3. **Altpläne digitalisieren:** Papierpläne von Anlagen werden in digitale Modelle überführt.

## T2 · KI analysiert und entscheidet

KI findet Informationen, erkennt Muster, schaut in die Zukunft und schlägt die beste nächste Handlung vor.

### INF · Informationen finden und ordnen (AI finds and organizes information) – 8 Karten

#### INF-01 Nach Bedeutung suchen

Die KI findet Inhalte, die zur Frage passen, auch wenn darin ganz andere Wörter stehen. Gesucht wird nach dem Sinn, nicht nur nach exakten Begriffen.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Wissensdatenbank im Service:** „Kunde kommt nicht ins Konto“ findet auch Artikel zu „Passwort zurücksetzen“.
2. **Interne Dokumentensuche:** Mitarbeitende finden Präsentationen, ohne den Dateinamen zu kennen.
3. **Patentrecherche:** Ähnliche Erfindungen werden gefunden, obwohl sie anders beschrieben sind.

#### INF-02 Antworten aus eigenem Wissen geben

Die KI durchsucht die Dokumente eines Unternehmens und formuliert daraus eine Antwort mit Quellenangabe. Fachbegriff: Retrieval-Augmented Generation (RAG).

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **HR-Assistent:** Fragen zu Reisekosten oder Elternzeit werden auf Basis der echten Richtlinien beantwortet.
2. **Vertriebsunterstützung:** Der Außendienst erhält technische Details zu Produkten in Sekunden.
3. **Einarbeitung:** Neue Mitarbeitende fragen den Assistenten statt die Kollegen.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-2 Daten verlassen das Unternehmen · TRA-1 Unerkannte KI

#### INF-03 Inhalte automatisch verschlagworten

Die KI vergibt passende Schlagworte und Kategorien für Dokumente, Bilder oder Produkte, damit man sie später schneller wiederfindet.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Digitales Archiv:** Eingescannte Dokumente erhalten Kunde, Thema und Jahr als Merkmale.
2. **Mediathek:** Fotos und Videos im Marketing werden nach Motiv und Stimmung sortiert.
3. **Produktdaten anreichern:** Shopartikel bekommen Filtermerkmale wie Material und Stil.

#### INF-04 Ähnliches gruppieren

Die KI sortiert eine große Menge von Dingen in Gruppen, die sich ähneln, ohne dass vorher jemand die Gruppen festgelegt hat. Fachbegriff: Clustering.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundensegmente finden:** Das Marketing entdeckt Kundengruppen mit ähnlichem Kaufverhalten.
2. **Feedback bündeln:** Tausende Kommentare werden zu wenigen Kernthemen zusammengefasst.
3. **Sortiment bereinigen:** Sehr ähnliche Artikel werden sichtbar und können reduziert werden.

#### INF-05 Wissen vernetzen

Die KI erkennt, wie Personen, Firmen, Produkte und Themen zusammenhängen, und stellt diese Verbindungen als Netz dar. Fachbegriff: Knowledge Graph.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Lieferketten durchschauen:** Der Einkauf sieht, welche Lieferanten indirekt von derselben Fabrik abhängen.
2. **Experten im Haus finden:** Man erfährt, wer bereits an einem ähnlichen Thema gearbeitet hat.
3. **Compliance-Prüfung:** Verflechtungen zwischen Geschäftspartnern werden sichtbar.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### INF-06 Informationsquellen beobachten

Die KI liest laufend Nachrichten, Websites oder Datenbanken mit und meldet sich, wenn etwas Relevantes auftaucht.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Wettbewerb beobachten:** Neue Produkte und Preisänderungen der Konkurrenz werden wöchentlich zusammengefasst.
2. **Gesetzesänderungen:** Die Rechtsabteilung wird informiert, wenn sich eine relevante Vorschrift ändert.
3. **Risiken bei Lieferanten:** Meldungen über Streiks oder Insolvenzen lösen einen Hinweis aus.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### INF-07 Daten in normaler Sprache abfragen

Man stellt der KI eine Frage in Alltagssprache, und sie holt die passenden Zahlen aus Datenbanken und Tabellen, ohne dass man Formeln oder Abfragesprachen kennen muss.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Generativ*

1. **Vertriebszahlen:** „Welche Region ist im letzten Quartal am stärksten gewachsen?“ wird sofort beantwortet.
2. **Controlling:** Führungskräfte prüfen Budgets selbst, ohne auf einen Bericht zu warten.
3. **Lagerbestände:** Das Team fragt nach Artikeln, die bald ausgehen.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

#### INF-08 Erkenntnisse aus Daten formulieren

Die KI untersucht Zahlen und Diagramme und beschreibt in Worten, was auffällt, etwa Trends, Ausreißer oder mögliche Gründe.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Monatsbericht:** Zu jedem Diagramm gibt es eine kurze Erklärung, was sich verändert hat.
2. **Kampagnenauswertung:** Das Marketing erfährt, welche Zielgruppen überdurchschnittlich reagiert haben.
3. **Betriebsdaten:** Die Produktionsleitung erhält Hinweise auf Ursachen für Ausschussspitzen.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

### VOR · Vorhersagen treffen (Prediction) – 9 Karten

#### VOR-01 Nachfrage vorhersagen

Die KI schätzt aus Vergangenheitsdaten und Einflüssen wie Wetter, Feiertagen oder Aktionen, wie viel von einem Produkt oder einer Leistung künftig gebraucht wird.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Bäckerei-Filialen:** Jede Filiale backt so viel, wie voraussichtlich verkauft wird, und wirft weniger weg.
2. **Personalplanung:** Callcenter planen Schichten passend zum erwarteten Anrufaufkommen.
3. **Energieversorgung:** Stadtwerke schätzen den Strombedarf für den nächsten Tag.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-02 Kündigungen vorhersagen

Die KI erkennt an Verhaltensmustern, welche Kundinnen und Kunden wahrscheinlich bald abspringen, damit man rechtzeitig handeln kann. Fachbegriff: Churn Prediction.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Abo-Dienste:** Gefährdete Abonnenten erhalten ein passendes Angebot, bevor sie kündigen.
2. **Banken:** Kundenbetreuer melden sich, wenn ein Kunde Geld zu einem anderen Institut verschiebt.
3. **Software als Dienst:** Kunden mit sinkender Nutzung bekommen gezielte Unterstützung.

Ethik-Check: DAT-1 Zu viele personenbezogene Daten

#### VOR-03 Ausfälle vorhersagen

Die KI wertet Sensordaten von Maschinen aus und schätzt ab, wann ein Teil voraussichtlich kaputtgeht. So kann man warten, bevor etwas ausfällt. Fachbegriff: Predictive Maintenance.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Produktionsanlagen:** Lager und Motoren werden getauscht, bevor die Linie stillsteht.
2. **Fahrzeugflotten:** Lkw kommen zur Wartung, bevor sie auf der Strecke liegen bleiben.
3. **Aufzüge und Gebäudetechnik:** Der Service fährt los, bevor Bewohner eine Störung melden.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-04 Wahrscheinlichkeit eines Abschlusses schätzen

Die KI schätzt ein, wie wahrscheinlich es ist, dass ein Interessent kauft oder ein Angebot angenommen wird, und hilft so, Zeit richtig zu verteilen. Fachbegriff: Lead Scoring.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Vertriebs-Pipeline:** Das Team konzentriert sich auf die Anfragen mit den besten Chancen.
2. **Umsatzprognose:** Die Geschäftsleitung erhält eine realistischere Quartalsvorschau.
3. **Angebotskalkulation:** Man sieht, ab welchem Preis die Annahmechance deutlich sinkt.

Ethik-Check: FAI-3 Versteckte Stellvertreter-Merkmale

#### VOR-05 Risiken bewerten

Die KI schätzt ab, wie hoch ein Risiko ist, etwa dass ein Kredit nicht zurückgezahlt wird oder ein Schaden eintritt. Sie gibt eine Einschätzung, die Entscheidung trifft der Mensch.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kreditprüfung:** Anträge mit geringem Risiko werden schneller bearbeitet, unklare Fälle gehen an Fachleute.
2. **Versicherungstarife:** Prämien werden passender zum tatsächlichen Risiko kalkuliert.
3. **Lieferantenbewertung:** Der Einkauf sieht, bei welchen Partnern Lieferprobleme drohen.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-2 Nicht nachvollziehbare Entscheidungen · KON-4 Hochrisiko-Einsatz

#### VOR-06 Preise und Werte schätzen

Die KI schätzt, was etwas wert ist oder kosten sollte, anhand vieler Merkmale und vergleichbarer Fälle.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Immobilienbewertung:** Makler erhalten eine erste Werteinschätzung für ein Objekt.
2. **Gebrauchtwagenankauf:** Händler machen in Minuten ein fundiertes Ankaufsangebot.
3. **Projektkalkulation:** Der Aufwand neuer Projekte wird anhand früherer Projekte geschätzt.

Ethik-Check: FAI-3 Versteckte Stellvertreter-Merkmale · TRA-2 Nicht nachvollziehbare Entscheidungen

#### VOR-07 Zeiten und Dauern vorhersagen

Die KI schätzt, wie lange etwas dauern wird, etwa eine Lieferung, eine Reparatur oder die Bearbeitung eines Antrags.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Liefertermine:** Kunden erhalten ein verlässliches Zeitfenster für ihre Zustellung.
2. **Notaufnahme:** Patienten sehen eine realistische Wartezeit.
3. **Projektsteuerung:** Verzögerungen werden erkannt, bevor ein Meilenstein platzt.

Ethik-Check: ZUV-2 Nachlassende Qualität

#### VOR-08 Trends früh erkennen

Die KI entdeckt in Suchanfragen, sozialen Medien oder Verkaufsdaten erste Anzeichen dafür, dass ein Thema oder Produkt bald stark gefragt sein wird.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Analytisch*

1. **Modehandel:** Einkäufer bestellen Trendartikel, bevor die Nachfrage ihren Höhepunkt erreicht.
2. **Produktentwicklung:** Neue Kundenbedürfnisse fließen früh in die Planung ein.
3. **Content-Planung:** Die Redaktion greift Themen auf, die gerade an Fahrt gewinnen.

#### VOR-09 Szenarien durchspielen

Die KI berechnet, was passieren würde, wenn sich etwas ändert, etwa ein Preis, eine Werbeausgabe oder eine Lieferzeit. So lassen sich Entscheidungen vorher testen. Fachbegriff: What-if-Simulation.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Preisänderungen:** Man sieht vorab, wie sich eine Preiserhöhung auf Absatz und Gewinn auswirkt.
2. **Standortplanung:** Verschiedene Lagerstandorte werden nach Kosten und Lieferzeit verglichen.
3. **Budgetverteilung:** Das Marketing testet, welcher Kanal mit mehr Budget den meisten Ertrag bringt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

### MUS · Muster und Auffälligkeiten erkennen (Pattern & Anomaly Detection) – 7 Karten

#### MUS-01 Betrug erkennen

Die KI erkennt Vorgänge, die typischen Betrugsmustern ähneln, zum Beispiel ungewöhnliche Zahlungen oder auffällige Schadenmeldungen, und meldet sie zur Prüfung.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kartenzahlungen:** Verdächtige Transaktionen werden in Sekunden gestoppt und nachgefragt.
2. **Versicherungsschäden:** Auffällige Schadenfälle gehen an spezialisierte Sachbearbeiter.
3. **Onlinehandel:** Bestellungen mit gestohlenen Daten werden vor dem Versand erkannt.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-4 Fehlende Widerspruchsmöglichkeit · KON-1 Blindes Vertrauen in die KI

#### MUS-02 Ungewöhnliches in Datenströmen finden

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

Ethik-Check: DAT-3 Manipulation der KI

#### MUS-04 Ursachen finden

Die KI untersucht viele Einflussgrößen gleichzeitig und zeigt, welche am stärksten mit einem Problem zusammenhängen. So findet man Ursachen schneller.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Ausschuss in der Produktion:** Man erkennt, dass Fehler vor allem bei einer bestimmten Rohstoffcharge auftreten.
2. **Reklamationen:** Häufungen bei einem Lieferanten oder Produktionstag werden sichtbar.
3. **Kundenabwanderung:** Das Team sieht, welche Erlebnisse besonders oft vor einer Kündigung stehen.

#### MUS-05 Verhalten und Abläufe verstehen

Die KI liest aus Systemdaten ab, wie Prozesse tatsächlich ablaufen, wo Umwege entstehen und wo es hakt. Fachbegriff: Process Mining.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Bestellprozess:** Man sieht, warum manche Bestellungen fünfmal länger brauchen als andere.
2. **Rechnungsfreigaben:** Schleifen und unnötige Freigaben werden sichtbar.
3. **Kundenreise:** Das Team erkennt, an welcher Stelle Kunden den Kauf abbrechen.

Ethik-Check: DAT-4 Überwachung von Menschen

#### MUS-06 Zusammenhänge im Warenkorb erkennen

Die KI findet heraus, welche Produkte oder Leistungen häufig gemeinsam gekauft oder genutzt werden.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Ladengestaltung:** Häufig zusammen gekaufte Artikel werden nebeneinander platziert.
2. **Bundles schnüren:** Passende Pakete aus Produkt und Service entstehen auf Datenbasis.
3. **Bestandsplanung:** Wenn ein Artikel stark beworben wird, wird auch der Zubehörbestand erhöht.

#### MUS-07 Regelverstöße erkennen

Die KI prüft Vorgänge, Dokumente oder Kommunikation darauf, ob gesetzliche oder interne Regeln eingehalten werden, und meldet mögliche Verstöße.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Geldwäscheprävention:** Auffällige Kontobewegungen werden zur Prüfung vorgelegt.
2. **Spesenabrechnungen:** Abrechnungen, die gegen die Reiserichtlinie verstoßen, werden markiert.
3. **Werbetexte:** Marketingtexte werden vor Veröffentlichung auf unzulässige Versprechen geprüft.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · TRA-2 Nicht nachvollziehbare Entscheidungen

### EMP · Empfehlen und optimieren (Recommendation & Optimization) – 8 Karten

#### EMP-01 Passende Produkte empfehlen

Die KI schlägt Menschen Produkte, Inhalte oder Leistungen vor, die zu ihren bisherigen Interessen und zu ähnlichen Personen passen.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Onlineshop:** „Das könnte Ihnen auch gefallen“ zeigt wirklich passende Artikel.
2. **Weiterbildung:** Mitarbeitende erhalten Kursvorschläge passend zu Rolle und Zielen.
3. **B2B-Vertrieb:** Kundenbetreuer sehen, welches Zusatzprodukt für einen Kunden sinnvoll ist.

Ethik-Check: GES-3 Manipulation und Fehlinformation

#### EMP-02 Inhalte personalisieren

Die KI passt Texte, Angebote oder Oberflächen an die einzelne Person an, etwa an Vorwissen, Sprache oder Vorlieben.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Newsletter:** Jede Empfängerin erhält Themen in der Reihenfolge, die sie am meisten interessiert.
2. **Lernplattformen:** Lernstoff passt sich dem Tempo und den Lücken der Lernenden an.
3. **Kundenportal:** Die Startseite zeigt die Funktionen, die jemand am häufigsten braucht.

Ethik-Check: GES-3 Manipulation und Fehlinformation · DAT-1 Zu viele personenbezogene Daten

#### EMP-03 Nächste beste Aktion vorschlagen

Die KI schlägt in einer konkreten Situation vor, was als Nächstes am sinnvollsten ist, zum Beispiel welches Angebot, welche Antwort oder welcher Schritt. Fachbegriff: Next Best Action.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Kundengespräch:** Während des Telefonats erhält die Beraterin einen passenden Lösungsvorschlag.
2. **Forderungsmanagement:** Je nach Kunde wird eine Erinnerung, ein Anruf oder eine Ratenzahlung vorgeschlagen.
3. **Vertrieb:** Das CRM zeigt, welcher Kontakt heute angerufen werden sollte.

Ethik-Check: GES-3 Manipulation und Fehlinformation

#### EMP-04 Preise dynamisch anpassen

Die KI passt Preise laufend an Nachfrage, Lagerbestand, Wettbewerb und Zeitpunkt an. Dabei gilt es, Fairness und Transparenz im Blick zu behalten.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Hotels und Reisen:** Zimmerpreise folgen der erwarteten Auslastung.
2. **Abverkauf von Frischware:** Kurz vor Ablaufdatum wird automatisch rabattiert.
3. **Onlinehandel:** Preise reagieren auf Konkurrenzangebote innerhalb festgelegter Grenzen.

Ethik-Check: FAI-2 Ungleiche Fehlerquoten · TRA-2 Nicht nachvollziehbare Entscheidungen · TRA-4 Fehlende Widerspruchsmöglichkeit

#### EMP-05 Routen und Touren planen

Die KI berechnet die günstigste Reihenfolge und Strecke für viele Stopps und berücksichtigt dabei Zeitfenster, Verkehr und Kapazitäten.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Paketzustellung:** Fahrer fahren weniger Kilometer und schaffen mehr Stopps.
2. **Servicetechniker:** Einsätze werden so geplant, dass Fahrzeiten sinken und Termine halten.
3. **Pflegedienste:** Touren berücksichtigen feste Uhrzeiten und Qualifikationen der Pflegekräfte.

#### EMP-06 Ressourcen und Schichten einteilen

Die KI verteilt Personal, Räume, Maschinen oder Budgets so, dass möglichst viele Anforderungen und Wünsche gleichzeitig erfüllt werden.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Analytisch*

1. **Dienstpläne:** Schichten berücksichtigen Bedarf, Arbeitszeitgesetze und Wünsche der Mitarbeitenden.
2. **Produktionsplanung:** Aufträge werden so auf Maschinen verteilt, dass Rüstzeiten sinken.
3. **Raumbelegung:** Hochschulen planen Hörsäle und Kurse ohne Überschneidungen.

Ethik-Check: GES-1 Auswirkungen auf Arbeitsplätze · FAI-2 Ungleiche Fehlerquoten

#### EMP-07 Lagerbestände optimieren

Die KI berechnet, wann und wie viel nachbestellt werden sollte, damit genug vorrätig ist, ohne unnötig Kapital im Lager zu binden.

*Aufwand: Anpassung nötig · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Ersatzteillager:** Selten gebrauchte, aber kritische Teile sind trotzdem verfügbar.
2. **Filialbelieferung:** Jede Filiale bekommt Ware passend zum örtlichen Absatz.
3. **Apotheken und Kliniken:** Medikamente werden rechtzeitig vor Engpässen bestellt.

#### EMP-08 Durch Ausprobieren lernen

Die KI probiert verschiedene Möglichkeiten aus, beobachtet, was gut funktioniert, und verbessert ihre Entscheidungen Schritt für Schritt. Fachbegriff: Reinforcement Learning.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Gebäudeklima:** Heizung und Lüftung lernen, Komfort mit möglichst wenig Energie zu erreichen.
2. **Werbeanzeigen:** Das Budget fließt automatisch in die Anzeigenvarianten, die am besten wirken.
3. **Robotik:** Greifroboter lernen, unterschiedlich geformte Teile sicher zu fassen.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · GES-4 Ressourcen- und Energieverbrauch

## T3 · KI erschafft und handelt

KI erzeugt neue Inhalte wie Texte, Code und Medien und erledigt Aufgaben selbstständig.

### TXT · Texte erzeugen (Text Generation) – 9 Karten

#### TXT-01 Texte entwerfen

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
2. **Tonalität im Service:** Antworten an verärgerte Kunden werden empathischer formuliert.
3. **Fachtext für Laien:** Technische Produktinformationen werden für Endkunden verständlich.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### TXT-03 Antworten vorschlagen

Die KI liest eine eingehende Nachricht und schlägt eine passende Antwort vor, die man übernehmen, anpassen oder verwerfen kann.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Kundenservice:** Die Servicekraft erhält einen fertigen Antwortvorschlag inklusive Kundendaten.
2. **Bewertungen beantworten:** Hotels antworten persönlich auf viele Online-Rezensionen.
3. **Interne Anfragen:** Wiederkehrende Fragen an Einkauf oder IT werden schneller beantwortet.

Ethik-Check: ZUV-1 Erfundene Inhalte · KON-1 Blindes Vertrauen in die KI

#### TXT-04 Produkt- und Werbetexte erstellen

Die KI schreibt aus Produktdaten verkaufsstarke Beschreibungen, Überschriften und Werbetexte, auch in vielen Varianten zum Testen.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Onlineshop:** Tausende Artikel erhalten einzigartige, suchmaschinenfreundliche Beschreibungen.
2. **Anzeigenvarianten:** Das Marketing testet zehn Überschriften statt zwei.
3. **Immobilienexposés:** Aus Eckdaten und Fotos entsteht ein ansprechender Exposé-Text.

Ethik-Check: GES-3 Manipulation und Fehlinformation · TRA-1 Unerkannte KI

#### TXT-05 Im Dialog beraten

Die KI führt ein Gespräch in natürlicher Sprache, stellt Rückfragen und hilft Schritt für Schritt weiter, rund um die Uhr. Fachbegriff: Conversational AI.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Produktberatung:** Der Assistent fragt nach dem Einsatzzweck und empfiehlt das passende Modell.
2. **Erste Hilfe bei IT-Problemen:** Mitarbeitende lösen einfache Probleme selbst, bevor ein Ticket entsteht.
3. **Terminbuchung:** Patienten vereinbaren im Chat einen Termin, auch am Wochenende.

Ethik-Check: TRA-1 Unerkannte KI · ZUV-1 Erfundene Inhalte · TRA-3 Unklare Grenzen des Systems

#### TXT-06 Protokolle und Berichte erstellen

Die KI macht aus Gesprächen, Daten oder Notizen fertige Protokolle, Berichte oder Statusmeldungen in einem festen Format.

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

Ethik-Check: GES-2 Verlust von Fähigkeiten

#### TXT-08 Lern- und Schulungsinhalte erstellen

Die KI erstellt aus vorhandenem Wissen Lernmaterial wie Erklärungen, Übungsaufgaben, Quizfragen oder Lernpfade.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Onboarding:** Aus dem Handbuch entsteht ein Einführungskurs mit Wissenstest.
2. **Produktschulungen:** Der Vertrieb erhält zu jeder neuen Funktion kurze Lerneinheiten.
3. **Prüfungsvorbereitung:** Auszubildende üben mit automatisch erstellten Testfragen.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### TXT-09 Texte prüfen und verbessern

Die KI liest Texte gegen und schlägt Verbesserungen vor: Rechtschreibung, Verständlichkeit, Stil, Einhaltung von Vorgaben oder fehlende Argumente.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Unternehmenssprache:** Texte werden auf Einhaltung der Markenrichtlinien geprüft.
2. **Verträge:** Das System weist auf unklare Formulierungen und fehlende Klauseln hin.
3. **Förderanträge:** Der Antrag wird vor dem Einreichen auf Lücken und Widersprüche geprüft.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

### COD · Code erzeugen (Code Generation) – 6 Karten

#### COD-01 Code schreiben

Die KI schreibt aus einer Beschreibung in normaler Sprache funktionierenden Programmcode. Entwickler prüfen und übernehmen ihn.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Softwareentwicklung:** Wiederkehrende Bausteine entstehen in Minuten statt Stunden.
2. **Prototypen:** Eine Idee ist schon am Nachmittag als klickbarer Entwurf zu sehen.
3. **Fachabteilungen:** Kleine Auswertungen oder Skripte entstehen ohne Programmierkenntnisse.

Ethik-Check: ZUV-1 Erfundene Inhalte · DAT-3 Manipulation der KI · GES-2 Verlust von Fähigkeiten

#### COD-02 Code erklären und dokumentieren

Die KI liest bestehenden Code und erklärt verständlich, was er tut. Sie kann daraus auch Dokumentation erstellen.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Altsysteme verstehen:** Das Team versteht alten Code, dessen Entwickler das Unternehmen verlassen haben.
2. **Einarbeitung:** Neue Entwickler finden sich schneller in einem großen Projekt zurecht.
3. **Dokumentation:** Technische Doku bleibt aktuell, weil sie aus dem Code erzeugt wird.

Ethik-Check: ZUV-1 Erfundene Inhalte

#### COD-03 Fehler finden und beheben

Die KI analysiert Fehlermeldungen und Code, findet die wahrscheinliche Ursache und schlägt eine Korrektur vor.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Störungsbehebung:** Bei Produktionsfehlern liegt schneller eine Ursache auf dem Tisch.
2. **Code-Review:** Vor dem Zusammenführen werden typische Fehler und Sicherheitslücken markiert.
3. **Support für Fachanwender:** Fehler in Tabellenformeln oder Makros werden erklärt und behoben.

Ethik-Check: KON-1 Blindes Vertrauen in die KI

#### COD-04 Tests erzeugen

Die KI schreibt automatische Tests, die prüfen, ob Software richtig funktioniert, und deckt dabei auch Grenzfälle ab.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Qualitätssicherung:** Neue Funktionen kommen direkt mit passenden Tests.
2. **Altcode absichern:** Bevor alter Code geändert wird, sichern Tests das bisherige Verhalten ab.
3. **Testdaten:** Realistische, aber erfundene Testdaten schützen echte Kundendaten.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

#### COD-05 Code übersetzen und modernisieren

Die KI überträgt Programme von einer Programmiersprache in eine andere oder von einer veralteten auf eine aktuelle Technik.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Legacy-Modernisierung:** Alte Großrechnerprogramme werden in eine moderne Sprache überführt.
2. **Plattformwechsel:** Eine Anwendung wird für eine neue Cloud-Umgebung angepasst.
3. **Updates:** Veraltete Bibliotheken werden im ganzen Projekt ersetzt.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · ZUV-4 Abhängigkeit vom Anbieter

#### COD-06 Datenabfragen und Formeln erstellen

Die KI baut aus einer Frage in Alltagssprache die passende Datenbankabfrage, Tabellenformel oder Automatisierungsregel.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Controlling:** „Umsatz pro Kunde im Vorjahresvergleich“ wird zur fertigen Formel.
2. **Datenanalyse:** Analysten schreiben komplexe Datenbankabfragen schneller.
3. **Büroautomatisierung:** Wiederkehrende Tabellenaufgaben werden per Makro automatisiert.

Ethik-Check: ZUV-1 Erfundene Inhalte

### MED · Bilder, Audio und Video erzeugen (Media Generation) – 7 Karten

#### MED-01 Bilder aus Beschreibungen erzeugen

Die KI erstellt aus einer Textbeschreibung ein neues Bild, etwa eine Illustration, ein Foto-ähnliches Motiv oder eine Skizze. Rechte und Kennzeichnung sind zu beachten.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Moodboards:** Das Designteam visualisiert Ideen, bevor ein Fotoshooting geplant wird.
2. **Präsentationen:** Passende Illustrationen entstehen ohne Bilddatenbank.
3. **Kampagnenentwürfe:** Mehrere Bildwelten werden vor der Produktion getestet.

Ethik-Check: TRA-1 Unerkannte KI · GES-3 Manipulation und Fehlinformation

#### MED-02 Bilder bearbeiten und erweitern

Die KI verändert vorhandene Bilder auf Zuruf: Hintergründe tauschen, Objekte entfernen, Bilder erweitern oder die Auflösung verbessern.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produktfotos:** Artikel werden freigestellt und vor passende Hintergründe gesetzt.
2. **Formatanpassung:** Ein Motiv wird für Banner, Story und Plakat passend erweitert.
3. **Archivbilder:** Alte, unscharfe Fotos werden für neue Publikationen aufgewertet.

Ethik-Check: TRA-1 Unerkannte KI · GES-3 Manipulation und Fehlinformation

#### MED-03 Stimmen und Sprache erzeugen

Die KI liest Texte mit natürlich klingender Stimme vor, in vielen Sprachen und Sprechweisen. Fachbegriff: Text-to-Speech.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Schulungsvideos:** Erklärvideos werden ohne Tonstudio vertont und leicht aktualisiert.
2. **Telefonansagen:** Ansagen sind schnell geändert, wenn sich Öffnungszeiten ändern.
3. **Barrierefreiheit:** Artikel und Dokumente stehen auch als Audioversion bereit.

Ethik-Check: GES-3 Manipulation und Fehlinformation · TRA-1 Unerkannte KI

#### MED-04 Videos erzeugen

Die KI erstellt kurze Videoclips aus Text, Bildern oder Präsentationen, bis hin zu Erklärvideos mit virtuellen Sprechern.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Produktvideos:** Aus Produktbildern entstehen kurze Clips für soziale Medien.
2. **Interne Kommunikation:** Die Geschäftsleitung verschickt Updates als Video in mehreren Sprachen.
3. **Storyboards:** Werbespots werden als bewegter Entwurf getestet, bevor gedreht wird.

Ethik-Check: GES-3 Manipulation und Fehlinformation · TRA-1 Unerkannte KI

#### MED-05 Musik und Klänge erzeugen

Die KI komponiert Hintergrundmusik, Jingles oder Soundeffekte passend zu Stimmung, Länge und Einsatzzweck.

*Aufwand: Sofort nutzbar · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Videoproduktion:** Jedes Video erhält lizenzfreie Musik in passender Länge.
2. **Markenklang:** Für eine Marke entstehen Varianten eines akustischen Logos.
3. **Wartemusik:** Die Hotline erhält eine eigene, zur Marke passende Warteschleife.

Ethik-Check: TRA-1 Unerkannte KI

#### MED-06 Designs und Layouts vorschlagen

Die KI erstellt Entwürfe für Präsentationen, Webseiten, Apps oder Drucksachen und hält sich dabei an vorgegebene Farben, Schriften und Regeln.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Präsentationen:** Aus einer Gliederung entsteht ein gestaltetes Foliendeck im Firmendesign.
2. **App-Entwürfe:** Das Produktteam testet mehrere Bildschirmentwürfe mit Nutzern.
3. **Werbemittel:** Ein Plakatentwurf wird automatisch in viele Formate übertragen.

#### MED-07 3D-Modelle und Varianten erzeugen

Die KI erzeugt dreidimensionale Modelle oder schlägt technische Formen vor, die bestimmte Anforderungen erfüllen. Fachbegriff: Generatives Design.

*Aufwand: KI-Projekt · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Leichtbau:** Bauteile werden mit weniger Material bei gleicher Stabilität entworfen.
2. **Produktvisualisierung:** Kunden sehen Produktvarianten in 3D, bevor sie gefertigt werden.
3. **Architektur:** Erste Gebäudeentwürfe entstehen aus Grundstück und Vorgaben.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle

### AGT · Aufgaben selbstständig erledigen (AI Agents & Automation) – 7 Karten

#### AGT-01 Mehrstufige Aufgaben erledigen

Die KI zerlegt ein Ziel in einzelne Schritte und arbeitet sie nacheinander ab, prüft Zwischenergebnisse und passt ihr Vorgehen an. Fachbegriff: KI-Agent.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Marktrecherche:** Der Agent sammelt Informationen zu zehn Wettbewerbern und erstellt eine Vergleichstabelle.
2. **Reiseplanung:** Flug, Hotel und Termine werden passend zur Reiserichtlinie vorgeschlagen.
3. **Angebotsvergleich:** Der Agent holt Angebote ein, vergleicht sie und bereitet eine Entscheidung vor.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-3 Manipulation der KI

#### AGT-02 Software bedienen

Die KI bedient Programme, Websites oder Formulare so, wie ein Mensch es tun würde, also klicken, tippen und navigieren, auch in Systemen ohne Schnittstelle.

*Aufwand: Anpassung nötig · Daten: Keine eigenen · KI-Typ: Generativ*

1. **Altsysteme:** Daten werden zwischen Systemen übertragen, die nicht miteinander verbunden sind.
2. **Behördenportale:** Wiederkehrende Meldungen werden automatisch eingetragen.
3. **Softwaretests:** Neue Versionen werden wie von echten Nutzern durchgeklickt.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-3 Manipulation der KI

#### AGT-03 Werkzeuge und Systeme verknüpfen

Die KI ruft selbstständig andere Systeme auf, etwa Kalender, CRM oder Datenbanken, und kombiniert deren Ergebnisse, um eine Aufgabe zu lösen.

*Aufwand: Anpassung nötig · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Terminkoordination:** Freie Zeiten mehrerer Personen werden gefunden und Einladungen verschickt.
2. **Kundenanfragen:** Der Assistent prüft Bestellstatus, Lager und Versand in einem Schritt.
3. **Reporting:** Zahlen aus mehreren Systemen werden zu einem Bericht zusammengeführt.

Ethik-Check: KON-3 Zu viel Autonomie · DAT-2 Daten verlassen das Unternehmen

#### AGT-04 Vorgänge vorab bearbeiten

Die KI bereitet Fälle so vor, dass ein Mensch nur noch entscheiden muss: Sie sammelt Informationen, prüft Regeln und schlägt ein Ergebnis vor.

*Aufwand: KI-Projekt · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Schadenregulierung:** Einfache Schäden sind fertig vorbereitet, die Sachbearbeiterin gibt nur frei.
2. **Reisekostenabrechnung:** Belege werden geprüft, zugeordnet und zur Freigabe vorgelegt.
3. **Bewerbermanagement:** Unterlagen werden vollständig aufbereitet, die Auswahl trifft das Team.

Ethik-Check: KON-1 Blindes Vertrauen in die KI · KON-2 Unklare Verantwortung

#### AGT-05 Mehrere KI-Helfer zusammenarbeiten lassen

Mehrere spezialisierte KI-Agenten teilen sich eine Aufgabe, etwa einer recherchiert, einer schreibt und einer prüft, und stimmen sich untereinander ab.

*Aufwand: KI-Projekt · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Content-Produktion:** Recherche, Entwurf und Faktencheck laufen als abgestimmte Kette.
2. **Softwareentwicklung:** Ein Agent schreibt Code, ein anderer testet und meldet Fehler zurück.
3. **Ausschreibungen:** Agenten bearbeiten technische, rechtliche und kaufmännische Teile parallel.

Ethik-Check: KON-3 Zu viel Autonomie · KON-2 Unklare Verantwortung

#### AGT-06 Persönlich assistieren

Die KI unterstützt eine einzelne Person im Arbeitsalltag, behält Aufgaben, E-Mails und Termine im Blick und erinnert an Wichtiges.

*Aufwand: Sofort nutzbar · Daten: Eigene Dokumente · KI-Typ: Generativ*

1. **Tagesbriefing:** Jeden Morgen gibt es eine Übersicht über Termine, offene Punkte und wichtige Mails.
2. **Besprechungsvorbereitung:** Vor jedem Kundentermin liegen die relevanten Infos bereit.
3. **Nachfassen:** Die KI erinnert an zugesagte Rückmeldungen und schlägt Texte dafür vor.

Ethik-Check: DAT-2 Daten verlassen das Unternehmen

#### AGT-07 Physische Abläufe steuern

Die KI steuert Maschinen, Roboter oder Fahrzeuge in der realen Welt und reagiert dabei auf das, was ihre Sensoren wahrnehmen.

*Aufwand: KI-Projekt · Daten: Große Bestände · KI-Typ: Analytisch*

1. **Intralogistik:** Fahrerlose Transportsysteme bringen Material selbstständig an die Linie.
2. **Kommissionierung:** Roboter greifen unterschiedliche Artikel aus Behältern.
3. **Landwirtschaft:** Maschinen erkennen Unkraut und behandeln nur die betroffenen Stellen.

Ethik-Check: ZUV-3 Unbekannte Grenzfälle · KON-3 Zu viel Autonomie

**Legende Aufwand:** 1 = Sofort nutzbar (Standard-Tool); 2 = Anpassung nötig (z. B. eigene Wissensbasis oder Schnittstelle anbinden); 3 = Individuelles KI-Projekt (Modell trainieren, tief integrieren)

**Legende Daten:** 1 = Keine eigenen Daten nötig; 2 = Eigene Dokumente, Texte oder Beispiele; 3 = Große historische Datenbestände oder Sensordaten

Die Einstufung beschreibt einen typischen Einstieg. Je nach Unternehmen, vorhandenen Werkzeugen und Anspruch kann sie abweichen.

---

# Ethik-Karten: Risiken prüfen und mindern

Die Ethik-Karten funktionieren als Trichter in zwei Stufen. Stufe 1, Grob-Check (ca. 5 Minuten): Mit den 6 Dimensionskarten bewertet das Team die KI-Idee je Dimension mit einer Ampel: Grün = kein Thema, Gelb = beobachten, Rot = vor dem Start klären. Stufe 2, Detail-Check (ca. 10 Minuten): Nur für Dimensionen mit Gelb oder Rot zieht das Team die 4 zugehörigen Detailkarten, prüft die Warnsignale und notiert Gegenmaßnahmen mit einer verantwortlichen Person.

## Stufe 1: Grob-Check je Dimension

| Dimension | Leitfrage | Eher Gelb/Rot, wenn … |
|---|---|---|
| **FAI** Fairness und Diskriminierung | Könnte die Lösung bestimmte Menschen oder Gruppen benachteiligen oder ausschließen? | Die KI entscheidet oder bewertet etwas über Menschen. Die Daten bilden nicht alle Betroffenen gleich gut ab. |
| **TRA** Transparenz und Erklärbarkeit | Verstehen Betroffene, dass KI im Spiel ist, wie sie zu Ergebnissen kommt und wie sie widersprechen können? | Kunden oder Mitarbeitende interagieren direkt mit der KI. Ergebnisse haben Folgen für Einzelne. |
| **DAT** Datenschutz und Sicherheit | Verarbeiten wir personenbezogene oder vertrauliche Daten, oder ließe sich die Lösung missbrauchen? | Personendaten, Bilder, Stimmen oder Geschäftsgeheimnisse sind im Spiel. Ein externer KI-Dienst wird genutzt. |
| **KON** Menschliche Kontrolle und Verantwortung | Entscheidet oder handelt die KI bei Dingen, die Menschen spürbar betreffen oder schwer rückgängig zu machen sind? | Die KI handelt ohne menschliche Freigabe. Es geht um Arbeit, Geld, Bildung, Gesundheit oder Sicherheit. |
| **ZUV** Zuverlässigkeit und Qualität | Was passiert, wenn die KI sich irrt, mit der Zeit schlechter wird oder ausfällt? | Fehler würden Kunden, Geld oder Sicherheit treffen. Es gibt keinen Plan B ohne KI. |
| **GES** Gesellschaft, Arbeit und Umwelt | Verändert die Lösung Arbeit, Fähigkeiten, Meinungsbildung oder Ressourcenverbrauch spürbar? | Aufgaben von Mitarbeitenden fallen weg oder ändern sich stark. Die Lösung beeinflusst, was Menschen glauben oder kaufen. |

## Stufe 2: Detailkarten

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

#### FAI-3 Versteckte Stellvertreter-Merkmale

**Leitfrage:** Nutzt die KI Merkmale, die indirekt auf Herkunft, Geschlecht, Alter oder Gesundheit schließen lassen?

Auch wenn geschützte Merkmale entfernt werden, können Postleitzahl, Vorname oder Einkaufsverhalten sie verraten und so zu Benachteiligung führen.

**Warnsignale**

- Merkmale wie Wohnort oder Sprache haben großen Einfluss auf das Ergebnis.
- Niemand kann erklären, warum ein Merkmal wichtig ist.

**Gegenmaßnahmen**

- Einflussreiche Merkmale auf mögliche Stellvertreter-Effekte prüfen.
- Fragliche Merkmale testweise entfernen und Auswirkung messen.
- Juristische Einschätzung zum Antidiskriminierungsrecht einholen.

#### FAI-4 Ausschluss durch Zugang

**Leitfrage:** Wer kann die KI-Lösung nicht oder nur schlecht nutzen?

Digitale Angebote können Menschen ausschließen, etwa ohne Smartphone, mit Behinderung, geringer Lesekompetenz oder anderer Muttersprache.

**Warnsignale**

- Der neue KI-Kanal ersetzt den bisherigen persönlichen Kontakt vollständig.
- Barrierefreiheit wurde nicht getestet.

**Gegenmaßnahmen**

- Einen gleichwertigen Weg ohne KI anbieten.
- Barrierefreiheit und einfache Sprache von Anfang an mitplanen.
- Mit vielfältigen Nutzergruppen testen.

### TRA · Transparenz und Erklärbarkeit

#### TRA-1 Unerkannte KI

**Leitfrage:** Wissen Menschen, dass sie mit einer KI sprechen oder dass ein Inhalt von einer KI stammt?

Wer nicht weiß, dass eine KI im Spiel ist, kann Aussagen nicht richtig einordnen. Für viele Fälle schreibt der EU AI Act eine Kennzeichnung vor.

**Warnsignale**

- Der Chatbot hat einen menschlichen Namen und kein Hinweisschild.
- KI-erzeugte Bilder oder Texte werden ohne Hinweis veröffentlicht.

**Gegenmaßnahmen**

- KI-Einsatz klar und früh kennzeichnen.
- Erzeugte Medien technisch und sichtbar markieren.
- Jederzeit die Möglichkeit bieten, einen Menschen zu erreichen.

#### TRA-2 Nicht nachvollziehbare Entscheidungen

**Leitfrage:** Können wir einer betroffenen Person erklären, warum die KI zu diesem Ergebnis gekommen ist?

Bei Entscheidungen über Menschen, etwa Kredite, Bewerbungen oder Leistungen, müssen Gründe verständlich gemacht werden können.

**Warnsignale**

- Fachleute können Ergebnisse nicht begründen.
- Auf Nachfragen gibt es nur „Das hat das System so entschieden“.

**Gegenmaßnahmen**

- Erklärbare Modelle bevorzugen, wo es um Menschen geht.
- Die wichtigsten Gründe je Entscheidung mitliefern.
- Musterantworten für Nachfragen vorbereiten.

#### TRA-3 Unklare Grenzen des Systems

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

- Es gibt keinen Ansprechpartner für Einsprüche.
- Korrekturen fließen nicht zurück ins System.

**Gegenmaßnahmen**

- Einen klaren Widerspruchsweg mit Fristen einrichten.
- Einsprüche durch Menschen prüfen lassen.
- Berechtigte Einsprüche zur Verbesserung der KI nutzen.

### DAT · Datenschutz und Sicherheit

#### DAT-1 Zu viele personenbezogene Daten

**Leitfrage:** Brauchen wir wirklich alle Daten, die wir verwenden wollen?

Je mehr persönliche Daten verarbeitet werden, desto größer sind die Risiken bei Fehlern oder Lecks. Die DSGVO verlangt Datensparsamkeit und eine klare Rechtsgrundlage.

**Warnsignale**

- „Wir nehmen erst mal alles, vielleicht hilft es“.
- Unklar, auf welcher Rechtsgrundlage die Daten genutzt werden.

**Gegenmaßnahmen**

- Nur die nötigen Daten verwenden und anonymisieren oder pseudonymisieren.
- Den Datenschutz früh einbinden, ggf. eine Folgenabschätzung durchführen.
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

#### DAT-3 Manipulation der KI

**Leitfrage:** Was passiert, wenn jemand die KI gezielt austricksen will?

KI-Systeme lassen sich durch präparierte Eingaben, versteckte Anweisungen in Dokumenten oder manipulierte Daten zu falschem Verhalten bringen.

**Warnsignale**

- Die KI verarbeitet Inhalte aus unsicheren Quellen wie E-Mails oder Websites.
- Die KI darf Aktionen ohne Prüfung ausführen.

**Gegenmaßnahmen**

- Angriffe vor dem Start gezielt testen (Red Teaming).
- Rechte der KI auf das Nötigste beschränken.
- Kritische Aktionen nur nach Bestätigung durch einen Menschen.

#### DAT-4 Überwachung von Menschen

**Leitfrage:** Könnte die Lösung genutzt werden, um Mitarbeitende oder Kunden unangemessen zu überwachen?

Viele KI-Fähigkeiten wie Bild-, Sprach- oder Verhaltensanalyse lassen sich auch zur Kontrolle von Personen einsetzen. Das schadet Vertrauen und ist oft unzulässig.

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

Ohne klare Zuständigkeit schiebt man Fehler auf „das System“. Jemand muss für Ergebnisse, Überwachung und Verbesserungen einstehen.

**Warnsignale**

- Niemand ist als Verantwortliche oder Verantwortlicher benannt.
- IT, Fachbereich und Anbieter verweisen aufeinander.

**Gegenmaßnahmen**

- Eine verantwortliche Person für das KI-System benennen.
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

**Leitfrage:** Fällt unser Vorhaben in einen Bereich, den der EU AI Act als hochriskant einstuft?

Für KI in Bereichen wie Personalauswahl, Kreditvergabe, Bildung oder kritischer Infrastruktur gelten strenge Pflichten. Manche Anwendungen sind ganz verboten.

**Warnsignale**

- Die KI entscheidet über Zugang zu Arbeit, Geld, Bildung oder Leistungen.
- Eine rechtliche Einordnung wurde noch nicht gemacht.

**Gegenmaßnahmen**

- Den Anwendungsfall früh rechtlich einordnen lassen.
- Pflichten wie Risikomanagement, Dokumentation und Aufsicht einplanen.
- Bei Zweifel eine weniger riskante Variante prüfen.

### ZUV · Zuverlässigkeit und Qualität

#### ZUV-1 Erfundene Inhalte

**Leitfrage:** Was passiert, wenn die KI überzeugend klingende, aber falsche Antworten gibt?

Generative KI kann Fakten, Quellen oder Zahlen erfinden. Fachbegriff: Halluzination. Das ist besonders gefährlich, wenn niemand nachprüft.

**Warnsignale**

- Antworten enthalten keine Quellen.
- Ergebnisse gehen ungeprüft an Kunden.

**Gegenmaßnahmen**

- Antworten an geprüfte eigene Quellen binden und diese anzeigen.
- Kritische Inhalte von Fachleuten freigeben lassen.
- Die KI darf sagen „Das weiß ich nicht“.

#### ZUV-2 Nachlassende Qualität

**Leitfrage:** Woran merken wir, dass die KI mit der Zeit schlechter wird?

Die Welt ändert sich, etwa Kundenverhalten, Produkte oder Gesetze. Ein Modell, das gestern gut war, kann heute daneben liegen. Fachbegriff: Data Drift.

**Warnsignale**

- Die Qualität wurde nur einmal vor dem Start gemessen.
- Niemand schaut regelmäßig auf Kennzahlen.

**Gegenmaßnahmen**

- Qualitätskennzahlen laufend überwachen.
- Regelmäßige Überprüfung und Nachtraining einplanen.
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
- Ein Notfallverfahren für Ausfälle festlegen.

#### ZUV-4 Abhängigkeit vom Anbieter

**Leitfrage:** Was tun wir, wenn der KI-Anbieter sein Modell ändert, teurer wird oder ausfällt?

Viele Lösungen beruhen auf Modellen externer Anbieter. Änderungen dort können Qualität, Kosten und Verfügbarkeit plötzlich beeinflussen.

**Warnsignale**

- Die Lösung funktioniert nur mit einem einzigen Modell.
- Modell-Updates werden nicht vorher getestet.

**Gegenmaßnahmen**

- Eigene Testfälle aufbauen, um neue Modellversionen zu prüfen.
- Technik so gestalten, dass ein Anbieterwechsel möglich ist.
- Verfügbarkeit und Kosten vertraglich absichern.

### GES · Gesellschaft, Arbeit und Umwelt

#### GES-1 Auswirkungen auf Arbeitsplätze

**Leitfrage:** Wie verändert die KI die Arbeit der Menschen, die heute diese Aufgabe erledigen?

KI kann Tätigkeiten erleichtern, aber auch Rollen verändern oder wegfallen lassen. Wer früh einbezogen wird, trägt Veränderungen eher mit.

**Warnsignale**

- Betroffene erfahren erst kurz vor dem Start vom Projekt.
- Es gibt keinen Plan für Weiterbildung.

**Gegenmaßnahmen**

- Betroffene Teams von Anfang an beteiligen.
- Weiterbildung und neue Aufgaben mitplanen.
- Offen kommunizieren, was sich ändert und was nicht.

#### GES-2 Verlust von Fähigkeiten

**Leitfrage:** Verlernen Menschen wichtige Fähigkeiten, weil die KI sie übernimmt?

Wird eine Aufgabe dauerhaft an KI abgegeben, fehlt im Notfall oder bei Fehlern das Wissen, um sie selbst zu erledigen oder Ergebnisse zu prüfen.

**Warnsignale**

- Neue Mitarbeitende lernen die Aufgabe nur noch mit KI.
- Niemand kann ein KI-Ergebnis mehr unabhängig nachrechnen.

**Gegenmaßnahmen**

- Kernkompetenzen gezielt erhalten und trainieren.
- Regelmäßig auch ohne KI üben, etwa bei Notfallübungen.
- Wissen dokumentieren, das die KI nutzt.

#### GES-3 Manipulation und Fehlinformation

**Leitfrage:** Könnte unsere Lösung Menschen täuschen, unter Druck setzen oder Falschinformationen verbreiten?

Personalisierte Ansprache und generierte Inhalte können Menschen beeinflussen, etwa durch künstliche Dringlichkeit, gefälschte Inhalte oder gezielte Ausnutzung von Schwächen.

**Warnsignale**

- Ziel ist vor allem, Klicks oder Käufe um jeden Preis zu steigern.
- Inhalte könnten mit echten Aussagen von Personen verwechselt werden.

**Gegenmaßnahmen**

- Klare Grenzen für Überzeugungstechniken festlegen.
- Keine Nachahmung echter Personen ohne Zustimmung.
- Besonders schutzbedürftige Gruppen besonders schützen.

#### GES-4 Ressourcen- und Energieverbrauch

**Leitfrage:** Steht der Nutzen der KI in einem vernünftigen Verhältnis zu Energie- und Kostenaufwand?

Große KI-Modelle verbrauchen viel Rechenleistung und damit Energie. Nicht jede Aufgabe braucht das größte Modell.

**Warnsignale**

- Für einfache Aufgaben wird das größte verfügbare Modell genutzt.
- Verbrauch und Kosten werden nicht gemessen.

**Gegenmaßnahmen**

- Das kleinste Modell wählen, das die Aufgabe gut erfüllt.
- Verbrauch und Kosten pro Anfrage messen.
- Prüfen, ob eine einfachere Lösung ohne KI genügt.


---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Fach Deutsch, Gymnasium-Stufe laut Lernlandkarte (intern Klasse 5-6; kein Klassentext in der App). Auftrag:
lernapps/apps#1486, gemeinsame Regeln im Epic #488 (Nachträge 4 und 5). Kein Lehrplan nötig: die Karte ordnet.

## Competencies

| Kapitel (Ordner) | Baustein (Karte) | Ich kann … | Seiten |
|---|---|---|---|
| aufbau | erzaehlung-aufbauen | eine Erzählung mit Einleitung, Hauptteil mit Höhepunkt und Schluss aufbauen | erzaehlkurve, kurve-pruefen |
| spannend | spannend-erzaehlen | mit Spannungsbogen, wörtlicher Rede und treffenden Wörtern lebendig erzählen | treffende-verben, spannungsmittel, hoehepunkt-dehnen |
| vorgaben | erzaehlen-nach-vorgaben | zu Bildern, Reizwörtern oder einem Erzählkern eine Geschichte erfinden | reizwoerter, bilder-und-kern |
| nacherzaehlen | nacherzaehlen | nacherzählen, auch aus der Sicht einer anderen Figur | vorlage, andere-sicht |
| fortsetzen | fortsetzen-und-umschreiben | eine Geschichte fortsetzen, Leerstellen füllen, aus anderer Sicht neu schreiben | leerstellen, weiterschreiben |

Wiederholungsseiten: aufbau (schreibplan), spannend (woertliche-rede-zeichensetzen), fortsetzen (figuren-untersuchen).

## Content structure

Jede Übungsseite: `einstieg` (Aufgabe vor der Erklärung), `regel` (Erklärung, Beispiel, Gegenbeispiel, typischer
Fehler), `uebung` (mindestens vier Übungen verschiedener Art, leicht nach schwer), `dein-text` (offene Aufgabe mit
Punkten und Musterlösung). Keine Rahmengeschichte. Jede Seite höchstens 350 Wörter Lesetext.

## Terminology

Einleitung, Spannungsaufbau, Höhepunkt, Schluss, Hauptteil (= Spannungsaufbau bis Höhepunkt), Erzählkurve,
Schreibfahrplan, Spannungsmittel (Andeutung, Verzögerung, Gedanken und Gefühle, Geräusche, kurze Sätze),
Leerstelle, Begleitsatz, wörtliche Rede. Anrede „du“. Keine Klassenstufe in Texten.

## Exercise patterns

- Kurve legen (`vue-component Erzaehlkurve`, modus legen): Geschichten aus `src/data/baukasten.yaml`.
- Fehlende Zone (`Erzaehlkurve` pruefen), Fassungen vergleichen (`vergleichen`, versatz weit/knapp).
- Kurve planen (`planen`): Reizwörter aus `src/data/reizwoerter.yaml`, frei (keine feste Reihenfolge).
- Verbwahl (`vue-component Verbwahl`): `src/data/verben.yaml`, jedes passende Verb zählt.
- Auswahl, Zuordnen, Ordnen der Runtime; offene Aufgabe (`open-task`) am Ende jeder Seite.
- Richtige Option wechselt die Stelle; je Aufgabenart gleich viele Optionen; Ablenker aus demselben Text.

## Figures

Erzählkurve (Komponente), Schreibfahrplan (Komponente), selbst gezeichnete Bildfolge (SVG, CC BY 4.0). Farben nur aus
den `--page-*`-Variablen; nie nur Farbe.

## Sources

Lernlandkarte Deutsch (lernapps.net); Brüder Grimm, „Der süße Brei“, KHM 103, 1857 (Wikisource, gemeinfrei, in
heutiger Schreibung); Amtliches Regelwerk zur wörtlichen Rede. Alle übrigen Texte und Bilder selbst geschrieben
(CC BY 4.0).

## Adding a chapter or round

Ordner unter `src/` mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`; neue Geschichten als Daten; Seiten mit
`competencies` aus der Karte; `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

None yet.

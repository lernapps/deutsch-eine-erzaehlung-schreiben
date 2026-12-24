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

- Kurve (`vue-component Erzaehlkurve`, Kopie mit Erweiterungen, K-07): `legen` (Geschichten aus
  `src/data/baukasten.yaml`, eine feste aus `brei.yaml`), `pruefen` (ein Teil fehlt; immer vier Sätze, dafür `dazu` im Baukasten),
  `vergleichen` (`versatz` weit oder knapp: Höhepunkt zu früh), `planen` (Stichworte aus `plaene-aufbau.yaml` oder
  je eines aus den Listen in `reizwoerter.yaml`, ohne feste Reihenfolge).
- Verbwahl (`vue-component Verbwahl`, eigene Komponente): `src/data/wortfelder.yaml` (Format wie `einsetzen` im
  Wortnetz, dazu `stimmung`), vier Angebote, jedes passende Verb zählt; die Lage steht erst in der Rückmeldung.
- Schreibfahrplan (K-01, unveränderte Kopie): `schreibformen.yaml`; Anzeige und Zuordnen auf der ersten Wiederholungsseite.
- Auswahl (immer vier Angebote), Zuordnen, Ordnen der Runtime; offene Aufgabe (`open-task`) am Ende jeder Seite.
- `test/aufgaben.test.ts` prüft alle Aufgaben: vier Angebote, verteilte Lösungsstelle (sie folgt aus der `id` der
  Frage: bei Fehlschlag eine `id` ändern), Generatoren nehmen ihre Lösung an und begründen falsche Antworten.
- Eine Komponente braucht im Block `examples` (angenommene und abgelehnte Antwort je Startwert).

## Figures

Erzählkurve (`images/erzaehlkurve.svg` und in der Komponente), Schreibfahrplan (Komponente), Bildfolge
(`images/drachen-bilder.svg`); Zeichnungen selbst gemacht (CC BY 4.0). In Komponenten Farben nur aus den `--page-*`-
Variablen; nie nur Farbe.

## Sources

Lernlandkarte Deutsch (lernapps.net); Brüder Grimm, „Der süße Brei“, KHM 103, 1857 (Wikisource, gemeinfrei, in
heutiger Schreibung); Amtliches Regelwerk zur wörtlichen Rede. Alle übrigen Texte und Bilder selbst geschrieben
(CC BY 4.0).

## Adding a chapter or round

Ordner unter `src/` mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`; neue Geschichten als Daten
(Baukasten: alle Namen eines Themas mit gleichem Genus, Steigerungen in zwingender Folge, keine Bezüge, die nach
einer Auslassung in der Luft hängen); Seiten mit `competencies` aus der Karte; 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill
`lernapps-explainer-self-assessment` sagt (nur Aufgaben, die ohne ihre Seite verständlich sind, sonst `material`); `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Sätze, die gemischt oder ausgewählt werden, brauchen eine zwingende Reihenfolge und dürfen sich auf nichts
  beziehen, was fehlen kann.
- Antwortmöglichkeiten gleich anfangen lassen und ähnlich lang halten, sonst errät man die Lösung.

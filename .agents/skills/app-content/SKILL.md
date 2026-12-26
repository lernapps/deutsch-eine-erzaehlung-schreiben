---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Fach Deutsch, Gymnasium-Stufe laut Lernlandkarte (intern Klasse 5-6; kein Klassentext in der App). Auftrag:
lernapps/apps#1486, gemeinsame Regeln im Epic #488 (Nachträge 4, 5 und 7). Kein Lehrplan nötig: die Karte ordnet.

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

Roter Faden: Die Klasse sammelt Geschichten für ein Lesebuch. Jede Übungsseite (Vorbild: Kapitel „Wandel“ in
`lernapps/deutsch-sprache-und-wirkung`):

1. Erster Block `text`: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu (nie „Hier lernst du“).
2. `einstieg`: ein Fund, an dem das Kind selbst etwas merkt.
3. `regel`: ein Fließtext, der genau diesen Fund erklärt, mit den Beispielen darin und einem fett gesetzten
   „Merke:“. Keine zweite Box mit demselben Inhalt; `definition` nur für ein neues Fachwort.
4. `uebung`: vorhandene Aufgaben, Rückmeldung begründet, kein Hinweis nennt die Lösung.
5. `dein-text`: offene Aufgabe mit Adressat und `material` (Entwurf oder Nachricht einer Person), die Urteil und
   Überarbeiten verlangt; 3 bis 5 Punkte, die den Inhalt an diesem Material nennen (keine Formpunkte); Musterlösung,
   die genau diese Punkte erfüllt.

Wiederholungsseiten: erster Absatz sagt, wozu. Höchstens etwa 350 Wörter Lesetext je Seite ohne das Material der
offenen Aufgabe.

## Terminology

Einleitung, Spannungsaufbau, Höhepunkt, Schluss, Hauptteil (= Spannungsaufbau bis Höhepunkt), Erzählkurve,
Schreibfahrplan, Spannungsmittel (was mit der offenen Frage passiert: Andeutung früh, Verzögerung vor dem Höhepunkt;
Werkzeuge dafür: Gedanken und Gefühle, Geräusche, kurze Sätze – beide Ebenen nicht in eine Zuordnung mischen),
Leerstelle, Begleitsatz, wörtliche Rede. Anrede „du“. Keine Klassenstufe in Texten.

## Exercise patterns

- Kurve (`vue-component Erzaehlkurve`, Kopie mit Erweiterungen, K-07): `legen` (Geschichten aus
  `src/data/baukasten.yaml`, eine feste aus `brei.yaml`), `pruefen` (ein Teil fehlt; immer vier Sätze, dafür `dazu` im Baukasten),
  `vergleichen` (`versatz` weit oder knapp: Höhepunkt zu früh), `planen` (Stichworte aus `plaene-aufbau.yaml` oder
  je eines aus den Listen in `reizwoerter.yaml`, ohne feste Reihenfolge). `planen` mit festen Plänen steht in der
  Übung von `kurve-pruefen`.
- Verbwahl (`vue-component Verbwahl`, eigene Komponente): `src/data/wortfelder.yaml` (Format wie `einsetzen` im
  Wortnetz, dazu `stimmung`), vier Angebote, jedes passende Verb zählt; die Lage steht erst in der Rückmeldung.
- Schreibfahrplan (K-01, unveränderte Kopie): `schreibformen.yaml`; Anzeige und Zuordnen auf der ersten Wiederholungsseite.
- Auswahl (immer vier Angebote), Zuordnen, Ordnen der Runtime; offene Aufgabe (`open-task`) am Ende jeder Übungsseite (auf `weiterschreiben` zwei: verbessern, dann eigener
  Beitrag zum Auftrag der Redaktion).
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

- Die fünf Spannungsmittel liegen nicht auf einer Ebene: nie alle fünf zum Zuordnen anbieten.
- Eine Checkliste prüft Inhalt am Material, nicht Form („Ich habe gesagt, dass die Trompete nicht mitarbeitet“).

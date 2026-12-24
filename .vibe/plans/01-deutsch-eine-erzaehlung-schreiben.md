---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 2 }
---

# Plan: deutsch-eine-erzaehlung-schreiben, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder bauen eine Erzählung als Kurve auf, erzählen spannend, nach Vorgaben, nach und weiter. Sie legen Abschnitte auf die Erzählkurve, wählen treffende Verben, schreiben selbst und prüfen mit der Checkliste.

## Key decisions

- Archetyp `explainer`: Jede Fähigkeit braucht erst Erklärung mit Beispiel, dann Übung; die Werkzeuge sind Übungskomponenten. So im Auftrag (#1486).
- Einheiten-App `subject: deutsch`: Kapitel 1-4 Strang Schreiben, Kapitel 5 Strang Auseinandersetzen.
- K-07 und K-01 als Kopie aus deutsch-maerchen-fabeln-sagen (work 5ca4f5c). K-07 erweitert um `pruefen`, `vergleichen`, Kurve nach der Antwort, freie Pläne (vom Orchestrator bestätigt).
- Neu: `Erzaehlbaukasten.ts` (Geschichten aus Bauplan) und `Verbwahl` (mehrere Verben können passen, das kann kein Block).
- Nachzuerzählende Vorlage: Grimm, „Der süße Brei“, 1857 (gemeinfrei, ganzer Text, alte Schreibung).
- Die Interview-Antworten kommen aus dem Issue; fachliche Fragen beantwortet der Orchestrator.

## Notes

Prüfung der Musterseite (Kind, Fach): Steigerungen in zwingender Reihenfolge, Bezüge und Orte korrigiert; Kurvenbild im Erklärteil; Einstiegsoptionen gleich gebaut; generische Stimmt-Frage ersetzt; Bedienhinweis beim Legen. Offen: am Handy liegen die Sätze unter den vier Feldern (so beschreibt es K-07).
Prüfungen über die ganze App: Prüfer aus Kindersicht und Fachprüfer, danach Fable-Prüfer mit vier Prüffragen, danach beide Prüfer über die geänderten Seiten. Behoben und offen stehen im Vorschau-PR. Leitfragen der Kurve geändert (Orchestrator: „Ja, weich ab.“).

Fach `deutsch`, Stufe laut Karte (intern 5-6).

| Kapitel | Baustein | Weg zum Können | Fehlvorstellung, die die Rückmeldung trifft |
|---|---|---|---|
| aufbau | erzaehlung-aufbauen | Abschnitte legen, fehlende Zone finden, Fassungen vergleichen, selbst planen | der Anfang verrät den Ausgang; es gibt keinen Höhepunkt oder Schluss |
| spannend | spannend-erzaehlen | Verb zur Situation wählen, Mittel erkennen, flachen Text verbessern, Höhepunkt dehnen | ein starkes Verb passt immer; spannend heißt viele Adjektive; der Höhepunkt ist kurz abgetan |
| vorgaben | erzaehlen-nach-vorgaben | Reizwörter auf die Kurve legen, Bildfolge ordnen, Einleitung und Schluss zum Kern wählen, schreiben | Wörter nur erwähnen; zwei Höhepunkte |
| nacherzaehlen | nacherzaehlen | Vorlage legen, Nacherzählungen vergleichen, in eigene Worte fassen, andere Sicht | etwas dazuerfinden; die Figur weiß, was sie nicht wissen kann |
| fortsetzen | fortsetzen-und-umschreiben | Leerstelle finden, Fortsetzung zu den Figuren wählen, selbst füllen | die Fortsetzung widerspricht Figur oder Vorgeschichte |

Wiederholungen: `schreibplan` (Kapitel 1), `woertliche-rede-zeichensetzen` (Kapitel 2), `figuren-untersuchen` (Kapitel 5).

Umfang: drin die fünf Bausteine. Draußen: Zeichen der wörtlichen Rede als eigener Stoff, Ideensammeln, Figurenanalyse, Schildern und innerer Monolog, Schreiben nach Textmuster. Nur Deutsch. Die App speichert und sendet keine Texte der Kinder.

Quellen: Lernlandkarte Deutsch (geöffnet: deutsch.json und die fünf Bausteinseiten); Wikisource, KHM Band 2 (1857), Seite 90 (geöffnet). Amtliches Regelwerk zur wörtlichen Rede: beim Bauen zu prüfen. Alle anderen Geschichten und Bilder sind selbst geschrieben oder gezeichnet (CC BY 4.0).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator zum Checkpoint Recherche: „Ja zu allen vier Punkten. … Weiter mit init und Plan.“

### Answers

Aus dem Issue lernapps/apps#1486 („fertig entworfen“).

- Goal: „Ich baue meine Geschichte als Kurve … So erzähle ich eigene Geschichten, erzähle nach und schreibe weiter.“
- Learners: Deutsch, Richtstufe 5-6; baut auf `schreibplan`, `woertliche-rede-zeichensetzen`, `figuren-untersuchen`.
- Model and focus: „Die Erzählkurve trägt den Explainer.“ Vorbild deutsch-maerchen-fabeln-sagen.
- Hurdles: „ob eine Geschichte zu früh ihren Höhepunkt hat oder gar keinen“.
- Content: aus dem Issue und eigenen Texten; gemeinfreie Vorlagen.
- Amount: fünf Kapitel, fünf Bausteine.
- Languages: nur Deutsch.
- Look and feel: fixed by the archetype.
- Terms: Einleitung, Spannungsaufbau, Hauptteil, Höhepunkt, Schluss, Erzählkurve, Schreibfahrplan.
- Finding the app: Erzählung schreiben, Spannung, Reizwortgeschichte, Nacherzählung (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: „Ja zum Plan E11.“ (Verbwahl: E07 einsetzen prüfen; Süßer Brei in heutiger Schreibung; Bildfolge mit sinnloser Vertauschung)

### Content method

Fünf Kapitel, 14 Seiten. Jede Seite außer den Wiederholungen: mindestens vier Übungen verschiedener Art, von leicht zu schwer, die letzte offen.

| Seite | Zeigt | Übungen in Reihenfolge |
|---|---|---|
| aufbau/das-brauchst-du (Wiederholung schreibplan) | Schreibfahrplan als Anzeige | keine |
| aufbau/erzaehlkurve | vier Zonen, Beispielgeschichte | Zone eines Satzes; Kurve `legen` (generiert); Einleitung erkennen; Hauptteil |
| aufbau/kurve-pruefen | ohne Höhepunkt, zu früh verraten | `pruefen`; `vergleichen` weit; `vergleichen` knapp; Fahrplan `zuordnen`; offen: Stichworte planen (mit `planen`) |
| spannend/das-brauchst-du (Wiederholung wörtliche Rede) | Begleitsatz vorn, hinten, Mitte | eine Auswahl |
| spannend/treffende-verben | Wortfelder gehen, sagen | Situation erkennen; `Verbwahl` gehen; `Verbwahl` sagen; Satz verbessern; offen |
| spannend/spannungsmittel | fünf Mittel mit Beispiel und Gegenbeispiel | Mittel zuordnen; Wirkung; Fassung mit Verzögerung; offen |
| spannend/hoehepunkt-dehnen | gerafft gegen gedehnt | gedehnte Fassung erkennen; Moment ordnen; Zeichen der Rede; offen |
| vorgaben/reizwoerter | Vorgaben auf der Kurve | tragend oder nur erwähnt; Kurve `planen` (3 Reizwörter, generiert); Plan mit zwei Höhepunkten; offen |
| vorgaben/bilder-und-kern | gezeichnete Bildfolge, Erzählkern | Bilder ordnen; Kurve `legen`; Einleitung zum Kern; Schluss zum Kern; offen: ganze Geschichte |
| nacherzaehlen/vorlage | „Der süße Brei“ | Kurve `legen`; Fakten; Nacherzählungen vergleichen; Satz in eigene Worte; offen |
| nacherzaehlen/andere-sicht | Sicht der Mutter | wissen oder nicht; Sätze Figuren zuordnen; passende Ich-Fassung; offen |
| fortsetzen/das-brauchst-du (Wiederholung Figuren) | Eigenschaft, Gefühl, Grund | eine Auswahl |
| fortsetzen/leerstellen | Geschichte mit Leerstelle | Leerstelle finden; Gedanken wählen; was weiß man sicher; offen |
| fortsetzen/weiterschreiben | Geschichte mit offenem Schluss | Merkmal mit Beleg; Fortsetzung wählen; Widerspruch finden; offen |

Je Seite (Einstieg, Wechsel, Lohn, Geschichte): Einstieg ist eine Aufgabe vor der Erklärung; danach wechseln Lesen, Kurve, Auswahl und Schreiben; Lohn ist ein eigener Plan oder Text; keine durchgehende Rahmengeschichte (Issue: „Anker: keiner“).

- Muster: Zuordnen (Kurve, Fahrplan), Wählen mit Grund (Verbwahl, Auswahl), Ordnen (Bildfolge, Moment), Vergleichen (zwei Fassungen), offene Aufgabe mit Punkten und Musterlösung.
- Figuren: die Erzählkurve (Kind legt Karten auf vier Zonen und sieht danach die Kurve seiner Antwort), die gezeichnete Bildfolge (Kind bringt die Bilder in Reihenfolge), der Fahrplan (Kind ordnet Schreibschritte).
- Erzähl-Checkliste: wächst je Kapitel um eine Frage bis fünf (Kapitelende und Punkte der offenen Aufgaben).
- Daten in `src/data/`: baukasten, verben, reizwoerter, geschichten, schreibformen, Meldungstexte.
- Komponenten: `Erzaehlkurve` (legen, planen, pruefen, vergleichen), `Verbwahl`, `Schreibfahrplan`, `SchreibfahrplanAnzeige`. Keine prüft freie Texte; das tut das Kind mit Checkliste und Musterlösung.
- Rückmeldung nennt die Frage der Zone, die Situation des Satzes oder die Textstelle.
- Die richtige Option wechselt die Stelle, je Aufgabenart gleich viele Optionen; ein Test prüft die Verteilung.
- Neues Kapitel: Ordner mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`; neue Geschichten als Daten.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite aufbau/erzaehlkurve: Erzaehlbaukasten, Erzaehlkurve (Kopie, mit Kurve nach der Antwort), vier Übungen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: „Ja, die anderen Seiten folgen diesem Muster.“ Ja auch zur Abweichung bei pruefen.
- [x] Kapitel aufbau fertig: Wiederholung Schreibplan, Seite kurve-pruefen mit pruefen, vergleichen, Fahrplan, offener Aufgabe
- [x] Kapitel spannend: Wiederholung wörtliche Rede, Verbwahl, Spannungsmittel, Höhepunkt dehnen
- [x] Kapitel vorgaben: Reizwörter (freie Pläne), gezeichnete Bildfolge, Erzählkern
- [x] Kapitel nacherzaehlen: Der süße Brei, andere Sicht
- [x] Kapitel fortsetzen: Wiederholung Figuren, Leerstellen, Weiterschreiben
- [x] Test über alle Aufgaben: Lösungsposition verteilt, gleich viele Optionen, Generator lehnt nichts Richtiges ab
- [x] Prüfer (Kind, Fach), dann Fable-Prüfer; Funde beheben; Prüfer noch einmal über geänderte Seiten
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

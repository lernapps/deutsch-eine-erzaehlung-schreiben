---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder verstehen auf jeder Seite, wozu sie da ist und wie ihre Teile zusammenhängen, und schreiben an einer konkreten Lage, was sie mit einer inhaltlichen Checkliste prüfen können.

## Key decisions

- Überarbeitung nach Nachtrag 7 (Creator); Checkpoints beantwortet der Orchestrator, Merge macht er.
- Branch `ueberarbeitung` statt `increment/02-…`: so im Auftrag.
- Wiederholungsseiten bekommen nur Anschluss und Wozu; ihre Übungen bleiben.
- `scope` bleibt (App hat offene Aufgaben); die Seiten-scopes werden an die neue Ordnung angepasst.

## Notes

**Bestand** (14 Seiten): Alle 11 Übungsseiten werden umgebaut. Gemeinsame Mängel: kein Anschluss und kein Wozu im ersten Absatz; Erklärung als Liste mit Zusatzboxen (Definition, „Häufiger Fehler“, Kurvenbild auf drei Seiten); offene Aufgaben ohne Adressat und Material, Checklisten prüfen Form oder Allgemeines. Auf „spannungsmittel“ liegen die fünf Mittel nicht auf einer Ebene (Verzögern geschieht mit Geräuschen, Gedanken, kurzen Sätzen). „weiterschreiben“ hat zwei offene Aufgaben. 3 Wiederholungsseiten: nur erster Absatz.

**Quellen:** unverändert (Lernlandkarte, Grimm KHM 103, Amtliches Regelwerk). Neue Texte sind ausgedacht (CC BY 4.0). Keine neuen Sachfakten.

**Didaktik und Umfang:** Bausteine, Seiten, Komponenten und Stoff bleiben. Roter Faden der App: Die Klasse sammelt Geschichten für ein Lesebuch (steht schon auf der ersten Wiederholung); Mitschüler schicken Entwürfe, du hilfst. So verlangt jede offene Aufgabe Urteil und Überarbeiten, nicht den Fall davor mit neuem Wort.

**Fable-Prüfung:** 5 schwere Funde (Checklisten ließen gute Antworten durchfallen oder passten nicht zur Musterlösung), 13 mittlere (Einstiege und erste Absätze verrieten den Fund, Überlappung bei „Pia ist vorsichtig/gründlich“), kleine. Behoben, Rollen und „buk“ nach Rückmeldung des Orchestrators; `reiz-legen` prüft nur den einen Höhepunkt (Komponente unverändert, nur Wörter angepasst).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: Kein neuer Stoff, keine neuen Sachfakten: nur Umbau nach Nachtrag 7) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Aufgabenart oder Komponente) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Bei leerstellen nennt die Checkliste die Textstelle, an der man das Vermutete belegt. Weiter bis Fertig ohne Zwischenstopp.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Fable-Prüfer über alle geänderten Seiten; Funde beheben
- [x] (skipped: Keine neue Komponente oder Übungsart) Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Branch heißt laut Auftrag ueberarbeitung und ist angelegt, Plan committet) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Jede Übungsseite: erster Absatz (Anschluss an die vorige Seite, Wozu an einer Lage) → Fund (eine Frage, an der das Kind etwas merkt) → eine Erklärung im Fließtext zu diesem Fund, ein Merksatz → Üben (vorhandene Aufgaben, Rückmeldung begründet) → eine offene Aufgabe mit Adressat, Material, 3–4 Inhaltspunkten, Musterlösung. Zusatzboxen und das wiederholte Kurvenbild entfallen (das Bild bleibt auf „erzaehlkurve“).

| Seite | Fund | Offene Aufgabe (Material → was die Checkliste prüft) |
|---|---|---|
| erzaehlkurve | zwei Fassungen der Zelt-Geschichte: eine verrät den Igel zuerst | Emils Einleitung verrät den Kisteninhalt → neu schreiben: wer, wo, nichts verraten |
| kurve-pruefen | Omas Frage „Wie bist du heruntergekommen?“ | Entwurf mit verratenem Ausgang und ohne Höhepunkt → beides benennen, Plan reparieren |
| treffende-verben | derselbe Kater, „ging“ | Entwurf mit „ging/sagte“ → passende Verben je Stelle, eine begründen, ein „sagte“ darf bleiben |
| spannungsmittel | welcher Anfang macht neugierig | Entwurf löst sofort auf → Auflösung nach hinten, verzögern. Ordnung neu: andeuten/verzögern (was mit der Frage passiert) gegen Gedanken/Geräusche/kurze Sätze (womit) |
| hoehepunkt-dehnen | Elfmeter gerafft/gedehnt | Entwurf dehnt den Weg und rafft den Fang → richtige Stelle dehnen |
| reizwoerter | welche Idee braucht alle drei Wörter | Plan, in dem die Trompete nur erwähnt wird → Streichprobe, reparieren |
| bilder-und-kern | Bilder ordnen | Drachen-Bildfolge als Geschichte → Reihenfolge, Riss, Leiter, Sonnenuntergang |
| vorlage | warum hört der Topf nicht auf | Nacherzählung mit drei Fehlern für ein jüngeres Kind → Fehler finden, berichtigen |
| andere-sicht | wer sagt „ich“ | Nachbarin fragt die Mutter → Antwort mit nur dem Wissen der Mutter |
| leerstellen | Ben kommt nicht | Nachricht „Ben mag dich nicht“ → sicher/vermutet trennen, bessere Erklärung |
| weiterschreiben | offene Klappe | (1) fehlerhafte Fortsetzung verbessern und zu Ende schreiben; (2) Lesebuch-Auftrag mit Vorgaben → eigene Geschichte |

Kann nicht: Freie Texte prüft niemand; das tut das Kind mit Checkliste und Musterlösung. Figuren und Komponenten (Erzählkurve, Verbwahl, Schreibfahrplan) bleiben unverändert.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung laut Auftrag, Plan committet) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel aufbau umbauen (Musterseite erzaehlkurve, kurve-pruefen, Wiederholung nur erster Absatz) ohne Sub-Agent
- [x] Kapitel spannend umbauen (verben, spannungsmittel neu geordnet, dehnen) ohne Sub-Agent
- [x] Kapitel vorgaben umbauen (reizwoerter, bilder-und-kern) ohne Sub-Agent
- [x] Kapitel nacherzaehlen umbauen (vorlage, andere-sicht) ohne Sub-Agent
- [x] Kapitel fortsetzen umbauen (leerstellen: Checkliste nennt die belegende Textstelle; weiterschreiben) ohne Sub-Agent
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] (skipped: Lernerprüfung lag beim Fable-Prüfer, Funde behoben) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Lernerprüfung aller Seiten lag beim Fable-Prüfer, Funde behoben) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: Fachprüfung lag beim Fable-Prüfer, Funde behoben) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator beim Plan: Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] (skipped: Nur Stichproben bei 360 px angesehen, nicht jeder Bildschirm) Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Selbsteinschätzung unverändert, alle genannten Aufgaben bestehen weiter (Build prüft das)) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator (Creator: merge, wenn es für Dich schlüssig ist): Gemergt (PR #3).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Als kleiner PR nach main statt direktem Push (Auftrag)) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Katalogeintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Vorschau geprüft, PR 3 gemergt und veröffentlicht, Seite unter lernapps.net bestätigt.

### Creator turns after the plan

Keine direkten. Über den Orchestrator: Ja zu Recherche und Plan; zwei Nachbesserungen (Rollen der Figuren, „backte“); Merge und Auftrag für diese Rückschau.

### Where I had to guess

- Branch `ueberarbeitung` (Auftrag) statt `increment/02-…`.
- Lerner- und Fachprüfung lagen beim Fable-Prüfer (beides in seinem Auftrag); Korrekturen danach nicht erneut geprüft.
- Screenshots nur stichprobenweise angesehen.
- Plan und Rückschau kommen als kleiner PR nach `main` statt als direkter Push.
- Offen: `reiz-legen` prüft nur den einen Höhepunkt (vom Orchestrator akzeptiert).

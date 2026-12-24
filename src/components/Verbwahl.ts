// Verbwahl (lernapps/apps#1486, E11): ein Satz mit Lücke und einer Stimmung, vier Verben zur Wahl, jedes passende zählt.
// Kein gemeinsames Konzept. Das Datenformat der Sätze (satz, passt, falsch mit grund) folgt dem Modus `einsetzen` des
// Wortnetzes (K-14) aus lernapps/deutsch-woerter-und-sprachebenen (work, Commit 9c01a9a); dazu kommen die Stimmung,
// vier Angebote je Aufgabe und mehrere passende Verben.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Satz {
  /** Mit der Lücke ___. */
  satz: string;
  /** Wie die Stelle klingen soll, z. B. „leise und vorsichtig“. */
  stimmung: string;
  passt: string[];
  falsch: { wort: string; grund: string }[];
}

export interface Wortfeld {
  /** @verbatim */
  id: string;
  kern: { wort: string; art: string };
  saetze: Satz[];
}

export interface Texte {
  aufgabe: string;
  /** Mit {stimmung}. */
  stimmung: string;
  unbeantwortet: string;
  /** Hinter dem Grund, mit {stimmung}. */
  nachfrage: string;
}

export interface Props {
  felder: Wortfeld[];
  /** Nur dieses Wortfeld. @verbatim */
  feld?: string | undefined;
  texte: Texte;
}

export interface Task {
  satz: string;
  stimmung: string;
  optionen: string[];
  passt: string[];
}

export type Answer = string;

export const OPTIONEN = 4;

export function saetzeVon(props: Props): Satz[] {
  return props.felder.filter((f) => !props.feld || f.id === props.feld).flatMap((f) => f.saetze);
}

export function generate(seed: number, props: Props): Task {
  const alle = saetzeVon(props);
  const next = zufall(seed);
  const s = alle[(seed - 1) % alle.length] as Satz;
  // ein oder zwei passende, der Rest falsche: immer vier Angebote
  const passend = mischen(s.passt, next).slice(0, next() < 0.35 && s.passt.length > 1 ? 2 : 1);
  const andere = mischen(s.falsch, next)
    .slice(0, OPTIONEN - passend.length)
    .map((f) => f.wort);
  return { satz: s.satz, stimmung: s.stimmung, optionen: mischen([...passend, ...andere], next), passt: s.passt };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return typeof answer === "string" && task.passt.includes(answer);
}

export function solution(task: Task): Answer {
  return task.optionen.find((o) => task.passt.includes(o)) ?? task.passt[0] ?? "";
}

export function wrong(task: Task): Answer {
  return task.optionen.find((o) => !task.passt.includes(o)) ?? "";
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || task.passt.includes(answer)) return undefined;
  const grund = saetzeVon(props)
    .find((s) => s.satz === task.satz)
    ?.falsch.find((f) => f.wort === answer)?.grund;
  return grund === undefined ? undefined : `${grund} ${fuellen(props.texte.nachfrage, { stimmung: task.stimmung })}`;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [
      props.texte.aufgabe,
      "",
      task.satz.replace("___", "…"),
      "",
      fuellen(props.texte.stimmung, { stimmung: task.stimmung }),
      "",
      ...task.optionen.map((o) => `- ${o}`),
    ].join("\n"),
    solution: task.optionen.filter((o) => task.passt.includes(o)).join(", "),
  };
}

export const about = {
  task: "Ein Satz mit einer Lücke und dazu, wie die Stelle klingen soll. Das Kind wählt eines von vier Verben und drückt „Prüfen“.",
  answer: "Ein Verb.",
  correct: "Jedes Verb, das zur Stelle passt.",
  mistakes: ["Ein starkes Verb wählen, das nicht zur Stimmung der Stelle passt (rannte, wo es leise sein soll)."],
};

// Prüft alle Aufgaben der App auf einmal: vier Angebote je Auswahlfrage, die richtige Lösung nicht immer an derselben
// Stelle, und jede Übung aus einer Komponente nimmt ihre Lösung an und lehnt eine falsche Antwort mit Begründung ab.
/// <reference types="vite-plus/client" />
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { choiceOrder } from "../node_modules/@lernapps/app-templates/runtime/shared/questions/question.ts";
import * as Erzaehlkurve from "../src/components/Erzaehlkurve.ts";
import * as Schreibfahrplan from "../src/components/Schreibfahrplan.ts";
import * as Verbwahl from "../src/components/Verbwahl.ts";

const dateien = import.meta.glob("../src/**/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

interface Block {
  type: string;
  id?: string;
  component?: string;
  props?: Record<string, unknown>;
  options?: { correct: boolean }[];
  blocks?: Block[];
}

const flach = (blocks: Block[]): Block[] => blocks.flatMap((b) => [b, ...flach(b.blocks ?? [])]);

const bloecke = Object.entries(dateien)
  .filter(([f]) => /^\.\.\/src\/(?!data\/)[^/]+\/(?!chapter\.)[^/]+\.yaml$/.test(f))
  .flatMap(([, text]) => flach((parse(text) as { blocks: Block[] }).blocks));

const daten = (wert: unknown): unknown =>
  typeof wert === "object" && wert !== null && "data" in wert
    ? parse(dateien[`../src/data/${String((wert as { data: unknown }).data)}.yaml`] ?? "")
    : wert;

test("jede Auswahlfrage hat vier Angebote", () => {
  const fragen = bloecke.filter((b) => b.type === "single-choice" || b.type === "multiple-choice");
  expect(fragen.length).toBeGreaterThan(20);
  for (const f of fragen) expect(f.options, f.id).toHaveLength(4);
});

test("die richtige Lösung steht nicht immer an derselben Stelle", () => {
  const stellen = [0, 0, 0, 0];
  for (const f of bloecke.filter((b) => b.type === "single-choice")) {
    const richtig = (f.options ?? []).findIndex((o) => o.correct);
    stellen[choiceOrder(4, f.id ?? "").indexOf(richtig)]!++;
  }
  const alle = stellen.reduce((a, b) => a + b, 0);
  for (const n of stellen) {
    expect(n / alle, String(stellen)).toBeGreaterThan(0.1);
    expect(n / alle, String(stellen)).toBeLessThan(0.4);
  }
});

const logik = { Erzaehlkurve, Schreibfahrplan, Verbwahl } as unknown as Record<
  string,
  {
    generate(seed: number, props: unknown): unknown;
    check(task: unknown, answer: unknown): boolean;
    solution(task: unknown): unknown;
    wrong(task: unknown): unknown;
    reason(task: unknown, answer: unknown, props: unknown): string | undefined;
    describe(task: unknown, props: unknown): { task: string; solution: string };
  }
>;

test("jede erzeugte Aufgabe nimmt ihre Lösung an und begründet die falsche Antwort", () => {
  const uebungen = bloecke.filter((b) => b.type === "vue-component" && b.id !== undefined);
  expect(uebungen.length).toBeGreaterThan(8);
  for (const u of uebungen) {
    const l = logik[u.component ?? ""]!;
    const props = Object.fromEntries(Object.entries(u.props ?? {}).map(([k, v]) => [k, daten(v)]));
    for (let seed = 1; seed <= 200; seed++) {
      const task = l.generate(seed, props);
      const stelle = `${u.id}, seed ${seed}`;
      expect(l.check(task, l.solution(task)), stelle).toBe(true);
      expect(l.check(task, l.wrong(task)), stelle).toBe(false);
      expect(l.reason(task, l.wrong(task), props) ?? "", stelle).not.toMatch(/^$|\{\w+\}|undefined/);
      const text = l.describe(task, props);
      expect(`${text.task}\n${text.solution}`, stelle).not.toMatch(/\{\w+\}|undefined/);
      expect(text.solution, stelle).not.toBe("");
    }
  }
});

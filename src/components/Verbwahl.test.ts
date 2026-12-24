import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Props, type Satz } from "./Verbwahl.ts";

const satz: Satz = {
  satz: "Er ___ los.",
  stimmung: "leise",
  passt: ["schlich", "tappte"],
  falsch: [
    { wort: "rannte", grund: "laut" },
    { wort: "polterte", grund: "laut" },
    { wort: "stapfte", grund: "schwer" },
  ],
};
const props: Props = {
  felder: [{ id: "gehen", kern: { wort: "gehen", art: "Verb" }, saetze: [satz] }],
  texte: { aufgabe: "Wähle.", stimmung: "Stimmung: {stimmung}", unbeantwortet: "?", nachfrage: "Gesucht: {stimmung}." },
};

test("immer vier Angebote, jedes passende zählt, die falschen nennen den Grund", () => {
  let zweiPassende = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(task.optionen).toHaveLength(4);
    const passend = task.optionen.filter((o) => satz.passt.includes(o));
    expect(passend.length).toBeGreaterThanOrEqual(1);
    if (passend.length === 2) zweiPassende++;
    for (const p of passend) expect(check(task, p)).toBe(true);
    for (const o of task.optionen.filter((x) => !passend.includes(x))) {
      expect(check(task, o)).toBe(false);
      expect(reason(task, o, props)).toContain("Gesucht: leise.");
    }
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(describe(task, props).task).toContain("Er … los.");
  }
  expect(zweiPassende).toBeGreaterThan(20);
});

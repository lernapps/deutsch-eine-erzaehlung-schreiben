import { expect, test } from "vite-plus/test";
import { baue, type Thema } from "./Erzaehlbaukasten.ts";
import { zufall } from "./Zufall.ts";

const thema: Thema = {
  id: "t",
  titel: "{name} im Zelt",
  namen: ["Jonas", "Paul"],
  zeiten: ["Freitag"],
  einleitung: "Am {zeit} zeltete {name}.",
  problem: "Es raschelte.",
  steigerungen: ["eins", "zwei", "drei"],
  hoehepunkt: "{name} öffnete.",
  schluss: "Ein Igel.",
  dazu: "Es war still.",
};
const gruende = { einleitung: "a", problem: "b", steigerung: "c", hoehepunkt: "d", schluss: "e" };

test("zwei oder drei Steigerungen in der Reihenfolge der Daten, Platzhalter gefüllt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const g = baue([thema], [], gruende, zufall(seed));
    expect(g).toBeDefined();
    const ids = (g?.abschnitte ?? []).map((a) => a.id);
    const stufen = ids.filter((i) => i.startsWith("s"));
    expect(stufen.length).toBeGreaterThanOrEqual(2);
    expect([...stufen].sort()).toEqual(stufen);
    expect(stufen[0]).toBe("s1");
    expect(ids[0]).toBe("e");
    expect(ids.slice(-3)).toEqual(["h", "z", "e2"]);
    expect((g?.abschnitte ?? []).map((a) => a.text).join(" ")).not.toContain("{");
    expect((g?.abschnitte ?? []).map((a) => a.rang).every((r) => r >= 1)).toBe(true);
  }
});

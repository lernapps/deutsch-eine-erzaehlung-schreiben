// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Erzaehlkurve.test.ts (K-07).
import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  generate,
  kurvenPunkte,
  reason,
  solution,
  wrong,
  type Geschichte,
  type PlanAnswer,
  type Props,
} from "./Erzaehlkurve.ts";

const luege: Geschichte = {
  id: "pferd",
  titel: "Das Pferd auf dem Kirchturm",
  abschnitte: [
    { id: "e", text: "Ich ritt im Winter nach Russland.", zone: "einleitung", rang: 1, grund: "stellt vor" },
    {
      id: "s1",
      text: "Es schneite so viel, dass alles weiß war.",
      zone: "spannungsaufbau",
      rang: 1,
      grund: "erste Übertreibung",
    },
    {
      id: "s2",
      text: "Ich band mein Pferd an einen Pfahl im Schnee.",
      zone: "spannungsaufbau",
      rang: 2,
      grund: "steigert",
    },
    {
      id: "h",
      text: "Morgens hing mein Pferd oben am Kirchturm.",
      zone: "hoehepunkt",
      rang: 1,
      grund: "ganz unmöglich",
    },
    { id: "z", text: "Ich schoss den Zügel durch und ritt weiter.", zone: "schluss", rang: 1, grund: "löst" },
  ],
};

const offen: Geschichte = {
  id: "garten",
  titel: "Der Schlüssel",
  abschnitte: [
    { id: "a", text: "Jonas half im Garten.", zone: "einleitung", rang: 1, grund: "x" },
    { id: "b", text: "Er suchte im Beet.", zone: "spannungsaufbau", rang: 1, grund: "x" },
    { id: "c", text: "Er suchte im Kompost.", zone: "spannungsaufbau", rang: 2, grund: "x" },
    { id: "d", text: "Da glänzte etwas.", zone: "hoehepunkt", rang: 1, grund: "x" },
    { id: "f", text: "Sie tranken Kakao.", zone: "schluss", rang: 1, grund: "x" },
  ],
  folgen: [["c", "b"]],
};

const texte: Props["texte"] = {
  aufgabe: "Leg {titel} auf die Kurve.",
  zonen: [
    { id: "einleitung", name: "Einleitung", frage: "Wer, wann, wo?" },
    { id: "spannungsaufbau", name: "Spannungsaufbau", frage: "Wird das Problem größer?" },
    { id: "hoehepunkt", name: "Höhepunkt", frage: "Entscheidet es sich hier?" },
    { id: "schluss", name: "Schluss", frage: "Wie endet die Geschichte?" },
  ],
  vorrat: "Abschnitte",
  zone: "{n} {zone}, {anzahl} Karten",
  platz: "Platz {platz} von {von}",
  hoch: "hoch",
  runter: "runter",
  leer: "hier ablegen",
  gelegt: "„{karte}“ liegt bei {ziel}",
  zurueck: "„{karte}“ liegt wieder oben",
  falschZone: "„{abschnitt}“: {grund}",
  falschFolge: "Reihenfolge: „{abschnitt}“ {grund}",
  leereZone: "{zone} ist leer. {frage}",
  einHoehepunkt: "Genau ein Stichwort gehört an den Höhepunkt.",
  unbeantwortet: "Leg jede Karte in eine Zone.",
};

const legen: Props = { modus: "legen", geschichten: [luege, offen], texte };
const planen: Props = {
  modus: "planen",
  plaene: [{ id: "p", auftrag: "Plane eine Lügengeschichte.", woerter: ["Riesenkürbis", "Sturm", "Mond", "Leiter"] }],
  texte,
};

test("legen: viele Startwerte, gemischt, Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, legen);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), legen)).toBeDefined();
    expect(generate(seed, legen)).toEqual(task);
  }
});

test("legen: Steigerung in falscher Reihenfolge wird erkannt, erlaubte zweite Folge gilt", () => {
  const t1 = generate(1, { ...legen, auswahl: "pferd" });
  const vertauscht = { ...(solution(t1) as PlanAnswer), folge: ["s2", "s1"] };
  expect(check(t1, vertauscht)).toBe(false);
  expect(reason(t1, vertauscht, legen)).toBe("Reihenfolge: „Ich band mein Pferd an einen Pfahl im Schnee.“ steigert");
  const t2 = generate(1, { ...legen, auswahl: "garten" });
  expect(check(t2, { ...(solution(t2) as PlanAnswer), folge: ["c", "b"] })).toBe(true);
  expect(check(t2, undefined)).toBe(false);
});

test("planen: jedes Wort liegt, genau ein Höhepunkt, Einleitung und Schluss belegt", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, planen);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), planen)).toBe("Genau ein Stichwort gehört an den Höhepunkt.");
  }
  const task = generate(1, planen);
  const ohneSchluss = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "spannungsaufbau", Mond: "hoehepunkt", Leiter: "spannungsaufbau" },
    folge: ["Sturm", "Leiter"],
  };
  expect(check(task, ohneSchluss)).toBe(false);
  expect(reason(task, ohneSchluss, planen)).toBe("Schluss ist leer. Wie endet die Geschichte?");
  expect(describe(task, planen, "de").task).toContain("Plane eine Lügengeschichte.");
});

test("planen: ein Plan, der rückwärts läuft, gilt nicht", () => {
  const task = generate(1, { ...planen, texte: { ...texte, falschPlanFolge: "„{wort}“ vor „{vorher}“?" } });
  const rueckwaerts = {
    zonen: { Riesenkürbis: "schluss", Sturm: "einleitung", Mond: "hoehepunkt", Leiter: "spannungsaufbau" },
    folge: ["Leiter"],
  };
  expect(check(task, rueckwaerts)).toBe(false);
  const tausch = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "hoehepunkt", Mond: "spannungsaufbau", Leiter: "schluss" },
    folge: ["Mond"],
  };
  expect(check(task, tausch)).toBe(false);
  expect(reason(task, tausch, { ...planen, texte: { ...texte, falschPlanFolge: "„{wort}“ vor „{vorher}“?" } })).toBe(
    "„Mond“ vor „Sturm“?",
  );
  const gut = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "spannungsaufbau", Mond: "hoehepunkt", Leiter: "schluss" },
    folge: ["Sturm"],
  };
  expect(check(task, gut)).toBe(true);
});

// --- Erweiterungen aus E11 ---

const themen = [
  {
    id: "zelt",
    titel: "Zelt",
    namen: ["Jonas"],
    zeiten: ["Freitag"],
    einleitung: "Am {zeit} zeltete {name}.",
    problem: "Es raschelte.",
    steigerungen: ["Es kam näher.", "Ein Schatten.", "Es zog am Zelt."],
    hoehepunkt: "{name} öffnete.",
    schluss: "Ein Igel.",
    dazu: "Es war still.",
  },
];
const e11: Props = {
  modus: "legen",
  themen,
  texte: {
    ...texte,
    falschFehlt: "Nicht {gewaehlt}. {frage}",
    falschVergleich: "Such: {satz}",
    passtHoehepunkt: "Passt dein Höhepunkt?",
    muster: "Eine mögliche Lösung:",
  },
};

test("legen, pruefen, vergleichen aus dem Baukasten: viele Startwerte", () => {
  const fehlende = new Set<string>();
  const frueh = new Set<string>();
  for (const props of [
    e11,
    { ...e11, modus: "pruefen" as const },
    { ...e11, modus: "vergleichen" as const, versatz: "weit" as const },
    { ...e11, modus: "vergleichen" as const, versatz: "knapp" as const },
  ]) {
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      // beim Prüfen immer vier Sätze, sonst verriete die Zahl den fehlenden Teil
      if (props.modus === "pruefen") expect(task.karten).toHaveLength(4);
      expect(describe(task, props).solution).toBeTruthy();
      if (task.fehlt) fehlende.add(task.fehlt);
      if (task.fassungen) {
        frueh.add(task.frueh ?? "");
        const [a, b] = task.fassungen;
        expect([...(a ?? [])].sort()).toEqual([...(b ?? [])].sort());
        expect(a).not.toEqual(b);
        const falsche = task.fassungen[task.frueh === "a" ? 0 : 1] ?? [];
        const stelle = falsche.indexOf("h");
        const richtig = task.fassungen[task.frueh === "a" ? 1 : 0]?.indexOf("h") ?? 0;
        expect(stelle).toBeLessThan(richtig);
        if (props.versatz === "weit") expect(stelle).toBe(1);
        else expect(richtig - stelle).toBeLessThanOrEqual(2);
      }
    }
  }
  expect(fehlende.size).toBe(4);
  expect(frueh.size).toBe(2);
});

test("reizwörter: jeder Plan mit genau einem Höhepunkt gilt, die Rückmeldung fragt nach", () => {
  const props: Props = {
    ...e11,
    modus: "planen",
    themen: undefined,
    reizlisten: [
      { id: "ort", zone: "einleitung", woerter: ["Leuchtturm"] },
      { id: "ding", zone: "spannungsaufbau", woerter: ["Pfannkuchen"] },
      { id: "ereignis", zone: "hoehepunkt", woerter: ["Gewitter"] },
    ],
  };
  const task = generate(3, props);
  expect(task.karten).toHaveLength(3);
  const andersherum = {
    zonen: { Gewitter: "einleitung", Leuchtturm: "hoehepunkt", Pfannkuchen: "schluss" },
    folge: [],
  };
  expect(check(task, andersherum)).toBe(true);
  expect(check(task, solution(task))).toBe(true);
  const zwei = { zonen: { Gewitter: "hoehepunkt", Leuchtturm: "hoehepunkt", Pfannkuchen: "schluss" }, folge: [] };
  expect(reason(task, zwei, props)).toBe("Genau ein Stichwort gehört an den Höhepunkt. Passt dein Höhepunkt?");
  expect(describe(task, props).solution).toContain("Eine mögliche Lösung:");
});

test("die Kurve zeigt, was die Antwort ergibt: ohne Höhepunkt kein Gipfel", () => {
  const ohne = kurvenPunkte({ a: "einleitung", b: "spannungsaufbau", c: "schluss" });
  expect(ohne.map((p) => p.y)).not.toContain(15);
  const mit = kurvenPunkte({ a: "einleitung", b: "spannungsaufbau", h: "hoehepunkt", c: "schluss" });
  expect(mit.map((p) => p.y)).toContain(15);
});

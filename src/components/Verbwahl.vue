<script setup lang="ts">
// Verbwahl (E11): Satz mit Lücke und Stimmung, darunter vier Verben als Knöpfe. Jedes passende zählt (Verbwahl.ts).
import { computed, ref, watch } from "vue";
import { generate, type Answer } from "./Verbwahl.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  felder: {
    /** @verbatim */
    id: string;
    kern: { wort: string; art: string };
    saetze: { satz: string; stimmung: string; passt: string[]; falsch: { wort: string; grund: string }[] }[];
  }[];
  /** @verbatim */
  feld?: string;
  texte: { aufgabe: string; stimmung: string; unbeantwortet: string; nachfrage: string };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const wahl = ref<string | undefined>(undefined);
const teile = computed(() => task.value.satz.split("___"));

watch(
  () => props.seed,
  () => (wahl.value = undefined),
);

function waehlen(o: string): void {
  wahl.value = o;
  emit("answer", o);
}
</script>

<template>
  <div class="verbwahl">
    <p>{{ texte.aufgabe }}</p>
    <p class="verbwahl-satz">
      {{ teile[0] }}<span class="verbwahl-luecke">{{ wahl ?? "……" }}</span
      >{{ teile[1] }}
    </p>
    <p>{{ fuellen(texte.stimmung, { stimmung: task.stimmung }) }}</p>
    <div class="verbwahl-knoepfe" role="group" :aria-label="texte.aufgabe">
      <button v-for="o in task.optionen" :key="o" type="button" :aria-pressed="wahl === o" @click="waehlen(o)">
        <span v-if="wahl === o" aria-hidden="true">➜ </span>{{ o }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.verbwahl-satz {
  font-size: 1.1rem;
}

.verbwahl-luecke {
  display: inline-block;
  min-width: 6rem;
  padding: 0 0.25rem;
  border-bottom: 2px solid var(--page-border);
  text-align: center;
  font-weight: 700;
}

.verbwahl-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.verbwahl-knoepfe button {
  min-height: 2.75rem;
  padding: 0.4rem 1rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.verbwahl-knoepfe button[aria-pressed="true"] {
  border-width: 3px;
  border-color: var(--page-accent);
}
</style>

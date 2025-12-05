<script setup lang="ts">
import type { Card, Trait } from '../types/game'

defineProps<{
  card: Card
}>()

const emit = defineEmits<{
  select: [trait: Trait]
}>()

const traits: { key: Trait; label: string }[] = [
  { key: 'rep', label: 'REP' },
  { key: 'dip', label: 'DIP' },
  { key: 'agg', label: 'AGG' },
  { key: 'end', label: 'END' },
  { key: 'tac', label: 'TAC' },
  { key: 'act', label: 'ACT' }
]
</script>

<template>
  <div class="trait-selector">
    <h3>Wähle einen Trait:</h3>
    <div class="traits">
      <button
        v-for="trait in traits"
        :key="trait.key"
        @click="emit('select', trait.key)"
        class="trait-btn"
      >
        {{ trait.label }}: {{ card[trait.key] }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.trait-selector {
  background: rgba(0, 0, 0, 0.9);
  padding: 20px;
  border-radius: 10px;
  border: 2px solid gold;
  text-align: center;
  max-width: 300px;
}

h3 {
  color: white;
  margin: 0 0 15px 0;
}

.traits {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.trait-btn {
  padding: 10px 20px;
  background: linear-gradient(145deg, #1a1a2e, #16213e);
  border: 2px solid gold;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.2s;
}

.trait-btn:hover {
  background: linear-gradient(145deg, #2a2a4e, #26315e);
}
</style>

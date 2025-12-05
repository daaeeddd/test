<script setup lang="ts">
import { ref } from 'vue'
import type { Card, Trait } from '../types/game'
import GameCard from './GameCard.vue'

const props = defineProps<{
  playerCard: Card
  opponentCard: Card
  trait: Trait
  winner: 'player' | 'opponent'
}>()

const emit = defineEmits<{
  discardComplete: []
}>()

const phase = ref<'result' | 'discarding'>('result')

const traitLabels: Record<Trait, string> = {
  rep: 'REP',
  dip: 'DIP',
  agg: 'AGG',
  end: 'END',
  tac: 'TAC',
  act: 'ACT'
}

function startDiscard() {
  phase.value = 'discarding'
  setTimeout(() => {
    emit('discardComplete')
  }, 800)
}

// Auto-start discard nach 2 Sekunden
setTimeout(startDiscard, 2500)
</script>

<template>
  <div class="battle-result">
    <div class="battle-cards" :class="{ discarding: phase === 'discarding' }">
      <div class="battle-card player" :class="{ winner: winner === 'player' }">
        <GameCard :card="playerCard" />
        <div class="stat">{{ traitLabels[trait] }}: {{ playerCard[trait] }}</div>
      </div>

      <div class="vs">VS</div>

      <div class="battle-card opponent" :class="{ winner: winner === 'opponent' }">
        <GameCard :card="opponentCard" />
        <div class="stat">{{ traitLabels[trait] }}: {{ opponentCard[trait] }}</div>
      </div>
    </div>

    <div class="result-text" :class="winner">
      {{ winner === 'player' ? 'Du gewinnst!' : 'Gegner gewinnt!' }}
    </div>
  </div>
</template>

<style scoped>
.battle-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

.battle-cards {
  display: flex;
  align-items: center;
  gap: 30px;
}

.battle-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 15px;
  border-radius: 10px;
  transition: transform 0.8s ease-in, opacity 0.8s ease-in;
}

.battle-card.winner {
  background: rgba(0, 255, 0, 0.2);
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
}

/* Discard Animationen */
.discarding .battle-card.player {
  transform: translateX(-300px) rotate(-30deg);
  opacity: 0;
}

.discarding .battle-card.opponent {
  transform: translateX(300px) rotate(30deg);
  opacity: 0;
}

.discarding .vs {
  opacity: 0;
}

.stat {
  color: gold;
  font-size: 1.5rem;
  font-weight: bold;
}

.vs {
  color: red;
  font-size: 3rem;
  font-weight: bold;
  text-shadow: 0 0 10px red;
  transition: opacity 0.5s;
}

.result-text {
  font-size: 2rem;
  font-weight: bold;
  padding: 10px 30px;
  border-radius: 10px;
}

.result-text.player {
  color: #00ff00;
  text-shadow: 0 0 20px #00ff00;
}

.result-text.opponent {
  color: #ff4444;
  text-shadow: 0 0 20px #ff4444;
}
</style>

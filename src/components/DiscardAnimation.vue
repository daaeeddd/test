<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Card } from '../types/game'
import GameCard from './GameCard.vue'

const props = defineProps<{
  playerCard: Card
  opponentCard: Card
  winner: 'player' | 'opponent'
}>()

const emit = defineEmits<{
  complete: []
}>()

const animationState = ref<'showing' | 'discarding' | 'done'>('showing')

onMounted(() => {
  // Nach 2 Sekunden discard starten
  setTimeout(() => {
    animationState.value = 'discarding'

    // Nach Animation fertig melden
    setTimeout(() => {
      animationState.value = 'done'
      emit('complete')
    }, 800)
  }, 2000)
})
</script>

<template>
  <div class="discard-animation">
    <div
      class="card-wrapper player-card"
      :class="{
                discarding: animationState === 'discarding',
                winner: winner === 'player'
            }"
    >
      <GameCard :card="playerCard" />
    </div>

    <div
      class="card-wrapper opponent-card"
      :class="{
                discarding: animationState === 'discarding',
                winner: winner === 'opponent'
            }"
    >
      <GameCard :card="opponentCard" />
    </div>
  </div>
</template>

<style scoped>
.discard-animation {
  display: flex;
  gap: 50px;
  align-items: center;
}

.card-wrapper {
  transition: transform 0.8s ease-in, opacity 0.8s ease-in;
}

.card-wrapper.winner {
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
  border-radius: 10px;
}

.player-card.discarding {
  transform: translateY(200px) rotate(20deg);
  opacity: 0;
}

.opponent-card.discarding {
  transform: translateY(-200px) rotate(-20deg);
  opacity: 0;
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Card } from '../types/game'

defineProps<{
  card: Card
  side: 'player' | 'opponent'
}>()

const visible = ref(false)

onMounted(() => {
  // Kleine Verzögerung damit die Animation sichtbar ist
  setTimeout(() => {
    visible.value = true
  }, 50)
})
</script>

<template>
  <div class="played-card" :class="[side, { visible }]">
    <img :src="card.image" :alt="card.name" />
  </div>
</template>

<style scoped>
.played-card {
  width: 140px;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.played-card.player {
  transform: translateY(100px) scale(0.8);
  opacity: 0;
}

.played-card.player.visible {
  transform: translateY(0) scale(1);
  opacity: 1;
}

.played-card.opponent {
  transform: translateY(-100px) scale(0.8);
  opacity: 0;
}

.played-card.opponent.visible {
  transform: translateY(0) scale(1);
  opacity: 1;
}

.played-card img {
  width: 100%;
  display: block;
}
</style>

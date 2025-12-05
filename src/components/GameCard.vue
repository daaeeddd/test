<script setup lang="ts">
import type { Card } from '../types/game'

defineProps<{
  card: Card
  selected?: boolean
  played?: boolean
}>()
</script>

<template>
  <div class="card" :class="{ selected, played }">
    <img :src="card.image" :alt="card.name" />
  </div>
</template>

<style scoped>
.card {
  width: 140px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease;
  border-radius: 10px;
  overflow: hidden;
}

.card:hover:not(.played) {
  transform: translateY(-10px);
}

.card.selected {
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.8);
  transform: translateY(-15px);
}

.card.played {
  opacity: 0;
  transform: scale(0.5);
  pointer-events: none;
}

.card img {
  width: 100%;
  display: block;
}
</style>

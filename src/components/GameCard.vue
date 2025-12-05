<script setup lang="ts">
import type { Card } from '../types/game'

defineProps<{
  card: Card
  selected?: boolean
}>()
</script>

<template>
  <div class="card" :class="{ selected }">
    <img :src="card.image" :alt="card.name" />
  </div>
</template>

<style scoped>
.card {
  width: 140px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border-radius: 10px;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-10px);
}

.card.selected {
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.8);
  transform: translateY(-15px);
}

.card img {
  width: 100%;
  display: block;
}
</style>

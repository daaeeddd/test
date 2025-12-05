<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Card } from '../types/game'

defineProps<{
  card: Card
  side: 'player' | 'opponent'
}>()

const emit = defineEmits<{
  complete: []
}>()

const phase = ref<'drawing' | 'revealing' | 'done'>('drawing')

onMounted(() => {
  setTimeout(() => {
    phase.value = 'revealing'
  }, 500)

  setTimeout(() => {
    phase.value = 'done'
    emit('complete')
  }, 1200)
})
</script>

<template>
  <div class="draw-animation" :class="[side, phase]">
    <div v-if="phase === 'drawing'" class="card-back">
      <img src="/images/card_back.png" alt="Kartenrücken" />
    </div>

    <div v-else class="card-front">
      <img :src="card.image" :alt="card.name" />
    </div>
  </div>
</template>

<style scoped>
.draw-animation {
  width: 140px;
  height: 200px;
  position: absolute;
  transition: transform 0.5s ease, opacity 0.3s ease;
}

.draw-animation.player.drawing {
  transform: translateX(200px) scale(0.6);
  opacity: 0.8;
}

.draw-animation.player.revealing {
  transform: translateX(0) scale(1);
  opacity: 1;
}

.draw-animation.player.done {
  transform: translateX(0) translateY(50px);
  opacity: 0;
}

.draw-animation.opponent.drawing {
  transform: translateX(-200px) scale(0.6);
  opacity: 0.8;
}

.draw-animation.opponent.revealing {
  transform: translateX(0) scale(1);
  opacity: 1;
}

.draw-animation.opponent.done {
  transform: translateX(0) translateY(-50px);
  opacity: 0;
}

.card-back {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
}

.card-back img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-front {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
}

.card-front img {
  width: 100%;
  display: block;
}
</style>

<script setup lang="ts">
defineProps<{
  cardCount: number
}>()
</script>

<template>
  <div class="deck">
    <div class="deck-stack">
      <div
        v-for="n in Math.min(cardCount, 5)"
        :key="n"
        class="deck-card"
        :style="{
                    top: -(n * 2) + 'px',
                    left: (n * 1) + 'px'
                }"
      >
        <img src="/images/card_back.png" alt="Kartenrücken" />
      </div>
    </div>
    <span class="card-count">{{ cardCount }}</span>
  </div>
</template>

<style scoped>
.deck {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.deck-stack {
  position: relative;
  width: 80px;
  height: 120px;
}

.deck-card {
  position: absolute;
  width: 80px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5);
}

.deck-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-count {
  color: gold;
  font-weight: bold;
  font-size: 1.2rem;
}
</style>

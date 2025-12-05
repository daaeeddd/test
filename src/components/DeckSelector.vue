<script setup lang="ts">
export interface Deck {
  id: number
  name: string
  image?: string
}

defineProps<{
  decks: Deck[]
  selectedDeck: Deck | null
}>()

const emit = defineEmits<{
  select: [deck: Deck]
}>()
</script>

<template>
  <div class="deck-selector">
    <h2>Deck auswählen</h2>
    <div class="deck-list">
      <div
        v-for="deck in decks"
        :key="deck.id"
        class="deck-item"
        :class="{ selected: selectedDeck?.id === deck.id }"
        @click="emit('select', deck)"
      >
        <div class="deck-image">
          <img v-if="deck.image" :src="deck.image" :alt="deck.name" />
          <img v-else src="/images/card_back.png" alt="Deck" />
        </div>
        <div class="deck-info">
          <span class="deck-name">{{ deck.name }}</span>
          <span class="deck-count">20 Karten</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.deck-selector {
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid #333;
  border-radius: 15px;
  padding: 20px;
  backdrop-filter: blur(5px);
}

h2 {
  color: gold;
  margin: 0 0 20px 0;
  text-align: center;
}

.deck-list {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.deck-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: rgba(26, 26, 46, 0.8);
  border: 2px solid #444;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.deck-item:hover {
  border-color: gold;
  transform: translateY(-5px);
}

.deck-item.selected {
  border-color: #00ff00;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.4);
}

.deck-image {
  width: 80px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
}

.deck-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.deck-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.deck-name {
  color: white;
  font-weight: bold;
}

.deck-count {
  color: #888;
  font-size: 0.9rem;
}
</style>

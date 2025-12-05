<script setup lang="ts">
defineProps<{
  disabled: boolean
  queuing: boolean
}>()

const emit = defineEmits<{
  click: []
  cancel: []
}>()
</script>

<template>
  <div class="queue-container">
    <button
      v-if="!queuing"
      class="queue-btn"
      :class="{ disabled }"
      :disabled="disabled"
      @click="emit('click')"
    >
      <span class="btn-text">Spiel suchen</span>
    </button>

    <div v-else class="queuing">
      <div class="spinner"></div>
      <span class="queue-text">Suche Gegner...</span>
      <button class="cancel-btn" @click="emit('cancel')">Abbrechen</button>
    </div>

    <p v-if="disabled && !queuing" class="hint">
      Wähle ein Deck und einen Spielmodus aus
    </p>
  </div>
</template>

<style scoped>
.queue-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  background: rgba(0, 0, 0, 0.8);
  padding: 30px 50px;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 2px solid #333;
}

.queue-btn {
  padding: 20px 60px;
  font-size: 1.5rem;
  background: linear-gradient(145deg, #1a4a1a, #0d2d0d);
  border: 3px solid #00ff00;
  color: white;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;
}

.queue-btn:hover:not(.disabled) {
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
}

.queue-btn.disabled {
  background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
  border-color: #444;
  cursor: not-allowed;
  opacity: 0.6;
}

.hint {
  color: #ccc;
  font-size: 0.9rem;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.queuing {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: gold;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.queue-text {
  color: gold;
  font-size: 1.3rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.cancel-btn {
  padding: 10px 30px;
  background: rgba(255, 68, 68, 0.3);
  border: 2px solid #ff4444;
  color: #ff6666;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: bold;
}

.cancel-btn:hover {
  background: rgba(255, 68, 68, 0.5);
  color: white;
}
</style>

<script setup lang="ts">
export interface GameMode {
  id: string
  name: string
  description: string
}

defineProps<{
  modes: GameMode[]
  selectedMode: GameMode | null
}>()

const emit = defineEmits<{
  select: [mode: GameMode]
}>()
</script>

<template>
  <div class="mode-selector">
    <h2>Spielmodus</h2>
    <div class="mode-list">
      <div
        v-for="mode in modes"
        :key="mode.id"
        class="mode-item"
        :class="{ selected: selectedMode?.id === mode.id }"
        @click="emit('select', mode)"
      >
        <div class="mode-info">
          <span class="mode-name">{{ mode.name }}</span>
          <span class="mode-description">{{ mode.description }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mode-selector {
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

.mode-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mode-item {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: rgba(26, 26, 46, 0.8);
  border: 2px solid #444;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mode-item:hover {
  border-color: gold;
}

.mode-item.selected {
  border-color: #00ff00;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.4);
}

.mode-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mode-name {
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
}

.mode-description {
  color: #888;
  font-size: 0.9rem;
}
</style>

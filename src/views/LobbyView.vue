<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { connect, send } from '../services/websocket'
import DeckSelector from '../components/DeckSelector.vue'
import ModeSelector from '../components/ModeSelector.vue'
import QueueButton from '../components/QueueButton.vue'
import type { Deck, GameMode } from '../types/game'

const store = useGameStore()

// Dummy Decks - später vom Server
const decks = ref<Deck[]>([
  { id: 1, name: 'Starter Deck' },
  { id: 2, name: 'Pro Deck' },
  { id: 3, name: 'Meme Deck' }
])

// Spielmodi
const modes = ref<GameMode[]>([
  { id: 'ranked', name: 'Ranked', description: 'Kompetitiv mit Ranglistenpunkten' },
  { id: 'autobattle', name: 'Autobattle', description: 'Automatischer Kampf – lehn dich zurück' },
  { id: 'quickbattle', name: 'Quick-Battle', description: 'Schnelles Spiel für zwischendurch' }
])

const selectedDeck = ref<Deck | null>(null)
const selectedMode = ref<GameMode | null>(null)
const isQueuing = ref(false)

const canQueue = computed(() => selectedDeck.value !== null && selectedMode.value !== null)

function onDeckSelect(deck: Deck) {
  selectedDeck.value = deck
}

function onModeSelect(mode: GameMode) {
  selectedMode.value = mode
}

function startQueue() {
  if (!canQueue.value) return

  isQueuing.value = true
  connect()
  send({
    type: 'queue_join',
    deck_id: selectedDeck.value!.id,
    mode: selectedMode.value!.id
  })
}

function cancelQueue() {
  isQueuing.value = false
  send({ type: 'queue_leave' })
}

function debugStartGame() {
  store.currentView = 'game'
}

</script>

<template>
  <div class="lobby">
    <div class="lobby-header">
      <h1>Pr0game Arena</h1>
    </div>

    <div class="lobby-content">
      <div class="selection-area">
        <DeckSelector
          :decks="decks"
          :selected-deck="selectedDeck"
          @select="onDeckSelect"
        />

        <ModeSelector
          :modes="modes"
          :selected-mode="selectedMode"
          @select="onModeSelect"
        />
      </div>

      <QueueButton
        :disabled="!canQueue"
        :queuing="isQueuing"
        @click="startQueue"
        @cancel="cancelQueue"
      />

      <!-- Debug -->
      <button class="debug-btn" @click="debugStartGame">
        [DEBUG] Direkt ins Spiel
      </button>

    </div>
  </div>
</template>

<style scoped>
.lobby {
  min-height: 100vh;
  width: 100vw;
  background: url('/images/background.png') center center / cover no-repeat fixed;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
}

.lobby-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  margin-bottom: 40px;
}

h1 {
  color: gold;
  font-size: 3rem;
  margin: 0;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.5), 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.lobby-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  width: 100%;
  max-width: 800px;
}

.selection-area {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  width: 100%;
}

@media (max-width: 768px) {
  .selection-area {
    grid-template-columns: 1fr;
  }
}

.debug-btn {
  margin-top: 20px;
  padding: 10px 20px;
  background: rgba(255, 0, 0, 0.3);
  border: 2px dashed #ff4444;
  color: #ff6666;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
}

.debug-btn:hover {
  background: rgba(255, 0, 0, 0.5);
  color: white;
}
</style>

<script setup lang="ts">
import { onMounted } from 'vue'
import { connect } from '../services/websocket'
import { useGameStore } from '../stores/gameStore'

const store = useGameStore()

onMounted(() => {
  connect()
})
</script>

<template>
  <div class="lobby">
    <h1>Kartenspiel</h1>
    <p>Warte auf Spiel...</p>

    <!-- Debug Buttons - später entfernen -->
    <div style="margin-top: 20px; padding: 10px; background: #333;">
      <p>Debug:</p>
      <button @click="store.currentView = 'game'">→ Game</button>
      <button @click="store.currentView = 'result'">→ Result</button>
    </div>
  </div>
</template>

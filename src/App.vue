<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from './stores/gameStore'

import LobbyView from './views/LobbyView.vue'
import GameView from './views/GameView.vue'
import ResultView from './views/ResultView.vue'

const store = useGameStore()

const viewComponents = {
  lobby: LobbyView,
  game: GameView,
  result: ResultView
}

const currentComponent = computed(() => viewComponents[store.currentView])
</script>

<template>
  <component :is="currentComponent" />
</template>

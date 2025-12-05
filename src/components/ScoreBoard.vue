<script setup lang="ts">
defineProps<{
  playerScore: number
  opponentScore: number
  playerName?: string
  opponentName?: string
}>()
</script>

<template>
  <div class="scoreboard">
    <div class="player-score">
      <span class="name">{{ playerName ?? 'Du' }}</span>
      <span class="score">{{ playerScore }}</span>
    </div>
    <div class="divider">:</div>
    <div class="opponent-score">
      <span class="score">{{ opponentScore }}</span>
      <span class="name">{{ opponentName ?? 'Gegner' }}</span>
    </div>
  </div>
</template>

<style scoped>
.scoreboard {
  display: flex;
  align-items: center;
  gap: 15px;
  background: rgba(0, 0, 0, 0.8);
  padding: 10px 25px;
  border-radius: 10px;
  border: 2px solid gold;
}

.player-score, .opponent-score {
  display: flex;
  align-items: center;
  gap: 10px;
}

.name {
  color: #aaa;
  font-size: 1rem;
}

.score {
  color: gold;
  font-size: 2rem;
  font-weight: bold;
}

.divider {
  color: white;
  font-size: 2rem;
  font-weight: bold;
}
</style>

<script setup lang="ts">
import { useGameStore } from '../stores/gameStore'
import GameCard from '../components/GameCard.vue'
import TraitSelector from '../components/TraitSelector.vue'
import BattleResult from '../components/BattleResult.vue'
import CardDeck from '../components/CardDeck.vue'
import RoundTimer from '../components/RoundTimer.vue'
import ScoreBoard from "../components/ScoreBoard.vue"
import { send } from '../services/websocket'
import type { Trait } from '../types/game'

const store = useGameStore()

function onCardClick(card: typeof store.hand[0]) {
  if (store.phase === 'select_card') {
    store.selectCard(card)
    send({ type: 'select_card', cardId: card.id })
  }
}

function onTraitSelect(trait: Trait) {
  store.selectTrait(trait)
  send({ type: 'select_trait', trait })
  setTimeout(() => store.simulateBattle(), 1000)
}

function onTimeout() {
  console.log('Zeit abgelaufen!')
}
</script>

<template>
  <div class="game">
    <!-- Timer oben links -->
    <div class="timer-container" v-if="store.phase === 'select_card' || store.phase === 'select_trait'">
      <RoundTimer
        :seconds="store.timerSeconds"
        :running="store.timerRunning || store.phase === 'select_card'"
        @timeout="onTimeout"
      />
    </div>

    <!-- Score oben rechts -->
    <div class="score-container">
      <ScoreBoard
        :player-score="store.playerScore"
        :opponent-score="store.opponentScore"
        :player-name="store.playerName"
        :opponent-name="store.opponentName"
      />
    </div>

    <!-- Gegner-Bereich -->
    <div class="opponent-area">
      <CardDeck :card-count="store.opponentDeckCount" />
      <div class="opponent-cards">
        <div v-for="n in store.opponentCardCount" :key="n" class="card-back"></div>
      </div>
    </div>

    <!-- Spielfeld Mitte -->
    <div class="battlefield">
      <div class="status" v-if="store.phase !== 'battle'">
        <span v-if="store.currentTurn === 'player' && store.phase === 'select_card'">
          Wähle eine Karte!
        </span>
        <span v-else-if="store.phase === 'select_trait'">
          Wähle einen Trait!
        </span>
        <span v-else-if="store.phase === 'waiting'">
          Warte auf Gegner...
        </span>
      </div>

      <TraitSelector
        v-if="store.phase === 'select_trait' && store.selectedCard"
        :card="store.selectedCard"
        @select="onTraitSelect"
      />

      <template v-if="store.phase === 'battle' && store.battleResult">
        <BattleResult
          :player-card="store.battleResult.playerCard"
          :opponent-card="store.battleResult.opponentCard"
          :trait="store.battleResult.trait"
          :winner="store.battleResult.winner"
        />
      </template>
    </div>

    <!-- Spieler-Bereich -->
    <div class="player-area">
      <div class="hand">
        <GameCard
          v-for="card in store.hand"
          :key="card.id"
          :card="card"
          :selected="store.selectedCard?.id === card.id"
          @click="onCardClick(card)"
        />
      </div>
      <CardDeck :card-count="store.deckCount" />
    </div>
  </div>
</template>

<style scoped>
.game {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 20px;
  background: #0a0a15;
  position: relative;
}

.timer-container {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
}

.opponent-area {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  padding: 10px;
}

.opponent-cards {
  display: flex;
  gap: 5px;
}

.card-back {
  width: 80px;
  height: 120px;
  background: linear-gradient(145deg, #2d1b4e, #1a1030);
  border: 2px solid #444;
  border-radius: 8px;
}

.battlefield {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.status {
  color: gold;
  font-size: 1.5rem;
  font-weight: bold;
}

.player-area {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  padding: 10px;
}

.hand {
  display: flex;
  gap: 15px;
}

.score-container {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
}
</style>

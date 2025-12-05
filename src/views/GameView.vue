<script setup lang="ts">
import { useGameStore } from '../stores/gameStore'
import GameCard from '../components/GameCard.vue'
import TraitSelector from '../components/TraitSelector.vue'
import BattleResult from '../components/BattleResult.vue'
import CardDeck from '../components/CardDeck.vue'
import RoundTimer from '../components/RoundTimer.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import PlayedCard from '../components/PlayedCard.vue'
import OpponentCard from '../components/OpponentCard.vue'
import DrawAnimation from '../components/DrawAnimation.vue'
import GameEndScreen from '../components/GameEndScreen.vue'
import { send } from '../services/websocket'
import type { Trait } from '../types/game'

const store = useGameStore()

function onCardClick(card: typeof store.hand[0]) {
  if (store.phase === 'select_card' || store.phase === 'select_trait') {
    store.selectCard(card)
    send({ type: 'select_card', card_id: card.id })
  }
}

function onTraitSelect(trait: Trait) {
  store.selectTrait(trait)
  send({ type: 'select_trait', trait })
  // Debug: simulateBattle später entfernen wenn Backend läuft
  setTimeout(() => store.simulateBattle(), 1500)
}

function onDiscardComplete() {
  store.resetRound()
}

function onTimeout() {
  console.log('Zeit abgelaufen!')
}

function onDrawComplete() {
  store.finishDrawing()
}

function onGameEnd() {
  store.currentView = 'lobby'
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
        <OpponentCard
          v-for="n in store.opponentCardCount"
          :key="n"
          :playing="store.opponentPlayingIndex === n - 1 && (store.phase === 'cards_played' || store.phase === 'battle')"
        />
      </div>
    </div>

    <!-- Spielfeld Mitte -->
    <div class="battlefield">
      <div class="status" v-if="store.phase === 'select_card' || store.phase === 'select_trait' || store.phase === 'waiting'">
        <span v-if="store.phase === 'select_card'">Wähle eine Karte!</span>
        <span v-else-if="store.phase === 'select_trait'">Wähle einen Trait!</span>
        <span v-else-if="store.phase === 'waiting'">Warte auf Gegner...</span>
      </div>

      <TraitSelector
        v-if="store.phase === 'select_trait' && store.selectedCard"
        :card="store.selectedCard"
        @select="onTraitSelect"
      />

      <div class="played-cards" v-if="store.phase === 'cards_played'">
        <PlayedCard
          v-if="store.selectedCard"
          :card="store.selectedCard"
          side="player"
        />
        <div class="vs-placeholder">VS</div>
        <PlayedCard
          v-if="store.opponentSelectedCard"
          :card="store.opponentSelectedCard"
          side="opponent"
        />
      </div>

      <template v-if="store.phase === 'battle' && store.battleResult">
        <BattleResult
          :player-card="store.battleResult.playerCard"
          :opponent-card="store.battleResult.opponentCard"
          :trait="store.battleResult.trait"
          :winner="store.battleResult.winner"
          @discard-complete="onDiscardComplete"
        />
      </template>

      <div class="draw-container" v-if="store.phase === 'drawing' && store.drawingCard">
        <p class="draw-text">Neue Karte!</p>
        <DrawAnimation
          :card="store.drawingCard"
          side="player"
          @complete="onDrawComplete"
        />
      </div>
    </div>

    <!-- Spieler-Bereich -->
    <div class="player-area">
      <div class="hand">
        <GameCard
          v-for="card in store.hand"
          :key="card.id"
          :card="card"
          :selected="store.selectedCard?.id === card.id && store.phase === 'select_trait'"
          :played="store.selectedCard?.id === card.id && (store.phase === 'cards_played' || store.phase === 'battle')"
          @click="onCardClick(card)"
        />
      </div>
      <CardDeck :card-count="store.deckCount" />
    </div>
  </div>

  <!-- Spiel-Ende Screen AUSSERHALB des .game divs -->
  <Teleport to="body">
    <GameEndScreen
      v-if="store.phase === 'game_end' && store.gameWinner"
      :winner="store.gameWinner"
      :player-score="store.playerScore"
      :opponent-score="store.opponentScore"
      :player-name="store.playerName"
      :opponent-name="store.opponentName"
      @close="onGameEnd"
    />
  </Teleport>
</template>

<style scoped>
.game {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  padding: 20px;
  background: url('/images/background.png') center center / cover no-repeat fixed;
  position: relative;
  overflow: hidden;
}

.game::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 0;
}

.game > * {
  position: relative;
  z-index: 1;
}

.timer-container {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
}

.score-container {
  position: absolute;
  top: 20px;
  right: 20px;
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
  width: 100px;
  height: 150px;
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

.played-cards {
  display: flex;
  align-items: center;
  gap: 30px;
}

.vs-placeholder {
  color: red;
  font-size: 3rem;
  font-weight: bold;
  text-shadow: 0 0 10px red;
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
.draw-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.draw-text {
  color: gold;
  font-size: 1.5rem;
  font-weight: bold;
  animation: pulse 0.5s infinite alternate;
}

@keyframes pulse {
  from { opacity: 0.7; }
  to { opacity: 1; }
}
</style>

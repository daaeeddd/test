import { defineStore } from 'pinia'
import type {
  Card,
  Trait,
  GamePhase,
  ViewType,
  ServerGameStart,
  ServerCardPlayed,
  ServerBattleResult,
  ServerDrawCard,
  ServerGameEnd,
  ServerError,
} from '../types/game'

// BattleResult für lokale Anzeige
export interface BattleResultDisplay {
  playerCard: Card
  opponentCard: Card
  trait: Trait
  winner: 'player' | 'opponent'
}

interface GameState {
  // Connection
  connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error'

  // Lobby
  currentView: ViewType
  queuePosition: number | null
  estimatedWait: number | null

  // Game Info
  gameId: string | null
  playerName: string
  opponentName: string

  // Cards
  hand: Card[]
  deckCount: number
  opponentCardCount: number
  opponentDeckCount: number

  // Game State
  phase: GamePhase
  currentTurn: 'player' | 'opponent'
  selectedCard: Card | null
  opponentSelectedCard: Card | null
  opponentPlayingIndex: number | null
  selectedTrait: Trait | null

  // Battle
  battleResult: BattleResultDisplay | null

  // Score
  playerScore: number
  opponentScore: number
  maxScore: number
  gameWinner: 'player' | 'opponent' | null

  // Timer
  timerSeconds: number
  timerRunning: boolean

  // Drawing
  drawingCard: Card | null

  // Error
  lastError: string | null
}

export const useGameStore = defineStore('game', {
  state: (): GameState => ({
    // Connection
    connectionStatus: 'disconnected',

    // Lobby
    currentView: 'lobby',
    queuePosition: null,
    estimatedWait: null,

    // Game Info
    gameId: null,
    playerName: 'Du',
    opponentName: 'Gegner',

    // Cards - Dummy Daten für Testing
    hand: [
      { id: 1, name: 'Ballermann', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Ballermann', rep: 92, dip: 90, agg: 87, end: 96, tac: 95, act: 92 },
      { id: 2, name: 'Ganroc', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Ganroc', rep: 45, dip: 60, agg: 80, end: 70, tac: 55, act: 40 },
      { id: 3, name: 'Unnamed1', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Unnamed1', rep: 78, dip: 85, agg: 30, end: 50, tac: 90, act: 65 }
    ],
    deckCount: 20,
    opponentCardCount: 5,
    opponentDeckCount: 15,

    // Game State
    phase: 'select_card',
    currentTurn: 'player',
    selectedCard: null,
    opponentSelectedCard: null,
    opponentPlayingIndex: null,
    selectedTrait: null,

    // Battle
    battleResult: null,

    // Score
    playerScore: 0,
    opponentScore: 0,
    maxScore: 3,
    gameWinner: null,

    // Timer
    timerSeconds: 30,
    timerRunning: false,

    // Drawing
    drawingCard: null,

    // Error
    lastError: null
  }),

  actions: {
    // === SERVER MESSAGE HANDLERS ===

    startGame(data: ServerGameStart) {
      this.gameId = data.game_id
      this.opponentName = data.opponent_name
      this.hand = data.your_hand
      this.deckCount = data.your_deck_count
      this.opponentCardCount = data.opponent_card_count
      this.opponentDeckCount = data.opponent_deck_count
      this.currentTurn = data.starting_player
      this.phase = data.starting_player === 'player' ? 'select_card' : 'opponent_selecting'
      this.currentView = 'game'
      this.playerScore = 0
      this.opponentScore = 0
      this.gameWinner = null
    },

    handleCardPlayed(data: ServerCardPlayed) {
      if (data.player === 'opponent') {
        this.opponentPlayingIndex = data.card_index ?? 0
        if (data.card) {
          this.opponentSelectedCard = data.card
        }
      }
    },

    handleBattleResult(data: ServerBattleResult) {
      this.battleResult = {
        playerCard: data.player_card,
        opponentCard: data.opponent_card,
        trait: data.trait,
        winner: data.winner
      }
      this.playerScore = data.player_score
      this.opponentScore = data.opponent_score
      this.phase = 'battle'
    },

    handleDrawCard(data: ServerDrawCard) {
      this.drawingCard = data.card
      this.deckCount = data.your_deck_count
      this.opponentCardCount = data.opponent_card_count
      this.opponentDeckCount = data.opponent_deck_count
      this.phase = 'drawing'
    },

    handleGameEnd(data: ServerGameEnd) {
      this.gameWinner = data.winner
      this.playerScore = data.player_score
      this.opponentScore = data.opponent_score
      this.phase = 'game_end'
    },

    handleError(data: ServerError) {
      this.lastError = data.message
      console.error('Server Error:', data.message)
    },

    // === CLIENT ACTIONS ===

    selectCard(card: Card) {
      if ((this.phase === 'select_card' || this.phase === 'select_trait') && this.currentTurn === 'player') {
        this.selectedCard = card
        this.phase = 'select_trait'
        this.timerRunning = true
      }
    },

    selectTrait(trait: Trait) {
      if (this.phase === 'select_trait') {
        this.selectedTrait = trait
        this.timerRunning = false
        this.phase = 'cards_played'
      }
    },

    finishDrawing() {
      if (this.drawingCard) {
        this.hand.push(this.drawingCard)
      }
      this.drawingCard = null
      this.phase = 'select_card'
      this.timerRunning = false
    },

    resetRound() {
      // Gespielte Karte aus Hand entfernen
      if (this.selectedCard) {
        this.hand = this.hand.filter(c => c.id !== this.selectedCard!.id)
      }
      // Gegnerkarte reduzieren
      if (this.opponentPlayingIndex !== null) {
        this.opponentCardCount--
      }

      this.selectedCard = null
      this.opponentSelectedCard = null
      this.opponentPlayingIndex = null
      this.selectedTrait = null
      this.battleResult = null

      // Check ob Spiel vorbei
      if (this.gameWinner) {
        this.phase = 'game_end'
      } else {
        this.startDrawPhase()
      }
    },

    // === DEBUG ACTIONS (später entfernen) ===

    startDrawPhase() {
      const newCard: Card = {
        id: Date.now(),
        name: 'Neu',
        image: 'https://placehold.co/140x200/1a1a2e/gold?text=Neu',
        rep: Math.floor(Math.random() * 100),
        dip: Math.floor(Math.random() * 100),
        agg: Math.floor(Math.random() * 100),
        end: Math.floor(Math.random() * 100),
        tac: Math.floor(Math.random() * 100),
        act: Math.floor(Math.random() * 100)
      }

      this.drawingCard = newCard
      this.phase = 'drawing'
      this.deckCount--
      this.opponentDeckCount--
      this.opponentCardCount++
    },

    simulateBattle() {
      if (this.selectedCard && this.selectedTrait) {
        const opponentCard: Card = {
          id: 99,
          name: 'Gegner',
          image: 'https://placehold.co/140x200/2d1b4e/gold?text=Gegner',
          rep: 70, dip: 75, agg: 65, end: 80, tac: 60, act: 55
        }

        this.opponentSelectedCard = opponentCard
        this.opponentPlayingIndex = Math.floor(Math.random() * this.opponentCardCount)

        const playerValue = this.selectedCard[this.selectedTrait]
        const opponentValue = opponentCard[this.selectedTrait]
        const winner = playerValue >= opponentValue ? 'player' : 'opponent'

        this.battleResult = {
          playerCard: this.selectedCard,
          opponentCard,
          trait: this.selectedTrait,
          winner
        }

        if (winner === 'player') {
          this.playerScore++
        } else {
          this.opponentScore++
        }

        if (this.playerScore >= this.maxScore) {
          this.gameWinner = 'player'
        } else if (this.opponentScore >= this.maxScore) {
          this.gameWinner = 'opponent'
        }

        this.phase = 'battle'
      }
    },

    resetGame() {
      this.currentView = 'lobby'
      this.gameId = null
      this.hand = []
      this.selectedCard = null
      this.opponentSelectedCard = null
      this.selectedTrait = null
      this.battleResult = null
      this.playerScore = 0
      this.opponentScore = 0
      this.gameWinner = null
      this.phase = 'select_card'
      this.queuePosition = null
      this.estimatedWait = null
    }
  }
})

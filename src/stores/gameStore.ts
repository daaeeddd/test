import { defineStore } from 'pinia'
import type { ViewType, GameData, Card, ServerMessage, Trait, BattleResult } from '../types/game'

interface GameState {
  currentView: ViewType
  hand: Card[]
  opponentCardCount: number
  opponentDeckCount: number
  currentTurn: 'player' | 'opponent'
  phase: 'select_card' | 'select_trait' | 'waiting' | 'opponent_selecting' | 'battle'
  selectedCard: Card | null
  opponentSelectedCard: Card | null
  selectedTrait: Trait | null
  battleResult: BattleResult | null
  deckCount: number
  timerSeconds: number
  timerRunning: boolean
  playerScore: number
  opponentScore: number
  playerName: string
  opponentName: string
}

export const useGameStore = defineStore('game', {
  state: (): GameState => ({
    currentView: 'lobby',
    hand: [
      { id: 1, name: 'Ballermann', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Ballermann', rep: 92, dip: 90, agg: 87, end: 96, tac: 95, act: 92 },
      { id: 2, name: 'Ganroc', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Ganroc', rep: 45, dip: 60, agg: 80, end: 70, tac: 55, act: 40 },
      { id: 3, name: 'Unnamed1', image: 'https://placehold.co/140x200/1a1a2e/gold?text=Unnamed1', rep: 78, dip: 85, agg: 30, end: 50, tac: 90, act: 65 }
    ],
    opponentCardCount: 5,
    opponentDeckCount: 15,
    currentTurn: 'player',
    phase: 'select_card',
    selectedCard: null,
    opponentSelectedCard: null,
    selectedTrait: null,
    battleResult: null,
    deckCount: 20,
    timerSeconds: 30,
    timerRunning: false,
    playerScore: 0,
    opponentScore: 0,
    playerName: 'Locke',
    opponentName: 'Unnamend1',
  }),

  actions: {
    handleServerMessage(message: ServerMessage) {
      if (message.type === 'view_change' && message.view) {
        this.currentView = message.view
      }
      if (message.type === 'card_battle' && message.battle) {
        this.battleResult = message.battle
        this.phase = 'battle'
      }
      if (message.data) {
        this.hand = message.data.hand
        this.opponentCardCount = message.data.opponentCardCount
        this.currentTurn = message.data.currentTurn
        this.phase = message.data.phase
        this.selectedCard = message.data.selectedCard ?? null
        this.opponentSelectedCard = message.data.opponentSelectedCard ?? null
        this.selectedTrait = message.data.selectedTrait ?? null
      }
    },

    selectCard(card: Card) {
      if (this.phase === 'select_card' && this.currentTurn === 'player') {
        this.selectedCard = card
        this.phase = 'select_trait'
        this.timerRunning = true
      }
    },

    selectTrait(trait: Trait) {
      if (this.phase === 'select_trait') {
        this.selectedTrait = trait
        this.phase = 'waiting'
        this.timerRunning = false
      }
    },

    // Debug: Simuliere ein Battle
    simulateBattle() {
      if (this.selectedCard && this.selectedTrait) {
        const opponentCard: Card = {
          id: 99, name: 'Gegner', image: 'https://placehold.co/140x200/2d1b4e/gold?text=Gegner',
          rep: 70, dip: 75, agg: 65, end: 80, tac: 60, act: 55
        }
        const playerValue = this.selectedCard[this.selectedTrait]
        const opponentValue = opponentCard[this.selectedTrait]
        const winner = playerValue >= opponentValue ? 'player' : 'opponent'

        this.battleResult = {
          playerCard: this.selectedCard,
          opponentCard,
          trait: this.selectedTrait,
          winner
        }

        // Score erhöhen
        if (winner === 'player') {
          this.playerScore++
        } else {
          this.opponentScore++
        }

        this.phase = 'battle'
      }
    }
  }
})

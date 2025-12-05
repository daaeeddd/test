export interface Card {
  id: number
  name: string
  image: string
  rep: number
  dip: number
  agg: number
  end: number
  tac: number
  act: number
}

export type Trait = 'rep' | 'dip' | 'agg' | 'end' | 'tac' | 'act'

export type ViewType = 'lobby' | 'game' | 'result'

export interface ServerMessage {
  type: 'view_change' | 'game_update' | 'card_battle' | 'error'
  view?: ViewType
  data?: GameData
  battle?: BattleResult
}

export interface GameData {
  hand: Card[]
  opponentCardCount: number
  currentTurn: 'player' | 'opponent'
  phase: 'select_card' | 'select_trait' | 'waiting' | 'opponent_selecting'
  selectedCard?: Card
  opponentSelectedCard?: Card
  selectedTrait?: Trait
}

export interface BattleResult {
  playerCard: Card
  opponentCard: Card
  trait: Trait
  winner: 'player' | 'opponent'
}

export interface Deck {
  id: number
  name: string
  image?: string
}

export interface GameMode {
  id: string
  name: string
  description: string
}

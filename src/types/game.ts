// === KARTEN & GAME STATE ===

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

export type GamePhase =
  | 'waiting_for_opponent'
  | 'select_card'
  | 'select_trait'
  | 'opponent_selecting'
  | 'cards_played'
  | 'battle'
  | 'drawing'
  | 'game_end'

// === CLIENT -> SERVER MESSAGES ===

export interface ClientQueueJoin {
  type: 'queue_join'
  deck_id: number
  mode: string
}

export interface ClientQueueLeave {
  type: 'queue_leave'
}

export interface ClientSelectCard {
  type: 'select_card'
  card_id: number
}

export interface ClientSelectTrait {
  type: 'select_trait'
  trait: Trait
}

export type ClientMessage =
  | ClientQueueJoin
  | ClientQueueLeave
  | ClientSelectCard
  | ClientSelectTrait

// === SERVER -> CLIENT MESSAGES ===

export interface ServerQueueUpdate {
  type: 'queue_update'
  position: number
  estimated_wait: number
}

export interface ServerGameStart {
  type: 'game_start'
  game_id: string
  opponent_name: string
  your_hand: Card[]
  your_deck_count: number
  opponent_card_count: number
  opponent_deck_count: number
  starting_player: 'player' | 'opponent'
}

export interface ServerPhaseChange {
  type: 'phase_change'
  phase: GamePhase
  time_limit?: number
}

export interface ServerCardPlayed {
  type: 'card_played'
  player: 'player' | 'opponent'
  card?: Card  // nur bei eigener Karte oder nach reveal
  card_index?: number  // welche Gegnerkarte gespielt wurde
}

export interface ServerBattleResult {
  type: 'battle_result'
  player_card: Card
  opponent_card: Card
  trait: Trait
  player_value: number
  opponent_value: number
  winner: 'player' | 'opponent'
  player_score: number
  opponent_score: number
}

export interface ServerDrawCard {
  type: 'draw_card'
  card: Card
  your_deck_count: number
  opponent_card_count: number
  opponent_deck_count: number
}

export interface ServerGameEnd {
  type: 'game_end'
  winner: 'player' | 'opponent'
  player_score: number
  opponent_score: number
  rating_change?: number
}

export interface ServerError {
  type: 'error'
  message: string
  code?: string
}

export type ServerMessage =
  | ServerQueueUpdate
  | ServerGameStart
  | ServerPhaseChange
  | ServerCardPlayed
  | ServerBattleResult
  | ServerDrawCard
  | ServerGameEnd
  | ServerError

// === LOBBY ===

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

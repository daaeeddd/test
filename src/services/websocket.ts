import { useGameStore } from '../stores/gameStore'
import type { ClientMessage, ServerMessage } from '../types/game'

let socket: WebSocket | null = null
let reconnectAttempts = 0
const MAX_RECONNECT_ATTEMPTS = 5

interface GameConfig {
  gameId: string
  wsUrl: string
}

function getConfig(): GameConfig {
  return (window as any).gameConfig ?? {
    gameId: 'test',
    wsUrl: 'ws://localhost:8080'
  }
}

export function connect(): Promise<void> {
  return new Promise((resolve, reject) => {
    const config = getConfig()
    socket = new WebSocket(`${config.wsUrl}/ws`)
    const store = useGameStore()

    socket.onopen = () => {
      console.log('WebSocket verbunden')
      reconnectAttempts = 0
      store.connectionStatus = 'connected'
      resolve()
    }

    socket.onmessage = (event) => {
      try {
        const message: ServerMessage = JSON.parse(event.data)
        console.log('Server:', message)
        handleServerMessage(message)
      } catch (e) {
        console.error('Fehler beim Parsen der Nachricht:', e)
      }
    }

    socket.onclose = () => {
      console.log('WebSocket geschlossen')
      store.connectionStatus = 'disconnected'
      attemptReconnect()
    }

    socket.onerror = (error) => {
      console.error('WebSocket Fehler:', error)
      store.connectionStatus = 'error'
      reject(error)
    }
  })
}

function attemptReconnect() {
  if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
    reconnectAttempts++
    console.log(`Reconnect Versuch ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}`)
    setTimeout(() => connect(), 2000 * reconnectAttempts)
  }
}

function handleServerMessage(message: ServerMessage) {
  const store = useGameStore()

  switch (message.type) {
    case 'queue_update':
      store.queuePosition = message.position
      store.estimatedWait = message.estimated_wait
      break

    case 'game_start':
      store.startGame(message)
      break

    case 'phase_change':
      store.phase = message.phase
      if (message.time_limit) {
        store.timerSeconds = message.time_limit
        store.timerRunning = true
      }
      break

    case 'card_played':
      store.handleCardPlayed(message)
      break

    case 'battle_result':
      store.handleBattleResult(message)
      break

    case 'draw_card':
      store.handleDrawCard(message)
      break

    case 'game_end':
      store.handleGameEnd(message)
      break

    case 'error':
      store.handleError(message)
      break
  }
}

export function send(message: ClientMessage) {
  if (socket?.readyState === WebSocket.OPEN) {
    console.log('Client:', message)
    socket.send(JSON.stringify(message))
  } else {
    console.warn('WebSocket nicht verbunden')
  }
}

export function disconnect() {
  socket?.close()
  socket = null
}

export function isConnected(): boolean {
  return socket?.readyState === WebSocket.OPEN
}

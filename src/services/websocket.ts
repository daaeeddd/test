import { useGameStore } from '../stores/gameStore'
import type { ServerMessage } from '../types/game'

let socket: WebSocket | null = null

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

export function connect() {
  const config = getConfig()
  socket = new WebSocket(`${config.wsUrl}/game/${config.gameId}`)
  const store = useGameStore()

  socket.onopen = () => {
    console.log('Verbunden mit', config.gameId)
  }

  socket.onmessage = (event) => {
    const message: ServerMessage = JSON.parse(event.data)
    store.handleServerMessage(message)
  }

  socket.onclose = () => {
    console.log('Verbindung geschlossen')
  }

  socket.onerror = (error) => {
    console.error('WebSocket Fehler:', error)
  }
}

export function send(action: object) {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(action))
  }
}

export function disconnect() {
  socket?.close()
  socket = null
}

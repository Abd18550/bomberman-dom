import { WebSocketServer } from 'ws'
import { handleConnection } from './server/gameManager.js'

const wss = new WebSocketServer({ port: 8080 })
console.log('WebSocket server running on ws://localhost:8080')

wss.on('connection', (socket) => {
  handleConnection(socket)
})

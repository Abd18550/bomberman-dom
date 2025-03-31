const socket = new WebSocket('ws://localhost:8080')

socket.onopen = () => {
  console.log('Connected to WebSocket server')
  socket.send(JSON.stringify({ type: 'join', nickname: 'Maroof' }))
}

socket.onmessage = (event) => {
  const message = JSON.parse(event.data)
  console.log('Received:', message)
}
socket.onmessage = (event) => {
  const msg = JSON.parse(event.data)

  if (msg.type === 'playerList') {
    updatePlayerCount(msg.players.length)
  }

  if (msg.type === 'countdown') {
    showCountdown(msg.seconds)
  }

  if (msg.type === 'startGame') {
    startGame()
  }

  if (msg.type === 'chat') {
    appendChatMessage(`${msg.nickname}: ${msg.text}`)
  }
}

function sendChatMessage(text) {
  socket.send(JSON.stringify({ type: 'chat', nickname, text }))
}

export function Lobby({ onJoin }) {
  const wrapper = document.createElement('div')
  wrapper.className = 'lobby'

  const input = document.createElement('input')
  input.placeholder = 'Enter your nickname'

  const button = document.createElement('button')
  button.textContent = 'Join Game'
  button.onclick = () => {
    if (input.value.trim()) {
      onJoin(input.value.trim())
    }
  }

  wrapper.append(input, button)
  return wrapper
}

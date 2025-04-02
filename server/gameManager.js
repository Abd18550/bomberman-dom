let players = []
let sockets = []

let countdownTimer = null
let countdownSeconds = 10
let lobbyTimer = null

function broadcast(message) {
  sockets.forEach(sock => sock.send(JSON.stringify(message)))
}

export function handleConnection(socket) {
  sockets.push(socket)

  socket.on('message', (data) => {
    let msg;
    try {
      msg = JSON.parse(data);
    } catch (err) {
      console.error('❌ Received invalid JSON:', data.toString());
      return; // لا تكمل تنفيذ الكود
    }
  
    if (msg.type === 'join') {
      const player = {
        id: socket._socket.remoteAddress + socket._socket.remotePort,
        nickname: msg.nickname,
      }      
      players.push(player)
  
      broadcast({ type: 'playerList', players })
  
      if (players.length >= 2 && players.length < 4 && !lobbyTimer) {
        lobbyTimer = setTimeout(() => {
          startCountdown()
        }, 20000)
      }
  
      if (players.length === 4) {
        clearTimeout(lobbyTimer)
        startCountdown()
      }
    }
  
    if (msg.type === 'chat') {
      broadcast({ type: 'chat', nickname: msg.nickname, text: msg.text })
    }
  })
  

  socket.on('close', () => {
    sockets = sockets.filter(s => s !== socket)
    const playerId = socket._socket.remoteAddress + socket._socket.remotePort;
    players = players.filter(p => p.id !== playerId);    
    broadcast({ type: 'playerList', players })
  })
}

function startCountdown() {
  let seconds = countdownSeconds
  const interval = setInterval(() => {
    broadcast({ type: 'countdown', seconds })
    seconds--
    if (seconds < 0) {
      clearInterval(interval)
      broadcast({ type: 'startGame' })
    }
  }, 1000)
}

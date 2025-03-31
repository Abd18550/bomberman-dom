import { Lobby } from './components/Lobby.js'
import { Game } from './components/Game.js'
import { createElement, render } from './framework/dom.js'

// Initial state
let nickname = null
let currentView = 'lobby'

function switchView(view, data = {}) {
  const app = document.getElementById('app')
  app.innerHTML = ''
  currentView = view

  if (view === 'lobby') {
    render(Lobby({ onJoin }), app)
  } else if (view === 'game') {
    render(Game({ nickname, ...data }), app)
  }
}

function onJoin(userNickname) {
  nickname = userNickname
  switchView('game')
}

// Start with lobby
switchView('lobby')

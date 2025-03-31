import { Chat } from './Chat.js'
import { PlayerHUD } from './PlayerHUD.js'

export function Game({ nickname }) {
  const gameWrapper = document.createElement('div')
  gameWrapper.className = 'game-wrapper'

  const map = document.createElement('div')
  map.className = 'game-map'

  // Fill grid with placeholder blocks for now
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 15; col++) {
      const cell = document.createElement('div')
      cell.className = 'tile'
      map.appendChild(cell)
    }
  }

  const hud = PlayerHUD({ nickname })
  const chat = Chat({ nickname })

  gameWrapper.append(hud, map, chat)
  return gameWrapper
}

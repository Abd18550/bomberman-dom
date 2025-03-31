export function PlayerHUD({ nickname }) {
  const hud = document.createElement('div')
  hud.className = 'hud'

  const name = document.createElement('span')
  name.textContent = `Player: ${nickname}`

  const lives = document.createElement('span')
  lives.textContent = 'Lives: 3' // Will be dynamic

  hud.append(name, lives)
  return hud
}

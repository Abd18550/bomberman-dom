export const gameState = {
  map: [],
  players: {},
  bombs: [],
  powerUps: [],
}

export function addPlayer(id, data) {
  gameState.players[id] = {
    ...data,
    x: data.x ?? 0,
    y: data.y ?? 0,
    lives: 3,
    speed: 1,
    bombs: 1,
    range: 1,
    powerUps: [],
  }
}

export function updatePlayer(id, update) {
  Object.assign(gameState.players[id], update)
}

export function removePlayer(id) {
  delete gameState.players[id]
}

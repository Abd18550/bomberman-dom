export function generateMap(rows = 13, cols = 15) {
  const map = []

  for (let y = 0; y < rows; y++) {
    const row = []

    for (let x = 0; x < cols; x++) {
      let type = 'floor'

      // Indestructible wall pattern
      if (y % 2 === 1 && x % 2 === 1) {
        type = 'wall'
      } else if (isSafeSpawn(x, y, cols, rows)) {
        type = 'floor'
      } else {
        // Random destructible block (60% chance)
        type = Math.random() < 0.6 ? 'block' : 'floor'
      }

      row.push({ x, y, type })
    }

    map.push(row)
  }

  return map
}

function isSafeSpawn(x, y, cols, rows) {
  const spawnZones = [
    // Top-left
    (x <= 2 && y <= 2),
    // Top-right
    (x >= cols - 3 && y <= 2),
    // Bottom-left
    (x <= 2 && y >= rows - 3),
    // Bottom-right
    (x >= cols - 3 && y >= rows - 3),
  ]

  return spawnZones.some(Boolean)
}

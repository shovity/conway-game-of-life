import { getNextCellState } from './rules'

export type Grid = boolean[][]

export function createGrid(width: number, height: number): Grid {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => false)
  )
}

export function randomizeGrid(grid: Grid, density: number = 0.3): Grid {
  return grid.map(row =>
    row.map(() => Math.random() < density)
  )
}

export function countNeighbors(grid: Grid, x: number, y: number): number {
  const height = grid.length
  const width = grid[0].length
  let count = 0

  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      const ny = (y + dy + height) % height
      const nx = (x + dx + width) % width
      if (grid[ny][nx]) count++
    }
  }

  return count
}

export function nextGeneration(grid: Grid): Grid {
  return grid.map((row, y) =>
    row.map((cell, x) => {
      const neighbors = countNeighbors(grid, x, y)
      return getNextCellState(cell, neighbors)
    })
  )
}

export function toggleCell(grid: Grid, x: number, y: number): Grid {
  return grid.map((row, ry) =>
    row.map((cell, rx) => (rx === x && ry === y ? !cell : cell))
  )
}

export function clearGrid(grid: Grid): Grid {
  return grid.map(row => row.map(() => false))
}

export function countPopulation(grid: Grid): number {
  return grid.reduce((sum, row) =>
    sum + row.reduce((rowSum, cell) => rowSum + (cell ? 1 : 0), 0), 0
  )
}

export function placePattern(
  grid: Grid,
  pattern: boolean[][],
  startX: number,
  startY: number
): Grid {
  const height = grid.length
  const width = grid[0].length

  return grid.map((row, y) =>
    row.map((cell, x) => {
      const patternY = y - startY
      const patternX = x - startX
      if (
        patternY >= 0 &&
        patternY < pattern.length &&
        patternX >= 0 &&
        patternX < pattern[0].length
      ) {
        return pattern[patternY][patternX]
      }
      return cell
    })
  )
}

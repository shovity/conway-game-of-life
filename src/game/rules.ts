/**
 * Conway's Game of Life rules:
 * 1. Live cell with < 2 live neighbors dies (underpopulation)
 * 2. Live cell with 2-3 live neighbors survives
 * 3. Live cell with > 3 live neighbors dies (overpopulation)
 * 4. Dead cell with exactly 3 live neighbors becomes alive (reproduction)
 */
export function getNextCellState(isAlive: boolean, liveNeighbors: number): boolean {
  if (isAlive) {
    return liveNeighbors === 2 || liveNeighbors === 3
  }
  return liveNeighbors === 3
}

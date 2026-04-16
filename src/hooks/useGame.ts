import { useState, useEffect, useCallback } from 'react'
import {
  Grid,
  createGrid,
  randomizeGrid,
  nextGeneration,
  toggleCell,
  clearGrid,
  countPopulation,
  placePattern,
} from '../game/grid'
import { patterns } from '../game/patterns'

export type Mode = 'playing' | 'menu' | 'help'

export interface GameState {
  grid: Grid
  generation: number
  population: number
  isRunning: boolean
  speed: number
  cursor: { x: number; y: number }
  mode: Mode
}

export function useGame(width: number, height: number) {
  const [grid, setGrid] = useState<Grid>(() => createGrid(width, height))
  const [generation, setGeneration] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeedState] = useState(200)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [mode, setMode] = useState<Mode>('menu')

  const population = countPopulation(grid)

  // Auto-advance generations
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setGrid(g => nextGeneration(g))
      setGeneration(gen => gen + 1)
    }, speed)

    return () => clearInterval(interval)
  }, [isRunning, speed])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])
  const toggle = useCallback(() => setIsRunning(r => !r), [])

  const step = useCallback(() => {
    setGrid(g => nextGeneration(g))
    setGeneration(gen => gen + 1)
  }, [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setMode('menu')
  }, [])

  const setSpeed = useCallback((ms: number) => {
    setSpeedState(Math.max(100, Math.min(1000, ms)))
  }, [])

  const speedUp = useCallback(() => setSpeedState(s => Math.max(100, s - 100)), [])
  const speedDown = useCallback(() => setSpeedState(s => Math.min(1000, s + 100)), [])

  const moveCursor = useCallback((dx: number, dy: number) => {
    setCursor(c => ({
      x: (c.x + dx + width) % width,
      y: (c.y + dy + height) % height,
    }))
  }, [width, height])

  const toggleCellAtCursor = useCallback(() => {
    setGrid(g => toggleCell(g, cursor.x, cursor.y))
  }, [cursor])

  const loadPattern = useCallback((index: number) => {
    const pattern = patterns[index]
    if (!pattern) return

    const newGrid = clearGrid(grid)
    const startX = Math.floor((width - pattern.grid[0].length) / 2)
    const startY = Math.floor((height - pattern.grid.length) / 2)

    setGrid(placePattern(newGrid, pattern.grid, startX, startY))
    setGeneration(0)
    setMode('playing')
    setIsRunning(true)
  }, [grid, width, height])

  const randomize = useCallback((density: number) => {
    setGrid(g => randomizeGrid(clearGrid(g), density))
    setGeneration(0)
    setMode('playing')
    setIsRunning(true)
  }, [])

  return {
    grid,
    generation,
    population,
    isRunning,
    speed,
    cursor,
    mode,
    start,
    pause,
    toggle,
    step,
    reset,
    setSpeed,
    speedUp,
    speedDown,
    moveCursor,
    toggleCellAtCursor,
    loadPattern,
    randomize,
    setMode,
  }
}

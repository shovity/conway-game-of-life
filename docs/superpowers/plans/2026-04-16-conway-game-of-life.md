# Conway's Game of Life Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a terminal-based Conway's Game of Life simulation with interactive controls using Ink (React for CLI).

**Architecture:** Component-based React app with separated concerns: pure game logic functions, custom hooks for state management, and Ink components for UI. Grid uses toroidal wrap (edges connect).

**Tech Stack:** TypeScript, Ink, React, ink-use-stdout-dimensions

---

## File Structure

```
src/
├── index.tsx              # Entry point, render App
├── App.tsx                # Main composition, wire hooks to components
├── game/
│   ├── rules.ts           # Pure function: getNextCellState
│   ├── grid.ts            # Grid utilities: create, toggle, neighbors, nextGen
│   └── patterns.ts        # Classic patterns data
├── hooks/
│   ├── useGame.ts         # Game state machine and actions
│   └── useKeyboard.ts     # Key bindings with useInput
└── components/
    ├── Grid.tsx           # Render grid with cursor
    ├── StatusBar.tsx      # Generation, population, speed, state
    ├── Menu.tsx           # Pattern selection overlay
    └── Help.tsx           # Keybindings overlay
```

---

## Task 1: Project Setup

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `src/index.tsx`
- Create: `src/App.tsx`

- [ ] **Step 1: Initialize package.json**

```bash
cd /home/shovity/conway-game-of-life
npm init -y
```

- [ ] **Step 2: Install dependencies**

```bash
npm install ink react ink-use-stdout-dimensions
npm install -D typescript @types/node @types/react ts-node
```

- [ ] **Step 3: Create tsconfig.json**

Create file `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "jsx": "react",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "resolveJsonModule": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

- [ ] **Step 4: Create entry point src/index.tsx**

```typescript
#!/usr/bin/env node
import React from 'react'
import { render } from 'ink'
import App from './App'

render(<App />)
```

- [ ] **Step 5: Create placeholder App.tsx**

```typescript
import React from 'react'
import { Text } from 'ink'

const App: React.FC = () => {
  return <Text>Conway's Game of Life</Text>
}

export default App
```

- [ ] **Step 6: Add scripts to package.json**

Update `package.json` scripts:

```json
{
  "scripts": {
    "start": "ts-node src/index.tsx",
    "build": "tsc"
  }
}
```

- [ ] **Step 7: Test the setup**

Run: `npm start`
Expected: Terminal shows "Conway's Game of Life", then exits cleanly with Ctrl+C

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: initialize project with Ink and TypeScript"
```

---

## Task 2: Game Rules

**Files:**
- Create: `src/game/rules.ts`

- [ ] **Step 1: Create rules.ts with getNextCellState**

Create file `src/game/rules.ts`:

```typescript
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
```

- [ ] **Step 2: Commit**

```bash
git add src/game/rules.ts
git commit -m "feat: add Conway's game rules"
```

---

## Task 3: Grid Utilities

**Files:**
- Create: `src/game/grid.ts`

- [ ] **Step 1: Create grid.ts with type and createGrid**

Create file `src/game/grid.ts`:

```typescript
import { getNextCellState } from './rules'

export type Grid = boolean[][]

export function createGrid(width: number, height: number): Grid {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => false)
  )
}
```

- [ ] **Step 2: Add randomizeGrid**

Append to `src/game/grid.ts`:

```typescript
export function randomizeGrid(grid: Grid, density: number = 0.3): Grid {
  return grid.map(row =>
    row.map(() => Math.random() < density)
  )
}
```

- [ ] **Step 3: Add countNeighbors with toroidal wrap**

Append to `src/game/grid.ts`:

```typescript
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
```

- [ ] **Step 4: Add nextGeneration**

Append to `src/game/grid.ts`:

```typescript
export function nextGeneration(grid: Grid): Grid {
  return grid.map((row, y) =>
    row.map((cell, x) => {
      const neighbors = countNeighbors(grid, x, y)
      return getNextCellState(cell, neighbors)
    })
  )
}
```

- [ ] **Step 5: Add toggleCell**

Append to `src/game/grid.ts`:

```typescript
export function toggleCell(grid: Grid, x: number, y: number): Grid {
  return grid.map((row, ry) =>
    row.map((cell, rx) => (rx === x && ry === y ? !cell : cell))
  )
}
```

- [ ] **Step 6: Add clearGrid and countPopulation**

Append to `src/game/grid.ts`:

```typescript
export function clearGrid(grid: Grid): Grid {
  return grid.map(row => row.map(() => false))
}

export function countPopulation(grid: Grid): number {
  return grid.reduce((sum, row) =>
    sum + row.reduce((rowSum, cell) => rowSum + (cell ? 1 : 0), 0), 0
  )
}
```

- [ ] **Step 7: Add placePattern**

Append to `src/game/grid.ts`:

```typescript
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
```

- [ ] **Step 8: Commit**

```bash
git add src/game/grid.ts
git commit -m "feat: add grid utilities with toroidal wrap"
```

---

## Task 4: Classic Patterns

**Files:**
- Create: `src/game/patterns.ts`

- [ ] **Step 1: Create patterns.ts with Pattern type and patterns**

Create file `src/game/patterns.ts`:

```typescript
export interface Pattern {
  name: string
  grid: boolean[][]
}

const O = false
const X = true

export const patterns: Pattern[] = [
  {
    name: 'Glider',
    grid: [
      [O, X, O],
      [O, O, X],
      [X, X, X],
    ],
  },
  {
    name: 'Blinker',
    grid: [
      [X, X, X],
    ],
  },
  {
    name: 'Toad',
    grid: [
      [O, X, X, X],
      [X, X, X, O],
    ],
  },
  {
    name: 'Beacon',
    grid: [
      [X, X, O, O],
      [X, X, O, O],
      [O, O, X, X],
      [O, O, X, X],
    ],
  },
  {
    name: 'Pulsar',
    grid: [
      [O, O, X, X, X, O, O, O, X, X, X, O, O],
      [O, O, O, O, O, O, O, O, O, O, O, O, O],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [O, O, X, X, X, O, O, O, X, X, X, O, O],
      [O, O, O, O, O, O, O, O, O, O, O, O, O],
      [O, O, X, X, X, O, O, O, X, X, X, O, O],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [X, O, O, O, O, X, O, X, O, O, O, O, X],
      [O, O, O, O, O, O, O, O, O, O, O, O, O],
      [O, O, X, X, X, O, O, O, X, X, X, O, O],
    ],
  },
  {
    name: 'Glider Gun',
    grid: [
      [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,X,O,O,O,O,O,O,O,O,O,O,O],
      [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,X,O,X,O,O,O,O,O,O,O,O,O,O,O],
      [O,O,O,O,O,O,O,O,O,O,O,O,X,X,O,O,O,O,O,O,X,X,O,O,O,O,O,O,O,O,O,O,O,O,X,X],
      [O,O,O,O,O,O,O,O,O,O,O,X,O,O,O,X,O,O,O,O,X,X,O,O,O,O,O,O,O,O,O,O,O,O,X,X],
      [X,X,O,O,O,O,O,O,O,O,X,O,O,O,O,O,X,O,O,O,X,X,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
      [X,X,O,O,O,O,O,O,O,O,X,O,O,O,X,O,X,X,O,O,O,O,X,O,X,O,O,O,O,O,O,O,O,O,O,O],
      [O,O,O,O,O,O,O,O,O,O,X,O,O,O,O,O,X,O,O,O,O,O,O,O,X,O,O,O,O,O,O,O,O,O,O,O],
      [O,O,O,O,O,O,O,O,O,O,O,X,O,O,O,X,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
      [O,O,O,O,O,O,O,O,O,O,O,O,X,X,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    ],
  },
]
```

- [ ] **Step 2: Commit**

```bash
git add src/game/patterns.ts
git commit -m "feat: add classic Game of Life patterns"
```

---

## Task 5: Grid Component

**Files:**
- Create: `src/components/Grid.tsx`

- [ ] **Step 1: Create Grid.tsx**

Create file `src/components/Grid.tsx`:

```typescript
import React from 'react'
import { Box, Text } from 'ink'
import { Grid as GridType } from '../game/grid'

interface Props {
  grid: GridType
  cursor: { x: number; y: number }
  showCursor: boolean
}

const Grid: React.FC<Props> = ({ grid, cursor, showCursor }) => {
  return (
    <Box flexDirection="column">
      {grid.map((row, y) => (
        <Box key={y}>
          {row.map((cell, x) => {
            const isCursor = showCursor && x === cursor.x && y === cursor.y
            const cellChar = cell ? '██' : '  '

            if (isCursor) {
              return (
                <Text key={x} backgroundColor="cyan" color={cell ? 'green' : 'black'}>
                  {cellChar}
                </Text>
              )
            }

            return (
              <Text key={x} color={cell ? 'green' : undefined}>
                {cellChar}
              </Text>
            )
          })}
        </Box>
      ))}
    </Box>
  )
}

export default Grid
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Grid.tsx
git commit -m "feat: add Grid component with cursor support"
```

---

## Task 6: StatusBar Component

**Files:**
- Create: `src/components/StatusBar.tsx`

- [ ] **Step 1: Create StatusBar.tsx**

Create file `src/components/StatusBar.tsx`:

```typescript
import React from 'react'
import { Box, Text } from 'ink'

interface Props {
  generation: number
  population: number
  speed: number
  isRunning: boolean
}

const StatusBar: React.FC<Props> = ({ generation, population, speed, isRunning }) => {
  return (
    <Box
      borderStyle="single"
      borderColor="gray"
      paddingX={1}
      justifyContent="space-between"
    >
      <Text>
        <Text color="white">Gen: </Text>
        <Text color="yellow">{generation}</Text>
        <Text color="gray"> │ </Text>
        <Text color="white">Pop: </Text>
        <Text color="yellow">{population}</Text>
        <Text color="gray"> │ </Text>
        <Text color="white">Speed: </Text>
        <Text color="yellow">{speed}ms</Text>
        <Text color="gray"> │ </Text>
        {isRunning ? (
          <Text color="green">▶ RUNNING</Text>
        ) : (
          <Text color="yellow">⏸ PAUSED</Text>
        )}
        <Text color="gray"> │ </Text>
        <Text color="gray">? Help</Text>
      </Text>
    </Box>
  )
}

export default StatusBar
```

- [ ] **Step 2: Commit**

```bash
git add src/components/StatusBar.tsx
git commit -m "feat: add StatusBar component"
```

---

## Task 7: Menu Component

**Files:**
- Create: `src/components/Menu.tsx`

- [ ] **Step 1: Create Menu.tsx**

Create file `src/components/Menu.tsx`:

```typescript
import React from 'react'
import { Box, Text } from 'ink'
import { patterns } from '../game/patterns'

interface Props {
  onSelect: (index: number) => void
  visible: boolean
}

const Menu: React.FC<Props> = ({ visible }) => {
  if (!visible) return null

  return (
    <Box
      flexDirection="column"
      borderStyle="single"
      borderColor="white"
      paddingX={2}
      paddingY={1}
    >
      <Text bold color="white">── New Game ──</Text>
      <Text> </Text>
      <Text color="cyan">[1]</Text>
      <Text> Random (30%)</Text>
      <Text color="cyan">[2]</Text>
      <Text> Random (50%)</Text>
      {patterns.slice(0, 4).map((pattern, i) => (
        <Box key={pattern.name}>
          <Text color="cyan">[{i + 3}]</Text>
          <Text> {pattern.name}</Text>
        </Box>
      ))}
      <Text> </Text>
      <Text color="gray">[Esc] Cancel</Text>
    </Box>
  )
}

export default Menu
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Menu.tsx
git commit -m "feat: add Menu component for pattern selection"
```

---

## Task 8: Help Component

**Files:**
- Create: `src/components/Help.tsx`

- [ ] **Step 1: Create Help.tsx**

Create file `src/components/Help.tsx`:

```typescript
import React from 'react'
import { Box, Text } from 'ink'

interface Props {
  visible: boolean
}

const Help: React.FC<Props> = ({ visible }) => {
  if (!visible) return null

  const bindings = [
    ['Space', 'Pause/Resume'],
    ['Enter', 'Toggle cell'],
    ['Arrows', 'Move cursor'],
    ['+/-', 'Adjust speed'],
    ['s', 'Step (single gen)'],
    ['r', 'Reset/Menu'],
    ['?', 'Toggle help'],
    ['q', 'Quit'],
  ]

  return (
    <Box
      flexDirection="column"
      borderStyle="single"
      borderColor="white"
      paddingX={2}
      paddingY={1}
    >
      <Text bold color="white">── Controls ──</Text>
      <Text> </Text>
      {bindings.map(([key, action]) => (
        <Box key={key}>
          <Text color="cyan">{key.padEnd(10)}</Text>
          <Text>{action}</Text>
        </Box>
      ))}
    </Box>
  )
}

export default Help
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Help.tsx
git commit -m "feat: add Help component for keybindings"
```

---

## Task 9: useGame Hook

**Files:**
- Create: `src/hooks/useGame.ts`

- [ ] **Step 1: Create useGame.ts with state and basic actions**

Create file `src/hooks/useGame.ts`:

```typescript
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
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useGame.ts
git commit -m "feat: add useGame hook for game state management"
```

---

## Task 10: useKeyboard Hook

**Files:**
- Create: `src/hooks/useKeyboard.ts`

- [ ] **Step 1: Create useKeyboard.ts**

Create file `src/hooks/useKeyboard.ts`:

```typescript
import { useInput } from 'ink'
import { Mode } from './useGame'

interface Actions {
  toggle: () => void
  step: () => void
  reset: () => void
  speedUp: () => void
  speedDown: () => void
  moveCursor: (dx: number, dy: number) => void
  toggleCellAtCursor: () => void
  loadPattern: (index: number) => void
  randomize: (density: number) => void
  setMode: (mode: Mode) => void
  exit: () => void
}

export function useKeyboard(mode: Mode, isRunning: boolean, actions: Actions) {
  useInput((input, key) => {
    // Quit
    if (input === 'q' || (key.ctrl && input === 'c')) {
      actions.exit()
      return
    }

    // Menu mode
    if (mode === 'menu') {
      if (input === '1') {
        actions.randomize(0.3)
      } else if (input === '2') {
        actions.randomize(0.5)
      } else if (input === '3') {
        actions.loadPattern(0) // Glider
      } else if (input === '4') {
        actions.loadPattern(1) // Blinker
      } else if (input === '5') {
        actions.loadPattern(4) // Pulsar
      } else if (input === '6') {
        actions.loadPattern(5) // Glider Gun
      } else if (key.escape) {
        actions.setMode('playing')
      }
      return
    }

    // Help mode
    if (mode === 'help') {
      if (input === '?' || key.escape) {
        actions.setMode('playing')
      }
      return
    }

    // Playing mode
    if (input === ' ') {
      actions.toggle()
    } else if (input === 's') {
      actions.step()
    } else if (input === 'r') {
      actions.reset()
    } else if (input === '+' || input === '=') {
      actions.speedUp()
    } else if (input === '-') {
      actions.speedDown()
    } else if (input === '?') {
      actions.setMode('help')
    } else if (key.return) {
      actions.toggleCellAtCursor()
    } else if (key.upArrow) {
      actions.moveCursor(0, -1)
    } else if (key.downArrow) {
      actions.moveCursor(0, 1)
    } else if (key.leftArrow) {
      actions.moveCursor(-1, 0)
    } else if (key.rightArrow) {
      actions.moveCursor(1, 0)
    }
  })
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useKeyboard.ts
git commit -m "feat: add useKeyboard hook for input handling"
```

---

## Task 11: Wire Up App.tsx

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Update App.tsx to wire everything together**

Replace content of `src/App.tsx`:

```typescript
import React from 'react'
import { Box, useApp, useStdout } from 'ink'
import Grid from './components/Grid'
import StatusBar from './components/StatusBar'
import Menu from './components/Menu'
import Help from './components/Help'
import { useGame } from './hooks/useGame'
import { useKeyboard } from './hooks/useKeyboard'

const App: React.FC = () => {
  const { exit } = useApp()
  const { stdout } = useStdout()

  const termWidth = stdout?.columns ?? 80
  const termHeight = stdout?.rows ?? 24

  // Grid size: 2 chars per cell width, reserve 3 rows for status bar
  const gridWidth = Math.floor(termWidth / 2)
  const gridHeight = Math.max(10, termHeight - 4)

  const game = useGame(gridWidth, gridHeight)

  useKeyboard(game.mode, game.isRunning, {
    toggle: game.toggle,
    step: game.step,
    reset: game.reset,
    speedUp: game.speedUp,
    speedDown: game.speedDown,
    moveCursor: game.moveCursor,
    toggleCellAtCursor: game.toggleCellAtCursor,
    loadPattern: game.loadPattern,
    randomize: game.randomize,
    setMode: game.setMode,
    exit,
  })

  return (
    <Box flexDirection="column">
      <Box position="relative">
        <Grid
          grid={game.grid}
          cursor={game.cursor}
          showCursor={!game.isRunning}
        />

        {game.mode === 'menu' && (
          <Box
            position="absolute"
            marginLeft={Math.floor(gridWidth / 2) - 10}
            marginTop={Math.floor(gridHeight / 2) - 5}
          >
            <Menu onSelect={game.loadPattern} visible={true} />
          </Box>
        )}

        {game.mode === 'help' && (
          <Box
            position="absolute"
            marginLeft={Math.floor(gridWidth / 2) - 12}
            marginTop={Math.floor(gridHeight / 2) - 6}
          >
            <Help visible={true} />
          </Box>
        )}
      </Box>

      <StatusBar
        generation={game.generation}
        population={game.population}
        speed={game.speed}
        isRunning={game.isRunning}
      />
    </Box>
  )
}

export default App
```

- [ ] **Step 2: Test the application**

Run: `npm start`

Expected:
- Menu appears in center with pattern options
- Press 1 for random 30% - grid fills and starts running
- Space pauses/resumes
- Arrow keys move cursor when paused
- Enter toggles cell at cursor
- +/- adjusts speed
- s steps one generation
- r opens menu
- ? shows help
- q quits

- [ ] **Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire up App with all components and hooks"
```

---

## Task 12: Final Polish and Testing

**Files:**
- Modify: `package.json` (add bin field)

- [ ] **Step 1: Add bin field for global install**

Update `package.json` to add:

```json
{
  "name": "conway-game-of-life",
  "version": "1.0.0",
  "bin": {
    "conway": "./src/index.tsx"
  }
}
```

- [ ] **Step 2: Full manual test**

Run: `npm start`

Test checklist:
- [ ] Menu shows on startup
- [ ] Press 1-6 loads different patterns
- [ ] Simulation runs automatically
- [ ] Space pauses/resumes
- [ ] Cursor visible when paused
- [ ] Arrow keys move cursor
- [ ] Enter toggles cell
- [ ] +/- changes speed (visible in status bar)
- [ ] s steps one generation when paused
- [ ] r opens menu
- [ ] ? shows help overlay
- [ ] Esc closes menu/help
- [ ] q quits cleanly
- [ ] Grid wraps at edges (cells going off right appear on left)

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete Conway's Game of Life terminal app

Features:
- Auto-fit grid to terminal size
- Classic patterns: Glider, Blinker, Pulsar, Glider Gun
- Random initialization with configurable density
- Interactive controls: pause, step, speed adjust
- Cell editing with cursor
- Help overlay with keybindings"
```

---

## Summary

| Task | Description | Files |
|------|-------------|-------|
| 1 | Project Setup | package.json, tsconfig.json, index.tsx, App.tsx |
| 2 | Game Rules | game/rules.ts |
| 3 | Grid Utilities | game/grid.ts |
| 4 | Classic Patterns | game/patterns.ts |
| 5 | Grid Component | components/Grid.tsx |
| 6 | StatusBar Component | components/StatusBar.tsx |
| 7 | Menu Component | components/Menu.tsx |
| 8 | Help Component | components/Help.tsx |
| 9 | useGame Hook | hooks/useGame.ts |
| 10 | useKeyboard Hook | hooks/useKeyboard.ts |
| 11 | Wire Up App | App.tsx |
| 12 | Final Polish | Testing & verification |

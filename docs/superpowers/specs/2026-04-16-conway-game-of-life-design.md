# Conway's Game of Life - Terminal Simulation

## Overview

Ứng dụng mô phỏng Conway's Game of Life chạy trên terminal, sử dụng Ink (React for CLI) làm framework UI.

## Requirements

| Requirement | Description |
|-------------|-------------|
| Framework | Ink (React for CLI) |
| Grid size | Auto-fit theo terminal size |
| Controls | Pause/Resume, Step, Reset, Toggle cell, Speed adjust |
| Initialization | Random (adjustable density) + Classic patterns |
| UI | Status bar, Keybindings help, Pattern selection menu |

## Conway's Game of Life Rules

Mỗi cell có 8 neighbors (bao gồm diagonal). Mỗi generation:

1. **Underpopulation**: Cell sống có < 2 neighbors sống → chết
2. **Survival**: Cell sống có 2-3 neighbors sống → sống tiếp
3. **Overpopulation**: Cell sống có > 3 neighbors sống → chết
4. **Reproduction**: Cell chết có đúng 3 neighbors sống → sống

Grid sử dụng **toroidal wrap** - edges nối với nhau.

## Architecture

### Project Structure

```
conway-game-of-life/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.tsx           # Entry point
│   ├── App.tsx             # Main app, state composition
│   ├── game/
│   │   ├── rules.ts        # Conway's rules (pure functions)
│   │   ├── grid.ts         # Grid utilities
│   │   └── patterns.ts     # Classic patterns data
│   ├── hooks/
│   │   ├── useGame.ts      # Game state & logic
│   │   ├── useTerminalSize.ts
│   │   └── useKeyboard.ts  # Key bindings
│   └── components/
│       ├── Grid.tsx        # Render grid với cursor
│       ├── StatusBar.tsx   # Generation, population, speed, state
│       ├── Menu.tsx        # Pattern selection menu
│       └── Help.tsx        # Keybindings overlay
```

### Dependencies

**Runtime:**
- `ink` - React for CLI
- `ink-use-stdout-dimensions` - Terminal size detection
- `react` - Required by Ink

**Dev:**
- `typescript`
- `@types/node`
- `@types/react`
- `ts-node`

## Game Logic

### `game/rules.ts`

```typescript
function getNextCellState(isAlive: boolean, liveNeighbors: number): boolean
```

Pure function implementing Conway's 4 rules.

### `game/grid.ts`

| Function | Description |
|----------|-------------|
| `createGrid(width, height)` | Tạo 2D boolean array |
| `randomizeGrid(grid, density)` | Fill random cells theo density (0-1) |
| `countNeighbors(grid, x, y)` | Đếm 8 neighbors (với wrap) |
| `nextGeneration(grid)` | Apply rules cho toàn grid |
| `toggleCell(grid, x, y)` | Flip cell state |
| `clearGrid(grid)` | Reset all cells to dead |
| `placePattern(grid, pattern, x, y)` | Place pattern at position |
| `countPopulation(grid)` | Đếm số cells sống |

### `game/patterns.ts`

| Pattern | Size | Description |
|---------|------|-------------|
| Glider | 3x3 | Di chuyển chéo |
| Blinker | 3x1 | Oscillator period 2 |
| Toad | 4x2 | Oscillator period 2 |
| Beacon | 4x4 | Oscillator period 2 |
| Pulsar | 13x13 | Oscillator period 3 |
| Glider Gun | 36x9 | Gosper Glider Gun - tạo gliders liên tục |

Mỗi pattern là 2D boolean array với metadata (name, size).

## Hooks

### `useGame.ts`

```typescript
interface GameState {
  grid: boolean[][]
  generation: number
  population: number
  isRunning: boolean
  speed: number           // ms between generations (100-1000)
  cursor: { x: number, y: number }
  mode: 'playing' | 'menu' | 'help'
}

interface GameActions {
  start(): void
  pause(): void
  toggle(): void          // start/pause toggle
  reset(): void           // open menu
  step(): void            // single generation
  setSpeed(ms: number): void
  speedUp(): void         // -100ms (min 100)
  speedDown(): void       // +100ms (max 1000)
  moveCursor(dx: number, dy: number): void
  toggleCellAtCursor(): void
  loadPattern(pattern: Pattern): void
  randomize(density: number): void
  setMode(mode: GameState['mode']): void
}
```

Sử dụng `useEffect` với `setInterval` để auto-advance generations khi `isRunning = true`.

### `useTerminalSize.ts`

- Lấy `stdout.columns` và `stdout.rows`
- Tính grid size:
  - `width = floor(columns / 2)` - mỗi cell = 2 chars
  - `height = rows - 3` - trừ status bar
- Listen terminal resize events

### `useKeyboard.ts`

Sử dụng Ink's `useInput` hook.

| Key | Action |
|-----|--------|
| `Space` | Pause/Resume |
| `Enter` | Toggle cell at cursor |
| `r` | Reset (open menu) |
| `s` | Step (single generation) |
| `+` / `=` | Speed up (-100ms) |
| `-` | Speed down (+100ms) |
| `Arrow keys` | Move cursor |
| `?` | Toggle help overlay |
| `q` / `Ctrl+C` | Quit |
| `1-6` | Quick select pattern (in menu) |
| `Esc` | Close menu/help |

## UI Components

### `Grid.tsx`

- Render grid: `██` (alive, green), `  ` (dead)
- Cursor: cyan background highlight
- Cursor visible khi paused, ẩn khi running
- Props: `grid`, `cursor`, `showCursor`

### `StatusBar.tsx`

```
┌────────────────────────────────────────────────────────┐
│ Gen: 142 │ Pop: 89 │ Speed: 200ms │ ▶ RUNNING │ ? Help │
└────────────────────────────────────────────────────────┘
```

- Hiển thị: Generation, Population, Speed, State
- State icons: `▶ RUNNING`, `⏸ PAUSED`
- Dùng Ink `Box` với border

### `Menu.tsx`

Overlay xuất hiện khi `mode = 'menu'`:

```
┌─ New Game ─────────────────┐
│ [1] Random (30%)           │
│ [2] Random (50%)           │
│ [3] Glider                 │
│ [4] Glider Gun             │
│ [5] Pulsar                 │
│ [6] Empty (draw mode)      │
│                            │
│ [Esc] Cancel               │
└────────────────────────────┘
```

Centered trên grid.

### `Help.tsx`

Overlay hiển thị tất cả keybindings khi `mode = 'help'`:

```
┌─ Controls ─────────────────┐
│ Space     Pause/Resume     │
│ Enter     Toggle cell      │
│ Arrows    Move cursor      │
│ +/-       Adjust speed     │
│ s         Step             │
│ r         Reset            │
│ ?         This help        │
│ q         Quit             │
└────────────────────────────┘
```

## App Flow

### Startup

```
App start → Menu (select pattern) → Game running
```

### Main Loop

```
setInterval(speed) → nextGeneration(grid) → update state → re-render
```

### State Transitions

```
menu ──[select pattern]──► playing (running)
                               │
                    ┌──[Space]─┴─[Space]──┐
                    ▼                     ▼
              playing (paused) ◄────► playing (running)
                    │
              [Enter] toggle cells
                    │
              [r] ──┴──► menu
              [?] ──────► help ──[?/Esc]──► playing
```

## Color Scheme

| Element | Color |
|---------|-------|
| Alive cells | Green |
| Dead cells | Default (transparent) |
| Cursor | Cyan background |
| Status bar border | Gray |
| Menu/Help | White background, black text |
| Running indicator | Green |
| Paused indicator | Yellow |

## Entry Point

```typescript
// src/index.tsx
import { render } from 'ink'
import App from './App'

render(<App />)
```

Run với: `npx ts-node src/index.tsx` hoặc build và run.

## Package Scripts

```json
{
  "scripts": {
    "start": "ts-node src/index.tsx",
    "build": "tsc",
    "dev": "ts-node-dev src/index.tsx"
  }
}
```

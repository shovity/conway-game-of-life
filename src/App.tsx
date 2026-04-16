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

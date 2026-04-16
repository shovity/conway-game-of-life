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

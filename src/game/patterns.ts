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

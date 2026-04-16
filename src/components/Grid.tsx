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

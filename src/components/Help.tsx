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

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

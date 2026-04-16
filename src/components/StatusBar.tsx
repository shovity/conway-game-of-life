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

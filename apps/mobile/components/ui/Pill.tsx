import React, { ReactNode } from 'react'
import { View, Text } from 'react-native'

interface PillProps {
  children: ReactNode
  color?: string
  background?: string
  size?: 'sm' | 'md'
}

export default function Pill({
  children,
  color = '#3A4859',
  background = 'rgba(58,72,89,0.1)',
  size = 'md',
}: PillProps) {
  const fontSize = size === 'sm' ? 10 : 11
  const padding = size === 'sm' ? { paddingVertical: 3, paddingHorizontal: 8 } : { paddingVertical: 4, paddingHorizontal: 10 }

  return (
    <View
      style={{
        ...padding,
        borderRadius: 100,
        backgroundColor: background,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          fontFamily: 'Geist',
          fontSize,
          fontWeight: '500',
          color,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
        }}
      >
        {children}
      </Text>
    </View>
  )
}

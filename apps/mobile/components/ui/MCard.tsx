import React, { ReactNode } from 'react'
import { View, ViewStyle } from 'react-native'

interface MCardProps {
  children: ReactNode
  style?: ViewStyle
  padding?: number
}

export default function MCard({ children, style, padding = 18 }: MCardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: '#ffffff',
          borderRadius: 18,
          padding,
          shadowColor: '#0B1B2E',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 3,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

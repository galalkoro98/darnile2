import React, { useRef, useEffect } from 'react'
import { TouchableOpacity, Animated, View } from 'react-native'
import { colors } from '../../constants/theme'

interface ToggleSwitchProps {
  value: boolean
  onValueChange: (value: boolean) => void
  disabled?: boolean
}

export default function ToggleSwitch({ value, onValueChange, disabled = false }: ToggleSwitchProps) {
  const translateX = useRef(new Animated.Value(value ? 18 : 0)).current
  const bgColor = useRef(new Animated.Value(value ? 1 : 0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: value ? 18 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(bgColor, {
        toValue: value ? 1 : 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start()
  }, [value])

  const interpolatedBg = bgColor.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(58,72,89,0.18)', colors.gold],
  })

  return (
    <TouchableOpacity
      onPress={() => !disabled && onValueChange(!value)}
      activeOpacity={0.8}
      disabled={disabled}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <Animated.View
        style={{
          width: 44,
          height: 26,
          borderRadius: 13,
          backgroundColor: interpolatedBg,
          justifyContent: 'center',
          paddingHorizontal: 3,
        }}
      >
        <Animated.View
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: '#ffffff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 2,
            transform: [{ translateX }],
          }}
        />
      </Animated.View>
    </TouchableOpacity>
  )
}

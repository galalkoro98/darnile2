import React from 'react'
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native'
import { colors } from '../../constants/theme'

interface MButtonProps {
  variant?: 'primary' | 'dark' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onPress?: () => void
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  style?: ViewStyle
}

export default function MButton({
  variant = 'primary',
  size = 'md',
  children,
  onPress,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}: MButtonProps) {
  const sizeStyles: Record<string, { height: number; paddingHorizontal: number; fontSize: number }> = {
    sm: { height: 36, paddingHorizontal: 16, fontSize: 13 },
    md: { height: 48, paddingHorizontal: 24, fontSize: 15 },
    lg: { height: 56, paddingHorizontal: 32, fontSize: 16 },
  }

  const variantStyles: Record<string, { bg: string; border: string; text: string }> = {
    primary: { bg: colors.gold, border: colors.gold, text: colors.navy },
    dark: { bg: colors.navy, border: colors.navy, text: colors.cream },
    ghost: { bg: 'transparent', border: colors.navy, text: colors.navy },
    danger: { bg: 'transparent', border: colors.danger, text: colors.danger },
  }

  const s = sizeStyles[size]
  const v = variantStyles[variant]

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        {
          height: s.height,
          paddingHorizontal: s.paddingHorizontal,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: v.border,
          backgroundColor: v.bg,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 8,
          opacity: disabled || loading ? 0.6 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={v.text} />
      ) : null}
      {typeof children === 'string' ? (
        <Text
          style={{
            fontFamily: 'Geist',
            fontSize: s.fontSize,
            fontWeight: '500' as TextStyle['fontWeight'],
            color: v.text,
            letterSpacing: 0.2,
          }}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  )
}

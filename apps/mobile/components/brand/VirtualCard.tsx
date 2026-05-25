import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import Svg, { Path, Rect, Line, Ellipse, Circle } from 'react-native-svg'
import NileTopo from './NileTopo'
import Wordmark from './Wordmark'
import { colors } from '../../constants/theme'

interface Props {
  width?: number
  height?: number
  number?: string
  holder?: string
  exp?: string
  cvc?: string
  variant?: 'dark' | 'cream'
  revealed?: boolean
  network?: 'visa' | 'mastercard'
}

function maskNumber(num: string): string {
  const digits = num.replace(/\s/g, '')
  const last4 = digits.slice(-4)
  return `•••• •••• •••• ${last4}`
}

export default function VirtualCard({
  width = 340,
  height = 215,
  number = '4242424242429010',
  holder = 'MOHAMED A. AHMED',
  exp = '04/29',
  cvc = '247',
  variant = 'dark',
  revealed = true,
  network = 'visa',
}: Props) {
  const isDark = variant === 'dark'
  const textColor = isDark ? colors.cream : colors.navy
  const mutedColor = isDark ? colors.inkFaint : colors.inkMuted
  const chipColor = isDark ? colors.gold : colors.goldDeep
  const radius = height * 0.084
  const pad = width * 0.07

  const displayNumber = revealed
    ? (number.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim())
    : maskNumber(number)

  const fontSize = {
    number: width * 0.062,
    label: width * 0.038,
    value: width * 0.045,
    small: width * 0.034,
    wordmark: width * 0.072,
  }

  return (
    <View
      style={{
        width,
        height,
        borderRadius: radius,
        overflow: 'hidden',
        backgroundColor: isDark ? colors.navy : colors.paper,
      }}
    >
      {/* Background gradient overlay */}
      <View
        style={[
          StyleSheet.absoluteFillObject,
          {
            backgroundColor: isDark ? colors.navy3 : colors.paperEdge,
            opacity: 0.5,
          },
        ]}
      />

      {/* NileTopo */}
      <NileTopo
        width={width}
        height={height}
        color={isDark ? colors.gold : colors.goldDeep}
        opacity={isDark ? 0.38 : 0.22}
        lines={9}
        seed={3}
      />

      {/* Top row: Wordmark + Chip + Contactless */}
      <View
        style={{
          position: 'absolute',
          top: pad,
          left: pad,
          right: pad,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Wordmark size={fontSize.wordmark} color={chipColor} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: width * 0.03 }}>
          {/* EMV Chip */}
          <Svg width={width * 0.1} height={width * 0.072}>
            <Rect width={width * 0.1} height={width * 0.072} rx={4} fill={chipColor} />
            <Line x1={width * 0.033} y1={0} x2={width * 0.033} y2={width * 0.072} stroke={colors.navy} strokeWidth={0.7} opacity={0.35} />
            <Line x1={width * 0.066} y1={0} x2={width * 0.066} y2={width * 0.072} stroke={colors.navy} strokeWidth={0.7} opacity={0.35} />
            <Line x1={0} y1={width * 0.028} x2={width * 0.1} y2={width * 0.028} stroke={colors.navy} strokeWidth={0.7} opacity={0.35} />
            <Line x1={0} y1={width * 0.047} x2={width * 0.1} y2={width * 0.047} stroke={colors.navy} strokeWidth={0.7} opacity={0.35} />
          </Svg>
          {/* Contactless */}
          <Svg width={width * 0.065} height={width * 0.065}>
            <Path d={`M ${width * 0.03} 2 Q ${width * 0.06} ${width * 0.02} ${width * 0.06} ${width * 0.032} Q ${width * 0.06} ${width * 0.045} ${width * 0.03} ${width * 0.062}`} stroke={chipColor} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.9} />
            <Path d={`M ${width * 0.03} ${width * 0.016} Q ${width * 0.048} ${width * 0.024} ${width * 0.048} ${width * 0.032} Q ${width * 0.048} ${width * 0.04} ${width * 0.03} ${width * 0.048}`} stroke={chipColor} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.75} />
          </Svg>
        </View>
      </View>

      {/* Card number */}
      <View
        style={{
          position: 'absolute',
          left: pad,
          right: pad,
          top: height * 0.42,
        }}
      >
        <Text
          style={{
            fontFamily: 'GeistMono',
            fontSize: fontSize.number,
            color: textColor,
            letterSpacing: 3,
            fontWeight: '500',
          }}
        >
          {displayNumber}
        </Text>
      </View>

      {/* Bottom row */}
      <View
        style={{
          position: 'absolute',
          bottom: pad,
          left: pad,
          right: pad,
          flexDirection: 'row',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text
            style={{
              fontFamily: 'Geist',
              fontSize: fontSize.label,
              color: mutedColor,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              marginBottom: 4,
            }}
          >
            {holder}
          </Text>
          <View style={{ flexDirection: 'row', gap: width * 0.05 }}>
            <View>
              <Text style={{ fontFamily: 'Geist', fontSize: fontSize.small, color: mutedColor, textTransform: 'uppercase', letterSpacing: 1 }}>EXP</Text>
              <Text style={{ fontFamily: 'GeistMono', fontSize: fontSize.value, color: textColor, letterSpacing: 1 }}>{exp}</Text>
            </View>
            <View>
              <Text style={{ fontFamily: 'Geist', fontSize: fontSize.small, color: mutedColor, textTransform: 'uppercase', letterSpacing: 1 }}>CVC</Text>
              <Text style={{ fontFamily: 'GeistMono', fontSize: fontSize.value, color: textColor, letterSpacing: 1 }}>{revealed ? cvc : '•••'}</Text>
            </View>
          </View>
        </View>

        {/* Network mark */}
        {network === 'visa' ? (
          <Text
            style={{
              fontFamily: 'InstrumentSerif_400Regular_Italic',
              fontSize: fontSize.value * 1.2,
              color: isDark ? colors.goldSoft : colors.goldDeep,
              fontStyle: 'italic',
            }}
          >
            Nile·Pay
          </Text>
        ) : (
          <Svg width={width * 0.13} height={width * 0.08}>
            <Circle cx={width * 0.046} cy={width * 0.04} r={width * 0.034} fill="#EB001B" opacity={0.85} />
            <Circle cx={width * 0.086} cy={width * 0.04} r={width * 0.034} fill="#F79E1B" opacity={0.85} />
          </Svg>
        )}
      </View>
    </View>
  )
}

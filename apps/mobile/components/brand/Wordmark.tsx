import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { colors } from '../../constants/theme'

interface Props {
  size?: number
  color?: string
  lang?: 'en' | 'ar'
}

export default function Wordmark({ size = 28, color = colors.gold, lang = 'en' }: Props) {
  if (lang === 'ar') {
    return (
      <Text
        style={{
          fontFamily: 'NotoNaskhArabic_400Regular',
          fontSize: size,
          color,
          writingDirection: 'rtl',
        }}
      >
        دار النيل
      </Text>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { fontSize: size, color }]}>
        <Text style={[styles.italic, { fontSize: size, color }]}>Dar</Text>
        <Text style={[styles.normal, { fontSize: size, color }]}>Nile</Text>
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
  },
  text: {
    fontFamily: 'InstrumentSerif_400Regular',
    lineHeight: undefined,
  },
  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontStyle: 'italic',
  },
  normal: {
    fontFamily: 'InstrumentSerif_400Regular',
    fontStyle: 'normal',
  },
})

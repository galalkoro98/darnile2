import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import NileTopo from '../../components/brand/NileTopo'
import Wordmark from '../../components/brand/Wordmark'
import { colors } from '../../constants/theme'

const { width, height } = Dimensions.get('window')

export default function WelcomeScreen() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <NileTopo width={width} height={height} color={colors.gold} opacity={0.3} lines={11} seed={2} />

      {/* Radial sheen */}
      <View style={styles.sheen} />

      <SafeAreaView style={styles.inner}>
        <View style={styles.wordmarkWrap}>
          <Wordmark size={64} color={colors.gold} />
        </View>

        <Text style={styles.headline}>
          Your hard-currency{'\n'}wallet for Sudan
        </Text>

        <Text style={styles.sub}>
          Send USD, receive a virtual card, and protect your savings from currency depreciation.
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.85}
            onPress={() => router.push('/(auth)/register')}
          >
            <Text style={styles.primaryBtnText}>Get started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.ghostBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.ghostBtnText}>I already have an account — Sign in</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>🛡  LICENSED · END-TO-END ENCRYPTED</Text>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  sheen: {
    position: 'absolute',
    top: -100,
    left: width / 2 - 150,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'transparent',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 56,
    paddingBottom: 20,
  },
  wordmarkWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headline: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 38,
    color: colors.cream,
    lineHeight: 46,
    letterSpacing: -0.5,
    textAlign: 'center',
    marginBottom: 16,
  },
  sub: {
    fontFamily: 'Geist',
    fontSize: 15,
    color: colors.inkMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 12,
  },
  buttons: {
    gap: 12,
    marginBottom: 32,
  },
  primaryBtn: {
    height: 56,
    backgroundColor: colors.gold,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: 'Geist',
    fontSize: 16,
    fontWeight: '600',
    color: colors.navy,
    letterSpacing: 0.2,
  },
  ghostBtn: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(245,238,220,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: {
    fontFamily: 'Geist',
    fontSize: 14,
    color: colors.cream,
    opacity: 0.75,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  footerText: {
    fontFamily: 'Geist',
    fontSize: 11,
    color: colors.inkMuted,
    letterSpacing: 1,
  },
})

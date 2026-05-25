import React from 'react'
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Svg, { Ellipse } from 'react-native-svg'
import NileTopo from '../../components/brand/NileTopo'
import MButton from '../../components/ui/MButton'
import { colors } from '../../constants/theme'

const { width } = Dimensions.get('window')

function StepBar({ current, total }: { current: number; total: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6, marginBottom: 28 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 100,
            backgroundColor: i < current ? colors.gold : 'rgba(255,255,255,0.15)',
          }}
        />
      ))}
    </View>
  )
}

export default function KYCSelfieScreen() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <NileTopo width={width} height={900} color={colors.gold} opacity={0.22} lines={8} seed={4} />

      <SafeAreaView style={styles.inner}>
        <StepBar current={3} total={4} />

        <Text style={styles.heading}>Take a selfie</Text>
        <Text style={styles.sub}>Make sure your face is fully visible, well-lit, and centred.</Text>

        {/* Face frame */}
        <View style={styles.faceFrame}>
          <Svg width={240} height={300} viewBox="0 0 240 300">
            <Ellipse
              cx="120"
              cy="150"
              rx="105"
              ry="135"
              fill="none"
              stroke={colors.gold}
              strokeWidth={2}
              strokeDasharray="8 6"
              opacity={0.8}
            />
          </Svg>
          {/* Face silhouette */}
          <View style={styles.silhouette}>
            <View style={styles.head} />
            <View style={styles.neck} />
            <View style={styles.shoulders} />
          </View>
        </View>

        {/* Status chips */}
        <View style={styles.chips}>
          {['● Good lighting', '● Face centred'].map((label) => (
            <View key={label} style={styles.chip}>
              <Text style={styles.chipText}>{label}</Text>
            </View>
          ))}
        </View>

        {/* Turn instruction */}
        <View style={styles.turnPill}>
          <Text style={styles.turnText}>Now turn your head slowly →</Text>
        </View>

        <View style={{ flex: 1 }} />

        <MButton
          variant="primary"
          size="lg"
          fullWidth
          onPress={() => router.replace('/(tabs)/')}
        >
          Complete verification
        </MButton>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 32 },
  heading: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 28, color: colors.cream, marginBottom: 8 },
  sub: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, marginBottom: 28, lineHeight: 20 },
  faceFrame: { alignItems: 'center', justifyContent: 'center', marginBottom: 20, position: 'relative' },
  silhouette: { position: 'absolute', alignItems: 'center' },
  head: { width: 104, height: 120, borderRadius: 52, backgroundColor: colors.inkMuted, opacity: 0.2 },
  neck: { width: 40, height: 30, backgroundColor: colors.inkMuted, opacity: 0.2, marginTop: -4 },
  shoulders: { width: 160, height: 40, borderTopLeftRadius: 20, borderTopRightRadius: 20, backgroundColor: colors.inkMuted, opacity: 0.2 },
  chips: { flexDirection: 'row', gap: 8, justifyContent: 'center', marginBottom: 14 },
  chip: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 100, backgroundColor: 'rgba(63,166,106,0.15)', borderWidth: 1, borderColor: 'rgba(63,166,106,0.3)' },
  chipText: { fontFamily: 'Geist', fontSize: 12, color: colors.success },
  turnPill: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 100, backgroundColor: 'rgba(201,162,74,0.1)', borderWidth: 1, borderColor: 'rgba(201,162,74,0.25)', alignSelf: 'center', marginBottom: 28 },
  turnText: { fontFamily: 'Geist', fontSize: 13, color: colors.gold },
})

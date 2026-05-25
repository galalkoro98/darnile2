import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Wordmark from '../../components/brand/Wordmark'
import MButton from '../../components/ui/MButton'
import { colors } from '../../constants/theme'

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
            backgroundColor: i < current ? colors.gold : colors.paperEdge,
          }}
        />
      ))}
    </View>
  )
}

export default function KYCScreen() {
  const router = useRouter()
  const [frontDone, setFrontDone] = useState(false)
  const [backDone, setBackDone] = useState(false)

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={{ marginBottom: 20 }}>
          <Wordmark size={22} color={colors.gold} />
        </View>

        <StepBar current={2} total={4} />

        <Text style={styles.heading}>Photograph your{'\n'}National ID</Text>
        <Text style={styles.sub}>Place your ID flat and ensure all corners are visible.</Text>

        <View style={styles.uploadZones}>
          <TouchableOpacity
            onPress={() => setFrontDone(true)}
            style={[styles.zone, { borderColor: frontDone ? colors.success : colors.gold, backgroundColor: frontDone ? 'rgba(63,166,106,0.06)' : 'transparent' }]}
          >
            <Text style={{ fontSize: 28, marginBottom: 8 }}>📷</Text>
            <Text style={[styles.zoneText, { color: frontDone ? colors.success : colors.gold }]}>
              {frontDone ? 'Front side captured ✓' : 'Front side — tap to photograph'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setBackDone(true)}
            style={[styles.zone, { borderColor: backDone ? colors.success : colors.navy3, backgroundColor: backDone ? 'rgba(63,166,106,0.06)' : colors.navy2, borderStyle: backDone ? 'dashed' : 'solid' }]}
          >
            <Text style={{ fontSize: 28, marginBottom: 8 }}>📷</Text>
            <Text style={[styles.zoneText, { color: backDone ? colors.success : colors.inkMuted }]}>
              {backDone ? 'Back side captured ✓' : 'Back side — tap to photograph'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.privacyNote}>
          <Text style={styles.privacyText}>
            🔒 Your ID is encrypted and stored securely. We comply with PCI-DSS and never share your data without consent.
          </Text>
        </View>

        <View style={{ flex: 1 }} />

        <MButton
          variant="primary"
          size="lg"
          fullWidth
          disabled={!frontDone}
          onPress={() => router.push('/(auth)/kyc-selfie')}
        >
          Continue →
        </MButton>

        <TouchableOpacity onPress={() => router.replace('/(tabs)/')} style={{ alignItems: 'center', marginTop: 16 }}>
          <Text style={{ fontFamily: 'Geist', fontSize: 13, color: colors.inkMuted, textDecorationLine: 'underline' }}>
            Skip for now
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 },
  heading: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 28, color: colors.navy, marginBottom: 8, lineHeight: 34 },
  sub: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, marginBottom: 28, lineHeight: 20 },
  uploadZones: { gap: 14, marginBottom: 20 },
  zone: { height: 120, borderRadius: 14, borderWidth: 2, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  zoneText: { fontFamily: 'Geist', fontSize: 14, fontWeight: '500', textAlign: 'center' },
  privacyNote: { padding: 14, backgroundColor: 'rgba(201,162,74,0.06)', borderRadius: 10, borderWidth: 1, borderColor: 'rgba(201,162,74,0.2)', marginBottom: 24 },
  privacyText: { fontFamily: 'Geist', fontSize: 12, color: colors.inkMuted, lineHeight: 18 },
})

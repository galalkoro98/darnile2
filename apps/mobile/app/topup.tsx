import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import MButton from '../../components/ui/MButton'
import { topup } from '../../services/api'
import { colors } from '../../constants/theme'

const SDG_RATE = 2680
const QUICK = [100, 250, 500, 1000]
const METHODS = [
  { id: 'bok', name: 'Bank of Khartoum', icon: '🏦', detail: '···· 4521' },
  { id: 'faisal', name: 'Faisal Islamic Bank', icon: '🏦', detail: '···· 8834' },
  { id: 'zain', name: 'Zain Cash', icon: '📱', detail: '+249 91 ···' },
]

export default function TopupModal() {
  const router = useRouter()
  const [sdg, setSdg] = useState('670000')
  const [method, setMethod] = useState(METHODS[0].id)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const usd = parseFloat(sdg.replace(/,/g, '')) / SDG_RATE || 0

  const handleTopup = async () => {
    setLoading(true)
    try {
      const m = METHODS.find(m => m.id === method)
      await topup(usd, m?.name || 'Bank Transfer')
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, marginBottom: 16 }}>✅</Text>
        <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 26, color: colors.navy, marginBottom: 8 }}>Top-up successful!</Text>
        <Text style={{ fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, marginBottom: 28 }}>${usd.toFixed(2)} added to your wallet</Text>
        <MButton variant="primary" onPress={() => router.back()}>Done</MButton>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 20 }}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Top up wallet</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Conversion card */}
        <View style={styles.convCard}>
          <Text style={styles.convLabel}>You pay (SDG)</Text>
          <TextInput
            style={styles.convInput}
            value={sdg}
            onChangeText={setSdg}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={colors.inkMuted}
          />
          <View style={styles.swapRow}>
            <View style={styles.swapDivider} />
            <View style={styles.swapIcon}><Text>⇅</Text></View>
            <View style={styles.swapDivider} />
          </View>
          <Text style={styles.convLabel}>You receive (USD)</Text>
          <Text style={styles.convOutput}>${usd.toFixed(2)}</Text>
          <View style={styles.ratePill}>
            <Text style={styles.rateText}>1 USD = {SDG_RATE.toLocaleString()} SDG · Rate locked</Text>
          </View>
        </View>

        {/* Quick amounts */}
        <Text style={styles.sectionLabel}>Quick amounts (USD)</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {QUICK.map(q => (
            <TouchableOpacity
              key={q}
              onPress={() => setSdg((q * SDG_RATE).toLocaleString())}
              style={[styles.quickBtn, usd === q && styles.quickBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.quickBtnText, usd === q && styles.quickBtnTextActive]}>${q}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment methods */}
        <Text style={styles.sectionLabel}>Payment method</Text>
        <View style={{ gap: 8, marginBottom: 24 }}>
          {METHODS.map(m => (
            <TouchableOpacity
              key={m.id}
              onPress={() => setMethod(m.id)}
              style={[styles.methodRow, method === m.id && styles.methodRowActive]}
              activeOpacity={0.8}
            >
              <View style={styles.methodIcon}><Text style={{ fontSize: 20 }}>{m.icon}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.methodName}>{m.name}</Text>
                <Text style={styles.methodDetail}>{m.detail}</Text>
              </View>
              {method === m.id && (
                <View style={styles.methodCheck}>
                  <Text style={{ color: colors.navy, fontSize: 11, fontWeight: '700' }}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <MButton variant="primary" size="lg" fullWidth loading={loading} onPress={handleTopup}>
          Top up ${usd.toFixed(2)}
        </MButton>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.paperEdge },
  headerTitle: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 20, color: colors.navy },
  scroll: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, gap: 16 },
  convCard: { backgroundColor: colors.navy, borderRadius: 18, padding: 22 },
  convLabel: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 },
  convInput: { fontFamily: 'Geist', fontSize: 40, fontWeight: '600', color: colors.cream, letterSpacing: -0.5 },
  swapRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  swapDivider: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  swapIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginHorizontal: 12 },
  convOutput: { fontFamily: 'Geist', fontSize: 40, fontWeight: '600', color: colors.gold, letterSpacing: -0.5, marginBottom: 8 },
  ratePill: { paddingVertical: 4, paddingHorizontal: 10, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 8, alignSelf: 'flex-start' },
  rateText: { fontFamily: 'Geist', fontSize: 12, color: colors.inkMuted },
  sectionLabel: { fontFamily: 'Geist', fontSize: 12, color: colors.inkMuted, marginBottom: 6 },
  quickBtn: { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 100, borderWidth: 1.5, borderColor: colors.paperEdge, backgroundColor: '#ffffff' },
  quickBtnActive: { borderColor: colors.gold, backgroundColor: 'rgba(201,162,74,0.1)' },
  quickBtnText: { fontFamily: 'GeistMono', fontSize: 13, fontWeight: '500', color: colors.inkSoft },
  quickBtnTextActive: { color: colors.gold },
  methodRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1.5, borderColor: colors.paperEdge, backgroundColor: '#ffffff' },
  methodRowActive: { borderColor: colors.gold, backgroundColor: 'rgba(201,162,74,0.05)' },
  methodIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.paperEdge, alignItems: 'center', justifyContent: 'center' },
  methodName: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.navy },
  methodDetail: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted },
  methodCheck: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
})

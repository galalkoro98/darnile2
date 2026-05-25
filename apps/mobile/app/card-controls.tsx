import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import VirtualCard from '../../components/brand/VirtualCard'
import NileTopo from '../../components/brand/NileTopo'
import Pill from '../../components/ui/Pill'
import ToggleSwitch from '../../components/ui/ToggleSwitch'
import { getCard, freezeCard, unfreezeCard } from '../../services/api'
import { colors } from '../../constants/theme'

interface CardData {
  last4: string
  holderName: string
  expiry: string
  network: 'visa' | 'mastercard'
  variant: 'dark' | 'cream'
  frozen: boolean
  monthlyLimit: number
  monthlySpent: number
  dailyLimit: number
  status: string
}

export default function CardControlsScreen() {
  const router = useRouter()
  const [card, setCard] = useState<CardData | null>(null)
  const [toggles, setToggles] = useState({ online: true, subscriptions: true, atm: false, notifications: true })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getCard().then(d => setCard(d.data))
  }, [])

  const handleFreeze = async () => {
    if (!card) return
    setLoading(true)
    try {
      const data = card.frozen ? await unfreezeCard() : await freezeCard()
      setCard(data.data)
    } finally {
      setLoading(false)
    }
  }

  const isFrozen = card?.frozen

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 20 }}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Card controls</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={[styles.heroCard, isFrozen && styles.heroCardFrozen]}>
          <NileTopo width={360} height={200} color={colors.gold} opacity={0.18} lines={7} seed={8} />
          <View style={{ position: 'relative', zIndex: 1 }}>
            <Pill
              color={isFrozen ? colors.nile : colors.success}
              background={isFrozen ? 'rgba(46,122,174,0.2)' : 'rgba(63,166,106,0.15)'}
              size="sm"
            >
              {isFrozen ? 'FROZEN' : 'ACTIVE'}
            </Pill>
            <Text style={styles.heroTitle}>{isFrozen ? 'Card is frozen' : 'Card is active'}</Text>
            <Text style={styles.heroSub}>{isFrozen ? 'No transactions can be made' : 'All transactions enabled'}</Text>
            <TouchableOpacity
              onPress={handleFreeze}
              disabled={loading}
              style={[styles.freezeBtn, isFrozen ? styles.freezeBtnUnfreeze : styles.freezeBtnFreeze]}
              activeOpacity={0.8}
            >
              <Text style={{ fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: isFrozen ? colors.gold : colors.danger }}>
                {isFrozen ? '🔓 Unfreeze card' : '🔒 Freeze card'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Spending limits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending limits</Text>
          {[
            { label: 'Daily limit', used: 0, max: card?.dailyLimit || 200 },
            { label: 'Monthly limit', used: card?.monthlySpent || 0, max: card?.monthlyLimit || 1000 },
          ].map(({ label, used, max }) => (
            <View key={label} style={{ marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 }}>
                <Text style={styles.limitLabel}>{label}</Text>
                <Text style={styles.limitValue}>${used} / ${max}</Text>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${Math.min(100, (used / max) * 100)}%` }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Transaction toggles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transaction types</Text>
          {[
            { key: 'online' as const, label: 'Online payments', desc: 'Websites and apps' },
            { key: 'subscriptions' as const, label: 'Subscriptions', desc: 'Recurring charges' },
            { key: 'atm' as const, label: 'ATM withdrawals', desc: 'Currently disabled' },
            { key: 'notifications' as const, label: 'Transaction alerts', desc: 'Push notifications' },
          ].map(({ key, label, desc }) => (
            <View key={key} style={styles.toggleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.toggleLabel}>{label}</Text>
                <Text style={styles.toggleDesc}>{desc}</Text>
              </View>
              <ToggleSwitch value={toggles[key]} onValueChange={v => setToggles(p => ({ ...p, [key]: v }))} />
            </View>
          ))}
        </View>

        {/* Regions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Allowed regions</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {['🇺🇸 US', '🇬🇧 UK', '🇦🇪 UAE', '🇩🇪 DE', '🇸🇦 KSA'].map(r => (
              <View key={r} style={styles.regionPill}>
                <Text style={styles.regionText}>{r}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Danger */}
        <TouchableOpacity
          style={styles.dangerBtn}
          onPress={() => {}}
          activeOpacity={0.8}
        >
          <Text style={styles.dangerText}>Cancel card &amp; re-issue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.paperEdge },
  headerTitle: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 20, color: colors.navy },
  scroll: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, gap: 16 },
  heroCard: { backgroundColor: colors.navy, borderRadius: 18, padding: 22, overflow: 'hidden', position: 'relative' },
  heroCardFrozen: { backgroundColor: colors.nile },
  heroTitle: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 22, color: colors.cream, marginTop: 10, marginBottom: 4 },
  heroSub: { fontFamily: 'Geist', fontSize: 13, color: colors.inkMuted, marginBottom: 14 },
  freezeBtn: { alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, borderWidth: 1 },
  freezeBtnFreeze: { borderColor: 'rgba(201,84,74,0.4)', backgroundColor: 'rgba(201,84,74,0.1)' },
  freezeBtnUnfreeze: { borderColor: 'rgba(201,162,74,0.4)', backgroundColor: 'rgba(201,162,74,0.12)' },
  section: { backgroundColor: '#ffffff', borderRadius: 16, padding: 18, shadowColor: colors.navy, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 1 },
  sectionTitle: { fontFamily: 'Geist', fontSize: 13, fontWeight: '600', color: colors.navy, marginBottom: 16 },
  limitLabel: { fontFamily: 'Geist', fontSize: 13, color: colors.inkSoft },
  limitValue: { fontFamily: 'GeistMono', fontSize: 13, color: colors.navy },
  progressBg: { height: 6, backgroundColor: colors.paperEdge, borderRadius: 100, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.gold, borderRadius: 100 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(237,229,207,0.6)' },
  toggleLabel: { fontFamily: 'Geist', fontSize: 14, color: colors.navy, marginBottom: 2 },
  toggleDesc: { fontFamily: 'Geist', fontSize: 11, color: colors.inkFaint },
  regionPill: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 100, backgroundColor: 'rgba(201,162,74,0.1)', borderWidth: 1, borderColor: 'rgba(201,162,74,0.25)' },
  regionText: { fontFamily: 'Geist', fontSize: 12, color: colors.inkSoft },
  dangerBtn: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: 12, borderWidth: 1.5, borderColor: colors.danger, alignItems: 'center' },
  dangerText: { fontFamily: 'Geist', fontSize: 15, fontWeight: '500', color: colors.danger },
})

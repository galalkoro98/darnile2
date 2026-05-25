import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import NileTopo from '../../components/brand/NileTopo'
import VirtualCard from '../../components/brand/VirtualCard'
import Pill from '../../components/ui/Pill'
import { getCard, freezeCard, unfreezeCard, revealCard } from '../../services/api'
import { colors } from '../../constants/theme'

const { width } = Dimensions.get('window')

interface CardData {
  last4: string
  holderName: string
  expiry: string
  number?: string
  cvc?: string
  network: 'visa' | 'mastercard'
  variant: 'dark' | 'cream'
  frozen: boolean
  monthlyLimit: number
  monthlySpent: number
  dailyLimit: number
  status: string
}

export default function CardScreen() {
  const [card, setCard] = useState<CardData | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [revealedData, setRevealedData] = useState<{ number: string; cvc: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCard().then(d => { setCard(d.data); setLoading(false) })
  }, [])

  const handleReveal = async () => {
    if (revealed) { setRevealed(false); setRevealedData(null); return }
    const data = await revealCard()
    setRevealedData({ number: data.data.number, cvc: data.data.cvc })
    setRevealed(true)
  }

  const handleFreeze = async () => {
    if (!card) return
    const data = card.frozen ? await unfreezeCard() : await freezeCard()
    setCard(data.data)
  }

  const spentPct = card ? Math.min(100, (card.monthlySpent / card.monthlyLimit) * 100) : 0

  return (
    <View style={{ flex: 1, backgroundColor: colors.navy }}>
      <NileTopo width={width} height={900} color={colors.gold} opacity={0.22} lines={9} seed={6} />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Virtual Card</Text>

          {/* Card */}
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <VirtualCard
              width={width - 48}
              height={(width - 48) * 0.633}
              number={revealedData?.number || `000000000000${card?.last4 || '0000'}`}
              holder={card?.holderName || 'CARD HOLDER'}
              exp={card?.expiry || '04/29'}
              cvc={revealedData?.cvc || '•••'}
              variant={card?.variant || 'dark'}
              revealed={revealed}
              network={card?.network || 'visa'}
            />
          </View>

          <View style={{ marginBottom: 20 }}>
            <Pill
              color={card?.frozen ? colors.danger : colors.success}
              background={card?.frozen ? 'rgba(201,84,74,0.15)' : 'rgba(63,166,106,0.15)'}
            >
              {loading ? 'Loading...' : card?.frozen ? 'FROZEN' : 'ACTIVE'}
            </Pill>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            {[
              { label: revealed ? 'Hide' : 'Reveal', icon: revealed ? '🙈' : '👁', onPress: handleReveal },
              { label: 'Copy', icon: '📋', onPress: () => {} },
              { label: card?.frozen ? 'Unfreeze' : 'Freeze', icon: card?.frozen ? '🔓' : '🔒', onPress: handleFreeze, danger: !card?.frozen },
            ].map(({ label, icon, onPress, danger }) => (
              <TouchableOpacity
                key={label}
                onPress={onPress}
                style={[styles.actionBtn, danger ? styles.actionBtnDanger : {}]}
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 18 }}>{icon}</Text>
                <Text style={[styles.actionLabel, danger ? { color: colors.danger } : {}]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Details */}
          <View style={styles.detailsBox}>
            <Text style={styles.detailsTitle}>Card details</Text>
            {[
              { label: 'Card number', value: revealed ? (revealedData?.number || '').replace(/(.{4})/g, '$1 ').trim() : `•••• •••• •••• ${card?.last4}` },
              { label: 'Expiry', value: card?.expiry || '—' },
              { label: 'CVC', value: revealed ? (revealedData?.cvc || '—') : '•••' },
              { label: 'Network', value: card?.network === 'visa' ? 'Nile·Pay (Visa)' : 'Mastercard' },
            ].map(({ label, value }) => (
              <View key={label} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{label}</Text>
                <Text style={styles.detailValue}>{value}</Text>
              </View>
            ))}
          </View>

          {/* Monthly spend */}
          <View style={styles.detailsBox}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={styles.detailsTitle}>Monthly spend</Text>
              <Text style={styles.detailValue}>${card?.monthlySpent || 0} / ${card?.monthlyLimit || 1000}</Text>
            </View>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${spentPct}%`, backgroundColor: spentPct > 80 ? colors.warn : colors.gold }]} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40 },
  title: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 28, color: colors.cream, marginBottom: 24 },
  actions: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  actionBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', gap: 4 },
  actionBtnDanger: { borderColor: 'rgba(201,84,74,0.3)', backgroundColor: 'rgba(201,84,74,0.08)' },
  actionLabel: { fontFamily: 'Geist', fontSize: 12, fontWeight: '500', color: colors.cream },
  detailsBox: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: 18, marginBottom: 14 },
  detailsTitle: { fontFamily: 'Geist', fontSize: 12, fontWeight: '600', color: colors.inkMuted, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  detailLabel: { fontFamily: 'Geist', fontSize: 13, color: colors.inkMuted },
  detailValue: { fontFamily: 'GeistMono', fontSize: 13, color: colors.cream, letterSpacing: 0.3 },
  progressBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 100, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 100 },
})

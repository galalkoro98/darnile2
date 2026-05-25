import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import NileTopo from '../../components/brand/NileTopo'
import VirtualCard from '../../components/brand/VirtualCard'
import Pill from '../../components/ui/Pill'
import MCard from '../../components/ui/MCard'
import { useAuth } from '../../hooks/useAuth'
import { getWallet, getCard, getTransactions } from '../../services/api'
import { colors } from '../../constants/theme'

const { width } = Dimensions.get('window')

const categoryIcons: Record<string, string> = {
  gaming: '🎮',
  topup: '↑',
  subscription: '⟳',
  p2p: '↗',
  shopping: '🛍',
  other: '·',
}

function TxRow({ tx }: { tx: { merchant: string; amountUsd: number; status: string; category: string; createdAt: string } }) {
  const isCredit = tx.amountUsd > 0
  const date = new Date(tx.createdAt)
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <View style={styles.txRow}>
      <View style={[styles.txIcon, { backgroundColor: isCredit ? 'rgba(63,166,106,0.12)' : 'rgba(11,27,46,0.07)' }]}>
        <Text style={{ fontSize: 16 }}>{categoryIcons[tx.category] || '·'}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.txMerchant} numberOfLines={1}>{tx.merchant}</Text>
        <Text style={styles.txDate}>{dateStr}</Text>
      </View>
      <Text style={[styles.txAmount, { color: isCredit ? colors.success : colors.navy }]}>
        {isCredit ? '+' : ''}${Math.abs(tx.amountUsd).toFixed(2)}
      </Text>
    </View>
  )
}

export default function HomeScreen() {
  const { user } = useAuth()
  const router = useRouter()
  const [wallet, setWallet] = useState<{ balanceUsd: number; sdgRate: number; sdgEquivalent: number } | null>(null)
  const [card, setCard] = useState<{ last4: string; holderName: string; expiry: string; network: 'visa' | 'mastercard'; variant: 'dark' | 'cream'; frozen: boolean; status: string } | null>(null)
  const [transactions, setTransactions] = useState<unknown[]>([])

  useEffect(() => {
    getWallet().then(d => setWallet(d.data))
    getCard().then(d => setCard(d.data))
    getTransactions({ limit: 4 }).then(d => setTransactions(d.data || []))
  }, [])

  const firstName = user?.name?.split(' ')[0] || 'there'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const initials = user?.name?.split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase() || '?'

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{firstName}</Text>
          </View>
          <View style={styles.bellWrap}>
            <Text style={{ fontSize: 20 }}>🔔</Text>
            <View style={styles.bellDot} />
          </View>
        </View>

        {/* Balance card */}
        <View style={[styles.balanceCard, { width: width - 48 }]}>
          <NileTopo width={width - 48} height={170} color={colors.gold} opacity={0.28} lines={7} seed={5} />
          <View style={{ position: 'relative', zIndex: 1 }}>
            <Pill color={colors.gold} background="rgba(201,162,74,0.15)" size="sm">USD WALLET</Pill>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 12 }}>
              <Text style={styles.dollarSign}>$</Text>
              <Text style={styles.balanceInt}>{wallet ? Math.floor(wallet.balanceUsd).toLocaleString() : '—'}</Text>
              <Text style={styles.balanceCents}>.{wallet ? (wallet.balanceUsd % 1).toFixed(2).slice(2) : '00'}</Text>
            </View>
            <Text style={styles.sdgEquiv}>≈ SDG {wallet ? Math.round(wallet.sdgEquivalent).toLocaleString() : '—'}</Text>
          </View>
        </View>

        {/* Quick actions */}
        <View style={styles.quickActions}>
          {[
            { icon: '↑', label: 'Top up', onPress: () => router.push('/topup') },
            { icon: '↗', label: 'Send', onPress: () => router.push('/(tabs)/send') },
            { icon: '💳', label: 'Card', onPress: () => router.push('/(tabs)/card') },
            { icon: '▣', label: 'Scan', onPress: () => {} },
          ].map(({ icon, label, onPress }) => (
            <TouchableOpacity key={label} onPress={onPress} style={styles.quickAction} activeOpacity={0.8}>
              <View style={styles.quickIcon}>
                <Text style={{ fontSize: 20 }}>{icon}</Text>
              </View>
              <Text style={styles.quickLabel}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mini card banner */}
        {card && (
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/card')}
            style={styles.miniCardBanner}
            activeOpacity={0.85}
          >
            <VirtualCard
              width={100}
              height={64}
              number={`000000000000${card.last4}`}
              holder={card.holderName}
              exp={card.expiry}
              variant={card.variant}
              revealed={false}
              network={card.network}
            />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Pill
                color={card.frozen ? colors.danger : colors.success}
                background={card.frozen ? 'rgba(201,84,74,0.1)' : 'rgba(63,166,106,0.1)'}
                size="sm"
              >
                {card.frozen ? 'FROZEN' : 'ACTIVE'}
              </Pill>
              <Text style={{ fontFamily: 'Geist', fontSize: 13, color: colors.navy, marginTop: 4, fontWeight: '500' }}>
                •••• {card.last4}
              </Text>
              <Text style={{ fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted }}>
                Tap to manage
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Recent activity */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/activity')}>
            <Text style={{ fontFamily: 'Geist', fontSize: 12, color: colors.gold }}>See all →</Text>
          </TouchableOpacity>
        </View>

        <MCard padding={4}>
          {transactions.length === 0 ? (
            <Text style={{ fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, padding: 20, textAlign: 'center' }}>
              No transactions yet
            </Text>
          ) : (
            (transactions as Parameters<typeof TxRow>[0]['tx'][]).map((tx: Parameters<typeof TxRow>[0]['tx'], i: number) => (
              <TxRow key={i} tx={tx} />
            ))
          )}
        </MCard>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 32, gap: 20 },
  topBar: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: 'Geist', fontSize: 14, fontWeight: '600', color: colors.gold },
  greeting: { fontFamily: 'Geist', fontSize: 12, color: colors.inkMuted },
  name: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 18, color: colors.navy },
  bellWrap: { position: 'relative' },
  bellDot: { position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold, borderWidth: 1.5, borderColor: colors.paper },
  balanceCard: { backgroundColor: colors.navy, borderRadius: 20, padding: 22, overflow: 'hidden', position: 'relative' },
  dollarSign: { fontFamily: 'InstrumentSerif_400Regular', fontSize: 24, color: colors.gold, marginBottom: 8 },
  balanceInt: { fontFamily: 'Geist', fontSize: 52, fontWeight: '600', color: colors.cream, letterSpacing: -1 },
  balanceCents: { fontFamily: 'GeistMono', fontSize: 18, color: colors.inkMuted, marginBottom: 10, marginLeft: 2 },
  sdgEquiv: { fontFamily: 'GeistMono', fontSize: 12, color: colors.inkMuted, marginTop: 4 },
  quickActions: { flexDirection: 'row', gap: 12 },
  quickAction: { flex: 1, alignItems: 'center', gap: 6 },
  quickIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center', shadowColor: colors.navy, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  quickLabel: { fontFamily: 'Geist', fontSize: 11, color: colors.inkSoft, letterSpacing: 0.2 },
  miniCardBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 14, shadowColor: colors.navy, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 2 },
  sectionTitle: { fontFamily: 'Geist', fontSize: 15, fontWeight: '600', color: colors.navy },
  txRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(237,229,207,0.6)' },
  txIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  txMerchant: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.navy },
  txDate: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted, marginTop: 1 },
  txAmount: { fontFamily: 'GeistMono', fontSize: 13, fontWeight: '600' },
})

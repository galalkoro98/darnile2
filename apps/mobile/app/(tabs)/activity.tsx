import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MCard from '../../components/ui/MCard'
import { getTransactions } from '../../services/api'
import { colors } from '../../constants/theme'

const FILTERS = ['All', 'Card', 'Transfers', 'Top-ups', 'Pending'] as const
type Filter = typeof FILTERS[number]

const categoryIcons: Record<string, string> = {
  gaming: '🎮', topup: '↑', subscription: '⟳', p2p: '↗', shopping: '🛍', other: '·',
}

interface Tx {
  _id: string
  kind: string
  merchant: string
  country: string
  amountUsd: number
  status: string
  category: string
  createdAt: string
}

export default function ActivityScreen() {
  const [transactions, setTransactions] = useState<Tx[]>([])
  const [filter, setFilter] = useState<Filter>('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const kindMap: Partial<Record<Filter, string>> = { Card: 'card', 'Top-ups': 'topup' }
    const kind = kindMap[filter]
    getTransactions({ limit: 50, ...(kind ? { kind } : {}) })
      .then(d => setTransactions(d.data || []))
      .finally(() => setLoading(false))
  }, [filter])

  const filtered =
    filter === 'Transfers' ? transactions.filter(t => t.kind === 'send' || t.kind === 'receive')
    : filter === 'Pending' ? transactions.filter(t => t.status === 'pending')
    : transactions

  const spent = transactions.filter(t => t.amountUsd < 0).reduce((s, t) => s + Math.abs(t.amountUsd), 0)
  const received = transactions.filter(t => t.amountUsd > 0).reduce((s, t) => s + t.amountUsd, 0)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Activity</Text>

        {/* Stats strip */}
        <View style={styles.statsRow}>
          {[
            { label: 'Spent', value: `$${spent.toFixed(2)}` },
            { label: 'Received', value: `$${received.toFixed(2)}` },
            { label: 'Count', value: String(transactions.length) },
          ].map(({ label, value }) => (
            <View key={label} style={styles.stat}>
              <Text style={styles.statLabel}>{label}</Text>
              <Text style={styles.statValue}>{value}</Text>
            </View>
          ))}
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {FILTERS.map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.filterChip, filter === f && styles.filterChipActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterLabel, filter === f && styles.filterLabelActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Transaction list */}
        <MCard padding={4}>
          {loading ? (
            <Text style={{ fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, padding: 24, textAlign: 'center' }}>Loading...</Text>
          ) : filtered.length === 0 ? (
            <Text style={{ fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, padding: 24, textAlign: 'center' }}>No transactions</Text>
          ) : (
            filtered.map((tx, i) => {
              const isCredit = tx.amountUsd > 0
              const date = new Date(tx.createdAt)
              const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              return (
                <View key={tx._id || i} style={styles.txRow}>
                  <View style={[styles.txIcon, { backgroundColor: isCredit ? 'rgba(63,166,106,0.12)' : 'rgba(11,27,46,0.07)' }]}>
                    <Text style={{ fontSize: 16 }}>{categoryIcons[tx.category] || '·'}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.txMerchant} numberOfLines={1}>{tx.merchant}</Text>
                    <Text style={styles.txMeta}>{dateStr} · {tx.country}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.txAmount, { color: isCredit ? colors.success : colors.navy }]}>
                      {isCredit ? '+' : ''}${Math.abs(tx.amountUsd).toFixed(2)}
                    </Text>
                    <Text style={[styles.txStatus, { color: tx.status === 'completed' ? colors.success : tx.status === 'pending' ? colors.warn : colors.danger }]}>
                      {tx.status}
                    </Text>
                  </View>
                </View>
              )
            })
          )}
        </MCard>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40, gap: 16 },
  title: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 32, color: colors.navy },
  statsRow: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: '#ffffff', borderRadius: 14, padding: 14, shadowColor: colors.navy, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 1 },
  statLabel: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 5 },
  statValue: { fontFamily: 'GeistMono', fontSize: 18, fontWeight: '600', color: colors.navy },
  filterChip: { paddingVertical: 7, paddingHorizontal: 16, borderRadius: 100, borderWidth: 1.5, borderColor: colors.paperEdge, backgroundColor: '#ffffff' },
  filterChipActive: { borderColor: colors.gold, backgroundColor: 'rgba(201,162,74,0.1)' },
  filterLabel: { fontFamily: 'Geist', fontSize: 13, color: colors.inkMuted },
  filterLabelActive: { color: colors.gold, fontWeight: '500' },
  txRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(237,229,207,0.6)' },
  txIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  txMerchant: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.navy },
  txMeta: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted, marginTop: 1 },
  txAmount: { fontFamily: 'GeistMono', fontSize: 13, fontWeight: '600' },
  txStatus: { fontFamily: 'Geist', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
})

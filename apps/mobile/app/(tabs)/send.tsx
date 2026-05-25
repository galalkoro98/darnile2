import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MButton from '../../components/ui/MButton'
import { transfer } from '../../services/api'
import { colors } from '../../constants/theme'

const contacts = [
  { name: 'Layla Hassan', username: 'layla.h', phone: '+249912000001', initials: 'LH' },
  { name: 'Omar Mahdi', username: 'omar.m', phone: '+249912000002', initials: 'OM' },
  { name: 'Sara Khalid', username: 'sara.k', phone: '+249912000003', initials: 'SK' },
  { name: 'Ahmed Taha', username: 'ahmed.t', phone: '+249912000004', initials: 'AT' },
]

export default function SendScreen() {
  const [amount, setAmount] = useState('75.00')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(contacts[0])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.username.includes(search.toLowerCase())
  )

  const handleSend = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await transfer(selected.phone, parseFloat(amount))
      if (data.error) setError(data.error)
      else setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, marginBottom: 16 }}>✅</Text>
        <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 26, color: colors.navy, marginBottom: 8 }}>Sent!</Text>
        <Text style={{ fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, marginBottom: 28 }}>${amount} to {selected.name}</Text>
        <MButton variant="primary" onPress={() => { setSuccess(false); setAmount('75.00') }}>Send again</MButton>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Send money</Text>

        {/* Amount card */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount to send</Text>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <Text style={styles.dollar}>$</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={colors.inkMuted}
            />
          </View>
          <Text style={{ fontFamily: 'Geist', fontSize: 13, color: colors.inkMuted }}>to {selected.name}</Text>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <Text style={{ fontSize: 16 }}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Name, @username, or phone"
            placeholderTextColor={colors.inkFaint}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Contacts */}
        <View style={{ gap: 6, marginBottom: 20 }}>
          {filtered.map((contact) => (
            <TouchableOpacity
              key={contact.username}
              onPress={() => setSelected(contact)}
              style={[styles.contactRow, selected.username === contact.username && styles.contactRowSelected]}
              activeOpacity={0.8}
            >
              <View style={styles.contactAvatar}>
                <Text style={styles.contactInitials}>{contact.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactUsername}>@{contact.username}</Text>
              </View>
              <View style={[styles.sendBtn, selected.username === contact.username && styles.sendBtnSelected]}>
                <Text style={{ fontFamily: 'Geist', fontSize: 12, fontWeight: '500', color: selected.username === contact.username ? colors.navy : colors.inkMuted }}>
                  {selected.username === contact.username ? 'Selected' : 'Send'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Cross-border */}
        <View style={styles.crossBorder}>
          <Text style={{ fontSize: 18 }}>🌐</Text>
          <View>
            <Text style={{ fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.inkMuted }}>Cross-border transfers</Text>
            <Text style={{ fontFamily: 'Geist', fontSize: 11, color: colors.inkFaint }}>Coming soon — Egypt, UAE, Saudi Arabia</Text>
          </View>
        </View>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={{ fontFamily: 'Geist', fontSize: 13, color: colors.danger }}>{error}</Text>
          </View>
        ) : null}

        <MButton variant="primary" size="lg" fullWidth loading={loading} onPress={handleSend}>
          Send ${amount} to {selected.name.split(' ')[0]}
        </MButton>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40, gap: 16 },
  title: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 28, color: colors.navy },
  amountCard: { backgroundColor: colors.navy, borderRadius: 18, padding: 22, gap: 6 },
  amountLabel: { fontFamily: 'Geist', fontSize: 11, color: colors.inkMuted, textTransform: 'uppercase', letterSpacing: 0.8 },
  dollar: { fontFamily: 'InstrumentSerif_400Regular', fontSize: 24, color: colors.gold, marginBottom: 8 },
  amountInput: { fontFamily: 'Geist', fontSize: 48, fontWeight: '600', color: colors.cream, letterSpacing: -1, flex: 1 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#ffffff', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1.5, borderColor: colors.paperEdge },
  searchInput: { flex: 1, fontFamily: 'Geist', fontSize: 14, color: colors.navy },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: 12, borderWidth: 1.5, borderColor: colors.paperEdge, backgroundColor: '#ffffff' },
  contactRowSelected: { borderColor: colors.gold, backgroundColor: 'rgba(201,162,74,0.05)' },
  contactAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  contactInitials: { fontFamily: 'Geist', fontSize: 13, fontWeight: '600', color: colors.gold },
  contactName: { fontFamily: 'Geist', fontSize: 14, fontWeight: '500', color: colors.navy },
  contactUsername: { fontFamily: 'Geist', fontSize: 12, color: colors.inkMuted },
  sendBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 8, borderWidth: 1, borderColor: colors.paperEdge },
  sendBtnSelected: { backgroundColor: colors.gold, borderColor: colors.gold },
  crossBorder: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.paperEdge, borderStyle: 'dashed' },
  errorBox: { padding: 12, backgroundColor: 'rgba(201,84,74,0.08)', borderRadius: 8, borderWidth: 1, borderColor: 'rgba(201,84,74,0.2)' },
})

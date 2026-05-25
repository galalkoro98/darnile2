import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Wordmark from '../../components/brand/Wordmark'
import MButton from '../../components/ui/MButton'
import { useAuth } from '../../hooks/useAuth'
import { colors } from '../../constants/theme'

export default function LoginScreen() {
  const router = useRouter()
  const { login } = useAuth()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setError('')
    if (!phone || !password) {
      setError('Phone and password are required')
      return
    }
    setLoading(true)
    try {
      const ok = await login(phone, password)
      if (ok) {
        router.replace('/(tabs)/')
      } else {
        setError('Invalid phone number or password')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.wordmarkRow}>
            <Wordmark size={28} color={colors.gold} />
          </View>

          <Text style={styles.heading}>Sign in</Text>
          <Text style={styles.sub}>Welcome back to DarNile</Text>

          <View style={styles.form}>
            {/* Phone */}
            <View>
              <Text style={styles.label}>Phone number</Text>
              <View style={styles.inputRow}>
                <View style={styles.prefix}>
                  <Text style={styles.prefixText}>+249</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="912 345 678"
                  placeholderTextColor={colors.inkFaint}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  autoComplete="tel"
                />
              </View>
            </View>

            {/* Password */}
            <View>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.inkFaint}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPw}
                  autoComplete="password"
                />
                <TouchableOpacity onPress={() => setShowPw(v => !v)} style={styles.eyeBtn}>
                  <Text style={{ color: colors.inkMuted, fontSize: 13 }}>{showPw ? 'Hide' : 'Show'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <MButton variant="primary" size="lg" fullWidth loading={loading} onPress={handleLogin}>
              Sign in
            </MButton>
          </View>

          <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={styles.footerLink}>
            <Text style={styles.footerText}>
              No account? <Text style={styles.footerAccent}>Get started</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingHorizontal: 24, paddingTop: 32, paddingBottom: 40 },
  wordmarkRow: { alignItems: 'center', marginBottom: 28 },
  heading: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 30, color: colors.navy, textAlign: 'center', marginBottom: 6 },
  sub: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, textAlign: 'center', marginBottom: 32 },
  form: { gap: 16 },
  label: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.inkSoft, marginBottom: 6, letterSpacing: 0.2 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.paperEdge, borderRadius: 10 },
  prefix: { backgroundColor: colors.paperEdge, paddingHorizontal: 12, paddingVertical: 13, borderTopLeftRadius: 9, borderBottomLeftRadius: 9 },
  prefixText: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.inkSoft },
  input: { flex: 1, paddingHorizontal: 14, paddingVertical: 13, fontFamily: 'Geist', fontSize: 15, color: colors.navy },
  eyeBtn: { paddingHorizontal: 14 },
  errorBox: { padding: 12, backgroundColor: 'rgba(201,84,74,0.08)', borderRadius: 8, borderWidth: 1, borderColor: 'rgba(201,84,74,0.2)' },
  errorText: { fontFamily: 'Geist', fontSize: 13, color: colors.danger },
  footerLink: { alignItems: 'center', marginTop: 28 },
  footerText: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted },
  footerAccent: { color: colors.gold, fontWeight: '500' },
})

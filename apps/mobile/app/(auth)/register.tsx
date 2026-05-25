import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Wordmark from '../../components/brand/Wordmark'
import MButton from '../../components/ui/MButton'
import { useAuth } from '../../hooks/useAuth'
import { colors } from '../../constants/theme'

export default function RegisterScreen() {
  const router = useRouter()
  const { register } = useAuth()
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (k: keyof typeof form) => (v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleRegister = async () => {
    setError('')
    if (!form.name || !form.phone || !form.password) {
      setError('Name, phone, and password are required')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      const ok = await register({
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        password: form.password,
      })
      if (ok) {
        router.replace('/(auth)/kyc')
      } else {
        setError('Registration failed. Phone may already be registered.')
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

          <Text style={styles.heading}>Create your account</Text>
          <Text style={styles.sub}>Join thousands of Sudanese users</Text>

          <View style={styles.form}>
            {(['name', 'phone', 'email', 'password'] as const).map((field) => (
              <View key={field}>
                <Text style={styles.label}>
                  {field === 'name' ? 'Full name'
                    : field === 'phone' ? 'Phone number'
                    : field === 'email' ? 'Email address (optional)'
                    : 'Password'}
                </Text>
                <View style={styles.inputRow}>
                  {field === 'phone' && (
                    <View style={styles.prefix}>
                      <Text style={styles.prefixText}>+249</Text>
                    </View>
                  )}
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder={
                      field === 'name' ? 'Mohamed Ahmed'
                        : field === 'phone' ? '912 345 678'
                        : field === 'email' ? 'you@example.com'
                        : 'At least 8 characters'
                    }
                    placeholderTextColor={colors.inkFaint}
                    value={form[field]}
                    onChangeText={update(field)}
                    secureTextEntry={field === 'password' && !showPw}
                    keyboardType={field === 'phone' ? 'phone-pad' : field === 'email' ? 'email-address' : 'default'}
                    autoComplete={field === 'email' ? 'email' : field === 'phone' ? 'tel' : field === 'password' ? 'new-password' : 'name'}
                  />
                  {field === 'password' && (
                    <TouchableOpacity onPress={() => setShowPw(v => !v)} style={styles.eyeBtn}>
                      <Text style={{ color: colors.inkMuted, fontSize: 13 }}>{showPw ? 'Hide' : 'Show'}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <MButton variant="primary" size="lg" fullWidth loading={loading} onPress={handleRegister}>
              Create account
            </MButton>
          </View>

          <TouchableOpacity onPress={() => router.push('/(auth)/login')} style={styles.footerLink}>
            <Text style={styles.footerText}>
              Already have an account? <Text style={styles.footerAccent}>Sign in</Text>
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
  wordmarkRow: { alignItems: 'center', marginBottom: 24 },
  heading: { fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 28, color: colors.navy, textAlign: 'center', marginBottom: 6 },
  sub: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted, textAlign: 'center', marginBottom: 28 },
  form: { gap: 14 },
  label: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.inkSoft, marginBottom: 5, letterSpacing: 0.2 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.paperEdge, borderRadius: 10 },
  prefix: { backgroundColor: colors.paperEdge, paddingHorizontal: 12, paddingVertical: 13, borderTopLeftRadius: 9, borderBottomLeftRadius: 9 },
  prefixText: { fontFamily: 'Geist', fontSize: 13, fontWeight: '500', color: colors.inkSoft },
  input: { paddingHorizontal: 14, paddingVertical: 13, fontFamily: 'Geist', fontSize: 15, color: colors.navy },
  eyeBtn: { paddingHorizontal: 14 },
  errorBox: { padding: 12, backgroundColor: 'rgba(201,84,74,0.08)', borderRadius: 8, borderWidth: 1, borderColor: 'rgba(201,84,74,0.2)' },
  errorText: { fontFamily: 'Geist', fontSize: 13, color: colors.danger },
  footerLink: { alignItems: 'center', marginTop: 28 },
  footerText: { fontFamily: 'Geist', fontSize: 14, color: colors.inkMuted },
  footerAccent: { color: colors.gold, fontWeight: '500' },
})

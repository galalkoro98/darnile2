// DarNile mobile screens — uses IOSDevice frame. Each screen is a
// composable React component sized to fit a 402x874 iPhone viewport.

const M = {  // mobile-local style helpers
  bg: palette.paper,
  bgDark: palette.navy,
  card: '#fff',
  cardDark: palette.navy2,
};

// Inset card (iOS grouped list-style container) — used across screens
function MCard({ children, dark = false, pad = 16, style = {} }) {
  return (
    <div style={{
      background: dark ? palette.navy2 : '#fff',
      borderRadius: 18,
      padding: pad,
      boxShadow: dark
        ? 'inset 0 0 0 0.5px rgba(245,238,220,0.08)'
        : '0 1px 2px rgba(11,27,46,0.04), inset 0 0 0 0.5px rgba(11,27,46,0.04)',
      color: dark ? palette.cream : palette.ink,
      ...style,
    }}>{children}</div>
  );
}

// Primary CTA button (gold)
function MButton({ children, variant = 'primary', icon, onClick, style = {}, full = true }) {
  const styles = {
    primary: {
      background: palette.gold, color: palette.navy,
      boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset, 0 6px 18px rgba(201,162,74,0.35)',
    },
    dark: {
      background: palette.navy, color: palette.cream,
      boxShadow: '0 6px 18px rgba(11,27,46,0.25)',
    },
    ghost: {
      background: 'transparent', color: palette.navy,
      boxShadow: 'inset 0 0 0 1px rgba(11,27,46,0.14)',
    },
    danger: {
      background: 'transparent', color: palette.danger,
      boxShadow: 'inset 0 0 0 1px rgba(201,84,74,0.3)',
    },
  };
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto',
      height: 52, borderRadius: 14, border: 'none',
      fontFamily: fonts.sans, fontWeight: 600, fontSize: 16,
      letterSpacing: -0.1, cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      ...styles[variant], ...style,
    }}>
      {icon}
      <span>{children}</span>
    </button>
  );
}

// ── 1. Welcome / Onboarding ─────────────────────────────────────────
function ScreenWelcome({ lang = 'en' }) {
  return (
    <div style={{
      height: '100%', background: palette.navy, color: palette.cream,
      position: 'relative', overflow: 'hidden',
      padding: '60px 28px 36px', display: 'flex', flexDirection: 'column',
      direction: lang === 'ar' ? 'rtl' : 'ltr',
    }}>
      <NileTopo width={402} height={874} color={palette.gold} opacity={0.35} lines={10} />
      {/* sheen */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 60% at 50% 0%, rgba(201,162,74,0.18) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2, gap: 18 }}>
        <div>
          <Wordmark size={64} color={palette.gold} lang={lang} />
        </div>
        <div style={{
          fontFamily: lang === 'ar' ? fonts.ar : fonts.display,
          fontStyle: lang === 'ar' ? 'normal' : 'italic',
          fontSize: 30, lineHeight: 1.15, color: palette.cream,
          letterSpacing: lang === 'ar' ? 0 : -0.5,
          maxWidth: 300,
        }}>
          {lang === 'ar'
            ? 'العملة الصعبة بين يديك. ادفع، ادّخر، وحوّل من أي مكان في العالم.'
            : 'Hard currency, in your hands. Pay, save, and send — from anywhere in the world.'}
        </div>
        <div style={{
          fontFamily: lang === 'ar' ? fonts.ar : fonts.sans,
          fontSize: 14, color: 'rgba(245,238,220,0.65)', lineHeight: 1.5, maxWidth: 320,
        }}>
          {lang === 'ar'
            ? 'منصة سودانية لإصدار بطاقات دفع دولية والتحويل بين الأفراد محلياً وعبر الحدود.'
            : 'A Sudanese platform for international virtual cards, peer transfers, and cross-border remittance.'}
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <MButton variant="primary" icon={<I.arrow size={18} sw={2} />}>{lang === 'ar' ? 'ابدأ الآن' : 'Get started'}</MButton>
        <button style={{
          height: 44, background: 'transparent', border: 'none', color: 'rgba(245,238,220,0.75)',
          fontFamily: fonts.sans, fontSize: 14, fontWeight: 500, cursor: 'pointer',
        }}>{lang === 'ar' ? 'لدي حساب — تسجيل الدخول' : 'I already have an account — Sign in'}</button>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          marginTop: 8, color: 'rgba(245,238,220,0.45)',
          fontFamily: fonts.sans, fontSize: 11, letterSpacing: 0.4,
        }}>
          <I.shield size={13} sw={1.5} />
          <span>{lang === 'ar' ? 'مرخّصة • تشفير من طرف إلى طرف' : 'LICENSED · END-TO-END ENCRYPTED'}</span>
        </div>
      </div>
    </div>
  );
}

// ── 2. KYC — ID upload ──────────────────────────────────────────────
function ScreenKYCId({ lang = 'en' }) {
  const ar = lang === 'ar';
  return (
    <div style={{
      height: '100%', background: palette.paper, color: palette.ink,
      paddingTop: 56, direction: ar ? 'rtl' : 'ltr',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 18px', gap: 12 }}>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(11,27,46,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.arrow size={16} sw={2} stroke={palette.ink} /></button>
        <div style={{ flex: 1, fontFamily: fonts.sans, fontWeight: 600, fontSize: 15, color: palette.inkSoft }}>
          {ar ? 'التحقق · ٢ من ٤' : 'Verification · Step 2 of 4'}
        </div>
      </div>

      {/* progress */}
      <div style={{ padding: '0 20px 24px', display: 'flex', gap: 4 }}>
        {[1, 1, 0, 0].map((on, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2,
            background: on ? palette.gold : 'rgba(11,27,46,0.08)' }} />
        ))}
      </div>

      <div style={{ padding: '0 20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div style={{
            fontFamily: ar ? fonts.ar : fonts.display, fontSize: 30,
            fontStyle: ar ? 'normal' : 'italic',
            letterSpacing: ar ? 0 : -0.5, lineHeight: 1.1, color: palette.navy,
            marginBottom: 8,
          }}>{ar ? 'صورة الرقم الوطني' : 'Photograph your National ID'}</div>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, color: palette.inkSoft, lineHeight: 1.5 }}>
            {ar
              ? 'نحتاج صورة واضحة لوجه وظهر بطاقتك. تتم المعالجة على جهازك.'
              : 'We need a clear photo of the front and back. Processing happens on your device.'}
          </div>
        </div>

        {/* ID card placeholder */}
        <div style={{
          aspectRatio: '1.586 / 1', borderRadius: 16,
          background: 'repeating-linear-gradient(135deg, rgba(11,27,46,0.04) 0 12px, transparent 12px 24px), #fff',
          border: `1.5px dashed ${palette.gold}`, position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 8, padding: 24,
        }}>
          <div style={{
            position: 'absolute', top: 12, [ar ? 'right' : 'left']: 12,
            fontFamily: fonts.mono, fontSize: 10, color: palette.inkMuted, letterSpacing: 0.8,
          }}>FRONT · الواجهة</div>
          <I.id size={36} stroke={palette.navy} sw={1.4} />
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.navy }}>
            {ar ? 'اضغط لالتقاط الواجهة' : 'Tap to capture front'}
          </div>
          <div style={{ fontFamily: fonts.mono, fontSize: 10, color: palette.inkMuted }}>
            JPG · PNG · ≤ 8 MB
          </div>
        </div>

        <div style={{
          aspectRatio: '1.586 / 1', borderRadius: 16,
          background: palette.navy, position: 'relative', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <NileTopo width={360} height={228} color={palette.gold} opacity={0.18} lines={5} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, color: palette.cream }}>
            <I.check size={22} stroke={palette.gold} sw={2.2} />
            <div>
              <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 14 }}>
                {ar ? 'الظهر · تم الرفع' : 'Back · Captured'}
              </div>
              <div style={{ fontFamily: fonts.mono, fontSize: 10, color: 'rgba(245,238,220,0.55)', letterSpacing: 0.6 }}>
                IMG_2391.JPG · 2.4 MB
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex', gap: 10, padding: 12, borderRadius: 12,
          background: 'rgba(46,122,174,0.08)', alignItems: 'flex-start',
        }}>
          <I.shield size={16} stroke={palette.nile} sw={1.6} />
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkSoft, lineHeight: 1.5 }}>
            {ar
              ? 'بياناتك مشفرة ومحفوظة وفق معيار PCI-DSS. لن تُشارك مع أي طرف ثالث.'
              : 'Your data is encrypted and stored per PCI-DSS. Never shared with third parties.'}
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 28px' }}>
        <MButton variant="primary">{ar ? 'متابعة' : 'Continue'}</MButton>
      </div>
    </div>
  );
}

// ── 3. KYC — Selfie ─────────────────────────────────────────────────
function ScreenKYCSelfie({ lang = 'en' }) {
  const ar = lang === 'ar';
  return (
    <div style={{
      height: '100%', background: palette.navy, color: palette.cream,
      paddingTop: 56, position: 'relative', overflow: 'hidden',
      direction: ar ? 'rtl' : 'ltr',
      display: 'flex', flexDirection: 'column',
    }}>
      <NileTopo width={402} height={874} color={palette.gold} opacity={0.18} lines={9} />

      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 18px', gap: 12, position: 'relative', zIndex: 2 }}>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(245,238,220,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.arrow size={16} sw={2} stroke={palette.cream} /></button>
        <div style={{ flex: 1, fontFamily: fonts.sans, fontWeight: 600, fontSize: 15, color: 'rgba(245,238,220,0.7)' }}>
          {ar ? 'التحقق · ٣ من ٤' : 'Verification · Step 3 of 4'}
        </div>
      </div>

      <div style={{ padding: '0 20px 18px', display: 'flex', gap: 4, position: 'relative', zIndex: 2 }}>
        {[1, 1, 1, 0].map((on, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2,
            background: on ? palette.gold : 'rgba(245,238,220,0.12)' }} />
        ))}
      </div>

      <div style={{ padding: '8px 28px 12px', position: 'relative', zIndex: 2 }}>
        <div style={{
          fontFamily: ar ? fonts.ar : fonts.display,
          fontStyle: ar ? 'normal' : 'italic',
          fontSize: 30, letterSpacing: ar ? 0 : -0.5, lineHeight: 1.1, color: palette.cream,
          marginBottom: 6,
        }}>{ar ? 'سيلفي للتحقق' : 'Verify it\u2019s you'}</div>
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, color: 'rgba(245,238,220,0.65)', lineHeight: 1.5 }}>
          {ar ? 'انظر مباشرة إلى الكاميرا، وحرّك رأسك ببطء عند الإشارة.' : 'Look straight at the camera, then slowly turn your head when prompted.'}
        </div>
      </div>

      {/* face frame */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{
          width: 260, height: 320, borderRadius: '50% / 45%',
          background: 'radial-gradient(80% 60% at 50% 40%, rgba(201,162,74,0.18), transparent 70%)',
          position: 'relative',
        }}>
          {/* gold dashed frame */}
          <svg width="260" height="320" viewBox="0 0 260 320" style={{ position: 'absolute', inset: 0 }}>
            <ellipse cx="130" cy="160" rx="118" ry="148" fill="none" stroke={palette.gold}
              strokeWidth="2" strokeDasharray="3 8" opacity="0.85" />
            <ellipse cx="130" cy="160" rx="118" ry="148" fill="none" stroke={palette.gold}
              strokeWidth="2" pathLength="100" strokeDasharray="62 100" strokeDashoffset="-19"
              strokeLinecap="round" />
          </svg>
          {/* face silhouette placeholder */}
          <svg width="260" height="320" viewBox="0 0 260 320" style={{ position: 'absolute', inset: 0 }}>
            <ellipse cx="130" cy="150" rx="60" ry="78" fill="rgba(245,238,220,0.10)" />
            <ellipse cx="130" cy="280" rx="80" ry="40" fill="rgba(245,238,220,0.06)" />
          </svg>
        </div>
        <Pill color={palette.gold} bg="rgba(201,162,74,0.15)"
          style={{ position: 'absolute', bottom: 32, fontSize: 12 }}>
          <I.camera size={12} sw={1.8} /> {ar ? 'حرّك رأسك يميناً ببطء' : 'Now turn your head slowly →'}
        </Pill>
      </div>

      <div style={{ padding: '0 20px 28px', position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, fontFamily: fonts.sans, fontSize: 12, color: 'rgba(245,238,220,0.55)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><I.check size={12} stroke={palette.gold} sw={2.4} />{ar ? 'إضاءة جيدة' : 'Good lighting'}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><I.check size={12} stroke={palette.gold} sw={2.4} />{ar ? 'الوجه واضح' : 'Face centred'}</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MCard, MButton,
  ScreenWelcome, ScreenKYCId, ScreenKYCSelfie });

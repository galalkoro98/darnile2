// DarNile web dashboard — full-bleed desktop view

function WebDashboard({ lang = 'en', balance = 1284.50, sdgRate = 2680 }) {
  const ar = lang === 'ar';
  const dollars = Math.floor(balance);
  const cents = (balance - dollars).toFixed(2).slice(2);
  const sdgEq = Math.round(balance * sdgRate).toLocaleString();

  const navItems = [
    { id: 'home',   icon: I.home,    label: ar ? 'الرئيسية' : 'Overview' },
    { id: 'card',   icon: I.card,    label: ar ? 'البطاقة' : 'Card' },
    { id: 'send',   icon: I.send,    label: ar ? 'تحويل' : 'Send' },
    { id: 'topup',  icon: I.topup,   label: ar ? 'إيداع' : 'Top-up' },
    { id: 'hist',   icon: I.history, label: ar ? 'النشاط' : 'Activity' },
    { id: 'set',    icon: I.settings,label: ar ? 'إعدادات' : 'Settings' },
  ];

  return (
    <div style={{
      width: '100%', height: '100%',
      background: palette.paper, color: palette.ink,
      fontFamily: fonts.sans, display: 'flex',
      direction: ar ? 'rtl' : 'ltr',
      overflow: 'hidden',
    }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0,
        background: palette.navy, color: palette.cream,
        display: 'flex', flexDirection: 'column',
        padding: '28px 18px',
        position: 'relative', overflow: 'hidden',
      }}>
        <NileTopo width={240} height={900} color={palette.gold} opacity={0.15} lines={11} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ padding: '0 6px 28px' }}>
            <Wordmark size={28} color={palette.gold} />
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {navItems.map((n) => (
              <button key={n.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 10, border: 'none',
                background: n.id === 'home' ? 'rgba(201,162,74,0.14)' : 'transparent',
                color: n.id === 'home' ? palette.gold : 'rgba(245,238,220,0.7)',
                fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 500,
                cursor: 'pointer', textAlign: ar ? 'right' : 'left',
              }}>
                <n.icon size={18} sw={n.id === 'home' ? 1.9 : 1.6} />
                <span style={{ flex: 1, textAlign: ar ? 'right' : 'left' }}>{n.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div style={{ flex: 1 }} />
        <div style={{
          position: 'relative', zIndex: 2,
          background: 'rgba(245,238,220,0.06)', borderRadius: 12, padding: 14,
          boxShadow: 'inset 0 0 0 0.5px rgba(245,238,220,0.06)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: palette.gold, color: palette.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.display, fontStyle: 'italic', fontSize: 14, fontWeight: 500 }}>M</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Mohamed A.</div>
              <div style={{ fontFamily: fonts.mono, fontSize: 10, color: 'rgba(245,238,220,0.55)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>@m.ahmed</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: 'auto', padding: '28px 36px 36px' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, color: palette.inkMuted, fontWeight: 500 }}>
              {ar ? 'صباح الخير،' : 'Good morning,'}
            </div>
            <div style={{
              fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
              fontSize: 30, letterSpacing: ar ? 0 : -0.4, color: palette.navy, lineHeight: 1.1,
            }}>{ar ? 'محمد، هذه نظرتك العامة' : 'Mohamed — here\u2019s your overview'}</div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            height: 38, padding: '0 14px', borderRadius: 19,
            background: '#fff', boxShadow: '0 1px 3px rgba(11,27,46,0.06)',
          }}>
            <I.search size={15} sw={1.8} stroke={palette.inkMuted} />
            <span style={{ fontSize: 13, color: palette.inkMuted }}>
              {ar ? 'ابحث في العمليات' : 'Search transactions'}
            </span>
            <kbd style={{
              fontFamily: fonts.mono, fontSize: 10, padding: '2px 6px', borderRadius: 4,
              background: 'rgba(11,27,46,0.05)', color: palette.inkMuted,
            }}>⌘K</kbd>
          </div>
          <button style={{
            width: 38, height: 38, borderRadius: 19, border: 'none',
            background: '#fff', boxShadow: '0 1px 3px rgba(11,27,46,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
          }}>
            <I.bell size={17} sw={1.8} stroke={palette.ink} />
            <span style={{ position: 'absolute', top: 9, right: 11, width: 7, height: 7, borderRadius: 4, background: palette.gold, boxShadow: '0 0 0 2px #fff' }} />
          </button>
          <button style={{
            height: 38, padding: '0 14px', borderRadius: 19, border: 'none',
            background: palette.gold, color: palette.navy,
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            <I.plus size={15} sw={2.2} />
            {ar ? 'إيداع' : 'Top up'}
          </button>
        </div>

        {/* Top row: balance card + virtual card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 22, marginBottom: 22 }}>
          {/* Balance */}
          <div style={{
            background: 'linear-gradient(135deg, #081320 0%, #0B1B2E 40%, #142640 80%, #1E3556 100%)',
            color: palette.cream, borderRadius: 20, padding: '26px 28px',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 12px 36px rgba(11,27,46,0.22)',
          }}>
            <NileTopo width={500} height={260} color={palette.gold} opacity={0.32} lines={7} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <Pill color={palette.gold} bg="rgba(201,162,74,0.18)">
                    <I.globe size={11} sw={2} /> USD WALLET
                  </Pill>
                  <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 18, gap: 4 }}>
                    <span style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 30, color: palette.gold, marginRight: 6 }}>$</span>
                    <span style={{ fontFamily: fonts.sans, fontSize: 64, fontWeight: 600, letterSpacing: -2, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                      {dollars.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: fonts.sans, fontSize: 32, fontWeight: 500, color: 'rgba(245,238,220,0.55)', letterSpacing: -0.6 }}>
                      .{cents}
                    </span>
                  </div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 12, color: 'rgba(245,238,220,0.55)', marginTop: 6, letterSpacing: 0.4 }}>
                    ≈ SDG {sdgEq}  ·  1 USD = {sdgRate.toLocaleString()} SDG  ·  RATE LOCKED 14:23
                  </div>
                </div>
                <button style={{
                  width: 36, height: 36, borderRadius: 18, border: 'none',
                  background: 'rgba(245,238,220,0.08)', color: palette.cream,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><I.eye size={17} sw={1.8} /></button>
              </div>

              {/* Sparkline */}
              <div style={{ marginTop: 26, display: 'flex', alignItems: 'flex-end', gap: 14 }}>
                <div style={{ flex: 1 }}>
                  <svg width="100%" height="48" viewBox="0 0 400 48" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor={palette.gold} stopOpacity="0.4" />
                        <stop offset="1" stopColor={palette.gold} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 0 38 L 40 32 L 80 36 L 120 24 L 160 28 L 200 18 L 240 22 L 280 14 L 320 10 L 360 18 L 400 8 L 400 48 L 0 48 Z"
                      fill="url(#spark-grad)" />
                    <path d="M 0 38 L 40 32 L 80 36 L 120 24 L 160 28 L 200 18 L 240 22 L 280 14 L 320 10 L 360 18 L 400 8"
                      stroke={palette.gold} strokeWidth="1.5" fill="none" />
                  </svg>
                </div>
                <div style={{ textAlign: ar ? 'left' : 'right' }}>
                  <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 11, color: 'rgba(245,238,220,0.55)', fontWeight: 600, letterSpacing: 0.4 }}>
                    {ar ? 'هذا الشهر' : 'THIS MONTH'}
                  </div>
                  <div style={{ fontFamily: fonts.sans, fontSize: 16, color: palette.success, fontWeight: 600, marginTop: 2 }}>
                    +$212.62
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Virtual card preview */}
          <div style={{
            background: '#fff', borderRadius: 20, padding: 22,
            boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{
                fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
                fontSize: 20, color: palette.navy, letterSpacing: -0.3,
              }}>{ar ? 'بطاقتك' : 'Your card'}</div>
              <Pill color={palette.success} bg="rgba(63,166,106,0.12)">
                <span style={{ width: 6, height: 6, borderRadius: 3, background: palette.success }} /> ACTIVE
              </Pill>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DarNileCard width={280} height={177} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <button style={{
                flex: 1, height: 36, borderRadius: 10, border: `1px solid ${palette.divider}`,
                background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.navy, cursor: 'pointer',
              }}><I.eye size={14} sw={1.8} />{ar ? 'إظهار' : 'Reveal'}</button>
              <button style={{
                flex: 1, height: 36, borderRadius: 10, border: `1px solid ${palette.divider}`,
                background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.navy, cursor: 'pointer',
              }}><I.copy size={14} sw={1.8} />{ar ? 'نسخ' : 'Copy'}</button>
              <button style={{
                flex: 1, height: 36, borderRadius: 10, border: `1px solid ${palette.divider}`,
                background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.navy, cursor: 'pointer',
              }}><I.lock size={14} sw={1.8} />{ar ? 'تجميد' : 'Freeze'}</button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { l: ar ? 'إنفاق هذا الشهر' : 'Spent this month', v: '$283.40', delta: '+12%', dColor: palette.danger, sub: '28% of $1,000 limit', prog: 0.28 },
            { l: ar ? 'الإيداعات' : 'Top-ups', v: '$370.00', delta: '2 deposits', dColor: palette.inkMuted, sub: ar ? 'آخر إيداع أمس' : 'Last yesterday' },
            { l: ar ? 'محوّل للأصدقاء' : 'Sent to friends', v: '$75.00', delta: '1 transfer', dColor: palette.inkMuted, sub: 'To @layla.h' },
            { l: ar ? 'سعر الصرف' : 'SDG / USD', v: '2,680', delta: '+0.8%', dColor: palette.success, sub: ar ? 'مقفل لـ ٢٤ ساعة' : 'Locked for 24h' },
          ].map((s) => (
            <div key={s.l} style={{
              background: '#fff', borderRadius: 14, padding: 16,
              boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
            }}>
              <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, fontWeight: 600, letterSpacing: 0.3 }}>{s.l}</div>
              <div style={{
                fontFamily: fonts.sans, fontSize: 22, fontWeight: 600, color: palette.navy,
                marginTop: 6, fontVariantNumeric: 'tabular-nums', letterSpacing: -0.4,
              }}>{s.v}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <span style={{ fontFamily: fonts.mono, fontSize: 11, color: s.dColor, fontWeight: 600 }}>{s.delta}</span>
                <span style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted }}>· {s.sub}</span>
              </div>
              {s.prog != null && (
                <div style={{ height: 3, borderRadius: 2, background: palette.divider, marginTop: 10, overflow: 'hidden' }}>
                  <div style={{ width: `${s.prog * 100}%`, height: '100%', background: palette.gold }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Activity + side panel */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 22 }}>
          {/* Activity */}
          <div style={{
            background: '#fff', borderRadius: 20, padding: '20px 22px',
            boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{
                fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
                fontSize: 22, color: palette.navy, letterSpacing: -0.3,
              }}>{ar ? 'النشاط الأخير' : 'Recent activity'}</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[ar ? 'الكل' : 'All', ar ? 'البطاقة' : 'Card', ar ? 'تحويلات' : 'Transfers'].map((f, i) => (
                  <button key={f} style={{
                    padding: '5px 10px', borderRadius: 999, border: 'none',
                    background: i === 0 ? 'rgba(11,27,46,0.06)' : 'transparent',
                    color: i === 0 ? palette.navy : palette.inkMuted,
                    fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  }}>{f}</button>
                ))}
              </div>
            </div>
            <div>
              {sampleTx.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} ar={ar} last={i === sampleTx.length - 1} />
              ))}
            </div>
          </div>

          {/* Side: send recap + security */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{
              background: '#fff', borderRadius: 20, padding: 20,
              boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
            }}>
              <div style={{
                fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
                fontSize: 18, color: palette.navy, letterSpacing: -0.3, marginBottom: 12,
              }}>{ar ? 'تحويل سريع' : 'Quick send'}</div>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { n: 'L', name: 'Layla' },
                  { n: 'O', name: 'Omar' },
                  { n: 'S', name: 'Sara' },
                  { n: 'Y', name: 'Yaqoub' },
                  { n: '+', name: ar ? 'جديد' : 'New', isNew: true },
                ].map((c) => (
                  <div key={c.name} style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 22,
                      background: c.isNew ? 'transparent' : palette.navy,
                      color: c.isNew ? palette.inkMuted : palette.gold,
                      border: c.isNew ? `1.5px dashed ${palette.inkFaint}` : 'none',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: c.isNew ? fonts.sans : fonts.display,
                      fontStyle: c.isNew ? 'normal' : 'italic',
                      fontSize: c.isNew ? 22 : 16, fontWeight: c.isNew ? 300 : 400,
                    }}>{c.n}</div>
                    <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 11, color: palette.inkSoft, fontWeight: 500 }}>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: palette.navy, color: palette.cream,
              borderRadius: 20, padding: 20, position: 'relative', overflow: 'hidden',
            }}>
              <NileTopo width={320} height={220} color={palette.gold} opacity={0.18} lines={5} />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <Pill color={palette.gold} bg="rgba(201,162,74,0.18)">
                  <I.shield size={11} sw={2} /> {ar ? 'الأمان' : 'SECURITY'}
                </Pill>
                <div style={{
                  fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
                  fontSize: 22, marginTop: 12, letterSpacing: ar ? 0 : -0.3, lineHeight: 1.2,
                }}>{ar ? 'حسابك محمي بالكامل' : 'Your account is fully secured'}</div>
                <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ar ? 'التحقق بخطوتين مفعّل' : '2FA enabled',
                    ar ? 'تنبيهات الدخول مفعّلة' : 'Login alerts on',
                    ar ? 'هوية موثّقة (KYC)' : 'Identity verified (KYC)',
                  ].map((t) => (
                    <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(245,238,220,0.85)' }}>
                      <I.check size={14} sw={2.4} stroke={palette.gold} />
                      <span style={{ fontFamily: ar ? fonts.ar : fonts.sans }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer style={{
          marginTop: 28, padding: '16px 0 0', borderTop: `0.5px solid ${palette.divider}`,
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: fonts.mono, fontSize: 10, color: palette.inkMuted, letterSpacing: 0.4,
        }}>
          <I.shield size={12} sw={1.5} stroke={palette.inkMuted} />
          <span>LICENSED MONEY-SERVICES PROVIDER · PCI-DSS L1 · END-TO-END ENCRYPTED</span>
          <span style={{ flex: 1 }} />
          <span>v0.9.4 · BUILD 2026.05</span>
        </footer>
      </main>
    </div>
  );
}

Object.assign(window, { WebDashboard });

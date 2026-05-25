// DarNile mobile screens — Home, Top-up, Virtual Card

// Sample data
const sampleTx = [
  { id: 1, kind: 'card', merchant: 'Steam · Online', country: 'US', amount: -42.99, currency: 'USD', date: '12 May · 14:22', status: 'completed', cat: 'gaming' },
  { id: 2, kind: 'in',   merchant: 'Top-up · Bank of Khartoum', country: 'SD', amount: +250.00, currency: 'USD', date: '12 May · 09:10', status: 'completed', cat: 'topup' },
  { id: 3, kind: 'card', merchant: 'Spotify Premium', country: 'GB', amount: -10.99, currency: 'USD', date: '10 May · 03:00', status: 'completed', cat: 'sub' },
  { id: 4, kind: 'send', merchant: 'Sent to Layla Hassan', country: 'SD', amount: -75.00, currency: 'USD', date: '08 May · 19:44', status: 'completed', cat: 'p2p' },
  { id: 5, kind: 'card', merchant: 'AliExpress', country: 'CN', amount: -28.40, currency: 'USD', date: '06 May · 21:08', status: 'pending', cat: 'shopping' },
  { id: 6, kind: 'in',   merchant: 'From Omar Idris', country: 'AE', amount: +120.00, currency: 'USD', date: '04 May · 11:30', status: 'completed', cat: 'p2p' },
];

const categoryIcon = {
  gaming:  <I.bolt size={16} stroke={palette.gold} sw={1.8} />,
  topup:   <I.topup size={16} stroke={palette.success} sw={1.8} />,
  sub:     <I.bell size={16} stroke={palette.nile} sw={1.8} />,
  p2p:     <I.user size={16} stroke={palette.nile} sw={1.8} />,
  shopping:<I.card size={16} stroke={palette.warn} sw={1.8} />,
};

function TxRow({ tx, dark = false, ar = false, last = false }) {
  const sign = tx.amount >= 0 ? '+' : '−';
  const amt = `${sign}$${Math.abs(tx.amount).toFixed(2)}`;
  const color = tx.amount >= 0 ? palette.success : (dark ? palette.cream : palette.ink);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
      borderBottom: last ? 'none' : `0.5px solid ${dark ? palette.dividerDark : palette.divider}`,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 12,
        background: dark ? 'rgba(245,238,220,0.06)' : 'rgba(11,27,46,0.04)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>{categoryIcon[tx.cat]}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600,
          color: dark ? palette.cream : palette.ink,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{tx.merchant}</div>
        <div style={{
          fontFamily: fonts.mono, fontSize: 11,
          color: dark ? 'rgba(245,238,220,0.55)' : palette.inkMuted,
          letterSpacing: 0.3, marginTop: 2,
        }}>{tx.date} · {tx.country}{tx.status === 'pending' && <> · <span style={{ color: palette.warn }}>PENDING</span></>}</div>
      </div>
      <div style={{
        fontFamily: fonts.mono, fontSize: 14, fontWeight: 600, color,
        fontVariantNumeric: 'tabular-nums',
      }}>{amt}</div>
    </div>
  );
}

// ── 4. Home / Wallet ────────────────────────────────────────────────
function ScreenHome({ lang = 'en', balance = 1284.50, sdgRate = 2680 }) {
  const ar = lang === 'ar';
  const [usd, sdg] = ar ? [palette.cream, 'rgba(245,238,220,0.6)'] : [palette.cream, 'rgba(245,238,220,0.6)'];
  const dollars = Math.floor(balance);
  const cents = (balance - dollars).toFixed(2).slice(2);
  const sdgEq = Math.round(balance * sdgRate).toLocaleString();

  return (
    <div style={{
      height: '100%', background: palette.paper, color: palette.ink,
      paddingTop: 56, direction: ar ? 'rtl' : 'ltr',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 20px 14px', gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 20,
          background: palette.navy, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: palette.gold, fontFamily: fonts.display, fontStyle: 'italic', fontSize: 18,
        }}>M</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, fontWeight: 500 }}>
            {ar ? 'صباح الخير،' : 'Good morning,'}
          </div>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 15, fontWeight: 600, color: palette.ink }}>
            {ar ? 'محمد أحمد' : 'Mohamed Ahmed'}
          </div>
        </div>
        <button style={{
          width: 40, height: 40, borderRadius: 20, border: 'none',
          background: '#fff', boxShadow: '0 1px 3px rgba(11,27,46,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
        }}>
          <I.bell size={18} stroke={palette.ink} sw={1.8} />
          <span style={{ position: 'absolute', top: 9, right: 11, width: 7, height: 7, borderRadius: 4, background: palette.gold, boxShadow: '0 0 0 2px #fff' }} />
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 24px' }}>
        {/* Balance card */}
        <div style={{
          background: 'linear-gradient(135deg, #081320 0%, #0B1B2E 40%, #142640 80%, #1E3556 100%)',
          borderRadius: 22, padding: 22, position: 'relative', overflow: 'hidden',
          marginBottom: 20, color: palette.cream,
          boxShadow: '0 12px 36px rgba(11,27,46,0.25)',
        }}>
          <NileTopo width={362} height={220} color={palette.gold} opacity={0.32} lines={6} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Pill color={palette.gold} bg="rgba(201,162,74,0.18)">
                <I.globe size={11} sw={2} /> USD WALLET
              </Pill>
              <button style={{
                width: 30, height: 30, borderRadius: 15, border: 'none',
                background: 'rgba(245,238,220,0.08)', color: palette.cream,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><I.eye size={15} sw={1.8} /></button>
            </div>
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 2 }}>
              <span style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 22, color: palette.gold, marginRight: 4 }}>$</span>
              <span style={{ fontFamily: fonts.sans, fontSize: 44, fontWeight: 600, letterSpacing: -1.2, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                {dollars.toLocaleString()}
              </span>
              <span style={{ fontFamily: fonts.sans, fontSize: 24, fontWeight: 500, color: 'rgba(245,238,220,0.55)', letterSpacing: -0.5 }}>
                .{cents}
              </span>
            </div>
            <div style={{
              fontFamily: fonts.mono, fontSize: 11, color: 'rgba(245,238,220,0.55)',
              letterSpacing: 0.4, marginTop: 6,
            }}>
              ≈ SDG {sdgEq} · 1 USD = {sdgRate.toLocaleString()} SDG
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {[
            { icon: <I.topup size={18} sw={1.8} />, label: ar ? 'إيداع' : 'Top up' },
            { icon: <I.send size={18} sw={1.8} />, label: ar ? 'تحويل' : 'Send' },
            { icon: <I.card size={18} sw={1.8} />, label: ar ? 'البطاقة' : 'Card' },
            { icon: <I.qr   size={18} sw={1.8} />, label: ar ? 'مسح' : 'Scan' },
          ].map((a) => (
            <button key={a.label} style={{
              background: '#fff', borderRadius: 14, border: 'none',
              padding: '14px 6px', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 6, cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(11,27,46,0.04)',
              color: palette.navy,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 16,
                background: 'rgba(201,162,74,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: palette.goldDeep,
              }}>{a.icon}</div>
              <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.navy }}>{a.label}</span>
            </button>
          ))}
        </div>

        {/* Card preview banner */}
        <MCard style={{ marginBottom: 20, padding: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flexShrink: 0 }}>
            <DarNileCard width={100} height={64} number="••••  9010" holder="" exp="04/29" cvc="•••" revealed={false} style={{ borderRadius: 8 }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, color: palette.inkMuted, fontWeight: 500 }}>
              {ar ? 'البطاقة الافتراضية' : 'Virtual Card'}
            </div>
            <div style={{ fontFamily: fonts.mono, fontSize: 13, color: palette.ink, fontWeight: 600, marginTop: 2 }}>
              •••• 9010
            </div>
            <Pill color={palette.success} bg="rgba(63,166,106,0.12)" style={{ marginTop: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: palette.success }} /> ACTIVE
            </Pill>
          </div>
          <I.arrow size={18} stroke={palette.inkMuted} sw={1.8} />
        </MCard>

        {/* Recent activity */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{
            fontFamily: ar ? fonts.ar : fonts.display,
            fontStyle: ar ? 'normal' : 'italic',
            fontSize: 22, color: palette.navy, letterSpacing: -0.3,
          }}>{ar ? 'النشاط الأخير' : 'Recent activity'}</div>
          <button style={{ background: 'none', border: 'none', color: palette.inkMuted, fontFamily: fonts.sans, fontSize: 13, fontWeight: 500 }}>
            {ar ? 'الكل' : 'See all'}
          </button>
        </div>
        <MCard pad={16}>
          {sampleTx.slice(0, 4).map((tx, i) => (
            <TxRow key={tx.id} tx={tx} ar={ar} last={i === 3} />
          ))}
        </MCard>
      </div>

      {/* Tab bar */}
      <BottomTabBar active="home" ar={ar} />
    </div>
  );
}

function BottomTabBar({ active = 'home', ar = false }) {
  const tabs = [
    { id: 'home', icon: I.home, label: ar ? 'الرئيسية' : 'Home' },
    { id: 'card', icon: I.card, label: ar ? 'البطاقة' : 'Card' },
    { id: 'send', icon: I.send, label: ar ? 'تحويل' : 'Send' },
    { id: 'hist', icon: I.history, label: ar ? 'السجل' : 'History' },
  ];
  return (
    <div style={{
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(18px) saturate(180%)',
      WebkitBackdropFilter: 'blur(18px) saturate(180%)',
      borderTop: `0.5px solid ${palette.divider}`,
      padding: '8px 8px 30px', display: 'flex',
    }}>
      {tabs.map((t) => (
        <button key={t.id} style={{
          flex: 1, background: 'none', border: 'none', padding: 6,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          color: active === t.id ? palette.navy : palette.inkMuted,
          cursor: 'pointer',
        }}>
          <t.icon size={22} sw={active === t.id ? 2 : 1.6} />
          <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 10, fontWeight: 600 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

// ── 5. Top-up ───────────────────────────────────────────────────────
function ScreenTopUp({ lang = 'en' }) {
  const ar = lang === 'ar';
  return (
    <div style={{
      height: '100%', background: palette.paper, paddingTop: 56,
      direction: ar ? 'rtl' : 'ltr', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 14px', gap: 12 }}>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(11,27,46,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.x size={16} sw={2} stroke={palette.ink} /></button>
        <div style={{ flex: 1, fontFamily: ar ? fonts.ar : fonts.sans, fontWeight: 600, fontSize: 15, color: palette.ink, textAlign: 'center' }}>
          {ar ? 'إيداع رصيد' : 'Top up wallet'}
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, padding: '12px 20px 0', overflow: 'auto' }}>
        {/* Amount card */}
        <div style={{
          background: '#fff', borderRadius: 22, padding: 24,
          boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
          textAlign: 'center', marginBottom: 16,
        }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>
            {ar ? 'المبلغ بالجنيه السوداني' : 'YOU PAY · SDG'}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4 }}>
            <span style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 30, color: palette.goldDeep }}>ج.س</span>
            <span style={{
              fontFamily: fonts.sans, fontSize: 56, fontWeight: 600, letterSpacing: -2,
              color: palette.navy, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
            }}>670,000</span>
            <span style={{ width: 2, height: 44, background: palette.gold, marginLeft: 4, animation: 'blink 1s infinite' }} />
          </div>
          {/* swap visual */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, margin: '20px 0 14px' }}>
            <div style={{ flex: 1, height: 1, background: palette.divider }} />
            <div style={{ width: 30, height: 30, borderRadius: 15, background: palette.cream, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <I.swap size={14} sw={1.8} stroke={palette.goldDeep} />
            </div>
            <div style={{ flex: 1, height: 1, background: palette.divider }} />
          </div>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, fontWeight: 600, letterSpacing: 0.4, marginBottom: 8 }}>
            {ar ? 'تستلم بالدولار' : 'YOU GET · USD'}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
            <span style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 22, color: palette.inkSoft }}>$</span>
            <span style={{ fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, color: palette.inkSoft, letterSpacing: -0.8, fontVariantNumeric: 'tabular-nums' }}>
              250.00
            </span>
          </div>
          <div style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted, marginTop: 8, letterSpacing: 0.4 }}>
            RATE  1 USD = 2,680 SDG · LOCKED 14:23
          </div>
        </div>

        {/* Suggested amounts */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto' }}>
          {['100', '250', '500', '1,000'].map((v, i) => (
            <button key={v} style={{
              flexShrink: 0, padding: '8px 14px', borderRadius: 999,
              border: `1px solid ${i === 1 ? palette.goldDeep : palette.divider}`,
              background: i === 1 ? 'rgba(201,162,74,0.12)' : '#fff',
              color: i === 1 ? palette.goldDeep : palette.inkSoft,
              fontFamily: fonts.sans, fontSize: 13, fontWeight: 600,
            }}>${v}</button>
          ))}
        </div>

        {/* Payment method */}
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px' }}>
          {ar ? 'طريقة الدفع' : 'PAY FROM'}
        </div>
        <MCard pad={0}>
          {[
            { name: 'Bank of Khartoum', sub: ar ? 'حساب جاري · ••5821' : 'Current acct · ••5821', sel: true },
            { name: 'Faisal Islamic Bank', sub: ar ? 'حساب توفير · ••3104' : 'Savings · ••3104', sel: false },
            { name: ar ? 'محفظة موبايل (mBoK)' : 'Mobile wallet · mBoK', sub: ar ? '+249 91••• 4422' : '+249 91••• 4422', sel: false },
          ].map((m, i, arr) => (
            <div key={m.name} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `0.5px solid ${palette.divider}`,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: m.sel ? palette.navy : 'rgba(11,27,46,0.06)',
                color: m.sel ? palette.gold : palette.navy,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: fonts.display, fontStyle: 'italic', fontSize: 14,
              }}>{m.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.ink }}>{m.name}</div>
                <div style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted, marginTop: 2 }}>{m.sub}</div>
              </div>
              <div style={{
                width: 22, height: 22, borderRadius: 11,
                border: `2px solid ${m.sel ? palette.goldDeep : 'rgba(11,27,46,0.15)'}`,
                background: m.sel ? palette.gold : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {m.sel && <I.check size={12} sw={3} stroke={palette.navy} />}
              </div>
            </div>
          ))}
        </MCard>

        <div style={{
          marginTop: 16, padding: 12, borderRadius: 12,
          background: 'rgba(46,122,174,0.08)', display: 'flex', gap: 10, alignItems: 'flex-start',
        }}>
          <I.shield size={16} stroke={palette.nile} sw={1.6} />
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkSoft, lineHeight: 1.5 }}>
            {ar ? 'يستغرق الإيداع عادة من ٢ إلى ٥ دقائق. لا توجد رسوم على الإيداع.' : 'Top-ups usually settle in 2–5 minutes. No fees on deposits.'}
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 20px 28px', background: 'rgba(250,247,240,0.85)', backdropFilter: 'blur(14px)' }}>
        <MButton variant="primary">
          {ar ? 'إيداع ٢٥٠ دولار' : 'Top up $250.00'}
        </MButton>
      </div>
    </div>
  );
}

// ── 6. Virtual Card ─────────────────────────────────────────────────
function ScreenCard({ lang = 'en', revealed = true }) {
  const ar = lang === 'ar';
  return (
    <div style={{
      height: '100%',
      background: 'linear-gradient(180deg, #081320 0%, #0B1B2E 35%, #142640 100%)',
      paddingTop: 56, position: 'relative', overflow: 'hidden',
      direction: ar ? 'rtl' : 'ltr', display: 'flex', flexDirection: 'column',
      color: palette.cream,
    }}>
      <NileTopo width={402} height={874} color={palette.gold} opacity={0.18} lines={11} />

      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 14px', gap: 12, position: 'relative', zIndex: 2 }}>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(245,238,220,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.arrow size={16} sw={2} stroke={palette.cream} /></button>
        <div style={{ flex: 1, fontFamily: ar ? fonts.ar : fonts.sans, fontWeight: 600, fontSize: 15, color: palette.cream, textAlign: 'center' }}>
          {ar ? 'البطاقة الافتراضية' : 'Virtual Card'}
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(245,238,220,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.settings size={16} stroke={palette.cream} sw={1.8} /></button>
      </div>

      <div style={{ flex: 1, padding: '24px 20px 0', position: 'relative', zIndex: 2, overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
          <DarNileCard width={340} height={215} revealed={revealed} />
        </div>

        {/* Reveal / Copy / Freeze actions */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          {[
            { icon: revealed ? <I.eyeOff size={18} sw={1.7} /> : <I.eye size={18} sw={1.7} />, label: revealed ? (ar ? 'إخفاء' : 'Hide') : (ar ? 'إظهار' : 'Reveal') },
            { icon: <I.copy size={18} sw={1.7} />, label: ar ? 'نسخ' : 'Copy' },
            { icon: <I.lock size={18} sw={1.7} />, label: ar ? 'تجميد' : 'Freeze' },
          ].map((a) => (
            <button key={a.label} style={{
              flex: 1, background: 'rgba(245,238,220,0.08)', border: 'none',
              borderRadius: 14, padding: '12px 6px', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              color: palette.cream,
            }}>
              {a.icon}
              <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600 }}>{a.label}</span>
            </button>
          ))}
        </div>

        {/* Card details */}
        <div style={{
          background: 'rgba(245,238,220,0.05)', borderRadius: 18, padding: 16,
          marginBottom: 18, boxShadow: 'inset 0 0 0 0.5px rgba(245,238,220,0.08)',
        }}>
          {[
            { k: ar ? 'الرقم' : 'Number', v: revealed ? '4242  1234  5678  9010' : '••••  ••••  ••••  9010' },
            { k: ar ? 'تاريخ الانتهاء' : 'Expiry', v: revealed ? '04 / 29' : '•• / ••' },
            { k: 'CVC', v: revealed ? '247' : '•••' },
          ].map((row, i, arr) => (
            <div key={row.k} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: i === arr.length - 1 ? 'none' : '0.5px solid rgba(245,238,220,0.06)',
            }}>
              <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, color: 'rgba(245,238,220,0.6)' }}>{row.k}</span>
              <span style={{ fontFamily: fonts.mono, fontSize: 14, fontWeight: 500, color: palette.cream, letterSpacing: 0.5 }}>{row.v}</span>
            </div>
          ))}
        </div>

        {/* Month spend */}
        <div style={{
          background: 'rgba(245,238,220,0.05)', borderRadius: 18, padding: 16,
          boxShadow: 'inset 0 0 0 0.5px rgba(245,238,220,0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, color: 'rgba(245,238,220,0.6)' }}>
              {ar ? 'إنفاق هذا الشهر' : 'Spent this month'}
            </span>
            <span style={{ fontFamily: fonts.mono, fontSize: 13, color: 'rgba(245,238,220,0.45)' }}>$1,000 limit</span>
          </div>
          <div style={{
            fontFamily: fonts.sans, fontSize: 30, fontWeight: 600, color: palette.cream,
            letterSpacing: -0.6, fontVariantNumeric: 'tabular-nums', marginTop: 4,
          }}>
            $283<span style={{ color: 'rgba(245,238,220,0.45)', fontWeight: 500 }}>.40</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(245,238,220,0.08)', overflow: 'hidden', marginTop: 12 }}>
            <div style={{ width: '28%', height: '100%', background: palette.gold, borderRadius: 4 }} />
          </div>
          <div style={{ fontFamily: fonts.mono, fontSize: 11, color: 'rgba(245,238,220,0.45)', marginTop: 8, letterSpacing: 0.4 }}>
            28% USED · RESETS 1 JUN
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TxRow, sampleTx, BottomTabBar,
  ScreenHome, ScreenTopUp, ScreenCard });

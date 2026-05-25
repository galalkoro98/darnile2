// DarNile mobile screens — Send Money, Transactions, Card Controls

// ── 7. Send Money ───────────────────────────────────────────────────
function ScreenSend({ lang = 'en' }) {
  const ar = lang === 'ar';
  const contacts = [
    { name: ar ? 'ليلى حسن' : 'Layla Hassan', tag: '@layla.h',   loc: 'Khartoum',   on: true },
    { name: ar ? 'عمر إدريس' : 'Omar Idris',  tag: '@omar.id',   loc: 'Dubai',      on: true },
    { name: ar ? 'سارة الطيب' : 'Sara Eltayeb', tag: '@sara.e',  loc: 'Cairo',      on: false },
    { name: ar ? 'يعقوب أحمد' : 'Yaqoub A.',  tag: '@y.ahmed',   loc: 'Port Sudan', on: true },
  ];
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
          {ar ? 'تحويل أموال' : 'Send money'}
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'rgba(11,27,46,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><I.qr size={16} sw={2} stroke={palette.ink} /></button>
      </div>

      <div style={{ flex: 1, padding: '0 20px 20px', overflow: 'auto' }}>
        {/* Amount preview */}
        <div style={{
          background: '#fff', borderRadius: 22, padding: '20px 22px',
          marginBottom: 18, boxShadow: '0 1px 3px rgba(11,27,46,0.04)',
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: 'rgba(201,162,74,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: palette.goldDeep,
          }}><I.send size={22} sw={1.8} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, fontWeight: 600, letterSpacing: 0.3 }}>
              {ar ? 'المبلغ' : 'AMOUNT'}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
              <span style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 22, color: palette.gold }}>$</span>
              <span style={{ fontFamily: fonts.sans, fontSize: 36, fontWeight: 600, color: palette.navy, letterSpacing: -1, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                75<span style={{ color: palette.inkMuted, fontWeight: 500 }}>.00</span>
              </span>
            </div>
          </div>
          <button style={{
            background: palette.cream, border: 'none', height: 36, padding: '0 14px',
            borderRadius: 18, fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, fontWeight: 600, color: palette.navy,
          }}>{ar ? 'تعديل' : 'Edit'}</button>
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          height: 44, padding: '0 14px', borderRadius: 14,
          background: 'rgba(11,27,46,0.05)', marginBottom: 18,
        }}>
          <I.search size={16} sw={1.8} stroke={palette.inkMuted} />
          <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, color: palette.inkMuted, flex: 1 }}>
            {ar ? 'اسم، @معرّف، أو رقم هاتف' : 'Name, @username, or phone'}
          </span>
        </div>

        {/* DarNile contacts */}
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          marginBottom: 8, padding: '0 4px',
        }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4 }}>
            {ar ? 'مستخدمو دار النيل' : 'ON DARNILE · INSTANT'}
          </div>
          <Pill color={palette.success} bg="rgba(63,166,106,0.12)" style={{ fontSize: 10 }}>
            {ar ? 'فوري · بدون رسوم' : 'FREE · INSTANT'}
          </Pill>
        </div>
        <MCard pad={0} style={{ marginBottom: 18 }}>
          {contacts.map((c, i, arr) => (
            <div key={c.tag} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `0.5px solid ${palette.divider}`,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: palette.navy, color: palette.gold,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: fonts.display, fontStyle: 'italic', fontSize: 16,
                position: 'relative',
              }}>
                {c.name[0]}
                {c.on && <span style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: 12, height: 12, borderRadius: 6,
                  background: palette.success, boxShadow: '0 0 0 2px #fff',
                }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.ink }}>{c.name}</div>
                <div style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted, marginTop: 2 }}>
                  {c.tag} · {c.loc}
                </div>
              </div>
              <button style={{
                height: 30, padding: '0 14px', borderRadius: 15,
                background: c.tag === '@layla.h' ? palette.gold : 'rgba(11,27,46,0.05)',
                color: c.tag === '@layla.h' ? palette.navy : palette.navy,
                border: 'none', fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600,
              }}>{c.tag === '@layla.h' ? (ar ? 'محدد' : 'Selected') : (ar ? 'تحديد' : 'Send')}</button>
            </div>
          ))}
        </MCard>

        {/* External transfer (coming) */}
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px' }}>
          {ar ? 'تحويل خارج المنصة' : 'CROSS-BORDER · COMING SOON'}
        </div>
        <MCard pad={0} style={{ opacity: 0.7 }}>
          {[
            { f: '🇸🇩', n: ar ? 'بنك سوداني' : 'Sudanese bank account', s: ar ? 'تسوية خلال يوم' : 'Settles same-day' },
            { f: '🌍', n: ar ? 'حوالة دولية' : 'International remittance', s: 'SWIFT · IBAN' },
          ].map((m, i, arr) => (
            <div key={m.n} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `0.5px solid ${palette.divider}`,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'rgba(11,27,46,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>{m.f}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.ink }}>{m.n}</div>
                <div style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted, marginTop: 2 }}>{m.s}</div>
              </div>
              <Pill color={palette.inkMuted} bg="rgba(11,27,46,0.05)" style={{ fontSize: 10 }}>
                {ar ? 'قريباً' : 'SOON'}
              </Pill>
            </div>
          ))}
        </MCard>
      </div>

      <div style={{ padding: '14px 20px 28px', background: 'rgba(250,247,240,0.85)', backdropFilter: 'blur(14px)' }}>
        <MButton variant="primary" icon={<I.send size={18} sw={2} />}>
          {ar ? 'تحويل ٧٥ دولار إلى ليلى' : 'Send $75.00 to Layla'}
        </MButton>
      </div>
    </div>
  );
}

// ── 8. Transactions ─────────────────────────────────────────────────
function ScreenTransactions({ lang = 'en' }) {
  const ar = lang === 'ar';
  const groups = [
    { date: ar ? 'اليوم' : 'Today', txs: sampleTx.slice(0, 2) },
    { date: ar ? 'هذا الأسبوع' : 'This week', txs: sampleTx.slice(2, 4) },
    { date: ar ? 'الأسبوع الماضي' : 'Last week', txs: sampleTx.slice(4, 6) },
  ];
  return (
    <div style={{
      height: '100%', background: palette.paper, paddingTop: 56,
      direction: ar ? 'rtl' : 'ltr', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ padding: '8px 20px 16px' }}>
        <div style={{
          fontFamily: ar ? fonts.ar : fonts.display, fontStyle: ar ? 'normal' : 'italic',
          fontSize: 30, letterSpacing: ar ? 0 : -0.5, color: palette.navy,
        }}>{ar ? 'النشاط' : 'Activity'}</div>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'flex', gap: 10, padding: '0 20px 18px' }}>
        <div style={{ flex: 1, background: '#fff', borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 2px rgba(11,27,46,0.04)' }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 11, color: palette.inkMuted, fontWeight: 600 }}>
            {ar ? 'منصرف' : 'SPENT'}
          </div>
          <div style={{ fontFamily: fonts.sans, fontSize: 18, fontWeight: 600, color: palette.danger, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
            −$157.38
          </div>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 2px rgba(11,27,46,0.04)' }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 11, color: palette.inkMuted, fontWeight: 600 }}>
            {ar ? 'وارد' : 'RECEIVED'}
          </div>
          <div style={{ fontFamily: fonts.sans, fontSize: 18, fontWeight: 600, color: palette.success, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
            +$370.00
          </div>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 2px rgba(11,27,46,0.04)' }}>
          <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 11, color: palette.inkMuted, fontWeight: 600 }}>
            {ar ? 'العمليات' : 'TXNS'}
          </div>
          <div style={{ fontFamily: fonts.sans, fontSize: 18, fontWeight: 600, color: palette.navy, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
            6
          </div>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 6, padding: '0 20px 14px', overflowX: 'auto' }}>
        {[
          { l: ar ? 'الكل' : 'All', on: true },
          { l: ar ? 'البطاقة' : 'Card', on: false },
          { l: ar ? 'تحويلات' : 'Transfers', on: false },
          { l: ar ? 'إيداع' : 'Top-ups', on: false },
          { l: ar ? 'معلّق' : 'Pending', on: false },
        ].map((f) => (
          <button key={f.l} style={{
            flexShrink: 0, padding: '6px 12px', borderRadius: 999,
            border: 'none',
            background: f.on ? palette.navy : 'rgba(11,27,46,0.05)',
            color: f.on ? palette.cream : palette.inkSoft,
            fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600,
          }}>{f.l}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        {groups.map((g) => (
          <div key={g.date} style={{ marginBottom: 18 }}>
            <div style={{
              fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600,
              color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px',
            }}>{g.date.toUpperCase()}</div>
            <MCard pad={16}>
              {g.txs.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} ar={ar} last={i === g.txs.length - 1} />
              ))}
            </MCard>
          </div>
        ))}
      </div>

      <BottomTabBar active="hist" ar={ar} />
    </div>
  );
}

// ── 9. Card Controls ────────────────────────────────────────────────
function ScreenCardControls({ lang = 'en', frozen = false }) {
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
        }}><I.arrow size={16} sw={2} stroke={palette.ink} /></button>
        <div style={{ flex: 1, fontFamily: ar ? fonts.ar : fonts.sans, fontWeight: 600, fontSize: 15, color: palette.ink, textAlign: 'center' }}>
          {ar ? 'إعدادات البطاقة' : 'Card controls'}
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, padding: '0 20px 24px', overflow: 'auto' }}>
        {/* Freeze hero */}
        <div style={{
          background: frozen
            ? 'linear-gradient(135deg, #1a3b66 0%, #2E7AAE 50%, #5BA3D0 100%)'
            : 'linear-gradient(135deg, #0B1B2E 0%, #142640 60%, #1E3556 100%)',
          borderRadius: 22, padding: '22px 22px 18px',
          color: palette.cream, position: 'relative', overflow: 'hidden',
          marginBottom: 18, boxShadow: '0 12px 36px rgba(11,27,46,0.22)',
        }}>
          <NileTopo width={362} height={170} color={palette.gold} opacity={frozen ? 0.18 : 0.28} lines={5} />
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 28,
              background: frozen ? 'rgba(255,255,255,0.18)' : 'rgba(201,162,74,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: frozen ? palette.cream : palette.gold,
            }}>
              {frozen ? <I.lock size={26} sw={1.8} /> : <I.unlock size={26} sw={1.8} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: ar ? fonts.ar : fonts.display,
                fontStyle: ar ? 'normal' : 'italic',
                fontSize: 22, lineHeight: 1.1, marginBottom: 4,
                letterSpacing: ar ? 0 : -0.4,
              }}>
                {frozen
                  ? (ar ? 'البطاقة مجمّدة' : 'Card is frozen')
                  : (ar ? 'البطاقة نشطة' : 'Card is active')}
              </div>
              <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: 'rgba(245,238,220,0.7)', lineHeight: 1.4 }}>
                {frozen
                  ? (ar ? 'لن تُقبل أي عملية شراء أو سحب.' : 'No purchases or withdrawals will be approved.')
                  : (ar ? 'استخدم في أي متجر يقبل VISA.' : 'Use anywhere VISA is accepted.')}
              </div>
            </div>
            <ToggleSwitch on={!frozen} />
          </div>
        </div>

        {/* Spending limits */}
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px' }}>
          {ar ? 'حدود الإنفاق' : 'SPENDING LIMITS'}
        </div>
        <MCard pad={0} style={{ marginBottom: 18 }}>
          {[
            { l: ar ? 'الحد اليومي' : 'Daily',   v: '$200',  sub: ar ? 'مستخدم $0' : '$0 used today' },
            { l: ar ? 'الحد الشهري' : 'Monthly', v: '$1,000', sub: '$283 used · 28%', prog: 0.28 },
          ].map((row, i, arr) => (
            <div key={row.l} style={{
              padding: '14px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `0.5px solid ${palette.divider}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.ink }}>{row.l}</span>
                <span style={{ fontFamily: fonts.mono, fontSize: 14, fontWeight: 600, color: palette.navy }}>{row.v}</span>
              </div>
              {row.prog != null && (
                <div style={{ height: 4, borderRadius: 2, background: palette.divider, marginTop: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${row.prog * 100}%`, height: '100%', background: palette.gold }} />
                </div>
              )}
              <div style={{ fontFamily: fonts.mono, fontSize: 11, color: palette.inkMuted, marginTop: 6 }}>{row.sub}</div>
            </div>
          ))}
        </MCard>

        {/* Toggles */}
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px' }}>
          {ar ? 'المعاملات المسموح بها' : 'TRANSACTION TYPES'}
        </div>
        <MCard pad={0} style={{ marginBottom: 18 }}>
          {[
            { l: ar ? 'مدفوعات أونلاين' : 'Online payments', sub: 'E-commerce, subscriptions', on: true },
            { l: ar ? 'الاشتراكات المتكررة' : 'Recurring subscriptions', sub: 'Netflix, Spotify, …', on: true },
            { l: ar ? 'سحب من الصراف' : 'ATM withdrawals', sub: ar ? 'غير متوفر للبطاقة الافتراضية' : 'Not available for virtual', on: false, disabled: true },
            { l: ar ? 'إشعارات الإنفاق' : 'Spend notifications', sub: ar ? 'إشعار فوري لكل عملية' : 'Push for every transaction', on: true },
          ].map((row, i, arr) => (
            <div key={row.l} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `0.5px solid ${palette.divider}`,
              opacity: row.disabled ? 0.5 : 1,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 14, fontWeight: 600, color: palette.ink }}>{row.l}</div>
                <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, color: palette.inkMuted, marginTop: 2 }}>{row.sub}</div>
              </div>
              <ToggleSwitch on={row.on} disabled={row.disabled} small />
            </div>
          ))}
        </MCard>

        {/* Allowed regions */}
        <div style={{ fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 12, fontWeight: 600, color: palette.inkMuted, letterSpacing: 0.4, marginBottom: 8, padding: '0 4px' }}>
          {ar ? 'المناطق المسموح بها' : 'ALLOWED REGIONS'}
        </div>
        <MCard pad={14}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {['Worldwide', 'North America', 'Europe', 'GCC', 'Africa'].map((r) => (
              <Pill key={r} color={palette.navy} bg="rgba(201,162,74,0.14)" style={{ fontSize: 11 }}>
                <I.check size={11} sw={2.4} stroke={palette.goldDeep} /> {r}
              </Pill>
            ))}
          </div>
          <Divider />
          <button style={{
            background: 'transparent', border: 'none', color: palette.goldDeep,
            fontFamily: ar ? fonts.ar : fonts.sans, fontSize: 13, fontWeight: 600,
            padding: '10px 0 0',
          }}>{ar ? 'إدارة الدول ←' : 'Manage countries →'}</button>
        </MCard>

        {/* Danger zone */}
        <div style={{ marginTop: 22 }}>
          <MButton variant="danger">
            {ar ? 'إلغاء البطاقة وإصدار بديلة' : 'Cancel card & re-issue'}
          </MButton>
        </div>
      </div>
    </div>
  );
}

function ToggleSwitch({ on, disabled = false, small = false }) {
  const w = small ? 44 : 52;
  const h = small ? 26 : 32;
  const thumb = small ? 22 : 28;
  return (
    <div style={{
      width: w, height: h, borderRadius: h / 2,
      background: on ? palette.gold : 'rgba(11,27,46,0.18)',
      position: 'relative', transition: 'background 0.2s',
      opacity: disabled ? 0.5 : 1,
      boxShadow: on ? 'inset 0 1px 2px rgba(0,0,0,0.1)' : 'none',
    }}>
      <div style={{
        position: 'absolute', top: (h - thumb) / 2,
        left: on ? w - thumb - (h - thumb) / 2 : (h - thumb) / 2,
        width: thumb, height: thumb, borderRadius: thumb / 2,
        background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
      }} />
    </div>
  );
}

Object.assign(window, { ScreenSend, ScreenTransactions, ScreenCardControls, ToggleSwitch });

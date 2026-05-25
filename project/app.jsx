// DarNile — main app entry. Composes the design canvas of all screens.

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "balance": 1284.50,
  "sdgRate": 2680,
  "language": "en",
  "holderName": "MOHAMED A. AHMED",
  "cardRevealed": true,
  "cardFrozen": false
}/*EDITMODE-END*/;

function App() {
  const t = useTweaks(DEFAULTS);
  const lang = t.values.language;

  // Frame helper — wraps screen content in an IOSDevice (full bleed of the artboard)
  const Phone = ({ children }) => (
    <div style={{
      width: 402, height: 874,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'transparent',
    }}>
      <IOSDevice width={402} height={874} dark={false}>{children}</IOSDevice>
    </div>
  );

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="brand"
          title="Brand"
          subtitle="The DarNile system — wordmark, palette, the card.">
          <DCArtboard id="logo" label="A · Wordmark" width={440} height={420}>
            <BrandLogoTile lang={lang} />
          </DCArtboard>
          <DCArtboard id="palette" label="B · Palette & type" width={440} height={420}>
            <PaletteTile />
          </DCArtboard>
          <DCArtboard id="card-front" label="C · Virtual card · navy" width={440} height={420}>
            <CardTile variant="dark" />
          </DCArtboard>
          <DCArtboard id="card-cream" label="D · Virtual card · cream" width={440} height={420}>
            <CardTile variant="cream" />
          </DCArtboard>
        </DCSection>

        <DCSection
          id="mobile"
          title="Mobile flow"
          subtitle={lang === 'ar' ? 'تطبيق iOS — العربية' : 'iOS · primary surface — onboarding → home → card → controls'}>
          <DCArtboard id="welcome" label="01 · Welcome" width={420} height={894}>
            <Phone><ScreenWelcome lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="kyc-id" label="02 · KYC · ID" width={420} height={894}>
            <Phone><ScreenKYCId lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="kyc-selfie" label="03 · KYC · selfie" width={420} height={894}>
            <Phone><ScreenKYCSelfie lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="home" label="04 · Wallet home" width={420} height={894}>
            <Phone><ScreenHome lang={lang} balance={t.values.balance} sdgRate={t.values.sdgRate} /></Phone>
          </DCArtboard>
          <DCArtboard id="topup" label="05 · Top-up" width={420} height={894}>
            <Phone><ScreenTopUp lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="card" label="06 · Virtual card" width={420} height={894}>
            <Phone><ScreenCard lang={lang} revealed={t.values.cardRevealed} /></Phone>
          </DCArtboard>
          <DCArtboard id="send" label="07 · Send money" width={420} height={894}>
            <Phone><ScreenSend lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="history" label="08 · Activity" width={420} height={894}>
            <Phone><ScreenTransactions lang={lang} /></Phone>
          </DCArtboard>
          <DCArtboard id="controls" label="09 · Card controls" width={420} height={894}>
            <Phone><ScreenCardControls lang={lang} frozen={t.values.cardFrozen} /></Phone>
          </DCArtboard>
        </DCSection>

        <DCSection
          id="web"
          title="Web dashboard"
          subtitle="Desktop surface — for power users and businesses.">
          <DCArtboard id="dash" label="Web · Overview" width={1280} height={820}>
            <BrowserWindow url="darnile.app/dashboard" lang={lang}>
              <WebDashboard lang={lang} balance={t.values.balance} sdgRate={t.values.sdgRate} />
            </BrowserWindow>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Language">
          <TweakRadio label="UI direction" value={t.values.language}
            options={[{ value: 'en', label: 'EN' }, { value: 'ar', label: 'AR' }]}
            onChange={(v) => t.setTweak('language', v)} />
        </TweakSection>

        <TweakSection label="Wallet">
          <TweakSlider label="Balance · USD" value={t.values.balance}
            min={0} max={25000} step={50} unit=""
            onChange={(v) => t.setTweak('balance', v)} />
          <TweakSlider label="SDG / USD rate" value={t.values.sdgRate}
            min={500} max={5000} step={20}
            onChange={(v) => t.setTweak('sdgRate', v)} />
          <TweakText label="Cardholder name" value={t.values.holderName}
            onChange={(v) => t.setTweak('holderName', v.toUpperCase())} />
        </TweakSection>

        <TweakSection label="Card">
          <TweakToggle label="Card details revealed" value={t.values.cardRevealed}
            onChange={(v) => t.setTweak('cardRevealed', v)} />
          <TweakToggle label="Freeze card" value={t.values.cardFrozen}
            onChange={(v) => t.setTweak('cardFrozen', v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

// ── Brand tiles ─────────────────────────────────────────────────────
function BrandLogoTile({ lang }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: palette.navy, position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: 28,
    }}>
      <NileTopo width={440} height={420} color={palette.gold} opacity={0.32} lines={9} />
      <div style={{ position: 'relative', zIndex: 2, fontFamily: fonts.mono, fontSize: 10, color: 'rgba(245,238,220,0.55)', letterSpacing: 0.6 }}>
        WORDMARK · ROMAN
      </div>
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
        <Wordmark size={64} color={palette.gold} lang="en" />
        <Wordmark size={48} color={palette.cream} lang="ar" />
      </div>
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'baseline', gap: 12, fontFamily: fonts.mono, fontSize: 10, color: 'rgba(245,238,220,0.5)', letterSpacing: 0.4 }}>
        <span>دار · home, house</span>
        <span style={{ opacity: 0.4 }}>×</span>
        <span>NILE · the river that joins us</span>
      </div>
    </div>
  );
}

function PaletteTile() {
  const swatches = [
    { c: palette.navyEdge, n: 'Nile night', hex: '#081320' },
    { c: palette.navy,     n: 'Deep navy',  hex: '#0B1B2E' },
    { c: palette.navy2,    n: 'Mid navy',   hex: '#142640' },
    { c: palette.gold,     n: 'Gold',       hex: '#C9A24A' },
    { c: palette.goldSoft, n: 'Gold soft',  hex: '#D9B86A' },
    { c: palette.cream,    n: 'Cream',      hex: '#F5EEDC' },
    { c: palette.paper,    n: 'Paper',      hex: '#FAF7F0' },
    { c: palette.nile,     n: 'Nile blue',  hex: '#2E7AAE' },
  ];
  return (
    <div style={{
      width: '100%', height: '100%', background: palette.paper,
      padding: 24, display: 'flex', flexDirection: 'column', gap: 18, color: palette.ink,
    }}>
      <div>
        <div style={{ fontFamily: fonts.mono, fontSize: 10, color: palette.inkMuted, letterSpacing: 0.6 }}>PALETTE</div>
        <div style={{
          marginTop: 4, fontFamily: fonts.display, fontStyle: 'italic',
          fontSize: 26, color: palette.navy, letterSpacing: -0.4,
        }}>Earth-toned fintech</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
        {swatches.map((s) => (
          <div key={s.hex} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ height: 52, borderRadius: 8, background: s.c, boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.06)' }} />
            <div style={{ fontFamily: fonts.sans, fontSize: 10, color: palette.ink, fontWeight: 600 }}>{s.n}</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 9, color: palette.inkMuted, letterSpacing: 0.4 }}>{s.hex}</div>
          </div>
        ))}
      </div>
      <div style={{ height: 1, background: palette.divider }} />
      <div>
        <div style={{ fontFamily: fonts.mono, fontSize: 10, color: palette.inkMuted, letterSpacing: 0.6, marginBottom: 8 }}>TYPE</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div style={{ fontFamily: fonts.display, fontStyle: 'italic', fontSize: 26, color: palette.navy, letterSpacing: -0.4 }}>Instrument Serif</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 9, color: palette.inkMuted }}>DISPLAY · ITALIC</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 18, color: palette.ink, fontWeight: 500 }}>Geist Regular · Semibold</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 9, color: palette.inkMuted }}>BODY · UI</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div style={{ fontFamily: fonts.mono, fontSize: 15, color: palette.ink }}>4242  1234  5678  9010</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 9, color: palette.inkMuted }}>MONO · DATA</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div style={{ fontFamily: fonts.ar, fontSize: 20, color: palette.ink, fontWeight: 500 }}>دار النيل · مالك في أمان</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 9, color: palette.inkMuted }}>AR · NASKH</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardTile({ variant }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: variant === 'dark' ? palette.navyEdge : palette.cream,
      padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      position: 'relative', overflow: 'hidden',
    }}>
      <NileTopo width={440} height={420} color={variant === 'dark' ? palette.gold : palette.goldDeep} opacity={0.12} lines={6} />
      <div style={{ position: 'relative', fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.6,
        color: variant === 'dark' ? 'rgba(245,238,220,0.55)' : palette.inkMuted }}>
        VIRTUAL CARD · {variant === 'dark' ? 'NIGHT' : 'PAPYRUS'}
      </div>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <DarNileCard width={340} height={215} variant={variant} />
      </div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 4,
        color: variant === 'dark' ? 'rgba(245,238,220,0.7)' : palette.inkSoft,
        fontFamily: fonts.sans, fontSize: 11, lineHeight: 1.5,
      }}>
        <div>· EMV chip + contactless · global acceptance</div>
        <div>· Nile-bend contour motif — the line connecting Wadi Halfa to the Sudd</div>
        <div>· One-tap reveal · single-use details available on every transaction</div>
      </div>
    </div>
  );
}

// ── Browser window — minimal Chrome look, scaled down ───────────────
function BrowserWindow({ children, url = 'darnile.app', lang = 'en' }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: '#E8E5DE', borderRadius: 12, overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      boxShadow: 'inset 0 0 0 0.5px rgba(11,27,46,0.1)',
      fontFamily: fonts.sans,
    }}>
      <div style={{
        height: 36, background: '#E8E5DE', display: 'flex', alignItems: 'center',
        padding: '0 12px', gap: 14, borderBottom: '0.5px solid rgba(11,27,46,0.08)',
      }}>
        <div style={{ display: 'flex', gap: 7 }}>
          <div style={{ width: 11, height: 11, borderRadius: 6, background: '#ED6B5E' }} />
          <div style={{ width: 11, height: 11, borderRadius: 6, background: '#F5BD4F' }} />
          <div style={{ width: 11, height: 11, borderRadius: 6, background: '#62C555' }} />
        </div>
        <div style={{ display: 'flex', gap: 6, color: 'rgba(11,27,46,0.4)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 3l-4 4 4 4" /></svg>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 3l4 4-4 4" /></svg>
        </div>
        <div style={{
          flex: 1, maxWidth: 440, height: 22, borderRadius: 11,
          background: '#fff', display: 'flex', alignItems: 'center',
          padding: '0 10px', gap: 6,
          fontSize: 11, color: 'rgba(11,27,46,0.6)',
          boxShadow: 'inset 0 0 0 0.5px rgba(11,27,46,0.08)',
        }}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke={palette.success} strokeWidth="1.5"><path d="M3 6V4a3 3 0 016 0v2" /><rect x="2" y="6" width="8" height="5" rx="1" /></svg>
          <span style={{ fontFamily: fonts.mono, fontSize: 11 }}>{url}</span>
        </div>
        <div style={{ flex: 1 }} />
      </div>
      <div style={{ flex: 1, overflow: 'hidden', background: palette.paper }}>{children}</div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

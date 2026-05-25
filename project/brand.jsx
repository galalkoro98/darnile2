// DarNile brand system — palette, type, logo, primitives, virtual card

const palette = {
  navy: '#0B1B2E',
  navy2: '#142640',
  navy3: '#1E3556',
  navyEdge: '#081320',
  gold: '#C9A24A',
  goldSoft: '#D9B86A',
  goldDeep: '#A7843A',
  cream: '#F5EEDC',
  paper: '#FAF7F0',
  paperEdge: '#EDE5CF',
  ink: '#0B1B2E',
  inkSoft: '#3A4859',
  inkMuted: '#7A8595',
  inkFaint: '#B6BCC7',
  nile: '#2E7AAE',
  success: '#3FA66A',
  danger: '#C9544A',
  warn: '#D9933A',
  divider: 'rgba(11,27,46,0.08)',
  dividerDark: 'rgba(245,238,220,0.10)',
};

const fonts = {
  display: "'Instrument Serif', 'Cormorant Garamond', Georgia, serif",
  sans: "'Geist', 'Söhne', 'Helvetica Neue', system-ui, sans-serif",
  mono: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace",
  ar: "'Noto Naskh Arabic', 'Amiri', 'Geist', serif",
};

// ── Wordmark ────────────────────────────────────────────────────────
function Wordmark({ size = 28, color = palette.gold, withFlow = true, lang = 'en' }) {
  if (lang === 'ar') {
    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1 }}>
        <span style={{
          fontFamily: fonts.ar, fontSize: size * 1.0, color, fontWeight: 500,
          letterSpacing: 0,
        }}>دار النيل</span>
        {withFlow && (
          <svg width={size * 2.4} height={size * 0.22} viewBox="0 0 100 10"
            style={{ marginTop: size * 0.1 }}>
            <path d="M 2 5 Q 22 1, 40 5 T 74 5 T 98 5" fill="none" stroke={color}
              strokeWidth="1" strokeLinecap="round" opacity="0.85" />
          </svg>
        )}
      </div>
    );
  }
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1 }}>
      <span style={{
        fontFamily: fonts.display, fontStyle: 'italic', fontSize: size, color,
        letterSpacing: -0.015 * size, fontWeight: 400,
      }}>
        Dar<span style={{ fontStyle: 'normal', fontWeight: 400 }}>Nile</span>
      </span>
      {withFlow && (
        <svg width={size * 2.5} height={size * 0.22} viewBox="0 0 100 10"
          style={{ marginTop: size * 0.08 }}>
          <path d="M 2 5 Q 18 1, 36 5 T 70 5 T 98 5" fill="none" stroke={color}
            strokeWidth="1" strokeLinecap="round" opacity="0.85" />
        </svg>
      )}
    </div>
  );
}

// ── Nile topographic motif ──────────────────────────────────────────
// A stack of meandering contour lines evoking the Nile's bends from
// the Sudd to the cataracts. Used on the card + as a backdrop element.
function NileTopo({ width, height, color = palette.gold, opacity = 0.55, lines = 7, seed = 1 }) {
  const paths = [];
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const y = height * (0.08 + t * 0.84);
    // varying meander phases by line index + seed
    const phase = (i + seed) * 0.7;
    const amp = 14 + (i % 3) * 4;
    const segs = 6;
    let d = `M -8 ${y}`;
    for (let s = 0; s < segs; s++) {
      const x1 = (width / segs) * (s + 0.5);
      const x2 = (width / segs) * (s + 1);
      const wave = Math.sin(s * 1.2 + phase) * amp;
      const wave2 = Math.cos((s + 0.5) * 1.4 + phase) * amp * 0.6;
      d += ` Q ${x1} ${y + wave}, ${x2} ${y + wave2}`;
    }
    d += ` T ${width + 10} ${y}`;
    paths.push(
      <path key={i} d={d} fill="none" stroke={color}
        strokeWidth={0.7 + (i % 2) * 0.3}
        opacity={opacity * (0.35 + t * 0.7)}
        strokeLinecap="round" />
    );
  }
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {paths}
    </svg>
  );
}

// ── Virtual card ────────────────────────────────────────────────────
function DarNileCard({
  width = 340, height = 215,
  number = '4242  1234  5678  9010',
  holder = 'MOHAMED A. AHMED',
  exp = '04/29',
  cvc = '247',
  variant = 'dark',  // 'dark' | 'cream'
  revealed = true,
  network = 'visa',  // 'visa' | 'mastercard'
  style = {},
}) {
  const isDark = variant === 'dark';
  const fg = isDark ? palette.cream : palette.navy;
  const goldFg = isDark ? palette.gold : palette.goldDeep;
  const muted = isDark ? 'rgba(245,238,220,0.55)' : 'rgba(11,27,46,0.55)';
  const mask = (s) => revealed ? s : s.replace(/\d(?=\d{4})/g, '•');
  return (
    <div style={{
      width, height, borderRadius: width * 0.055,
      background: isDark
        ? 'linear-gradient(135deg, #081320 0%, #0B1B2E 38%, #142640 72%, #1E3556 100%)'
        : 'linear-gradient(135deg, #FAF7F0 0%, #F5EEDC 50%, #EDE5CF 100%)',
      position: 'relative', overflow: 'hidden',
      boxShadow: isDark
        ? '0 18px 50px rgba(8,19,32,0.45), 0 2px 6px rgba(0,0,0,0.25), inset 0 0 0 0.5px rgba(245,238,220,0.06)'
        : '0 18px 50px rgba(167,132,58,0.18), 0 2px 6px rgba(0,0,0,0.08), inset 0 0 0 0.5px rgba(167,132,58,0.12)',
      color: fg,
      padding: width * 0.055,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      fontFamily: fonts.sans,
      ...style,
    }}>
      {/* subtle radial sheen */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: isDark
          ? 'radial-gradient(140% 80% at 0% 0%, rgba(201,162,74,0.18) 0%, transparent 55%)'
          : 'radial-gradient(140% 80% at 0% 0%, rgba(255,255,255,0.6) 0%, transparent 50%)',
      }} />
      <NileTopo width={width} height={height} color={goldFg}
        opacity={isDark ? 0.45 : 0.32} lines={8} />

      {/* top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
        <Wordmark size={width * 0.062} color={goldFg} withFlow={false} />
        <div style={{ display: 'flex', alignItems: 'center', gap: width * 0.025 }}>
          {/* EMV chip */}
          <div style={{
            width: width * 0.105, height: width * 0.08, borderRadius: 4,
            background: 'linear-gradient(135deg, #E0C480 0%, #B8923D 50%, #8A6A2A 100%)',
            position: 'relative',
            boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.3)',
          }}>
            <div style={{
              position: 'absolute', inset: '20% 15%',
              borderTop: '0.5px solid rgba(0,0,0,0.4)',
              borderBottom: '0.5px solid rgba(0,0,0,0.4)',
            }} />
            <div style={{
              position: 'absolute', top: '15%', bottom: '15%', left: '45%', right: '45%',
              background: 'rgba(0,0,0,0.25)',
            }} />
          </div>
          {/* contactless */}
          <svg width={width * 0.052} height={width * 0.052} viewBox="0 0 16 16" fill="none" stroke={fg} strokeWidth="1.2" style={{ opacity: 0.85 }}>
            <path d="M5.5 4 Q8.5 8 5.5 12" />
            <path d="M8 3 Q11.5 8 8 13" opacity="0.7" />
            <path d="M10.5 2 Q15 8 10.5 14" opacity="0.45" />
          </svg>
        </div>
      </div>

      {/* card number */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: width * 0.054,
          letterSpacing: width * 0.004, fontWeight: 500,
        }}>{mask(number)}</div>
      </div>

      {/* bottom row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 2, gap: 12 }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: width * 0.024, color: muted, letterSpacing: 1.4, marginBottom: 3, fontWeight: 500 }}>CARDHOLDER</div>
          <div style={{ fontFamily: fonts.mono, fontSize: width * 0.034, letterSpacing: 0.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{holder}</div>
        </div>
        <div>
          <div style={{ fontSize: width * 0.024, color: muted, letterSpacing: 1.4, marginBottom: 3, fontWeight: 500 }}>EXP</div>
          <div style={{ fontFamily: fonts.mono, fontSize: width * 0.034, letterSpacing: 0.5 }}>{revealed ? exp : '••/••'}</div>
        </div>
        <div>
          <div style={{ fontSize: width * 0.024, color: muted, letterSpacing: 1.4, marginBottom: 3, fontWeight: 500 }}>CVC</div>
          <div style={{ fontFamily: fonts.mono, fontSize: width * 0.034, letterSpacing: 0.5 }}>{revealed ? cvc : '•••'}</div>
        </div>
        <NetworkMark kind={network} fg={fg} width={width * 0.16} />
      </div>
    </div>
  );
}

// Generic payment-network mark (text-only — not the real logo).
function NetworkMark({ kind, fg, width = 56 }) {
  if (kind === 'mastercard') {
    return (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ width: width * 0.4, height: width * 0.4, borderRadius: '50%', background: fg, opacity: 0.85 }} />
        <div style={{ width: width * 0.4, height: width * 0.4, borderRadius: '50%', background: fg, opacity: 0.45, marginLeft: -width * 0.13 }} />
      </div>
    );
  }
  return (
    <div style={{
      fontFamily: fonts.display, fontStyle: 'italic', fontWeight: 400,
      fontSize: width * 0.42, color: fg, letterSpacing: -width * 0.012,
      lineHeight: 1,
    }}>Nile<span style={{ color: fg, opacity: 0.6 }}>·</span>Pay</div>
  );
}

// ── Tiny icon set (stroked) ─────────────────────────────────────────
const Icon = ({ d, size = 20, stroke = 'currentColor', sw = 1.6, fill = 'none', viewBox = '0 0 24 24', children }) => (
  <svg width={size} height={size} viewBox={viewBox} fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);

const I = {
  plus:    (p) => <Icon {...p} d="M12 5v14M5 12h14" />,
  arrow:   (p) => <Icon {...p} d="M5 12h14M13 6l6 6-6 6" />,
  send:    (p) => <Icon {...p} d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  card:    (p) => <Icon {...p}><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20" /></Icon>,
  topup:   (p) => <Icon {...p} d="M12 19V5M5 12l7-7 7 7" />,
  lock:    (p) => <Icon {...p}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></Icon>,
  unlock:  (p) => <Icon {...p}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 017.5-2" /></Icon>,
  eye:     (p) => <Icon {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></Icon>,
  eyeOff:  (p) => <Icon {...p} d="M2 2l20 20M9.5 5.1A10.8 10.8 0 0112 5c7 0 11 7 11 7a17.6 17.6 0 01-4 4.5M6.5 6.5C3 8.7 1 12 1 12s4 8 11 8a10.8 10.8 0 005.1-1.2M9.9 9.9a3 3 0 004.2 4.2" />,
  copy:    (p) => <Icon {...p}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></Icon>,
  bell:    (p) => <Icon {...p} d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0" />,
  user:    (p) => <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></Icon>,
  search:  (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></Icon>,
  home:    (p) => <Icon {...p} d="M3 11l9-8 9 8M5 9v11h14V9" />,
  history: (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>,
  settings: (p) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></Icon>,
  check:   (p) => <Icon {...p} d="M5 13l4 4L19 7" />,
  x:       (p) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />,
  shield:  (p) => <Icon {...p} d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />,
  globe:   (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></Icon>,
  qr:      (p) => <Icon {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3M21 14v0M14 17v4M17 21h4v-4" /></Icon>,
  flag:    (p) => <Icon {...p} d="M4 21V4a1 1 0 011-1h13l-3 5 3 5H5" />,
  camera:  (p) => <Icon {...p}><path d="M3 7h3l2-3h8l2 3h3a1 1 0 011 1v11a1 1 0 01-1 1H3a1 1 0 01-1-1V8a1 1 0 011-1z" /><circle cx="12" cy="13" r="4" /></Icon>,
  id:      (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="12" r="2.5" /><path d="M14 10h4M14 14h4M5 17c1-2 3-2 4-2s3 0 4 2" /></Icon>,
  bolt:    (p) => <Icon {...p} d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />,
  swap:    (p) => <Icon {...p} d="M7 4l-4 4 4 4M3 8h12M17 12l4 4-4 4M21 16H9" />,
};

// ── Reusable bits ───────────────────────────────────────────────────
function Pill({ children, color = palette.gold, bg = 'rgba(201,162,74,0.12)', style = {} }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 9px', borderRadius: 999,
      background: bg, color, fontSize: 11, fontWeight: 600,
      letterSpacing: 0.2, lineHeight: 1.4,
      fontFamily: fonts.sans,
      ...style,
    }}>{children}</span>
  );
}

function Divider({ dark = false, style = {} }) {
  return <div style={{ height: 1, background: dark ? palette.dividerDark : palette.divider, ...style }} />;
}

Object.assign(window, {
  palette, fonts, Wordmark, NileTopo, DarNileCard, NetworkMark, I, Icon, Pill, Divider,
});

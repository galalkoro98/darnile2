export const colors = {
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
  inkSoft: '#3A4859',
  inkMuted: '#7A8595',
  inkFaint: '#B6BCC7',
  nile: '#2E7AAE',
  success: '#3FA66A',
  danger: '#C9544A',
  warn: '#D9933A',
} as const

export const fonts = {
  display: 'InstrumentSerif_400Regular',
  displayItalic: 'InstrumentSerif_400Regular_Italic',
  sans: 'Geist',
  mono: 'GeistMono',
  ar: 'NotoNaskhArabic_400Regular',
} as const

export type Colors = typeof colors
export type Fonts = typeof fonts

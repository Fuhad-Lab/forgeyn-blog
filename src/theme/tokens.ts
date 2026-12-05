// THE THREE-COLOR LAW (owner mandate 2026-10-16) — the arcforge token
// bridge, expressed as plain TypeScript for the MUI theme. White canvas,
// neutral greys for recessed fills, the #E5E7EB hairline family, ink
// #191C20/#44474E, Google Blue #1A73E8. Dark follows THE ONE-SHADE LAW:
// the warm charcoal #161514 canvas (never #000000), #1E1F20 surfaces,
// ink #E3E3E3, desaturated blue #8AB4F8.
export const light = {
  canvas: '#FFFFFF',
  paper: '#FFFFFF',
  paperSoft: '#F8F9FA',
  recessed: '#F1F3F4',
  recessedDeep: '#E8EAED',
  hairline: '#E5E7EB',
  hairlineSoft: '#EEF0F2',
  hairlineStrong: '#D1D5DB',
  ink: '#191C20',
  inkSoft: '#44474E',
  blue: '#1A73E8',
  blueHover: '#1765CC',
  blueContainer: '#D3E3FD',
  onBlueContainer: '#041E49',
} as const;

export const dark = {
  canvas: '#161514',
  paper: '#1E1F20',
  paperSoft: '#1A1B1C',
  recessed: '#232426',
  recessedDeep: '#2A2B2D',
  hairline: '#2C2A27',
  hairlineSoft: '#232120',
  hairlineStrong: '#3A3835',
  ink: '#E3E3E3',
  inkSoft: '#9BA0A6',
  blue: '#8AB4F8',
  blueHover: '#A8C7FA',
  blueContainer: '#283C54',
  onBlueContainer: '#D3E3FD',
} as const;

// Google's milky elevation recipes (arcforge --m3-elevation-*).
export const milkyElevation = [
  'none',
  '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.03)',
  '0 2px 6px 0 rgba(0,0,0,0.06), 0 2px 4px 0 rgba(0,0,0,0.04)',
  '0 4px 12px 0 rgba(0,0,0,0.07), 0 2px 6px 0 rgba(0,0,0,0.05)',
  '0 6px 16px 0 rgba(0,0,0,0.08), 0 2px 8px 0 rgba(0,0,0,0.05)',
];

// The shape law: cards 8px, large surfaces 12px, actions 4px, pills 999.
export const shape = {
  card: 8,
  large: 12,
  action: 4,
  pill: 999,
} as const;

export const PROJECT_MOTION = {
  sap: { base: '#0065DB', hover: '#004595' },
  nokia: { base: '#005AFF', hover: '#0039B9' },
  nima: { base: '#1A1712', hover: '#0E0C08' },
  sg: { base: '#A6192E', hover: '#7A1222' },
  simplii: { base: '#DD55A6', hover: '#B14485' },
  ssfb: { base: '#009F3A', hover: '#007F2E' },
} as const;

export type ProjectKey = keyof typeof PROJECT_MOTION;

export const MOTION = {
  enter: 440,
  leave: 360,
  introScrollBounce: 620,
  enterEase: 'cubic-bezier(.22,.68,0,1)',
  leaveEase: 'cubic-bezier(.22,1,.36,1)',
} as const;

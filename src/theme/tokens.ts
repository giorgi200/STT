import { Platform } from 'react-native';

export const colors = {
  background: '#FFFFFF',
  historyBackground: '#F2F2F2',
  surface: '#FBFBFB',
  card: '#FFFFFF',
  primary: '#2F8EEA',
  primaryStrong: '#1F78D6',
  primarySoft: '#DCEEFF',
  primaryWash: '#ECF5FF',
  primaryBorder: '#2B8BE8',
  text: '#161616',
  textSecondary: '#6D6D6D',
  textMuted: '#9E9E9E',
  border: '#D6D6D6',
  borderStrong: '#BFC6CE',
  hairline: '#E7E7E7',
  backdrop: 'rgba(30, 36, 44, 0.34)',
  danger: '#FF5C61',
  youtube: '#FF1010',
  badge: '#58D39B',
  avatar: '#F2E564',
  scrollbarTrack: '#ECECEC',
  scrollbarThumb: '#2F8EEA',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 26,
  sheet: 34,
  pill: 999,
} as const;

export const typography = {
  title: {
    fontSize: 17,
    fontWeight: '700' as const,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  bodyStrong: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
  micro: {
    fontSize: 11,
    fontWeight: '500' as const,
    lineHeight: 14,
  },
} as const;

export const shadows = {
  floating: Platform.select({
    ios: {
      shadowColor: '#133761',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.12,
      shadowRadius: 22,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
  subtle: Platform.select({
    ios: {
      shadowColor: '#0A2B4A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
} as const;

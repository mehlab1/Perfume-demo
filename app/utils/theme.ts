// Theme configuration constants

export const colors = {
  white: '#ffffff',
  black: '#000000',
  red: {
    50: '#fee2e2',
    100: '#fecaca',
    200: '#fca5a5',
    300: '#f87171',
    400: '#ef4444',
    500: '#ff0000', // Primary red
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
} as const;

// Animation durations
export const durations = {
  fast: 0.3,
  normal: 0.6,
  slow: 1,
  slower: 1.5,
} as const;

// Easing functions
export const easings = {
  easeOut: [0.22, 1, 0.36, 1],
  easeIn: [0.83, 0, 0.17, 1],
  easeInOut: [0.65, 0, 0.35, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
} as const;

// Breakpoints (matching Tailwind)
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

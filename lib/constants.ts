// Design System Constants
export const DESIGN = {
  // Animation Durations (in seconds)
  ANIMATION: {
    FAST: 0.2,
    NORMAL: 0.3,
    SLOW: 0.5,
    ENTRANCE: 0.6,
  },

  // Spacing Scale (in pixels)
  SPACING: {
    XS: 4,
    SM: 8,
    MD: 12,
    LG: 16,
    XL: 24,
    '2XL': 32,
    '3XL': 48,
    '4XL': 64,
  },

  // Border Radius (in pixels)
  RADIUS: {
    SM: 8,
    MD: 12,
    LG: 16,
    XL: 20,
    '2XL': 24,
    FULL: 9999,
  },

  // Shadow Elevations
  SHADOW: {
    NONE: 'none',
    SM: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    MD: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    LG: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    XL: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2XL': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },

  // Breakpoints
  BREAKPOINT: {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    '2XL': 1536,
  },
} as const;

// Product-related constants
export const PRODUCT = {
  GRID: {
    COLUMNS: {
      MOBILE: 1,
      TABLET: 2,
      DESKTOP: 3,
      WIDE: 4,
    },
    GAP: 24,
  },
  ITEMS_PER_PAGE: 12,
  IMAGE_ASPECT_RATIO: 1,
} as const;

// Animation variants for Framer Motion
export const ANIMATION_VARIANTS = {
  // Fade
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  // Slide from left
  slideInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },

  // Slide from right
  slideInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },

  // Slide from bottom
  slideInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },

  // Slide from top
  slideInDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },

  // Scale in
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },

  // Stagger container
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },

  // Stagger item
  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
} as const;

// Animation transition config
export const TRANSITION = {
  DEFAULT: {
    duration: 0.3,
    ease: 'easeInOut',
  },
  FAST: {
    duration: 0.2,
    ease: 'easeInOut',
  },
  SLOW: {
    duration: 0.5,
    ease: 'easeInOut',
  },
  BOUNCE: {
    type: 'spring',
    stiffness: 400,
    damping: 40,
  },
  SMOOTH: {
    type: 'tween',
    duration: 0.4,
    ease: [0.25, 0.46, 0.45, 0.94],
  },
} as const;

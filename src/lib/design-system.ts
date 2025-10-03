/**
 * Design System Configuration
 * Centralized spacing, typography, and layout constants
 */

// Spacing Scale (based on Tailwind's spacing system)
// Using a consistent 4px base unit for predictable spacing
export const spacing = {
  // Core spacing values
  0: '0',
  0.5: '0.125rem', // 2px
  1: '0.25rem',    // 4px
  1.5: '0.375rem', // 6px
  2: '0.5rem',     // 8px
  2.5: '0.625rem', // 10px
  3: '0.75rem',    // 12px
  3.5: '0.875rem', // 14px
  4: '1rem',       // 16px
  5: '1.25rem',    // 20px
  6: '1.5rem',     // 24px
  7: '1.75rem',    // 28px
  8: '2rem',       // 32px
  9: '2.25rem',    // 36px
  10: '2.5rem',    // 40px
  11: '2.75rem',   // 44px
  12: '3rem',      // 48px
  14: '3.5rem',    // 56px
  16: '4rem',      // 64px
  20: '5rem',      // 80px
  24: '6rem',      // 96px
} as const;

// Responsive Typography Scale
export const typography = {
  // Display headings
  display: {
    xs: 'text-2xl sm:text-3xl lg:text-4xl',
    sm: 'text-3xl sm:text-4xl lg:text-5xl',
    md: 'text-4xl sm:text-5xl lg:text-6xl',
    lg: 'text-5xl sm:text-6xl lg:text-7xl',
  },
  // Standard headings
  heading: {
    h1: 'text-2xl sm:text-3xl lg:text-4xl font-bold',
    h2: 'text-xl sm:text-2xl lg:text-3xl font-semibold',
    h3: 'text-lg sm:text-xl lg:text-2xl font-semibold',
    h4: 'text-base sm:text-lg lg:text-xl font-medium',
    h5: 'text-sm sm:text-base lg:text-lg font-medium',
    h6: 'text-sm sm:text-base font-medium',
  },
  // Body text
  body: {
    lg: 'text-base sm:text-lg',
    base: 'text-sm sm:text-base',
    sm: 'text-xs sm:text-sm',
    xs: 'text-xs',
  },
  // Utility text
  label: 'text-xs sm:text-sm font-medium',
  caption: 'text-xs text-muted-foreground',
  overline: 'text-xs uppercase tracking-wider font-semibold',
} as const;

// Card Layout Configurations
export const cardLayouts = {
  // Padding scales for different card sizes
  padding: {
    xs: 'p-2 sm:p-3',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-5 lg:p-6',
    lg: 'p-5 sm:p-6 lg:p-8',
    xl: 'p-6 sm:p-8 lg:p-10',
  },
  // Header padding (typically less than body)
  headerPadding: {
    xs: 'px-2 py-1.5 sm:px-3 sm:py-2',
    sm: 'px-3 py-2 sm:px-4 sm:py-3',
    md: 'px-4 py-3 sm:px-5 sm:py-4',
    lg: 'px-5 py-4 sm:px-6 sm:py-5',
    xl: 'px-6 py-5 sm:px-8 sm:py-6',
  },
  // Content padding (no top padding when used with header)
  contentPadding: {
    xs: 'px-2 pb-2 sm:px-3 sm:pb-3',
    sm: 'px-3 pb-3 sm:px-4 sm:pb-4',
    md: 'px-4 pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6',
    lg: 'px-5 pb-5 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8',
    xl: 'px-6 pb-6 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10',
  },
  // Gap between elements
  gap: {
    xs: 'gap-1 sm:gap-1.5',
    sm: 'gap-2 sm:gap-2.5',
    md: 'gap-3 sm:gap-4',
    lg: 'gap-4 sm:gap-5',
    xl: 'gap-5 sm:gap-6',
  },
  // Stack spacing (vertical spacing between sections)
  stack: {
    xs: 'space-y-1 sm:space-y-1.5',
    sm: 'space-y-2 sm:space-y-2.5',
    md: 'space-y-3 sm:space-y-4',
    lg: 'space-y-4 sm:space-y-5',
    xl: 'space-y-5 sm:space-y-6',
  },
} as const;

// Breakpoint-aware spacing utilities
export const responsiveSpacing = {
  // Margin utilities
  margin: {
    xs: 'm-1 sm:m-2',
    sm: 'm-2 sm:m-3',
    md: 'm-3 sm:m-4 lg:m-5',
    lg: 'm-4 sm:m-5 lg:m-6',
    xl: 'm-5 sm:m-6 lg:m-8',
  },
  // Padding utilities
  padding: {
    xs: 'p-1 sm:p-2',
    sm: 'p-2 sm:p-3',
    md: 'p-3 sm:p-4 lg:p-5',
    lg: 'p-4 sm:p-5 lg:p-6',
    xl: 'p-5 sm:p-6 lg:p-8',
  },
} as const;

// Component-specific spacing presets
export const componentSpacing = {
  button: {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  },
  input: {
    sm: 'h-8 px-2 py-1 text-sm',
    md: 'h-10 px-3 py-2 text-base',
    lg: 'h-12 px-4 py-3 text-lg',
  },
  icon: {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
    xl: 'h-8 w-8',
  },
} as const;

// Responsive grid configurations
export const grid = {
  cols: {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  },
  gap: {
    xs: 'gap-2',
    sm: 'gap-3 sm:gap-4',
    md: 'gap-4 sm:gap-5 lg:gap-6',
    lg: 'gap-5 sm:gap-6 lg:gap-8',
    xl: 'gap-6 sm:gap-8 lg:gap-10',
  },
} as const;

// Animation durations for consistency
export const animation = {
  duration: {
    instant: '0ms',
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  easing: {
    linear: 'linear',
    in: 'ease-in',
    out: 'ease-out',
    inOut: 'ease-in-out',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const;

// Z-index scale for layering
export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  popover: 50,
  tooltip: 60,
  toast: 70,
  max: 9999,
} as const;

// Export helper function to apply consistent spacing
export function applySpacing(value: keyof typeof spacing): string {
  return spacing[value];
}

// Export helper to combine multiple design tokens
export function designTokens(...tokens: string[]): string {
  return tokens.filter(Boolean).join(' ');
}
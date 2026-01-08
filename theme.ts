// ═══════════════════════════════════════════════════════════════
// THEME - Cambridge Muslim College-inspired Design System
// ═══════════════════════════════════════════════════════════════

import { Platform } from 'react-native';

// CMC Color Palette - Professional academic with Islamic warmth
export const colors = {
    // Primary palette - Deep teal/green (CMC's signature color)
    primary: '#1B4D4C',           // Deep teal
    primaryLight: '#2D6B69',      // Lighter teal
    primaryDark: '#0E3232',       // Darker teal

    // Accent - Warm gold/amber (academic elegance)
    accent: '#C9A227',            // Cambridge gold
    accentLight: '#E5C158',
    accentDark: '#A88B1F',

    // Background - Warm ivory/cream (manuscript feel)
    background: '#F8F5F0',        // Warm ivory
    backgroundDark: '#1B4D4C',    // Dark mode
    surface: '#FFFFFF',           // Cards
    surfaceDark: '#2D6B69',

    // Text
    text: '#1E2A2A',              // Dark teal-gray
    textSecondary: '#5A6B6B',     // Muted teal-gray
    textLight: '#F8F5F0',         // Ivory for dark backgrounds

    // Semantic
    success: '#2E7D32',
    warning: '#F9A825',
    error: '#C62828',
    info: '#1565C0',

    // Borders
    border: 'rgba(27, 77, 76, 0.2)',
    borderLight: 'rgba(27, 77, 76, 0.1)',
};

export const typography = {
    // Font families - Academic and elegant
    serif: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    sansSerif: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    arabic: Platform.OS === 'ios' ? 'Geeza Pro' : 'serif',

    // Font sizes
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,

    // Font weights
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
};

export const borderRadius = {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
};

export const shadows = {
    sm: {
        shadowColor: '#1B4D4C',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: '#1B4D4C',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    lg: {
        shadowColor: '#1B4D4C',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
};

// ═══════════════════════════════════════════════════════════════
// THEMES - Cambridge Muslim College-inspired Theme Collection
// ═══════════════════════════════════════════════════════════════

export interface Theme {
    name: string;
    arabicName: string;
    colors: {
        primary: string;
        primaryLight: string;
        primaryDark: string;
        accent: string;
        accentLight: string;
        accentDark: string;
        background: string;
        backgroundDark: string;
        surface: string;
        surfaceDark: string;
        text: string;
        textSecondary: string;
        textLight: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        border: string;
        borderLight: string;
    };
}

export type ThemeType = 'cambridge' | 'scholarly' | 'ottoman' | 'midnight';

// Cambridge Muslim College - Deep teal with gold accents
const cambridgeTheme: Theme = {
    name: 'Cambridge Classic',
    arabicName: 'كامبريدج الكلاسيكي',
    colors: {
        primary: '#1B4D4C',
        primaryLight: '#2D6B69',
        primaryDark: '#0E3232',
        accent: '#C9A227',
        accentLight: '#E5C158',
        accentDark: '#A88B1F',
        background: '#F8F5F0',
        backgroundDark: '#1B4D4C',
        surface: '#FFFFFF',
        surfaceDark: '#2D6B69',
        text: '#1E2A2A',
        textSecondary: '#5A6B6B',
        textLight: '#F8F5F0',
        success: '#2E7D32',
        warning: '#F9A825',
        error: '#C62828',
        info: '#1565C0',
        border: 'rgba(27, 77, 76, 0.2)',
        borderLight: 'rgba(27, 77, 76, 0.1)',
    },
};

// Scholarly - Deep brown with cream (manuscript-inspired)
const scholarlyTheme: Theme = {
    name: 'Scholarly Manuscript',
    arabicName: 'مخطوطة علمية',
    colors: {
        primary: '#3D2914',
        primaryLight: '#5A3F21',
        primaryDark: '#241807',
        accent: '#8B4513',
        accentLight: '#A0522D',
        accentDark: '#6B360F',
        background: '#FDF8F0',
        backgroundDark: '#3D2914',
        surface: '#FFFEF8',
        surfaceDark: '#5A3F21',
        text: '#2D1810',
        textSecondary: '#6B5344',
        textLight: '#FDF8F0',
        success: '#2E7D32',
        warning: '#E65100',
        error: '#B71C1C',
        info: '#0D47A1',
        border: 'rgba(61, 41, 20, 0.2)',
        borderLight: 'rgba(61, 41, 20, 0.1)',
    },
};

// Ottoman - Rich burgundy with turquoise accents
const ottomanTheme: Theme = {
    name: 'Ottoman Heritage',
    arabicName: 'التراث العثماني',
    colors: {
        primary: '#4A1942',
        primaryLight: '#6B2960',
        primaryDark: '#2D0F28',
        accent: '#00796B',
        accentLight: '#26A69A',
        accentDark: '#004D40',
        background: '#FAF5F8',
        backgroundDark: '#4A1942',
        surface: '#FFFFFF',
        surfaceDark: '#6B2960',
        text: '#2D1810',
        textSecondary: '#6B5344',
        textLight: '#FAF5F8',
        success: '#2E7D32',
        warning: '#F57C00',
        error: '#C62828',
        info: '#1565C0',
        border: 'rgba(74, 25, 66, 0.2)',
        borderLight: 'rgba(74, 25, 66, 0.1)',
    },
};

// Midnight Scholar - Dark mode with emerald accents
const midnightTheme: Theme = {
    name: 'Midnight Scholar',
    arabicName: 'عالم الليل',
    colors: {
        primary: '#0D1B20',
        primaryLight: '#1A2F38',
        primaryDark: '#060E11',
        accent: '#10B981',
        accentLight: '#34D399',
        accentDark: '#059669',
        background: '#111827',
        backgroundDark: '#0D1B20',
        surface: '#1F2937',
        surfaceDark: '#1A2F38',
        text: '#F3F4F6',
        textSecondary: '#9CA3AF',
        textLight: '#F3F4F6',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
        border: 'rgba(16, 185, 129, 0.2)',
        borderLight: 'rgba(16, 185, 129, 0.1)',
    },
};

export const themes: Record<ThemeType, Theme> = {
    cambridge: cambridgeTheme,
    scholarly: scholarlyTheme,
    ottoman: ottomanTheme,
    midnight: midnightTheme,
};

export const defaultTheme = cambridgeTheme;

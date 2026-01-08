// ═══════════════════════════════════════════════════════════════
// ISLAMIC GEOMETRIC PATTERNS - SVG COMPONENTS
// Traditional patterns from Islamic art and architecture
// ═══════════════════════════════════════════════════════════════

import React from 'react';
import Svg, { Path, Circle, Polygon, G } from 'react-native-svg';

interface PatternProps {
    size?: number;
    color?: string;
}

// 8-Pointed Star (Rub el Hizb) - Common in Islamic art
export const Star8Pattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z"
                fill={color}
                opacity={0.9}
            />
            <Circle cx="50" cy="50" r="15" fill={color} opacity={0.3} />
        </G>
    </Svg>
);

// Arabesque Pattern - Flowing geometric design
export const ArabesquePattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path
            d="M50 10 Q70 30 50 50 Q30 70 50 90 Q70 70 50 50 Q30 30 50 10"
            fill="none"
            stroke={color}
            strokeWidth="3"
            opacity={0.8}
        />
        <Path
            d="M10 50 Q30 70 50 50 Q70 30 90 50 Q70 70 50 50 Q30 30 10 50"
            fill="none"
            stroke={color}
            strokeWidth="3"
            opacity={0.8}
        />
    </Svg>
);

// Hexagonal Pattern - Honeycomb Islamic tile
export const HexagonPattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <Polygon
            points="50,10 90,30 90,70 50,90 10,70 10,30"
            fill="none"
            stroke={color}
            strokeWidth="3"
            opacity={0.8}
        />
        <Polygon
            points="50,25 75,38 75,62 50,75 25,62 25,38"
            fill={color}
            opacity={0.3}
        />
    </Svg>
);

// Girih Pattern - Interlocking star tiles
export const GirihPattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M50 20 L70 40 L70 60 L50 80 L30 60 L30 40 Z"
                fill="none"
                stroke={color}
                strokeWidth="2"
                opacity={0.8}
            />
            <Path
                d="M50 35 L62 45 L62 55 L50 65 L38 55 L38 45 Z"
                fill={color}
                opacity={0.4}
            />
            <Circle cx="50" cy="50" r="8" fill={color} opacity={0.6} />
        </G>
    </Svg>
);

// Moroccan Zellige - Colorful mosaic pattern
export const ZelligePattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M20 50 L50 20 L80 50 L50 80 Z"
                fill={color}
                opacity={0.5}
            />
            <Path
                d="M35 50 L50 35 L65 50 L50 65 Z"
                fill={color}
                opacity={0.8}
            />
        </G>
    </Svg>
);

// Quran/Book Pattern
export const BookPattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M25 20 L75 20 L75 80 L25 80 Z"
                fill="none"
                stroke={color}
                strokeWidth="3"
            />
            <Path d="M35 35 L65 35" stroke={color} strokeWidth="2" opacity={0.6} />
            <Path d="M35 45 L65 45" stroke={color} strokeWidth="2" opacity={0.6} />
            <Path d="M35 55 L65 55" stroke={color} strokeWidth="2" opacity={0.6} />
        </G>
    </Svg>
);

// Scroll/Hadith Pattern
export const ScrollPattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M20 30 Q50 20 80 30 L80 70 Q50 80 20 70 Z"
                fill="none"
                stroke={color}
                strokeWidth="3"
            />
            <Path d="M30 45 L70 45" stroke={color} strokeWidth="2" opacity={0.5} />
            <Path d="M30 55 L70 55" stroke={color} strokeWidth="2" opacity={0.5} />
        </G>
    </Svg>
);

// Mosque/Dome Pattern
export const MosquePattern: React.FC<PatternProps> = ({ size = 40, color = '#D4AF37' }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <G>
            <Path
                d="M50 20 Q30 30 30 50 L30 80 L70 80 L70 50 Q70 30 50 20"
                fill="none"
                stroke={color}
                strokeWidth="3"
            />
            <Circle cx="50" cy="15" r="5" fill={color} />
            <Path d="M45 70 L55 70 L55 80 L45 80 Z" fill={color} opacity={0.6} />
        </G>
    </Svg>
);

export const PatternComponents = {
    star8: Star8Pattern,
    arabesque: ArabesquePattern,
    hexagon: HexagonPattern,
    girih: GirihPattern,
    zellige: ZelligePattern,
    book: BookPattern,
    scroll: ScrollPattern,
    mosque: MosquePattern,
};

export type PatternType = keyof typeof PatternComponents;

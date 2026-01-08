// ═══════════════════════════════════════════════════════════════
// ISLAMIC DECORATIVE BACKGROUNDS & BORDERS
// Repeating patterns for use throughout the app
// ═══════════════════════════════════════════════════════════════

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G, Defs, Pattern, Rect, Polygon } from 'react-native-svg';

interface BackgroundProps {
    width?: number | string;
    height?: number | string;
    opacity?: number;
    color?: string;
}

// Repeating 8-Pointed Star Background
export const StarPatternBackground: React.FC<BackgroundProps> = ({
    width = '100%',
    height = 200,
    opacity = 0.08,
    color = '#D4AF37'
}) => (
    <View style={[styles.absoluteFill, { width, height }]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <Defs>
                <Pattern id="starPattern" patternUnits="userSpaceOnUse" width="50" height="50">
                    <Path
                        d="M25 5 L30 20 L45 20 L32 30 L38 45 L25 35 L12 45 L18 30 L5 20 L20 20 Z"
                        fill={color}
                        opacity={opacity}
                    />
                </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#starPattern)" />
        </Svg>
    </View>
);

// Geometric Arabesque Border
export const ArabesqueBorder: React.FC<{ color?: string }> = ({ color = '#D4AF37' }) => (
    <View style={styles.borderContainer}>
        <Svg width="100%" height={4} viewBox="0 0 200 4">
            <Path
                d="M0 2 Q10 0 20 2 Q30 4 40 2 Q50 0 60 2 Q70 4 80 2 Q90 0 100 2 Q110 4 120 2 Q130 0 140 2 Q150 4 160 2 Q170 0 180 2 Q190 4 200 2"
                stroke={color}
                strokeWidth={2}
                fill="none"
                opacity={0.6}
            />
        </Svg>
    </View>
);

// Corner Ornament (for cards and headers)
export const CornerOrnament: React.FC<{
    position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight',
    size?: number,
    color?: string
}> = ({ position, size = 30, color = '#D4AF37' }) => {
    const getRotation = () => {
        switch (position) {
            case 'topLeft': return '0deg';
            case 'topRight': return '90deg';
            case 'bottomRight': return '180deg';
            case 'bottomLeft': return '270deg';
        }
    };

    const getPosition = () => {
        switch (position) {
            case 'topLeft': return { top: 0, left: 0 };
            case 'topRight': return { top: 0, right: 0 };
            case 'bottomRight': return { bottom: 0, right: 0 };
            case 'bottomLeft': return { bottom: 0, left: 0 };
        }
    };

    return (
        <View style={[styles.cornerOrnament, getPosition(), { transform: [{ rotate: getRotation() }] }]}>
            <Svg width={size} height={size} viewBox="0 0 50 50">
                <G opacity={0.5}>
                    <Path
                        d="M0 0 L20 0 Q15 10 10 10 L10 20 Q0 15 0 0"
                        fill={color}
                    />
                    <Path
                        d="M25 0 L30 0 Q25 5 25 10 L25 0"
                        fill={color}
                        opacity={0.6}
                    />
                    <Path
                        d="M0 25 L0 30 Q5 25 10 25 L0 25"
                        fill={color}
                        opacity={0.6}
                    />
                </G>
            </Svg>
        </View>
    );
};

// Header Decorative Pattern
export const HeaderDecoration: React.FC<{ color?: string }> = ({ color = '#D4AF37' }) => (
    <View style={styles.headerDecoration}>
        <Svg width="100%" height={40} viewBox="0 0 400 40">
            {/* Center ornament */}
            <G transform="translate(200, 20)">
                <Path
                    d="M-15 0 L0 -12 L15 0 L0 12 Z"
                    fill={color}
                    opacity={0.8}
                />
                <Circle r={4} fill={color} opacity={0.6} />
            </G>
            {/* Left flowing arabesque */}
            <Path
                d="M180 20 Q170 15 160 20 Q150 25 140 20 Q130 15 120 20 Q110 25 100 20"
                stroke={color}
                strokeWidth={1.5}
                fill="none"
                opacity={0.4}
            />
            {/* Right flowing arabesque */}
            <Path
                d="M220 20 Q230 15 240 20 Q250 25 260 20 Q270 15 280 20 Q290 25 300 20"
                stroke={color}
                strokeWidth={1.5}
                fill="none"
                opacity={0.4}
            />
        </Svg>
    </View>
);

// Islamic tile background for sections
export const TileBackground: React.FC<BackgroundProps> = ({
    width = '100%',
    height = 100,
    opacity = 0.05,
    color = '#D4AF37'
}) => (
    <View style={[styles.absoluteFill, { width, height }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice">
            <Defs>
                <Pattern id="tilePattern" patternUnits="userSpaceOnUse" width="60" height="60">
                    <Polygon
                        points="30,5 55,20 55,40 30,55 5,40 5,20"
                        fill="none"
                        stroke={color}
                        strokeWidth={1}
                        opacity={opacity * 2}
                    />
                    <Circle cx={30} cy={30} r={8} fill={color} opacity={opacity} />
                </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#tilePattern)" />
        </Svg>
    </View>
);

// Card Decorative Frame
export const CardFrame: React.FC<{ children: React.ReactNode, color?: string }> = ({
    children,
    color = '#D4AF37'
}) => (
    <View style={styles.cardFrame}>
        <CornerOrnament position="topLeft" color={color} size={20} />
        <CornerOrnament position="topRight" color={color} size={20} />
        <CornerOrnament position="bottomLeft" color={color} size={20} />
        <CornerOrnament position="bottomRight" color={color} size={20} />
        {children}
    </View>
);

const styles = StyleSheet.create({
    absoluteFill: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    borderContainer: {
        width: '100%',
        height: 4,
        marginVertical: 8,
    },
    cornerOrnament: {
        position: 'absolute',
        zIndex: 10,
    },
    headerDecoration: {
        width: '100%',
        alignItems: 'center',
        marginTop: 8,
    },
    cardFrame: {
        position: 'relative',
        overflow: 'hidden',
    },
});

export default {
    StarPatternBackground,
    ArabesqueBorder,
    CornerOrnament,
    HeaderDecoration,
    TileBackground,
    CardFrame,
};

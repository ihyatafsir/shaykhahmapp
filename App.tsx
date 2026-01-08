import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Dimensions,
    TextInput,
    Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, typography, spacing, borderRadius } from './theme';
import { themes, Theme, ThemeType } from './themes';
import { Category, Lecture } from './types';
import { CATEGORIES } from './lectureData';
import { LECTURES } from './lectureData';
import LectureDetail from './LectureDetail';
import YouTubeSearch from './YouTubeSearch';
import { PatternComponents } from './IslamicPatterns';
import {
    StarPatternBackground,
    HeaderDecoration,
    ArabesqueBorder,
    CornerOrnament,
    TileBackground
} from './IslamicDecorations';

const { width } = Dimensions.get('window');

// Theme storage key
const THEME_KEY = 'app_theme';

export default function App() {
    // Tab state
    const [activeTab, setActiveTab] = useState<'lectures' | 'recent'>('lectures');

    // Theme state
    const [currentTheme, setCurrentTheme] = useState<ThemeType>('cambridge');
    const [showThemePicker, setShowThemePicker] = useState(false);
    const themeColors = themes[currentTheme].colors;

    // Lecture state
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Load saved theme
    useEffect(() => {
        AsyncStorage.getItem(THEME_KEY).then(saved => {
            if (saved && saved in themes) {
                setCurrentTheme(saved as ThemeType);
            }
        }).catch(() => { });
    }, []);

    // Save theme
    const handleSetTheme = (themeName: ThemeType) => {
        setCurrentTheme(themeName);
        setShowThemePicker(false);
        AsyncStorage.setItem(THEME_KEY, themeName).catch(() => { });
    };

    // Filter lectures by category and search query
    const filteredLectures = LECTURES.filter(lecture => {
        const matchesCategory = !selectedCategory || lecture.category === selectedCategory;
        const matchesSearch = !searchQuery ||
            lecture.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lecture.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Theme list for picker
    const themeList: { key: ThemeType; name: string; arabicName: string }[] = [
        { key: 'cambridge', name: 'Cambridge Classic', arabicName: 'كامبريدج الكلاسيكي' },
        { key: 'scholarly', name: 'Scholarly Manuscript', arabicName: 'مخطوطة علمية' },
        { key: 'ottoman', name: 'Ottoman Heritage', arabicName: 'التراث العثماني' },
        { key: 'midnight', name: 'Midnight Scholar', arabicName: 'عالم الليل' },
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
            <StatusBar barStyle="light-content" backgroundColor={themeColors.primary} />

            {/* Show Lectures Tab or Recent Videos Tab */}
            {activeTab === 'lectures' ? (
                <>
                    {/* Header with Islamic Pattern Background */}
                    <View style={[styles.header, { backgroundColor: themeColors.primary }]}>
                        <StarPatternBackground height={120} opacity={0.1} color={themeColors.accent} />
                        <CornerOrnament position="topLeft" size={40} color={themeColors.accent} />
                        <CornerOrnament position="topRight" size={40} color={themeColors.accent} />

                        {/* Settings Button */}
                        <TouchableOpacity
                            style={styles.settingsButton}
                            onPress={() => setShowThemePicker(true)}
                        >
                            <Text style={styles.settingsIcon}>⚙️</Text>
                        </TouchableOpacity>

                        <Text style={[styles.headerTitle, { color: themeColors.accent }]}>Shaykh Abdul Hakim Murad</Text>
                        <Text style={[styles.headerSubtitle, { color: themeColors.textLight }]}>Cambridge Muslim College</Text>
                        <HeaderDecoration color={themeColors.accent} />
                    </View>

                    {/* Search Bar */}
                    <View style={[styles.searchContainer, { backgroundColor: themeColors.surface, borderColor: themeColors.borderLight }]}>
                        <TextInput
                            style={[styles.searchInput, { color: themeColors.text }]}
                            placeholder="Search lectures..."
                            placeholderTextColor={themeColors.textSecondary}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                                <Text style={[styles.clearButtonText, { color: themeColors.textSecondary }]}>✕</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

                        {/* Decorative Border */}
                        <ArabesqueBorder color={themeColors.accent} />

                        {/* Categories */}
                        <View style={styles.section}>
                            <View style={styles.sectionTitleContainer}>
                                <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Categories</Text>
                                <View style={[styles.sectionTitleLine, { backgroundColor: themeColors.accent }]} />
                            </View>
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.categoriesScroll}
                            >
                                <TouchableOpacity
                                    style={[
                                        styles.categoryCard,
                                        { backgroundColor: themeColors.surface, borderColor: themeColors.borderLight },
                                        !selectedCategory && { borderColor: themeColors.accent, backgroundColor: themeColors.accent + '10' }
                                    ]}
                                    onPress={() => setSelectedCategory(null)}
                                >
                                    <PatternComponents.zellige size={32} color={themeColors.accent} />
                                    <Text style={[styles.categoryName, { color: themeColors.text }]}>All</Text>
                                </TouchableOpacity>


                                {CATEGORIES.map((category) => {
                                    const PatternComponent = PatternComponents[category.pattern as keyof typeof PatternComponents];
                                    return (
                                        <TouchableOpacity
                                            key={category.id}
                                            style={[
                                                styles.categoryCard,
                                                { backgroundColor: themeColors.surface, borderColor: themeColors.borderLight },
                                                selectedCategory === category.id && { borderColor: category.color, backgroundColor: category.color + '10' }
                                            ]}
                                            onPress={() => setSelectedCategory(category.id)}
                                        >
                                            <PatternComponent size={32} color={category.color} />
                                            <Text style={[styles.categoryName, { color: themeColors.text }]}>{category.name}</Text>
                                            {category.arabicName && (
                                                <Text style={[styles.categoryArabic, { color: themeColors.textSecondary }]}>{category.arabicName}</Text>
                                            )}
                                        </TouchableOpacity>
                                    );
                                })}
                            </ScrollView>
                        </View>

                        {/* Lectures */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
                                {selectedCategory
                                    ? CATEGORIES.find(c => c.id === selectedCategory)?.name
                                    : 'All Lectures'}
                            </Text>

                            {filteredLectures.map((lecture) => (
                                <TouchableOpacity
                                    key={lecture.id}
                                    style={[styles.lectureCard, { backgroundColor: themeColors.surface, borderLeftColor: themeColors.accent }]}
                                    activeOpacity={0.7}
                                    onPress={() => setSelectedLecture(lecture)}
                                >
                                    <View style={styles.lectureHeader}>
                                        <View style={[styles.lectureBadge, { backgroundColor: themeColors.accent }]}>
                                            <Text style={[styles.lectureDuration, { color: themeColors.surface }]}>{lecture.duration} min</Text>
                                        </View>
                                        <Text style={[styles.lectureDate, { color: themeColors.textSecondary }]}>
                                            {new Date(lecture.date).toLocaleDateString()}
                                        </Text>
                                    </View>

                                    <Text style={[styles.lectureTitle, { color: themeColors.text }]}>{lecture.title}</Text>
                                    <Text style={[styles.lectureDescription, { color: themeColors.textSecondary }]} numberOfLines={2}>
                                        {lecture.description}
                                    </Text>

                                    <View style={styles.lectureTags}>
                                        {lecture.tags.slice(0, 3).map((tag, index) => (
                                            <View key={index} style={[styles.tag, { backgroundColor: themeColors.borderLight }]}>
                                                <Text style={[styles.tagText, { color: themeColors.textSecondary }]}>{tag}</Text>
                                            </View>
                                        ))}
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </>
            ) : (
                <YouTubeSearch />
            )}

            {/* Bottom Tab Navigation */}
            <View style={[styles.tabBar, { backgroundColor: themeColors.surface, borderTopColor: themeColors.borderLight }]}>
                <TouchableOpacity
                    style={[styles.tabItem, activeTab === 'lectures' && styles.tabItemActive]}
                    onPress={() => setActiveTab('lectures')}
                >
                    <Text style={[styles.tabIcon, activeTab === 'lectures' && { color: themeColors.accent }]}>📚</Text>
                    <Text style={[styles.tabLabel, activeTab === 'lectures' && { color: themeColors.accent }]}>Lectures</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tabItem, activeTab === 'recent' && styles.tabItemActive]}
                    onPress={() => setActiveTab('recent')}
                >
                    <Text style={[styles.tabIcon, activeTab === 'recent' && { color: themeColors.accent }]}>🔴</Text>
                    <Text style={[styles.tabLabel, activeTab === 'recent' && { color: themeColors.accent }]}>Recent</Text>
                </TouchableOpacity>
            </View>

            {/* Lecture Detail Modal */}
            {selectedLecture && (
                <LectureDetail
                    lecture={selectedLecture}
                    visible={!!selectedLecture}
                    onClose={() => setSelectedLecture(null)}
                />
            )}

            {/* Theme Picker Modal */}
            <Modal
                visible={showThemePicker}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowThemePicker(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.themePickerContainer, { backgroundColor: themeColors.background }]}>
                        <View style={[styles.themePickerHeader, { backgroundColor: themeColors.primary }]}>
                            <TouchableOpacity onPress={() => setShowThemePicker(false)} style={styles.closeModalButton}>
                                <Text style={[styles.closeModalText, { color: themeColors.textLight }]}>✕</Text>
                            </TouchableOpacity>
                            <Text style={[styles.themePickerTitle, { color: themeColors.accent }]}>Select Theme</Text>
                            <View style={styles.closeModalButton} />
                        </View>
                        <ScrollView style={styles.themeList}>
                            {themeList.map(({ key, name, arabicName }) => (
                                <TouchableOpacity
                                    key={key}
                                    style={[
                                        styles.themeOption,
                                        {
                                            backgroundColor: themes[key].colors.surface,
                                            borderColor: currentTheme === key ? themes[key].colors.accent : themes[key].colors.borderLight,
                                            borderWidth: currentTheme === key ? 3 : 1,
                                        }
                                    ]}
                                    onPress={() => handleSetTheme(key)}
                                >
                                    <View style={styles.themePreview}>
                                        <View style={[styles.previewHeader, { backgroundColor: themes[key].colors.primary }]} />
                                        <View style={[styles.previewBody, { backgroundColor: themes[key].colors.background }]}>
                                            <View style={[styles.previewAccent, { backgroundColor: themes[key].colors.accent }]} />
                                        </View>
                                    </View>
                                    <View style={styles.themeInfo}>
                                        <Text style={[styles.themeName, { color: themes[key].colors.text }]}>{name}</Text>
                                        <Text style={[styles.themeArabic, { color: themes[key].colors.accent }]}>{arabicName}</Text>
                                    </View>
                                    {currentTheme === key && (
                                        <View style={[styles.checkmark, { backgroundColor: themes[key].colors.accent }]}>
                                            <Text style={{ color: '#fff' }}>✓</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.md,
        alignItems: 'center',
    },
    settingsButton: {
        position: 'absolute',
        top: spacing.md,
        right: spacing.md,
        zIndex: 10,
        padding: spacing.sm,
    },
    settingsIcon: {
        fontSize: 24,
    },
    headerTitle: {
        fontSize: typography['3xl'],
        fontWeight: typography.bold,
        fontFamily: typography.serif,
    },
    headerSubtitle: {
        fontSize: typography.base,
        marginTop: spacing.xs,
        letterSpacing: 1,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: spacing.md,
        marginVertical: spacing.md,
        paddingHorizontal: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    searchInput: {
        flex: 1,
        fontSize: typography.base,
        paddingVertical: spacing.sm,
    },
    clearButton: {
        padding: spacing.xs,
    },
    clearButtonText: {
        fontSize: typography.lg,
    },
    content: {
        flex: 1,
    },
    section: {
        marginVertical: spacing.lg,
    },
    sectionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: spacing.md,
        marginBottom: spacing.md,
    },
    sectionTitle: {
        fontSize: typography.xl,
        fontWeight: typography.semibold,
    },
    sectionTitleLine: {
        flex: 1,
        height: 1,
        marginLeft: spacing.md,
        opacity: 0.3,
    },
    categoriesScroll: {
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
    },
    categoryCard: {
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        alignItems: 'center',
        minWidth: 120,
        borderWidth: 2,
    },
    categoryName: {
        fontSize: typography.sm,
        fontWeight: typography.semibold,
        textAlign: 'center',
    },
    categoryArabic: {
        fontSize: typography.xs,
        marginTop: spacing.xs,
        fontFamily: typography.arabic,
    },
    lectureCard: {
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginHorizontal: spacing.md,
        marginBottom: spacing.md,
        borderLeftWidth: 4,
    },
    lectureHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    lectureBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    lectureDuration: {
        fontSize: typography.xs,
        fontWeight: typography.semibold,
    },
    lectureDate: {
        fontSize: typography.xs,
    },
    lectureTitle: {
        fontSize: typography.lg,
        fontWeight: typography.semibold,
        marginBottom: spacing.xs,
    },
    lectureDescription: {
        fontSize: typography.sm,
        lineHeight: 20,
        marginBottom: spacing.sm,
    },
    lectureTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },
    tag: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    tagText: {
        fontSize: typography.xs,
    },
    tabBar: {
        flexDirection: 'row',
        borderTopWidth: 1,
        paddingVertical: spacing.sm,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: spacing.sm,
    },
    tabItemActive: {},
    tabIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    tabLabel: {
        fontSize: typography.xs,
        fontWeight: typography.medium,
    },
    // Theme Picker Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    themePickerContainer: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '80%',
    },
    themePickerHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    closeModalButton: {
        width: 40,
        alignItems: 'center',
    },
    closeModalText: {
        fontSize: 24,
    },
    themePickerTitle: {
        flex: 1,
        fontSize: typography.lg,
        fontWeight: typography.semibold,
        textAlign: 'center',
    },
    themeList: {
        padding: spacing.md,
    },
    themeOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.md,
    },
    themePreview: {
        width: 60,
        height: 40,
        borderRadius: 8,
        overflow: 'hidden',
    },
    previewHeader: {
        height: 15,
    },
    previewBody: {
        flex: 1,
        padding: 4,
    },
    previewAccent: {
        height: 8,
        width: 20,
        borderRadius: 4,
    },
    themeInfo: {
        flex: 1,
        marginLeft: spacing.md,
    },
    themeName: {
        fontSize: typography.base,
        fontWeight: typography.semibold,
    },
    themeArabic: {
        fontSize: typography.sm,
        marginTop: 2,
    },
    checkmark: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

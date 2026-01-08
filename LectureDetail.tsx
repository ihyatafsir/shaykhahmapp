import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    Modal,
    SafeAreaView,
    Dimensions,
    ActivityIndicator,
    Platform,
    Linking,
    Share,
    Alert,
} from 'react-native';
import { WebView } from 'react-native-webview';
import YoutubeIframe from 'react-native-youtube-iframe';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, typography, spacing, borderRadius } from './theme';
import { Lecture } from './types';

const { width, height } = Dimensions.get('window');

interface LectureDetailProps {
    lecture: Lecture;
    visible: boolean;
    onClose: () => void;
}

export default function LectureDetail({ lecture, visible, onClose }: LectureDetailProps) {
    const [activeTab, setActiveTab] = useState<'video' | 'transcript' | 'notes'>('video');
    const [isBookmarked, setIsBookmarked] = useState(false);
    const webViewRef = useRef<WebView>(null);

    // Check bookmark status on load
    useEffect(() => {
        checkBookmarkStatus();
    }, [lecture.id]);

    // Cleanup WebView when modal closes to prevent stream leaks
    useEffect(() => {
        if (!visible && webViewRef.current) {
            webViewRef.current.stopLoading();
        }
    }, [visible]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (webViewRef.current) {
                webViewRef.current.stopLoading();
            }
        };
    }, []);

    const checkBookmarkStatus = async () => {
        try {
            const bookmarks = await AsyncStorage.getItem('bookmarkedLectures');
            if (bookmarks) {
                const parsed = JSON.parse(bookmarks);
                setIsBookmarked(parsed.includes(lecture.id));
            }
        } catch (e) {
            console.log('Error checking bookmark status');
        }
    };

    const handleOpenYouTube = async () => {
        if (!lecture.youtubeId) return;

        const youtubeAppUrl = `vnd.youtube://${lecture.youtubeId}`;
        const youtubeWebUrl = `https://www.youtube.com/watch?v=${lecture.youtubeId}`;

        try {
            // Try to open YouTube app first
            const canOpenApp = await Linking.canOpenURL(youtubeAppUrl);
            if (canOpenApp) {
                await Linking.openURL(youtubeAppUrl);
            } else {
                // Fall back to browser
                await Linking.openURL(youtubeWebUrl);
            }
        } catch (error) {
            // Final fallback
            await Linking.openURL(youtubeWebUrl);
        }
    };

    const handleShare = async () => {
        try {
            const youtubeUrl = lecture.youtubeId
                ? `https://www.youtube.com/watch?v=${lecture.youtubeId}`
                : '';

            await Share.share({
                title: lecture.title,
                message: `${lecture.title}\n\nShaykh Hamza Yusuf\n${lecture.description}\n\n${youtubeUrl}`,
                url: youtubeUrl,
            });
        } catch (error) {
            Alert.alert('Error', 'Could not share lecture');
        }
    };

    const handleBookmark = async () => {
        try {
            const bookmarks = await AsyncStorage.getItem('bookmarkedLectures');
            let parsed: string[] = bookmarks ? JSON.parse(bookmarks) : [];

            if (isBookmarked) {
                // Remove bookmark
                parsed = parsed.filter(id => id !== lecture.id);
                setIsBookmarked(false);
                Alert.alert('Removed', 'Lecture removed from bookmarks');
            } else {
                // Add bookmark
                parsed.push(lecture.id);
                setIsBookmarked(true);
                Alert.alert('Bookmarked', 'Lecture added to bookmarks');
            }

            await AsyncStorage.setItem('bookmarkedLectures', JSON.stringify(parsed));
        } catch (error) {
            Alert.alert('Error', 'Could not update bookmark');
        }
    };

    const handleDownload = () => {
        if (!lecture.youtubeId) {
            Alert.alert('Not Available', 'No video available for download');
            return;
        }
        // Open YouTube video page where users can use YouTube's download feature for Premium users
        Alert.alert(
            'Download',
            'Open YouTube to download with YouTube Premium, or use a third-party app.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Open YouTube', onPress: handleOpenYouTube }
            ]
        );
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            onRequestClose={onClose}
        >
            <SafeAreaView style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle} numberOfLines={1}>
                        {lecture.title}
                    </Text>
                    <View style={styles.headerSpacer} />
                </View>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {/* YouTube Player using react-native-youtube-iframe */}
                    <View style={styles.videoContainer}>
                        {lecture.youtubeId ? (
                            Platform.OS === 'web' ? (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${lecture.youtubeId}?playsinline=1&rel=0&modestbranding=1`}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    style={{ border: 'none' }}
                                />
                            ) : (
                                <YoutubeIframe
                                    height={width * 9 / 16}
                                    width={width}
                                    videoId={lecture.youtubeId}
                                    play={false}
                                    onError={(error: string) => {
                                        console.warn('YouTube error:', error);
                                        // If error occurs, offer to open in YouTube app
                                        if (error === 'video_unavailable') {
                                            Alert.alert(
                                                'Video Unavailable',
                                                'This video cannot be embedded. Would you like to watch it on YouTube?',
                                                [
                                                    { text: 'Cancel', style: 'cancel' },
                                                    { text: 'Open YouTube', onPress: handleOpenYouTube }
                                                ]
                                            );
                                        }
                                    }}
                                    webViewProps={{
                                        allowsInlineMediaPlayback: true,
                                        mediaPlaybackRequiresUserAction: false,
                                        allowsFullscreenVideo: true,
                                    }}
                                    initialPlayerParams={{
                                        preventFullScreen: false,
                                        rel: false,
                                        modestbranding: true,
                                    }}
                                />
                            )
                        ) : (
                            <View style={styles.videoPlaceholder}>
                                <Text style={styles.videoIcon}>▶</Text>
                                <Text style={styles.videoText}>No Video Available</Text>
                            </View>
                        )}
                    </View>

                    {/* Lecture Info */}
                    <View style={styles.infoSection}>
                        <Text style={styles.title}>{lecture.title}</Text>
                        {lecture.arabicTitle && (
                            <Text style={styles.arabicTitle}>{lecture.arabicTitle}</Text>
                        )}

                        <View style={styles.metaRow}>
                            <View style={styles.metaItem}>
                                <Text style={styles.metaLabel}>Duration</Text>
                                <Text style={styles.metaValue}>{lecture.duration} min</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Text style={styles.metaLabel}>Date</Text>
                                <Text style={styles.metaValue}>
                                    {new Date(lecture.date).toLocaleDateString()}
                                </Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Text style={styles.metaLabel}>Category</Text>
                                <Text style={styles.metaValue}>{lecture.category}</Text>
                            </View>
                        </View>

                        <Text style={styles.description}>{lecture.description}</Text>

                        {lecture.series && (
                            <View style={styles.seriesBadge}>
                                <Text style={styles.seriesText}>Part of: {lecture.series}</Text>
                            </View>
                        )}
                    </View>

                    {/* Tabs */}
                    <View style={styles.tabs}>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'video' && styles.tabActive]}
                            onPress={() => setActiveTab('video')}
                        >
                            <Text style={[styles.tabText, activeTab === 'video' && styles.tabTextActive]}>
                                Video
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'transcript' && styles.tabActive]}
                            onPress={() => setActiveTab('transcript')}
                        >
                            <Text style={[styles.tabText, activeTab === 'transcript' && styles.tabTextActive]}>
                                Transcript
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'notes' && styles.tabActive]}
                            onPress={() => setActiveTab('notes')}
                        >
                            <Text style={[styles.tabText, activeTab === 'notes' && styles.tabTextActive]}>
                                Notes
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Tab Content */}
                    <View style={styles.tabContent}>
                        {activeTab === 'video' && (
                            <View style={styles.tabPanel}>
                                <Text style={styles.comingSoonText}>
                                    🎥 YouTube player integration coming soon
                                </Text>
                            </View>
                        )}

                        {activeTab === 'transcript' && (
                            <View style={styles.tabPanel}>
                                {lecture.transcript ? (
                                    <Text style={styles.transcriptText}>{lecture.transcript}</Text>
                                ) : (
                                    <Text style={styles.comingSoonText}>
                                        📝 Transcript will be available soon
                                    </Text>
                                )}
                            </View>
                        )}

                        {activeTab === 'notes' && (
                            <View style={styles.tabPanel}>
                                <Text style={styles.comingSoonText}>
                                    📔 Note-taking feature coming soon
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={[styles.actionButton, isBookmarked && styles.actionButtonActive]}
                            onPress={handleBookmark}
                        >
                            <Text style={[styles.actionButtonText, isBookmarked && styles.actionButtonTextActive]}>
                                {isBookmarked ? '✓ Saved' : '🔖 Bookmark'}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={handleDownload}>
                            <Text style={styles.actionButtonText}>⬇️ Download</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                            <Text style={styles.actionButtonText}>🔗 Share</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.md,
        backgroundColor: colors.primary,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
    },
    closeButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeButtonText: {
        fontSize: 24,
        color: colors.textLight,
    },
    headerTitle: {
        flex: 1,
        fontSize: typography.lg,
        fontWeight: typography.semibold,
        color: colors.textLight,
        textAlign: 'center',
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    videoContainer: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: colors.primaryDark,
        overflow: 'hidden',
    },
    webView: {
        flex: 1,
        backgroundColor: colors.primaryDark,
    },
    videoPlaceholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    videoIcon: {
        fontSize: 48,
        color: colors.accent,
        marginBottom: spacing.md,
    },
    videoText: {
        fontSize: typography.lg,
        color: colors.textLight,
        fontWeight: typography.semibold,
    },
    videoSubtext: {
        fontSize: typography.sm,
        color: colors.textLight + '80',
        marginTop: spacing.xs,
    },
    infoSection: {
        padding: spacing.md,
    },
    title: {
        fontSize: typography['2xl'],
        fontWeight: typography.bold,
        color: colors.text,
        marginBottom: spacing.xs,
    },
    arabicTitle: {
        fontSize: typography.xl,
        color: colors.accent,
        fontFamily: typography.arabic,
        textAlign: 'right',
        marginBottom: spacing.md,
    },
    metaRow: {
        flexDirection: 'row',
        marginBottom: spacing.md,
        gap: spacing.md,
    },
    metaItem: {
        flex: 1,
    },
    metaLabel: {
        fontSize: typography.xs,
        color: colors.textSecondary,
        textTransform: 'uppercase',
        marginBottom: spacing.xs,
    },
    metaValue: {
        fontSize: typography.sm,
        fontWeight: typography.semibold,
        color: colors.text,
    },
    description: {
        fontSize: typography.base,
        color: colors.text,
        lineHeight: 24,
        marginBottom: spacing.md,
    },
    seriesBadge: {
        backgroundColor: colors.accent + '20',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
        alignSelf: 'flex-start',
    },
    seriesText: {
        fontSize: typography.sm,
        color: colors.accent,
        fontWeight: typography.semibold,
    },
    tabs: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    tab: {
        flex: 1,
        paddingVertical: spacing.md,
        alignItems: 'center',
    },
    tabActive: {
        borderBottomWidth: 2,
        borderBottomColor: colors.accent,
    },
    tabText: {
        fontSize: typography.base,
        color: colors.textSecondary,
        fontWeight: typography.medium,
    },
    tabTextActive: {
        color: colors.accent,
        fontWeight: typography.semibold,
    },
    tabContent: {
        padding: spacing.md,
        minHeight: 200,
    },
    tabPanel: {
        flex: 1,
    },
    transcriptText: {
        fontSize: typography.base,
        color: colors.text,
        lineHeight: 28,
    },
    comingSoonText: {
        fontSize: typography.base,
        color: colors.textSecondary,
        textAlign: 'center',
        paddingVertical: spacing.xl,
    },
    actions: {
        flexDirection: 'row',
        padding: spacing.md,
        gap: spacing.sm,
    },
    actionButton: {
        flex: 1,
        backgroundColor: colors.surface,
        paddingVertical: spacing.md,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    actionButtonText: {
        fontSize: typography.sm,
        color: colors.text,
        fontWeight: typography.medium,
    },
    actionButtonActive: {
        backgroundColor: colors.accent,
        borderColor: colors.accent,
    },
    actionButtonTextActive: {
        color: colors.textLight,
        fontWeight: typography.semibold,
    },
});

import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
    Dimensions,
    Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import YoutubeIframe from 'react-native-youtube-iframe';
import { colors, typography, spacing, borderRadius } from './theme';

const { width, height } = Dimensions.get('window');

interface YouTubeSearchProps {
    onVideoSelect?: (videoId: string, title: string) => void;
}

export default function YouTubeSearch({ onVideoSelect }: YouTubeSearchProps) {
    const [loading, setLoading] = useState(true);
    const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

    // YouTube search URL sorted by date (sp=CAI = sort by upload date)
    const searchUrl = 'https://m.youtube.com/results?search_query=abdul+hakim+murad&sp=CAI';

    // Handle navigation state change to detect video selection
    const handleNavigationStateChange = (navState: any) => {
        const url = navState.url;
        // Check if user clicked on a video
        if (url.includes('/watch?v=')) {
            const match = url.match(/[?&]v=([^&]+)/);
            if (match && match[1]) {
                setSelectedVideoId(match[1]);
            }
        }
    };

    // Close video player
    const handleCloseVideo = () => {
        setSelectedVideoId(null);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Recent Videos</Text>
                <Text style={styles.headerSubtitle}>Latest Shaykh Hamza Yusuf content</Text>
            </View>

            {/* Video Player Modal */}
            {selectedVideoId ? (
                <View style={styles.videoPlayerContainer}>
                    <View style={styles.videoHeader}>
                        <TouchableOpacity onPress={handleCloseVideo} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>← Back to Search</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.videoWrapper}>
                        {Platform.OS === 'web' ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1&playsinline=1`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{ border: 'none' }}
                            />
                        ) : (
                            <YoutubeIframe
                                height={width * 9 / 16}
                                width={width}
                                videoId={selectedVideoId}
                                play={true}
                                onError={(error: string) => {
                                    console.warn('YouTube error:', error);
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
                        )}
                    </View>
                </View>
            ) : (
                <>
                    {/* Loading Indicator */}
                    {loading && (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={colors.accent} />
                            <Text style={styles.loadingText}>Loading recent videos...</Text>
                        </View>
                    )}

                    {/* YouTube Search Results */}
                    <WebView
                        source={{ uri: searchUrl }}
                        style={[styles.webView, loading && styles.webViewHidden]}
                        onLoadEnd={() => setLoading(false)}
                        onNavigationStateChange={handleNavigationStateChange}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        startInLoadingState={false}
                        injectedJavaScript={`
                            // Hide YouTube header/footer for cleaner look
                            const style = document.createElement('style');
                            style.innerHTML = \`
                                #header { display: none !important; }
                                ytm-pivot-bar-renderer { display: none !important; }
                                .mobile-topbar-header { display: none !important; }
                            \`;
                            document.head.appendChild(style);
                            true;
                        `}
                    />
                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: typography.xl,
        fontWeight: typography.bold,
        color: colors.accent,
    },
    headerSubtitle: {
        fontSize: typography.sm,
        color: colors.textLight,
        marginTop: spacing.xs,
    },
    loadingContainer: {
        position: 'absolute',
        top: 100,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 10,
    },
    loadingText: {
        marginTop: spacing.sm,
        color: colors.textSecondary,
        fontSize: typography.sm,
    },
    webView: {
        flex: 1,
    },
    webViewHidden: {
        opacity: 0,
    },
    videoPlayerContainer: {
        flex: 1,
        backgroundColor: '#000',
    },
    videoHeader: {
        backgroundColor: colors.primary,
        padding: spacing.md,
    },
    closeButton: {
        padding: spacing.sm,
    },
    closeButtonText: {
        color: colors.accent,
        fontSize: typography.base,
        fontWeight: typography.semibold,
    },
    videoWrapper: {
        flex: 1,
    },
    videoPlayer: {
        flex: 1,
    },
});

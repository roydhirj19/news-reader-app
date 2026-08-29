import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    Pressable,
    ActivityIndicator,
    Image
} from 'react-native';

import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { getBookmarks, removeBookmark } from '../services/bookmarkService';



export default function BookmarksScreen() {
    const [bookmarks, setBookmarks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            async function loadBookmarks() {
                try {
                    setLoading(true);

                    const savedArticles = await getBookmarks();
                    setBookmarks(savedArticles);
                } catch (error) {
                    console.error('Error loading bookmarks:', error);
                } finally {
                    setLoading(false);
                }
            }

            loadBookmarks();
        }, [])
    );

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text style={styles.message}>Loading saved articles...</Text>
            </View>
        );
    }

    if (bookmarks.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyIcon}>🔖</Text>
                <Text style={styles.emptyTitle}>No Saved Articles</Text>
                <Text style={styles.message}>
                    Articles you save will appear here.
                </Text>
            </View>
        );
    }

    const handleRemoveBookmark = async (url: string) => {
        try {
            await removeBookmark(url);

            // Update UI immediately without waiting for navigation
            setBookmarks((currentBookmarks) =>
                currentBookmarks.filter((article) => article.url !== url)
            );
        } catch (error) {
            console.error('Error removing bookmark:', error);
        }
    };


    return (
        <ScrollView style={styles.container}>
            <View style={styles.articleList}>
                {bookmarks.map((article, index) => (
                    <View key={`${article.url}-${index}`} style={styles.card}>
                        {/* Article content - tap to open */}
                        <Pressable
                            onPress={() =>
                                router.push({
                                    pathname: '/article/[id]',
                                    params: {
                                        id: String(index),
                                        title: article.title || '',
                                        description: article.description || '',
                                        content: article.content || '',
                                        source: article.source || 'Unknown Source',
                                        url: article.url || '',
                                        imageUrl: article.imageUrl || '',

                                    },
                                })
                            }
                        >

                            {article.imageUrl ? (
                                <Image
                                    source={{ uri: article.imageUrl }}
                                    style={styles.articleImage}
                                />
                            ) : (
                                <View style={styles.imagePlaceholder}>
                                    <Text style={styles.placeholderText}>📰</Text>
                                </View>
                            )}
                            <Text style={styles.title}>{article.title}</Text>

                            <Text style={styles.description}>
                                {article.description || 'No description available.'}
                            </Text>

                            <Text style={styles.meta}>
                                {article.source || 'Unknown Source'}
                            </Text>
                        </Pressable>

                        {/* Remove bookmark */}
                        <Pressable
                            style={styles.removeButton}
                            onPress={() => handleRemoveBookmark(article.url)}
                        >
                            <Text style={styles.removeButtonText}>Remove</Text>
                        </Pressable>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },

    message: {
        fontSize: 16,
        color: '#666',
        marginTop: 8,
        textAlign: 'center',
    },

    emptyIcon: {
        fontSize: 48,
    },

    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 12,
    },

    articleList: {
        padding: 16,
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 18,
        borderRadius: 12,
        marginBottom: 14,
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    description: {
        fontSize: 15,
        color: '#555',
        marginTop: 8,
        lineHeight: 22,
    },

    meta: {
        fontSize: 13,
        color: '#888',
        marginTop: 14,
    },

    removeButton: {
        marginTop: 14,
        paddingVertical: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#cc3333',
        borderRadius: 8,
    },

    removeButtonText: {
        color: '#cc3333',
        fontWeight: 'bold',
    },
    articleImage: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 14,
    },

    imagePlaceholder: {
        width: '100%',
        height: 200,
        backgroundColor: '#e0e0e0',
        borderRadius: 10,
        marginBottom: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },

    placeholderText: {
        fontSize: 48,
    },
});
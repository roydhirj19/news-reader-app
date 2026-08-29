import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  ActivityIndicator,
  TextInput,
  Image,
  RefreshControl
} from 'react-native';

import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { getTopHeadlines, searchNews } from '../services/newsApi';


const categories = [
  { label: 'General', value: 'general' },
  { label: 'Business', value: 'business' },
  { label: 'Technology', value: 'technology' },
  { label: 'Sports', value: 'sports' },
  { label: 'Science', value: 'science' },
];

export default function HomeScreen() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // const [selectedCategory, setSelectedCategory] = useState('general');
  const [selectedCategory, setSelectedCategory] = useState<string | null>('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [refreshing, setRefreshing] = useState(false);


  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      return;
    }

    try {
      setIsSearching(true);
      setError('');
      setSelectedCategory(null);

      const news = await searchNews(searchQuery);
      setArticles(news);
    } catch (err) {
      setError('Unable to search news. Please try again.');
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const loadNews = async () => {
    if (!selectedCategory) {
      return;
    }

    try {
      setError('');

      const news = await getTopHeadlines(selectedCategory);
      setArticles(news);
    } catch (err) {
      setError('Unable to load news. Please try again.');
      console.error(err);
    }
  };


  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await loadNews();
    } finally {
      setRefreshing(false);
    }
  };
  // useEffect(() => {
  //   async function loadNews() {
  //     if (!selectedCategory) {
  //       return;
  //     }

  //     try {
  //       const news = await getTopHeadlines(selectedCategory);
  //       setArticles(news);
  //     } catch (err) {
  //       setError('Unable to load news. Please try again.');
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }

  //   loadNews();
  // }, [selectedCategory]);


  useEffect(() => {
    async function fetchNews() {
      setLoading(true);

      await loadNews();

      setLoading(false);
    }

    fetchNews();
  }, [selectedCategory]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.message}>Loading latest news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.logo}>📰 NewsReader</Text>
            <Text style={styles.subtitle}>Today's Latest News</Text>
          </View>

          <Pressable
            style={styles.bookmarkIcon}
            onPress={() => router.push('/bookmarks')}
          >
            <Text style={styles.bookmarkIconText}>🔖</Text>
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search news..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />

        <Pressable style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>
            {isSearching ? '...' : 'Search'}
          </Text>
        </Pressable>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      >
        {categories.map((category) => (
          <Pressable
            key={category.value}
            style={[
              styles.categoryButton,
              selectedCategory === category.value &&
              styles.categoryButtonActive,
            ]}
            // onPress={() => setSelectedCategory(category.value)}
            onPress={() => {
              setSearchQuery('');
              setSelectedCategory(category.value);
            }}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.value &&
                styles.categoryTextActive,
              ]}
            >
              {category.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Article List */}
      <View style={styles.articleList}>
        {articles.map((article, index) => (
          <Pressable
            key={`${article.url}-${index}`}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/article/[id]',
                params: {
                  id: String(index),
                  title: article.title || '',
                  description: article.description || '',
                  content: article.content || '',
                  source: article.source?.name || 'Unknown Source',
                  url: article.url || '',
                  imageUrl: article.urlToImage || '', // ← Important

                },
              })
            }
          >
            {/* Article Image */}
            {article.urlToImage ? (
              <Image
                source={{ uri: article.urlToImage }}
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
              {article.source?.name || 'Unknown Source'}
            </Text>
          </Pressable>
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
    marginTop: 12,
    textAlign: 'center',
  },

  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#ffffff',
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 6,
  },

  categoryList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginRight: 10,
  },

  categoryButtonActive: {
    backgroundColor: '#222',
  },

  categoryText: {
    fontSize: 14,
    color: '#555',
  },

  categoryTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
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


  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    fontSize: 16,
  },

  searchButton: {
    backgroundColor: '#222',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 10,
  },

  searchButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bookmarkIcon: {
    padding: 8,
  },

  bookmarkIconText: {
    fontSize: 24,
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
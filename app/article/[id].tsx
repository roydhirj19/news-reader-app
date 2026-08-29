import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  Linking,
  Image
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { saveBookmark } from '../../services/bookmarkService';


export default function ArticleScreen() {
  const { title, description, content, source, url, imageUrl } = useLocalSearchParams();

  // Clean the "[+123 chars]" text added by NewsAPI
  const cleanContent =
    typeof content === 'string'
      ? content.replace(/\s*\[\+\d+\s+chars\]$/, '')
      : '';

  const openArticle = async () => {
    if (typeof url !== 'string' || !url) {
      Alert.alert('Error', 'Article link is not available.');
      return;
    }

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Unable to open this article link.');
      }
    } catch (error) {
      console.error('Error opening article:', error);
      Alert.alert('Error', 'Something went wrong while opening the article.');
    }
  };


  const handleSaveBookmark = async () => {
    try {

      const article = {
        title: typeof title === 'string' ? title : '',
        description: typeof description === 'string' ? description : '',
        content: typeof content === 'string' ? content : '',
        source: typeof source === 'string' ? source : 'Unknown Source',
        url: typeof url === 'string' ? url : '',
        imageUrl: typeof imageUrl === 'string' ? imageUrl : '',
      };

      const saved = await saveBookmark(article);

      if (saved) {
        Alert.alert('Saved!', 'Article added to your bookmarks.');
      } else {
        Alert.alert('Already Saved', 'This article is already in your bookmarks.');
      }
    } catch (error) {
      console.error('Error saving bookmark:', error);
      Alert.alert('Error', 'Unable to save this article.');
    }
  };

  return (
    <>

      {typeof imageUrl === 'string' && imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.articleImage}
        />
      ) : null}
      <Stack.Screen
        options={{
          title: typeof title === 'string' ? title : 'Article',
        }}
      />

      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>
            {typeof title === 'string' ? title : 'Article'}
          </Text>

          <Text style={styles.meta}>
            {typeof source === 'string' ? source : 'Unknown Source'}
          </Text>

          <Text style={styles.description}>
            {typeof description === 'string'
              ? description
              : 'No description available.'}
          </Text>

          {cleanContent ? (
            <Text style={styles.articleContent}>{cleanContent}</Text>
          ) : null}

          <Pressable style={styles.bookmarkButton} onPress={handleSaveBookmark}>
            <Text style={styles.bookmarkButtonText}>🔖 Save Article</Text>
          </Pressable>
          <Pressable style={styles.readButton} onPress={openArticle}>
            <Text style={styles.readButtonText}>Read Full Article →</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  content: {
    padding: 24,
  },



  title: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 36,
  },

  meta: {
    fontSize: 14,
    color: '#777',
    marginTop: 12,
    marginBottom: 24,
  },

  description: {
    fontSize: 18,
    lineHeight: 28,
    color: '#333',
    marginBottom: 20,
  },

  articleContent: {
    fontSize: 16,
    lineHeight: 26,
    color: '#444',
    marginBottom: 28,
  },

  readButton: {
    backgroundColor: '#222',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  readButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookmarkButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#222',
  },

  bookmarkButtonText: {
    color: '#222',
    fontSize: 16,
    fontWeight: 'bold',
  },

  articleImage: {
  width: '100%',
  height: 220,
  borderRadius: 12,
  marginBottom: 20,
},
});
import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKMARKS_KEY = 'bookmarkedArticles';

export async function getBookmarks() {
  try {
    const savedBookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);

    if (!savedBookmarks) {
      return [];
    }

    return JSON.parse(savedBookmarks);
  } catch (error) {
    console.error('Error getting bookmarks:', error);
    return [];
  }
}

export async function saveBookmark(article: any) {
  try {
    const bookmarks = await getBookmarks();

    // Check if this article is already bookmarked
    const alreadySaved = bookmarks.some(
      (bookmark: any) => bookmark.url === article.url
    );

    if (alreadySaved) {
      return false;
    }

    const updatedBookmarks = [...bookmarks, article];

    await AsyncStorage.setItem(
      BOOKMARKS_KEY,
      JSON.stringify(updatedBookmarks)
    );

    return true;
  } catch (error) {
    console.error('Error saving bookmark:', error);
    throw error;
  }
}

export async function removeBookmark(url: string) {
  try {
    const bookmarks = await getBookmarks();

    const updatedBookmarks = bookmarks.filter(
      (bookmark: any) => bookmark.url !== url
    );

    await AsyncStorage.setItem(
      BOOKMARKS_KEY,
      JSON.stringify(updatedBookmarks)
    );
  } catch (error) {
    console.error('Error removing bookmark:', error);
    throw error;
  }
}
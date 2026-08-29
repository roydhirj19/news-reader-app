const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY;

export async function getTopHeadlines(category = 'general') {
  const url =
    `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch news');
  }

  const data = await response.json();

  return data.articles;
}

export async function searchNews(query: string) {
  if (!query.trim()) {
    return [];
  }

  const url =
    `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to search news');
  }

  const data = await response.json();

  return data.articles;
}
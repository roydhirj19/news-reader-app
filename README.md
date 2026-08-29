# 📰 NewsReader

A modern mobile news application built with **React Native and Expo** that allows users to browse the latest news, explore categories, search for articles, read article details, and save their favorite articles locally.

## 📱 Features

- 📰 Browse the latest news from a real News API
- 📂 Browse news by categories
- 🔍 Search for news articles
- 📄 View detailed article information
- 🔗 Open the full article in the browser
- 🔖 Save favorite articles as bookmarks
- 💾 Persistent bookmarks using AsyncStorage
- 🗑️ Remove saved bookmarks
- 🖼️ Display article images
- 🔄 Pull-to-refresh latest news

## 🛠️ Tech Stack

- **React Native**
- **Expo**
- **Expo Router** for navigation
- **NewsAPI** for real-time news data
- **AsyncStorage** for local data persistence
- **TypeScript**

## 📂 Project Structure

```text
NewsReader/
│
├── app/
│   ├── index.tsx              # Home screen and news list
│   ├── bookmarks.tsx          # Saved articles screen
│   ├── article/
│   │   └── [id].tsx           # Dynamic article details screen
│   └── _layout.tsx            # App navigation layout
│
├── services/
│   ├── newsApi.ts             # News API requests
│   └── bookmarkService.ts     # Bookmark storage logic
│
├── .env                       # Environment variables (not committed)
├── package.json
└── README.md
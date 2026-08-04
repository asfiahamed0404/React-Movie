# 🎬 React Movie App

This workspace contains a polished movie browsing app and a simplified learning/reference version of the same idea.

## 📌 Project Purpose

- Main project: [frontend_API](frontend_API)
- Reference copy: [frontend](frontend)

The API-based version is the primary app because it includes live movie data, search functionality, and favourites persistence.

## 🧱 Project Structure

```text
React Movie/
├── frontend/              # Simple reference version with sample data
├── frontend_API/          # Main app with TMDB API integration
└── README.md              # Project overview
```

## 🚀 Main App Setup

### 1. Install dependencies

```bash
cd "d:\asfi\uni\React Movie\frontend_API"
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Then open the Vite URL shown in the terminal, usually http://localhost:5173.

### 3. Build for production

```bash
npm run build
```

## ✨ Features of the Main App

- Popular movies on the home page
- Search movies using the TMDB API
- Favourite movies with browser persistence
- Clean navigation between pages
- Responsive card-based UI

## 📚 Reference Version

The simpler app in [frontend](frontend) is kept as a learning/reference copy. It demonstrates the same UI concept with local sample data instead of live API data.

## 🛠️ Tech Stack

- React
- Vite
- React Router DOM
- TMDB API
- CSS

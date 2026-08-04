# 🎥 React Movie App with API

This is the main project in the workspace. It connects to the TMDB API to display popular movies, search for films, and save favourites locally in the browser.

## ✨ Features

- Popular movies on the home page
- Movie search using the TMDB API
- Favourite movies with persistent browser storage
- Smooth navigation between Home and Favourites
- Beautiful card-based movie layout

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, usually http://localhost:5173.

### Build for production

```bash
npm run build
```

## 📁 Project Structure

- src/pages/Home.jsx - Loads popular movies and handles search
- src/pages/Favourites.jsx - Displays the list of saved favourite movies
- src/contexts/MovieContext.jsx - Manages favourites with localStorage
- src/services/api.js - Handles TMDB API requests
- src/components/MovieCard.jsx - Reusable movie card UI with favourite toggle

## 📌 Workspace Notes

- Main app: [frontend_API](../frontend_API)
- Reference copy: [frontend](../frontend)

## 🛠️ Tech Stack

- React
- React Router DOM
- Vite
- TMDB API
- CSS

## 💡 Note

The app already includes a TMDB API key for quick testing, so you can start it immediately after installing dependencies.

For a simpler learning version of the same concept, see [frontend](../frontend).

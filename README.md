# 🎬 React Movie App

A modern React movie discovery app built with Vite. This repository is centered on the API-powered version of the project, which fetches movie data from TMDB and allows users to browse, search, and save favourites.

## 🌟 Overview

This workspace contains:
- the main app in [frontend_API](frontend_API)
- a simpler learning/reference version in [frontend](frontend)

The main branch is focused on the full API-based experience.

## 🧩 What the App Does

- Displays popular movies on the home page
- Lets users search for movies by title
- Supports adding and removing favourites
- Persists favourites in the browser using local storage
- Uses React Router for navigation between pages

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or newer
- npm

### Install dependencies

```bash
cd "d:\asfi\uni\React Movie\frontend_API"
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal, usually http://localhost:5173.

### Build for production

```bash
npm run build
```

## 📁 Project Structure

```text
React Movie/
├── frontend/             # Simple reference version with sample data
├── frontend_API/         # Main app with TMDB API integration
└── README.md             # Project overview
```

## 🛠️ Tech Stack

- React
- Vite
- React Router DOM
- TMDB API
- CSS

## 📚 Branch Notes

- Main branch: keeps the API version as the primary project
- Reference branch: preserves the simpler learning version

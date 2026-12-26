# CineVault

CineVault is a movie discovery and watchlist app. It helps users find movies to watch, read their details, and save favorites to a personal list.

[Live Demo](https://cinevault-movie-list.netlify.app/)

![CineVault Preview](./public/project-preview1.png)

## How It Works

- **Discover:** The home page loads popular movies from the TMDB API and highlights a featured movie. Pagination lets users browse more results.
- **Search:** Enter at least four characters to search TMDB by title. The movie list and result count update as the search changes.
- **Explore:** Select a movie to load its details, including its overview, rating, release year, runtime, and genres.
- **Save:** Add a movie to My List or remove it later. The list is stored in the browser's localStorage so it remains available after a refresh.

## Tech Stack

- React for the interface and state management
- Tailwind CSS for styling and responsive layouts
- Vite for development and production builds
- TMDB API for movie data

## Getting Started

1. Clone the repository and open the project directory.
2. Install dependencies with `npm install`.
3. Create a `.env` file in the project root and add your TMDB API key.

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

4. Start the development server with `npm run dev`.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

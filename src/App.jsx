import "/src/App.css";
import { useState } from "react";

/* navbar components */
import Navbar from "./components/Navbar/Navbar";
import Logo from "./components/Navbar/Logo";
import Search from "./components/Navbar/Search";
import NavSearchResult from "./components/Navbar/NavSearchResult";

/* main components */
import FeaturedMovie from "./components/Content/FeaturedMovie";
import MovieContent from "./components/Content/MovieContent";
import MovieList from "./components/Content/MovieList/MovieList";
import ListSection from "./components/Content/ListSection";
import MovieDetails from "./components/Content/MovieList/MovieDetails";
import MyListSummary from "./components/Content/MyMovieList/MyListSummary";
import MyMovieList from "./components/Content/MyMovieList/MyMovieList";
import PaginationControls from "./components/Content/PaginationControls";
import Footer from "./components/Footer";

import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage"
import useMovies from "./hooks/UseMovies";
import useMovieDetails from "./hooks/UseMovieDetails";
import UseLocalStorage from "./hooks/UseLocalStorage";

export default function App() {
  const [selectedMovies, setSelectedMovies] = UseLocalStorage([],"selectedMovies");
  const [query, setQuery] = useState("")

  const {
    movies,
    loading,
    error,
    totalResults,
    currentPage,
    totalPage,
    featuredMovie,
    nextPage,
    prevPage,
    resetPage,
    scrollToMovies
  } = useMovies(query)

  const {
    setSelectedMovie,
    selectedMovie,
    movieDetailsRef,
    movieDetails,
    detailsLoading,
    detailsError,
  } = useMovieDetails()

  function handleSelectedMovie(id) {
    setSelectedMovie(id)
  }

  function handleAddToList(movie) {
    setSelectedMovies((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        return prev
      }
      return [...prev, movie]
    })
  }

  function handleDeleteFromList(id) {
    setSelectedMovies((selectedMovies) =>
      selectedMovies.filter((m) => m.id !== id))
  }


  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar>
        <Logo />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-4">
          <Search
            query={query}
            setQuery={(value) => {
              if (value.trim().length >= 4) {
                scrollToMovies();
              }
              setQuery(value);
              resetPage();
            }}
          />
          <NavSearchResult
            totalResults={totalResults}
            query={query}
            loading={loading}
            error={error}
          />
        </div>
      </Navbar>

      <main className="max-w-7xl mx-auto px-4 pb-10 pt-24 sm:px-6 lg:px-10">
        <FeaturedMovie movie={featuredMovie} />

        <div className="mt-10 scroll-mt-28" id="all-movies">
          <MovieContent>
            <ListSection
              title="All Movies"
              className="col-span-12 lg:col-span-9 order-2 lg:order-1"
            >
              {loading && <Loading />}
              {!loading && !error && <MovieList onDeleteFromList={handleDeleteFromList} selectedMovies={selectedMovies} onSelectedMovie={handleSelectedMovie} selectedMovie={selectedMovie} movies={movies} />}
              {error && <ErrorMessage message={error} />}

              <PaginationControls
                nextPage={nextPage}
                prevPage={prevPage}
                currentPage={currentPage}
                totalPage={totalPage}
              />
            </ListSection>

            <ListSection
              title="My List"
              className="col-span-12 lg:col-span-3 order-1 lg:order-2 "
            >
              <div ref={movieDetailsRef} className="rounded-lg bg-gray-900 border border-gray-800 scroll-mt-24">
                <MovieDetails
                  movie={movieDetails}
                  loading={detailsLoading}
                  error={detailsError}
                  OnAddToList={handleAddToList}
                  selectedMovies={selectedMovies}
                />
                <MyListSummary selectedMovies={selectedMovies} />
                <MyMovieList selectedMovies={selectedMovies} onDeleteFromList={handleDeleteFromList} />
              </div>
            </ListSection>
          </MovieContent>
        </div>
      </main>
      <Footer />
    </div>
  )
}



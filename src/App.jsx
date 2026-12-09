import "/src/App.css";
import { useState, useEffect, useRef } from "react";
import { getPopularMovies, searchMovies, getMovieDetails } from "./services/tmdb"

/* navbar components */
import Navbar from "./components/Navbar/Navbar";
import Logo from "./components/Navbar/Logo";
import Search from "./components/Navbar/Search";
import NavSearchResult from "./components/Navbar/NavSearchResult";

/* main components */
import Hero from "./components/Content/Hero";
import FeaturedMovie from "./components/Content/FeaturedMovie";
import MovieContent from "./components/Content/MovieContent";
import MovieList from "./components/Content/MovieList/MovieList";
import ListSection from "./components/Content/ListSection";
import MovieDetails from "./components/Content/MovieList/MovieDetails";
import MyListSummary from "./components/Content/MyMovieList/MyListSummary";
import MyMovieList from "./components/Content/MyMovieList/MyMovieList";

import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage"
import PaginationControls from "./components/Content/PaginationControls";
import Footer from "./components/Footer";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovies, setSelectedMovies] = useState([]);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [movieDetails, setMovieDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [featuredMovie, setFeaturedMovie] = useState(null);

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPage, setTotalPage] = useState(0)
  const [totalResults, setTotalResults] = useState(0)

  function scrollToMovies() {
    document.getElementById("all-movies")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function nextPage() {
    scrollToMovies();
    setCurrentPage((prev) => Math.min(prev + 1, totalPage));
  }

  function prevPage() {
    scrollToMovies();
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }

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


  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function getMovies() {
      try {
        setLoading(true);
        setError("");

        let data;

        if (query.trim().length < 4) {
          data = await getPopularMovies(currentPage, signal);
        } else {
          data = await searchMovies(query.trim(), currentPage, signal);
        }

        if (signal.aborted) return;

        setMovies(data.results);
        setTotalPage(data.total_pages);
        setTotalResults(data.total_results);

        setFeaturedMovie((current) => current ?? data.results[0] ?? null);

        if (data.results.length === 0) {
          setError("No movies found.");
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load movies.");
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    }

    getMovies();

    return () => controller.abort();
  }, [query, currentPage]);


  const movieDetailsRef = useRef(null);
  useEffect(() => {
    if (selectedMovie === null) { return; }
    movieDetailsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    let ignore = false;

    async function fetchMovieDetails() {
      try {
        setDetailsLoading(true);
        setDetailsError("");

        const data = await getMovieDetails(selectedMovie);

        if (!ignore) {
          setMovieDetails(data);
        }
      } catch (err) {
        if (!ignore) {
          setMovieDetails(null);
          setDetailsError(
            err.message || "Failed to load movie details."
          );
        }
      } finally {
        if (!ignore) {
          setDetailsLoading(false);
        }
      }
    }

    fetchMovieDetails();

    return () => {
      ignore = true;
    };
  }, [selectedMovie]);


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
              setCurrentPage(1);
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
        <Hero />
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

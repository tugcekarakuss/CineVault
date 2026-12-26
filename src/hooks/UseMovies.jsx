import { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../services/tmdb"

export default function useMovies(query) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(0)
    const [totalResults, setTotalResults] = useState(0)
    const [featuredMovie, setFeaturedMovie] = useState(null);

    function nextPage() {
        scrollToMovies();
        setCurrentPage((prev) => Math.min(prev + 1, totalPage));
    }

    function prevPage() {
        scrollToMovies();
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    }

    function resetPage() {
        setCurrentPage(1);
    }
    function scrollToMovies() {
        document.getElementById("all-movies")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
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

    return {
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
    }
}

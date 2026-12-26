import { useState, useEffect, useRef } from "react";
import { getMovieDetails } from "../services/tmdb"

export default function useMovieDetails() {
    const movieDetailsRef = useRef(null);
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [movieDetails, setMovieDetails] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [detailsError, setDetailsError] = useState("");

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

    return{
        setSelectedMovie,
        selectedMovie,
        movieDetailsRef,
        movieDetails,
        detailsLoading,
        detailsError,
    }
}

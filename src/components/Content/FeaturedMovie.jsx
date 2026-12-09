const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const genreNames = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    18: "Drama",
    27: "Horror",
    35: "Comedy",
    53: "Thriller",
    878: "Sci-Fi",
    10749: "Romance",
    14: "Fantasy",
    80: "Crime",
    9648: "Mystery",
    99: "Documentary",
    10751: "Family",
    36: "History",
    10752: "War",
    37: "Western",
    10402: "Music",
    10770: "TV Movie",
};

export default function FeaturedMovie({ movie }) {
    if (!movie) return null;

    const backdrop = movie.backdrop_path
        ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
        : movie.poster_path
            ? `https://image.tmdb.org/t/p/w780${movie.poster_path}`
            : null;

    const year = movie.release_date?.slice(0, 4);

    const genres = movie.genre_ids
        ?.slice(0, 2)
        .map((id) => genreNames[id])
        .filter(Boolean);

    return (
        <section aria-label={`Featured movie: ${movie.title}`} className="relative isolate mb-12 w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-900 shadow-2xl shadow-black/20 sm:rounded-3xl">
            {backdrop && (
                <img
                    src={backdrop}
                    alt={`${movie.title} backdrop`}
                    className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center]"
                />
            )}

            <div className="absolute inset-0 -z-10 bg-linear-to-r from-gray-950/95 via-gray-950/75 to-gray-950/15" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-gray-950 via-gray-950/15 to-gray-950/25" />

            <div className="flex min-h-[32rem] flex-col justify-between px-5 py-6 sm:min-h-[34rem] sm:px-10 sm:py-9 lg:min-h-[37rem] lg:px-14">
                <div className="flex items-center justify-between gap-4">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-gray-950/40 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md sm:text-xs">
                        <span aria-hidden="true" className="text-secondary">✦</span>
                        CineVault selection
                    </p>
                    <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-white/50 sm:block">
                        Discover something unforgettable
                    </span>
                </div>

                <div className="max-w-2xl pb-2 sm:pb-4">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-secondary sm:text-sm">
                        The Spotlight
                    </p>
                    <h1 className="mb-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                        {movie.title}
                    </h1>

                    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-200 sm:gap-3 sm:text-sm">
                        {movie.vote_average != null && (
                            <span className="rounded-md bg-secondary/15 px-2.5 py-1 font-semibold text-secondary">
                                ★ {movie.vote_average.toFixed(1)}
                            </span>
                        )}
                        {year && <span>{year}</span>}
                        {genres?.length > 0 && <span>{genres.join(" · ")}</span>}
                    </div>

                    <p className="mb-6 line-clamp-3 max-w-xl text-sm leading-6 text-slate-300 sm:mb-7 sm:text-base sm:leading-7">
                        {movie.overview?.replaceAll("—", "") || "Discover more about this movie."}
                    </p>

                    <a
                        href="#all-movies"
                        className="inline-flex min-h-11 items-center gap-3 rounded-xl bg-secondary px-5 py-3 font-semibold text-gray-950 transition hover:bg-secondary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
                    >
                        Explore movies <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}



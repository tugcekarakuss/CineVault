export default function NavSearchResult({ totalResults, query, loading, error }) {
    const isSearching = query.trim().length >= 4;

    if (!isSearching || loading || error) return null;

    return (
        <div aria-live="polite" className="shrink-0 text-xs text-gray-400 sm:text-sm">
            <span>
                <span className="font-semibold tabular-nums text-secondary">{totalResults.toLocaleString()}</span>{" "}
                {totalResults === 1 ? "movie found" : "movies found"}
            </span>
        </div>
    )
}

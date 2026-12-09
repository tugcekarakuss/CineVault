import { FiSearch } from "react-icons/fi";

export default function Search({ query, setQuery }) {
    return (
        <label className="relative block w-full max-w-md min-w-0 flex-1 sm:w-80 sm:flex-none lg:w-96">
            <FiSearch aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
                type="text"
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
                placeholder="Search movies..."
                aria-label="Search movies"
                className="w-full rounded-2xl border border-gray-700/80 bg-gray-800/80 py-3 pl-11 pr-4 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-secondary/70 focus:ring-2 focus:ring-secondary/20"
            />
        </label>
    )
}

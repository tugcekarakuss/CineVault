
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

export default function PaginationControls({
  nextPage,
  prevPage,
  currentPage,
  totalPage,
}) {
  return (
    <nav aria-label="Movie pages" className="flex items-center justify-between gap-3 border-t border-gray-800/80 pt-6 text-sm">
      <button
        disabled={currentPage === 1}
        aria-label="Go to previous page"
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-gray-700/80 bg-gray-900/70 px-3 text-gray-300 transition hover:border-secondary/60 hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 disabled:pointer-events-none disabled:opacity-35 sm:px-4"
        onClick={prevPage}
      >
        <FaAngleLeft />
        Prev
      </button>

      <span aria-live="polite" className="whitespace-nowrap text-xs font-medium text-gray-500 sm:text-sm">
        Page <span className="tabular-nums text-white">{currentPage}</span>
        <span className="px-1.5 text-gray-700">/</span>
        <span className="tabular-nums">{totalPage}</span>
      </span>

      <button
        disabled={currentPage >= totalPage}
        aria-label="Go to next page"
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-gray-700/80 bg-gray-900/70 px-3 text-gray-300 transition hover:border-secondary/60 hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 disabled:pointer-events-none disabled:opacity-35 sm:px-4"
        onClick={nextPage}
      >
        Next
        <FaAngleRight />
      </button>
    </nav>
  );
}

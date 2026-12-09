export default function Navbar({ children }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-10 rounded-b-3xl border-b border-gray-800/80 bg-gray-900/95 py-3 shadow-lg shadow-black/10 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-6 sm:gap-8">
          {children}
        </div>
      </div>
    </nav>
  );
}

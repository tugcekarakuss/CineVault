export default function Hero() {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 pt-6">
      <div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-secondary sm:text-xs">Your personal cinema</p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">Find your next favorite.</h1>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">Discover a standout story, then make it part of your collection.</p>
      </div>
      <div className="hidden shrink-0 items-center gap-3 pb-1 sm:flex">
        <span className="h-px w-8 bg-secondary/70" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">Featured selection</span>
      </div>
    </header>
  )
}

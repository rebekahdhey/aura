function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-black/5 bg-neutral-50/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#" className="text-lg font-semibold tracking-tight">
          Aura
        </a>
        <div className="hidden gap-8 text-sm text-neutral-500 sm:flex">
          <a href="#design" className="transition-colors hover:text-neutral-900">Design</a>
          <a href="#sound" className="transition-colors hover:text-neutral-900">Sound</a>
          <a href="#specs" className="transition-colors hover:text-neutral-900">Specs</a>
        </div>
        <a
          href="#buy"
          className="rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Buy
        </a>
      </div>
    </nav>
  )
}

export default Navbar
function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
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

      <main>
        <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-20 text-center sm:pt-28">
          <p className="text-sm font-medium text-neutral-500">Introducing Aura One</p>

          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tighter sm:text-7xl">
            Sound, softly.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-500">
            Wireless headphones with adaptive silence, forty hours of battery,
            and a fit you'll forget you're wearing.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#buy"
              className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Pre-order · $299
            </a>
            <a
              href="#design"
              className="text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-500"
            >
              Learn more →
            </a>
          </div>

          <div className="mt-20 flex aspect-[4/3] w-full max-w-4xl items-center justify-center rounded-[2.5rem] bg-gradient-to-b from-neutral-200 to-neutral-100 ring-1 ring-black/5">
            <span className="text-sm text-neutral-400">Product image goes here</span>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
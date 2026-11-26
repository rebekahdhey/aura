import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function Hero() {
  const container = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero-eyebrow', { opacity: 0, y: 16, duration: 0.8 })
          .from('.hero-title', { opacity: 0, y: 40, duration: 1.1 }, '-=0.5')
          .from('.hero-copy', { opacity: 0, y: 24, duration: 0.9 }, '-=0.7')
          .from('.hero-cta', { opacity: 0, y: 16, duration: 0.8, stagger: 0.12 }, '-=0.6')
          .from('.hero-visual', { opacity: 0, y: 60, scale: 0.96, duration: 1.4 }, '-=0.8')
      })
    },
    { scope: container }
  )

  return (
    <section
      ref={container}
      className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-20 text-center sm:pt-28"
    >
      <p className="hero-eyebrow text-sm font-medium text-neutral-500">Introducing Aura One</p>

      <h1 className="hero-title mt-4 max-w-3xl text-5xl font-semibold tracking-tighter sm:text-7xl">
        Sound, softly.
      </h1>

      <p className="hero-copy mt-6 max-w-xl text-lg leading-8 text-neutral-500">
        Wireless headphones with adaptive silence, forty hours of battery,
        and a fit you'll forget you're wearing.
      </p>

      <div className="mt-10 flex items-center gap-4">
        <a
          href="#buy"
          className="hero-cta rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Pre-order · $299
        </a>
        <a
          href="#design"
          className="hero-cta text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-500"
        >
          Learn more →
        </a>
      </div>

      <div className="hero-visual mt-20 flex aspect-[4/3] w-full max-w-4xl items-center justify-center rounded-[2.5rem] bg-gradient-to-b from-neutral-200 to-neutral-100 ring-1 ring-black/5">
        <span className="text-sm text-neutral-400">Product image goes here</span>
      </div>
    </section>
  )
}

export default Hero
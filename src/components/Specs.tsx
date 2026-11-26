import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface Finish {
  id: string
  name: string
  swatch: string
  stage: string
  orb: string
}

const finishes: Finish[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    swatch: 'bg-neutral-900',
    stage: 'bg-neutral-300',
    orb: 'from-neutral-700 to-neutral-950',
  },
  {
    id: 'stone',
    name: 'Stone',
    swatch: 'bg-stone-300',
    stage: 'bg-stone-200',
    orb: 'from-stone-100 to-stone-400',
  },
  {
    id: 'sage',
    name: 'Sage',
    swatch: 'bg-emerald-300',
    stage: 'bg-emerald-100',
    orb: 'from-lime-200 to-emerald-400',
  },
]

const specs = [
  { label: 'Drivers', value: '40 mm beryllium' },
  { label: 'Noise cancelling', value: 'Adaptive, up to 48 dB' },
  { label: 'Battery', value: 'Up to 40 hours' },
  { label: 'Charging', value: 'USB-C, 3 min for 3 hrs' },
  { label: 'Connectivity', value: 'Bluetooth 5.4, multipoint' },
  { label: 'Weight', value: '238 g' },
]

function Specs() {
  const container = useRef<HTMLElement>(null)
  const [finish, setFinish] = useState<Finish>(finishes[0])

  // Reveal the spec rows on scroll (plays once)
  useGSAP(
    () => {
      gsap.from('.spec-row', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.spec-list',
          start: 'top 80%',
        },
      })
    },
    { scope: container }
  )

  // Animate the product whenever the finish changes
  useGSAP(
    () => {
      gsap.fromTo(
        '.finish-orb',
        { scale: 0.9, opacity: 0.4 },
        { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.4)' }
      )
    },
    { scope: container, dependencies: [finish] }
  )

  return (
    <section
      ref={container}
      id="specs"
      className="mx-auto max-w-6xl scroll-mt-14 px-6 py-24 sm:py-32"
    >
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div
          className={`flex aspect-square items-center justify-center rounded-[2.5rem] ring-1 ring-black/5 transition-colors duration-700 ${finish.stage}`}
        >
          <div
            className={`finish-orb flex h-3/5 w-3/5 items-center justify-center rounded-full bg-gradient-to-br shadow-2xl shadow-black/20 ${finish.orb}`}
          >
            <span className="text-xs text-white/60">Product goes here</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-neutral-500">Specs</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-5xl">
            Your Aura, your way.
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex gap-3">
              {finishes.map((f) => {
                const isActive = f.id === finish.id
                return (
                  <button
                    key={f.id}
                    onClick={() => setFinish(f)}
                    aria-label={f.name}
                    aria-pressed={isActive}
                    className={`h-9 w-9 rounded-full transition-shadow ${f.swatch} ${
                      isActive
                        ? 'ring-2 ring-neutral-900 ring-offset-2 ring-offset-neutral-50'
                        : 'ring-1 ring-black/10'
                    }`}
                  />
                )
              })}
            </div>
            <p aria-live="polite" className="text-sm font-medium text-neutral-500">
              {finish.name}
            </p>
          </div>

          <dl className="spec-list mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
            {specs.map((spec) => (
              <div key={spec.label} className="spec-row flex justify-between gap-6 py-4 text-sm">
                <dt className="text-neutral-500">{spec.label}</dt>
                <dd className="text-right font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Specs
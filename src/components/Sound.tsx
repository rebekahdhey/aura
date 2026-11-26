import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SoundStep {
  label: string
  title: string
  text: string
}

const steps: SoundStep[] = [
  {
    label: 'Adaptive silence',
    title: 'The world, turned down.',
    text: 'Aura listens to your surroundings thousands of times a second and cancels what you do not want to hear.',
  },
  {
    label: 'Open sound',
    title: 'Or let it back in.',
    text: 'Tap once to hear the room around you, clear and natural, without taking the headphones off.',
  },
  {
    label: 'Spatial audio',
    title: 'Music with a room to live in.',
    text: 'Sound is placed around you, and it stays put when you turn your head.',
  },
]

function Sound() {
  const container = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.sound-step')
      const total = (items.length - 1) * 2 + 1

      gsap.set(items.slice(1), { opacity: 0, y: 40 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: container.current,
          start: 'top 56px',
          end: '+=300%',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      })

      items.forEach((item, i) => {
        if (i === 0) return
        const time = i * 2
        tl.to(items[i - 1], { opacity: 0, y: -40, duration: 0.6 }, time)
        tl.to(item, { opacity: 1, y: 0, duration: 0.6 }, time + 0.3)
      })

      tl.to('.sound-orb', { scale: 1.3, duration: total }, 0)
      tl.to(
        '.sound-halo',
        {
          scale: (i) => 1.3 + (i + 1) * 0.3,
          opacity: 0.5,
          duration: total,
        },
        0
      )
      tl.to('.sound-progress', { scaleX: 1, duration: total }, 0)
    },
    { scope: container }
  )

  return (
    <section
      ref={container}
      id="sound"
      className="relative h-[calc(100vh-3.5rem)] overflow-hidden bg-neutral-950 text-white"
    >
      <div className="mx-auto grid h-full max-w-6xl items-center gap-8 px-6 md:grid-cols-2">
        <div className="relative h-56">
          {steps.map((step) => (
            <div
              key={step.title}
              className="sound-step absolute inset-0 flex flex-col justify-center"
            >
              <p className="text-sm font-medium text-indigo-300">{step.label}</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-5xl">
                {step.title}
              </h2>
              <p className="mt-4 max-w-md leading-7 text-neutral-400">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <div className="relative aspect-square w-56 sm:w-72">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="sound-halo absolute inset-0 rounded-full opacity-0 ring-1 ring-indigo-300/40"
              />
            ))}
            <div className="sound-orb absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 shadow-[0_0_120px_rgba(129,140,248,0.45)]">
              <span className="text-xs text-white/70">Product goes here</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
        <div className="sound-progress h-full origin-left scale-x-0 bg-white/70" />
      </div>
    </section>
  )
}

export default Sound
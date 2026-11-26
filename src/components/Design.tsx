import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface Feature {
  stat: string
  title: string
  text: string
}

const features: Feature[] = [
  {
    stat: '238 g',
    title: 'Featherlight',
    text: 'A magnesium frame and memory-foam cushions keep the weight off your head.',
  },
  {
    stat: '40 hrs',
    title: 'All week, one charge',
    text: 'Listen through your commute, your workouts, and the weekend.',
  },
  {
    stat: '3 min',
    title: 'Fast when you need it',
    text: 'A three-minute charge gives you three more hours of music.',
  },
]

function Design() {
  const container = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.design-heading', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.design-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.design-card', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.design-cards',
          start: 'top 80%',
        },
      })

      gsap.fromTo(
        '.design-image',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.design-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    },
    { scope: container }
  )

  return (
    <section
      ref={container}
      id="design"
      className="mx-auto max-w-6xl scroll-mt-14 px-6 py-24 sm:py-32"
    >
      <div className="design-heading mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-neutral-500">Design</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-6xl">
          Made to disappear.
        </h2>
        <p className="mt-6 text-lg leading-8 text-neutral-500">
          Every curve is shaped around comfort, so the only thing you notice is the music.
        </p>
      </div>

      <div className="design-frame relative mt-16 aspect-[16/9] overflow-hidden rounded-[2.5rem] bg-neutral-200 ring-1 ring-black/5">
        <div className="design-image absolute inset-x-0 -top-[10%] flex h-[120%] items-center justify-center bg-gradient-to-br from-neutral-300 to-neutral-100">
          <span className="text-sm text-neutral-400">Lifestyle photo goes here</span>
        </div>
      </div>

      <div className="design-cards mt-8 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="design-card rounded-3xl bg-white p-8 ring-1 ring-black/5"
          >
            <p className="text-4xl font-semibold tracking-tighter">{feature.stat}</p>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{feature.title}</h3>
            <p className="mt-2 leading-7 text-neutral-500">{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Design
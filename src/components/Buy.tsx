import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const included = [
  'Aura One headphones',
  'Hard travel case',
  'USB-C charging cable',
  'Two-year warranty',
]

function Buy() {
  const container = useRef<HTMLElement>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.buy-card', {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.buy-card',
            start: 'top 85%',
          },
        })
      })
    },
    { scope: container }
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      ref={container}
      id="buy"
      className="mx-auto max-w-6xl scroll-mt-14 px-6 pb-24 sm:pb-32"
    >
      <div className="buy-card mx-auto max-w-2xl rounded-[2.5rem] bg-white p-8 text-center ring-1 ring-black/5 sm:p-14">
        <p className="text-sm font-medium text-neutral-500">Pre-order</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-5xl">
          Hear it first.
        </h2>
        <p className="mt-4 text-5xl font-semibold tracking-tighter">$299</p>

        <ul className="mx-auto mt-8 max-w-xs space-y-3 text-left text-sm text-neutral-600">
          {included.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-neutral-900">✓</span>
              {item}
            </li>
          ))}
        </ul>

        {submitted ? (
          <p role="status" className="mt-10 text-lg font-medium">
            Thank you. We'll email {email} when Aura One ships.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-full bg-neutral-100 px-5 py-3 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
            <button
              type="submit"
              className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-neutral-700"
            >
              Notify me
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Buy
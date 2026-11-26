import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Buy from './components/Buy'
import Design from './components/Design'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Sound from './components/Sound'
import Specs from './components/Specs'

function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <Design />
        <Sound />
        <Specs />
        <Buy />
      </main>
      <Footer />
    </div>
  )
}

export default App
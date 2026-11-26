import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Design from './components/Design'
import Sound from './components/Sound'
import Specs from './components/Specs'

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <Design />
        <Sound />
        <Specs />
      </main>
    </div>
  )
}

export default App
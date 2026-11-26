import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Design from './components/Design'

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <Design />
      </main>
    </div>
  )
}

export default App
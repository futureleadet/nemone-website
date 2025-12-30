import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Business from './components/Business'
import Warang from './components/Warang'
import Vision from './components/Vision'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="bg-slate-950 text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Business />
      <Warang />
      <Vision />
      <Contact />
      <Footer />
    </main>
  )
}
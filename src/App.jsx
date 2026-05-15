import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Expertise from './components/Expertise'
import Portfolio from './components/Portfolio'
import Consulting from './components/Consulting'
import GlobalJourney from './components/GlobalJourney'
import Press from './components/Press'
import VisualJournal from './components/VisualJournal'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Portfolio />
      <Consulting />
      <GlobalJourney />
      <Press />
      <VisualJournal />
      <Contact />
      <Footer />
    </main>
  )
}

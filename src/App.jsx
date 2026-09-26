import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Hero />
        <Marquee />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

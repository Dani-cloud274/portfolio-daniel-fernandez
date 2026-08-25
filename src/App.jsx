import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Contact from './components/Contact'
import StarsBackground from './components/StarsBackground'

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <main className="portfolio-space">

        <StarsBackground starCount={4500} />

        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Contact />

      </main>
    </>
  )
}

export default App
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SkipLink } from './components/SkipLink'
import { Work } from './components/Work'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = ['home', 'work', 'experience', 'about', 'contact'] as const

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <div className="min-h-screen bg-oxford text-moonlight">
      <SkipLink />
      <Header activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

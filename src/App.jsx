import { useState, useRef, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar/Navbar'
import SidebarProfile from './components/SidebarProfile/SidebarProfile'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Contact from './components/Contact/Contact'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import WhatsAppFloat from './components/WhatsAppFloat/WhatsAppFloat'
import './styles/variables.css'
import './styles/global.css'

const NAV_SECTION_FLASH = {
  inicio: 'inicio',
  'sobre-mi': 'sobre-mi',
  habilidades: 'habilidades',
  proyectos: 'proyectos',
  experiencia: 'experiencia',
  cv: 'inicio',
  contacto: 'contacto',
}

const SECTION_FLASH_MS = 4000

function App() {
  const [theme, setTheme] = useState('light')
  const [activeNavId, setActiveNavId] = useState(null)
  const flashTimeoutRef = useRef(null)
  const flashElRef = useRef(null)

  useEffect(() => {
    return () => {
      if (flashTimeoutRef.current) {
        clearTimeout(flashTimeoutRef.current)
      }
      flashElRef.current?.classList.remove('section-nav-flash')
    }
  }, [])

  const handleNavigate = useCallback((linkId, e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
    e.preventDefault()

    setActiveNavId(linkId)

    window.history.replaceState(null, '', `#${linkId}`)

    document.getElementById(linkId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    const flashSectionId = NAV_SECTION_FLASH[linkId]
    if (!flashSectionId) return

    if (flashElRef.current) {
      flashElRef.current.classList.remove('section-nav-flash')
    }
    if (flashTimeoutRef.current) {
      clearTimeout(flashTimeoutRef.current)
    }

    const sectionEl = document.getElementById(flashSectionId)
    if (!sectionEl) return

    sectionEl.classList.remove('section-nav-flash')
    void sectionEl.offsetWidth
    sectionEl.classList.add('section-nav-flash')
    flashElRef.current = sectionEl

    flashTimeoutRef.current = window.setTimeout(() => {
      sectionEl.classList.remove('section-nav-flash')
      if (flashElRef.current === sectionEl) {
        flashElRef.current = null
      }
      flashTimeoutRef.current = null
    }, SECTION_FLASH_MS)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="app-frame">
        <div className="layout">
          <aside className="sidebar-column">
            <SidebarProfile />
          </aside>

          <main className="content-column">
            <div className="top-row">
              <Navbar activeNavId={activeNavId} onNavigate={handleNavigate} />
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <footer className="footer">
              <p>2026 María Fernanda Saavedra. Hecho con React.</p>
            </footer>
          </main>
        </div>
      </div>
      <WhatsAppFloat />
    </div>
  )
}

export default App

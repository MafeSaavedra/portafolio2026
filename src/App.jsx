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
import { ToastProvider } from './components/Toast/ToastProvider'
import { useToast } from './components/Toast/useToast'
import { downloadCvFile } from './cvDownload'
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
const CV_TOAST_MESSAGE = 'Hoja de Vida Descargada correctamente'

function PortfolioContent({ theme, onToggleTheme }) {
  const [activeNavId, setActiveNavId] = useState(null)
  const flashTimeoutRef = useRef(null)
  const flashElRef = useRef(null)
  const { showToast } = useToast()

  const downloadCvAndNotify = useCallback(() => {
    downloadCvFile()
    showToast(CV_TOAST_MESSAGE)
  }, [showToast])

  useEffect(() => {
    return () => {
      if (flashTimeoutRef.current) {
        clearTimeout(flashTimeoutRef.current)
      }
      flashElRef.current?.classList.remove('section-nav-flash')
    }
  }, [])

  const applySectionFlash = useCallback((flashSectionId) => {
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

  const handleNavigate = useCallback(
    (linkId, e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      e.preventDefault()

      setActiveNavId(linkId)
      window.history.replaceState(null, '', `#${linkId}`)

      if (linkId === 'cv') {
        downloadCvAndNotify()
        applySectionFlash(NAV_SECTION_FLASH[linkId])
        return
      }

      document.getElementById(linkId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })

      applySectionFlash(NAV_SECTION_FLASH[linkId])
    },
    [applySectionFlash, downloadCvAndNotify],
  )

  return (
    <>
      <div className="app-frame app-shell-layout">
        <header className="shell-nav">
          <div className="top-row">
            <Navbar activeNavId={activeNavId} onNavigate={handleNavigate} />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </header>

        <aside className="sidebar-column">
          <SidebarProfile />
        </aside>

        <main className="main-column">
          <Hero onDownloadCv={downloadCvAndNotify} />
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
      <WhatsAppFloat />
    </>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <ToastProvider>
        <PortfolioContent theme={theme} onToggleTheme={toggleTheme} />
      </ToastProvider>
    </div>
  )
}

export default App

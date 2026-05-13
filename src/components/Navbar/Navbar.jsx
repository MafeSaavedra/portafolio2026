import homeIcon from '../../assets/home.png'
import fileIcon from '../../assets/file.png'
import phoneIcon from '../../assets/phone.png'
import userIcon from '../../assets/User.png'
import toolsIcon from '../../assets/Tools.png'
import portfolioIcon from '../../assets/Portfolio.png'
import heroIcon from '../../assets/hero.png'
import './Navbar.css'

const links = [
  { id: 'inicio', label: 'Inicio', icon: homeIcon },
  { id: 'sobre-mi', label: 'Sobre mí', icon: userIcon },
  { id: 'habilidades', label: 'Habilidades', icon: toolsIcon },
  { id: 'proyectos', label: 'Proyectos', icon: portfolioIcon },
  { id: 'experiencia', label: 'Experiencia', icon: heroIcon },
  { id: 'cv', label: 'Descargar CV', icon: fileIcon },
  { id: 'contacto', label: 'Contacto', icon: phoneIcon },
]

function Navbar({ activeNavId, onNavigate }) {
  const gridColumns = `repeat(${links.length}, minmax(0, 1fr))`

  return (
    <nav
      className="navbar"
      style={{ gridTemplateColumns: gridColumns }}
      aria-label="Navegación principal"
    >
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={`navbar__link${activeNavId === link.id ? ' navbar__link--active' : ''}`}
          aria-label={link.label}
          aria-current={activeNavId === link.id ? 'page' : undefined}
          title={link.label}
          onClick={(e) => onNavigate?.(link.id, e)}
        >
          <img src={link.icon} alt="" className="navbar__icon" />
        </a>
      ))}
    </nav>
  )
}

export default Navbar

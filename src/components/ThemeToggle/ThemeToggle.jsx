import darkIcon from '../../assets/dark.png'

import lightIcon from '../../assets/light.png'

import './ThemeToggle.css'



function ThemeToggle({ theme, onToggle }) {

  const isLight = theme === 'light'

  const icon = isLight ? darkIcon : lightIcon

  const label = isLight ? 'Activar modo oscuro' : 'Activar modo claro'



  return (

    <button

      className="theme-toggle"

      type="button"

      onClick={onToggle}

      aria-label={label}

      title={isLight ? 'Oscuro' : 'Claro'}

    >

      <img src={icon} alt="" className="theme-toggle__icon" />

    </button>

  )

}



export default ThemeToggle


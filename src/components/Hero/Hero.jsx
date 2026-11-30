import Button, { ButtonGroup } from '../Button/Button'
import './Hero.css'

/**
 * @param {object} props
 * @param {() => void} props.onDownloadCv
 */
function Hero({ onDownloadCv }) {
  return (
    <section className="hero-section" id="inicio">
      <p className="kicker">Portafolio personal</p>
      <h1>María Fernanda Saavedra</h1>
      <h3>Desarrolladora Full Stack</h3>
      <p>
        Desarrollo plataformas web modernas enfocadas en automatización,
        experiencia de usuario y optimización de procesos digitales.
      </p>
      <ButtonGroup className="hero-actions" id="cv">
        <Button
          label="Descargar CV"
          href="#"
          onClick={(e) => {
            e.preventDefault()
            onDownloadCv()
          }}
        />
        <Button label="Ver proyectos" href="#proyectos" variant="secondary" />
      </ButtonGroup>
    </section>
  )
}

export default Hero

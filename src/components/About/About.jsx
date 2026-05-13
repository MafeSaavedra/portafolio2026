import SectionTitle from '../SectionTitle/SectionTitle'
import './About.css'

function About() {
  return (
    <section className="section-card" id="sobre-mi">
      <SectionTitle title="Sobre mí" subtitle="Perfil profesional" />
      <p>
        Desarrolladora Full Stack enfocada en construir plataformas web
        modernas, intuitivas y escalables.
      </p>
      <p>
        Experiencia en sistemas clínicos, automatización de procesos y
        soluciones cloud utilizando React, Supabase y AWS.
      </p>
    </section>
  )
}

export default About

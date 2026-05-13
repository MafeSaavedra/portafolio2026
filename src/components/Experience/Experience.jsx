import experience from '../../data/experience'
import SectionTitle from '../SectionTitle/SectionTitle'
import ExperienceIcon from './ExperienceIcon'
import './Experience.css'

function Experience() {
  return (
    <section className="section-card experience-section" id="experiencia">
      <SectionTitle
        title="Enfoque de trabajo"
        subtitle="Lo que hago"
        withOrnament
      />
      <div className="experience-grid">
        {experience.map((item) => (
          <article key={item.id} className="experience-card">
            <div className="experience-card__icon-wrap">
              <ExperienceIcon name={item.icon} />
            </div>
            <h3 className="experience-card__title">{item.title}</h3>
            <span className="experience-card__rule" aria-hidden />
            <p className="experience-card__desc">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience

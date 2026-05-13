import skills from '../../data/skills'
import SectionTitle from '../SectionTitle/SectionTitle'
import './Skills.css'

function Skills() {
  return (
    <section className="section-card skills-section" id="habilidades">
      <SectionTitle title="Habilidades técnicas" subtitle="Tecnologías" />
      <ul className="skill-grid" role="list">
        {skills.map((skill) => (
          <li key={skill} className="skill-pill">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills

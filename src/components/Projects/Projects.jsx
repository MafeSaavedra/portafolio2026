import projects from '../../data/projects'
import ProjectCard from '../ProjectCard/ProjectCard'
import SectionTitle from '../SectionTitle/SectionTitle'
import './Projects.css'

function Projects() {
  return (
    <section className="section-card" id="proyectos">
      <SectionTitle title="Proyectos" subtitle="Trabajo destacado" />
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects

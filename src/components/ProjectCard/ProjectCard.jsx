import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Button, { ButtonGroup } from '../Button/Button'
import './projectCard.tokens.css'
import './ProjectCard.css'

function ProjectCard({ project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const alt =
    project.imageAlt ?? `Vista del proyecto ${project.title}`

  useEffect(() => {
    if (!lightboxOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxOpen])

  const closeLightbox = () => setLightboxOpen(false)

  return (
    <article className="project-card">
      <div className="project-card__media">
        {project.image ? (
          <button
            type="button"
            className="project-card__media-frame project-card__media-trigger"
            onClick={() => setLightboxOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={lightboxOpen}
            aria-label={`Ver imagen completa: ${project.title}`}
          >
            <img src={project.image} alt={alt} loading="lazy" />
          </button>
        ) : (
          <div className="project-card__media-frame">
            <div className="project-card__placeholder" aria-hidden />
          </div>
        )}
      </div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        {project.paragraphs?.length ? (
          <div className="project-card__desc">
            {project.paragraphs.map((block, index) => (
              <p key={index}>{block}</p>
            ))}
          </div>
        ) : (
          <p>{project.description}</p>
        )}
        {project.descriptionBullets?.length ? (
          <ul
            className={`project-card__bullets${
              project.bulletsCheck ? ' project-card__bullets--check' : ''
            }`}
          >
            {project.descriptionBullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <ButtonGroup className="project-links">
          <Button
            label="Demo"
            href={project.demo}
            variant="outline"
            target={
              /^https?:\/\//i.test(project.demo ?? '') ? '_blank' : undefined
            }
          />
          <Button
            label="Código"
            href={project.code}
            target={
              /^https?:\/\//i.test(project.code ?? '') ? '_blank' : undefined
            }
          />
        </ButtonGroup>
      </div>
      {lightboxOpen &&
        project.image &&
        createPortal(
          <div
            className="project-card-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Imagen completa: ${project.title}`}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="project-card-lightbox__close"
              onClick={(e) => {
                e.stopPropagation()
                closeLightbox()
              }}
              aria-label="Cerrar vista ampliada"
            >
              ×
            </button>
            <div
              className="project-card-lightbox__inner"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={project.image} alt={alt} />
            </div>
          </div>,
          document.body,
        )}
    </article>
  )
}

export default ProjectCard
export { projectCardLayout, PROJECT_CARD_HEIGHT_REM } from './projectCardLayout.js'

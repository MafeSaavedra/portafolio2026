import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button, { ButtonGroup } from '../Button/Button'
import { useToast } from '../Toast/useToast'
import { PROJECT_PRIVATE_CODE_TOAST } from '../../data/projects'
import './projectCard.tokens.css'
import './ProjectCard.css'

function getModalPortalRoot() {
  if (typeof document === 'undefined') return null
  return document.querySelector('.app-shell') ?? document.body
}

function ProjectCard({ project }) {
  const { showToast } = useToast()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [demoVideoOpen, setDemoVideoOpen] = useState(false)
  const demoVideoRef = useRef(null)
  const alt =
    project.imageAlt ?? `Vista del proyecto ${project.title}`

  const hasDemoVideo = Boolean(project.demoVideo)
  const demoIsUrl = /^https?:\/\//i.test(project.demo ?? '')

  useEffect(() => {
    if (!lightboxOpen && !demoVideoOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false)
        setDemoVideoOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxOpen, demoVideoOpen])

  useEffect(() => {
    if (demoVideoOpen) return
    const el = demoVideoRef.current
    if (!el) return
    el.pause()
    el.currentTime = 0
  }, [demoVideoOpen])

  const closeLightbox = () => setLightboxOpen(false)
  const closeDemoVideo = () => setDemoVideoOpen(false)

  const codeIsPrivate = project.codePrivate === true
  const codeIsHttp = /^https?:\/\//i.test(project.code ?? '')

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
            <img
              src={project.image}
              alt={alt}
              loading="lazy"
              decoding="async"
            />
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
            label={project.demoLabel ?? 'Demo'}
            href={hasDemoVideo ? '#' : project.demo}
            variant="outline"
            target={!hasDemoVideo && demoIsUrl ? '_blank' : undefined}
            onClick={
              hasDemoVideo
                ? (e) => {
                    e.preventDefault()
                    setDemoVideoOpen(true)
                  }
                : undefined
            }
          />
          <Button
            label="Código"
            href={codeIsPrivate ? '#' : project.code}
            target={
              !codeIsPrivate && codeIsHttp ? '_blank' : undefined
            }
            onClick={
              codeIsPrivate
                ? (e) => {
                    e.preventDefault()
                    showToast(PROJECT_PRIVATE_CODE_TOAST, {
                      multiline: true,
                      durationMs: 7200,
                    })
                  }
                : undefined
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
              <img
                src={project.image}
                alt={alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>,
          getModalPortalRoot() ?? document.body,
        )}
      {demoVideoOpen &&
        project.demoVideo &&
        createPortal(
          <div
            className="project-card-lightbox project-card-lightbox--demo-video"
            role="dialog"
            aria-modal="true"
            aria-label={`Vista demo en video: ${project.title}`}
            onClick={closeDemoVideo}
          >
            <button
              type="button"
              className="project-card-lightbox__close project-card-lightbox__close--lila"
              onClick={(e) => {
                e.stopPropagation()
                closeDemoVideo()
              }}
              aria-label="Cerrar reproducción del demo"
            >
              ×
            </button>
            <div
              className="project-card-lightbox__inner project-card-lightbox__inner--video"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={demoVideoRef}
                className="project-card-demo-video"
                src={project.demoVideo}
                controls
                playsInline
                autoPlay
                preload="metadata"
              >
                Tu navegador no admite reproducción de video HTML5.
              </video>
            </div>
          </div>,
          getModalPortalRoot() ?? document.body,
        )}
    </article>
  )
}

export default ProjectCard

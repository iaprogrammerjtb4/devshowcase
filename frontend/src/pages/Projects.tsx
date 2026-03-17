import { useEffect, useState } from 'react'
import { getProjects } from '../api'
import type { Project } from '../types'
import './Projects.css'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page-loading">Cargando proyectos...</div>

  return (
    <div className="projects-page">
      <h1>Proyectos</h1>
      <p className="projects-intro">Algunos proyectos que reflejan el stack Spring Boot y experiencia full stack.</p>
      <div className="projects-grid">
        {projects.map((p) => (
          <article key={p.id} className="project-card">
            <h3>{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            {p.techStack && (
              <p className="project-tech">
                <span className="label">Stack:</span> {p.techStack}
              </p>
            )}
            <div className="project-links">
              {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer">Repo</a>}
              {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer">Demo</a>}
            </div>
          </article>
        ))}
      </div>
      {projects.length === 0 && !loading && (
        <p className="no-projects">No hay proyectos publicados aún.</p>
      )}
    </div>
  )
}

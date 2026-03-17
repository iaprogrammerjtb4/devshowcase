import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProfile } from '../api'
import type { Profile } from '../types'
import './Home.css'

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page-loading">Cargando...</div>
  if (!profile) return <div className="page-error">No se pudo cargar el perfil.</div>

  return (
    <div className="home">
      <header className="hero">
        <p className="hero-badge">Spring Boot · React · JWT · Docker</p>
        <h1 className="hero-title">{profile.name}</h1>
        <p className="hero-subtitle">{profile.title}</p>
        <p className="hero-bio">{profile.bio}</p>
        {profile.location && <p className="hero-location">{profile.location}</p>}
        <div className="hero-ctas">
          <Link to="/projects" className="btn btn-primary">Ver proyectos</Link>
          <Link to="/contact" className="btn btn-secondary">Contactar</Link>
        </div>
        <div className="hero-links">
          {profile.githubUrl && <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
          {profile.linkedInUrl && <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </header>
      <section className="stack">
        <h2>Stack técnico</h2>
        <ul>
          <li><strong>Backend:</strong> Spring Boot 3, Spring Security, JWT, JPA/Hibernate, PostgreSQL, H2</li>
          <li><strong>Frontend:</strong> React 18, TypeScript, Vite</li>
          <li><strong>DevOps:</strong> Docker, Docker Compose</li>
        </ul>
      </section>
    </div>
  )
}

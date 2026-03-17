import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAdminProjects,
  getContactMessages,
  createProject,
  updateProject,
  deleteProject,
  markMessageRead,
} from '../api'
import type { Project as ProjectType, ContactMessage } from '../types'
import './Admin.css'

export default function Admin() {
  const [projects, setProjects] = useState<ProjectType[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [tab, setTab] = useState<'projects' | 'messages'>('projects')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      navigate('/admin/login', { state: { from: '/admin' } })
      return
    }
    load()
  }, [token, navigate])

  function load() {
    setLoading(true)
    setError('')
    Promise.all([getAdminProjects(), getContactMessages()])
      .then(([projs, msgs]) => {
        setProjects(projs)
        setMessages(msgs)
      })
      .catch(() => {
        setError('No autorizado o error de red.')
        setProjects([])
        setMessages([])
      })
      .finally(() => setLoading(false))
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/admin/login')
  }

  if (!token) return null

  if (loading) return <div className="page-loading">Cargando panel...</div>

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Panel Admin</h1>
        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="admin-tabs">
        <button
          type="button"
          className={tab === 'projects' ? 'active' : ''}
          onClick={() => setTab('projects')}
        >
          Proyectos
        </button>
        <button
          type="button"
          className={tab === 'messages' ? 'active' : ''}
          onClick={() => setTab('messages')}
        >
          Mensajes ({messages.filter((m) => !m.read).length})
        </button>
      </div>
      {tab === 'projects' && (
        <ProjectsTab
          projects={projects}
          onReload={load}
          onError={setError}
        />
      )}
      {tab === 'messages' && (
        <MessagesTab messages={messages} onMarkRead={(id) => markMessageRead(id).then(load)} />
      )}
    </div>
  )
}

function ProjectsTab({
  projects,
  onReload,
  onError,
}: {
  projects: ProjectType[]
  onReload: () => void
  onError: (s: string) => void
}) {
  const [editing, setEditing] = useState<ProjectType | null>(null)
  const [creating, setCreating] = useState(false)

  const handleCreate = async (p: Partial<ProjectType>) => {
    try {
      await createProject({ ...p, sortOrder: p.sortOrder ?? 0, published: p.published ?? true })
      setCreating(false)
      onReload()
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Error')
    }
  }

  const handleUpdate = async (id: number, p: Partial<ProjectType>) => {
    try {
      await updateProject(id, p)
      setEditing(null)
      onReload()
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Error')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este proyecto?')) return
    try {
      await deleteProject(id)
      onReload()
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Error')
    }
  }

  return (
    <div className="admin-section">
      {!creating && (
        <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
          Nuevo proyecto
        </button>
      )}
      {creating && (
        <ProjectForm
          onSave={handleCreate}
          onCancel={() => setCreating(false)}
        />
      )}
      <ul className="admin-list">
        {projects.map((p) => (
          <li key={p.id}>
            {editing?.id === p.id ? (
              <ProjectForm
                initial={editing}
                onSave={(data) => handleUpdate(p.id, data)}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <>
                <div>
                  <strong>{p.title}</strong>
                  {!p.published && <span className="badge">Borrador</span>}
                </div>
                <div className="admin-actions">
                  <button type="button" onClick={() => setEditing(p)}>Editar</button>
                  <button type="button" onClick={() => handleDelete(p.id)} className="danger">
                    Eliminar
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: ProjectType
  onSave: (p: Partial<ProjectType>) => void
  onCancel: () => void
}) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [techStack, setTechStack] = useState(initial?.techStack ?? '')
  const [repoUrl, setRepoUrl] = useState(initial?.repoUrl ?? '')
  const [demoUrl, setDemoUrl] = useState(initial?.demoUrl ?? '')
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? 0)
  const [published, setPublished] = useState(initial?.published ?? true)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      title,
      description,
      techStack,
      repoUrl: repoUrl || undefined,
      demoUrl: demoUrl || undefined,
      sortOrder,
      published,
    })
  }

  return (
    <form className="project-form" onSubmit={submit}>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
      />
      <input
        placeholder="Stack (ej: Spring Boot, React)"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
      />
      <input
        placeholder="URL Repo"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
      />
      <input
        placeholder="URL Demo"
        value={demoUrl}
        onChange={(e) => setDemoUrl(e.target.value)}
      />
      <label>
        Orden: <input
          type="number"
          value={sortOrder}
          onChange={(e) => setSortOrder(Number(e.target.value))}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        Publicado
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Guardar</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

function MessagesTab({
  messages,
  onMarkRead,
}: {
  messages: ContactMessage[]
  onMarkRead: (id: number) => void
}) {
  return (
    <div className="admin-section">
      <ul className="messages-list">
        {messages.map((m) => (
          <li key={m.id} className={m.read ? 'read' : ''}>
            <div className="msg-meta">
              <strong>{m.name}</strong> · {m.email}
              {!m.read && (
                <button type="button" onClick={() => onMarkRead(m.id)} className="mark-read">
                  Marcar leído
                </button>
              )}
            </div>
            <p>{m.message}</p>
            <time>{new Date(m.createdAt).toLocaleString()}</time>
          </li>
        ))}
      </ul>
      {messages.length === 0 && <p className="no-projects">No hay mensajes.</p>}
    </div>
  )
}

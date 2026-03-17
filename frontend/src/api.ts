const API = '/api'

function getToken(): string | null {
  return localStorage.getItem('token')
}

export async function getProfile(): Promise<import('./types').Profile> {
  const r = await fetch(`${API}/profile`)
  if (!r.ok) throw new Error('Failed to load profile')
  return r.json()
}

export async function getProjects(): Promise<import('./types').Project[]> {
  const r = await fetch(`${API}/projects`)
  if (!r.ok) throw new Error('Failed to load projects')
  return r.json()
}

export async function sendContact(data: import('./types').ContactRequest): Promise<void> {
  const r = await fetch(`${API}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!r.ok) throw new Error('Failed to send message')
}

export async function login(username: string, password: string): Promise<import('./types').AuthResponse> {
  const r = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!r.ok) {
    const err = await r.json().catch(() => ({}))
    throw new Error(err.message || 'Login failed')
  }
  return r.json()
}

function authHeaders(): HeadersInit {
  const t = getToken()
  return {
    'Content-Type': 'application/json',
    ...(t ? { Authorization: `Bearer ${t}` } : {}),
  }
}

export async function getAdminProjects(): Promise<import('./types').Project[]> {
  const r = await fetch(`${API}/admin/projects`, { headers: authHeaders() })
  if (!r.ok) throw new Error('Unauthorized')
  return r.json()
}

export async function createProject(p: Partial<import('./types').Project>): Promise<import('./types').Project> {
  const r = await fetch(`${API}/admin/projects`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(p),
  })
  if (!r.ok) throw new Error('Failed to create project')
  return r.json()
}

export async function updateProject(id: number, p: Partial<import('./types').Project>): Promise<import('./types').Project> {
  const r = await fetch(`${API}/admin/projects/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(p),
  })
  if (!r.ok) throw new Error('Failed to update project')
  return r.json()
}

export async function deleteProject(id: number): Promise<void> {
  const r = await fetch(`${API}/admin/projects/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!r.ok) throw new Error('Failed to delete project')
}

export async function getContactMessages(): Promise<import('./types').ContactMessage[]> {
  const r = await fetch(`${API}/admin/contact`, { headers: authHeaders() })
  if (!r.ok) throw new Error('Unauthorized')
  return r.json()
}

export async function markMessageRead(id: number): Promise<void> {
  await fetch(`${API}/admin/contact/${id}/read`, {
    method: 'PATCH',
    headers: authHeaders(),
  })
}

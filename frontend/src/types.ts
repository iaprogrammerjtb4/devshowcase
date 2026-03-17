export interface Profile {
  name: string
  title: string
  bio: string
  email: string
  linkedInUrl?: string
  githubUrl?: string
  location?: string
}

export interface Project {
  id: number
  title: string
  description: string
  techStack?: string
  repoUrl?: string
  demoUrl?: string
  imageUrl?: string
  sortOrder: number
  published: boolean
  createdAt: string
  updatedAt?: string
}

export interface ContactRequest {
  name: string
  email: string
  message: string
}

export interface AuthResponse {
  token: string
  username: string
  role: string
}

export interface ContactMessage {
  id: number
  name: string
  email: string
  message: string
  read: boolean
  createdAt: string
}

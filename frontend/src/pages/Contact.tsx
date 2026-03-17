import { useState } from 'react'
import { sendContact } from '../api'
import './Contact.css'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await sendContact({ name, email, message })
      setStatus('ok')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact-page">
      <h1>Contacto</h1>
      <p className="contact-intro">¿Proyecto o oportunidad? Escríbeme.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            placeholder="Tu nombre"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={255}
            placeholder="tu@email.com"
          />
        </label>
        <label>
          Mensaje
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            maxLength={2000}
            rows={5}
            placeholder="Tu mensaje..."
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando...' : 'Enviar'}
        </button>
        {status === 'ok' && <p className="form-success">Mensaje enviado correctamente.</p>}
        {status === 'error' && <p className="form-error">Error al enviar. Intenta de nuevo.</p>}
      </form>
    </div>
  )
}

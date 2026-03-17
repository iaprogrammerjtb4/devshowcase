import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
import './App.css'

function Nav() {
  const loc = useLocation()
  const isActive = (path: string) => loc.pathname === path ? 'active' : ''
  return (
    <nav className="nav">
      <Link to="/" className="nav-logo">FS</Link>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>Inicio</Link>
        <Link to="/projects" className={isActive('/projects')}>Proyectos</Link>
        <Link to="/contact" className={isActive('/contact')}>Contacto</Link>
        <Link to="/admin" className="nav-admin">Admin</Link>
      </div>
    </nav>
  )
}

function App() {
  return (
    <>
      <Nav />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </>
  )
}

export default App

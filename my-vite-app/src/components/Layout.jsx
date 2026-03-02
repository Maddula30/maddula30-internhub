import { Link, useNavigate } from 'react-router-dom'

export default function Layout({ children }) {
  const navigate = useNavigate()
  const role = localStorage.getItem('role')

  function logout() {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-logo">🎓 RemoteIntern Hub</div>
          <div className="navbar-links">
            <Link to="/">Explore</Link>
            {role === 'student' && <Link to="/student">Dashboard</Link>}
            {role === 'admin' && <Link to="/admin">Admin Panel</Link>}
            {role && <button className="btn btn-secondary" onClick={logout}>Logout</button>}
            {!role && <Link to="/login" className="btn btn-primary">Login</Link>}
          </div>
        </div>
      </nav>

      <div className="main-content">
        {children}
      </div>

      <footer className="footer">
        <p>&copy; 2026 RemoteIntern Hub - Managing Remote Internships | Built with React + Vite</p>
      </footer>
    </div>
  )
}

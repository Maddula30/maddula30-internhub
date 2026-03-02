import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, register } from '../api/api'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('signin') // 'signin' or 'signup'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Sign In form
  const [signInEmail, setSignInEmail] = useState('')
  const [signInPassword, setSignInPassword] = useState('')

  // Sign Up form
  const [signUpEmail, setSignUpEmail] = useState('')
  const [signUpPassword, setSignUpPassword] = useState('')
  const [signUpName, setSignUpName] = useState('')
  const [signUpRole, setSignUpRole] = useState('student')

  const handleSignIn = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(signInEmail, signInPassword)
      if (result.error) {
        setError(result.error)
      } else {
        localStorage.setItem('user', JSON.stringify(result.user))
        localStorage.setItem('role', result.user.role)
        localStorage.setItem('userId', result.user.id)
        const destination = result.user.role === 'admin' ? '/admin' : '/student'
        navigate(destination)
      }
    } catch (err) {
      setError('Network error: ' + (err.message || 'Please check if the server is running on port 3000'))
    } finally {
      setLoading(false)
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!signUpEmail || !signUpPassword || !signUpName) {
      setError('All fields are required')
      return
    }
    if (signUpPassword.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (!signUpEmail.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    setLoading(true)
    try {
      const result = await register(signUpEmail, signUpPassword, signUpName, signUpRole)
      if (result.error) {
        setError(result.error)
      } else {
        setError('')
        alert('Sign up successful! Please sign in.')
        setTab('signin')
        setSignInEmail(signUpEmail)
        setSignUpEmail('')
        setSignUpPassword('')
        setSignUpName('')
      }
    } catch (err) {
      setError('Network error: ' + (err.message || 'Please check if the server is running on port 3000'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🎓 RemoteIntern Hub</h1>
        <p className="login-subtitle">Manage Remote Internships Efficiently</p>

        <div className="tabs">
          <button
            className={`tab ${tab === 'signin' ? 'active' : ''}`}
            onClick={() => {
              setTab('signin')
              setError('')
            }}
          >
            Sign In
          </button>
          <button
            className={`tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => {
              setTab('signup')
              setError('')
            }}
          >
            Sign Up
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {tab === 'signin' ? (
          <form onSubmit={handleSignIn} className="login-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
                placeholder="student@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

            <div className="demo-credentials">
              <p className="demo-title">📝 Demo Credentials:</p>
              <p>
                Student: <code>student@example.com</code> / <code>student123</code>
              </p>
              <p>
                Admin: <code>admin@example.com</code> / <code>admin123</code>
              </p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="login-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={signUpName}
                onChange={(e) => setSignUpName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                placeholder="your@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                placeholder="At least 6 characters"
                required
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <select value={signUpRole} onChange={(e) => setSignUpRole(e.target.value)}>
                <option value="student">Student / Intern</option>
                <option value="admin">Employer / Mentor</option>
              </select>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

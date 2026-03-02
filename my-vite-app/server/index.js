import express from 'express'
import cors from 'cors'
import {
  listInternships,
  getInternship,
  createInternship,
  applyToInternship,
  createTask,
  getTasksForUser,
  postFeedback,
  postProgressReport,
  registerUser,
  loginUser,
  getUserById,
} from './dataStore.js'

const app = express()
app.use(cors())
app.use(express.json())

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  try {
    const { email, password, name, role } = req.body
    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'Missing required fields' })
    }
    const user = registerUser(email, password, name, role)
    if (!user) {
      return res.status(409).json({ error: 'Email already registered' })
    }
    res.json({ success: true, user })
  } catch (err) {
    console.error('Register error:', err)
    res.status(500).json({ error: 'Server error: ' + err.message })
  }
})

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }
    const user = loginUser(email, password)
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    res.json({ success: true, user })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Server error: ' + err.message })
  }
})

app.get('/api/auth/user/:id', (req, res) => {
  const user = getUserById(req.params.id)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }
  res.json(user)
})

// Internship endpoints
app.get('/api/internships', (req, res) => {
  res.json(listInternships())
})

app.post('/api/internships', (req, res) => {
  const rec = createInternship(req.body)
  res.json(rec)
})

app.get('/api/internships/:id', (req, res) => {
  const rec = getInternship(req.params.id)
  if (!rec) return res.status(404).json({ error: 'Not found' })
  res.json(rec)
})

app.post('/api/internships/:id/apply', (req, res) => {
  const updated = applyToInternship(req.params.id, req.body)
  if (!updated) return res.status(404).json({ error: 'Not found' })
  res.json(updated)
})

app.post('/api/internships/:id/tasks', (req, res) => {
  const t = createTask(req.params.id, req.body)
  res.json(t)
})

app.get('/api/users/:id/tasks', (req, res) => {
  res.json(getTasksForUser(req.params.id))
})

app.post('/api/feedback', (req, res) => {
  const r = postFeedback(req.body)
  res.json(r)
})

app.post('/api/progress-reports', (req, res) => {
  const r = postProgressReport(req.body)
  res.json(r)
})

app.get('/health', (req, res) => {
  res.json({ status: 'Server running', time: new Date().toISOString() })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`✅ Server listening on http://localhost:${PORT}`))

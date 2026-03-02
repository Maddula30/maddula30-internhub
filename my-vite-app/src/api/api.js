const BASE = 'http://localhost:3000/api'

// Auth
export async function register(email, password, name, role) {
  const res = await fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name, role }),
  })
  const data = await res.json()
  if (!res.ok) {
    return { error: data.error || 'Registration failed' }
  }
  return data
}

export async function login(email, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json()
  if (!res.ok) {
    return { error: data.error || 'Login failed' }
  }
  return data
}

export async function getUserById(id) {
  const res = await fetch(`${BASE}/auth/user/${id}`)
  return res.json()
}

// Internships
export async function getInternships() {
  const res = await fetch(`${BASE}/internships`)
  return res.json()
}

export async function getInternship(id) {
  const res = await fetch(`${BASE}/internships/${id}`)
  return res.json()
}

export async function createInternship(payload) {
  const res = await fetch(`${BASE}/internships`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return res.json()
}

export async function applyInternship(id, applicant) {
  const res = await fetch(`${BASE}/internships/${id}/apply`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(applicant),
  })
  return res.json()
}

export async function getTasksForUser(userId) {
  const res = await fetch(`${BASE}/users/${userId}/tasks`)
  return res.json()
}

export async function createTask(internshipId, task) {
  const res = await fetch(`${BASE}/internships/${internshipId}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  })
  return res.json()
}

export async function postFeedback(feedback) {
  const res = await fetch(`${BASE}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(feedback),
  })
  return res.json()
}

export async function postProgressReport(report) {
  const res = await fetch(`${BASE}/progress-reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(report),
  })
  return res.json()
}

export default {
  register,
  login,
  getUserById,
  getInternships,
  getInternship,
  createInternship,
  applyInternship,
  getTasksForUser,
  createTask,
  postFeedback,
  postProgressReport,
}

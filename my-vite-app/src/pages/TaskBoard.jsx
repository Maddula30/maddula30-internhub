import { useEffect, useState } from 'react'
import api from '../api/api'

export default function TaskBoard({ userId }) {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    api.getTasksForUser(userId).then(setTasks)
  }, [userId])

  async function add(e) {
    e.preventDefault()
    // demo: create a task assigned to user without internship linkage
    await api.createTask('demo', { title: text, assignedTo: userId, status: 'open' })
    const updated = await api.getTasksForUser(userId)
    setTasks(updated)
    setText('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="card">
      {submitted && <div className="badge badge-success">Task added successfully!</div>}
      
      {tasks.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h4>Your Tasks:</h4>
          <div style={{ marginTop: '15px' }}>
            {tasks.map((t) => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px', marginBottom: '10px', borderLeft: '4px solid #3b82f6' }}>
                <div>
                  <p style={{ fontWeight: '500' }}>{t.title}</p>
                  <p style={{ fontSize: '12px', color: '#999' }}>Status: {t.status}</p>
                </div>
                <span className="badge badge-info">{t.status || 'open'}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={add}>
        <div className="form-group">
          <label>Add New Task:</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="e.g., Complete project documentation" 
              required 
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">Add Task</button>
          </div>
        </div>
      </form>
    </div>
  )
}

import { useState } from 'react'
import api from '../api/api'

export default function ProgressReport({ userId }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [reports, setReports] = useState([])
  const [submitted, setSubmitted] = useState(false)

  async function submit(e) {
    e.preventDefault()
    await api.postProgressReport({
      userId,
      title,
      description,
      submittedAt: new Date().toLocaleString(),
      status: 'Submitted'
    })
    setReports([...reports, { id: Date.now(), title, description, status: 'Submitted' }])
    setTitle('')
    setDescription('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="card" style={{ marginTop: '20px' }}>
      <h3>📊 Submit Progress Report</h3>
      {submitted && <div className="badge badge-success">Report submitted successfully!</div>}
      
      <form onSubmit={submit}>
        <div className="form-group">
          <label>Report Title:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Week 1 Progress" required />
        </div>

        <div className="form-group">
          <label>What did you accomplish?</label>
          <textarea rows="5" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe tasks completed, challenges, and learnings..." required></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Submit Report</button>
      </form>

      {reports.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h4>Recent Reports:</h4>
          {reports.map((r) => (
            <div key={r.id} className="card" style={{ marginTop: '10px', backgroundColor: '#f9fafb' }}>
              <h5>{r.title}</h5>
              <p>{r.description}</p>
              <span className="badge badge-info">{r.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

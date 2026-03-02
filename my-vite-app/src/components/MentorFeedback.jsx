import { useState } from 'react'
import api from '../api/api'

export default function MentorFeedback({ internshipId, studentId, onSubmit }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function submit(e) {
    e.preventDefault()
    await api.postFeedback({ internshipId, studentId, rating, comment, date: new Date().toLocaleString() })
    setSubmitted(true)
    setComment('')
    setRating(5)
    setTimeout(() => setSubmitted(false), 3000)
    if (onSubmit) onSubmit()
  }

  return (
    <div className="card" style={{ marginTop: '20px' }}>
      <h3>📋 Provide Feedback</h3>
      {submitted && <div className="badge badge-success">Feedback submitted successfully!</div>}
      
      <form onSubmit={submit}>
        <div className="form-group">
          <label>Rating (1-10):</label>
          <input type="number" min="1" max="10" value={rating} onChange={(e) => setRating(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Comments:</label>
          <textarea rows="4" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Provide detailed feedback..."></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Submit Feedback</button>
      </form>
    </div>
  )
}

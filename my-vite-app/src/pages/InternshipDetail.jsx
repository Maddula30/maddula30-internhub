import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/api'
import Layout from '../components/Layout'

export default function InternshipDetail() {
  const { id } = useParams()
  const [internship, setInternship] = useState(null)
  const [applied, setApplied] = useState(false)
  const userId = localStorage.getItem('userId') || 'student-1'
  const navigate = useNavigate()

  useEffect(() => {
    api.getInternship(id).then(setInternship)
  }, [id])

  async function apply() {
    await api.applyInternship(id, { userId, name: 'Demo Student' })
    setApplied(true)
    setTimeout(() => navigate('/student'), 2000)
  }

  if (!internship) return <Layout><div className="card" style={{ textAlign: 'center' }}>Loading...</div></Layout>

  return (
    <Layout>
      <div className="card">
        <h2>{internship.title}</h2>
        <p style={{ fontSize: '18px', color: '#667eea', marginBottom: '20px' }}>🏢 {internship.company}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
          <div>
            <p><strong>Duration:</strong> {internship.duration || '3 months'}</p>
            <p><strong>Type:</strong> {internship.type || 'Remote'}</p>
          </div>
          <div>
            <p><strong>Category:</strong> <span className="badge badge-info">{internship.category || 'General'}</span></p>
            <p><strong>Applicants:</strong> {(internship.applicants || []).length}</p>
          </div>
        </div>

        <h4>About this role:</h4>
        <p style={{ lineHeight: '1.8' }}>{internship.description}</p>

        {internship.requirements && (
          <div style={{ marginTop: '20px' }}>
            <h4>Requirements:</h4>
            <ul style={{ marginLeft: '20px' }}>
              {internship.requirements.map((req, i) => <li key={i}>{req}</li>)}
            </ul>
          </div>
        )}

        <div style={{ marginTop: '30px' }}>
          {applied && <div className="badge badge-success">✓ Applied successfully!</div>}
          <button onClick={apply} className="btn btn-primary" disabled={applied}>
            {applied ? 'Applied ✓' : 'Apply Now'}
          </button>
        </div>
      </div>
    </Layout>
  )
}

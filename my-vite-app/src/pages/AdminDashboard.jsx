import { useEffect, useState } from 'react'
import api from '../api/api'
import Layout from '../components/Layout'
import MentorFeedback from '../components/MentorFeedback'

export default function AdminDashboard() {
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState('fullstack')
  const [list, setList] = useState([])
  const [selectedInternship, setSelectedInternship] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    api.getInternships().then(setList)
  }, [])

  async function add(e) {
    e.preventDefault()
    await api.createInternship({ title, company, description: desc, category, requirements: [], applicants: [] })
    const updated = await api.getInternships()
    setList(updated)
    setTitle('')
    setCompany('')
    setDesc('')
    setCategory('fullstack')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <Layout>
      <div>
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', color: 'white', marginBottom: '5px' }}>💼 Admin Panel</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Manage internships and evaluate interns</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
          <div className="card">
            <h3>➕ Create New Internship</h3>
            {submitted && <div className="badge badge-success">Internship created successfully!</div>}
            
            <form onSubmit={add}>
              <div className="form-group">
                <label>Position Title:</label>
                <input type="text" placeholder="e.g., React Developer" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Company:</label>
                <input type="text" placeholder="e.g., Tech Corp" value={company} onChange={(e) => setCompany(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Category:</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="fullstack">Full Stack</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea rows="4" placeholder="Describe the role and responsibilities" value={desc} onChange={(e) => setDesc(e.target.value)} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Create Internship</button>
            </form>
          </div>

          <div className="card">
            <h3>📊 Dashboard Stats</h3>
            <div style={{ marginTop: '20px' }}>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#667eea' }}>{list.length}</p>
              <p style={{ color: '#666' }}>Active Internships</p>
              <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#f59e0b' }}>{list.reduce((sum, i) => sum + (i.applicants || []).length, 0)}</p>
                <p style={{ color: '#666' }}>Total Applicants</p>
              </div>
            </div>
          </div>
        </div>

        <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '22px' }}>📋 Posted Internships</h3>
        <div style={{ display: 'grid', gap: '15px' }}>
          {list.map((i) => (
            <div key={i.id} className="card" style={{ cursor: 'pointer' }} onClick={() => setSelectedInternship(i)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h4>{i.title}</h4>
                  <p style={{ color: '#666' }}>{i.company}</p>
                  <span className="badge badge-info">{i.category || 'General'}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>{(i.applicants || []).length}</p>
                  <p style={{ color: '#666', fontSize: '12px' }}>Applicants</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedInternship && (
          <div className="card" style={{ marginTop: '30px', backgroundColor: '#f9fafb' }}>
            <h3>📝 Evaluate: {selectedInternship.title}</h3>
            <MentorFeedback internshipId={selectedInternship.id} studentId="student-1" />
          </div>
        )}
      </div>
    </Layout>
  )
}

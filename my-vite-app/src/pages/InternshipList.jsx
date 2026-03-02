import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api'
import Layout from '../components/Layout'

export default function InternshipList() {
  const [list, setList] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    api.getInternships().then(setList)
  }, [])

  const filteredList = filter === 'all' ? list : list.filter(i => i.category === filter)

  return (
    <Layout>
      <div>
        <h2 style={{ fontSize: '32px', marginBottom: '10px', color: 'white' }}>🌟 Explore Internships</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '30px' }}>Find your perfect remote internship opportunity</p>

        <div style={{ marginBottom: '30px' }}>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="form-group" style={{ width: '200px' }}>
            <option value="all">All Categories</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="fullstack">Full Stack</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {filteredList.map((i) => (
            <div key={i.id} className="card" style={{ 
              borderLeft: '5px solid #667eea',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '80px', height: '80px', background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)', borderRadius: '0 0 0 80px' }}></div>
              <h3 style={{ marginBottom: '8px', fontSize: '20px', fontWeight: '700' }}>{i.title}</h3>
              <p style={{ color: '#666', marginBottom: '12px', fontSize: '15px' }}>🏢 {i.company}</p>
              <p style={{ marginBottom: '15px', color: '#555', flex: 1, lineHeight: '1.5' }}>{i.description}</p>
              <div style={{ marginBottom: '15px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge badge-info">{i.category || 'General'}</span>
                <span className="badge badge-success">{i.type}</span>
                <span className="badge badge-warning">{i.duration}</span>
              </div>
              <Link to={`/internships/${i.id}`} className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>View Details →</Link>
            </div>
          ))}
        </div>

        {filteredList.length === 0 && (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '18px' }}>No internships found in this category</p>
          </div>
        )}
      </div>
    </Layout>
  )
}

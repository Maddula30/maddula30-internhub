import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api'
import Layout from '../components/Layout'
import TaskBoard from './TaskBoard'
import ProgressReport from '../components/ProgressReport'

export default function StudentDashboard() {
  const [applied, setApplied] = useState([])
  const [stats, setStats] = useState({ tasksCompleted: 0, tasksTotal: 0, avgRating: 0 })
  const userId = localStorage.getItem('userId') || 'student-1'
  const userName = localStorage.getItem('userName') || 'John Doe'

  useEffect(() => {
    // For demo, fetch internships and filter by applications
    api.getInternships().then((list) => {
      const mine = list.filter((i) => (i.applicants || []).some(a => a.userId === userId))
      setApplied(mine)
    })
  }, [userId])

  return (
    <Layout>
      <div>
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', color: 'white', marginBottom: '5px' }}>👋 Welcome, {userName}</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Your internship dashboard</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginBottom: '40px' }}>
          <div className="card" style={{ textAlign: 'center', borderLeft: '5px solid #10b981', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0 0 0 60px' }}></div>
            <h3 style={{ fontSize: '36px', marginBottom: '5px' }}>📝</h3>
            <h3 style={{ fontSize: '32px' }}>{applied.length}</h3>
            <p style={{ color: '#666', marginTop: '5px' }}>Active Applications</p>
          </div>
          <div className="card" style={{ textAlign: 'center', borderLeft: '5px solid #f59e0b', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '60px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '0 0 0 60px' }}></div>
            <h3 style={{ fontSize: '36px', marginBottom: '5px' }}>📊</h3>
            <h3 style={{ fontSize: '32px' }}>{stats.tasksCompleted}/{stats.tasksTotal}</h3>
            <p style={{ color: '#666', marginTop: '5px' }}>Tasks Completed</p>
          </div>
          <div className="card" style={{ textAlign: 'center', borderLeft: '5px solid #3b82f6', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '60px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0 0 0 60px' }}></div>
            <h3 style={{ fontSize: '36px', marginBottom: '5px' }}>⭐</h3>
            <h3 style={{ fontSize: '32px' }}>{stats.avgRating}/10</h3>
            <p style={{ color: '#666', marginTop: '5px' }}>Average Rating</p>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <Link to="/student/internships" style={{ textDecoration: 'none' }}>
            <button className="btn btn-primary" style={{ fontSize: '16px' }}>
              🔍 Browse Internships
            </button>
          </Link>
        </div>

        <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '22px' }}>Your Applications</h3>
        {applied.length === 0 ? (
          <div className="card">
            <p style={{ textAlign: 'center' }}>No active applications yet. Explore internships to apply!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '15px', marginBottom: '40px' }}>
            {applied.map((i) => (
              <div key={i.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4>{i.title}</h4>
                  <p style={{ color: '#666' }}>{i.company}</p>
                </div>
                <span className="badge badge-success">Active</span>
              </div>
            ))}
          </div>
        )}

        <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '22px' }}>📋 Tasks</h3>
        <TaskBoard userId={userId} />

        <ProgressReport userId={userId} />
      </div>
    </Layout>
  )
}

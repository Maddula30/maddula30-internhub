import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import InternshipList from './pages/InternshipList'
import InternshipDetail from './pages/InternshipDetail'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import Login from './pages/Login'

function App() {
  const role = localStorage.getItem('role') || null

  return (
    <Routes>
      {/* Default route - show login if not logged in, otherwise show dashboard */}
      <Route 
        path="/" 
        element={
          role === 'admin' ? <Navigate to="/admin" /> : 
          role === 'student' ? <Navigate to="/student" /> : 
          <Login />
        } 
      />
      <Route path="/login" element={<Login />} />
      <Route
        path="/student"
        element={role === 'student' ? <StudentDashboard /> : <Navigate to="/login" />}
      />
      <Route
        path="/student/internships"
        element={role === 'student' ? <InternshipList /> : <Navigate to="/login" />}
      />
      <Route
        path="/student/internships/:id"
        element={role === 'student' ? <InternshipDetail /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin"
        element={role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />}
      />
    </Routes>
  )
}

export default App

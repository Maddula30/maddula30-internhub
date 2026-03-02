import { Link } from 'react-router-dom'

export default function InternshipCard({ internship }) {
  return (
    <div className="internship-card">
      <h4>{internship.title}</h4>
      <p>{internship.company}</p>
      <Link to={`/internships/${internship.id}`}>Details</Link>
    </div>
  )
}

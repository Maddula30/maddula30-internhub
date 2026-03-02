import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'db.json')

// Initialize DB with sample data
const defaultStore = {
  users: [
    { id: 'u1', email: 'student@example.com', password: 'student123', name: 'John Doe', role: 'student' },
    { id: 'u2', email: 'admin@example.com', password: 'admin123', name: 'Prof. Smith', role: 'admin' }
  ],
  internships: [
    { id: 'i1', title: 'React Developer', company: 'TechCorp', description: 'Build modern React applications with hooks and state management', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['React', 'JavaScript', 'CSS'], applicants: [] },
    { id: 'i2', title: 'Node.js Backend Dev', company: 'CloudSync', description: 'Develop scalable backend APIs and microservices', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['Node.js', 'Express', 'MongoDB'], applicants: [] },
    { id: 'i3', title: 'Full Stack Engineer', company: 'StartupXYZ', description: 'Build end-to-end web applications from frontend to backend', category: 'fullstack', duration: '4 months', type: 'Hybrid', requirements: ['React', 'Node.js', 'Database Design'], applicants: [] },
    { id: 'i4', title: 'Vue.js Frontend', company: 'WebStudio', description: 'Create beautiful UI components using Vue 3 and Nuxt', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['Vue.js', 'JavaScript', 'HTML/CSS'], applicants: [] },
    { id: 'i5', title: 'Python Backend', company: 'DataTech', description: 'Build robust Python backends with Django and FastAPI', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Python', 'Django', 'PostgreSQL'], applicants: [] },
    { id: 'i6', title: 'MERN Stack', company: 'InnovateLab', description: 'MongoDB, Express, React, Node - complete web stack', category: 'fullstack', duration: '5 months', type: 'On-site', requirements: ['React', 'Express', 'MongoDB', 'Node.js'], applicants: [] },
    { id: 'i7', title: 'Angular Developer', company: 'EnterpriseSoft', description: 'Enterprise-level Angular applications with TypeScript', category: 'frontend', duration: '3 months', type: 'Hybrid', requirements: ['Angular', 'TypeScript', 'RxJS'], applicants: [] },
    { id: 'i8', title: 'Java Backend', company: 'FinanceCore', description: 'Build scalable Java applications for financial systems', category: 'backend', duration: '4 months', type: 'On-site', requirements: ['Java', 'Spring Boot', 'SQL'], applicants: [] },
    { id: 'i9', title: 'DevOps Engineer', company: 'CloudOps', description: 'Infrastructure, CI/CD, Docker, and Kubernetes', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['Docker', 'Kubernetes', 'AWS'], applicants: [] },
    { id: 'i10', title: 'Next.js Developer', company: 'ModernWeb', description: 'Build fast, scalable web apps with Next.js and React', category: 'fullstack', duration: '3 months', type: 'Remote', requirements: ['Next.js', 'React', 'Node.js'], applicants: [] },
    { id: 'i11', title: 'UI/UX Developer', company: 'DesignFlow', description: 'Create stunning user interfaces with modern design tools', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['Figma', 'React', 'CSS-in-JS'], applicants: [] },
    { id: 'i12', title: 'Database Engineer', company: 'DataServices', description: 'Optimize and manage large-scale database systems', category: 'backend', duration: '4 months', type: 'Hybrid', requirements: ['SQL', 'MongoDB', 'PostgreSQL'], applicants: [] },
    { id: 'i13', title: 'GraphQL API Dev', company: 'ApiLabs', description: 'Build modern APIs using GraphQL and Apollo', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['GraphQL', 'Node.js', 'Apollo'], applicants: [] },
    { id: 'i14', title: 'TypeScript Specialist', company: 'TechPro', description: 'Advanced TypeScript development for scalable applications', category: 'fullstack', duration: '3 months', type: 'Remote', requirements: ['TypeScript', 'Advanced JavaScript', 'OOP'], applicants: [] },
    { id: 'i15', title: 'Web Performance Optimization', company: 'SpeedForce', description: 'Optimize website performance and user experience', category: 'frontend', duration: '2 months', type: 'Remote', requirements: ['Performance Optimization', 'React', 'Web APIs'], applicants: [] },
    { id: 'i16', title: 'Cybersecurity Developer', company: 'SecureNet', description: 'Build secure applications and implement security best practices', category: 'backend', duration: '4 months', type: 'On-site', requirements: ['Security', 'Authentication', 'Encryption'], applicants: [] },
    { id: 'i17', title: 'Flutter Developer', company: 'MobileFirst', description: 'Build cross-platform mobile apps with Flutter', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['Flutter', 'Dart', 'Mobile Dev'], applicants: [] },
    { id: 'i18', title: 'Rust Backend', company: 'SystemCore', description: 'High-performance backend systems with Rust', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Rust', 'Systems Programming', 'Async'], applicants: [] },
    { id: 'i19', title: 'Machine Learning', company: 'DataScienceHub', description: 'Build ML models and AI solutions', category: 'backend', duration: '5 months', type: 'Hybrid', requirements: ['Python', 'TensorFlow', 'ML'], applicants: [] },
    { id: 'i20', title: 'Kubernetes DevOps', company: 'CloudNative', description: 'Container orchestration and cloud infrastructure', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Kubernetes', 'Docker', 'Cloud'], applicants: [] },
    { id: 'i21', title: 'Svelte Developer', company: 'ModernUI', description: 'Build reactive web apps with Svelte', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['Svelte', 'JavaScript', 'CSS'], applicants: [] },
    { id: 'i22', title: 'AWS Solutions Architect', company: 'CloudMasters', description: 'Design and implement cloud solutions on AWS', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['AWS', 'Cloud Architecture', 'Linux'], applicants: [] },
    { id: 'i23', title: 'WordPress Developer', company: 'WebSolutions', description: 'Build custom WordPress sites and plugins', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['WordPress', 'PHP', 'MySQL'], applicants: [] },
    { id: 'i24', title: 'QA Automation Engineer', company: 'TestPro', description: 'Automated testing and quality assurance', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['Selenium', 'Testing', 'Automation'], applicants: [] },
    { id: 'i25', title: 'Blockchain Developer', company: 'Web3Labs', description: 'Smart contracts and blockchain development', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Solidity', 'Web3', 'Blockchain'], applicants: [] },
    { id: 'i26', title: 'Tableau Data Analyst', company: 'DataViz', description: 'Data visualization and business intelligence', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['Tableau', 'SQL', 'Analytics'], applicants: [] },
    { id: 'i27', title: 'iOS Developer', company: 'AppStudio', description: 'Native iOS app development with Swift', category: 'frontend', duration: '4 months', type: 'Hybrid', requirements: ['Swift', 'iOS', 'Xcode'], applicants: [] },
    { id: 'i28', title: 'Android Developer', company: 'AndroidCorp', description: 'Native Android app development with Kotlin', category: 'frontend', duration: '4 months', type: 'Hybrid', requirements: ['Kotlin', 'Android', 'Java'], applicants: [] },
    { id: 'i29', title: '.NET Developer', company: 'MicrosoftPartner', description: 'C# and .NET framework development', category: 'fullstack', duration: '4 months', type: 'On-site', requirements: ['C#', '.NET', 'SQL Server'], applicants: [] },
    { id: 'i30', title: 'Go Backend', company: 'GolangExperts', description: 'Build scalable services with Go', category: 'backend', duration: '3 months', type: 'Remote', requirements: ['Go', 'Concurrency', 'Microservices'], applicants: [] },
    { id: 'i31', title: 'Elixir Developer', company: 'FunctionalSoft', description: 'Functional programming with Elixir and Phoenix', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Elixir', 'Functional Prog', 'Phoenix'], applicants: [] },
    { id: 'i32', title: 'Shopify Developer', company: 'EcommercePlus', description: 'Build Shopify stores and custom apps', category: 'fullstack', duration: '3 months', type: 'Remote', requirements: ['Shopify', 'Liquid', 'JavaScript'], applicants: [] },
    { id: 'i33', title: 'Figma Designer', company: 'DesignStudio', description: 'UI/UX design with Figma and prototyping', category: 'frontend', duration: '3 months', type: 'Remote', requirements: ['Figma', 'UI Design', 'Prototyping'], applicants: [] },
    { id: 'i34', title: 'Technical Writer', company: 'DocHub', description: 'Write technical documentation and API docs', category: 'frontend', duration: '2 months', type: 'Remote', requirements: ['Writing', 'Documentation', 'API'], applicants: [] },
    { id: 'i35', title: 'Solutions Engineer', company: 'EnterpriseSoft', description: 'Design enterprise software solutions', category: 'fullstack', duration: '4 months', type: 'On-site', requirements: ['System Design', 'Enterprise', 'Consulting'], applicants: [] },
    { id: 'i36', title: 'Scala Developer', company: 'BigDataCorp', description: 'Big data processing with Scala and Spark', category: 'backend', duration: '4 months', type: 'Remote', requirements: ['Scala', 'Spark', 'Big Data'], applicants: [] },
  ],
  tasks: [],
  feedback: [],
  progressReports: [],
}

// Load or create DB file
function loadStore() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf-8')
      return JSON.parse(data)
    }
  } catch (err) {
    console.warn('Could not load DB, using defaults:', err.message)
  }
  return defaultStore
}

let store = loadStore()

// Ensure store is initialized
if (!store || !store.users) {
  console.log('Initializing store with default data...')
  store = JSON.parse(JSON.stringify(defaultStore))
  saveStore()
}

function saveStore() {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(store, null, 2))
  } catch (err) {
    console.error('Error saving store:', err)
  }
}

export function listInternships() {
  return store.internships
}

export function getInternship(id) {
  return store.internships.find((i) => i.id === id)
}

export function createInternship(payload) {
  const id = `i${Date.now()}`
  const rec = { id, ...payload, applicants: [] }
  store.internships.push(rec)
  saveStore()
  return rec
}

export function applyToInternship(id, applicant) {
  const i = getInternship(id)
  if (!i) return null
  i.applicants = i.applicants || []
  i.applicants.push({ id: `a${Date.now()}`, ...applicant })
  saveStore()
  return i
}

export function createTask(internshipId, task) {
  const id = `t${Date.now()}`
  const rec = { id, internshipId, status: 'open', ...task }
  store.tasks.push(rec)
  saveStore()
  return rec
}

export function getTasksForUser(userId) {
  return store.tasks.filter((t) => t.assignedTo === userId)
}

export function postFeedback(fb) {
  const id = `f${Date.now()}`
  const rec = { id, ...fb }
  store.feedback.push(rec)
  saveStore()
  return rec
}

export function postProgressReport(report) {
  const id = `pr${Date.now()}`
  const rec = { id, ...report }
  store.progressReports.push(rec)
  saveStore()
  return rec
}

export function registerUser(email, password, name, role) {
  // Safety check
  if (!store || !store.users) {
    console.error('Store is not initialized!')
    return null
  }
  // Check if user exists
  if (store.users.find(u => u.email === email)) {
    return null
  }
  const id = `u${Date.now()}`
  const user = { id, email, password, name, role }
  store.users.push(user)
  saveStore()
  return user
}

export function loginUser(email, password) {
  // Safety check
  if (!store || !store.users) {
    console.error('Store is not initialized!')
    return null
  }
  const user = store.users.find(u => u.email === email && u.password === password)
  if (!user) return null
  // Return user without password
  const { password: _, ...safeUser } = user
  return safeUser
}

export function getUserById(id) {
  const user = store.users.find(u => u.id === id)
  if (!user) return null
  const { password: _, ...safeUser } = user
  return safeUser
}

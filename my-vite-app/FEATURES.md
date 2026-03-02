# 🎓 RemoteIntern Hub - Remote Internship Management Platform

A comprehensive web application for managing and evaluating remote internships with modern UI, real-time task tracking, mentor feedback, and progress reporting.

---

## ✨ Features

### 🔐 **Authentication System**
- **Sign In / Sign Up** with email and password validation
- Role-based access control (Student / Admin)
- Secure session management with localStorage
- Demo credentials for quick testing

### 📋 **Internship Management**
- **16 diverse internship opportunities** across multiple categories:
  - Frontend (React, Vue.js)
  - Backend (Node.js, Python, Java)
  - Full Stack (MERN, Angular)
  - DevOps, Database, UI/UX, GraphQL, and more
- Filter by category, duration, and type
- Detailed internship view with requirements
- Apply to internships (Students)
- Create new internships (Admins)

### 👨‍💼 **Student Dashboard**
- View all applied internships
- Track application status
- Complete assigned tasks
- Submit progress reports
- Receive mentor feedback and ratings
- Task completion tracking

### 👨‍🏫 **Admin/Mentor Dashboard**
- Create and manage internship postings
- View all applicants and their profiles
- Assign tasks to interns
- Rate interns (1-10 scale)
- Provide detailed feedback
- View platform statistics
- Track overall progress

### 📌 **Task Management**
- Create tasks for specific internships
- Assign tasks to students
- Track task completion status
- Deadline tracking (if applicable)
- Task descriptions and requirements

### 📊 **Progress Tracking**
- Students submit weekly/periodic progress reports
- Detailed report submission with title, description, and attachments
- Track internship milestones
- Progress visualization for admins

### ⭐ **Mentor Feedback System**
- Rate student performance (1-10 scale)
- Provide detailed written feedback
- Track feedback history
- Performance indicators

### 🎨 **Modern UI/UX**
- Gradient backgrounds and smooth animations
- Responsive design for all devices
- Card-based layout for internships
- Form validation with error messages
- Loading states and disabled buttons
- Professional color scheme (purple/indigo)

---

## 🛠️ **Tech Stack**

### **Frontend**
- React 19.2.0
- React Router DOM 6.30.3
- Vite 7.3.1
- Pure CSS (no framework - custom styling)
- ES6+ JavaScript

### **Backend**
- Node.js with Express.js
- CORS middleware for cross-origin requests
- File-based persistent storage (db.json)
- RESTful API endpoints

### **Database**
- JSON file storage with automatic persistence
- In-memory state management
- Structured data models for users, internships, tasks, feedback, and progress reports

---

## 📦 **Project Structure**

```
my-vite-app/
├── src/
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global styles
│   ├── App.css              # App-specific styles
│   ├── api/
│   │   └── api.js           # API wrapper for backend calls
│   ├── components/
│   │   ├── Layout.jsx       # Navbar + Footer wrapper
│   │   ├── MentorFeedback.jsx # Feedback form component
│   │   ├── ProgressReport.jsx # Progress report component
│   │   └── InternshipCard.jsx # Reusable card component
│   └── pages/
│       ├── Login.jsx        # Sign In / Sign Up page
│       ├── Login.css        # Login page styles
│       ├── InternshipList.jsx
│       ├── InternshipDetail.jsx
│       ├── AdminDashboard.jsx
│       ├── StudentDashboard.jsx
│       └── TaskBoard.jsx
│
├── server/
│   ├── index.js             # Express server & API endpoints
│   ├── dataStore.js         # Data management & persistence
│   ├── db.json              # Persistent database file
│   └── package.json         # Server dependencies
│
├── public/                  # Static assets
├── package.json             # Frontend dependencies
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

---

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js (v16 or higher)
- npm or yarn

### **Installation**

1. **Clone or extract the project**
```bash
cd my-vite-app
```

2. **Install Frontend Dependencies**
```bash
npm install
```

3. **Install Server Dependencies**
```bash
cd server
npm install
cd ..
```

### **Running the Application**

#### **Option 1: Start both servers**

Terminal 1 - Start Backend:
```bash
cd server
node index.js
```
Backend runs on: `http://localhost:3000`

Terminal 2 - Start Frontend:
```bash
npm run dev
```
Frontend runs on: `http://localhost:5173`

#### **Option 2: Using npm scripts (if configured)**
```bash
npm run dev:all   # Starts both simultaneously
```

---

## 🔑 **Demo Credentials**

### **Student Account**
- **Email:** `student@example.com`
- **Password:** `student123`

### **Admin/Mentor Account**
- **Email:** `admin@example.com`
- **Password:** `admin123`

---

## 📡 **API Endpoints**

### **Authentication**
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login and get user data
GET    /api/auth/user/:id     - Get user details by ID
```

### **Internships**
```
GET    /api/internships        - List all internships
GET    /api/internships/:id    - Get specific internship
POST   /api/internships        - Create new internship (Admin)
POST   /api/internships/:id/apply - Apply to internship (Student)
```

### **Tasks**
```
POST   /api/internships/:id/tasks - Create task
GET    /api/users/:id/tasks       - Get tasks for user
```

### **Feedback & Reports**
```
POST   /api/feedback              - Submit mentor feedback
POST   /api/progress-reports      - Submit progress report
```

---

## 🎯 **Usage Guide**

### **For Students:**
1. Sign up or login with demo credentials
2. Browse available internships
3. Click on an internship to view details
4. Click "Apply Now" to submit application
5. View your applications in Student Dashboard
6. Complete assigned tasks
7. Submit progress reports
8. View feedback from mentors

### **For Admins:**
1. Login with admin credentials
2. Create new internship postings
3. View all applicants
4. Assign tasks to interns
5. Rate student performance
6. Provide feedback
7. View platform statistics

---

## 🌟 **Key Features Highlights**

### **16 Sample Internships**
- React Developer, Node.js Backend, Full Stack, Vue.js, Python, MERN, Angular, Java, DevOps, Next.js, UI/UX, Database, GraphQL, TypeScript, Web Performance, Cybersecurity

### **Email Validation**
- Sign up requires valid email format
- Prevents duplicate email registrations
- Password minimum 6 characters

### **Persistent Storage**
- All data saved to `server/db.json`
- Survives server restarts
- Real-time updates to file system

### **Responsive Design**
- Works on desktop, tablet, and mobile
- Optimized touch targets
- Flexible layout with CSS flexbox/grid

### **Error Handling**
- Validation error messages
- Network error handling
- Graceful error displays

---

## 🔧 **Configuration**

### **Backend Port**
Default: `3000`
Change in `server/index.js`: `const PORT = process.env.PORT || 3000`

### **Frontend URL**
Default: `http://localhost:5173`
Backend API base: `http://localhost:3000/api`
Change in `src/api/api.js`: `const BASE = 'http://localhost:3000/api'`

---

## 📝 **Database Schema**

### **Users**
```javascript
{
  id: string,
  email: string,
  password: string,
  name: string,
  role: "student" | "admin"
}
```

### **Internships**
```javascript
{
  id: string,
  title: string,
  company: string,
  description: string,
  category: string,
  duration: string,
  type: string,
  requirements: string[],
  applicants: []
}
```

### **Tasks**
```javascript
{
  id: string,
  internshipId: string,
  title: string,
  description: string,
  assignedTo: string,
  completed: boolean,
  createdAt: string
}
```

### **Feedback**
```javascript
{
  id: string,
  studentId: string,
  internshipId: string,
  rating: number,
  feedback: string,
  createdAt: string
}
```

### **Progress Reports**
```javascript
{
  id: string,
  studentId: string,
  internshipId: string,
  title: string,
  description: string,
  submittedAt: string
}
```

---

## 🎨 **Customization**

### **Change Colors**
Edit `src/index.css` and `src/pages/Login.css`:
- Primary: `#667eea` → your color
- Secondary: `#764ba2` → your color

### **Add More Internships**
Edit `server/dataStore.js` and add to `defaultStore.internships`:
```javascript
{
  id: 'i99',
  title: 'Your Title',
  company: 'Company Name',
  description: 'Description',
  category: 'category',
  duration: '3 months',
  type: 'Remote',
  requirements: ['Skill1', 'Skill2'],
  applicants: []
}
```

### **Modify Dashboard**
Edit components in `src/pages/AdminDashboard.jsx` and `src/pages/StudentDashboard.jsx`

---

## 🐛 **Troubleshooting**

### **Port Already in Use**
```bash
# Kill process on port 3000 (Backend)
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173 (Frontend)
lsof -ti:5173 | xargs kill -9
```

### **CORS Errors**
- Ensure backend is running on port 3000
- Check API base URL in `src/api/api.js`

### **Login Fails**
- Verify backend is running: `http://localhost:3000/health`
- Check browser console for errors
- Try demo credentials first

### **Styles Not Loading**
- Clear browser cache
- Restart Vite dev server
- Check `src/index.css` file exists

---

## 📚 **Learning Outcomes**

This project demonstrates:
- ✅ Full-stack web development (Frontend + Backend)
- ✅ React fundamentals (components, hooks, routing)
- ✅ Node.js & Express API development
- ✅ Authentication and authorization
- ✅ File-based data persistence
- ✅ REST API design
- ✅ Responsive UI/UX design
- ✅ Form validation and error handling
- ✅ State management in React
- ✅ API integration with fetch

---

## 📄 **License**

This project is created for educational purposes.

---

## 🤝 **Support**

For issues or questions:
1. Check the Troubleshooting section
2. Review the console for error messages
3. Verify both servers are running
4. Ensure all dependencies are installed

---

## ✅ **Checklist for Deployment**

- [ ] Both servers running (Backend on 3000, Frontend on 5173)
- [ ] Demo credentials working (student@example.com / admin@example.com)
- [ ] Sign In and Sign Up pages functional
- [ ] Student dashboard shows internships
- [ ] Admin dashboard shows creation form
- [ ] Tasks can be created and assigned
- [ ] Feedback system working
- [ ] Progress reports can be submitted
- [ ] Database persists data (check `server/db.json`)

---

**Happy Interning! 🚀**

Made with ❤️ for Remote Internship Management

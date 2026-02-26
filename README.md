# Placement Interaction System

A complete, production-ready React application for managing student placements, job postings, and applications.

## Features

### 🔐 Authentication
- Role-based login (Admin, Student, Employer, Placement Officer)
- Protected routes
- Persistent sessions

### 👨‍💼 Admin Dashboard
- Manage users (CRUD operations)
- Manage job listings
- View placement statistics
- Interactive charts and analytics

### 🎓 Student Dashboard
- Browse available jobs
- Apply to jobs with resume and cover letter
- Track application status
- View profile

### 🏢 Employer Dashboard
- Post new jobs
- View posted jobs
- Manage applications
- Update application status (Applied, Shortlisted, Rejected, Selected)

### 📊 Placement Officer Dashboard
- Track placement records
- Generate comprehensive reports
- View analytics with charts
- Monitor company interactions

## Tech Stack

- **React 18** - Latest version with functional components and hooks
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide React** - Modern icons
- **Context API** - State management

## Project Structure

```
placement-system/
├── public/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Card.js
│   │   ├── Modal.js
│   │   ├── Navbar.js
│   │   ├── Sidebar.js
│   │   └── Table.js
│   ├── context/            # Context providers
│   │   └── AuthContext.js
│   ├── data/               # Mock data
│   │   └── mockData.js
│   ├── layouts/            # Layout components
│   │   └── DashboardLayout.js
│   ├── pages/              # Page components
│   │   ├── AdminDashboard.js
│   │   ├── StudentDashboard.js
│   │   ├── EmployerDashboard.js
│   │   ├── OfficerDashboard.js
│   │   ├── Login.js
│   │   └── ...
│   ├── routes/             # Route protection
│   │   └── ProtectedRoute.js
│   ├── services/           # API services
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Development

1. **Navigate to project directory:**
   ```bash
   cd placement-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Open browser:**
   Navigate to `http://localhost:3000`

## Demo Credentials

Use these credentials to test different roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@placement.com | admin123 |
| Student | student@placement.com | student123 |
| Employer | employer@placement.com | employer123 |
| Placement Officer | officer@placement.com | officer123 |

## Deployment on Vercel

### Method 1: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd placement-system
   vercel
   ```

4. **Follow prompts and deploy to production:**
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings:
     - Framework Preset: Create React App
     - Build Command: `npm run build`
     - Output Directory: `build`
   - Click "Deploy"

3. **Your app will be live at:**
   `https://your-project-name.vercel.app`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Future Backend Integration

### Suggested Improvements

1. **Replace Mock API with Real Backend:**
   - Update `src/services/api.js` to point to your backend API
   - Replace mock data with actual API calls
   - Add proper error handling and loading states

2. **Authentication:**
   - Implement JWT tokens
   - Add refresh token mechanism
   - Secure API endpoints

3. **File Upload:**
   - Add resume upload functionality
   - Integrate with cloud storage (AWS S3, Cloudinary)

4. **Real-time Updates:**
   - Implement WebSocket for live notifications
   - Add real-time application status updates

5. **Email Notifications:**
   - Send email on application submission
   - Notify status changes

6. **Advanced Features:**
   - Search and filter functionality
   - Export reports to PDF/Excel
   - Advanced analytics dashboard
   - Chat/messaging system

### Backend API Endpoints Needed

```
Authentication:
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/register

Users:
GET /api/users
POST /api/users
PUT /api/users/:id
DELETE /api/users/:id

Jobs:
GET /api/jobs
GET /api/jobs/:id
POST /api/jobs
PUT /api/jobs/:id
DELETE /api/jobs/:id

Applications:
GET /api/applications
GET /api/applications/student/:studentId
GET /api/applications/job/:jobId
POST /api/applications
PUT /api/applications/:id/status

Statistics:
GET /api/stats
GET /api/stats/placements
GET /api/stats/reports
```

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using React and Tailwind CSS**

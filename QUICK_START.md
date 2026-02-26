# 🚀 Quick Start Guide

## Get Started in 3 Steps

### Step 1: Navigate to Project
```bash
cd placement-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Application
```bash
npm start
```

**That's it!** The app will open at `http://localhost:3000`

---

## 🔑 Login Credentials

### Admin Access
- **Email:** admin@placement.com
- **Password:** admin123
- **Features:** Manage users, jobs, view statistics

### Student Access
- **Email:** student@placement.com
- **Password:** student123
- **Features:** Browse jobs, apply, track applications

### Employer Access
- **Email:** employer@placement.com
- **Password:** employer123
- **Features:** Post jobs, manage applications

### Placement Officer Access
- **Email:** officer@placement.com
- **Password:** officer123
- **Features:** Track placements, generate reports

---

## 📱 What You'll See

### Login Page
- Clean, modern login interface
- Role-based authentication
- Demo credentials displayed

### After Login (Based on Role)

#### Admin Dashboard
- User management
- Job listings management
- System statistics
- Interactive charts

#### Student Dashboard
- Available jobs
- Application tracking
- Profile management
- Status updates

#### Employer Dashboard
- Post new jobs
- View applications
- Manage candidates
- Update statuses

#### Officer Dashboard
- Placement records
- Analytics & reports
- Company tracking
- Visual charts

---

## 🎯 Quick Actions

### As Student:
1. Login with student credentials
2. Click "Available Jobs" in sidebar
3. Click "Apply Now" on any job
4. Fill the application form
5. Track status in "My Applications"

### As Employer:
1. Login with employer credentials
2. Click "Post Job" in sidebar
3. Fill job details
4. View applications in "Applications"
5. Update application status

### As Admin:
1. Login with admin credentials
2. Click "Manage Users" to add/remove users
3. Click "Manage Jobs" to view all jobs
4. View statistics on dashboard

### As Officer:
1. Login with officer credentials
2. View placement records
3. Check reports with charts
4. Track company interactions

---

## 🛠️ Common Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Install new package
npm install package-name
```

---

## 🌐 Deploy to Vercel (1 Minute)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Done!** Your app is live at `https://your-project.vercel.app`

---

## 📂 Project Structure

```
src/
├── components/     → Reusable UI components
├── pages/          → All page components
├── layouts/        → Layout wrappers
├── context/        → Global state
├── services/       → API calls
├── routes/         → Route protection
└── data/           → Mock data
```

---

## 🎨 Key Features

✅ Role-based dashboards
✅ Job posting & applications
✅ Application tracking
✅ Interactive charts
✅ Responsive design
✅ Modern UI/UX
✅ Mock data included
✅ Ready to deploy

---

## 🐛 Troubleshooting

### Port already in use?
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm start
```

### Dependencies error?
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build error?
```bash
# Clear cache
npm cache clean --force
npm install
npm start
```

---

## 📚 Documentation

- **README.md** - Full project documentation
- **DEPLOYMENT_GUIDE.md** - Detailed deployment steps
- **PROJECT_SUMMARY.md** - Complete feature list

---

## 💡 Tips

1. **Test all roles** - Login with different credentials to see all features
2. **Check responsive** - Resize browser to see mobile view
3. **Explore charts** - Check Reports page for data visualization
4. **Try forms** - Post a job or apply to one
5. **Check navigation** - Use sidebar to explore all pages

---

## 🎉 You're Ready!

Start the app and explore all features. The UI is intuitive and self-explanatory.

**Happy Coding! 🚀**

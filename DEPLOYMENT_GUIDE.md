# Deployment Guide - Placement Interaction System

## 🚀 Quick Start (Local Development)

### Step 1: Navigate to Project
```bash
cd placement-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

---

## 🌐 Deploy to Vercel (Recommended)

### Method 1: Deploy via Vercel Dashboard (Easiest)

#### Step 1: Create GitHub Repository
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Placement System"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/placement-system.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your `placement-system` repository
5. Configure project:
   - **Framework Preset:** Create React App
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Your app will be live at: `https://your-project-name.vercel.app`

### Method 2: Deploy via Vercel CLI

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

#### Step 3: Deploy
```bash
# Navigate to project directory
cd placement-system

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## 🔧 Environment Configuration

### For Production Deployment

Create a `.env.production` file:
```env
REACT_APP_API_URL=https://your-backend-api.com/api
REACT_APP_ENV=production
```

### Add Environment Variables in Vercel:
1. Go to your project in Vercel Dashboard
2. Click "Settings"
3. Click "Environment Variables"
4. Add variables:
   - `REACT_APP_API_URL` = Your backend API URL
   - `REACT_APP_ENV` = production

---

## 📦 Build for Production

### Create Production Build
```bash
npm run build
```

This creates an optimized build in the `build/` folder.

### Test Production Build Locally
```bash
# Install serve globally
npm install -g serve

# Serve the build folder
serve -s build

# Open http://localhost:3000
```

---

## 🌍 Alternative Deployment Options

### Deploy to Netlify

#### Via Netlify Dashboard:
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
5. Click "Deploy site"

#### Via Netlify CLI:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd placement-system
netlify deploy --prod
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/placement-system",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Connect your GitHub repository
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `build`
5. Click "Save and deploy"

---

## 🔍 Troubleshooting

### Issue: Blank page after deployment
**Solution:** Check browser console for errors. Ensure all routes are configured correctly in `vercel.json`

### Issue: 404 on page refresh
**Solution:** The `vercel.json` file handles this. Ensure it's in the root directory.

### Issue: Build fails
**Solution:** 
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment variables not working
**Solution:** 
- Ensure variables start with `REACT_APP_`
- Rebuild after adding environment variables
- Check Vercel dashboard environment variables

---

## 📊 Post-Deployment Checklist

- [ ] Test all user roles (Admin, Student, Employer, Officer)
- [ ] Verify all routes work correctly
- [ ] Test login/logout functionality
- [ ] Check responsive design on mobile
- [ ] Test form submissions
- [ ] Verify charts and data visualization
- [ ] Check browser console for errors
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)

---

## 🔐 Security Recommendations

1. **Never commit sensitive data:**
   - Add `.env` to `.gitignore`
   - Use environment variables for API keys

2. **Enable HTTPS:**
   - Vercel provides HTTPS by default
   - Ensure all API calls use HTTPS

3. **Add rate limiting:**
   - Implement on backend API
   - Prevent brute force attacks

4. **Implement proper authentication:**
   - Use JWT tokens
   - Add token refresh mechanism
   - Implement session timeout

---

## 🎯 Performance Optimization

1. **Code Splitting:**
```javascript
// Use React.lazy for route-based code splitting
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
```

2. **Image Optimization:**
   - Use WebP format
   - Implement lazy loading
   - Compress images

3. **Caching:**
   - Configure service workers
   - Use CDN for static assets

---

## 📈 Monitoring & Analytics

### Add Google Analytics:
```bash
npm install react-ga4
```

### Add Error Tracking (Sentry):
```bash
npm install @sentry/react
```

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically deploys!
```

---

## 📞 Support

If you encounter issues:
1. Check the [Vercel Documentation](https://vercel.com/docs)
2. Review error logs in Vercel Dashboard
3. Check browser console for client-side errors

---

## 🎉 Success!

Your Placement Interaction System is now live and ready to use!

**Live URL:** `https://your-project-name.vercel.app`

Share this URL with users and start managing placements efficiently!

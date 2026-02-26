# 🏗️ Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    PLACEMENT SYSTEM                          │
│                  (React Application)                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   AUTHENTICATION LAYER                       │
│                    (Context API)                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Admin   │  │ Student  │  │ Employer │  │ Officer  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   ADMIN      │   │   STUDENT    │   │  EMPLOYER    │
│  DASHBOARD   │   │  DASHBOARD   │   │  DASHBOARD   │
└──────────────┘   └──────────────┘   └──────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ Manage Users │   │  Browse Jobs │   │  Post Jobs   │
│ Manage Jobs  │   │  Apply Jobs  │   │ View Apps    │
│ Statistics   │   │  Track Apps  │   │ Update Status│
└──────────────┘   └──────────────┘   └──────────────┘
                            │
                            ▼
                   ┌──────────────┐
                   │   OFFICER    │
                   │  DASHBOARD   │
                   └──────────────┘
                            │
                            ▼
                   ┌──────────────┐
                   │   Reports    │
                   │   Records    │
                   │  Companies   │
                   └──────────────┘
```

---

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         APP.JS                               │
│                    (Main Router)                             │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   PUBLIC     │   │  PROTECTED   │   │   LAYOUTS    │
│   ROUTES     │   │   ROUTES     │   │              │
├──────────────┤   ├──────────────┤   ├──────────────┤
│ • Login      │   │ • Admin      │   │ • Dashboard  │
│ • 403 Page   │   │ • Student    │   │   Layout     │
│              │   │ • Employer   │   │ • Sidebar    │
│              │   │ • Officer    │   │ • Navbar     │
└──────────────┘   └──────────────┘   └──────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│  COMPONENTS  │   │   SERVICES   │   │   CONTEXT    │
├──────────────┤   ├──────────────┤   ├──────────────┤
│ • Card       │   │ • API        │   │ • Auth       │
│ • Table      │   │ • Jobs       │   │   Context    │
│ • Modal      │   │ • Users      │   │              │
│ • Navbar     │   │ • Apps       │   │              │
│ • Sidebar    │   │ • Stats      │   │              │
└──────────────┘   └──────────────┘   └──────────────┘
```

---

## Data Flow

```
┌─────────────┐
│    USER     │
│   ACTION    │
└─────────────┘
      │
      ▼
┌─────────────┐
│  COMPONENT  │
│   (Page)    │
└─────────────┘
      │
      ▼
┌─────────────┐
│   SERVICE   │
│  (API Call) │
└─────────────┘
      │
      ▼
┌─────────────┐
│  MOCK DATA  │
│  (Response) │
└─────────────┘
      │
      ▼
┌─────────────┐
│   UPDATE    │
│    STATE    │
└─────────────┘
      │
      ▼
┌─────────────┐
│   RENDER    │
│     UI      │
└─────────────┘
```

---

## Authentication Flow

```
┌─────────────┐
│ Login Page  │
└─────────────┘
      │
      ▼
┌─────────────┐
│   Submit    │
│ Credentials │
└─────────────┘
      │
      ▼
┌─────────────┐
│  Validate   │
│    User     │
└─────────────┘
      │
      ├─── Valid ───────┐
      │                 ▼
      │         ┌─────────────┐
      │         │    Store    │
      │         │  in Context │
      │         └─────────────┘
      │                 │
      │                 ▼
      │         ┌─────────────┐
      │         │   Redirect  │
      │         │  to Role    │
      │         │  Dashboard  │
      │         └─────────────┘
      │
      └─── Invalid ────┐
                       ▼
              ┌─────────────┐
              │    Show     │
              │    Error    │
              └─────────────┘
```

---

## Page Navigation Flow

```
                    ┌─────────────┐
                    │ Login Page  │
                    └─────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│    ADMIN     │   │   STUDENT    │   │  EMPLOYER    │
│  Dashboard   │   │  Dashboard   │   │  Dashboard   │
└──────────────┘   └──────────────┘   └──────────────┘
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ • Users      │   │ • Jobs       │   │ • Post Job   │
│ • Jobs       │   │ • Apply      │   │ • My Jobs    │
│ • Stats      │   │ • Apps       │   │ • Apps       │
│ • Settings   │   │ • Profile    │   │              │
└──────────────┘   └──────────────┘   └──────────────┘
                           │
                           ▼
                   ┌──────────────┐
                   │   OFFICER    │
                   │  Dashboard   │
                   └──────────────┘
                           │
                           ▼
                   ┌──────────────┐
                   │ • Records    │
                   │ • Reports    │
                   │ • Companies  │
                   └──────────────┘
```

---

## File Structure Tree

```
placement-system/
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   │
│   ├── components/
│   │   ├── Card.js
│   │   ├── Modal.js
│   │   ├── Navbar.js
│   │   ├── Sidebar.js
│   │   └── Table.js
│   │
│   ├── context/
│   │   └── AuthContext.js
│   │
│   ├── data/
│   │   └── mockData.js
│   │
│   ├── layouts/
│   │   └── DashboardLayout.js
│   │
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Unauthorized.js
│   │   ├── AdminDashboard.js
│   │   ├── StudentDashboard.js
│   │   ├── EmployerDashboard.js
│   │   ├── OfficerDashboard.js
│   │   └── ... (12 more pages)
│   │
│   ├── routes/
│   │   └── ProtectedRoute.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.js
│   ├── index.js
│   └── index.css
│
├── Documentation/
│   ├── README.md
│   ├── QUICK_START.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── PROJECT_SUMMARY.md
│   ├── FEATURES.md
│   └── FINAL_INSTRUCTIONS.md
│
└── Configuration/
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vercel.json
```

---

## Technology Stack Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYER                          │
├─────────────────────────────────────────────────────────────┤
│  React 18  │  React Router v6  │  Context API               │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                       UI LAYER                               │
├─────────────────────────────────────────────────────────────┤
│  Tailwind CSS  │  Lucide Icons  │  Recharts                 │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                     SERVICE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Axios  │  Mock API  │  Local Storage                       │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                              │
├─────────────────────────────────────────────────────────────┤
│  Mock Data  │  (Ready for Backend API)                      │
└─────────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LOCAL DEVELOPMENT                         │
│                   localhost:3000                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      BUILD PROCESS                           │
│                    npm run build                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    VERCEL DEPLOYMENT                         │
│              https://your-app.vercel.app                     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PRODUCTION READY                          │
│              • HTTPS Enabled                                 │
│              • CDN Distribution                              │
│              • Automatic Deployments                         │
└─────────────────────────────────────────────────────────────┘
```

---

## User Journey Map

### Admin Journey
```
Login → Dashboard → Manage Users → Add/Delete Users
                  → Manage Jobs → View/Delete Jobs
                  → View Statistics → Analyze Data
```

### Student Journey
```
Login → Dashboard → Browse Jobs → View Details → Apply
                  → My Applications → Track Status
                  → Profile → View/Edit Info
```

### Employer Journey
```
Login → Dashboard → Post Job → Fill Form → Submit
                  → My Jobs → View Posted Jobs
                  → Applications → Review → Update Status
```

### Officer Journey
```
Login → Dashboard → Placement Records → View All
                  → Reports → View Charts → Analyze
                  → Companies → Track Interactions
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER REQUEST                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                 AUTHENTICATION CHECK                         │
│              (Context API - useAuth)                         │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
        ┌──────────────┐        ┌──────────────┐
        │ Authenticated│        │      Not     │
        │              │        │ Authenticated│
        └──────────────┘        └──────────────┘
                │                       │
                ▼                       ▼
        ┌──────────────┐        ┌──────────────┐
        │ Role Check   │        │  Redirect    │
        │              │        │  to Login    │
        └──────────────┘        └──────────────┘
                │
    ┌───────────┼───────────┐
    ▼           ▼           ▼
┌────────┐ ┌────────┐ ┌────────┐
│ Admin  │ │Student │ │Employer│
│ Routes │ │ Routes │ │ Routes │
└────────┘ └────────┘ └────────┘
```

---

This architecture ensures:
- ✅ Clean separation of concerns
- ✅ Scalable structure
- ✅ Easy maintenance
- ✅ Secure access control
- ✅ Efficient data flow
- ✅ Professional organization

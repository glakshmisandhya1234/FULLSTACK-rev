// Mock Users
export const mockUsers = [
  { id: 1, email: 'admin@placement.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'student@placement.com', password: 'student123', role: 'student', name: 'John Doe', rollNo: 'CS2021001' },
  { id: 3, email: 'employer@placement.com', password: 'employer123', role: 'employer', name: 'Tech Corp', company: 'Tech Corp Inc.' },
  { id: 4, email: 'officer@placement.com', password: 'officer123', role: 'officer', name: 'Placement Officer' },
];

// Mock Jobs
export const mockJobs = [
  {
    id: 1,
    title: 'Software Engineer',
    company: 'Tech Corp Inc.',
    location: 'Bangalore',
    salary: '₹8-12 LPA',
    type: 'Full-time',
    description: 'Looking for talented software engineers with strong problem-solving skills.',
    requirements: ['B.Tech/B.E in CS/IT', '3+ years experience', 'Strong in DSA'],
    postedDate: '2024-01-15',
    deadline: '2024-02-15',
    status: 'active',
    employerId: 3,
  },
  {
    id: 2,
    title: 'Data Analyst',
    company: 'Data Solutions Ltd.',
    location: 'Mumbai',
    salary: '₹6-10 LPA',
    type: 'Full-time',
    description: 'Seeking data analysts with expertise in Python and SQL.',
    requirements: ['B.Tech/B.E', 'Python, SQL, Excel', 'Good analytical skills'],
    postedDate: '2024-01-20',
    deadline: '2024-02-20',
    status: 'active',
    employerId: 3,
  },
  {
    id: 3,
    title: 'Frontend Developer',
    company: 'Web Innovations',
    location: 'Hyderabad',
    salary: '₹7-11 LPA',
    type: 'Full-time',
    description: 'Looking for creative frontend developers with React expertise.',
    requirements: ['B.Tech/B.E', 'React, JavaScript, CSS', '2+ years experience'],
    postedDate: '2024-01-18',
    deadline: '2024-02-18',
    status: 'active',
    employerId: 3,
  },
];

// Mock Applications
export const mockApplications = [
  {
    id: 1,
    jobId: 1,
    studentId: 2,
    studentName: 'John Doe',
    studentEmail: 'student@placement.com',
    rollNo: 'CS2021001',
    cgpa: '8.5',
    resume: 'resume.pdf',
    coverLetter: 'I am interested in this position...',
    status: 'applied',
    appliedDate: '2024-01-16',
  },
  {
    id: 2,
    jobId: 2,
    studentId: 2,
    studentName: 'John Doe',
    studentEmail: 'student@placement.com',
    rollNo: 'CS2021001',
    cgpa: '8.5',
    resume: 'resume.pdf',
    coverLetter: 'I am interested in this position...',
    status: 'shortlisted',
    appliedDate: '2024-01-21',
  },
];

// Mock Statistics
export const mockStats = {
  totalStudents: 450,
  totalCompanies: 85,
  totalJobs: 120,
  placedStudents: 320,
  activeJobs: 45,
  pendingApplications: 230,
};

// Mock Placement Records
export const mockPlacementRecords = [
  { id: 1, studentName: 'John Doe', company: 'Tech Corp Inc.', package: '12 LPA', date: '2024-01-10' },
  { id: 2, studentName: 'Jane Smith', company: 'Data Solutions Ltd.', package: '10 LPA', date: '2024-01-12' },
  { id: 3, studentName: 'Mike Johnson', company: 'Web Innovations', package: '11 LPA', date: '2024-01-15' },
  { id: 4, studentName: 'Sarah Williams', company: 'Cloud Systems', package: '13 LPA', date: '2024-01-18' },
  { id: 5, studentName: 'David Brown', company: 'AI Labs', package: '15 LPA', date: '2024-01-20' },
];

// Mock Chart Data
export const mockChartData = {
  placementTrends: [
    { month: 'Aug', placements: 45 },
    { month: 'Sep', placements: 52 },
    { month: 'Oct', placements: 68 },
    { month: 'Nov', placements: 75 },
    { month: 'Dec', placements: 80 },
    { month: 'Jan', placements: 95 },
  ],
  departmentWise: [
    { department: 'CSE', placed: 85, total: 100 },
    { department: 'IT', placed: 78, total: 90 },
    { department: 'ECE', placed: 65, total: 95 },
    { department: 'EEE', placed: 55, total: 80 },
    { department: 'MECH', placed: 48, total: 85 },
  ],
  packageDistribution: [
    { range: '0-5 LPA', count: 45 },
    { range: '5-10 LPA', count: 120 },
    { range: '10-15 LPA', count: 95 },
    { range: '15-20 LPA', count: 40 },
    { range: '20+ LPA', count: 20 },
  ],
};

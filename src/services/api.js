import axios from 'axios';
import { mockUsers, mockJobs, mockApplications, mockStats, mockPlacementRecords } from '../data/mockData';

// Mock API base URL (replace with real API later)
const API_BASE_URL = 'http://localhost:3001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  login: async (email, password) => {
    await delay(500);
    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return { success: true, data: userWithoutPassword };
    }
    throw new Error('Invalid credentials');
  },
};

// Jobs API
export const jobsAPI = {
  getAll: async () => {
    await delay(300);
    return { success: true, data: mockJobs };
  },
  
  getById: async (id) => {
    await delay(300);
    const job = mockJobs.find(j => j.id === parseInt(id));
    return { success: true, data: job };
  },
  
  create: async (jobData) => {
    await delay(500);
    const newJob = { id: Date.now(), ...jobData, postedDate: new Date().toISOString().split('T')[0], status: 'active' };
    mockJobs.push(newJob);
    return { success: true, data: newJob };
  },
  
  update: async (id, jobData) => {
    await delay(500);
    const index = mockJobs.findIndex(j => j.id === parseInt(id));
    if (index !== -1) {
      mockJobs[index] = { ...mockJobs[index], ...jobData };
      return { success: true, data: mockJobs[index] };
    }
    throw new Error('Job not found');
  },
  
  delete: async (id) => {
    await delay(500);
    const index = mockJobs.findIndex(j => j.id === parseInt(id));
    if (index !== -1) {
      mockJobs.splice(index, 1);
      return { success: true };
    }
    throw new Error('Job not found');
  },
};

// Applications API
export const applicationsAPI = {
  getAll: async () => {
    await delay(300);
    return { success: true, data: mockApplications };
  },
  
  getByStudent: async (studentId) => {
    await delay(300);
    const apps = mockApplications.filter(a => a.studentId === studentId);
    return { success: true, data: apps };
  },
  
  getByJob: async (jobId) => {
    await delay(300);
    const apps = mockApplications.filter(a => a.jobId === parseInt(jobId));
    return { success: true, data: apps };
  },
  
  create: async (applicationData) => {
    await delay(500);
    const newApp = {
      id: Date.now(),
      ...applicationData,
      status: 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
    };
    mockApplications.push(newApp);
    return { success: true, data: newApp };
  },
  
  updateStatus: async (id, status) => {
    await delay(500);
    const index = mockApplications.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
      mockApplications[index].status = status;
      return { success: true, data: mockApplications[index] };
    }
    throw new Error('Application not found');
  },
};

// Statistics API
export const statsAPI = {
  getAll: async () => {
    await delay(300);
    return { success: true, data: mockStats };
  },
};

// Placement Records API
export const placementAPI = {
  getAll: async () => {
    await delay(300);
    return { success: true, data: mockPlacementRecords };
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    await delay(300);
    return { success: true, data: mockUsers.map(({ password, ...user }) => user) };
  },
  
  create: async (userData) => {
    await delay(500);
    const newUser = { id: Date.now(), ...userData };
    mockUsers.push(newUser);
    return { success: true, data: newUser };
  },
  
  update: async (id, userData) => {
    await delay(500);
    const index = mockUsers.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], ...userData };
      const { password, ...userWithoutPassword } = mockUsers[index];
      return { success: true, data: userWithoutPassword };
    }
    throw new Error('User not found');
  },
  
  delete: async (id) => {
    await delay(500);
    const index = mockUsers.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
      mockUsers.splice(index, 1);
      return { success: true };
    }
    throw new Error('User not found');
  },
};

export default api;

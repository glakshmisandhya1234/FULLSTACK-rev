import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import { Users, Briefcase, TrendingUp, CheckCircle } from 'lucide-react';
import { statsAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockChartData } from '../data/mockData';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await statsAPI.getAll();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={Users}
            color="blue"
            trend={12}
          />
          <Card
            title="Total Companies"
            value={stats?.totalCompanies || 0}
            icon={Briefcase}
            color="green"
            trend={8}
          />
          <Card
            title="Active Jobs"
            value={stats?.activeJobs || 0}
            icon={TrendingUp}
            color="yellow"
            trend={15}
          />
          <Card
            title="Placed Students"
            value={stats?.placedStudents || 0}
            icon={CheckCircle}
            color="purple"
            trend={20}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Placement Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData.placementTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="placements" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Department-wise Placements</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData.departmentWise}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="placed" fill="#10b981" />
                <Bar dataKey="total" fill="#6b7280" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New job posted', company: 'Tech Corp Inc.', time: '2 hours ago' },
              { action: 'Student applied', student: 'John Doe', time: '3 hours ago' },
              { action: 'Application shortlisted', student: 'Jane Smith', time: '5 hours ago' },
              { action: 'New company registered', company: 'Data Solutions Ltd.', time: '1 day ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.company || activity.student}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;

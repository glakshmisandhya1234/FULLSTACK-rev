import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import { Users, Briefcase, TrendingUp, Building2 } from 'lucide-react';
import { statsAPI, placementAPI } from '../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { mockChartData } from '../data/mockData';

const OfficerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, recordsRes] = await Promise.all([
        statsAPI.getAll(),
        placementAPI.getAll(),
      ]);
      setStats(statsRes.data);
      setRecords(recordsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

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
          <h1 className="text-3xl font-bold text-gray-900">Placement Officer Dashboard</h1>
          <p className="text-gray-600 mt-1">Track placement records and generate reports.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={Users}
            color="blue"
          />
          <Card
            title="Companies"
            value={stats?.totalCompanies || 0}
            icon={Building2}
            color="green"
          />
          <Card
            title="Placed Students"
            value={stats?.placedStudents || 0}
            icon={TrendingUp}
            color="purple"
          />
          <Card
            title="Active Jobs"
            value={stats?.activeJobs || 0}
            icon={Briefcase}
            color="yellow"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Package Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockChartData.packageDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ range, percent }) => `${range}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {mockChartData.packageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Placements</h2>
            <div className="space-y-4">
              {records.slice(0, 5).map((record) => (
                <div key={record.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{record.studentName}</h3>
                      <p className="text-sm text-gray-600 mt-1">{record.company}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-600">{record.package}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{record.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Placement Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">
                {((stats?.placedStudents / stats?.totalStudents) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-gray-600 mt-2">Placement Rate</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600">₹10.5 LPA</p>
              <p className="text-sm text-gray-600 mt-2">Average Package</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-600">₹25 LPA</p>
              <p className="text-sm text-gray-600 mt-2">Highest Package</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OfficerDashboard;

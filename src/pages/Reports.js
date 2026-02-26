import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockChartData } from '../data/mockData';

const Reports = () => {
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Placement Reports</h1>
          <p className="text-gray-600 mt-1">Comprehensive analytics and insights.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Placement Trends (Monthly)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockChartData.placementTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="placements" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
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
                <Bar dataKey="placed" fill="#10b981" name="Placed" />
                <Bar dataKey="total" fill="#6b7280" name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>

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
                  outerRadius={100}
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <span className="text-gray-700 font-medium">Placement Rate</span>
                <span className="text-2xl font-bold text-blue-600">71.1%</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <span className="text-gray-700 font-medium">Average Package</span>
                <span className="text-2xl font-bold text-green-600">₹10.5 LPA</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <span className="text-gray-700 font-medium">Highest Package</span>
                <span className="text-2xl font-bold text-purple-600">₹25 LPA</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                <span className="text-gray-700 font-medium">Companies Visited</span>
                <span className="text-2xl font-bold text-yellow-600">85</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Recruiters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { company: 'Tech Corp Inc.', placements: 45, package: '₹12 LPA' },
              { company: 'Data Solutions Ltd.', placements: 38, package: '₹10 LPA' },
              { company: 'Web Innovations', placements: 32, package: '₹11 LPA' },
              { company: 'Cloud Systems', placements: 28, package: '₹13 LPA' },
              { company: 'AI Labs', placements: 25, package: '₹15 LPA' },
              { company: 'Mobile Apps Co.', placements: 22, package: '₹9 LPA' },
            ].map((recruiter, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900">{recruiter.company}</h3>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-600">Placements: {recruiter.placements}</p>
                  <p className="text-sm text-gray-600">Avg Package: {recruiter.package}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reports;

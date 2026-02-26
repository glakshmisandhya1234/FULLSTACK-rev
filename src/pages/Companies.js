import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Table from '../components/Table';
import { Building2, MapPin, Users, Briefcase } from 'lucide-react';

const Companies = () => {
  const [companies] = useState([
    { id: 1, name: 'Tech Corp Inc.', location: 'Bangalore', industry: 'IT Services', employees: '10000+', jobsPosted: 5, placements: 45 },
    { id: 2, name: 'Data Solutions Ltd.', location: 'Mumbai', industry: 'Analytics', employees: '5000-10000', jobsPosted: 3, placements: 38 },
    { id: 3, name: 'Web Innovations', location: 'Hyderabad', industry: 'Web Development', employees: '1000-5000', jobsPosted: 4, placements: 32 },
    { id: 4, name: 'Cloud Systems', location: 'Pune', industry: 'Cloud Computing', employees: '5000-10000', jobsPosted: 3, placements: 28 },
    { id: 5, name: 'AI Labs', location: 'Bangalore', industry: 'Artificial Intelligence', employees: '1000-5000', jobsPosted: 2, placements: 25 },
    { id: 6, name: 'Mobile Apps Co.', location: 'Delhi', industry: 'Mobile Development', employees: '500-1000', jobsPosted: 3, placements: 22 },
  ]);

  const columns = [
    {
      header: 'Company',
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Building2 size={20} className="text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{row.name}</p>
            <p className="text-sm text-gray-500">{row.industry}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Location',
      accessor: 'location',
      render: (row) => (
        <div className="flex items-center text-gray-700">
          <MapPin size={16} className="mr-2 text-gray-400" />
          {row.location}
        </div>
      ),
    },
    {
      header: 'Employees',
      accessor: 'employees',
      render: (row) => (
        <div className="flex items-center text-gray-700">
          <Users size={16} className="mr-2 text-gray-400" />
          {row.employees}
        </div>
      ),
    },
    {
      header: 'Jobs Posted',
      accessor: 'jobsPosted',
      render: (row) => (
        <span className="badge badge-info">{row.jobsPosted}</span>
      ),
    },
    {
      header: 'Placements',
      accessor: 'placements',
      render: (row) => (
        <span className="font-semibold text-green-600">{row.placements}</span>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Company Interactions</h1>
          <p className="text-gray-600 mt-1">Track companies and their recruitment activities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Companies</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{companies.length}</p>
              </div>
              <div className="bg-blue-500 p-4 rounded-lg">
                <Building2 size={24} className="text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Active Jobs</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">20</p>
              </div>
              <div className="bg-green-500 p-4 rounded-lg">
                <Briefcase size={24} className="text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Placements</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">190</p>
              </div>
              <div className="bg-purple-500 p-4 rounded-lg">
                <Users size={24} className="text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Avg. Package</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">₹10.5L</p>
              </div>
              <div className="bg-yellow-500 p-4 rounded-lg">
                <Building2 size={24} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <Table columns={columns} data={companies} />
      </div>
    </DashboardLayout>
  );
};

export default Companies;

import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Table from '../components/Table';
import { placementAPI } from '../services/api';

const PlacementRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await placementAPI.getAll();
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      header: 'Student Name',
      accessor: 'studentName',
    },
    {
      header: 'Company',
      accessor: 'company',
    },
    {
      header: 'Package',
      accessor: 'package',
      render: (row) => (
        <span className="font-semibold text-green-600">{row.package}</span>
      ),
    },
    {
      header: 'Placement Date',
      accessor: 'date',
    },
  ];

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
          <h1 className="text-3xl font-bold text-gray-900">Placement Records</h1>
          <p className="text-gray-600 mt-1">View all student placement records.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-500 text-sm font-medium">Total Placements</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{records.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-500 text-sm font-medium">Average Package</p>
            <p className="text-3xl font-bold text-green-600 mt-2">₹10.5 LPA</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-500 text-sm font-medium">Highest Package</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">₹25 LPA</p>
          </div>
        </div>

        <Table columns={columns} data={records} />
      </div>
    </DashboardLayout>
  );
};

export default PlacementRecords;

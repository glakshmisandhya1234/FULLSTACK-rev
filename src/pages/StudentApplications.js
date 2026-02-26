import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Table from '../components/Table';
import { applicationsAPI, jobsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const StudentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appsRes, jobsRes] = await Promise.all([
        applicationsAPI.getByStudent(user.id),
        jobsAPI.getAll(),
      ]);
      setApplications(appsRes.data);
      setJobs(jobsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getJobTitle = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.title || 'N/A';
  };

  const getCompany = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.company || 'N/A';
  };

  const columns = [
    {
      header: 'Job Title',
      accessor: 'jobId',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{getJobTitle(row.jobId)}</p>
          <p className="text-sm text-gray-500">{getCompany(row.jobId)}</p>
        </div>
      ),
    },
    {
      header: 'Applied Date',
      accessor: 'appliedDate',
    },
    {
      header: 'CGPA',
      accessor: 'cgpa',
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <span className={`badge ${
          row.status === 'applied' ? 'badge-info' :
          row.status === 'shortlisted' ? 'badge-success' :
          row.status === 'rejected' ? 'badge-danger' :
          'badge-warning'
        }`}>
          {row.status.toUpperCase()}
        </span>
      ),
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
          <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
          <p className="text-gray-600 mt-1">Track the status of your job applications.</p>
        </div>

        {applications.length > 0 ? (
          <Table columns={columns} data={applications} />
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">You haven't applied to any jobs yet.</p>
            <p className="text-gray-400 mt-2">Browse available jobs and start applying!</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentApplications;

import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Table from '../components/Table';
import { applicationsAPI, jobsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployerApplications = () => {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, appsRes] = await Promise.all([
        jobsAPI.getAll(),
        applicationsAPI.getAll(),
      ]);
      const myJobs = jobsRes.data.filter(job => job.employerId === user.id);
      setJobs(myJobs);
      
      const myApplications = appsRes.data.filter(app => 
        myJobs.some(job => job.id === app.jobId)
      );
      setApplications(myApplications);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await applicationsAPI.updateStatus(appId, newStatus);
      setApplications(applications.map(app => 
        app.id === appId ? { ...app, status: newStatus } : app
      ));
      alert('Application status updated successfully!');
    } catch (error) {
      alert('Error updating status. Please try again.');
    }
  };

  const getJobTitle = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.title || 'N/A';
  };

  const columns = [
    {
      header: 'Student',
      accessor: 'studentName',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.studentName}</p>
          <p className="text-sm text-gray-500">{row.studentEmail}</p>
        </div>
      ),
    },
    {
      header: 'Job',
      accessor: 'jobId',
      render: (row) => getJobTitle(row.jobId),
    },
    {
      header: 'Roll No',
      accessor: 'rollNo',
    },
    {
      header: 'CGPA',
      accessor: 'cgpa',
    },
    {
      header: 'Applied Date',
      accessor: 'appliedDate',
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusChange(row.id, e.target.value)}
          className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${
            row.status === 'applied' ? 'bg-blue-100 text-blue-800' :
            row.status === 'shortlisted' ? 'bg-green-100 text-green-800' :
            row.status === 'rejected' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}
        >
          <option value="applied">Applied</option>
          <option value="shortlisted">Shortlisted</option>
          <option value="rejected">Rejected</option>
          <option value="selected">Selected</option>
        </select>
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
          <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
          <p className="text-gray-600 mt-1">Review and manage job applications.</p>
        </div>

        {applications.length > 0 ? (
          <Table columns={columns} data={applications} />
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No applications received yet.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployerApplications;

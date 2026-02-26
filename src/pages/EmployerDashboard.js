import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import { Briefcase, Users, CheckCircle, Clock } from 'lucide-react';
import { jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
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

  const getStatusCount = (status) => {
    return applications.filter(app => app.status === status).length;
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
          <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your job postings and applications.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Posted Jobs"
            value={jobs.length}
            icon={Briefcase}
            color="blue"
          />
          <Card
            title="Total Applications"
            value={applications.length}
            icon={Users}
            color="yellow"
          />
          <Card
            title="Shortlisted"
            value={getStatusCount('shortlisted')}
            icon={CheckCircle}
            color="green"
          />
          <Card
            title="Pending Review"
            value={getStatusCount('applied')}
            icon={Clock}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Job Postings</h2>
            <div className="space-y-4">
              {jobs.length > 0 ? (
                jobs.map((job) => {
                  const jobApps = applications.filter(app => app.jobId === job.id);
                  return (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{job.location}</p>
                        </div>
                        <span className="badge badge-success">{job.status}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm text-gray-500">{jobApps.length} applications</span>
                        <span className="text-sm text-gray-500">Posted: {job.postedDate}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center py-8">No jobs posted yet</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Applications</h2>
            <div className="space-y-4">
              {applications.length > 0 ? (
                applications.slice(0, 5).map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  return (
                    <div key={app.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{app.studentName}</h3>
                          <p className="text-sm text-gray-600 mt-1">{job?.title}</p>
                        </div>
                        <span className={`badge ${
                          app.status === 'applied' ? 'badge-info' :
                          app.status === 'shortlisted' ? 'badge-success' :
                          app.status === 'rejected' ? 'badge-danger' :
                          'badge-warning'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm text-gray-500">CGPA: {app.cgpa}</span>
                        <span className="text-sm text-gray-500">{app.appliedDate}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center py-8">No applications yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EmployerDashboard;

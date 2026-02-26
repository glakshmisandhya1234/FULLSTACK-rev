import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import { Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';
import { jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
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
        applicationsAPI.getByStudent(user.id),
      ]);
      setJobs(jobsRes.data);
      setApplications(appsRes.data);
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
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
          <p className="text-gray-600 mt-1">Track your applications and find new opportunities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Available Jobs"
            value={jobs.length}
            icon={Briefcase}
            color="blue"
          />
          <Card
            title="Applications"
            value={applications.length}
            icon={FileText}
            color="yellow"
          />
          <Card
            title="Shortlisted"
            value={getStatusCount('shortlisted')}
            icon={CheckCircle}
            color="green"
          />
          <Card
            title="Pending"
            value={getStatusCount('applied')}
            icon={Clock}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Recent Jobs</h2>
              <Link to="/student/jobs" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {jobs.slice(0, 5).map((job) => (
                <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{job.company}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-gray-500">{job.location}</span>
                    <span className="text-sm font-semibold text-blue-600">{job.salary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">My Applications</h2>
              <Link to="/student/applications" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {applications.length > 0 ? (
                applications.slice(0, 5).map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  return (
                    <div key={app.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{job?.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{job?.company}</p>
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
                      <p className="text-xs text-gray-500 mt-2">Applied on {app.appliedDate}</p>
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

export default StudentDashboard;

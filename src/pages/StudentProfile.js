import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, GraduationCap } from 'lucide-react';

const StudentProfile = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">View and manage your profile information.</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-6 mb-6">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center">
              <User size={48} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <span className="badge badge-info mt-2">{user?.role?.toUpperCase()}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-700">
                <Mail size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <GraduationCap size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Roll Number</p>
                  <p className="font-medium">{user?.rollNo || 'CS2021001'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <Phone size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">+91 9876543210</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-700">
                <MapPin size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">Bangalore, India</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <GraduationCap size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="font-medium">Computer Science</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <GraduationCap size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">CGPA</p>
                  <p className="font-medium">8.5</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS', 'Docker'].map((skill, index) => (
                <span key={index} className="badge badge-info">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <button className="btn-primary">Edit Profile</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfile;

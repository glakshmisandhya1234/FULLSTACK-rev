import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  FileText, 
  Settings, 
  LogOut,
  Building2,
  ClipboardList,
  BarChart3,
  UserCircle,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/admin/users', icon: Users, label: 'Manage Users' },
          { path: '/admin/jobs', icon: Briefcase, label: 'Manage Jobs' },
          { path: '/admin/statistics', icon: BarChart3, label: 'Statistics' },
          { path: '/admin/settings', icon: Settings, label: 'Settings' },
        ];
      case 'student':
        return [
          { path: '/student', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/student/jobs', icon: Briefcase, label: 'Available Jobs' },
          { path: '/student/applications', icon: FileText, label: 'My Applications' },
          { path: '/student/profile', icon: UserCircle, label: 'Profile' },
        ];
      case 'employer':
        return [
          { path: '/employer', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/employer/post-job', icon: Briefcase, label: 'Post Job' },
          { path: '/employer/jobs', icon: Building2, label: 'My Jobs' },
          { path: '/employer/applications', icon: ClipboardList, label: 'Applications' },
        ];
      case 'officer':
        return [
          { path: '/officer', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/officer/records', icon: FileText, label: 'Placement Records' },
          { path: '/officer/reports', icon: BarChart3, label: 'Reports' },
          { path: '/officer/companies', icon: Building2, label: 'Companies' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="relative w-64 min-h-screen">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500"></div>
      
      {/* Glass Effect Overlay */}
      <div className="absolute inset-0 backdrop-blur-xl bg-white/10"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full text-white">
        {/* Logo Section */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
              <Sparkles size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">PlacementHub</h1>
              <p className="text-xs text-white/70 uppercase tracking-wider font-semibold">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-white/20 shadow-lg backdrop-blur-sm'
                    : 'hover:bg-white/10'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-yellow-300' : 'text-white/80 group-hover:text-white'} />
                <span className={`font-medium ${
                  isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                }`}>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-yellow-300 animate-pulse"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-white/20">
          <div className="mb-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center font-bold text-sm">
                {user?.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-xs text-white/60 truncate">{user?.email}</p>
              </div>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm group"
          >
            <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

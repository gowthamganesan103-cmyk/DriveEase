import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardNavbar = ({ onToggleSidebar, title }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title || 'Dashboard'}</h1>
          <p className="text-xs text-slate-400 hidden sm:block">Welcome back, {user?.name || 'User'}!</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Role badge */}
        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
          {user?.role || 'Customer'}
        </span>

        {/* User preview */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            {(user?.name || user?.email || 'U')[0].toUpperCase()}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-bold text-slate-800 leading-tight">{user?.name || 'My Account'}</p>
            <p className="text-xs text-slate-400 truncate max-w-[150px]">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;

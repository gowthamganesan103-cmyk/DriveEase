import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Car,
  LayoutDashboard,
  CalendarCheck,
  Compass,
  PlusCircle,
  DollarSign,
  User,
  LogOut,
  Users,
  KeyRound,
  X,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const DashboardSidebar = ({ isOpen, onClose }) => {
  const { user, isCustomer, isOwner, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { success } = useToast();

  const handleLogout = () => {
    logout();
    success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  // Role based menu items
  let navItems = [];

  if (isCustomer) {
    navItems = [
      { name: 'Overview', path: '/customer/overview', icon: LayoutDashboard },
      { name: 'Browse Cars', path: '/browse', icon: Compass },
      { name: 'My Bookings', path: '/customer/bookings', icon: CalendarCheck },
      { name: 'Active Rental', path: '/customer/active-rental', icon: KeyRound },
      { name: 'Profile', path: '/customer/profile', icon: User },
    ];
  } else if (isOwner) {
    navItems = [
      { name: 'Overview', path: '/owner/overview', icon: LayoutDashboard },
      { name: 'My Cars', path: '/owner/cars', icon: Car },
      { name: 'Add Car', path: '/owner/add-car', icon: PlusCircle },
      { name: 'Bookings', path: '/owner/bookings', icon: CalendarCheck },
      { name: 'Earnings', path: '/owner/earnings', icon: DollarSign },
      { name: 'Profile', path: '/owner/profile', icon: User },
    ];
  } else if (isAdmin) {
    navItems = [
      { name: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
      { name: 'Cars Management', path: '/admin/cars', icon: Car },
      { name: 'Users Management', path: '/admin/users', icon: Users },
      { name: 'All Bookings', path: '/admin/bookings', icon: CalendarCheck },
    ];
  } else {
    // Fallback if role is pending or general
    navItems = [
      { name: 'Overview', path: '/customer/overview', icon: LayoutDashboard },
      { name: 'Browse Cars', path: '/browse', icon: Compass },
      { name: 'My Bookings', path: '/customer/bookings', icon: CalendarCheck },
      { name: 'Profile', path: '/customer/profile', icon: User },
    ];
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="h-18 px-6 flex items-center justify-between border-b border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Car className="w-5 h-5" />
            </div>
            <span className="text-xl font-black text-white tracking-tight">
              Drive<span className="text-blue-500">Ease</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Role Card */}
        <div className="px-5 py-4 border-b border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-base shrink-0">
              {(user?.name || user?.email || 'U')[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {user?.role || 'Customer'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <Compass className="w-5 h-5 text-slate-400" />
            <span>Public Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  KeyRound,
  CheckCircle2,
  Clock,
  Car,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Compass,
  AlertCircle
} from 'lucide-react';
import { bookingService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import BookingCard from '../../components/bookings/BookingCard';
import CheckInModal from '../../components/bookings/CheckInModal';
import CheckOutModal from '../../components/bookings/CheckOutModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const CustomerOverviewPage = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check-in and check-out modals
  const [checkInBooking, setCheckInBooking] = useState(null);
  const [checkOutBooking, setCheckOutBooking] = useState(null);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getMyBookings();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      setBookings(list);
    } catch (err) {
      console.warn('Backend bookings fetch note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const bookedCount = bookings.filter((b) => (b.status || '').toUpperCase() === 'BOOKED').length;
  const ongoingCount = bookings.filter((b) => (b.status || '').toUpperCase() === 'ONGOING').length;
  const completedCount = bookings.filter((b) => (b.status || '').toUpperCase() === 'COMPLETED').length;

  const recentBookings = [...bookings].slice(0, 3);
  const activeRental = bookings.find((b) => (b.status || '').toUpperCase() === 'ONGOING');

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-soft relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
            Customer Dashboard
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            Hello, {user?.name || 'Driver'}!
          </h2>
          <p className="text-sm text-blue-100 mt-2 leading-relaxed">
            Manage your car rentals, initiate contactless check-ins, or explore our latest premium fleet.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/browse"
              className="px-5 py-2.5 rounded-xl bg-white text-blue-700 font-bold text-xs hover:bg-blue-50 transition shadow-sm flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              <span>Browse New Cars</span>
            </Link>
            <Link
              to="/customer/bookings"
              className="px-5 py-2.5 rounded-xl bg-blue-600/60 hover:bg-blue-600 text-white font-semibold text-xs border border-white/20 transition flex items-center gap-1.5"
            >
              <span>View All Bookings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Decorative background shape */}
        <div className="absolute right-0 top-0 bottom-0 w-80 opacity-15 pointer-events-none">
          <Car className="w-full h-full text-white" />
        </div>
      </div>

      {/* Active Rental Alert banner if any */}
      {activeRental && (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-900">
                You have an Active Rental in progress!
              </h4>
              <p className="text-xs text-emerald-700">
                {activeRental.car?.brand} {activeRental.car?.model} (ID: #{activeRental.id})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              to="/customer/active-rental"
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition text-center"
            >
              View Active Rental
            </Link>
            <button
              onClick={() => setCheckOutBooking(activeRental)}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-emerald-300 text-emerald-800 font-semibold text-xs hover:bg-emerald-100 transition text-center"
            >
              Check-out
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Bookings"
          value={bookings.length}
          icon={Calendar}
          subtitle="All-time trips"
          color="blue"
        />
        <StatCard
          title="Upcoming Trips"
          value={bookedCount}
          icon={Clock}
          subtitle="Ready for check-in"
          color="indigo"
        />
        <StatCard
          title="Active Rentals"
          value={ongoingCount}
          icon={KeyRound}
          subtitle="Currently on road"
          color="emerald"
        />
        <StatCard
          title="Completed Trips"
          value={completedCount}
          icon={CheckCircle2}
          subtitle="Returned safely"
          color="purple"
        />
      </div>

      {/* Recent Bookings & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Bookings</h3>
            <Link
              to="/customer/bookings"
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>See all ({bookings.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner size="md" text="Loading recent trips..." />
          ) : recentBookings.length > 0 ? (
            <div className="space-y-4">
              {recentBookings.map((b) => (
                <BookingCard
                  key={b.id}
                  booking={b}
                  onCheckIn={(booking) => setCheckInBooking(booking)}
                  onCheckOut={(booking) => setCheckOutBooking(booking)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Calendar}
              title="No bookings yet"
              description="You haven't made any reservations. Discover available vehicles and plan your first trip."
              actionText="Browse Available Cars"
              actionLink="/browse"
            />
          )}
        </div>

        {/* Quick Actions & Tips (1 col) */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Quick Actions</h3>
            <div className="space-y-2.5">
              <Link
                to="/browse"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-blue-600">Find a Car</h5>
                    <p className="text-[11px] text-slate-400">Search 500+ verified vehicles</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-blue-600 transition" />
              </Link>

              <Link
                to="/customer/bookings"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Manage Bookings</h5>
                    <p className="text-[11px] text-slate-400">Check-in and check-out</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-indigo-600 transition" />
              </Link>

              <Link
                to="/customer/profile"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-purple-600">Profile & ID</h5>
                    <p className="text-[11px] text-slate-400">Manage license and contact details</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-purple-600 transition" />
              </Link>
            </div>
          </div>

          {/* Rental Guidelines Card */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-3xl p-5 text-blue-900 space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Rental Guidelines</span>
            </div>
            <ul className="text-xs text-blue-800 space-y-2 list-disc list-inside">
              <li>Digital Check-in unlocks vehicle ignition instructions.</li>
              <li>15-minute grace period on returns.</li>
              <li>Late fee of ₹300 per chargeable hour applies thereafter.</li>
              <li>Drive responsibly and keep fuel tank matched to check-in.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Check-in Modal */}
      {checkInBooking && (
        <CheckInModal
          booking={checkInBooking}
          isOpen={!!checkInBooking}
          onClose={() => setCheckInBooking(null)}
          onSuccess={() => loadBookings()}
        />
      )}

      {/* Check-out Modal */}
      {checkOutBooking && (
        <CheckOutModal
          booking={checkOutBooking}
          isOpen={!!checkOutBooking}
          onClose={() => setCheckOutBooking(null)}
          onSuccess={() => loadBookings()}
        />
      )}
    </div>
  );
};

export default CustomerOverviewPage;

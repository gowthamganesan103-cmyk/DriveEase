import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  CalendarCheck,
  DollarSign,
  TrendingUp,
  PlusCircle,
  KeyRound,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { carService, bookingService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const OwnerOverviewPage = () => {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [carsRes, bookingsRes] = await Promise.allSettled([
        carService.getMyCars(),
        bookingService.getOwnerBookings(),
      ]);

      if (carsRes.status === 'fulfilled' && carsRes.value.data) {
        setCars(Array.isArray(carsRes.value.data) ? carsRes.value.data : []);
      }
      if (bookingsRes.status === 'fulfilled' && bookingsRes.value.data) {
        setBookings(Array.isArray(bookingsRes.value.data) ? bookingsRes.value.data : []);
      }
    } catch (err) {
      console.warn('Backend load note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalCars = cars.length;
  const availableCars = cars.filter((c) => c.available !== false && c.status !== 'RENTED').length;
  const rentedCars = cars.filter((c) => c.available === false || c.status === 'RENTED').length;
  const totalBookings = bookings.length;

  const totalEarnings = bookings.reduce((sum, b) => {
    return sum + Number(b.totalAmount || b.amount || 0) + Number(b.extraCharge || 0);
  }, 0);

  const recentBookings = [...bookings].slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-navy-900 to-blue-950 rounded-3xl p-6 sm:p-8 text-white shadow-soft relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
            Host & Fleet Management
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            Welcome, Host {user?.name || 'Partner'}!
          </h2>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Monitor vehicle availability, handle incoming reservations, and scale your car rental earnings with DriveEase.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/owner/add-car"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition shadow-md flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List New Car</span>
            </Link>
            <Link
              to="/owner/cars"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition"
            >
              Manage Fleet
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Cars"
          value={totalCars}
          icon={Car}
          subtitle="Listed in fleet"
          color="blue"
        />
        <StatCard
          title="Available Now"
          value={availableCars}
          icon={CheckCircle}
          subtitle="Ready for rental"
          color="emerald"
        />
        <StatCard
          title="Currently Rented"
          value={rentedCars}
          icon={KeyRound}
          subtitle="Active on road"
          color="amber"
        />
        <StatCard
          title="Total Bookings"
          value={totalBookings}
          icon={CalendarCheck}
          subtitle="Trip reservations"
          color="indigo"
        />
        <StatCard
          title="Total Earnings"
          value={formatCurrency(totalEarnings)}
          icon={DollarSign}
          subtitle="Gross host revenue"
          color="purple"
        />
      </div>

      {/* Recent Booking Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Booking Activity</h3>
          <Link
            to="/owner/bookings"
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All ({bookings.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner size="md" text="Loading booking data..." />
        ) : recentBookings.length > 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                  <tr>
                    <th className="py-3.5 px-4">Booking ID</th>
                    <th className="py-3.5 px-4">Vehicle</th>
                    <th className="py-3.5 px-4">Trip Dates</th>
                    <th className="py-3.5 px-4">Amount</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {recentBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50 transition">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">#{b.id}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{b.car?.brand} {b.car?.model}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{b.car?.registrationNumber}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-500">
                        {formatDateTime(b.bookingStart || b.startDate)}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {formatCurrency(b.totalAmount)}
                        {b.extraCharge > 0 && (
                          <span className="text-[10px] text-rose-600 block">
                            +{formatCurrency(b.extraCharge)} late
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <EmptyState
            icon={CalendarCheck}
            title="No Bookings Yet"
            description="When customers reserve your vehicles, their bookings and check-in statuses will appear here."
            actionText="Add Another Car"
            actionLink="/owner/add-car"
          />
        )}
      </div>
    </div>
  );
};

export default OwnerOverviewPage;

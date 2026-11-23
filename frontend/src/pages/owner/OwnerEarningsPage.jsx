import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Calendar, ArrowUpRight, ShieldCheck, Download } from 'lucide-react';
import { bookingService } from '../../services/api';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const OwnerEarningsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarnings();
  }, []);

  const fetchEarnings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getOwnerBookings();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      setBookings(list);
    } catch (err) {
      console.warn('Earnings load note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = bookings.reduce((sum, b) => {
    return sum + Number(b.totalAmount || 0) + Number(b.extraCharge || 0);
  }, 0);

  const completedRevenue = bookings
    .filter((b) => (b.status || '').toUpperCase() === 'COMPLETED')
    .reduce((sum, b) => sum + Number(b.totalAmount || 0) + Number(b.extraCharge || 0), 0);

  const pendingPayouts = totalRevenue - completedRevenue;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Host Earnings & Payouts
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review your gross rental earnings, late fee collections, and payout schedules.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          title="Total Gross Revenue"
          value={formatCurrency(totalRevenue)}
          icon={DollarSign}
          subtitle="All car rentals"
          color="emerald"
        />
        <StatCard
          title="Completed Payouts"
          value={formatCurrency(completedRevenue)}
          icon={TrendingUp}
          subtitle="Disbursed to bank"
          color="blue"
        />
        <StatCard
          title="In Escrow / Active"
          value={formatCurrency(pendingPayouts)}
          icon={Calendar}
          subtitle="Ongoing & booked trips"
          color="amber"
        />
      </div>

      {/* Payout Breakdown List */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Earnings Transaction History</h3>
          <span className="text-xs text-slate-400 font-medium">Auto-credited every Monday</span>
        </div>

        {loading ? (
          <LoadingSpinner size="md" text="Loading transactions..." />
        ) : bookings.length > 0 ? (
          <div className="divide-y divide-slate-100 text-xs">
            {bookings.map((b) => (
              <div key={b.id} className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">
                    Booking #{b.id} • {b.car?.brand} {b.car?.model}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {formatDateTime(b.bookingEnd || b.endDate)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-extrabold text-slate-900 text-sm">
                    {formatCurrency(b.totalAmount)}
                  </div>
                  {b.extraCharge > 0 && (
                    <span className="text-[10px] text-emerald-600 font-bold block">
                      +{formatCurrency(b.extraCharge)} late fee collected
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 py-4 text-center">No transactions recorded yet.</p>
        )}
      </div>
    </div>
  );
};

export default OwnerEarningsPage;

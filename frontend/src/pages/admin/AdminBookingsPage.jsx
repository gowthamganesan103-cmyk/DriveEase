import React, { useState, useEffect } from 'react';
import { bookingService } from '../../services/api';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { CalendarCheck, Search } from 'lucide-react';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService.getMyBookings().then((res) => {
      const list = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setBookings(list);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Platform Bookings Overview
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor all rental bookings across customer reservations and host fleets.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner size="lg" text="Loading booking logs..." />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-4 px-5">Booking ID</th>
                <th className="py-4 px-5">Car</th>
                <th className="py-4 px-5">Scheduled Dates</th>
                <th className="py-4 px-5">Check-in / Check-out</th>
                <th className="py-4 px-5">Amount</th>
                <th className="py-4 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {bookings.length > 0 ? (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-5 font-mono font-bold text-slate-900">#{b.id}</td>
                    <td className="py-4 px-5 font-bold text-slate-900">
                      {b.car?.brand} {b.car?.model}
                    </td>
                    <td className="py-4 px-5 text-slate-600">
                      <div>{formatDateTime(b.bookingStart || b.startDate)}</div>
                      <div className="text-slate-400">to {formatDateTime(b.bookingEnd || b.endDate)}</div>
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      <div>In: {b.checkInTime ? formatDateTime(b.checkInTime) : 'Pending'}</div>
                      <div>Out: {b.checkOutTime ? formatDateTime(b.checkOutTime) : 'Pending'}</div>
                    </td>
                    <td className="py-4 px-5 font-bold text-slate-900">
                      {formatCurrency(b.totalAmount)}
                    </td>
                    <td className="py-4 px-5">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No platform bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookingsPage;

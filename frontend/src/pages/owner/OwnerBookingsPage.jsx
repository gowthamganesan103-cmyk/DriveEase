import React, { useState, useEffect } from 'react';
import { bookingService } from '../../services/api';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { CalendarCheck, Search } from 'lucide-react';

const OwnerBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await bookingService.getOwnerBookings();

      console.log('Owner bookings API response:', res.data);

      const list = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.content)
          ? res.data.content
          : [];

      setBookings(list);
    } catch (err) {
      console.error('Failed to load owner bookings:', err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = bookings.filter((b) => {
    const status = (b.status || '').toUpperCase();

    if (statusFilter !== 'ALL' && status !== statusFilter) {
      return false;
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const id = String(b.id ?? '');

      const carName = `${b.car?.brand || ''} ${b.car?.model || ''}`.toLowerCase();

      const user = `${b.customerName || b.user?.name || b.user?.email || ''}`.toLowerCase();

      if (!id.includes(q) && !carName.includes(q) && !user.includes(q)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Fleet Bookings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track customer reservations, check-ins, return timestamps, and revenue.
          </p>
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-2xl shadow-xs">
          {['ALL', 'BOOKED', 'ONGOING', 'COMPLETED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition capitalize ${
                statusFilter === tab
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab === 'ALL' ? 'All' : tab.toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Search box */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />

        <input
          type="text"
          placeholder="Search by booking ID, car model, customer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden"
        />

        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Bookings Table */}
      {loading ? (
        <LoadingSpinner size="lg" text="Retrieving fleet bookings..." />
      ) : filtered.length > 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="py-4 px-5">ID</th>
                  <th className="py-4 px-5">Vehicle</th>
                  <th className="py-4 px-5">Customer</th>
                  <th className="py-4 px-5">Trip Dates</th>
                  <th className="py-4 px-5">Check-in / Out</th>
                  <th className="py-4 px-5">Amount & Extra</th>
                  <th className="py-4 px-5">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filtered.map((b) => {
                  const car = b.car || {};
                  const carImg = getCarImage(car);

                  return (
                    <tr key={b.id} className="hover:bg-slate-50 transition">
                      <td className="py-4 px-5 font-mono font-bold text-slate-900">
                        #{b.id}
                      </td>

                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={carImg}
                            alt="car"
                            className="w-12 h-9 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-bold text-slate-900">
                              {car.brand} {car.model}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              {car.registrationNumber}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5">
                        <div className="font-bold text-slate-900">
                          {b.customerName || b.user?.name || 'Customer'}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {b.customerPhone || b.user?.email || 'Confidential'}
                        </div>
                      </td>

                      <td className="py-4 px-5 text-slate-600">
                        <div>
                          Start: {formatDateTime(b.bookingStart || b.startDate)}
                        </div>
                        <div className="text-slate-400">
                          End: {formatDateTime(b.bookingEnd || b.endDate)}
                        </div>
                      </td>

                      <td className="py-4 px-5 text-slate-500">
                        <div>
                          In: {b.checkInTime ? formatDateTime(b.checkInTime) : 'Pending'}
                        </div>
                        <div>
                          Out: {b.checkOutTime ? formatDateTime(b.checkOutTime) : 'Pending'}
                        </div>
                      </td>

                      <td className="py-4 px-5 font-bold text-slate-900">
                        <div>{formatCurrency(b.totalAmount)}</div>
                        {b.extraCharge > 0 && (
                          <span className="text-[10px] text-rose-600 font-bold block">
                            +{formatCurrency(b.extraCharge)} Late
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-5">
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={CalendarCheck}
          title="No bookings match your filter"
          description="Adjust your search query or status filter to see other bookings."
          actionText="Reset Filter"
          onAction={() => {
            setStatusFilter('ALL');
            setSearchQuery('');
          }}
        />
      )}
    </div>
  );
};

export default OwnerBookingsPage;
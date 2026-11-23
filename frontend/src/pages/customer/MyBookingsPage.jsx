
import React, { useState, useEffect } from 'react';
import { bookingService } from '../../services/api';
import BookingCard from '../../components/bookings/BookingCard';
import CheckInModal from '../../components/bookings/CheckInModal';
import CheckOutModal from '../../components/bookings/CheckOutModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { Calendar, Search } from 'lucide-react';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [checkInBooking, setCheckInBooking] = useState(null);
  const [checkOutBooking, setCheckOutBooking] = useState(null);

  // Cancellation state
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getMyBookings();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      setBookings(list);
    } catch (err) {
      console.warn('Backend fetch bookings notice:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cancel booking
  const handleCancelBooking = async (booking) => {
    const status = (booking.status || '').toUpperCase();

    if (status !== 'BOOKED') {
      alert('Only booked reservations can be cancelled.');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to cancel Booking #${booking.id}?`
    );

    if (!confirmed) return;

    try {
      setCancellingId(booking.id);

      await bookingService.cancelBooking(booking.id);

      alert('Booking cancelled successfully!');

      await fetchBookings();
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to cancel booking.';
      alert(message);
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const status = (b.status || '').toUpperCase();

    if (statusFilter !== 'ALL' && status !== statusFilter) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const brand = (b.car?.brand || b.carBrand || '').toLowerCase();
      const model = (b.car?.model || b.carModel || '').toLowerCase();
      const id = String(b.id);

      if (!brand.includes(q) && !model.includes(q) && !id.includes(q)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            My Bookings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track and manage your upcoming, active, and completed car reservations.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-2xl shadow-xs">
          {['ALL', 'BOOKED', 'ONGOING', 'COMPLETED', 'CANCELLED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition capitalize ${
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

      {/* Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
        <input
          type="text"
          placeholder="Filter by booking ID, car brand, or model..."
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

      {/* Bookings List */}
      {loading ? (
        <LoadingSpinner size="lg" text="Retrieving your bookings..." />
      ) : filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="space-y-2">
              <BookingCard
                booking={booking}
                onCheckIn={(b) => setCheckInBooking(b)}
                onCheckOut={(b) => setCheckOutBooking(b)}
              />

              {/* Cancel button - only for BOOKED bookings */}
              {(booking.status || '').toUpperCase() === 'BOOKED' && (
                <div className="flex justify-end px-2">
                  <button
                    onClick={() => handleCancelBooking(booking)}
                    disabled={cancellingId === booking.id}
                    className="px-4 py-2 rounded-xl text-sm font-bold text-red-600 border border-red-200 bg-white hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {cancellingId === booking.id
                      ? 'Cancelling...'
                      : 'Cancel Booking'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Calendar}
          title={
            statusFilter === 'ALL'
              ? 'No bookings found'
              : `No ${statusFilter.toLowerCase()} bookings`
          }
          description={
            statusFilter === 'ALL'
              ? "You haven't reserved any vehicles yet. Explore our fleet and rent your first car today!"
              : `There are currently no bookings with the status "${statusFilter}".`
          }
          actionText="Browse Available Cars"
          actionLink="/browse"
        />
      )}

      {/* Check-In Modal */}
      {checkInBooking && (
        <CheckInModal
          booking={checkInBooking}
          isOpen={!!checkInBooking}
          onClose={() => setCheckInBooking(null)}
          onSuccess={() => fetchBookings()}
        />
      )}

      {/* Check-Out Modal */}
      {checkOutBooking && (
        <CheckOutModal
          booking={checkOutBooking}
          isOpen={!!checkOutBooking}
          onClose={() => setCheckOutBooking(null)}
          onSuccess={() => fetchBookings()}
        />
      )}
    </div>
  );
};

export default MyBookingsPage;

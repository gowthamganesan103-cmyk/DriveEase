import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../common/Modal';
import BookingSummary from '../bookings/BookingSummary';
import { bookingService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { calculateDays } from '../../utils/formatters';

const BookingModal = ({ car, isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { success, error, warning } = useToast();

  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');
  const [submitting, setSubmitting] = useState(false);

  if (!car) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      warning('Please sign in or register to book');
      navigate('/login');
      return;
    }

    const startDateTime = `${startDate}T${pickupTime}:00`;
    const endDateTime = `${endDate}T${returnTime}:00`;

    if (new Date(endDateTime) <= new Date(startDateTime)) {
      error('Return date must be after pickup date');
      return;
    }

    try {
      setSubmitting(true);
      const days = calculateDays(startDate, endDate);
      const totalAmount = (car.pricePerDay || 0) * days + 499 + Math.round((car.pricePerDay || 0) * days * 0.05);

      const bookingPayload = {
        carId: car.id,
        startDate: startDateTime,
        endDate: endDateTime,
        bookingStart: startDateTime,
        bookingEnd: endDateTime,
        totalAmount,
      };

      await bookingService.createBooking(bookingPayload);
      success('Booking confirmed! View details in My Bookings.');
      onClose();
      navigate('/customer/bookings');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to book car. Check dates or overlap.';
      error(typeof msg === 'string' ? msg : 'Car already booked for selected dates.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Book ${car.brand} ${car.model}`} maxWidth="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Car quick info */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase">{car.brand}</span>
            <h4 className="text-sm font-bold text-slate-800">{car.model}</h4>
            <span className="text-xs text-slate-500">{car.location}</span>
          </div>
        </div>

        {/* Pickup & Return */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Pickup Date</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Pickup Time</label>
            <input
              type="time"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Return Date</label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Return Time</label>
            <input
              type="time"
              required
              value={returnTime}
              onChange={(e) => setReturnTime(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Pricing breakdown */}
        <BookingSummary
          car={car}
          startDate={`${startDate} ${pickupTime}`}
          endDate={`${endDate} ${returnTime}`}
        />

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
          >
            {submitting ? 'Reserving...' : 'Confirm Reservation'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BookingModal;

import React from 'react';
import { Calendar, Clock, CreditCard, ShieldAlert, CheckCircle, LogIn, LogOut as LogOutIcon, ArrowRight } from 'lucide-react';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import StatusBadge from '../common/StatusBadge';

const BookingCard = ({ booking, onCheckIn, onCheckOut }) => {
  const car = booking.car || {};
  const imageUrl = getCarImage(car);
  const status = (booking.status || 'BOOKED').toUpperCase();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden hover:shadow-soft-lg transition-all duration-300">
      <div className="p-5 sm:p-6 flex flex-col md:flex-row gap-6">
        {/* Car thumbnail & ID */}
        <div className="w-full md:w-56 shrink-0 flex flex-col">
          <div className="relative h-36 rounded-xl overflow-hidden bg-slate-100">
            <img
              src={imageUrl}
              alt={`${car.brand || ''} ${car.model || 'Vehicle'}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
              }}
            />
            {car.registrationNumber && (
              <div className="absolute top-2 right-2 bg-slate-900/80 text-white font-mono text-[10px] px-2 py-0.5 rounded">
                {car.registrationNumber}
              </div>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="font-mono text-slate-400">ID: #{booking.id}</span>
            <StatusBadge status={status} />
          </div>
        </div>

        {/* Booking details & timings */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {car.brand || 'Vehicle'}
                </span>
                <h4 className="text-xl font-bold text-slate-900">
                  {car.model || 'Rental Car'}
                </h4>
              </div>

              <div className="sm:text-right">
                <span className="text-xs text-slate-400 block">Total Amount</span>
                <span className="text-2xl font-black text-slate-900">
                  {formatCurrency(booking.totalAmount || booking.amount || 0)}
                </span>
                {booking.extraCharge > 0 && (
                  <span className="text-xs font-semibold text-rose-600 block">
                    + Extra: {formatCurrency(booking.extraCharge)}
                  </span>
                )}
              </div>
            </div>

            {/* Date breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 mb-4">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Scheduled Pickup
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{formatDateTime(booking.bookingStart || booking.startDate)}</span>
                </div>
                {booking.checkInTime && (
                  <span className="text-[11px] text-emerald-600 font-medium block mt-1">
                    ✓ Checked-in: {formatDateTime(booking.checkInTime)}
                  </span>
                )}
              </div>

              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Scheduled Return
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{formatDateTime(booking.bookingEnd || booking.endDate)}</span>
                </div>
                {booking.checkOutTime && (
                  <span className="text-[11px] text-slate-500 font-medium block mt-1">
                    ✓ Checked-out: {formatDateTime(booking.checkOutTime)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-100">
            {status === 'BOOKED' && (
              <button
                onClick={() => onCheckIn(booking)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
              >
                <LogIn className="w-4 h-4" />
                <span>Start Check-in</span>
              </button>
            )}

            {status === 'ONGOING' && (
              <button
                onClick={() => onCheckOut(booking)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition"
              >
                <LogOutIcon className="w-4 h-4" />
                <span>Return & Check-out</span>
              </button>
            )}

            {status === 'COMPLETED' && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                <CheckCircle className="w-4 h-4" />
                <span>Rental Completed</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;

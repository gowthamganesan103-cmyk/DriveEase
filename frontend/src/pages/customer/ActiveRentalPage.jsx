import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  KeyRound,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  PhoneCall,
  Car
} from 'lucide-react';
import { bookingService } from '../../services/api';
import { formatDateTime, formatCurrency, calculateLateFee } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import CheckOutModal from '../../components/bookings/CheckOutModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const ActiveRentalPage = () => {
  const [activeRental, setActiveRental] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCheckOutModal, setShowCheckOutModal] = useState(false);

  useEffect(() => {
    fetchActiveRental();
  }, []);

  const fetchActiveRental = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getMyBookings();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      const found = list.find((b) => (b.status || '').toUpperCase() === 'ONGOING');
      setActiveRental(found || null);
    } catch (err) {
      console.warn('Backend fetch note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" text="Checking active rental status..." />;
  }

  if (!activeRental) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-black text-slate-900">Active Rental</h1>
        <EmptyState
          icon={KeyRound}
          title="No Active Rental Right Now"
          description="You do not currently have any vehicle checked out. Check your booked trips or browse our cars."
          actionText="View My Bookings"
          actionLink="/customer/bookings"
        />
      </div>
    );
  }

  const car = activeRental.car || {};
  const carImg = getCarImage(car);
  const scheduledReturn = activeRental.bookingEnd || activeRental.endDate;
  const lateCalculation = calculateLateFee(scheduledReturn, new Date());

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
          Trip In Progress
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
          Active Rental Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor your trip timings, return deadline, and complete return check-out.
        </p>
      </div>

      {/* Main Active Trip Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Image & Key Info */}
          <div className="lg:col-span-5 relative bg-slate-900 min-h-[300px]">
            <img src={carImg} alt="Active Car" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-bold text-blue-400">{car.brand}</span>
              <h3 className="text-2xl font-black">{car.model}</h3>
              <p className="text-xs font-mono text-slate-300 mt-0.5">
                Reg: {car.registrationNumber || 'VEHICLE'}
              </p>
            </div>
            <div className="absolute top-4 left-4 bg-emerald-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md animate-pulse">
              ● Ongoing Trip
            </div>
          </div>

          {/* Trip Details & Timers */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-mono text-slate-400">Booking #{activeRental.id}</span>
                  <h4 className="text-lg font-bold text-slate-900">Rental Timings & Location</h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Base Rate</span>
                  <span className="text-xl font-black text-slate-900">
                    {formatCurrency(activeRental.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Schedule Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block">Checked-in At</span>
                  <span className="font-bold text-slate-800">
                    {formatDateTime(activeRental.checkInTime || activeRental.bookingStart)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block">Return Due By</span>
                  <span className="font-bold text-blue-600">
                    {formatDateTime(scheduledReturn)}
                  </span>
                </div>
              </div>

              {/* Late warning or on time info */}
              {lateCalculation.isLate ? (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-amber-800">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Return deadline passed</span>
                  </div>
                  <p>
                    You are currently <strong>{lateCalculation.lateMinutes} minutes</strong> late. Chargeable fee is ₹300/hour ({formatCurrency(lateCalculation.lateFee)}).
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    15-minute return grace period applies. Please return car with matching fuel level.
                  </span>
                </div>
              )}
            </div>

            {/* Check out CTA */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>24/7 Roadside Assistance: 1800-DRIVEASE</span>
              </div>

              <button
                onClick={() => setShowCheckOutModal(true)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition flex items-center justify-center gap-2"
              >
                <span>Complete Return & Check-out</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Check Out Modal */}
      {showCheckOutModal && (
        <CheckOutModal
          booking={activeRental}
          isOpen={showCheckOutModal}
          onClose={() => setShowCheckOutModal(false)}
          onSuccess={() => fetchActiveRental()}
        />
      )}
    </div>
  );
};

export default ActiveRentalPage;

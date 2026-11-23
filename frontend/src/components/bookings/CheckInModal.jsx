import React, { useState } from 'react';
import Modal from '../common/Modal';
import { Calendar, Clock, Car, ShieldCheck, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { bookingService } from '../../services/api';
import { formatDateTime, formatCurrency } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import { useToast } from '../../context/ToastContext';

const CheckInModal = ({ booking, isOpen, onClose, onSuccess }) => {
  const { success, error } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [odometerReading, setOdometerReading] = useState('');
  const [inspectedCondition, setInspectedCondition] = useState(true);

  if (!booking) return null;
  const car = booking.car || {};
  const carImg = getCarImage(car);

  const handleConfirmCheckIn = async () => {
    try {
      setSubmitting(true);
      const res = await bookingService.checkIn(booking.id);
      success('Check-in confirmed! Your rental is now ACTIVE.');
      if (onSuccess) onSuccess(res.data);
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Check-in failed. Please try again.';
      error(typeof msg === 'string' ? msg : 'Check-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Digital Vehicle Check-in" maxWidth="max-w-lg">
      <div className="space-y-5">
        {/* Car snippet */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <img
            src={carImg}
            alt="Car"
            className="w-20 h-16 rounded-xl object-cover"
          />
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{car.brand}</span>
            <h4 className="text-base font-bold text-slate-900">{car.model}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">
                {car.registrationNumber || 'VEHICLE'}
              </span>
              <span>• {car.location || 'Hub Location'}</span>
            </div>
          </div>
        </div>

        {/* Schedule & Check-in Timings */}
        <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Scheduled Pickup:</span>
            <span className="font-bold text-slate-800">{formatDateTime(booking.bookingStart || booking.startDate)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Current Check-in Time:</span>
            <span className="font-bold text-blue-600">{formatDateTime(new Date().toISOString())}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Rental Total:</span>
            <span className="font-extrabold text-slate-900">{formatCurrency(booking.totalAmount)}</span>
          </div>
        </div>

        {/* Verification Checklist */}
        <div className="space-y-2">
          <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={inspectedCondition}
              onChange={(e) => setInspectedCondition(e.target.checked)}
              className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
            />
            <span>I have inspected the car for existing damages and verified registration documents inside the glovebox.</span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={submitting || !inspectedCondition}
            onClick={handleConfirmCheckIn}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs shadow-md shadow-blue-500/20 transition flex items-center gap-1.5"
          >
            {submitting ? 'Confirming...' : 'Confirm Check-in & Unlock'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CheckInModal;

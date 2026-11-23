import React, { useState } from 'react';
import Modal from '../common/Modal';
import { Calendar, Clock, AlertTriangle, CheckCircle2, ShieldCheck, ArrowRight, DollarSign } from 'lucide-react';
import { bookingService } from '../../services/api';
import { formatDateTime, formatCurrency, calculateLateFee } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import { useToast } from '../../context/ToastContext';

const CheckOutModal = ({ booking, isOpen, onClose, onSuccess }) => {
  const { success, error } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [returnedResult, setReturnedResult] = useState(null);

  if (!booking) return null;
  const car = booking.car || {};
  const carImg = getCarImage(car);

  // Client preview calculation of late fee according to requirements:
  // - 15-minute grace period
  // - Late fee of ₹300 per chargeable hour
  const scheduledReturn = booking.bookingEnd || booking.endDate;
  const now = new Date();
  const lateInfo = calculateLateFee(scheduledReturn, now);

  const baseAmount = Number(booking.totalAmount || 0);
  const estimatedFinalAmount = baseAmount + lateInfo.lateFee;

  const handleConfirmCheckOut = async () => {
    try {
      setSubmitting(true);
      const res = await bookingService.checkOut(booking.id);
      success('Vehicle checked out successfully! Rental completed.');
      setReturnedResult(res.data);
      if (onSuccess) onSuccess(res.data);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Check-out failed. Please try again.';
      error(typeof msg === 'string' ? msg : 'Check-out failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={returnedResult ? 'Rental Return Receipt' : 'Return & Vehicle Check-out'}
      maxWidth="max-w-lg"
    >
      <div className="space-y-5">
        {/* Car snippet */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <img src={carImg} alt="Car" className="w-20 h-16 rounded-xl object-cover" />
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{car.brand}</span>
            <h4 className="text-base font-bold text-slate-900">{car.model}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">
                {car.registrationNumber || 'VEHICLE'}
              </span>
              <span>• Booking #{booking.id}</span>
            </div>
          </div>
        </div>

        {/* If Check-out complete receipt */}
        {returnedResult ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-emerald-900">Trip Completed Successfully!</h4>
              <p className="text-xs text-emerald-700 mt-1">
                Vehicle has been marked returned. Thank you for driving with DriveEase.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Actual Check-out Time:</span>
                <span className="font-bold text-slate-800">
                  {formatDateTime(returnedResult.checkOutTime || new Date().toISOString())}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Base Booking Amount:</span>
                <span className="font-semibold text-slate-800">{formatCurrency(baseAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Extra / Late Charge:</span>
                <span className={`font-bold ${returnedResult.extraCharge > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                  {formatCurrency(returnedResult.extraCharge || 0)}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-sm font-bold text-slate-900">Final Settled Amount:</span>
                <span className="text-xl font-black text-blue-600">
                  {formatCurrency(returnedResult.totalAmount || returnedResult.finalAmount || estimatedFinalAmount)}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition"
              >
                Close Receipt
              </button>
            </div>
          </div>
        ) : (
          /* Confirmation & Billing Breakdown */
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Scheduled Return:</span>
                <span className="font-bold text-slate-800">{formatDateTime(scheduledReturn)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Actual Return Time:</span>
                <span className="font-bold text-blue-600">{formatDateTime(now.toISOString())}</span>
              </div>
              {booking.checkInTime && (
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Trip Checked-in:</span>
                  <span className="font-medium text-slate-700">{formatDateTime(booking.checkInTime)}</span>
                </div>
              )}
            </div>

            {/* Late return status notification */}
            {lateInfo.isLate ? (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-800">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Late Return Detected</span>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  Vehicle returned <strong>{lateInfo.lateMinutes} minutes</strong> past scheduled return time.
                  Beyond the 15-minute grace period, <strong>{lateInfo.chargeableHours} hour(s)</strong> are chargeable at ₹300/hour.
                </p>
                <div className="pt-1 flex justify-between font-bold text-amber-900">
                  <span>Additional Late Fee:</span>
                  <span>{formatCurrency(lateInfo.lateFee)}</span>
                </div>
              </div>
            ) : lateInfo.gracePeriodApplied ? (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Within 15-minute grace period! No extra late charge applied.</span>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>On-time return! Zero late fees.</span>
              </div>
            )}

            {/* Price calculation breakdown */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Base Trip Amount</span>
                <span>{formatCurrency(baseAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Late Fee (₹300 × {lateInfo.chargeableHours} hrs)</span>
                <span className={lateInfo.lateFee > 0 ? 'text-rose-600 font-bold' : ''}>
                  {formatCurrency(lateInfo.lateFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline font-bold text-sm text-slate-900">
                <span>Estimated Final Amount</span>
                <span className="text-lg text-blue-600">{formatCurrency(estimatedFinalAmount)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmCheckOut}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition flex items-center gap-1.5"
              >
                {submitting ? 'Processing Return...' : 'Confirm Return & Check-out'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default CheckOutModal;

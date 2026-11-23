import React from 'react';
import { Calendar, Clock, DollarSign, ShieldCheck, MapPin, Fuel, Gauge, AlertCircle } from 'lucide-react';
import { formatCurrency, calculateDays } from '../../utils/formatters';

const BookingSummary = ({ car, startDate, endDate }) => {
  const days = calculateDays(startDate, endDate);
  const pricePerDay = car?.pricePerDay || 0;
  const basePrice = pricePerDay * days;
  const insuranceFee = 499; // Standard flat comprehensive coverage
  const taxes = Math.round(basePrice * 0.05); // 5% GST
  const totalPrice = basePrice + insuranceFee + taxes;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft p-6">
      <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100 mb-4">
        Price Breakdown & Summary
      </h3>

      {/* Selected dates summary */}
      <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 space-y-1.5 mb-4">
        <div className="flex justify-between">
          <span className="font-semibold text-slate-600">Total Duration:</span>
          <span className="font-bold text-blue-700">{days} Day{days > 1 ? 's' : ''}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-slate-600">Pickup:</span>
          <span className="font-medium text-slate-800">{startDate || 'Not selected'}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-slate-600">Return:</span>
          <span className="font-medium text-slate-800">{endDate || 'Not selected'}</span>
        </div>
      </div>

      {/* Line items */}
      <div className="space-y-3 text-sm text-slate-600 mb-6">
        <div className="flex justify-between items-center">
          <span>{formatCurrency(pricePerDay)} × {days} Day{days > 1 ? 's' : ''}</span>
          <span className="font-semibold text-slate-800">{formatCurrency(basePrice)}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <span>DriveEase Shield Insurance</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <span className="font-semibold text-slate-800">{formatCurrency(insuranceFee)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span>Taxes & GST (5%)</span>
          <span className="font-semibold text-slate-800">{formatCurrency(taxes)}</span>
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
          <span className="text-base font-extrabold text-slate-900">Total Estimated Cost</span>
          <span className="text-2xl font-black text-blue-600">{formatCurrency(totalPrice)}</span>
        </div>
      </div>

      {/* Transparent notice */}
      <div className="flex items-start gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-500">
        <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <span>
          Includes 15-minute return grace period. Return on time to avoid additional charges (₹300/hour).
        </span>
      </div>
    </div>
  );
};

export default BookingSummary;

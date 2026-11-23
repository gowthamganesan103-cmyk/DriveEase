import React from 'react';

const StatusBadge = ({ status }) => {
  const normStatus = (status || '').toUpperCase();

  let styles = 'bg-slate-100 text-slate-700 border-slate-200';
  let dotColor = 'bg-slate-400';
  let label = normStatus;

  switch (normStatus) {
    case 'BOOKED':
      styles = 'bg-blue-50 text-blue-700 border-blue-200';
      dotColor = 'bg-blue-500';
      label = 'Booked';
      break;
    case 'ONGOING':
      styles = 'bg-emerald-50 text-emerald-700 border-emerald-200 animate-pulse';
      dotColor = 'bg-emerald-500';
      label = 'Ongoing Rental';
      break;
    case 'COMPLETED':
      styles = 'bg-slate-100 text-slate-600 border-slate-200';
      dotColor = 'bg-slate-400';
      label = 'Completed';
      break;
    case 'CANCELLED':
      styles = 'bg-rose-50 text-rose-700 border-rose-200';
      dotColor = 'bg-rose-500';
      label = 'Cancelled';
      break;
    case 'AVAILABLE':
      styles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      dotColor = 'bg-emerald-500';
      label = 'Available';
      break;
    case 'RENTED':
      styles = 'bg-amber-50 text-amber-700 border-amber-200';
      dotColor = 'bg-amber-500';
      label = 'Rented Out';
      break;
    case 'MAINTENANCE':
      styles = 'bg-slate-100 text-slate-600 border-slate-300';
      dotColor = 'bg-slate-500';
      label = 'Maintenance';
      break;
    default:
      styles = 'bg-slate-50 text-slate-700 border-slate-200';
      dotColor = 'bg-slate-400';
      label = normStatus || 'Unknown';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {label}
    </span>
  );
};

export default StatusBadge;

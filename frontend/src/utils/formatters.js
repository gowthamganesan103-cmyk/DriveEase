// Format currency in Indian Rupees
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

// Format Date & Time for display
export const formatDateTime = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch {
    return dateStr;
  }
};

// Format Date only
export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

// Calculate difference in days (minimum 1 day)
export const calculateDays = (start, end) => {
  if (!start || !end) return 1;
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diffTime = endDate.getTime() - startDate.getTime();
  if (diffTime <= 0) return 1;
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(1, days);
};

// Late fee calculation logic:
// - 15-minute grace period
// - Late fee of ₹300 per chargeable hour
export const calculateLateFee = (scheduledEndTime, actualCheckOutTime = new Date()) => {
  if (!scheduledEndTime) return { lateMinutes: 0, chargeableHours: 0, lateFee: 0, isLate: false };
  
  const scheduled = new Date(scheduledEndTime);
  const actual = new Date(actualCheckOutTime);
  
  const diffMs = actual.getTime() - scheduled.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  
  if (diffMinutes <= 15) {
    return {
      lateMinutes: Math.max(0, diffMinutes),
      chargeableHours: 0,
      lateFee: 0,
      isLate: false,
      gracePeriodApplied: diffMinutes > 0 && diffMinutes <= 15
    };
  }
  
  // Chargeable hours past the grace period or rounded up
  const chargeableHours = Math.ceil(diffMinutes / 60);
  const lateFee = chargeableHours * 300;
  
  return {
    lateMinutes: diffMinutes,
    chargeableHours,
    lateFee,
    isLate: true,
    gracePeriodApplied: false
  };
};

import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Fuel,
  Gauge,
  Users,
  ShieldCheck,
  Calendar,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Award,
  Sparkles,
  UserCheck,
  Share2
} from 'lucide-react';
import { carService, bookingService } from '../../services/api';
import { formatCurrency, calculateDays } from '../../utils/formatters';
import { getCarImage, CAR_CATEGORY_IMAGES } from '../../utils/carImages';
import BookingSummary from '../../components/bookings/BookingSummary';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import StatusBadge from '../../components/common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const CarDetailsPage = () => {
  const { id } = useParams();
  const locationState = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { success, error, warning } = useToast();

  const [car, setCar] = useState(locationState.state?.car || null);
  const [loading, setLoading] = useState(!car);
  const [submitting, setSubmitting] = useState(false);

  // Rental date picker state
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');

  // Image Gallery active image
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    // Set initial default dates
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const returnDefault = new Date(today);
    returnDefault.setDate(today.getDate() + 4);

    setStartDate(tomorrow.toISOString().split('T')[0]);
    setEndDate(returnDefault.toISOString().split('T')[0]);

    if (!car) {
      loadCar();
    } else {
      setActiveImage(getCarImage(car));
    }
  }, [id]);

  const loadCar = async () => {
    try {
      setLoading(true);
      const res = await carService.getAvailableCars();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      const found = list.find((c) => String(c.id) === String(id));
      if (found) {
        setCar(found);
        setActiveImage(getCarImage(found));
      } else {
        // Fallback demo car if direct URL accessed
        const fallbackCar = {
          id: id,
          brand: 'Audi',
          model: 'A6 Matrix Luxury',
          registrationNumber: 'DL 05 CA 7788',
          fuelType: 'Diesel',
          transmission: 'Automatic',
          seatingCapacity: 5,
          pricePerDay: 4200,
          location: 'Aerocity Hub, New Delhi',
          description: 'Experience refined luxury and unmatched performance with the Audi A6 Matrix. Perfect for corporate travel, executive transfers, and weekend getaways. Sanitized and thoroughly inspected before every handover.',
          available: true,
          owner: {
            name: 'Vikram Singh',
            rating: 4.9,
            trips: 48,
            joined: '2023'
          }
        };
        setCar(fallbackCar);
        setActiveImage(getCarImage(fallbackCar));
      }
    } catch (err) {
      console.warn('Backend car lookup note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      warning('Please login or register to book this car');
      navigate('/login', { state: { from: locationState } });
      return;
    }

    if (!startDate || !endDate) {
      error('Please select both pickup and return dates');
      return;
    }

    const startDateTime = `${startDate}T${pickupTime}:00`;
    const endDateTime = `${endDate}T${returnTime}:00`;

    if (new Date(endDateTime) <= new Date(startDateTime)) {
      error('Return date & time must be after pickup date & time');
      return;
    }

    try {
      setSubmitting(true);

      const days = calculateDays(startDate, endDate);
      const calculatedTotal = (car.pricePerDay || 0) * days + 499 + Math.round((car.pricePerDay || 0) * days * 0.05);

      const bookingPayload = {
        carId: car.id,
        startDate: startDateTime,
        endDate: endDateTime,
        bookingStart: startDateTime,
        bookingEnd: endDateTime,
        totalAmount: calculatedTotal,
      };

      await bookingService.createBooking(bookingPayload);
      success('Booking created successfully! Check your bookings dashboard.');
      navigate('/customer/bookings');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to create booking. Please check dates or overlap.';
      error(typeof msg === 'string' ? msg : 'Booking overlap error. This car is already booked for these dates.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading vehicle details..." />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Car not found</h2>
        <p className="text-slate-500 mt-2 mb-6">The requested car is unavailable or does not exist.</p>
        <Link to="/browse" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold">
          Return to Browse Cars
        </Link>
      </div>
    );
  }

  const mainImage = activeImage || getCarImage(car);
  const galleryThumbs = [
    mainImage,
    CAR_CATEGORY_IMAGES.sedan[1],
    CAR_CATEGORY_IMAGES.luxury[1],
    CAR_CATEGORY_IMAGES.suv[0],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        to="/browse"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Vehicle Fleet</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Gallery, Specs, Description, Safe Owner Info */}
        <div className="lg:col-span-7 space-y-8">
          {/* Main Hero Image */}
          <div className="space-y-3">
            <div className="relative h-96 rounded-3xl overflow-hidden bg-slate-900 shadow-soft-lg border border-slate-200">
              <img
                src={mainImage}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
                }}
              />
              <div className="absolute top-4 left-4">
                <StatusBadge status={car.available !== false ? 'AVAILABLE' : 'RENTED'} />
              </div>
              {car.registrationNumber && (
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-xs text-white font-mono text-xs px-3 py-1.5 rounded-lg border border-white/10 font-bold">
                  {car.registrationNumber}
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-3">
              {galleryThumbs.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`h-20 rounded-xl overflow-hidden border-2 transition ${
                    activeImage === img ? 'border-blue-600 scale-95' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Car Heading & Specs */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                {car.brand}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                {car.model}
              </h1>
              <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{car.location || 'Multiple pickup points available'}</span>
              </div>
            </div>

            {/* 4 Feature Spec Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-slate-100">
              <div className="p-3.5 rounded-2xl bg-slate-50 text-center">
                <Fuel className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block font-medium">Fuel</span>
                <span className="text-sm font-bold text-slate-800 capitalize">{car.fuelType || 'Petrol'}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 text-center">
                <Gauge className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block font-medium">Transmission</span>
                <span className="text-sm font-bold text-slate-800 capitalize">{car.transmission || 'Automatic'}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 text-center">
                <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block font-medium">Capacity</span>
                <span className="text-sm font-bold text-slate-800">{car.seatingCapacity || 5} Seats</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 text-center">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block font-medium">Insurance</span>
                <span className="text-sm font-bold text-slate-800">Verified</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Vehicle Overview</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {car.description ||
                  `This immaculate ${car.brand} ${car.model} is maintained to pristine standards. Equipped with state-of-the-art safety controls, modern infotainment, and responsive handling. Perfectly suited for both city commutes and long highway road trips.`}
              </p>
            </div>

            {/* Features check list */}
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-3">Key Features & Amenities</h3>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Bluetooth & Apple CarPlay</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>GPS Navigation System</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Reverse Parking Camera</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Automatic Climate Control</span>
                </div>
              </div>
            </div>

            {/* Owner Safe Public Info */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                  {car.owner?.name?.[0] || 'H'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900">
                      Hosted by {car.owner?.name || 'Verified DriveEase Host'}
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold uppercase">
                      Superhost
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Member since {car.owner?.joined || '2023'} • 100% Response Rate
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1.5 rounded-lg">
                <UserCheck className="w-4 h-4" />
                <span>Identity Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Date Selection & Booking Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-8 sticky top-28">
            <div className="flex items-baseline justify-between pb-6 border-b border-slate-100 mb-6">
              <div>
                <span className="text-xs font-semibold text-slate-400 block">Daily Rate</span>
                <span className="text-3xl font-black text-slate-900">
                  {formatCurrency(car.pricePerDay || 0)}
                </span>
                <span className="text-xs text-slate-400"> / day</span>
              </div>
              <StatusBadge status={car.available !== false ? 'AVAILABLE' : 'RENTED'} />
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              {/* Pickup Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Pickup Time
                  </label>
                  <input
                    type="time"
                    required
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Return Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Return Date
                  </label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Return Time
                  </label>
                  <input
                    type="time"
                    required
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Booking Breakdown Component */}
              <div className="pt-2">
                <BookingSummary
                  car={car}
                  startDate={`${startDate} ${pickupTime}`}
                  endDate={`${endDate} ${returnTime}`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={submitting || car.available === false}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-md shadow-blue-500/30 hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                {submitting ? 'Confirming Reservation...' : car.available === false ? 'Vehicle Currently Rented' : 'Book This Car Now'}
              </button>

              <p className="text-[11px] text-center text-slate-400">
                You will not be billed until trip check-in. Free cancellation up to 6 hours before pickup.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetailsPage;

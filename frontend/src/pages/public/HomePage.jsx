import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
  Zap,
  Star,
  ChevronDown,
  Car as CarIcon,
  HelpCircle,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { carService } from '../../services/api';
import CarCard from '../../components/cars/CarCard';
import BookingModal from '../../components/cars/BookingModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const HomePage = () => {
  const navigate = useNavigate();
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBookingCar, setSelectedBookingCar] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  // Search widget state
  const [location, setLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  useEffect(() => {
    // Set default pickup (tomorrow) and return (3 days later)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const returnDefault = new Date(today);
    returnDefault.setDate(today.getDate() + 4);

    setPickupDate(tomorrow.toISOString().split('T')[0]);
    setReturnDate(returnDefault.toISOString().split('T')[0]);

    // Fetch available cars from backend
    const loadFeatured = async () => {
      try {
        setLoading(true);
        const res = await carService.getAvailableCars();
        if (res.data && Array.isArray(res.data)) {
          setFeaturedCars(res.data.slice(0, 6));
        } else if (res.data && Array.isArray(res.data.content)) {
          setFeaturedCars(res.data.content.slice(0, 6));
        }
      } catch (err) {
        console.warn('Backend currently unreachable or empty, ready for backend integration.');
      } finally {
        setLoading(false);
      }
    };

    loadFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (pickupDate) params.append('startDate', pickupDate);
    if (returnDate) params.append('endDate', returnDate);
    navigate(`/browse?${params.toString()}`);
  };

  const faqs = [
    {
      q: 'What documents are required to rent a car on DriveEase?',
      a: 'To rent a car, you need a valid government-issued Driving License (minimum 1 year old), an ID proof (Aadhaar or Passport), and a credit/debit card for security verification.'
    },
    {
      q: 'How does contactless check-in and check-out work?',
      a: 'Once your booking is confirmed, you can perform instant digital check-in directly from your Customer Dashboard on pickup. After your trip, click Check-out, and the system automatically calculates your trip duration, returns, and any grace period adjustments.'
    },
    {
      q: 'What is the late return policy?',
      a: 'DriveEase offers a generous 15-minute grace period. If you return after the grace period, an extra charge of ₹300 per chargeable hour will be calculated transparently on check-out.'
    },
    {
      q: 'Can I list my own car and earn income?',
      a: 'Yes! Registered car owners can add their cars via the Owner Dashboard, set pricing per day, track bookings, and manage earnings with comprehensive host protection.'
    },
    {
      q: 'Are all DriveEase vehicles insured?',
      a: 'Yes, every booking includes standard insurance coverage with 24/7 roadside assistance across India.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative bg-navy-950 text-white overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Background glow and subtle automotive graphics */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-indigo-600 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PREMIUM CAR RENTALS SIMPLIFIED</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Perfect Ride</span>
              </h1>

              <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
                Rent premium cars from trusted local owners and certified fleets. Affordable rates, digital check-in, transparent pricing, and zero hassle.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/browse"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all flex items-center gap-2"
                >
                  <span>Explore All Cars</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-slate-700 transition"
                >
                  Become a Car Host
                </Link>
              </div>

              {/* Trust counters */}
              <div className="pt-6 grid grid-cols-3 gap-6 border-t border-slate-800/80 text-left">
                <div>
                  <p className="text-2xl font-black text-white">500+</p>
                  <p className="text-xs text-slate-400 font-medium">Verified Vehicles</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">40k+</p>
                  <p className="text-xs text-slate-400 font-medium">Happy Trips</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">4.9 ★</p>
                  <p className="text-xs text-slate-400 font-medium">Customer Rating</p>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                  alt="DriveEase Luxury Car"
                  className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-blue-300">Featured Executive Fleet</p>
                      <h4 className="text-lg font-bold text-white">Porsche Cayenne & Sedans</h4>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-blue-600 text-white font-bold">
                      Available Now
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH BOX WIDGET */}
          <div className="mt-14 -mb-36 relative z-20">
            <div className="bg-white rounded-3xl shadow-premium border border-slate-200/80 p-6 lg:p-8">
              <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                {/* Location */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Pickup Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="City, Airport, Area..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden font-medium"
                    />
                  </div>
                </div>

                {/* Pickup Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Pickup Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden font-medium"
                    />
                  </div>
                </div>

                {/* Return Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Return Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden font-medium"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/30 hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search Cars</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SPACER FOR OVERLAPPING SEARCH WIDGET */}
      <div className="h-28 sm:h-24"></div>

      {/* FEATURED CARS SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Handpicked Fleet
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Featured Rental Vehicles
            </h2>
          </div>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 group"
          >
            <span>View All Fleet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner size="lg" text="Loading available cars..." />
        ) : featuredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onBookNow={(c) => setSelectedBookingCar(c)}
              />
            ))}
          </div>
        ) : (
          /* Graceful preview fallback when backend is empty */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <CarCard
              car={{
                id: 1,
                brand: 'BMW',
                model: '3 Series Gran Limousine',
                location: 'Airport Terminal 2 / Central Hub',
                fuelType: 'Petrol',
                transmission: 'Automatic',
                seatingCapacity: 5,
                pricePerDay: 4800,
                available: true,
                registrationNumber: 'DL 01 AB 1234',
                imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80'
              }}
              onBookNow={(c) => setSelectedBookingCar(c)}
            />
            <CarCard
              car={{
                id: 2,
                brand: 'Mahindra',
                model: 'Thar 4x4 Hardtop',
                location: 'Downtown Mall / Sector 18',
                fuelType: 'Diesel',
                transmission: 'Manual',
                seatingCapacity: 4,
                pricePerDay: 3200,
                available: true,
                registrationNumber: 'MH 02 XY 9876',
                imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80'
              }}
              onBookNow={(c) => setSelectedBookingCar(c)}
            />
            <CarCard
              car={{
                id: 3,
                brand: 'Tesla',
                model: 'Model 3 Performance EV',
                location: 'Tech City Park / Green Bay',
                fuelType: 'Electric',
                transmission: 'Automatic',
                seatingCapacity: 5,
                pricePerDay: 5500,
                available: true,
                registrationNumber: 'KA 03 EV 5555',
                imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80'
              }}
              onBookNow={(c) => setSelectedBookingCar(c)}
            />
          </div>
        )}
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
              How DriveEase Works
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Get behind the wheel of your dream vehicle in under three minutes with seamless digital verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft text-center relative group hover:border-blue-200 transition">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6 font-extrabold text-2xl group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Choose Car</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Filter by location, price, transmission, or fuel type to pick the perfect car for your journey.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft text-center relative group hover:border-blue-200 transition">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6 font-extrabold text-2xl group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Book & Confirm</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Select your pickup and return dates, review transparent pricing, and confirm your booking instantly.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft text-center relative group hover:border-blue-200 transition">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6 font-extrabold text-2xl group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Check-in & Drive</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Complete one-tap contactless check-in, grab the keys, and enjoy your seamless trip on the road.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DRIVEASE SECTION */}
      <section id="why-choose" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              The DriveEase Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1 mb-6">
              Why Discerning Drivers Choose DriveEase
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              We combine enterprise-grade vehicle inspections with friendly local owner rates. Experience true car freedom without hidden charges or long rental queues.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-soft">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Comprehensive Shield Cover</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Zero worry road assistance and standard physical damage coverage included in every trip.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-soft">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Instant Check-in & Return</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Start and end your trip right from your dashboard with automated timestamps and a 15-minute grace period.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-soft">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Fair Late Fee Structure</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Only ₹300 per chargeable hour if returned late, with 100% itemized billing and no predatory surge penalties.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80"
                alt="DriveEase Fleet"
                className="w-full h-[480px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">24/7 Verified Hosts</p>
                  <p className="text-xs text-slate-400">Inspected prior to handover</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              User Experiences
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight mt-1">
              Loved by Thousands of Drivers & Hosts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/60">
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                "Rented a BMW for an executive client visit. The contactless check-in was instant, car was spotless, and the pricing was much clearer than airport kiosks."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                  AK
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Aravind Kumar</h5>
                  <p className="text-xs text-slate-400">Business Consultant</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/60">
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                "As a car owner, DriveEase has turned my idle SUV into a reliable monthly income stream. The owner dashboard makes tracking bookings and check-outs effortless."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">
                  PS
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Pooja Sharma</h5>
                  <p className="text-xs text-slate-400">Host & Car Owner</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/60">
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                "Weekend road trip with the family in an SUV. Pickup was super smooth, return took 30 seconds on the phone. Will definitely use DriveEase again!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-sm">
                  RN
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Rahul Nair</h5>
                  <p className="text-xs text-slate-400">Travel Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Got Questions?
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-800 hover:text-blue-600 transition"
                >
                  <span className="text-base">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'transform rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black">Ready to hit the road?</h3>
            <p className="text-blue-100 text-sm mt-1">
              Browse our diverse fleet and find the vehicle tailored to your trip.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/browse"
              className="px-8 py-3.5 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition shadow-lg"
            >
              Browse Cars
            </Link>
            <Link
              to="/register"
              className="px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition border border-blue-500"
            >
              Join DriveEase
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedBookingCar && (
        <BookingModal
          car={selectedBookingCar}
          isOpen={!!selectedBookingCar}
          onClose={() => setSelectedBookingCar(null)}
        />
      )}
    </div>
  );
};

export default HomePage;

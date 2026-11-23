import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { carService } from '../../services/api';
import CarGrid from '../../components/cars/CarGrid';
import CarFilters from '../../components/cars/CarFilters';
import BookingModal from '../../components/cars/BookingModal';
import { useToast } from '../../context/ToastContext';
import { Car } from 'lucide-react';

const BrowseCarsPage = () => {
  const [searchParams] = useSearchParams();
  const { error } = useToast();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBookingCar, setSelectedBookingCar] = useState(null);

  // Filters state
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    seats: searchParams.get('seats') || '',
    sortByPrice: searchParams.get('sortByPrice') || '',
    maxPrice: 25000,
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const res = await carService.getAvailableCars();
      if (res.data) {
        let carList = [];
        if (Array.isArray(res.data)) {
          carList = res.data;
        } else if (Array.isArray(res.data.content)) {
          carList = res.data.content;
        }
        setCars(carList);
      }
    } catch (err) {
      console.warn('Backend unavailable, ready for live data.');
      // Keep empty or fallbacks
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      location: '',
      fuelType: '',
      transmission: '',
      seats: '',
      sortByPrice: '',
      maxPrice: 25000,
    });
  };

  // Client filtering & sorting
  const filteredCars = cars.filter((car) => {
    // Search filter (brand or model)
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const brand = (car.brand || '').toLowerCase();
      const model = (car.model || '').toLowerCase();
      if (!brand.includes(q) && !model.includes(q)) return false;
    }

    // Location filter
    if (filters.location) {
      const loc = (car.location || '').toLowerCase();
      if (!loc.includes(filters.location.toLowerCase())) return false;
    }

    // Fuel Type filter
    if (filters.fuelType) {
      const fuel = (car.fuelType || '').toLowerCase();
      if (!fuel.includes(filters.fuelType.toLowerCase())) return false;
    }

    // Transmission filter
    if (filters.transmission) {
      const trans = (car.transmission || '').toLowerCase();
      if (!trans.includes(filters.transmission.toLowerCase())) return false;
    }

    // Seats filter
    if (filters.seats) {
      const seats = Number(car.seatingCapacity || 5);
      if (Number(filters.seats) === 8) {
        if (seats < 8) return false;
      } else if (seats !== Number(filters.seats)) {
        return false;
      }
    }

    // Price range
    const price = Number(car.pricePerDay || car.price || 0);
    if (price > filters.maxPrice) return false;

    return true;
  });

  // Sort by price
  if (filters.sortByPrice === 'low-to-high') {
    filteredCars.sort((a, b) => (a.pricePerDay || 0) - (b.pricePerDay || 0));
  } else if (filters.sortByPrice === 'high-to-low') {
    filteredCars.sort((a, b) => (b.pricePerDay || 0) - (a.pricePerDay || 0));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title & header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Browse Rental Fleet
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Explore {filteredCars.length} available vehicles ready for instant booking.
        </p>
      </div>

      {/* Filter Component */}
      <CarFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {/* Results Grid */}
      <CarGrid
        cars={filteredCars}
        loading={loading}
        onBookNow={(car) => setSelectedBookingCar(car)}
      />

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

export default BrowseCarsPage;

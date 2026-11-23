import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Fuel, Gauge, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import StatusBadge from '../common/StatusBadge';

const CarCard = ({ car, onBookNow }) => {
  const imageUrl = getCarImage(car);
  const isAvailable = car.available !== false && car.status !== 'RENTED';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 shadow-soft hover:shadow-soft-lg hover:border-blue-200 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Car Image & Availability Badge */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
          }}
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={isAvailable ? 'AVAILABLE' : 'RENTED'} />
        </div>
        {car.registrationNumber && (
          <div className="absolute top-3 right-3 bg-slate-900/75 backdrop-blur-xs text-white text-[11px] font-mono font-medium px-2.5 py-1 rounded-md border border-white/10">
            {car.registrationNumber}
          </div>
        )}
      </div>

      {/* Body details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Model */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                {car.brand || 'Premium'}
              </span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {car.model || 'Automobile'}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-xl font-extrabold text-slate-900">
                {formatCurrency(car.pricePerDay || car.price || 0)}
              </span>
              <span className="text-xs font-medium text-slate-400 block -mt-1">/ day</span>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{car.location || 'All locations available'}</span>
          </div>

          {/* Key Specs Pills */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-slate-600 text-xs">
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50">
              <Fuel className="w-4 h-4 text-blue-500 mb-1" />
              <span className="font-semibold text-slate-800 capitalize truncate max-w-full">
                {car.fuelType || 'Petrol'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50">
              <Gauge className="w-4 h-4 text-blue-500 mb-1" />
              <span className="font-semibold text-slate-800 capitalize truncate max-w-full">
                {car.transmission || 'Automatic'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50">
              <Users className="w-4 h-4 text-blue-500 mb-1" />
              <span className="font-semibold text-slate-800">
                {car.seatingCapacity || 5} Seats
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <Link
            to={`/cars/${car.id}`}
            state={{ car }}
            className="flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 hover:border-slate-300 transition text-center"
          >
            <span>Details</span>
          </Link>

          {isAvailable ? (
            <button
              onClick={() => (onBookNow ? onBookNow(car) : null)}
              className="flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition text-center"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              disabled
              className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-slate-100 text-slate-400 font-semibold text-xs cursor-not-allowed text-center"
            >
              Rented
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarCard;

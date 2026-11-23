import React from 'react';
import CarCard from './CarCard';
import EmptyState from '../common/EmptyState';
import { Car } from 'lucide-react';

const CarGrid = ({ cars = [], loading = false, onBookNow }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft animate-pulse flex flex-col space-y-4"
          >
            <div className="h-48 bg-slate-200 rounded-xl w-full" />
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded w-1/3" />
              <div className="h-6 bg-slate-200 rounded w-2/3" />
            </div>
            <div className="grid grid-cols-3 gap-2 py-3">
              <div className="h-10 bg-slate-100 rounded-lg" />
              <div className="h-10 bg-slate-100 rounded-lg" />
              <div className="h-10 bg-slate-100 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="h-10 bg-slate-200 rounded-xl" />
              <div className="h-10 bg-blue-200 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!cars || cars.length === 0) {
    return (
      <EmptyState
        icon={Car}
        title="No cars match your criteria"
        description="Try adjusting your filters, location, or search term to discover available vehicles."
        actionText="Clear All Filters"
        onAction={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onBookNow={onBookNow} />
      ))}
    </div>
  );
};

export default CarGrid;

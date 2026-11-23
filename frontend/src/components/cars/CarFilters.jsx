import React from 'react';
import { Search, MapPin, Fuel, Gauge, Users, SlidersHorizontal, RotateCcw } from 'lucide-react';

const CarFilters = ({ filters, onFilterChange, onReset }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft p-5 lg:p-6 mb-8">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-bold">
          <SlidersHorizontal className="w-5 h-5 text-blue-600" />
          <span>Filter & Search Vehicles</span>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search by brand/model */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Search Brand / Model
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="e.g. BMW, Swift, Thar..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="City, Airport, Area..."
              value={filters.location}
              onChange={(e) => onFilterChange('location', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Fuel Type */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Fuel Type
          </label>
          <div className="relative">
            <Fuel className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={filters.fuelType}
              onChange={(e) => onFilterChange('fuelType', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition"
            >
              <option value="">All Fuel Types</option>
              <option value="petrol">Petrol</option>
              <option value="diesel">Diesel</option>
              <option value="electric">Electric (EV)</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        {/* Transmission */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Transmission
          </label>
          <div className="relative">
            <Gauge className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={filters.transmission}
              onChange={(e) => onFilterChange('transmission', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition"
            >
              <option value="">All Transmissions</option>
              <option value="automatic">Automatic</option>
              <option value="manual">Manual</option>
            </select>
          </div>
        </div>
      </div>

      {/* Secondary filter row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100">
        {/* Seating Capacity */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Seating Capacity
          </label>
          <div className="relative">
            <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={filters.seats}
              onChange={(e) => onFilterChange('seats', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition"
            >
              <option value="">Any Seating</option>
              <option value="4">4 Seater</option>
              <option value="5">5 Seater</option>
              <option value="7">7 Seater</option>
              <option value="8">8+ Seater</option>
            </select>
          </div>
        </div>

        {/* Price Sorting */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Sort by Price
          </label>
          <select
            value={filters.sortByPrice}
            onChange={(e) => onFilterChange('sortByPrice', e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition"
          >
            <option value="">Recommended</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {/* Max Price Range Slider */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Max Price / Day
            </label>
            <span className="text-xs font-bold text-blue-600">₹{filters.maxPrice}</span>
          </div>
          <input
            type="range"
            min="1000"
            max="25000"
            step="500"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default CarFilters;

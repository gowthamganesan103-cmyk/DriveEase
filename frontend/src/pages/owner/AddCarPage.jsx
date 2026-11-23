import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Car, MapPin, Fuel, Gauge, Users, DollarSign, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { carService } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const AddCarPage = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    registrationNumber: '',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    seatingCapacity: 5,
    pricePerDay: '',
    location: '',
    description: '',
    imageUrl: '',
    available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.brand || !formData.model || !formData.pricePerDay || !formData.registrationNumber) {
      error('Please fill in all required fields (Brand, Model, Reg Number, Price)');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        pricePerDay: Number(formData.pricePerDay),
        price: Number(formData.pricePerDay), // Support both naming styles
        seatingCapacity: Number(formData.seatingCapacity),
      };

      await carService.addCar(payload);
      success('Vehicle successfully listed in your fleet!');
      navigate('/owner/cars');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to list car. Please try again.';
      error(typeof msg === 'string' ? msg : 'Error adding car.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/owner/cars')}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Add New Vehicle to Fleet
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Provide vehicle specifications and daily pricing to make it available for rental.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Brand & Model */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Brand / Manufacturer *
              </label>
              <input
                type="text"
                name="brand"
                required
                placeholder="e.g. BMW, Toyota, Hyundai, Tata"
                value={formData.brand}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Car Model *
              </label>
              <input
                type="text"
                name="model"
                required
                placeholder="e.g. 3 Series, Fortuner, Creta, Harrier"
                value={formData.model}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Registration Number & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Registration / Plate Number *
              </label>
              <input
                type="text"
                name="registrationNumber"
                required
                placeholder="e.g. DL 01 AB 1234"
                value={formData.registrationNumber}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Price Per Day (₹ INR) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  name="pricePerDay"
                  required
                  min="500"
                  max="100000"
                  placeholder="3500"
                  value={formData.pricePerDay}
                  onChange={handleChange}
                  className="w-full pl-8 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Fuel Type, Transmission, Seating */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Fuel Type
              </label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric (EV)</option>
                <option value="Hybrid">Hybrid</option>
                <option value="CNG">CNG</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Transmission
              </label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Seating Capacity
              </label>
              <input
                type="number"
                name="seatingCapacity"
                min="2"
                max="12"
                value={formData.seatingCapacity}
                onChange={handleChange}
                className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Location & Image URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Pickup Location / Hub
              </label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Airport Terminal 3, Cyber Hub"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Car Image URL (Optional)
              </label>
              <input
                type="url"
                name="imageUrl"
                placeholder="https://images.unsplash.com/photo-..."
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Leave empty for automatic professional category imagery.
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Vehicle Description & Rules
            </label>
            <textarea
              name="description"
              rows={3}
              placeholder="State any specific details, sanitization standards, and vehicle perks..."
              value={formData.description}
              onChange={handleChange}
              className="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
          </div>

          {/* Submit buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/owner/cars')}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 transition flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{submitting ? 'Adding Car...' : 'List Car in Fleet'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCarPage;

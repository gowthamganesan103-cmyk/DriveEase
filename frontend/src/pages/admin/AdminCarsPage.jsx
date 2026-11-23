import React, { useState, useEffect } from 'react';
import { carService } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Car, Search } from 'lucide-react';

const AdminCarsPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    carService.getAvailableCars().then((res) => {
      const list = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setCars(list);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = cars.filter((c) => {
    const q = search.toLowerCase();
    return (
      (c.brand || '').toLowerCase().includes(q) ||
      (c.model || '').toLowerCase().includes(q) ||
      (c.registrationNumber || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Vehicle Fleet Administration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review all vehicle listings registered across customer and host accounts.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter by brand, model, registration..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-xs sm:text-sm focus:outline-hidden"
        />
      </div>

      {loading ? (
        <LoadingSpinner size="lg" text="Loading fleet..." />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-4 px-5">Vehicle</th>
                <th className="py-4 px-5">Reg Number</th>
                <th className="py-4 px-5">Location</th>
                <th className="py-4 px-5">Specs</th>
                <th className="py-4 px-5">Price / Day</th>
                <th className="py-4 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filtered.map((car) => (
                <tr key={car.id} className="hover:bg-slate-50 transition">
                  <td className="py-4 px-5 flex items-center gap-3">
                    <img src={getCarImage(car)} alt="Car" className="w-12 h-9 rounded-lg object-cover" />
                    <div>
                      <div className="font-bold text-slate-900">{car.brand} {car.model}</div>
                      <div className="text-[10px] text-slate-400">ID #{car.id}</div>
                    </div>
                  </td>
                  <td className="py-4 px-5 font-mono font-bold text-slate-900">
                    {car.registrationNumber || 'N/A'}
                  </td>
                  <td className="py-4 px-5 text-slate-600">{car.location || 'Hub'}</td>
                  <td className="py-4 px-5 text-slate-500 capitalize">
                    {car.fuelType} • {car.transmission} • {car.seatingCapacity} seats
                  </td>
                  <td className="py-4 px-5 font-bold text-slate-900">
                    {formatCurrency(car.pricePerDay || car.price || 0)}
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge status={car.available !== false ? 'AVAILABLE' : 'RENTED'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminCarsPage;

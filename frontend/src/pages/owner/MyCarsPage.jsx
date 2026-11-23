import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit2, Trash2, MapPin, Fuel, Gauge, Users, Car, CheckCircle } from 'lucide-react';
import { carService } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';
import { getCarImage } from '../../utils/carImages';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import EditCarModal from '../../components/cars/EditCarModal';
import { useToast } from '../../context/ToastContext';

const MyCarsPage = () => {
  const { success, error } = useToast();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [editingCar, setEditingCar] = useState(null);
  const [deletingCar, setDeletingCar] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchMyCars();
  }, []);

  const fetchMyCars = async () => {
    try {
      setLoading(true);
      const res = await carService.getMyCars();
      const list = Array.isArray(res.data) ? res.data : res.data.content || [];
      setCars(list);
    } catch (err) {
      console.warn('Backend fetch cars error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingCar) return;
    try {
      setDeleteLoading(true);
      await carService.deleteCar(deletingCar.id);
      success(`${deletingCar.brand} ${deletingCar.model} has been deleted.`);
      setDeletingCar(null);
      fetchMyCars();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to delete car. It may have existing bookings.';
      error(typeof msg === 'string' ? msg : 'Error deleting car.');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            My Vehicle Fleet
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your listed cars, adjust daily pricing, and monitor rental statuses.
          </p>
        </div>

        <Link
          to="/owner/add-car"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Car</span>
        </Link>
      </div>

      {/* Grid of owned cars */}
      {loading ? (
        <LoadingSpinner size="lg" text="Retrieving your fleet..." />
      ) : cars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => {
            const img = getCarImage(car);
            const isAvailable = car.available !== false && car.status !== 'RENTED';

            return (
              <div
                key={car.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden flex flex-col justify-between hover:shadow-soft-lg transition"
              >
                <div>
                  <div className="relative h-48 bg-slate-100">
                    <img
                      src={img}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={isAvailable ? 'AVAILABLE' : 'RENTED'} />
                    </div>
                    {car.registrationNumber && (
                      <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                        {car.registrationNumber}
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{car.brand}</span>
                        <h4 className="text-lg font-bold text-slate-900">{car.model}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-slate-900">{formatCurrency(car.pricePerDay || car.price || 0)}</span>
                        <span className="text-[10px] text-slate-400 block -mt-1">/ day</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{car.location || 'Location Not Specified'}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-slate-100 text-slate-600 text-[11px] text-center">
                      <div className="p-1.5 bg-slate-50 rounded-lg capitalize font-medium">{car.fuelType || 'Petrol'}</div>
                      <div className="p-1.5 bg-slate-50 rounded-lg capitalize font-medium">{car.transmission || 'Automatic'}</div>
                      <div className="p-1.5 bg-slate-50 rounded-lg font-medium">{car.seatingCapacity || 5} Seats</div>
                    </div>
                  </div>
                </div>

                {/* Actions row */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setEditingCar(car)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs transition flex items-center justify-center gap-1.5"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit / Price</span>
                  </button>

                  <button
                    onClick={() => setDeletingCar(car)}
                    className="py-2 px-3 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-xs transition flex items-center justify-center gap-1.5"
                    title="Delete car"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Car}
          title="No cars listed yet"
          description="Start earning by adding your first vehicle to the DriveEase host network."
          actionText="Add Your First Car"
          actionLink="/owner/add-car"
        />
      )}

      {/* Edit Car Modal */}
      {editingCar && (
        <EditCarModal
          car={editingCar}
          isOpen={!!editingCar}
          onClose={() => setEditingCar(null)}
          onSuccess={() => fetchMyCars()}
        />
      )}

      {/* Confirm Delete Dialog */}
      {deletingCar && (
        <ConfirmDialog
          isOpen={!!deletingCar}
          onClose={() => setDeletingCar(null)}
          onConfirm={handleDeleteConfirm}
          title="Delete Car from Fleet?"
          message={`Are you sure you want to delete ${deletingCar.brand} ${deletingCar.model} (${deletingCar.registrationNumber || 'No reg'})? This action cannot be undone.`}
          confirmText="Yes, Delete Car"
          isDanger={true}
          loading={deleteLoading}
        />
      )}
    </div>
  );
};

export default MyCarsPage;

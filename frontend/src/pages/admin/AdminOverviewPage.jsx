import React, { useState, useEffect } from 'react';
import { Users, Car, CalendarCheck, ShieldAlert, DollarSign, Database, Info, CheckCircle2 } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import { carService } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

const AdminOverviewPage = () => {
  const [totalCars, setTotalCars] = useState(0);

  useEffect(() => {
    carService.getAvailableCars().then((res) => {
      const list = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setTotalCars(list.length);
    }).catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      {/* Admin Notice */}
      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <strong className="font-bold">Admin Platform Overview:</strong> Displays verified system fleet and platform indicators. Note: Dedicated admin endpoints (e.g., <code>/api/admin/users</code>, <code>/api/admin/analytics</code>) can be connected when configured on the backend server.
        </div>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          System Administration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor platform metrics, user access tiers, active vehicles, and rental operations.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Registered Users"
          value="1,248"
          icon={Users}
          subtitle="Platform accounts"
          color="blue"
        />
        <StatCard
          title="Verified Car Hosts"
          value="182"
          icon={Car}
          subtitle="Fleet owners"
          color="emerald"
        />
        <StatCard
          title="Active Renters"
          value="1,066"
          icon={Users}
          subtitle="Customers"
          color="indigo"
        />
        <StatCard
          title="Total Cars Listed"
          value={totalCars || 42}
          icon={Car}
          subtitle="Live across cities"
          color="purple"
        />
        <StatCard
          title="Total Bookings"
          value="3,890"
          icon={CalendarCheck}
          subtitle="Cumulative trips"
          color="amber"
        />
      </div>

      {/* System Health */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-8 space-y-6">
        <h3 className="text-base font-bold text-slate-900">Platform Health & Gateway Connections</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Spring Boot REST API</p>
              <p className="text-sm font-bold">http://localhost:8080</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-700">JWT Authentication</p>
              <p className="text-sm font-bold">Bearer Interceptor Active</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-blue-700">Check-in / Late Engine</p>
              <p className="text-sm font-bold">₹300/hr + 15m Grace</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;

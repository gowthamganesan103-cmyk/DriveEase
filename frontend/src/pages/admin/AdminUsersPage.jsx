import React from 'react';
import { Users, ShieldCheck, Mail, Phone, Lock } from 'lucide-react';

const AdminUsersPage = () => {
  // Clear placeholder explanation as requested in requirement #13
  const sampleUsers = [
    { id: 1, name: 'Aravind Kumar', email: 'aravind@example.com', phone: '+91 98765 43210', role: 'CUSTOMER', status: 'Active' },
    { id: 2, name: 'Pooja Sharma', email: 'pooja@hosts.drivease.com', phone: '+91 91234 56789', role: 'OWNER', status: 'Verified Host' },
    { id: 3, name: 'Vikram Singh', email: 'vikram@luxuryrentals.in', phone: '+91 99887 76655', role: 'OWNER', status: 'Verified Host' },
    { id: 4, name: 'Rahul Nair', email: 'rahul.nair@example.com', phone: '+91 97766 55443', role: 'CUSTOMER', status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
        <strong>Backend Architecture Note:</strong> Admin user administration endpoint (<code>GET /api/admin/users</code>) is not declared in the current Spring Boot backend specifications. Displaying demo user tier records. Once backend endpoint is provided, it connects instantly.
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          User Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review customer and host accounts, access privileges, and verification statuses.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
            <tr>
              <th className="py-4 px-5">User</th>
              <th className="py-4 px-5">Contact Details</th>
              <th className="py-4 px-5">Account Role</th>
              <th className="py-4 px-5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {sampleUsers.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 transition">
                <td className="py-4 px-5">
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="text-[10px] text-slate-400">UID #{u.id}</div>
                </td>
                <td className="py-4 px-5 text-slate-600">
                  <div>{u.email}</div>
                  <div className="text-[10px] text-slate-400">{u.phone}</div>
                </td>
                <td className="py-4 px-5">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    u.role === 'OWNER' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-4 px-5">
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {u.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPage;

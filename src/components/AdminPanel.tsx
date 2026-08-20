'use client';

import { useState } from 'react';
import { Users, Shield, DollarSign, UserCheck, Search, MoreVertical, Edit3, UserX, ShieldAlert, Check, RefreshCw } from 'lucide-react';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'ORG_ADMIN' | 'BILLING_MANAGER' | 'MEMBER';
  plan: 'Basic' | 'Pro' | 'Enterprise';
  status: 'Active' | 'Suspended';
  joinedDate: string;
}

export default function AdminPanel() {
  const [currentRole, setCurrentRole] = useState<'SUPER_ADMIN' | 'ORG_ADMIN' | 'BILLING_MANAGER' | 'MEMBER'>('SUPER_ADMIN');
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  const [users, setUsers] = useState<UserRecord[]>([
    { id: 'usr-1', name: 'Rohit Sharma', email: 'rohit@company.com', role: 'SUPER_ADMIN', plan: 'Enterprise', status: 'Active', joinedDate: 'Jan 15, 2026' },
    { id: 'usr-2', name: 'Sarah Jenkins', email: 'sarah@acme.io', role: 'ORG_ADMIN', plan: 'Pro', status: 'Active', joinedDate: 'Mar 10, 2026' },
    { id: 'usr-3', name: 'Alex Rivera', email: 'alex@finance.com', role: 'BILLING_MANAGER', plan: 'Pro', status: 'Active', joinedDate: 'Apr 02, 2026' },
    { id: 'usr-4', name: 'David Kim', email: 'david@devstudio.com', role: 'MEMBER', plan: 'Basic', status: 'Active', joinedDate: 'May 20, 2026' },
    { id: 'usr-5', name: 'Elena Rostova', email: 'elena@startup.org', role: 'MEMBER', plan: 'Basic', status: 'Suspended', joinedDate: 'Jun 11, 2026' },
  ]);

  const handleRoleChange = (userId: string, newRole: UserRecord['role']) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    setNotification(`Updated user role to ${newRole}`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
    setNotification(`User status changed successfully`);
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredUsers = users.filter(
    u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canManageRoles = currentRole === 'SUPER_ADMIN' || currentRole === 'ORG_ADMIN';
  const canManageBilling = currentRole === 'SUPER_ADMIN' || currentRole === 'BILLING_MANAGER';

  return (
    <div className="space-y-8">
      {/* Role Selector Simulator Bar */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">
            <Shield className="w-4 h-4 text-blue-400" />
            Role-Based Access Control (RBAC) System
          </div>
          <h1 className="text-2xl font-extrabold">Role-Based Admin Panel</h1>
          <p className="text-slate-300 text-xs mt-1">
            Simulate administrative viewing permissions across user tiers & manage workspace access.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-xl border border-white/20">
          <span className="text-xs text-slate-300 ml-2 font-medium">Viewing as:</span>
          {(['SUPER_ADMIN', 'ORG_ADMIN', 'BILLING_MANAGER', 'MEMBER'] as const).map((role) => (
            <button
              key={role}
              onClick={() => setCurrentRole(role)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentRole === role
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {role.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {notification && (
        <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Check className="w-4 h-4 text-blue-600" />
            {notification}
          </div>
        </div>
      )}

      {/* Admin KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
            <span>Monthly Recurring Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">$24,850</div>
          <div className="text-xs text-emerald-600 font-semibold">+18.4% MRR Growth</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
            <span>Active Subscriptions</span>
            <UserCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">1,248</div>
          <div className="text-xs text-blue-600 font-semibold">84 Pro • 28 Enterprise</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
            <span>Net Logo Churn Rate</span>
            <ShieldAlert className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">1.2%</div>
          <div className="text-xs text-slate-500 font-semibold">Below industry 2% benchmark</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
            <span>Active Team Members</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{users.length} Users</div>
          <div className="text-xs text-slate-500 font-semibold">{users.filter(u => u.status === 'Active').length} Active Accounts</div>
        </div>
      </div>

      {/* Role Permission Badge Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            User Management & Role Permissions
          </h2>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search user or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {!canManageRoles && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3 rounded-xl flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Read-Only Access:</strong> Your current simulated role (<strong>{currentRole}</strong>) does not have permission to modify admin roles or suspend accounts. Switch to <strong>Super Admin</strong> to test full permission controls.
            </span>
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="py-3.5 px-6">User / Email</th>
                <th className="py-3.5 px-6">Role</th>
                <th className="py-3.5 px-6">Current Plan</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredUsers.map((usr) => (
                <tr key={usr.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-semibold text-slate-900">{usr.name}</div>
                    <div className="text-xs text-slate-500">{usr.email}</div>
                  </td>
                  <td className="py-4 px-6">
                    {canManageRoles ? (
                      <select
                        value={usr.role}
                        onChange={(e) => handleRoleChange(usr.id, e.target.value as UserRecord['role'])}
                        className="bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="SUPER_ADMIN">SUPER ADMIN</option>
                        <option value="ORG_ADMIN">ORG ADMIN</option>
                        <option value="BILLING_MANAGER">BILLING MANAGER</option>
                        <option value="MEMBER">MEMBER</option>
                      </select>
                    ) : (
                      <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {usr.role.replace('_', ' ')}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs font-semibold text-slate-800 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                      {usr.plan} Plan
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    {usr.status === 'Active' ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Suspended
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      disabled={!canManageRoles}
                      onClick={() => handleToggleStatus(usr.id)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                        !canManageRoles
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                          : usr.status === 'Active'
                          ? 'text-red-600 border-red-200 hover:bg-red-50'
                          : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50'
                      }`}
                    >
                      {usr.status === 'Active' ? 'Suspend Account' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

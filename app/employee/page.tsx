'use client';

import Link from 'next/link';
import { Users, Calendar, FileText, Package, BarChart3, LayoutDashboard } from 'lucide-react';
import RequireAuth from '@/components/RequireAuth';
import { useAuth } from '@/contexts/AuthContext';

const roleQuickLinks = {
  receptionist: [
    { href: '/patients/register', label: 'Register Patient', icon: Users },
    { href: '/appointments', label: 'Appointments / Queue', icon: Calendar },
  ],
  nurse: [
    { href: '/appointments', label: 'Queue', icon: Calendar },
    { href: '/medical-records', label: 'Medical Records', icon: FileText },
  ],
  doctor: [
    { href: '/medical-records/consultation', label: 'Consultation Notes', icon: FileText },
    { href: '/appointments', label: 'Today’s Appointments', icon: Calendar },
  ],
  pharmacist: [
    { href: '/inventory', label: 'Inventory', icon: Package },
  ],
  admin: [
    { href: '/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
    { href: '/reports', label: 'Reports', icon: BarChart3 },
  ],
} as const;

export default function EmployeePortalPage() {
  const { user } = useAuth();

  return (
    <RequireAuth>
      <div className="p-6 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h1 className="text-2xl md:text-3xl font-bold text-[#2c3e50] uppercase tracking-wide">
              Employee Portal
            </h1>
            <p className="text-gray-600 mt-2">
              Welcome{user?.name ? `, ${user.name}` : ''}. Role:{' '}
              <span className="font-semibold capitalize">{user?.role}</span>
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-[#2c3e50] mb-4 uppercase tracking-wide">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(user?.role && roleQuickLinks[user.role] ? roleQuickLinks[user.role] : []).map(
                (item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#10b981] transition-colors flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#10b981]" />
                      </div>
                      <div className="font-semibold text-[#2c3e50]">{item.label}</div>
                    </Link>
                  );
                }
              )}

              {/* Fallback */}
              {(!user?.role || roleQuickLinks[user.role]?.length === 0) && (
                <div className="text-gray-600">No quick actions configured for this role.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}


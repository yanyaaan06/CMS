'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  CreditCard,
  Package,
  BarChart3,
} from 'lucide-react';

const modules = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'patients',
    label: 'Patients',
    href: '/patients',
    icon: Users,
  },
  {
    id: 'appointments',
    label: 'Appointments',
    href: '/appointments',
    icon: Calendar,
  },
  {
    id: 'medical-records',
    label: 'Medical Records',
    href: '/medical-records',
    icon: FileText,
  },
  {
    id: 'billing',
    label: 'Billing',
    href: '/billing',
    icon: CreditCard,
  },
  {
    id: 'inventory',
    label: 'Inventory',
    href: '/inventory',
    icon: Package,
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: BarChart3,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-bold text-[#2c3e50] mb-4 uppercase tracking-wide">
          Modules
        </h2>
        <nav className="space-y-2">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = pathname.startsWith(module.href);

            return (
              <Link
                key={module.id}
                href={module.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#10b981] text-white'
                    : 'text-[#2c3e50] hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{module.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

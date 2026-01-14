'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/system-portal', label: 'System Portal' },
  { href: '/event', label: 'Event' },
  { href: '/about', label: 'About' },
  { href: '/telephone-directory', label: 'Telephone Directory' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <nav className="bg-[#2c3e50] text-white w-full">
      {/* Main Navigation Bar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold uppercase tracking-wide">
          YAS
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-[#10b981] transition-colors ${
                pathname === link.href ? 'text-[#10b981]' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <div>
              <div className="text-sm font-semibold">{user?.name || 'Guest'}</div>
              <div className="text-xs text-gray-300 capitalize">{user?.role || 'No Role'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1 hover:bg-[#10b981] rounded transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}

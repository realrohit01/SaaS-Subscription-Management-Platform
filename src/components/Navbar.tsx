'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CreditCard, BarChart3, Shield, Package, Zap } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/', icon: Zap },
    { name: 'Subscription Plans', href: '/plans', icon: Package },
    { name: 'Billing & Invoices', href: '/billing', icon: CreditCard },
    { name: 'Usage Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Admin Panel', href: '/admin', icon: Shield },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl font-bold flex items-center justify-center shadow-sm">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <Link href="/" className="font-extrabold text-xl text-slate-900 tracking-tight">
              SaaS<span className="text-blue-600">Pulse</span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-1 sm:space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              ● Active Plan: Pro
            </span>
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              RA
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

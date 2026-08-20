import Link from 'next/link';
import { Package, CreditCard, BarChart3, Shield, ArrowRight, Zap, Database, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      title: 'Subscription Plans & Upgrades',
      description: 'Manage monthly/annual tiers, prorated plan upgrades, and active subscription status via Stripe.',
      href: '/plans',
      icon: Package,
      badge: 'Active Plan: Pro',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Automated Billing & Invoices',
      description: 'View automated invoice histories, download PDF receipts, and configure Stripe auto-renew schedules.',
      href: '/billing',
      icon: CreditCard,
      badge: '5 Paid Invoices',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Usage Analytics Dashboard',
      description: 'Track real-time API call volumes, telemetry, database storage usage, and plan quotas.',
      href: '/analytics',
      icon: BarChart3,
      badge: '68.5% Quota Used',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      title: 'Role-Based Admin Panel',
      description: 'Configure RBAC permissions, manage user team roles, inspect MRR growth, and override plans.',
      href: '/admin',
      icon: Shield,
      badge: 'Super Admin Access',
      color: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <div className="relative bg-slate-900 text-white rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30">
            <Zap className="w-3.5 h-3.5" /> Next.js • Node.js • PostgreSQL • Stripe API Platform
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Scalable SaaS Subscription & Billing Management
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            Manage your subscription tiers, automated customer invoicing, real-time usage telemetry, and role-based permissions in one unified platform.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/plans"
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              Explore Plans & Upgrades
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/analytics"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition-all"
            >
              View Usage Analytics
            </Link>
          </div>
        </div>
      </div>

      {/* Tech Stack Indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Framework</div>
            <div className="text-sm font-bold text-slate-900">Next.js 14 App Router</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Database</div>
            <div className="text-sm font-bold text-slate-900">PostgreSQL + Prisma</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Billing Engine</div>
            <div className="text-sm font-bold text-slate-900">Stripe API & Webhooks</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Access Control</div>
            <div className="text-sm font-bold text-slate-900">Role-Based (RBAC)</div>
          </div>
        </div>
      </div>

      {/* Feature Modules Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">Platform Core Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`p-3 rounded-2xl text-white bg-gradient-to-r ${item.color} shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{item.description}</p>
                </div>

                <div className="pt-6 flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:gap-3 transition-all">
                  Open Module
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Check, Zap, AlertTriangle, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';

export default function SubscriptionManager() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [currentPlan, setCurrentPlan] = useState<string>('Pro');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const plans = [
    {
      name: 'Basic',
      priceMonthly: 9,
      priceYearly: 7,
      description: 'Ideal for individuals and small side projects starting out.',
      features: [
        'Up to 10,000 API Requests/mo',
        'Standard Email Support',
        'Basic Usage Analytics',
        'Manual PDF Invoices',
        'Single User Access',
      ],
      badge: null,
      highlight: false,
    },
    {
      name: 'Pro',
      priceMonthly: 29,
      priceYearly: 23,
      description: 'Perfect for growing SaaS businesses requiring scale & automated billing.',
      features: [
        'Up to 500,000 API Requests/mo',
        'Automated Billing & Invoices',
        'Advanced Analytics Dashboard',
        'Priority Ticket Support',
        'Team Access (Up to 5 Seats)',
        'Custom Webhooks Integration',
      ],
      badge: 'Most Popular',
      highlight: true,
    },
    {
      name: 'Enterprise',
      priceMonthly: 99,
      priceYearly: 79,
      description: 'Full-featured solution with role-based admin controls & SLA support.',
      features: [
        'Unlimited API Requests',
        'Role-Based Admin Panel',
        'Dedicated Account Manager',
        'Custom Stripe Billing Workflows',
        '99.9% Uptime SLA',
        'Unlimited Team Seats',
      ],
      badge: 'Maximum Scale',
      highlight: false,
    },
  ];

  const handleSelectPlan = async (planName: string) => {
    if (planName === currentPlan) return;
    setLoadingPlan(planName);

    try {
      // Call Stripe API Route
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planName, billingCycle }),
      });

      const data = await response.json();
      
      // Simulate successful plan update
      setTimeout(() => {
        setCurrentPlan(planName);
        setLoadingPlan(null);
        setNotification(`Successfully updated subscription to ${planName} Plan (${billingCycle})!`);
        setTimeout(() => setNotification(null), 4000);
      }, 1000);
    } catch (err) {
      setLoadingPlan(null);
      alert('Error updating subscription plan.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Current Active Plan Overview Card */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-400/30">
                Active Subscription
              </span>
              <span className="text-slate-400 text-xs">• Renews on Sept 1, 2026</span>
            </div>
            <h2 className="text-3xl font-extrabold flex items-center gap-3">
              {currentPlan} Plan
              <span className="text-sm font-medium text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-0.5 rounded-md">
                Active
              </span>
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              Your organization is billed {billingCycle === 'monthly' ? 'monthly' : 'annually'}. Standard auto-renewal enabled.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => alert("Stripe Customer Portal opening... Manage payment methods or cancel anytime.")}
              className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Manage Billing Details
            </button>
          </div>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 flex items-center justify-between shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-medium text-sm">{notification}</span>
          </div>
        </div>
      )}

      {/* Plan Header & Toggle */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-extrabold text-slate-900">Choose the Right Plan for Your Scale</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
          Upgrade or downgrade at any time. Prorated billing is automatically handled via Stripe.
        </p>

        <div className="inline-flex items-center bg-slate-200/80 p-1 rounded-xl">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              billingCycle === 'monthly'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
              billingCycle === 'yearly'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Yearly Billing
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const isCurrent = currentPlan === plan.name;
          const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;

          return (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.highlight
                  ? 'border-2 border-blue-600 shadow-xl scale-105 z-10'
                  : 'border border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  {isCurrent && (
                    <span className="text-xs bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-md">
                      Current Plan
                    </span>
                  )}
                </div>
                <p className="text-slate-500 text-xs mb-6 min-h-[36px]">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-slate-900">${price}</span>
                  <span className="text-slate-500 text-sm"> / month</span>
                  {billingCycle === 'yearly' && (
                    <div className="text-xs text-blue-600 font-medium mt-1">Billed annually (${price * 12}/yr)</div>
                  )}
                </div>

                <div className="space-y-3 mb-8">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Features Included</div>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                disabled={isCurrent || loadingPlan === plan.name}
                onClick={() => handleSelectPlan(plan.name)}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  isCurrent
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                    : plan.highlight
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {loadingPlan === plan.name ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : isCurrent ? (
                  'Current Plan Active'
                ) : (
                  <>
                    Upgrade to {plan.name}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

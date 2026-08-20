'use client';

import { useState } from 'react';
import { Download, FileText, CreditCard, CheckCircle2, Clock, AlertCircle, Plus, ExternalLink, ShieldCheck } from 'lucide-react';

interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Failed';
  plan: string;
  period: string;
}

export default function BillingInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 'INV-2026-008', date: 'Aug 01, 2026', amount: '$29.00', status: 'Paid', plan: 'Pro Plan', period: 'Aug 1 - Aug 31' },
    { id: 'INV-2026-007', date: 'Jul 01, 2026', amount: '$29.00', status: 'Paid', plan: 'Pro Plan', period: 'Jul 1 - Jul 31' },
    { id: 'INV-2026-006', date: 'Jun 01, 2026', amount: '$29.00', status: 'Paid', plan: 'Pro Plan', period: 'Jun 1 - Jun 30' },
    { id: 'INV-2026-005', date: 'May 01, 2026', amount: '$9.00', status: 'Paid', plan: 'Basic Plan', period: 'May 1 - May 31' },
    { id: 'INV-2026-004', date: 'Apr 01, 2026', amount: '$9.00', status: 'Paid', plan: 'Basic Plan', period: 'Apr 1 - Apr 30' },
  ]);

  const [autoBillingEnabled, setAutoBillingEnabled] = useState(true);
  const [emailReceipts, setEmailReceipts] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const handleDownloadPdf = (invoice: Invoice) => {
    // Generate text/pdf simulation download file
    const content = `================================================
SAAS SUBSCRIPTION PLATFORM INVOICE
================================================
Invoice Number: ${invoice.id}
Date Issued:    ${invoice.date}
Billing Period: ${invoice.period}
Plan:           ${invoice.plan}
Status:         ${invoice.status}
Total Amount:   ${invoice.amount} USD

Payment Method: Visa ending in 4242 (Stripe)
Thank you for your business!
================================================`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Automated Billing & Invoices</h1>
          <p className="text-slate-500 text-sm mt-1">
            Access past invoices, manage Stripe auto-billing schedules, and update your default payment method.
          </p>
        </div>
        <button
          onClick={() => alert("Stripe Customer Portal Connection: Seamlessly update card info or tax IDs via Stripe.")}
          className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
        >
          <ExternalLink className="w-4 h-4" />
          Stripe Portal Access
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Invoice History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Invoice History
                </h2>
                <p className="text-slate-500 text-xs mt-0.5">Automated receipts generated at every renewal cycle</p>
              </div>
              <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-md">
                {invoices.length} Total Invoices
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-6">Invoice ID</th>
                    <th className="py-3.5 px-6">Date & Period</th>
                    <th className="py-3.5 px-6">Amount</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-900">{inv.id}</td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-800">{inv.date}</div>
                        <div className="text-xs text-slate-400">{inv.period}</div>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-900">{inv.amount}</td>
                      <td className="py-4 px-6">
                        {inv.status === 'Paid' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Paid
                          </span>
                        )}
                        {inv.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                            <Clock className="w-3.5 h-3.5 text-amber-600" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDownloadPdf(inv)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Payment Methods & Settings */}
        <div className="space-y-6">
          {/* Payment Method Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
              Primary Payment Method
            </h3>

            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3 relative overflow-hidden shadow-md">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-sm tracking-wider">VISA</span>
                <span className="text-xs bg-blue-500 text-white font-bold px-2 py-0.5 rounded">DEFAULT</span>
              </div>
              <div className="font-mono text-lg tracking-widest pt-2">
                •••• •••• •••• 4242
              </div>
              <div className="flex justify-between items-center text-xs text-slate-400 pt-2">
                <span>Expires 12/28</span>
                <span>Rohit Sharma</span>
              </div>
            </div>

            <button 
              onClick={() => alert("Card Update Modal: Enter new credit card details securely processed via Stripe Elements.")}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              Update Payment Card
            </button>
          </div>

          {/* Auto-Billing Settings Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              Automated Billing Settings
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-900">Auto-Renewal</div>
                  <div className="text-xs text-slate-500">Automatically renew subscription each month</div>
                </div>
                <button
                  onClick={() => setAutoBillingEnabled(!autoBillingEnabled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    autoBillingEnabled ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      autoBillingEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <div className="text-sm font-semibold text-slate-900">Email Invoices</div>
                  <div className="text-xs text-slate-500">Receive automated PDF receipts after payment</div>
                </div>
                <button
                  onClick={() => setEmailReceipts(!emailReceipts)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    emailReceipts ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      emailReceipts ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

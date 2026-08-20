import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'SaaS Subscription & Billing Management Platform',
  description: 'Manage SaaS subscriptions, automated billing, invoices, usage analytics, and role-based administration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-sm text-slate-500">
          <p>© 2026 SaaS Subscription Platform. Next.js • PostgreSQL • Stripe Integration.</p>
        </footer>
      </body>
    </html>
  );
}

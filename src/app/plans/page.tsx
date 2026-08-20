import SubscriptionManager from '@/components/SubscriptionManager';

export const metadata = {
  title: 'Subscription Plans & Upgrades | SaaS Platform',
};

export default function PlansPage() {
  return (
    <div className="space-y-6">
      <SubscriptionManager />
    </div>
  );
}

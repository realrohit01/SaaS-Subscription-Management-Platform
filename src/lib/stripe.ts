import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_key_for_development', {
  apiVersion: '2024-06-20' as any,
  typescript: true,
});

export const createCheckoutSession = async (params: {
  priceId: string;
  customerId?: string;
  customerEmail?: string;
  successUrl: string;
  cancelUrl: string;
}) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    // Development fallback simulation
    return {
      id: 'cs_test_mock_' + Math.random().toString(36).substring(7),
      url: `${params.successUrl}?session_id=mock_session`,
    };
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price: params.priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    customer: params.customerId,
    customer_email: params.customerId ? undefined : params.customerEmail,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
  });

  return session;
};

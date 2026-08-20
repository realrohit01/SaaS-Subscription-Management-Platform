import { NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { planName, billingCycle } = body;

    const priceId = planName === 'Pro' 
      ? (billingCycle === 'yearly' ? 'price_pro_yearly' : 'price_pro_monthly')
      : (billingCycle === 'yearly' ? 'price_ent_yearly' : 'price_ent_monthly');

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const session = await createCheckoutSession({
      priceId,
      customerEmail: 'user@example.com',
      successUrl: `${appUrl}/billing?success=true`,
      cancelUrl: `${appUrl}/plans?canceled=true`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}

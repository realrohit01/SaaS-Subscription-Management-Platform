import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature') || '';

  let event;
  try {
    if (process.env.STRIPE_WEBHOOK_SECRET) {
      event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
    } else {
      event = JSON.parse(body);
    }
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Signature Error: ${err.message}` }, { status: 400 });
  }

  // Handle Stripe Webhook Events
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Payment checkout completed for session:', session.id);
      // Logic to upgrade user plan in PostgreSQL database via Prisma
      break;

    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      console.log('Automated invoice payment succeeded:', invoice.id);
      // Logic to insert new Paid Invoice record into PostgreSQL database
      break;

    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      const subscription = event.data.object;
      console.log('Subscription status updated:', subscription.id, subscription.status);
      // Synchronize subscription status in PostgreSQL database
      break;

    default:
      console.log(`Unhandled webhook event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

import { Request, Response } from 'express';
import Stripe from 'stripe';
import { env } from '../config/env';

const stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2025-04-30.basil' as any });

export async function createPaymentIntent(req: Request, res: Response) {
  const { amount, currency = 'usd' } = req.body as { amount: number; currency?: string };
  if (!Number.isInteger(amount) || amount <= 0) return res.status(400).json({ message: 'Invalid amount' });
  const intent = await stripe.paymentIntents.create({ amount, currency, automatic_payment_methods: { enabled: true } });
  return res.json({ clientSecret: intent.client_secret });
}

export async function webhook(req: Request, res: Response) {
  const signature = req.headers['stripe-signature'];
  if (!signature) return res.status(400).send('Missing signature');

  let event: Stripe.Event;
  try {
    const webhookSecret = env.STRIPE_WEBHOOK_SECRET || '';
    if (!webhookSecret) return res.status(200).end();
    event = stripe.webhooks.constructEvent(req.body, signature as string, webhookSecret);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle events if needed
  switch (event.type) {
    case 'payment_intent.succeeded':
      break;
    default:
      break;
  }

  return res.json({ received: true });
}

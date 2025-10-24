import { Request, Response } from 'express';
import { z } from 'zod';
import { Offer } from '../models/Offer';

const listQuerySchema = z.object({ code: z.string().optional(), restaurantId: z.string().optional() });

export async function listOffers(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const { code, restaurantId } = parsed.data;
  const filter: any = { active: true };
  if (code) filter.code = code;
  if (restaurantId) filter.restaurant = restaurantId;

  const items = await Offer.find(filter).limit(50).sort({ createdAt: -1 });
  return res.json(items);
}

const createSchema = z.object({
  code: z.string().toUpperCase(),
  description: z.string().optional(),
  discountType: z.enum(['percent', 'fixed']),
  discountValue: z.number().int().positive(),
  minSubtotal: z.number().int().optional(),
  restaurantId: z.string().optional(),
  active: z.boolean().optional(),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional()
});

export async function createOffer(req: Request, res: Response) {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const { restaurantId, ...rest } = parsed.data;
  const doc = await Offer.create({ restaurant: restaurantId, ...rest });
  return res.status(201).json(doc);
}

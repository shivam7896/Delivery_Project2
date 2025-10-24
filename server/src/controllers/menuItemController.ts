import { Request, Response } from 'express';
import { z } from 'zod';
import { MenuItem } from '../models/MenuItem';

const listQuerySchema = z.object({
  restaurantId: z.string(),
  q: z.string().optional(),
  minRating: z.coerce.number().min(0).max(5).optional()
});

export async function listMenuItems(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { restaurantId, q, minRating } = parsed.data;
  const filter: any = { restaurant: restaurantId };
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (minRating !== undefined) filter.rating = { $gte: minRating };

  const items = await MenuItem.find(filter).limit(100).sort({ rating: -1, createdAt: -1 });
  return res.json(items);
}

const createSchema = z.object({
  restaurantId: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().int().nonnegative(),
  imageUrl: z.string().url().optional(),
  ingredients: z.array(z.string()).optional(),
  options: z
    .array(
      z.object({
        name: z.string(),
        choices: z.array(z.object({ label: z.string(), priceDelta: z.number().int() })),
        required: z.boolean().optional(),
        maxChoices: z.number().int().optional()
      })
    )
    .optional()
});

export async function createMenuItem(req: Request, res: Response) {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { restaurantId, ...rest } = parsed.data;
  const doc = await MenuItem.create({ restaurant: restaurantId, ...rest });
  return res.status(201).json(doc);
}

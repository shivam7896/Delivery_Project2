import { Request, Response } from 'express';
import { z } from 'zod';
import { Restaurant } from '../models/Restaurant';

const listQuerySchema = z.object({
  q: z.string().optional(),
  cuisine: z.string().optional(),
  minRating: z.coerce.number().min(0).max(5).optional()
});

export async function listRestaurants(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const { q, cuisine, minRating } = parsed.data;
  const filter: any = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (cuisine) filter.cuisine = cuisine;
  if (minRating !== undefined) filter.rating = { $gte: minRating };

  const items = await Restaurant.find(filter).limit(50).sort({ rating: -1, createdAt: -1 });
  return res.json(items);
}

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  cuisine: z.array(z.string()).default([]),
  imageUrl: z.string().url().optional(),
  isOpen: z.boolean().optional(),
  etaMinutes: z.number().int().min(10).max(120).optional()
});

export async function createRestaurant(req: Request, res: Response) {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const doc = await Restaurant.create(parsed.data);
  return res.status(201).json(doc);
}

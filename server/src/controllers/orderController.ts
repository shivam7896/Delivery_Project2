import { Request, Response } from 'express';
import { z } from 'zod';
import { Order } from '../models/Order';
import { getIO } from '../socket';

export async function myOrders(req: Request, res: Response) {
  const userId = req.user!.userId;
  const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
  return res.json(orders);
}

const createSchema = z.object({
  restaurantId: z.string(),
  items: z.array(
    z.object({
      menuItemId: z.string(),
      name: z.string(),
      quantity: z.number().int().positive(),
      basePrice: z.number().int().nonnegative(),
      options: z
        .array(
          z.object({
            name: z.string(),
            choices: z.array(z.object({ label: z.string(), priceDelta: z.number().int() }))
          })
        )
        .optional(),
      imageUrl: z.string().optional()
    })
  ),
  subtotal: z.number().int(),
  discount: z.number().int().default(0),
  deliveryFee: z.number().int().default(0),
  tax: z.number().int().default(0),
  total: z.number().int(),
  addressSnapshot: z.any(),
  paymentIntentId: z.string().optional()
});

export async function createOrder(req: Request, res: Response) {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const userId = req.user!.userId;
  const {
    restaurantId,
    items,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    addressSnapshot,
    paymentIntentId
  } = parsed.data;

  const order = await Order.create({
    user: userId,
    restaurant: restaurantId,
    items: items.map((i: any) => ({
      menuItem: i.menuItemId,
      name: i.name,
      quantity: i.quantity,
      basePrice: i.basePrice,
      options: i.options,
      imageUrl: i.imageUrl
    })),
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    addressSnapshot,
    paymentIntentId
  });

  try {
    getIO().emit('order:created', { orderId: order.id, userId });
  } catch {}

  return res.status(201).json(order);
}

const statusSchema = z.object({ status: z.enum(['pending','confirmed','preparing','out_for_delivery','delivered','cancelled']) });

export async function updateOrderStatus(req: Request, res: Response) {
  const { id } = req.params as { id: string };
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const order = await Order.findByIdAndUpdate(id, { status: parsed.data.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });

  try {
    getIO().emit('order:status', { orderId: order.id, status: order.status });
  } catch {}

  return res.json(order);
}

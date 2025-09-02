import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  name: z.string().optional(),
  price: z.number().nonnegative().optional(),
  image: z.url().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
  quantity: z.number().int().min(1).default(1)
});

export const cartSchema = z.object({
  userRef: z.string().optional(),
  guestId: z.string().optional(),
  items: z.array(cartItemSchema).default([]),
  totalPrice: z.number().nonnegative().default(0)
});

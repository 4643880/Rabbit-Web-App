import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid productId')
    .min(1, 'productId is required'),
  name: z.string().optional(),
  price: z.number().nonnegative().optional(),
  image: z.url().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
  quantity: z.number().int().min(1, 'Quantity must be at least 1').default(1)
});

export const cartSchema = z
  .object({
    // At least one of userRef or guestId is required
    userId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/)
      .optional(),
    guestId: z.string().optional(),

    items: z.array(cartItemSchema).optional(),

    totalPrice: z.number().nonnegative().default(0)
  })
  .refine(data => data.userId || data.guestId, {
    message: 'Either userId or guestId is required',
    path: ['userRef']
  });

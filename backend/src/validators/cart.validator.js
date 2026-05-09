import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid productId')
    .min(1, 'productId is required'),
  name: z.string().optional(),
  price: z.number().nonnegative().optional(),
  image: z.url().optional(),
  size: z.string({
    error: 'Size is required'
  }),
  color: z.string({ error: 'Color is required' }),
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

export const cartQtyUpdateSchema = z.object({
  productId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid productId')
    .min(1, 'productId is required'),
  quantity: z
    .number({
      error: 'Quantity is required'
    })
    .int('Quantity must be an integer')
});

// MongoDB ObjectId regex (24 hex characters)
const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const getCartItemsSchema = z
  .object({
    userId: z.string().regex(objectIdRegex, 'Invalid userId').optional(),
    guestId: z.string().min(1, 'guestId is required').optional()
  })
  .refine(data => data.userId || data.guestId, {
    message: 'Either userId or guestId is required'
  });

export const mergeCartSchema = z.object({
  guestId: z
    .string({ error: 'GuestId is required' }) // custom message when missing/undefined
    .min(1, { message: 'GuestId cannot be empty' })
    .optional()
});

export const mergeCartLocalSchema = z.object({
  userId: z
    .string({ error: 'UserId is required' })
    .min(1, { message: 'UserId cannot be empty' }),

  items: z
    .array(
      z.object({
        productId: z
          .string({ error: 'ProductId is required' })
          .min(1, { message: 'ProductId cannot be empty' }),

        quantity: z
          .number({ error: 'Quantity is required' })
          .int({ message: 'Quantity must be an integer' })
          .positive({ message: 'Quantity must be greater than 0' }),

        color: z
          .string({ error: 'Color is required' })
          .min(1, { message: 'Color cannot be empty' }),

        size: z
          .string({ error: 'Size is required' })
          .min(1, { message: 'Size cannot be empty' })
      })
    )
    .min(1, { message: 'Local cart is Empty, At least one item is required' })
});

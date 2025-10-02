import { z } from 'zod';

// 👇 Notice the `as const` (tuple, not just string array)
const orderStatuses = [
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'returned'
];

export const orderStatusSchema = z.object({
  orderStatus: z.enum(orderStatuses, {
    error: `orderStatus must be one of: ${orderStatuses.join(', ')}`
  })
});

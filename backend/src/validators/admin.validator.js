import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  email: z.email({ error: 'Invalid email Address' }),
  // password: min 8, max 128, must contain at least one letter and one number
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password too long'),
  // .regex(
  //   /(?=.*[A-Za-z])(?=.*\d)/,
  //   'Password must include letters and numbers'
  // ),

  role: z.enum(['admin', 'customer']).optional().default('customer')
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name too long')
    .optional(),
  email: z.email({ error: 'Invalid email Address' }).optional(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password too long')
    .optional(),
  // .regex(
  //   /(?=.*[A-Za-z])(?=.*\d)/,
  //   'Password must include letters and numbers'
  // ),

  role: z.enum(['admin', 'customer']).optional()
});

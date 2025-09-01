import { z } from 'zod';

export const productParamSchema = z.object({
  id: z
    .string()
    .regex(
      /^[0-9a-fA-F]{24}$/,
      'Product ID must be a valid 24-character MongoDB ObjectId.'
    ) // Validate 24-char MongoDB ObjectId
});

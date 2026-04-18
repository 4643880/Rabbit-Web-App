import { z } from 'zod';

export const getAllProductsQuerySchema = z
  .object({
    collections: z.string().trim().optional(),
    category: z.string().trim().optional(),
    gender: z.string().trim().optional(),
    sizes: z.string().trim().optional(),
    colors: z.string().trim().optional(),
    minPrice: z.string().trim().regex(/^\d+$/, 'Must be a number').optional(),
    maxPrice: z.string().trim().regex(/^\d+$/, 'Must be a number').optional(),
    material: z.string().trim().optional(),
    brands: z.string().trim().optional(),
    sortBy: z.enum(['priceAsc', 'priceDesc', 'popularity']).optional(),
    search: z.string().trim().optional(),
    limit: z.string().trim().regex(/^\d+$/, 'Must be a number').optional()
  })
  .optional();

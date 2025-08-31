import { z } from 'zod';

export const getAllProductsQuerySchema = z.object({
  collection: z.string().optional(),
  category: z.string().optional(),
  gender: z.string().optional(),
  sizes: z.string().optional(), // "M,L,XL"
  colors: z.string().optional(), // "red,blue"
  minPrice: z.string().regex(/^\d+$/, 'Must be a number').optional(),
  maxPrice: z.string().regex(/^\d+$/, 'Must be a number').optional(),
  material: z.string().optional(),
  brands: z.string().optional(),
  sortBy: z.enum(['priceAsc', 'priceDesc', 'popularity']).optional(),
  search: z.string().optional(),
  limit: z.string().regex(/^\d+$/, 'Must be a number').optional()
});

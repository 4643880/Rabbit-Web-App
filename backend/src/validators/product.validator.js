import { z } from 'zod';

export const productZodSchema = z.object({
  name: z.string().trim().min(1, 'Product name is required'),
  description: z.string().trim().min(1, 'Product description is required'),
  price: z
    // @ts-ignore
    .number({ invalid_type_error: 'Price must be a number' })
    .min(0, 'Price cannot be negative'),

  discountPrice: z
    // @ts-ignore
    .number({ invalid_type_error: 'Discount price must be a number' })
    .min(0, 'Discount cannot be negative')
    .optional(),

  countInStock: z
    // @ts-ignore
    .number({ invalid_type_error: 'Count in stock must be a number' })
    .min(0, 'Stock count cannot be negative')
    .default(0),

  sku: z.string().trim().min(1, 'SKU is required').toUpperCase(),

  category: z.string().trim().min(1, 'Category is required'),
  brand: z.string().trim().min(1, 'Brand is required'),

  sizes: z
    .array(z.string().trim().min(1, 'Size cannot be empty'))
    .nonempty('At least one size is required'),
  colors: z
    .array(z.string().trim().min(1, 'Color cannot be empty'))
    .nonempty('At least one color is required'),

  collections: z.string().trim().min(1, 'Collections is required'),
  material: z.string().trim().min(1, 'Material is required'),

  // @ts-ignore
  gender: z.enum(['men', 'women', 'unisex', 'kids'], {
    required_error: 'Gender is required',
    invalid_type_error: 'Gender must be one of: men, women, unisex, kids'
  }),

  images: z
    .array(
      z.object({
        url: z.url('Image URL must be valid'),
        altText: z.string().trim().optional()
      })
    )
    .nonempty('At least one image is required'),

  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),

  tags: z.array(z.string().trim().toLowerCase()).optional(),

  dimensions: z
    .object({
      length: z
        // @ts-ignore
        .number({ invalid_type_error: 'Length must be a number' })
        .min(0, 'Length cannot be negative')
        .default(0),
      width: z
        // @ts-ignore
        .number({ invalid_type_error: 'Width must be a number' })
        .min(0, 'Width cannot be negative')
        .default(0),
      height: z
        // @ts-ignore
        .number({ invalid_type_error: 'Height must be a number' })
        .min(0, 'Height cannot be negative')
        .default(0)
    })
    .default({ length: 0, width: 0, height: 0 }),

  weight: z
    // @ts-ignore
    .number({ invalid_type_error: 'Weight must be a number' })
    .min(0, 'Weight cannot be negative')
    .default(0)
});

export const productUpdateZodSchema = productZodSchema.partial();

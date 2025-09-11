import { z } from 'zod';

// Single checkout item schema
const checkoutItemSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  name: z.string().min(1, 'Product name is required'),
  image: z.string().url('Product image must be a valid URL'),
  price: z.number().min(0, 'Product price cannot be negative'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  size: z.string().optional(),
  color: z.string().optional()
});

// Shipping address schema
const shippingAddressSchema = z.object({
  address: z.string().min(1, 'Shipping address is required'),
  city: z.string().min(1, 'City is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required')
});

// Checkout schema
export const checkoutZodSchema = z.object({
  checkoutItems: z
    .array(checkoutItemSchema)
    .min(1, 'At least one item is required'),
  shippingAddress: shippingAddressSchema,
  paymentMethod: z.enum([
    'paypal',
    'credit_card',
    'stripe',
    'cash_on_delivery'
  ]),
  totalPrice: z.number().min(0, 'Total price cannot be negative'),
  paymentDetails: z.any().optional() // can hold PayPal/Stripe response etc.
});

import { z } from 'zod';

/**
 * Zod schemas define the "contract" (expected JSON fields & types)
 * for Automation Exercise API responses.
 */

export const productSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  price: z.string().min(1), // API returns prices like "Rs. 500"
  brand: z.string().min(1),
  category: z.object({
    usertype: z.object({
      usertype: z.string().min(1),
    }),
    category: z.string().min(1),
  }),
});

export const productsListResponseSchema = z.object({
  responseCode: z.literal(200),
  products: z.array(productSchema),
});

export const brandSchema = z.object({
  id: z.number(),
  brand: z.string().min(1),
});

export const brandsListResponseSchema = z.object({
  responseCode: z.literal(200),
  brands: z.array(brandSchema),
});

export const apiMessageResponseSchema = z.object({
  responseCode: z.number(),
  message: z.string().min(1),
});

export const userDetailResponseSchema = z.object({
  responseCode: z.literal(200),
  user: z.object({
    id: z.number(),
    name: z.string(),
    email: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    company: z.string(),
    address1: z.string(),
    country: z.string(),
    state: z.string(),
    city: z.string(),
    zipcode: z.string(),
  }),
});

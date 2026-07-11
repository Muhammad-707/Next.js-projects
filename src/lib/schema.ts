import { z } from 'zod';

export const CATEGORIES = ['cars', 'motorcycles', 'yachts', 'jets'] as const;
export type Category = (typeof CATEGORIES)[number];

export const SPEC_KEYS = [
  'power',
  'topSpeed',
  'accel',
  'engine',
  'weight',
  'length',
  'guests',
  'range',
  'crew',
  'cabin',
  'price',
] as const;
export type SpecKey = (typeof SPEC_KEYS)[number];

const dateish = z.union([z.date(), z.string()]).transform((value) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid date: ${String(value)}`);
  return date;
});

export const frontmatterSchema = z.object({
  title: z.string().min(1),
  kicker: z.string().min(1),
  dek: z.string().min(1),
  category: z.enum(CATEGORIES),
  brand: z.string().min(1),
  model: z.string().min(1),
  year: z.number().int().min(2015).max(2100),
  price: z.number().positive(),
  hue: z.number().min(0).max(360),
  date: dateish,
  updated: dateish.optional(),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean().optional().default(false),
  draft: z.boolean().optional().default(false),
  image: z.object({
    query: z.string().min(1),
    alt: z.string().min(1),
  }),
  specs: z
    .array(
      z.object({
        labelKey: z.enum(SPEC_KEYS),
        value: z.string().min(1),
      }),
    )
    .min(3),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

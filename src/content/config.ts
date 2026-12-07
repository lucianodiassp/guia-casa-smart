import { defineCollection, z } from 'astro:content';
import { PILLAR_SLUGS } from '../lib/pillars';
import { SITE } from '../lib/site';

const pillarEnum = z.enum(PILLAR_SLUGS);

const storeEnum = z.enum(['amazon', 'mercadolivre', 'shopee', 'magalu', 'outro']);

export const affiliateOfferSchema = z.object({
  store: storeEnum,
  label: z.string().min(2).optional(),
  url: z.string().url(),
  note: z.string().optional(),
});

const artigos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(10, 'O título deve ter pelo menos 10 caracteres.'),
    description: z
      .string()
      .min(30, 'A descrição SEO deve ter pelo menos 30 caracteres.')
      .max(180, 'Mantenha a descrição SEO abaixo de 180 caracteres.'),
    pillar: pillarEnum,
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: z
      .string()
      .startsWith('/images/', 'A imagem de capa deve estar em /images/ (ex.: /images/automacao/capa.webp).'),
    coverAlt: z.string().min(10, 'Forneça um texto alternativo descritivo para a imagem de capa.'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    tags: z.array(z.string().min(2)).default([]),
    readingTimeOverride: z.number().int().positive().optional(),
    affiliateNotice: z.boolean().default(true),
    author: z
      .object({
        name: z.string().default(SITE.defaultAuthor.name),
        role: z.string().default(SITE.defaultAuthor.role),
        bio: z.string().optional(),
      })
      .default(SITE.defaultAuthor),
    faqs: z
      .array(
        z.object({
          question: z.string().min(5),
          answer: z.string().min(10),
        }),
      )
      .default([]),
  }),
});

const produtos = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string().min(3),
    brand: z.string().min(2),
    pillar: pillarEnum,
    badge: z.string().optional(),
    summary: z.string().min(15),
    priceRange: z.string().optional(),
    rating: z.number().min(0).max(5).optional(),
    image: z.string().startsWith('/images/').optional(),
    imageAlt: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    specs: z.record(z.string(), z.string()).default({}),
    offers: z.array(affiliateOfferSchema).min(1, 'Cadastre pelo menos um link de loja.'),
  }),
});

export const collections = { artigos, produtos };

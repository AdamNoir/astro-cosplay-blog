import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalUrl = z.union([z.string().url(), z.literal('')]).optional().default('');

const events = defineCollection({
  loader: file('src/content/events.json'),
  schema: z.object({
    id: z.string(),
    month: z.string().min(3).max(3),
    day: z.string().regex(/^\d{2}$/),
    eventName: z.string().min(1),
    city: z.string().min(1),
    cosplay: z.string().min(1),
    details: z.string().optional().default('Photocard booth + fotos + mini meet.'),
  }),
});

const sets = defineCollection({
  loader: file('src/content/sets.json'),
  schema: z.object({
    id: z.string(),
    setTitle: z.string().min(1),
    setDescription: z.string().min(1),
    setPatreon: optionalUrl,
    setShop: optionalUrl,
    setGumroad: optionalUrl,
    img: z.string().startsWith('/'),
    captionTitle: z.string().min(1),
    captionDesc: z.string().min(1),
  }),
});

export const collections = { events, sets };

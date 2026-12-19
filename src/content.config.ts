import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Mirrors the Wix CMS "Projects" collection.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.array(z.string()).default([]),
    location: z.string().optional(),
    scale: z.string().optional(),
    surface: z.string().optional(),
    technique: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    processImage: z.string().optional(),
    processCaption: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { projects };

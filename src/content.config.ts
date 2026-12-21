import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Mirrors the Wix CMS "Projects" collection.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(), // shown under the title in galleries, e.g. "Temple Mural"
    category: z.array(z.enum(['bespoke-murals', 'patterns', 'kids-mural', 'explorations-and-crafts'])).default([]),
    order: z.number().default(0),
    // Main picture: used as the page banner and the gallery card.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imagePosition: z.string().optional(), // CSS object-position for the banner crop, e.g. "center 20%"
    // Specification
    surface: z.string().optional(),
    technique: z.string().optional(),
    scale: z.string().optional(), // artwork size
    installation: z.string().optional(),
    location: z.string().optional(),
    duration: z.string().optional(),
    // More pictures, each with an optional caption.
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string().default(''), caption: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { projects };

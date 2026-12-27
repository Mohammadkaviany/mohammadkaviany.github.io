import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), category: z.string(), summary: z.string(),
    type: z.enum(['professional', 'personal', 'collaborative', 'experimental', 'unspecified']),
    technologies: z.array(z.string()), role: z.string(),
    problem: z.string(), challenge: z.string(), solution: z.string(), approach: z.string(),
    value: z.string(), flow: z.array(z.string()).min(2),
    order: z.number(), visual: z.enum(['layers', 'analytics', 'document', 'web', 'flow', 'monitor', 'vision']),
    website: z.string().url().optional(),
    image: z.string().optional(), imageAlt: z.string().optional(),
  }),
});
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(), subtitle: z.string(), date: z.coerce.date(),
    minutes: z.number(), category: z.string(), draft: z.boolean().default(true),
    cover: z.string().optional(),
  }),
});
export const collections = { projects, insights };

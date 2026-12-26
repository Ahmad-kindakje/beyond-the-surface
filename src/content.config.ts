import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    section: z.enum(['technical', 'security', 'research', 'perspectives']),
    type: z.enum(['Learning notes', 'Technical analysis', 'Personal perspective']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };

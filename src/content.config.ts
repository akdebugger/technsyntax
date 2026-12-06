import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    readTime: z.string(),
    category: z.string(),
    ogImage: z.string(),
    author: z.string().default('TechnSyntax Team'),
  }),
});

export const collections = { blog };

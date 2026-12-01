import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tales = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tales' }),
  schema: z.object({
    title: z.string(),
    unspsc: z.string(),
    spendType: z.string(),
    kraljic: z.string(),
    hook: z.string(),
    shouldCost: z.array(
      z.object({
        label: z.string(),
        percent: z.number(),
      })
    ),
    vendors: z.array(
      z.object({
        name: z.string(),
        tier: z.string(),
        hq: z.string(),
        edge: z.string(),
      })
    ),
  }),
});

export const collections = { tales };

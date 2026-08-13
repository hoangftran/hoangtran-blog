import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    index: z.number().int().nonnegative(),
    updated: z.coerce.date().optional(),
    slug: z.string().optional(),
    tags: z.array(z.string()).default([]),
    prerequisites: z.array(z.number().int().nonnegative()).default([]),
    draft: z.boolean().default(false),
    comments: z.boolean().default(true),
    cover: z.string().optional(),
  }),
});

export const collections = { posts };

export type Post = {
  id: string;
  slug: string;
  body: string;
  collection: 'posts';
  data: {
    title: string;
    description: string;
    date: Date;
    index: number;
    updated?: Date;
    slug?: string;
    tags: string[];
    prerequisites: number[];
    draft: boolean;
    comments: boolean;
    cover?: string;
  };
};

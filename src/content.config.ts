import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories } from './data/project-categories';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    categories: z.array(z.enum(projectCategories)).min(1),
    stack: z.array(z.string().min(1)).min(1),
    repositoryUrl: z.url().startsWith('https://'),
    order: z.number().int().positive(),
    flagship: z.boolean().default(false),
    figure: z.enum(['transaction', 'retrieval']).optional(),
    screenshot: z.object({
      src: image(),
      alt: z.string().trim().min(1),
      caption: z.string().trim().min(1),
    }).optional(),
  }),
});

export const collections = { projects };

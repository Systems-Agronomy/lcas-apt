import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const modules = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/modules', generateId: ({ entry }) => entry.replace(/^\d+-/, '').replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    category: z.enum(['setup', 'household', 'management', 'outcomes']),
    icon: z.string(),
    summary: z.string(),
    form: z.string().optional(),
    formLabel: z.string().optional(),
  }),
});

const toolbox = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/toolbox', generateId: ({ entry }) => entry.replace(/^\d+-/, '').replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    step: z.number(),
    icon: z.string(),
    summary: z.string(),
  }),
});

const people = defineCollection({
  loader: file('src/data/people.json'),
  schema: z.object({ name: z.string(), role: z.string(), org: z.string(), photo: z.string() }),
});

const datasets = defineCollection({
  loader: file('src/data/datasets.json'),
  schema: z.object({
    title: z.string(), authors: z.string(), year: z.number(), crop: z.string(),
    country: z.string(), season: z.string(), url: z.string().url(),
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.json'),
  schema: z.object({
    type: z.enum(['analysis', 'data', 'documentation']),
    authors: z.string(), year: z.number(), venue: z.string(), title: z.string(), file: z.string(),
  }),
});

export const collections = { modules, toolbox, people, datasets, publications };

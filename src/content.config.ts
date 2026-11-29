import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // src/content/projects/<lang>/<slug>.md  ->  id "<lang>/<slug>"
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      /** Which plot the card draws: the voice signal, the offline/online step, the altitude curve. */
      figure: z.enum(['voice', 'sync', 'altitude']),
      figureCaption: z.string(),
      specs: z.array(z.object({ label: z.string(), value: z.string() })),
      repo: z.string().url().optional(),
      photos: z
        .array(z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }))
        .default([]),
      video: z.object({ src: z.string(), caption: z.string() }).optional(),
    }),
});

export const collections = { projects };

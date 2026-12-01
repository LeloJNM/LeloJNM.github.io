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
      /** Which plot the card draws: the voice signal, the offline/online step, the altitude curve, stock going down and restocked. */
      figure: z.enum(['voice', 'sync', 'altitude', 'stock']),
      figureCaption: z.string(),
      /** Real photo or screenshot shown on the home card instead of the plot. */
      cover: z
        .object({
          src: image(),
          alt: z.string().min(1),
          caption: z.string(),
          /** CSS object-position for the crop. */
          position: z.string().default('50% 50%'),
        })
        .optional(),
      specs: z.array(z.object({ label: z.string(), value: z.string() })),
      repo: z.string().url().optional(),
      photos: z
        .array(z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }))
        .default([]),
      videos: z
        .array(
          z.object({
            src: z.string(),
            /** Still frame shown before playback (preload is off). */
            poster: z.string(),
            caption: z.string(),
            /** Landscape recording; portrait (phone) is the default. */
            wide: z.boolean().default(false),
          }),
        )
        .default([]),
    }),
});

export const collections = { projects };

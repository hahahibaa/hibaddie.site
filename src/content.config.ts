import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Home page sections: src/content/home/*.md
const home = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/home' }),
  schema: z.object({
    name: z.string().optional(),
    tagline: z.string().optional(),
    photo: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    // achievement chips
    chips: z
      .array(z.object({ label: z.string(), where: z.string().optional(), year: z.string().optional() }))
      .optional(),
    // title-block rows on the cover
    meta: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
    // gallery: one group per project, each with its own media
    groups: z
      .array(
        z.object({
          title: z.string(),
          slug: z.string(),
          media: z
            .array(
              z.object({
                src: z.string(),
                caption: z.string().optional(),
                cover: z.boolean().optional(),
                poster: z.string().optional(),
              }),
            )
            .default([]),
        }),
      )
      .optional(),
    // reading, grouped into lists
    lists: z
      .array(
        z.object({
          title: z.string(),
          items: z
            .array(
              z.object({
                title: z.string(),
                by: z.string().optional(),
                href: z.string().optional(),
                where: z.string().optional(),
              }),
            )
            .default([]),
        }),
      )
      .optional(),
    items: z
      .array(
        z.object({
          title: z.string(),
          org: z.string().optional(),
          period: z.coerce.string().optional(),
          description: z.string().optional(),
          href: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

// Files starting with "_" are ignored, so you can keep templates/drafts around.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tools: z.array(z.string()).default([]),
    repo: z.string().optional(),
    link: z.string().optional(),
    featured: z.boolean().default(true),
    gallery: z.string().optional(), // slug of the matching gallery group
    // id of an interactive hero component to render above the write-up
    interactive: z.enum(['soft-finger']).optional(),
    // the expandable panel shown on the home page for featured work
    brief: z
      .object({
        problem: z.string().optional(),
        built: z.string().optional(),
        results: z.string().optional(),
        failed: z.string().optional(),
        next: z.string().optional(),
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

// The Test Bench: work in progress and experiments
const bench = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/bench' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    status: z.string().optional(), // e.g. "in progress", "works-ish", "abandoned"
    draft: z.boolean().default(false),
  }),
});

export const collections = { home, projects, bench };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with _ are ignored.
const md = (base: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${base}` });
const post = {
  title: z.string(),
  description: z.string().optional(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(false),
  lang: z.enum(['vi', 'en']).default('en'),
};

/** Blog: the folder is the topic, `subtopics` uses the keys in i18n.ts. */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.strictObject({ ...post, subtopics: z.array(z.string()).min(1) }),
});
const musicPosts = defineCollection({ loader: md('music/posts'), schema: z.strictObject(post) });
const concerts = defineCollection({
  loader: md('music/concerts'),
  schema: z.strictObject({
    title: z.string(),
    date: z.coerce.date(),
    group: z.enum(['vnso', 'sso', 'others']),
    venue: z.string(),
    orchestra: z.string(),
    conductor: z.string().optional(),
    soloists: z.array(z.string()).default([]),
    // In programme order. Write `- interval` where the interval falls.
    works: z.array(z.union([
      z.literal('interval'),
      z.strictObject({ title: z.string(), soloist: z.string().optional(), movements: z.array(z.string()).default([]) }),
    ])).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog, musicPosts, concerts };

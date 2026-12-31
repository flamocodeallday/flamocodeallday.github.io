import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ui } from './i18n';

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
  schema: z.strictObject({
    ...post,
    subtopics: z.array(z.string()).min(1),
    // Posts with the same series name link to the part before and after them.
    series: z.strictObject({ name: z.string(), part: z.number() }).optional(),
  }),
});
/** The original text of a translated blog post, at the same path as the post. The post then offers both versions. */
const originals = defineCollection({ loader: md('originals'), schema: z.strictObject({ lang: z.literal('vi') }) });
const musicPosts = defineCollection({
  loader: md('music/posts'),
  schema: ({ image }) => z.strictObject({ ...post, cover: image().optional() }),
});

/** What every concert page records. SSO has not given permission for more, so its files are refused if they hold more. */
const work = { title: z.string(), soloist: z.string().optional(), movements: z.array(z.string()).default([]) };
const concert = {
  title: z.string(),
  date: z.coerce.date(),
  venue: z.string(),
  orchestra: z.string(),
  conductor: z.string().optional(),
  soloists: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
};
// Works stand in programme order. Write `- interval` where the interval falls, and `- part: Part 1` for a heading.
const programme = <T extends z.ZodRawShape>(shape: T) =>
  z.array(z.union([z.literal('interval'), z.strictObject({ part: z.string() }), z.strictObject(shape)])).default([]);
const note = { background: z.string().optional(), programme_note: z.string().optional() };

const concerts = defineCollection({
  loader: md('music/concerts'),
  schema: ({ image }) => z.discriminatedUnion('group', [
    z.strictObject({ ...concert, group: z.enum(['sso', 'others']), works: programme(work) }),
    z.strictObject({
      ...concert,
      group: z.literal('vnso'),
      time: z.string().optional(),
      season: z.string().optional(),
      partners: z.string().optional(),
      sponsor: z.string().optional(),
      poster: image(),
      introduction: z.strictObject(note).optional(),
      works: programme({
        ...work, ...note,
        performer: z.string().optional(),
        piano_order: z.string().optional(),
        suites: z.array(z.strictObject({ name: z.string(), movements: z.array(z.string()) })).optional(),
      }),
      biographies: z.array(z.strictObject({ name: z.string(), text: z.string() })).default([]),
      cover_source: z.string(),
      programme_source: z.string().optional(),
      programme_note_source: z.string().optional(),
      orchestra_source: z.string(),
    }),
  ]),
});
/** Text about an orchestra. The file name is the concert group. */
const orchestras = defineCollection({ loader: md('music/orchestras'), schema: z.strictObject({ name: z.string() }) });
/** Library: one file per book. `order` is its place in Brian's own list, `tags` are its three hashtags. */
const books = defineCollection({
  loader: md('library/books'),
  schema: ({ image }) => z.strictObject({
    title: z.string(),
    author: z.string(),
    order: z.number(),
    year: z.number(),
    languages: z.array(z.string()).min(1),
    shelf: z.enum(['heavy', 'stars']).optional(),
    tags: z.array(z.string()).length(3),
    cover: image(),
    summary: z.string(),
    source: z.url().optional(), // the Goodreads page the summary comes from
    thoughts: z.string().optional(),
  }),
});
export const collections = { blog, originals, musicPosts, concerts, orchestras, books };

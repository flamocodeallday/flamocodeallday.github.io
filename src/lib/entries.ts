import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS, topicOf } from '../site';
import { ui } from '../i18n';
import { href } from './href';
import { postMotif, type MotifId } from './motifs';

export type BlogPost = CollectionEntry<'blog'>;
export type Original = CollectionEntry<'originals'>;
export type MusicPost = CollectionEntry<'musicPosts'>;
export type Concert = CollectionEntry<'concerts'>;

/** One line in a list, whatever it links to. */
export interface Entry {
  href: string; title: string; description?: string; date: Date; draft: boolean; lang?: string;
  main: string; subs: string[]; mins?: number; motif: MotifId; seed: string;
  image?: ImageMetadata; // shown in place of the drawing
  keys: Record<string, string[]>; // what the filters match on
}

/** Drafts appear only under `npm run dev`. */
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newest = (a: { data: { date: Date } }, b: { data: { date: Date } }) => +b.data.date - +a.data.date;
const readMins = (p: { body?: string }) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 220));

export const topicId = (p: BlogPost) => p.id.split('/')[0];
export const subtopicNames = (p: BlogPost) =>
  p.data.subtopics.map((s) => topicOf(topicId(p)).subtopics.find((x) => x.id === s)!.name);

export async function getBlog(topic?: string) {
  const all = await getCollection('blog', visible);
  for (const p of all) {
    const t = TOPICS.find((t) => t.id === topicId(p));
    if (!t) throw new Error(`Post "${p.id}" is in a folder that is not a topic in src/i18n.ts`);
    for (const s of p.data.subtopics)
      if (!t.subtopics.some((x) => x.id === s)) throw new Error(`Post "${p.id}": "${s}" is not a subtopic of ${t.name}. Use: ${t.subtopics.map((x) => x.id).join(', ')}`);
  }
  // Same day: the later part of a series counts as newer.
  return all.filter((p) => !topic || topicId(p) === topic)
    .sort((a, b) => newest(a, b) || (b.data.series?.part ?? 0) - (a.data.series?.part ?? 0));
}
export const getMusicPosts = async () => (await getCollection('musicPosts', visible)).sort(newest);
export const getConcerts = async () => (await getCollection('concerts', visible)).sort(newest);

export const blogEntry = (p: BlogPost): Entry => ({
  ...p.data, href: href(`/blog/${p.id}/`), main: topicOf(topicId(p)).name, subs: subtopicNames(p), mins: readMins(p),
  motif: postMotif(topicId(p), p.data.subtopics), seed: p.id, keys: { subtopic: p.data.subtopics },
});
export const musicPostEntry = (p: MusicPost): Entry => ({
  ...p.data, href: href(`/music/${p.id}/`), main: ui.music.kinds.blog, subs: [], mins: readMins(p),
  motif: 'harmonics', seed: p.id, image: p.data.cover, keys: { show: ['blog'], year: [String(p.data.date.getUTCFullYear())] },
});
export const concertEntry = (c: Concert): Entry => ({
  ...c.data, href: href(`/music/concerts/${c.id}/`), main: c.data.group === 'others' ? c.data.orchestra : ui.music.kinds[c.data.group], subs: [],
  motif: 'harmonics', seed: c.id, image: c.data.group === 'vnso' ? c.data.poster : undefined, keys: { show: [c.data.group], year: [String(c.data.date.getUTCFullYear())] },
});
export const byDate = (a: Entry, b: Entry) => +b.date - +a.date;

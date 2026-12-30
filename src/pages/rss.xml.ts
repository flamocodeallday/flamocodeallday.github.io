import rss from '@astrojs/rss';
import { blogEntry, byDate, getBlog, getMusicPosts, musicPostEntry } from '../lib/entries';
import { SITE } from '../site';
export const GET = async (ctx: { site?: URL }) =>
  rss({
    title: SITE.name, description: SITE.description, site: ctx.site!,
    items: [...(await getBlog()).map(blogEntry), ...(await getMusicPosts()).map(musicPostEntry)].sort(byDate)
      .map((e) => ({ title: e.title, description: e.description, pubDate: e.date, link: e.href })),
  });

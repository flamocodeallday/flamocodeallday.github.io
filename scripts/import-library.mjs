// Usage: npm run import-library      (reads ../literature and ../docs/zeph-lines.md, writes src/content/library)
// Running it again overwrites the files it made. The originals are never changed.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp'; // comes with Astro

const SRC = new URL('../../literature/', import.meta.url), OUT = new URL('../src/content/library/', import.meta.url);
for (const d of ['books', 'covers']) mkdirSync(new URL(`${d}/`, OUT), { recursive: true });
const read = (url) => readFileSync(url, 'utf8').replace(/\r/g, '');

// The eight filters, and the Goodreads genres that lead to each. The names shown are in src/i18n.ts.
const TAGS = {
  classics: ['Classics'],
  philosophy: ['Philosophy'],
  romance: ['Romance', 'Contemporary Romance'],
  mystery: ['Mystery', 'Thriller', 'Mystery Thriller', 'Horror'],
  historical: ['Historical', 'Historical Fiction'],
  drama: ['Drama', 'Plays', 'Theatre'],
  childhood: ['Childrens', 'Animals', 'Dogs'],
  speculative: ['Fantasy', 'Dystopia', 'Science Fiction'],
};

// These summaries are Brian's own edit, or short enough to show whole.
const WHOLE = ['my-sweet-orange-tree', 'my-annihilation', 'the-stranger', 'the-alchemist'];
// From the others the site takes one to three sentences in a row, 60 words at most: [first words, last words].
// When Brian has written his own summary in literature.md, move the book to WHOLE.
const EXCERPT = {
  'the-sweetness-at-the-bottom-of-the-pie': ['It is the summer of 1950', 'pinned to its beak.'],
  'sense-and-sensibility': ['Marianne Dashwood wears', 'gossip and innuendo.'],
  'kane-and-abel': ['William Lowell Kane and Abel', 'twentieth-century America.'],
  'the-first-time': ['Behind the shiny facade', 'yet another love affair.'],
  'the-fountainhead': ['This modern classic is', 'against a great creator.'],
  '7-years-later': ['After a stormy divorce', 'A kidnapping?'],
  'white-bim-black-ear': ['White Bim Black Ear is the story', 'contrast to one another.'],
  'the-miser': ['The five-act play', 'Elise and Cleante.'],
  'white-nights': ['Set in St. Petersburg', 'initially brings them together.'],
  anthem: ['In all that was left of humanity', 'the woman of his choice.'],
};

// Main colour of each cover, a little darker, as cloth or leather would be. A new book gets its cover's dominant colour.
const SPINE = {
  'my-sweet-orange-tree': '#a9501f', 'my-annihilation': '#1d1a1a', 'the-stranger': '#e8e3d8', 'the-alchemist': '#b93218',
  'the-sweetness-at-the-bottom-of-the-pie': '#507527', 'sense-and-sensibility': '#22343c', 'kane-and-abel': '#41596b',
  'the-first-time': '#8b5f35', 'the-fountainhead': '#28398c', '7-years-later': '#17707c', 'white-bim-black-ear': '#2f6c99',
  'the-miser': '#5a5350', 'white-nights': '#cdb78f', anthem: '#50331f',
};
const hex = ({ r, g, b }) => `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;

function summary(slug, text) {
  if (WHOLE.includes(slug)) return text;
  if (!EXCERPT[slug]) throw new Error(`${slug}: add it to WHOLE or EXCERPT in scripts/import-library.mjs`);
  const [first, last] = EXCERPT[slug], from = text.indexOf(first), to = text.indexOf(last, from);
  if (from < 0 || to < 0) throw new Error(`${slug}: its summary has changed, so the EXCERPT no longer fits`);
  const part = text.slice(from, to + last.length), words = part.split(/\s+/).length;
  if (words > 60) throw new Error(`${slug}: the excerpt has ${words} words`);
  return part;
}

const books = read(new URL('literature.md', SRC)).split(/^## /m).slice(1);
for (const [i, block] of books.entries()) {
  const [heading, ...lines] = block.split('\n');
  const [, title, star] = heading.match(/^(.+?)(?: \((super star|star)\))?$/);
  const at = {};
  let key;
  for (const line of lines) {
    const m = line.match(/^(author|read|read in|cover|summary|thoughts|genres|summary_source): ?(.*)$/);
    if (m) at[(key = m[1])] = m[2];
    else if (key) at[key] += `\n${line}`;
  }
  for (const k in at) at[k] = at[k].trim();
  const slug = at.cover.replace(/\.\w+$/, ''), genres = at.genres.split(', ');
  const image = sharp(fileURLToPath(new URL(at.cover, SRC)));
  await image.clone().resize({ width: 320, withoutEnlargement: true }).webp({ quality: 82 }).toFile(fileURLToPath(new URL(`covers/${slug}.webp`, OUT)));
  const data = {
    title, author: at.author, order: i + 1, year: Number(at.read), languages: at['read in'].split(', '),
    shelf: { 'super star': 'heavy', star: 'stars' }[star],
    tags: Object.keys(TAGS).filter((t) => TAGS[t].some((g) => genres.includes(g))),
    cover: `../covers/${slug}.webp`, spine: SPINE[slug] ?? hex((await image.stats()).dominant),
    summary: summary(slug, at.summary), source: at.summary_source?.match(/\((.+)\)$/)?.[1], thoughts: at.thoughts,
  };
  const yaml = Object.entries(data).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `${k}: ${JSON.stringify(v)}\n`).join('');
  writeFileSync(new URL(`books/${slug}.md`, OUT), `---\n${yaml}---\n`);
  console.log(slug, data.year, data.shelf ?? '-', data.tags.join(' '), data.summary.split(/\s+/).length);
}

// Zeph's lines, word for word: **id** (note), then one line of text.
const lines = [...read(new URL('../../docs/zeph-lines.md', import.meta.url)).matchAll(/^\*\*(\w+)\*\*.*\n(.+)$/gm)];
writeFileSync(new URL('zeph.json', OUT), `${JSON.stringify(Object.fromEntries(lines.map(([, id, text]) => [id, text])), null, 2)}\n`);
console.log(lines.length, 'lines for Zeph');

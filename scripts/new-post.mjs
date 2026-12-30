// Usage: npm run new -- math/linear-algebra "Post title"
//        npm run new -- music "Post title"
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { ui } from '../src/i18n.ts';
const places = ['music', ...Object.entries(ui.topics).flatMap(([t, v]) => Object.keys(v.subtopics).map((s) => `${t}/${s}`))];
const [place, ...rest] = process.argv.slice(2);
const title = rest.join(' ').trim();
const slug = title.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!places.includes(place) || !slug) {
  console.error(`Usage: npm run new -- <place> "Post title"\nPlaces: ${places.join(', ')}`);
  process.exit(1);
}
const [topic, subtopic] = place.split('/');
const dir = `src/content/${subtopic ? `blog/${topic}` : 'music/posts'}`;
const file = new URL(`../${dir}/${slug}.md`, import.meta.url);
if (existsSync(file)) { console.error('A post with that name already exists.'); process.exit(1); }
mkdirSync(new URL('.', file), { recursive: true });
const d = new Date(), pad = (n) => String(n).padStart(2, '0');
writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: ""
date: ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}
${subtopic ? `subtopics: [${subtopic}]\n` : ''}draft: true
---

`);
console.log(`Created ${dir}/${slug}.md`);

// Usage: npm run import-music        (reads ../music, writes src/content/music)
// Running it again overwrites the files it made. The originals are never changed.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp'; // comes with Astro

const SRC = new URL('../../music/', import.meta.url), OUT = new URL('../src/content/music/', import.meta.url);
for (const d of ['concerts', 'posts', 'images', 'orchestras']) mkdirSync(new URL(`${d}/`, OUT), { recursive: true });

// Only the fields named here reach the repo. SSO has not given permission for anything else.
const ALLOW = {
  sso: { concert: ['title', 'date', 'venue', 'orchestra', 'conductor', 'soloists'], work: ['title', 'soloist', 'movements'] },
  vnso: {
    concert: ['title', 'date', 'time', 'venue', 'orchestra', 'conductor', 'soloists', 'season', 'partners', 'sponsor',
      'cover_source', 'programme_source', 'programme_note_source', 'orchestra_source'],
    work: ['title', 'soloist', 'performer', 'piano_order', 'movements', 'suites', 'background', 'programme_note'],
  },
};
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));

/** One source file → { head, items, orchestra, biographies } */
function parse(text) {
  const head = {}, items = [], orchestra = [], biographies = [];
  let mode = 'works', at = head, m;
  const lines = text.replace(/\r/g, '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if ((m = line.match(/^# (.+)/))) {
      if (m[1] === 'Intermission') items.push('interval');
      else if (/^Part \d+$/.test(m[1])) items.push({ part: m[1] });
      else if (m[1] === 'About the orchestra') mode = orchestra;
      else if (m[1].startsWith('Performer biographies')) mode = biographies;
      else throw new Error(`Unknown section: ${m[1]}`);
    } else if ((m = line.match(/^## (.+)/))) {
      if (mode === 'works') items.push((at = { title: m[1] }));
      else mode.push((at = { name: m[1], text: '' }));
    } else if (mode !== 'works') at.text += `${line}\n`;
    else if ((m = line.match(/^(\w+): ?(.*)$/))) {
      let value = m[2];
      if (value === '|') {
        value = '';
        while (i + 1 < lines.length && /^( {2}|\s*$)/.test(lines[i + 1])) value += `${lines[++i].slice(2)}\n`;
      }
      at[m[1]] = value.trim();
    } else if (line.trim()) throw new Error(`Cannot read this line: ${line}`);
  }
  for (const b of [...orchestra, ...biographies]) b.text = b.text.trim();
  return { head, items, orchestra, biographies };
}

// "Name (piano), Name (cello)": a comma starts a new person only if that person has an instrument.
const people = (s) => (!s || s === 'none listed' ? [] : s.split(/(?<=\)), (?=[^,()]+\()/));

function work(w) {
  const { movements, movements_suite_1: one, movements_suite_2: two, ...rest } = w;
  const list = (s) => s.split(' / ');
  if (movements) rest.movements = list(movements);
  if (one) rest.suites = [one, two].map((s, i) => ({ name: `Suite No. ${i + 1}`, movements: list(s) }));
  return rest;
}

const yaml = (v, pad = '') => {
  if (Array.isArray(v)) return v.map((x) => `\n${pad}- ${typeof x === 'object' ? yaml(x, `${pad}  `).trimStart() : yaml(x)}`).join('');
  if (typeof v === 'object') return Object.entries(v).filter(([, x]) => x?.length !== 0)
    .map(([k, x]) => `\n${pad}${k}:${typeof x === 'object' ? yaml(x, `${pad}  `) : ` ${yaml(x, `${pad}  `)}`}`).join('');
  if (v.includes('\n')) return `|-\n${v.split('\n').map((l) => (l ? pad + l : '')).join('\n')}`;
  return /^(\d{4}-\d\d-\d\d|interval|vnso|sso)$/.test(v) ? v : JSON.stringify(v);
};
const save = (path, data, body = '') => { writeFileSync(new URL(path, OUT), `---${yaml(data)}\n---\n${body}`); console.log(path); };
const picture = async (from, slug, width) => {
  await sharp(fileURLToPath(new URL(from, SRC))).resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(fileURLToPath(new URL(`images/${slug}.webp`, OUT)));
  return `../images/${slug}.webp`;
};

let vnso;
for (const file of readdirSync(SRC).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(new URL(file, SRC), 'utf8');
  if (file.endsWith('-blog.md')) {
    const [, title, day, month, year] = text.match(/^title: (.+) \((\d+)\/(\d+)\/(\d+)\)/);
    const slug = file.replace('-blog.md', ''), date = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    const cover = await picture(text.match(/^cover: (.+)$/m)[1].trim(), slug, 1400);
    save(`posts/${slug}.md`, { title, date, cover }, text.replace(/\r/g, '').split(/^# .+$/m)[1]);
    continue;
  }
  const group = file.startsWith('sso-') ? 'sso' : 'vnso', allow = ALLOW[group];
  const { head, items, orchestra, biographies } = parse(text);
  const slug = file.replace('.md', '').replace(/^turandot.*/, 'vnso-turandot').replace(/-\d{4}-\d\d-\d\d$/, '');
  const data = { ...pick(head, allow.concert), soloists: people(head.soloists), group };
  if (group === 'vnso') {
    const intro = items.findIndex((x) => x.title === 'Programme introduction');
    if (intro >= 0) data.introduction = pick(items.splice(intro, 1)[0], ['background', 'programme_note']);
    data.biographies = biographies;
    data.poster = await picture(head.cover, slug, 1200);
    vnso ??= orchestra[0];
    if (vnso.name !== orchestra[0].name || vnso.text !== orchestra[0].text) throw new Error(`${file}: the orchestra text differs`);
  }
  data.works = items.map((x) => (x.title ? pick(work(x), allow.work) : x));
  save(`concerts/${slug}.md`, data);
}
save('orchestras/vnso.md', { name: vnso.name }, `\n${vnso.text}\n`);

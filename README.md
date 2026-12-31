# Personal site

Built with Astro and published to GitHub Pages on every push. Needs Node 22.23.4 or later.

## Put it online the first time
1. On GitHub, create an empty **public** repo named `<username>.github.io`, using your exact username.
2. In the repo, set **Settings → Pages → Source** to **GitHub Actions**.
3. In this folder, run:
   ```bash
   git init -b main
   git add .
   git commit -m "Start site"
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
4. Watch the **Actions** tab. When it finishes, open `https://<username>.github.io`.

## Write a post
```bash
npm install                                            # first time only
npm run new -- math/linear-algebra "Post title"        # or: music "Post title"
npm run dev                                            # preview, drafts included
```
Write in the new `.md` file, set `draft: false`, then run `git add . && git commit -m "New post" && git push`.
A blog post's folder is its topic. Add more subtopics in its `subtopics` line. The cover is drawn from the file name.
For maths, code, tables and footnotes, see `src/content/blog/ai-ml/formatting-guide.md`.

To link the posts of a series, give each one `series: { name: laef, part: 1 }`.
To show a Vietnamese original beside its translation, put it at the same path under `src/content/originals/`, starting with `lang: vi`. The post then gets a note and two language buttons.

Drafts stay off the site, but in a public repo anyone can read the `.md` files.

## Add a concert
Put the source file and poster in `../music`, then run `npm run import-music`. It overwrites the concert files it made before.
From SSO files it copies only the title, date, venue, orchestra, conductor, soloists and programme. The list is at the top of `scripts/import-music.mjs`.

## Add a book
Add it to `../literature/literature.md` with its cover beside it, then in `scripts/import-library.mjs` say whether its summary is shown whole or in part, and run `npm run import-library`.
It overwrites the book files it made before, and copies Zeph's lines from `../docs/zeph-lines.md`. Change both there, not here.

## Where to change things
| To change | Edit |
|---|---|
| Your name, and GitHub, LinkedIn and email links | `src/site.ts` |
| The icons of those links | `src/components/ContactLinks.astro` |
| The title and introduction on the front page | `src/i18n.ts`, under `about` |
| Menu names, blog topics and subtopics, all buttons and labels (English and Vietnamese) | `src/i18n.ts` |
| Colours of drawings and topics | `src/styles/colours.css` |
| Overall look | `src/styles/global.css` |
| What Music and the Library share: colours, title, filters, years | `src/styles/hall.css` |
| Look of Music | `src/styles/music.css` |
| Look of the Library | `src/styles/library.css` |
| Zeph's drawing | `src/components/Zeph.astro` |
| Drawings | `src/lib/motifs.ts` |
| The logo in the footer | `src/logo.svg` |
| The browser tab icon | `public/favicon.svg` |

## Languages
The site is in English. `src/i18n.ts` already holds the Vietnamese interface text, and each post can set `lang: en` or `lang: vi`.
An EN/VI switch still needs Vietnamese pages under `/vi/` and a button in the header.

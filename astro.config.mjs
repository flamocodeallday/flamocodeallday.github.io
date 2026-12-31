import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import keepPunctuation from './src/lib/keep-punctuation.mjs';

// When GitHub Actions builds the site, its address is worked out from the repo name.
// Custom domain: set CUSTOM_DOMAIN = 'https://example.com' and add a public/CNAME file.
const CUSTOM_DOMAIN = '';
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'example/example.github.io').split('/');
const isRoot = CUSTOM_DOMAIN || repo.toLowerCase() === `${owner}.github.io`.toLowerCase();

const base = isRoot ? '/' : `/${repo}/`;

export default defineConfig({
  site: CUSTOM_DOMAIN || `https://${owner.toLowerCase()}.github.io`,
  base,
  redirects: { '/about/': base },
  trailingSlash: 'always',
  devToolbar: { enabled: false }, // it covers the footer
  integrations: [sitemap()],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, keepPunctuation] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});

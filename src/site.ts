import { ui } from './i18n';

// Your details. A change here applies to the whole site.
export const SITE = {
  name: 'Brian',
  description: ui.description,
  year: 2026, // in the footer: © 2026 Brian
  // Links left empty are not shown.
  links: {
    Email: 'mailto:phamminhhh265006@gmail.com',
    LinkedIn: 'https://www.linkedin.com/in/quang-minh-pham-39a200264/',
    GitHub: 'https://github.com/flamocodeallday',
  } as Record<string, string>,
};

export const MENU = [
  { path: '/', name: ui.menu.about },
  { path: '/blog/', name: ui.menu.blog },
  { path: '/music/', name: ui.menu.music },
  { path: '/library/', name: ui.menu.library },
];

// Blog topics are listed in i18n.ts, under `topics`.
export const TOPICS = Object.entries(ui.topics).map(([id, t]) => ({
  id,
  name: t.name,
  subtopics: Object.entries(t.subtopics).map(([id, name]) => ({ id, name })),
}));
export const topicOf = (id: string) => TOPICS.find((t) => t.id === id)!;

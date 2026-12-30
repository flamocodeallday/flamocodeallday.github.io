/* The Library page. The address holds the year, the tag and the open book; everything shown follows from it.
   Zeph speaks about the open book if he has a line for it, and about `topic` when no book is open. */
const $ = <T extends HTMLElement>(sel: string, from: ParentNode = document) => from.querySelector<T>(sel)!;
const $$ = <T extends HTMLElement>(sel: string, from: ParentNode = document) => [...from.querySelectorAll<T>(sel)];

const zeph = $('.zeph'), counter = $('.counter'), desk = $('.desk'), home = desk.parentElement!;
const books = $$('.shelf li'), tiers = $$('.tier'), speech = $$('.speech p'), steps = $('.steps'), call = $('.call');
const phone = matchMedia('(max-width: 62rem)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const values = (name: string) => $$<HTMLButtonElement>(`[data-filter=${name}] button`);
const lines = (on: string) => speech.filter((p) => p.dataset.on === on);

let topic = 'greeting'; // what Zeph talks about while no book is open
let step = 0;
let pause = 0; // the step he had reached when a book was opened
let opener: HTMLElement | null = null; // the book on the shelf that was tapped

/** The address, without anything that would leave the shelves empty. */
function read() {
  const q = new URL(location.href).searchParams;
  const known = (name: string) => (values(name).some((b) => b.dataset.value === q.get(name)) ? q.get(name)! : '');
  const year = known('year'), fits = (li: HTMLElement, tag: string) => (!year || li.dataset.year === year) && (!tag || li.dataset.tags!.split(' ').includes(tag));
  let tag = known('tag');
  if (!books.some((li) => fits(li, tag))) tag = '';
  const book = books.find((li) => li.dataset.book === q.get('book') && fits(li, tag))?.dataset.book ?? '';
  return { year, tag, book, fits };
}
function write(change: Record<string, string>, push = false) {
  const url = new URL(location.href);
  for (const [k, v] of Object.entries({ ...read(), ...change }))
    if (typeof v === 'string') v ? url.searchParams.set(k, v) : url.searchParams.delete(k);
  url.hash = '';
  if (url.href !== location.href) history[push ? 'pushState' : 'replaceState'](null, '', url);
}

function show() {
  const { year, tag, book, fits } = read();
  for (const name of ['year', 'tag'])
    for (const b of values(name)) b.setAttribute('aria-pressed', String(b.dataset.value === (name === 'year' ? year : tag)));
  for (const b of values('tag')) b.hidden = !books.some((li) => fits(li, b.dataset.value!));
  for (const li of books) {
    li.hidden = !fits(li, tag);
    li.dataset.book === book ? $('a', li).setAttribute('aria-current', 'true') : $('a', li).removeAttribute('aria-current');
  }
  for (const box of [...$$('.shelf'), ...tiers]) box.hidden = !$$('li', box).some((li) => !li.hidden);

  // The book opens under the row it was taken from, or on a phone in Zeph's card.
  desk.hidden = !book;
  for (const a of $$('article', desk)) a.hidden = a.id !== book;
  if (book) {
    if (opener?.closest('li')?.dataset.book !== book || opener.closest('[hidden]')) opener = $('a', books.find((li) => li.dataset.book === book && !li.hidden));
    const tier = opener!.closest('.tier')!;
    if (phone.matches) { if (desk.parentElement !== counter) counter.append(desk); }
    else if (desk.previousElementSibling !== tier) tier.after(desk);
  } else if (desk.parentElement === counter) home.append(desk);

  const said = lines(book ? book.replaceAll('-', '_') : topic);
  step = Math.min(step, Math.max(0, said.length - 1));
  for (const p of speech) p.classList.toggle('now', p === said[step]);
  steps.hidden = said.length < 2;
  $<HTMLButtonElement>('[data-step="-1"]').disabled = step === 0;
  $<HTMLButtonElement>('[data-step="1"]').disabled = step >= said.length - 1;
  const count = $('[data-count]');
  count.textContent = count.dataset.count!.replace('{n}', String(step + 1)).replace('{total}', String(said.length));
  zeph.classList.toggle('presents', !!book);
  zeph.classList.toggle('silent', !said.length);
}

/** On a phone Zeph's card can be put away. Whatever is tapped next brings it back. */
function putAway(away: boolean) {
  zeph.classList.toggle('away', away);
  call.hidden = !away;
}

function open(link: HTMLElement) {
  const before = link.getBoundingClientRect().top;
  if (!read().book) pause = step;
  opener = link; step = 0;
  write({ book: link.closest('li')!.dataset.book! }, !read().book);
  putAway(false);
  show();
  // Another open book above may have closed: keep the shelf where it was.
  if (!phone.matches) scrollBy({ top: link.getBoundingClientRect().top - before, behavior: 'instant' });
  counter.scrollTop = 0;
  $('article:not([hidden]) h2', desk).focus({ preventScroll: true });
  if (!phone.matches) desk.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
}
function close() {
  if (!read().book) return;
  write({ book: '' }); step = pause;
  show();
  opener?.focus({ preventScroll: true });
}

for (const li of books) $('a', li).addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // a new tab or window
  e.preventDefault();
  open(e.currentTarget as HTMLElement);
});
for (const b of $$<HTMLButtonElement>('[data-filter] button')) b.addEventListener('click', () => {
  const name = b.closest<HTMLElement>('[data-filter]')!.dataset.filter!, value = b.dataset.value!;
  if (name === 'year') {
    write({ year: value, book: '' });
    topic = lines(`year_${value}`).length ? `year_${value}` : 'greeting';
    step = lines(topic).length - 1; // back to the last greeting, not the first
    if (value) putAway(false);
  } else write({ tag: value }); // Zeph has nothing to add about a tag
  show();
  write({}); // tidy away a tag that this year does not have
});
for (const b of $$<HTMLButtonElement>('[data-say]')) b.addEventListener('click', () => {
  write({ book: '' }); topic = b.dataset.say!; step = 0;
  putAway(false); show();
});
for (const b of $$<HTMLButtonElement>('[data-step]')) b.addEventListener('click', () => {
  step += Number(b.dataset.step); show(); counter.scrollTop = 0;
  if (b.disabled) $<HTMLButtonElement>('[data-step]:not(:disabled)').focus();
});
$('.close', desk).addEventListener('click', close);
$(':scope > .close', counter).addEventListener('click', () => {
  const had = read().book;
  putAway(true); close();
  if (!had) call.focus();
});
call.addEventListener('click', () => { putAway(false); $(':scope > .close', counter).focus(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
addEventListener('popstate', () => { step = read().book ? 0 : pause; show(); });
phone.addEventListener('change', show);

const { year, book } = read();
if (lines(`year_${year}`).length) topic = `year_${year}`;
show();
if (book && !phone.matches) desk.scrollIntoView({ block: 'nearest' }); // a shared link to one book
write({});

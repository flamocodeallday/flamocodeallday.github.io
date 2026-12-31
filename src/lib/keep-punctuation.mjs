// Browsers may break a line between a formula and the punctuation beside it.
// This keeps short formulas together with it. Long ones must stay free to wrap on phones.
const isMath = (n) => [n?.properties?.className].flat().includes('katex');
const source = (n) => (n.tagName === 'annotation' ? n.children[0].value : (n.children ?? []).map(source).join(''));

export default function keepPunctuation() {
  const walk = (node) => {
    const kids = node.children ?? [];
    for (let i = 0; i < kids.length; i++) {
      if (!isMath(kids[i])) { walk(kids[i]); continue; }
      if (source(kids[i]).length > 24) continue;
      const [before, after] = [kids[i - 1], kids[i + 1]];
      const open = before?.type === 'text' ? before.value.match(/\($/)?.[0] : undefined;
      const close = after?.type === 'text' ? after.value.match(/^[,.;:?!)]+/)?.[0] : undefined;
      if (!open && !close) continue;
      if (open) before.value = before.value.slice(0, -1);
      if (close) after.value = after.value.slice(close.length);
      const text = (value) => (value ? [{ type: 'text', value }] : []);
      kids[i] = { type: 'element', tagName: 'span', properties: { style: 'white-space:nowrap' }, children: [...text(open), kids[i], ...text(close)] };
    }
  };
  return walk;
}

// Editor document (Tiptap JSON) -> Markdown. The reverse of md-to-doc.js, used once by the export script to turn the
// questions that are in the database into files. See md-to-doc.js for the extra syntax (==highlight==, {size=NN}, :::details).
//
// Images that are stored inside the document as data: URLs are handed to `ctx.saveImage(dataUrl, alt)`, which writes the
// file and returns the path to put in the Markdown.

const MARK_ORDER = ['link', 'bold', 'italic', 'strike', 'underline', 'highlight', 'textStyle', 'code'];
const markOf = (node, type) => (node.marks ?? []).find((m) => m.type === type);
const sameMark = (a, b) => Boolean(a) && Boolean(b) && JSON.stringify(a.attrs ?? {}) === JSON.stringify(b.attrs ?? {});

/** Escapes text so Markdown shows it exactly as typed. */
export function escapeText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/([*`[\]<~|])/g, '\\$1')
    .replace(/&(?=[a-z#0-9]+;)/gi, '\\&')
    .replace(/==/g, '\\=\\=')
    .replace(/(^|[^A-Za-z0-9])_|_(?![A-Za-z0-9])/g, (m) => m.replace('_', '\\_'));
}

function codeSpan(text) {
  const runs = text.match(/`+/g) ?? [];
  const len = runs.length ? Math.max(...runs.map((r) => r.length)) + 1 : 1;
  const tick = '`'.repeat(len);
  const pad = text.startsWith('`') || text.endsWith('`') || (/^ .* $/.test(text) && text.trim()) ? ' ' : '';
  return `${tick}${pad}${text}${pad}${tick}`;
}

const isWs = (c) => /\s/.test(c);
const isPunct = (c) => /[\p{P}\p{S}]/u.test(c);
const isWord = (c) => Boolean(c) && !isWs(c) && !isPunct(c);

function wrap(type, mark, inner, before = '', after = '') {
  if (!inner.trim()) return inner;
  const lead = /^\s*/.exec(inner)[0];
  const trail = /\s*$/.exec(inner)[0];
  const core = inner.slice(lead.length, inner.length - trail.length);
  const open = (s, e = s) => `${lead}${s}${core}${e}${trail}`;

  // **, * and ~~ only work when the markers touch the text in the right way: a marker next to punctuation (for example
  // a backtick, so bold code) must not touch a letter on the outside. Then the HTML tag is used, which always works.
  const risky = (!lead && isPunct(core[0]) && isWord(before.slice(-1))) || (!trail && isPunct(core[core.length - 1]) && isWord(after[0] ?? ''));
  const emphasis = (md, tag) => (risky ? open(`<${tag}>`, `</${tag}>`) : open(md));

  switch (type) {
    case 'bold':
      return emphasis('**', 'strong');
    case 'italic':
      return emphasis('*', 'em');
    case 'strike':
      return emphasis('~~', 's');
    case 'underline':
      return open('<u>', '</u>');
    case 'highlight': {
      const color = mark.attrs?.color;
      return color ? open(`<mark data-color="${color}">`, '</mark>') : open('==');
    }
    case 'textStyle': {
      const color = mark.attrs?.color;
      return color ? open(`<span style="color: ${color}">`, '</span>') : inner;
    }
    case 'link': {
      const href = String(mark.attrs?.href ?? '');
      const dest = /[\s()<>]/.test(href) ? `<${href}>` : href;
      const title = mark.attrs?.title ? ` "${String(mark.attrs.title).replace(/"/g, '\\"')}"` : '';
      return open('[', `](${dest}${title})`);
    }
    default:
      return inner;
  }
}

/** Inline content of a paragraph / heading / summary: text with marks and hard breaks. */
export function inlineToMarkdown(nodes, before = '', after = '') {
  const list = (nodes ?? []).filter(Boolean);
  let out = '';
  let i = 0;
  while (i < list.length) {
    const node = list[i];
    if (node.type === 'hardBreak') {
      out += '\\\n';
      i += 1;
      continue;
    }
    if (node.type !== 'text') {
      out += inlineToMarkdown(node.content, out ? out.slice(-1) : before, after);
      i += 1;
      continue;
    }
    const prev = out ? out.slice(-1) : before;
    const type = MARK_ORDER.find((t) => markOf(node, t) && !(t === 'textStyle' && !markOf(node, t).attrs?.color));
    if (!type) {
      out += escapeText(node.text);
      i += 1;
      continue;
    }
    const mark = markOf(node, type);
    let j = i;
    const run = [];
    while (j < list.length && list[j].type === 'text' && sameMark(markOf(list[j], type), mark)) {
      run.push({ ...list[j], marks: (list[j].marks ?? []).filter((m) => m.type !== type) });
      j += 1;
    }
    const following = j < list.length ? (list[j].type === 'text' ? list[j].text?.[0] ?? '' : '\n') : after;
    if (type === 'code') out += codeSpan(run.map((n) => n.text).join(''));
    else out += wrap(type, mark, inlineToMarkdown(run, prev, following), prev, following);
    i = j;
  }
  return out;
}

const indent = (text, n) => text.split('\n').map((l, k) => (k === 0 || !l ? l : ' '.repeat(n) + l)).join('\n');
const isList = (n) => n?.type === 'bulletList' || n?.type === 'orderedList' || n?.type === 'taskList';

function fence(text, lang) {
  const runs = text.match(/`{3,}/g) ?? [];
  const len = runs.length ? Math.max(...runs.map((r) => r.length)) + 1 : 3;
  const f = '`'.repeat(len);
  return `${f}${lang}\n${text.replace(/\n$/, '')}\n${f}`;
}

function listItems(node, ctx, markerOf, width) {
  const items = (node.content ?? []).map((item) => {
    const kids = (item.content ?? []).filter((c) => !(c.type === 'paragraph' && !c.content?.length));
    return { item, kids };
  });
  const tight = items.every(({ kids }) => kids.every((k, idx) => (idx === 0 ? k.type === 'paragraph' : isList(k))));
  return items
    .map(({ item, kids }, idx) => {
      const body = blocksToMarkdown(kids, ctx, tight ? '\n' : '\n\n');
      const marker = markerOf(item, idx);
      return `${marker}${indent(body, width(marker))}`.trimEnd();
    })
    .join(tight ? '\n' : '\n\n');
}

function table(node, ctx) {
  const rows = (node.content ?? []).map((row) =>
    (row.content ?? []).map((cell) =>
      blocksToMarkdown(cell.content ?? [], ctx, '\n')
        .replace(/\\\n/g, '<br>')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .join('<br>')
        .replace(/\|/g, (m, off, s) => (s[off - 1] === '\\' ? m : '\\|')),
    ),
  );
  if (!rows.length) return '';
  const cols = Math.max(...rows.map((r) => r.length));
  const pad = (r) => Array.from({ length: cols }, (_, i) => r[i] ?? '');
  const line = (r) => `| ${pad(r).join(' | ')} |`;
  return [line(rows[0]), `| ${Array.from({ length: cols }, () => '---').join(' | ')} |`, ...rows.slice(1).map(line)].join('\n');
}

function block(node, ctx) {
  switch (node.type) {
    case 'paragraph': {
      const text = inlineToMarkdown(node.content);
      if (!text.trim()) return '';
      return /^(#{1,6}\s|>|[-+]\s|\d+[.)]\s|:::)/.test(text) ? `\\${text}` : text;
    }
    case 'heading':
      return `${'#'.repeat(node.attrs?.level ?? 3)} ${inlineToMarkdown(node.content)}`;
    case 'bulletList':
      return listItems(node, ctx, () => '- ', () => 2);
    case 'taskList':
      return listItems(node, ctx, (item) => (item.attrs?.checked ? '- [x] ' : '- [ ] '), () => 2);
    case 'orderedList': {
      const start = Number(node.attrs?.start) > 0 ? Number(node.attrs.start) : 1;
      return listItems(node, ctx, (_, i) => `${start + i}. `, (m) => m.length);
    }
    case 'blockquote':
      return blocksToMarkdown(node.content ?? [], ctx)
        .split('\n')
        .map((l) => (l ? `> ${l}` : '>'))
        .join('\n');
    case 'codeBlock':
      return fence((node.content ?? []).map((c) => c.text ?? '').join(''), 'python');
    case 'horizontalRule':
      return '---';
    case 'image': {
      const src = ctx.saveImage ? ctx.saveImage(String(node.attrs?.src ?? ''), node.attrs?.alt ?? '') : String(node.attrs?.src ?? '');
      const dest = /[\s()<>]/.test(src) ? `<${src}>` : src;
      const alt = String(node.attrs?.alt ?? '').replace(/[[\]]/g, '');
      const title = node.attrs?.title ? ` "${String(node.attrs.title).replace(/"/g, '\\"')}"` : '';
      const size = Math.round(Number(node.attrs?.size));
      return `![${alt}](${dest}${title})${Number.isFinite(size) && size > 0 && size !== 60 ? `{size=${size}}` : ''}`;
    }
    case 'table':
      return table(node, ctx);
    case 'details': {
      const summary = (node.content ?? []).find((c) => c.type === 'detailsSummary');
      const content = (node.content ?? []).find((c) => c.type === 'detailsContent');
      const title = (summary?.content ?? []).map((c) => c.text ?? '').join('').replace(/\s+/g, ' ').trim();
      return `:::details ${title}\n${blocksToMarkdown(content?.content ?? [], ctx)}\n:::`;
    }
    default:
      ctx.warn?.(`Unsupported content "${node.type}" was written as plain text.`);
      return inlineToMarkdown(node.content);
  }
}

/** A list of block nodes as Markdown, separated by blank lines. */
export function blocksToMarkdown(nodes, ctx = {}, sep = '\n\n') {
  const parts = [];
  let prev = null;
  for (const node of nodes ?? []) {
    const text = block(node, ctx);
    if (!text) continue;
    // two lists of the same kind in a row would merge into one: a comment keeps them apart
    if (prev && isList(prev) && prev.type === node.type) parts.push('<!-- -->');
    parts.push(text);
    prev = node;
  }
  return parts.join(sep);
}

export const nodesToMarkdown = (nodes, ctx) => blocksToMarkdown(nodes, ctx);
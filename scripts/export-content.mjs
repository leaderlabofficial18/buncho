#!/usr/bin/env node
// ONE-TIME export: turns the questions that are in the database into the content/ folder (Markdown files + images).
// Question ids are kept, so every link, bookmark and bit of user progress keeps working.
//
//   npm run content:export                 writes content/ (stops if it already has files)
//   npm run content:export -- --force      replaces the topic folders it exports
//   npm run content:export -- --out=content-export
//
// After the export it reads the files back and compares them with the database (ids, titles, Pro flag, level,
// companies, asked %, the text of every answer, and how many images / tables / code blocks / lists each answer has).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from './_env.mjs';
import { categoryOf } from '../src/lib/categories.js';
import { findQuestion, plainText } from '../src/lib/docs/tree.js';
import { blocksToMarkdown } from '../src/lib/content/doc-to-md.js';
import { SLUG_PREFIX, readContent, slugify } from '../src/lib/content/read-content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
loadEnv(ROOT);
const argv = process.argv.slice(2);
const FORCE = argv.includes('--force');
const out = path.resolve(ROOT, argv.find((a) => a.startsWith('--out='))?.slice(6) ?? 'content');
if (!process.env.DATABASE_URL) {
  console.error('✖ DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}
if (fs.existsSync(out) && fs.readdirSync(out).some((f) => !f.startsWith('.')) && !FORCE) {
  console.error(`✖ ${path.relative(ROOT, out)} already has files. Use --force to replace the exported topic folders, or --out=<other folder>.`);
  process.exit(1);
}

const { prisma } = await import(pathToFileURL(path.join(ROOT, 'src/lib/prisma.js')).href);
const topics = await prisma.topic.findMany({
  where: { content: { not: null } },
  orderBy: [{ order: 'asc' }, { name: 'asc' }],
  select: { slug: true, name: true, description: true, order: true, content: true, settings: true },
});

const pad = (n) => String(n).padStart(3, '0');
const quote = (s) => JSON.stringify(String(s));
const stats = { topics: 0, questions: 0, sections: 0, untitled: 0, images: 0, imageBytes: 0 };
const warnings = [];
const usedFolders = new Set();

function frontMatter(entries) {
  const lines = ['---'];
  for (const [key, value] of entries) {
    if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) continue;
    lines.push(`${key}: ${Array.isArray(value) ? JSON.stringify(value) : typeof value === 'string' ? (/^[A-Za-z0-9_-]+$/.test(value) && key !== 'title' ? value : quote(value)) : value}`);
  }
  lines.push('---');
  return lines.join('\n');
}

const EXT = { png: 'png', jpeg: 'jpg', jpg: 'jpg', gif: 'gif', webp: 'webp', 'svg+xml': 'svg' };
const makeSaver = (dir) => (src, alt) => {
  const m = /^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,([A-Za-z0-9+/=\s]+)$/i.exec(src);
  if (!m) return src;
  const bytes = Buffer.from(m[2].replace(/\s+/g, ''), 'base64');
  const hash = createHash('sha1').update(bytes).digest('hex').slice(0, 8);
  const name = `${slugify(alt).slice(0, 40) || 'image'}-${hash}.${EXT[m[1].toLowerCase()]}`;
  const file = path.join(dir, 'images', name);
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
    stats.images += 1;
    stats.imageBytes += bytes.length;
  }
  return `./images/${name}`;
};

for (const topic of topics) {
  const category = categoryOf(topic.slug);
  const prefix = SLUG_PREFIX[category];
  let folder = topic.slug === category ? 'general' : topic.slug.startsWith(prefix) ? topic.slug.slice(prefix.length) : topic.slug;
  for (let i = 2; usedFolders.has(`${category}/${folder}`); i += 1) folder = `${folder}-${i}`;
  usedFolders.add(`${category}/${folder}`);

  const dir = path.join(out, category, folder);
  if (FORCE) fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const ctx = { saveImage: makeSaver(dir), warn: (m) => warnings.push(`${category}/${folder}: ${m}`) };

  // Split the document: text before the first heading, then one group per Heading 1 (section) and Heading 2 (question)
  const preamble = [];
  const groups = [];
  let current = null;
  for (const node of topic.content?.content ?? []) {
    const level = node.type === 'heading' ? node.attrs?.level : null;
    if (level === 2 && !plainText(node).trim()) {
      // A Heading 2 without a title is not a question on the site: what follows it is saved as a draft file, so nothing is lost
      // and it is not mixed into the question before it.
      current = { kind: 'untitled', heading: node, body: [] };
      groups.push(current);
      warnings.push(`${category}/${folder}: a Heading 2 with no title was found. The text after it was saved as a draft file (look for "untitled" in the file name) so you can give it a title.`);
      continue;
    }
    if (level === 2 || level === 1) {
      current = { kind: level === 2 ? 'question' : 'section', heading: node, body: [] };
      groups.push(current);
    } else if (current) current.body.push(node);
    else preamble.push(node);
  }

  const settings = topic.settings && typeof topic.settings === 'object' ? topic.settings : {};
  const intro = blocksToMarkdown(preamble, ctx);
  fs.writeFileSync(
    path.join(dir, '_topic.md'),
    `${frontMatter([
      ['slug', topic.slug],
      ['name', topic.name],
      ['order', topic.order],
      ['description', topic.description],
      ['headingFont', settings.headingFont === 'sans' ? 'sans' : undefined],
      ['textFont', settings.textFont === 'serif' ? 'serif' : undefined],
      ['wide', settings.wide ? true : undefined],
    ])}\n${intro ? `\n${intro}\n` : ''}`,
  );

  groups.forEach((g, i) => {
    const title = plainText(g.heading).replace(/\s+/g, ' ').trim();
    const body = blocksToMarkdown(g.body, ctx);
    if (g.kind === 'question') {
      const a = g.heading.attrs ?? {};
      const companies = String(a.company ?? '').split(/[,\n;]/).map((c) => c.trim()).filter(Boolean);
      const file = `${pad(i + 1)}-${slugify(title).slice(0, 60) || 'question'}.md`;
      fs.writeFileSync(
        path.join(dir, file),
        `${frontMatter([
          ['id', a.id],
          ['title', title],
          ['difficulty', a.difficulty || undefined],
          ['pro', a.pro ? true : undefined],
          ['companies', companies],
          ['asked', a.asked === null || a.asked === undefined || a.asked === '' ? undefined : Number(a.asked)],
        ])}\n\n${body}\n`,
      );
      stats.questions += 1;
    } else if (g.kind === 'untitled') {
      if (!body.trim()) return;
      const file = `${pad(i + 1)}-untitled.md`;
      fs.writeFileSync(path.join(dir, file), `${frontMatter([['title', 'TITLE MISSING: write the question here'], ['draft', true]])}\n\n${body}\n`);
      stats.untitled += 1;
    } else {
      const file = `${pad(i + 1)}-section-${slugify(title).slice(0, 50) || 'section'}.md`;
      fs.writeFileSync(path.join(dir, file), `${frontMatter([['kind', 'section'], ['title', title]])}\n\n${body}\n`);
      stats.sections += 1;
    }
  });
  stats.topics += 1;
}

console.log(`✔ Exported ${stats.topics} topics, ${stats.questions} questions${stats.sections ? `, ${stats.sections} section headings` : ''}${stats.untitled ? `, ${stats.untitled} untitled draft${stats.untitled === 1 ? '' : 's'}` : ''} and ${stats.images} images (${(stats.imageBytes / 1e6).toFixed(1)} MB) to ${path.relative(ROOT, out) || '.'}.`);
warnings.forEach((w) => console.log(`  ⚠ ${w}`));

/* ---------- read everything back and compare with the database ---------- */
const countTypes = (nodes, acc = {}) => {
  for (const n of nodes ?? []) {
    if (['image', 'table', 'codeBlock', 'bulletList', 'orderedList', 'taskList', 'details', 'blockquote', 'heading'].includes(n.type)) acc[n.type] = (acc[n.type] ?? 0) + 1;
    countTypes(n.content, acc);
  }
  return acc;
};
const squash = (nodes) => nodes.map(plainText).join('').replace(/\s+/g, '');
// Every visible character with its formatting (bold, italic, code, colour, link, ...), so lost or changed formatting is found too
const formatSignature = (nodes) => {
  const out = [];
  const walk = (n) => {
    if (n.type === 'text') {
      const key = (n.marks ?? [])
        .filter((m) => !(m.type === 'textStyle' && !m.attrs?.color) && !(m.type === 'highlight' && false))
        .map((m) => `${m.type}${m.attrs?.color ? `:${m.attrs.color}` : ''}${m.attrs?.href ? `:${m.attrs.href}` : ''}`)
        .sort()
        .join('+');
      for (const ch of n.text ?? '') if (!/\s/.test(ch)) out.push(`${ch}|${key}`);
    } else (n.content ?? []).forEach(walk);
  };
  nodes.forEach(walk);
  return out.join(' ');
};

const back = readContent(out);
if (back.errors.length) {
  console.error('\n✖ The exported files did not pass the check:');
  back.errors.slice(0, 20).forEach((e) => console.error(`  • ${e}`));
  process.exit(1);
}
const rebuilt = new Map(back.topics.map((t) => [t.slug, t]));
const problems = [];
let checked = 0;
for (const topic of topics) {
  const re = rebuilt.get(topic.slug);
  if (!re) {
    problems.push(`${topic.slug}: topic missing after export`);
    continue;
  }
  const orig = topic.content;
  const origQs = (orig.content ?? []).filter((n) => n.type === 'heading' && n.attrs?.level === 2 && n.attrs?.id && plainText(n).trim());
  if (origQs.length !== re.questions.length) problems.push(`${topic.slug}: ${origQs.length} questions in the database, ${re.questions.length} after export`);
  for (const h of origQs) {
    const id = h.attrs.id;
    const q = re.questions.find((x) => x.id === id);
    if (!q) {
      problems.push(`${topic.slug}/${id}: question missing after export`);
      continue;
    }
    checked += 1;
    const a = h.attrs;
    const same = q.title === plainText(h).trim() && q.pro === Boolean(a.pro) && (q.difficulty ?? '') === (a.difficulty || '') && q.companies.join(',') === String(a.company ?? '').split(/[,\n;]/).map((c) => c.trim()).filter(Boolean).join(',') && (q.asked ?? null) === (a.asked === '' || a.asked === undefined ? null : a.asked);
    if (!same) problems.push(`${topic.slug}/${id}: title, level, Pro flag, companies or asked % changed`);
    const before = findQuestion(orig, id)?.body ?? [];
    const after = findQuestion(re.doc, id)?.body ?? [];
    if (squash(before) !== squash(after)) problems.push(`${topic.slug}/${id}: the answer text is different ("${plainText(h).trim().slice(0, 50)}")`);
    if (squash(before) === squash(after) && formatSignature(before) !== formatSignature(after)) problems.push(`${topic.slug}/${id}: bold / italic / code / colour / link formatting is different ("${plainText(h).trim().slice(0, 50)}")`);
    const cb = countTypes(before);
    const ca = countTypes(after);
    for (const key of new Set([...Object.keys(cb), ...Object.keys(ca)])) {
      if ((cb[key] ?? 0) !== (ca[key] ?? 0)) problems.push(`${topic.slug}/${id}: ${cb[key] ?? 0} ${key} before, ${ca[key] ?? 0} after`);
    }
  }
}
if (problems.length) {
  console.log(`\n⚠ ${problems.length} difference${problems.length === 1 ? '' : 's'} found between the database and the exported files (${checked} questions compared). Please look at these before you delete anything:`);
  problems.slice(0, 40).forEach((p) => console.log(`  • ${p}`));
  if (problems.length > 40) console.log(`  ... and ${problems.length - 40} more`);
} else {
  console.log(`✔ Verified: all ${checked} questions read back with the same ids, titles, flags and answer text.`);
}
console.log('\nNext: run "npm run content:dry" to see that the database would not change, then commit the content/ folder.');
process.exit(0);
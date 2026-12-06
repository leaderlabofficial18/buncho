#!/usr/bin/env node
// Splits one Markdown file that holds several questions, each starting with a bold line such as
//   **Q42. Threading vs multiprocessing vs asyncio: when to use which?**
// into one question file per question, in the same topic folder. The source file is deleted afterwards (add --keep to keep it).
//
//   npm run content:split -- content/ai/python-for-ai-ml/062-untitled.md
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { newId } from '../src/lib/docs/tree.js';
import { slugify } from '../src/lib/content/read-content.js';

const args = process.argv.slice(2);
const keep = args.includes('--keep');
const source = args.find((a) => !a.startsWith('--'));
const die = (m) => {
  console.error(`✖ ${m}`);
  process.exit(1);
};
if (!source) die('Usage: npm run content:split -- <path to the file> [--keep]');
const file = path.resolve(source);
if (!fs.existsSync(file)) die(`${source} was not found.`);
const dir = path.dirname(file);
if (!fs.existsSync(path.join(dir, '_topic.md'))) die(`${path.relative(process.cwd(), dir)} is not a topic folder (no _topic.md).`);

const TITLE = /^\*\*Q\s*\d+\s*[.):\-]?\s*(.+?)\*\*\s*$/;
const { content } = matter(fs.readFileSync(file, 'utf8'));
const items = [];
let current = null;
let preamble = '';
let fence = null;
for (const line of content.replace(/\r\n/g, '\n').split('\n')) {
  const f = /^ {0,3}(`{3,}|~{3,})/.exec(line);
  if (fence) {
    if (f && f[1][0] === fence[0] && f[1].length >= fence.length && !line.slice(f[0].length).trim()) fence = null;
  } else if (f) fence = f[1];
  const m = fence ? null : TITLE.exec(line);
  if (m) {
    current = { title: m[1].replace(/[`*]/g, '').replace(/\s+/g, ' ').trim(), body: [] };
    items.push(current);
  } else if (current) current.body.push(line);
  else preamble += `${line}\n`;
}
if (!items.length) die('No question titles found. A title is a line that only has bold text starting with Q and a number, for example: **Q42. What is a decorator?**');
if (preamble.trim()) die('There is text before the first question title. Move or delete it, then run this again, so nothing is lost.');

const numbers = fs.readdirSync(dir).map((f) => Number(/^(\d+)/.exec(f)?.[1])).filter(Number.isFinite);
let next = (numbers.length ? Math.max(...numbers) : 0) + 1;
const pad = (n) => String(n).padStart(3, '0');
for (const item of items) {
  const name = `${pad(next)}-${slugify(item.title).slice(0, 60) || 'question'}.md`;
  next += 1;
  const text = `---\nid: ${newId()}\ntitle: ${JSON.stringify(item.title)}\ndifficulty: MEDIUM\npro: false\ncompanies: []\n---\n\n${item.body.join('\n').trim()}\n`;
  fs.writeFileSync(path.join(dir, name), text);
  console.log(`✔ ${name}`);
}
if (!keep) fs.unlinkSync(file);
console.log(`\nCreated ${items.length} question file${items.length === 1 ? '' : 's'}${keep ? '' : ' and removed the original file'}. Set difficulty, pro and companies in each one, then run: npm run content:check`);
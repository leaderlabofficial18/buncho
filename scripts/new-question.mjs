#!/usr/bin/env node
// Creates a new question file or a new topic folder, so you never write the front matter by hand.
//
//   npm run content:new -- ai/python-basics "What is a decorator?"
//   npm run content:new -- ai/python-basics "What is a decorator?" --pro --difficulty=HARD
//   npm run content:new -- topic ai "Python Basics"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { newId } from '../src/lib/docs/tree.js';
import { CATEGORY_KEYS, SLUG_PREFIX, slugify } from '../src/lib/content/read-content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flags = process.argv.slice(2).filter((a) => a.startsWith('--'));
const pad = (n) => String(n).padStart(3, '0');
const die = (m) => {
  console.error(`✖ ${m}`);
  process.exit(1);
};

if (args[0] === 'topic') {
  const [, category, name] = args;
  if (!CATEGORY_KEYS.includes(category) || !name) die('Usage: npm run content:new -- topic <ai|hr|sql|core> "Topic name"');
  const folder = slugify(name);
  const dir = path.join(CONTENT, category, folder);
  if (fs.existsSync(dir)) die(`${path.relative(ROOT, dir)} already exists.`);
  let order = 0;
  const catDir = path.join(CONTENT, category);
  if (fs.existsSync(catDir)) {
    for (const e of fs.readdirSync(catDir, { withFileTypes: true })) {
      const f = path.join(catDir, e.name, '_topic.md');
      if (e.isDirectory() && fs.existsSync(f)) order = Math.max(order, Number(matter(fs.readFileSync(f, 'utf8')).data.order) || 0);
    }
  }
  fs.mkdirSync(path.join(dir, 'images'), { recursive: true });
  const slug = `${SLUG_PREFIX[category]}${folder}`;
  fs.writeFileSync(path.join(dir, '_topic.md'), `---\nslug: ${slug}\nname: ${JSON.stringify(name)}\norder: ${order + 1}\n---\n`);
  fs.writeFileSync(path.join(dir, 'images', '.gitkeep'), '');
  console.log(`✔ Created ${path.relative(ROOT, dir)}`);
  console.log('  Add questions with: npm run content:new -- ' + `${category}/${folder} "Your question?"`);
  process.exit(0);
}

const [target, title] = args;
if (!target || !title) die('Usage: npm run content:new -- <category>/<topic-folder> "Question title" [--pro] [--difficulty=EASY|MEDIUM|HARD]');
const dir = path.join(CONTENT, ...target.split('/'));
if (!fs.existsSync(path.join(dir, '_topic.md'))) die(`${path.relative(ROOT, dir)} is not a topic folder (it has no _topic.md). Create the topic first: npm run content:new -- topic ai "Topic name"`);

const difficulty = (flags.find((f) => f.startsWith('--difficulty='))?.split('=')[1] ?? 'MEDIUM').toUpperCase();
if (!['EASY', 'MEDIUM', 'HARD'].includes(difficulty)) die('--difficulty must be EASY, MEDIUM or HARD.');

const numbers = fs.readdirSync(dir).map((f) => Number(/^(\d+)/.exec(f)?.[1])).filter(Number.isFinite);
const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
const file = path.join(dir, `${pad(next)}-${slugify(title).slice(0, 60) || 'question'}.md`);
const text = `---
id: ${newId()}
title: ${JSON.stringify(title)}
difficulty: ${difficulty}
pro: ${flags.includes('--pro')}
companies: []
# asked: 35   # how often it is asked, in % of interviews (0 to 100). Remove the # to use it.
---

Write the answer here.
`;
fs.writeFileSync(file, text);
console.log(`✔ Created ${path.relative(ROOT, file)}`);
#!/usr/bin/env node
// Shows where the exported text of one question differs from the database.
//   npm run content:diff -- q48ns3tm53
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from './_env.mjs';
import { findQuestion, plainText } from '../src/lib/docs/tree.js';
import { readContent } from '../src/lib/content/read-content.js';
import { nodesToMarkdown } from '../src/lib/content/doc-to-md.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
loadEnv(ROOT);
const id = process.argv[2];
if (!id) {
  console.error('Usage: npm run content:diff -- <question id>');
  process.exit(1);
}
const { prisma } = await import(pathToFileURL(path.join(ROOT, 'src/lib/prisma.js')).href);
const topics = await prisma.topic.findMany({ where: { content: { not: null } }, select: { slug: true, content: true } });
const hit = topics.map((t) => ({ slug: t.slug, found: findQuestion(t.content, id) })).find((x) => x.found);
if (!hit) {
  console.error(`No question "${id}" in the database.`);
  process.exit(1);
}
const back = readContent(path.join(ROOT, 'content'));
const re = back.topics.find((t) => t.slug === hit.slug);
const after = re ? findQuestion(re.doc, id) : null;
const text = (nodes) => nodes.map(plainText).join('\n');
const a = text(hit.found.body);
const b = text(after?.body ?? []);
const na = a.replace(/\s+/g, '');
const nb = b.replace(/\s+/g, '');
let i = 0;
while (i < na.length && na[i] === nb[i]) i += 1;
console.log(`Question ${id} in topic ${hit.slug}`);
console.log(`Text length without spaces: database ${na.length}, exported ${nb.length}. First difference at character ${i}.`);
console.log('\nDATABASE : …' + na.slice(Math.max(0, i - 60), i + 80));
console.log('EXPORTED : …' + nb.slice(Math.max(0, i - 60), i + 80));

// The block of the database document that holds the first difference: its nodes and the Markdown written for it
let seen = 0;
const block = hit.found.body.find((n) => {
  seen += plainText(n).replace(/\s+/g, '').length;
  return seen > i;
});
if (block) {
  const json = JSON.stringify(block);
  console.log('\n--- DATABASE NODE (type ' + block.type + ') ---');
  console.log(json.length > 2500 ? json.slice(0, 2500) + ' …(cut)' : json);
  console.log('\n--- MARKDOWN WRITTEN FOR IT ---');
  console.log(nodesToMarkdown([block], {}));
}
process.exit(0);
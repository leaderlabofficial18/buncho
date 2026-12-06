#!/usr/bin/env node
// Syncs the questions in content/ to the website.
//
//   npm run content:check              check the files only (no database, no changes)
//   npm run content:dry                show what a sync would change in the database
//   npm run content:sync               write the changes to the database (and copy the pictures to public/)
//   npm run content:sync -- --prune    also delete topics whose folder was removed
//   npm run content:sync -- --yes      allow a sync that deletes more than 5 questions
//   npm run content:sync -- --add-ids  write the missing `id:` lines into the question files
//
// It also runs before `next build` on Vercel (see the "build" script), so a push to production publishes the questions.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from './_env.mjs';
import { copyImages, readContent } from '../src/lib/content/read-content.js';
import { applySync, planSync } from '../src/lib/content/sync-db.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
loadEnv(ROOT);

const argv = process.argv.slice(2);
const has = (flag) => argv.includes(flag);
const option = (name) => argv.find((a) => a.startsWith(`${name}=`))?.slice(name.length + 1);
const CHECK = has('--check');
const DRY = has('--dry-run');
const PRUNE = has('--prune');
const YES = has('--yes');
const ADD_IDS = has('--add-ids');
const contentDir = path.resolve(ROOT, option('--content') ?? 'content');

const onVercel = Boolean(process.env.VERCEL);
const preview = onVercel && process.env.VERCEL_ENV !== 'production';
const line = (s = '') => console.log(s);
const MAX_AUTO_DELETE = 5;

function fail(message) {
  console.error(`\n✖ ${message}`);
  process.exit(1);
}

const result = readContent(contentDir);

if (result.errors.length) {
  console.error(`\n✖ ${result.errors.length} problem${result.errors.length === 1 ? '' : 's'} found in the content files. Nothing was changed.\n`);
  result.errors.forEach((e) => console.error(`  • ${e.replaceAll(`${ROOT}${path.sep}`, '')}`));
  process.exit(1);
}

const total = result.topics.reduce((n, t) => n + t.questions.length, 0);
line(`✔ Content is valid: ${result.topics.length} topic${result.topics.length === 1 ? '' : 's'}, ${total} question${total === 1 ? '' : 's'}, ${result.images.size} image${result.images.size === 1 ? '' : 's'}${result.drafts ? `, ${result.drafts} draft${result.drafts === 1 ? '' : 's'} skipped` : ''}.`);
result.warnings.forEach((w) => line(`  ⚠ ${w.replaceAll(`${ROOT}${path.sep}`, '')}`));

if (result.missingIds.length) {
  if (ADD_IDS) {
    for (const { file, id } of result.missingIds) {
      const text = fs.readFileSync(file, 'utf8');
      const m = /^---[ \t]*\r?\n/.exec(text);
      if (!m) continue;
      fs.writeFileSync(file, `${text.slice(0, m[0].length)}id: ${id}\n${text.slice(m[0].length)}`);
    }
    line(`  ✔ Added an id line to ${result.missingIds.length} file${result.missingIds.length === 1 ? '' : 's'}.`);
  } else {
    line(`  ⚠ ${result.missingIds.length} question file${result.missingIds.length === 1 ? ' has' : 's have'} no "id:" line, so the id comes from the file name. Run "npm run content:sync -- --add-ids" once to pin them (then renaming a file can never lose users' progress).`);
  }
}

if (CHECK) process.exit(0);

// The pictures are static files: they are copied on every run, including previews (but not on a dry run).
if (!DRY) {
  const copied = copyImages(result.images, contentDir, path.join(ROOT, 'public'));
  if (result.images.size) line(`✔ Copied ${result.images.size} image${result.images.size === 1 ? '' : 's'} to ${path.relative(ROOT, copied)}.`);
}

if (preview) {
  line('• Preview deployment: the database is not changed (only production deployments sync questions).');
  process.exit(0);
}
if (!process.env.DATABASE_URL) fail('DATABASE_URL is not set, so the questions cannot be written to the database. Add it to .env.local.');

const { prisma } = await import(pathToFileURL(path.join(ROOT, 'src/lib/prisma.js')).href);

try {
  const plan = await planSync(prisma, result.topics);
  const changed = plan.items.filter((i) => i.status !== 'same');
  line();
  if (!changed.length) line('Database is already up to date. Nothing to change.');
  for (const item of changed) {
    const { topic } = item;
    line(`${item.status === 'new' ? '✚ new topic ' : '✎ changed   '} ${topic.category}/${topic.folder}  (${topic.questions.length} question${topic.questions.length === 1 ? '' : 's'})`);
    item.added.slice(0, 8).forEach((q) => line(`      + ${q.title}`));
    if (item.added.length > 8) line(`      + ... and ${item.added.length - 8} more`);
    item.removed.slice(0, 8).forEach((q) => line(`      − ${q.title}${plan.allSlugs.includes(q.id) ? '  (moved to another topic)' : ''}`));
    if (item.removed.length > 8) line(`      − ... and ${item.removed.length - 8} more`);
  }
  const same = plan.items.length - changed.length;
  if (same && changed.length) line(`= ${same} topic${same === 1 ? '' : 's'} unchanged`);
  if (plan.orphans.length) {
    line();
    line(`${PRUNE ? '🗑' : '⚠'} ${plan.orphans.length} topic${plan.orphans.length === 1 ? ' is' : 's are'} in the database but have no folder in content/:`);
    plan.orphans.forEach((o) => line(`      ${o.slug} (${o.name}, ${o.problems} question${o.problems === 1 ? '' : 's'})`));
    line(PRUNE ? '  They will be deleted, with users\' progress on them.' : '  They are kept. Add --prune to delete them (this also deletes users\' progress on them).');
  }
  if (plan.deletes) line(`\n⚠ ${plan.deletes} question${plan.deletes === 1 ? '' : 's'} will be deleted, with users' progress on ${plan.deletes === 1 ? 'it' : 'them'}.`);

  if (DRY) {
    line('\nDry run: nothing was written.');
    process.exit(0);
  }
  const deletions = plan.deletes + (PRUNE ? plan.orphans.reduce((n, o) => n + o.problems, 0) : 0);
  if (deletions > MAX_AUTO_DELETE && !YES) {
    fail(`This sync would delete ${deletions} questions (more than ${MAX_AUTO_DELETE}). If that is what you want, run it again with --yes. Nothing was changed.`);
  }
  if (!changed.length && !(PRUNE && plan.orphans.length)) process.exit(0);

  const done = await applySync(prisma, plan, { prune: PRUNE });
  line(`\n✔ Done: ${done.topicsWritten} topic${done.topicsWritten === 1 ? '' : 's'} written, ${done.questionsWritten} question${done.questionsWritten === 1 ? '' : 's'} updated, ${done.deleted} removed${PRUNE ? `, ${done.prunedTopics} topic${done.prunedTopics === 1 ? '' : 's'} deleted` : ''}.`);
  process.exit(0);
} catch (e) {
  console.error(e);
  fail('The sync failed. The database was not left half-changed for any single topic (each topic is written in one transaction).');
}
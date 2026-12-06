import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { topicCategoryWhere } from '@/lib/categories';
import { extractQuestions } from './tree';

// The documents are written in the content/ folder (Markdown files) and copied into the database by
// scripts/sync-content.mjs. This file only READS them: nothing on the website writes questions any more.

export const DEFAULT_SETTINGS = { headingFont: 'serif', textFont: 'sans', wide: false };

export function readSettings(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  return {
    headingFont: s.headingFont === 'sans' ? 'sans' : 'serif',
    textFont: s.textFont === 'serif' ? 'serif' : 'sans',
    wide: Boolean(s.wide),
  };
}

/** Tabs of one category, in order (no content, so it is cheap). */
export function getTabs(category) {
  return prisma.topic.findMany({
    where: { ...topicCategoryWhere(category), content: { not: null } },
    orderBy: [{ order: 'asc' }, { name: 'asc' }],
    select: { id: true, slug: true, name: true },
  });
}

// Cached per render: generateMetadata and the page both ask for the same tab, and its document can be large.
export const getTab = cache((slug) =>
  prisma.topic.findUnique({
    where: { slug },
    select: { id: true, slug: true, name: true, content: true, settings: true, updatedAt: true },
  }),
);

/** Every question of a category, grouped by tab, read from the documents. Used by the /problems lists. */
export async function getDocQuestions(category) {
  const topics = await prisma.topic.findMany({
    where: { ...topicCategoryWhere(category), content: { not: null } },
    orderBy: [{ order: 'asc' }, { name: 'asc' }],
    select: { id: true, slug: true, name: true, content: true },
  });
  return topics
    .map((t) => ({ id: t.id, slug: t.slug, name: t.name, questions: extractQuestions(t.content) }))
    .filter((t) => t.questions.length > 0);
}

/**
 * The same list, kept for 10 minutes. Used by /api/problems/list-state, which runs for every signed-in visit and would
 * otherwise read every document in full each time. (The cached list pages use getDocQuestions: they are rebuilt on every
 * deploy, or hourly.)
 */
export const getDocQuestionsCached = unstable_cache(async (category) => getDocQuestions(category), ['doc-questions'], { revalidate: 600 });
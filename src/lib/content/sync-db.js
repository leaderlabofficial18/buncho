// Writes the topics built from content/ into the database. Takes the Prisma client as an argument, so it runs from the
// scripts (no @/ alias, no Next.js). It does what the old admin "save" did: the document goes into Topic.content and every
// question (Heading 2) is mirrored into a Problem row, so progress, bookmarks, streaks and stats keep working.
import { extractQuestions } from '../docs/tree.js';

const sortKeys = (value) => {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((k) => [k, sortKeys(value[k])]));
  return value;
};
export const stable = (value) => JSON.stringify(sortKeys(value ?? null));

/**
 * Compares the topics from the files with the database. Nothing is written.
 * @returns {Promise<{ items: object[], orphans: object[], allSlugs: string[], deletes: number }>}
 */
export async function planSync(prisma, topics) {
  const existing = await prisma.topic.findMany({ select: { id: true, slug: true, name: true, description: true, order: true, settings: true, content: true } });
  const bySlug = new Map(existing.map((t) => [t.slug, t]));
  const allSlugs = topics.flatMap((t) => t.questions.map((q) => q.id));

  const items = [];
  let deletes = 0;
  for (const topic of topics) {
    const ex = bySlug.get(topic.slug);
    const newIds = new Set(topic.questions.map((q) => q.id));
    const oldQuestions = ex?.content ? extractQuestions(ex.content) : [];
    const oldIds = new Set(oldQuestions.map((q) => q.id));
    const changed =
      !ex ||
      ex.name !== topic.name ||
      (ex.description ?? '') !== topic.description ||
      ex.order !== topic.order ||
      stable(ex.settings) !== stable(topic.settings) ||
      stable(ex.content) !== stable(topic.doc);
    const added = topic.questions.filter((q) => !oldIds.has(q.id));
    const removed = oldQuestions.filter((q) => !newIds.has(q.id));
    // Rows in the database that are not in this topic's files any more (a question moved to another topic is kept, see applySync)
    const removing = ex && changed ? await prisma.problem.count({ where: { topicId: ex.id, slug: { notIn: allSlugs } } }) : 0;
    deletes += removing;
    items.push({ topic, existingId: ex?.id ?? null, status: !ex ? 'new' : changed ? 'changed' : 'same', added, removed, removing });
  }

  const wanted = new Set(topics.map((t) => t.slug));
  const orphans = [];
  for (const ex of existing) {
    if (wanted.has(ex.slug) || ex.content === null) continue;
    const count = await prisma.problem.count({ where: { topicId: ex.id } });
    orphans.push({ id: ex.id, slug: ex.slug, name: ex.name, problems: count });
  }
  return { items, orphans, allSlugs, deletes };
}

/** Applies a plan. Returns counts. */
export async function applySync(prisma, plan, { prune = false } = {}) {
  const touched = [];
  let upserted = 0;

  for (const item of plan.items) {
    if (item.status === 'same') continue;
    const { topic } = item;
    const data = { name: topic.name, description: topic.description, order: topic.order, content: topic.doc, settings: topic.settings };
    const id = await prisma.$transaction(
      async (tx) => {
        const row = await tx.topic.upsert({ where: { slug: topic.slug }, update: data, create: { slug: topic.slug, ...data }, select: { id: true } });
        for (let i = 0; i < topic.questions.length; i += 1) {
          const q = topic.questions[i];
          const fields = {
            title: q.title.slice(0, 300),
            topicId: row.id,
            position: i,
            published: true,
            proOnly: q.pro,
            askedByCompanies: q.companies,
            askedFrequency: q.asked,
            difficulty: q.difficulty ?? 'MEDIUM',
          };
          await tx.problem.upsert({ where: { slug: q.id }, update: fields, create: { slug: q.id, type: 'CONCEPTUAL', ...fields } });
          upserted += 1;
        }
        return row.id;
      },
      { timeout: 60000, maxWait: 20000 },
    );
    touched.push(id);
  }

  // Deleting comes AFTER every topic was written, so a question moved from one topic to another keeps its progress.
  let deleted = 0;
  if (touched.length) {
    const res = await prisma.problem.deleteMany({ where: { topicId: { in: touched }, slug: { notIn: plan.allSlugs } } });
    deleted = res.count;
  }

  let prunedTopics = 0;
  if (prune) {
    for (const orphan of plan.orphans) {
      await prisma.$transaction([prisma.problem.deleteMany({ where: { topicId: orphan.id } }), prisma.topic.delete({ where: { id: orphan.id } })]);
      prunedTopics += 1;
    }
  }
  return { topicsWritten: touched.length, questionsWritten: upserted, deleted, prunedTopics };
}
// The admin edits a topic as a plain list of QUESTIONS (no answers). The stored document keeps its old shape (a
// Heading 2 per question, and anything written under it is that question's answer), so the question pages, the lists,
// progress, Pro and the old answers all keep working. These two helpers translate between the document and the list.
//
// Pure functions, no imports from the app, so they run in server actions, pages and the browser.
import { cleanAsked, cleanDifficulty, newId, parseCompanies, plainText } from './tree';

const isStop = (n) => n?.type === 'heading' && (n.attrs?.level ?? 1) <= 2;
const hasText = (nodes) => (nodes ?? []).some((n) => plainText(n).trim() || (n.type !== 'paragraph' && n.type !== 'heading'));

/** Splits a document into its intro (before the first Heading 1/2) and one block per Heading 1/2 (with what is under it). */
function split(doc) {
  const content = Array.isArray(doc?.content) ? doc.content : [];
  const intro = [];
  const blocks = [];
  for (let i = 0; i < content.length; ) {
    if (!isStop(content[i])) {
      (blocks.length ? blocks[blocks.length - 1].body : intro).push(content[i]);
      i += 1;
      continue;
    }
    blocks.push({ heading: content[i], body: [] });
    i += 1;
  }
  return { intro, blocks };
}

/**
 * The editor's list: [{ id, kind: 'question', title, pro, company, asked, difficulty, hasAnswer, keepAnswer }
 *                    | { id, kind: 'section', title }].
 * Sections (Heading 1) are only shown as dividers. hasAnswer tells the admin that an answer is saved under the question.
 */
export function docToUnits(doc) {
  const { blocks } = split(doc);
  const out = [];
  for (const { heading, body } of blocks) {
    const id = heading.attrs?.id;
    if (!id) continue;
    const title = plainText(heading).trim();
    if (heading.attrs?.level === 1) {
      out.push({ id, kind: 'section', title });
      continue;
    }
    if (!title) continue;
    out.push({
      id,
      kind: 'question',
      title,
      pro: Boolean(heading.attrs?.pro),
      company: parseCompanies(heading.attrs?.company).join(', '),
      asked: cleanAsked(heading.attrs?.asked) ?? '',
      difficulty: cleanDifficulty(heading.attrs?.difficulty) ?? '',
      hasAnswer: hasText(body),
      keepAnswer: true,
    });
  }
  return out;
}

const VALID_ID = /^[A-Za-z][A-Za-z0-9-]{2,79}$/;
const RESERVED = new Set(['ai', 'hr', 'sql', 'core']); // /problems/<id> must not clash with /problems/hr and friends

/**
 * Builds the new document from the editor's list and the document that is stored now.
 * Answers already written under a question are kept unless the admin removed them (keepAnswer === false).
 * Returns { doc } or { error }.
 */
export function unitsToDoc(oldDoc, units) {
  if (!Array.isArray(units) || units.length > 1500) return { error: 'That list could not be read.' };
  const { intro, blocks } = split(oldDoc);
  const old = new Map(blocks.filter((b) => b.heading.attrs?.id).map((b) => [b.heading.attrs.id, b]));
  const content = [...intro];

  for (let i = 0; i < units.length; i += 1) {
    const u = units[i] ?? {};
    const was = typeof u.id === 'string' ? old.get(u.id) : null;

    if (u.kind === 'section') {
      if (was) content.push(was.heading, ...was.body);
      continue;
    }

    const title = String(u.title ?? '').trim().replace(/\s+/g, ' ');
    if (!title) return { error: `Question ${i + 1} is empty. Write the question or delete the row.` };
    if (title.length > 300) return { error: `Question ${i + 1} is longer than 300 characters.` };

    let id = typeof u.id === 'string' ? u.id.trim() : '';
    if (!VALID_ID.test(id) || RESERVED.has(id.toLowerCase())) id = newId();
    const prev = id === u.id ? was : null;

    const heading = {
      type: 'heading',
      attrs: {
        ...(prev?.heading.attrs ?? {}),
        level: 2,
        id,
        pro: u.pro === true,
        company: parseCompanies(u.company).join(', '),
        asked: cleanAsked(u.asked),
        difficulty: cleanDifficulty(u.difficulty) ?? '',
      },
      // Keep the original formatting of the title if the words did not change
      content: prev && plainText(prev.heading).trim() === title && prev.heading.content ? prev.heading.content : [{ type: 'text', text: title }],
    };
    content.push(heading, ...(u.keepAnswer === false ? [] : prev?.body ?? []));
  }

  return { doc: { type: 'doc', content: content.length ? content : [{ type: 'paragraph' }] } };
}
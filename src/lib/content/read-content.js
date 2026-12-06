// Reads the content/ folder and builds one editor document per topic.
//
//   content/
//     ai/ | hr/ | sql/ | core/              one folder per category
//       <topic-folder>/                     one folder per topic (= one tab on /docs/<category>)
//         _topic.md                         topic settings (front matter) + optional intro text
//         001-what-is-x.md                  one file per question, sorted by file name
//         images/                           pictures used by the answers
//
// Nothing here touches the database or the disk outside content/, so `npm run content:check` can run anywhere.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import matter from 'gray-matter';
import { markdownToNodes } from './md-to-doc.js';
import { categoryOf } from '../categories.js';
import { cleanAsked, cleanDifficulty, extractQuestions, parseCompanies } from '../docs/tree.js';

export const CATEGORY_KEYS = ['ai', 'hr', 'sql', 'core'];
export const SLUG_PREFIX = { ai: '', hr: 'hr-', sql: 'sql-', core: 'core-' };
export const PUBLIC_IMAGE_BASE = '/content-images';

const RESERVED_IDS = new Set(['ai', 'hr', 'sql', 'core']); // /problems/<id> must not clash with /problems/hr and friends
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);
const TOPIC_KEYS = ['slug', 'name', 'order', 'description', 'headingFont', 'textFont', 'wide'];
const QUESTION_KEYS = ['id', 'title', 'difficulty', 'pro', 'companies', 'asked', 'draft'];
const SECTION_KEYS = ['kind', 'title'];
const BIG_IMAGE = 1_000_000;

export const slugify = (s) =>
  String(s ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Id of a question that has no `id:` in its front matter: the file name without its number and extension. */
export function idFromFileName(file) {
  let base = slugify(path.basename(file, path.extname(file)).replace(/^\d+[-_.\s]*/, ''));
  if (!base) base = 'question';
  if (!/^[a-z]/.test(base)) base = `q-${base}`;
  return base.slice(0, 80);
}

const natural = (a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' });
const posix = (p) => p.split(path.sep).join('/');
const headingId = (...parts) => `h${createHash('sha1').update(parts.join('\u0000')).digest('hex').slice(0, 9)}`;

function parseFile(file, errors) {
  try {
    const { data, content } = matter(fs.readFileSync(file, 'utf8'));
    return { data: data ?? {}, body: content };
  } catch (e) {
    errors.push(`${file}: the front matter (the part between the two --- lines) could not be read: ${e.reason ?? e.message}`);
    return null;
  }
}

function unknownKeys(data, allowed, file, errors) {
  for (const key of Object.keys(data)) {
    if (!allowed.includes(key)) errors.push(`${file}: unknown setting "${key}". Allowed: ${allowed.join(', ')}.`);
  }
}

/** Gives every heading inside an answer a fixed id, so links to it keep working and the document does not change on every sync. */
function stampHeadingIds(nodes, scope) {
  let n = 0;
  const walk = (list) => {
    for (const node of list ?? []) {
      if (node.type === 'heading' && !node.attrs?.id) {
        n += 1;
        const text = (node.content ?? []).map((c) => c.text ?? '').join('');
        node.attrs = { ...node.attrs, id: headingId(scope, n, text) };
      }
      walk(node.content);
    }
  };
  walk(nodes);
}

/**
 * @param {string} root absolute path of the content folder
 * @returns {{ topics: object[], images: Map<string, string>, errors: string[], warnings: string[], missingIds: {file: string, id: string}[], drafts: number }}
 */
export function readContent(root) {
  const errors = [];
  const warnings = [];
  const topics = [];
  const images = new Map(); // absolute file -> path inside public/content-images
  const missingIds = [];
  let drafts = 0;
  const problemIds = new Map();
  const topicSlugs = new Map();

  if (!fs.existsSync(root)) {
    errors.push(`The folder ${root} does not exist.`);
    return { topics, images, errors, warnings, missingIds, drafts };
  }

  const makeRewrite = (file) => (src) => {
    const value = String(src ?? '');
    if (/^(https?:)?\/\//i.test(value) || value.startsWith('/')) return value;
    if (value.startsWith('data:')) {
      warnings.push(`${file}: an image is embedded in the text. Save it as a file in the images/ folder instead (embedded pictures make pages heavy).`);
      return value;
    }
    let decoded = value;
    try {
      decoded = decodeURIComponent(value);
    } catch {
      /* keep the raw value */
    }
    const abs = path.resolve(path.dirname(file), decoded);
    const rel = path.relative(root, abs);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      errors.push(`${file}: the image "${value}" is outside the content folder.`);
      return value;
    }
    if (!IMAGE_EXT.has(path.extname(abs).toLowerCase())) {
      errors.push(`${file}: "${value}" is not an image file (use png, jpg, gif, webp or svg).`);
      return value;
    }
    if (!fs.existsSync(abs)) {
      errors.push(`${file}: the image "${value}" was not found.`);
      return value;
    }
    const size = fs.statSync(abs).size;
    if (size > BIG_IMAGE) warnings.push(`${file}: "${value}" is ${(size / 1e6).toFixed(1)} MB. Smaller pictures load faster and use less bandwidth.`);
    const url = `${PUBLIC_IMAGE_BASE}/${posix(rel).split('/').map(encodeURIComponent).join('/')}`;
    images.set(abs, posix(rel));
    return url;
  };

  const convert = (file, body) => {
    const { nodes, errors: problems } = markdownToNodes(body, { rewriteImage: makeRewrite(file) });
    problems.forEach((p) => errors.push(`${file}: ${p}`));
    return nodes;
  };

  for (const catEntry of fs.readdirSync(root, { withFileTypes: true }).sort((a, b) => natural(a.name, b.name))) {
    if (!catEntry.isDirectory() || catEntry.name.startsWith('.') || catEntry.name.startsWith('_')) continue;
    const category = catEntry.name;
    if (!CATEGORY_KEYS.includes(category)) {
      errors.push(`content/${category}: unknown category folder. Use ${CATEGORY_KEYS.join(', ')}.`);
      continue;
    }
    const catDir = path.join(root, category);

    for (const topicEntry of fs.readdirSync(catDir, { withFileTypes: true }).sort((a, b) => natural(a.name, b.name))) {
      if (!topicEntry.isDirectory() || topicEntry.name.startsWith('.') || topicEntry.name.startsWith('_')) continue;
      const dir = path.join(catDir, topicEntry.name);
      const topicFile = path.join(dir, '_topic.md');
      const label = `content/${category}/${topicEntry.name}`;

      if (!fs.existsSync(topicFile)) {
        errors.push(`${label}: missing _topic.md (it holds the topic name). Create it with:\n---\nname: "Topic name"\n---`);
        continue;
      }
      const parsedTopic = parseFile(topicFile, errors);
      if (!parsedTopic) continue;
      const tf = parsedTopic.data;
      unknownKeys(tf, TOPIC_KEYS, topicFile, errors);

      const name = typeof tf.name === 'string' ? tf.name.trim() : '';
      if (!name || name.length > 60) errors.push(`${topicFile}: "name" is required (up to 60 characters).`);
      const slug = tf.slug ? String(tf.slug).trim() : `${SLUG_PREFIX[category]}${slugify(topicEntry.name)}`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`${topicFile}: the slug "${slug}" may only have lowercase letters, numbers and dashes.`);
      else if (categoryOf(slug) !== category) {
        errors.push(`${topicFile}: the slug "${slug}" belongs to the "${categoryOf(slug)}" category, but this folder is in "${category}". ${category === 'ai' ? 'AI slugs must not start with hr-, sql- or core-.' : `${category} slugs must start with ${SLUG_PREFIX[category]}`}`);
      }
      if (topicSlugs.has(slug)) errors.push(`${topicFile}: the slug "${slug}" is also used by ${topicSlugs.get(slug)}.`);
      topicSlugs.set(slug, label);

      const order = tf.order === undefined ? 0 : Number(tf.order);
      if (!Number.isInteger(order)) errors.push(`${topicFile}: "order" must be a whole number.`);
      for (const key of ['headingFont', 'textFont']) {
        if (tf[key] !== undefined && !['serif', 'sans'].includes(tf[key])) errors.push(`${topicFile}: "${key}" must be serif or sans.`);
      }
      if (tf.wide !== undefined && typeof tf.wide !== 'boolean') errors.push(`${topicFile}: "wide" must be true or false.`);
      const settings = {
        headingFont: tf.headingFont === 'sans' ? 'sans' : 'serif',
        textFont: tf.textFont === 'serif' ? 'serif' : 'sans',
        wide: tf.wide === true,
      };

      const intro = convert(topicFile, parsedTopic.body);
      stampHeadingIds(intro, `${slug}:intro`);
      const content = [...intro];

      const files = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.md') && !e.name.startsWith('_'))
        .map((e) => e.name)
        .sort(natural);

      let questionCount = 0;
      for (const fileName of files) {
        const file = path.join(dir, fileName);
        const parsed = parseFile(file, errors);
        if (!parsed) continue;
        const { data } = parsed;

        if (data.kind === 'section') {
          unknownKeys(data, SECTION_KEYS, file, errors);
          const title = typeof data.title === 'string' ? data.title.trim() : '';
          if (!title) errors.push(`${file}: "title" is required.`);
          const body = convert(file, parsed.body);
          const id = `s-${idFromFileName(fileName)}`;
          stampHeadingIds(body, id);
          content.push({ type: 'heading', attrs: { level: 1, id }, content: title ? [{ type: 'text', text: title }] : undefined }, ...body);
          continue;
        }

        unknownKeys(data, QUESTION_KEYS, file, errors);
        if (data.draft === true) {
          drafts += 1;
          continue;
        }
        if (data.draft !== undefined && typeof data.draft !== 'boolean') errors.push(`${file}: "draft" must be true or false.`);

        const title = typeof data.title === 'string' ? data.title.trim() : '';
        if (!title) errors.push(`${file}: "title" is required (the question).`);
        if (title.length > 300) warnings.push(`${file}: the title is longer than 300 characters and will be cut.`);

        let id;
        if (data.id !== undefined) {
          id = String(data.id).trim();
          if (!/^[A-Za-z][A-Za-z0-9-]{2,79}$/.test(id)) errors.push(`${file}: the id "${id}" must start with a letter and have 3 to 80 letters, numbers or dashes.`);
        } else {
          id = idFromFileName(fileName);
          missingIds.push({ file, id });
        }
        if (RESERVED_IDS.has(id.toLowerCase())) errors.push(`${file}: "${id}" cannot be used as an id (it is a page address).`);
        if (problemIds.has(id)) errors.push(`${file}: the id "${id}" is already used by ${problemIds.get(id)}. Every question needs its own id.`);
        problemIds.set(id, file);

        if (data.pro !== undefined && typeof data.pro !== 'boolean') errors.push(`${file}: "pro" must be true or false (found "${data.pro}"). A wrong value could leave a Pro question free.`);
        const difficulty = data.difficulty === undefined || data.difficulty === null || data.difficulty === '' ? null : cleanDifficulty(data.difficulty);
        if (data.difficulty !== undefined && data.difficulty !== null && data.difficulty !== '' && !difficulty) errors.push(`${file}: "difficulty" must be EASY, MEDIUM or HARD.`);
        let asked = null;
        if (data.asked !== undefined && data.asked !== null && data.asked !== '') {
          asked = Number(data.asked);
          if (!Number.isFinite(asked) || asked < 0 || asked > 100) errors.push(`${file}: "asked" must be a number from 0 to 100.`);
          else asked = cleanAsked(asked);
        }
        const companyList = Array.isArray(data.companies) ? data.companies.map(String) : typeof data.companies === 'string' ? [data.companies] : [];
        if (data.companies !== undefined && !Array.isArray(data.companies) && typeof data.companies !== 'string') errors.push(`${file}: "companies" must be a list, for example [Google, Amazon].`);
        const companies = parseCompanies(companyList.join(','));
        if (companyList.join(',').split(/[,\n;]/).filter((c) => c.trim()).length > companies.length) warnings.push(`${file}: only the first 10 different company names are kept (up to 40 characters each).`);

        const body = convert(file, parsed.body);
        stampHeadingIds(body, id);
        questionCount += 1;
        content.push(
          {
            type: 'heading',
            attrs: { level: 2, id, pro: data.pro === true, company: companies.join(', '), asked, difficulty: difficulty ?? '' },
            content: title ? [{ type: 'text', text: title }] : undefined,
          },
          ...body,
        );
      }

      if (!questionCount) warnings.push(`${label}: no questions yet.`);
      const doc = { type: 'doc', content: content.length ? content : [{ type: 'paragraph' }] };
      topics.push({
        category,
        folder: topicEntry.name,
        slug,
        name,
        description: typeof tf.description === 'string' ? tf.description.trim() : '',
        order: Number.isInteger(order) ? order : 0,
        settings,
        doc,
        questions: extractQuestions(doc),
        label,
      });
    }
  }

  return { topics, images, errors, warnings, missingIds, drafts };
}

/** Copies the pictures that the answers use into public/content-images (deleting what was there), so the site can serve them. */
export function copyImages(images, root, publicDir) {
  const target = path.join(publicDir, PUBLIC_IMAGE_BASE.replace(/^\//, ''));
  fs.rmSync(target, { recursive: true, force: true });
  for (const [abs, rel] of images) {
    const dest = path.join(target, ...rel.split('/'));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(abs, dest);
  }
  return target;
}
import { experiences as rawExperiences } from '@/data/experience-data';
import { prisma } from '@/lib/prisma';

export * from '@/lib/interview-experience-options';

// Two sources, merged into one list:
//  1. Curated experiences in src/data/experience-data.js (add an object to the list, no code change needed).
//  2. Community experiences that users submit at /interview-experiences/new. They live in the InterviewExperience table.

export const LEVEL_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'Full-time', label: 'Full-time' },
  { key: 'Internship', label: 'Internship' },
];

const byNewest = (a, b) => String(b.date).localeCompare(String(a.date)) || String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''));

/** Turns a database row into the same shape the JSON file uses, so the pages need no special cases. */
function fromRow(row) {
  const background = row.background?.trim();
  return {
    slug: row.slug,
    community: true,
    createdAt: row.createdAt.toISOString(),
    title: `${row.role} interview`,
    candidate: {
      name: row.anonymous ? 'Anonymous' : row.authorName || 'A Buncho member',
      background: background || 'Community member',
    },
    company: { name: row.companyName, type: row.companyType ?? '', location: row.location ?? '' },
    role: row.role,
    level: row.level,
    date: row.date,
    outcome: row.outcome,
    difficulty: row.difficulty,
    totalDuration: row.totalDuration || 'Not shared',
    summary: row.summary,
    tags: [],
    rounds: Array.isArray(row.rounds) ? row.rounds : [],
    tips: Array.isArray(row.tips) ? row.tips : [],
  };
}

const SELECT = {
  slug: true, companyName: true, companyType: true, location: true, role: true, level: true, date: true,
  outcome: true, difficulty: true, totalDuration: true, summary: true, anonymous: true, background: true,
  rounds: true, tips: true, createdAt: true,
  user: { select: { name: true, profileName: true } },
};

function withAuthor(row) {
  const raw = (row.user?.profileName || row.user?.name || '').trim();
  // "Ritesh Kumar" -> "Ritesh K."
  const [first, ...rest] = raw.split(/\s+/);
  const authorName = first ? (rest.length ? `${first} ${rest[rest.length - 1][0].toUpperCase()}.` : first) : '';
  return fromRow({ ...row, authorName });
}

async function getCommunityExperiences() {
  try {
    const rows = await prisma.interviewExperience.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 500,
      select: SELECT,
    });
    return rows.map(withAuthor);
  } catch (err) {
    // The page must still work before the migration is applied or if the database is asleep
    console.error('Could not load community interview experiences', err);
    return [];
  }
}

export async function getAllExperiences() {
  const community = await getCommunityExperiences();
  return [...getCurated(), ...community].sort(byNewest);
}

export async function getExperience(slug) {
  const curated = getCurated().find((e) => e.slug === slug);
  if (curated) return curated;
  try {
    const row = await prisma.interviewExperience.findFirst({ where: { slug, published: true }, select: SELECT });
    return row ? withAuthor(row) : null;
  } catch (err) {
    console.error('Could not load interview experience', err);
    return null;
  }
}

/** Slugs of the curated experiences only. Community ones are rendered on first visit and then cached. */
export function getCuratedSlugs() {
  return getCurated().map((e) => e.slug);
}

export function countQuestions(exp) {
  return exp.rounds.reduce((n, r) => n + r.questions.length, 0);
}

/** "2026-09" -> "Sep 2026" */
export function formatMonth(value) {
  const d = new Date(`${String(value).slice(0, 7)}-01T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const OUTCOME_TONE = {
  Selected: 'bg-easy/15 text-easy',
  Rejected: 'bg-hard/15 text-hard',
  Waitlisted: 'bg-medium/15 text-medium',
  'Awaiting Result': 'bg-surface-2 text-muted',
};

const RANK = { EASY: 1, MEDIUM: 2, HARD: 3 };

/** Hardest question difficulty inside one round: 'EASY' | 'MEDIUM' | 'HARD'. */
export function hardestOf(round) {
  return round.questions.reduce((top, q) => (RANK[q.difficulty] > RANK[top] ? q.difficulty : top), 'EASY');
}

/** { EASY: n, MEDIUM: n, HARD: n } across every round of an experience. */
export function difficultyCounts(exp) {
  const counts = { EASY: 0, MEDIUM: 0, HARD: 0 };
  exp.rounds.forEach((r) => r.questions.forEach((q) => { counts[q.difficulty] += 1; }));
  return counts;
}

/** A short, readable cut of a text: whole sentence(s) up to about `max` characters, otherwise a word boundary plus "…". */
export function shortText(text, max = 220) {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (stop > max * 0.5) return cut.slice(0, stop + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : max).trimEnd()}…`;
}

/**
 * What EVERYBODY may see of an experience: a short summary, and for every round only its facts (type, mode, duration,
 * how many questions, how hard, which topics). No question text, no round write-ups and no tips. Those are Pro only and
 * are sent by /api/interview-experiences/[slug] to Pro visitors and admins, never put in the cached page.
 */
export function teaserOf(exp) {
  return {
    summary: shortText(exp.summary, 220),
    tips: exp.tips?.length ?? 0,
    rounds: exp.rounds.map((r) => ({
      id: r.id,
      title: r.title,
      type: r.type ?? '',
      mode: r.mode ?? '',
      duration: r.duration ?? '',
      count: r.questions.length,
      hardest: hardestOf(r),
      topics: [...new Set(r.questions.map((q) => q.topic).filter(Boolean))].slice(0, 5),
    })),
  };
}

/** The Pro part of an experience: the full summary, every question with its topic, difficulty and solution link, and the tips. */
export function fullOf(exp) {
  return {
    summary: exp.summary,
    tips: exp.tips ?? [],
    rounds: exp.rounds.map((r) => ({
      id: r.id,
      title: r.title,
      type: r.type ?? '',
      mode: r.mode ?? '',
      duration: r.duration ?? '',
      summary: r.summary ?? '',
      hardest: hardestOf(r),
      questions: r.questions.map((q) => ({ id: q.id, text: q.text, topic: q.topic ?? '', difficulty: q.difficulty, solution: q.solution ?? null })),
    })),
  };
}

/* ------------- curated experiences: src/data/experience-data.js ------------- */

const clean = (v, fallback = '') => (typeof v === 'string' && v.trim() ? v.trim() : fallback);
const DIFFICULTY_KEYS = ['EASY', 'MEDIUM', 'HARD'];
const asDifficulty = (v, fallback = 'MEDIUM') => (DIFFICULTY_KEYS.includes(String(v).toUpperCase()) ? String(v).toUpperCase() : fallback);

function toQuestion(q, roundId, i) {
  const o = typeof q === 'string' ? { text: q } : q ?? {};
  const text = clean(o.text);
  if (!text) return null;
  const sol = typeof o.solution === 'string' ? { url: o.solution } : o.solution;
  return {
    id: clean(o.id, `${roundId}-q${i + 1}`),
    text,
    topic: clean(o.topic),
    difficulty: asDifficulty(o.difficulty),
    solution: clean(sol?.url) ? { label: clean(sol.label), url: sol.url.trim() } : null,
  };
}

function toRound(r, i) {
  const id = clean(r?.id, `r${i + 1}`);
  const questions = (Array.isArray(r?.questions) ? r.questions : []).map((q, j) => toQuestion(q, id, j)).filter(Boolean);
  if (!questions.length) return null;
  return {
    id,
    title: clean(r.title, `Round ${i + 1}`),
    type: clean(r.type),
    mode: clean(r.mode),
    duration: clean(r.duration),
    summary: clean(r.summary),
    questions,
  };
}

/** Turns one entry of experience-data.js into the shape the pages use, filling in whatever was left out. null = skip it. */
function toExperience(e, taken) {
  const warn = (why) => {
    console.warn(`[experience-data] "${e?.slug ?? 'entry without slug'}" skipped: ${why}`);
    return null;
  };
  if (e?.published === false) return null;
  const slug = clean(e?.slug);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return warn('slug must be lowercase letters, numbers and dashes, for example "ai-engineer-acme"');
  if (taken.has(slug)) return warn('this slug is already used by another experience');
  const role = clean(e.role);
  if (!role) return warn('role is missing');
  const rounds = (Array.isArray(e.rounds) ? e.rounds : []).map(toRound).filter(Boolean);
  if (!rounds.length) return warn('it needs at least one round with at least one question that has text');

  // A round or question id repeated inside one experience would break the page, so make them unique
  const seen = new Set();
  for (const r of rounds) {
    while (seen.has(r.id)) r.id = `${r.id}x`;
    seen.add(r.id);
  }

  const company = typeof e.company === 'string' ? { name: e.company } : e.company ?? {};
  const candidate = typeof e.candidate === 'string' ? { name: e.candidate } : e.candidate ?? {};
  const hardest = rounds.reduce((top, r) => (RANK[hardestOf(r)] > RANK[top] ? hardestOf(r) : top), 'EASY');

  taken.add(slug);
  return {
    slug,
    verified: Boolean(e.verified),
    title: clean(e.title, `${role} interview`),
    candidate: { name: clean(candidate.name, 'Anonymous'), background: clean(candidate.background, 'Candidate') },
    company: { name: clean(company.name, 'A company'), type: clean(company.type), location: clean(company.location) },
    role,
    level: clean(e.level, 'Full-time'),
    date: clean(e.date, new Date().toISOString().slice(0, 7)),
    outcome: clean(e.outcome, 'Awaiting Result'),
    difficulty: asDifficulty(e.difficulty, hardest),
    totalDuration: clean(e.totalDuration, 'Not shared'),
    summary: clean(e.summary),
    tags: Array.isArray(e.tags) ? e.tags.filter((t) => typeof t === 'string' && t.trim()) : [],
    rounds,
    tips: Array.isArray(e.tips) ? e.tips.filter((t) => typeof t === 'string' && t.trim()) : [],
  };
}

let curatedCache = null;
/** The experiences written in src/data/experience-data.js, cleaned up. Built once per server process. */
function getCurated() {
  if (!curatedCache) {
    const taken = new Set();
    curatedCache = (Array.isArray(rawExperiences) ? rawExperiences : []).map((e) => toExperience(e, taken)).filter(Boolean);
  }
  return curatedCache;
}
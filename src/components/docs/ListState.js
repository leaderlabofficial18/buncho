'use client';

import Link from 'next/link';
import { Suspense, createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useViewer } from '@/components/ViewerProvider';
import { ProgressCard } from '@/components/ProblemStats';
import PacePlanner from '@/components/PacePlanner';
import { Companies, Frequency, InsightsInline, LockMark } from '@/components/Insights';
import { Lock } from '@/components/icons';
import DifficultyBadge from '@/components/DifficultyBadge';
import { ProBadge } from '@/components/ProBadge';
import RowCheck from './RowCheck';

// The question lists (/problems, /problems/hr, /problems/sql, /problems/core) are CACHED pages that are identical for
// every visitor. Everything that depends on WHO is looking (ticks, progress, Pro insights, admin links) is loaded here,
// in the browser, from /api/problems/list-state after the page is shown. This keeps the page itself out of the server.

const StateContext = createContext({ loading: true, failed: false, state: null });
const SlugsContext = createContext([]);

export function ListStateProvider({ category, slugs = [], children }) {
  const viewer = useViewer();
  const [state, setState] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!viewer.signedIn) return undefined;
    let cancelled = false;
    fetch(`/api/problems/list-state?category=${encodeURIComponent(category)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.signedIn) setState({ ...data, done: new Set(data.done ?? []) });
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [viewer.signedIn, category]);

  const active = viewer.signedIn ? state : null; // a signed-out visitor never keeps the previous person's data
  const loading = !viewer.loaded || (viewer.signedIn && !state && !failed);
  return (
    <SlugsContext.Provider value={slugs}>
      <StateContext.Provider value={{ loading, failed, state: active }}>{children}</StateContext.Provider>
    </SlugsContext.Provider>
  );
}

const useListState = () => useContext(StateContext);

/* ----------------------------- small gates ----------------------------- */

export function SignedInOnly({ children }) {
  const { signedIn } = useViewer();
  return signedIn ? children : null;
}

export function AdminOnly({ children }) {
  const { admin } = useViewer();
  return admin ? children : null;
}

/* ------------------------------- progress ------------------------------ */

const cardSkeleton = <div aria-hidden="true" className="min-h-[13rem] animate-pulse rounded-2xl border border-line bg-surface sm:min-h-[15rem]" />;

/** Progress card. `base` = the totals (same for everybody, built into the cached page). */
export function LiveProgress({ base }) {
  const viewer = useViewer();
  const { state, failed } = useListState();
  if (viewer.signedIn && !state && !failed) return cardSkeleton;
  const stats = state?.stats ?? base;
  return <ProgressCard stats={stats} signedIn={Boolean(state)} />;
}

export function LivePace({ base }) {
  const { state } = useListState();
  const stats = state?.stats ?? base;
  return <PacePlanner remaining={Math.max(0, stats.total - stats.solved)} total={stats.total} signedIn={Boolean(state)} />;
}

/* --------------------------------- rows -------------------------------- */

const tickPlaceholder = <span aria-hidden="true" className="h-7 w-7 shrink-0 animate-pulse rounded-full border border-line" />;

export function RowTick({ problemId, slug }) {
  const viewer = useViewer();
  const { state, failed } = useListState();
  if (viewer.signedIn && !state && !failed) return tickPlaceholder;
  return <RowCheck key={state ? 'ready' : 'anon'} problemId={problemId} completed={Boolean(state?.done.has(slug))} signedIn={viewer.signedIn} />;
}

/** The padlock next to a Pro question, shown until we know the visitor is Pro (or an admin). */
export function ProLock() {
  const { state } = useListState();
  if (state?.privileged) return null;
  return <Lock width={13} height={13} className="shrink-0 text-muted" />;
}

const insightsFor = (state, slug) => (state?.privileged ? state.insights?.[slug] ?? { c: [], a: null } : null);

/** Company column (wide lists). A padlock until the visitor is known to have Pro. */
export function CompaniesCell({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  return <Companies pro={Boolean(ins)} list={ins?.c} />;
}

export function AskedCell({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  return <Frequency pro={Boolean(ins)} value={ins?.a} bar={false} />;
}

/** One line under the title (narrow lists). Only Pro visitors and admins see it. */
export function InsightsLine({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  if (!ins) return null;
  return <InsightsInline pro problem={{ askedByCompanies: ins.c, askedFrequency: ins.a }} className="mt-1 @xl:hidden" />;
}

/**
 * The question in a list row. It has no page of its own (there is no answer), so hovering it or clicking it opens a
 * small card with its details: level, how often it is asked and the companies that asked it.
 *  - Level is public. Asked % and companies are Pro insights: Pro visitors and admins get them from
 *    /api/problems/list-state, everybody else sees a lock with a link to the plans.
 *  - Mouse: opens on hover. Click (or tap) pins it open; click elsewhere or press Esc to close.
 */
export function QuestionPopover({ slug, title, difficulty = null, pro = false }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrap = useRef(null);
  const timer = useRef(null);
  const id = useId();
  const open = hover || pinned;

  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  const enter = () => {
    if (!canHover()) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHover(true), 120);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHover(false), 150);
  };
  const close = () => {
    clearTimeout(timer.current);
    setPinned(false);
    setHover(false);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrap.current?.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const label = 'text-[0.7rem] font-medium uppercase tracking-wide text-muted';

  return (
    <div ref={wrap} className="relative min-w-0" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (pinned ? close() : setPinned(true))}
        className="flex min-w-0 items-center gap-2 text-left text-sm hover:text-accent"
      >
        <span className="min-w-0">{title}</span>
        {pro && <ProBadge className="shrink-0" />}
        {pro && <ProLock />}
      </button>

      {open && (
        <div id={id} role="dialog" aria-label="Question details" className="absolute left-0 top-full z-30 w-[min(22rem,calc(100vw-6rem))] pt-2">
          <div className="rounded-xl border border-line bg-surface p-3.5 shadow-xl">
            <p className="text-sm font-semibold leading-snug">{title}</p>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className={label}>Level</dt>
                <dd className="mt-1 text-sm">{difficulty ? <DifficultyBadge difficulty={difficulty} dot /> : <span className="text-muted">Not set</span>}</dd>
              </div>
              <div>
                <dt className={label}>Asked in interviews</dt>
                <dd className="mt-1 text-sm">
                  {!ins ? (
                    <LockMark linkLock />
                  ) : ins.a === null || ins.a === undefined ? (
                    <span className="text-muted">No data yet</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span className="font-semibold tabular-nums">{ins.a}%</span>
                      <span aria-hidden="true" className="h-1.5 w-24 overflow-hidden rounded-full bg-line/70">
                        <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.min(100, Math.max(0, ins.a))}%` }} />
                      </span>
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className={label}>Companies</dt>
                <dd className="mt-1 text-sm">
                  {!ins ? (
                    <LockMark linkLock />
                  ) : ins.c.length ? (
                    <span className="flex flex-wrap gap-1">
                      {ins.c.map((n) => (
                        <span key={n} className="rounded-md bg-surface-2 px-1.5 py-0.5 text-xs font-medium">{n}</span>
                      ))}
                    </span>
                  ) : (
                    <span className="text-muted">No data yet</span>
                  )}
                </dd>
              </div>
            </dl>
            {!ins && (
              <p className="mt-3 border-t border-line pt-2.5 text-xs text-muted">
                How often a question is asked, and by which companies, is part of{' '}
                <Link href="/pricing" prefetch={false} className="font-medium text-accent hover:underline">Buncho Pro</Link>.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function DoneCount({ ids }) {
  const { state } = useListState();
  const n = ids.length;
  if (!state) return <span className="text-xs text-muted">{`${n} question${n === 1 ? '' : 's'}`}</span>;
  const done = ids.filter((id) => state.done.has(id)).length;
  return <span className="text-xs text-muted">{`${done} / ${n} done`}</span>;
}

/* ------------------------------ topic filter ----------------------------- */

// ?topic=<slug> is read in the browser, so the page stays cached. An unknown slug shows every topic.
function useSelectedTopic() {
  const slugs = useContext(SlugsContext);
  const topic = useSearchParams().get('topic') ?? '';
  return slugs.includes(topic) ? topic : '';
}

const chip = (on) =>
  `rounded-full border px-3 py-1 text-xs font-medium ${on ? 'border-accent bg-accent-soft text-accent' : 'border-line bg-surface hover:border-muted'}`;

function ChipRow({ topics, total, basePath, category, selected, onSelect }) {
  const go = (slug) => (e) => {
    if (!onSelect || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); // stay on the page: only the address bar and the visible topic change (no server request)
    onSelect(slug);
  };
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <Link href={basePath} prefetch={false} scroll={false} onClick={go('')} aria-current={!selected ? 'true' : undefined} className={chip(!selected)}>
        All topics <span className={!selected ? '' : 'text-muted'}>{total}</span>
      </Link>
      {topics.map((t) => {
        const on = selected === t.slug;
        return (
          <Link
            key={t.slug}
            href={`${basePath}?topic=${encodeURIComponent(t.slug)}`}
            prefetch={false}
            scroll={false}
            onClick={go(t.slug)}
            aria-current={on ? 'true' : undefined}
            className={chip(on)}
          >
            {t.name} <span className={on ? '' : 'text-muted'}>{t.count}</span>
          </Link>
        );
      })}
      <AdminOnly>
        <Link href={`/docs/${category}`} prefetch={false} className="ml-auto rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          Edit questions
        </Link>
      </AdminOnly>
    </div>
  );
}

function ChipsWithParams(props) {
  const selected = useSelectedTopic();
  const select = (slug) => {
    const url = slug ? `${props.basePath}?topic=${encodeURIComponent(slug)}` : props.basePath;
    window.history.pushState(null, '', url); // Next.js keeps useSearchParams in sync with this
  };
  return <ChipRow {...props} selected={selected} onSelect={select} />;
}

/** The "All topics / <topic>" chip row. topics: [{ slug, name, count }] */
export function TopicChips(props) {
  return (
    <Suspense fallback={<ChipRow {...props} selected="" />}>
      <ChipsWithParams {...props} />
    </Suspense>
  );
}

function SectionGate({ slug, children }) {
  const selected = useSelectedTopic();
  return selected && selected !== slug ? null : children;
}

/** Wraps one topic card: hidden while another topic is selected. The cached HTML contains every topic. */
export function TopicSection({ slug, children }) {
  return (
    <Suspense fallback={children}>
      <SectionGate slug={slug}>{children}</SectionGate>
    </Suspense>
  );
}
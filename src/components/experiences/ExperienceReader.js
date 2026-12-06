'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useViewer } from '@/components/ViewerProvider';
import { ProBadge } from '@/components/ProBadge';
import { Check, ChevronLeft, ChevronRight, Lock } from '@/components/icons';
import { DifficultyMeter, LEVEL_LABEL, TONE_BG } from './parts';

// The body of an interview experience page.
//  - Everybody sees `teaser` (built on the server by teaserOf): the rounds with their facts, but no questions.
//  - Pro visitors and admins get the full experience from /api/interview-experiences/<slug> and read it one round at a
//    time, start to end, with Previous / Next (so the page never turns into one endless scroll).
//  - Everyone else sees the rounds locked, and a button to get Pro.

const TONE_PILL = { EASY: 'bg-easy/15 text-easy', MEDIUM: 'bg-medium/15 text-medium', HARD: 'bg-hard/15 text-hard' };

function SolutionLink({ solution }) {
  if (!solution?.url) return null;
  const cls = 'group/s inline-flex items-center gap-1 text-xs font-semibold text-accent underline-offset-4 hover:underline';
  const label = (
    <>
      {solution.label || 'View solution'}
      <span aria-hidden="true" className="transition-transform group-hover/s:translate-x-0.5">→</span>
    </>
  );
  return solution.url.startsWith('/') ? (
    <Link href={solution.url} className={cls}>{label}</Link>
  ) : (
    <a href={solution.url} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
  );
}

const Meta = ({ items }) => {
  const list = items.filter(Boolean);
  return list.length ? <p className="mt-1 text-xs text-muted">{list.join(' · ')}</p> : null;
};

/* ------------------------------ locked view ------------------------------ */

function LockedRounds({ teaser, signedIn }) {
  return (
    <div>
      <ol className="space-y-3">
        {teaser.rounds.map((r) => (
          <li key={r.id} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${TONE_BG[r.hardest]}`}>{r.id.toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-semibold leading-snug">{r.title}</h3>
                <Meta items={[r.type, r.mode, r.duration, `${r.count} question${r.count === 1 ? '' : 's'}`]} />
              </div>
              <DifficultyMeter level={r.hardest} />
            </div>

            {r.topics.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-1.5">
                {r.topics.map((t) => (
                  <span key={t} className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted"># {t}</span>
                ))}
              </p>
            )}

            {/* Placeholder bars: the real questions are never sent to this visitor */}
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-surface-2/70 px-3 py-3">
              <Lock width={14} height={14} className="shrink-0 text-muted" />
              <div aria-hidden="true" className="min-w-0 flex-1 space-y-1.5">
                <div className="h-2 w-11/12 rounded-full bg-line/70" />
                <div className="h-2 w-8/12 rounded-full bg-line/70" />
              </div>
              <span className="shrink-0 text-xs font-semibold text-muted">Pro</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-2xl border border-accent/40 p-5 sm:p-6" style={{ background: 'linear-gradient(160deg, var(--accent-soft), var(--surface) 70%)' }}>
        <p className="flex items-center gap-2 font-display text-lg font-semibold">
          Read the full experience <ProBadge />
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {[
            `Every question asked, across all ${teaser.rounds.length} round${teaser.rounds.length === 1 ? '' : 's'}`,
            'How each round went, in the candidate’s own words',
            teaser.tips > 0 ? 'Takeaways and tips from the candidate' : 'Difficulty and topic for every question',
          ].map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <Check width={10} height={10} strokeWidth={3.5} />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href="/pricing" className="inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90">
            Unlock with Pro
          </Link>
          {!signedIn && (
            <Link href="/login" className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              Already Pro? Log in
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- full view ------------------------------- */

function Skeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-3">
      <div className="h-12 rounded-2xl bg-surface-2" />
      <div className="h-64 rounded-2xl bg-surface-2" />
    </div>
  );
}

function FullReader({ full }) {
  const rounds = full.rounds;
  const hasTips = full.tips.length > 0;
  const steps = rounds.length + (hasTips ? 1 : 0);
  const [step, setStep] = useState(0);
  const panel = useRef(null);
  const touched = useRef(false); // do not scroll the page on first render, only when the reader moves

  const go = useCallback((n) => setStep((s) => Math.min(steps - 1, Math.max(0, typeof n === 'function' ? n(s) : n))), [steps]);

  useEffect(() => {
    if (!touched.current) {
      touched.current = true;
      return;
    }
    panel.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [step]);

  // Left / Right arrow keys move between rounds (not while typing)
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') || e.target?.isContentEditable) return;
      if (e.key === 'ArrowRight') go((s) => s + 1);
      if (e.key === 'ArrowLeft') go((s) => s - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const isTips = hasTips && step === rounds.length;
  const round = isTips ? null : rounds[step];
  const nextLabel = step + 1 < rounds.length ? `Round ${step + 2}` : hasTips && step < rounds.length ? 'Takeaways' : null;
  const prevLabel = step > 0 ? (isTips ? `Round ${rounds.length}` : `Round ${step}`) : null;

  const nav = (
    <div className="flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => go(step - 1)}
        disabled={!prevLabel}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-muted disabled:invisible"
      >
        <ChevronLeft width={16} height={16} /> {prevLabel}
      </button>
      <span className="text-xs tabular-nums text-muted">
        {step + 1} / {steps}
      </span>
      <button
        type="button"
        onClick={() => go(step + 1)}
        disabled={!nextLabel}
        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:invisible"
      >
        {nextLabel} <ChevronRight width={16} height={16} />
      </button>
    </div>
  );

  return (
    <div>
      {/* The whole story in the candidate's words */}
      <section aria-labelledby="exp-overview" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 id="exp-overview" className="text-xs font-semibold uppercase tracking-wider text-muted">The story</h2>
        <p className="mt-2 whitespace-pre-line leading-relaxed">{full.summary}</p>
      </section>

      {/* Step bar: one chip per round, then the takeaways */}
      <nav aria-label="Rounds" className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {rounds.map((r, i) => {
          const on = i === step;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => go(i)}
              aria-current={on ? 'step' : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors ${
                on ? 'border-accent/50 bg-accent-soft text-ink' : 'border-line bg-surface text-muted hover:border-muted hover:text-ink'
              }`}
            >
              <span className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-white ${TONE_BG[r.hardest]}`}>{r.id.toUpperCase()}</span>
              <span className="whitespace-nowrap">{r.type || r.title}</span>
            </button>
          );
        })}
        {hasTips && (
          <button
            type="button"
            onClick={() => go(rounds.length)}
            aria-current={isTips ? 'step' : undefined}
            className={`flex shrink-0 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              isTips ? 'border-accent/50 bg-accent-soft text-ink' : 'border-line bg-surface text-muted hover:border-muted hover:text-ink'
            }`}
          >
            Takeaways
          </button>
        )}
      </nav>

      {/* One round at a time */}
      <div ref={panel} className="mt-4 scroll-mt-24">
        {isTips ? (
          <section aria-labelledby="tips" className="rounded-2xl bg-accent-soft p-5 sm:p-6">
            <h2 id="tips" className="font-display text-lg font-semibold">What to take away</h2>
            <ol className="mt-4 space-y-3">
              {full.tips.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-accent-ink">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <section aria-labelledby={`round-${round.id}`} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${TONE_BG[round.hardest]}`}>{round.id.toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <h2 id={`round-${round.id}`} className="font-display text-xl font-semibold leading-snug">{round.title}</h2>
                <Meta items={[round.type, round.mode, round.duration, `${round.questions.length} question${round.questions.length === 1 ? '' : 's'}`]} />
              </div>
              <DifficultyMeter level={round.hardest} />
            </div>

            {round.summary && (
              <div className="mt-5 rounded-xl bg-surface-2/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">How this round went</p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed">{round.summary}</p>
              </div>
            )}

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">Questions asked</p>
            <ol className="mt-3 space-y-3">
              {round.questions.map((q, i) => (
                <li key={q.id} className="rounded-xl border border-line p-4">
                  <div className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-surface-2 text-xs font-bold tabular-nums text-muted">{i + 1}</span>
                    <p className="min-w-0 flex-1 whitespace-pre-line leading-relaxed">{q.text}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 pl-9">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE_PILL[q.difficulty] ?? 'bg-surface-2 text-muted'}`}>{LEVEL_LABEL[q.difficulty] ?? q.difficulty}</span>
                    {q.topic && <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted"># {q.topic}</span>}
                    <span className="ml-auto"><SolutionLink solution={q.solution} /></span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      <div className="mt-4">{nav}</div>
      <p className="mt-3 hidden text-center text-xs text-muted sm:block">Tip: use the ← and → keys to move between rounds.</p>
    </div>
  );
}

/* --------------------------------- entry --------------------------------- */

export default function ExperienceReader({ slug, teaser }) {
  const viewer = useViewer();
  const privileged = viewer.isPro || viewer.admin;
  const [full, setFull] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!privileged) return undefined;
    let cancelled = false;
    setFailed(false);
    fetch(`/api/interview-experiences/${encodeURIComponent(slug)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.privileged && data.experience) setFull(data.experience);
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [privileged, slug]);

  // Signed in, but we do not know yet whether the account has Pro: wait instead of flashing the locked view
  if (viewer.signedIn && viewer.pending) return <Skeleton />;

  if (privileged) {
    if (full) return <FullReader full={full} />;
    if (failed) return <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted">The full experience could not be loaded. Refresh the page to try again.</p>;
    return <Skeleton />;
  }

  return <LockedRounds teaser={teaser} signedIn={viewer.signedIn} />;
}
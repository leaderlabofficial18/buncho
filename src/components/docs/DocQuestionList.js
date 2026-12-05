import Link from 'next/link';
import { CATEGORIES, problemHref } from '@/lib/categories';
import { ProBadge } from '@/components/ProBadge';
import DifficultyBadge from '@/components/DifficultyBadge';
import DownloadPdf from './DownloadPdf';
import { AdminOnly, AskedCell, CompaniesCell, DoneCount, InsightsLine, ProLock, RowTick, TopicChips, TopicSection } from './ListState';

// The list on /problems, /problems/hr, /problems/sql and /problems/core: topics (the tabs of the document) with their
// questions one under another. A question links to its own page (the question and its answer).
//
// This component is CACHED together with its page and is identical for every visitor, so it must not know who is
// looking. It never receives the Pro values (companies, asked %): those, the ticks and the admin link are filled in by
// the small client pieces in ./ListState from /api/problems/list-state.
export default function DocQuestionList({ category, topics, idBySlug }) {
  if (topics.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
        <p className="font-medium">No questions yet.</p>
        <p className="mt-1 text-sm text-muted">{CATEGORIES[category].label.trim()} questions are being added.</p>
        <AdminOnly>
          <Link href={`/docs/${category}`} prefetch={false} className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink">
            Write the first questions
          </Link>
        </AdminOnly>
      </div>
    );
  }

  const total = topics.reduce((n, t) => n + t.questions.length, 0);

  return (
    <div>
      <TopicChips
        topics={topics.map((t) => ({ slug: t.slug, name: t.name, count: t.questions.length }))}
        total={total}
        basePath={CATEGORIES[category].path}
        category={category}
      />

      <div className="space-y-5">
        {topics.map((t) => (
          <TopicSection key={t.slug} slug={t.slug}>
            <section id={`topic-${t.slug}`} className="@container scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-surface">
              <header className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-3">
                <h2 className="font-semibold">
                  <Link href={`/docs/${category}/${t.slug}`} prefetch={false} className="hover:text-accent">{t.name}</Link>
                </h2>
                <div className="flex items-center gap-3">
                  <DoneCount ids={t.questions.map((q) => q.id)} />
                  <DownloadPdf topicSlug={t.slug} topicName={t.name} />
                </div>
              </header>
              {/* Column names (wide lists only) */}
              <div className="hidden items-center gap-3 border-b border-line px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide text-muted @xl:flex">
                <span className="w-7 shrink-0" />
                <span className="min-w-0 flex-1">Question</span>
                <span className="w-44 shrink-0">Company</span>
                <span className="w-20 shrink-0">Asked</span>
                <span className="w-16 shrink-0">Level</span>
                <span className="w-7 shrink-0" />
              </div>
              <ol>
                {t.questions.map((q, i) => (
                  <li key={q.id} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0 hover:bg-surface-2/40">
                    <span className="w-7 shrink-0 text-right text-xs tabular-nums text-muted">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <Link href={problemHref(q.id, t.slug)} prefetch={false} className="flex min-w-0 items-center gap-2 text-sm hover:text-accent">
                        <span className="min-w-0">{q.title}</span>
                        {q.pro && <ProBadge className="shrink-0" />}
                        {q.pro && <ProLock />}
                      </Link>
                      {/* Narrow lists: the level, and the two Pro values, go on one line under the title */}
                      {q.difficulty && <span className="mt-1 inline-block @xl:hidden"><DifficultyBadge difficulty={q.difficulty} plain /></span>}
                      <InsightsLine slug={q.id} />
                    </div>
                    <span className="hidden w-44 shrink-0 @xl:block"><CompaniesCell slug={q.id} /></span>
                    <span className="hidden w-20 shrink-0 @xl:block"><AskedCell slug={q.id} /></span>
                    <span className="hidden w-16 shrink-0 @xl:block">{q.difficulty ? <DifficultyBadge difficulty={q.difficulty} plain /> : <span className="text-xs text-muted">–</span>}</span>
                    <RowTick problemId={idBySlug.get(q.id) ?? null} slug={q.id} />
                  </li>
                ))}
              </ol>
            </section>
          </TopicSection>
        ))}
      </div>
    </div>
  );
}
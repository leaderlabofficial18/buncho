import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import DownloadPdf from './DownloadPdf';
import { AdminOnly, DoneCount, QuestionPopover, RowTick, TopicChips, TopicSection } from './ListState';

// The list on /problems, /problems/hr, /problems/sql and /problems/core: topics (the tabs of the document) with their
// questions one under another. Questions have no page of their own: hovering or clicking one opens a small card with
// its level, how often it is asked and the companies (see QuestionPopover in ./ListState).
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
            Add the first questions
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
            {/* No overflow-hidden here: the question card has to be able to open below the last row */}
            <section id={`topic-${t.slug}`} className="scroll-mt-24 rounded-2xl border border-line bg-surface">
              <header className="flex items-center justify-between gap-3 rounded-t-2xl border-b border-line bg-surface-2/60 px-4 py-3">
                <h2 className="font-semibold">{t.name}</h2>
                <div className="flex items-center gap-3">
                  <DoneCount ids={t.questions.map((q) => q.id)} />
                  <DownloadPdf topicSlug={t.slug} topicName={t.name} />
                </div>
              </header>
              <ol>
                {t.questions.map((q, i) => (
                  <li key={q.id} id={q.id} className="flex scroll-mt-28 items-center gap-3 border-b border-line px-4 py-2.5 last:rounded-b-2xl last:border-b-0 hover:bg-surface-2/40">
                    <span className="w-7 shrink-0 text-right text-xs tabular-nums text-muted">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <QuestionPopover slug={q.id} title={q.title} difficulty={q.difficulty} pro={q.pro} />
                    </div>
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
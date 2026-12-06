import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buildMetadata, breadcrumbJsonLd, graph, truncate } from '@/lib/seo';
import {
  OUTCOME_TONE,
  countQuestions,
  difficultyCounts,
  formatMonth,
  getCuratedSlugs,
  getExperience,
  teaserOf,
} from '@/lib/interview-experiences';
import { CompanyMark, DifficultyBar, DifficultyMeter, Pipeline } from '@/components/experiences/parts';
import ExperienceReader from '@/components/experiences/ExperienceReader';
import { BackLink } from '@/components/ui';
import JsonLd from '@/components/JsonLd';

// Curated experiences (src/data/interview-experiences.json) are pre-rendered at build time.
// Community experiences are rendered on their first visit, then cached and refreshed every minute.
// This page is the same for everybody and only contains the PREVIEW (teaserOf): the questions, round write-ups and
// tips are Pro only and are loaded in the browser from /api/interview-experiences/[slug] for Pro visitors and admins.
export const revalidate = 60;

export function generateStaticParams() {
  return getCuratedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const exp = await getExperience(slug);
  if (!exp) return { robots: { index: false, follow: true } };
  return buildMetadata({
    title: exp.title,
    description: truncate(exp.summary, 155),
    path: `/interview-experiences/${exp.slug}`,
    image: `/interview-experiences/${exp.slug}/opengraph-image`,
  });
}

export default async function ExperiencePage({ params }) {
  const { slug } = await params;
  const exp = await getExperience(slug);
  if (!exp) notFound();

  const counts = difficultyCounts(exp);
  const teaser = teaserOf(exp);
  const facts = [
    { k: 'Rounds', v: exp.rounds.length },
    { k: 'Questions', v: countQuestions(exp) },
    { k: 'Level', v: exp.level },
    { k: 'Timeline', v: exp.totalDuration },
  ];

  return (
    <div className="wrap max-w-3xl py-8 sm:py-12">
      <JsonLd
        data={graph(
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Interview experiences', path: '/interview-experiences' },
            { name: exp.title, path: `/interview-experiences/${exp.slug}` },
          ]),
        )}
      />

      <BackLink href="/interview-experiences">All experiences</BackLink>

      {/* Header: who, where, how it went (free for everybody) */}
      <header className="mt-6">
        <div className="flex items-center gap-4">
          <CompanyMark name={exp.company.name} size={56} />
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{exp.role}</h1>
            <p className="text-sm text-muted">{[exp.company.name, exp.company.location, formatMonth(exp.date)].filter(Boolean).join(' · ')}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${OUTCOME_TONE[exp.outcome] ?? 'bg-surface-2 text-muted'}`}>
            {exp.outcome}
          </span>
          <DifficultyMeter level={exp.difficulty} />
          {exp.company.type && <span className="text-xs text-muted">{exp.company.type}</span>}
        </div>

        <p className="mt-5 leading-relaxed text-muted">{teaser.summary}</p>
        <p className="mt-2 text-xs text-muted">Shared by {exp.candidate.name} · {exp.candidate.background}</p>
      </header>

      {/* At a glance */}
      <section aria-label="At a glance" className="mt-8 rounded-2xl bg-surface-2/60 p-5 sm:p-6">
        <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="min-w-0">
              <dd className="font-display text-lg font-bold leading-snug">{f.v}</dd>
              <dt className="text-xs uppercase tracking-wider text-muted">{f.k}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <Pipeline rounds={exp.rounds} />
        </div>

        <div className="mt-6">
          <DifficultyBar counts={counts} legend />
        </div>
      </section>

      {/* Rounds: locked preview for free visitors, the full round-by-round reader for Pro */}
      <div className="mt-8">
        <ExperienceReader slug={exp.slug} teaser={teaser} />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <p className="text-sm text-muted">Interviewed recently? Help the next candidate.</p>
        <Link href="/interview-experiences/new" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-ink hover:opacity-90">
          Share your experience
        </Link>
      </div>
    </div>
  );
}
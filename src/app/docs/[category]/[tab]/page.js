import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateHTML } from '@tiptap/html/server';
import { CATEGORIES, categoryOf } from '@/lib/categories';
import { getTab, getTabs, readSettings } from '@/lib/docs/store';
import { continueNumbering, ensureHeadingIds, extractQuestions, isDoc, lockProQuestions } from '@/lib/docs/tree';
import { buildExtensions } from '@/lib/docs/extensions';
import DocTabs from '@/components/docs/DocTabs';
import DocLayout from '@/components/docs/DocLayout';
import DocReadView from '@/components/docs/DocReadView';
import AdminEditLink from '@/components/docs/AdminEditLink';
import { enhanceDocHtml } from '@/lib/docs/highlight';
import { buildMetadata } from '@/lib/seo';

// Built once for everybody. Rebuilt whenever an admin saves (refreshAll in docs-actions.js), and daily.
export const revalidate = 86400;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { category, tab: slug } = await params;
  const tab = CATEGORIES[category] ? await getTab(slug) : null;
  if (!tab || categoryOf(slug) !== category) return {};
  return buildMetadata({
    title: `${tab.name} interview questions`,
    description: `${CATEGORIES[category].short} interview questions on ${tab.name}.`,
    path: `/docs/${category}/${slug}`,
  });
}

export default async function DocTabPage({ params }) {
  const { category, tab: slug } = await params;
  if (!CATEGORIES[category]) notFound();

  const [tab, tabs] = await Promise.all([getTab(slug), getTabs(category)]);
  if (!tab || categoryOf(slug) !== category || !isDoc(tab.content)) notFound();

  const settings = readSettings(tab.settings);
  const doc = ensureHeadingIds(tab.content);
  const questions = extractQuestions(doc);
  const count = questions.length;
  // This page is the same for every visitor, so the answers of Pro questions are left out of it (lockProQuestions).
  const html = enhanceDocHtml(generateHTML({ ...doc, content: continueNumbering(lockProQuestions(doc).content) }, buildExtensions()));

  return (
    <DocLayout
      wide={settings.wide}
      aside={
        <>
          <Link href={CATEGORIES[category].path} prefetch={false} className="mb-3 inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
            ← {CATEGORIES[category].label.trim()} questions
          </Link>
          <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wide text-muted">Topics</p>
          <DocTabs category={category} tabs={tabs} activeSlug={slug} admin={false} outline={questions} />
        </>
      }
    >
      <article className="min-w-0 pb-24">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-sm font-medium text-muted">
            {tab.name} <span className="font-normal">· {count} topic{count === 1 ? '' : 's'}</span>
          </h1>
          <AdminEditLink href={`/docs/${category}/${slug}/edit`} />
        </div>
        <DocReadView slug={slug} html={html} headingFont={settings.headingFont} textFont={settings.textFont} />
      </article>
    </DocLayout>
  );
}
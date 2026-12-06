import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { CATEGORIES } from '@/lib/categories';
import { getTabs } from '@/lib/docs/store';
import DocTabs from '@/components/docs/DocTabs';

export const revalidate = 3600;
export const metadata = { robots: { index: false, follow: true } };

// /docs/ai opens the first topic. The topics come from the content/ folder (see content/README.md).
export default async function DocCategoryPage({ params }) {
  const { category } = await params;
  if (!CATEGORIES[category]) notFound();

  const tabs = await getTabs(category);
  if (tabs.length) redirect(`/docs/${category}/${tabs[0].slug}`);

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside>
        <DocTabs category={category} tabs={[]} activeSlug={null} />
      </aside>
      <section>
        <h1 className="text-2xl font-bold">{CATEGORIES[category].title}</h1>
        <p className="mt-3 text-muted">Questions are coming soon.</p>
        <Link href={CATEGORIES[category].path} className="mt-4 inline-block text-sm text-accent hover:underline">Back to the list</Link>
      </section>
    </main>
  );
}
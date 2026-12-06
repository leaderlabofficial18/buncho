import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { problemHref } from '@/lib/categories';

// Questions have no page of their own any more (there is no answer to show). Old links, bookmarks and search results
// for /problems/<id> land here and are sent to the question's place in its list.
export const revalidate = 86400;
export const metadata = { robots: { index: false, follow: true } };

// Empty list: pages are built on first request, then cached (no database needed at build time).
export async function generateStaticParams() {
  return [];
}

export default async function QuestionRedirect({ params }) {
  const { slug } = await params;
  const problem = await prisma.problem.findFirst({ where: { slug, published: true }, select: { slug: true, topic: { select: { slug: true } } } });
  if (!problem) notFound();
  redirect(problemHref(problem.slug, problem.topic.slug));
}
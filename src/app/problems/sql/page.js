import CategoryPage, { categoryMetadata } from '@/components/CategoryPage';

// CACHED page, identical for every visitor. Rebuilt hourly (live banners) and whenever an admin saves a document.
// Visitor-specific parts come from /api/problems/list-state in the browser.
export const revalidate = 3600;

export const generateMetadata = () => categoryMetadata('sql');

export default function SqlProblemsPage() {
  return <CategoryPage category="sql" />;
}
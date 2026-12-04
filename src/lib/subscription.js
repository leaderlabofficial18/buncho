import { cache } from 'react';
import { prisma } from './prisma';

/** Pro is active while the subscription period has not ended. No status flag, no cron job. */
export const getSubscription = cache(async (userId) => {
  if (!userId) return null;
  return prisma.subscription.findUnique({ where: { userId } });
});

export const getIsPro = cache(async (userId) => {
  const sub = await getSubscription(userId);
  return Boolean(sub && sub.currentPeriodEnd > new Date());
});

/** What the UI needs to know about a user's plan. */
export const getEntitlements = cache(async (userId) => {
  if (!userId) return { isPro: false, periodEnd: null };
  const sub = await getSubscription(userId);
  const isPro = Boolean(sub && sub.currentPeriodEnd > new Date());
  return { isPro, periodEnd: isPro ? sub.currentPeriodEnd : null };
});

/** Prisma `select` fragment for the Pro-only columns. Empty for free users, so the values never leave the database. */
export const insightSelect = (isPro) => (isPro ? { askedFrequency: true, askedByCompanies: true } : {});

/** Adds askedFrequency / askedByCompanies to items that have a `slug`. A no-op for free users. */
export async function attachInsights(items, isPro) {
  if (!isPro || !items.length) return items;
  const rows = await prisma.problem.findMany({
    where: { slug: { in: [...new Set(items.map((i) => i.slug))] } },
    select: { slug: true, askedFrequency: true, askedByCompanies: true },
  });
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  return items.map((i) => ({
    ...i,
    askedFrequency: bySlug.get(i.slug)?.askedFrequency ?? null,
    askedByCompanies: bySlug.get(i.slug)?.askedByCompanies ?? [],
  }));
}
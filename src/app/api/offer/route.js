import { getQuote } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

// Public on purpose: the banner shows to signed-out visitors too.
// A short CDN cache keeps this cheap even though every page asks for it.
const HEADERS = { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' };

export async function GET() {
  try {
    const q = await getQuote({ currency: 'INR' });

    // source === 'offer' means the site-wide offer is on, has a value, and has not expired
    if (q.source !== 'offer') return Response.json({ active: false }, { headers: HEADERS });

    const s = q.settings;
    const endsAt = s.offerEndsAt ? new Date(s.offerEndsAt).toISOString() : null;

    return Response.json(
      {
        active: true,
        // A new offer (or any change to it) gets a new key, so people who closed the old banner see the new one
        key: [s.offerType, s.offerValue, s.offerLabel, endsAt].join('|'),
        label: s.offerLabel || q.dealLabel,
        type: s.offerType,
        dealLabel: q.dealLabel,
        bonusDays: q.bonusDays,
        listInr: Math.round(q.listPaise / 100),
        finalInr: Math.round(q.finalPaise / 100),
        periodLabel: q.months === 1 ? '1 month' : `${q.months} months`,
        endsAt,
      },
      { headers: HEADERS },
    );
  } catch (err) {
    console.error('[api/offer]', err);
    return Response.json({ active: false }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
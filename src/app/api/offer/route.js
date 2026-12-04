import { getQuote } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

// Public on purpose: the banner shows to signed-out visitors too.
// A short CDN cache keeps this cheap even though every page asks for it.
const HEADERS = { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' };

const usd = (cents) => (cents / 100).toFixed(2);

export async function GET() {
  try {
    const [inr, dollar] = await Promise.all([getQuote({ currency: 'INR' }), getQuote({ currency: 'USD' })]);

    // source === 'offer' means the site-wide offer is on, has a value, and has not expired
    if (inr.source !== 'offer') return Response.json({ active: false }, { headers: HEADERS });

    const s = inr.settings;
    const endsAt = s.offerEndsAt ? new Date(s.offerEndsAt).toISOString() : null;

    return Response.json(
      {
        active: true,
        // A new offer (or any change to it) gets a new key, so people who closed the old banner see the new one
        key: [s.offerType, s.offerValue, s.offerName, s.offerLabel, endsAt].join('|'),
        name: s.offerName || '',
        label: s.offerLabel || inr.dealLabel,
        type: s.offerType,
        dealLabel: inr.dealLabel,
        bonusDays: inr.bonusDays,
        listInr: Math.round(inr.listPaise / 100),
        finalInr: Math.round(inr.finalPaise / 100),
        // "Flat ₹ off" offers do not apply to USD payments, so there is no dollar price to show for them
        listUsd: dollar.source === 'offer' ? usd(dollar.listPaise) : null,
        finalUsd: dollar.source === 'offer' ? usd(dollar.finalPaise) : null,
        periodLabel: inr.months === 1 ? '1 month' : `${inr.months} months`,
        endsAt,
      },
      { headers: HEADERS },
    );
  } catch (err) {
    console.error('[api/offer]', err);
    return Response.json({ active: false }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
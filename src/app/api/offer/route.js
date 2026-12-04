import { getQuote } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

const HEADERS = { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' };

const usd = (cents) => (cents / 100).toFixed(2);

export async function GET() {
  try {
    const [inr, dollar] = await Promise.all([getQuote({ currency: 'INR' }), getQuote({ currency: 'USD' })]);

    if (inr.source !== 'offer') return Response.json({ active: false }, { headers: HEADERS });

    const s = inr.settings;
    const endsAt = s.offerEndsAt ? new Date(s.offerEndsAt).toISOString() : null;

    return Response.json(
      {
        active: true,
        key: [s.offerType, s.offerValue, s.offerName, s.offerLabel, endsAt].join('|'),
        name: s.offerName || '',
        label: s.offerLabel || inr.dealLabel,
        type: s.offerType,
        dealLabel: inr.dealLabel,
        bonusDays: inr.bonusDays,
        listInr: Math.round(inr.listPaise / 100),
        finalInr: Math.round(inr.finalPaise / 100),
        // "Flat ₹ off" offers do not apply to USD payments, so there is no dollar price for them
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
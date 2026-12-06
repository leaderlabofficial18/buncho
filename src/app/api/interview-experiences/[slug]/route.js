import { getOrCreateUser } from '@/lib/user';
import { getIsPro } from '@/lib/subscription';
import { isAdmin } from '@/lib/admin';
import { fullOf, getExperience } from '@/lib/interview-experiences';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

// The full interview experience (every question, how each round went, the tips) for Pro visitors and admins only.
// The experience page itself is cached and public, so it never contains this. Everybody else gets { privileged: false }.
export async function GET(_req, { params }) {
  try {
    const { slug } = await params;
    const user = await getOrCreateUser();
    if (!user) return Response.json({ privileged: false, signedIn: false }, { headers: NO_STORE });

    const privileged = isAdmin(user) || (await getIsPro(user.id));
    if (!privileged) return Response.json({ privileged: false, signedIn: true }, { headers: NO_STORE });

    const exp = await getExperience(slug);
    if (!exp) return Response.json({ error: 'Not found' }, { status: 404, headers: NO_STORE });
    return Response.json({ privileged: true, signedIn: true, experience: fullOf(exp) }, { headers: NO_STORE });
  } catch (err) {
    console.error('[api/interview-experiences]', err);
    return Response.json({ error: 'Something went wrong' }, { status: 500, headers: NO_STORE });
  }
}
import { createHash, timingSafeEqual } from 'node:crypto';

const MAX_KW = 15;
const hash = (text) => createHash('sha256').update(text).digest();

const authorized = (request, token) =>
  Boolean(token) && timingSafeEqual(hash(request.headers.get('authorization') ?? ''), hash(`Bearer ${token}`));

/**
 * The latest output of the solar roof, nothing else: no history, consumption or grid values.
 * POST { "kw": 1.23 } comes from Home Assistant, GET is for the homepage.
 */
export const handleSolar = async (request, { store, token, now = Date.now() }) => {
  if (request.method === 'POST') {
    if (!authorized(request, token)) return new Response('Unauthorized', { status: 401 });
    const kw = (await request.json().catch(() => null))?.kw;
    if (typeof kw !== 'number' || !(kw >= 0 && kw <= MAX_KW)) return new Response('Invalid kw', { status: 400 });
    await store.setJSON('latest', { kw: Math.round(kw * 10) / 10, time: now });
    return new Response(null, { status: 204 });
  }
  if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });

  const latest = await store.get('latest', { type: 'json' });
  return Response.json(latest ?? {}, {
    headers: {
      'Cache-Control': 'public, max-age=300',
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=300',
    },
  });
};

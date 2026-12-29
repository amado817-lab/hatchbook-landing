import type { D1Database } from '@cloudflare/workers-types';
import { apps, places } from '../src/config/signups';

interface Env { ASSETS: { fetch(request: Request): Promise<Response> }; CLICKS: D1Database }

/** Adds one to today's total (Central time) for the app and button. Nothing about the visitor is stored. */
async function countClick(request: Request, env: Env) {
  const { app, button } = ((await request.json().catch(() => null)) ?? {}) as { app?: never; button?: never };
  if (!apps.includes(app!) || !places.includes(button!)) return new Response(null, { status: 400 });
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format();
  await env.CLICKS.prepare('INSERT INTO clicks VALUES (?, ?, ?, 1) ON CONFLICT DO UPDATE SET total = total + 1').bind(day, app, button).run();
  return new Response(null, { status: 204 });
}

export default {
  fetch(request: Request, env: Env) {
    const { pathname } = new URL(request.url);
    return pathname === '/api/click' && request.method === 'POST' ? countClick(request, env) : env.ASSETS.fetch(request);
  },
};

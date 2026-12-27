import { userFor } from './auth.js';

const KEYS = new Set(['alert-preferences', 'calendar-reminders', 'community-reports', 'crop-cycle', 'diagnosis-history', 'expert-draft', 'fields', 'input-cost-plans', 'language', 'location', 'pilot-leads', 'sale-plans', 'selected-field', 'yield-records'].map((k) => `khetsathi-${k}`));
const MAX_VALUE = 500000;
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function onRequestData({ request, env }) {
    if (!env.DB) return json({ error: 'Database is not configured.' }, 503);
    const user = await userFor(request, env);
    if (!user) return json({ error: 'Log in first.' }, 401);
    const clear = env.DB.prepare('DELETE FROM user_data WHERE user_id=?').bind(user.id);
    if (request.method === 'GET') {
        const { results } = await env.DB.prepare('SELECT key,value,updated_at FROM user_data WHERE user_id=?').bind(user.id).all();
        return json({ records: results });
    }
    if (request.method === 'DELETE') { await clear.run(); return json({ ok: true }); }
    if (request.method !== 'PUT') return json({ error: 'Method not allowed' }, 405);
    if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'Forbidden' }, 403);
    let body; try { body = await request.json(); } catch { return json({ error: 'Invalid JSON.' }, 400); }
    const entries = Object.entries(body?.data || {});
    if (!entries.length || entries.some(([k, v]) => !KEYS.has(k) || typeof v !== 'string' || v.length > MAX_VALUE)) {
        return json({ error: 'Nothing to back up, or a record is too large.' }, 400);
    }
    const now = new Date().toISOString();
    // One batch is one transaction: the old backup survives if any insert fails.
    await env.DB.batch([clear, ...entries.map(([k, v]) => env.DB.prepare('INSERT INTO user_data VALUES (?,?,?,?)').bind(user.id, k, v, now))]);
    return json({ ok: true, saved: entries.length, updatedAt: now });
}

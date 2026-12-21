import { onRequestPost } from './functions/api/chat.js';
import { onRequestMarketPost } from './functions/api/market-prices.js';
import { onRequestGet as onRequestReverseGeocode } from './functions/api/reverse-geocode.js';
import { onRequestAuth } from './functions/api/auth.js';

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname === '/api/status') {
            if (request.method !== 'GET') {
                return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            }
            return Response.json({
                ai: Boolean(env.AI),
                marketApi: Boolean(env.DATA_GOV_API_KEY),
                accounts: Boolean(env.DB),
                checkedAt: new Date().toISOString()
            }, {
                headers: {
                    'cache-control': 'no-store',
                    'content-type': 'application/json; charset=utf-8'
                }
            });
        }
        if (url.pathname === '/api/chat') {
            if (request.method !== 'POST') {
                return new Response('Method not allowed', {
                    status: 405,
                    headers: { allow: 'POST' }
                });
            }
            return onRequestPost({ request, env });
        }
        if (url.pathname === '/api/market-prices') {
            if (request.method !== 'POST') {
                return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
            }
            return onRequestMarketPost({ request, env });
        }
        if (url.pathname === '/api/auth-config') {
            if (request.method !== 'GET') {
                return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            }
            return Response.json({ configured: Boolean(env.DB) }, { headers: { 'cache-control': 'no-store' } });
        }
        if (url.pathname.startsWith('/api/auth/')) return onRequestAuth({ request, env });
        if (url.pathname === '/api/reverse-geocode') {
            if (request.method !== 'GET') {
                return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            }
            return onRequestReverseGeocode({ request, env });
        }
        return env.ASSETS.fetch(request);
    }
};

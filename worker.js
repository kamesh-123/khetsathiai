import { onRequestPost } from './functions/api/chat.js';
import { onRequestMarketPost } from './functions/api/market-prices.js';
import { onRequestGet as onRequestReverseGeocode } from './functions/api/reverse-geocode.js';
import { onRequestAuth } from './functions/api/auth.js';

import { onRequestData } from './functions/api/data.js';

const LIMITS = { '/api/data': 'API_LIMITER', '/api/chat': 'CHAT_LIMITER', '/api/auth/login': 'AUTH_LIMITER', '/api/auth/signup': 'AUTH_LIMITER', '/api/auth/reset': 'AUTH_LIMITER', '/api/auth/delete': 'AUTH_LIMITER', '/api/market-prices': 'API_LIMITER', '/api/reverse-geocode': 'API_LIMITER' };

export default {
    async fetch(request, env) {
        try {
            const { pathname } = new URL(request.url);
            const limiter = env[LIMITS[pathname]];
            if (limiter) {
                const key = `${pathname}:${request.headers.get('cf-connecting-ip') || 'unknown'}`;
                if (!(await limiter.limit({ key })).success) {
                    return Response.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429, headers: { 'retry-after': '60' } });
                }
            }
            return await route(request, env);
        } catch (error) {
            console.error('Unhandled request error:', error);
            return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
        }
    }
};

async function route(request, env) {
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
        if (url.pathname === '/api/shops') {
            if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            if (!env.DB) return Response.json({ shops: [] });
            const state = url.searchParams.get('state') || '';
            const result = await env.DB.prepare("SELECT id, shop_name, village_taluka, phone_number, category, state FROM shops WHERE active = 1 AND (? = '' OR state = ?) ORDER BY shop_name LIMIT 50").bind(state, state).all();
            return Response.json({ shops: result.results || [] });
        }
        if (url.pathname === '/api/csc-operators') {
            if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            if (!env.DB) return Response.json({ operators: [] });
            const state = url.searchParams.get('state') || '';
            const result = await env.DB.prepare("SELECT id, operator_name, village_taluka, phone_number, operator_type, state FROM csc_operators WHERE active = 1 AND (? = '' OR state = ?) ORDER BY operator_name LIMIT 50").bind(state, state).all();
            return Response.json({ operators: result.results || [] });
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
        if (url.pathname === '/api/data') return onRequestData({ request, env });
        if (url.pathname.startsWith('/api/auth/')) return onRequestAuth({ request, env });
        if (url.pathname === '/api/reverse-geocode') {
            if (request.method !== 'GET') {
                return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
            }
            return onRequestReverseGeocode({ request, env });
        }
        return env.ASSETS.fetch(request);
}

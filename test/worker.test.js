import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';

const call = (path, env = {}, init) => worker.fetch(new Request('https://x.test' + path, init), env);
const post = (body) => ({ method: 'POST', body: JSON.stringify(body) });

test('chat rejects empty payload', async () => assert.equal((await call('/api/chat', {}, post({}))).status, 400));
test('chat is rate limited', async () => {
    const env = { CHAT_LIMITER: { limit: async () => ({ success: false }) } };
    assert.equal((await call('/api/chat', env, post({}))).status, 429);
});
test('database errors return JSON 500', async () => {
    const env = { DB: { prepare() { throw new Error('down'); } } };
    assert.equal((await call('/api/shops', env)).status, 500);
});
test('password hashing stays within the Workers limit', async () => {
    const env = { DB: { prepare: () => ({ bind: () => ({ run: async () => {} }) }) } };
    const original = crypto.subtle.deriveBits.bind(crypto.subtle);
    let iterations;
    crypto.subtle.deriveBits = (a, ...rest) => { iterations = a.iterations; return original(a, ...rest); };
    const res = await call('/api/auth/signup', env, post({ email: 'a@b.co', password: 'password1', fullName: 'A' }));
    assert.equal(res.status, 200);
    assert.ok(iterations <= 100000);
});
test('account data requires login', async () => assert.equal((await call('/api/data', { DB: {} })).status, 401));
test('AI daily limit blocks further calls', async () => {
    const env = { AI: { run: async () => { throw new Error('must not run'); } }, DB: { prepare: () => ({ bind: () => ({ first: async () => ({ n: 301 }) }) }) } };
    assert.equal((await call('/api/chat', env, post({ messages: [{ role: 'user', content: 'hi' }] }))).status, 429);
});

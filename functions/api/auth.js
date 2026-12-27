const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });
const id = () => crypto.randomUUID();
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const unb64 = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
async function digest(value) { return b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))); }
async function passwordHash(password, salt = b64(crypto.getRandomValues(new Uint8Array(16)))) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unb64(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return { salt, hash: b64(bits) };
}
function setCookie(value, age) { return `ks_session=${value}; Max-Age=${age}; Path=/; HttpOnly; SameSite=Lax; Secure`; }
function token(request) { return request.headers.get('cookie')?.match(/(?:^|; )ks_session=([^;]+)/)?.[1] || ''; }
export async function userFor(request, env) {
  const raw = token(request); if (!raw) return null;
  return env.DB.prepare('SELECT u.id,u.email,u.full_name,s.id session_id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?').bind(await digest(raw), new Date().toISOString()).first();
}
export async function onRequestAuth({ request, env }) {
  if (!env.DB) return json({ error: 'Authentication database is not configured.' }, 503);
  const action = new URL(request.url).pathname.split('/').pop();
  if (request.method === 'GET' && action === 'me') { const u = await userFor(request, env); return json({ user: u && { id: u.id, email: u.email, full_name: u.full_name } }); }
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (action === 'logout') { const u = await userFor(request, env); if (u) await env.DB.prepare('DELETE FROM sessions WHERE id=?').bind(u.session_id).run(); return json({ ok: true }, 200, { 'set-cookie': setCookie('', 0) }); }
  let body; try { body = await request.json(); } catch { return json({ error: 'Invalid JSON.' }, 400); }
  const email = String(body.email || '').trim().toLowerCase(), password = String(body.password || ''), fullName = String(body.fullName || '').trim().slice(0, 80);
  if (!/^\S+@\S+\.\S+$/.test(email)) return json({ error: 'Enter a valid email address.' }, 400);
  if (password.length < 8 || password.length > 128) return json({ error: 'Password must be between 8 and 128 characters.' }, 400);
  let u, recoveryCode;
  const newCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
  const saveCode = async userId => { recoveryCode = newCode(); await env.DB.prepare('INSERT OR REPLACE INTO recovery_codes VALUES (?,?)').bind(userId, await digest(recoveryCode)).run(); };
  if (action === 'delete') {
    const me = await userFor(request, env);
    const row = me && await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(me.id).first();
    if (!row || row.email !== email || (await passwordHash(password, row.password_salt)).hash !== row.password_hash) return json({ error: 'Password is incorrect.' }, 401);
    await env.DB.batch(['DELETE FROM user_data WHERE user_id=?', 'DELETE FROM sessions WHERE user_id=?', 'DELETE FROM recovery_codes WHERE user_id=?', 'DELETE FROM users WHERE id=?'].map(q => env.DB.prepare(q).bind(row.id)));
    return json({ ok: true }, 200, { 'set-cookie': setCookie('', 0) });
  }
  if (action === 'reset') {
    const code = String(body.code || '').trim().toLowerCase();
    u = await env.DB.prepare('SELECT u.id,u.email,u.full_name,r.code_hash FROM users u JOIN recovery_codes r ON r.user_id=u.id WHERE u.email=?').bind(email).first();
    if (!u || u.code_hash !== await digest(code)) return json({ error: 'Email or recovery code is incorrect.' }, 401);
    const p = await passwordHash(password);
    await env.DB.batch([env.DB.prepare('UPDATE users SET password_hash=?, password_salt=?, updated_at=? WHERE id=?').bind(p.hash, p.salt, new Date().toISOString(), u.id), env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(u.id)]);
    await saveCode(u.id);
  }
  else if (action === 'signup') { if (!fullName) return json({ error: 'Name is required.' }, 400); const p = await passwordHash(password); u = { id: id(), email, full_name: fullName, ...p }; try { await env.DB.prepare('INSERT INTO users VALUES (?,?,?,?,?,?,?)').bind(u.id,email,fullName,p.hash,p.salt,new Date().toISOString(),new Date().toISOString()).run(); } catch (e) { if (!String(e).includes('UNIQUE')) throw e; return json({ error: 'An account with that email already exists.' }, 409); } await saveCode(u.id); }
  else if (action === 'login') { u = await env.DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first(); if (!u || (await passwordHash(password,u.password_salt)).hash !== u.password_hash) return json({ error: 'Email or password is incorrect.' }, 401); }
  else return json({ error: 'Unknown authentication action.' }, 404);
  const raw = b64(crypto.getRandomValues(new Uint8Array(32))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
  await env.DB.prepare('INSERT INTO sessions VALUES (?,?,?,?,?)').bind(id(),u.id,await digest(raw),new Date(Date.now()+2592000000).toISOString(),new Date().toISOString()).run();
  return json({ user: { id:u.id, email:u.email, full_name:u.full_name }, recoveryCode }, 200, { 'set-cookie': setCookie(raw,2592000) });
}

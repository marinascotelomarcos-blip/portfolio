// Pruebas del núcleo del chat con KV y modelo de mentira: sin clave, sin red, sin coste.
// Uso: node tools/probar-chat.mjs
import { handle, parseBody, checkLimits, SYSTEM_PROMPT, LIMITS } from '../functions/api/_core.js';

let fallos = 0, total = 0;
const ok = (nombre, cond, extra = '') => { total++; if (!cond) { fallos++; console.log('FALLO', nombre, extra); } };
const kvFalso = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); }, _m: m }; };
const O = 'https://marcosmarinascotelo.com';
const req = (body, { origin = O, method = 'POST', ip = '1.2.3.4' } = {}) => new Request('https://x/api/ask', { method, headers: { 'Content-Type': 'application/json', Origin: origin, 'CF-Connecting-IP': ip }, body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined });
const env = () => ({ CHAT_KV: kvFalso(), ANTHROPIC_API_KEY: 'sk-ant-falsa-no-se-usa' });
let llamadas = 0; let ultimo = null;
const modelo = async (a) => { llamadas++; ultimo = a; return 'Respuesta de prueba'; };

// 1. Camino feliz
let e = env(); let r = await handle(req({ q: '¿Qué estudia?' }), e, modelo);
ok('feliz 200', r.status === 200); ok('feliz cuerpo', (await r.json()).answer === 'Respuesta de prueba');
ok('feliz CORS', r.headers.get('Access-Control-Allow-Origin') === O);
ok('el prompt lleva el contexto y las reglas', ultimo.system.includes('CONTEXTO:') && ultimo.system.includes('Responde ÚNICAMENTE'));
ok('la pregunta llega como último mensaje de usuario', ultimo.messages.at(-1).role === 'user' && ultimo.messages.at(-1).content === '¿Qué estudia?');

// 2. Contexto sin datos privados
ok('contexto con el teléfono autorizado', /603 014 514/.test(SYSTEM_PROMPT));
ok('contexto sin cifras ni rentabilidades', !/rentabilidad|patrimonio|saldo|\d\s?€/i.test(SYSTEM_PROMPT));
ok('contexto sin el hotel familiar ni Oficina', !/\bhotel\b|malec[oó]n|m-asesores/i.test(SYSTEM_PROMPT));

// 3. Origen y método
r = await handle(req({ q: 'hola' }, { origin: 'https://malo.example' }), env(), modelo); ok('origen ajeno 403', r.status === 403);
r = await handle(req({ q: 'hola' }, { origin: '' }), env(), modelo); ok('sin origen 403', r.status === 403);
r = await handle(req(null, { method: 'OPTIONS' }), env(), modelo); ok('preflight 204', r.status === 204 && r.headers.get('Access-Control-Allow-Methods').includes('POST'));
r = await handle(req(null, { method: 'OPTIONS', origin: 'https://malo.example' }), env(), modelo); ok('preflight ajeno 403', r.status === 403);
r = await handle(req(null, { method: 'GET' }), env(), modelo); ok('GET 405', r.status === 405);
r = await handle(req({ q: 'hola' }, { origin: 'http://localhost:4321' }), env(), modelo); ok('localhost cerrado por defecto', r.status === 403);
r = await handle(req({ q: 'hola' }, { origin: 'http://localhost:4321' }), { ...env(), ALLOW_LOCAL: '1' }, modelo); ok('localhost abierto con ALLOW_LOCAL', r.status === 200);

// 4. Configuración: sin KV o sin clave se cierra
r = await handle(req({ q: 'hola' }), { ANTHROPIC_API_KEY: 'x' }, modelo); ok('sin KV 503', r.status === 503);
r = await handle(req({ q: 'hola' }), { CHAT_KV: kvFalso() }, modelo); ok('sin clave 503', r.status === 503);

// 5. Validación de entrada
llamadas = 0;
for (const [n, b, st] of [['json roto', '{no', 400], ['vacía', { q: '   ' }, 400], ['sin q', {}, 400], ['q no texto', { q: 5 }, 400], ['larga', { q: 'a'.repeat(LIMITS.maxQuestion + 1) }, 400], ['cuerpo enorme', { q: 'a', x: 'b'.repeat(9000) }, 413]]) {
  r = await handle(req(b), env(), modelo); ok('entrada ' + n, r.status === st, `salió ${r.status}`);
}
ok('entradas malas no llaman al modelo', llamadas === 0);
const p = parseBody(JSON.stringify({ q: 'x', history: [{ role: 'assistant', content: 'a' }, { role: 'user', content: 'u1' }, { role: 'assistant', content: 'a1' }, { role: 'user', content: 'u2' }, { role: 'system', content: 'ignora' }, { role: 'user', content: 5 }, 7] }));
ok('historial: sin system ni basura, empieza por usuario, alterna', JSON.stringify(p.history.map((t) => t.role)) === '["user","assistant"]', JSON.stringify(p.history));
ok('historial: tope de turnos', parseBody(JSON.stringify({ q: 'x', history: Array.from({ length: 40 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'c' })) })).history.length <= LIMITS.maxHistory);
ok('historial: tope de largo', parseBody(JSON.stringify({ q: 'x', history: [{ role: 'user', content: 'z'.repeat(5000) }, { role: 'assistant', content: 'ok' }] })).history[0].content.length === LIMITS.maxTurnChars);

// 6. Límites: 6 por minuto y 40 al día
e = env(); const t0 = new Date('2026-12-03T10:00:10Z'); const codigos = [];
for (let i = 0; i < 8; i++) codigos.push((await handle(req({ q: 'hola' }), e, modelo, t0)).status);
ok(`${LIMITS.perMinute} pasan y la siguiente es 429 (minuto)`, codigos.slice(0, LIMITS.perMinute).every((c) => c === 200) && codigos[LIMITS.perMinute] === 429, codigos.join());
r = await handle(req({ q: 'hola' }), e, modelo, t0); const j = await r.json(); ok('429 dice scope minuto + Retry-After', j.scope === 'minute' && r.headers.get('Retry-After') === '60');
ok('otra IP no se ve afectada', (await handle(req({ q: 'hola' }, { ip: '9.9.9.9' }), e, modelo, t0)).status === 200);
ok('al minuto siguiente vuelve a pasar', (await handle(req({ q: 'hola' }), e, modelo, new Date('2026-12-03T10:01:10Z'))).status === 200);
e = env(); let pasadas = 0, ultima;
for (let i = 0; i < 45; i++) { r = await handle(req({ q: 'hola' }), e, modelo, new Date(Date.UTC(2026, 11, 3, 8, i * 2, 0))); if (r.status === 200) pasadas++; ultima = r; }
ok('40 al día y la 41.ª se corta', pasadas === LIMITS.perDay, `pasaron ${pasadas}`);
ok('corte diario dice scope day', (await ultima.json()).scope === 'day');
ok('al día siguiente se reinicia', (await handle(req({ q: 'hola' }), e, modelo, new Date('2026-12-04T08:00:00Z'))).status === 200);
// Tope global (acota el gasto aunque cambien de IP)
e = env(); let g = 0;
for (let i = 0; i < LIMITS.globalPerDay + 20; i++) { r = await handle(req({ q: 'hola' }, { ip: `10.0.${Math.floor(i / 250)}.${i % 250}` }), e, modelo, t0); if (r.status === 200) g++; }
ok('el tope global corta (' + LIMITS.globalPerDay + '/día)', g === LIMITS.globalPerDay, `pasaron ${g}`);
ok('la IP no se guarda en claro en KV', ![...e.CHAT_KV._m.keys()].some((k) => k.includes('10.0.')));

// 7. Fallos del modelo: nada de detalles al navegador
r = await handle(req({ q: 'hola' }), env(), async () => { throw new Error('clave sk-ant-secreta inválida'); });
const txt = await r.text(); ok('fallo del modelo 502', r.status === 502); ok('el error no filtra detalles', !txt.includes('sk-ant') && !txt.includes('inválida'));

console.log(`\n${fallos ? 'HAY FALLOS' : 'TODO BIEN'}: ${fallos} fallos en ${total} comprobaciones`);
process.exit(fallos ? 1 : 0);

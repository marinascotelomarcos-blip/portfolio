// Pages Function: POST /api/ask. Aquí solo se conecta el modelo; las reglas viven en _core.js.
// El modelo se elige con la variable CHAT_MODEL (por defecto el más barato, claude-haiku-5-5). La clave: `wrangler pages secret put ANTHROPIC_API_KEY`.
import { handle } from './_core.js';

export const onRequest = async ({ request, env }) => {
  const callModel = async ({ system, messages }) => {
    // Llamada directa a la API (sin SDK: así no hay dependencias que empaquetar en Cloudflare)
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        model: env.CHAT_MODEL || 'claude-haiku-5-5',
        max_tokens: 500,
        system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
        output_config: { effort: 'low' }, // preguntas cortas sobre un texto corto: no hace falta pensar mucho
        messages,
      }),
    });
    if (!r.ok) throw new Error('api ' + r.status);
    const res = await r.json();
    if (res.stop_reason === 'refusal') throw new Error('refusal');
    const text = (res.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
    if (!text) throw new Error('empty');
    return text;
  };
  return handle(request, env, callModel);
};

// Worker сайту «Інженерний профіль».
// Статичні сторінки віддає ASSETS, а POST /api/chat — чат-бот на Workers AI.
// Бот відповідає лише з бази знань у worker/kb.js (відкриті матеріали проєкту).

import { RULES } from "./kb.js";

const CONTACT = "inzhenernyi@sami.education";
const DEFAULT_MODELS = ["@cf/zai-org/glm-4.7-flash", "@cf/meta/llama-4-scout-17b-16e-instruct"];
const MAX_TURNS = 7;        // останнє питання + до 6 попередніх реплік
const MAX_CHARS = 600;      // довжина однієї репліки
const MAX_BODY = 12000;     // байтів у запиті
const MAX_OUTPUT = 1800;    // токенів у відповіді

const MSG = {
  busy: "Забагато запитів. Спробуйте за хвилину.",
  quota: "Помічник на сьогодні вичерпав безкоштовний ліміт. Спробуйте завтра або напишіть команді проєкту: " + CONTACT,
  fail: "Не вдалося отримати відповідь. Спробуйте ще раз або напишіть команді проєкту: " + CONTACT,
  bad: "Запит не вдалося прочитати. Оновіть сторінку й спробуйте ще раз.",
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") return handleChat(request, env, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

export async function handleChat(request, env, url) {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, { Allow: "POST" });

  // Лише запити з самого сайту.
  const origin = request.headers.get("Origin");
  if (!origin || safeHost(origin) !== url.host) return json({ error: "forbidden" }, 403);

  // Обмеження частоти за IP.
  if (env.CHAT_LIMIT) {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    try {
      const { success } = await env.CHAT_LIMIT.limit({ key: ip });
      if (!success) return json({ error: "rate_limited", message: MSG.busy }, 429);
    } catch (e) { /* якщо ліміт недоступний, не блокуємо відвідувача */ }
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: "too_large", message: MSG.bad }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "bad_request", message: MSG.bad }, 400); }
  const messages = cleanMessages(body && body.messages);
  if (!messages) return json({ error: "bad_request", message: MSG.bad }, 400);

  const models = (env.MODEL ? [env.MODEL] : []).concat(DEFAULT_MODELS)
    .filter((m, i, a) => m && a.indexOf(m) === i);

  let quota = false;
  for (const model of models) {
    try {
      const out = await env.AI.run(model, {
        messages: [{ role: "system", content: RULES }, ...messages],
        max_completion_tokens: MAX_OUTPUT,
      });
      const answer = extractText(out);
      if (answer) return json({ answer, model });
    } catch (e) {
      const text = String((e && e.message) || e);
      if (/3036|daily free allocation|neurons/i.test(text)) { quota = true; break; }
      console.log("chat model error", model, text.slice(0, 300));
    }
  }
  return quota
    ? json({ error: "quota", message: MSG.quota }, 503)
    : json({ error: "upstream", message: MSG.fail }, 502);
}

// Перевіряє й обрізає історію: лише user/assistant, рядки, остання репліка від відвідувача.
export function cleanMessages(input) {
  if (!Array.isArray(input) || !input.length) return null;
  const out = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    const content = m.content.trim().slice(0, m.role === "user" ? MAX_CHARS : MAX_CHARS * 3);
    if (!content) return null;
    out.push({ role: m.role, content });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

// Різні моделі Workers AI повертають текст у різних полях.
export function extractText(out) {
  if (!out) return "";
  let t = "";
  if (typeof out === "string") t = out;
  else if (out.choices && out.choices[0]) {
    const c = out.choices[0];
    t = (c.message && c.message.content) || c.text || "";
  } else if (typeof out.response === "string") t = out.response;
  else if (out.result && typeof out.result.response === "string") t = out.result.response;
  if (Array.isArray(t)) t = t.map((p) => (p && p.text) || "").join("");
  t = String(t || "");
  t = t.replace(/<think>[\s\S]*?<\/think>/gi, "");
  t = t.replace(/^[\s\S]*<\/think>/i, ""); // якщо відкриваючий тег обрізано
  t = t.replace(/\*\*/g, "").replace(/^#+\s*/gm, "");
  return t.trim();
}

function safeHost(origin) {
  try { return new URL(origin).host; } catch { return ""; }
}

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });
}

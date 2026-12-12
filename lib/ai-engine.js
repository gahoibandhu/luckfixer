// lib/ai-engine.js
// Multi-Model Fallback Chain:
// 1. Gemini 2.0 Flash Lite (Google)
// 2. SambaNova (Meta-Llama-3.3-70B — very fast, generous limits)
// 3. OpenRouter (multiple free models)
// 4. HuggingFace (open-weight models)
// 5. Groq (llama-3.3-70b — fallback)
// 6. Graceful degrade (Hindi fallback message)

import { geminiChatReply as _geminiChatReply, isGeminiModelGone } from './gemini-chat';
import { logAiUsage, estimateTokens } from './ai-usage-log';
import { BRAND } from './brand';
import { getDynamicProviders, callOpenAICompatible, reportProviderResult } from './ai-providers';

// ── Language detection ────────────────────────────────────────
// This app is Hindi-first (Hindi/Hinglish audience, <html lang="hi">,
// site copy entirely in Hindi) — English should only be used when there's
// real evidence the user is writing in English, not as a silent default.
// The old version defaulted to 'en' whenever a message didn't match its
// (small, incomplete) Hinglish keyword list — so short/common Hinglish
// messages like "job milegi?", "shaadi kab hogi", "paisa aayega kya"
// (none of which contain a listed keyword) silently got English replies,
// which is exactly the bug reported: "default Hindi mein response nahi
// aata". Fixed by flipping the default to Hinglish, and only returning
// 'en' when the message actually looks like English (matches common
// English function words AND has no Hindi/Hinglish signal at all).
export function detectLanguage(text) {
  if (/[\u0900-\u097F]/.test(text)) return 'hi';

  const hinglishHit = /\b(kya|hai|hain|nahi|nahin|aap|aapki|aapka|mera|meri|mere|mujhe|hum|humein|yeh|ye|woh|wo|kaisa|kaisi|kaise|kyun|kyu|kab|kahan|kaha|kitna|kitne|kitni|kaun|kaunsa|kundli|dasha|upay|graha|nakshatra|rashi|bhai|bhaiya|didi|bol|bolo|kar|karo|karna|de|do|dena|le|lo|jo|ko|se|pe|par|shaadi|vivah|job|naukri|paisa|career|business|ghar|pyaar|pyar|beta|beti|bachche|bachcha|acha|accha|theek|thik|matlab|samjho|samajh|batao|bata)\b/i.test(text);
  if (hinglishHit) return 'hinglish';

  const englishHit = /\b(the|what|how|when|will|would|could|should|please|thanks|thank you|my|your|is|are|am|can you|tell me|about|marriage|career|money|future)\b/i.test(text);
  if (englishHit && !hinglishHit) return 'en';

  // Ambiguous / no strong signal either way — default to Hinglish, not
  // English, since that's this app's actual primary audience.
  return 'hinglish';
}

// ── Per-provider timeout guard ─────────────────────────────────
// Without this, one slow/hung provider (e.g. Gemini silently hanging on
// a bad/deprecated model call) can consume the ENTIRE serverless
// function's maxDuration budget (30s for chat, see vercel.json) before
// it even throws — leaving zero time for the fallback chain to try the
// remaining 4 providers, so Vercel hard-kills the whole function and the
// browser gets a raw non-JSON error page instead of a graceful fallback
// reply. Each provider now gets its own short timeout so a bad one fails
// fast and the chain actually gets to move on, instead of failing silently.
// Per-provider, not one flat number — a flat 6000ms (the old value) was
// wrong for both ends of the chain: Gemini 3.7 is a "thinking" model
// (default medium reasoning) that routinely needs more than 6s for a
// plain chat reply, so it was timing out on EVERY request; OpenRouter's
// and HuggingFace's free-tier routing is also frequently slower than
// 6s. Gemini gets more time because it's the primary/highest-quality
// provider and (with thinkingLevel forced to 'low' below, see
// callGemini) usually finishes well under its budget anyway. Worst case
// now: 10+5+5+9+9 = 38s, paired with vercel.json's maxDuration bumped to
// 60s for this route, leaving a real buffer for the DB-save + usage-
// recording code that runs after the AI call returns.
// Gemini (the primary) gets 25s by default for chat: the prompt is large (system rules + chart blocks) and the fallbacks are weaker or out of
// credits, so a slow Gemini answer is far better than a fast fallback message. Override in Vercel with GEMINI_CHAT_TIMEOUT_MS.
const PROVIDER_TIMEOUTS = {
  Gemini: Number(process.env.GEMINI_CHAT_TIMEOUT_MS) || 25000,
  Groq: 5000,
  SambaNova: 5000,
  OpenRouter: 9000,
  HuggingFace: 9000,
};

// getLuckfixerResponse's kundli-analysis prompt is much larger than the
// plain chat prompt (full factSheet + numerology + jaimini + remedyPlan,
// see kundli-analysis-prompt.js), so free-tier fallback models genuinely
// take longer to read and answer it — the same 9s chat budget was
// clipping OpenRouter/HuggingFace before they finished. The routes that
// call getLuckfixerResponse (app/api/kundli, migrate-life-domains) both
// carry a 60s+ maxDuration budget (see vercel.json), so there's real
// headroom to give these two more time here without touching the tight
// chat-route timeouts above. Gemini/Groq/SambaNova are fast enough
// already that they don't need the extra room.
const ANALYSIS_PROVIDER_TIMEOUTS = {
  ...PROVIDER_TIMEOUTS,
  // Gemini can now internally retry once on a transient 503 (see
  // callGemini) — worst case is roughly 2× a normal attempt plus the
  // backoff pause, so this needs more room than the single-shot chat
  // budget above or the retry itself gets cut off by withTimeout before
  // it can help.
  Gemini: 18000,
  // annual_timeline's output (one narrative per transit period) can run
  // longer than the general chat/core budget accounts for — Groq is
  // normally fast per-token, but generating a multi-period JSON array
  // was seen taking past the 5s chat budget here specifically.
  Groq: 10000,
  OpenRouter: 20000,
  HuggingFace: 20000,
};

// Rough token estimate: ~4 chars/token for Latin text, ~1.6 for Devanagari. Used only to avoid sending a prompt to a provider that will refuse it.
export function estimatePromptTokens(text) {
  const t = String(text || '');
  const dev = (t.match(/[\u0900-\u097F]/g) || []).length;
  return Math.ceil((t.length - dev) / 4 + dev / 1.6);
}
// Groq's on-demand tier caps a request (prompt + max_tokens) at ~8000 tokens/minute for gpt-oss-120b; bigger prompts get HTTP 413.
const GROQ_MAX_PROMPT_TOKENS = Number(process.env.GROQ_MAX_PROMPT_TOKENS) || 5500;

function withTimeout(promiseFactory, ms, label) {
  const controller = new AbortController();
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      controller.abort();
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
  });
  return Promise.race([promiseFactory(controller.signal), timeout]);
}

// ── 1. Gemini 2.0 Flash Lite (Google) ─────────────────────────
// ── Gemini model ID is read from an env var with a hardcoded fallback —
// NOT hardcoded alone. Google has been retiring Gemini model IDs every
// few months in 2026 (2.0-flash-lite died June 1, 2026 with zero grace
// period past that date — the exact failure that silently pushed 100%
// of AstroBharat's real chat traffic onto weaker fallback providers for
// weeks without anyone noticing, since the code swallows the error and
// falls through). Setting GEMINI_MODEL in Vercel env vars now means a
// future Google deprecation is a 30-second env var edit, not a code
// deploy — check https://ai.google.dev/gemini-api/docs/changelog
// periodically for the current non-deprecated model name.
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';

// Second Gemini model, used when the primary answers "high demand" (503) or a rate limit (429). Different Gemini models have separate capacity
// pools, so this is the cheapest availability win — the Chat Audit showed the primary alone answering 503 on three messages in a row.
// Google lists gemini-3.5-flash-lite as a stable, current model. If your key cannot call it, the 404 is remembered for 30 minutes (lib/gemini-chat.js),
// so it costs one request, not one per message. Set GEMINI_FALLBACK_MODEL to another id, or to an empty value to switch the fallback off.
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL ?? 'gemini-3.5-flash-lite';

/** One chat reply from Gemini (retry + fallback rules live in lib/gemini-chat.js). */
function geminiChatReply(systemPrompt, prompt, signal, models = { model: GEMINI_MODEL, fallbackModel: GEMINI_FALLBACK_MODEL }) {
  return _geminiChatReply(systemPrompt, prompt, signal, models);
}

async function callGemini(systemPrompt, userMessage, jsonMode = true, signal) {
  const { GoogleGenAI } = await import('@google/genai');
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // One short retry specifically for Gemini's transient "high demand"
  // 503 — this is Google's own overload signal, not a real failure, and
  // it's the single highest-leverage fix available here: Gemini is the
  // primary provider (handles ~92% of traffic already), and every other
  // provider currently has its OWN independent, unrelated failure
  // (SambaNova: dead key, HuggingFace: exhausted monthly credits,
  // OpenRouter: partly-dead model list, Groq: JSON/timeout issues on
  // longer output) — so a Gemini 503 is currently the one failure this
  // app can actually recover from without any account-level fix. Not
  // retried for other error types (auth, bad request, etc.) since
  // those will just fail identically a second time.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: userMessage,
        config: {
          systemInstruction: systemPrompt,
          // Gemini 3.x models default to 'medium' thinking, which is
          // needless latency for a short chat reply or a JSON kundli
          // analysis — this app never needs deep multi-step reasoning here,
          // just a fast, well-formatted answer. Forcing 'low' is what keeps
          // Gemini inside its PROVIDER_TIMEOUTS.Gemini budget in practice
          // instead of timing out on every single request. ('minimal' is
          // rejected by 3.7 Flash with a validation error, so 'low' is the
          // fastest legal setting — see https://ai.google.dev/gemini-api/docs/changelog)
          thinkingConfig: { thinkingLevel: 'low' },
          ...(jsonMode ? { responseMimeType: 'application/json' } : {}),
          ...(signal ? { abortSignal: signal } : {}),
        },
      });
      const text = response.text;
      if (!text) throw new Error('Empty response from Gemini');
      return {
        content: jsonMode ? JSON.parse(text) : text,
        model: `gemini/${GEMINI_MODEL}`,
      };
    } catch (e) {
      const is503 = e.message?.includes('"code":503') || e.message?.includes('UNAVAILABLE') || e.status === 503;
      if (is503 && attempt === 0) {
        await new Promise(r => setTimeout(r, 1200));
        continue;
      }
      throw e;
    }
  }
}

// ── Groq model ID ───────────────────────────────────────────
// llama-3.3-70b-versatile was deprecated by Groq on June 17, 2026 (see
// https://console.groq.com/docs/deprecations) and now 404s on every
// call — which silently knocked Groq, the #2 link in the fallback
// chain, out of rotation entirely. openai/gpt-oss-120b is Groq's own
// recommended replacement for it.
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

// ── 2. SambaNova (OpenAI-compatible, very fast) ───────────────
async function callSambaNova(systemPrompt, userMessage, jsonMode = true, signal) {
  // All three env names are honoured — SAMBANOVA_API_KEY was previously
  // ignored, so a freshly rotated key placed there was never used.
  const keys = [
    process.env.SAMBANOVA_API_KEY,
    process.env.SAMBANOVA_API_KEY_1,
    process.env.SAMBANOVA_API_KEY_2,
  ].filter(Boolean).filter((k, i, a) => a.indexOf(k) === i);
  if (keys.length === 0) throw new Error('No SambaNova keys configured');

  // Try both keys, use whichever works
  let lastError;
  for (const key of keys) {
    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: jsonMode
            ? userMessage + '\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no backticks.'
            : userMessage },
      ];

      const res = await fetch('https://api.sambanova.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'Meta-Llama-3.3-70B-Instruct',
          messages,
          temperature: 0.4,
          max_tokens: 2000,
          stream: false,
        }),
        signal,
      });

      if (res.status === 429) { lastError = 'SambaNova rate limited'; continue; }
      if (!res.ok) { lastError = `SambaNova ${res.status}`; continue; }

      const data = await res.json();
      let text = data.choices?.[0]?.message?.content?.trim();
      if (!text) { lastError = 'Empty SambaNova response'; continue; }

      if (jsonMode) {
        text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
        return { content: JSON.parse(text), model: 'sambanova/llama-3.3-70b' };
      }
      return { content: text, model: 'sambanova/llama-3.3-70b' };
    } catch (e) {
      lastError = e.message;
    }
  }
  throw new Error('SambaNova failed: ' + lastError);
}

// ── 3. OpenRouter (multiple free models) ─────────────────────
// Model ids that are classifiers / embedders / reward models, never chat assistants.
export const NON_CHAT_MODEL = /(safety|guard|moderat|shield|reward|embed|rerank|classif)/i;
/** throws if a "reply" is really a classifier label or empty — the chain then moves on to the next provider */
export function assertUsableChatReply(res) {
  const text = typeof res?.content === 'string' ? res.content.trim() : '';
  if (NON_CHAT_MODEL.test(String(res?.model || ''))) throw new Error(`non-chat model answered (${res.model})`);
  if (/^(user|response)\s+safety\s*:/i.test(text)) throw new Error('safety-classifier output instead of a reply');
  if (text.length < 12) throw new Error('reply too short to be useful');
  return res;
}

async function callOpenRouter(systemPrompt, userMessage, jsonMode = true, signal) {
  if (!process.env.OPENROUTER_API_KEY) throw new Error('OPENROUTER_API_KEY not set');

  // NOTE on why this list starts with 'openrouter/free': OpenRouter's
  // free (:free) model catalog churns constantly — entire free tiers get
  // delisted with no notice (e.g. the whole free Meta Llama tier,
  // including the model previously hardcoded here, was pulled in the
  // week of July 27 - Aug 3, 2026). Hardcoding specific :free model IDs
  // means this fallback silently stops working the day OpenRouter
  // rotates its catalog — exactly what happened here (again — this time
  // qwen/qwen3-235b-a22b:free itself was retired and now 404s).
  // 'openrouter/free' is OpenRouter's own auto-router: it always picks
  // from whatever free models are currently live, so this provider
  // self-heals against future catalog churn instead of needing a code
  // deploy every time. The named models below are just a last-resort
  // backup in case the auto-router itself is ever unavailable —
  // periodically check openrouter.ai/models?fmt=free for what's
  // actually live if debugging, since a hardcoded id WILL rot again.
  const models = [
    'openrouter/free',
    'openrouter/free',          // the router picks a random free model each time: a second roll is cheap if the first was a non-chat model
    'meta-llama/llama-4-scout:free',
    'qwen/qwen3-8b:free',
  ];

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: jsonMode
        ? userMessage + '\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no backticks.'
        : userMessage },
  ];

  // Collect EVERY model's failure reason, not just the last one — with
  // 3 models in the list, overwriting lastError each iteration meant
  // the reported error (surfaced all the way up to the admin panel)
  // only ever showed the LAST model's failure, hiding whether
  // 'openrouter/free' itself (the important one) was failing and why.
  const attempts = [];
  for (const model of models) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': BRAND.site,
          'X-Title': 'AstroBharat',
        },
        body: JSON.stringify({ model, messages, temperature: 0.4, max_tokens: 2000 }),
        signal,
      });

      if (res.status === 429) { attempts.push(`${model}: rate-limited`); continue; }
      if (!res.ok) { attempts.push(`${model}: error ${res.status}`); continue; }

      const data = await res.json();
      let text = data.choices?.[0]?.message?.content?.trim();
      if (!text) { attempts.push(`${model}: empty response`); continue; }

      // The auto-router sometimes lands on a safety/guard classifier (e.g. nvidia nemotron-content-safety) that answers only
      // "User Safety: safe". That is not a chat reply — skip it and try the next model.
      if (NON_CHAT_MODEL.test(String(data.model || ''))) { attempts.push(`${model}: routed to non-chat model ${data.model}`); continue; }

      // When using the 'openrouter/free' auto-router, the response's own
      // `data.model` field tells us which underlying free model actually
      // answered — much more useful for the admin model-usage dashboard
      // than a generic "openrouter/free" label that hides which model
      // did the work.
      const resolvedModel = data.model
        ? data.model.split('/').pop()?.split(':')[0]
        : model.split('/')[1]?.split(':')[0];

      if (jsonMode) {
        text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
        return { content: JSON.parse(text), model: `openrouter/${resolvedModel}` };
      }
      return { content: text, model: `openrouter/${resolvedModel}` };
    } catch (e) {
      attempts.push(`${model}: ${e.message}`);
    }
  }
  throw new Error('All OpenRouter models failed — ' + attempts.join(' | '));
}

// ── 4. HuggingFace Router ────────────────────────────────────
async function callHuggingFace(systemPrompt, userMessage, jsonMode = true, signal) {
  if (!process.env.HF_TOKEN) throw new Error('HF_TOKEN not set');

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: jsonMode
        ? userMessage + '\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no backticks.'
        : userMessage },
  ];

  const res = await fetch('https://router.huggingface.co/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.HF_TOKEN}`,
    },
    body: JSON.stringify({
      model: 'meta-llama/Llama-3.1-8B-Instruct',
      messages,
      temperature: 0.4,
      max_tokens: 2000,
    }),
    signal,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`HuggingFace error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  let text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('Empty HuggingFace response');

  if (jsonMode) {
    text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
    return { content: JSON.parse(text), model: 'huggingface/llama-3.1-8b' };
  }
  return { content: text, model: 'huggingface/llama-3.1-8b' };
}

// ── 5. Groq ──────────────────────────────────────────────────
async function callGroq(systemPrompt, userMessage, jsonMode = true, signal) {
  const Groq = (await import('groq-sdk')).default;
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const completion = await groq.chat.completions.create({
    model: GROQ_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: jsonMode
          ? userMessage + '\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no backticks.'
          : userMessage },
    ],
    ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
    temperature: 0.4,
    max_tokens: 2000,
  }, signal ? { signal } : undefined);
  let text = completion.choices[0].message.content.trim();
  if (!text) throw new Error('Empty Groq response');
  if (jsonMode) {
    text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
    return { content: JSON.parse(text), model: `groq/${GROQ_MODEL}` };
  }
  return { content: text, model: `groq/${GROQ_MODEL}` };
}


// ── Merged provider chain (env built-ins + admin-managed extras) ────────
// Built-ins keep their historical order (priority 10,20,30,40,50). Admin-added
// providers slot in by their own priority number, so the admin can put a new
// key BEFORE Gemini (priority < 10) or after everything (priority > 50).
// A global deadline stops the chain before the serverless maxDuration kills
// the whole request, so adding many providers can't turn into a hard timeout.
const BUILTIN_PRIORITY = { Gemini: 10, Groq: 20, SambaNova: 30, OpenRouter: 40, HuggingFace: 50 };

async function buildChain(builtins, jsonMode, systemPrompt, prompt, defaultTimeoutMs) {
  const chain = builtins.map(b => ({ ...b, priority: BUILTIN_PRIORITY[b.name] ?? 60, dynamic: false }));
  const extras = await getDynamicProviders();
  for (const e of extras) {
    chain.push({
      name: `${e.provider}:${e.label}`,
      priority: e.priority,
      dynamic: true,
      entry: e,
      timeoutMs: defaultTimeoutMs,
      fn: (signal) => callOpenAICompatible(e, systemPrompt, prompt, jsonMode, signal),
    });
  }
  chain.sort((a, b) => a.priority - b.priority);
  return chain;
}

// ── Provider circuit breaker + hedged chain runner (chat only) ──────────
// Built-in providers had no memory of failures: if Gemini was down every chat
// still paid its full timeout before Groq even started. Now a provider that
// fails 3 times in a row is skipped for 60s (per server instance, best-effort),
// and the chain is "hedged": if the current provider hasn't answered within
// HEDGE_MS the next one is started in parallel — first good answer wins.
// A failure starts the next provider immediately, so nothing waits on a dead one.
const BREAKER = new Map(); // name -> { fails, openUntil }
const BREAKER_FAILS = 3;
const BREAKER_COOLDOWN_MS = 60000;
const CHAT_HEDGE_MS = 4000;

function breakerOpen(name) {
  const b = BREAKER.get(name);
  return !!(b && b.openUntil > Date.now());
}
function breakerTrip(name, ms) { BREAKER.set(name, { fails: 0, openUntil: Date.now() + ms }); }
function breakerReport(name, ok) {
  if (ok) { BREAKER.delete(name); return; }
  if (name === 'Gemini') return;   // a 503 is a few seconds of Google being busy; the next message may well get through, and the other providers cannot replace Gemini
  const b = BREAKER.get(name) || { fails: 0, openUntil: 0 };
  b.fails += 1;
  if (b.fails >= BREAKER_FAILS) { b.openUntil = Date.now() + BREAKER_COOLDOWN_MS; b.fails = 0; }
  BREAKER.set(name, b);
}

function runHedgedChain(chain, { deadlineMs, hedgeMs = CHAT_HEDGE_MS, tag = 'Chat', failures }) {
  const startedAt = Date.now();
  // Skip providers whose breaker is open — unless that would leave nothing to try.
  let list = chain.filter(i => !breakerOpen(i.name));
  if (list.length === 0) list = chain;
  else chain.filter(i => breakerOpen(i.name)).forEach(i => failures.push(`${i.name}: skipped - cooling down`.slice(0, 120)));

  return new Promise(resolve => {
    let next = 0, inflight = 0, done = false, hedgeTimer = null;
    const finish = (val) => { if (done) return; done = true; clearTimeout(hedgeTimer); resolve(val); };

    const launch = () => {
      if (done) return;
      while (next < list.length) {
        const item = list[next++];
        if (Date.now() - startedAt + item.timeoutMs > deadlineMs) {
          failures.push(`${item.name}: skipped - time budget`.slice(0, 120));
          continue;
        }
        inflight++;
        const t0 = Date.now();
        withTimeout(item.fn, item.timeoutMs, item.name).then(res => {
          inflight--;
          breakerReport(item.name, true);
          if (item.dynamic) reportProviderResult(item.entry.id, true);
          console.log(`[${tag}] ${item.name} OK in ${Date.now() - t0}ms`);
          finish(res);
        }).catch(e => {
          inflight--;
          breakerReport(item.name, false);
          const em = String(e.message);
          if (/\b402\b/.test(em)) breakerTrip(item.name, 6 * 3600000);                       // out of credits: won't fix itself in minutes
          else if (/\b(401|403)\b/.test(em)) breakerTrip(item.name, 10 * 60000);             // dead key: stop hammering it
          else if (item.name !== 'Gemini' && /\b404\b|no longer available/i.test(em)) breakerTrip(item.name, 10 * 60000);   // retired model id (Gemini tracks its own models)
          if (item.dynamic) reportProviderResult(item.entry.id, false, e.message);
          console.warn(`[${tag}] ${item.name} failed after ${Date.now() - t0}ms:`, e.message);
          failures.push(`${item.name}: ${e.message}`.slice(0, 120));
          if (!done) launch();            // a failure never waits — start the next one now
        });
        clearTimeout(hedgeTimer);
        hedgeTimer = setTimeout(launch, hedgeMs); // slow? start the next one in parallel
        return;
      }
      if (inflight === 0) finish(null);   // nothing left to try and nothing running
    };
    launch();
  });
}

// ── Master Fallback Orchestrator (JSON mode — kundli analysis) ─
// Public entry. `meta` = { userId, feature } is optional; when given, the call's
// (estimated) token usage is written to ai_usage_log so the admin dashboard can
// show AI spend per feature, not just for chat.
export async function getLuckfixerResponse(systemPrompt, userMessage, jsonMode = true, meta = null) {
  const result = await runLuckfixerChain(systemPrompt, userMessage, jsonMode);
  if (meta?.feature && result?.model && result.model !== 'fallback') {
    logAiUsage({
      userId: meta.userId, feature: meta.feature, model: result.model,
      tokens: estimateTokens(systemPrompt, userMessage, result.content),
    }); // fire-and-forget, never throws
  }
  return result;
}

async function runLuckfixerChain(systemPrompt, userMessage, jsonMode = true) {
  const errors = [];

  const builtins = [
    { name: 'Gemini', fn: (signal) => callGemini(systemPrompt, userMessage, jsonMode, signal) },
    { name: 'Groq', fn: (signal) => callGroq(systemPrompt, userMessage, jsonMode, signal) },
    { name: 'SambaNova', fn: (signal) => callSambaNova(systemPrompt, userMessage, jsonMode, signal) },
    { name: 'OpenRouter', fn: (signal) => callOpenRouter(systemPrompt, userMessage, jsonMode, signal) },
    { name: 'HuggingFace', fn: (signal) => callHuggingFace(systemPrompt, userMessage, jsonMode, signal) },
  ].map(b => ({ ...b, timeoutMs: ANALYSIS_PROVIDER_TIMEOUTS[b.name] }));

  const chain = await buildChain(builtins, jsonMode, systemPrompt, userMessage, 15000);
  const startedAt = Date.now();
  const DEADLINE_MS = 105000; // vercel.json gives kundli routes 120s

  for (const item of chain) {
    if (Date.now() - startedAt + item.timeoutMs > DEADLINE_MS) {
      errors.push({ model: item.name, error: 'skipped — time budget used up' });
      continue;
    }
    try {
      const res = await withTimeout(item.fn, item.timeoutMs, item.name);
      console.log(`[AI] ${item.name} ✓ (${res.model})`);
      if (item.dynamic) reportProviderResult(item.entry.id, true);
      return { ...res, fallback_used: item.name !== 'Gemini' };
    } catch (e) {
      console.warn(`[AI] ${item.name} ✗:`, e.message);
      errors.push({ model: item.name, error: e.message });
      if (item.dynamic) reportProviderResult(item.entry.id, false, e.message);
    }
  }

  console.error('[AI] All providers exhausted:', errors);
  return {
    content: {
      metric_score: 50, intensity: 'MODERATE',
      analytical_insight: 'अभी काफी ज्यादा users active हैं, इसलिए हमारे सभी AI ज्योतिषी बॉट व्यस्त हैं। कृपया कुछ देर बाद पुनः प्रयास करें।',
      vedic_analysis: { lagna_summary:'', strongest_planet:'', weakest_planet:'', dasha_hint:'' },
      lal_kitab_analysis: { key_observation:'', remedy:'गायत्री मंत्र का जाप करें', timing:'प्रातःकाल', chapter_reference:'' },
      karmic_analysis: { karmic_theme:'', life_area_focus:'', karmic_remedy:'' },
      hora_analysis: { ruling_planet_today:'', best_activity_now:'', avoid_now:'' },
      numerology_analysis: { life_path_summary:'', dominant_number:'', expression_insight:'', missing_numbers_warning:'', numerology_remedy:'' },
      remedies: { vedic:{mantra:'',gem:''}, lal_kitab:{action:'',timing:'',reference:''}, karmic_seva:{seva:'',duration:''}, numerology:{action:'',lucky_numbers:''}, color_day_direction:{color:'',day:'',direction:''} },
      actionable_seva_remedy: { target_action:'शांत मन से ध्यान करें', target_location_type:'घर में', karmic_logic:'', shastric_reference:'' },
      hora_guidance:'', key_yoga:'', dominant_planet:'',
    },
    model: 'fallback', fallback_used: true, errors,
  };
}

// ── Chat Response (text mode) ────────────────────────────────
export async function getChatResponse(systemPrompt, messages, langPref = 'auto') {
  const tStart = Date.now();
  const lastMessage = messages[messages.length - 1]?.content || '';
  const history = messages.slice(0, -1).map(m => `${m.role}: ${m.content}`).join('\n');
  const fullPrompt = history ? `${history}\n\nUser: ${lastMessage}` : lastMessage;

  // Language instruction
  const lang = langPref !== 'auto' ? langPref : detectLanguage(lastMessage);
  const langHint = lang === 'en'
    ? '\n[Respond in English]'
    : lang === 'hi'
    ? '\n[\u0939\u093f\u0902\u0926\u0940 \u092e\u0947\u0902, \u0915\u0947\u0935\u0932 \u0926\u0947\u0935\u0928\u093e\u0917\u0930\u0940 \u0932\u093f\u092a\u093f \u092e\u0947\u0902 \u091c\u0935\u093e\u092c \u0926\u0947\u0902 \u2014 \u0917\u094d\u0930\u0939\u094b\u0902, \u0930\u093e\u0936\u093f\u092f\u094b\u0902, \u092d\u093e\u0935\u094b\u0902, \u092e\u0939\u0940\u0928\u094b\u0902 \u0914\u0930 \u0924\u093e\u0930\u0940\u0916\u094b\u0902 \u0915\u0947 \u0928\u093e\u092e \u092d\u0940 \u0926\u0947\u0935\u0928\u093e\u0917\u0930\u0940 \u092e\u0947\u0902; \u0930\u094b\u092e\u0928 \u0932\u093f\u092a\u093f \u0928 \u092e\u093f\u0932\u093e\u090f\u0901]'
    : '\n[Hinglish mein jawab dein \u2014 natural Hindi-English mix, poora Roman lipi mein. Graho, rashiyon, bhavon aur mahino ke naam bhi Roman mein likhein; Devanagari bilkul mat milayein]';

  const prompt = fullPrompt + langHint;

  const promptTokens = estimatePromptTokens(systemPrompt) + estimatePromptTokens(prompt);
  console.log(`[Chat] prompt ~${promptTokens} tokens (system ${systemPrompt.length} chars)`);

  const chatBuiltins = [
    { name: 'Gemini', fn: (signal) => geminiChatReply(systemPrompt, prompt, signal) },
    // Groq's request limit is smaller than this prompt: leave it out instead of letting it "fail" (that also fed its circuit breaker, so a
    // later short prompt could find Groq wrongly marked as cooling down). The reason is still written to the Chat Audit below.
    ...(promptTokens <= GROQ_MAX_PROMPT_TOKENS ? [{ name: 'Groq', fn: (signal) => callGroq(systemPrompt, prompt, false, signal) }] : []),
    { name: 'SambaNova', fn: (signal) => callSambaNova(systemPrompt, prompt, false, signal) },
    { name: 'OpenRouter', fn: (signal) => callOpenRouter(systemPrompt, prompt, false, signal) },
    { name: 'HuggingFace', fn: (signal) => callHuggingFace(systemPrompt, prompt, false, signal) },
  ].map(b => ({ ...b, timeoutMs: PROVIDER_TIMEOUTS[b.name] }));

  const chatChain = (await buildChain(chatBuiltins, false, systemPrompt, prompt, 8000)).map(it => ({ ...it, fn: async (signal) => assertUsableChatReply(await it.fn(signal)) }));
  const CHAT_DEADLINE_MS = 48000; // chat route maxDuration is 60s; leave room for DB save

  // Every failure reason is collected and returned so the caller can store it
  // on the message row (visible in Chat Audit) — no hunting through Vercel logs.
  const failures = [];
  if (promptTokens > GROQ_MAX_PROMPT_TOKENS) failures.push(`Groq: skipped - prompt too large (~${promptTokens}tok, limit ~${GROQ_MAX_PROMPT_TOKENS})`);
  let winner = await runHedgedChain(chatChain, { deadlineMs: CHAT_DEADLINE_MS, tag: 'Chat', failures });

  // Last try. Every provider has had its turn (typically 10+ seconds), and Gemini's "high demand" spikes usually pass within that time.
  // Ask it once more — the other model first, since the primary is the one that was just overloaded — if there is time left in the request.
  if (!winner && process.env.GEMINI_API_KEY && CHAT_DEADLINE_MS - (Date.now() - tStart) > 20000) {
    try {
      await new Promise(r => setTimeout(r, 2000));
      const useFallbackFirst = GEMINI_FALLBACK_MODEL && !isGeminiModelGone(GEMINI_FALLBACK_MODEL);
      const again = await withTimeout((signal) => geminiChatReply(systemPrompt, prompt, signal, useFallbackFirst ? { model: GEMINI_FALLBACK_MODEL, fallbackModel: GEMINI_MODEL } : { model: GEMINI_MODEL, fallbackModel: '' }), 15000, 'Gemini');
      winner = assertUsableChatReply(again);
      console.log(`[Chat] Gemini answered on the last try (${winner.model})`);
    } catch (e) {
      failures.push(`Gemini (last try): ${e.message}`.slice(0, 120));
    }
  }
  if (winner) return winner;

  return {
    content: lang === 'en'
      ? "We're seeing heavy traffic right now — all our bots are busy. Please try again in a little while."
      : 'अभी बहुत ज्यादा users active हैं, इसलिए हमारे सभी बॉट व्यस्त हैं। कृपया कुछ देर बाद फिर से कोशिश करें।',
    model: 'fallback',
    fallback_used: true,
    failureDetail: `prompt~${promptTokens}tok | ` + failures.join(' | '),
  };
}

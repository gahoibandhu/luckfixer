# LuckFixer2 — Changelog

## Redevelopment v20.1 → v20.8 (Dec 2026) — naya structure, ek hi shell, Global Search, Prashna Kundli
Ek header/footer/bottom-bar (lib/nav.js se), 5 mega-menu, header search (/search-index.json), AstroBharat wordmark, naye URLs (/ai-astrologer, /kundli/…, /dashboard, /chalisa) purane URLs ke 308 redirects ke saath,
login ke baad wapas wahi page, Rahu Kaal / Choghadiya / Muhurat, Dasha / Gochar, Hanuman Prashnavali, Prashna Kundli (migration_031_prashna.sql chalani hai), Dashboard v2, 404 page, accessibility pass.
v20.8: Mera Khata (overview + Settings + data download), Vrat Katha Sangrah (51 kathas, owner's text), purane pages ki safai.
v20.6: Prashna follow-ups, poore breadcrumbs, Gita ke har shlok ka page, rashi gochar pages, Ram Shalaka shell mein.
Detail: docs/V20.1-NOTES.md, V20.2-NOTES.md, V20.2.1-NOTES.md, V20.5-NOTES.md, V20.6-NOTES.md. Purane notes: docs/archive/.

## Session: mantra-stotra folder fix + share bar (Dec 6, 2026) — v19.14

app/mantra-stotra/[[...path]] (git par error deta tha) ki jagah saade [kind]/[group]/[slug] folders; URL wahi. Aarti, chalisa, mantra, stotra pages par ShareBar
(WhatsApp, Telegram, Facebook, X, share, copy text/link) aur har page ka apna share-preview (og:title/description/url/image). Detail: V19.14-NOTES.md.

## Session: Library + manglik faisle + milan chat save (Dec 5, 2026) — v19.13

1) devotional_library/tree.json: sirf owner ke diye text publish (49 mantra-stotra pages + 6 aarti); Claude ke likhe 53 aur 15 vrat katha data me hain par online nahi (DEVOTIONAL-REVIEW-LOG.md).
2) Manglik: 2nd bhaav = partial, Guru = naam wala flag "गुरु दृष्टि से नियंत्रित", marriage score me koi banaya hua number nahi.
3) Milan chat ab save hoti hai (migration_029_milan_chat.sql chalani hai; table na ho to bhi chat chalti hai). Gayatri aakhri chalisa live. Detail: V19.13-NOTES.md.

## Session: Chalisa batch 4 — baaki chalisa (Dec 3, 2026) — v19.12

Owner ke bheje text se 7 chalisa live: Surya, Krishna, Lakshmi, Radha, Navgrah, Santoshi Mata, Kuber (ab /aarti/… par 30 pages). Har ek chhape sanskaran/Drikpanchang se milaya
(Surya 40/40 barabar; Santoshi, Kuber, Krishna ke chhape verse-number theek usi jodi par). Gayatri abhi pending (bheja hua text chhota 19-chaupai sanskaran hai, chhape me 40). Detail: CHALISA-REVIEW-LOG.md.

## Session: Final pre-deploy touches (Dec 3, 2026) — v19.11

Email sender default ab notifications@astrobharat.in (Resend me domain update ho chuka); BRAND.contactEmail ab env NEXT_PUBLIC_CONTACT_EMAIL se (pehle khaali tha). Build output me "jaigahoi" 0. Detail: V19.9-NOTES.md.

## Session: Purana domain hataane ke baad SEO clean-up (Dec 2, 2026) — v19.10

Share text me BRAND.host purana domain deta tha (ab www.astrobharat.in); har page ka og:url home tha (hataya); sitemap me 3 duplicate URL aur sab par ek hi lastmod tha
(ab 266 unique, lastmod sirf 17 daily pages par); home par Organization + WebSite JSON-LD; email CTA regex purane URL se bandha tha (theek); email sender ab env NOTIFICATIONS_FROM se badal sakta hai (default wahi);
AI referer header aur README site ke address se. Deploy se pehle Supabase Auth URL, Google OAuth origin, email sender ki list V19.9-NOTES.md me.

## Session: Canonical / domain consistency (Dec 2, 2026) — v19.9

Live site (www.astrobharat.in) ka canonical aur og:image purane domain luckfixer.jaigahoi.in ka nikla: NEXT_PUBLIC_SITE_URL set nahi tha aur code ka default wahi purana domain tha.
Default ab https://www.astrobharat.in (astrobharat.in Vercel par www par 308 redirect hota hai). Root layout ka site-wide canonical hataya (har bina-canonical page home ka canonical le leta tha),
/login ko apna canonical, e-mail links BRAND se. Vercel me NEXT_PUBLIC_SITE_URL=https://www.astrobharat.in set karna baaki. Detail: V19.9-NOTES.md.

## Session: Chalisa batch 3 — baaki chalisa (Dec 1, 2026) — v19.5

Chalisa.txt ke baaki sections: Vishnu-wale section me 5 chalisa nikle (Vishnu, Ganga, Tulsi, Vishwakarma, Narmada); 9 chalisa live (Vishnu, Ganga, Tulsi, Vishwakarma, Narmada, Sheetala, Ram, Bhairav, Kali) — har ek chhape sanskaran se milaya.
Ab /aarti/… par kul 23 pages. 7 chalisa (Gayatri, Krishna, Lakshmi, Santoshi, Surya, Radha, Navgrah) rok kar (Surya adhoora; Radha aur Navgrah ka file-paath paramparik chalisa nahi, naya likha hua) `lib/chalisa-pending.js` me (site par nahi): file ka text chhape sanskaran se chhota/badla hua nikla. Kuber me sirf 3 mantra the.
Page: "मुख्य भाव"/"पाठ के लाभ" ab alag-alag optional. Sheetala ka "लाभ" (health dawa) roka gaya. Detail: CHALISA-REVIEW-LOG.md.

## Session: Chalisa batch 2 (Dec 1, 2026) — v19.4

Chalisa.txt (owner's collection) se 5 chalisa jude: Shani, Khatu Shyam, Durga, Ganesh, Saraswati (ab 14 pages /aarti/…; search aur sitemap me apne-aap).
Text file se akshar-ba-akshar import (round-trip test), chhape sanskaran se milaan CHALISA-REVIEW-LOG.md me.
Page: "मुख्य भाव" aur "पाठ के लाभ (श्रद्धा और मान्यता के अनुसार)" ka naya hissa (`about` field); chalisa pages se "आरती कैसे करें" hata diya (sirf aarti pages par).
Hanuman aur Shiv chalisa ka text nahi badla.

## Session: Kundli Milan me chat (Nov 30, 2026) — v19.3

### Maang
Milan me do kundli par chat/charcha nahi hoti thi; button sirf ek kundli ke /chat par le jaata tha.

### Kya kiya
Milan result ke andar `MilanChat` (components/MilanChat.jsx) + `/api/milan/chat` + `lib/milan-chat.js`. Dono kundlis aur milan ka nateeja
server par ownership check ke baad AI ko jaata hai; wahi AI chain aur wahi daily free-chat limit. Baatcheet save nahi hoti.
vercel.json me route ke liye maxDuration 60. Jaanch: route 22 checks, asli browser me UI, build pass; asli AI quality abhi nahi jaanchi.
Details: V19.3-NOTES.md.

## Session: Kundli/Manglik fix + nayi branding (Nov 30, 2026) — v19.1 / v19.2

### Bug 1 — kundli ka lagna ulta (v19.1)
`lib/astro-facts.js` ke local fallback (astronomy-engine) me lagna ka formula 180° ulta tha. Swiss service slow/band hone par
(public pages par sirf 3 sec ka intezaar) lagna ulta sign aata tha -> bhaav, mangal ka ghar, manglik sab galat.
Fix: `calcAscendantTropical` + Lahiri ayanamsa base 23.857. Swiss se 300 kundli par: lagna galat 300 -> 0, manglik ulta 107 -> 0.

### Bug 2 — manglik parihar kahin sahi nahi tha (v19.2)
6 jagah alag niyam; swarashi/uchch parihar kabhi chalta nahi tha. Ab `lib/manglik.js` (naya) — status none/full/reduced/cancelled,
parihar: swarashi/uchch, guru/chandra ki yuti, guru ki drishti, budh/shani/shukra yuti (do chahiye), bhaav-rashi apvaad. Rahu yuti parihar nahi (Angarak).
Lagaya: yogas.js, kundli-milan.js ('mild' status), astro-facts.js (marriage score + `marriage.manglik`), specialist-rules.js, /api/public/sky, ManglikChecker.

### Bug 3 — yogas.js dignity label mismatch (v19.2)
`'own sign'`/`'friendly'` vs fact sheet `'own'`/`'friend'`: swarashi par bane yog (Panch Mahapurusha aadi) miss hote the. 400 kundli: Mahapurusha 68 -> 166.

### Branding (v19.2)
files__15 ka naya logo (chat-bubble + kundli) public/brand, favicon, offline.html; manifest.json me sirf rang.

### Guard
`scripts/check-astro.mjs` (Swiss reference, 60 kundli), `scripts/test-manglik.mjs`. `supabase/check_wrong_lagna_kundlis.sql` — purani kundlis ginne ke liye.
Details: V19.1-FIX-NOTES.md, V19.2-NOTES.md.

## Session: Empty/unsaved chat session fix (Aug 28, 2026)

### Bug
Kabhi-kabhi chat session bilkul khaali reh jaata tha (koi message save nahi hota), aur AI fallback chain (Gemini → Groq → SambaNova → OpenRouter → HuggingFace) bhi kaam nahi karti dikhti thi — user ko seedha generic error message milta tha.

### Root cause
`app/api/chat/route.js` mein 4 formatting functions —
`formatYogasForPrompt`, `formatAVForPrompt`, `formatNakshatraForPrompt`,
`formatVarshaphalForPrompt` — bina try/catch ke call ho rahe the.

Jab kisi kundli ka stored `planet_data` malformed/partial hota (e.g.
`nakSheet.planets` ya `varsh.areas` missing), to yeh functions throw kar
dete the. Us throw se execution seedha route ke bottom wale outer
catch-all mein chala jaata — jo `getChatResponse()` (AI fallback chain)
call hone se **pehle** hi hit ho jaata. Isliye:

- AI fallback chain kabhi try hi nahi hoti thi (isliye "fallback kaam
  nahi kar raha" — asal mein wo call hi nahi ho pa raha tha)
- `chat_messages` insert wala block bhi kabhi reach nahi hota — session
  row khaali reh jaata

Same fragility `buildFocusedContext()` ke call site pe bhi thi (life-area
specific context builder), jo same dasha/yoga/varshaphal data index karta
hai.

### Fix
Sab 5 jagah (4 formatters + buildFocusedContext call) ko non-fatal
try/catch mein wrap kiya — exactly transit/remedy-correlation/dasha-stat
blocks jaisa pattern jo already surrounding code mein use ho raha tha.
Ab agar ek section ka data malformed hai, sirf wahi section skip hota
hai — AI call aur DB save dono normally chalte rehte hain.

**File changed:** `app/api/chat/route.js` (lines ~963–1013, ~1088–1096)

### Verified
- `node --check app/api/chat/route.js` — syntax clean

## Session: IST fix, AI provider keys, birth-time rectification (Sep 30, 2026)

### 1. Birth time is now IST (not Local Mean Time) for India
`lib/astro-facts.js` `getBirthUtcOffsetHours()` (IST +5:30; war-time +6:30 for
1941-42 and 1942-45; pre-1906 and non-India keep the old LMT approximation).
The offset is sent to the pyswisseph service as `tz_offset` so both ephemeris
tiers agree. `ephemeris-service/main.py` accepts optional `tz_offset`.
**Existing saved kundlis are NOT recomputed automatically.**

### 2. SambaNova key bug + admin-managed AI keys
- `lib/ai-engine.js`: `callSambaNova` now reads `SAMBANOVA_API_KEY`, `_1`, `_2`
  (previously only `_1`/`_2`, so a rotated `SAMBANOVA_API_KEY` was ignored).
- New table `ai_provider_keys` (migration_023): keys stored AES-256-GCM encrypted
  (`lib/ai-key-vault.js`, secret = `KEY_ENCRYPTION_SECRET` env var).
- `lib/ai-providers.js`: loads admin-added providers (60s cache), generic
  OpenAI-compatible caller, auto-disable on 401/403, 5-min cooldown on 429.
- `lib/ai-engine.js`: env built-ins (priority Gemini 10, Groq 20, SambaNova 30,
  OpenRouter 40, HuggingFace 50) merged with admin keys by priority; global time
  budget so many providers can't cause a function timeout. Env chain still works
  unchanged if the table is empty/missing.
- `app/api/admin/ai-keys/route.js` (GET/POST/PATCH/DELETE/PUT-test, admin only,
  never returns a full key) + Admin panel tab "🤖 AI Keys" (`components/AdminAiProviders.jsx`).

### 3. Birth-time confirmation (rectification)
- migration_024: `birth_time_source` (exact/approx/unknown/rectified), `life_events`, `rectification`.
- `ephemeris-service/main.py`: new `POST /rectify-scan` (Lagna + Moon per N minutes).
- `lib/birth-rectification.js`: deterministic scan + Vimshottari fit scoring per
  life event, grouped into windows, honest confidence, IST-vs-LMT check.
- `app/api/kundli/rectify/route.js` (scan, ownership-checked); applying a choice
  goes through `PATCH /api/kundli` (`birth_time_source:'rectified'`) which re-runs
  the full analysis. POST/PATCH now store `birth_time_source` + `birth_time_confidence`.
- `lib/kundli-reanalysis.js`: when time isn't exact, the AI is told (factSheet.birthTimeReliability).
- UI: `components/RectifyModal.jsx`; kundli page has a "how sure is this time"
  selector (exact / approximate / don't know), a badge, and a confirm-time button.
- `vercel.json`: maxDuration 120 for the rectify route.

## Session (cont.): profile birth-time card, life details via chat, 30+ relationship rule
- migration_025: `marital_status`, `children_status`, `life_prompts_skipped` on saved_kundlis (per kundli, not per user).
- `lib/life-details.js`: options, keyword+DOB rule `decideLifeAsk()`, warm question text, and `buildLifeContextBlock()` (tells the AI how to frame answers for married / unmarried / divorced / widowed / prefer-not).
- Chat (`app/api/chat/route.js`): BEFORE the usage guard and any AI call, if the kundli's person is >= `relationship_ask_age` (app_config, default 30) and asks a relationship/marriage question with status unknown, the bot replies with a question + tap chips (no credit used, no AI call). Children question follows only after status is known and someone has been married. "बाद में" is remembered for 7 days. State is read from the DB (ownership-checked), never client-sent context; fails open if the columns are missing.
- Chat page: `LifeChips` under the bot's question; tapping saves via `/api/kundli/life-details` and replays the original question (no duplicate user bubble).
- Profile page: per-kundli card — clear "Confirm now" button when the time is unknown/approximate (subtle "Not sure of the time?" link otherwise), plus a visible, editable "life details" row with a "Remove these details" option.
- Admin > Plan tab: "Relationship Question Rule" age setting.
- RectifyModal: tap-able icon cards for events (pre-selected from marital/children status), animated clock while scanning, rotating progress lines, zodiac symbols on results.

## Fix: admin dashboard "canceling statement due to statement timeout" (57014)
- Cause: the Overview stats route filtered chat_messages / predictions_log / usage_log by
  date with NO index on those columns (full table scans on tables that grow with every
  chat / analysis), and downloaded every matching row to count in JS (also silently capped
  at 1000 rows by the API). Failed queries were swallowed, so the dashboard just looked empty.
- migration_026: partial/INCLUDE indexes for those lookups + `admin_model_breakdown()` SQL
  function (service_role only) that aggregates the model usage in Postgres.
- `app/api/admin/stats/route.js`: each query has its own 9s abort + error capture; outcome /
  remedy stats use exact COUNTs; model breakdown comes from the RPC; response carries
  `warnings` and the Overview shows a banner naming anything that failed instead of
  silently showing zeros.

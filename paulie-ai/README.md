# PAULIE AI — React + Vite PWA with a Gemini Pages Function

**Know 3 More. Even Offline.**

One search → a three-line answer → three more discoveries. The knowledge base lives in the
browser's IndexedDB; a Cloudflare Pages Function calls Gemini only when a topic is missing and the
user is online.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 18 + TypeScript |
| Build | Vite 5 |
| PWA | `vite-plugin-pwa` (`registerType: 'autoUpdate'` → `skipWaiting` + `clientsClaim`) |
| Offline data | IndexedDB (`topics`, `saved`, `history`, `pins`, `settings`) |
| Live answers | Cloudflare Pages Function → Google Gemini |
| Hosting | Cloudflare **Pages** (Functions require Pages, not Workers static assets) |

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + build to dist/
npm run preview    # serve the built PWA
```

`npm run dev` serves the Vite app only — `/api/search` is a Pages Function and runs when you use
`wrangler pages dev dist` or deploy to Pages.

## Deploy to Cloudflare Pages

1. **Build:** `npm run build` → `dist/`
2. **Dashboard:** Workers & Pages → Create → Pages → Upload assets → drag `dist/`
   (or connect the repo: build command `npm run build`, output directory `dist`)
3. **Add the secret:** Pages project → Settings → Variables and Secrets → add `GEMINI_API_KEY`
   (type: Secret). Optionally `GEMINI_MODEL` (default `gemini-2.0-flash`).
4. **Redeploy** so the function picks up the secret.

Without the secret the app still works — it falls back to IndexedDB and Settings shows the setup
steps.

## The 3-line answer engine

```
search query
   │
   ├─ 1. IndexedDB keyword match  ──► hit?  render AnswerCard (source: library)
   │
   ├─ 2. offline and no hit       ──► "not available in your offline library yet"
   │
   └─ 3. online and no hit        ──► POST /api/search → Gemini
                                        ├─ ok            → save topic to IndexedDB, render
                                        ├─ 501           → "Gemini is not configured" + Settings link
                                        └─ error / 429   → honest error, library unaffected
```

**Answer card contract:** exactly 3 numbered lines — (1) core definition, (2) how it works / why it
matters, (3) practical or interview example — plus Copy, Save, and a collapsed **Read More**.
**Know 3 More** is always exactly 3 clickable insights that re-run the search.

**Offline honesty rule:** when offline and the topic is not stored, the app shows
*"This information is not available in your offline library yet. Connect to the internet to explore
this topic or download it for offline access."* and never fabricates an answer.

## `/functions/api/search.js`

| Method | Behaviour |
| --- | --- |
| `GET` | `{ configured: boolean, model: string }` — used by Settings |
| `POST` | `{ query }` → `{ topic, source: 'gemini', model }` |

- Reads `context.env.GEMINI_API_KEY` — never exposed to the browser.
- Uses Gemini structured output (`responseSchema`) so the reply is always 3 lines + 3 insights.
- Validates the shape server-side; anything malformed returns `502` instead of reaching the UI.
- Returns `501 not_configured` when the key is missing, which the client turns into setup guidance.
- Safety settings block harmful categories; the prompt forbids invented statistics and citations,
  and forbids diagnoses or dosages for health/veterinary topics.

`public/_routes.json` limits Function invocation to `/api/*` so every other request is served as a
static asset:

```json
{ "version": 1, "include": ["/api/*"], "exclude": ["/*"] }
```

## Seeded library — 25 topics, 5 categories

| Category | Topics |
| --- | --- |
| Interview Prep | REST APIs · STAR Method · Microservices · Tell Me About Yourself · SQL vs NoSQL |
| Artificial Intelligence | Artificial Intelligence · Machine Learning · Generative AI · Prompt Engineering · Large Language Models |
| Technology | Cloud Computing · Java Spring Boot · Docker · Blockchain · Git & Version Control |
| Science & Health | How the Human Heart Works · Sleep & Memory · Photosynthesis · Immune System Basics · Hydration & Focus |
| Animals & Pet Care | Dog Nutrition Basics · Recognizing Pet Stress · Puppy Vaccination Schedule · Canine Dental Care · Heatstroke Prevention in Dogs |

Seeding runs once on first load (`seedTopicsIfEmpty`). `knowledge-a.js` / `knowledge-b.js` hold an
optional 100-topic extended pack, loadable from **Offline Library → Extended pack**.

## Project structure

```
functions/api/search.js   # Pages Function: Gemini → validated 3-line topic
public/_routes.json       # only /api/* hits the Function
public/logo.svg           # placeholder lockup (replace with logo.png)
knowledge-a.js            # optional extended pack (50 topics)
knowledge-b.js            # optional extended pack (50 topics)
src/
  App.tsx                 # hash router + shell
  types.ts
  styles.css              # dark/light + phone/pad/laptop breakpoints
  data/starterTopics.ts   # the 25 seeded topics
  data/knowledge.ts       # SEED_TOPICS, EXTENDED_TOPICS, starter pills
  lib/db.ts               # IndexedDB: topics, saved, history, pins, settings + seeding
  lib/search.ts           # keyword scoring, share text, AI links
  lib/api.ts              # /api/search client + health check
  lib/store.tsx           # theme, connectivity, saved, history, pins
  components/             # Header, SearchBar, Nav, AnswerCard
  views/                  # Home, Library, Saved, History, Settings, About
```

## Branding assets to add

1. `public/logo.png` — the PAULIE AI lockup (transparent, ~3× height for retina).
2. `public/icons/icon-192.png`, `icon-512.png` — mark only, no text, centre 80% safe zone.
3. `public/icons/icon-maskable-512.png` — same art with extra padding.

Until those exist the app runs, but Chrome will not offer "Install app".

## Privacy

No account, no analytics, no server-side storage. Search text is sent to Gemini only when the live
service is configured and the topic is not already local. Everything else stays in IndexedDB.

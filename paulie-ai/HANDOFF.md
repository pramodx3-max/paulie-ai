# PAULIE AI — Handoff

**Know 3 More. Even Offline.**
© 2026 David Pramod Kumar. All Rights Reserved. PAULIE AI™

---

## 1. Folder structure

```
paulie-ai/
├── functions/
│   └── api/
│       └── search.js          # Pages Function → Google Gemini (server-side key)
├── public/
│   ├── _routes.json           # only /api/* invokes the Function
│   ├── logo.svg               # placeholder lockup — replace with logo.png
│   └── icons/                 # ADD: icon-192.png, icon-512.png, icon-maskable-512.png
├── src/
│   ├── main.tsx               # React entry
│   ├── App.tsx                # hash router, header, footer, nav, Focus Radio
│   ├── types.ts               # Topic / SavedAnswer / HistoryEntry / Pin
│   ├── styles.css             # dark+light themes, phone/pad/laptop breakpoints
│   ├── data/
│   │   ├── starterTopics.ts   # 25 seeded topics (5 categories)
│   │   └── knowledge.ts       # SEED_TOPICS, EXTENDED_TOPICS, starter pills
│   ├── lib/
│   │   ├── db.ts              # IndexedDB: topics, saved, history, pins, settings
│   │   ├── search.ts          # keyword scoring, share text, AI links
│   │   ├── api.ts             # /api/search client + health check
│   │   ├── shareCard.ts       # 1080×1350 PNG share card (canvas)
│   │   └── store.tsx          # theme, connectivity, saved, history, pins
│   ├── components/
│   │   ├── Header.tsx         # logo, tagline, status pill, theme, radio trigger
│   │   ├── SearchBar.tsx      # search, clear, voice, / and Ctrl+K shortcuts
│   │   ├── Nav.tsx            # phone bottom tab bar
│   │   ├── AnswerCard.tsx     # 3-line answer + Know 3 More + Share Card
│   │   └── FocusRadio.tsx     # optional Radio Browser player (off by default)
│   └── views/
│       ├── Home.tsx           # search → IndexedDB → Gemini fallback
│       ├── Library.tsx        # offline knowledge management
│       ├── Saved.tsx
│       ├── History.tsx
│       ├── Settings.tsx       # theme, library, clears, Gemini setup, About & Legal
│       └── About.tsx
├── knowledge-a.js             # optional extended pack (50 topics)
├── knowledge-b.js             # optional extended pack (50 topics)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts             # PWA manifest + Workbox (skipWaiting + clientsClaim)
└── HANDOFF.md
```

## 2. Build

```bash
npm install
npm run build
```

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 18 or newer
- `npm run dev` runs the Vite app only. Pages Functions (`/api/search`) run under
  `wrangler pages dev dist` or on Cloudflare Pages.

## 3. Deploy to Cloudflare Pages

1. Workers & Pages → **Create** → **Pages** → **Upload assets**, drag `dist/`
   — or connect the repo with build command `npm run build` and output directory `dist`.
2. Open the project → **Settings → Variables and Secrets**.
3. Add a **Secret** named `GEMINI_API_KEY` with your key from
   https://aistudio.google.com/app/apikey
4. Optional: add `GEMINI_MODEL` (default `gemini-2.0-flash`).
5. **Redeploy** so the Function picks up the secret.

Without the secret the app still runs: it answers from IndexedDB only, and Settings shows the setup
steps instead of failing silently.

## 4. What is implemented

| Feature | Status |
| --- | --- |
| 3-line answer engine (definition / how it works / example) | Done |
| Know 3 More — exactly 3 clickable insights | Done |
| IndexedDB library, 25 starter topics, seeded once | Done |
| Gemini Pages Function + auto-save of fetched answers | Done |
| Offline honesty message (never invents answers) | Done |
| Focus Radio (Radio Browser, off by default, 3 stations, volume) | Done |
| PNG Share Card (1080×1350, logo + topic + 3 lines + footer) | Done |
| Light/Dark themes, phone/pad/laptop layouts | Done |
| Settings, About & Legal, footer copyright | Done |
| PWA manifest + auto-updating service worker | Done |

## 5. Assets still required

1. `public/logo.png` — PAULIE AI lockup, transparent background.
2. `public/icons/icon-192.png`, `icon-512.png` — mark only, no text, centre 80% safe zone.
3. `public/icons/icon-maskable-512.png` — same art with extra padding.

Until these exist the app runs and the share card falls back to a drawn "P" mark, but Chrome will
not offer "Install app".

## 6. Known limits

- The build was authored but **not executed in the assistant's environment** (no shell available).
  Run `npm run build` once locally; it type-checks with `tsc -b` before bundling.
- Focus Radio depends on the free Radio Browser directory. Streams are third-party, may change, and
  require internet; the player pauses automatically when the connection drops.
- Gemini answers are cached in IndexedDB, so they keep working offline after the first fetch.

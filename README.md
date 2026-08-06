# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Read the chat transcripts first.** There are 1 chat transcript(s) in `chats/`. The transcripts show the full back-and-forth between the user and the design assistant — they tell you **what the user actually wants** and **where they landed** after iterating. Don't skip them. The final HTML files are the output, but the chat is where the intent lives.

**Read `project/Harmoni Wireframes.dc.html` in full.** The user had this file open when they triggered the handoff, so it's almost certainly the primary design they want built. Read it top to bottom — don't skim. Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `README.md` — this file
- `chats/` — conversation transcripts (read these!)
- `project/` — the `Four UI mockups for property analysis` project files (HTML prototypes, assets, components)

---

# Implementation

The wireframes in `project/Harmoni Wireframes.dc.html` are implemented here as a
Next.js 16 App Router app (TypeScript), matching the stack the PRD names for the
real build (§8: Next.js on Vercel).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # all nine screens prerender as static
```

## Screens

**Wireframe options** — the four screens from the design canvas, each its own
route. The `1a`–`1d` chips at the top of every page switch between them; that
strip is the design canvas's own chrome, not product UI.

| Option | Route | Screen |
| --- | --- | --- |
| 1a | `/` | Dashboard — 4 menu cards + Proyek Aktif + Aktivitas (PRD §5.1) |
| 1b | `/analisa-lokasi` | Analisa Lokasi — **live workspace**, data can be edited (see below) |
| 1c | `/analisa-lokasi/meja-kerja` | Dense workbench: numbered M1–M10 rail, Panel Asumsi + KPR |
| 1d | `/analisa-lokasi/dosir` | Feasibility dossier for management (PRD §5.5.11) |

`1b`, `1c` and `1d` are three competing designs for the same Analisa Lokasi
screen — alternatives to choose between, not a flow. `1b` is the one that has
been taken live; `1c` and `1d` remain frozen wireframes for comparison.

**The rest of the app** — added so every menu leads somewhere. No wireframes
exist for these, so they follow the PRD and reuse the same wireframe language.

| Route | Screen |
| --- | --- |
| `/chatbot` | Chatbot AI — chat history, bubbles, typing state (PRD §5.2) |
| `/knowledge` | Knowledge — document library + RAG answers with citations (§5.3) |
| `/studio-gambar` | Studio Gambar — prompt, slide count, ratio, carousel (§5.4) |
| `/analisa-lokasi/proyek` | Daftar Proyek — layer 1 of §5.5.0 |
| `/analisa-lokasi/tapak-baru` | Form Tapak Baru — layer 2 of §5.5.0 |

## Layout

- `app/` — one route per screen, each with its own CSS module
- `components/` — shared shells (`AppShell`, `Sidebar`, `Topbar`, `IconRail`,
  `ModuleList`, `ModuleRail`) and the SVG figures (`SchematicMap`, `RadarChart`,
  `PriceScatter`)
- `lib/data.ts` — sample data, a direct port of the prototype's `renderVals()`
- `styles/broadsheet.css` — the Broadsheet design system, copied verbatim from
  `project/_ds/…/styles.css`; re-copy it to pick up upstream changes
- `styles/wireframe.css` — the grey wireframe primitives that repeat across
  screens (`.wf-panel`, `.wf-btn`, `.wf-badge`, …)

## Fidelity

1a, 1c and 1d are locked to the prototype. Rendered side by side with it in
Chromium at 1280px, all three are **pixel-identical** — 0 differing pixels, and every text run matches on
position, size, weight and colour. Two notes on reproducing that measurement:

- The prototype needs React 18 UMD and Babel from unpkg, which the sandbox
  network policy blocks; serve those files locally to render it.
- The prototype's cards sit at a fractional `y` on the canvas page. Text
  antialiasing depends on that subpixel phase, so a naive screenshot diff shows
  ~0.4% of pixels differing on glyph edges even when the layout is identical.
  Match the fractional offset before diffing.

## The Analisa Lokasi workspace

`/analisa-lokasi` is no longer a static wireframe — it is a working dashboard.
All ten modules follow the uniform per-module pattern in PRD §5.5.1, and each
one can be filled in:

- **Navigate** — click any module in the left rail; the progress bar recounts
- **Score** — set 1–5 and write the one-sentence reason
- **Findings table** — edit any cell, add rows, delete rows; every row carries a
  source and a confidence level, as PRD §9 requires
- **Map** — rings come from the module's radius (editable) and pins from the
  findings; clicking a row highlights its pin, which is what the wireframe
  caption promised. Layers toggle
- **Notes and status** — free text, plus "Tandai Selesai"
- **Export** — the whole workspace as JSON, or one module as CSV

Modules with no geography (M5, M8, M9, M10) hide the map and give the panel the
full width instead of showing an empty one.

### Where the data lives

In `localStorage`, under `harmoni.analisa-lokasi`. That means edits survive
reloads with **no backend and no environment variables** — but they belong to
one browser and are not shared with anyone. Export/Import JSON exists so a
workspace can still be moved or handed over.

`lib/store.tsx` is the only file that knows this. Swapping to the Neon Postgres
of PRD §8 means replacing its `muat` and `simpan` with API calls; no component
changes.

## What works, and what doesn't

Every menu item and card navigates, and every internal link resolves — that is
checked by crawling all nine routes. Form fields accept input, the Knowledge
project dropdowns select, and the Studio Gambar slide-count and ratio controls
genuinely change the result cards.

Analisa Lokasi persists (in the browser — see above). Everywhere else, nothing
persists or calls a service, because no backend exists yet. Each screen states
its own limit in a dashed box rather than hiding it. In short:

- Chat sends nothing — needs `OPENAI_API_KEY` and a chat endpoint (PRD §8)
- Upload, delete and RAG answers are inert — need `BLOB_READ_WRITE_TOKEN` and
  embeddings
- Generate does not call an image model — needs `gpt-image-1`
- Save on Form Tapak Baru writes nowhere — needs the `projects` table in Neon
  Postgres, with PostGIS for the site point
- Analisa Lokasi edits stay in one browser — shared data needs `DATABASE_URL`
- "Analisa Ulang" does not exist yet: nothing re-runs an analysis, because that
  is the AI call
- The Panel Asumsi sliders in 1c still do not recompute the KPR figure — PRD §M8
  calls that the one module needing a real calculator

The maps are schematic SVG, not real geography — no map provider is chosen yet
(PRD §8) and no Western District coordinates were supplied. `SchematicMap` takes
radius rings and pin counts as props, so it can be swapped for a real map later.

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
npm run build   # all four screens prerender as static
```

## Screens

Each canvas option is its own route. The `1a`–`1d` chips at the top of every page
switch between them — that strip is the design canvas's own chrome, not product UI.

| Option | Route | Screen |
| --- | --- | --- |
| 1a | `/` | Dashboard — 4 menu cards + Proyek Aktif + Aktivitas (PRD §5.1) |
| 1b | `/analisa-lokasi` | Analisa Lokasi, PRD pattern: map left + results panel right |
| 1c | `/analisa-lokasi/meja-kerja` | Dense workbench: numbered M1–M10 rail, Panel Asumsi + KPR |
| 1d | `/analisa-lokasi/dosir` | Feasibility dossier for management (PRD §5.5.11) |

`1b`, `1c` and `1d` are three competing designs for the same Analisa Lokasi
screen — they are alternatives to choose between, not a flow.

## Layout

- `app/` — one route per screen, each with its own CSS module
- `components/` — shared shells (`Sidebar`, `IconRail`, `ModuleList`, `ModuleRail`)
  and the SVG figures (`SchematicMap`, `RadarChart`, `PriceScatter`)
- `lib/data.ts` — sample data, a direct port of the prototype's `renderVals()`
- `styles/broadsheet.css` — the Broadsheet design system, copied verbatim from
  `project/_ds/…/styles.css`; re-copy it to pick up upstream changes
- `styles/wireframe.css` — the grey wireframe primitives that repeat across
  screens (`.wf-panel`, `.wf-btn`, `.wf-badge`, …)

## Fidelity

Rendered side by side with the prototype in Chromium at 1280px, all four screens
are **pixel-identical** — 0 differing pixels, and every text run matches on
position, size, weight and colour. Two notes on reproducing that measurement:

- The prototype needs React 18 UMD and Babel from unpkg, which the sandbox
  network policy blocks; serve those files locally to render it.
- The prototype's cards sit at a fractional `y` on the canvas page. Text
  antialiasing depends on that subpixel phase, so a naive screenshot diff shows
  ~0.4% of pixels differing on glyph edges even when the layout is identical.
  Match the fractional offset before diffing.

## Layanan eksternal (PRD §8)

Tiga layanan yang dipakai produk ini, beserta environment variable-nya:

| Layanan | Variable | Dipakai untuk |
| --- | --- | --- |
| Neon Postgres | `DATABASE_URL` | Data tapak, modul, temuan, asumsi, metadata dokumen |
| Vercel Blob | `BLOB_READ_WRITE_TOKEN` | File yang diupload (PRD §7: DB hanya simpan alamatnya) |
| OpenAI | `OPENAI_API_KEY` | `gpt-4o`, `text-embedding-3-small`, `gpt-image-1` |

### Cek koneksi

Ketiganya diuji **langsung ke layanannya**, bukan sekadar dicek ada atau
tidaknya variable:

- `/status` — tampilan browser
- `/api/health` — JSON; balas `200` kalau semua jalan, `503` kalau ada yang belum

Tidak ada nilai rahasia yang ikut terkirim di respons — hanya nama variable dan
status koneksinya.

### Menyiapkan database

PRD §8 meminta ekstensi PostGIS supaya jarak dan radius (M1, M6, M7) dihitung di
sisi database. Skema inti dan ekstensinya ada di `db/schema.sql`:

```bash
npx vercel env pull .env.local
node --env-file=.env.local scripts/setup-db.mjs
```

Idempotent — aman dijalankan ulang. Setelah itu `/status` akan melaporkan
PostGIS aktif.

## Not built

Wireframe fidelity was the goal, so the screens are static: sample data, no
interaction. Specifically **not** implemented, though the mockup's captions
promise them:

- Clicking a competitor row to flash its pin on the map (1b)
- The Panel Asumsi sliders recomputing the KPR figure (1c) — PRD §M8 calls this
  the one module that needs a real calculator
- Chatbot AI, Knowledge, Studio Gambar, Daftar Proyek, Form Tapak Baru
  (PRD §5.2–5.4, §5.5.0) — no wireframes exist for these yet

The maps are schematic SVG, not real geography — no map provider is chosen yet
(PRD §8) and no Western District coordinates were supplied. `SchematicMap` takes
radius rings and pin counts as props, so it can be swapped for a real map later.

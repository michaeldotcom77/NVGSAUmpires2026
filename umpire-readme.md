# Umpire Scheduler — Project Context for LLMs

This file is a complete cold-start brief. Read it top-to-bottom and you should be able to confidently make changes to this project.

---

## 1. What this project is

A real-time game-assignment site for the **NVGSA 10U softball league, 2026 season** (Northern Virginia Girls Softball Association). It lets:

- The league coordinator ("admin") assign one umpire to each scheduled game, mark games canceled / rained out, reschedule, or edit details.
- Each umpire (no password — they just pick their name from a dropdown) see the full schedule, see their assigned games, and click ✓ Accept to confirm they'll work the game.

It is a low-stakes hobby site for ~11 teenagers who umpire ~36 games. Optimize for simplicity over engineering rigor.

**Live URL:** look in Vercel → project `nvgsa-umpires` → Domains for the canonical hostname (something like `nvgsa-umpires.vercel.app`).

**Repo:** https://github.com/michaeldotcom77/NVGSAUmpires2026 (public)

---

## 2. Architecture (the whole picture in 30 seconds)

```
Browser ←→ Vercel (static CDN) ──── serves the built React SPA
            ↓ (build only)
        GitHub repo  (auto-deploy on push to main)

Browser ──HTTPS──→ Supabase (Postgres + Realtime)
                   • assignments table     (umpire ↔ game)
                   • game_overrides table  (canceled / rescheduled / edited games)
                   anon-key + open RLS policies (no auth — see §5)
```

- **Framework:** Vite 5 + React 18, no router, no state library, no test setup.
- **Codebase:** intentionally a single file (`App.jsx`, ~780 lines). Components are co-located. Styles are inline objects at the bottom (no Tailwind, no CSS modules). Don't refactor into many files unless you have a real reason — the user prefers single-file.
- **Data persistence:** all in Supabase. Game schedule itself is hardcoded in `App.jsx` (see `INITIAL_GAMES`), with mutations stored in the `game_overrides` overlay table.
- **Realtime:** both tables are on the `supabase_realtime` publication, so any change pushes live to all connected browsers.

---

## 3. Repository layout

| File | Purpose |
|---|---|
| `App.jsx` | The entire app. All components, state, styles, hardcoded games + umpires. |
| `main.jsx` | React entry point. Mounts `<App />`. |
| `index.html` | HTML shell. **The script tag references `/main.jsx`** — files live at repo root, NOT in `src/`. This bit me during migration. |
| `vite.config.js` | Vite + React plugin, no special config. |
| `package.json` | Vite, React, `@supabase/supabase-js`. That's it. |
| `env.example` | Template showing the three required env vars. |
| `supabase_setup (1).sql` | Initial schema — creates the `assignments` table + RLS policies. Run once per Supabase project. |
| `supabase_game_overrides.sql` | Second migration — creates the `game_overrides` overlay table. Run once. |
| `SETUP_GUIDE.md` | Original setup guide, slightly out of date (mentions Netlify; we migrated to Vercel). Still useful for Supabase steps. |
| `umpire-readme.md` | This file. |

Repo is **flat** — no `src/`, no `public/`, no `components/`. Don't introduce those unless asked.

---

## 4. Data model

### 4a. Static data (in `App.jsx`)

```js
const UMPIRES = ["Caitlyn", "Colleen", "Ella", "Karis", "Marianna",
                 "Sofia", "Claire", "Kathryn", "Isabelle", "Kayleigh", "Eve"];

const INITIAL_GAMES = [
  { id, date: "YYYY-MM-DD", time: "X:XX PM", field, location, home, away },
  // 36 games covering 2026-03-27 through 2026-06-13 (All-Star Game)
];
```

To **add / remove / rename umpires** or **add new games to the schedule**, edit these arrays in `App.jsx` and push. There is no UI for this — by design, for now.

### 4b. Supabase tables

```sql
-- Created by supabase_setup (1).sql
CREATE TABLE assignments (
  game_id    INTEGER PRIMARY KEY,
  umpire     TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Pending',   -- 'Pending' | 'Accepted'
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Created by supabase_game_overrides.sql
CREATE TABLE game_overrides (
  game_id    INTEGER PRIMARY KEY,
  status     TEXT,         -- NULL = active, or 'Canceled' / 'Rained Out'
  date       DATE,         -- override fields (NULL = inherit from INITIAL_GAMES)
  time       TEXT,
  field      TEXT,
  location   TEXT,
  home       TEXT,
  away       TEXT,
  note       TEXT,         -- free-text, e.g. "Rescheduled from Apr 18"
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

Both tables have **open RLS policies** (`USING (true)` for SELECT/INSERT/UPDATE/DELETE). Security is by obscurity + admin password, not by Supabase auth.

Both tables are on the `supabase_realtime` publication. If you create a third table that needs realtime, run:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE your_new_table;
```

### 4c. How overrides combine with INITIAL_GAMES

`App.jsx` has a `mergeGame(game, override)` function (~line 80) that produces the effective view of a game by applying overrides on top of the hardcoded entry. Every component that displays games goes through this merge. Date grouping in `<Schedule>` uses the *effective* date, so a rescheduled game appears under its new date with a "↻ Moved from..." tag.

---

## 5. Auth model (intentionally minimal)

- **Umpires**: no password. Login screen → "I'm an Umpire" → pick name from dropdown → enter. The chosen name is stored in React state only (`user.name`). Nothing prevents Caitlyn from logging in as Claire — trust is social, not technical.
- **Admin**: single password gate, hardcoded against `import.meta.env.VITE_ADMIN_PASSWORD` (App.jsx:11). Currently set to **`password123`**.
- **Supabase**: anon key only. RLS policies are wide open. Anyone who opens DevTools on the live site can call `supabase.from('assignments').update(...)` directly. The admin password is **also visible in the JS bundle** at build time because Vite inlines `VITE_*` vars.

This is fine for the use case. If you ever need real auth, switch to Supabase Auth (magic-link email) and tighten RLS — but don't add it speculatively.

**Never put the Supabase service role key in this codebase.** It would be visible to anyone in the bundle. There is no server-side component to hold it safely.

---

## 6. Environment variables (all three are required)

All three live in **Vercel → Project Settings → Environment Variables**, applied to Production / Preview / Development.

| Name | Where to find the real value | Example shape |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase dashboard → Settings → API → "Project URL" | `https://abcdefgh.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase dashboard → Settings → API → "anon public" | `eyJhbGci...` (long JWT) |
| `VITE_ADMIN_PASSWORD` | Currently `password123`. Whatever you want it to be. | `password123` |

⚠️ **Vite bakes `VITE_*` vars into the bundle at build time.** Changing a value in Vercel **does not take effect until you redeploy**: Vercel → Deployments → ⋯ → Redeploy → uncheck "Use existing Build Cache" → Redeploy.

For local dev, copy `env.example` → `.env` and fill in real values. `.env` is gitignored (or should be — verify).

---

## 7. Deployment

- **Host:** Vercel (Hobby plan, free).
- **Account email:** mr.michaellast@gmail.com. This is a **second Vercel account**, separate from the user's primary Vercel account — created intentionally because the original Netlify-with-embedded-Claude setup blew through monthly credits and the user wanted a fresh start.
- **Auto-deploy:** any push to `main` on the GitHub repo triggers a Vercel build (~60s). No manual deploy needed for code changes.
- **When you DO need to manually redeploy:** after changing env vars (because Vite bakes them at build time). Vercel → Deployments → ⋯ → Redeploy.

There used to be a parallel Netlify deployment of the same Supabase data. The user's intent is to migrate fully to Vercel; Netlify may or may not still be running. If both URLs are live they share the same Supabase backend, so data will be consistent — but the *code* may drift if Netlify isn't getting the latest from GitHub. Best practice: shut down Netlify entirely once Vercel is happy.

---

## 8. Git workflow — IMPORTANT QUIRK

The user has **two GitHub accounts** on this machine:

- `bismarckbanjo` — the active `gh` and git-credential identity on the local machine.
- `michaeldotcom77` — the **owner of this repo** (`NVGSAUmpires2026`).

To make pushes work from this machine, `bismarckbanjo` was added as a **collaborator** with Write access on `michaeldotcom77/NVGSAUmpires2026`. The git push uses `bismarckbanjo`'s credentials but lands in `michaeldotcom77`'s repo. Commits are authored as **Michael Last <mr.michaellast@gmail.com>** (set in repo-local `git config`).

If `git push` ever returns `403 denied to bismarckbanjo`, the collaborator invite was revoked. Re-invite from https://github.com/michaeldotcom77/NVGSAUmpires2026/settings/access.

---

## 9. Common tasks (recipes)

### Add a new game to the schedule
Edit `INITIAL_GAMES` in `App.jsx`. Pick a `id` higher than any existing one. Push. Done.

### Add a new umpire
Edit `UMPIRES` array (App.jsx ~line 13). Push. Done. Anyone with that exact name string can now log in.

### Remove/rename an umpire mid-season
Edit `UMPIRES`. Note: if they had any rows in `assignments` table, those rows will still reference the old name. Decide whether to also `UPDATE assignments SET umpire = 'NewName' WHERE umpire = 'OldName'` in Supabase SQL editor.

### Mass-cancel a day's games
Quickest path: open Supabase SQL Editor, run:
```sql
INSERT INTO game_overrides (game_id, status)
SELECT id, 'Canceled' FROM (VALUES (5),(6),(7),(8)) AS g(id);
```
Or do it through the admin UI one-by-one (slower but visual).

### Reset everything for a new season
Drop and re-seed:
```sql
DELETE FROM assignments;
DELETE FROM game_overrides;
```
Then update `INITIAL_GAMES` in `App.jsx` with next year's schedule and push.

### Change the admin password
Update `VITE_ADMIN_PASSWORD` in Vercel → Environment Variables → save. Then **Deployments → ⋯ → Redeploy** (no skipping this — Vite bakes it in).

### Test locally
```bash
cp env.example .env
# Fill in real Supabase URL and anon key
npm install
npm run dev   # opens http://localhost:5173
```

---

## 10. Known gotchas / things that have already bitten us

1. **`/src/main.jsx` vs `/main.jsx`** — `index.html` originally referenced `/src/main.jsx` but files are at repo root. First Vercel build failed because of this. Now fixed; don't reintroduce.
2. **`VITE_*` env var changes need a redeploy.** Changing the value in Vercel without redeploying does nothing.
3. **The admin password is in the JS bundle.** Anyone with DevTools can read it. Don't use a password you reuse elsewhere.
4. **`mergeGame` must set `origDate` and `origTime` even when there's no override** — otherwise the GameRow's "Moved from" tag fires for every game and calls `formatDate(undefined)`, crashing the whole tree. This was a bug we fixed mid-session; check `mergeGame` if you see a blank-screen regression.
5. **Realtime requires both:** (a) the table exists, (b) `ALTER PUBLICATION supabase_realtime ADD TABLE foo`. Creating the table alone is not enough.
6. **Branch preview URLs may be gated** by Vercel Authentication (Deployment Protection). Use the production URL (`<project>.vercel.app`) for sharing, or disable Deployment Protection in project settings.
7. **The Supabase replication UI keeps moving.** As of mid-2026, it's at **Database → Publications → `supabase_realtime`**. Always have the SQL fallback (`ALTER PUBLICATION ...`) ready.
8. **`supabase_setup (1).sql`** has a space and parens in its filename — harmless, but ugly. Rename to `supabase_setup.sql` if you're already touching it.

---

## 11. Migration history (so you understand the cruft)

- Project was originally built on **Netlify with the embedded Claude agent**. User burned through monthly AI credits and could no longer iterate.
- Migrated to a **new Vercel account** (separate from the user's existing Vercel) in May 2026. Supabase project stayed the same.
- The single commit `33e1dd7 "Add files via upload"` on GitHub is a manual web upload, not a real working snapshot — meaning the GitHub repo may not have reflected the actual deployed Netlify state at migration time. The Vercel deployment is now the source of truth.

---

## 12. What the user values (from session experience)

- **Forward progress over polish.** They don't want lengthy plan discussions; propose briefly, then implement, then iterate.
- **Single-file React** is the chosen style. Don't refactor into many files.
- **Minimal abstractions.** No TypeScript, no test suite, no linter setup, no CSS framework. Match the existing inline-style aesthetic.
- They are a **non-engineer** managing this as a hobby for their kid's softball league. Explain things in plain language. Default to "just do it" rather than "here are five options."

---

## 13. Suggested next steps (not committed to)

Things that have come up but haven't been built:

- **Add/delete games from the admin UI** (currently requires code edit + push).
- **Replace admin password with Supabase magic-link auth** for stronger security. RLS would then enforce admin-only writes.
- **Email/SMS notifications** to umpires when they're assigned (could use Supabase Edge Functions + Resend or Twilio).
- **Per-umpire availability blocking** (umpire flags dates they can't work; admin's dropdown filters them out).
- **Game count balancing UI** so admin can see "Caitlyn has 6 games, Claire has 2" at a glance.

None of these are urgent. The site works for its purpose as of the end of the migration session.

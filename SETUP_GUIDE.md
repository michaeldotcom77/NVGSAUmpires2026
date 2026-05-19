# 10U Softball Umpire Scheduler — Setup Guide

## What You're Getting
- React + Vite frontend
- Supabase for real-time database (free tier)
- Netlify for free hosting
- No passwords for umpires — just pick your name
- Admin password protection for assignments
- Real-time updates when umpires accept games

---

## STEP 1 — Set Up Supabase (free database)

1. Go to **https://supabase.com** and sign up (free)
2. Click **"New Project"** → name it `softball-scheduler` → set a DB password → click Create
3. Wait ~2 minutes for the project to provision
4. In the left sidebar, click **"SQL Editor"**
5. Paste the entire contents of `supabase_setup.sql` and click **"Run"**
6. Now go to **Settings → API** (left sidebar)
   - Copy **Project URL** → this is your `VITE_SUPABASE_URL`
   - Copy **anon public** key → this is your `VITE_SUPABASE_ANON_KEY`
7. Enable real-time:
   - Go to **Database → Replication** in the sidebar
   - Under "Source", toggle ON the `assignments` table

---

## STEP 2 — Deploy to Netlify (free hosting)

### Option A: Deploy from GitHub (Recommended)

1. Push this project folder to a GitHub repo:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create softball-scheduler --public --push
   ```
   *(or use GitHub Desktop / github.com to create the repo manually)*

2. Go to **https://netlify.com** → Sign up (free) → **"Add new site" → "Import an existing project"**

3. Connect GitHub → select your `softball-scheduler` repo

4. Build settings (Netlify usually auto-detects these):
   - Build command: `npm run build`
   - Publish directory: `dist`

5. **Add environment variables** (critical!):
   - Click **"Site configuration" → "Environment variables" → "Add variable"**
   - Add all three:
     ```
     VITE_SUPABASE_URL        = https://YOUR_PROJECT_ID.supabase.co
     VITE_SUPABASE_ANON_KEY   = YOUR_ANON_KEY
     VITE_ADMIN_PASSWORD      = YourChosenPassword
     ```

6. Click **"Deploy site"** — it'll be live in ~2 minutes at a URL like `jolly-umpire-abc123.netlify.app`

7. Optional: Go to **Site configuration → Domain management** to set a custom subdomain like `softball-umps.netlify.app`

### Option B: Drag & Drop (No GitHub needed)

1. Run locally first:
   ```
   cp .env.example .env
   # Edit .env with your Supabase values
   npm install
   npm run build
   ```
2. Go to **netlify.com → "Add new site" → "Deploy manually"**
3. Drag the `dist/` folder onto the page
4. Then go to **Site configuration → Environment variables** and add the three vars above
5. Redeploy: **Deploys → "Trigger deploy"**

---

## STEP 3 — Local Development (optional)

```bash
cd umpire-scheduler
cp .env.example .env
# Fill in your Supabase URL and anon key in .env
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## How the App Works

### Umpire Login
- Click "I'm an Umpire" → select name from dropdown → Enter
- No password needed
- See "Full Schedule" (everyone's assignments) or "My Games" (just yours)
- If assigned a game with status "Pending" → click **✓ Accept** to confirm

### Admin Login
- Click "Admin Login" → enter password (default: `softball2024`)
- See the full schedule with assignment dropdowns on every game
- Select an umpire from the dropdown → status immediately changes to **Pending**
- Select "Unassign" to remove an assignment
- All changes are live in real-time for everyone viewing the site

### Status Flow
```
Unassigned → [Admin selects umpire] → Pending → [Umpire clicks Accept] → Accepted
```

---

## Customizing the Schedule

Edit the `INITIAL_GAMES` array in `src/App.jsx` to add/edit/remove games:

```js
{ id: 13, date: "2025-06-07", time: "10:00 AM", field: "Field 2", home: "Blue Jays", away: "Hawks" },
```

To add/remove umpires, edit the `UMPIRES` array at the top of `src/App.jsx`.

To change the admin password, update `VITE_ADMIN_PASSWORD` in your Netlify environment variables.

---

## Costs
- Supabase free tier: up to 500MB database, 2GB bandwidth/month — more than enough
- Netlify free tier: 100GB bandwidth, unlimited sites — more than enough
- **Total cost: $0/month**

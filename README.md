# GRP-Form

GRP Complaint Console — a React + Vite single-page app for logging, reviewing,
and actioning railway GRP/RPF complaints, plus a Control Room user management
screen and category-wise reports.

## Folder structure

```
GRP-Form/
├── index.html            # Vite HTML entry (loads /src/main.jsx)
├── package.json
├── vite.config.js
├── render.yaml            # Render "Blueprint" config (optional, see below)
├── .gitignore
├── README.md
└── src/
    ├── main.jsx           # React root — mounts <App />
    ├── index.css          # Minimal global reset
    └── App.jsx            # Entire application (dashboard, complaints,
                            # complaint detail, create/edit user, reports)
```

This matches the layout in your existing repo (`src/App.jsx`, `src/index.jsx`
→ renamed here to `src/main.jsx`, the standard Vite convention) — just drop
these files in and push.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with `npm run preview`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: GRP Complaint Console"
git branch -M main
git remote add origin https://github.com/<your-username>/GRP-Form.git
git push -u origin main
```

If you already have the `harshit9693/GRP-Form` repo, just copy these files
over the existing `src/App.jsx`, `index.html`, `package.json`, etc., commit,
and push.

## Deploy on Render

**Option A — Dashboard (no render.yaml needed)**
1. Go to [render.com](https://render.com) → **New** → **Static Site**.
2. Connect your GitHub account and select the `GRP-Form` repository.
3. Set:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Click **Create Static Site**. Render builds and deploys automatically on
   every push to `main`.
5. Because this is a single-page app with in-app navigation, add a rewrite
   rule so deep links don't 404: in the site's **Redirects/Rewrites** tab,
   add `/*` → `/index.html` (Rewrite).

**Option B — Blueprint (`render.yaml`)**
This repo already includes a `render.yaml` at the root. In Render, choose
**New** → **Blueprint**, point it at this repository, and Render will read
`render.yaml` and set up the static site (including the SPA rewrite rule)
automatically.

## What's inside `App.jsx`

- **Dashboard** — date-range/category filters, metric cards, category and
  status charts, recent complaints table.
- **Complaints** — full list with status/category filters, search, and
  Copy/Excel/Print export.
- **Complaint Detail** — all complaint fields (including PNR/UTS type,
  complaint mode, RPF operator, physical coach info, etc.), description,
  action timeline, and a one-time "Take Action" panel (FIR / Action Taken /
  No Action) with a required remark.
- **Create User** — form to add new Control Room / GRP users, plus a table
  of existing users with **working Edit** (inline row editing — name,
  mobile, email, role, zone/division, status) and **Delete**.
- **Reports** — category-wise and status-wise summaries only (no zone-level
  report, since this console represents a single Control Room, the lowest
  tier in the hierarchy).

All data currently lives in React state (`useState`) inside `App.jsx` as
seed/demo data — there's no backend yet. Wire up API calls (e.g. in the
`handleCreateUser`, `saveEditUser`, `deleteUser`, and `confirmAction`
functions) when you're ready to connect a real service.

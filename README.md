# AI Project Guide

An interactive workflow guide for AI-assisted software projects. Steps through six phases — Vision, Spec, Build Plan, Linear Setup, Local Handoff, and Execution Loop — with checklists, copyable prompts, persona review tools, and exit gates at each phase.

Built with React + Vite, Tailwind CSS, and lucide-react.

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel auto-detects Vite. No build config changes needed.
4. Click **Deploy**.

From then on, every push to `main` triggers an automatic redeploy.

The included `vercel.json` adds SPA rewrite rules so direct URL access and refreshes work correctly.

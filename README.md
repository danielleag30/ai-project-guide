# AI Project Guide

<p align="center">
  <img src="docs/hero-banner.png" alt="AI Project Guide — a six-step glowing staircase from idea to shipped checkmark" width="700">
</p>


## Why this exists

AI coding tools make it fast to go from an idea to a wall of code. They do not make it easy to go from an idea to a *correct* wall of code. Left alone, an agent will happily skip the spec, skip the cost estimate, skip the secrets inventory, and start writing files — and the first anyone hears about a bad assumption is when it breaks in production.

This tool is the discipline I didn't want to rely on remembering. It's an interactive, opinionated checklist system for running an AI-assisted build the way I actually run one: vision before spec, spec before plan, plan before code, and a hard stop — a RED gate — anywhere a reviewer says "this won't work" and nobody has answered why it will.

It isn't a methodology essay. It's the actual prompts I copy-paste, the actual questions I run past the model before I let it touch a task, and the actual gate criteria that have to be true before I move to the next phase.

## The six phases

Each phase is a collapsible section with its own checklist and exit gate. Prompts are copy-button-ready; nothing here is theoretical.

**1 — Prompt → Vision**
Turn a raw idea into something a spec can be written against. Clarify core problem, target user, and success criteria; draft a concise vision statement.
> **Gate:** Vision is clear enough to write a spec against. If not, keep prompting.

**2 — Spec**
The vision becomes a real architecture doc — and it gets audited before anything is built from it. Define architecture, services, data flows, integrations; inventory all secrets by name (no values); estimate costs; run a doc-currency check against every service/model's live documentation; run a persona review (2–3); audit against a 7-item checklist (are alternatives evaluated, is cost estimated, are docs current, is there a single point of failure, etc.).
> **Gate:** All personas GREEN or resolved YELLOW. No open RED items. If RED remains — stop. Pivot or abort.

**3 — Build Plan**
The spec becomes ordered, agent-ready tasks — deliberately with no code in it yet. Every task gets file paths, dependencies, and acceptance criteria; a dedicated secrets-handling task is mandatory; persona review runs again.
> **Gate:** All personas GREEN or resolved YELLOW. Plan complete, ordered, agent-ready.

**4 — Linear Setup**
The build plan becomes real, trackable issues — with an explicit permission contract for the model before it touches anything: read assigned tasks only, status updates only on assigned work, comment on completion, never close a task without my confirmation.
> **Gate:** All tasks in Linear, tagged by phase, with acceptance criteria. Contract defined.

**5 — Local Setup + Handoff**
Environment and secrets get verified *before* the model is briefed, not after something breaks — pre-flight check that every secret/env var loads correctly, `.gitignore` covers everything it should, and the model re-verifies live docs before starting.
> **Gate:** Secrets verified. Model briefed and confirmed. Docs re-checked. Ready to build.

**6 — Execution Loop**
The actual build — one task at a time, audited before it's marked done: does output match the spec (not just the task), did anything break upstream, are tests passing, were any secrets logged or exposed (rotate immediately if so).
> **Gate:** All tasks complete. All Linear issues closed with summaries. Run final E2E before declaring the project done.

## Persona review — pressure-testing before code exists

At the Spec and Build Plan phases, you pick 2–3 personas (Project Manager, Senior Developer, Software Architect, Security Engineer, DevOps SRE, Cost FinOps, End User, QA Test Engineer, Data Engineer) and run each of them through the same prompt:

> *"Review this spec as a [persona]. Your job is not to approve it — your job is to find what is wrong, missing, or naive. List every assumption that could be false. Rate viability: GREEN (proceed), YELLOW (proceed with listed changes), RED (do not proceed — explain why). Do not soften your assessment."*

Each persona's verdict gets logged as a GREEN / YELLOW / RED traffic light in the UI. A single unresolved RED is a hard stop on the gate for that phase — the workflow is built so that "the AI said it's fine" is never sufficient on its own.

## Mid-project feature creep, handled up front

A persistent banner states the rule before it's ever needed: new features that show up mid-execution are either **minor → roadmap** (deferred, don't destabilize the current build) or **major → full re-audit** (back through spec/persona review, not bolted on). It's a small thing, but it's the difference between a build plan staying trustworthy and slowly rotting.

## Retrospective

After phase 6, a retrospective block asks the five questions that actually change how the next project goes: what worked, what caused the most friction, whether the spec held up or needed major revision, whether any cost or service choices were wrong, and what to change in the workflow next time.

## Features

- Six collapsible phase sections with scroll-spy navigation
- Per-phase checklists that persist checked/unchecked state while you work through them
- Copy-to-clipboard prompt blocks for every phase-specific prompt
- Audit checklists distinct from the main checklist (7 items at Spec, 6 at Build Plan, 6 per-task at Execution)
- Persona review picker (max 3 at a time) paired with a GREEN/YELLOW/RED outcome selector
- Explicit exit gates on every phase
- End-of-project retrospective with 5 guided reflection prompts

## Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Icons | lucide-react |
| Deployment | Vercel, with SPA rewrite config in `vercel.json` |

## Local development

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build   # → dist/
```

Push to GitHub, import into Vercel — auto-detects Vite, no config changes needed. Every push to `main` redeploys.

## Status

Live, and actively used to run every subsequent project in this portfolio from idea to shipped build.

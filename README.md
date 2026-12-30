# MonoSpec — AI Software Specification & Architecture Workspace

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-111113?style=flat-square&logo=vercel)](https://mono-spec.vercel.app)
> **Part of the FETO Ecosystem** — *Fast execution · Engineered foundations · Turnkey delivery · Orchestrated workflows*

**MonoSpec** is a monochrome, stage-aware software specification workspace built with **Next.js 16**, **React 19**, **Zustand**, and **Supabase** — turning rough product ideas into structured deliverables across **6 engineering stages** (with bilingual EN / AR support).

## Preview

![MonoSpec Live Workspace](docs/screenshot.png)

## The 6 Delivery Stages

| Stage | Deliverable Focus |
| --- | --- |
| **01 · Technical Analysis** | SRS topology, ER model, integration matrix & phased milestones |
| **02 · UI/UX Design** | Information architecture, tokens & Figma-ready HTML/Tailwind snippets |
| **03 · Software Engineering** | TypeScript API contracts, Zod validation & PostgreSQL migrations |
| **04 · QA & Testing** | Gherkin BDD scenarios, edge-case matrices & security checks |
| **05 · Content Strategy** | Bilingual English / Arabic UX microcopy & notification tables |
| **06 · DevOps & SRE** | Docker manifests, CI/CD pipelines & incident response runbooks |

## Key Features
- **Free Multi-Provider AI Streaming (`/api/chat`):** Supports **`GEMINI_API_KEY` (`gemini-2.5-flash`)**, **`GROQ_API_KEY` (`llama-3.1-8b-instant`)**, **`OPENAI_API_KEY`**, plus a built-in **zero-key offline template streamer** so it works out of the box.
- **Health Endpoint (`/api/health`):** Reports configured provider status cleanly without exposing keys.
- **Split / Canvas / Chat Modes:** Switch layouts instantly, export the active stage as **Markdown (`.md`)**, or copy Figma-ready frames.
- **Company-Scoped Context Conditioning:** Retrieve historical reference specs from Supabase to keep tone, compliance, and depth consistent.

## Run Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

Optional `.env.local` (leave blank to run offline template mode):
```env
GEMINI_API_KEY=your-free-gemini-key
GROQ_API_KEY=your-free-groq-key
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

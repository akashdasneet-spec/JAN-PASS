# Antigravity Multi-Agent Workflow & Delegation Strategy

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Environment:** Google Antigravity IDE & CLI  

---

## 1. Multi-Agent Ecosystem Architecture

To execute the JAN-PASS blueprint efficiently without file collision, token degradation, or conflicting code edits, project responsibilities are delegated across specialized **Antigravity Subagents**:

```
                               ┌────────────────────────────────┐
                               │       LEAD AGENT (Architect)   │
                               │  - Oversees overall plan       │
                               │  - Manages Git checkpoints     │
                               │  - Reviews cross-module PRs    │
                               └───────────────┬────────────────┘
                                               │
         ┌───────────────────┬─────────────────┼─────────────────┬───────────────────┐
         ▼                   ▼                 ▼                 ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌───────────────┐ ┌───────────────┐ ┌─────────────────┐
│ Research / Data │ │   Backend Agent │ │ Frontend Agent│ │    AI Agent   │ │ QA & Browser QA │
│   (Read-Only)   │ │  (FastAPI & DB) │ │ (Next.js & UI)│ │ (Gemini & Prompts) (Playwright)  │
└─────────────────┘ └─────────────────┘ └───────────────┘ └───────────────┘ └─────────────────┘
```

---

## 2. Agent Subagent Roles & Tool Access Matrix

| Subagent Role | Primary Responsibility | Directory Isolation | Key Tools Authorized |
| :--- | :--- | :--- | :--- |
| **Architect (Lead)** | System architecture, implementation plan, Git checkpoints, final integration. | Root workspace | All tools (`write_to_file`, `replace_file_content`, `run_command`, `invoke_subagent`). |
| **Research / Data Agent** | Sourcing NSFDC PDFs, verified government facts, seed JSON creation. | `docs/`, `backend/app/seeds/` | `search_web`, `read_url_content`, `view_file`, `write_to_file`. |
| **Backend Agent** | FastAPI routes, deterministic rules engine, financial engine math, Supabase schema. | `backend/` | `write_to_file`, `replace_file_content`, `run_command` (pytest). |
| **Frontend Agent** | Next.js UI, Tailwind CSS, shadcn/ui components, Leaflet maps. | `frontend/` | `write_to_file`, `replace_file_content`, `run_command` (npm test). |
| **AI Systems Agent** | Gemini API gateway, system prompt engineering, Pydantic schemas. | `backend/app/ai/` | `write_to_file`, `replace_file_content`. |
| **QA & Browser QA Agent** | Unit testing, integration testing, Playwright E2E browser automation. | `tests/`, `e2e/` | `run_command` (playwright, pytest), `view_file`. |

---

## 3. Conflict Prevention & Collaboration Protocol

1. **Strict Path Isolation:** Subagents are restricted to their designated directory subtrees (`frontend/` vs `backend/` vs `docs/`). No two agents edit the same file simultaneously.
2. **Contract-First Development:** Before starting code, Backend and Frontend agents agree on the JSON API contract (Pydantic/TypeScript interfaces).
3. **Reactive Wakeup:** Agents rely on Antigravity's asynchronous notification system rather than polling background tasks in loops.
4. **Git Checkpoint Gatekeeping:** Lead agent verifies clean automated test passes before merging subagent work into `main`.

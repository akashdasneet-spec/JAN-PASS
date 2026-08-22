# Git Branching, Checkpoint & Rollback Strategy

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Branching & Worktree Architecture

To keep the `main` branch continuously buildable and SIH-ready, all development occurs in isolated feature branches or Git worktrees:

```
  main (Production / Stable SIH Ready)
   │
   ├──► feat/slice-1-matching-engine
   ├──► feat/slice-2-financial-simulator
   ├──► feat/slice-3-gis-partner-router
   ├──► feat/slice-4-ai-integration
   └──► feat/slice-5-pwa-dossier
```

---

## 2. Commit Message Conventions (Conventional Commits)

Every commit must follow standardized formatting to maintain clean, searchable audit history:

* `feat(rules): implement NSFDC term loan income eligibility check`
* `feat(financial): add reducing balance EMI formula with female interest rebate`
* `feat(gis): integrate Leaflet OpenStreetMap partner marker rendering`
* `fix(ai): add fallback to pure form mode on Gemini 429 rate limit`
* `docs(official): add verified facts from NSFDC 2026 guidelines`
* `test(e2e): add Playwright test script for student loan workflow`

---

## 3. Mandatory Checkpoint Protocol

Before executing any multi-file code modifications or subagent invocation, the Lead Agent MUST execute a Git Checkpoint:

```bash
# Create automated checkpoint tag before major refactor
git add .
git commit -m "checkpoint: pre-financial-engine-refactor"
git tag -a "checkpoint-$(date +%Y%m%d-%H%M%S)" -m "Pre-refactor state"
```

---

## 4. Emergency Rollback Protocol

If a subagent generates broken code, introduces lint errors, or fails automated tests:

```bash
# 1. Discard uncommitted changes in working directory
git reset --hard HEAD

# 2. Revert to latest clean checkpoint tag
git checkout checkpoint-20260822-190000

# 3. Clean untracked files
git clean -fd
```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
<!-- BONGO-ACADEMY-GOVERNANCE-BEGIN -->
# Bongo Academy engineering instructions

Repository layout: `frontend/` (Next.js), `backend/` (planned Go), `docs/` (specifications). Run frontend commands from `frontend/`. The existing generated Next.js instructions remain intact: their `node_modules/next/dist/docs/` reference is relative to the Next.js project, now `frontend/node_modules/next/dist/docs/` from repository root. Preserve CLAUDE.md. Read `docs/ROADMAP.md` for approved sequence and `docs/LEARNING.md` for teaching.

- Read docs/PROJECT_STATUS.md and the currently approved ticket. Read only applicable specs and ADRs; docs/ARCHITECTURE.md contains engineering governance and technical specifications; docs/DECISIONS.md is the canonical decision register. Read only the applicable sections. If required context is missing, stop and ask the owner.
- Work on one explicitly approved ticket; permission to inspect, write, stage, commit, push, branch, install, migrate, deploy or continue is separate. Never infer permission from this file. Verify tool-specific restrictions. Do not bypass hooks, signing or sandbox restrictions.
- Inspect Git and relevant files before work; preserve existing changes and untracked files. No destructive commands, broad staging, unrelated refactors, external transfers, secret reads or real-data fixtures. No source/DB changes in documentation tickets. Keep the generated Next.js instruction block and CLAUDE.md reference.
- Use the accepted architecture: Go modular monolith owns domain and auth; PostgreSQL tenant constraints; existing Next.js/TS/Tailwind frontend. Separate transport/domain/persistence where useful. Do not add libraries or infrastructure without justification and approval. Do not change accepted decisions without an explicit superseding decision.
- Protect academy isolation, role/relationship/purpose authorization and private minors. Scout queries must authorize filtering, ranking, counts and projection. Do not expose real player data, invent validated scoring, bypass consent, or rewrite finalized evidence. Use synthetic data only until relevant release gates are approved.
- Keep changes small. Add or update relevant tests only when permitted. Report actual commands, exit codes, passed/failed/skipped checks, known limitations, files and diffs. No claim of tests not executed. Never declare production readiness from a local success.
- One writer per tree. Independent reviewer inspects actual diffs and reruns authorized checks. Update handoff/status only when authorized; otherwise report in conversation. Stop on unexpected state or contradiction. On quota interruption, verify actual state before continuation.
- Teach the owner the important flow, invariants and diagnostic steps. Stop after the authorized ticket and report evidence plus a proposed next action; no automatic progression or integration.
<!-- BONGO-ACADEMY-GOVERNANCE-END -->

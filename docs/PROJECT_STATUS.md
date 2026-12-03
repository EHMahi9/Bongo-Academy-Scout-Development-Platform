# Project status — Baseline v1.0

Status at documentation preparation, 2026-12-03. The architecture planning milestones were accepted (12/12, 154 tracked decisions); this is not an implementation completion percentage. Historical repository results below come from supplied reports, not independent access.

| Item | State | Evidence or limitation |
|---|---|---|
| BONGO-001 | Reported | Initial audit; not independently reproduced |
| BONGO-002A and F1–F4 | Accepted and closed | F1: 38 removed libc properties / 114 lines; cause unknown. F2: lockfile restored, six fictional records, Python exercise intentionally deleted by owner. F3: seven staged paths, 12 matching full hashes. F4: one local commit; seven reported blob matches. Earlier reporting limitations retained. |
| Frontend migration | Reported completed | Source, public, config, dependencies relocated; 20 moved-file and 4 retained-root hashes match; 23 relative dependency links preserved; lint and local tsc exit 0; owner saw application launch. |
| Migration checkpoint | Reported committed and pushed | 994a9f4be013e564a81f349578f8d22374a10617, parent d179238ed04322812e19cd1181825dd89670836c. |
| BONGO-002B | Documentation preparation / transfer pending acceptance | Prior Batch 01 blocked on path before writes; this consolidated proposal replaces that process. No claim of acceptance before owner review. |
| BONGO-003 | Pending | Toolchain support, reproducible environment, remaining verification |
| BONGO-004 onward | Pending | Go, PG, features not implemented by this work |
| Real-data pilot | Blocked | Applicable security, privacy, safeguarding, football and operational gates |

## Current reported repository

Root `/mnt/d_drive/Code/NEXT JS/bongo-academy`, branch `main`, expected HEAD `994a9f4be013e564a81f349578f8d22374a10617`, subject `refactor: reorganize project into frontend and backend structure`. Prior synthetic checkpoint `d179238ed04322812e19cd1181825dd89670836c`, parent `76c320a2498b1c8881f811fd8b225520ae51b256`. Local origin/main reportedly now equals 994a9f4 (ahead/behind 0/0); remote freshness not independently checked. Migration report includes an initial no-push statement followed by a successful push statement; sequence/authorization not independently established. No further push authorized. README.md intentionally unstaged; index reportedly empty; package manifest formatting carried through migration commit. Empty backend/docs local directories are not tracked. Confirm actual state at preflight, report discrepancies, do not rewrite history.

Current prototype under `frontend/`: Home and Players routes, Navbar, PlayerCard, typed six fictional players 9001–9006 with no overall ratings. No Go server, database schema, authentication or API from this work. Lint and TypeScript check reported successful after relocation; browser launch reported by owner. Production build, complete runtime and reproducible dependency installation remain unverified. Historical toolchain (not current verification): Next 16.3.5, React 19.2.8, Tailwind 4.3.3, TS 5.9.3, ESLint 9.39.5, Node 20.20.2, npm 10.8.2, Go 1.22.2, PostgreSQL 16.15, Docker 29.10.1, Python 3.12.3. Verify supported versions before use. Model gpt-6-luna via github-copilot reported in F1–F4; token/request counts unavailable. No claim about current provider availability.

## Known issues / maintenance register

| ID | Issue | Priority / action |
|---|---|---|
| TD-001 | CRLF and mixed endings | Low; owner deferred normalization; separate maintenance approval |
| TD-002 | Incidental README and package manifest formatting | Low; README unstaged; manifest preserved in migration commit. Do not normalize or overwrite owner changes. |
| TD-003 | Clean dependency installation/reproducibility untested | Medium; BONGO-003 |
| TD-004 | Production build and full runtime checks outstanding | Medium; BONGO-003; lint/tsc and launch already reported |
| TD-005 | Remote checkpoint independently unverified; backups still need plan | Medium; reported push succeeded; no automatic remote action |
| TD-006 | Agent usage measurements unavailable | Low; report actual telemetry or unknown |
| TD-007 | F4 A/M inventory mismatch; migration report counts vary | Low; verify only if relevant during next preflight; no history rewrite |
| TD-008 | Exact original ADR wording and some original test mappings unavailable | Medium; retain source-fidelity limitations, reconcile original records when available |
| TD-009 | Root AGENTS.md Next documentation path stale after migration | Resolve via the approved documentation addendum; preserve original generated block |

Release-blocking anticipated risks: tenant leakage, minor privacy/consent, data corruption, invalid scores, unsafe migrations, incomplete recovery, unsupported toolchain and missing production operational ownership. These are risks, not observed defects.

## Handoff

One active writer. At next approved ticket, read AGENTS.md and relevant specification sections, verify actual HEAD/index/diff, confirm permission, implement only scope. Record ticket, allowed operations, base HEAD, actual changed paths, checks and exit codes, blockers, usage, review/acceptance and next permitted action. No automatic Git integration or feature work. Next planned ticket BONGO-003 after documentation review and owner acceptance; BONGO-004 starts Go HTTP after environment verification.

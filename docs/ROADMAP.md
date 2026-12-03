# Development roadmap and scope control

All tickets below are proposals for execution unless separately approved. Preserve IDs; split large tickets into named subtickets without reusing IDs. BONGO-002B is documentation-only. The earlier four-batch transfer was blocked before writes and is replaced by this consolidated seven-file proposal. Product requirements and gates apply as features are built, not postponed to Phase 08.

| Phase | Tickets | Exit objective |
|---|---|---|
| 00 | 001, 002A, 002B, 003 | Verified repository baseline, engineering docs, reproducible environment |
| 01 | 004–007 | Go HTTP foundation, PG and Next connection |
| 02 | 008–011 | Identity, academy policies, players, teams and assignments |
| 03 | 012–015 | Protocols, raw attempts, evidence UI/history, corrections/audit |
| 04 | 016–019 | Consent/grants, authorized discovery, Scout Evidence Card, revocation tests |
| 05 | 020–023 | Training, attendance, match stats, development timeline |
| 06 | 024–027 | Bilingual mobile/a11y, quality and synthetic MVP |
| 07 | 028–035 | Talent Hunt (after core evidence) |
| 08 | 036–041 | Controlled real-data readiness |

## Master backlog

- BONGO-001 initial repository audit; BONGO-002A read-only baseline and F1–F4 follow-ups (accepted); BONGO-002B consolidated engineering documentation (after the frontend relocation checkpoint); BONGO-003 reproducible environment/toolchain checks and baseline lint/typecheck/build.
- BONGO-004 Go HTTP/health foundation; 005 PostgreSQL and Goose migrations; 006 synthetic fixtures; 007 Next-to-Go connection.
- BONGO-008 auth and opaque sessions; 009 memberships and policies; 010 players/positions; 011 teams/coach assignments/tenant boundary.
- BONGO-012 assessment protocols; 013 raw attempts and finalization; 014 assessment UI and history; 015 corrections and audit.
- BONGO-016 sharing permissions/grants; 017 authorized scouting search; 018 Scout Evidence Card; 019 revocation/privacy regression.
- BONGO-020 training; 021 attendance and concurrency; 022 basic match/appearance statistics; 023 player development.
- BONGO-024 bilingual experience; 025 mobile, accessibility, network handling; 026 security/contract/end-to-end verification; 027 synthetic demo and feedback.
- BONGO-028 recruitment specification/model; 029 event/public pages; 030 accountless applications/status; 031 eligibility/permissions/capacity; 032 trial shared evidence; 033 human decisions; 034 offers/enrolment; 035 recruitment privacy/concurrency/E2E.
- BONGO-036 runtime RLS/privileges full verification; 037 production MFA/step-up; 038 privacy impact assessment and Bangladesh legal review; 039 backup/retention/incident recovery; 040 coach protocol validation; 041 final pilot gate.

First portfolio milestone: coach records comparable evidence, authorized scout searches and views provenance, revocation works. Synthetic core MVP follows; recruitment is an accepted extension, not a dependency for a core-only pilot. Real data must not be used before applicable gates even if the numerical order changes. Security, privacy, bilingual, tests and audit are incremental cross-cutting requirements. Advanced analytics, offline private storage, match signup, scout introductions/shortlists, guardian self-service, Assessment Day, goals, physical measurements/photos and broad exports are deferred; never expose bulk private scout records. No new features from deferred items without approved scope.

Earlier illustrative estimates, not commitments: 4 focused hours/day; signature demonstration 19–33 days, core 28–49, core plus recruitment 36–64; external legal and coach validation excluded. Revise using actual effort, complexity and learning. Token scenarios were speculative (core 6–20M cumulative processed tokens, with recruitment 10–35M, including repeated context; not billable or free quota predictions). No measured budget yet.

## Ticket workflow

Ticket template: ID/title; status; dependencies; objective; in scope; out of scope; ADRs/requirements; acceptance criteria; allowed operations; verification/evidence; learning; risks; owner acceptance; proposed next action. Do not create empty ticket stubs for all backlog items; detail just-in-time.

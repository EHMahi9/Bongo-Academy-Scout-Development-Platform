# Bongo Academy — Architecture and engineering specifications

Baseline v1.0 (accepted 2026-12-03). Consolidated from the prepared BONGO-002B source; not a new architecture approval. Canonical decision IDs and summaries are in [DECISIONS.md](DECISIONS.md). Current evidence and unresolved maintenance issues are in [PROJECT_STATUS.md](PROJECT_STATUS.md). Roadmap and teaching are in [ROADMAP.md](ROADMAP.md) and [LEARNING.md](LEARNING.md).

## Repository layout

- `frontend/`: existing Next.js application, package manifest, lockfile, config, app, public, locally installed node_modules; use frontend as working directory for Next commands.
- `backend/`: Go application, presently empty as reported; planned `backend/go.mod`, `backend/cmd/api/main.go` and feature modules under `backend/internal/`; create only as needed in future tickets.
- `docs/`: architecture, decisions, roadmap, status and learning documents. Future OpenAPI contract and ticket specs can be introduced when authorized.
- Root `README.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.git/` remain root-level. Empty folders are not tracked by Git.

The following sections preserve the earlier substantive source, including explicitly provisional parameters and future work.

## Product and scope

Bongo Academy Scout & Development Platform connects academy football development and authorized scouting. Five capabilities: Recruit (Talent Hunt, later), Manage (academies/teams/players), Develop (training/matches/personal progress), Evidence (traceable assessments), Scout (permission-bound discovery). Signature: Scout Evidence Card. Tagline: Develop locally. Discover through evidence.

Target initial synthetic grassroots pilot: Dhaka/Savar academy scenario, about 60–100 fictional players, 3–5 coaches, U13/U15/U17/U19 groups, proposed age 12–21; Android phones, cones and stopwatch. These are planning assumptions, not validated demand or protocol norms. Validate through synthetic demonstrations with coaches/scouts before real enrollment. No public player directory, talent prediction, youth ranking or automatic selection. Coach-to-scout vertical slice precedes broader operations. Real-data pilot blocked pending legal/privacy/football/security/operations readiness.

Primary stories: academy admin manages teams and memberships; assigned coach records attendance and comparable assessment attempts; authorized scout filters by age/position and current valid evidence, sees method/date/provenance and limitations; player views own development if appropriately linked; academy manages guardian permissions; later recruitment applicant applies without account and academy decides offers through a human process. Scouts cannot see private contact details or directly contact minors; introductions later academy-mediated. No automatic player accounts. Admin is not automatically an assigned coach. Public Talent Hunt lists events, not applicant identities.

MVP: invitations/session identity, academy/teams/player records, evidence protocols and raw attempts, finalize/correct, sharing/grants, scout search/card, training/attendance, basic match statistics, development timeline, bilingual mobile experience and verification. Assessment Day, goals, guardian portal, private offline sync, advanced analytics, match signup, broad exports and scout shortlists/introductions are deferred. Synthetic demo can be shown only with appropriate permission; no real records in development tools. Never turn demo normalized scores into validated claims.

---

## System architecture

Accepted baseline v1.0. Go feature-based modular monolith with native net/http, PostgreSQL shared schema, pgx then sqlc, Goose migrations. Existing Next.js App Router/React/TypeScript/Tailwind preserved and evolved. REST v1/OpenAPI 3.1.2 contract-first. Go is the authority for identity, policy, persistence and business rules. Native local development intended Next :3000, Go :8080, PG :5432; same-origin proxy for browser requests; UTC storage, Asia/Dhaka presentation. UUID business keys. No microservices, Kafka, Redis, Kubernetes, competing Next authentication or direct Next-to-PG access unless separately justified and approved. Exact toolchain, proxy configuration, decimal strategy and UUID version remain to be verified/selected.

Browser → Next UI (same-origin API) → Go transport (auth/CSRF/request policy) → feature service (domain, authorization, transaction) → pgx repository → PostgreSQL. Server-rendered authorized data can use a trusted Go origin with necessary credentials; no private shared cache. Pure evidence engine functions validate/aggregate/score/compare; assessment and future trial persistence remain separate. Scout search is an authorized read projection, not a second source of player truth. Cross-tenant scout access must use narrow verified scope; tenant context alone is not enough. DB constraints/RLS complement, not replace application policy.

Proposed Go boundaries under `backend/`: `cmd/api/` entry; `internal/` auth, academy, teams, players, training, matches, assessments, evidence, scouting, development, privacy, recruitment; shared HTTP/error/DB infrastructure where actually needed. Prefer feature-level handler/service/repository where helpful; no empty package scaffolding or unnecessary interfaces. Keep transactions explicit, context propagation, error mapping and injected clock for tests. Use parameterized SQL. Pure logic does not import HTTP or PG. Feature boundaries reduce some change coupling, not shared process failure. Operational resilience: health/readiness endpoints without sensitive details, structured redacted logs, request IDs, controlled suspension, tested backups and rollback. Production architecture not yet provisioned.

Implementation sequence follows ROADMAP.md. Security and contract tests accompany each relevant slice. Establish local reproducibility in 003 before 004. Go learning is part of every major ticket, not a separate competing codebase.

---

## Code map — current reported frontend and planned modules

Actual paths reported after the frontend relocation, not independently inspected by package author:

| Path | Responsibility |
|---|---|
| frontend/app/layout.tsx | Root layout, metadata, Navbar, children |
| frontend/app/globals.css | Global Tailwind/theme styling |
| frontend/app/page.tsx | Public prototype hero and players link |
| frontend/app/components/Navbar.tsx | Home and Players navigation |
| frontend/app/components/PlayerCard.tsx | Typed player view; optional rating guarded |
| frontend/app/players/page.tsx | Six fictional demo records, maps to PlayerCard |
| frontend/app/types/player.ts | Prototype player and position/foot types |
| AGENTS.md / CLAUDE.md | Root Next.js generated instructions / reference; frontend-relative paths now resolve under frontend/ |

Planned future boundaries (not existing files): Go cmd entry point + internal feature modules for auth/academy/teams/players/training/matches/assessments/scouting/development/privacy/recruitment, shared DB/HTTP infrastructure. Handler parses and responds; service enforces domain/authorization and coordinates transactions; repo performs parameterized persistence; pure evidence functions validate/aggregate/score. Create only what the ticket needs. Frontend feature folders, UI/layout/shared components, API client, message dictionaries and generated contract types emerge incrementally. See ARCHITECTURE.md and the Frontend architecture section after installation. No empty package scaffolding.

---

## Football domain and business rules

### Academy, identity and eligibility

Academy is the tenant. Users hold active memberships with role and scope. Player profile belongs to an academy and may be linked to a verified account; account status, player status and visibility are independent. Team membership and coach assignment history retain start/end and team identity. Assigned coach accesses their authorized players; academy admin manages membership/teams, not automatically an assessment coach. Scouts have explicit access grants, purpose/field limits and current consent. Player own view requires verified link. Guardian authority is separately verified, not inferred from a name or phone. Date of birth is stored as date; age computed at relevant date. Team age group and competition eligibility cutoff are distinct. Product age policy under18 is conservative pending local legal review. Positions: GK, CB, LB, RB, LWB, RWB, CDM, CM, CAM, LM, RM, LW, RW, CF, ST. Primary and secondary positions; winger query LW/RW, optional primary-only. Historical prototype position strings are not yet migrated.

### Training and attendance

Training lifecycle draft → scheduled → completed or cancelled (state transitions explicitly enforced). Roster snapshot prevents later team changes rewriting history. Attendance unique session/player; present, late, absent, excused, unmarked. Unmarked is not absent. Cancelled sessions excluded. Attendance rate = (present + late)/(present + late + absent), zero denominator unavailable, not zero. Excused/unmarked excluded from rate and shown separately as appropriate. Completion with unmarked entries needs an explicit product decision; no silent bulk marking. Corrections require authorization/revision/audit; retain provenance. Date/time UTC storage, local display.

### Matches

Match scheduling, roster/appearance and basic stats separate from standardized assessment evidence. Minutes nonnegative bounded by match duration; unused sub zero minutes; unknown stats null (not zero). Nonnegative counts; shots on target ≤ shots; validate definitions and units. Completed matches and corrections preserve provenance and audit. Do not treat match observation as stopwatch evidence. Do not infer missing performance as zero. Full match signup later.

### Evidence and sharing

Hybrid measured and structured coach observations remain distinct. Latest valid comparable evidence, not best historical result, determines search. Provisional freshness 90 elapsed days. Individual comparable baseline rather than youth leaderboard. No overall player rating. Assessment Day batch workflows after MVP. Minor records private by default: verified guardian authority and assent for disclosure under18, active consent and scope; objection suspends; review on adulthood. No direct scout contact or public youth profile. Read the Security architecture section and the Scout Evidence Engine section for operational details. Rules and test scenarios must be implemented incrementally and checked at feature acceptance.

---

## PostgreSQL design

Planning schema, not executed DDL or final ERD. PostgreSQL shared schema, academy_id on tenant-owned relations; `UNIQUE (academy_id,id)` where needed to support composite FKs `(academy_id,player_id)` etc. Global users distinct from academy-owned players. UUID business entities; exact v4/v7 selection open. 3NF with justified redundancy, lookup codes/smallints where appropriate, relational first and limited validated JSONB for protocol configuration/context. NUMERIC/exact decimals for measurements, timestamptz UTC, DATE for DOB, BYTEA hashes. Avoid implicit floating-point scoring. UUIDs not authorization. RLS designed now, verified before real data; runtime role not table owner, superuser or BYPASSRLS. Transaction-local verified tenant setting, fail closed on missing context, pooled connections must not leak it. Scout cross-tenant access via narrow authorized query/policy, never blanket bypass. Separate development, test and production DBs/migrator/runtime roles. Goose migrations, fresh and upgrade/recovery verification; never reset production.

### Candidate relations (names/columns subject to contract and migration tickets)

| Relation | Main responsibility and invariants |
|---|---|
| users | normalized unique email, password hash, status/language, verification metadata |
| sessions | random opaque token hash, expiry, revoked, meaningful last activity |
| academies | tenant identity/status/settings |
| academy_memberships | academy/user/role, active uniqueness, historical lifecycle |
| academy_invitations | hashed single-use token, purpose, expiry, membership/link scope |
| teams | academy, age group, lifecycle |
| players | academy, optional linked user, tenant-local ref code, DOB, name, foot, joined/status; no overall score |
| positions | stable position lookup |
| player_positions | tenant/player/position, primary flag; partial unique primary, service ensures required primary |
| team_memberships | tenant/player/team history; no overlapping primary membership where required |
| coach_assignments | academy/team/coach/time bounds and scope |
| physical_measurements | deferred candidate, no unnecessary body/health data |
| training_sessions | tenant/team/time/state/roster context |
| attendance_records | unique session/player, status/revision/correction provenance |
| matches | academy/team/opponent/schedule/duration/state |
| match_appearances | unique match/player, minutes, roster status |
| match_stat_definitions | validated stat codes/units/rules |
| match_statistics | appearance/stat definition/value with null semantics and checks |
| attributes | stable football attribute taxonomy |
| assessment_protocols | protocol family/attribute |
| protocol_versions | published immutable version, method/unit/comparison group/config |
| assessments | academy/player/protocol version/assessor, observed/created/finalized times, context/state, aggregate raw/optional score/scoring version, supersedes |
| assessment_attempts | typed measured values, attempt order/validity, unique attempt per assessment |
| scoring_rule_versions | deterministic algorithm/params/reference group/validation status |
| guardians | minimal verified authority subject record |
| guardian_relationships | tenant/player/guardian, verified authority and validity/suspension |
| sharing_consents | player/purpose/fields/scope/validity/revocation, authority provenance |
| scout_access_grants | actor/academy/purpose/scope/expiry/revocation |
| audit_events | tenant/actor/action/target/time/redacted details; atomic critical writes |

Security refinements: password_reset_tokens, player_assents, mfa_credentials, recovery_codes; idempotency_keys/platform_security_settings candidates. Recruitment tables in the Recruitment section below. Deferred goals/revisions, shortlists/introduction requests, assessment events. Exact schema/table count not frozen. Do not create tables merely because mentioned.

### Relationships, integrity and transactions

Academy 1:N teams/players/memberships; users N:M academies via memberships; player N:M positions/team histories; teams N:M coaches through assignments; training/match records reference tenant-consistent player/team; assessments reference immutable protocol version and player/assessor; attempts belong to assessment; sharing and grants are independent conditions. Enforce tenant composite keys and unique business identities; validate scope in service. Finalized measurements immutable: create replacement record referencing predecessor, unique successor with transaction lock, same academy/player, no cycle, atomic audit; void with reason, exclude from eligible search. Concurrent replacement and revoke tests. Archived/erased data controlled by retention policy, not ad-hoc cascade. Derived authorized Evidence Card, no separate denormalized truth table.

Index candidates: academy/player/protocol/observed time; academy/protocol/player/observed; academy/team/time; active memberships; consent academy/player/purpose; grant user/academy; audit tenant/time. Avoid redundant PK indexes and moving time predicates in partial indexes. Rank latest eligible evidence before threshold. Use EXISTS or bounded joins for authorization, no stale authorization cache. Re-evaluate permissions per page/request. Measure with synthetic queries before tuning. Critical mutations transactionally include domain state, idempotency and audit. Concurrency cannot be proved by application race detector alone.

Migration/test policy: isolated test DB verified by actual connection target and privileges, no production secrets or data; runtime non-owner, missing context and pooled reuse tests; apply empty schema and upgrade paths, test rollback/recovery where supported, record irreversibility. Retention/erasure and backup reconciliation require approved legal/operational design. No actual SQL migration or DB change in documentation batch.

---

## Security architecture

Target ASVS 5.0.0 Level 2 plus selected stronger controls, not certification. Synthetic only until applicable gates. Threats: cross-tenant access, role overlap/privilege escalation, session theft, CSRF, replay, invitation races, unauthorized filters/counts, stale grants, guardian dispute, youth disclosure, injection, audit loss, restore reintroducing revoked data, agent leakage. Treat authn, authz and data disclosure as separate decisions.

### Identity and sessions

Invitation-only accounts; normalized unique email, generic responses for account recovery. Argon2id password hashing, candidate 64 MiB/3 iterations/parallelism 1 benchmark under concurrent load. Password-only minimum 15, support at least 64, block compromised passwords, no arbitrary composition/periodic rotation, paste allowed. Proposed invite 48h/reset 30m; cryptographically random single-use hashed tokens atomically consumed, no enumeration. Session random opaque 256-bit token, SHA-256 hash in DB, no raw token logs. 2h idle and 24h absolute; idle meaningful activity not polling. Rotate at login/privilege changes; password reset/change revokes sessions; logout/all and individual revocation. Production `__Host-bongo_session` Secure HttpOnly SameSite=Lax Path=/ no Domain; separate local development settings. Same-origin Go auth and CSRF session-bound token + verified Origin (pre-auth flow as needed); no wildcard credentialed CORS. TLS/HSTS/CSP and appropriate browser headers in production. No JWT/client localStorage auth as default.

MFA design now, required for privileged production and operators/admins/scouts/coaches accessing minor records; TOTP candidate with encrypted secret and hashed recovery codes, passkey evaluation later. MFA challenge not full authenticated session. Step-up for sensitive actions (proposed 10 min), independent review where needed; no self-approval, block if reviewer unavailable. Recovery changes revoke affected sessions; test abuse cases.

### Authorization and tenancy

RBAC roles + ABAC attributes + ReBAC relationships + explicit grants. Native Go feature policies. Check actor status, academy status, active membership/assignment, resource tenant, purpose, scope and consent/assent; role union cannot bypass relationship/purpose. Admin is not automatically coach. Player linked account only own authorized data. Guardian verified authority, limited scope. No raw cross-tenant ID access; composite FKs and RLS defense in depth, runtime restricted role and transaction-local context; missing context fail closed. Narrow cross-tenant scout query, not unrestricted ORM/SQL read. Authorize search criteria, filtering, ordering, counts, cursor continuation and field projection, not just final fields. Separate scout DTOs, opaque reference audience-scoped candidate, not authorization token. No bulk scout export. Deny-by-default; 401 unauthenticated, 403 known forbidden, 404 concealed resource. Never reveal existence through errors or counts.

### Abuse, audit and emergency

Native rate limiters with persistence where necessary; candidates login 5/account/15m plus IP/progressive controls, recovery 3/hr, invites 10/IP/15m, scout 30/min, general 120/min; benchmark and refine, avoid lockout abuse. Idempotency on critical submissions; scoped fingerprint and concurrency transaction, no response replay without current auth. Audit security/critical business events atomically with mutations; actor/tenant/action/target/time, redacted reason/request ID, no tokens/passwords/private raw request bodies. Limit access and test audit failure rollback. Emergency global scouting suspension and targeted revocation; re-check current policy on every request. Revocation effective for subsequent requests after commit; in-flight behavior requires explicit semantics, previously viewed information cannot be recalled. Incident response detect/contain/investigate/notify/recover with qualified safeguarding/privacy/legal support.

Before real pilot: threat model, ASVS applicability/traceability and actual results; RLS and privilege checks, MFA/step-up, independent review, privacy impact and local legal review, verified consent/assent workflow, retention/erasure/backup restoration, incident and emergency plans, protocol validation. Do not treat this design as compliance or production approval.

---

## Privacy, safeguarding and data lifecycle

Product rule: under18 private by default, guardian authority verified through a controlled manual workflow and player assent for disclosure; objection/dispute suspends sharing. This is a conservative product decision, not a definitive statement of Bangladesh law. At adulthood review permissions and adult consent; verify local legal basis, age rules, lawful processing, cross-border hosting and notices with qualified review before real data. Consent is not automatically the legal basis for every operation.

Separate purposes: ACADEMY_OPERATIONS, PLAYER_DEVELOPMENT, SCOUT_DISCLOSURE; future introductions/media/portability distinct. Record authority, scope/fields, purpose, effective time, expiry/revocation and provenance; neither a scout grant nor guardian approval alone suffices. Scout search requires active account and academy, grant, consent, required assent/authority, field scope, no emergency suspension. No public minor profile, direct contact, exact DOB, phone, address, school, guardian info, photo, private notes, medical information or hidden attributes/counts. No tracking/session replay/ads on private experience. Avoid NID or excessive identity proof by default. Collect minimum data; defer body/photos/health unless justified. Synthetic fixtures only, including demos and AI tools.

Consent withdrawal: subsequent requests reauthorize after commit, no stale auth cache, cursor is not permission. In-flight semantics need explicit design; no promise to recall what a scout already viewed. Audit access/revocation, protect logs. Retention candidates (not law or finalized): expired sessions 7d, reset tokens 24h, invitations 30d, logs 30/90d, backups 30d; resolve by purpose and obligations. Authorized privacy request/erasure, verify authority, preserve only necessary audit/required records, record deletion and reconcile backups upon restore. Isolate restore and replay revocations/deletions before reopening. No production copies in dev/test. Data-export scope and portability deferred. Independent privacy/security review and safeguarding operating procedures required before any real pilot.

---

## Scout Evidence Engine

### Scope and taxonomy

Evidence-first, raw-first production. Measured stopwatch/electronic times and structured observations distinct. Pace and dribbling P0; passing, shooting and positioning P1. Candidate taxonomy: physical pace/acceleration/change-of-direction/endurance/power; technical dribble/pass/first touch/shoot/cross/tackle; tactical positioning/decision/off-ball/defensive awareness/pressing; five GK attributes (exact labels require source reconciliation or approved design); internal behavioral communication/cooperation/response. Do not implement all 24 proposed attributes at once. No overall rating, radar composite, youth rank or talent prediction. Published protocol versions immutable. Versioned scoring rules, method/unit/context/comparison group and review of cross-version comparability. Missing not zero.

### Protocol proposals for synthetic demo

- SPRINT_30M_MANUAL v1: three planned attempts, at least two valid, best valid time. Manual stopwatch, surface/method/context recorded. Electronic timing separate group. Procedure/precision/reliability need coach validation.
- DRIBBLE_SLALOM_MANUAL: proposed six cones 2m apart, start/end 1m beyond, three planned, ≥2 valid, best adjusted time; +1s minor error candidate, skipped cone invalid. Exact protocol and error rubric not validated.
- Passing target: ten trials proposed, 8/10 = 80%; 0/0 invalid. Structured observation ordinal 1–5 anchored rubric, never converted into percentage or compared across incompatible rubric versions. Record actual observer/context.

Synthetic-only normalized scoring example, smaller is better: clamp to 0–100, round half up `100*(U-x)/(U-L)`. Sprint demo anchors L=4s/U=6s: 4.36→82, 4.51→74.5→75. Dribble L=10s/U=20s: 12.4→76; 11.4+1 penalty→12.4. Exact decimal handling required, domain validation separate. Raw threshold ≤4.50 differs from normalized ≥75 (4.51 rounds to 75); dribble ≤13s corresponds to demo ≥70 with rounding boundaries. No dataset min-max/z-scores, age-adjusted ranking or composite. Raw vs normalized vs ordinal metrics separate. Production display raw measurements unless validated normalization; anchors not population norms, coach/reliability review gate. Do not imply scores are calibrated or predictive.

### Lifecycle and search

Draft → finalize after valid attempt rules and authorization, server computes aggregate, records assessor/protocol/scoring version, observed/finalized times, method/context; immutable finalized evidence, replacement correction or void with reason/audit. Unique successor transaction lock, no cycles. Idempotency avoids duplicate event; supporting count is independent eligible events, not attempt count. Missing/stale/incompatible/void are distinct; single event may qualify if complete but clearly limited. Quality labels are factual (method, count, recency), not confidence scores. Exactly 90 elapsed days (2160h) inclusive candidate freshness, configurable; future observation invalid. Compare as-of search time; 91d stale. Latest eligible by observed_at desc, finalized_at desc, id desc, not historical best or created_at. Ineligible/void/incompatible excluded before rank; later invalid event may fall back to earlier valid comparable one. Rank before threshold so older high score cannot satisfy when current eligible falls below. Authorize actor and fields before filtering; age/position filter, compatible eligible latest, AND evidence conditions, scoped projection/cursor. No unauthorized counts, result changes or side channels. Positions OR, any registered/primary-only. Separate measurement group/version compatibility rules reviewed; no accidental cross-method comparison.

### Evidence Card and development

Card is derived authorized view: opaque scout ref, allowed age/position, evidence value/unit/type, observation date/method/protocol version, independent supporting count, freshness/limitations; missing unavailable, not zero. Synthetic illustration BA017 age16 RW/LW, pace 82 / 4.36s Nov28 2026 (3 events), dribble 76 / 12.4s Nov25 (2 events), passing 80% only if permitted; demo normalized values not real claims. No exact DOB, name/contact/private notes in restricted scout view. Personal timeline uses compatible individual baseline, raw first: 4.85→4.36s improvement 0.49s, ~10.1% relative change; accuracy percentage points, ordinal level changes, zero denominator unavailable. One point no trend; incompatible series separate; corrections recalculate. Observed change not causal proof or validated reliability. Accessible chart/table. Validate football protocol and safeguarding before any real assessment disclosure.

---

## REST API architecture

Contract-first REST `/api/v1`, OpenAPI 3.1.2 planned; exact complete executable spec is not yet authored or validated. Endpoint inventory below is a design reference, not a promise these routes exist. Resolve exact schemas, action ETag semantics, decimal precision and generator compatibility through approved feature tickets. Manual Go handlers first; generate frontend types from checked contract after tool choice. Separate request/domain/response; no direct persistence entities in responses. Stable machine codes; frontend translates labels.

### Endpoint families

Let `A=/api/v1/academies/{academyId}`. All listed scoped routes use explicit tenant context and current policy. Internal IDs are not scout IDs. HTTP methods below indicate proposed intent; final contract includes status, auth, idempotency, schema and preconditions.

| Family | Planned routes / actions |
|---|---|
| Auth | `/api/v1/auth/csrf`, `/auth/invitations/accept`, `/auth/login`, `/auth/mfa/verify`, `/auth/logout`, `/auth/logout-all`, `/auth/password/change`, `/auth/password/reset/request`, `/auth/password/reset/confirm`, step-up and enrollment; `/api/v1/me/sessions` GET/DELETE, `/me/preferences`, `/me/player-profiles` (all API v1) |
| Academies | `/api/v1/academies` list/provision as authorized; A/settings, memberships, invitations, revoke/end actions |
| Teams | A/teams CRUD/archive, team membership history and coach assignment start/end |
| Players | A/players GET/POST; A/players/{playerId} GET/PATCH, positions PUT, team-history, depart, account-link invitation |
| Training | A/training-sessions create draft/schedule/cancel, attendance GET/PUT, complete/correct |
| Matches | A/matches draft/schedule/cancel, appearance/stat PUT, complete/correct |
| Assessments | POST A/players/{playerId}/assessments draft; PUT A/assessments/{assessmentId}/attempts; POST A/assessments/{assessmentId}/finalize; correction/void/revisions |
| Reference/development | attributes, protocol versions, positions, match stat definitions; player development history |
| Privacy | guardian relationship verify/suspend, consent/assent record/revoke, privacy requests, scout grants create/revoke |
| Scouting | GET /api/v1/scouting/access, GET /api/v1/scouting/filter-options, POST /api/v1/scouting/search, GET /api/v1/scouting/players/{scoutReference}/evidence |
| Platform | emergency suspend, user disable/revoke (narrow operator scope); `/healthz` and `/readyz` minimal output |
| Recruitment | See the Recruitment section below; later approved feature |

Within families, unspecified route names are not final. No generated API or backend exists at documentation preparation. Auth and privacy endpoints must respect generic account responses, reauthentication, policy, redaction and audit.

### Evidence requests and response semantics

Draft assessment body includes protocol_version_id, observed_at and context; attempts typed and unit/version-specific; finalize uses server aggregate, never client score. Atomic domain/audit/idempotency; conditional requests for mutable resources. Separate raw exact decimal strings, normalized scores (demo/validated only), ordinal observations. Example scout request (illustrative contract, not production validated):

```json
{
  "positions": ["LW", "RW"],
  "position_match": "any_registered",
  "age": {"min": 15, "max": 18},
  "filters": [
    {"attribute_code":"PACE","metric_type":"raw_measurement","comparison_group":"SPRINT_30M_MANUAL_V1","operator":"lte","value":"4.50","unit":"s"},
    {"attribute_code":"DRIBBLING","metric_type":"raw_measurement","comparison_group":"DRIBBLE_SLALOM_MANUAL_V1","operator":"lte","value":"13.00","unit":"s"}
  ],
  "limit":20
}
```

Comparison group literals and age object field names are illustrative, not frozen schema. Positions OR, evidence filters AND, inclusive ages, primary_only option. Normalized alternative `{attribute_code, metric_type:"normalized_score", scale_id, operator:"gte", value:75}` demo-only unless validated. Strict unit/scale/operator compatibility. Authorize criteria before rank/filter. Latest valid eligible evidence before threshold. Neutral deterministic ordering, no talent rank. Opaque cursor candidate expiry15m, bind actor/query/order/as-of, reauth every page, no total count; fixed freshness reference not full consistent snapshot. Default page20/max50 candidate. Scout response only authorized opaque ref, allowed age/position, evidence metric/unit/time/method/version/count/quality/limitations; no internal identifiers or private contact fields. POST search read-only business operation, no saved shortlist or private criteria logging.

### Errors, concurrency and HTTP

RFC9457 Problem Details: type, title, status, code, detail, request_id and optional errors array of pointer/code/detail. Example `{"type":"about:blank","title":"Conflict","status":409,"code":"REVISION_CONFLICT","request_id":"example"}`; final stable code registry TBD. Do not leak hidden resource IDs or internal error details. 400 malformed; 401 unauthenticated; 403 known forbidden; 404 conceal; 405 Allow; 409 state/idempotency conflict; 412 stale precondition; 413 too large; 415 type; 422 domain; 428 missing precondition; 429 Retry-After; 500 generic; 503 suspended. Unknown/protected request fields reject; tolerate additive response fields. Content type and body limits, request deadline, context cancellation.

Persistent scoped idempotency for important submissions (actor/tenant/operation/fingerprint): same key+payload replay only after current auth, different payload409, concurrent replay/conflict defined, rolled-back attempt retry; check replay before stale revision after auth. Proposed72h retention plus persistent domain identity; keys not credentials. Strong ETag and If-Match for mutable representation; action endpoint semantics still unresolved (ETag from another URI not automatically valid). No client aggregate or optimistic critical success. Candidate limits JSON256KiB, batch1MiB, ten filters, deadline10s; benchmark before finalizing. Performance target synthetic 10k, p95<300ms, typical response<50KB; not measured.

Same-origin session/CSRF; browser and server client distinct, fixed trusted origin, forward only necessary auth. No wildcard CORS or private shared cache. Contract tests validate status/headers/shape, allowlisted scout DTO, protected fields and negative authorization, idempotency and concurrency. OpenAPI skeleton/example only in documentation until a scoped contract implementation task. No dependency/code generation here.

---

## Frontend architecture

Preserve and evolve existing Next.js App Router, React, TypeScript, Tailwind. Light-first original football design; dark optional, not a signature milestone blocker. Geist + Noto Sans Bengali. Locale-aware routes `/en` and `/bn` with dictionaries; canonical stable API codes and exact ASCII decimal strings. Human-reviewed legal copy and equal usability. Bangla input digit normalization with Latin measurement digits initially; correct document lang and labels. No client auth competitor or direct PG. Role-specific workspace (coach today, academy management, player own development, scout discovery, operator security) with relationship/purpose enforcement in Go. No public real-player directory or open account signup.

### Routes and modules (proposed)

`frontend/app/[locale]/(public)/(auth)/(workspace)` route groups as separate siblings; `/[locale]/academies/[academyId]/dashboard`, teams, players/[playerId]/development, assessments/new, training/[sessionId]/attendance, matches, settings; `/[locale]/scouting` and `/scouting/[scoutReference]`, my-development, account, platform security. Recruitment public and academy routes later. Keep current prototype until migrated deliberately. Shared UI/layout components and features auth, academy, teams, players, training, matches, assessments, scouting, development, privacy; `frontend/lib/api/browser-client`, server-client, errors; `frontend/messages/en`, `frontend/messages/bn`, generated contract types. Create only needed files. Distinct internal PlayerCard and restricted ScoutEvidenceCard.

Hybrid server/client: server initial authorized data where suitable, interactive components client-side. Go owns sessions and policy. Same-origin client handles CSRF, translated machine errors, cancellation, idempotency, If-Match; server forwards necessary credentials to fixed trusted Go origin. No hidden fields serialized into HTML/RSC/client payloads. Native React state/reducer first; TanStack Query, React Hook Form, next-intl, Lucide, Recharts are candidates only, no installation implied. Private no-store; public cache allowed if safe. In-memory state scoped to identity/tenant/purpose; clear on switch/logout, revalidate navigation/return; verify actual Next router/prefetch/back-forward caching behavior. No localStorage/sessionStorage/IndexedDB private records, offline/PWA sync or shared private caches. Drafts may be lost on reload; no transfer to another identity. Critical operations confirmed, not optimistic success. Retrying uncertain network submissions reuses idempotency key; stale revision reload/resolve.

### Workflows

Coach: assigned team today, attendance and quick assessment; mobile touch primary48px, explicit review before bulk mark, unmarked separate; save draft can retain unmarked, completion rule open. Assessment select player/protocol → attempts/context/invalid reasons → review → finalize (Go draft/PUT/finalize); show saved only after confirmed result. Field View candidate only if validated. Development: personal comparable baseline, raw value/units/dates, chart with accessible table, one point no trend, incompatible series separate, no composite. Admin: roster/memberships/team/guardian permissions; operator security no routine player access. Scout: dedicated access namespace, desktop sidebar, accessible mobile filter dialog, draft vs applied criteria, explicit search, numeric inputs plus sliders where suitable, explicit Load more cursor, no total count, raw-first and separate evidence type; reauthorize after navigation and revocation. Card value+unit+date+method+version+independent count+limitations, missing not zero, no ranking/radar composite. Restrict all unauthorized fields before frontend. Player own development after verified link.

### Quality targets and validation

WCAG2.2 AA target: normal contrast4.5:1, keyboard focus, labels, screen reader status, reduced motion, reflow320, no color alone, accessible dialog and chart/table. Primary touch48px, secondary44px candidate. Test 320/360/768/1280 widths, long Bangla and canonical numeric input, keyboard/mobile browser. Performance target LCP≤2.5s, INP≤200ms, CLS≤0.1 p75 field when measurable; not measured now. Test component/contracts and real-stack browser E2E; no false success on slow network; logout/back-forward no private leakage. Synthetic formative usability proposed 3–5 coaches, 2–3 scout/staff; find player15s, prepared assessment60s, 18 attendance90s, scout search60s; understand evidence source/date/count, missing vs zero, retry, language switch. Timing targets hypotheses, not results. No premature UI libraries or dark-mode polish delay signature demo.

---

## Bongo Pitch design system

Original conceptual brand, not cleared/trademark-verified. Pitch shield B monogram candidate; tagline Develop locally. Discover through evidence. Expressive public landing, restrained operational surfaces; no real public profiles. Use semantic tokens rather than ad hoc colors; verify contrast in actual combinations. Palette: Pitch Forest #102D24, Bongo Green #16845B, Mint #78E6AC, Touchline White #F4F8F5, Ink #17241F, Gold #E9C46A, Action Green #166534, white cards. 70/20/10 heuristic only. Gold not talent ranking, red errors, status text/icon in addition to color.

Geist and Noto Sans Bengali; body16px, Bangla16–17, line-height1.5–1.7, page title24–28, section18–20, data28–32 candidates. Spacing 4/8/12/16/24/32/48; mobile16 horizontal padding, desktop24–32. Primary action48px target, secondary44px. Light first, optional dark verified separately. Desktop sidebar, four mobile nav items as role appropriate, sticky controls not obscure focus/keyboard. Responsive 320/360/768/1280 checks. Components standard variants, disabled/loading/error/empty/missing states, focus and contrast. No visual score suggesting talent or confidence. Evidence cards show method/version/date/unit/count/limitations; text alternatives and charts with table. Confirmed critical success only. Bangla labels may wrap; avoid fixed heights truncating. Design decisions in FE-ADR register, not additional approvals.

---

## Talent Hunt and Recruitment

Accepted later module after core evidence. Public events and applications without account; separate applicant and academy player; human selection with auditable criteria, no automated ranking or prediction. Public listing never contains applicants or selection names. Initial event fee-free proposal, not finalized. Configure age eligibility/deadline/positions/trial sessions and capacities. Three independent capacities: application limit, trial participant limit, enrollment places (example200/100/15). Prevent overbooking transactionally, no duplicate active application or enrollment. Separate trial purpose and scouting disclosure; no consent piggyback. Under18 verify guardian authority and assent; minimum necessary data, no photo/NID/medical by default. Collect name/DOB/position and suitable contact via guardian where required, optional foot/district/experience only justified. Verified secret status access, not reference alone; rate limit, generic errors, no enumeration. Private outcomes.

Lifecycle: draft/publish event → apply/eligibility check → invite trial → attend → assess → shortlist/waitlist/decline/withdraw → offer → accept → enroll verified create/link optional account. Human authorized decision even for high scores; no automatic offer. Explicit offer expiry, accepted enrollment capacity and idempotency. Correct decision provenance without silently rewriting audit. Separate applicant/trial and academy player data; share pure Evidence Engine calculations, not broad subject persistence refactor. When enrolled, link original provenance only where permitted, no double-counting and no automatic scout consent. Existing verified player linking, dedup, withdrawal and retention handled explicitly. Candidate tables recruitment_events, event_trial_sessions, event_applications, application_permissions, trial_participants, trial_assessments, trial_assessment_attempts, recruitment_decisions, enrollment_offers. Exact schema/status transitions in BONGO-028 onward.

Proposed API v1 `/public/recruitment-events`, `/{slug}`, POST `/{slug}/applications`, `/public/applications/status/verify`; academy-scoped event publish/applications/invite/trial assessments/decisions/offers, offer acceptance and enrollment. Exact URI/method/auth contracts TBD. Frontend public event/application/status/accept and staff recruitment dashboard/trial/decision; public pages not expose names. Synthetic test scenarios: publication/deadline/age/duplicate/capacity, guardian dispute/authority/assent, attendance/assessor/corrections, human decision, offer expiry/verification/concurrent enrollment, existing link/provenance/withdrawal, private status guessing/no enumeration/rate, cancellation/audit/retention and no scout access. No real recruitment until relevant safeguards and legal/operational checks approved.

---

## Engineering governance and maintainability

Baseline v1.0 — accepted architecture, 2026-12-03. This is a specification, not implemented capability. ADR summaries in this file are reconstructed from accepted planning records. Proposed mechanics are not new approvals.

### Authority and change control

Repository documentation is the technical source of truth after the relevant documentation batches are accepted. Until then, these prepared files and the approved conversation are the import source. If documents, source or earlier decisions disagree, stop and report the discrepancy. Do not silently resolve it. Keep each identifier stable; a new decision records context, alternatives, rationale, consequences, affected requirements/tests and supersession. Record decision status separately from implementation and verification status. No blanket approval flows from the baseline.

A ticket has a unique ID, objective, dependencies, scope/out-of-scope, related ADRs, requirements, acceptance criteria, permitted operations, verification commands, learning checkpoint and evidence. Definition of Ready: inputs and scope known, owner authorization explicit, blockers resolved or named, test and rollback expectations defined. Lifecycle: Backlog → Ready → Approved → In progress → Review → Accepted; failures return to Changes required or Blocked. Integration (staging/commit/push/deploy) has its own authorization. A ready or reviewed ticket is not an accepted ticket.

Definition of Done: actual scoped diff reviewed; applicable static, unit, integration, contract, privacy, UI and migration checks executed; tests and exit codes reported including failures/skips; docs updated where authorized; independent reviewer checks actual changes; owner understands essential logic; limitations disclosed; explicit owner acceptance. No test is recorded as passing solely because an agent claims it should pass.

### Agent collaboration

One approved ticket per builder session, one active writer per working tree. ChatGPT prepares source specifications and teaches; OpenCode/Codex/Antigravity or another capable tool can build; an independent agent reviews actual files/diffs and reruns authorized verification; owner decides and integrates. Independent reviewer should not modify implementation unless assigned a separately approved correction ticket. Model identity is not evidence of correctness. Review verdict PASS (eligible for acceptance), CHANGES REQUIRED, or BLOCKED. Reopen a ticket if evidence later fails.

Use task-specific context: AGENTS.md → project status/handoff → current ticket and relevant ADRs → only necessary source and tests. The tool's instruction discovery and permission model must be confirmed; AGENTS.md is not a sandbox. Restrict writes, commands, network and directory access with actual controls. Do not assume a particular model, provider, free quota or tool capability will exist. Record model/provider, observed input/output/reasoning/cache tokens if reported, requests, cost if available, interruption/switch, reviewer findings and correction count; otherwise unknown. Measure after first five completed tickets with available observations; do not infer missing usage. Avoid broad repository re-reading and noisy logs. Prefer deterministic local tools for repetitive work.

### Handoff and interrupted sessions

Update handoff at meaningful checkpoints when within ticket scope; if documentation writes are not authorized, report in conversation instead. Record base HEAD, branch, ticket, actual allowed scope, completed/partial/pending work, exact changed paths, commands/results, blockers, next permitted action and measured usage. A new agent starts in inspection-only mode: read current instructions, compare Git/index/untracked paths and source to handoff, identify discrepancies, propose continuation. Owner authorizes continuation before writes. Never assume the previous agent finished, never reimplement from scratch because quota ended. No concurrent writers; if worktrees are needed, separately approve creation and integration.

### Maintenance and recovery

Simple, cohesive feature modules; explicit dependencies; clear names; separate transport, business rules and persistence where useful; no needless abstraction, duplication, speculative features or framework migrations. Versioned calculations and stable contracts. Bug workflow: contain, reproduce with synthetic fixture, write failing regression, isolate cause, minimal fix, run relevant checks, independent review, approved release/recovery. No unrelated rewrites. A modular monolith limits some feature-specific blast radius but shares process, database and infrastructure; it is not failure isolation by itself.

Git preserves committed source, not live DB data, ignored or untracked files, nor device-loss recovery without another approved copy. Maintain tested DB backups and restoration, migration recovery plans, regression suite and release rollback/feature suspension controls before relevant production usage. A source rollback does not reverse DB writes. For production restore: isolate, validate, reconcile revocations/deletions and audit, authorize reopening; do not restore private disclosures by accident. No production credentials or real records in AI tools, fixtures or development environment. No production deployment is approved.

Maintenance cadence (proposal): review risks per ticket, defects/debt weekly during active development, dependencies/security monthly and before releases, backups/recovery periodically after deployment. Track defect, impact, priority, owner, evidence, affected invariants, resolution ticket and status. Critical privacy/integrity debt blocks affected releases. Dependency updates require separate approval and regression verification. Avoid automatic upgrades or expensive infrastructure until justified.

### Code ownership gate

Before accepting a major feature, the owner should explain its purpose, entry points, request/data flow, relevant Go functions/TS components, database relations, authorization and domain invariants, tests and diagnostic path; then make or explain a small scoped exercise. Teach concept → design → exercise → approval → build → review → walkthrough → checkpoint → acceptance. Keep English technical terminology and Bangla explanations. Understanding is not proved by a checkbox. A small change to a module should not require reading the entire system.

Learning order: Go types/structs/slices/errors; HTTP ServeMux, request/response and httptest; PostgreSQL pgx/context/migrations; interfaces and dependency injection where needed; sessions and policy; deterministic evidence and tests; concurrency/transactions/idempotency; frontend contract integration; CI, diagnostics and profiling. Before BONGO-004 teach handler/HTTP/ServeMux/httptest. No unrelated Python learning files required in the application repository.

### Git and operation safety

Read current root, branch, HEAD, staged/unstaged/untracked state and relevant diff before writing; preserve user changes and untracked work. Use explicit path lists; no git add . or broad reset/restore/clean. No stage, commit, push, branch creation/switching, merge, rebase, deployment, database change, package install or global config change without applicable separate permission. Do not bypass hooks or signing protections. If an operation fails, inspect actual state before deciding whether recovery is necessary; do not automatically retry destructive commands. No secrets in reports. Suggested branch convention feat/docs/test/fix + ticket ID is a proposal, not authority to branch. Keep existing Next.js generated AGENTS block and CLAUDE.md reference intact.

For checks use `git --no-optional-locks status --short --branch --untracked-files=all`, `git --no-optional-locks --no-pager diff --no-ext-diff --no-textconv --stat`, `git --no-optional-locks --no-pager diff --cached --no-ext-diff --no-textconv --name-status`, `git rev-parse HEAD`, `git ls-files --others --exclude-standard`. Checksums support comparisons over captured intervals; do not claim whole-repository immutability from a limited file list. Before approving a commit verify index blob IDs, parent, committed paths and resulting state. Git status is locally observed, not a remote freshness check.

---

## Runbook — development and recovery (planned)

Current setup is a reported existing Next.js project under `frontend/`, no verified Go service. Before running a command obtain permission and confirm exact directory, toolchain and expected artifacts. Native local development target: Next.js localhost:3000, Go localhost:8080, PostgreSQL localhost:5432. These are intended defaults, not service availability claims. No real credentials or records in dev/test.

### Read-only diagnosis

Use repository identity/status, targeted diffs, local tool versions, and concise logs. Do not print secrets. Use `git --no-optional-locks status --short --branch --untracked-files=all` and `git rev-parse HEAD` to orient. Existing lockfile is restored to committed metadata; do not regenerate/install without approved environment task. BONGO-003 will establish actual supported versions and commands. Do not claim a runnable setup from this document. Candidate checks from `frontend/`: `npm run lint`, `./node_modules/.bin/tsc --noEmit --incremental false` (reported passing after relocation), build in approved artifact-writing scope; native Go `go test ./...`, `go test -race ./...`, Go vet and appropriate vulnerability tooling after Go exists. Run tests only against approved synthetic isolated DB.

### Incident and bug response

Identify symptoms, last known checkpoint and affected operations; suspend dangerous writes/sharing where implemented. Reproduce synthetic failing case; inspect smallest relevant module; scoped fix; regression tests and independent review. Source recovery via separately approved Git operations; never auto-reset dirty work. Database recovery via tested backups/migration strategy, not Git. Preserve evidence with redaction; restrict access; assess affected people and obligations with qualified privacy/safeguarding support. Isolated restore must reconcile revocations/deletions before reopening. Production incident ownership, recovery objectives, backup verification and notifications need documented approved operational plans before real pilot. No production systems are provisioned here.

---

## Testing and quality engineering

Accepted strategy; no tests executed by this documentation preparation. Separate test plan, implementation, execution and verification. Native Go table-driven tests, property/fuzz tests, isolated real PostgreSQL integration, contract validation, React component and real-stack browser E2E, manual review. Risk-based pyramid: prioritize evidence math, tenant boundaries, authorization, data integrity and privacy over raw coverage. Tests are part of each feature, not postponed to final release. Keep reproducible fixtures, injected clock and deterministic seeds. No production data, credentials, dumps, or live system tests. Synthetic fixtures minimal/two academy/100/10k; overlapping tenant-local codes test noninterference. Use two test connections and explicit barriers rather than sleeps for concurrent cases. Race detector does not prove DB isolation. Fail closed if test DB target/role is not verified; name alone insufficient.

### Core invariants and illustrative scenarios

| Area | Verification examples (planned) |
|---|---|
| Football | optional player login, positions, historical team/coach scope, unmarked vs absent, cancelled sessions, zero denominator, minute/stat bounds |
| Database | composite FK rejection, uniqueness, primary position, attempt identity, immutable version, correction race/rollback/atomic audit, migration empty/upgrade/recovery, restricted runtime RLS and pooled tenant context |
| Auth | invitation single use concurrent, generic account response, password reset revokes, idle/absolute/rotation, MFA challenge not full session, CSRF origin and token, logout/step-up |
| Authorization | unauthorized tenant/role overlap, assignment end, guardian dispute, adulthood, revoke and emergency suspend, unauthorized criteria/counts/order, cross-page current authorization |
| Privacy | hidden player does not affect authorized search results/counts/cursor; HTML/RSC/cache/browser/storage/errors/logs, no bulk scout export, restore reconciliation, no real agent credentials |
| Evidence | positive valid attempts, minimum valid count, manual/electronic incompatibility, exact decimals, penalty invalidity, latest before threshold, 90d boundary, future observation, missing ≠ zero, count independent events, corrections/history and personal baseline |
| API | protected fields reject, DTO allowlist, contract statuses/headers, RFC9457, cursor actor binding, idempotency replay after auth, conflict, rollback, concurrency, If-Match semantics |
| Frontend | route/role/tenant, unmarked, explicit apply/load more, review and confirmed save, lost response retry, conflict, clear drafts/logout/locale, stale response, no private cache, keyboard/dialog focus, screen reader, long Bangla/reflow/chart table |
| Recruitment | publication/eligibility/capacity/dedup, no account, guardian/assent, status guessing, invite/attendance, assessor/correction, human decision, offer expiry/accept/enrollment concurrency, provenance/no duplicate, withdrawal/no scouting/retention/audit |

Examples for synthetic sprint integer hundredths: (400→100), (436→82), (450→75), (451→75), (452→74), (600→0), (350→100), (650→0). Separate domain validity checks (positive). Fuzz bounds and monotonicity; validate overflow, precision and rounding. Fixed test clock 2026-12-03T07:00:00Z; minus 90d = 2026-09-04T07:00:00Z; exact inclusive boundary, stale just outside, future invalid. Tests of one event vs three attempts, latest score below threshold despite older higher, correction fallback, compatible raw series. No inference of validated football norms.

### Integration, security and contracts

Use real PG restricted role integration tests, fresh/upgrade and documented recovery migrations. Tests verify runtime not owner/superuser/BYPASSRLS; missing context denied; pooled reuse; unauthorized TRUNCATE denied; narrow scout access. Use transaction rollback where appropriate; isolated test schemas/connections for concurrency. Inject failures (audit failure rolls back mutation; lost response after commit permits same key authorized replay; conflicting request409; no stale unauthorized replay). Negative privacy tests include counts, ordering and cursor effects not only response fields. Track ASVS 5.0.0 applicability, control, test, evidence/status/reviewer; never label compliance without evidence. Candidate govulncheck/npm audit/gitleaks/ZAP tools only in approved isolated scope, no dependency install/scans here. Per-feature OpenAPI contract test both success and errors; restricted DTO extra fields prohibited; changes require approval. Exact complete spec still pending.

### UI and end-to-end

Candidate Vitest/RTL and Playwright require approved choice. Actual Next→Go→PG journeys: invitation/login/session; academy/team/player; assessment/finalize/card search; withdrawal/emergency; lost response/retry/conflict; training attendance; match appearance/stat correction; bilingual and mobile; recruitment when implemented. Chromium primary/mobile, Firefox/WebKit compatibility; physical Android and manual screen reader/keyboard/contrast/reduced motion. Synthetic users only. No mocked E2E substitute for integration path; avoid masking flakiness with retries. Preserve critical regression cases. User studies formative, not validated results.

### Measurement and CI

Synthetic 10k evidence benchmark target p95<300ms, typical response<50KB; baseline 1/5/20 concurrency, at least1000 measured samples candidate, report p50/p95/p99/errors/throughput, hardware/warmup/seed and query plan. Frontend field p75 CWV targets in the Frontend architecture section; usability timing targets there, recruitment application3min proposal. No measured baseline. Coverage candidates pure evidence/authz90%, overall75–80%, frontend utilities80%; not formal gate until approved. All critical invariants verified regardless of percentage. Consider mutation examples manually. CI proposed static/unit→PG/migration→contract→security→build→E2E/a11y→review→human; pinned toolchain/deps, isolated runner, no deployment secrets, GitHub Actions candidate. Native local approach retained. No deployment or CI setup in this batch.

Evidence-based DoD: exact command and exit codes, tests passed/failed/skipped/blocked, input version/environment, actual files/diffs, no hidden failures, security/contract impact, independent reviewer reruns authorized checks, owner learning and acceptance. Report limited static checks as limited. Reviewers verify actual repository, not just builder report. A blocked test is not a pass. Release gates in the Release gates section.

---

## Verification traceability

This is a starter traceability register, not executable tests or a verbatim reconstruction of every earlier test-case row. Earlier planning included BR001–024/T001–016, DB001–024, AUTH/AUTHZ/TENANT/PRIV/WEB/AUDIT/SEC-ADV families, EV001–040, API-AUTH/SEC/EVE/CON/CTR, FE001–040 and REC-T001–040. Exact historical row mappings are not all accessible; preserve identifiers if original definitions are recovered, do not assign invented definitions to them. Proposed invariant labels below are new cross-reference labels, not historical IDs or new decisions. Refine exact test specs in corresponding ticket and record status Not run until evidence exists.

| Trace group (new labels) | Decision families / tickets | Critical invariant and evidence needed |
|---|---|---|
| INV-TENANT | DD, DB, SEC / 009–011, 036 | Composite FK, app policy, runtime RLS, pool isolation; negative tests |
| INV-IDENTITY | SEC, API / 008–009, 037 | Session/token/invitation/MFA/CSRF/step-up/role lifecycle; concurrency and auth tests |
| INV-FOOTBALL | DD, DB / 010–011, 020–023 | Position/history, roster snapshot, unmarked/null semantics, stats bounds; unit + PG |
| INV-EVIDENCE | EVE, DB, API / 012–015 | Versioned attempts, exact calculations, correction atomicity; table/fuzz/integration |
| INV-SCOUT | DD, SEC, EVE, API / 016–019 | Consent/grant/field checks, rank-before-threshold, freshness, no count/DTO leakage, revoke; negative contract/PG/browser |
| INV-DEVELOPMENT | EVE, FE / 014, 023 | Compatible individual baseline, raw first, missing not zero, no overall ranking; unit/UI |
| INV-PRIVACY | SEC, QA / 016–019, 026, 036–041 | Minor authority/assent/dispute/adulthood, purpose/erasure/restore, no real dev data; audit/security review |
| INV-CONCURRENCY | DB, API, QA / 013–015, 021, 034 | Idempotency, revisions, locks, lost response, capacity, audit atomicity; real PG barrier tests |
| INV-UX | FE, QA / 014, 018, 021, 024–027 | Mobile/keyboard/Bangla, accessible data, no false success/cache leakage; E2E/manual |
| INV-RECRUIT | REC, SEC, QA / 028–035 | Accountless apply, human selection, separate purposes, verified enrollment; privacy/transaction/E2E |
| INV-OPS | GOV, MNT, QA / 003, 026, 036–041 | Reproducible checks, secure roles, backup restore, maintenance, independent review, ownership; runbook evidence |

For each test record: stable ID, linked ADR/requirement/ticket, exact fixture and preconditions, steps, expected output and side effects, negative boundary, method/command, observed result, environment/commit, reviewer, status, known limits. New tests must not reuse historical identifiers without original mapping. A test case is not executed by being documented. All planned groups above are unexecuted as system features. Baseline audit reports are separately accepted evidence in PROJECT_STATUS.md, not QA result substitutes.

---

## Release gates

No release or real-data pilot authorized. Product feature completion, synthetic demo and controlled pilot are distinct states. Core-only pilot need not include recruitment, but relevant safeguards are mandatory. Gates are evidence-based and applied continuously, not merely at the end of roadmap.

### Feature acceptance

Approved scope; actual diff; relevant static/unit/integration/contract/negative security/UX checks; source/DB consistency; no unreviewed breaking changes; independent review; owner Code Ownership Gate; known limitations; separately authorized Git integration. If code, tests or migration recovery are unverified, report status accurately. No critical integrity/privacy blocker accepted into affected release.

### Synthetic signature and MVP demonstration

Coach→assessment→authorized search→Evidence Card→revocation verified using synthetic records; raw method/version/date/count visible, missing/stale/incompatible distinguished, no overall ranking. Academy tenant tests, protected DTOs, atomic corrections, accessibility and bilingual journeys, safe retry. Training/matches/development verified for full core MVP. Actual build, runtime and dependency compatibility, performance baseline, synthetic coach/scout feedback. No real data or claims of validated scoring. Independent QA and risk review. Demonstration is not deployment approval.

### Real-data pilot (blocking prerequisites)

- Verified supported toolchain/dependencies, security controls and ASVS applicability/evidence; independent qualified security review.
- Restricted PG runtime and RLS, least privileges, separate credentials/environments, cross-tenant negative tests, scoped scout projection/filtering/counts; no bulk exposure.
- MFA/step-up and independent review as applicable; revocation/emergency suspension tested, audit atomic/redacted, incident escalation defined.
- Qualified Bangladesh legal/privacy review and privacy impact assessment, safeguarding procedures, verified guardian authority/assent/adulthood, purpose/legal basis/retention/erasure/hosting notices, no public minors or direct contact.
- Football coach methodology and reliability/compatibility review; raw-first evidence unless validated score; no predictive ranking. Synthetic protocol anchors never silently promoted.
- Backup restoration tested with revocation/deletion reconciliation; rollback/migration recovery and availability objectives approved; operational ownership, monitoring, budget and support. Remote backup and deployment separate authorization.
- Actual acceptance and evidence from owner and appropriate qualified reviewers; no blockers outstanding. Relevant recruitment gates include application/offer/enrollment privacy/capacity tests and verified status access.

No certification or legal compliance claimed. Final pilot decision BONGO-041 only after appropriate verification; real-data use remains blocked today.

---

## Source fidelity and unresolved details

This documentation package reconstructs the approved architecture from the available conversation context, accepted decision summaries and reviewed repository reports. It includes all 154 known decision IDs and their substantive mappings. Original complete ADR text, rationale and historical test rows were not retrievable for every family. GOV/MNT approval wording is directly available in the conversation; other families are summarized from earlier planning records and available retrieved context. Do not call this a verbatim transcript or an independently verified repository inspection. If an original decision conflicts, report it; owner approves a correction/superseding decision. No new decision IDs are declared accepted by this package.

Detailed specs include illustrative schema/routes, thresholds, defaults and candidates already discussed, not finalized implementation contracts. Open questions: UUID version, supported versions and dependency choices, exact DDL/ERD, complete executable OpenAPI schemas and action ETag semantics, decimal representation/precision, exact full taxonomy (GK labels), protocol layout/rubric/reliability, attendance completion with unmarked, in-flight revocation semantics, verified guardian/adult legal requirements and retention, MFA provider/mechanism specifics, production hosting and recovery objectives, recruitment status/offer expiry/schema, CI tooling and coverage threshold. Scope and acceptance definitions for future tickets must be written before implementation. No invented legal statute citations. No claim of validated production scoring, verified compliance or current provider quotas.

Historical file baseline evidence: BONGO-002A and F1–F4 reports accepted with limitations. F4 reported commit d179238ed04322812e19cd1181825dd89670836c and exact seven paths; A/M classification inconsistency is open. Agent report-level checks are not independent access to the local files. Do not copy potentially personal original roster or the original audit's personal values into repository docs. Only sanitized demo data. The owner intentionally deleted the Python practice file; no recovery needed.

The package does not supply a full machine-validated OpenAPI file, executable migrations, complete test scripts, deployment configurations or original planning transcript. They were not finalized or accessible in the planning record; create them only in authorized feature/verification tickets. This is a substantive architecture source package, not an implementation. The old four-batch import procedure is replaced by the proposed consolidated documentation transfer in this prompt; the decision IDs and substantive architecture remain unchanged. The historical F4 inconsistency remains unverified.

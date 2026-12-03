# Bongo Academy — 154 accepted architecture decisions

Baseline v1.0. These are reconstructed substantive summaries, not verbatim historical ADRs. Accepted does not mean implemented or verified. Detailed specifications and source-fidelity limitations are in [ARCHITECTURE.md](ARCHITECTURE.md). No new decision is approved here. Stable IDs must not be renumbered or silently superseded.

## GOV-ADR (12)

- **GOV-ADR-001 —** Repository documentation is the authoritative technical source.
- **GOV-ADR-002 —** Group ADR documentation while preserving individual decision identifiers.
- **GOV-ADR-003 —** Use portable AGENTS.md instructions plus verified tool-specific permission controls.
- **GOV-ADR-004 —** One explicitly approved ticket per implementation session.
- **GOV-ADR-005 —** Use small vertical feature slices.
- **GOV-ADR-006 —** Independent builder and reviewer roles.
- **GOV-ADR-007 —** Human approval for implementation and separate authorization for Git/release operations.
- **GOV-ADR-008 —** Preserve existing work and verify repository baseline.
- **GOV-ADR-009 —** Definition of Ready and evidence-based Definition of Done.
- **GOV-ADR-010 —** Track planning, implementation and verification separately.
- **GOV-ADR-011 —** Learn-by-building checkpoints alongside major features.
- **GOV-ADR-012 —** Scope-controlled roadmap; Talent Hunt follows the core Evidence Engine.

## MNT-ADR (10)

- **MNT-ADR-001 —** Code Ownership Gate: understand critical code and its verification before acceptance.
- **MNT-ADR-002 —** Maintainability-first engineering: simple modules, clear names and justified abstractions.
- **MNT-ADR-003 —** Scoped bug-fix workflow: reproduce, isolate, fix, test and review; no unrelated rewrites.
- **MNT-ADR-004 —** Layered recovery: Git checkpoints, database backups, regression tests and controlled release recovery.
- **MNT-ADR-005 —** Hierarchical agent context: read relevant specifications rather than loading the entire project history.
- **MNT-ADR-006 —** Persistent agent handoffs: record checkpoint state and independently verify interrupted work.
- **MNT-ADR-007 —** Model-independent development: no architectural dependence on a specific coding agent.
- **MNT-ADR-008 —** Token usage measurement: track actual usage and efficiency per ticket.
- **MNT-ADR-009 —** Risk-based model allocation: use free models for suitable work and stronger scrutiny for critical operations.
- **MNT-ADR-010 —** Technical debt and maintenance register: track defects, dependencies, recovery procedures and maintenance priorities.

## DB-ADR (10)

- **DB-ADR-001 —** Shared-schema multi-tenancy with tenant-aware composite foreign keys.
- **DB-ADR-002 —** UUID business entity keys.
- **DB-ADR-003 —** 3NF with controlled, justified redundancy.
- **DB-ADR-004 —** Academy-owned player profiles; portability deferred.
- **DB-ADR-005 —** Relational model with limited JSONB.
- **DB-ADR-006 —** Finalized assessment values immutable; corrections via replacement.
- **DB-ADR-007 —** Design RLS now and verify it before real pilot.
- **DB-ADR-008 —** Goose versioned migrations.
- **DB-ADR-009 —** Derive authorized Evidence Card; no independent card truth table.
- **DB-ADR-010 —** Separate native development and test databases.

## DD (8)

- **DD-001 —** Multi-academy system with tenant-aware constraints and shared schema.
- **DD-002 —** Player accounts optional, linked through verified process.
- **DD-003 —** Hybrid measured assessment and structured observation, kept distinct.
- **DD-004 —** Scouting uses latest valid comparable evidence rather than historical best.
- **DD-005 —** Provisional evidence freshness window 90 days.
- **DD-006 —** No overall player rating or youth ranking.
- **DD-007 —** Individual comparable personal baseline for development.
- **DD-008 —** Assessment Day batch workflow deferred until after MVP.

## EVE-ADR (15)

- **EVE-ADR-001 —** Pace and dribbling first.
- **EVE-ADR-002 —** Protocol-specific aggregation; best valid timed attempt for initial timed protocols.
- **EVE-ADR-003 —** Manual stopwatch demo; electronic timing separate.
- **EVE-ADR-004 —** Deterministic versioned scoring with synthetic anchors until validated.
- **EVE-ADR-005 —** Raw-first real evidence; normalized values only after validation.
- **EVE-ADR-006 —** Behavioral/structured observation retains original ordinal scale.
- **EVE-ADR-007 —** Strict comparability; reviewed cross-version compatibility.
- **EVE-ADR-008 —** Inclusive 90 elapsed day freshness (2160h), configurable.
- **EVE-ADR-009 —** Factual quality indicators, not confidence score.
- **EVE-ADR-010 —** One complete eligible assessment may match; indicate limited evidence.
- **EVE-ADR-011 —** Comparable individual raw baseline for development.
- **EVE-ADR-012 —** Primary/secondary positions with optional primary-only query.
- **EVE-ADR-013 —** All search thresholds applied to latest eligible evidence.
- **EVE-ADR-014 —** No age-adjusted ranks or talent prediction.
- **EVE-ADR-015 —** Coach, privacy and reliability validation before real use.

## SEC-ADR (24)

- **SEC-ADR-001 —** Invitation-only registration.
- **SEC-ADR-002 —** Argon2id password hashing.
- **SEC-ADR-003 —** Two-hour idle and 24-hour absolute sessions.
- **SEC-ADR-004 —** Hashed random opaque session tokens, HttpOnly cookies.
- **SEC-ADR-005 —** Authorization combines RBAC, ABAC, ReBAC and grants.
- **SEC-ADR-006 —** Native Go feature authorization policies.
- **SEC-ADR-007 —** MFA designed now and required before privileged production.
- **SEC-ADR-008 —** CSRF protection with session-bound token and origin validation.
- **SEC-ADR-009 —** Manual verified guardian workflow; self-service portal later.
- **SEC-ADR-010 —** Private-by-default minors, verified guardian authority/assent and no direct scout contact.
- **SEC-ADR-011 —** Scout access requires academy grant, consent and field scope.
- **SEC-ADR-012 —** Audit security and critical business events.
- **SEC-ADR-013 —** Native rate limiting; persistent controls where required.
- **SEC-ADR-014 —** Synthetic data only until readiness gates.
- **SEC-ADR-015 —** ASVS Level 2 target with selected stronger controls.
- **SEC-ADR-016 —** Separate purposes and permissions.
- **SEC-ADR-017 —** MFA for operators, admins, scouts and coaches accessing minor records.
- **SEC-ADR-018 —** Step-up and independent review for sensitive operations where needed.
- **SEC-ADR-019 —** Separate scout DTOs and search-field authorization; no bulk disclosure.
- **SEC-ADR-020 —** Idempotency for important submissions.
- **SEC-ADR-021 —** Global suspension and targeted revocation.
- **SEC-ADR-022 —** Defer physical measurements, photos and unnecessary data.
- **SEC-ADR-023 —** Privacy impact assessment and Bangladesh legal review before real data.
- **SEC-ADR-024 —** Purpose-specific retention, erasure and backup reconciliation.

## API-ADR (15)

- **API-ADR-001 —** REST `/api/v1`.
- **API-ADR-002 —** Explicit tenant-scoped internal routes.
- **API-ADR-003 —** Separate scouting namespace with opaque scout references.
- **API-ADR-004 —** Structured POST scouting search.
- **API-ADR-005 —** OpenAPI 3.1.2 contract-first.
- **API-ADR-006 —** Separate request, domain and response models.
- **API-ADR-007 —** RFC9457 Problem Details.
- **API-ADR-008 —** Exact decimal strings for raw measurements.
- **API-ADR-009 —** Separate raw, normalized and ordinal metrics.
- **API-ADR-010 —** Opaque cursor pagination with neutral ordering.
- **API-ADR-011 —** Persistent idempotency for important writes.
- **API-ADR-012 —** ETag/If-Match conditional updates.
- **API-ADR-013 —** Same-origin Go-owned authentication.
- **API-ADR-014 —** Manual Go handlers then generated frontend contract types.
- **API-ADR-015 —** Contract tests for each feature.

## FE-ADR (30)

- **FE-ADR-001 —** Original Bongo Pitch visual identity.
- **FE-ADR-002 —** Light-first design with optional dark mode.
- **FE-ADR-003 —** Geist and Noto Sans Bengali typography.
- **FE-ADR-004 —** Tailwind semantic design tokens.
- **FE-ADR-005 —** Preserve and evolve the existing repository.
- **FE-ADR-006 —** Locale-aware App Router.
- **FE-ADR-007 —** Role-specific workspaces.
- **FE-ADR-008 —** Mobile-first adaptive shell.
- **FE-ADR-009 —** Hybrid server and client components.
- **FE-ADR-010 —** Feature-based component organization.
- **FE-ADR-011 —** Separate internal PlayerCard and ScoutEvidenceCard.
- **FE-ADR-012 —** Raw-first production evidence.
- **FE-ADR-013 —** Explicit filter application and cursor pagination.
- **FE-ADR-014 —** React built-ins first; justify libraries.
- **FE-ADR-015 —** Shared typed API client with Go auth.
- **FE-ADR-016 —** English and Bangla dictionaries.
- **FE-ADR-017 —** In-memory drafts and safe retry; no private persistent offline data.
- **FE-ADR-018 —** WCAG 2.2 AA target.
- **FE-ADR-019 —** Measurable performance and private no-store.
- **FE-ADR-020 —** Component, contract, browser and accessibility tests.
- **FE-ADR-021 —** Restrained expressive public brand, clean operational UI.
- **FE-ADR-022 —** 48px primary mobile touch targets.
- **FE-ADR-023 —** Field-focused coach experience; separate Field View only if validated.
- **FE-ADR-024 —** Desktop filter sidebar and accessible mobile dialog.
- **FE-ADR-025 —** Explicit Load more; no infinite scroll.
- **FE-ADR-026 —** Standard component variants, tokens, states and reuse.
- **FE-ADR-027 —** Equal bilingual quality, flexible labels, Latin measurement digits initially and Bangla support.
- **FE-ADR-028 —** Evidence-first visualization, no misleading radar/composite/talent colors.
- **FE-ADR-029 —** Confirmed critical submission states; no optimistic success.
- **FE-ADR-030 —** Visual governance through responsive screenshots, consistency and synthetic usability validation.

## REC-ADR (10)

- **REC-ADR-001 —** Dedicated Talent Hunt/recruitment module.
- **REC-ADR-002 —** Public event applications without an account.
- **REC-ADR-003 —** Separate applicant and player; verified enrollment.
- **REC-ADR-004 —** Configurable events with eligibility, deadlines, positions, trial sessions and capacity.
- **REC-ADR-005 —** Shared Evidence Engine logic for trial assessments.
- **REC-ADR-006 —** Human selection; no automatic rank or talent prediction.
- **REC-ADR-007 —** Offer and acceptance before enrollment.
- **REC-ADR-008 —** Separate trial and scouting permissions.
- **REC-ADR-009 —** Auditable capacity, corrections and deduplication.
- **REC-ADR-010 —** Design now, implement after core Evidence Engine.

## QA-ADR (20)

- **QA-ADR-001 —** Risk-based test pyramid.
- **QA-ADR-002 —** Native Go table-driven tests.
- **QA-ADR-003 —** Property-based testing and native fuzzing.
- **QA-ADR-004 —** Real PostgreSQL integration tests.
- **QA-ADR-005 —** Isolated native test DB with restricted credentials.
- **QA-ADR-006 —** Fresh, upgrade and recovery migration tests.
- **QA-ADR-007 —** Tenant and restricted runtime RLS verification.
- **QA-ADR-008 —** ASVS 5.0.0 Level 2 plus selected stronger controls.
- **QA-ADR-009 —** Negative privacy and disclosure testing.
- **QA-ADR-010 —** Deterministic synthetic fixtures and injected clock.
- **QA-ADR-011 —** Per-feature contract tests.
- **QA-ADR-012 —** React component and real-stack Playwright browser tests.
- **QA-ADR-013 —** Concurrency, idempotency and failure injection.
- **QA-ADR-014 —** Talent Hunt and recruitment verification.
- **QA-ADR-015 —** Measured synthetic performance benchmarks.
- **QA-ADR-016 —** Automated and manual bilingual accessibility testing.
- **QA-ADR-017 —** Risk-sensitive coverage and critical invariants.
- **QA-ADR-018 —** Retain regressions; critical flaky tests block acceptance.
- **QA-ADR-019 —** CI quality gates separate from delivery.
- **QA-ADR-020 —** Independent agent verification and evidence-based Definition of Done.

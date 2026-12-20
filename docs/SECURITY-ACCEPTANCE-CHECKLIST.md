# NeuroSaathi Security and Engineering Acceptance Checklist

**Document status:** Draft checklist (v0.1)
**Usage:** Copy this checklist into every release review. Mark an item complete only when evidence is linked.
**Default status for all items:** NOT STARTED

> A checkbox is not complete because code exists. It is complete only after an automated test, configuration review, operational drill, or independent review provides evidence.

## Release-blocking rule

Do not release to real patients or store real patient information while any critical security issue is unresolved, any required access-control test fails, any production secret is exposed, or backup restoration has not been demonstrated. High risks require documented owner, mitigation, and explicit approval before release.

## A. Core requested checks

| # | Requirement | Acceptance criteria / evidence | Status |
|---:|---|---|---|
| 1 | Authentication | Registration/login/verification/reset/logout/session-expiry tests pass; sessions rotate and can be revoked; privileged accounts use MFA | NOT STARTED |
| 2 | Authorization | Deny-by-default role checks plus per-object/care-circle authorization; cross-patient negative tests pass | NOT STARTED |
| 3 | Input validation | Pydantic schemas, bounds, enums, file validation, and business rules applied to every endpoint | NOT STARTED |
| 4 | Database transactions | Multi-record writes use transactions; rollback and concurrent-write tests pass | NOT STARTED |
| 5 | API rate limiting | Distributed limits for login, reset, upload, export, search, and AI endpoints; limit tests pass | NOT STARTED |
| 6 | Error handling | Safe error schema; no stack trace, SQL, provider secret, or internal detail returned to clients | NOT STARTED |
| 7 | Automated testing | Unit, integration, API, authorization, migration, and regression suites run in CI | NOT STARTED |
| 8 | Secret management | Production secrets come from managed secret storage/workload identity; access audited; rotation documented | NOT STARTED |
| 9 | Dependency scanning | Frontend/backend dependency scans run in CI; critical/high findings triaged; lockfiles maintained | NOT STARTED |
| 10 | Database migrations | Alembic migrations reviewed and tested on a representative database; forward and recovery plan recorded | NOT STARTED |
| 11 | Deployment pipelines | Protected CI/CD workflow runs tests/scans/build; reviewed approval for production; immutable artifacts | NOT STARTED |
| 12 | Application monitoring | Dashboards/alerts for latency, errors, resource saturation, DB, queue, provider, and storage failures | NOT STARTED |
| 13 | Request logging | Structured logs with correlation IDs; secrets and sensitive patient content redacted; access restricted | NOT STARTED |
| 14 | Performance testing | k6 smoke/load/stress/spike/soak reports with explicit thresholds, environment, and bottlenecks | NOT STARTED |
| 15 | Accessibility | Keyboard, focus, contrast, text scaling, screen reader, reduced motion, and language-specific review | NOT STARTED |
| 16 | Mobile responsiveness | Patient and caregiver critical journeys tested on agreed mobile viewport/device/browser matrix | NOT STARTED |
| 17 | Backups and recovery | Encrypted backup configuration documented; database and media restore drill successful; measured RPO/RTO recorded | NOT STARTED |
| 18 | Rollback strategy | App rollback/forward-fix and database migration recovery exercised in staging | NOT STARTED |
| 19 | Code review | Protected branches, peer review, risk-based reviewers, and recorded approvals | NOT STARTED |
| 20 | Security testing | SAST, DAST, dependency/secret scans, XSS/injection/access-control tests, and risk-based penetration test | NOT STARTED |
| 21 | `.env` not pushed to GitHub | `.env*` policy verified; placeholders only in `.env.example`; Git history and build output secret-scanned | NOT STARTED |
| 22 | Password hashing | Argon2id with unique library-managed salts and benchmarked parameters; no plaintext/reversible passwords | NOT STARTED |

## B. Additional mandatory controls

| ID | Control | Acceptance criteria / evidence | Status |
|---|---|---|---|
| A01 | Patient/care-circle isolation | User A cannot read, update, export, or delete User B's records or media by changing IDs | NOT STARTED |
| A02 | Caregiver relationship lifecycle | Invitation, consent/authority review, access grant, expiry/revocation, and audit trail tested | NOT STARTED |
| A03 | Secure browser sessions | Secure/HttpOnly/SameSite cookies, rotation, CSRF controls, timeout, and revocation tested | NOT STARTED |
| A04 | Browser security headers | CSP, HSTS, frame restrictions, content-type and referrer policies reviewed for production | NOT STARTED |
| A05 | Upload security | Random object keys, private storage, size/type/signature checks, malware scanning/quarantine where available | NOT STARTED |
| A06 | Encryption at rest | DB, object store, disks, and backups encrypted; sensitive-field encryption/key design documented | NOT STARTED |
| A07 | Key management | KMS/secret manager, environment separation, least privilege, rotation, and access audit verified | NOT STARTED |
| A08 | Audit trail | Sensitive access, grants/revocations, exports, deletes, and security events recorded without content leakage | NOT STARTED |
| A09 | AI provider privacy | Provider retention/training/region/contract settings reviewed; minimum context and user notice implemented | NOT STARTED |
| A10 | AI prompt injection | Retrieved memories/transcripts treated as untrusted; no model-controlled privileged action; red-team tests pass | NOT STARTED |
| A11 | AI clinical boundaries | No diagnosis/treatment/medication advice; factual source-based summaries and escalation boundaries tested | NOT STARTED |
| A12 | Privacy lifecycle | Consent/notice, purpose, retention, correction, export, deletion, and backup expiry policy reviewed | NOT STARTED |
| A13 | Incident response | Incident contacts, triage, containment, secret rotation, evidence, communication, and recovery runbook tested | NOT STARTED |
| A14 | SBOM and supply chain | Release SBOM generated; dependencies/actions pinned or controlled; image/config scans reviewed | NOT STARTED |
| A15 | Recovery and resilience | Queue overflow, provider outage, DB outage, cache outage, and restore scenarios tested in isolation | NOT STARTED |
| A16 | Multi-language quality | English/Hindi/Marathi UI, errors, reminders, screen reader labels, speech, and user preference persistence reviewed | NOT STARTED |

## C. Suggested CI quality gates

Every pull request should run the applicable subset of:

- Frontend lint, type checking, unit tests, and production build.
- Backend formatting/linting, type checks, unit tests, and API integration tests.
- Authorization tests, especially cross-patient negative cases.
- Database migration validation.
- Secret scanning and dependency vulnerability scanning.
- Static application security testing (SAST).
- Container/infrastructure scanning when those artifacts exist.
- Software bill of materials (SBOM) generation for releases.

A finding must have a severity, owner, due date, and resolution or documented risk decision. Critical findings block merge/release.

## D. Evidence register

For each completed item, record:

| Field | Description |
|---|---|
| Checklist ID | For example, 2 or A01 |
| Evidence | CI run, test report, scan report, review, configuration export, or restore-drill record |
| Environment | Local, CI, staging, or production |
| Commit/release | Exact commit SHA or release version |
| Reviewer | Person who verified the evidence |
| Date | Date verified |
| Exceptions | Known limitation, risk owner, mitigation, and expiry/review date |

## E. Production go/no-go review

Before a production or real-patient pilot decision, confirm:

- [ ] Critical/high security findings are resolved or formally risk-accepted by an accountable owner.
- [ ] Authentication, authorization, cross-patient isolation, and revocation tests pass.
- [ ] No provider key or production secret is present in frontend bundles, Git history, logs, or public artifacts.
- [ ] Encryption and key-management configuration has been reviewed.
- [ ] Database and media backups have been restored successfully in a separate environment.
- [ ] Monitoring, alerting, request redaction, and incident response are operational.
- [ ] Performance test results match the approved workload and SLO.
- [ ] AI-provider data handling and user notice/consent have been reviewed.
- [ ] Accessibility and mobile critical journeys have been tested.
- [ ] Privacy/legal review has considered applicable Indian data-protection requirements and the actual deployment date/use case.
- [ ] An independent security review/penetration test appropriate to the risk has been completed.
- [ ] Release, rollback/forward-fix, and recovery owners are available.

## F. Standards baseline

Use OWASP ASVS 5.0.0 as the initial verification baseline, selecting and documenting applicable requirements. The checklist above is a project-specific summary and is not a substitute for the full ASVS requirements or independent assessment.

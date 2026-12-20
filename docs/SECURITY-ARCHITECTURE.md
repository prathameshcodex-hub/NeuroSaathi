# NeuroSaathi Security Architecture

**Document status:** Draft baseline (v0.1)
**Audience:** Developers, reviewers, QA, infrastructure operators, and AI coding assistants
**Applies to:** NeuroSaathi web application, APIs, databases, media storage, AI integrations, build pipeline, and production infrastructure

> This document is an engineering blueprint, not proof that the application is secure or legally compliant. Controls become accepted only after implementation, testing, review, and operational evidence. No system can be guaranteed to be unhackable.

## 1. Security objectives

NeuroSaathi may process personal information about older adults, caregivers, routines, family memories, photographs, voice recordings, and information related to cognitive health. The system must therefore:

1. Collect the minimum data needed for a stated feature.
2. Keep patient and caregiver accounts, roles, and permissions separate.
3. Prevent one patient/care circle from accessing another's data.
4. Keep provider API keys and infrastructure secrets out of browser code, source control, logs, and client-visible responses.
5. Protect data in transit, at rest, in backups, and while being processed.
6. Make access, changes, exports, deletion, and security-relevant actions auditable.
7. Fail safely when authentication, authorization, validation, storage, or an external provider fails.
8. Avoid presenting AI output as diagnosis, treatment, or clinically validated assessment.

## 2. Architecture decisions

### 2.1 Initial architecture: modular monolith

Start with one deployable FastAPI backend organised into modules with explicit interfaces. Keep AI orchestration as a separate internal module and worker boundary, not a separate public microservice at the beginning. Split services only when measured traffic, isolation, or operational needs justify the added complexity.

Proposed components:

- **Web client:** Existing React + TypeScript + Vite application.
- **API:** Python + FastAPI, Pydantic request/response schemas.
- **Relational database:** PostgreSQL, accessed through SQLAlchemy 2.x.
- **Schema migrations:** Alembic; every production schema change is versioned.
- **Cache / distributed rate-limit state:** Redis when required by multiple API instances.
- **Background work:** A queue and worker process for longer AI, media, notification, and report tasks. Celery + Redis is a candidate; choose and test before implementation rather than adding it by default.
- **Media storage:** Private object storage for photographs and audio; PostgreSQL stores metadata and ownership, not large media blobs.
- **Secrets and encryption keys:** Cloud secret manager and KMS/HSM-backed key management in production.
- **Observability:** Structured, redacted logs, metrics, traces, dashboards, and actionable alerts.

### 2.2 Logical request flow

```text
Browser
  -> HTTPS / CDN / WAF / edge rate limits
  -> Load balancer or reverse proxy
  -> Stateless FastAPI instance(s)
       -> PostgreSQL (private network)
       -> Redis (private network, if enabled)
       -> Private object storage (short-lived scoped access)
       -> Background queue / workers
            -> AI provider adapter(s) using backend-held secrets
            -> Speech-to-text / text-to-speech provider adapter(s)
  -> Central logs, metrics, traces, security alerts

Backups -> encrypted backup storage with separate access and restore tests
Secrets -> managed secret store / KMS; never served to the browser
```

The browser must never call a paid AI provider with a NeuroSaathi secret key. It calls NeuroSaathi's authenticated backend; the backend applies authorization, quotas, minimization, provider policy, and safe response handling.

## 3. Trust boundaries and access

Treat each of the following as a separate trust boundary:

- User's browser and device.
- Public edge / reverse proxy.
- API application process.
- Database and cache network.
- Media object storage.
- Background workers.
- External AI, speech, email, SMS, and analytics providers.
- Developer machines and CI/CD runners.
- Production operations and backup environments.

Use private networking for databases, caches, workers, and storage endpoints wherever the hosting platform supports it. Only the edge/API entry point should be publicly reachable. Administrative consoles must require strong authentication and restricted access.

## 4. Authentication

### 4.1 Web session baseline

Prefer opaque, server-managed sessions for the browser application. Deliver the session identifier only in a cookie configured with `Secure`, `HttpOnly`, and an appropriately selected `SameSite` policy. Rotate the session identifier after authentication and privilege changes. Expire inactive and absolute sessions. Provide server-side revocation and “log out all devices”.

Use CSRF protection for state-changing requests when cookie authentication is used. Keep production frontend and API under a same-site deployment arrangement where practical. Configure CORS to exact approved origins; never use wildcard origins with credentialed requests.

Do not store long-lived session or refresh tokens in `localStorage`. If a future native mobile client or third-party API client requires OAuth/OIDC, use Authorization Code with PKCE and separately documented token storage/rotation rules.

### 4.2 Account controls

- Verify email or phone before enabling sensitive account recovery flows.
- Use safe, single-use, expiring password-reset tokens; store only a hash of each token.
- Protect login, registration, verification, and reset endpoints against automated abuse.
- Require MFA for privileged caregiver administration and all staff/operator accounts; offer a strong factor such as TOTP or WebAuthn/passkeys.
- Notify users about important security events where appropriate.
- Design recovery for older adults without allowing a caregiver to silently take over a patient's account.
- Record the legal/consent basis for a caregiver's access. Do not assume that being a family member automatically grants authority to access all patient data.

### 4.3 Passwords

Store passwords with Argon2id using a vetted library and a cost configuration benchmarked on the deployment hardware. Use a unique salt generated by the library. OWASP currently lists several minimum Argon2id configurations; select an approved configuration, benchmark login capacity, and document the selected parameters. Never store reversible passwords, plain-text passwords, or fast unsalted hashes.

## 5. Authorization and patient/care-circle isolation

Use deny-by-default authorization. A role check alone is not sufficient. Every API operation that reads or changes a patient resource must verify the caller's relationship and permission for that specific resource.

Required rules:

- Each patient-owned record is associated with a patient/care-circle identifier.
- A caregiver receives access only after a verified invitation/consent or other legally reviewed authorization flow.
- Patient, caregiver, and administrator permissions are distinct and documented.
- Every detail, update, delete, download, export, and media access endpoint checks object-level permission server-side.
- Never trust a `patient_id`, `care_circle_id`, role, or owner value supplied by the browser without server-side verification.
- Prevent mass assignment by accepting explicit writable Pydantic schemas, not raw database models.
- Log sensitive access and permission changes without placing sensitive content in the audit log.
- Test cross-patient access with negative authorization tests (including identifier substitution).

Consider PostgreSQL row-level security as an additional defence-in-depth control after the application authorization model is stable. It does not replace application-level authorization tests.

## 6. Data classification and protection

Classify data before implementation:

| Class | Examples | Minimum handling |
|---|---|---|
| Public | Public marketing pages | Integrity and availability controls |
| Account data | Login identifier, preferences | Least privilege, TLS, encrypted storage and retention controls |
| Personal / sensitive | Contact information, care notes, memory stories, activity history | Minimise, encrypt at rest, object-level authorization, audit sensitive access |
| Media | Family photographs, uploaded audio | Private storage, encryption, strict size/type checks, malware scanning where available, short-lived scoped access |
| Credentials / secrets | Password hashes, session tokens, provider keys, encryption keys | Dedicated controls; never log or expose |

### 6.1 Encryption

- Enforce HTTPS/TLS for every production client/API connection; use TLS for service-to-service and database connections where supported.
- Enable managed encryption at rest for PostgreSQL, object storage, backups, and disks.
- For especially sensitive fields requiring application-level protection, use vetted authenticated encryption through a maintained library and envelope encryption with keys protected by KMS/HSM. Do not invent cryptographic algorithms or reuse nonces incorrectly.
- Keep encryption keys separate from the encrypted data and backups. Track key versions and define rotation/re-encryption procedures.
- Document which fields need searching/filtering. Encryption affects query capability; do not silently weaken protection to make queries easier.
- Never claim data is end-to-end encrypted unless the architecture actually prevents the server from decrypting it.

### 6.2 Media uploads

- Store media in private buckets/containers, never public by default.
- Validate file size, extension, MIME type, and file signature; do not trust the browser-provided MIME type.
- Generate random object names; do not use user-provided paths as storage paths.
- Scan uploads for malware where supported; quarantine before making available.
- Authorize every upload, preview, download, and delete operation.
- Use short-lived, narrowly scoped signed URLs only after the API verifies permission.
- Set quotas and retention rules; remove abandoned or revoked media.

## 7. Secret management and API keys

- Production secrets belong in a managed secret store (for example, the cloud provider's Secret Manager/Key Vault) and are accessed through workload identity/managed identity where possible.
- Use separate secrets for local development, test, staging, and production. Never reuse production credentials in development or CI.
- Keep local `.env` files untracked. Commit only `.env.example` containing names and placeholder values, never real values.
- Do not use `VITE_*` variables for secrets: Vite exposes these values to client-side code.
- Do not put secrets in source code, Docker images, frontend bundles, URLs, crash reports, logs, screenshots, or prompts sent to AI coding tools.
- Restrict secret access by service identity and environment. Audit reads and rotate compromised or stale credentials.
- Add secret scanning to local pre-commit and CI. A discovered secret must be revoked/rotated; deleting it from the latest commit is not sufficient.
- Apply provider-level usage limits, key restrictions, and budget alerts where available.

## 8. API and application security

- Validate all input with explicit Pydantic schemas, length/range limits, enums, and business-rule checks.
- Use SQLAlchemy parameter binding; never build SQL from untrusted strings.
- React escapes ordinary text by default. Avoid `dangerouslySetInnerHTML`; if rich HTML is ever required, use a strict maintained sanitizer and contextual output encoding.
- Deploy a restrictive Content Security Policy and appropriate browser security headers after testing compatibility.
- Use CSRF protection for cookie-authenticated state changes.
- Protect against SSRF: do not fetch arbitrary user-provided URLs from the server; use allowlists and network egress controls for required fetches.
- For file paths and archive processing, prevent traversal and enforce extraction limits.
- Apply request body, upload, timeout, pagination, and concurrency limits.
- Use distributed rate limiting when running multiple API instances. Apply different limits to login, password reset, search, uploads, exports, and AI endpoints.
- Return generic safe client errors; never return stack traces, SQL, secrets, provider error bodies, or internal infrastructure details.
- Use idempotency keys for operations that may be retried and require exactly-once business effects; do not assume network requests are delivered once.
- Wrap related writes in database transactions and define rollback behaviour.

## 9. AI and speech provider boundary

- The AI provider adapter is backend-only. Provider secrets never enter the browser.
- Send only the minimum context needed for a specific request. Do not transmit the entire patient profile, all family memories, or care notes by default.
- Before sending personal/sensitive data to an external provider, evaluate provider retention, model-training use, data region, contractual terms, security controls, and user notice/consent. Use zero-retention/no-training options only where contractually available and verified; do not assume them.
- Treat user text, uploaded content, retrieved memories, and external model output as untrusted input. Defend against prompt injection and data exfiltration.
- Validate AI output against strict schemas and allowlisted actions. The model must not directly execute database writes, access controls, arbitrary URLs, or privileged tools.
- Enforce the same user/patient authorization checks before retrieving context and before acting on a proposed operation.
- Apply provider timeouts, quotas, circuit breakers, retries with bounds, and graceful fallbacks.
- Keep clinical boundaries explicit: no diagnosis, treatment plan, medication adjustment, or unsupported clinical inference. Caregiver summaries should describe recorded events and identify their data source.
- Support English, Hindi, and Marathi through explicit language preferences and reviewed content. Patient and caregiver language preferences are independent.

## 10. Database, transactions, and migrations

- PostgreSQL is private-network only; no public database port.
- Use a dedicated least-privilege application DB role; migration role is separate from runtime role.
- Use parameterized queries and transaction boundaries for multi-record changes.
- Add database constraints for invariants that must hold even if application code has a bug.
- Use Alembic migrations committed with the code. Review migrations and test both upgrade and rollback/forward-fix plans against representative data.
- Prefer expand-and-contract migrations for production changes so old and new application versions can coexist during deployment.
- Back up before risky migrations; test restore separately.
- Use connection pooling and explicit pool limits. Do not open an unbounded connection per request.

## 11. Logging, monitoring, and incident response

- Use structured logs with a request/correlation ID.
- Never log passwords, password-reset tokens, session cookies, authorization headers, provider keys, encryption keys, full care notes, full memory stories, or raw patient voice transcripts by default.
- Log security events and access metadata with the minimum information needed for investigation.
- Keep an auditable record of permission grants/revocations, logins, exports, deletes, and sensitive record access.
- Monitor API latency/error rates, DB saturation, queue depth, rate-limit events, failed logins, unusual exports, storage errors, and provider failures.
- Alert on actionable thresholds. Protect log access and retention; keep logs separate from application users.
- Maintain an incident response runbook covering triage, containment, credential rotation, evidence preservation, notification/legal review, recovery, and post-incident learning.

## 12. Deployment and supply-chain security

CI/CD must, at minimum, run formatting/linting, unit and integration tests, migration checks, secret scanning, dependency vulnerability scanning, static analysis, and build checks. Production deployment requires a reviewed change and an approved release.

- Pin or lock dependency versions and review automated update pull requests.
- Generate a software bill of materials (SBOM) for release artifacts.
- Scan container images and infrastructure definitions where used.
- Build immutable artifacts once and promote the same artifact through environments.
- Use short-lived CI identity/OIDC rather than long-lived cloud credentials where supported.
- Protect main branch, require reviews, and restrict production deployment permissions.
- Define rollback and forward-fix paths; do not deploy untested database-destructive changes.

## 13. Availability and scaling security

- Put a WAF/CDN/DDoS protection layer in front of public APIs where the chosen hosting provider supports it.
- Keep API instances stateless so they can scale horizontally.
- Scale AI/media work separately through workers and bounded queues.
- Set per-user and per-care-circle quotas to prevent one account from exhausting shared resources.
- Use database connection pooling, query monitoring, pagination, and carefully selected indexes.
- Use cache only for data with a clear invalidation and privacy design; cache keys must include the correct tenant/user boundary.
- Test overload behaviour: bounded queues, timeouts, backpressure, circuit breakers, and safe degradation.
- Performance targets are provisional until measured in the selected environment.

## 14. Backup and disaster recovery

- Define approved RPO and RTO with product, operations, legal, and budget owners; do not publish an RPO/RTO until the architecture and restore drills prove it.
- Use automated encrypted database backups and point-in-time recovery if supported by the selected database service.
- Keep backups in a separate security boundary/account and, where required, a separate region.
- Back up media and critical configuration with documented retention and deletion policies.
- Restrict and audit backup access; test restore using isolated environments and synthetic data.
- Perform scheduled restore drills and record measured restore time and data-loss window.
- Ensure deletion/retention policies are considered for backups and document the expiry window.

## 15. External standards and references

Use these as evolving engineering references; pin the version used for each assessment:

- OWASP Application Security Verification Standard (ASVS) 5.0.0 stable: https://asvs.owasp.org/
- OWASP Password Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- OWASP API Security Top 10: https://owasp.org/www-project-api-security/
- Grafana k6 documentation: https://grafana.com/docs/k6/latest/

## 16. Release rule

No production release and no real patient data until the applicable security acceptance checklist is complete, critical/high findings are resolved or formally risk-accepted, backup restoration has been demonstrated, and an independent security review appropriate to the deployment risk has been completed.

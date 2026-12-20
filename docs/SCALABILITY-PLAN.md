# NeuroSaathi Scalability and Reliability Plan

**Document status:** Initial draft (v0.1)
**Goal:** Design for measured growth from a small pilot toward 1,000, 10,000, and eventually 100,000 concurrent users without claiming capacity before testing.

> Registered users, daily active users, concurrent users, requests per second, and concurrent AI sessions are different workload measures. Capacity must be validated against an explicit workload model and the actual hosting environment.

## 1. Scaling principles

1. Start with a modular monolith to keep the first deployment understandable and secure.
2. Keep API instances stateless so they can scale horizontally.
3. Move slow work (AI, speech processing, media processing, exports, notifications) to bounded background workers.
4. Keep database, cache, queue, and object storage private and separately observable.
5. Protect shared capacity with per-user/per-care-circle quotas and backpressure.
6. Scale based on measurements, not guesses or framework choice.
7. Do not introduce microservices, Kubernetes, sharding, or complex distributed systems until evidence justifies them.

## 2. Workload model required before capacity claims

Define and record:

- Expected active users by hour/day and geography.
- Peak concurrent web sessions.
- Requests per active user per minute, split by endpoint.
- Read/write ratio and size of typical database queries.
- Photo/audio upload count, file size, and download patterns.
- AI requests per user per day, average prompt/response size, and speech minutes.
- Notification/report/export rates.
- Session duration, retry patterns, and mobile network characteristics.
- Data retention and growth rate.

Track ordinary API load separately from AI-provider and speech-provider load. External provider latency, rate limits, and availability can dominate the end-user experience.

## 3. Deployment shape

### Initial pilot

- One managed PostgreSQL instance in a private network.
- One or more stateless FastAPI instances behind a reverse proxy/load balancer.
- Managed private object storage for images/audio.
- Redis only if required for distributed rate limits, cache, or a queue.
- Separate worker process for slow tasks once async work is introduced.
- Centralized monitoring, backups, and secrets management from the first hosted environment.

### Growth stage

- Scale API instances horizontally behind a load balancer.
- Use a managed connection pooler (or a carefully tuned pool) to prevent API replicas exhausting PostgreSQL connections.
- Scale workers separately based on queue depth and task latency.
- Use CDN delivery only for content that is safe to cache; private patient media must use authorization and short-lived scoped URLs.
- Add read replicas only after query/CPU/IO measurements show read pressure and after consistency requirements are documented.
- Add database partitioning or specialized storage only when table size and query plans justify it.

### Large-scale stage

Before targeting 100,000 concurrent users, complete a capacity review covering multi-zone deployment, database failover, cache/queue capacity, connection pooling, autoscaling limits, provider quotas, DDoS controls, regional strategy, observability, cost ceilings, and recovery drills.

Do not move to Kubernetes or split services solely because a user-count target sounds large. Choose infrastructure based on operational skills, budget, measured load, and recovery requirements.

## 4. Application design requirements

- Use pagination for every potentially large list.
- Avoid N+1 database queries; measure query counts and inspect query plans.
- Add indexes based on observed query patterns and explain plans.
- Keep request handlers bounded; do not perform long AI/speech operations synchronously in web workers.
- Use explicit network timeouts and bounded retries with jitter for external services.
- Use circuit breakers or equivalent failure isolation for AI/speech providers.
- Make background jobs idempotent and safe to retry.
- Bound queue length and define what happens when the queue is full.
- Apply per-user/care-circle quotas for AI tokens, speech minutes, file uploads, and exports.
- Use request IDs and trace context across API and worker boundaries.
- Avoid caching sensitive data unless there is a documented need, safe tenant-scoped key design, and invalidation plan.

## 5. Provisional service objectives

These are proposed engineering goals for test planning, not current performance claims. Adjust them after pilot measurements and product/business decisions.

| Metric | Initial target for ordinary authenticated API requests | Notes |
|---|---|---|
| Availability | Define pilot SLO before launch | Depends on hosting, maintenance, and support capacity |
| API latency | Establish p50/p95/p99 baseline; initially aim for p95 under 500 ms for lightweight non-AI reads | Excludes uploads and external AI/speech processing |
| HTTP server errors | Set an error-rate threshold for k6 and production alerts | Separate expected 4xx validation/auth errors from 5xx failures |
| Queue delay | Define per job class | AI/speech jobs need separate targets |
| DB connection saturation | Alert before pool exhaustion | Include connection wait time |
| AI provider failure | Timeouts, bounded retries, circuit breaker, safe fallback | Do not hold API workers indefinitely |

## 6. Staged performance test plan

Run tests only against an isolated test/staging environment with synthetic data and known cost limits. Do not load-test third-party AI providers without their permission and a budget/limit plan.

| Stage | Virtual users / concurrency | Test purpose | Gate to proceed |
|---|---:|---|---|
| P0 | 10-50 | Functional baseline and scripts | Correctness; no data leakage |
| P1 | 100 | Smoke/load baseline | Agreed latency/error thresholds pass |
| P2 | 500 | Early capacity profile | No uncontrolled queue/DB growth |
| P3 | 1,000 | First meaningful scale test | API, DB, cache, and workers remain within limits |
| P4 | 10,000 | Large load test | Dedicated test infrastructure and cost approval |
| P5 | 100,000 | High-scale validation | Dedicated environment, realistic workload, architecture/cost review, and coordinated provider tests |

A k6 test should use thresholds so a failing performance objective produces a failed test result. Record the environment size, region, dataset size, test script, VU pattern, result summary, and bottleneck findings for every run.

Test types:

- **Load:** Expected traffic profile over time.
- **Stress:** Gradually exceed expected load to identify the breaking point.
- **Spike:** Sudden traffic surge and recovery.
- **Soak/endurance:** Sustained traffic to expose leaks and resource drift.
- **Capacity:** Increase load until a defined resource or SLO limit is reached.
- **Failover/resilience:** Controlled instance, queue, cache, and database failure in an isolated environment.

## 7. Observability and bottleneck diagnosis

Collect:

- API request count, latency percentiles, status codes, and rate-limit events.
- CPU, memory, restart count, open connections, and worker utilisation.
- PostgreSQL query latency, slow queries, locks, active connections, pool wait, disk and IOPS.
- Redis memory, latency, evictions, and connection count where used.
- Queue depth, task wait time, task duration, retry count, and dead-letter count.
- Object-storage latency, upload/download errors, and bandwidth.
- AI/speech provider latency, quota errors, timeouts, cost, and fallback rate.
- User-visible success/failure rates for key flows.

Use dashboards and alerts; do not rely on raw server logs as the only monitoring mechanism.

## 8. Cost and abuse controls

- Set per-account and per-care-circle usage quotas.
- Add daily/monthly AI and speech budgets and provider alerts.
- Reject oversized uploads before storage processing.
- Rate-limit expensive searches, exports, uploads, and AI requests separately.
- Use concurrency limits for worker queues.
- Add a safe degraded mode when an external AI provider is unavailable; core saved memories and recorded data should remain accessible where possible.
- Track cost per active user and per AI/speech workflow before scaling.

## 9. Reliability, backup, and rollback

- Define RPO/RTO with cost and business owners; verify them through restore drills.
- Use automated encrypted backups and point-in-time recovery if supported.
- Test restoration of both database data and media references/files.
- Deploy immutable release artifacts through staging before production.
- Use backward-compatible expand-and-contract migrations.
- Maintain a documented rollback or forward-fix path for each release.
- Exercise failure scenarios in staging and record recovery evidence.

## 10. Acceptance evidence for scale claims

A claim such as “supports 10,000 concurrent users” may be made only after a repeatable test report identifies:

- Exact application version and infrastructure configuration.
- Region, instance sizes/counts, database tier, and cache/worker configuration.
- Workload model and number of concurrent users/VUs.
- Endpoint mix and read/write distribution.
- AI/speech traffic treatment and provider limits.
- Test duration, ramp pattern, and dataset size.
- p50/p95/p99 latency, error rate, throughput, saturation, and cost.
- Whether the system recovered after stress/spike tests.
- Known bottlenecks and exclusions.

Until that evidence exists, describe the platform as “designed with horizontal-scaling considerations” rather than claiming a tested capacity.

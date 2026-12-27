# Q15. Distributed Tracing & Cascade Failures across Distributed Ledgers

## 1. Root Cause Isolation

Span 5 identifies LedgerDB as the failing component. Updating account ID 92 encounters a lock-wait timeout after 2043 ms, propagating failure through LedgerEngine to the API Gateway. Successful authentication and balance auditing exclude those operations as the observed failure source.

## 2. Distributed Correlation Tracking

OpenTelemetry propagates a shared Trace ID and parent Span IDs through W3C traceparent headers across isolated microservices. Unique Span IDs reconstruct execution hierarchies, durations, dependencies and error propagation.

## 3. Database Platform Technical Triage Briefing

Inspect blocking transactions, lock graphs, transaction age and query execution plans. Evaluate READ COMMITTED isolation with explicit SELECT FOR UPDATE where read-modify-write consistency requires locking. Preserve atomic balance updates, deterministic lock ordering and short transaction boundaries. Verify account indexes, eliminate unnecessary nested transactions and implement bounded, idempotent retries. Validate ledger invariants through concurrent transaction testing before deployment.
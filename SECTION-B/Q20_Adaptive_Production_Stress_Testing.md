# Q20. Closed-Loop Observability: Adaptive Production-Driven Stress Testing

## 1. Production Telemetry Integration

Collect runtime logs, error rates, distributed traces and APM metrics using OpenTelemetry, Prometheus and centralized logging. Correlate trace IDs, endpoint identifiers, build versions and user journeys with automated test mappings. Convert recurring production failures, latency anomalies and traffic distributions into reproducible regression scenarios using sanitized telemetry.

## 2. Adaptive Stress-Testing Architecture

Implement an event-driven orchestration engine that prioritizes tests according to production failure frequency, traffic intensity and service criticality. Dynamically scale containerized Playwright and load-testing workers based on queue depth and workload requirements. Reproduce peak traffic patterns and inject controlled network latency, dependency failures and resource constraints within isolated production-like environments. Validate latency percentiles, throughput, error budgets, recovery behaviour and data-integrity invariants. Feed discovered failures into regression suites and CI/CD quality gates. Enforce resource budgets, circuit breakers, privacy controls and fault-injection safety boundaries.
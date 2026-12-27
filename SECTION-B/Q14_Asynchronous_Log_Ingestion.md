# Q14. Systems Scalability: Asynchronous Log Ingestion Topographies for Enterprise Triage

## 1. Horizontally Scalable Ingestion Architecture

Distribute approximately 1,167 requests per second across stateless API instances behind a load balancer. Persist raw logs and decoded screenshots in durable object storage. Publish payload references through a transactional outbox to a replicated Kafka broker before acknowledging reliable acceptance with HTTP 202. Deploy independently scalable background worker pools for asynchronous processing. Ensure at-least-once delivery, idempotent processing, durable acknowledgements, retry policies and dead-letter queues to prevent information loss.

## 2. Downstream Resource Protection

Enforce distributed token-bucket rate limiting against LLM request and token quotas. Apply bounded worker concurrency, token-aware batching, duplicate detection, exponential backoff with jitter and circuit breakers. Protect relational databases using bounded connection pools, short transactions and batched writes. Never hold database connections during LLM calls. Monitor queue lag, processing latency, token consumption, database connection utilization and retry rates. Apply backpressure when downstream capacity is exhausted.
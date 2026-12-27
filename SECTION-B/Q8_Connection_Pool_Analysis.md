# Q8. Systems Concurrency & Connection Pool Leak Mechanics under Distributed Strain

## 1. Profiling Strategy

Reproduce the failure by gradually increasing concurrency to 200 runners. Correlate HikariCP metrics, database diagnostics and JVM thread dumps using synchronized timestamps. Inspect database lock graphs, blocking transactions, nested transaction boundaries and query durations. Persistent lock waits with long connection-hold times indicate database contention. Use Java Flight Recorder to examine thread states, executor saturation, CPU throttling and runnable-thread-to-available-core ratios. Repeat controlled tests by independently removing lock contention and adjusting worker concurrency. Enable HikariCP leak detection and inspect connection acquisition and release paths to distinguish genuine leaks from slow transactions.

## 2. Required Telemetry

Monitor active, idle, total and maximum connections; pending acquisition threads; acquisition latency P50/P95/P99; connection usage duration; timeout counts; transaction age; database lock waits; deadlocks; RUNNABLE, BLOCKED and WAITING thread counts; executor queue depth; CPU utilization; context switches; and container CPU throttling. Correlate these measurements to establish the root cause.
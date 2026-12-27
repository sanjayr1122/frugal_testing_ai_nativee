# Q5. Log File Analysis: Garbage Collection Leaks & Microtask Loop Starvation

## 1. Sequence of Events Leading to V8 Memory Collapse

Under high concurrency, inadequate network backpressure causes socket buffer saturation. Pending asynchronous operations accumulate, leaving 68,240 unresolved closures that potentially retain references to request data and buffers. Excessive microtask processing can starve I/O callbacks, delaying socket drainage and resource cleanup. Heap utilization reaches 98.4%, triggering repeated garbage collection compaction cycles every 12 ms. Since retained objects remain reachable, garbage collection cannot reclaim sufficient memory. Eventually, V8 fails to allocate additional memory and terminates the Node.js process with a fatal out-of-memory error.

## 2. Why Traditional End-to-End Tests Fail to Detect the Issue

Low-concurrency functional UI tests validate visible behaviour without reproducing sustained traffic, socket saturation, asynchronous backlog or memory pressure. Consequently, they may report successful functionality while overlooking resource exhaustion. Production readiness requires concurrent load testing, endurance testing, heap profiling, event-loop delay monitoring, microtask backlog analysis and network backpressure validation.
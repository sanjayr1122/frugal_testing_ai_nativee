# Architectural Chaos: Engineering Asynchronous Network Interception and Fault-Injection Frameworks inside Playwright CI/CD Pipelines

## Abstract

Modern web applications increasingly depend on asynchronous communication, distributed services and real-time data streams. Traditional automated testing frameworks frequently assume stable network conditions and predictable application states. However, production environments introduce latency, resource contention, delayed responses and inconsistent event ordering. These conditions expose race conditions that conventional functional testing may overlook.

This article presents an architectural approach to integrating controlled network interception, fault injection, pixel-based state validation and circuit-breaker mechanisms into Playwright-based CI/CD pipelines. It also discusses practical implementation challenges and engineering trade-offs associated with building resilient automation frameworks.

## 1. The Limitations of Traditional Functional Automation

Conventional browser automation typically validates application behaviour through DOM selectors, API responses and predefined interaction sequences. Although these techniques are effective under stable conditions, they may fail to identify asynchronous inconsistencies.

For example, a real-time application may receive WebSocket messages that continuously update its visual state. An automated test can identify an element, calculate its coordinates and initiate an interaction. However, the application state may change before the interaction occurs.

This creates a time-of-check-to-time-of-use race condition. The automation framework may interact with an outdated target despite having previously validated its existence.

Static delays are not a reliable solution because network latency, browser scheduling and application processing times vary across execution environments. Resilient automation requires synchronization with observable application state rather than assumptions about elapsed time.

## 2. Architectural Design of a Fault-Injection Framework

A fault-injection framework should separate application execution, network manipulation, state observation and interaction validation into independent components.

The proposed architecture consists of the following layers:

- Application server and real-time WebSocket service.
- Playwright browser automation.
- Network interception and fault-injection middleware.
- Application state observation and validation.
- Interaction execution and circuit-breaker protection.
- Structured telemetry and CI/CD quality gates.

The network interception layer introduces controlled communication disturbances without requiring modifications to the production communication protocol.

Separating these responsibilities improves maintainability and allows individual testing components to evolve independently. It also prevents fault-injection logic from becoming tightly coupled with application-specific business behaviour.

## 3. Asynchronous WebSocket Interception

WebSocket communication introduces testing challenges because messages arrive asynchronously through persistent connections.

In my practical implementation, I developed a local HTML5 Canvas application containing a dynamically updated 10 × 10 grid. A WebSocket server continuously transmitted active-cell coordinates to the browser.

Playwright's WebSocket routing capability enabled interception of incoming messages before delivery to the application. This provided a controlled environment for observing application behaviour under delayed communication.

A Fibonacci-inspired delay sequence was introduced:

```text
1000 ms → 1000 ms → 2000 ms → 3000 ms
→ 5000 ms → 8000 ms
```

Individual injected delays were capped at 8,000 milliseconds.

Progressively increasing latency creates more demanding execution conditions than a single fixed delay. It helps expose assumptions about message arrival, synchronization and state freshness.

However, queued delivery introduces additional waiting time. Therefore, a maximum individual delay does not necessarily represent a maximum end-to-end latency. A production framework should separately measure scheduled delays, queue residence time and actual delivery latency.

## 4. Pixel-Based State Validation

HTML5 Canvas applications introduce an additional challenge because their internal visual elements are not represented as independent DOM nodes.

Traditional CSS selectors cannot directly identify individual Canvas cells. Consequently, my implementation used the Canvas `getImageData()` method to inspect actual rendered pixel values.

Inactive cells were represented using grey pixels, while active cells used the RGB value `(0, 200, 0)`.

The automation framework sampled cell positions to identify the active visual state. Browser animation-frame synchronization helped ensure that observations corresponded to rendered application frames.

This approach provides stronger visual evidence than relying exclusively on internal application variables.

Nevertheless, pixel-based detection introduces trade-offs. Device pixel ratios, antialiasing, browser scaling and rendering differences may affect coordinate calculations. Exact colour matching is appropriate for controlled environments, while production systems may require tolerance-based comparisons and region-level validation.

## 5. Preventing Asynchronous Interaction Races

Identifying a valid target does not guarantee that it remains valid when an interaction begins.

The framework therefore introduced a revalidation stage immediately before executing mouse operations.

The interaction sequence consisted of hovering over the active cell, performing a horizontal drag and executing a click. Before interaction, the automation verified the current Canvas frame, active pixel colour and target coordinates.

The implementation also evaluated coordinate deviations and measured the elapsed time between pixel validation and interaction initiation.

Successful experimental runs demonstrated that interactions could begin within the required 30–100 millisecond window. However, some runs exceeded the target because browser scheduling and automation overhead varied.

These observations demonstrate an important architectural principle: timing requirements should be measured rather than assumed. State-driven synchronization reduces race conditions, but shared computing resources prevent absolute execution-time guarantees.

## 6. Circuit Breakers and Failure Containment

Repeated automation failures should not trigger unlimited retries. Uncontrolled retry mechanisms can increase resource consumption, conceal application defects and generate misleading test reports.

A circuit breaker provides a structured mechanism for containing repeated failures through three operational states:

- CLOSED: Normal operations are permitted.
- OPEN: Further operations are blocked after a failure threshold is reached.
- HALF_OPEN: A limited recovery attempt is permitted after a cooldown period.

My implementation used a failure threshold of three and a recovery timeout of five seconds.

Standalone tests verified successful transitions between circuit-breaker states, including recovery after repeated failures and reopening following unsuccessful recovery attempts.

For production adoption, the circuit breaker should retain state across repeated interaction attempts and integrate with centralized execution telemetry. This would prevent separate workers from independently retrying the same failing operation without coordination.

## 7. Structured Validation of Corrupted Application State

Network reliability testing should extend beyond delayed communication. Applications must also reject malformed or semantically invalid data.

The practical framework included a corrupted-state test that introduced an invalid balance representation into a WebSocket payload.

The application rejected the malformed value, generated a structured validation error and transitioned into an error state.

Structured errors provide more actionable information than generic exceptions because they identify the affected field, error category and validation requirement.

Production systems should extend these checks through schema validation, numeric boundary testing, message sequence verification and application-specific business invariants.

## 8. Integrating Fault Injection into CI/CD Pipelines

Executing every fault-injection scenario for every commit can significantly increase pipeline duration and infrastructure costs.

A risk-based execution strategy provides a practical compromise.

Pull-request pipelines should execute essential synchronization, state-validation and interaction tests. Scheduled pipelines can perform extended latency experiments, concurrency testing and endurance scenarios.

Each execution should preserve evidence such as:

- Injected network delays and actual delivery timestamps.
- Canvas frame identifiers and pixel-validation results.
- Interaction timing measurements.
- Circuit-breaker state transitions.
- Structured validation errors and failure traces.

Deployment decisions should depend on explicit acceptance criteria rather than AI-generated interpretations alone. Critical failures must block deployment even when the overall test pass rate remains high.

## 9. Architectural Trade-Offs and Safety Considerations

Fault injection improves resilience testing but introduces additional engineering complexity.

Browser-level interception provides precise control over selected application messages but cannot reproduce every transport-layer failure. Network proxies and infrastructure-level fault injection provide broader coverage at the cost of additional operational complexity.

Pixel-based validation verifies rendered state but requires careful handling of display differences. DOM-based validation remains more efficient for conventional interfaces.

Aggressive fault injection can also produce unrealistic scenarios. Test designers should derive fault profiles from observed production telemetry whenever possible.

Finally, all experiments should operate within authorized, isolated environments. Execution budgets, bounded retries and deterministic termination mechanisms are essential to prevent testing infrastructure from becoming a source of instability.

## Conclusion

Reliable software automation requires more than validating successful execution under ideal conditions. Asynchronous communication, rendering delays and distributed system behaviour demand testing frameworks capable of observing and responding to changing application states.

Combining Playwright network interception, controlled fault injection, pixel-based validation, state revalidation and circuit-breaker mechanisms provides a foundation for resilience-oriented quality engineering.

The practical implementation demonstrates several of these mechanisms in a controlled environment, while the proposed architectural extensions address broader production requirements.

Ultimately, the objective of AI-native quality engineering should not be to maximize the number of generated tests, but to produce trustworthy evidence that software remains correct, observable and resilient under adverse operating conditions.

## Technical References

- Playwright WebSocketRoute documentation: https://playwright.dev/docs/api/class-websocketroute
- Playwright Network documentation: https://playwright.dev/docs/network
- MDN Canvas getImageData documentation: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData
- MDN requestAnimationFrame documentation: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- Microsoft Circuit Breaker Pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
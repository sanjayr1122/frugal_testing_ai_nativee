# Q7. Flaky Test Code Review & Clock-Drift Desynchronization in Ephemeral Workers

## 1. Causes of Execution Flakiness

Shared cloud workers experience CPU contention, hypervisor scheduling delays, container throttling, garbage collection pauses and variable network latency. These factors delay asynchronous callbacks and distributed transaction replication. Independent service clocks may also disagree. A fixed 15-second sleep cannot guarantee transaction completion. The immediate isVisible() check introduces a race condition, while page reloads may discard pending state. The performance mark records timing without providing synchronization.

## 2. State-Driven Refactoring

Replace static sleeps with asynchronous observers registered before navigation. Wait for a transaction-specific committed-state response, validate its payload and use Playwright's auto-retrying assertions before interaction.

```javascript
const { expect } = require("@playwright/test");

const committed = page.waitForResponse(async r =>
    r.url().includes("/api/ledger/status") &&
    r.ok() &&
    (await r.json()).status === "COMMITTED",
    { timeout: 30000 }
);

await page.goto("https://core-platform.com/ledger-vault");
await committed;

const button = page.locator("#action-confirm-btn");

await expect(button).toBeEnabled();
await button.click();
```

Use bounded timeouts, transaction correlation and explicit failure reporting instead of arbitrary delays or reloads.
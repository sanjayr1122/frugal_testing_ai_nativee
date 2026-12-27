
const CircuitBreaker = require("./circuit_breaker");

async function runCircuitTest() {
    const breaker = new CircuitBreaker({
        failureThreshold: 3,
        resetTimeout: 2000
    });

    console.log("Initial state:", breaker.getState());

    breaker.recordFailure("Stale Canvas frame");
    breaker.recordFailure("Coordinate deviation");
    breaker.recordFailure("Interaction timeout");

    console.log("\nAfter three failures:");
    console.log(breaker.getState());

    console.log("\nWaiting for recovery timeout...");
    await new Promise(resolve => setTimeout(resolve, 2100));

    console.log("\nFirst recovery attempt:");
    console.log("Can execute?", breaker.canExecute());

    console.log("\nTrying a second recovery attempt:");
    console.log("Can execute?", breaker.canExecute());

    console.log("\nSimulating recovery failure:");
    breaker.recordFailure("Canvas repaint failed");

    console.log("\nFinal state:");
    console.log(breaker.getState());
}

runCircuitTest();
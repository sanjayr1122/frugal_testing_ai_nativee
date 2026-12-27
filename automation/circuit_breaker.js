
class CircuitBreaker {
    constructor(options = {}) {
        this.failureThreshold = options.failureThreshold || 3;
        this.resetTimeout = options.resetTimeout || 5000;

        this.failureCount = 0;
        this.state = "CLOSED";
        this.lastFailureTime = null;
    }

    recordSuccess() {
        if (this.state === "OPEN") {
            return false;
        }

        this.failureCount = 0;
        this.state = "CLOSED";
        this.lastFailureTime = null;

        console.log("Circuit breaker: CLOSED - Operation successful.");

        return true;
    }

    recordFailure(reason) {
        if (this.state === "OPEN") {
            return;
        }

        this.failureCount++;

        console.log(
            `Failure ${this.failureCount}/${this.failureThreshold}: ${reason}`
        );

        // A failed HALF_OPEN recovery attempt reopens the circuit
        if (this.state === "HALF_OPEN") {
            this.state = "OPEN";
            this.lastFailureTime = Date.now();

            console.log(
                "Recovery failed. Circuit breaker OPEN again."
            );

            return;
        }

        this.lastFailureTime = Date.now();

        if (this.failureCount >= this.failureThreshold) {
            this.state = "OPEN";

            console.log(
                "Circuit breaker OPEN - Further interactions stopped."
            );
        }
    }

    canExecute() {
        if (this.state === "CLOSED") {
            return true;
        }

        // Only one recovery attempt is allowed
        if (this.state === "HALF_OPEN") {
            return false;
        }

        const elapsed = Date.now() - this.lastFailureTime;

        if (elapsed >= this.resetTimeout) {
            this.state = "HALF_OPEN";

            console.log(
                "Circuit breaker HALF_OPEN - One recovery attempt allowed."
            );

            return true;
        }

        return false;
    }

    getState() {
        return {
            state: this.state,
            failureCount: this.failureCount
        };
    }
}

module.exports = CircuitBreaker;
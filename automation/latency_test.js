
const { chromium } = require("playwright");

// Fibonacci-based delay sequence (milliseconds)
const fibonacciDelays = [
    1000,
    1000,
    2000,
    3000,
    5000,
    8000
];

const MAX_DELAY = 8000;
const TARGET_MESSAGES = 10;

let messageCount = 0;
let deliveredCount = 0;

// Promise chain preserves WebSocket message order
let deliveryQueue = Promise.resolve();

async function runLatencyTest() {

    console.log("Starting WebSocket Latency Test...");

    const browser = await chromium.launch({
        headless: false
    });

    try {

        const page = await browser.newPage();

        let resolveDelivery;

        const allMessagesDelivered = new Promise((resolve) => {
            resolveDelivery = resolve;
        });

        await page.routeWebSocket(
            "ws://localhost:8080",
            (webSocket) => {

                console.log("WebSocket interception active!");

                const server = webSocket.connectToServer();

                server.onMessage((message) => {

                    messageCount++;

                    if (messageCount > TARGET_MESSAGES) {
                        deliveryQueue = deliveryQueue.then(() => {
                            webSocket.send(message);
                        });

                        return;
                    }

                    const fibonacciIndex = Math.min(
                        messageCount - 1,
                        fibonacciDelays.length - 1
                    );

                    const requestedDelay =
                        fibonacciDelays[fibonacciIndex];

                    const delay = Math.min(
                        requestedDelay,
                        MAX_DELAY
                    );

                    const currentMessage = messageCount;

                    console.log(
                        `Message ${currentMessage} intercepted. ` +
                        `Injecting ${delay} ms delay.`
                    );

                    // Queue each message to preserve ordering
                    deliveryQueue = deliveryQueue.then(async () => {

                        await new Promise(resolve => {
                            setTimeout(resolve, delay);
                        });

                        webSocket.send(message);

                        deliveredCount++;

                        console.log(
                            `Message ${currentMessage} delivered in order.`
                        );

                        if (
                            deliveredCount === TARGET_MESSAGES
                        ) {
                            resolveDelivery();
                        }
                    });

                });
            }
        );

        await page.goto("http://localhost:3000");

        console.log("Canvas application opened.");

        await Promise.race([
            allMessagesDelivered,

            page.waitForTimeout(90000).then(() => {
                throw new Error(
                    "Timeout: Not all target messages were delivered."
                );
            })
        ]);

        // Wait until the delivery queue has finished
        await deliveryQueue;

        console.log("\nLatency test completed successfully.");

        console.log(
            "Total messages intercepted:",
            messageCount
        );

        console.log(
            "Delayed messages delivered:",
            deliveredCount
        );

        console.log(
            "Maximum individual delay applied:",
            MAX_DELAY,
            "ms"
        );

        console.log(
            "Message ordering:",
            "Preserved"
        );

    } finally {

        await browser.close();

        console.log("Browser closed.");

    }
}

runLatencyTest().catch((error) => {

    console.error("Latency test failed:", error);

    process.exitCode = 1;

});

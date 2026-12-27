
const { chromium } = require("playwright");

async function runCorruptedStateTest() {
    const browser = await chromium.launch({
        headless: false
    });

    try {
        const page = await browser.newPage();

        let injected = false;

        // Capture browser validation errors
        page.on("console", (message) => {
            if (
                message.text().includes(
                    "STRUCTURED VALIDATION ERROR"
                )
            ) {
                console.log(
                    "Browser reported structured validation error."
                );
                console.log(message.text());
            }
        });

        // Intercept WebSocket traffic
        await page.routeWebSocket(
            "ws://localhost:8080",
            (webSocket) => {
                console.log("WebSocket interception active.");

                const server = webSocket.connectToServer();

                server.onMessage((message) => {

                    // Inject corruption into the first message
                    if (!injected) {
                        injected = true;

                        const corruptedData = JSON.parse(message);

                        corruptedData.balance = "1e+7";

                        console.log(
                            "Injecting corrupted balance:",
                            corruptedData.balance
                        );

                        webSocket.send(
                            JSON.stringify(corruptedData)
                        );

                        return;
                    }

                    // Forward subsequent messages normally
                    webSocket.send(message);
                });
            }
        );

        console.log("Opening Canvas application...");

        await page.goto("http://localhost:3000");

        // Wait until the frontend rejects the corrupted value
        await page.waitForFunction(() => {
            return document.getElementById(
                "appStatus"
            ).textContent === "ERROR";
        }, { timeout: 10000 });

        console.log("\nCorrupted state test completed.");

        console.log(
            "Application status:",
            await page.locator("#appStatus").textContent()
        );

        console.log(
            "Corrupted value rejected successfully."
        );

    } catch (error) {
        console.error(
            "Corrupted state test failed:",
            error.message
        );
    } finally {
        await browser.close();
    }
}

runCorruptedStateTest();

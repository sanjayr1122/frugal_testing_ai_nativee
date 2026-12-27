
const { chromium } = require("playwright");
const { detectActiveCell } = require("./pixel_detector");
const CircuitBreaker = require("./circuit_breaker");

async function runInteractionTest() {
    const browser = await chromium.launch({
        headless: false
    });

    const breaker = new CircuitBreaker({
        failureThreshold: 3,
        resetTimeout: 5000
    });

    try {
        const page = await browser.newPage();

        await page.goto("http://localhost:3000");

        console.log("Waiting for active cell detection...");

        const detected = await detectActiveCell(page);

        console.log("Detected cell:", detected.row, detected.col);

        const coordinates = await page.locator("#gameCanvas").evaluate(
            (canvas, cell) => {
                const rect = canvas.getBoundingClientRect();

                return {
                    x: rect.left + ((cell.col + 0.5) / 10) * rect.width,
                    y: rect.top + ((cell.row + 0.5) / 10) * rect.height
                };
            },
            detected
        );

        console.log("Target coordinates:", coordinates);
        // Check whether the circuit breaker allows interaction
if (!breaker.canExecute()) {
    throw new Error(
        "Circuit breaker is OPEN. Interaction stopped."
    );
}

// Recheck the Canvas pixel and current frame
const liveCheck = await page.locator("#gameCanvas").evaluate(
    (canvas, cell) => {
        const ctx = canvas.getContext("2d");
        const rect = canvas.getBoundingClientRect();

        const x = Math.floor(
            (cell.col + 0.5) * canvas.width / 10
        );

        const y = Math.floor(
            (cell.row + 0.5) * canvas.height / 10
        );

        const pixel = ctx.getImageData(x, y, 1, 1).data;

        const activeCell =
            window.canvasTestbed.getActiveCell();

        return {
            isActive:
                pixel[0] === 0 &&
                pixel[1] === 200 &&
                pixel[2] === 0,

            isSameCell:
                activeCell.row === cell.row &&
                activeCell.col === cell.col,

            frameNumber:
                window.canvasTestbed.getFrameNumber(),

            centerX:
                rect.left +
                ((cell.col + 0.5) / 10) * rect.width,

            centerY:
                rect.top +
                ((cell.row + 0.5) / 10) * rect.height,

            rect: {
                left: rect.left,
                right: rect.right,
                top: rect.top,
                bottom: rect.bottom
            }
        };
    },
    detected
);

// Detect stale Canvas frames
if (
    !liveCheck.isActive ||
    !liveCheck.isSameCell ||
    liveCheck.frameNumber < detected.frameNumber
) {

    throw new Error(
        "Stale Canvas frame. Interaction cancelled."
    );
}

// Detect coordinate deviation
const deviationX = Math.abs(
    liveCheck.centerX - coordinates.x
);

const deviationY = Math.abs(
    liveCheck.centerY - coordinates.y
);

// Dynamically recalculate target coordinates if needed
if (deviationX > 10 || deviationY > 10) {
    console.log("Coordinate deviation detected.");

    coordinates.x = liveCheck.centerX;
    coordinates.y = liveCheck.centerY;

    console.log("Dynamic target coordinates updated:", coordinates);
}

// Ensure target is within Canvas boundaries
if (
    coordinates.x < liveCheck.rect.left ||
    coordinates.x > liveCheck.rect.right ||
    coordinates.y < liveCheck.rect.top ||
    coordinates.y > liveCheck.rect.bottom
) {

    throw new Error(
        "Invalid target coordinates. Interaction cancelled."
    );
}

console.log("Canvas frame validation successful.");
console.log("Coordinate validation successful.");

        // Measure from pixel validation
        const validationTime = detected.detectedAt;

        // Wait until 20ms after pixel validation
        // Allow the browser to process the next animation frame
await page.evaluate(
    () => new Promise(requestAnimationFrame)
);

        const actionStart = await page.evaluate(
            () => performance.now()
        );
        console.log(
            "Action start offset:",
            (actionStart - validationTime).toFixed(2),
            "ms"
        );

        // Hover
        await page.mouse.move(coordinates.x, coordinates.y);
        console.log("Hover completed.");

        // Drag 15px horizontally
        await page.mouse.down();

        await page.mouse.move(
            coordinates.x + 15,
            coordinates.y,
            { steps: 1 }
        );

        await page.mouse.up();
        console.log("Drag completed.");

        // Click
        await page.mouse.click(
            coordinates.x + 15,
            coordinates.y
        );
        breaker.recordSuccess();

        console.log("Circuit breaker:", breaker.getState());

        const actionEnd = await page.evaluate(
            () => performance.now()
        );

        const elapsed = actionEnd - validationTime;

        console.log("Hover, drag and click completed.");
        console.log(
            "Time from pixel validation:",
            elapsed.toFixed(2),
            "ms"
        );

        console.log(
            "Mouse action execution time:",
            (actionEnd - actionStart).toFixed(2),
            "ms"
        );

        const actionStartOffset = actionStart - validationTime;

if (
    actionStartOffset >= 30 &&
    actionStartOffset <= 100
) {
    console.log(
        "Timing requirement satisfied: actions initiated within 30–100 ms."
    );
} else {
    console.log(
        "Timing requirement NOT satisfied."
    );
}

console.log(
    "Total sequence completion time:",
    elapsed.toFixed(2),
    "ms"
);

    } catch (error) {
    breaker.recordFailure(error.message);

    console.error(
        "Interaction test failed:",
        error.message
    );

    console.log(
        "Circuit breaker state:",
        breaker.getState()
    );
} finally {
        await browser.close();
    }
}

runInteractionTest();

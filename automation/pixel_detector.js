
/**
 * Detects the active grid cell by reading Canvas pixel colors.
 * Uses requestAnimationFrame instead of fixed-interval polling.
 */

async function detectActiveCell(page, timeoutMs = 15000) {
    return await page.evaluate((timeout) => {
        return new Promise((resolve, reject) => {
            const canvas = document.getElementById("gameCanvas");

            if (!canvas) {
                reject(new Error("Canvas element not found."));
                return;
            }

            const ctx = canvas.getContext("2d", {
                willReadFrequently: true
            });

            if (!ctx) {
                reject(new Error("Canvas rendering context unavailable."));
                return;
            }

            const ROWS = 10;
            const COLS = 10;

            const CELL_WIDTH = canvas.width / COLS;
            const CELL_HEIGHT = canvas.height / ROWS;

            // Expected active and inactive pixel colors
            const ACTIVE_COLOR = {
                r: 0,
                g: 200,
                b: 0
            };

            const INACTIVE_COLOR = {
                r: 128,
                g: 128,
                b: 128
            };

            const startTime = performance.now();

            let previousFrameNumber =
                window.canvasTestbed?.getFrameNumber?.() ?? -1;

            function checkPixels() {
                const currentTime = performance.now();

                // Safety timeout
                if (currentTime - startTime > timeout) {
                    reject(
                        new Error("Timed out waiting for active Canvas pixels.")
                    );
                    return;
                }

                let detectedCell = null;

                // Read the center pixel of every grid cell
                for (let row = 0; row < ROWS; row++) {
                    for (let col = 0; col < COLS; col++) {

                        const x = Math.floor(
                            (col + 0.5) * CELL_WIDTH
                        );

                        const y = Math.floor(
                            (row + 0.5) * CELL_HEIGHT
                        );

                        const pixel = ctx.getImageData(
                            x,
                            y,
                            1,
                            1
                        ).data;

                        const isActive =
                            pixel[0] === ACTIVE_COLOR.r &&
                            pixel[1] === ACTIVE_COLOR.g &&
                            pixel[2] === ACTIVE_COLOR.b;

                        const isInactive =
                            pixel[0] === INACTIVE_COLOR.r &&
                            pixel[1] === INACTIVE_COLOR.g &&
                            pixel[2] === INACTIVE_COLOR.b;

                        if (isActive) {
                            detectedCell = {
                                row,
                                col,
                                pixel: {
                                    r: pixel[0],
                                    g: pixel[1],
                                    b: pixel[2]
                                }
                            };
                        }

                        // Ignore unexpected colors
                        if (!isActive && !isInactive) {
                            continue;
                        }
                    }
                }

                const currentFrameNumber =
                    window.canvasTestbed?.getFrameNumber?.() ?? -1;

                // Accept only after a fresh Canvas redraw
                if (
                    detectedCell &&
                    currentFrameNumber !== previousFrameNumber
                ) {
                    resolve({
                        ...detectedCell,
                        frameNumber: currentFrameNumber,
                        detectedAt: performance.now()
                    });

                    return;
                }

                previousFrameNumber = currentFrameNumber;

                // Check again on the next browser animation frame
                requestAnimationFrame(checkPixels);
            }

            requestAnimationFrame(checkPixels);
        });
    }, timeoutMs);
}

module.exports = {
    detectActiveCell
};

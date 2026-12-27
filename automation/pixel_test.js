
const { chromium } = require("playwright");
const { detectActiveCell } = require("./pixel_detector");

async function runPixelTest() {
    const browser = await chromium.launch({
        headless: false
    });

    try {
        const page = await browser.newPage();

        console.log("Opening Canvas application...");

        await page.goto("http://localhost:3000");

        console.log("Waiting for active Canvas pixels...");

        const result = await detectActiveCell(page);

        console.log("\nPixel detection successful!");
        console.log("Detected row:", result.row);
        console.log("Detected column:", result.col);
        console.log("Pixel color:", result.pixel);
        console.log("Canvas frame:", result.frameNumber);
        console.log("Detection time:", result.detectedAt);

    } catch (error) {
        console.error("Pixel test failed:", error.message);
    } finally {
        await browser.close();
    }
}

runPixelTest();

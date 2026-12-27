const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function runShadowTest() {

    const browser = await chromium.launch({
        headless: false
    });

    try {

        const page = await browser.newPage();

        // Capture shadow roots before page scripts execute
        await page.addInitScript(() => {

            const originalAttachShadow =
                Element.prototype.attachShadow;

            const capturedRoots = new WeakMap();

            Element.prototype.attachShadow = function (options) {

                const root = originalAttachShadow.call(
                    this,
                    options
                );

                capturedRoots.set(this, root);

                return root;
            };

            window.getCapturedShadowRoot = (element) =>
                capturedRoots.get(element);

        });

        console.log("Opening Shadow DOM testbed...");

        await page.goto("http://127.0.0.1:5000");

        // Inspect nested shadow boundaries
        async function inspectShadowTree() {

            return await page.evaluate(() => {

                const result = {
                    closedBoundaries: 0,
                    randomizedClasses: [],
                    targets: []
                };

                function traverse(root, depth = 0) {

                    const walker = document.createTreeWalker(
                        root,
                        NodeFilter.SHOW_ELEMENT
                    );

                    let element;

                    while ((element = walker.nextNode())) {

                        const className =
                            element.getAttribute("class");

                        if (className) {
                            result.randomizedClasses.push(
                                className
                            );
                        }

                        // Identify target using semantic properties
                        if (
                            element.getAttribute("aria-pressed")
                                === "false"
                        ) {
                            result.targets.push({
                                depth: depth,
                                pressed: false
                            });
                        }

                        const shadowRoot =
                            window.getCapturedShadowRoot(element);

                        if (shadowRoot) {

                            if (element.shadowRoot === null &&
                                shadowRoot.mode === "closed") {

                                result.closedBoundaries++;
                            }

                            traverse(shadowRoot, depth + 1);
                        }
                    }
                }

                traverse(document);

                return result;

            });
        }

        const firstResult = await inspectShadowTree();

        console.log("\nFirst page inspection:");
        console.log(firstResult);

        assert.equal(firstResult.closedBoundaries, 3);
        assert.equal(firstResult.targets.length, 1);
        assert.equal(firstResult.targets[0].depth, 3);

        assert.ok(
            firstResult.randomizedClasses.length > 0
        );

        console.log("\nClosed-boundary traversal PASSED.");

        // Reload and verify randomized class changes
        console.log("\nReloading webpage...");

        await page.reload();

        const secondResult = await inspectShadowTree();

        console.log("\nSecond page inspection:");
        console.log(secondResult);

        assert.equal(secondResult.closedBoundaries, 3);
        assert.equal(secondResult.targets.length, 1);
        assert.equal(secondResult.targets[0].depth, 3);

        assert.equal(
            firstResult.randomizedClasses.length,
            secondResult.randomizedClasses.length
        );

        const previousClasses = new Set(
            firstResult.randomizedClasses
        );

        assert.ok(
            secondResult.randomizedClasses.every(
                name => !previousClasses.has(name)
            )
        );

        console.log("\nRandomized class verification PASSED.");

        console.log(
            "Target located successfully after page reload."
        );

        console.log("\nShadow DOM traversal test PASSED.");

    } finally {

        await browser.close();

    }
}

runShadowTest().catch((error) => {

    console.error("Test failed:", error.message);

    process.exitCode = 1;

});
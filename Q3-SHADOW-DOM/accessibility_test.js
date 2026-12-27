const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function runAccessibilityTest() {

    const browser = await chromium.launch({
        headless: false
    });

    try {

        const page = await browser.newPage();

        const cdp = await page.context()
            .newCDPSession(page);

        await cdp.send("Accessibility.enable");

        console.log("Opening accessibility testbed...");

        await page.goto("http://127.0.0.1:5000");

        // Extract browser accessibility tree
        const { nodes } = await cdp.send(
            "Accessibility.getFullAXTree"
        );

        console.log(
            "Accessibility nodes extracted:",
            nodes.length
        );

        // Read accessibility properties
        function getProperty(node, propertyName) {

            return node.properties?.find(
                property => property.name === propertyName
            )?.value?.value;
        }

        // Build accessibility node lookup
        const nodeMap = new Map(
            nodes.map(node => [node.nodeId, node])
        );

        // Calculate semantic ancestor path
        function getAncestorRoles(node) {

            const roles = [];

            let current = node;

            while (current.parentId) {

                current = nodeMap.get(current.parentId);

                if (!current) {
                    break;
                }

                if (current.role?.value) {
                    roles.unshift(current.role.value);
                }
            }

            return roles;
        }

        // Locate target using accessibility semantics
        const candidates = nodes.filter(node => {

            const ancestorRoles = getAncestorRoles(node);

            return (
                !node.ignored &&
                node.role?.value === "button" &&
                String(getProperty(node, "pressed")) === "false" &&
                getProperty(node, "disabled") !== true &&
                ancestorRoles.includes("group") &&
                ancestorRoles.includes("region")
            );
        });

        assert.equal(
            candidates.length,
            1,
            "Expected exactly one accessibility target."
        );

        const target = candidates[0];

        console.log("\nAccessibility target located.");

        console.log("Role:", target.role.value);

        console.log(
            "Pressed state:",
            getProperty(target, "pressed")
        );

        console.log(
            "Accessibility path:",
            getAncestorRoles(target)
                .concat(target.role.value)
                .join(" -> ")
        );

        assert.ok(target.backendDOMNodeId);

        // Resolve the selected accessibility node
        const { object } = await cdp.send(
            "DOM.resolveNode",
            {
                backendNodeId: target.backendDOMNodeId
            }
        );

        // Execute action on the resolved target
        await cdp.send("Runtime.callFunctionOn", {
            objectId: object.objectId,

            functionDeclaration: function () {
                this.click();
            }.toString()
        });

        console.log("\nTarget action executed.");

        // Refresh accessibility tree after interaction
        const updatedTree = await cdp.send(
            "Accessibility.getFullAXTree"
        );

        const updatedTarget = updatedTree.nodes.find(
            node =>
                node.backendDOMNodeId ===
                target.backendDOMNodeId
        );

        assert.ok(updatedTarget);

        // Verify accessibility state transition
        assert.equal(
            String(getProperty(updatedTarget, "pressed")),
            "true"
        );

        console.log(
            "Updated pressed state:",
            getProperty(updatedTarget, "pressed")
        );

        console.log("Accessibility state transition PASSED.");

        // Locate assertive accessibility alert region
        const alert = updatedTree.nodes.find(
            node =>
                !node.ignored &&
                node.role?.value === "alert" &&
                getProperty(node, "live") === "assertive"
        );

        assert.ok(
            alert,
            "Assertive accessibility alert not found."
        );

        console.log("\nAccessibility alert detected.");

        console.log("Alert role:", alert.role.value);

        console.log(
            "Live region:",
            getProperty(alert, "live")
        );

        console.log("\nAccessibility tree test PASSED.");

    } finally {

        await browser.close();
    }
}

runAccessibilityTest().catch((error) => {

    console.error("Test failed:", error.message);

    process.exitCode = 1;

});
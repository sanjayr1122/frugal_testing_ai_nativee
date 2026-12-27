const assert = require("node:assert/strict");
const crypto = require("crypto");

const SECRET_KEY = "frugal-local-test-secret";

const BASE_URL = "http://127.0.0.1:4000";

async function runReplayTest() {

    console.log("Starting Cryptographic Replay Test...");

    // Initial transaction data
    const transactionBody = {
        amount: 5000,
        currency: "INR",
        status: "PENDING"
    };

    // STEP 1: Create transaction using POST
    console.log("\nCreating initial transaction...");

    const response = await fetch(
        `${BASE_URL}/transactions`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(transactionBody)
        }
    );

    console.log("POST response status:", response.status);

    // Assert successful transaction creation
    assert.equal(response.status, 201);

    // Extract transaction ID from response header
    const transactionId = response.headers.get(
        "X-Transaction-ID"
    );

    assert.ok(transactionId, "Transaction ID is missing");

    console.log("Transaction ID:", transactionId);

    // Extract response body
    const responseBody = await response.json();

    const challengeToken = responseBody.challengeToken;

    assert.ok(challengeToken, "Challenge token is missing");

    console.log("Challenge token:", challengeToken);

    // Decode the server-provided challenge
    const challenge = JSON.parse(
        Buffer.from(
            challengeToken,
            "base64url"
        ).toString("utf8")
    );

    assert.ok(challenge.nonce);
    assert.ok(challenge.timestamp);
    assert.ok(challenge.salt);

    console.log("\nDecoded server challenge:");

    console.log("Nonce:", challenge.nonce);
    console.log("Server timestamp:", challenge.timestamp);
    console.log("Salt:", challenge.salt);

    console.log("\nDynamic sequence chaining successful.");
        // Independently calculate the initial state hash
    const expectedInitialHash = crypto
        .createHash("sha512")
        .update(
            JSON.stringify([
                transactionId,
                JSON.stringify(transactionBody),
                challenge.timestamp,
                challenge.salt,
                challenge.nonce
            ]),
            "utf8"
        )
        .digest("hex");

    // Verify the initial server-generated hash
    assert.equal(
        responseBody.stateHash,
        expectedInitialHash
    );

    console.log("Initial state hash verification PASSED.");
    // STEP 2: Prepare the PUT request body
    const updateBody = {
        amount: 7500,
        currency: "INR",
        status: "COMPLETED"
    };

    // Preserve the exact raw request body
    const rawBody = JSON.stringify(updateBody);

    // Extract dynamic challenge values
    const timestamp = challenge.timestamp;
    const salt = challenge.salt;
    const nonce = challenge.nonce;

    // Combine transaction-specific authentication data
    const signingData = JSON.stringify([
        transactionId,
        rawBody,
        timestamp,
        salt,
        nonce
    ]);

    // Generate HMAC-SHA512 authentication value
    const mac = crypto
        .createHmac("sha512", SECRET_KEY)
        .update(signingData, "utf8")
        .digest("hex");

    // Validate generated HMAC format
    assert.match(mac, /^[a-f0-9]{128}$/);

    console.log("\nGenerating cryptographic authentication...");

    console.log("Raw transaction body:", rawBody);

    console.log("Timestamp:", timestamp);

    console.log("Salt:", salt);

    console.log("Nonce:", nonce);

    console.log("X-Frugal-Mac:", mac);

    console.log("HMAC length:", mac.length);

    console.log("\nHMAC-SHA512 generation successful.");
        // STEP 3: Prepare authentication headers
    const headers = {
        "Content-Type": "application/json",
        "X-Frugal-Mac": mac,
        "X-Frugal-Timestamp": timestamp,
        "X-Frugal-Nonce": nonce
    };

    console.log("\nSending authenticated PUT request...");

    // Send authenticated PUT request
    const putResponse = await fetch(
        `${BASE_URL}/transactions/${transactionId}`,
        {
            method: "PUT",
            headers: headers,
            body: rawBody
        }
    );

    console.log("PUT response status:", putResponse.status);

    const putResult = await putResponse.json();
    const putCompletedAt = performance.now();

    console.log("PUT response:", putResult);

    // Assert successful authentication and update
    assert.equal(putResponse.status, 200);

    assert.equal(
        putResult.transactionId,
        transactionId
    );

    assert.deepEqual(putResult.data, updateBody);

    console.log("\nAuthenticated PUT request successful.");
        // Independently calculate the updated state hash
    const expectedUpdatedHash = crypto
        .createHash("sha512")
        .update(
            JSON.stringify([
                expectedInitialHash,
                transactionId,
                rawBody,
                timestamp,
                salt,
                nonce
            ]),
            "utf8"
        )
        .digest("hex");

    // Verify the previous state hash
    assert.equal(
        putResult.previousHash,
        expectedInitialHash
    );

    // Verify the updated state hash
    assert.equal(
        putResult.stateHash,
        expectedUpdatedHash
    );

    // Verify the complete hash chain
    assert.deepEqual(
        putResult.hashChain,
        [
            expectedInitialHash,
            expectedUpdatedHash
        ]
    );

    // Verify successful mutation count
    assert.equal(putResult.mutationCount, 1);

    console.log("\nHash-chain verification PASSED.");
    console.log("Hash-chain length:", putResult.hashChain.length);
    console.log("Mutation count:", putResult.mutationCount);
        // STEP 4: Replay the exact same authenticated request
    console.log("\nPreparing replay attack...");

    const targetReplayDelay = 150;

// Calculate the exact target deadline
const replayDeadline =
    putCompletedAt + targetReplayDelay;

// Wait for most of the remaining duration
const remainingDelay =
    replayDeadline - performance.now();

if (remainingDelay > 20) {
    await new Promise(resolve =>
        setTimeout(resolve, remainingDelay - 20)
    );
}

// High-resolution precision wait
while (performance.now() < replayDeadline) {
    // Wait until the target deadline
}

const replayStartedAt = performance.now();

    // Resend the identical request
    const replayResponse = await fetch(
        `${BASE_URL}/transactions/${transactionId}`,
        {
            method: "PUT",
            headers: headers,
            body: rawBody
        }
    );

    const replayDelay =
        replayStartedAt - putCompletedAt;

    console.log(
        "Actual replay delay:",
        replayDelay.toFixed(2),
        "ms"
    );

    console.log(
        "Replay response status:",
        replayResponse.status
    );

    const replayResult = await replayResponse.json();

    console.log("Replay response:", replayResult);

    // Detect high-risk duplicate mutation vulnerability
    if (replayResponse.ok) {

        throw new Error(
            "HIGH-RISK DATA-MUTATION VULNERABILITY: " +
            "Backend accepted a replayed transaction!"
        );
    }

    // Assert replay rejection
    assert.equal(replayResponse.status, 409);

    assert.equal(
        replayResult.code,
        "REPLAY_ATTACK_DETECTED"
    );
        // Validate replay timing accuracy
    const timingTolerance = 1;

    const timingDeviation = Math.abs(
        replayDelay - targetReplayDelay
    );

    console.log(
        "Timing deviation:",
        timingDeviation.toFixed(3),
        "ms"
    );

    assert.ok(
        timingDeviation <= timingTolerance,
        `Replay timing failed: ${replayDelay.toFixed(3)} ms`
    );

    console.log("Replay timing assertion PASSED.");
        // STEP 5: Verify transaction state after replay rejection
    console.log("\nVerifying post-replay transaction state...");

    const stateResponse = await fetch(
        `${BASE_URL}/transactions/${transactionId}`,
        {
            method: "GET"
        }
    );

    assert.equal(stateResponse.status, 200);

    const finalState = await stateResponse.json();

    // Verify transaction identity
    assert.equal(
        finalState.transactionId,
        transactionId
    );

    // Verify transaction data remains unchanged
    assert.deepEqual(
        finalState.data,
        updateBody
    );

    // Verify transaction status
    assert.equal(finalState.status, "UPDATED");

    // Verify no duplicate mutation occurred
    assert.equal(finalState.mutationCount, 1);

    // Verify the latest state hash remains unchanged
    assert.equal(
        finalState.stateHash,
        expectedUpdatedHash
    );

    // Verify the hash chain remains unchanged
    assert.deepEqual(
        finalState.hashChain,
        [
            expectedInitialHash,
            expectedUpdatedHash
        ]
    );

    console.log("Transaction data unchanged.");
    console.log("State hash unchanged.");
    console.log("Hash-chain length:", finalState.hashChain.length);
    console.log("Final mutation count:", finalState.mutationCount);

    console.log("Post-replay state verification PASSED.");
    console.log("Duplicate data mutation prevented successfully.");

    console.log("\nReplay attack rejected successfully.");
    console.log("Replay protection test PASSED.");
}

runReplayTest().catch((error) => {

    console.error("Test failed:", error.message);

    process.exitCode = 1;

});
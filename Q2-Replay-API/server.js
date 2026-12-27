const express = require("express");
const crypto = require("crypto");

const app = express();

const PORT = 4000;
const HOST = "127.0.0.1";

app.use(express.json({
    verify: (req, res, buf) => {
        req.rawBody = buf.toString("utf8");
    }
}));

// Store transactions in memory
const transactions = new Map();

// Store used nonces for replay detection
const usedNonces = new Set();

// Shared secret for local testing only
const SECRET_KEY = "frugal-local-test-secret";

// Generate timestamp in microseconds
const epochMicros = BigInt(Date.now()) * 1000n;
const monotonicStart = process.hrtime.bigint();

function getMicrosecondTimestamp() {
    const elapsedMicros =
        (process.hrtime.bigint() - monotonicStart) / 1000n;

    return (epochMicros + elapsedMicros).toString();
}

// Health check endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Frugal Cryptographic Replay API",
        status: "RUNNING"
    });
});

// Create a new transaction
app.post("/transactions", (req, res) => {

    const transactionId = crypto.randomUUID();

    const nonce = crypto.randomBytes(16)
        .toString("hex");

    const salt = crypto.randomBytes(16)
        .toString("hex");

    const timestamp = getMicrosecondTimestamp();
        // Generate initial transaction state hash
    const initialHash = crypto
        .createHash("sha512")
        .update(
            JSON.stringify([
                transactionId,
                req.rawBody,
                timestamp,
                salt,
                nonce
            ]),
            "utf8"
        )
        .digest("hex");

    console.log("Initial state hash:", initialHash);

    // Generate challenge token
    const challenge = {
        nonce: nonce,
        timestamp: timestamp,
        salt: salt
    };

    const challengeToken = Buffer.from(
        JSON.stringify(challenge)
    ).toString("base64url");

    // Store transaction and challenge
    transactions.set(transactionId, {
    id: transactionId,
    data: req.body,
    nonce: nonce,
    salt: salt,
    timestamp: timestamp,
    status: "CREATED",
    stateHash: initialHash,
    hashChain: [initialHash],
    mutationCount: 0
});

    // Return transaction ID in response header
    res.setHeader(
        "X-Transaction-ID",
        transactionId
    );

    console.log("Transaction created:", transactionId);
    console.log("Nonce:", nonce);
    console.log("Timestamp:", timestamp);
    console.log("Salt:", salt);

    res.status(201).json({
    message: "Transaction created successfully",
    challengeToken: challengeToken,
    stateHash: initialHash
    });
});
// Authenticated transaction update
app.put("/transactions/:id", (req, res) => {

    const transactionId = req.params.id;

    const transaction = transactions.get(transactionId);

    // Check whether the transaction exists
    if (!transaction) {
        return res.status(404).json({
            code: "TRANSACTION_NOT_FOUND"
        });
    }

    // Extract authentication headers
    const receivedMac = req.get("X-Frugal-Mac");
    const timestamp = req.get("X-Frugal-Timestamp");
    const nonce = req.get("X-Frugal-Nonce");

    // Validate required authentication headers
    if (!receivedMac || !timestamp || !nonce) {
        return res.status(401).json({
            code: "MISSING_AUTHENTICATION_HEADERS"
        });
    }

    // Validate server-issued challenge
    if (
        timestamp !== transaction.timestamp ||
        nonce !== transaction.nonce
    ) {
        return res.status(401).json({
            code: "INVALID_CHALLENGE"
        });
    }

    // Reconstruct the original signing data
    const signingData = JSON.stringify([
        transactionId,
        req.rawBody,
        timestamp,
        transaction.salt,
        nonce
    ]);

    // Independently generate the expected HMAC
    const expectedMac = crypto
        .createHmac("sha512", SECRET_KEY)
        .update(signingData, "utf8")
        .digest("hex");

    // Validate MAC format
    if (!/^[a-f0-9]{128}$/.test(receivedMac)) {
        return res.status(401).json({
            code: "INVALID_MAC_FORMAT"
        });
    }

    // Securely compare both HMAC values
    const isValidMac = crypto.timingSafeEqual(
        Buffer.from(receivedMac, "hex"),
        Buffer.from(expectedMac, "hex")
    );

    if (!isValidMac) {
        console.log("Authentication failed.");

        return res.status(401).json({
            code: "INVALID_HMAC"
        });
    }

        console.log("HMAC authentication successful.");

    // Detect previously consumed nonces
    if (usedNonces.has(nonce)) {

        console.error(
            "REPLAY ATTACK DETECTED:",
            transactionId
        );

        return res.status(409).json({
            name: "ReplayAttackError",
            code: "REPLAY_ATTACK_DETECTED",
            message: "This nonce has already been consumed.",
            transactionId: transactionId
        });
    }

    // Consume the nonce before updating the transaction
    usedNonces.add(nonce);

    console.log("Nonce consumed successfully:", nonce);

    // Update transaction data
        // Preserve the previous transaction state hash
    const previousHash = transaction.stateHash;

    // Generate the next hash in the chain
    const updatedHash = crypto
        .createHash("sha512")
        .update(
            JSON.stringify([
                previousHash,
                transactionId,
                req.rawBody,
                timestamp,
                transaction.salt,
                nonce
            ]),
            "utf8"
        )
        .digest("hex");

    // Update transaction data
    transaction.data = req.body;
    transaction.status = "UPDATED";

    // Update hash-chain state
    transaction.stateHash = updatedHash;
    transaction.hashChain.push(updatedHash);

    // Track successful transaction mutations
    transaction.mutationCount++;

    console.log("Transaction updated:", transactionId);
    console.log("Previous state hash:", previousHash);
    console.log("Updated state hash:", updatedHash);
    console.log("Hash-chain length:", transaction.hashChain.length);
    console.log("Mutation count:", transaction.mutationCount);

    return res.status(200).json({
        message: "Transaction updated successfully",
        transactionId: transactionId,
        data: transaction.data,
        previousHash: previousHash,
        stateHash: updatedHash,
        hashChain: transaction.hashChain,
        mutationCount: transaction.mutationCount
    });
});
// Retrieve current transaction state for verification
app.get("/transactions/:id", (req, res) => {

    const transactionId = req.params.id;

    const transaction = transactions.get(transactionId);

    if (!transaction) {
        return res.status(404).json({
            code: "TRANSACTION_NOT_FOUND"
        });
    }

    return res.status(200).json({
        transactionId: transaction.id,
        data: transaction.data,
        status: transaction.status,
        stateHash: transaction.stateHash,
        hashChain: transaction.hashChain,
        mutationCount: transaction.mutationCount
    });
});
// Start local API server
app.listen(PORT, HOST, () => {

    console.log(
        `Replay API running at http://${HOST}:${PORT}`
    );

    console.log("Waiting for API requests...");

});
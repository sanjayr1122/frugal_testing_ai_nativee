# Frugal Testing – AI-Native Software Engineering Internship Assignment

## Author

**SANJAY RAKSHIT GRANDHI**

B.Tech – Computer Science and Engineering  
GITAM University | 2027

- GitHub: https://github.com/sanjayr1122
- LinkedIn: https://www.linkedin.com/in/sanjay-rakshit-grandhi-1b931a36b/

## Project Overview

This repository contains my technical assignment for the AI-Native Software Engineering Internship at Frugal Testing.

The assignment explores advanced software quality engineering, asynchronous browser automation, network fault injection, cryptographic API testing, accessibility-based automation, AI safety and resilient system architecture.

## Key Features

- Asynchronous WebSocket interception.
- Fibonacci-based network latency injection.
- HTML5 Canvas pixel-based state detection.
- Dynamic coordinate and frame validation.
- Hover, drag and click automation.
- Circuit-breaker failure containment and recovery.
- Structured corrupted-state validation.
- HMAC-SHA512 request authentication.
- Stateful nonce-based replay protection.
- Transaction hash-chain verification.
- Closed Shadow DOM traversal.
- Accessibility-tree-based target identification.
- AI-native quality engineering and architectural analysis.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Application and automation development |
| Node.js | Backend execution environment |
| Express.js | HTTP and REST API services |
| Playwright | Browser automation and network interception |
| WebSocket | Real-time application communication |
| HTML5 Canvas | Dynamic visual state rendering |
| Node.js Crypto | HMAC authentication and hash-chain verification |
| Chromium CDP | Accessibility-tree inspection |
| Markdown | Technical documentation |
| ChatGPT | AI-assisted development and debugging |
| Git and GitHub | Version control |

## Repository Structure

```text
frugal-testing-ai-native-assignment/
├── automation/
│   ├── latency_test.js
│   ├── pixel_detector.js
│   ├── pixel_test.js
│   ├── interaction_test.js
│   ├── circuit_breaker.js
│   ├── circuit_test.js
│   └── corrupted_state_test.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── canvas.js
├── server/
│   └── server.js
├── q2-replay-api/
│   ├── server.js
│   ├── client.js
│   ├── vulnerability_test.js
│   └── package.json
├── q3-shadow-dom/
│   ├── public/
│   ├── server.js
│   ├── shadow_test.js
│   ├── accessibility_test.js
│   ├── SYSTEM_PROMPT.md
│   ├── STRATEGY.md
│   └── package.json
├── section-b/
│   └── Technical and behavioural answers
├── section-c/
│   └── Q21_Technical_Article.md
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Prerequisites

- Node.js and npm
- Git
- Visual Studio Code or another code editor
- Playwright Chromium browser

The project was developed and tested using Windows PowerShell and Node.js v24.20.0.

## Installation

Clone the repository once your GitHub repository has been created:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd frugal-testing-ai-native-assignment
```

Install dependencies:

```bash
npm install
npx playwright install chromium
```

## Q1. Dynamic HTML5 Canvas State Drifts and Asynchronous Race Interceptions

### Objective

Develop a browser automation framework capable of validating dynamic Canvas states under asynchronous WebSocket communication and controlled network latency.

### Start the application

From the main project directory:

```bash
node server/server.js
```

Application URL:

```text
http://localhost:3000
```

WebSocket endpoint:

```text
ws://localhost:8080
```

Keep the server running and open another terminal to execute the automation scripts.

### WebSocket Latency Testing

```bash
node automation/latency_test.js
```

Introduces progressively increasing Fibonacci-based delays with an individual delay cap of 8,000 milliseconds.

### Pixel-Based State Detection

```bash
node automation/pixel_test.js
```

Identifies the active Canvas cell using actual pixel data through the getImageData() method.

### Interaction Testing

```bash
node automation/interaction_test.js
```

Performs hover, drag and click operations with Canvas frame validation, coordinate verification and interaction timing measurements.

### Circuit Breaker Testing

```bash
node automation/circuit_test.js
```

Validates CLOSED, OPEN and HALF_OPEN circuit-breaker states, failure thresholds and recovery behaviour.

### Corrupted State Testing

```bash
node automation/corrupted_state_test.js
```

Injects an invalid balance representation and verifies structured error reporting and application rejection.

## Q2. Cryptographic Replay Testing, Stateful Nonces and Hash-Chain API Chaining

### Objective

Implement a controlled transaction API that authenticates requests, rejects replay attempts and verifies transaction integrity.

### Installation and Execution

```bash
cd q2-replay-api
npm install
node server.js
```

API endpoint:

```text
http://127.0.0.1:4000
```

Open another terminal inside the q2-replay-api directory.

```bash
node client.js
```

The client validates HMAC-SHA512 authentication, nonce consumption, replay rejection and transaction hash-chain integrity.

Run the vulnerability detection test:

```bash
node vulnerability_test.js
```

### Security Note

The shared HMAC secret included in this project is a demonstration-only credential for local testing. Production implementations must use securely managed secrets, persistent nonce storage, transactional guarantees and appropriate authentication controls.

## Q3. Closed Shadow DOM and Accessibility Tree Testing

### Objective

Investigate semantic target identification across closed Shadow DOM boundaries and randomized CSS classes.

### Installation and Execution

From the main project directory:

```bash
cd q3-shadow-dom
npm install
npx playwright install chromium
node server.js
```

Application URL:

```text
http://127.0.0.1:5000
```

Open another terminal inside the q3-shadow-dom directory.

```bash
node shadow_test.js
```

Run accessibility-tree validation:

```bash
node accessibility_test.js
```

Additional documentation:

- SYSTEM_PROMPT.md – Proposed AI-native semantic accessibility targeting instructions.
- STRATEGY.md – Architectural strategy, implementation approach and limitations.

## Section B: Technical and Architectural Analysis

The section-b directory contains written responses covering Q4–Q20 and the behavioural evaluation.

Topics include:

- AI-agent architectural governance.
- Log analysis and memory exhaustion.
- AI-generated code security.
- Flaky test synchronization.
- Database connection pool analysis.
- Visual rendering validation.
- Autonomous agent circuit breakers.
- AST-driven test selection.
- Self-healing test automation.
- MCP zero-trust sandboxing.
- Asynchronous log ingestion.
- Distributed tracing.
- Prompt engineering.
- Healthcare quality engineering.
- OpenAPI boundary testing.
- Automated release sign-off gates.
- Production-driven adaptive stress testing.

## Section C: Professional Technical Article

**Selected Topic:** Architectural Chaos: Engineering Asynchronous Network Interception and Fault-Injection Frameworks inside Playwright CI/CD Pipelines.

The article discusses network interception, asynchronous race conditions, visual state validation, circuit breakers, CI/CD integration and architectural trade-offs.

## Architectural Design Decisions

The project separates application logic, network interception, state detection, interaction execution and failure handling.

Pixel-based validation was selected because individual HTML5 Canvas cells are not represented as independent DOM elements.

Cryptographic request authentication and nonce consumption were implemented to demonstrate replay protection.

Accessibility-based targeting was explored to reduce dependency on randomized CSS classes and conventional selectors.

## AI-Assisted Development

ChatGPT was used to support architectural planning, code development, debugging, technical explanations and documentation.

AI-generated suggestions were reviewed through local execution, terminal output analysis and iterative testing.

Interaction timing inconsistencies required additional synchronization, timestamp measurements and state revalidation.

The development process emphasized understanding and verifying generated solutions rather than relying exclusively on AI-generated output.

## Observed Testing Results

| Test | Observed Result |
|---|---|
| WebSocket interception | Controlled message delays demonstrated |
| Canvas pixel detection | Active cell successfully identified |
| Interaction timing | Successful runs within the target window; occasional timing overruns |
| Circuit breaker | Failure and recovery transitions demonstrated |
| Corrupted state validation | Invalid balance rejected |
| HMAC authentication | Valid request accepted |
| Replay protection | Duplicate request rejected with HTTP 409 |
| Hash-chain verification | Transaction integrity verified |
| Closed Shadow DOM traversal | Three nested closed boundaries traversed in the controlled testbed |
| Accessibility targeting | Semantic target identified and interaction verified |

## Known Limitations

- The project uses controlled local test environments rather than production infrastructure.
- Queued network messages may experience cumulative delays exceeding the individual delay cap.
- Browser scheduling and automation overhead can cause interaction timing variations.
- Circuit-breaker recovery scenarios were verified through standalone simulations.
- Q2 uses in-memory transaction and nonce storage.
- Closed Shadow DOM traversal relies on instrumentation installed before shadow roots are created.
- Accessibility testing uses Chromium's accessibility tree rather than native operating-system accessibility interfaces.
- Proposed enterprise architectures in the written answers have not been deployed or benchmarked.

## Privacy and Security

Installed dependencies, environment files, private credentials, personal documents, social engagement screenshots and video recordings are excluded from the repository.

Professional submission evidence is maintained separately.

## Conclusion

This assignment demonstrates practical exploration of AI-native software quality engineering, asynchronous automation, cryptographic validation and resilient system design.

The project emphasizes observable system behaviour, structured failure handling, responsible AI-assisted development and transparent documentation of implementation limitations.

## Author

**SANJAY RAKSHIT GRANDHI**

Computer Science and Engineering  
GITAM University
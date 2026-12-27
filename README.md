# Frugal Testing – AI-Native Software Engineering Internship Assignment

## Author

**SANJAY RAKSHIT GRANDHI**

B.Tech – Computer Science and Engineering  
GITAM University | 2027

- **GitHub:** https://github.com/sanjayr1122
- **LinkedIn:** https://www.linkedin.com/in/sanjay-rakshit-grandhi-1b931a36b/

---

## Project Overview

This repository contains my technical assignment for the **AI-Native Software Engineering Internship at Frugal Testing**.

The project explores practical software engineering and quality engineering problems involving:

- Asynchronous browser automation
- WebSocket network fault injection
- HTML5 Canvas state detection
- Race-condition handling
- Circuit-breaker behaviour
- Cryptographic API testing
- Request integrity and replay protection
- Closed Shadow DOM testing
- Accessibility-oriented automation
- AI-assisted engineering and architectural analysis

The implementation emphasizes **observable behaviour, deterministic validation, structured failure handling, and responsible use of AI-assisted development**.

---

## Key Features

- Asynchronous WebSocket interception
- Controlled Fibonacci-style network latency injection
- HTML5 Canvas pixel-based state detection
- Dynamic coordinate and frame validation
- Hover, drag, and click automation
- Circuit-breaker failure containment and recovery
- Structured corrupted-state validation
- HMAC-SHA512 request authentication
- Replay-attack detection
- Request-integrity validation
- Closed Shadow DOM traversal using controlled instrumentation
- Accessibility-oriented target identification
- AI-assisted software engineering and architectural analysis

---

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Application and automation development |
| Node.js | Backend execution environment |
| Express.js | HTTP and REST API services |
| Playwright | Browser automation and testing |
| WebSocket | Real-time application communication |
| HTML5 Canvas | Dynamic visual-state rendering |
| Node.js Crypto | HMAC-SHA512 request authentication |
| Chromium | Browser execution and accessibility inspection |
| Markdown | Technical documentation |
| ChatGPT | AI-assisted development and debugging |
| Git & GitHub | Version control |

---

## Repository Structure

```text
frugal_testing_ai_nativee/
├── automation/
│   ├── latency_test.js
│   ├── pixel_detector.js
│   ├── pixel_test.js
│   ├── interaction_test.js
│   ├── circuit_breaker.js
│   ├── circuit_test.js
│   └── corrupted_state_test.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── canvas.js
│
├── server/
│   └── server.js
│
├── Q2-Replay-API/
│   ├── server.js
│   ├── client.js
│   ├── vulnerability_test.js
│   └── package.json
│
├── Q3-SHADOW-DOM/
│   ├── public/
│   ├── server.js
│   ├── shadow_test.js
│   ├── accessibility_test.js
│   ├── SYSTEM_PROMPT.md
│   ├── STRATEGY.md
│   └── package.json
│
├── SECTION-B/
│   └── Technical and behavioural answers
│
├── SECTION-C/
│   └── Q21 Technical Article
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

# Prerequisites

The following software is required:

- Node.js
- npm
- Git
- Visual Studio Code or another code editor
- Playwright Chromium

The project was developed and tested on **Windows** using Node.js.

---

# Installation

Clone the repository:

```bash
git clone https://github.com/sanjayr1122/frugal_testing_ai_nativee.git
```

Navigate to the project directory:

```bash
cd frugal_testing_ai_nativee
```

Install the project dependencies:

```bash
npm install
```

Install Playwright Chromium:

```bash
npx playwright install chromium
```

---

# Section A – Practical Implementation

## Q1. Dynamic HTML5 Canvas State Drift & Asynchronous Race Interception

### Objective

Build a browser automation workflow capable of validating dynamic Canvas states while handling asynchronous WebSocket communication, network latency, race conditions, and failure recovery.

### Architecture

```text
Browser
   │
   ▼
HTML5 Canvas
   │
   ▼
Playwright Automation
   │
   ▼
WebSocket Observation
   │
   ▼
Controlled Network Delay
   │
   ▼
State Revalidation
   │
   ▼
Interaction
   │
   ▼
Circuit Breaker / Error Handling
```

### Start the application

From the project directory:

```bash
node server/server.js
```

The application runs locally.

Open another terminal and execute the automation tests.

### WebSocket Latency Testing

```bash
node automation/latency_test.js
```

The test introduces progressively increasing delays to simulate asynchronous network behaviour.

### Canvas Pixel Detection

```bash
node automation/pixel_test.js
```

The test identifies the active Canvas state using actual pixel data obtained from the Canvas rendering context.

### Interaction Testing

```bash
node automation/interaction_test.js
```

The test performs:

1. Dynamic target detection
2. State revalidation
3. Hover
4. Drag
5. Click
6. Interaction validation

### Circuit Breaker Testing

```bash
node automation/circuit_test.js
```

The test validates circuit-breaker behaviour across:

- `CLOSED`
- `OPEN`
- `HALF_OPEN`
- Recovery to `CLOSED`

### Corrupted-State Testing

```bash
node automation/corrupted_state_test.js
```

The test introduces an invalid state representation and verifies that the application rejects it through structured error handling.

---

# Q2. Cryptographic Replay Testing & HMAC-SHA512 Request Integrity

### Objective

Implement and test a transaction API that authenticates requests, validates request integrity, and detects replay attempts.

### Start the API

Navigate to the Q2 directory:

```bash
cd Q2-Replay-API
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

The local API runs on the configured local port.

### Execute the client flow

Open another terminal:

```bash
cd Q2-Replay-API
node client.js
```

The client performs an authenticated transaction update using dynamically generated HMAC-SHA512 authentication data.

### Replay Testing

Run:

```bash
node vulnerability_test.js
```

The test verifies that:

- A valid authenticated request is accepted.
- The same authenticated request cannot be successfully replayed.
- A modified request body fails authentication.
- Transaction state is not incorrectly mutated by a rejected replay.

### Security Note

The credentials and state used by this project are intended only for local demonstration and testing.

A production implementation should use:

- Secure secret management
- Persistent and atomic replay-state handling
- Appropriate credential rotation
- Expiration mechanisms
- Concurrency controls
- Production-grade authentication infrastructure

---

# Q3. Closed Shadow DOM & Accessibility-Oriented Testing

### Objective

Explore reliable target discovery across nested Shadow DOM boundaries while avoiding dependence on randomized CSS classes and brittle selectors.

### Installation

Navigate to the Q3 directory:

```bash
cd Q3-SHADOW-DOM
```

Install dependencies:

```bash
npm install
```

Install Chromium if required:

```bash
npx playwright install chromium
```

Start the application:

```bash
node server.js
```

Open another terminal in the same directory.

### Shadow DOM Testing

```bash
node shadow_test.js
```

The test validates traversal across nested Shadow DOM boundaries using controlled instrumentation.

### Accessibility Testing

```bash
node accessibility_test.js
```

The accessibility-oriented workflow uses semantic and structural information instead of relying exclusively on:

- Randomized CSS classes
- Element IDs
- Absolute XPath
- Text matching

Additional documentation is available in:

```text
SYSTEM_PROMPT.md
STRATEGY.md
```

These documents describe the proposed semantic targeting strategy, implementation approach, and limitations.

---

# Section B – Technical & Behavioural Analysis

The `SECTION-B` directory contains the responses for **Q4–Q20**, covering technical reasoning, AI engineering, software quality, security, reliability, architecture, and behavioural scenarios.

Major topics include:

- AI-agent architectural governance
- Memory exhaustion and log analysis
- Secure AI-generated code
- Flaky-test synchronization
- Database connection-pool analysis
- Visual rendering validation
- Autonomous-agent circuit breakers
- AST-driven test selection
- Self-healing test automation
- MCP zero-trust sandboxing
- Asynchronous log ingestion
- Distributed tracing
- Prompt engineering
- Healthcare quality engineering
- OpenAPI boundary testing
- Automated release sign-off
- Production-driven adaptive testing

---

# Section C – Professional Technical Article

The `SECTION-C` directory contains the professional technical article submitted as part of the assignment.

The article focuses on **test stability in asynchronous and distributed UI environments**, including:

- State polling
- Explicit synchronization
- WebSocket behaviour
- Race-condition handling
- Memory-leak detection
- CI/CD stability
- Reliability trade-offs

---

# Architectural Design Decisions

### Dynamic state validation

Canvas state is validated through actual rendered pixel information rather than relying exclusively on DOM selectors.

### Explicit synchronization

The automation workflow waits for meaningful application state changes instead of depending on arbitrary fixed delays.

### Failure containment

Circuit-breaker behaviour is used to prevent repeated failures from continuously propagating through the automation workflow.

### Request integrity

HMAC-SHA512 is used to validate authenticated transaction requests and detect payload modification.

### Replay protection

The API maintains request/replay state so that previously consumed authenticated requests cannot simply be reused.

### Shadow DOM testing

Controlled `attachShadow` instrumentation is used to support testing of Shadow DOM boundaries created during application initialization.

### Accessibility-oriented targeting

Semantic and structural properties are used to reduce dependency on unstable implementation-specific selectors.

---

# AI-Assisted Development

AI tools were used as engineering assistants during development for:

- Architectural brainstorming
- Implementation ideas
- Debugging
- Technical explanations
- Documentation
- Test-case generation
- Edge-case identification

AI-generated suggestions were not accepted blindly. They were reviewed through:

- Local execution
- Test results
- Terminal output
- Debugging
- Documentation review
- Independent technical reasoning

The development process focused on **understanding and validating generated solutions rather than relying exclusively on AI output**.

---

# Testing Results

| Area | Result |
|---|---|
| WebSocket interception | Controlled asynchronous delays demonstrated |
| Canvas state detection | Active state identified through pixel inspection |
| Dynamic interaction | Target revalidated before interaction |
| Race-condition handling | Timing and state validation performed |
| Circuit breaker | Failure and recovery transitions demonstrated |
| Corrupted state | Invalid state rejected |
| HMAC authentication | Valid authenticated request accepted |
| Replay protection | Duplicate authenticated request rejected |
| Request integrity | Tampered payload rejected |
| Shadow DOM | Nested boundaries tested in the controlled environment |
| Accessibility targeting | Semantic/structural target discovery demonstrated |

---

# Known Limitations

- The implementation uses controlled local test environments rather than production infrastructure.
- Network delays can accumulate when multiple messages are queued.
- Browser scheduling and system load can introduce timing variations.
- Circuit-breaker recovery is demonstrated within the controlled test environment.
- Q2 uses local/in-memory state for demonstration purposes.
- Closed Shadow DOM testing relies on instrumentation installed before the relevant shadow roots are created.
- Accessibility testing uses browser accessibility information rather than native operating-system accessibility APIs.
- Architectural solutions discussed in the written sections have not necessarily been deployed or benchmarked in production environments.

---

# Privacy & Security

The repository does not intentionally contain:

- Private credentials
- Production secrets
- Environment files
- Personal documents
- Private authentication tokens
- Social-media evidence
- Video recordings

Sensitive submission evidence is maintained separately.

---

# Conclusion

This repository demonstrates practical work across **software engineering, quality engineering, browser automation, API security, asynchronous systems, accessibility-oriented testing, and AI-assisted development**.

The implementation emphasizes:

- Observable system behaviour
- Reliable synchronization
- Structured failure handling
- Security-aware testing
- Automation
- Responsible AI-assisted development
- Clear documentation of technical limitations

The project reflects a practical approach to building and validating reliable software systems while continuously exploring modern AI-native engineering practices.

---

## Author

**SANJAY RAKSHIT GRANDHI**

B.Tech – Computer Science and Engineering  
GITAM University | 2027

**GitHub:** https://github.com/sanjayr1122  
**LinkedIn:** https://www.linkedin.com/in/sanjay-rakshit-grandhi-1b931a36b/

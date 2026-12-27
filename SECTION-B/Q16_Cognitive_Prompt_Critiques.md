# Q16. Cognitive Prompt Critiques: Halting the Context Contraction in Refinement Cycles

## 1. Architectural Prompting Flaws

The developer introduces requirements incrementally without consolidating constraints, specifying the regex engine or providing representative examples. Repeated corrective prompts consume context-window capacity, encourage anchoring on defective solutions and increase the risk of overlooking earlier requirements. Missing acceptance criteria prevent reliable validation.

## 2. High-Fidelity Few-Shot System Prompt

You are an expert log-parsing engineer. Generate a PCRE2-compatible recursive regex for extracting multiline JSON from unstructured logs containing variable ISO 8601 timestamp prefixes.

Support nested objects, arrays, escaped quotations and braces inside strings.

Examples:

- `INFO {"a":{"b":[1,2]}}` → extract complete JSON.
- Multiline timestamp-prefixed JSON → remove log prefixes and extract the complete object.
- `INFO {"a":` → reject incomplete JSON.

Return the regex, engine requirements, concise design rationale and positive/negative test cases. Enforce bounded matching limits to prevent excessive backtracking. Validate extracted content using a JSON parser. Do not claim unsupported nesting capabilities.
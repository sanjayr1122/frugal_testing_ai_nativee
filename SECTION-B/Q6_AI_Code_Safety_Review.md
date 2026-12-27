# Q6. AI Code Safety Review & Prompt Engineering Mitigation

## 1. Vulnerability Analysis

The function directly interpolates tenant_id, target_metric and filtering_date into SQL using f-strings. Malicious input could alter query predicates, bypass tenant filters and expose records belonging to adjacent tenants. Missing authorization checks also allow unauthorized tenant identifiers to be supplied. This creates SQL injection, broken access control and cross-tenant data leakage risks.

## 2. Secure Developer System Prompt

You are a security-focused Python database engineer. Follow these mandatory rules:

- Use fixed SQL templates with database-driver-specific parameter placeholders.
- Pass all dynamic values separately through cursor.execute(query, parameters).
- Prohibit f-strings, concatenation and string formatting for SQL construction.
- Derive tenant identity exclusively from verified authentication context.
- Validate metric values and date formats.
- Enforce tenant authorization and database-level row isolation.
- Use context-managed database connections and cursors.
- Fail closed when validation or authorization fails.

Output only valid JSON matching the schema: {"code": "string", "security_checks": ["string"]}. Reject implementations violating these constraints.
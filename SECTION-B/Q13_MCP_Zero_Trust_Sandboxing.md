# Q13. Model Context Protocol (MCP) Sandboxing: Zero-Trust Schema Configurations

## Secure JSON Schema

```json
{
  "name": "read_system_log",
  "description": "Read only the trailing 150 lines of an authorized system log.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "log_file": {
        "type": "string",
        "enum": [
          "application.log",
          "error.log",
          "system.log"
        ]
      },
      "lines": {
        "type": "integer",
        "const": 150
      }
    },
    "required": ["log_file", "lines"],
    "additionalProperties": false
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  }
}
```

## Mandatory Server-Side Security Enforcement

- Restrict file access to `/var/log/application/`.
- Validate all arguments against the schema.
- Resolve paths securely and reject directory traversal, symbolic links and non-regular files.
- Use native read-only file APIs instead of shell execution.
- Run under an unprivileged account with a read-only filesystem mount.
- Return only the trailing 150 lines with bounded output size.
- Reject unauthorized requests and audit access.

Eliminating arbitrary command execution prevents command chaining, shell piping and file mutations. JSON schema validation must be reinforced through operating-system permissions and server-side enforcement. MCP annotations are descriptive hints, not security guarantees.
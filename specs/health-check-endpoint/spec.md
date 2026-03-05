# Spec: Health Check Endpoint

**Feature ID:** health-check-endpoint
**Description:** Add a health check MCP tool that returns server status and uptime
**Date:** 2026-03-05

---

## Overview

Add a new MCP tool `holded_health_check` to the Pacioli server that returns the current health status of the MCP server process itself. This enables clients to verify the server is running and determine how long it has been alive.

The tool is read-only, requires no Holded API call, and follows the existing `registerTools(server, client)` pattern in a new file `src/tools/health.ts`.

---

## Requirements

### REQ-001: Tool registration
- The tool MUST be named `holded_health_check`
- The tool MUST be registered in `src/tools/health.ts` following the existing `registerTools(server, client): void` export pattern
- `registerHealthTools(server, client)` MUST be called from `src/server.ts` alongside the other tool registrations

### REQ-002: Response payload
- The tool MUST return a JSON object with the following fields:
  - `status`: string — always `"ok"` when the server is running
  - `uptime_seconds`: number — `process.uptime()` rounded to 2 decimal places
  - `uptime_human`: string — human-readable format (e.g., `"2h 3m 45s"`, `"0m 12s"`)
  - `server_name`: string — `"holded"` (matches the McpServer name)
  - `server_version`: string — `"1.0.0"` (matches the McpServer version)
  - `timestamp`: string — ISO 8601 UTC timestamp of when the check was performed

### REQ-003: No input parameters
- The tool MUST accept no input parameters (empty `inputSchema`)

### REQ-004: Error handling
- If an unexpected error occurs, the tool MUST return `{ isError: true, content: [{ type: "text", text: "Error: <message>" }] }`
- Under normal conditions, the tool MUST NOT throw

### REQ-005: No console.log
- The implementation MUST NOT use `console.log` (stdio constraint — corrupts JSON-RPC)
- `console.error` is permitted for unexpected errors

### REQ-006: No Holded API calls
- The tool MUST NOT make any HTTP requests. All data is derived from the Node.js process runtime.

### REQ-007: Build compatibility
- The implementation MUST compile under the project's tsconfig (ESM, target ES2022, module Node16)
- Imports MUST use `.js` extension suffixes (e.g., `"../holded/client.js"`)

---

## Edge Cases

- **Server freshly started (uptime < 1 second):** `uptime_human` should be `"0m 0s"`, `uptime_seconds` should be a small positive number (e.g., `0.05`).
- **Long-running server (uptime > 24h):** `uptime_human` should format as `"1d 2h 3m 45s"` or similar, gracefully handling days.
- **`process.uptime()` returns float:** Round to 2 decimal places for `uptime_seconds`.

---

## Out of Scope

- Checking Holded API connectivity (not part of this feature)
- Checking memory usage or CPU load
- Exposing a HTTP/REST endpoint (this is an MCP tool, not an HTTP server)
- Dynamic server_name/version (hardcoded is sufficient; reading from package.json adds complexity)
- Authentication or access control on the health check tool

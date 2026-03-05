# Tasks: Health Check Endpoint

**Feature ID:** health-check-endpoint
**Plan:** specs/health-check-endpoint/plan.md

---

## TASK-001: Create `src/tools/health.ts`

**Covers:** REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007
**Depends on:** none
**Status:** pending

Create the file `src/tools/health.ts` with:

1. A private `formatUptime(seconds: number): string` helper that converts total seconds to `"Xd Xh Xm Xs"` format, always including at least `"Xm Xs"`.
2. Export `registerTools(server: McpServer, client: HoldedClient): void` that registers the `holded_health_check` tool with:
   - Empty `inputSchema`
   - Handler wrapped in try/catch returning `{ content: [{ type: "text", text: JSON.stringify(data, null, 2) }] }`
   - Response fields: `status`, `uptime_seconds`, `uptime_human`, `server_name`, `server_version`, `timestamp`
3. NO `console.log` usage. NO HTTP calls. Import with `.js` suffix.

**Acceptance:** File compiles with `tsc --noEmit`. Handler returns all 6 required fields.

---

## TASK-002: Register health tools in `src/server.ts`

**Covers:** REQ-001
**Depends on:** TASK-001
**Status:** pending

Modify `src/server.ts`:
1. Add import: `import { registerTools as registerHealthTools } from "./tools/health.js";`
2. Add call after `registerReportsTools(server, client)`: `registerHealthTools(server, client);`

**Acceptance:** `src/server.ts` compiles. All existing tool registrations remain intact.

---

## TASK-003: Add unit tests for `holded_health_check`

**Covers:** REQ-002, REQ-003, REQ-004
**Depends on:** TASK-001
**Status:** pending

Add tests in `src/__tests__/health.test.ts` (or similar pattern matching existing tests):
- `formatUptime(0)` → `"0m 0s"`
- `formatUptime(5)` → `"0m 5s"`
- `formatUptime(65)` → `"1m 5s"`
- `formatUptime(3600)` → `"1h 0m 0s"`
- `formatUptime(90061)` → `"1d 1h 1m 1s"`
- Tool handler returns object with keys: `status`, `uptime_seconds`, `uptime_human`, `server_name`, `server_version`, `timestamp`
- `status` === `"ok"`
- `uptime_seconds` is a number >= 0
- `timestamp` is a valid ISO 8601 string

**Acceptance:** All tests pass with `npm test`.

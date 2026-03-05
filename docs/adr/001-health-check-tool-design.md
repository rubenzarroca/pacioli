# ADR-001: Health Check Tool Design

**Status:** accepted
**Date:** 2026-03-05
**Feature:** health-check-endpoint

---

## Context

The Pacioli MCP server wraps the Holded API. There is currently no way for clients to verify that the server process is alive and responsive without invoking a Holded API call. A lightweight health check is needed.

## Decision

Add a new MCP tool `holded_health_check` in `src/tools/health.ts` that returns server process runtime data (status, uptime, timestamp) without making any external API calls.

Key design choices:
1. **No HTTP calls** — all data comes from `process.uptime()` and `new Date()`. Zero latency impact.
2. **Follows existing pattern** — `registerTools(server, client)` export keeps `server.ts` consistent.
3. **Hardcoded server_name/version** — avoids reading `package.json` at runtime (adds I/O complexity for no benefit).
4. **`uptime_human` always shows minutes+seconds** — ensures consistent, readable output even for sub-minute uptimes.

## Alternatives Considered

- **Ping Holded API** — rejected; would make the health check dependent on an external service.
- **HTTP endpoint** — rejected; this is a stdio MCP server, not an HTTP server.
- **Read version from package.json** — rejected; adds async I/O for minimal gain.

## Consequences

- Clients can cheaply verify server liveness via `holded_health_check`
- No new runtime dependencies introduced
- Follows existing codebase conventions exactly

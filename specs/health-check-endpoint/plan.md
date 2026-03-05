# Plan: Health Check Endpoint

**Feature ID:** health-check-endpoint
**Spec:** specs/health-check-endpoint/spec.md
**Date:** 2026-03-05

---

## Technical Approach

### Summary

Add a single new file `src/tools/health.ts` that exports `registerTools(server, client)`. This file registers one MCP tool (`holded_health_check`) that returns Node.js process runtime info. Register it in `src/server.ts`.

No new dependencies. No API calls. Pure in-process computation.

---

## Files to Create

### `src/tools/health.ts` (new)

Exports `registerTools(server: McpServer, client: HoldedClient): void`.

Registers `holded_health_check` tool with:
- Empty `inputSchema` (no parameters)
- Handler that computes:
  - `status: "ok"`
  - `uptime_seconds: Math.round(process.uptime() * 100) / 100`
  - `uptime_human`: converts total seconds into `Xd Xh Xm Xs` format, omitting leading zero units (but always keeping at least `Xm Xs`)
  - `server_name: "holded"`
  - `server_version: "1.0.0"`
  - `timestamp: new Date().toISOString()`
- Returns `{ content: [{ type: "text", text: JSON.stringify(data, null, 2) }] }`

---

## Files to Modify

### `src/server.ts`

Add import:
```ts
import { registerTools as registerHealthTools } from "./tools/health.js";
```

Add call after existing registrations:
```ts
registerHealthTools(server, client);
```

---

## Helper: `formatUptime(seconds: number): string`

Private function within `health.ts`:

```
const d = Math.floor(s / 86400)
const h = Math.floor((s % 86400) / 3600)
const m = Math.floor((s % 3600) / 60)
const sec = Math.floor(s % 60)
```

Build parts array, include day/hour only if > 0, always include minutes and seconds.
Example outputs: `"0m 5s"`, `"3m 22s"`, `"1h 0m 5s"`, `"1d 2h 3m 45s"`

---

## ADR Reference

ADR-001: see `docs/adr/001-health-check-tool-design.md`

---

## Test Strategy

- Unit test `formatUptime()` with: 0s, 5s, 65s, 3600s, 86400+s
- Integration test: call `holded_health_check` tool handler, assert response keys present and types correct
- Existing tests must continue to pass

---

## Risk Assessment

| Risk | Mitigation |
|------|-----------|
| `console.log` leaking into stdio | None used; only return values |
| Import `.js` extension missing | Included in implementation |
| `process.uptime()` precision | Rounded to 2dp as per REQ-002 |

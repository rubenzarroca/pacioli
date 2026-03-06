# Aging Report — Specification

**Version:** 1.0
**Date:** 2026-03-06
**Status:** Specified
**PRD Reference:** None
**Constitution:** No constitution found

---

## 1. Metadata

| Field | Value |
|-------|-------|
| Feature | aging-report |
| Author | rzarroca |
| Version | 1.0 |
| Status | Specified |
| Created | 2026-03-06 |
| Last updated | 2026-03-06 |

## 2. Context

The CFO reviews unpaid invoices in Holded by filtering by payment status, but all pending invoices look identical — there's no way to distinguish a 15-day delay (normal in the business) from a 90-day delay (a cash flow risk that requires immediate action). Problems are only detected reactively, when someone is already chasing a client.

This feature adds a `holded_get_aging_report` tool to the Pacioli MCP server that classifies unpaid sales invoices into age buckets based on how overdue they are relative to their due date. It surfaces risk concentration by client and provides both a summary view (for strategic decisions) and a detail view (for Monday-morning collection calls).

The tool is read-only and follows Pacioli's existing patterns for MCP tool registration, error handling, and Holded API interaction.

## 3. Goals & Non-Goals

### Goals

1. Classify all unpaid and partially paid sales invoices into 5 fixed age buckets: corriente (not due), 1-30d, 31-60d, 61-90d, 90+d overdue
2. Show pending balance (not full invoice amount) so the report reflects actual cash flow exposure
3. Group results by contact with per-bucket subtotals, sorted by highest exposure first
4. Provide two output levels: summary totals and individual invoice detail per contact
5. Flag invoices missing a due date so the CFO can fix data quality in Holded

### Non-Goals

1. **Payables aging (purchase invoices)** — Why: bucketing logic and date references differ between receivables and payables; will be a separate spec
2. **Configurable bucket thresholds** — Why: current thresholds (30/60/90) match the business reality; configurability is over-engineering for now
3. **Notifications or alerts** — Why: this is a read-only reporting tool; alerting is a separate concern
4. **Writing data back to Holded** — Why: all Pacioli tools are read-only per project convention

## 4. User Stories

### Actor: CFO

**Story 1 — Risk overview:** The CFO asks Claude "show me the aging report" and receives a summary showing total pending amounts per age bucket and per contact, so they can assess overall cash flow risk in under 30 seconds.

**Acceptance criteria:**
- Given there are unpaid/partially paid invoices, when the tool is called, then it returns totals per bucket and per contact sorted by highest exposure
- Given there are no unpaid invoices, when the tool is called, then it returns zero totals across all buckets with an empty contact list

**Story 2 — Collection drill-down:** The CFO sees that Client X has €15,000 in the 90+ bucket and asks for detail, receiving individual invoice numbers, dates, due dates, and pending amounts to prepare collection calls.

**Acceptance criteria:**
- Given a contact has multiple unpaid invoices across buckets, when the tool is called, then each invoice appears in the detail section under that contact with its bucket assignment, pending amount, doc number, and dates
- Given an invoice has partial payments, when the tool is called, then it shows the pending balance, not the original total

**Story 3 — Data quality detection:** The CFO notices invoices flagged as "missing due date" and goes to Holded to fix them, improving future report accuracy.

**Acceptance criteria:**
- Given an invoice has no `dueDate`, when the tool is called, then its age is calculated from `invoiceDate + 30 days` and it is flagged with `missingDueDate: true`

## 5. Functional Requirements

- **FR-001:** The tool fetches all sales invoices with `paid=0` (unpaid) and `paid=2` (partially paid) from Holded
- **FR-002:** Age is calculated as `referenceDate - dueDate` in days. If `dueDate` is null, fall back to `invoiceDate + 30 days` as the effective due date
- **FR-003:** Invoices are classified into exactly 5 buckets: `corriente` (<=0 days overdue), `1_30` (1-30), `31_60` (31-60), `61_90` (61-90), `mas_90` (91+)
- **FR-004:** The pending amount used is `paymentsPending` if available, otherwise `total`
- **FR-005:** Output includes a summary section with total pending amount per bucket and a grand total
- **FR-006:** Output includes a per-contact section with: contact name, per-bucket subtotals, contact total, and a list of individual invoices
- **FR-007:** Each invoice in the detail list includes: `docNumber`, `date`, `dueDate` (or null), `effectiveDueDate`, `daysOverdue`, `bucket`, `pendingAmount`, and `missingDueDate` flag
- **FR-008:** Contacts are sorted by total pending amount descending (highest exposure first)
- **FR-009:** The tool accepts an optional `referenceDate` parameter (YYYY-MM-DD). Defaults to today
- **FR-010:** Invoices with no `dueDate` set are flagged with `missingDueDate: true` in both the invoice detail and as a count in the summary

## 6. Non-Functional Requirements

- **NFR-001:** The tool must handle up to 1,000 unpaid invoices without timeout (Holded API timeout is 30s per request, tool should complete within 60s total including pagination)
- **NFR-002:** The tool must not corrupt the MCP stdio transport — no `console.log`, only `console.error` for diagnostics
- **NFR-003:** All monetary amounts are returned as numbers (not formatted strings) to allow downstream calculations

## 7. Technical Design

### Stack

- TypeScript (ESM), same as all other Pacioli tools
- `@modelcontextprotocol/sdk` for tool registration
- `zod` for input schema validation
- `HoldedClient` for API calls (reuses existing `getDocuments` method with `paid` filter)

### Architecture

The tool is registered in `src/tools/reports.ts` alongside the existing report tools (`holded_get_balance_sheet`, `holded_get_profit_loss`, `holded_get_vat_summary`). It follows the exact same `registerTools(server, client)` pattern.

```
Claude → MCP stdio → holded_get_aging_report tool
                        ├── client.getDocuments("invoice", { paid: "0" })
                        ├── client.getDocuments("invoice", { paid: "2" })
                        └── classify + aggregate in-memory → JSON response
```

### Decisions & Rationale

**Decision:** Add to `reports.ts` rather than a new file
**Context:** The aging report is a financial report, same category as balance sheet and P&L
**Rationale:** Keeps the tool registration organized by domain; avoids file proliferation
**Consequences:** `reports.ts` grows but stays cohesive

**Decision:** Fetch unpaid and partially paid in two parallel requests
**Context:** Holded's `paid` filter only accepts a single value (0, 1, or 2)
**Rationale:** `Promise.all` keeps latency flat; two requests is acceptable given the rate limiter's 150ms minimum gap
**Consequences:** Two API call sequences instead of one; total pagination may be up to 2x

**Decision:** Fixed bucket thresholds, not configurable
**Context:** CFO confirmed 30/60/90 thresholds match business reality
**Rationale:** Avoids complexity; can be made configurable later if needed
**Consequences:** Changing thresholds requires a code change

## 8. Data Models

### Input Parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| referenceDate | string (YYYY-MM-DD) | no | Date to calculate age from. Defaults to today |

### Output: AgingReport

| Field | Type | Description |
|-------|------|-------------|
| fechaReferencia | string | The reference date used (YYYY-MM-DD) |
| totalDocumentos | number | Count of invoices included |
| missingDueDateCount | number | Count of invoices without a due date |
| totales | BucketTotals | Aggregated amounts per bucket |
| porContacto | ContactAging[] | Per-contact breakdown, sorted by total desc |

### BucketTotals

| Field | Type | Description |
|-------|------|-------------|
| corriente | number | Amount not yet due |
| 1_30 | number | 1-30 days overdue |
| 31_60 | number | 31-60 days overdue |
| 61_90 | number | 61-90 days overdue |
| mas_90 | number | 90+ days overdue |
| total | number | Grand total |

### ContactAging

| Field | Type | Description |
|-------|------|-------------|
| contactName | string | Contact display name |
| contactId | string | Holded contact ID |
| buckets | BucketTotals | Per-bucket subtotals for this contact |
| total | number | Total pending for this contact |
| facturas | InvoiceDetail[] | Individual invoices |

### InvoiceDetail

| Field | Type | Description |
|-------|------|-------------|
| docNumber | string or null | Invoice number |
| date | string | Invoice date (YYYY-MM-DD) |
| dueDate | string or null | Original due date (YYYY-MM-DD), null if missing |
| effectiveDueDate | string | Due date used for calculation (YYYY-MM-DD) |
| daysOverdue | number | Days past effective due date (negative = not yet due) |
| bucket | string | Which bucket this invoice falls into |
| pendingAmount | number | Amount still owed |
| missingDueDate | boolean | True if dueDate was not set in Holded |

## 9. API Contracts

### MCP Tool: `holded_get_aging_report`

**Purpose:** Generate an aging report of unpaid sales invoices

**Input Schema:**
```json
{
  "referenceDate": "string (YYYY-MM-DD, optional)"
}
```

**Success Response:**
```json
{
  "content": [{
    "type": "text",
    "text": "{AgingReport as JSON}"
  }]
}
```

**Error Response:**
```json
{
  "content": [{
    "type": "text",
    "text": "Error: {message}"
  }],
  "isError": true
}
```

**Error cases:**
| Scenario | Error message |
|----------|---------------|
| Invalid referenceDate format | "Error: referenceDate inválida. Formato esperado: YYYY-MM-DD" |
| Holded API auth failure | "Error: API Key inválida o sin permisos (HTTP 401/403)" |
| Holded API timeout | "Error: Timeout: Holded no respondió en 30s" |

## 10. Edge Cases & Error Handling

| ID | Scenario | Expected Behavior |
|----|----------|-------------------|
| EC-001 | Invoice has no `dueDate` | Use `invoiceDate + 30 days` as effective due date; set `missingDueDate: true` |
| EC-002 | Invoice has no `paymentsPending` field | Fall back to `total` field as the pending amount |
| EC-003 | No unpaid invoices exist | Return report with zero totals and empty `porContacto` array |
| EC-004 | Invoice has no `contactId` | Group under a synthetic contact: `contactId: "sin_contacto"`, `contactName: "Sin contacto"` |
| EC-005 | `referenceDate` is in the past | Valid use case (historical aging); calculate normally using that date |
| EC-006 | Both Holded API calls fail | Return MCP error response with the error message; do not return partial data |

## 11. Open Questions

- [ ] Should draft invoices (`draft: true`) be excluded from the aging report? — Owner: rzarroca — By: 2026-03-13

## Clarifications

<!-- Added by /sdd:clarify. Do not edit manually. -->

import { HOLDED_BASE_URL, ENDPOINTS } from "./endpoints.js";
import type {
  HoldedAccount,
  HoldedLedgerEntry,
  HoldedDocument,
  HoldedContact,
  HoldedTreasury,
  HoldedPayment,
  HoldedTax,
  DateRange,
  DocumentFilters,
} from "./types.js";

const REQUEST_TIMEOUT_MS = 30_000;
const MAX_RETRIES = 3;
const RETRY_DELAYS_MS = [1000, 2000, 4000];

function toTimestamp(dateStr: string): number {
  const d = new Date(dateStr + "T00:00:00Z");
  if (isNaN(d.getTime())) {
    throw new Error(`Fecha inválida: ${dateStr}. Formato esperado: YYYY-MM-DD`);
  }
  return Math.floor(d.getTime() / 1000);
}

function buildQuery(params: Record<string, string | number | undefined>): string {
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string | number] => entry[1] !== undefined
  );
  if (entries.length === 0) return "";
  return "?" + entries.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
}

export class HoldedClient {
  private apiKey: string;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error(
        "HOLDED_API_KEY no configurada. Revisa tu variable de entorno."
      );
    }
    this.apiKey = apiKey;
  }

  private async request<T>(path: string, query?: string): Promise<T> {
    const url = `${HOLDED_BASE_URL}${path}${query ?? ""}`;
    let lastError: Error | undefined;

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(
          () => controller.abort(),
          REQUEST_TIMEOUT_MS
        );

        const response = await fetch(url, {
          method: "GET",
          headers: {
            key: this.apiKey,
            Accept: "application/json",
          },
          signal: controller.signal,
        });

        clearTimeout(timeout);

        if (!response.ok) {
          const body = await response.text().catch(() => "");
          if (response.status === 401 || response.status === 403) {
            throw new Error(
              `API Key inválida o sin permisos (HTTP ${response.status}). Revisa HOLDED_API_KEY.`
            );
          }
          throw new Error(
            `Error HTTP ${response.status} de Holded: ${body || response.statusText}`
          );
        }

        return (await response.json()) as T;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));

        // No reintentar errores de autenticación
        if (
          lastError.message.includes("API Key inválida") ||
          lastError.message.includes("sin permisos")
        ) {
          throw lastError;
        }

        if (attempt < MAX_RETRIES - 1) {
          await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
        }
      }
    }

    throw lastError ?? new Error("Error desconocido al contactar Holded");
  }

  // --- Accounting ---

  async getAccounts(): Promise<HoldedAccount[]> {
    return this.request<HoldedAccount[]>(ENDPOINTS.chartOfAccounts);
  }

  async getDailyLedger(
    startDate?: string,
    endDate?: string
  ): Promise<HoldedLedgerEntry[]> {
    const params: Record<string, string | number | undefined> = {};
    if (startDate) params.starttmp = toTimestamp(startDate);
    if (endDate) params.endtmp = toTimestamp(endDate);
    return this.request<HoldedLedgerEntry[]>(
      ENDPOINTS.dailyLedger,
      buildQuery(params)
    );
  }

  // --- Invoicing - Documents ---

  async getDocuments(
    docType: string,
    filters?: DocumentFilters
  ): Promise<HoldedDocument[]> {
    const params: Record<string, string | number | undefined> = {};
    if (filters?.startDate) params.starttmp = toTimestamp(filters.startDate);
    if (filters?.endDate) params.endtmp = toTimestamp(filters.endDate);
    if (filters?.contactId) params.contactid = filters.contactId;
    return this.request<HoldedDocument[]>(
      ENDPOINTS.documents(docType),
      buildQuery(params)
    );
  }

  async getDocument(
    docType: string,
    documentId: string
  ): Promise<HoldedDocument> {
    return this.request<HoldedDocument>(
      ENDPOINTS.document(docType, documentId)
    );
  }

  // --- Invoicing - Contacts ---

  async getContacts(): Promise<HoldedContact[]> {
    return this.request<HoldedContact[]>(ENDPOINTS.contacts);
  }

  async getContact(contactId: string): Promise<HoldedContact> {
    return this.request<HoldedContact>(ENDPOINTS.contact(contactId));
  }

  // --- Treasury ---

  async getTreasuries(): Promise<HoldedTreasury[]> {
    return this.request<HoldedTreasury[]>(ENDPOINTS.treasury);
  }

  async getPayments(
    startDate?: string,
    endDate?: string
  ): Promise<HoldedPayment[]> {
    const params: Record<string, string | number | undefined> = {};
    if (startDate) params.starttmp = toTimestamp(startDate);
    if (endDate) params.endtmp = toTimestamp(endDate);
    return this.request<HoldedPayment[]>(
      ENDPOINTS.payments,
      buildQuery(params)
    );
  }

  // --- Taxes ---

  async getTaxes(): Promise<HoldedTax[]> {
    return this.request<HoldedTax[]>(ENDPOINTS.taxes);
  }
}

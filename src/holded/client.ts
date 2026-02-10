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

export function toTimestamp(dateStr: string): number {
  const d = new Date(dateStr + "T00:00:00Z");
  if (isNaN(d.getTime())) {
    throw new Error(`Fecha inválida: ${dateStr}. Formato esperado: YYYY-MM-DD`);
  }
  return Math.floor(d.getTime() / 1000);
}

export function buildQuery(params: Record<string, string | number | undefined>): string {
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string | number] => entry[1] !== undefined
  );
  if (entries.length === 0) return "";
  return "?" + entries.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
}

export class HoldedClient {
  private apiKey: string;
  private lastRequestTime = 0;
  private readonly minDelay = 150; // ms entre requests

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

    // Rate limiting: esperar si la última request fue hace menos de minDelay
    const now = Date.now();
    const elapsed = now - this.lastRequestTime;
    if (elapsed < this.minDelay) {
      await new Promise((r) => setTimeout(r, this.minDelay - elapsed));
    }
    this.lastRequestTime = Date.now();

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
          const truncated = body && body.length > 200 ? body.slice(0, 200) + "..." : body;
          throw new Error(
            `Error HTTP ${response.status} de Holded: ${truncated || response.statusText}`
          );
        }

        return (await response.json()) as T;
      } catch (err) {
        // Diferenciar timeout de error de red
        if (err instanceof DOMException && err.name === "AbortError") {
          throw new Error(`Timeout: Holded no respondió en ${REQUEST_TIMEOUT_MS / 1000}s`);
        }

        lastError = err instanceof Error ? err : new Error(String(err));

        // No reintentar errores de autenticación
        if (
          lastError.message.includes("API Key inválida") ||
          lastError.message.includes("sin permisos")
        ) {
          throw lastError;
        }

        // No reintentar timeouts
        if (lastError.message.startsWith("Timeout:")) {
          throw lastError;
        }

        if (attempt < MAX_RETRIES - 1) {
          await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
        }
      }
    }

    throw lastError ?? new Error("Error desconocido al contactar Holded");
  }

  /** Pagina automáticamente con limit/offset hasta obtener todos los resultados */
  private async requestAll<T>(path: string, params?: Record<string, string | number | undefined>): Promise<T[]> {
    const limit = 50;
    let offset = 0;
    const all: T[] = [];
    while (true) {
      const query = buildQuery({ ...params, limit: String(limit), offset: String(offset) });
      const page = await this.request<T[]>(path, query);
      all.push(...page);
      if (page.length < limit) break;
      offset += limit;
    }
    return all;
  }

  // --- Accounting ---

  async getAccounts(): Promise<HoldedAccount[]> {
    return this.requestAll<HoldedAccount>(ENDPOINTS.chartOfAccounts);
  }

  async getDailyLedger(
    startDate?: string,
    endDate?: string
  ): Promise<HoldedLedgerEntry[]> {
    const params: Record<string, string | number | undefined> = {};
    if (startDate) params.starttmp = toTimestamp(startDate);
    if (endDate) params.endtmp = toTimestamp(endDate);
    return this.requestAll<HoldedLedgerEntry>(ENDPOINTS.dailyLedger, params);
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
    if (filters?.paid) params.paid = filters.paid;
    if (filters?.sort) params.sort = filters.sort;
    return this.requestAll<HoldedDocument>(ENDPOINTS.documents(docType), params);
  }

  async getDocument(
    docType: string,
    documentId: string
  ): Promise<HoldedDocument> {
    if (!/^[a-f0-9]{24}$/.test(documentId)) {
      throw new Error("documentId inválido: debe ser un ObjectId de 24 caracteres hex");
    }
    return this.request<HoldedDocument>(
      ENDPOINTS.document(docType, documentId)
    );
  }

  // --- Invoicing - Contacts ---

  async getContacts(): Promise<HoldedContact[]> {
    return this.requestAll<HoldedContact>(ENDPOINTS.contacts);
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
    return this.requestAll<HoldedPayment>(ENDPOINTS.payments, params);
  }

  // --- Taxes ---

  async getTaxes(): Promise<HoldedTax[]> {
    return this.request<HoldedTax[]>(ENDPOINTS.taxes);
  }
}

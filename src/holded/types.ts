export interface HoldedAccount {
  id: string;
  num: number;
  name: string;
  color?: string;
  group?: string;
  debit?: number;
  credit?: number;
  balance?: number;
}

export interface HoldedLedgerLine {
  account: string;
  accountName?: string;
  debit: number;
  credit: number;
}

export interface HoldedLedgerEntry {
  id: string;
  number?: number;
  date: number; // Unix timestamp
  description?: string;
  lines: HoldedLedgerLine[];
}

export interface HoldedDocumentLine {
  name: string;
  units: number;
  subtotal: number;
  tax?: number;
  discount?: number;
}

export interface HoldedDocument {
  id: string;
  docNumber?: string;
  date: number;
  dueDate?: number | null;
  contactId?: string;
  contactName?: string;
  currency?: string;
  subtotal: number;
  tax: number;
  total: number;
  status?: number;          // 0=pendiente, 1=cobrada/pagada
  draft?: boolean | null;
  notes?: string;
  tags?: string[];
  paymentMethodId?: string;
  paymentsTotal?: number;
  paymentsPending?: number;
  paymentsRefunds?: number;
  items?: HoldedDocumentLine[];
  payments?: Array<{ date: number; amount: number }>;
}

export interface HoldedContact {
  id: string;
  name: string;
  code?: string;
  vatnumber?: string;       // NIF
  email?: string;
  phone?: string;
  mobile?: string;
  type?: string;            // "client" | "supplier" | "debtor" | "creditor"
  tradeName?: string;
  iban?: string;
  billAddress?: {
    address?: string;
    city?: string;
    postalCode?: string;
    province?: string;
    country?: string;
  };
}

export interface HoldedTreasury {
  id: string;
  name: string;
  type?: string;            // "bank" | "card" | "cash" | "gateway"
  balance?: number;
  accountNumber?: number;
  iban?: string;
  swift?: string | null;
  treasuryId?: string;
  treasuryName?: string;
}

export interface HoldedPayment {
  id: string;
  date: number;
  amount: number;
  treasuryId?: string;
  treasuryName?: string;
  documentId?: string;
  documentType?: string;
}

export interface HoldedTax {
  id: string;
  name: string;
  type?: string;
  percentage: number;
  accountNumber?: string;
}

export interface DateRange {
  startDate?: string; // YYYY-MM-DD
  endDate?: string;   // YYYY-MM-DD
}

export interface DocumentFilters extends DateRange {
  contactId?: string;
  paid?: "0" | "1" | "2";   // 0=pendiente, 1=pagada, 2=parcial
  sort?: "created-asc" | "created-desc";
}

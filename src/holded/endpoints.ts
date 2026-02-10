export const HOLDED_BASE_URL = "https://api.holded.com/api";

export const ENDPOINTS = {
  // Accounting
  chartOfAccounts: "/accounting/v1/chartofaccounts",
  dailyLedger: "/accounting/v1/dailyledger",

  // Invoicing - Documents
  documents: (docType: string) => `/invoicing/v1/documents/${docType}`,
  document: (docType: string, id: string) =>
    `/invoicing/v1/documents/${docType}/${id}`,

  // Invoicing - Contacts
  contacts: "/invoicing/v1/contacts",
  contact: (id: string) => `/invoicing/v1/contacts/${id}`,

  // Invoicing - Treasury
  treasury: "/invoicing/v1/treasury",
  payments: "/invoicing/v1/payments",

  // Invoicing - Taxes
  taxes: "/invoicing/v1/taxes",
} as const;

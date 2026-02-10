import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { HoldedClient } from "../holded/client.js";

export function registerTools(server: McpServer, client: HoldedClient): void {
  server.registerTool(
    "holded_list_documents",
    {
      description:
        "Lista documentos de facturación de Holded por tipo. Opcionalmente filtra por rango de fechas y/o contacto.",
      inputSchema: {
        docType: z
          .enum([
            "invoice",
            "salesreceipt",
            "creditnote",
            "salesorder",
            "proform",
            "waybill",
            "estimate",
            "purchase",
            "purchaseorder",
            "purchaserefund",
          ])
          .describe("Tipo de documento"),
        startDate: z
          .string()
          .optional()
          .describe("Fecha de inicio en formato YYYY-MM-DD"),
        endDate: z
          .string()
          .optional()
          .describe("Fecha de fin en formato YYYY-MM-DD"),
        contactId: z
          .string()
          .optional()
          .describe("ID del contacto para filtrar documentos"),
      },
    },
    async ({ docType, startDate, endDate, contactId }) => {
      try {
        const data = await client.getDocuments(docType, {
          startDate,
          endDate,
          contactId,
        });
        return {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_get_document",
    {
      description:
        "Obtiene el detalle de un documento específico de Holded por su tipo e ID.",
      inputSchema: {
        docType: z
          .enum([
            "invoice",
            "salesreceipt",
            "creditnote",
            "salesorder",
            "proform",
            "waybill",
            "estimate",
            "purchase",
            "purchaseorder",
            "purchaserefund",
          ])
          .describe("Tipo de documento"),
        documentId: z.string().describe("ID del documento"),
      },
    },
    async ({ docType, documentId }) => {
      try {
        const data = await client.getDocument(docType, documentId);
        return {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_list_contacts",
    {
      description: "Lista todos los contactos (clientes y proveedores) de Holded.",
      inputSchema: {},
    },
    async () => {
      try {
        const data = await client.getContacts();
        return {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_get_contact",
    {
      description:
        "Obtiene el detalle de un contacto específico de Holded por su ID.",
      inputSchema: {
        contactId: z.string().describe("ID del contacto"),
      },
    },
    async ({ contactId }) => {
      try {
        const data = await client.getContact(contactId);
        return {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "holded_get_taxes",
    {
      description: "Obtiene la lista de impuestos configurados en Holded.",
      inputSchema: {},
    },
    async () => {
      try {
        const data = await client.getTaxes();
        return {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true,
        };
      }
    }
  );
}

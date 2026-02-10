import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { HoldedClient } from "../holded/client.js";

export function registerTools(server: McpServer, client: HoldedClient): void {
  server.registerTool(
    "holded_list_treasuries",
    {
      description:
        "Lista todas las cuentas de tesorería (bancos, cajas, etc.) configuradas en Holded.",
      inputSchema: {},
    },
    async () => {
      try {
        const data = await client.getTreasuries();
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
    "holded_list_payments",
    {
      description:
        "Lista los pagos registrados en Holded. Opcionalmente filtra por rango de fechas.",
      inputSchema: {
        startDate: z
          .string()
          .optional()
          .describe("Fecha de inicio en formato YYYY-MM-DD"),
        endDate: z
          .string()
          .optional()
          .describe("Fecha de fin en formato YYYY-MM-DD"),
      },
    },
    async ({ startDate, endDate }) => {
      try {
        const data = await client.getPayments(startDate, endDate);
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

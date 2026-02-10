import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { HoldedClient } from "../holded/client.js";

export function registerTools(server: McpServer, client: HoldedClient): void {
  server.registerTool(
    "holded_list_accounts",
    {
      description:
        "Lista las cuentas del Plan General Contable configuradas en Holded. Opcionalmente filtra por grupo PGC (primer dígito del código de cuenta, 1-9).",
      inputSchema: {
        group: z
          .string()
          .optional()
          .describe(
            "Grupo PGC (1-9) para filtrar cuentas por el primer dígito del código"
          ),
      },
    },
    async ({ group }) => {
      try {
        const accounts = await client.getAccounts();
        const filtered = group
          ? accounts.filter((a) => String(a.num).startsWith(group))
          : accounts;
        return {
          content: [
            { type: "text", text: JSON.stringify(filtered, null, 2) },
          ],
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
    "holded_list_daily_ledger",
    {
      description:
        "Obtiene los asientos del libro diario de Holded. Opcionalmente filtra por rango de fechas.",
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
        const data = await client.getDailyLedger(startDate, endDate);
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

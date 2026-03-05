import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { HoldedClient } from "./holded/client.js";
import { registerTools as registerAccountingTools } from "./tools/accounting.js";
import { registerTools as registerInvoicingTools } from "./tools/invoicing.js";
import { registerTools as registerTreasuryTools } from "./tools/treasury.js";
import { registerTools as registerReportsTools } from "./tools/reports.js";
import { registerTools as registerHealthTools } from "./tools/health.js";

export function createServer(): McpServer {
  const apiKey = process.env.HOLDED_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Variable de entorno HOLDED_API_KEY no definida. " +
        "Configúrala en tu .env o en la sección env de mcp.json."
    );
  }

  const client = new HoldedClient(apiKey);

  const server = new McpServer({
    name: "holded",
    version: "1.0.0",
  });

  registerAccountingTools(server, client);
  registerInvoicingTools(server, client);
  registerTreasuryTools(server, client);
  registerReportsTools(server, client);
  registerHealthTools(server, client);

  return server;
}

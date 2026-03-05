import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { HoldedClient } from "../holded/client.js";

export function formatUptime(seconds: number): string {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  parts.push(`${m}m`);
  parts.push(`${s}s`);

  return parts.join(" ");
}

export function registerTools(server: McpServer, _client: HoldedClient): void {
  server.registerTool(
    "holded_health_check",
    {
      description: "Comprueba el estado del servidor MCP y devuelve el tiempo de actividad",
      inputSchema: {},
    },
    async () => {
      try {
        const rawUptime = process.uptime();
        const data = {
          status: "ok",
          uptime_seconds: Math.round(rawUptime * 100) / 100,
          uptime_human: formatUptime(rawUptime),
          server_name: "holded",
          server_version: "1.0.0",
          timestamp: new Date().toISOString(),
        };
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

import { describe, it, expect } from "vitest";
import { formatUptime } from "../tools/health.js";

describe("formatUptime", () => {
  it("handles 0 seconds", () => {
    expect(formatUptime(0)).toBe("0m 0s");
  });

  it("handles sub-minute uptime", () => {
    expect(formatUptime(5)).toBe("0m 5s");
  });

  it("handles over a minute", () => {
    expect(formatUptime(65)).toBe("1m 5s");
  });

  it("handles exactly one hour", () => {
    expect(formatUptime(3600)).toBe("1h 0m 0s");
  });

  it("handles over a day", () => {
    expect(formatUptime(90061)).toBe("1d 1h 1m 1s");
  });

  it("omits days and hours when zero", () => {
    expect(formatUptime(125)).toBe("2m 5s");
  });

  it("omits days when zero but shows hours", () => {
    expect(formatUptime(7322)).toBe("2h 2m 2s");
  });
});

describe("holded_health_check tool handler", () => {
  it("returns all required fields with correct types", async () => {
    // Import the registerTools and invoke the handler via a mock server
    const { registerTools } = await import("../tools/health.js");

    let capturedHandler: (() => Promise<unknown>) | null = null;

    const mockServer = {
      registerTool: (_name: string, _schema: unknown, handler: () => Promise<unknown>) => {
        capturedHandler = handler;
      },
    };

    registerTools(mockServer as never, null as never);

    expect(capturedHandler).not.toBeNull();

    const result = await capturedHandler!() as {
      content: Array<{ type: string; text: string }>;
      isError?: boolean;
    };

    expect(result.content).toHaveLength(1);
    expect(result.content[0].type).toBe("text");
    expect(result.isError).toBeUndefined();

    const data = JSON.parse(result.content[0].text);
    expect(data.status).toBe("ok");
    expect(typeof data.uptime_seconds).toBe("number");
    expect(data.uptime_seconds).toBeGreaterThanOrEqual(0);
    expect(typeof data.uptime_human).toBe("string");
    expect(data.server_name).toBe("holded");
    expect(data.server_version).toBe("1.0.0");
    expect(typeof data.timestamp).toBe("string");
    expect(() => new Date(data.timestamp)).not.toThrow();
    expect(new Date(data.timestamp).toISOString()).toBe(data.timestamp);
  });
});

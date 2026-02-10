import { describe, it, expect, vi, beforeEach } from "vitest";
import { HoldedClient } from "../holded/client.js";

// Mock global fetch
const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

describe("HoldedClient", () => {
  let client: HoldedClient;

  beforeEach(() => {
    vi.clearAllMocks();
    client = new HoldedClient("test-api-key");
  });

  it("throws if apiKey is empty", () => {
    expect(() => new HoldedClient("")).toThrow("HOLDED_API_KEY no configurada");
  });

  it("returns parsed JSON on success", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: "1", name: "Test" }],
    });
    const result = await client.getTaxes();
    expect(result).toEqual([{ id: "1", name: "Test" }]);
  });

  it("throws on 401 without retrying", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      text: async () => "Unauthorized",
    });
    await expect(client.getTaxes()).rejects.toThrow("API Key inválida");
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it("retries on 500 errors", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
        text: async () => "Server error",
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      });
    const result = await client.getTaxes();
    expect(result).toEqual([]);
    expect(mockFetch).toHaveBeenCalledTimes(2);
  }, 10000);

  it("rejects invalid documentId", async () => {
    await expect(client.getDocument("invoice", "not-valid")).rejects.toThrow(
      "documentId inválido"
    );
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("accepts valid documentId (24 hex chars)", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: "507f1f77bcf86cd799439011" }),
    });
    const result = await client.getDocument("invoice", "507f1f77bcf86cd799439011");
    expect(result.id).toBe("507f1f77bcf86cd799439011");
  });
});

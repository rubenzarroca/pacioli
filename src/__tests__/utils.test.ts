import { describe, it, expect } from "vitest";
import { toTimestamp, buildQuery } from "../holded/client.js";

describe("toTimestamp", () => {
  it("converts valid date to Unix timestamp", () => {
    expect(toTimestamp("2024-01-15")).toBe(1705276800);
  });

  it("throws on invalid date", () => {
    expect(() => toTimestamp("invalid")).toThrow("Fecha inválida");
  });

  it("throws on empty string", () => {
    expect(() => toTimestamp("")).toThrow("Fecha inválida");
  });
});

describe("buildQuery", () => {
  it("returns empty string when no params", () => {
    expect(buildQuery({})).toBe("");
  });

  it("filters undefined values", () => {
    expect(buildQuery({ a: "1", b: undefined, c: "3" })).toBe("?a=1&c=3");
  });

  it("encodes special characters", () => {
    expect(buildQuery({ q: "hello world" })).toBe("?q=hello%20world");
  });

  it("handles numeric values", () => {
    expect(buildQuery({ limit: 50, offset: 0 })).toBe("?limit=50&offset=0");
  });
});

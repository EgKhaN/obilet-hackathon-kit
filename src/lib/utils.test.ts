import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("sanity", () => {
  it("cn() iki class'ı birleştirir", () => {
    expect(cn("a", "b")).toBe("a b");
  });
});

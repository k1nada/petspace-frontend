import { describe, expect, it } from "vitest";
import { getRoomId } from "./chat";

describe("getRoomId", () => {
  it("returns the same room for both users", () => {
    expect(getRoomId("a1", "b2")).toBe("a1_b2");
    expect(getRoomId("b2", "a1")).toBe("a1_b2");
  });
});

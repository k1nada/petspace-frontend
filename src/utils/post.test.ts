import { describe, expect, it } from "vitest";
import { getRefreshLimit } from "./post";

describe("getRefreshLimit", () => {
  it("loads at least one page", () => {
    expect(getRefreshLimit(3)).toBe(10);
  });

  it("loads every post already shown", () => {
    expect(getRefreshLimit(25)).toBe(25);
  });

  it("never asks for more than the server allows", () => {
    expect(getRefreshLimit(150)).toBe(100);
  });
});

import { describe, expect, it } from "vitest";
import {
  formatBreedGuesses,
  getBreedName,
  isBreedRecognized,
  toPercent,
} from "./breeds";

const pug = { breed: "pug", namePl: "Mops", confidence: 0.62 };
const beagle = { breed: "beagle", namePl: "Beagle", confidence: 0.2 };
const unsurePug = { breed: "pug", namePl: "Mops", confidence: 0.4 };

describe("toPercent", () => {
  it("rounds confidence to whole percent", () => {
    expect(toPercent(0.876)).toBe(88);
  });
});

describe("isBreedRecognized", () => {
  it("accepts top breed with confidence of exactly 50%", () => {
    expect(isBreedRecognized([{ ...pug, confidence: 0.5 }])).toBe(true);
  });

  it("rejects top breed with confidence below 50%", () => {
    expect(isBreedRecognized([unsurePug])).toBe(false);
  });

  it("rejects empty list", () => {
    expect(isBreedRecognized([])).toBe(false);
  });
});

describe("getBreedName", () => {
  it("uses Polish name for Polish locale", () => {
    expect(getBreedName(pug, "pl")).toBe("Mops");
  });

  it("uses English name for English locale", () => {
    expect(getBreedName(pug, "en")).toBe("pug");
  });
});

describe("formatBreedGuesses", () => {
  it("joins breeds with their percent", () => {
    expect(formatBreedGuesses([pug, beagle], "en")).toBe("pug 62%, beagle 20%");
  });
});

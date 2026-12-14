import { describe, expect, it } from "vitest";
import {
  emailValidationPattern,
  passwordValidationPattern,
  Translator,
  usernameValidationPattern,
} from "./validations";

const t = ((key: string) => key) as Translator;

describe("validation patterns", () => {
  it("checks username", () => {
    const { value } = usernameValidationPattern(t);
    expect(value.test("good_dog_1")).toBe(true);
    expect(value.test("bad dog")).toBe(false);
  });

  it("checks email", () => {
    const { value } = emailValidationPattern(t);
    expect(value.test("dog@pet.com")).toBe(true);
    expect(value.test("dog@pet")).toBe(false);
  });

  it("checks password", () => {
    const { value } = passwordValidationPattern(t);
    expect(value.test("woofwoof1")).toBe(true);
    expect(value.test("woofwoof")).toBe(false);
  });
});

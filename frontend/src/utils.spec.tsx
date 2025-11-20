import { describe, it, expect } from "vitest";
import { getPronouns } from "./utils";

describe("getPronouns", () => {
  it("returns correct pronouns for male gender", () => {
    const pronouns = getPronouns("Male");
    expect(pronouns.subjective).toBe("he");
    expect(pronouns.objective).toBe("him");
    expect(pronouns.possessive).toBe("his");
  });

  it("returns correct pronouns for female gender", () => {
    const pronouns = getPronouns("Female");
    expect(pronouns.subjective).toBe("she");
    expect(pronouns.objective).toBe("her");
    expect(pronouns.possessive).toBe("her");
  });

  it("returns gender-neutral pronouns for undefined gender", () => {
    const pronouns = getPronouns(undefined);
    expect(pronouns.subjective).toBe("they");
    expect(pronouns.objective).toBe("them");
    expect(pronouns.possessive).toBe("their");
  });

  it("returns gender-neutral pronouns for unknown gender values", () => {
    const pronouns = getPronouns("Other");
    expect(pronouns.subjective).toBe("they");
    expect(pronouns.objective).toBe("them");
    expect(pronouns.possessive).toBe("their");
  });

  it("handles case insensitive gender values", () => {
    const malePronouns = getPronouns("male");
    expect(malePronouns.subjective).toBe("he");

    const femalePronouns = getPronouns("FEMALE");
    expect(femalePronouns.subjective).toBe("she");
  });
});

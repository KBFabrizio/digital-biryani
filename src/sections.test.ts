import { describe, expect, it } from "vitest";
import { hashFor } from "./sections";

describe("hashFor", () => {
  it("sets the hash for an experiment after the first one", () => {
    expect(hashFor("dither-veil", "", "fixed-figure")).toBe("#dither-veil");
  });

  it("leaves a bare URL alone on the first experiment", () => {
    expect(hashFor("fixed-figure", "", "fixed-figure")).toBeNull();
  });

  it("sets the first experiment's hash once the URL already has another hash", () => {
    expect(hashFor("fixed-figure", "#dither-veil", "fixed-figure")).toBe("#fixed-figure");
  });

  it("leaves the URL alone when the hash already matches", () => {
    expect(hashFor("dither-veil", "#dither-veil", "fixed-figure")).toBeNull();
  });
});

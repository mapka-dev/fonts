import { describe, expect, it } from "vitest";
import { debug, type Glyphs } from "../pbf.js";
import { join } from "node:path";
import { readFileSync } from "node:fs";

const openSans512: Buffer = readFileSync(
  join(import.meta.dirname, "/fixtures/opensans.512.767.pbf"),
);

describe("debug", () => {
  it("debug method shows decoded glyphs", () => {
    const something = debug(openSans512, true);

    expect((JSON.parse(something) as Glyphs).stacks[0].glyphs).toHaveLength(16);
  });

  it("debug without decoded glyphs", () => {
    const something = debug(openSans512);
    expect((JSON.parse(something) as Glyphs).stacks[0].glyphs).toHaveLength(16);
  });
});

import { describe, expect, it } from "vite-plus/test";

import { assertUniqueSlugs } from "./slugs";

const entry = (id: string, slug: string) => ({ id, data: { slug } });

describe("assertUniqueSlugs", () => {
  it("accepts distinct slugs", () => {
    expect(() => assertUniqueSlugs([entry("a", "first"), entry("b", "second")])).not.toThrow();
  });

  it("rejects entries that share a public slug", () => {
    expect(() => assertUniqueSlugs([entry("a", "same"), entry("b", "same")])).toThrow(
      "Duplicate blog slug “same” in a and b.",
    );
  });
});

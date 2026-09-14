import { describe, expect, it } from "vite-plus/test";

import { hasShortcutModifier } from "./keyboard";

describe("hasShortcutModifier", () => {
  it("allows plain key presses", () => {
    expect(hasShortcutModifier({})).toBe(false);
  });

  it("blocks modified shortcuts, including Shift variants", () => {
    expect(hasShortcutModifier({ altKey: true })).toBe(true);
    expect(hasShortcutModifier({ ctrlKey: true })).toBe(true);
    expect(hasShortcutModifier({ metaKey: true })).toBe(true);
    expect(hasShortcutModifier({ shiftKey: true })).toBe(true);
  });
});

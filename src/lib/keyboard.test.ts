import { describe, expect, it } from "vite-plus/test";

import { hasCommandModifier, hasShortcutModifier } from "./keyboard";

describe("hasCommandModifier", () => {
  it("blocks Alt, Control, and Meta but allows Shift", () => {
    expect(hasCommandModifier({ altKey: true })).toBe(true);
    expect(hasCommandModifier({ ctrlKey: true })).toBe(true);
    expect(hasCommandModifier({ metaKey: true })).toBe(true);
    expect(hasCommandModifier({ shiftKey: true })).toBe(false);
  });
});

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

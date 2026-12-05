import { describe, expect, it } from "vite-plus/test";

import {
  getNextSelectionIndex,
  getSearchStatus,
  matchesSearchQuery,
  normalizeSearchQuery,
  shouldResetOnEscape,
} from "./blog-search";

describe("normalizeSearchQuery", () => {
  it("trims surrounding whitespace", () => {
    expect(normalizeSearchQuery("  static  ")).toBe("static");
    expect(normalizeSearchQuery("   ")).toBe("");
  });
});

describe("matchesSearchQuery", () => {
  const searchable = "keyboard-first blog browsing a small set of keyboard controls";

  it("matches everything when the query is empty or whitespace", () => {
    expect(matchesSearchQuery(searchable, "")).toBe(true);
    expect(matchesSearchQuery(searchable, "   ")).toBe(true);
  });

  it("matches case-insensitively across multiple whitespace-separated terms", () => {
    expect(matchesSearchQuery(searchable, "Keyboard Controls")).toBe(true);
    expect(matchesSearchQuery(searchable, "browsing   small")).toBe(true);
    expect(matchesSearchQuery(searchable, "keyboard missing")).toBe(false);
  });
});

describe("getSearchStatus", () => {
  it("reports empty status for empty queries and result counts otherwise", () => {
    expect(getSearchStatus("", 3)).toBe("");
    expect(getSearchStatus("   ", 3)).toBe("");
    expect(getSearchStatus("static", 0)).toBe("No matches");
    expect(getSearchStatus("static", 1)).toBe("1 result");
    expect(getSearchStatus("blog", 2)).toBe("2 results");
  });
});

describe("getNextSelectionIndex", () => {
  it("starts at either end and wraps within visible posts", () => {
    expect(getNextSelectionIndex(0, null, 1)).toBe(null);
    expect(getNextSelectionIndex(3, null, 1)).toBe(0);
    expect(getNextSelectionIndex(3, null, -1)).toBe(2);
    expect(getNextSelectionIndex(3, 2, 1)).toBe(0);
    expect(getNextSelectionIndex(3, 0, -1)).toBe(2);
  });
});

describe("shouldResetOnEscape", () => {
  const idle = {
    isOpen: false,
    inputValue: "",
    activeQuery: "",
    hasHiddenPosts: false,
    selectedIndex: null,
  };

  it("returns false only when there is no active search or selection", () => {
    expect(shouldResetOnEscape(idle)).toBe(false);
  });

  it("returns true when search is open, has text, filters posts, or has a selection", () => {
    expect(shouldResetOnEscape({ ...idle, isOpen: true })).toBe(true);
    expect(shouldResetOnEscape({ ...idle, inputValue: "   " })).toBe(true);
    expect(shouldResetOnEscape({ ...idle, activeQuery: "missing" })).toBe(true);
    expect(shouldResetOnEscape({ ...idle, hasHiddenPosts: true })).toBe(true);
    expect(shouldResetOnEscape({ ...idle, selectedIndex: 0 })).toBe(true);
  });
});

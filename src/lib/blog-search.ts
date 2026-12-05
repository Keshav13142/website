export interface BlogEscapeState {
  isOpen: boolean;
  inputValue: string;
  activeQuery: string;
  hasHiddenPosts: boolean;
  selectedIndex: number | null;
}

export const normalizeSearchQuery = (value: string): string => value.trim();

export const matchesSearchQuery = (searchable: string, rawQuery: string): boolean => {
  const query = normalizeSearchQuery(rawQuery).toLowerCase();
  if (query.length === 0) return true;
  const haystack = searchable.toLowerCase();
  return query.split(/\s+/).every((term) => haystack.includes(term));
};

export const getSearchStatus = (rawQuery: string, matchCount: number): string => {
  const query = normalizeSearchQuery(rawQuery);
  if (!query) return "";
  if (matchCount === 0) return "No matches";
  return `${matchCount} ${matchCount === 1 ? "result" : "results"}`;
};

export const getNextSelectionIndex = (
  visibleCount: number,
  currentIndex: number | null,
  direction: 1 | -1,
): number | null => {
  if (visibleCount <= 0) return null;
  if (currentIndex === null) return direction > 0 ? 0 : visibleCount - 1;
  return (((currentIndex + direction) % visibleCount) + visibleCount) % visibleCount;
};

export const shouldResetOnEscape = (state: BlogEscapeState): boolean =>
  state.isOpen ||
  state.inputValue.length > 0 ||
  state.activeQuery.length > 0 ||
  state.hasHiddenPosts ||
  state.selectedIndex !== null;

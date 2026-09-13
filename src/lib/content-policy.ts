export type ContentMode = 'public' | 'private' | 'development';
export type Visibility = 'public' | 'private' | 'unlisted';

type ContentData = { visibility: Visibility; draft: boolean };
type ContentEntry<T extends ContentData = ContentData> = { data: T };

export function getContentMode(value = process.env.CONTENT_MODE): ContentMode {
  if (value === undefined || value === '') return 'public';
  if (value === 'public' || value === 'private' || value === 'development') return value;
  throw new Error(`Invalid CONTENT_MODE "${value}". Use public, private, or development.`);
}

export const contentMode = getContentMode();

export function isRoutable(entry: ContentEntry, mode = contentMode): boolean {
  if (mode === 'development') return true;
  if (entry.data.draft) return false;
  return mode === 'private' || entry.data.visibility !== 'private';
}

export function isDiscoverable(entry: ContentEntry, mode = contentMode): boolean {
  if (entry.data.draft) return false;
  if (mode === 'private') return entry.data.visibility === 'public' || entry.data.visibility === 'private';
  return entry.data.visibility === 'public';
}

export function routable<T extends ContentEntry>(entries: readonly T[], mode = contentMode): T[] {
  return entries.filter((entry) => isRoutable(entry, mode));
}

export function discoverable<T extends ContentEntry>(entries: readonly T[], mode = contentMode): T[] {
  return entries.filter((entry) => isDiscoverable(entry, mode));
}

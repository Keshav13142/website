type SluggedEntry = { id: string; data: { slug: string } };

/** Slugs are public URLs, so drafts count too: publishing one must not collide. */
export const assertUniqueSlugs = (entries: readonly SluggedEntry[]): void => {
  const seen = new Map<string, string>();
  for (const { id, data } of entries) {
    const previous = seen.get(data.slug);
    if (previous) throw new Error(`Duplicate blog slug “${data.slug}” in ${previous} and ${id}.`);
    seen.set(data.slug, id);
  }
};

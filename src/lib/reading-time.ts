const wordsPerMinute = 200;

/** Estimate reading time from Markdown prose, excluding code blocks and markup. */
export const getReadingMinutes = (body: string): number => {
  const prose = body
    .replace(/^([`~])\1{2,}[^\n]*\n[\s\S]*?^\1{3,}\s*$/gm, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_>#|~-]/g, " ");
  const wordCount = prose.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
};

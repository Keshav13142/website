import { describe, expect, it } from "vite-plus/test";

import { getReadingMinutes } from "./reading-time";

describe("getReadingMinutes", () => {
  it("returns a one-minute minimum for short prose", () => {
    expect(getReadingMinutes("A short note.")).toBe(1);
  });

  it("counts prose while excluding backtick and tilde fenced code", () => {
    const prose = Array.from({ length: 200 }, () => "word").join(" ");
    const code = Array.from({ length: 800 }, () => "code").join(" ");

    expect(getReadingMinutes(`${prose}\n\n\`\`\`ts\n${code}\n\`\`\`\n\n~~~js\n${code}\n~~~`)).toBe(
      1,
    );
  });
});

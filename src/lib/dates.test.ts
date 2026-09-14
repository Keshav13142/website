import { describe, expect, it } from "vite-plus/test";
import { formatMonthYear, formatShortDate, monthYearDatetime } from "./dates";

describe("date formatters", () => {
  it("uses abbreviated title-case English month names in UTC", () => {
    expect(formatShortDate(new Date("2026-09-14T00:00:00.000Z"))).toBe("Sep 14, 2026");
    expect(formatMonthYear({ year: 2026, month: 8 })).toBe("Aug 2026");
  });

  it("serializes month/year values for semantic time elements", () => {
    expect(monthYearDatetime({ year: 2026, month: 8 })).toBe("2026-08");
  });
});

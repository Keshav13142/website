export interface MonthYear {
  year: number;
  month: number;
}

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const asUtcDate = ({ year, month }: MonthYear) => new Date(Date.UTC(year, month - 1));

export const formatShortDate = (date: Date) => shortDateFormatter.format(date);

export const formatMonthYear = (date: MonthYear) => monthYearFormatter.format(asUtcDate(date));

export const monthYearDatetime = ({ year, month }: MonthYear) =>
  `${year}-${String(month).padStart(2, "0")}`;

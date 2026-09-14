import type { MonthYear } from "@/lib/dates";

export interface Experience {
  company: string;
  role: string;
  start: MonthYear;
  end?: MonthYear;
  description?: string;
}

export const experience: readonly Experience[] = [
  {
    company: "Comcast",
    role: "Development Engineer 2",
    start: { year: 2026, month: 8 },
  },
  {
    company: "Virtusa",
    role: "Associate Engineer",
    start: { year: 2024, month: 1 },
    end: { year: 2026, month: 6 },
    description:
      "Built and modernised Spring Boot systems, including batch processing, migration, and deployment workflow improvements.",
  },
  {
    company: "Virtusa",
    role: "Full Stack Developer Intern",
    start: { year: 2022, month: 6 },
    end: { year: 2023, month: 4 },
    description: "Built a responsive full-stack clinical platform for care providers and patients.",
  },
] as const;

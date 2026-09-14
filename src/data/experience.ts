export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  description?: string;
}

export const experience: readonly Experience[] = [
  {
    company: "Comcast",
    role: "Development Engineer 2",
    start: "August 2026",
    end: "Present",
  },
  {
    company: "Virtusa",
    role: "Associate Engineer",
    start: "January 2024",
    end: "June 2026",
    description:
      "Built and modernised Spring Boot systems, including batch processing, migration, and deployment workflow improvements.",
  },
  {
    company: "Virtusa",
    role: "Full Stack Developer Intern",
    start: "June 2022",
    end: "April 2023",
    description:
      "Built a responsive full-stack clinical platform for care providers and patients.",
  },
] as const;

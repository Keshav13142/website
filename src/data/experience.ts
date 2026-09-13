export interface Experience {
  company: string;
  title: string;
  period: string;
  location: string;
  context?: string;
  highlights: readonly string[];
}

export interface ImpactMetric {
  value: string;
  description: string;
}

/** Source-backed facts selected for compact homepage impact treatments. */
export const impactMetrics: readonly ImpactMetric[] = [
  { value: '45%', description: 'startup-latency reduction in a shared Java library' },
  { value: '1–2 GB', description: 'daily feed ingestion supported by idempotent batch logic' },
  { value: '100+', description: 'server-managed configs brought under Git and PR review' },
  { value: '10,000+', description: 'rows compared by cross-environment validation tooling' },
];

export const experience: readonly Experience[] = [
  {
    company: 'Comcast',
    title: 'Development Engineer 2',
    period: 'Aug 2026–Present',
    location: 'Chennai',
    highlights: [],
  },
  {
    company: 'Virtusa',
    title: 'Associate Engineer',
    period: 'Jan 2024–Jun 2026',
    location: 'Chennai',
    context: 'Client: Citi Bank',
    highlights: [
      'Engineered idempotent batch logic for reliable daily ingestion of 1–2 GB feed files in a Spring Boot microservices claims-processing pipeline, using SQL Server BCP and MSSQL stored procedures.',
      'Delivered a zero-defect JDK 8 to JDK 21 production migration by scripting updates across hundreds of Spring XML and properties files and resolving namespace changes and deprecations.',
      'Reduced startup latency by 45% in a shared internal Java library by concurrently loading XML schemas at startup.',
      'Moved 100+ unversioned server-managed configuration files into Git and established PR-based review for pre-deployment changes.',
      'Built Python/PowerShell validation tooling to compare 10,000+ rows across environments and generate HTML diff reports during a legacy-to-microservices migration.',
      'Automated deployment runbook generation and Confluence publishing from a single YAML configuration, integrated with Jira.',
    ],
  },
  {
    company: 'Virtusa',
    title: 'Full Stack Developer Intern',
    period: '2022–2023',
    location: 'Chennai',
    highlights: [
      'Built a responsive clinical platform for care providers and patients, covering core clinical workflows, user management, and OAuth login through Google and Okta.',
      'Integrated Fitbit, nutrition APIs, real-time chat, and appointment management into one platform.',
      'Explored BLE smart-device integration through a proof of concept and presented deployment-readiness considerations to internal leadership and AWS solution architects.',
    ],
  },
] as const;

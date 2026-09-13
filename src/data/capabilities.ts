export interface CapabilityGroup {
  name: string;
  items: readonly string[];
}

export const capabilities: readonly CapabilityGroup[] = [
  { name: 'Backend systems', items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Event-Driven Architecture', 'SQL Server'] },
  { name: 'Engineering foundations', items: ['Concurrency', 'Multithreading', 'OOP', 'OAuth 2.0', 'API Authentication & Authorization'] },
  { name: 'Full-stack delivery', items: ['TypeScript', 'React', 'React Native', 'Node.js', 'Express.js', 'MongoDB'] },
  { name: 'Automation & operations', items: ['Python', 'PowerShell', 'Docker', 'CI/CD', 'Jenkins', 'TeamCity', 'Gradle', 'Linux'] },
  { name: 'Quality', items: ['JUnit', 'TestNG', 'Mockito', 'SonarQube', 'Checkmarx'] },
] as const;

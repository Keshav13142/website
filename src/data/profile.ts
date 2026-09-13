export interface Profile {
  name: string;
  role: string;
  location: string;
  introduction: string;
  focus: readonly string[];
  education: {
    institution: string;
    degree: string;
    period: string;
    detail: string;
  };
}

export const profile: Profile = {
  name: 'Keshav S',
  role: 'Software Engineer',
  location: 'Chennai, Tamil Nadu, India',
  introduction:
    'I build reliable backend systems and the tools that make engineering work easier—from batch processing and production migrations to full-stack integrations.',
  focus: [
    'Java and Spring Boot backend engineering',
    'Microservices, REST APIs, and event-driven systems',
    'Developer productivity and engineering automation',
  ],
  education: {
    institution: 'RMK College of Engineering and Technology',
    degree: 'Bachelor of Engineering, Computer Science and Engineering',
    period: '2019–2023',
    detail: 'CGPA: 9.2/10',
  },
};

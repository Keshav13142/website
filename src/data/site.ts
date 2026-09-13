import { profile } from './profile';

export const site = {
  name: profile.name,
  title: profile.role,
  description:
    'Software engineer focused on Java, Spring Boot, backend systems, developer productivity, and thoughtful full-stack delivery.',
  email: 'keshavv_s@proton.me',
  linkedIn: 'https://www.linkedin.com/in/keshav13142',
  location: profile.location,
  url: process.env.SITE_URL?.replace(/\/$/, ''),
} as const;

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/posts', label: 'Writing' },
] as const;

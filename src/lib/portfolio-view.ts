import { getCollection } from 'astro:content';
import { capabilities } from '../data/capabilities';
import { experience, impactMetrics } from '../data/experience';
import { profile } from '../data/profile';
import { discoverable } from './content-policy';
import type { PortfolioView } from '../designs/types';

export async function getPortfolioView(): Promise<PortfolioView> {
  const projects = discoverable(await getCollection('projects'))
    .filter((project) => project.data.featured)
    .map((project) => ({
      slug: project.id,
      title: project.data.title,
      summary: project.data.summary,
      technologies: project.data.technologies,
    }));

  return { profile, impactMetrics, featuredProjects: projects, experience, capabilities };
}

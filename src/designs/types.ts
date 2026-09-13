import type { CapabilityGroup } from '../data/capabilities';
import type { Experience, ImpactMetric } from '../data/experience';
import type { Profile } from '../data/profile';

export const designIds = ['precision', 'editorial', 'workbench', 'grid'] as const;
export type DesignId = (typeof designIds)[number];

export interface ProjectTeaser {
  slug: string;
  title: string;
  summary: string;
  technologies: readonly string[];
}

export interface PortfolioView {
  profile: Profile;
  impactMetrics: readonly ImpactMetric[];
  featuredProjects: readonly ProjectTeaser[];
  experience: readonly Experience[];
  capabilities: readonly CapabilityGroup[];
}

/** The stable, design-owned input. Designs must not fetch collections or factual data themselves. */
export interface DesignHomeProps {
  view: PortfolioView;
  preview?: boolean;
}

export type DesignHomeComponent = (props: DesignHomeProps) => unknown;
export type DesignHomeLoader = () => Promise<{ default: DesignHomeComponent }>;

export interface DesignDefinition {
  id: DesignId;
  label: string;
  description: string;
  loadHome: DesignHomeLoader;
}

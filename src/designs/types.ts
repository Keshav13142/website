import type { presentation } from '../data/presentation';
import type { Profile } from '../data/profile';

export const designIds = ['v1', 'v2', 'v3', 'v4', 'v5'] as const;
export type DesignId = (typeof designIds)[number];

export interface PortfolioView {
  profile: Profile;
  presentation: typeof presentation;
  contact: { email: string; linkedIn: string };
}

export interface DesignHomeProps { view: PortfolioView; }
export interface DesignDefinition {
  id: DesignId;
  label: string;
  description: string;
}

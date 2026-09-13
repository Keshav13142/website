import { presentation } from '../data/presentation';
import { profile } from '../data/profile';
import { site } from '../data/site';
import type { PortfolioView } from '../designs/types';

/** The single factual and editorial input for the five presentation adapters. */
export function getPortfolioView(): PortfolioView {
  return { profile, presentation, contact: { email: site.email, linkedIn: site.linkedIn } };
}

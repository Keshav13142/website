import { designMetadata } from './definitions';
import type { DesignDefinition, DesignId } from './types';

/**
 * The single build-time registry. Each design owns a typed lazy Home loader
 * while sharing the same factual view model. The selected root therefore does
 * not include inactive home CSS.
 */
export const designRegistry = {
  precision: {
    ...designMetadata.precision,
    loadHome: () => import('./precision/PrecisionHome.astro'),
  },
  editorial: {
    ...designMetadata.editorial,
    loadHome: () => import('./editorial/EditorialHome.astro'),
  },
  workbench: {
    ...designMetadata.workbench,
    loadHome: () => import('./workbench/WorkbenchHome.astro'),
  },
  grid: {
    ...designMetadata.grid,
    loadHome: () => import('./grid/GridHome.astro'),
  },
} satisfies Record<DesignId, DesignDefinition>;


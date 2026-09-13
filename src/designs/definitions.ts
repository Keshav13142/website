import type { DesignId } from './types';

export interface DesignMetadata {
  id: DesignId;
  label: string;
  description: string;
}

/** Shared descriptive registry data; preview-only loaders are attached separately. */
export const designMetadata = {
  precision: {
    id: 'precision',
    label: 'Precision',
    description: 'Restrained, engineering-focused presentation.',
  },
  editorial: {
    id: 'editorial',
    label: 'Editorial',
    description: 'Narrative, case-study-forward presentation.',
  },
  workbench: {
    id: 'workbench',
    label: 'Workbench',
    description: 'Systems-minded, dark technical presentation.',
  },
  grid: {
    id: 'grid',
    label: 'Modern Grid',
    description: 'Modular product-engineering presentation.',
  },
} satisfies Record<DesignId, DesignMetadata>;

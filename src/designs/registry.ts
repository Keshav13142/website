import type { DesignDefinition, DesignId } from './types';

/** Metadata for the chooser. Route stubs import their own adapter directly. */
export const designRegistry = {
  v1: { id: 'v1', label: 'Personal letter', description: 'Spacious, prose-led and quietly direct.' },
  v2: { id: 'v2', label: 'Quiet workspace', description: 'A practical, compact working surface.' },
  v3: { id: 'v3', label: 'Field notes', description: 'Pale paper, green ink and marginal observations.' },
  v4: { id: 'v4', label: 'Playful index', description: 'Bold type and a little welcome disorder.' },
  v5: { id: 'v5', label: 'Pocket website', description: 'Narrow, modest and close to the reader.' },
} satisfies Record<DesignId, DesignDefinition>;

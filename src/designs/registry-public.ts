import { designMetadata } from './definitions';
import type { DesignDefinition, DesignHomeLoader, DesignId } from './types';

const previewsDisabled: DesignHomeLoader = async () => {
  throw new Error('Design previews are disabled for this build.');
};

/**
 * Normal builds compile this registry only for the disabled preview route.
 * Metadata remains shared, while inactive home modules stay out of the artifact.
 */
export const designRegistry = Object.fromEntries(
  Object.entries(designMetadata).map(([id, metadata]) => [id, { ...metadata, loadHome: previewsDisabled }]),
) as Record<DesignId, DesignDefinition>;

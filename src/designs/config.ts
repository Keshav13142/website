import activeDesignConfig from './active-design.json';
import { designIds, type DesignId } from './types';

const configuredDesign = activeDesignConfig.activeDesign;
if (!designIds.includes(configuredDesign as DesignId)) {
  throw new Error(`Unknown active design "${configuredDesign}".`);
}

// The one-line active-design selection lives in active-design.json.
export const activeDesign = configuredDesign as DesignId;

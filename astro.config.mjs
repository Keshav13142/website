import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import activeDesignConfig from './src/designs/active-design.json' with { type: 'json' };

const site = process.env.SITE_URL;
const designHomeFiles = {
  precision: 'PrecisionHome.astro',
  editorial: 'EditorialHome.astro',
  workbench: 'WorkbenchHome.astro',
  grid: 'GridHome.astro',
};
const activeDesign = activeDesignConfig.activeDesign;
const activeHomeFile = designHomeFiles[activeDesign];
if (!activeHomeFile) throw new Error(`Unknown active design "${activeDesign}".`);
const designRegistryFile = process.env.DESIGN_PREVIEW === 'true'
  ? './src/designs/registry.ts'
  : './src/designs/registry-public.ts';

export default defineConfig({
  output: 'static',
  site,
  vite: {
    resolve: {
      alias: {
        '@active-design': fileURLToPath(new URL(`./src/designs/${activeDesign}/${activeHomeFile}`, import.meta.url)),
        '@design-registry': fileURLToPath(new URL(designRegistryFile, import.meta.url)),
      },
    },
  },
});

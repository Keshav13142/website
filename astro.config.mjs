import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL,
  markdown: {
    syntaxHighlight: "shiki",
    shikiConfig: {
      themes: {
        light: "gruvbox-light-medium",
        dark: "gruvbox-dark-medium",
      },
    },
  },
});

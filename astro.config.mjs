import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Valenciano: añadir "va" a locales y un diccionario en src/i18n/va.ts
export default defineConfig({
  site: "https://xlu1s.github.io",
  base: "/web-hotel-reconquista",
  trailingSlash: "always",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: "es",
    locales: ["es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    layout: "constrained",
  },
});

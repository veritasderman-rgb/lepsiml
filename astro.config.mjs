// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Primární doména na Vercelu je www; lepsiml.cz na ni přesměrovává.
  // Canonical i sitemapa proto musí mířit na www (Search Console jinak
  // hlásí „Page with redirect“ a „Alternative page with proper canonical tag“).
  site: "https://www.lepsiml.cz",
  // Web zůstává předgenerovaný; serverová je jen cesta /api/dotaznik,
  // která má prerender = false. Adaptér z ní na Vercelu udělá funkci.
  output: "static",
  adapter: vercel(),
  // Tipovačka skončila s volbami; staré odkazy (newsletter, sítě) vedou
  // na srovnání tipů s výsledkem.
  redirects: {
    "/tipovacka": "/vysledky-voleb#tipy",
  },
  integrations: [
    react(),
    // /vysledky je neveřejné vyhodnocení dotazníku (noindex, bez klíče 404).
    sitemap({ filter: (page) => !/\/vysledky\/?$/.test(page) }),
    icon({
      include: {
        lucide: ["*"],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: "auto",
  },
});

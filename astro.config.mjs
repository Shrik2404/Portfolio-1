import { defineConfig } from "astro/config";

// GitHub Pages project site: https://shrik2404.github.io/Portfolio-1/
export default defineConfig({
  site: "https://shrik2404.github.io",
  base: "/Portfolio-1/",
  output: "static",
  trailingSlash: "ignore",
});

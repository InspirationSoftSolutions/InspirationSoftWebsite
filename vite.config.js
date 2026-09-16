import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const deferBuiltStylesheets = {
  name: 'defer-built-stylesheets',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      return html.replace(
        /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
        '<link rel="preload" as="style" crossorigin href="$1" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" crossorigin href="$1"></noscript>'
      );
    },
  },
};

export default defineConfig({
  // The site targets current evergreen browsers. Avoid shipping an additional
  // legacy bundle and polyfills to browsers that do not need them.
  build: {
    target: 'es2020',
  },
  plugins: [react(), deferBuiltStylesheets],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

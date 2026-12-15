import { defineConfig } from "vitest/config";

// Kept apart from vite.config.ts: these tests read files and don't need the app's plugins.
export default defineConfig({
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  test: { include: ["tests/**/*.test.ts"] },
});

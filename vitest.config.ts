/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { target: "es2020" },
  test: {
    environment: "node",
    include: ["test/**/*.test.ts"],
    exclude: ["node_modules", "dist"],
    reporters: "verbose",
    pool: "threads",
    poolOptions: { threads: { singleThread: true } },
  },
});

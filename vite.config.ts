import { defineConfig } from "vite";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  publicDir: "static",
  build: {
    outDir: "dist",
  },
  server: {
    open: true,
    port: Number(process.env.PORT) || 8000,
  },
  preview: {
    port: Number(process.env.PORT) || 8000,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      styles: path.resolve(import.meta.dirname, "src/styles"),
    },
  },
});

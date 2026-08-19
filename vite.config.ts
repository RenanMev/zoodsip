import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// @ts-expect-error process is a nodejs global
const host = process.env.TAURI_DEV_HOST;

export default defineConfig(async () => ({
  plugins: [react()],

  build: {
    rollupOptions: {
      input: {
        // @ts-expect-error process is a nodejs global
        main: resolve(__dirname, "index.html"),
        // @ts-expect-error process is a nodejs global
        island: resolve(__dirname, "island.html"),
      },
    },
  },

  //
  clearScreen: false,
  server: {
    port: 14320,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 14321,
        }
      : undefined,
    watch: {
      // 3. tell Vite to ignore watching `src-tauri` and the Cargo workspace's
      // build output (`target/` fica na raiz, nao em src-tauri/).
      ignored: ["**/src-tauri/**", "**/target/**"],
    },
  },
}));

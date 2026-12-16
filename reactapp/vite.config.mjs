import { defineConfig } from "vite";
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
    proxy: { "/api": "http://127.0.0.1:5080" }
  }
});

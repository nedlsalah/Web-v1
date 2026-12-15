import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// base matches the GitHub Pages URL https://nedlsalah.github.io/Web-v1/
export default defineConfig({
  base: "/Web-v1/",
  plugins: [react(), tailwindcss()],
  // Gallery data-URI chunks must never be preloaded with the initial page;
  // they are fetched only by the dynamic imports in App.tsx.
  build: { modulePreload: false },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})

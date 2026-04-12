import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./app/javascript"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./app/javascript/test/setup.ts"],
    include: ["app/javascript/**/*.test.{ts,tsx}"],
    css: false,
  },
})

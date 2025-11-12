import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@src": resolve(__dirname, "./src"),
        "@components": resolve(__dirname, "./src/components"),
        "@store": resolve(__dirname, "./src/store"),
        "@utils": resolve(__dirname, "./src/utils"),
      },
    },
    publicDir: "public",
    build: {
      minifiy: !isDev,
      sourcemap: isDev,
      rollupOptions: {
        input: {
          sidePanel: resolve(__dirname, "index.html"),
          background: resolve(__dirname, "src/background/index.ts"),
        },
        output: {
          entryFileNames: "[name].js",
        },
      },
      outDir: "dist",
      emptyOutDir: true,
    },

    define: {
      __DEV__: JSON.stringify(isDev),
      "process.env.NODE_ENV": JSON.stringify(
        isDev ? "development" : "production"
      ),
    },
  };
});

import { defineConfig, transformWithEsbuild } from "vite";
import { resolve } from "path";
import react from "@vitejs/plugin-react";
import pkg from './package.json';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.js"),
      name: "webdirUI",
      formats: ["es", "cjs", "umd"],
      fileName: (format) => `webdirUI.${format}.js`,
    },
    rollupOptions: {
      input: resolve(__dirname, "src/index.js"),
      // Subpaths (react-dom/client) must be external too, or React DOM gets bundled.
      external: [...Object.keys(pkg.peerDependencies), /^react-dom\//],
      output: {
        globals: {
          "react": "React",
          "react-dom": "ReactDOM",
          "react-dom/client": "ReactDOM",
        },
      },
    },
    minify: true,
  },
  esbuild: {
    legalComments: 'eof',
    keepNames: false,
  },
  define: {
    process: {env: {NODE_ENV: process.env.NODE_ENV}},
    global: {}
  },
  plugins: [
    react(),
    {
      name: "treat-js-files-as-jsx",
      async transform(code, id) {
        if (id.includes(".js")) {
          return transformWithEsbuild(code, id, {
            loader: "jsx",
            jsx: "automatic",
          });
        }
        if (!id.match(/src\/.*\.js$/)) return null;

        return transformWithEsbuild(code, id, {
          loader: "jsx",
          jsx: "automatic",
        });
      },
    },

  ],
});

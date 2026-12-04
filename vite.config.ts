import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
    build: {
        lib: {
            entry: resolve(import.meta.dirname, "lib/main.ts"),
            formats: ["es"],
            fileName: "main",
        },
        rolldownOptions: {
            // Consumers supply React; bundling it causes duplicate-React hook errors.
            external: /^react(-dom)?($|\/)/,
        },
    },
});

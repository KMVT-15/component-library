import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss(),
    ],
    build: {
        lib: {
            entry: "lib/main.ts",
            formats: ["es"],
            fileName: "main",
        },
        rolldownOptions: {
            // Consumers supply React; bundling it causes duplicate-React hook errors.
            external: /^react(-dom)?($|\/)/,
        },
    },
});

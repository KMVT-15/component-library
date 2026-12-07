import { readFileSync } from "node:fs";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// The compiler's runtime only works in client React, so components that can render on the server stay uncompiled
function isClientModule(filename: string) {
    return readFileSync(filename, "utf8").startsWith('"use client"');
}

export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset({ sources: isClientModule })] }),
    ],
    build: {
        lib: {
            entry: "lib/main.ts",
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.js`,
            cssFileName: "main",
        },
        rolldownOptions: {
            // Consumers supply React and clsx; bundling React causes duplicate-React hook errors.
            external: [/^react(-dom)?($|\/)/, "clsx"],
            output: {
                // One file per component keeps each "use client" on its own module, so the rest work as server components
                preserveModules: true,
                preserveModulesRoot: "lib",
            },
        },
    },
});

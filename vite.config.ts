import { readFileSync } from "node:fs";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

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
            entry: { main: "lib/main.ts", tools: "lib/tools.ts" },
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.js`,
            cssFileName: "main",
        },
        rolldownOptions: {
            external: [/^react(-dom)?($|\/)/, "clsx", "lucide-react"],
            output: {
                preserveModules: true,
                preserveModulesRoot: "lib",
            },
        },
    },
});

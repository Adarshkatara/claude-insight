import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import path from "path";

export default defineConfig({
    build: {
        outDir: "dist/extension",
        emptyOutDir: true,
        rollupOptions: {
            input: {
                background: path.resolve(__dirname, "apps/extension/background.ts"),
                content: path.resolve(__dirname, "apps/extension/content.ts"),
            },
            output: {
                entryFileNames: "[name].js",
            },
        },
    },

    plugins: [
        viteStaticCopy({
            targets: [
                {
                    src: "apps/extension/manifest.json",
                    dest: "",
                },
                {
                    src: "apps/extension/popup/*",
                    dest: "",
                    rename: (name) => `popup/${name}`,
                },
            ],
        }),
    ],
});
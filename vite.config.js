import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

// Two real HTML pages so GitHub Pages serves /installation/ without SPA routing tricks.
export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, "index.html"),
                installation: resolve(import.meta.dirname, "installation/index.html"),
            },
        },
    },
});

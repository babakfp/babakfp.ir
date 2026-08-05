import { sveltekit } from "@sveltejs/kit/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
    build: {
        assetsInlineLimit: Infinity,
    },
    plugins: [tailwindcss(), sveltekit()],
})

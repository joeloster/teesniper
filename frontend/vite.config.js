import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	base: "/",
	server: {
		proxy: {
			"/api": {
				target: "http://localhost:3029",
				changeOrigin: true,
			},
		},
	},
	build: {
		chunkSizeWarningLimit: 600,
		rollupOptions: {
			output: {
				manualChunks: {
					"react-vendor": ["react", "react-dom"],
					router: ["react-router-dom"],
				},
			},
		},
	},
});

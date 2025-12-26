import { defineConfig } from 'vite';

export default defineConfig({
	server: {
		proxy: {
			'/api': {
				target: process.env.VITE_PUBLIC_BE_API || 'http://localhost:8080',
				changeOrigin: true,
			},
		},
	},
});

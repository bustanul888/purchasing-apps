import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
	server: {
		port: 3000,
		proxy: {
			'/api': {
				target: process.env.VITE_PUBLIC_BE_API || 'http://localhost:8080',
				changeOrigin: true,
			},
		},
	},
	preview: {
		port: 3000,
	},
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				dashboard: resolve(__dirname, 'dashboard.html'),
				supplier: resolve(__dirname, 'supplier.html'),
				addSupplier: resolve(__dirname, 'add-supplier.html'),
				editSupplier: resolve(__dirname, 'edit-supplier.html'),
				item: resolve(__dirname, 'item.html'),
				addItem: resolve(__dirname, 'add-item.html'),
				editItem: resolve(__dirname, 'edit-item.html'),
				purchasing: resolve(__dirname, 'purchasing.html'),
				addPurchasing: resolve(__dirname, 'add-purchasing.html'),
				user: resolve(__dirname, 'user.html'),
				addUser: resolve(__dirname, 'add-user.html'),
				editUser: resolve(__dirname, 'edit-user.html'),
				profile: resolve(__dirname, 'profile.html'),
				detailPurchasing: resolve(__dirname, 'detail-purchasing.html'),
			},
		},
	},
});

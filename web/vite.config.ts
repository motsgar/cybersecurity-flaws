import { defineConfig } from 'vite';
import { globSync } from 'node:fs';
import path from 'node:path';

const viteRoot = import.meta.dirname;

export default defineConfig({
	server: {
		port: 5000,
		proxy: { '/api': 'http://localhost:3000' },
	},
	build: {
		rolldownOptions: {
			input: globSync('*.html', { cwd: viteRoot }).map((file) => path.resolve(viteRoot, file)),
		},
	},
});

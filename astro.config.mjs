// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { terrainPregen } from './src/integrations/terrain-pregen.ts';

// https://astro.build/config
export default defineConfig({
	vite: {
		optimizeDeps: {
			include: ['three'],
		},
		server: {
			// `file:../generative-graphics` lives under node_modules; watch it in dev.
			watch: {
				ignored: ['**/node_modules/**', '!**/node_modules/generative-graphics/**'],
			},
		},
	},
	site: 'https://example.com',
	integrations: [mdx(), sitemap(), terrainPregen()],
	redirects: {
		'/blog': '/',
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Newsreader',
			cssVariable: '--font-newsreader',
			fallbacks: ['serif'],
			weights: [400, 700],
			styles: ['normal', 'italic'],
		},
		{
			provider: fontProviders.google(),
			name: 'Inconsolata',
			cssVariable: '--font-inconsolata',
			fallbacks: ['ui-monospace', 'monospace'],
			weights: [400],
			styles: ['normal'],
		},
		{
			provider: fontProviders.google(),
			name: 'IBM Plex Mono',
			cssVariable: '--font-plex-mono',
			fallbacks: ['ui-monospace', 'monospace'],
			weights: [400],
			styles: ['normal'],
		},
	],
});

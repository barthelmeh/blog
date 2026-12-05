// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	markdown: {
		shikiConfig: {
			theme: 'css-variables',
			defaultColor: false,
		},
	},
	integrations: [mdx(), sitemap()],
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

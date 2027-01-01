// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://projectgalacta.dev',
	integrations: [
		starlight({
			title: 'PROJECT GALACTA',
			description: 'Documentation and technical breakdowns for the Project Galacta mod system.',
			favicon: '/favicon.ico',
			logo: {
				src: './src/assets/logo.png',
				alt: 'Project Galacta',
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/0xSaturno/ProjectGalacta' }],
			customCss: ['./src/styles/custom.css'],
			components: {
				Hero: './src/components/Hero.astro',
				PageTitle: './src/components/PageTitle.astro',
				Footer: './src/components/Footer.astro',
			},
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Getting Started', slug: 'docs/getting-started' },
						{ label: 'Mod Loader', slug: 'docs/mod-loader' },
						{ label: 'Skin Swapper', slug: 'docs/skin-swapping' },
						{ label: 'Skin Swapper for Modders', slug: 'docs/skin-swapper-modding' },
						{ label: 'Skin VFX', slug: 'docs/skin-vfx' },
						{ label: 'Hero UI Swapper', slug: 'docs/hero-ui-swapper' },
						{ label: 'Lobby Features', slug: 'docs/lobby-features' },
						{ label: 'Extra Features', slug: 'docs/extra-features' },
						{ label: 'Companion App', slug: 'docs/companion-app' },
						{ label: 'Mod Compatibility Notice', slug: 'docs/mod-compatibility-notice' },
					],
				},
				{
					label: 'Technical',
					items: [
						{ label: 'Architecture', slug: 'technical/architecture' },
						{ label: 'Changelog', slug: 'technical/changelog' },
					],
				},
				{
					label: 'FAQ',
					slug: 'faq',
				},
				{
					label: 'Known Issues',
					slug: 'known-issues',
				},
				{
					label: 'Future Plans',
					slug: 'future-plans',
				},
			],
		}),
	],
});

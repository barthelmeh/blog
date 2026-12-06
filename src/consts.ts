// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Tom Barthelmeh';
export const SITE_DESCRIPTION = 'Field notes from learning software engineering in public.';

export const SOCIAL_LINKS = [
	{
		id: 'linkedin',
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/tom-barthelmeh-4a645a286/',
	},
	{
		id: 'github',
		label: 'GitHub',
		href: 'https://github.com/barthelmeh',
	},
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]['id'];

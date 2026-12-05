export const faces = [
	{
		id: 'literata',
		label: 'Literata',
		cssVariable: '--font-literata',
		generic: 'serif',
		note: 'Recommendation. A text serif drawn for long reading on screens. The italic is the quiet part.',
	},
	{
		id: 'dm-sans',
		label: 'DM Sans',
		cssVariable: '--font-dm-sans',
		generic: 'sans-serif',
		note: 'The plain modern sans. This is the neighbourhood Inter lives in.',
	},
	{
		id: 'newsreader',
		label: 'Newsreader',
		cssVariable: '--font-newsreader',
		generic: 'serif',
		note: 'The niche one. An editorial serif: sharper titles, a more written italic. Closer to the Perpetua feeling.',
	},
] as const;

export type FaceId = (typeof faces)[number]['id'];

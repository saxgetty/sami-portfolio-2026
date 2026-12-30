import type { Config } from 'tailwindcss'

// Colours are CSS variables (src/assets/style.css), so each band of the page
// and the night theme can re-colour everything inside them.
export default {
	content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
	theme: {
		extend: {
			colors: {
				bg: 'var(--bg)',
				fg: 'var(--fg)',
				accent: 'var(--accent)',
				'on-accent': 'var(--on-accent)',
			},
			fontFamily: {
				sans: ['"Atkinson Hyperlegible Next"', '"Atkinson Hyperlegible"', 'Verdana', 'sans-serif'],
				display: ['Caprasimo', '"Cooper Black"', 'Georgia', 'serif'],
			},
		},
	},
	plugins: [],
} satisfies Config

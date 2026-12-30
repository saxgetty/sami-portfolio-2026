/** All the words and links on the site live here, so content edits never touch layout. */

export const sections = [
	{ id: 'welcome', label: 'About' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'work', label: 'Code' },
	{ id: 'design', label: 'Design' },
	{ id: 'contact', label: 'Contact' },
]

export const email = 'sax.freelances@gmail.com'
export const githubUrl = 'https://github.com/saxgetty'
export const etsyUrl = 'https://www.etsy.com/shop/saxfreelances'

export const socials = [
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/sami-saxton-getty/' },
	{ label: 'GitHub', href: githubUrl },
	{ label: 'Etsy', href: etsyUrl },
	{ label: 'Pinterest', href: 'https://www.pinterest.com/saxfreelances/' },
]

export const tags = ['Frontend Developer', 'UI/UX Designer', 'Quality Engineer', 'AuDHD', 'Queer']

export const jobs = [
	{ title: 'Senior Quality Engineer I', company: 'Allocate', from: '2024', to: 'Present' },
	{ title: 'QA Engineer', company: 'Binance.US', from: '2022', to: '2023' },
	{ title: 'QC Specialist', company: 'Freedom Forever', from: '2019', to: '2022' },
]

export const skills = [
	{ group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS'] },
	{ group: 'Frameworks', items: ['Vue.js', 'React', 'Node.js', 'Tailwind'] },
	{ group: 'Testing & Tools', items: ['Cypress', 'Playwright', 'Jest', 'Git'] },
]

export type ProjectArtName = 'bot' | 'site' | 'trip' | 'gator'
export const projects: {
	name: string
	about: string
	tech: string[]
	href: string
	art: ProjectArtName
}[] = [
	{
		name: 'Discord Guild Bot',
		about: 'Full-featured Discord utility guild bot.',
		tech: ['TypeScript', 'Prisma'],
		href: 'https://github.com/saxgetty/discord-doki-doki-wow-bot',
		art: 'bot',
	},
	{
		name: 'Portfolio Website',
		about: 'Creative portfolio showcasing work and skills.',
		tech: ['Vue.js', 'Tailwind', 'TypeScript'],
		href: 'https://github.com/saxgetty/sami-portfolio-2026',
		art: 'site',
	},
	{
		name: 'iTinerary',
		about: 'Mobile application for planning and managing trips.',
		tech: ['Swift'],
		href: 'https://github.com/saxgetty/itinerary',
		art: 'trip',
	},
	{
		name: 'Busy Gator',
		about: 'E-Commerce website with admin panel.',
		tech: ['JavaScript', 'CSS/HTML', 'SQL'],
		href: 'https://github.com/saxgetty/busy-gator',
		art: 'gator',
	},
]

export type PhoneArtName = 'pumpkin' | 'groovy' | 'ghost' | 'cute' | 'retro'
export const wallpapers: {
	name: string
	count: string
	tags: string[]
	href: string
	art: PhoneArtName
}[] = [
	{
		name: 'Halloween, Spooky, Fall Aesthetic',
		count: '31 + 1 bonus iPhone wallpapers',
		tags: ['Digital', 'Wallpaper', 'Halloween'],
		href: 'https://www.etsy.com/listing/1578724099/',
		art: 'pumpkin',
	},
	{
		name: 'Groovy, Funky, Retro Aesthetic',
		count: '30 iPhone wallpapers',
		tags: ['Digital', 'Wallpaper', 'Funky'],
		href: 'https://www.etsy.com/listing/1558804169/',
		art: 'groovy',
	},
	{
		name: 'Halloween, Spooky, Fall Aesthetic',
		count: '3 iPhone wallpapers',
		tags: ['Digital', 'Wallpaper', 'Halloween'],
		href: 'https://www.etsy.com/listing/1578735959/',
		art: 'ghost',
	},
	{
		name: 'Cute Aesthetic',
		count: '3 iPhone wallpapers',
		tags: ['Digital', 'Wallpaper', 'Cute'],
		href: 'https://www.etsy.com/listing/1307414438/',
		art: 'cute',
	},
	{
		name: 'Retro Aesthetic',
		count: '3 iPhone wallpapers',
		tags: ['Digital', 'Wallpaper', 'Retro'],
		href: 'https://www.etsy.com/listing/1310192603/',
		art: 'retro',
	},
]

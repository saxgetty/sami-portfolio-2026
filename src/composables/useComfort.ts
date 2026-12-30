import { reactive, watch } from 'vue'

export interface Comfort {
	theme: 'auto' | 'day' | 'night'
	text: 'regular' | 'large' | 'larger'
	motion: 'auto' | 'off'
}

const KEY = 'comfort'
const defaults: Comfort = { theme: 'auto', text: 'regular', motion: 'auto' }

function load(): Comfort {
	try {
		return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
	} catch {
		return { ...defaults }
	}
}

const comfort = reactive<Comfort>(load())
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

// index.html runs a tiny copy of this before first paint, to avoid a flash.
function apply() {
	const root = document.documentElement
	const night = comfort.theme === 'night' || (comfort.theme === 'auto' && prefersDark.matches)
	root.dataset.theme = night ? 'night' : 'day'
	root.dataset.text = comfort.text
	root.dataset.motion = comfort.motion
}

apply()
prefersDark.addEventListener('change', apply)
watch(comfort, () => {
	apply()
	try {
		localStorage.setItem(KEY, JSON.stringify(comfort))
	} catch {
		// Private windows can refuse storage. The choice still applies to this visit.
	}
})

export function useComfort() {
	return { comfort, reset: () => Object.assign(comfort, defaults) }
}

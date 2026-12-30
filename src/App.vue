<script setup lang="ts">
	import { onMounted, onUnmounted, ref } from 'vue'
	import { sections } from '@/data/portfolio'
	import NavBar from './components/NavBar.vue'
	import Footer from './components/Footer.vue'
	import WelcomeSection from './components/sections/WelcomeSection.vue'
	import ExperienceSection from './components/sections/ExperienceSection.vue'
	import ProjectsSection from './components/sections/ProjectsSection.vue'
	import ShopSection from './components/sections/ShopSection.vue'
	import ContactSection from './components/sections/ContactSection.vue'

	const activeSection = ref('welcome')
	let observer: IntersectionObserver | null = null

	onMounted(() => {
		// The section crossing a line 40% down the screen is the current one.
		observer = new IntersectionObserver(
			(entries) => {
				const hit = entries.find((e) => e.isIntersecting)
				if (hit) activeSection.value = hit.target.id
			},
			{ rootMargin: '-40% 0px -60% 0px' },
		)
		for (const { id } of sections) {
			const el = document.getElementById(id)
			if (el) observer.observe(el)
		}
		// The browser looks for #contact before Vue has rendered it, so honour deep links here.
		if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
	})
	onUnmounted(() => observer?.disconnect())
</script>

<template>
	<a href="#main" class="skip-link">Skip to main content</a>
	<NavBar :active-section="activeSection" />
	<main id="main" tabindex="-1" class="outline-none">
		<WelcomeSection />
		<ExperienceSection />
		<ProjectsSection />
		<ShopSection />
		<ContactSection />
	</main>
	<Footer />
</template>

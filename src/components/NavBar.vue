<script setup lang="ts">
	import { ref } from 'vue'
	import { sections } from '@/data/portfolio'
	import ComfortSettings from './ComfortSettings.vue'
	import DaisyFlower from './art/DaisyFlower.vue'

	defineProps<{ activeSection: string }>()

	const isOpen = ref(false)
	const menuButton = ref<HTMLButtonElement | null>(null)

	function closeOnEscape() {
		if (!isOpen.value) return
		isOpen.value = false
		menuButton.value?.focus()
	}
</script>

<template>
	<header class="site-header">
		<div class="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
			<a href="#welcome" class="brand">
				<DaisyFlower class="h-9 w-9" petal="var(--rust)" middle="var(--cream)" />
				Sami
			</a>

			<nav aria-label="Main" class="contents" @keydown.esc="closeOnEscape">
				<button
					ref="menuButton"
					type="button"
					class="btn menu-button"
					:aria-expanded="isOpen"
					aria-controls="main-menu"
					@click="isOpen = !isOpen">
					Menu
				</button>
				<ul id="main-menu" class="menu" :class="{ 'is-open': isOpen }">
					<li v-for="s in sections" :key="s.id">
						<a
							:href="`#${s.id}`"
							:aria-current="activeSection === s.id ? 'true' : undefined"
							@click="isOpen = false">
							{{ s.label }}
						</a>
					</li>
					<li class="comfort"><ComfortSettings /></li>
				</ul>
			</nav>
		</div>
	</header>
</template>

<style scoped>
	.site-header {
		container-type: inline-size;
		position: sticky;
		top: 0;
		z-index: 50;
		background: var(--bg);
		color: var(--fg);
	}
	.brand {
		@apply font-display;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		margin-right: auto;
		font-size: 1.6rem;
	}
	.menu-button {
		min-height: 2.75rem;
		padding: 0.3rem 1.3rem;
	}
	.menu {
		display: none;
		flex-basis: 100%;
		max-height: calc(100dvh - 5rem);
		overflow-y: auto;
		padding: 0.5rem 0.4rem 1rem;
	}
	.menu.is-open {
		display: block;
	}
	.menu a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		padding: 0.3rem 0.9rem;
		border-radius: 2rem;
		font-weight: 600;
	}
	.menu a:hover {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 0.3em;
	}
	.menu a[aria-current] {
		background: var(--fg);
		color: var(--bg);
	}
	.comfort {
		margin-top: 0.75rem;
	}
	/* A container query measures rem at the chosen text size, so bigger text
	   keeps the compact menu instead of wrapping into a tall sticky header. */
	@container (min-width: 56rem) {
		.menu-button {
			display: none;
		}
		.menu,
		.menu.is-open {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			flex-basis: auto;
			gap: 0.25rem;
			overflow: visible;
			padding: 0;
		}
		.comfort {
			margin: 0 0 0 0.75rem;
		}
	}
</style>

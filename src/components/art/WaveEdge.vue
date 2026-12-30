<script setup lang="ts">
	const { shape = 'roll' } = defineProps<{ shape?: 'roll' | 'roll-back' | 'ground' }>()

	const roll = 'M0 70 C 180 0 330 0 520 50 S 860 130 1080 70 S 1340 10 1440 40 V120 H0 Z'
	// Flatter, so the hero's arch can stand on it at any screen width.
	const ground = 'M0 84 C 160 56 300 66 480 60 S 860 36 1060 44 S 1300 66 1440 58 V120 H0 Z'
</script>

<!-- Sits on top of a band and pours that band's colour over the one above. -->
<template>
	<svg
		class="wave"
		:style="shape === 'roll-back' ? 'transform: scaleX(-1)' : undefined"
		viewBox="0 0 1440 120"
		preserveAspectRatio="none"
		aria-hidden="true"
		focusable="false">
		<path :d="shape === 'ground' ? ground : roll" fill="var(--bg)" />
	</svg>
</template>

<style scoped>
	.wave {
		position: absolute;
		left: 0;
		bottom: calc(100% - 1px);
		width: 100%;
		height: var(--wave);
		pointer-events: none;
	}
</style>

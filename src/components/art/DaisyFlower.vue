<script setup lang="ts">
	withDefaults(defineProps<{ petal?: string; middle?: string }>(), {
		petal: 'var(--cream)',
		middle: 'var(--tangerine)',
	})
	const angles = [0, 45, 90, 135, 180, 225, 270, 315]
</script>

<template>
	<svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
		<ellipse
			v-for="a in angles"
			:key="a"
			cy="-30"
			rx="13.5"
			ry="20"
			:fill="petal"
			:transform="`rotate(${a})`" />
		<circle r="15" :fill="middle" />
	</svg>
</template>

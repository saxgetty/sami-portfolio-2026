<script setup lang="ts">
	import DaisyFlower from './DaisyFlower.vue'

	/** x: % across the page. y: 0 is the top of the wave, 1 is the bottom. */
	defineProps<{
		flowers: { x: number; y: number; big?: boolean; petal: string; middle: string }[]
	}>()
</script>

<!-- Daisies growing along the wave at the top of a band. -->
<template>
	<div class="blooms" aria-hidden="true">
		<DaisyFlower
			v-for="f in flowers"
			:key="f.x"
			class="bloom"
			:class="{ big: f.big }"
			:petal="`var(--${f.petal})`"
			:middle="`var(--${f.middle})`"
			:style="{ left: `${f.x}%`, top: `${f.y * 100}%` }" />
	</div>
</template>

<style scoped>
	.blooms {
		position: absolute;
		left: 0;
		bottom: 100%;
		width: 100%;
		height: var(--wave);
		overflow-x: clip;
		pointer-events: none;
	}
	.bloom {
		position: absolute;
		width: clamp(2rem, 4.5vw, 5.5rem);
		transform: translate(-50%, -50%);
	}
	.bloom.big {
		width: clamp(3rem, 7.5vw, 9rem);
	}
</style>

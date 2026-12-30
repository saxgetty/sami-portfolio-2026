<script setup lang="ts">
	import type { PhoneArtName } from '@/data/portfolio'
	import DaisyFlower from './DaisyFlower.vue'
	defineProps<{ name: PhoneArtName }>()
</script>

<!-- Decorative theme sketches, not the actual products. -->
<template>
	<div class="phone art-hover" aria-hidden="true">
		<svg viewBox="0 0 180 360" preserveAspectRatio="xMidYMid slice" focusable="false">
			<g v-if="name === 'pumpkin'">
				<rect width="180" height="360" fill="#43112b" />
				<circle cx="126" cy="96" r="40" fill="#f6b53c" />
				<path d="M0 250 C 50 215 110 265 180 230 V360 H0z" fill="#6f1f3b" />
				<path d="M90 214 q-4 -26 14 -34" fill="none" stroke="#8a9a45" stroke-width="10" stroke-linecap="round" />
				<ellipse cx="52" cy="266" rx="34" ry="50" fill="#c9501f" />
				<ellipse cx="128" cy="266" rx="34" ry="50" fill="#c9501f" />
				<ellipse cx="90" cy="266" rx="40" ry="54" fill="#e8702a" />
				<path d="M56 256 l14 -22 l14 22z M96 256 l14 -22 l14 22z M52 276 q38 38 76 0 q-38 14 -76 0z" fill="#35101a" />
			</g>
			<g v-else-if="name === 'groovy'">
				<rect width="180" height="360" fill="#e8702a" />
				<g fill="none" stroke-width="22">
					<path d="M-20 110 C 60 40 100 170 200 90" stroke="#fff3dc" />
					<path d="M-20 132 C 60 62 100 192 200 112" stroke="#f6b53c" />
					<path d="M-20 154 C 60 84 100 214 200 134" stroke="#b63a1b" />
					<path d="M-20 176 C 60 106 100 236 200 156" stroke="#43112b" />
				</g>
				<DaisyFlower x="20" y="200" width="150" height="150" />
				<DaisyFlower x="104" y="22" width="60" height="60" petal="#f7b9a8" middle="#43112b" />
			</g>
			<g v-else-if="name === 'ghost'">
				<rect width="180" height="360" fill="#0f5753" />
				<circle cx="90" cy="190" r="84" fill="#1c7a70" />
				<path
					d="M42 270 V176 a48 48 0 0 1 96 0 V270 q-12 -18 -24 0 q-12 18 -24 0 q-12 -18 -24 0 q-12 18 -24 0z"
					fill="#fff3dc" />
				<ellipse cx="74" cy="178" rx="7" ry="11" fill="#35101a" />
				<ellipse cx="106" cy="178" rx="7" ry="11" fill="#35101a" />
				<ellipse cx="90" cy="204" rx="8" ry="10" fill="#35101a" />
				<circle cx="58" cy="198" r="8" fill="#f7b9a8" />
				<circle cx="122" cy="198" r="8" fill="#f7b9a8" />
				<circle cx="34" cy="80" r="5" fill="#f6b53c" />
				<circle cx="140" cy="66" r="7" fill="#f6b53c" />
				<circle cx="146" cy="312" r="5" fill="#f6b53c" />
				<circle cx="40" cy="322" r="7" fill="#f6b53c" />
			</g>
			<g v-else-if="name === 'cute'">
				<rect width="180" height="360" fill="#fff3dc" />
				<path
					v-for="(h, i) in [
						[90, 150, 2.1, '#b63a1b'],
						[40, 60, 0.8, '#e8702a'],
						[142, 78, 0.6, '#f7b9a8'],
						[42, 292, 0.7, '#f7b9a8'],
						[134, 296, 1, '#f6b53c'],
					]"
					:key="i"
					d="M0 34 C -52 4 -34 -30 -14 -28 Q -3 -27 0 -14 Q 3 -27 14 -28 C 34 -30 52 4 0 34z"
					:transform="`translate(${h[0]} ${h[1]}) scale(${h[2]})`"
					:fill="String(h[3])" />
				<circle cx="70" cy="142" r="6" fill="#fff3dc" />
				<circle cx="110" cy="142" r="6" fill="#fff3dc" />
				<path d="M80 154 q10 11 20 0" fill="none" stroke="#fff3dc" stroke-width="5" stroke-linecap="round" />
			</g>
			<g v-else>
				<rect width="180" height="360" fill="#f6b53c" />
				<g v-for="(c, i) in ['#43112b', '#b63a1b', '#e8702a', '#f7b9a8', '#fff3dc']" :key="c">
					<path
						:d="`M${10 + i * 16} 360 V190 a${80 - i * 16} ${80 - i * 16} 0 0 1 ${160 - i * 32} 0 V360z`"
						:fill="c" />
				</g>
				<circle cx="90" cy="60" r="24" fill="#fff3dc" />
			</g>
		</svg>
	</div>
</template>

<style scoped>
	.phone {
		width: min(100%, 11rem);
		aspect-ratio: 1 / 2;
		border: 0.45rem solid var(--fg);
		border-radius: 1.75rem;
		overflow: hidden;
		box-shadow: 0.6rem 0.6rem 0 rgb(53 16 26 / 0.22);
	}
	.phone > svg {
		width: 100%;
		height: 100%;
	}
</style>

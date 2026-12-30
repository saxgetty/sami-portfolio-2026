<script setup lang="ts">
	import cartoonSami from '@/assets/images/Cartoon_Sam_V3_Pride.png'
	import { socials, tags } from '@/data/portfolio'

	// Concentric stripes that arch over the portrait, then sweep off the right edge.
	const CX = 300
	const CY = 300
	const BEND = 300
	const stripes = [167, 201, 235, 269].map((r, i) => ({
		color: `var(--stripe-${i + 1})`,
		delay: `${i * 0.12}s`,
		d: `M${CX - r} 450 V${CY} A${r} ${r} 0 0 1 ${CX + r} ${CY} A${BEND - r} ${BEND - r} 0 0 0 ${CX + BEND} ${CY + BEND - r} H3200`,
	}))
</script>

<template>
	<section id="welcome" class="band band-hero hero" aria-labelledby="welcome-title">
		<div class="wrap hero-grid">
			<div class="hero-words">
				<h1 id="welcome-title">Sami <span class="block">Saxton-Getty</span></h1>
				<p class="mt-5 text-2xl font-bold sm:text-3xl">Frontend &amp; Quality Engineer</p>
				<ul class="mt-6 flex flex-wrap gap-2" aria-label="A bit about me">
					<li v-for="tag in tags" :key="tag" class="pill">{{ tag }}</li>
				</ul>
				<div class="mt-8 flex flex-wrap gap-3">
					<a href="#work" class="btn">See my work</a>
					<a href="#contact" class="btn btn-outline">Get in touch</a>
				</div>
				<ul class="mt-5 flex flex-wrap gap-x-6" aria-label="Find me online">
					<li v-for="s in socials" :key="s.label">
						<a :href="s.href" class="link">{{ s.label }}</a>
					</li>
				</ul>
			</div>

			<div class="arch">
				<svg viewBox="0 0 600 450" aria-hidden="true" focusable="false">
					<!-- Fills the corner between the portrait and the stripe curving away from it -->
					<path class="corner" d="M448 298 H460 A140 140 0 0 0 600 440 V450 H448 Z" fill="var(--stripe-1)" />
					<path
						v-for="s in stripes"
						:key="s.d"
						class="stripe"
						:d="s.d"
						pathLength="1"
						fill="none"
						stroke-width="34.6"
						:stroke="s.color"
						:style="{ animationDelay: s.delay }" />
				</svg>
				<img
					:src="cartoonSami"
					width="512"
					height="512"
					alt="Cartoon portrait of Sami, with long brown hair, big round glasses and a rainbow-striped T-shirt" />
			</div>
		</div>
	</section>
</template>

<style scoped>
	.hero {
		overflow-x: clip;
		/* Arch feet land just under the edge of the next wave */
		padding-block: clamp(1.5rem, 4vw, 4rem) calc(var(--wave) * 0.42);
	}
	.hero-grid {
		display: grid;
		gap: 2.5rem;
		align-items: end;
	}
	h1 {
		font-size: clamp(min(3rem, 13vw), 4.9vw, 4.5rem);
		line-height: 0.98;
	}
	.arch {
		position: relative;
		width: min(100%, 40rem);
		margin-inline: auto;
	}
	.arch svg {
		width: 100%;
		overflow: visible;
	}
	/* Matches the inner arch: 300 of the 600-wide viewBox, from y=150 to y=450 */
	.arch img {
		position: absolute;
		left: 25%;
		bottom: 0;
		width: 50%;
		height: auto;
		border-radius: 50% 50% 0 0;
	}
	@media (min-width: 60rem) {
		.hero-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		}
		.hero-words {
			padding-bottom: 5rem;
		}
	}
</style>

<script setup lang="ts">
	import { jobs, skills } from '@/data/portfolio'
	import DaisyFlower from '../art/DaisyFlower.vue'
	import WaveBlooms from '../art/WaveBlooms.vue'
	import WaveEdge from '../art/WaveEdge.vue'

	const petals = ['var(--sun)', 'var(--pink)', 'var(--tangerine)']
</script>

<template>
	<section id="experience" class="band band-experience" aria-labelledby="experience-title">
		<WaveEdge shape="ground" />
		<WaveBlooms
			:flowers="[
				{ x: 7, y: 1, big: true, petal: 'cream', middle: 'tangerine' },
				{ x: 15, y: 1.3, petal: 'pink', middle: 'rust' },
				{ x: 86, y: 1.35, petal: 'sun', middle: 'rust' },
				{ x: 93, y: 1.1, big: true, petal: 'pink', middle: 'tangerine' },
			]" />
		<div class="wrap">
			<h2 id="experience-title" class="band-title">Experience</h2>
			<div class="columns">
				<div>
					<h3 class="text-3xl text-accent">Work history</h3>
					<!-- role="list" keeps list semantics in Safari when bullets are removed -->
					<ol role="list" class="mt-8">
						<li v-for="(job, i) in jobs" :key="job.company" class="job">
							<svg class="stem" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
								<path
									d="M20 0 C 45 33 -5 67 20 100"
									fill="none"
									stroke="#8a9a45"
									stroke-width="6"
									vector-effect="non-scaling-stroke" />
							</svg>
							<DaisyFlower class="bloom" :petal="petals[i % petals.length]" middle="var(--cream)" />
							<div class="pb-12">
								<h4 class="text-2xl font-bold leading-tight">{{ job.title }}</h4>
								<p class="mt-1 text-xl">{{ job.company }}</p>
								<p class="mt-1">{{ job.from }} to {{ job.to === 'Present' ? 'present' : job.to }}</p>
							</div>
						</li>
					</ol>
				</div>

				<div>
					<h3 class="text-3xl text-accent">Skills &amp; tools</h3>
					<div v-for="s in skills" :key="s.group" class="mt-8">
						<h4 class="text-xl font-bold">{{ s.group }}</h4>
						<ul role="list" class="skill-row">
							<li v-for="item in s.items" :key="item">{{ item }}</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
	.columns {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
		gap: 3rem clamp(3rem, 8vw, 7rem);
		margin-top: 3.5rem;
	}
	.job {
		position: relative;
		display: grid;
		grid-template-columns: 5rem minmax(0, 1fr);
		gap: 1.25rem;
	}
	.job .bloom {
		position: relative;
		width: 5rem;
		margin-top: -0.75rem;
	}
	.stem {
		position: absolute;
		left: 1.25rem;
		top: 1.5rem;
		width: 2.5rem;
		height: 100%;
	}
	.job:last-child .stem {
		height: calc(100% - 1.5rem);
	}
	.skill-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.9rem;
	}
	.skill-row li {
		padding: 0.55rem 1.3rem;
		background: var(--cream);
		color: var(--ink);
		font-weight: 700;
		border-radius: 1.6rem 1.6rem 1.6rem 0.4rem;
	}
	.skill-row li:nth-child(even) {
		border-radius: 1.6rem 0.4rem 1.6rem 1.6rem;
	}
</style>

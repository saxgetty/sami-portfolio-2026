<script setup lang="ts">
	import { githubUrl, projects } from '@/data/portfolio'
	import ProjectArt from '../art/ProjectArt.vue'
	import WaveBlooms from '../art/WaveBlooms.vue'
	import WaveEdge from '../art/WaveEdge.vue'
</script>

<template>
	<section id="work" class="band band-code" aria-labelledby="work-title">
		<WaveEdge shape="roll-back" />
		<WaveBlooms
			:flowers="[
				{ x: 8, y: 0.3, petal: 'tangerine', middle: 'cream' },
				{ x: 84, y: 0.3, big: true, petal: 'rust', middle: 'sun' },
				{ x: 93, y: 0.75, petal: 'sun', middle: 'rust' },
			]" />
		<div class="wrap">
			<h2 id="work-title" class="band-title">Code</h2>
			<ul role="list" class="projects">
				<li v-for="p in projects" :key="p.name" class="card">
					<div class="frame"><ProjectArt :name="p.art" /></div>
					<h3 class="mt-5 text-3xl">
						<a :href="p.href" class="cover-link">{{ p.name }}<span class="sr-only"> on GitHub</span></a>
					</h3>
					<p class="mt-2">{{ p.about }}</p>
					<p class="mt-1 font-bold"><span class="sr-only">Built with </span>{{ p.tech.join(', ') }}</p>
				</li>
			</ul>
			<p class="mt-14"><a :href="githubUrl" class="btn">See more projects on GitHub</a></p>
		</div>
	</section>
</template>

<style scoped>
	.projects {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 25rem), 1fr));
		gap: 3.5rem clamp(1.5rem, 4vw, 3.5rem);
		margin-top: 3rem;
	}
	.card {
		position: relative;
		border-radius: 3rem;
	}
	.frame {
		overflow: hidden;
		border-radius: 7rem 2rem 2rem 2rem;
	}
	.card:nth-child(even) .frame {
		border-radius: 2rem 7rem 2rem 2rem;
	}
	.frame svg {
		width: 100%;
		aspect-ratio: 480 / 260;
	}
	.card a {
		text-decoration: underline;
		text-decoration-thickness: 3px;
		text-underline-offset: 0.18em;
	}
	.card:hover a {
		text-decoration-thickness: 6px;
	}
</style>

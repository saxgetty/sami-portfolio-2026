<script setup lang="ts">
	import { etsyUrl, wallpapers } from '@/data/portfolio'
	import PhoneArt from '../art/PhoneArt.vue'
	import WaveBlooms from '../art/WaveBlooms.vue'
	import WaveEdge from '../art/WaveEdge.vue'
</script>

<template>
	<section id="design" class="band band-design" aria-labelledby="design-title">
		<WaveEdge />
		<WaveBlooms
			:flowers="[
				{ x: 7, y: 0.4, big: true, petal: 'tangerine', middle: 'cream' },
				{ x: 16, y: 0.35, petal: 'rust', middle: 'sun' },
				{ x: 91, y: 0.3, big: true, petal: 'sun', middle: 'tangerine' },
			]" />
		<div class="wrap">
			<h2 id="design-title" class="band-title">Design</h2>
			<p class="lede mt-4">Phone wallpaper sets from my Etsy shop.</p>
			<ul role="list" class="shelf">
				<li v-for="w in wallpapers" :key="w.href" class="card">
					<PhoneArt :name="w.art" />
					<div>
						<h3 class="text-[length:min(1.5rem,7.5vw)]">
							<a :href="w.href" class="cover-link">
								{{ w.name }}<span class="sr-only">, {{ w.count }}, on Etsy</span>
							</a>
						</h3>
						<p class="mt-2 font-bold">{{ w.count }}</p>
						<p class="mt-1">{{ w.tags.join(', ') }}</p>
					</div>
				</li>
			</ul>
			<p class="mt-14"><a :href="etsyUrl" class="btn">Browse my full Etsy collection</a></p>
		</div>
	</section>
</template>

<style scoped>
	.shelf {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr));
		gap: 3rem 2rem;
		margin-top: 3rem;
	}
	.card {
		position: relative;
		display: grid;
		align-content: start;
		gap: 1.5rem;
		border-radius: 1.5rem;
	}
	.card a {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 0.18em;
	}
	.card:hover a {
		text-decoration-thickness: 4px;
	}
	/* On phones, put the art beside the words so the list stays short */
	@media (max-width: 40rem) {
		.card {
			grid-template-columns: min(6.5rem, 28vw) minmax(0, 1fr);
			align-items: center;
		}
	}
</style>

<script setup lang="ts">
	import type { ProjectArtName } from '@/data/portfolio'
	defineProps<{ name: ProjectArtName }>()
</script>

<template>
	<svg viewBox="0 0 480 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
		<!-- A friendly bot in a speech bubble -->
		<g v-if="name === 'bot'">
			<rect width="480" height="260" fill="#0f5753" />
			<circle cx="240" cy="290" r="250" fill="#1c7a70" />
			<circle cx="240" cy="290" r="195" fill="#2f9a87" />
			<g class="art-hover" style="transform-origin: 240px 200px">
				<path d="M300 190 l52 50 l-4 -70z" fill="#fff3dc" />
				<rect x="112" y="62" width="256" height="142" rx="66" fill="#fff3dc" />
				<path d="M240 62 V36" stroke="#fff3dc" stroke-width="10" stroke-linecap="round" />
				<circle cx="240" cy="30" r="14" fill="#f6b53c" />
				<rect x="142" y="88" width="196" height="90" rx="45" fill="#43112b" />
				<circle cx="198" cy="128" r="16" fill="#f6b53c" />
				<circle cx="282" cy="128" r="16" fill="#f6b53c" />
				<path d="M222 144 q18 18 36 0" fill="none" stroke="#f7b9a8" stroke-width="7" stroke-linecap="round" />
			</g>
			<rect x="26" y="150" width="78" height="46" rx="23" fill="#e8702a" />
			<path d="M46 188 l-10 26 l34 -20z" fill="#e8702a" />
			<rect x="392" y="60" width="66" height="42" rx="21" fill="#f7b9a8" />
			<path d="M436 94 l12 24 l-32 -18z" fill="#f7b9a8" />
		</g>

		<!-- A browser window with a sunrise in it -->
		<g v-else-if="name === 'site'">
			<rect width="480" height="260" fill="#b63a1b" />
			<circle cx="60" cy="40" r="110" fill="#c94d25" />
			<circle cx="440" cy="240" r="120" fill="#c94d25" />
			<g class="art-hover" style="transform-origin: 240px 200px">
				<path d="M92 72 a26 26 0 0 1 26 -26 h244 a26 26 0 0 1 26 26 v218 h-296z" fill="#fff3dc" />
				<circle cx="122" cy="68" r="7" fill="#b63a1b" />
				<circle cx="144" cy="68" r="7" fill="#f6b53c" />
				<circle cx="166" cy="68" r="7" fill="#4d5f1c" />
				<svg x="106" y="90" width="268" height="180" viewBox="0 0 268 180">
					<rect width="268" height="180" fill="#f7b9a8" />
					<circle cx="134" cy="150" r="118" fill="#43112b" />
					<circle cx="134" cy="150" r="98" fill="#b63a1b" />
					<circle cx="134" cy="150" r="78" fill="#e8702a" />
					<circle cx="134" cy="150" r="58" fill="#f6b53c" />
					<circle cx="134" cy="150" r="38" fill="#fff3dc" />
					<path d="M0 130 C 60 95 100 150 160 135 S 240 105 268 125 V180 H0z" fill="#4d5f1c" />
				</svg>
			</g>
		</g>

		<!-- A road to a map pin -->
		<g v-else-if="name === 'trip'">
			<rect width="480" height="260" fill="#f6b53c" />
			<circle cx="118" cy="104" r="62" fill="#fff3dc" />
			<path d="M0 150 C 90 90 190 170 290 120 S 430 80 480 110 V260 H0z" fill="#e8702a" />
			<path d="M0 200 C 120 130 220 210 330 160 S 450 150 480 160 V260 H0z" fill="#b63a1b" />
			<path d="M0 240 C 120 180 280 230 480 200 V260 H0z" fill="#7c2417" />
			<path
				d="M334 146 C 250 162 420 182 330 202 C 250 220 130 212 170 262 L 262 262 C 240 232 440 230 408 190 C 392 170 330 162 346 146z"
				fill="#fff3dc" />
			<g class="art-hover" style="transform-origin: 340px 146px">
				<path d="M340 148 C 316 112 296 94 296 68 a44 44 0 0 1 88 0 C 384 94 364 112 340 148z" fill="#43112b" />
				<circle cx="340" cy="67" r="18" fill="#f7b9a8" />
			</g>
		</g>

		<!-- A gator with its shopping -->
		<g v-else>
			<rect width="480" height="260" fill="#f7b9a8" />
			<circle cx="380" cy="80" r="50" fill="#fff3dc" />
			<g transform="translate(0 -26)"><g class="art-hover" style="transform-origin: 200px 220px">
				<path
					d="M-20 128 q22 -26 44 0 q22 -26 44 0 q22 -26 44 0 q8 -52 50 -52 q40 0 50 40 L 362 128 q34 2 34 26 q0 22 -34 22 H 210 V 320 H -20z"
					fill="#4d5f1c" />
				<path d="M196 178 H 352 q30 0 30 18 q0 18 -30 18 H 196z" fill="#6d8230" />
				<path
					d="M214 176 l11 17 l11 -17z M250 176 l11 17 l11 -17z M286 176 l11 17 l11 -17z M322 176 l11 17 l11 -17z"
					fill="#fff3dc" />
				<circle cx="164" cy="110" r="22" fill="#fff3dc" />
				<circle cx="170" cy="110" r="11" fill="#35101a" />
				<circle cx="368" cy="140" r="5" fill="#35101a" />
				<path d="M276 214 q0 -34 24 -34 t24 34" fill="none" stroke="#43112b" stroke-width="7" />
				<path d="M256 212 h88 l10 90 h-108z" fill="#b63a1b" />
				<path d="M286 228 a14 14 0 0 0 28 0" fill="none" stroke="#fff3dc" stroke-width="6" stroke-linecap="round" />
			</g></g>
			<path d="M0 236 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V260 H0z" fill="#0f5753" />
		</g>
	</svg>
</template>

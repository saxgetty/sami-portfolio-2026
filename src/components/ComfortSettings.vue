<script setup lang="ts">
	import { ref } from 'vue'
	import { useComfort } from '@/composables/useComfort'

	const { comfort, reset } = useComfort()
	const dialog = ref<HTMLDialogElement | null>(null)

	const groups = [
		{
			key: 'theme',
			legend: 'Colors',
			options: [
				['auto', 'Match my device'],
				['day', 'Day'],
				['night', 'Night'],
			],
		},
		{
			key: 'text',
			legend: 'Text size',
			options: [
				['regular', 'Regular'],
				['large', 'Large'],
				['larger', 'Larger'],
			],
		},
		{
			key: 'motion',
			legend: 'Motion',
			options: [
				['auto', 'Match my device'],
				['off', 'Keep still'],
			],
		},
	] as const
</script>

<template>
	<button type="button" class="btn btn-outline comfort-button" aria-haspopup="dialog" @click="dialog?.showModal()">
		Comfort settings
	</button>

	<!-- A native modal dialog handles focus trapping, Escape and returning focus. -->
	<dialog ref="dialog" class="panel band-code" aria-labelledby="comfort-title" @click.self="dialog?.close()">
		<div class="p-6 sm:p-8">
			<h2 id="comfort-title" class="text-3xl">Comfort settings</h2>
			<p class="mt-2">Changes apply right away and are saved in this browser.</p>

			<fieldset v-for="g in groups" :key="g.key" class="mt-6">
				<legend class="mb-2 font-bold">{{ g.legend }}</legend>
				<div class="flex flex-wrap gap-2">
					<label v-for="[value, label] in g.options" :key="value" class="choice">
						<input v-model="comfort[g.key]" type="radio" :name="`comfort-${g.key}`" :value="value" />
						{{ label }}
					</label>
				</div>
			</fieldset>

			<div class="mt-8 flex flex-wrap gap-3">
				<button type="button" class="btn" @click="dialog?.close()">Done</button>
				<button type="button" class="btn btn-outline" @click="reset">Reset</button>
			</div>
		</div>
	</dialog>
</template>

<style scoped>
	.comfort-button {
		min-height: 2.75rem;
		padding: 0.3rem 1.1rem;
	}
	dialog {
		margin: auto;
		width: min(34rem, calc(100vw - 2rem));
		max-height: calc(100dvh - 2rem);
		overflow-y: auto;
		border-radius: 2rem;
		background: var(--bg);
		color: var(--fg);
	}
	dialog::backdrop {
		background: rgb(20 5 12 / 0.7);
	}
	.choice {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 2.75rem;
		padding: 0.3rem 1.1rem;
		border: 2px solid var(--fg);
		border-radius: 2rem;
		cursor: pointer;
	}
	.choice input {
		width: 1.2rem;
		height: 1.2rem;
		accent-color: currentColor;
	}
	.choice:has(:checked) {
		background: var(--fg);
		color: var(--bg);
		font-weight: 700;
	}
	.choice:has(:focus-visible) {
		outline: 3px solid var(--fg);
		outline-offset: 3px;
	}
	.choice input:focus-visible {
		outline: none;
	}
</style>

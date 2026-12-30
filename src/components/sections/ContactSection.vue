<script setup lang="ts">
	import { nextTick, reactive, ref } from 'vue'
	import { email, socials } from '@/data/portfolio'
	import WaveBlooms from '../art/WaveBlooms.vue'
	import WaveEdge from '../art/WaveEdge.vue'

	type FieldName = 'name' | 'email' | 'message'
	type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'dev'

	const status = ref<FormStatus>('idle')
	const values = reactive<Record<FieldName, string>>({ name: '', email: '', message: '' })
	const errors = reactive<Record<FieldName, string>>({ name: '', email: '', message: '' })

	const fields: { name: FieldName; label: string; type?: string; autocomplete?: string }[] = [
		{ name: 'name', label: 'Name', type: 'text', autocomplete: 'name' },
		{ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
		{ name: 'message', label: 'Message' },
	]

	function validate() {
		errors.name = values.name.trim() ? '' : 'Enter your name.'
		errors.email = /^\S+@\S+\.\S+$/.test(values.email.trim())
			? ''
			: 'Enter an email address, like name@example.com.'
		errors.message = values.message.trim() ? '' : 'Enter a message.'
		return fields.find((f) => errors[f.name])?.name
	}

	async function onSubmit(e: Event) {
		if (status.value === 'sending') return
		const form = e.target as HTMLFormElement
		status.value = 'idle'

		const firstInvalid = validate()
		if (firstInvalid) {
			await nextTick()
			document.getElementById(firstInvalid)?.focus()
			return
		}

		if (import.meta.env.DEV) {
			status.value = 'dev'
			return
		}

		status.value = 'sending'
		try {
			const res = await fetch('/', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams(new FormData(form) as never).toString(),
			})
			if (!res.ok) throw new Error('submit failed')
			Object.assign(values, { name: '', email: '', message: '' })
			status.value = 'success'
		} catch {
			status.value = 'error'
		}
	}
</script>

<template>
	<section id="contact" class="band band-contact contact" aria-labelledby="contact-title">
		<WaveEdge shape="roll-back" />
		<WaveBlooms
			:flowers="[
				{ x: 9, y: 0.3, big: true, petal: 'sun', middle: 'rust' },
				{ x: 82, y: 0.25, petal: 'cream', middle: 'tangerine' },
				{ x: 91, y: 0.6, big: true, petal: 'tangerine', middle: 'cream' },
			]" />
		<div class="wrap contact-grid">
			<div>
				<h2 id="contact-title" class="band-title">Get in touch</h2>
				<h3 class="mt-10 text-2xl text-accent">Email me</h3>
				<p class="mt-1">Drop me a line anytime.</p>
				<a :href="`mailto:${email}`" class="link text-xl [overflow-wrap:anywhere]">{{ email }}</a>
				<h3 class="mt-8 text-2xl text-accent">Let's connect</h3>
				<p class="mt-1">Find me on social media.</p>
				<ul role="list" class="mt-3 flex flex-wrap gap-3">
					<li v-for="s in socials" :key="s.label">
						<a :href="s.href" class="btn btn-outline">{{ s.label }}</a>
					</li>
				</ul>
			</div>

			<!-- Netlify Forms: enable in the Netlify UI and add a notification email -->
			<form
				name="contact"
				method="POST"
				data-netlify="true"
				data-netlify-honeypot="bot-field"
				class="panel band-code"
				aria-labelledby="form-title"
				novalidate
				@submit.prevent="onSubmit">
				<h3 id="form-title" class="text-3xl">Send a message</h3>
				<p class="mt-1">All fields are required.</p>
				<input type="hidden" name="form-name" value="contact" />
				<p hidden>
					<label>Do not fill: <input name="bot-field" type="text" tabindex="-1" autocomplete="off" /></label>
				</p>

				<div v-for="f in fields" :key="f.name" class="mt-5">
					<label :for="f.name" class="font-bold">{{ f.label }}</label>
					<component
						:is="f.type ? 'input' : 'textarea'"
						:id="f.name"
						:name="f.name"
						:type="f.type"
						:rows="f.type ? undefined : 5"
						:autocomplete="f.autocomplete"
						:value="values[f.name]"
						required
						:aria-invalid="errors[f.name] ? 'true' : undefined"
						:aria-describedby="errors[f.name] ? `${f.name}-error` : undefined"
						class="field"
						@input="values[f.name] = ($event.target as HTMLInputElement).value" />
					<p v-if="errors[f.name]" :id="`${f.name}-error`" class="error">{{ errors[f.name] }}</p>
				</div>

				<!-- aria-disabled, not disabled, so keyboard focus is not lost while sending -->
				<button type="submit" class="btn mt-6 w-full" :aria-disabled="status === 'sending'">
					{{ status === 'sending' ? 'Sending…' : 'Send message' }}
				</button>

				<!-- Always in the page, so screen readers announce what appears in it -->
				<div role="status" class="font-bold">
					<p v-if="status === 'success'" class="mt-4">Message sent. Thank you!</p>
					<p v-else-if="status === 'error'" class="mt-4">
						Your message didn't send. Try again, or email me at {{ email }}.
					</p>
					<p v-else-if="status === 'dev'" class="mt-4">
						Form submissions only work on the deployed Netlify site, not in local dev.
					</p>
				</div>
			</form>
		</div>
	</section>
</template>

<style scoped>
	.contact {
		padding-bottom: 4rem;
	}
	.contact-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
		gap: 3rem clamp(2rem, 7vw, 6rem);
	}
	.panel {
		padding: clamp(1.5rem, 4vw, 3rem);
		background: var(--bg);
		color: var(--fg);
		border-radius: 5rem 2rem 2rem 2rem;
	}
	.panel h3 {
		padding-left: 1rem;
	}
	.panel h3 + p {
		padding-left: 1rem;
	}
	.field {
		display: block;
		width: 100%;
		margin-top: 0.35rem;
		padding: 0.75rem 1.1rem;
		border: 2px solid var(--fg);
		border-radius: 1.25rem;
		background: transparent;
		color: inherit;
	}
	.field:focus-visible {
		border-radius: 1.25rem;
	}
	.field[aria-invalid] {
		border-width: 4px;
	}
	.error {
		margin-top: 0.4rem;
		font-weight: 700;
		color: #a32a12;
	}
	:root[data-theme='night'] .error {
		color: #ffb59d;
	}
</style>

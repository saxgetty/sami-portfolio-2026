<script setup lang="ts">
	const currentYear = new Date().getFullYear()
</script>

<template>
	<footer class="band-contact bg-bg text-fg">
		<div class="wrap flex flex-wrap items-center justify-between gap-4 pb-8">
			<p>&copy; {{ currentYear }} Sami Saxton-Getty. All rights reserved.</p>
			<a href="#welcome" class="link">Back to top</a>
		</div>
	</footer>
</template>

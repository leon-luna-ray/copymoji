<template>
  <div class="hidden lg:flex flex-col gap-y-[0.5rem] bg-field p-[1.25rem]">
    <span class="emoji text-[6rem]" aria-hidden="true">{{ charOf(emoji) }}</span>
    <p class="text-[1.25rem] font-bold leading-[1.2] min-h-[3rem] line-clamp-2">{{ emoji.name }}</p>
    <p class="text-[0.9375rem] leading-[1.35] text-muted min-h-[2.55rem] line-clamp-2">Also found by: {{ emoji.tags.join(', ') }}</p>
  </div>
</template>

<script setup>
const { results, charOf } = useEmojis();
const { preview } = useHover();
const first = results.value[0].emojis[0];
const emoji = computed(() => preview.value ?? first);
</script>

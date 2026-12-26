<template>
  <div class="hidden lg:flex flex-col gap-y-[0.625rem] bg-field rounded-2xl p-[1.25rem]">
    <div class="flex items-center gap-x-[0.875rem] min-h-[4.5rem]">
      <span class="emoji flex-none text-[4.5rem]" aria-hidden="true">{{ charOf(emoji) }}</span>
      <p class="min-w-0 text-[1.125rem] font-bold leading-[1.2] line-clamp-3">{{ emoji.name }}</p>
    </div>
    <p class="text-[0.875rem] leading-[1.35] text-muted min-h-[2.4rem] line-clamp-2">Also found by: {{ emoji.tags.join(', ') }}</p>
    <dl class="emoji-facts">
      <dt>Unicode</dt>
      <dd class="min-h-[2.2rem] text-[0.8125rem] tracking-tight">{{ unicodeOf(charOf(emoji)) }}</dd>
      <dt>Shortcode</dt>
      <dd class="truncate">{{ emoji.codes.length ? `:${emoji.codes[0]}:` : 'None yet' }}</dd>
      <dt>Added in</dt>
      <dd>Emoji {{ emoji.version }}</dd>
    </dl>
  </div>
</template>

<script setup>
const { results, charOf } = useEmojis();
const { preview } = useHover();
const first = results.value[0].emojis[0];
const emoji = computed(() => preview.value ?? first);
</script>

<template>
  <div class="copy-dock">
    <div class="flex items-center justify-between gap-x-[0.75rem] min-h-[2.5rem] lg:contents">
      <div class="flex lg:hidden min-w-0 items-center gap-x-[0.75rem]" aria-hidden="true">
        <span v-if="copied && !failed" class="emoji text-[2.25rem]">{{ copied.char }}</span>
        <p class="leading-[1.25] line-clamp-2">
          <template v-if="failed">Couldn't copy. Try again.</template>
          <template v-else-if="copied"><strong>{{ copied.name }}</strong> copied <span class="block text-[0.875rem] text-muted">{{ unicodeOf(copied.char) }}</span></template>
          <template v-else>Tap an emoji to copy it</template>
        </p>
      </div>
      <ThemePicker />
    </div>
    <SkinTonePicker />
  </div>
</template>

<script setup>
const { copied, failed } = useCopy();
</script>

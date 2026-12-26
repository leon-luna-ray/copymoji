<template>
  <div class="copy-dock">
    <div class="flex lg:hidden items-center gap-x-[0.75rem] min-h-[2.5rem]" aria-hidden="true">
      <span v-if="last && !failed" class="emoji text-[2.25rem]">{{ last.char }}</span>
      <p class="leading-[1.25] line-clamp-2">
        <template v-if="failed">Couldn't copy. Try again.</template>
        <template v-else-if="last"><strong>{{ last.name }}</strong> copied</template>
        <template v-else>Tap an emoji to copy it</template>
      </p>
    </div>
    <SkinTonePicker />
  </div>
</template>

<script setup>
const { copied, failed } = useCopy();
const last = ref(null);

watch(copied, (value) => {
  if (value) last.value = value;
});
</script>

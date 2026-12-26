<template>
  <div role="group" aria-labelledby="skin-tone-label">
    <p id="skin-tone-label" class="sr-only lg:not-sr-only lg:mb-[0.25rem]! text-[0.9375rem] text-muted">Skin tone</p>
    <div class="inline-flex bg-tones rounded-xl">
      <button
        v-for="({ char, name }, index) in skinTones"
        :key="name"
        type="button"
        class="emoji tone-btn"
        :aria-label="name"
        :aria-pressed="tone === index"
        @click="setTone(index)"
      >{{ char }}</button>
    </div>
  </div>
</template>

<script setup>
const { tone, setTone } = useSkinTone();
</script>

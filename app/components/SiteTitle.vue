<template>
  <div class="flex items-center gap-x-[0.625rem]">
    <h1 class="font-young text-[2.25rem] lg:text-[3rem] leading-[1.05]">CopyMoji</h1>
    <Transition name="copied">
      <span v-if="copied" :key="copied.id" class="emoji text-[2rem] lg:text-[2.5rem]" aria-hidden="true">{{ copied.char }}</span>
    </Transition>
  </div>
</template>

<script setup>
const { copied } = useCopy();
</script>

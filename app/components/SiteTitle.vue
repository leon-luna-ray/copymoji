<template>
  <div class="flex items-center gap-x-[0.625rem]">
    <h1 ref="title" class="font-young text-[2.25rem] lg:text-[3rem] leading-[1.05]">CopyMoji</h1>
    <div aria-hidden="true">
      <Transition name="copied">
        <span v-if="copied" :key="copied.id" class="emoji block text-[2rem] lg:text-[2.5rem]">{{ copied.char }}</span>
      </Transition>
    </div>
  </div>
</template>

<script setup>
const { copied } = useCopy();
const title = useTemplateRef('title');

watch(copied, (value) => {
  if (!value || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  title.value.animate(
    { rotate: ['0deg', '-4deg', '3.5deg', '-2.5deg', '1.5deg', '0deg'], scale: [1, 1.04, 1.04, 1.02, 1.01, 1] },
    { duration: 500, easing: 'ease-in-out' },
  );
});
</script>

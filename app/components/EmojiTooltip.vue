<template>
  <div v-if="tooltip" ref="element" class="tooltip" aria-hidden="true">{{ tooltip.text }}</div>
</template>

<script setup>
const GAP = 8;
const { tooltip, hide } = useHover();
const element = useTemplateRef('element');

const place = () => {
  if (!element.value) return;
  const target = tooltip.value.target.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height, style } = element.value;
  const left = Math.min(Math.max(target.left + (target.width - width) / 2, GAP), document.documentElement.clientWidth - width - GAP);
  const covered = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const above = target.top - height - GAP;
  style.left = `${left}px`;
  style.top = `${above < covered ? target.bottom + GAP : above}px`;
};

const onKeydown = (event) => {
  if (event.key === 'Escape') hide();
};

watch(tooltip, place, { flush: 'post' });
onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', place, { passive: true });
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('scroll', place);
});
</script>

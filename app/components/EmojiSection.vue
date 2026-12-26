<template>
  <section :id="category.id" :data-category="category.id" class="emoji-section">
    <h2 :id="`${category.id}-title`" class="font-young text-[1.5rem] lg:text-[1.75rem] mb-[0.5rem]">{{ category.label }}</h2>
    <div
      ref="grid"
      role="toolbar"
      :aria-labelledby="`${category.id}-title`"
      class="emoji-grid"
      @click="onClick"
      @pointerover="onPointerOver"
      @pointerleave="hide"
      @focusin="onFocus"
      @focusout="hide"
      @keydown="onKeydown"
    >
      <button
        v-for="(emoji, index) in category.emojis"
        :key="emoji.char"
        type="button"
        class="emoji emoji-btn"
        :data-index="index"
        :tabindex="index === current ? 0 : -1"
        :aria-label="emoji.name"
      >{{ charOf(emoji) }}</button>
    </div>
  </section>
</template>

<script setup>
const { category } = defineProps({ category: { type: Object, required: true } });

const { charOf } = useEmojis();
const { copy } = useCopy();
const { show, hide } = useHover();
const grid = useTemplateRef('grid');
const current = ref(0);

watch(() => category.emojis.length, () => {
  current.value = 0;
});

const find = (event) => {
  const button = event.target.closest('button');
  return button && { button, index: Number(button.dataset.index), emoji: category.emojis[button.dataset.index] };
};

const onClick = async (event) => {
  const found = find(event);
  if (!found) return;
  const { button, emoji, index } = found;
  current.value = index;
  const done = await copy(charOf(emoji), emoji.name);
  if (button.matches(':hover, :focus-visible') && matchMedia('(hover: hover)').matches) {
    show(emoji, button, done ? 'Copied' : "Couldn't copy");
  }
};

const onPointerOver = (event) => {
  const found = event.pointerType !== 'touch' && find(event);
  if (found) show(found.emoji, found.button);
  else hide();
};

const onFocus = (event) => {
  const found = find(event);
  if (!found) return;
  current.value = found.index;
  if (found.button.matches(':focus-visible')) show(found.emoji, found.button);
};

const onKeydown = (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const last = category.emojis.length - 1;
  const columns = getComputedStyle(grid.value).gridTemplateColumns.split(' ').length;
  const target = {
    ArrowLeft: current.value - 1,
    ArrowRight: current.value + 1,
    ArrowUp: current.value - columns,
    ArrowDown: current.value + columns,
    Home: 0,
    End: last,
  }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  if (target >= 0 && target <= last) grid.value.children[target].focus();
};
</script>

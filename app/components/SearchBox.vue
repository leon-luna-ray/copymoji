<template>
  <div role="search" class="search-bar">
    <div class="search-field">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="flex-none text-muted">
        <circle cx="9" cy="9" r="6" />
        <path d="M13.5 13.5 18 18" />
      </svg>
      <label for="search" class="sr-only">Search emojis</label>
      <input
        id="search"
        ref="input"
        v-model="query"
        type="search"
        placeholder="Search by name or mood"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-keyshortcuts="/"
        @keydown.esc="query = ''"
      >
      <button v-if="query" type="button" class="h-[2.75rem] px-[0.5rem] underline underline-offset-4" @click="clear">Clear</button>
    </div>
    <p role="status" class="flex-none text-muted" :class="{ 'sr-only lg:not-sr-only': !query }">{{ status }}</p>
  </div>
</template>

<script setup>
const { query, total } = useEmojis();
const input = useTemplateRef('input');

const status = computed(() => {
  const count = total.value.toLocaleString('en');
  if (!query.value.trim()) return `${count} emojis`;
  return `${count} ${total.value === 1 ? 'match' : 'matches'}`;
});

const clear = () => {
  query.value = '';
  input.value.focus();
};

const focusOnSlash = (event) => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest('input, textarea')) return;
  event.preventDefault();
  input.value.focus();
};

watch(query, () => window.scrollTo({ top: 0, behavior: 'instant' }));
onMounted(() => window.addEventListener('keydown', focusOnSlash));
onBeforeUnmount(() => window.removeEventListener('keydown', focusOnSlash));
</script>

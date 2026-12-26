<template>
  <div role="group" aria-label="Theme" class="theme-picker">
    <button
      v-for="{ id, label, path } in themes"
      :key="id"
      type="button"
      class="theme-btn"
      :aria-label="label"
      :title="label"
      :aria-pressed="theme === id"
      @click="setTheme(id)"
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
        <path :d="path" />
      </svg>
    </button>
  </div>
</template>

<script setup>
const { theme, setTheme } = useTheme();

const themes = [
  { id: 'light', label: 'Light', path: 'M13.5 10a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1' },
  { id: 'dark', label: 'Dark', path: 'M17 11.5A7 7 0 1 1 8.5 3a5.5 5.5 0 0 0 8.5 8.5Z' },
  { id: 'system', label: 'System', path: 'M4 3.5h12A1.5 1.5 0 0 1 17.5 5v7a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 12V5A1.5 1.5 0 0 1 4 3.5ZM7 17h6M10 13.5V17' },
];
</script>
